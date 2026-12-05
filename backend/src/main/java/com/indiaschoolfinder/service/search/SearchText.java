package com.indiaschoolfinder.service.search;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;

/**
 * Turns what a visitor types (English, Hindi or Hinglish, with plurals, abbreviations and class numbers in any form)
 * into canonical lower-case tokens, so the query and the indexed content are compared word for word. Pure functions,
 * no state: the same text always gives the same tokens.
 */
public final class SearchText {

    private SearchText() {
    }

    /** The longest query that is read; anything after it is ignored. */
    public static final int MAX_QUERY = 100;

    private static final Pattern SPLIT = Pattern.compile("[^\\p{L}\\p{M}\\p{N}]+");

    /** Hindi words and phrases (longest first) and their English search words; an empty value drops the word. */
    private static final Map<String, String> HINDI = new LinkedHashMap<>();

    static {
        String[][] pairs = {
                {"प्रवेश परीक्षा", "entrance exam"}, {"प्रवेश पत्र", "admit card"}, {"एडमिट कार्ड", "admit card"},
                {"प्रश्न पत्र", "question paper"}, {"प्रश्नपत्र", "question paper"}, {"उत्तर कुंजी", "answer key"},
                {"आंसर की", "answer key"}, {"उत्तर प्रदेश", "uttar pradesh"}, {"मध्य प्रदेश", "madhya pradesh"},
                {"नवोदय", "navodaya"}, {"विद्यालयों", "vidyalaya"}, {"विद्यालय", "vidyalaya"}, {"नेतरहाट", "netarhat"},
                {"सैनिक", "sainik"}, {"स्कूलों", "school"}, {"स्कूल", "school"}, {"मॉक", "mock"}, {"मोक", "mock"},
                {"टेस्ट", "test"}, {"प्रवेश", "admission"}, {"दाखिला", "admission"}, {"एडमिशन", "admission"},
                {"परीक्षा", "exam"}, {"एग्जाम", "exam"}, {"बिहार", "bihar"}, {"झारखंड", "jharkhand"}, {"झारखण्ड", "jharkhand"},
                {"दिल्ली", "delhi"}, {"राजस्थान", "rajasthan"}, {"अच्छे", "best"}, {"अच्छा", "best"}, {"अच्छी", "best"},
                {"सबसे", ""}, {"सर्वश्रेष्ठ", "best"}, {"टॉप", "top"}, {"सिलेबस", "syllabus"}, {"पाठ्यक्रम", "syllabus"},
                {"परिणाम", "result"}, {"रिजल्ट", "result"}, {"ओलंपियाड", "olympiad"}, {"ओलम्पियाड", "olympiad"},
                {"नौकरियां", "job"}, {"नौकरियाँ", "job"}, {"नौकरी", "job"}, {"भर्ती", "job"}, {"शिक्षक", "teacher"},
                {"केंद्रीय", "kendriya"}, {"केन्द्रीय", "kendriya"}, {"जवाहर", "jawahar"}, {"कक्षा", "class"},
                {"गणित", "mathematics"}, {"विज्ञान", "science"}, {"हिंदी", "hindi"}, {"हिन्दी", "hindi"},
                {"अंग्रेजी", "english"}, {"छात्रवृत्ति", "scholarship"}, {"सरकारी", "government"}, {"निजी", "private"},
                {"आवासीय", "residential"}, {"बोर्डिंग", "boarding"}, {"रैंकिंग", "ranking"}, {"तारीख", "date"},
                {"तिथि", "date"}, {"फॉर्म", "form"}, {"आवेदन", "application"}, {"अभ्यास", "practice"},
                {"तैयारी", "preparation"}, {"मुफ्त", "free"}, {"मुफ़्त", "free"}, {"फ्री", "free"}, {"प्रश्न", "question"},
                {"पेपर", "paper"}, {"के", ""}, {"का", ""}, {"की", ""}, {"में", ""}, {"मे", ""}, {"और", ""}, {"लिए", ""},
        };
        for (String[] p : pairs) {
            HINDI.put(p[0], p[1]);
        }
    }

    /** Plurals, spellings and Hinglish forms that mean the same search word. */
    private static final Map<String, String> CANONICAL = Map.ofEntries(
            Map.entry("schools", "school"), Map.entry("skool", "school"), Map.entry("exams", "exam"),
            Map.entry("examination", "exam"), Map.entry("examinations", "exam"), Map.entry("pariksha", "exam"),
            Map.entry("tests", "test"), Map.entry("mocks", "mock"), Map.entry("papers", "paper"),
            Map.entry("questions", "question"), Map.entry("results", "result"), Map.entry("keys", "key"),
            Map.entry("jobs", "job"), Map.entry("vacancy", "job"), Map.entry("vacancies", "job"),
            Map.entry("recruitment", "job"), Map.entry("naukri", "job"), Map.entry("bharti", "job"),
            Map.entry("careers", "job"), Map.entry("career", "job"), Map.entry("teachers", "teacher"),
            Map.entry("admissions", "admission"), Map.entry("dakhila", "admission"), Map.entry("pravesh", "admission"),
            Map.entry("rankings", "ranking"), Map.entry("rank", "ranking"), Map.entry("ranked", "ranking"),
            Map.entry("scholarships", "scholarship"), Map.entry("maths", "mathematics"), Map.entry("math", "mathematics"),
            Map.entry("ganit", "mathematics"), Map.entry("vigyan", "science"), Map.entry("olympiads", "olympiad"),
            Map.entry("vidyalayas", "vidyalaya"), Map.entry("navoday", "navodaya"), Map.entry("kendriy", "kendriya"),
            Map.entry("syllabi", "syllabus"), Map.entry("patterns", "pattern"), Map.entry("dates", "date"),
            Map.entry("forms", "form"), Map.entry("cards", "card"), Map.entry("quizzes", "quiz"),
            Map.entry("govt", "government"), Map.entry("sarkari", "government"), Map.entry("pvt", "private"),
            Map.entry("notifications", "notification"), Map.entry("guides", "guide"), Map.entry("notes", "note"),
            Map.entry("std", "class"), Map.entry("standard", "class"), Map.entry("kaksha", "class"),
            Map.entry("pyq", "paper"), Map.entry("pyqs", "paper"), Map.entry("mocktest", "mock"));

    /** Words that carry no meaning for the search ("Netarhat ka mock test", "schools in Delhi", "free"). */
    static final Set<String> FILLER = Set.of(
            "ka", "ki", "ke", "ko", "me", "mein", "se", "hai", "kya", "kab", "kaise", "kitna", "wala", "wali", "wale",
            "aur", "or", "and", "the", "a", "an", "of", "for", "in", "on", "at", "to", "with", "about", "list", "free",
            "online", "india", "indian", "all", "how", "what", "when", "where", "which", "is", "are", "my", "near",
            "nearby", "latest", "new", "2025", "2026", "2027", "202627", "2026-27", "download", "pdf", "link");

    private static final Map<String, Integer> ROMAN = Map.ofEntries(
            Map.entry("i", 1), Map.entry("ii", 2), Map.entry("iii", 3), Map.entry("iv", 4), Map.entry("v", 5),
            Map.entry("vi", 6), Map.entry("vii", 7), Map.entry("viii", 8), Map.entry("ix", 9), Map.entry("x", 10),
            Map.entry("xi", 11), Map.entry("xii", 12));

    private static final Pattern ORDINAL = Pattern.compile("(\\d{1,2})(st|nd|rd|th)");

    /** The query as typed, made safe: trimmed, at most {@link #MAX_QUERY} characters, NFC. */
    public static String clean(String raw) {
        if (raw == null) {
            return "";
        }
        String s = Normalizer.normalize(raw, Normalizer.Form.NFC).replaceAll("\\p{Cntrl}", " ").trim();
        return s.length() > MAX_QUERY ? s.substring(0, MAX_QUERY) : s;
    }

    /** Hindi digits and words in their English search form; Latin text is only lower-cased. */
    static String translate(String text) {
        StringBuilder digits = new StringBuilder(text.length());
        for (char c : text.toCharArray()) {
            digits.append(c >= '०' && c <= '९' ? (char) ('0' + (c - '०')) : c);
        }
        String s = " " + SPLIT.matcher(digits.toString().toLowerCase(Locale.ROOT)).replaceAll(" ") + " ";
        for (Map.Entry<String, String> e : HINDI.entrySet()) {
            if (s.contains(e.getKey())) {
                s = s.replace(" " + e.getKey() + " ", " " + e.getValue() + " ");
            }
        }
        return s.trim();
    }

    /**
     * Canonical tokens of a text, fillers included (callers decide what to drop). "Class 5", "class V", "5th" and
     * "V" after "class" all become "class5"; plurals and spellings take their canonical form.
     */
    public static List<String> tokens(String text) {
        String[] words = translate(text == null ? "" : text).split(" ");
        List<String> out = new ArrayList<>(words.length);
        for (int i = 0; i < words.length; i++) {
            String w = words[i];
            if (w.isBlank()) {
                continue;
            }
            w = CANONICAL.getOrDefault(w, w);
            if (w.equals("class") && i + 1 < words.length) {
                Integer n = classNumber(words[i + 1]);
                if (n != null) {
                    out.add("class" + n);
                    i++;
                    continue;
                }
            }
            var ordinal = ORDINAL.matcher(w);
            if (ordinal.matches() && Integer.parseInt(ordinal.group(1)) <= 12) {
                out.add("class" + Integer.parseInt(ordinal.group(1)));
                continue;
            }
            if (w.matches("class\\d{1,2}")) {
                out.add(w);
                continue;
            }
            out.add(w);
        }
        return out;
    }

    private static Integer classNumber(String w) {
        if (w.matches("\\d{1,2}")) {
            int n = Integer.parseInt(w);
            return n >= 1 && n <= 12 ? n : null;
        }
        var ordinal = ORDINAL.matcher(w);
        if (ordinal.matches()) {
            int n = Integer.parseInt(ordinal.group(1));
            return n >= 1 && n <= 12 ? n : null;
        }
        return ROMAN.get(w);
    }

    /** Optimal-string-alignment distance (insertions, deletions, substitutions and swaps of neighbours), capped. */
    public static int distance(String a, String b, int max) {
        if (Math.abs(a.length() - b.length()) > max) {
            return max + 1;
        }
        int[][] d = new int[a.length() + 1][b.length() + 1];
        for (int i = 0; i <= a.length(); i++) {
            d[i][0] = i;
        }
        for (int j = 0; j <= b.length(); j++) {
            d[0][j] = j;
        }
        for (int i = 1; i <= a.length(); i++) {
            int rowMin = Integer.MAX_VALUE;
            for (int j = 1; j <= b.length(); j++) {
                int cost = a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1;
                int v = Math.min(Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1), d[i - 1][j - 1] + cost);
                if (i > 1 && j > 1 && a.charAt(i - 1) == b.charAt(j - 2) && a.charAt(i - 2) == b.charAt(j - 1)) {
                    v = Math.min(v, d[i - 2][j - 2] + 1);
                }
                d[i][j] = v;
                rowMin = Math.min(rowMin, v);
            }
            if (rowMin > max) {
                return max + 1;
            }
        }
        return d[a.length()][b.length()];
    }

    /** How many typing mistakes a word of this length may contain and still be corrected. */
    static int allowedMistakes(String word) {
        int n = word.length();
        return n < 4 ? 0 : n < 8 ? 1 : 2;
    }
}
