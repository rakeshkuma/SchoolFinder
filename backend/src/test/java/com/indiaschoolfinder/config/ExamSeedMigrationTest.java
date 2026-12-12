package com.indiaschoolfinder.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * V48 corrects the live AISSEE and JNVST guides by replacing a few content keys; seed/exams.json holds the same text for a new
 * database. This keeps the two equal, so a later edit to one cannot leave the live site and a fresh install saying different
 * things (25 Nov 2026: the live AISSEE guide still gave the 2026 age windows and said the 2027 dates were unannounced).
 */
class ExamSeedMigrationTest {

    private static final String MIGRATION = "db/migration/V48__aissee_2027_bulletin_and_jnvst_result_faq.sql";
    private static final Pattern UPDATE = Pattern.compile(
            "SET content = content \\|\\| '(.*?)'::jsonb,\\s*last_verified_on = DATE '([0-9-]+)',.*?WHERE slug = '([a-z0-9-]+)';",
            Pattern.DOTALL);

    private static final String PAPER_NOTE = "db/migration/V51__jnvst_2026_paper_is_the_earlier_pattern.sql";
    private static final Pattern CONTENT_ONLY = Pattern.compile(
            "SET content = content \\|\\| '(.*?)'::jsonb,\\s*updated_at = now\\(\\)\\s*WHERE slug = '([a-z0-9-]+)';", Pattern.DOTALL);

    private static final String LATEST = "db/migration/V60__exam_notices_2026_12_12.sql";
    private static final String RIMC_GUIDE = "db/migration/V61__rimc_guide_2026_12_12.sql";

    private final ObjectMapper json = new ObjectMapper();

    @Test
    void migrationReplacesExactlyTheSeedTextForEachKeyItNames() throws IOException {
        Map<String, JsonNode> seed = new HashMap<>();
        Map<String, String> verified = new HashMap<>();
        for (JsonNode exam : json.readTree(read("seed/exams.json")).get("exams")) {
            seed.put(exam.get("slug").asText(), exam.get("content"));
            verified.put(exam.get("slug").asText(), exam.get("lastVerifiedOn").asText());
        }
        // A key a later migration replaces again (V60: AISSEE's fee, FAQ and links) is checked against that migration instead.
        Map<String, Set<String>> later = replacedKeys(LATEST);
        Matcher m = UPDATE.matcher(read(MIGRATION));
        int updates = 0;
        while (m.find()) {
            updates++;
            String slug = m.group(3);
            JsonNode patch = json.readTree(m.group(1).replace("''", "'"));
            assertThat(seed).containsKey(slug);
            if (!later.containsKey(slug)) {
                assertThat(m.group(2)).as("last_verified_on of " + slug).isEqualTo(verified.get(slug));
            }
            Set<String> replacedLater = later.getOrDefault(slug, Set.of());
            patch.fieldNames().forEachRemaining(key -> {
                if (!replacedLater.contains(key)) {
                    assertThat(patch.get(key)).as(slug + "." + key).isEqualTo(seed.get(slug).get(key));
                }
            });
        }
        assertThat(updates).isEqualTo(2);
    }

    /** V51: the JNVST guide's note on the 2026 paper, which is in the earlier ten-part pattern (read on 27 Nov 2026). */
    @Test
    void jnvstPaperNoteIsTheSeedsAndSaysThePaperIsInTheEarlierPattern() throws IOException {
        Map<String, JsonNode> seed = new HashMap<>();
        for (JsonNode exam : json.readTree(read("seed/exams.json")).get("exams")) {
            seed.put(exam.get("slug").asText(), exam.get("content"));
        }
        Matcher m = CONTENT_ONLY.matcher(read(PAPER_NOTE));
        assertThat(m.find()).isTrue();
        assertThat(m.group(2)).isEqualTo("jnvst");
        JsonNode patch = json.readTree(m.group(1).replace("''", "'"));
        java.util.List<String> keys = new java.util.ArrayList<>();
        patch.fieldNames().forEachRemaining(keys::add);
        assertThat(keys).containsExactly("papers");
        assertThat(patch.get("papers")).isEqualTo(seed.get("jnvst").get("papers"));
        assertThat(patch.get("papers").get(0).get("note").asText()).contains("earlier pattern").contains("9–16, 21–28 and 37–40")
                .hasSizeLessThanOrEqualTo(300);
        assertThat(m.find()).as("one update").isFalse();
    }

    /** V58: Netarhat's admit-card date and notice (no. 408, 25 Nov 2026), as in the seed. */
    @Test
    void netarhatAdmitCardIsTheSeeds() throws IOException {
        JsonNode netarhat = null;
        for (JsonNode exam : json.readTree(read("seed/exams.json")).get("exams")) {
            if ("netarhat".equals(exam.get("slug").asText())) netarhat = exam;
        }
        assertThat(netarhat).isNotNull();
        String migration = read("db/migration/V58__netarhat_admit_card_2026_27.sql");
        Matcher m = UPDATE.matcher(migration);
        assertThat(m.find()).isTrue();
        assertThat(m.group(3)).isEqualTo("netarhat");
        // V60 checked Netarhat again on 12 Dec 2026 and moved last_verified_on on; V58's own date stays as it was.
        assertThat(m.group(2)).isEqualTo("2026-12-02");
        JsonNode content = netarhat.get("content");
        JsonNode patch = json.readTree(m.group(1).replace("''", "'"));
        patch.fieldNames().forEachRemaining(key -> assertThat(patch.get(key)).as(key).isEqualTo(content.get(key)));
        assertThat(patch.size()).isEqualTo(3);

        JsonNode card = null;
        for (JsonNode d : netarhat.get("dates")) {
            if ("ADMIT_CARD".equals(d.get("kind").asText())) card = d;
        }
        assertThat(card).isNotNull();
        assertThat(card.get("startsOn").asText()).isEqualTo("2026-11-30");
        assertThat(migration).contains("starts_on = DATE '" + card.get("startsOn").asText() + "'",
                "label = '" + card.get("label").asText() + "'", "source_url = '" + card.get("sourceUrl").asText() + "'");
        JsonNode notice = netarhat.get("notices").get(0);
        assertThat(migration).contains(notice.get("title").asText(), notice.get("url").asText(),
                "DATE '" + notice.get("publishedOn").asText() + "'");
        // The list of rejected applicants may name children: it is never linked.
        assertThat(migration).doesNotContain("rejctd");
    }

    @Test
    void aisseeGuideNoLongerCarriesTheEarlierCycle() throws IOException {
        String migration = read(MIGRATION);
        assertThat(migration).contains("born 01.04.2015 to 31.03.2017", "born 01.04.2012 to 31.03.2014", "2 December 2026")
                .doesNotContain("31.03.2026", "Not as of 25 October 2026", "AISSEE-2026 application fee");
    }

    /**
     * V60: the notices of 25 Nov – 10 Dec 2026 for AISSEE, RMS CET, RIMC and Netarhat. Its content keys, verification dates,
     * changed dates and new notices are the seed's, so a fresh install and the live site say the same.
     */
    @Test
    void decemberNoticesAreTheSeeds() throws IOException {
        Map<String, JsonNode> exams = new HashMap<>();
        for (JsonNode exam : json.readTree(read("seed/exams.json")).get("exams")) {
            exams.put(exam.get("slug").asText(), exam);
        }
        String migration = read(LATEST);
        Matcher m = UPDATE.matcher(migration);
        List<String> updated = new ArrayList<>();
        while (m.find()) {
            String slug = m.group(3);
            updated.add(slug);
            JsonNode exam = exams.get(slug);
            assertThat(m.group(2)).as("last_verified_on of " + slug).isEqualTo(exam.get("lastVerifiedOn").asText()).isEqualTo("2026-12-12");
            JsonNode patch = json.readTree(m.group(1).replace("''", "'"));
            patch.fieldNames().forEachRemaining(key -> assertThat(patch.get(key)).as(slug + "." + key).isEqualTo(exam.get("content").get(key)));
        }
        assertThat(updated).containsExactly("aissee", "rms-cet", "rimc");
        assertThat(migration).containsPattern("SET last_verified_on = DATE '2026-12-12',\\s*updated_at = now\\(\\)\\s*WHERE slug = 'netarhat';");
        assertThat(exams.get("netarhat").get("lastVerifiedOn").asText()).isEqualTo("2026-12-12");

        List<String> sources = List.of("Notice_20261202190130", "Notice_20261210140310", "Notice_20261208150038",
                "Notice_20261130212307", "Notice_20261125175249", "notice_doc_27112026", "exam_notice_03122026");
        int notices = 0;
        int dates = 0;
        for (String slug : List.of("aissee", "rms-cet", "rimc", "netarhat")) {
            for (JsonNode n : exams.get(slug).get("notices")) {
                if (sources.stream().anyMatch(n.get("url").asText()::contains)) {
                    notices++;
                    assertThat(migration).contains("'" + n.get("title").asText().replace("'", "''") + "'", "'" + n.get("url").asText() + "'",
                            "DATE '" + n.get("publishedOn").asText() + "'", "'" + n.get("kind").asText() + "'");
                }
            }
            for (JsonNode d : exams.get(slug).get("dates")) {
                if (sources.stream().anyMatch(d.get("sourceUrl").asText()::contains)) {
                    dates++;
                    assertThat(migration).contains("'" + d.get("label").asText() + "'", "DATE '" + d.get("startsOn").asText() + "'");
                    if (!d.get("endsOn").isNull()) {
                        assertThat(migration).contains("DATE '" + d.get("endsOn").asText() + "'");
                    }
                }
            }
        }
        assertThat(notices).isEqualTo(7);
        assertThat(dates).isEqualTo(8);
        assertThat(exams.get("aissee").get("content").get("faq").get(0).get("answer").asText())
                .contains("5 December 2026", "6 to 9 December", "10 to 12 December 2026").doesNotContain("until 2 December");
        // The list of rejected Netarhat applicants may name children: it is never linked.
        assertThat(migration).doesNotContain("rejctd");
    }

    /**
     * V61: the RIMC guide from the RIMCEE-2026 Information Bulletin. Its content keys, result date and exam-city notice are
     * the seed's, the numbers match the bulletin, and earlier RIMC content (V60's exam-day key) is left alone.
     */
    @Test
    void rimcGuideIsTheSeeds() throws IOException {
        JsonNode rimc = null;
        for (JsonNode exam : json.readTree(read("seed/exams.json")).get("exams")) {
            if (exam.get("slug").asText().equals("rimc")) rimc = exam;
        }
        assertThat(rimc).isNotNull();
        String migration = read(RIMC_GUIDE);
        Matcher m = CONTENT_ONLY.matcher(migration);
        assertThat(m.find()).isTrue();
        assertThat(m.group(2)).isEqualTo("rimc");
        JsonNode patch = json.readTree(m.group(1).replace("''", "'"));
        Set<String> keys = new HashSet<>();
        patch.fieldNames().forEachRemaining(keys::add);
        assertThat(keys).containsExactlyInAnyOrder("eligibility", "pattern", "syllabus", "selection", "fee", "languages",
                "preparation", "faq", "officialLinks", "sources");
        for (String key : keys) {
            assertThat(patch.get(key)).as("rimc." + key).isEqualTo(rimc.get("content").get(key));
        }
        assertThat(m.find()).as("one content update").isFalse();
        assertThat(replacedKeys(LATEST).get("rimc")).doesNotContainAnyElementsOf(keys);

        // The bulletin's scheme: 125 + 200 + 75 = 400 marks in the written test, then a 50-mark viva-voce.
        JsonNode written = patch.get("pattern").get(0).get("sections");
        int marks = 0;
        for (JsonNode s : written) marks += s.get("marks").asInt();
        assertThat(marks).isEqualTo(400);
        assertThat(patch.get("pattern").get(1).get("sections").get(0).get("marks").asInt()).isEqualTo(50);
        assertThat(patch.get("eligibility").get(0).asText()).contains("2 July 2013", "1 January 2015");
        assertThat(patch.get("fee").asText()).contains("₹98,650", "₹81,850", "₹50,000", "₹1,48,650");
        assertThat(patch.get("faq")).hasSizeGreaterThanOrEqualTo(10);

        int found = 0;
        for (JsonNode d : rimc.get("dates")) {
            if (d.get("kind").asText().equals("RESULT")) {
                found++;
                assertThat(d.get("confirmed").asBoolean()).isFalse();
                assertThat(migration).contains("'" + d.get("label").asText() + "'", "DATE '" + d.get("startsOn").asText() + "'",
                        "'" + d.get("precision").asText() + "'", "'" + d.get("note").asText() + "'", "'" + d.get("sourceUrl").asText() + "'");
            }
        }
        assertThat(found).isEqualTo(1);
        JsonNode city = rimc.get("notices").get(rimc.get("notices").size() - 1);
        assertThat(city.get("url").asText()).endsWith("202611171769931499.pdf");
        assertThat(migration).contains("'" + city.get("title").asText().replace("'", "''") + "'", "DATE '" + city.get("publishedOn").asText() + "'",
                "'" + city.get("url").asText() + "'");
        assertThat(migration).doesNotContain("last_verified_on");
    }

    private Map<String, Set<String>> replacedKeys(String path) throws IOException {
        Map<String, Set<String>> keys = new HashMap<>();
        Matcher m = UPDATE.matcher(read(path));
        while (m.find()) {
            Set<String> names = new HashSet<>();
            json.readTree(m.group(1).replace("''", "'")).fieldNames().forEachRemaining(names::add);
            keys.put(m.group(3), names);
        }
        return keys;
    }

    private static String read(String path) throws IOException {
        try (InputStream in = ExamSeedMigrationTest.class.getClassLoader().getResourceAsStream(path)) {
            assertThat(in).as(path).isNotNull();
            return new String(in.readAllBytes(), StandardCharsets.UTF_8);
        }
    }
}
