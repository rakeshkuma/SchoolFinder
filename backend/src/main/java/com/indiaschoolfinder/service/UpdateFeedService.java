package com.indiaschoolfinder.service;

import com.indiaschoolfinder.dto.admission.AdmissionDto;
import com.indiaschoolfinder.dto.common.PageResponse;
import com.indiaschoolfinder.dto.exam.ExamDateDto;
import com.indiaschoolfinder.dto.exam.ExamNoticeDto;
import com.indiaschoolfinder.dto.exam.ExamSummaryDto;
import com.indiaschoolfinder.dto.update.UpdateDtos;
import com.indiaschoolfinder.dto.update.UpdateDtos.Badge;
import com.indiaschoolfinder.dto.update.UpdateDtos.Origin;
import com.indiaschoolfinder.dto.update.UpdateDtos.UpdateItem;
import com.indiaschoolfinder.entity.PracticeSet;
import com.indiaschoolfinder.entity.SiteUpdate;
import com.indiaschoolfinder.enums.AdmissionStatus;
import com.indiaschoolfinder.enums.ExamDateKind;
import com.indiaschoolfinder.enums.ExamStatus;
import com.indiaschoolfinder.enums.ExamVerificationStatus;
import com.indiaschoolfinder.enums.VerificationStatus;
import com.indiaschoolfinder.dto.practice.PracticeSetSummaryDto;
import com.indiaschoolfinder.repository.SiteUpdateRepository;
import com.indiaschoolfinder.notifications.fetch.UrlPolicy;
import com.indiaschoolfinder.notifications.opportunity.ApplicationStatus;
import com.indiaschoolfinder.notifications.opportunity.OpportunityClassifier;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * The "Latest School & Exam Updates" feed. Nothing in it is written for the feed: exam items come from the official
 * notices and important dates in the exam catalogue, admission items from the open and upcoming admission cycles
 * (grouped by the notice they come from), practice items from newly added practice sets, and editorial items (such as
 * teaching job alerts) from what an editor has published, and official-source items from notices the daily check
 * found on approved official websites, each citing its source. Badges are worked out from dates on
 * every request, so an update never shows "closing soon" after its deadline or "new" a week after it appeared.
 */
@Service
@Transactional(readOnly = true)
public class UpdateFeedService {

    /** Days before a deadline when an item is "closing soon". */
    static final int CLOSING_SOON_DAYS = 14;
    /** Days after publication (or an update) when an item is "new" (or "updated"). */
    static final int FRESH_DAYS = 7;
    /** Practice sets added or changed within this many days count as an update. */
    static final int PRACTICE_WINDOW_DAYS = 30;
    /** Expired updates stay listed under "past updates" this long. */
    static final int PAST_DAYS = 90;
    /** Exams with their own preparation page on this site. */
    private static final Set<String> PREP_EXAMS = Set.of("jnvst", "aissee", "netarhat");
    private static final Set<String> DASHBOARD_EXAMS = Set.of("jnvst", "aissee", "netarhat");
    private static final DateTimeFormatter DAY = DateTimeFormatter.ofPattern("d MMM yyyy", Locale.ENGLISH);
    private static final ZoneId INDIA = ZoneId.of("Asia/Kolkata");

    private final SiteUpdateRepository updates;
    private final ExamService exams;
    private final AdmissionService admissions;
    private final PracticeService practice;
    private final Clock clock;

    public UpdateFeedService(SiteUpdateRepository updates, ExamService exams, AdmissionService admissions,
                             PracticeService practice, Clock clock) {
        this.updates = updates;
        this.exams = exams;
        this.admissions = admissions;
        this.practice = practice;
        this.clock = clock;
    }

    /** An item and how far up an editor pinned it (derived items are 0). */
    record Ranked(UpdateItem item, int priority) {
    }

    /** Current updates, most relevant first; {@code category} null means all. */
    public PageResponse<UpdateItem> feed(SiteUpdate.Category category, int page, int size) {
        return feed(category, null, page, size);
    }

    /**
     * The same, only those about one exam or scheme ({@code topic}: an exam slug such as "jnvst", as the daily check of
     * an official site and the exam catalogue record it); null means every topic.
     */
    public PageResponse<UpdateItem> feed(SiteUpdate.Category category, String topic, int page, int size) {
        LocalDate today = LocalDate.now(clock.withZone(INDIA));
        List<Ranked> all = collect(category == null, today);

        // The Admissions and Jobs tabs put open opportunities first (nearest last date first); All, Exams and Prep keep
        // the order they always had.
        boolean opportunities = category == SiteUpdate.Category.ADMISSION || category == SiteUpdate.Category.JOB;
        List<UpdateItem> matching = all.stream()
                .filter(r -> category == null || r.item().category() == category)
                .filter(r -> topic == null || topic.equals(r.item().topic()))
                .sorted(opportunities ? OPPORTUNITY_ORDER : ORDER)
                .map(Ranked::item)
                .toList();
        int from = Math.min(page * size, matching.size());
        int to = Math.min(from + size, matching.size());
        int totalPages = (matching.size() + size - 1) / size;
        return new PageResponse<>(matching.subList(from, to), page, size, matching.size(), totalPages, page == 0,
                page >= totalPages - 1);
    }

    /**
     * Counts for the top of /updates, all worked out from the same current items the tabs list (nothing stored or
     * estimated): published today and this week, school jobs whose official dates say applications are open (and of
     * those, closing within {@value ApplicationStatus#CLOSING_SOON_DAYS} days), exams with a date still ahead, and
     * admissions open now. Posts outside school employment are not counted.
     */
    public UpdateDtos.Summary summary() {
        LocalDate today = LocalDate.now(clock.withZone(INDIA));
        List<UpdateItem> items = collect(false, today).stream().map(Ranked::item).toList();
        int newToday = 0;
        int newThisWeek = 0;
        int currentJobs = 0;
        int openJobs = 0;
        int closingSoon = 0;
        int openAdmissions = 0;
        Set<String> upcomingExams = new java.util.HashSet<>();
        for (UpdateItem i : items) {
            if (today.equals(i.publishedOn())) newToday++;
            if (i.publishedOn() != null && !i.publishedOn().isAfter(today) && !i.publishedOn().isBefore(today.minusDays(FRESH_DAYS - 1))) newThisWeek++;
            ApplicationStatus s = i.applicationStatus();
            switch (i.category()) {
                case JOB -> {
                    // As /jobs?status=OPEN and ?status=CLOSING_SOON list them.
                    if (tier(i) == 4) continue;
                    currentJobs++;
                    if (s == ApplicationStatus.OPEN || s == ApplicationStatus.CLOSING_SOON) openJobs++;
                    if (s == ApplicationStatus.CLOSING_SOON) closingSoon++;
                }
                case ADMISSION -> {
                    if (s != null ? s.active() : i.badge() == Badge.OPEN || i.badge() == Badge.CLOSING_SOON) openAdmissions++;
                }
                case EXAM -> {
                    if (i.eventDate() != null && !i.eventDate().isBefore(today)) upcomingExams.add(i.topic());
                }
                default -> { }
            }
        }
        return new UpdateDtos.Summary(today, newToday, newThisWeek, currentJobs, openJobs, closingSoon, upcomingExams.size(),
                openAdmissions);
    }

    /**
     * Every current item before filtering. {@code combined}: for the All list, where an admission group announced by
     * the same notice as an exam item is left out (the exam item stands for it).
     */
    private List<Ranked> collect(boolean combined, LocalDate today) {
        List<Ranked> all = new ArrayList<>(editorial(today));
        Map<String, ExamSummaryDto> examsBySlug = exams.list(
                        new ExamService.Filter(null, null, null, null, null, null, null, null, null, null, null, null),
                        ExamService.Sort.RELEVANCE, 0, 200).content().stream()
                .collect(Collectors.toMap(ExamSummaryDto::slug, Function.identity(), (a, b) -> a, LinkedHashMap::new));
        List<UpdateItem> examItems = examItems(examsBySlug, today);
        examItems.forEach(u -> all.add(new Ranked(u, 0)));
        // A notice found on an official site that the exam catalogue already cites is the same news: the exam item
        // (with its next date) stands for it.
        Set<String> examNoticeUrls = examItems.stream().map(UpdateItem::sourceUrl).filter(Objects::nonNull)
                .map(UpdateFeedService::canonical).collect(Collectors.toSet());
        all.removeIf(r -> r.item().origin() == Origin.OFFICIAL_SOURCE && r.item().sourceUrl() != null
                && examNoticeUrls.contains(canonical(r.item().sourceUrl())));
        // In the combined list, an admission group announced by the same notice as an exam item (AISSEE schools and the
        // AISSEE notice) is the same news twice: the exam item stands for it. Its own tab still lists it.
        Set<String> examSources = examItems.stream().map(UpdateItem::sourceUrl).filter(Objects::nonNull).collect(Collectors.toSet());
        for (UpdateItem a : admissionItems(today)) {
            if (combined && a.sourceUrl() != null && examSources.contains(a.sourceUrl())) {
                continue;
            }
            all.add(new Ranked(a, 0));
        }
        practiceItems(examsBySlug, today).forEach(u -> all.add(new Ranked(u, 0)));
        return all;
    }

    /** Editorial items pinned above the rest first, then the most urgent badge, then the newest. */
    private static final Comparator<Ranked> ORDER = Comparator
            .comparingInt((Ranked r) -> -Math.max(r.priority(), 0))
            .thenComparingInt(r -> r.item().badge() == null ? Badge.values().length : r.item().badge().ordinal())
            .thenComparing((Ranked r) -> r.item().publishedOn(), Comparator.nullsLast(Comparator.reverseOrder()))
            .thenComparingInt(Ranked::priority)
            .thenComparing(r -> r.item().title());

    /**
     * Admissions and jobs: editor-pinned first; then openings whose official dates say applications are open or about
     * to open, nearest last date first; then openings with no announced last date; then later steps (results, admit
     * cards, schedules); closed ones last. Within each, notices an editor verified, then the newest.
     */
    static final Comparator<Ranked> OPPORTUNITY_ORDER = Comparator
            .comparingInt((Ranked r) -> -Math.max(r.priority(), 0))
            .thenComparingInt(r -> tier(r.item()))
            .thenComparing((Ranked r) -> tier(r.item()) == 0 ? r.item().eventDate() : null, Comparator.nullsLast(Comparator.naturalOrder()))
            .thenComparing((Ranked r) -> !r.item().verified())
            .thenComparing((Ranked r) -> r.item().publishedOn(), Comparator.nullsLast(Comparator.reverseOrder()))
            .thenComparing(r -> r.item().title());

    /**
     * 0 open or opening soon, 1 last date not announced (or kind unclear), 2 a later step (result, admit cards...), 3 closed,
     * 4 a post outside school employment.
     */
    static int tier(UpdateItem i) {
        if (i.category() == SiteUpdate.Category.JOB && OpportunityClassifier.nonSchoolOnly(i.title())) {
            return 4; // an engineer or project post of a school system: listed, but after every school job
        }
        ApplicationStatus s = i.applicationStatus();
        if (s == ApplicationStatus.CLOSED) return 3;
        if (s != null && s.active()) return 0;
        if (s == ApplicationStatus.DATE_NOT_ANNOUNCED) return 1;
        // An opening, or a notice of unclear kind, ranks with the openings that give no last date; results and the like after.
        return i.noticeType() == null || i.noticeType() == SiteUpdate.NoticeType.OPENING || i.noticeType() == SiteUpdate.NoticeType.OTHER ? 1 : 2;
    }

    /**
     * The badge for an update: a deadline within {@value #CLOSING_SOON_DAYS} days, then a notice published within
     * {@value #FRESH_DAYS} days, then applications open now, then a recent change, then a date still to come.
     */
    static Badge badge(LocalDate today, LocalDate publishedOn, LocalDate updatedOn, LocalDate eventDate, boolean deadline,
                       boolean open) {
        if (deadline && eventDate != null && !eventDate.isBefore(today) && !eventDate.isAfter(today.plusDays(CLOSING_SOON_DAYS))) {
            return Badge.CLOSING_SOON;
        }
        if (publishedOn != null && !publishedOn.isAfter(today) && !publishedOn.isBefore(today.minusDays(FRESH_DAYS))) {
            return Badge.NEW;
        }
        if (open) {
            return Badge.OPEN;
        }
        if (updatedOn != null && !updatedOn.isBefore(today.minusDays(FRESH_DAYS)) && (publishedOn == null || updatedOn.isAfter(publishedOn))) {
            return Badge.UPDATED;
        }
        if (eventDate != null && eventDate.isAfter(today)) {
            return Badge.UPCOMING;
        }
        return null;
    }

    // --- editorial ----------------------------------------------------------------------------------------------------

    /** Published editorial updates, until their expiry date; one dated in the future waits for that day. */
    private List<Ranked> editorial(LocalDate today) {
        return updates.findByStatus(SiteUpdate.Status.PUBLISHED).stream()
                .filter(u -> current(u, today))
                .map(u -> new Ranked(stored(u, today, false), u.getPriority()))
                .toList();
    }

    /** A published update is shown from its publication date until its expiry date. */
    static boolean current(SiteUpdate u, LocalDate today) {
        return (u.getExpiresOn() == null || !u.getExpiresOn().isBefore(today)) && !u.getPublishedOn().isAfter(today);
    }

    /**
     * A stored update as a feed item. For one found on an official site, "Updated" follows only the source's own
     * corrections (last_changed_at), never the daily check or a staff edit, and the publication date is the source's.
     * An admission or job notice opens its own page here (which links the official notice), unless it names another.
     */
    UpdateItem stored(SiteUpdate u, LocalDate today, boolean expired) {
        boolean official = u.isOfficialSync();
        Instant changedAt = official ? u.getLastChangedAt() : u.getUpdatedAt();
        LocalDate updatedOn = changedAt == null ? null : changedAt.atZone(INDIA).toLocalDate();
        Badge badge = expired ? Badge.EXPIRED : badge(today, u.getPublishedOn(), updatedOn, u.getEventDate(), u.isDeadline(), false);
        String link = u.getLinkPath() != null ? u.getLinkPath() : noticePath(u);
        return new UpdateItem((official ? "official:" : "editorial:") + u.getId(), u.getCategory(), u.getTitle(), u.getSummary(),
                u.getImageUrl(), u.getPublishedOn(), official ? changedAt : u.getUpdatedAt(), u.getEventDate(), u.getEventLabel(),
                u.isDeadline(), badge, u.getSourceUrl(), u.getSourceName(), link,
                u.getActionLabel() != null ? u.getActionLabel() : official ? "View Notice" : defaultAction(u.getCategory()),
                u.getVerificationStatus() == VerificationStatus.VERIFIED, official ? Origin.OFFICIAL_SOURCE : Origin.EDITORIAL,
                u.getTopic() != null ? u.getTopic() : u.getCategory().name().toLowerCase(Locale.ROOT),
                u.isOpportunity() ? ApplicationStatus.of(u, today) : null, u.isOpportunity() ? u.getNoticeType() : null);
    }

    /** /jobs/{slug} or /admissions/{slug} for an admission or job notice with a page; null otherwise. */
    public static String noticePath(SiteUpdate u) {
        if (u.getSlug() == null || !u.isOpportunity()) {
            return null;
        }
        return (u.getCategory() == SiteUpdate.Category.JOB ? "/jobs/" : "/admissions/") + u.getSlug();
    }

    /** Updates that expired within the last {@value #PAST_DAYS} days, newest first, each with the EXPIRED badge. */
    public PageResponse<UpdateItem> past(SiteUpdate.Category category, int page, int size) {
        LocalDate today = LocalDate.now(clock.withZone(INDIA));
        return PageResponse.of(updates.findRecentlyExpired(category, today.minusDays(PAST_DAYS), PageRequest.of(page, size)),
                u -> stored(u, today, true));
    }

    private static String canonical(String url) {
        String c = UrlPolicy.canonical(url);
        return c == null ? url : c;
    }

    private static String defaultAction(SiteUpdate.Category category) {
        return switch (category) {
            case ADMISSION -> "View Admissions";
            case EXAM -> "View Notification";
            case PREP -> "Start Practice";
            case JOB -> "View Jobs";
        };
    }

    // --- exams ----------------------------------------------------------------------------------------------------------

    /** One item per exam with a date still to come in its current cycle, from its newest official notice. */
    private List<UpdateItem> examItems(Map<String, ExamSummaryDto> examsBySlug, LocalDate today) {
        Map<String, ExamNoticeDto> latestNotice = new LinkedHashMap<>();
        for (ExamNoticeDto n : exams.notices(500)) {
            latestNotice.putIfAbsent(n.examSlug(), n); // newest first
        }
        List<UpdateItem> items = new ArrayList<>();
        for (ExamSummaryDto e : examsBySlug.values()) {
            ExamDateDto next = e.nextDate();
            if (next == null || next.startsOn() == null || next.startsOn().isBefore(today)
                    || e.status() == ExamStatus.AWAITING_NOTIFICATION || e.status() == ExamStatus.RESULT_ANNOUNCED) {
                continue;
            }
            ExamNoticeDto notice = latestNotice.get(e.slug());
            // A notice from an earlier cycle does not describe this one.
            if (notice != null && notice.cycle() != null && e.currentCycle() != null && !notice.cycle().equals(e.currentCycle())) {
                notice = null;
            }
            boolean open = e.status() == ExamStatus.APPLICATIONS_OPEN || e.status() == ExamStatus.DEADLINE_APPROACHING;
            boolean deadline = next.kind() == ExamDateKind.APPLICATION_END || next.kind() == ExamDateKind.LATE_APPLICATION_END;
            LocalDate publishedOn = notice != null ? notice.publishedOn() : e.lastVerifiedOn();
            String cycle = e.currentCycle() != null ? e.currentCycle() : e.shortName();
            String summary = notice != null ? notice.title() : e.summary();
            boolean prep = PREP_EXAMS.contains(e.slug());
            String action = open ? (prep ? "Apply / Prepare" : "View Notification") : prep ? "Prepare Now" : "View Details";
            items.add(new UpdateItem("exam:" + e.slug(), SiteUpdate.Category.EXAM, cycle + ": " + headline(next),
                    shorten(summary, 240), null, publishedOn,
                    e.lastVerifiedOn() == null ? null : e.lastVerifiedOn().atStartOfDay(INDIA).toInstant(),
                    next.startsOn(), eventLabel(next.kind()), deadline,
                    badge(today, publishedOn, e.lastVerifiedOn(), next.startsOn(), deadline, open),
                    notice != null ? notice.url() : e.officialUrl(), e.conductingAuthority(), "/exams/" + e.slug(), action,
                    e.verificationStatus() == ExamVerificationStatus.VERIFIED, Origin.EXAM_NOTICE, e.slug()));
        }
        return items;
    }

    private static String headline(ExamDateDto next) {
        String date = next.startsOn().format(DAY);
        return switch (next.kind()) {
            case APPLICATION_START -> "applications open " + date;
            case APPLICATION_END -> "last date to apply " + date;
            case LATE_APPLICATION_END -> "late applications until " + date;
            case ADMIT_CARD -> "admit cards from " + date;
            case EXAM -> "exam on " + date;
            case RESULT -> "result expected " + date;
            case COUNSELLING -> "counselling from " + date;
            case SESSION_START -> "session starts " + date;
            case OTHER -> shorten(next.label(), 60) + ", " + date;
        };
    }

    private static String eventLabel(ExamDateKind kind) {
        return switch (kind) {
            case APPLICATION_START -> "Applications open";
            case APPLICATION_END -> "Last date";
            case LATE_APPLICATION_END -> "Late fee until";
            case ADMIT_CARD -> "Admit cards";
            case EXAM -> "Exam date";
            case RESULT -> "Result";
            case COUNSELLING -> "Counselling";
            case SESSION_START -> "Session starts";
            case OTHER -> "Next date";
        };
    }

    // --- admissions -----------------------------------------------------------------------------------------------------

    /** Open and upcoming admission cycles, one item per official notice (40 Sainik Schools under one NTA notice = one item). */
    private List<UpdateItem> admissionItems(LocalDate today) {
        List<AdmissionDto> cycles = admissions.upcoming(0, 2000).content();
        Map<String, List<AdmissionDto>> byNotice = new LinkedHashMap<>();
        for (AdmissionDto a : cycles) {
            String key = a.officialNotificationUrl() != null ? a.officialNotificationUrl() : a.sourceUrl();
            byNotice.computeIfAbsent(key == null ? "school:" + a.schoolId() : key, k -> new ArrayList<>()).add(a);
        }
        // One school's separate notices for different classes with the same year, status and key date (say Class IX
        // and Class XI, both closing on 8 Jan) read as one update; the first notice stays its source.
        Map<String, List<AdmissionDto>> groups = new LinkedHashMap<>();
        Map<String, String> sourceKeyOf = new LinkedHashMap<>();
        for (Map.Entry<String, List<AdmissionDto>> notice : byNotice.entrySet()) {
            List<AdmissionDto> list = notice.getValue();
            boolean oneSchool = list.stream().map(AdmissionDto::schoolId).distinct().count() == 1;
            String key = oneSchool ? "same:" + list.get(0).schoolId() + "|" + years(list) + "|" + keyDate(list) : notice.getKey();
            groups.computeIfAbsent(key, k -> new ArrayList<>()).addAll(list);
            sourceKeyOf.putIfAbsent(key, notice.getKey());
        }
        List<UpdateItem> items = new ArrayList<>();
        for (Map.Entry<String, List<AdmissionDto>> group : groups.entrySet()) {
            List<AdmissionDto> list = group.getValue();
            List<String> schools = list.stream().map(AdmissionDto::schoolName).distinct().toList();
            boolean open = list.stream().anyMatch(a -> a.status() == AdmissionStatus.OPEN);
            LocalDate eventDate = open
                    ? list.stream().filter(a -> a.status() == AdmissionStatus.OPEN).map(AdmissionDto::applicationEndDate)
                            .filter(Objects::nonNull).min(Comparator.naturalOrder()).orElse(null)
                    : list.stream().map(AdmissionDto::applicationStartDate).filter(Objects::nonNull).min(Comparator.naturalOrder()).orElse(null);
            Instant updatedAt = list.stream().map(AdmissionDto::updatedAt).filter(Objects::nonNull).max(Comparator.naturalOrder()).orElse(null);
            LocalDate publishedOn = updatedAt == null ? null : updatedAt.atZone(INDIA).toLocalDate();
            String classes = classes(list);
            String years = years(list);
            String title;
            String summary;
            String link;
            if (schools.size() == 1) {
                AdmissionDto first = list.get(0);
                title = schools.get(0) + ": " + classes + " admissions " + years;
                summary = (open ? "Applications are open" : "Applications open soon")
                        + (eventDate == null ? "." : (open ? "; last date " : " from ") + eventDate.format(DAY) + ".")
                        + " Dates are from the school's official notice.";
                link = "/schools/" + first.schoolSlug() + "?tab=admissions";
            } else {
                title = (open ? "Admissions open at " : "Admissions opening at ") + schools.size() + " schools: " + classes + " (" + years + ")";
                summary = "Including " + schools.get(0) + ", " + schools.get(1)
                        + (schools.size() > 2 ? " and " + (schools.size() - 2) + " more" : "") + "."
                        + (eventDate == null ? "" : (open ? " Last date " : " Applications from ") + eventDate.format(DAY) + ".");
                link = "/admissions";
            }
            boolean verified = list.stream().allMatch(a -> a.verificationStatus() == VerificationStatus.VERIFIED);
            String sourceKey = sourceKeyOf.get(group.getKey());
            String source = sourceKey.startsWith("school:") ? null : sourceKey;
            ApplicationStatus status = open
                    ? (eventDate != null && !eventDate.isAfter(today.plusDays(ApplicationStatus.CLOSING_SOON_DAYS))
                    ? ApplicationStatus.CLOSING_SOON : ApplicationStatus.OPEN)
                    : ApplicationStatus.OPENING_SOON;
            items.add(new UpdateItem("admissions:" + Integer.toHexString(group.getKey().hashCode()), SiteUpdate.Category.ADMISSION,
                    shorten(title, 160), shorten(summary, 300), null, publishedOn, updatedAt, eventDate,
                    open ? "Last date" : "Applications open", open,
                    badge(today, publishedOn, null, eventDate, open, open), source, null, link, "View Admissions", verified,
                    Origin.ADMISSIONS, "admissions", status, SiteUpdate.NoticeType.OPENING));
        }
        return items;
    }

    private static String years(List<AdmissionDto> list) {
        return list.stream().map(AdmissionDto::academicYear).filter(Objects::nonNull).distinct().sorted().collect(Collectors.joining(", "));
    }

    /** What decides a group's date and badge: open with its last date, or upcoming with its first date. */
    private static String keyDate(List<AdmissionDto> list) {
        boolean open = list.stream().anyMatch(a -> a.status() == AdmissionStatus.OPEN);
        LocalDate date = open
                ? list.stream().filter(a -> a.status() == AdmissionStatus.OPEN).map(AdmissionDto::applicationEndDate)
                        .filter(Objects::nonNull).min(Comparator.naturalOrder()).orElse(null)
                : list.stream().map(AdmissionDto::applicationStartDate).filter(Objects::nonNull).min(Comparator.naturalOrder()).orElse(null);
        return (open ? "open:" : "soon:") + date;
    }

    /** "Class VI" or "Classes VI & IX". */
    private static String classes(List<AdmissionDto> list) {
        List<String> names = list.stream().map(AdmissionDto::className).filter(Objects::nonNull).distinct().toList();
        if (names.isEmpty()) {
            return "School";
        }
        if (names.size() == 1) {
            return names.get(0);
        }
        List<String> bare = names.stream().map(n -> n.replaceFirst("^Class\\s+", "")).toList();
        return "Classes " + String.join(", ", bare.subList(0, bare.size() - 1)) + " & " + bare.get(bare.size() - 1);
    }

    // --- practice -------------------------------------------------------------------------------------------------------

    /** Practice sets added or changed recently, one item per exam and level. */
    private List<UpdateItem> practiceItems(Map<String, ExamSummaryDto> examsBySlug, LocalDate today) {
        Instant since = today.minusDays(PRACTICE_WINDOW_DAYS).atStartOfDay(INDIA).toInstant();
        Map<String, List<PracticeService.PublishedSet>> groups = new LinkedHashMap<>();
        for (PracticeService.PublishedSet s : practice.published()) {
            if (s.summary().examSlug() == null) {
                continue;
            }
            groups.computeIfAbsent(s.summary().examSlug() + "|" + s.summary().level(), k -> new ArrayList<>()).add(s);
        }
        List<UpdateItem> items = new ArrayList<>();
        for (List<PracticeService.PublishedSet> sets : groups.values()) {
            Instant newestChange = sets.stream().map(PracticeService.PublishedSet::updatedAt).filter(Objects::nonNull).max(Comparator.naturalOrder()).orElse(null);
            Instant newestAdded = sets.stream().map(PracticeService.PublishedSet::createdAt).filter(Objects::nonNull).max(Comparator.naturalOrder()).orElse(null);
            if (newestChange == null || newestChange.isBefore(since)) {
                continue;
            }
            PracticeSetSummaryDto first = sets.get(0).summary();
            ExamSummaryDto exam = examsBySlug.get(first.examSlug());
            String name = exam != null ? exam.shortName() : first.examSlug().toUpperCase(Locale.ROOT);
            int questions = sets.stream().mapToInt(s -> s.summary().questionCount()).sum();
            long mocks = sets.stream().filter(s -> s.summary().kind() == PracticeSet.Kind.MOCK).count();
            LocalDate addedOn = newestAdded == null ? null : newestAdded.atZone(INDIA).toLocalDate();
            LocalDate changedOn = newestChange.atZone(INDIA).toLocalDate();
            LocalDate examDate = exam != null && exam.examDate() != null && !exam.examDate().isBefore(today) ? exam.examDate() : null;
            String summary = sets.size() + (sets.size() == 1 ? " set" : " sets")
                    + (mocks > 0 ? " (" + mocks + (mocks == 1 ? " full mock test" : " full mock tests") + ")" : "")
                    + " with " + questions + " original practice questions with explanations, " + first.level() + " level."
                    + " Written by SchoolDhundo; not official questions.";
            String link = DASHBOARD_EXAMS.contains(first.examSlug()) ? dashboardLink(first.examSlug(), first.level())
                    : rmsPrepLink(first.examSlug(), first.level()) != null ? rmsPrepLink(first.examSlug(), first.level())
                    : "/exams/practice?exam=" + first.examSlug();
            items.add(new UpdateItem("practice:" + first.examSlug() + ":" + Integer.toHexString(first.level().hashCode()),
                    SiteUpdate.Category.PREP, name + " practice sets: " + first.level(), shorten(summary, 300), null,
                    addedOn, newestChange, examDate, examDate == null ? null : "Exam date", false,
                    badge(today, addedOn, changedOn, examDate, false, false), null, "SchoolDhundo", link, "Start Practice",
                    false, Origin.PRACTICE, first.examSlug()));
        }
        return items;
    }

    /** A preparation dashboard; AISSEE's Class IX sets (Class VIII level) open its Class 9 view. */
    static String dashboardLink(String examSlug, String level) {
        return "/exams/" + examSlug + ("aissee".equals(examSlug) && "Class VIII".equals(level) ? "?class=9" : "");
    }

    /**
     * RMS CET sets lead to their preparation page (/exams/rms, Class 9 at ?class=9: its Class IX sets are at Class VIII
     * level), which has its own address beside the guide (/exams/rms-cet); null for other exams.
     */
    static String rmsPrepLink(String examSlug, String level) {
        if (!SeoHeadService.RMS_GUIDE.equals("/exams/" + examSlug)) return null;
        return SeoHeadService.RMS_PREP + ("Class VIII".equals(level) ? "?class=9" : "");
    }

    private static String shorten(String text, int max) {
        if (text == null) {
            return null;
        }
        String t = text.replaceAll("\\s+", " ").trim();
        if (t.length() <= max) {
            return t;
        }
        int cut = t.lastIndexOf(' ', max - 1);
        return t.substring(0, cut > max / 2 ? cut : max - 1) + "…";
    }
}
