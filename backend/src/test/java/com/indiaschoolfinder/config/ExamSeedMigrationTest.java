package com.indiaschoolfinder.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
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

    private final ObjectMapper json = new ObjectMapper();

    @Test
    void migrationReplacesExactlyTheSeedTextForEachKeyItNames() throws IOException {
        Map<String, JsonNode> seed = new HashMap<>();
        Map<String, String> verified = new HashMap<>();
        for (JsonNode exam : json.readTree(read("seed/exams.json")).get("exams")) {
            seed.put(exam.get("slug").asText(), exam.get("content"));
            verified.put(exam.get("slug").asText(), exam.get("lastVerifiedOn").asText());
        }
        Matcher m = UPDATE.matcher(read(MIGRATION));
        int updates = 0;
        while (m.find()) {
            updates++;
            String slug = m.group(3);
            JsonNode patch = json.readTree(m.group(1).replace("''", "'"));
            assertThat(seed).containsKey(slug);
            assertThat(m.group(2)).as("last_verified_on of " + slug).isEqualTo(verified.get(slug));
            patch.fieldNames().forEachRemaining(key ->
                    assertThat(patch.get(key)).as(slug + "." + key).isEqualTo(seed.get(slug).get(key)));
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
        assertThat(m.group(2)).isEqualTo(netarhat.get("lastVerifiedOn").asText());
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

    private static String read(String path) throws IOException {
        try (InputStream in = ExamSeedMigrationTest.class.getClassLoader().getResourceAsStream(path)) {
            assertThat(in).as(path).isNotNull();
            return new String(in.readAllBytes(), StandardCharsets.UTF_8);
        }
    }
}
