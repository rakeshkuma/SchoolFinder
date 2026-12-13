package com.indiaschoolfinder.service.search;

import com.indiaschoolfinder.dto.exam.ExamDateDto;
import com.indiaschoolfinder.dto.exam.ExamSummaryDto;
import com.indiaschoolfinder.dto.location.SuggestionDto;
import com.indiaschoolfinder.dto.practice.PracticeSetSummaryDto;
import com.indiaschoolfinder.dto.school.SchoolSearchCriteria;
import com.indiaschoolfinder.dto.search.SearchSuggestions;
import com.indiaschoolfinder.dto.search.SearchSuggestions.Category;
import com.indiaschoolfinder.dto.search.SearchSuggestions.Hit;
import com.indiaschoolfinder.dto.update.UpdateDtos.UpdateItem;
import com.indiaschoolfinder.entity.PracticeSet;
import com.indiaschoolfinder.entity.School;
import com.indiaschoolfinder.entity.SiteUpdate;
import com.indiaschoolfinder.enums.SchoolNetwork;
import com.indiaschoolfinder.enums.SchoolType;
import com.indiaschoolfinder.repository.SchoolRepository;
import com.indiaschoolfinder.service.BestPlacesService;
import com.indiaschoolfinder.service.BlogService;
import com.indiaschoolfinder.service.ExamService;
import com.indiaschoolfinder.service.LocationService;
import com.indiaschoolfinder.service.PracticeService;
import com.indiaschoolfinder.service.UpdateFeedService;
import com.indiaschoolfinder.specification.SchoolSpecifications;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.stream.Collectors;

/**
 * The home page's site-wide search: one box for schools, places, entrance exams, mock tests and practice, papers and
 * guides, admissions, exam notices, rankings and jobs.
 *
 * <p>Everything except schools comes from an in-memory index of the site's own published content (exam catalogue,
 * practice sets, the updates feed, guides and the main hub pages), rebuilt from those services every few minutes, so
 * new content becomes searchable without any extra step. Schools and places are looked up in the database with the
 * directory's own filters (trigram-indexed LIKE, a small LIMIT), never loaded into memory. The query is read in
 * English, Hindi or Hinglish, typing mistakes are corrected against the index's own words, and the intent ("mock test",
 * "syllabus", "admit card", "schools in …") decides which kinds of result come first. Nothing is invented: every
 * suggestion is an existing page.</p>
 */
@Slf4j
@Service
public class UniversalSearchService {

    private static final Duration INDEX_TTL = Duration.ofMinutes(5);
    private static final ZoneId INDIA = ZoneId.of("Asia/Kolkata");
    private static final DateTimeFormatter DAY = DateTimeFormatter.ofPattern("d MMM yyyy", Locale.ENGLISH);
    private static final Set<String> PREP_EXAMS = Set.of("jnvst", "aissee", "netarhat");

    /** What a word asks for. */
    enum Intent { PRACTICE, STUDY, UPDATE, ADMISSION, JOB, RANKING, SCHOLARSHIP, EXAM, SCHOOL }

    private static final Map<String, Intent> INTENT = new HashMap<>();

    static {
        put(Intent.PRACTICE, "mock", "test", "practice", "quiz", "prep", "preparation");
        put(Intent.STUDY, "syllabus", "pattern", "paper", "question", "sample", "answer", "key", "guide", "note", "book",
                "material", "study");
        put(Intent.UPDATE, "admit", "card", "result", "date", "form", "application", "notification", "cutoff", "merit",
                "registration", "schedule", "calendar", "notice", "news", "update", "last");
        put(Intent.ADMISSION, "admission", "seat", "lottery", "apply");
        put(Intent.JOB, "job", "teacher", "teaching");
        put(Intent.RANKING, "best", "top", "ranking", "good", "rated");
        put(Intent.SCHOLARSHIP, "scholarship");
        put(Intent.EXAM, "exam", "entrance", "selection");
        put(Intent.SCHOOL, "school", "boarding", "residential", "hostel", "government", "private", "aided",
                "international", "cbse", "icse", "isc", "cisce", "ib", "cambridge", "igcse");
    }

    private static void put(Intent intent, String... words) {
        for (String w : words) {
            INTENT.put(w, intent);
        }
    }

    private static final Map<Intent, Set<Category>> INTENT_CATEGORIES = new EnumMap<>(Map.of(
            Intent.PRACTICE, Set.of(Category.PRACTICE),
            Intent.STUDY, Set.of(Category.STUDY),
            Intent.UPDATE, Set.of(Category.EXAM_UPDATE, Category.ADMISSION),
            Intent.ADMISSION, Set.of(Category.ADMISSION, Category.EXAM),
            Intent.JOB, Set.of(Category.JOB),
            Intent.RANKING, Set.of(Category.RANKING),
            Intent.SCHOLARSHIP, Set.of(Category.SCHOLARSHIP),
            Intent.EXAM, Set.of(Category.EXAM, Category.EXAM_UPDATE),
            Intent.SCHOOL, Set.of(Category.SCHOOL, Category.PLACE, Category.SCHOOL_SEARCH)));

    private static final Map<String, String> BOARDS = Map.of("cbse", "CBSE", "icse", "CISCE", "isc", "CISCE",
            "cisce", "CISCE", "ib", "IB", "cambridge", "CAMBRIDGE", "igcse", "CAMBRIDGE");
    private static final Map<String, String> BOARD_NAMES = Map.of("CBSE", "CBSE", "CISCE", "ICSE/ISC", "IB", "IB",
            "CAMBRIDGE", "Cambridge");
    private static final Map<String, SchoolType> TYPES = Map.of("government", SchoolType.GOVERNMENT,
            "private", SchoolType.PRIVATE, "aided", SchoolType.AIDED, "international", SchoolType.INTERNATIONAL);
    private static final Set<String> BOARDING = Set.of("boarding", "residential", "hostel");

    /** School groups named by their usual words; the longest phrase is tried first. */
    private static final List<Map.Entry<List<String>, SchoolNetwork>> NETWORKS = List.of(
            Map.entry(List.of("jawahar", "navodaya", "vidyalaya"), SchoolNetwork.JAWAHAR_NAVODAYA_VIDYALAYA),
            Map.entry(List.of("rashtriya", "military", "school"), SchoolNetwork.RASHTRIYA_MILITARY_SCHOOL),
            Map.entry(List.of("kendriya", "vidyalaya"), SchoolNetwork.KENDRIYA_VIDYALAYA),
            Map.entry(List.of("navodaya", "vidyalaya"), SchoolNetwork.JAWAHAR_NAVODAYA_VIDYALAYA),
            Map.entry(List.of("sainik", "school"), SchoolNetwork.SAINIK_SCHOOL),
            Map.entry(List.of("eklavya", "model"), SchoolNetwork.EKLAVYA_MODEL_RESIDENTIAL_SCHOOL),
            Map.entry(List.of("kv"), SchoolNetwork.KENDRIYA_VIDYALAYA),
            Map.entry(List.of("kvs"), SchoolNetwork.KENDRIYA_VIDYALAYA),
            Map.entry(List.of("jnv"), SchoolNetwork.JAWAHAR_NAVODAYA_VIDYALAYA),
            Map.entry(List.of("sainik"), SchoolNetwork.SAINIK_SCHOOL),
            Map.entry(List.of("emrs"), SchoolNetwork.EKLAVYA_MODEL_RESIDENTIAL_SCHOOL),
            Map.entry(List.of("rms"), SchoolNetwork.RASHTRIYA_MILITARY_SCHOOL));
    private static final Map<SchoolNetwork, String> NETWORK_NAMES = Map.of(
            SchoolNetwork.KENDRIYA_VIDYALAYA, "Kendriya Vidyalayas",
            SchoolNetwork.JAWAHAR_NAVODAYA_VIDYALAYA, "Jawahar Navodaya Vidyalayas",
            SchoolNetwork.SAINIK_SCHOOL, "Sainik Schools",
            SchoolNetwork.EKLAVYA_MODEL_RESIDENTIAL_SCHOOL, "Eklavya Model Residential Schools",
            SchoolNetwork.RASHTRIYA_MILITARY_SCHOOL, "Rashtriya Military Schools");

    /** Short names of school chains, searched by their full name. */
    private static final Map<String, List<String>> SCHOOL_ABBREVIATIONS = Map.of(
            "dps", List.of("delhi", "public"), "dav", List.of("dav"), "apj", List.of("apeejay"));

    /** Words people use for an exam that its catalogue entry may not contain. */
    private static final Map<String, String> EXAM_ALIASES = Map.of(
            "jnvst", "jnv navodaya navoday jawahar vidyalaya nvs jnvst selection",
            "jnv-class-9", "jnv navodaya jawahar lateral entry",
            "jnv-class-11", "jnv navodaya jawahar lateral entry",
            "aissee", "sainik school aissee nta",
            "rimc", "rimc rashtriya indian military college dehradun",
            "netarhat", "netarhat awasiya vidyalaya jharkhand",
            "rms-cet", "rms rashtriya military school cet",
            "emrs-odisha", "emrs eklavya model residential",
            "kvs-admission", "kv kvs kendriya vidyalaya sangathan lottery");

    /** One searchable page. */
    record Doc(Category category, String title, String detail, String path, Set<String> tokens, String phrase,
               LocalDate date, double weight, Set<String> requires) {
    }

    record Index(List<Doc> docs, Map<String, Integer> frequency, Set<String> examWords, Instant builtAt) {
    }

    private final ExamService exams;
    private final PracticeService practice;
    private final UpdateFeedService updates;
    private final BlogService blog;
    private final LocationService locations;
    private final SchoolRepository schools;
    private final BestPlacesService bestPlaces;
    private final Clock clock;
    private final TransactionTemplate tx;
    private final AtomicBoolean rebuilding = new AtomicBoolean();
    private volatile Index index;

    public UniversalSearchService(ExamService exams, PracticeService practice, UpdateFeedService updates, BlogService blog,
                                  LocationService locations, SchoolRepository schools, BestPlacesService bestPlaces, Clock clock,
                                  PlatformTransactionManager transactions) {
        this.exams = exams;
        this.practice = practice;
        this.updates = updates;
        this.blog = blog;
        this.locations = locations;
        this.schools = schools;
        this.bestPlaces = bestPlaces;
        this.clock = clock;
        this.tx = new TransactionTemplate(transactions);
        this.tx.setReadOnly(true);
    }

    /** Builds the index once the application is up, so the first visitor does not wait for it. */
    @EventListener(ApplicationReadyEvent.class)
    public void warmUp() {
        Thread.ofVirtual().name("search-index").start(this::rebuildQuietly);
    }

    // ------------------------------------------------------------------------------------------------- the query

    @Transactional(readOnly = true)
    public SearchSuggestions suggest(String raw, int limit) {
        String query = SearchText.clean(raw);
        int max = Math.max(1, Math.min(limit, 20));
        List<String> all = SearchText.tokens(query);
        if (query.length() < 2 || all.isEmpty()) {
            return new SearchSuggestions(query, null, List.of(), List.of(), null, null);
        }
        Index idx = index();
        List<String> words = new ArrayList<>();
        boolean corrected = false;
        for (int i = 0; i < all.size(); i++) {
            String t = all.get(i);
            if (SearchText.FILLER.contains(t)) {
                continue;
            }
            String c = correct(t, i == all.size() - 1, idx);
            corrected |= !c.equals(t);
            words.add(c);
        }
        if (words.isEmpty()) {
            return new SearchSuggestions(query, null, List.of(), List.of(), null, null);
        }
        Set<String> terms = new LinkedHashSet<>(words);
        all.stream().filter(t -> !SearchText.FILLER.contains(t)).forEach(terms::add);

        Set<Intent> intents = intentsOf(words);
        // "Sainik School mock test" asks for mock tests and "best boarding schools" for rankings: the word "school" only
        // puts schools first when nothing else is asked for.
        boolean otherIntent = intents.stream().anyMatch(i -> i != Intent.SCHOOL);
        boolean schoolIntent = intents.contains(Intent.SCHOOL) && !otherIntent;

        List<Scored> scored = new ArrayList<>(content(words, intents, idx));
        SchoolPart schoolPart = schools(words, idx, schoolIntent, otherIntent, intents.contains(Intent.RANKING));
        scored.addAll(schoolPart.hits());

        // Best first; a group's place is its best hit, so the client can group without reordering.
        Map<Category, Integer> caps = new EnumMap<>(Category.class);
        Map<Category, Double> groupBest = new EnumMap<>(Category.class);
        scored.sort(Comparator.comparingDouble(Scored::score).reversed());
        List<Scored> kept = new ArrayList<>();
        Set<String> paths = new HashSet<>();
        for (Scored s : scored) {
            int cap = cap(s.hit().category());
            if (caps.getOrDefault(s.hit().category(), 0) >= cap || !paths.add(s.hit().path())) {
                continue;
            }
            caps.merge(s.hit().category(), 1, Integer::sum);
            groupBest.putIfAbsent(group(s.hit().category()), s.score());
            kept.add(s);
        }
        kept.sort(Comparator.comparingDouble((Scored s) -> groupBest.get(group(s.hit().category()))).reversed()
                .thenComparing(Comparator.comparingDouble(Scored::score).reversed()));
        List<Hit> hits = kept.stream().limit(max).map(Scored::hit).toList();

        String enter;
        if (hits.isEmpty()) {
            enter = schoolPart.allPath() != null ? schoolPart.allPath() : "/schools?q=" + encode(query) + "#directory";
        } else {
            Category top = hits.get(0).category();
            boolean schoolTop = top == Category.SCHOOL || top == Category.PLACE || top == Category.SCHOOL_SEARCH;
            enter = schoolTop && schoolPart.allPath() != null ? schoolPart.allPath() : hits.get(0).path();
        }
        String correctedTo = corrected ? String.join(" ", words) : null;
        return new SearchSuggestions(query, correctedTo, List.copyOf(terms), hits, enter, schoolPart.allPath());
    }

    private static Set<Intent> intentsOf(List<String> words) {
        Set<Intent> set = java.util.EnumSet.noneOf(Intent.class);
        words.forEach(w -> {
            Intent i = INTENT.get(w);
            if (i != null) {
                set.add(i);
            }
        });
        return set;
    }

    private static int cap(Category c) {
        return switch (c) {
            case SCHOOL -> 5;
            case PRACTICE, STUDY, JOB -> 4;
            case SCHOOL_SEARCH -> 2;
            default -> 3;
        };
    }

    /** The client's group of a category (schools, places and school searches are one group). */
    private static Category group(Category c) {
        return c == Category.PLACE || c == Category.SCHOOL_SEARCH ? Category.SCHOOL : c;
    }

    /**
     * A word the index does not know, corrected to the nearest one it does ("netrahat" → "netarhat", "navodya" →
     * "navodaya", "ock" → "mock"); words being typed (a prefix of a known word), numbers and short words stay as typed.
     */
    String correct(String word, boolean last, Index idx) {
        if (idx.frequency().containsKey(word) || INTENT.containsKey(word) || !word.chars().allMatch(Character::isLetter)
                || !word.chars().allMatch(c -> c < 128)) {
            return word;
        }
        if (last && word.length() >= 2 && idx.frequency().keySet().stream().anyMatch(k -> k.startsWith(word))) {
            return word;
        }
        int allowed = word.length() == 3 ? 1 : SearchText.allowedMistakes(word);
        if (allowed == 0) {
            return word;
        }
        String best = null;
        int bestDistance = allowed + 1;
        int bestFrequency = -1;
        // Three-letter words are only corrected to search words ("ock" → "mock"), never to names.
        Iterable<String> candidates = word.length() == 3 ? INTENT.keySet() : idx.frequency().keySet();
        for (String k : candidates) {
            if (k.length() < 4 || !k.chars().allMatch(Character::isLetter)) {
                continue;
            }
            int d = SearchText.distance(word, k, allowed);
            int f = idx.frequency().getOrDefault(k, 0);
            if (d < bestDistance || (d == bestDistance && f > bestFrequency)) {
                best = k;
                bestDistance = d;
                bestFrequency = f;
            }
        }
        return best != null && bestDistance <= allowed ? best : word;
    }

    record Scored(Hit hit, double score) {
    }

    // ------------------------------------------------------------------------------------------------ content

    private List<Scored> content(List<String> words, Set<Intent> intents, Index idx) {
        List<String> topics = words.stream().filter(w -> !INTENT.containsKey(w)).toList();
        List<String> asked = words.stream().filter(INTENT::containsKey).toList();
        Set<Category> wanted = new HashSet<>();
        intents.forEach(i -> wanted.addAll(INTENT_CATEGORIES.get(i)));
        String phrase = String.join(" ", words);
        LocalDate today = LocalDate.now(clock.withZone(INDIA));
        String last = words.get(words.size() - 1);

        List<Scored> out = new ArrayList<>();
        for (Doc d : idx.docs()) {
            if (!d.requires().isEmpty() && words.stream().noneMatch(d.requires()::contains)) {
                continue;
            }
            double topicScore = 0;
            boolean all = true;
            for (String t : topics) {
                double m = match(t, t.equals(last), d.tokens());
                if (m == 0) {
                    all = false;
                    break;
                }
                topicScore += m;
            }
            if (!all) {
                continue;
            }
            double intentScore = 0;
            int intentHits = 0;
            for (String a : asked) {
                double m = match(a, a.equals(last), d.tokens());
                if (m > 0) {
                    intentScore += 0.6 * m;
                    intentHits++;
                } else if (wanted.contains(d.category()) && INTENT_CATEGORIES.get(INTENT.get(a)).contains(d.category())) {
                    intentScore += 0.35;
                    intentHits++;
                }
            }
            if (topics.isEmpty() && intentHits == 0) {
                continue;
            }
            // A query of search words only ("mock test", "teacher jobs") needs documents of the wanted kind.
            if (topics.isEmpty() && !wanted.isEmpty() && !wanted.contains(d.category())) {
                continue;
            }
            double score = topicScore * 2 + intentScore + d.weight();
            if (wanted.contains(d.category())) {
                score += 1.0;
            } else if (intents.isEmpty() && d.category() == Category.EXAM) {
                score += 0.4;
            }
            if (!asked.isEmpty() && intentHits < asked.size()) {
                score -= 0.3 * (asked.size() - intentHits);
            }
            if (d.phrase().contains(phrase)) {
                score += 1.5;
            }
            if (d.date() != null) {
                long age = Math.abs(ChronoUnit.DAYS.between(d.date(), today));
                score += age <= 30 ? 0.3 : age <= 90 ? 0.15 : 0;
            }
            out.add(new Scored(new Hit(d.category(), d.title(), d.detail(), d.path()), score));
        }
        return out;
    }

    /** 1 for the word itself, less for the start of a word being typed or a word one mistake away, 0 for none. */
    private static double match(String word, boolean last, Set<String> tokens) {
        if (tokens.contains(word)) {
            return 1.0;
        }
        if (last && word.length() >= 2) {
            for (String t : tokens) {
                if (t.startsWith(word)) {
                    return 0.85;
                }
            }
        }
        if (word.length() >= 5 && word.chars().allMatch(Character::isLetter)) {
            for (String t : tokens) {
                if (t.length() >= 5 && SearchText.distance(word, t, 1) <= 1) {
                    return 0.6;
                }
            }
        }
        return 0;
    }

    // -------------------------------------------------------------------------------------------------- schools

    record SchoolPart(List<Scored> hits, String allPath) {
    }

    private SchoolPart schools(List<String> words, Index idx, boolean schoolIntent, boolean otherIntent, boolean ranking) {
        String board = null;
        SchoolType type = null;
        Boolean boarding = null;
        List<String> rest = new ArrayList<>();
        for (String w : words) {
            if (BOARDS.containsKey(w)) {
                board = BOARDS.get(w);
            } else if (TYPES.containsKey(w)) {
                type = TYPES.get(w);
            } else if (BOARDING.contains(w)) {
                boarding = Boolean.TRUE;
            } else if (!INTENT.containsKey(w) && !w.matches("class\\d+") && !(w.matches("\\d+") && w.length() != 6
                    && w.length() != 11)) {
                rest.add(w);
            }
        }
        SchoolNetwork network = null;
        for (var n : NETWORKS) {
            int at = indexOf(rest, n.getKey());
            if (at >= 0) {
                network = n.getValue();
                for (int i = 0; i < n.getKey().size(); i++) {
                    rest.remove(at);
                }
                break;
            }
        }
        // Exam words name an exam, not a school ("netarhat" stays: it is also a school and a place).
        rest.removeIf(w -> idx.examWords().contains(w) && !w.equals("netarhat") && !w.equals("vidyalaya")
                && !w.equals("navodaya") && !w.equals("sainik") && !w.equals("kendriya"));

        SuggestionDto.PlaceSuggestion place = null;
        int placeWords = 0;
        if (!rest.isEmpty() && rest.stream().allMatch(w -> w.chars().allMatch(Character::isLetter))) {
            for (int n = Math.min(3, rest.size()); n >= 1 && place == null; n--) {
                String phrase = String.join(" ", rest.subList(rest.size() - n, rest.size()));
                if (phrase.length() >= 3) {
                    place = exactPlace(phrase);
                    placeWords = n;
                }
            }
        }
        List<String> name = new ArrayList<>(place == null ? rest : rest.subList(0, rest.size() - placeWords));
        if (name.size() == 1 && SCHOOL_ABBREVIATIONS.containsKey(name.get(0))) {
            name = new ArrayList<>(SCHOOL_ABBREVIATIONS.get(name.get(0)));
        } else if (!name.isEmpty() && SCHOOL_ABBREVIATIONS.containsKey(name.get(0))) {
            List<String> expanded = new ArrayList<>(SCHOOL_ABBREVIATIONS.get(name.get(0)));
            expanded.addAll(name.subList(1, name.size()));
            name = expanded;
        }
        boolean filtered = board != null || type != null || boarding != null || network != null;
        if (name.isEmpty() && place == null && !filtered) {
            return new SchoolPart(List.of(), null);
        }
        String state = place == null ? null : place.stateCode();
        String district = place != null && "DISTRICT".equals(place.type()) ? place.district() : null;
        String city = place != null && "CITY".equals(place.type()) ? place.city() : null;
        String q = String.join(" ", name);
        double base = schoolIntent ? 3.5 : otherIntent ? 1.2 : 2.6;

        List<Scored> hits = new ArrayList<>();
        String allPath = null;
        if (filtered || (place != null && name.isEmpty())) {
            SchoolSearchCriteria c = SchoolSearchCriteria.ofSearch(q.isEmpty() ? null : q, state, district, city, board, type,
                    network, boarding);
            long count = schools.count(spec(c, state));
            allPath = directoryPath(q, state, district, city, board, type, network, boarding);
            if (count > 0 && filtered) {
                hits.add(new Scored(new Hit(Category.SCHOOL_SEARCH, searchTitle(q, board, type, network, boarding, place),
                        count == 1 ? "1 school" : String.format(Locale.ENGLISH, "%,d schools", count), allPath), base + 2.2));
            }
            if (place != null && name.isEmpty() && !filtered) {
                hits.add(new Scored(placeHit(place), base + 2.0));
            }
        }
        if (!name.isEmpty()) {
            SchoolSearchCriteria c = SchoolSearchCriteria.ofSearch(q, state, district, city, board, type, network, boarding);
            List<School> found = schools.findBy(spec(c, state), query -> query.limit(30).all());
            String lower = q.toLowerCase(Locale.ROOT);
            List<String> nameWords = List.copyOf(name);
            List<School> ranked = found.stream()
                    .sorted(Comparator.comparingDouble((School s) -> -nameScore(s, lower, nameWords)).thenComparing(School::getName))
                    .limit(5).toList();
            for (School s : ranked) {
                String where = java.util.stream.Stream.of(s.getLocality(), s.getCity(), s.getStateCode())
                        .filter(x -> x != null && !x.isBlank()).distinct().collect(Collectors.joining(", "));
                hits.add(new Scored(new Hit(Category.SCHOOL, s.getName(), where, "/schools/" + s.getSlug()),
                        base + nameScore(s, lower, nameWords) / 2));
            }
            if (allPath == null) {
                allPath = directoryPath(q, state, district, city, board, type, network, boarding);
            }
            if (place == null && name.size() <= 2 && !filtered) {
                for (SuggestionDto.PlaceSuggestion p : locations.suggestPlaces(q, 3)) {
                    hits.add(new Scored(placeHit(p), base + (norm(p.label()).equals(lower) ? 1.5 : 0.2)));
                }
            }
        }
        if (ranking && schoolIntent && allPath == null) {
            allPath = "/rankings";
        }
        return new SchoolPart(hits, allPath);
    }

    private Specification<School> spec(SchoolSearchCriteria c, String stateCode) {
        return SchoolSpecifications.matching(c, stateCode, List.of(), List.of(), new SchoolSpecifications.Ordering("name", false));
    }

    /** How well a school's own name matches: the whole phrase, its start, and each word. */
    private static double nameScore(School s, String phrase, List<String> words) {
        String n = " " + norm(s.getName()) + " ";
        double score = 0;
        if (n.contains(" " + phrase + " ")) {
            score += 2;
        } else if (n.contains(phrase)) {
            score += 1;
        }
        if (n.startsWith(" " + phrase)) {
            score += 0.5;
        }
        for (String w : words) {
            if (n.contains(" " + w)) {
                score += 0.5;
            }
        }
        return score;
    }

    private static String norm(String s) {
        return s == null ? "" : s.toLowerCase(Locale.ROOT).replaceAll("[^\\p{L}\\p{N}]+", " ").trim();
    }

    private static int indexOf(List<String> list, List<String> phrase) {
        for (int i = 0; i + phrase.size() <= list.size(); i++) {
            if (list.subList(i, i + phrase.size()).equals(phrase)) {
                return i;
            }
        }
        return -1;
    }

    /** A state, district or city named exactly by the phrase ("bihar", "buxar", "noida"), else null. */
    private SuggestionDto.PlaceSuggestion exactPlace(String phrase) {
        SuggestionDto.PlaceSuggestion found = null;
        for (SuggestionDto.PlaceSuggestion p : locations.suggestPlaces(phrase, 6)) {
            String label = norm(p.label());
            if (label.equals(phrase) || label.equals(phrase + " district")) {
                int rank = switch (p.type()) { case "STATE" -> 0; case "DISTRICT" -> 1; default -> 2; };
                int foundRank = found == null ? 9 : switch (found.type()) { case "STATE" -> 0; case "DISTRICT" -> 1; default -> 2; };
                if (rank < foundRank) {
                    found = p;
                }
            }
        }
        return found;
    }

    private static Hit placeHit(SuggestionDto.PlaceSuggestion p) {
        String path = switch (p.type()) {
            case "STATE" -> "/states/" + p.stateSlug();
            case "DISTRICT" -> "/states/" + p.stateSlug() + "/" + p.district();
            default -> "/schools?state=" + p.stateCode() + "&city=" + encode(p.city()) + "#directory";
        };
        return new Hit(Category.PLACE, "Schools in " + p.label(), "STATE".equals(p.type()) ? "State / UT" : p.stateName(), path);
    }

    private static String searchTitle(String q, String board, SchoolType type, SchoolNetwork network, Boolean boarding,
                                      SuggestionDto.PlaceSuggestion place) {
        StringBuilder t = new StringBuilder();
        if (!q.isEmpty()) {
            t.append('"').append(q).append("\" ");
        }
        if (type != null) {
            t.append(switch (type) {
                case GOVERNMENT -> "Government ";
                case PRIVATE -> "Private ";
                case AIDED -> "Government-aided ";
                case INTERNATIONAL -> "International ";
            });
        }
        if (board != null) {
            t.append(BOARD_NAMES.getOrDefault(board, board)).append(' ');
        }
        if (Boolean.TRUE.equals(boarding)) {
            t.append(network == null ? "boarding schools" : "boarding ");
        }
        if (network != null) {
            t.append(NETWORK_NAMES.get(network));
        } else if (!Boolean.TRUE.equals(boarding)) {
            t.append("schools");
        }
        if (place != null) {
            t.append(" in ").append(place.label());
        }
        String s = t.toString().trim();
        return Character.toUpperCase(s.charAt(0)) + s.substring(1);
    }

    private static String directoryPath(String q, String state, String district, String city, String board, SchoolType type,
                                        SchoolNetwork network, Boolean boarding) {
        UriComponentsBuilder b = UriComponentsBuilder.fromPath("/schools");
        if (!q.isEmpty()) b.queryParam("q", q);
        if (state != null) b.queryParam("state", state);
        if (district != null) b.queryParam("district", district);
        if (city != null) b.queryParam("city", city);
        if (board != null) b.queryParam("board", board);
        if (type != null) b.queryParam("schoolType", type.name());
        if (network != null) b.queryParam("network", network.name());
        if (boarding != null) b.queryParam("boarding", "true");
        return b.encode().build().toUriString() + "#directory";
    }

    private static String encode(String s) {
        return UriComponentsBuilder.fromPath("").queryParam("x", s).encode().build().getQuery().substring(2);
    }

    // -------------------------------------------------------------------------------------------------- index

    /**
     * The current index. Only the very first query waits for one to be built; after that an old index keeps answering
     * while a fresh one is built in the background, so no visitor waits for a refresh.
     */
    Index index() {
        Index current = index;
        if (current == null) {
            synchronized (this) {
                if (index == null) {
                    index = build();
                }
                return index;
            }
        }
        if (!current.builtAt().plus(INDEX_TTL).isAfter(clock.instant()) && rebuilding.compareAndSet(false, true)) {
            Thread.ofVirtual().name("search-index").start(() -> {
                try {
                    rebuildQuietly();
                } finally {
                    rebuilding.set(false);
                }
            });
        }
        return current;
    }

    private void rebuildQuietly() {
        try {
            index = tx.execute(status -> build());
        } catch (RuntimeException e) {
            log.warn("Search index refresh failed; keeping the previous one: {}", e.getMessage());
        }
    }

    private Index build() {
        List<Doc> docs = new ArrayList<>();
        Map<String, String> examAliases = new HashMap<>();
        Set<String> examWords = new HashSet<>();

        List<ExamSummaryDto> examList = exams.list(new ExamService.Filter(null, null, null, null, null, null, null, null, null,
                null, null, null), ExamService.Sort.RELEVANCE, 0, 100).content();
        for (int i = 0; i < examList.size(); i++) {
            ExamSummaryDto e = examList.get(i);
            String aliases = e.slug().replace('-', ' ') + " " + e.shortName() + " " + EXAM_ALIASES.getOrDefault(e.slug(), "")
                    + (e.entryClasses() == null ? "" : e.entryClasses().stream().map(c -> " class " + c).collect(Collectors.joining()));
            examAliases.put(e.slug(), aliases);
            examWords.addAll(SearchText.tokens(e.slug().replace('-', ' ') + " " + e.shortName() + " "
                    + EXAM_ALIASES.getOrDefault(e.slug(), "")));
            double order = 0.3 * (1 - (double) i / Math.max(1, examList.size()));
            String guide = "/exams/" + e.slug() + (PREP_EXAMS.contains(e.slug()) ? "/guide" : "");
            ExamDateDto next = e.nextDate();
            String nextText = next == null || next.startsOn() == null ? null : next.label() + ": " + next.startsOn().format(DAY);
            String classes = e.entryClassText() == null ? "Entrance exam" : "Entrance exam · " + e.entryClassText();
            docs.add(doc(Category.EXAM, e.name(), nextText == null ? classes : classes + " · " + nextText, "/exams/" + e.slug(),
                    aliases + " entrance exam admission", null, 0.6 + order));
            docs.add(doc(Category.STUDY, e.shortName() + " syllabus and exam pattern", "Subjects, marks and pattern",
                    guide + "#pattern", aliases + " syllabus pattern subjects marks", null, 0.3 + order));
            if (e.officialPaperCount() > 0) {
                docs.add(doc(Category.STUDY, e.shortName() + " previous papers and answer keys",
                        e.officialPaperCount() + (e.officialPaperCount() == 1 ? " official paper" : " official papers"), guide + "#papers",
                        aliases + " question paper previous year sample answer key official", null, 0.3 + order));
            }
            docs.add(doc(Category.EXAM_UPDATE, e.shortName() + " dates and notices",
                    nextText == null ? "Official dates and notices" : nextText, guide + "#dates",
                    aliases + " date admit card result form application notification registration last cutoff notice",
                    null, 0.2 + order));
        }

        Set<Integer> olympiadClasses = new TreeSet<>();
        for (PracticeSetSummaryDto p : practice.list(null, null)) {
            boolean mock = p.kind() == PracticeSet.Kind.MOCK;
            String detail = mock
                    ? "Full mock test · " + p.questionCount() + " questions" + (p.durationMinutes() == null ? "" : " · " + p.durationMinutes() + " min")
                    : p.questionCount() + " questions · " + p.level();
            String words = p.title() + " " + p.level() + " " + String.join(" ", p.sections() == null ? List.of() : p.sections())
                    + " " + (p.examSlug() == null ? "" : examAliases.getOrDefault(p.examSlug(), p.examSlug()))
                    + (mock ? " mock test full length paper practice" : " practice quiz test")
                    + (p.category() == PracticeSet.Category.OLYMPIAD ? " olympiad" : "");
            docs.add(doc(Category.PRACTICE, p.title(), detail, "/exams/practice/" + p.slug(), words, null, mock ? 0.35 : 0));
            if (mock) {
                docs.add(doc(Category.STUDY, "Printable paper: " + p.title(), "Sample paper to print or save as PDF",
                        "/exams/practice/" + p.slug() + "/paper", words + " sample paper print pdf", null, -0.2,
                        Set.of("paper", "sample", "print", "printable")));
            }
            if (p.category() == PracticeSet.Category.OLYMPIAD) {
                SearchText.tokens(p.level()).stream().filter(t -> t.matches("class\\d+"))
                        .forEach(t -> olympiadClasses.add(Integer.parseInt(t.substring(5))));
            }
        }
        for (int n : olympiadClasses) {
            docs.add(doc(Category.PRACTICE, "Olympiad practice: Class " + n, "Maths, science, English and reasoning",
                    "/exams/olympiad/class-" + n, "olympiad class " + n + " mathematics science english reasoning practice",
                    null, 0.4));
        }

        LocalDate today = LocalDate.now(clock.withZone(INDIA));
        for (UpdateItem u : updates.feed(null, 0, 100).content()) {
            if (u.category() == SiteUpdate.Category.PREP || u.linkPath() == null || !u.linkPath().startsWith("/")) {
                continue;
            }
            String words = u.title() + " " + (u.summary() == null ? "" : u.summary()) + " "
                    + (u.topic() == null ? "" : examAliases.getOrDefault(u.topic(), u.topic()));
            Category c = switch (u.category()) {
                case ADMISSION -> Category.ADMISSION;
                case JOB -> Category.JOB;
                default -> Category.EXAM_UPDATE;
            };
            if (SearchText.tokens(words).contains("scholarship")) {
                c = Category.SCHOLARSHIP;
            }
            LocalDate when = u.eventDate() != null ? u.eventDate() : u.publishedOn();
            String detail = u.eventDate() != null && u.eventLabel() != null ? u.eventLabel() + ": " + u.eventDate().format(DAY)
                    : u.publishedOn() != null ? "Updated " + u.publishedOn().format(DAY) : u.sourceName();
            docs.add(doc(c, u.title(), detail, u.linkPath(), words + (c == Category.JOB ? " job" : ""),
                    u.publishedOn() != null ? u.publishedOn() : today, 0));
        }

        blog.list(null, null, 0, 50).content().forEach(b -> {
            String words = b.title() + " " + b.excerpt() + " " + String.join(" ", b.tags() == null ? List.of() : b.tags());
            // A guide about scholarships is listed with scholarships, not with study material.
            Category c = SearchText.tokens(b.title()).contains("scholarship") ? Category.SCHOLARSHIP : Category.STUDY;
            docs.add(doc(c, b.title(), "Guide", "/blog/" + b.slug(), words + " guide preparation", null, 0.1));
        });

        // "Best schools in Bihar / Noida": only places with published ranks or school lists have such a page.
        for (BestPlacesService.Related place : bestPlaces.all()) {
            if (place.ranked() == 0 && place.listed() == 0) {
                continue;
            }
            String detail = place.ranked() > 0
                    ? place.ranked() + (place.ranked() == 1 ? " ranked school" : " ranked schools")
                    + (place.listed() > 0 ? " · " + place.listed() + " on school lists" : "")
                    : place.listed() + (place.listed() == 1 ? " school" : " schools") + " on school lists";
            docs.add(doc(Category.RANKING, "Best schools in " + place.name(), detail, "/rankings/best-schools-in-" + place.slug(),
                    "best top ranking good school " + place.name(), null, place.kind() == BestPlacesService.Kind.STATE ? 0.4 : 0.3));
        }

        hubs().forEach(h -> docs.add(doc(h.category(), h.title(), h.detail(), h.path(), h.title() + " " + h.words(), null, 0.5)));

        Map<String, Integer> frequency = new HashMap<>();
        docs.forEach(d -> d.tokens().forEach(t -> frequency.merge(t, 1, Integer::sum)));
        log.debug("Search index: {} pages, {} words", docs.size(), frequency.size());
        return new Index(List.copyOf(docs), Map.copyOf(frequency), Set.copyOf(examWords), clock.instant());
    }

    private static Doc doc(Category c, String title, String detail, String path, String words, LocalDate date, double weight) {
        return doc(c, title, detail, path, words, date, weight, Set.of());
    }

    private static Doc doc(Category c, String title, String detail, String path, String words, LocalDate date, double weight,
                           Set<String> requires) {
        Set<String> tokens = new HashSet<>(SearchText.tokens(title + " " + words));
        tokens.removeAll(SearchText.FILLER);
        String phrase = SearchText.tokens(title).stream().filter(t -> !SearchText.FILLER.contains(t)).collect(Collectors.joining(" "));
        return new Doc(c, title, detail, path, Set.copyOf(tokens), phrase, date, weight, requires);
    }

    record HubPage(Category category, String title, String detail, String path, String words) {
    }

    /** The site's main pages, which the content above does not already list. */
    private static List<HubPage> hubs() {
        return List.of(
                new HubPage(Category.EXAM, "All school entrance exams", "Exams for admission to Class 1–11", "/exams",
                        "entrance exam list admission"),
                new HubPage(Category.EXAM_UPDATE, "Entrance exam calendar", "Upcoming dates of all exams", "/exams/calendar",
                        "exam date calendar schedule admit card result form"),
                new HubPage(Category.EXAM, "Exam finder", "Which entrance exams your child can take", "/exams/finder",
                        "exam finder eligible eligibility class"),
                new HubPage(Category.PRACTICE, "Mock tests and practice", "Free mock tests, topic quizzes and a daily quiz",
                        "/exams/practice", "mock test practice quiz daily free online"),
                new HubPage(Category.PRACTICE, "Olympiad practice", "Class-wise Olympiad questions", "/exams/olympiad",
                        "olympiad practice mathematics science english reasoning"),
                new HubPage(Category.STUDY, "Syllabus of school entrance exams", "Subjects and topics of each exam",
                        "/exams/syllabus", "syllabus pattern exam"),
                new HubPage(Category.STUDY, "Question papers and exam resources", "Official papers, answer keys and links",
                        "/exams/resources", "question paper previous year sample answer key official resources"),
                new HubPage(Category.STUDY, "JNVST answer keys 2027: all sets", "Navodaya Class 6 answer keys",
                        "/exams/jnvst/2027-answer-keys", "jnvst jnv navodaya answer key set 2027 class 6"),
                new HubPage(Category.STUDY, "Netarhat answer key 2026-27", "Status for the 6 Dec 2026 exam and marks calculator",
                        com.indiaschoolfinder.service.NetarhatAnswerKeyPage.PATH,
                        "netarhat answer key 2026 2026-27 question paper solution class 6 cut off result"),
                new HubPage(Category.PRACTICE, "JNVST Mental Ability practice", "Figure and reasoning questions",
                        "/exams/jnvst/mental-ability", "jnvst jnv navodaya mental ability reasoning figure practice"),
                // The RMS CET preparation page has its own address beside the exam's guide (/exams/rms-cet).
                new HubPage(Category.PRACTICE, "RMS CET mock tests: Class 6 and 9", "Rashtriya Military Schools practice and study plan",
                        com.indiaschoolfinder.service.SeoHeadService.RMS_PREP,
                        "rms cet rashtriya military school mock test practice preparation class 6 9 sample paper"),
                new HubPage(Category.RANKING, "School rankings in India", "Rankings by state, city and board", "/rankings",
                        "best top ranking school"),
                new HubPage(Category.RANKING, "Best boarding schools", "Boarding school rankings", "/rankings/boarding",
                        "best top ranking boarding residential school"),
                new HubPage(Category.RANKING, "Best government schools", "Government school rankings", "/rankings/government",
                        "best top ranking government school"),
                new HubPage(Category.RANKING, "Government boarding schools", "JNV, Sainik, EMRS and more",
                        "/rankings/government-boarding", "best top ranking government boarding jnv navodaya sainik emrs school"),
                new HubPage(Category.RANKING, "School rankings by state", "Top schools in each state", "/rankings/states",
                        "best top ranking state school"),
                new HubPage(Category.RANKING, "School rankings by board", "CBSE, ICSE, IB and state boards", "/rankings/boards",
                        "best top ranking board cbse icse ib school"),
                new HubPage(Category.ADMISSION, "School admissions", "Open and upcoming admissions", "/admissions",
                        "admission form apply school"),
                new HubPage(Category.ADMISSION, "Admission notifications", "Official admission notices",
                        "/admissions/notifications", "admission notification notice form"),
                new HubPage(Category.ADMISSION, "School admission guide", "Age, documents and steps", "/admissions/guide",
                        "admission guide document age process"),
                new HubPage(Category.JOB, "School and teacher jobs", "Openings at schools", "/jobs",
                        "job teacher teaching vacancy school"),
                new HubPage(Category.SCHOOL_SEARCH, "Boarding schools in India", "Residential schools directory", "/boarding",
                        "boarding residential hostel school"),
                new HubPage(Category.SCHOOL_SEARCH, "Schools near me", "Schools close to a location", "/nearby",
                        "near nearby location school"));
    }

    /** Builds the index now, from content just imported (tests and imports that need it at once). */
    public void refresh() {
        synchronized (this) {
            index = tx.execute(status -> build());
        }
    }
}
