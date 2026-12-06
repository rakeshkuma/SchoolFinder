package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.indiaschoolfinder.dto.common.SchoolListDtos;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;

/**
 * Fees that schools in the compiled lists publish on their own websites (seed/school-fees.json), keyed by list and the
 * school's name in that list. Each fee keeps the school's own session, classes and period, so nothing is estimated.
 */
@Component
public class PublishedFees {

    static final String FILE = "seed/school-fees.json";

    private final Map<String, SchoolListDtos.Fee> byItem = new HashMap<>();
    private final Map<String, List<Named>> byList = new HashMap<>();

    /** A fee with the name of its school, for sentences about a whole list. */
    public record Named(String name, SchoolListDtos.Fee fee) {
    }

    public PublishedFees() {
        this(load());
    }

    PublishedFees(SchoolListDtos.FeeSeed seed) {
        for (SchoolListDtos.FeeSeedItem f : seed.fees()) {
            SchoolListDtos.Fee fee = new SchoolListDtos.Fee(f.session(), f.classes(), f.label(), f.min(), f.max(), f.per(), f.oneTime(),
                    f.refundable(), f.refundableMax(), f.note(), f.source(), seed.checkedOn());
            byItem.put(f.list() + "\n" + f.name(), fee);
            byList.computeIfAbsent(f.list(), k -> new java.util.ArrayList<>()).add(new Named(f.name(), fee));
        }
    }

    static SchoolListDtos.FeeSeed load() {
        try (InputStream in = new ClassPathResource(FILE).getInputStream()) {
            return new ObjectMapper().registerModule(new JavaTimeModule()).readValue(in, SchoolListDtos.FeeSeed.class);
        } catch (IOException e) {
            throw new UncheckedIOException("Cannot read " + FILE, e);
        }
    }

    /** The fee a school publishes, if any. */
    public Optional<SchoolListDtos.Fee> forItem(String listKey, String name) {
        return Optional.ofNullable(byItem.get(listKey + "\n" + name));
    }

    /** The fee a school publishes, whichever list carries it (the same school can sit on several lists). */
    public Optional<SchoolListDtos.Fee> forName(String name) {
        return byItem.entrySet().stream().filter(e -> e.getKey().endsWith("\n" + name)).map(Map.Entry::getValue).findFirst();
    }

    /** Every published fee in a list, in the list's A-to-Z order. */
    public List<Named> forList(String listKey) {
        return byList.getOrDefault(listKey, List.of()).stream().sorted(Comparator.comparing(n -> n.name().toLowerCase(Locale.ROOT))).toList();
    }

    /** The fee for a month, to compare schools that charge per month, quarter or year. */
    static double monthly(int amount, String per) {
        return switch (per) {
            case "QUARTER" -> amount / 3.0;
            case "YEAR" -> amount / 12.0;
            default -> amount;
        };
    }

    /** The lowest and highest fees in a list, compared per month: [lowest, highest]. Empty without fees. */
    public List<Named> range(String listKey) {
        return range(forList(listKey));
    }

    /** The lowest and highest of these fees, compared per month: [lowest, highest]. Empty without fees. */
    public static List<Named> range(List<Named> all) {
        if (all.isEmpty()) return List.of();
        Named low = all.stream().min(Comparator.comparingDouble(n -> monthly(n.fee().min(), n.fee().per()))).orElseThrow();
        Named high = all.stream().max(Comparator.comparingDouble(n -> monthly(n.fee().max(), n.fee().per()))).orElseThrow();
        return List.of(low, high);
    }

    /** "₹1,99,952" */
    public static String rupees(int amount) {
        return "₹" + grouped(amount);
    }

    /** Indian digit grouping, 1,99,952 (the JDK's en-IN format groups in threes). */
    static String grouped(int amount) {
        String d = Integer.toString(amount);
        if (d.length() <= 3) return d;
        StringBuilder s = new StringBuilder(d.substring(d.length() - 3));
        String rest = d.substring(0, d.length() - 3);
        while (rest.length() > 2) {
            s.insert(0, rest.substring(rest.length() - 2) + ",");
            rest = rest.substring(0, rest.length() - 2);
        }
        return s.insert(0, rest + ",").toString();
    }

    /** " a month", " a quarter" or " a year". */
    public static String per(String per) {
        return switch (per) {
            case "QUARTER" -> " a quarter";
            case "YEAR" -> " a year";
            default -> " a month";
        };
    }

    /** "₹14,500–17,500 a month" or "₹1,99,952 a year". */
    public static String amount(SchoolListDtos.Fee f) {
        return (f.min() == f.max() ? rupees(f.min()) : rupees(f.min()) + "–" + grouped(f.max())) + per(f.per());
    }

    /** The answer to "What are the fees of schools in {place}?", from the fees schools publish. */
    public static String rangeAnswer(int schools, String lowSchool, int low, String lowPer, String highSchool, int high, String highPer) {
        if (schools == 1) {
            String fee = low == high && lowPer.equals(highPer) ? rupees(low) + per(lowPer) : rupees(low) + per(lowPer) + " to " + rupees(high) + per(highPer);
            return "One school on this page publishes its fee on its own website: " + lowSchool + ", " + fee
                    + ", in the classes it lists; one-time admission charges are extra. Its card shows the fee, session and source.";
        }
        if (lowSchool.equals(highSchool)) {
            return schools + " schools on this page publish their fees on their own websites. Their regular fees run from "
                    + rupees(low) + per(lowPer) + " to " + rupees(high) + per(highPer) + ", both at " + lowSchool
                    + ", in the classes each school lists; one-time admission charges are extra. Each school's card shows its fee, session and source.";
        }
        return schools + " schools on this page publish their fees on their own websites. Their regular fees run from "
                + rupees(low) + per(lowPer) + " at " + lowSchool + " to " + rupees(high) + per(highPer) + " at " + highSchool
                + ", in the classes each school lists; one-time admission charges are extra. Each school's card shows its fee, session and source.";
    }

    /** "Composite fee 2026-27: ₹14,500–17,500 a month (Class I to XII)" */
    public static String summary(SchoolListDtos.Fee f) {
        return f.label() + " " + f.session() + ": " + amount(f) + " (" + f.classes() + ")";
    }

    /**
     * "One-time charges: ₹30,500, plus a refundable deposit of ₹10,000." or null when the school gives neither. The one-time
     * figure is the school's non-refundable registration and admission fees together.
     */
    public static String oneTime(SchoolListDtos.Fee f) {
        String deposit = f.refundable() == null ? null : rupees(f.refundable())
                + (f.refundableMax() != null && f.refundableMax() > f.refundable() ? "–" + grouped(f.refundableMax()) : "");
        if (f.oneTime() == null) return deposit == null ? null : "Refundable deposit: " + deposit + ".";
        return "One-time charges: " + rupees(f.oneTime()) + (deposit == null ? "" : ", plus a refundable deposit of " + deposit) + ".";
    }
}
