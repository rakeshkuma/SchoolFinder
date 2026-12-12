package com.indiaschoolfinder.notifications.opportunity;

import com.indiaschoolfinder.entity.SiteUpdate;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

/**
 * The free-text search of /jobs, read the way people type it: "teacher jobs in Delhi", "PGT computer science",
 * "govt teacher vacancy Bihar", "स्कूल क्लर्क भर्ती". Words that only say "a job" (jobs, vacancy, recruitment, भर्ती, near
 * me…) are dropped; every remaining word must match the notice: its title, school or institution, city, state, subjects or
 * posts. A few words stand for a fact rather than text: "government" / "private" / "boarding" for the kind of school,
 * "teacher" / "non-teaching" for the kind of staff, a state's name for the state. Hindi words and common short forms
 * (KVS, JNV, maths, PT) are read as their English equivalents. Nothing is guessed: a word that matches nothing excludes
 * the notice.
 */
public final class JobSearchQuery {

    private static final Set<String> STOP = Set.of("job", "jobs", "vacancy", "vacancies", "vacant", "recruitment", "recruitments",
            "bharti", "bharati", "naukri", "post", "posts", "opening", "openings", "hiring", "career", "careers", "notification",
            "notice", "latest", "new", "today", "apply", "online", "offline", "in", "at", "for", "near", "me", "the", "of", "and",
            "or", "to", "a", "an", "with", "on", "any", "current", "all", "school", "schools", "2025", "2026", "2027", "2028",
            "vacancy2026", "list", "form", "india", "indian", "sarkari", "wala", "ki", "ka", "ke", "mein", "se",
            "भर्ती", "वैकेंसी", "नौकरी", "नौकरियां", "नौकरियाँ", "रिक्ति", "रिक्तियां", "पद", "स्कूल", "में", "की", "का", "के", "विद्यालयों");

    /** Hindi words and short forms, as the English word a notice uses. */
    private static final Map<String, String> SAME = Map.ofEntries(
            Map.entry("शिक्षक", "teacher"), Map.entry("अध्यापक", "teacher"), Map.entry("टीचर", "teacher"), Map.entry("teachers", "teacher"),
            Map.entry("teaching", "teacher"), Map.entry("faculty", "teacher"), Map.entry("shikshak", "teacher"),
            Map.entry("कंप्यूटर", "computer"), Map.entry("कम्प्यूटर", "computer"), Map.entry("cs", "computer"),
            Map.entry("गणित", "math"), Map.entry("maths", "math"), Map.entry("mathematics", "math"),
            Map.entry("अंग्रेज़ी", "english"), Map.entry("अंग्रेजी", "english"), Map.entry("हिंदी", "hindi"), Map.entry("हिन्दी", "hindi"),
            Map.entry("संस्कृत", "sanskrit"), Map.entry("विज्ञान", "science"), Map.entry("प्रधानाचार्य", "principal"),
            Map.entry("प्राचार्य", "principal"), Map.entry("लिपिक", "cler"), Map.entry("क्लर्क", "cler"), Map.entry("clerk", "cler"),
            Map.entry("clerical", "cler"), Map.entry("ldc", "cler"), Map.entry("udc", "cler"), Map.entry("पुस्तकालयाध्यक्ष", "librar"),
            Map.entry("library", "librar"), Map.entry("librarian", "librar"),
            Map.entry("केंद्रीय", "kendriya"), Map.entry("kvs", "kendriya"), Map.entry("kv", "kendriya"), Map.entry("नवोदय", "navodaya"),
            Map.entry("nvs", "navodaya"), Map.entry("jnv", "navodaya"), Map.entry("सैनिक", "sainik"), Map.entry("pt", "physical"),
            Map.entry("pti", "physical"), Map.entry("pet", "physical"), Map.entry("pe", "physical"), Map.entry("sports", "physical"),
            Map.entry("सरकारी", "government"), Map.entry("govt", "government"), Map.entry("प्राइवेट", "private"), Map.entry("निजी", "private"),
            Map.entry("pvt", "private"), Map.entry("residential", "boarding"), Map.entry("आवासीय", "boarding"),
            Map.entry("counselor", "counsel"), Map.entry("counsellor", "counsel"), Map.entry("accountant", "account"),
            Map.entry("accounts", "account"), Map.entry("it", "it_support"));

    private static final Map<String, String> STATES = Map.ofEntries(
            Map.entry("AN", "andaman and nicobar islands"), Map.entry("AP", "andhra pradesh"), Map.entry("AR", "arunachal pradesh"),
            Map.entry("AS", "assam"), Map.entry("BR", "bihar"), Map.entry("CH", "chandigarh"), Map.entry("CG", "chhattisgarh"),
            Map.entry("DN", "dadra and nagar haveli and daman and diu"), Map.entry("DL", "delhi"), Map.entry("GA", "goa"),
            Map.entry("GJ", "gujarat"), Map.entry("HR", "haryana"), Map.entry("HP", "himachal pradesh"), Map.entry("JK", "jammu and kashmir"),
            Map.entry("JH", "jharkhand"), Map.entry("KA", "karnataka"), Map.entry("KL", "kerala"), Map.entry("LA", "ladakh"),
            Map.entry("LD", "lakshadweep"), Map.entry("MP", "madhya pradesh"), Map.entry("MH", "maharashtra"), Map.entry("MN", "manipur"),
            Map.entry("ML", "meghalaya"), Map.entry("MZ", "mizoram"), Map.entry("NL", "nagaland"), Map.entry("OD", "odisha orissa"),
            Map.entry("PY", "puducherry pondicherry"), Map.entry("PB", "punjab"), Map.entry("RJ", "rajasthan"), Map.entry("SK", "sikkim"),
            Map.entry("TN", "tamil nadu"), Map.entry("TS", "telangana"), Map.entry("TG", "telangana"), Map.entry("TR", "tripura"),
            Map.entry("UP", "uttar pradesh"), Map.entry("UK", "uttarakhand"), Map.entry("UT", "uttarakhand"), Map.entry("WB", "west bengal"));

    private JobSearchQuery() {
    }

    /** The words of a query that must match, after dropping the ones that only say "a job". */
    static List<String> words(String q) {
        List<String> out = new ArrayList<>();
        if (q == null) return out;
        String[] raw = q.toLowerCase(Locale.ROOT).replace("non-teaching", "nonteaching").replace("non teaching", "nonteaching")
                .split("[^\\p{L}\\p{M}\\p{N}]+");
        for (String w : raw) {
            if (w.isBlank() || STOP.contains(w)) continue;
            out.add(SAME.getOrDefault(w, w));
        }
        return out;
    }

    /** True when every word of the query matches this notice (a query of only "job" words matches every notice). */
    public static boolean matches(String q, SiteUpdate u) {
        List<String> words = words(q);
        if (words.isEmpty()) return true;
        String state = u.getStateCode() == null ? "" : STATES.getOrDefault(u.getStateCode().toUpperCase(Locale.ROOT), "");
        String hay = String.join(" ", Objects.toString(u.getTitle(), ""), Objects.toString(u.getInstitutionName(), ""),
                Objects.toString(u.getSourceName(), ""), Objects.toString(u.getCity(), ""), Objects.toString(u.getSubjects(), ""),
                Objects.toString(u.getPostTypes(), ""), state).toLowerCase(Locale.ROOT);
        SiteUpdate.StaffKind kind = u.getStaffKind();
        for (String w : words) {
            boolean ok = switch (w) {
                case "government" -> u.getSector() == SiteUpdate.Sector.GOVERNMENT;
                case "private" -> u.getSector() == SiteUpdate.Sector.PRIVATE;
                case "boarding" -> Boolean.TRUE.equals(u.getBoarding());
                case "teacher" -> kind == SiteUpdate.StaffKind.TEACHING || kind == SiteUpdate.StaffKind.MIXED || hay.contains("teach");
                case "nonteaching" -> kind == SiteUpdate.StaffKind.NON_TEACHING || kind == SiteUpdate.StaffKind.MIXED;
                default -> hay.contains(w);
            };
            if (!ok) return false;
        }
        return true;
    }
}
