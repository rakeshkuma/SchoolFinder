package com.indiaschoolfinder.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.indiaschoolfinder.support.AbstractIntegrationTest;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import java.nio.charset.StandardCharsets;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * V48 runs on start against the live exam rows, but a test database is migrated while the exam table is still empty, so its
 * UPDATE never touches a row there. This runs the same SQL on real rows: the named keys are replaced, every other key and the
 * exam's dates are left as they were.
 */
class ExamContentMigrationIT extends AbstractIntegrationTest {

    private static final String V48 = "db/migration/V48__aissee_2027_bulletin_and_jnvst_result_faq.sql";

    @Test
    void theMigrationReplacesOnlyTheKeysItNamesOnExistingRows() throws Exception {
        Integer exams = jdbc.queryForObject("SELECT count(*) FROM exam WHERE slug IN ('aissee', 'jnvst')", Integer.class);
        if (exams == null || exams < 2) {
            mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/v1/admin/exams/import")
                    .header("Authorization", editorToken()).contentType(org.springframework.http.MediaType.APPLICATION_JSON)
                    .content(new ClassPathResource("seed/exams.json").getContentAsString(StandardCharsets.UTF_8)));
        }
        Map<String, Object> before = jdbc.queryForMap("SELECT content::text AS content, last_verified_on FROM exam WHERE slug = 'aissee'");
        Integer datesBefore = jdbc.queryForObject("SELECT count(*) FROM exam_date d JOIN exam e ON e.id = d.exam_id WHERE e.slug = 'aissee'",
                Integer.class);
        try {
            // The live row as it was on 25 Nov 2026, in short: the old eligibility and FAQ, and a key V48 does not name.
            jdbc.update("UPDATE exam SET content = content || '{\"eligibility\": [\"Class VI (2026-27 cycle): old\"], "
                    + "\"faq\": [{\"question\": \"Have the AISSEE-2027 dates been announced?\", \"answer\": \"Not as of 25 October 2026\", "
                    + "\"guidance\": false}], \"languages\": \"kept as edited\"}'::jsonb, last_verified_on = DATE '2026-11-12' WHERE slug = 'aissee'");

            jdbc.execute(new ClassPathResource(V48).getContentAsString(StandardCharsets.UTF_8));

            JsonNode content = objectMapper.readTree(jdbc.queryForObject("SELECT content::text FROM exam WHERE slug = 'aissee'", String.class));
            assertThat(content.get("eligibility").get(0).asText()).startsWith("Class VI (AISSEE-2027, admission 2027-28)");
            assertThat(content.get("faq").toString()).contains("NTA’s public notice of 3 November 2026").doesNotContain("Not as of 25 October");
            // Not named by V48: left exactly as the row had it.
            assertThat(content.get("languages").asText()).isEqualTo("kept as edited");
            assertThat(content.get("pattern").isArray()).isTrue();
            assertThat(jdbc.queryForObject("SELECT last_verified_on::text FROM exam WHERE slug = 'aissee'", String.class)).isEqualTo("2026-11-25");
            assertThat(jdbc.queryForObject("SELECT count(*) FROM exam_date d JOIN exam e ON e.id = d.exam_id WHERE e.slug = 'aissee'",
                    Integer.class)).isEqualTo(datesBefore);
            assertThat(jdbc.queryForObject("SELECT content::text FROM exam WHERE slug = 'jnvst'", String.class))
                    .contains("Is there a waiting list or second list?");
        } finally {
            // Other tests share this database: put the row back as it was.
            jdbc.update("UPDATE exam SET content = ?::jsonb, last_verified_on = ? WHERE slug = 'aissee'", before.get("content"),
                    before.get("last_verified_on"));
        }
    }

    private static final String V60 = "db/migration/V60__exam_notices_2026_12_12.sql";

    /** V60 on rows as they were before 12 Dec 2026: dates move, notices and admit-card dates are added once, other keys stay. */
    @Test
    void decemberNoticesUpdateExistingRowsOnce() throws Exception {
        Integer exams = jdbc.queryForObject("SELECT count(*) FROM exam WHERE slug IN ('aissee', 'rms-cet', 'rimc', 'netarhat')", Integer.class);
        if (exams == null || exams < 4) {
            mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/v1/admin/exams/import")
                    .header("Authorization", editorToken()).contentType(org.springframework.http.MediaType.APPLICATION_JSON)
                    .content(new ClassPathResource("seed/exams.json").getContentAsString(StandardCharsets.UTF_8)));
        }
        String sql = new ClassPathResource(V60).getContentAsString(StandardCharsets.UTF_8);
        String languages = jdbc.queryForObject("SELECT content->>'languages' FROM exam WHERE slug = 'aissee'", String.class);
        // Back to the state of early December: the first AISSEE schedule, no admit-card dates, none of the new notices.
        jdbc.update("UPDATE exam_date d SET starts_on = DATE '2026-12-02', label = 'Last date to apply and pay the fee (11:50 p.m.)' "
                + "FROM exam e WHERE e.id = d.exam_id AND e.slug = 'aissee' AND d.cycle = 'AISSEE-2027' AND d.kind = 'APPLICATION_END'");
        jdbc.update("UPDATE exam_date d SET starts_on = DATE '2026-12-07', ends_on = DATE '2026-12-09', label = 'Correction in particulars' "
                + "FROM exam e WHERE e.id = d.exam_id AND e.slug = 'aissee' AND d.cycle = 'AISSEE-2027' AND d.kind = 'OTHER' AND d.starts_on = DATE '2026-12-10'");
        jdbc.update("DELETE FROM exam_date d USING exam e WHERE e.id = d.exam_id AND e.slug IN ('rms-cet', 'rimc') AND d.kind = 'ADMIT_CARD'");
        jdbc.update("DELETE FROM exam_notice WHERE url LIKE '%Notice_202612%' OR url LIKE '%Notice_20261130212307%' OR url LIKE '%Notice_20261125175249%' "
                + "OR url LIKE '%notice_doc_27112026%' OR url LIKE '%exam_notice_03122026%'");
        jdbc.update("UPDATE exam SET content = content || '{\"fee\": \"old fee\"}'::jsonb, last_verified_on = DATE '2026-11-25' WHERE slug = 'aissee'");
        long noticesBefore = count("SELECT count(*) FROM exam_notice");
        long datesBefore = count("SELECT count(*) FROM exam_date");

        jdbc.execute(sql);

        assertThat(jdbc.queryForObject("SELECT d.starts_on::text FROM exam_date d JOIN exam e ON e.id = d.exam_id "
                + "WHERE e.slug = 'aissee' AND d.cycle = 'AISSEE-2027' AND d.kind = 'APPLICATION_END'", String.class)).isEqualTo("2026-12-05");
        assertThat(jdbc.queryForObject("SELECT d.starts_on || '/' || d.ends_on FROM exam_date d JOIN exam e ON e.id = d.exam_id "
                + "WHERE e.slug = 'aissee' AND d.kind = 'OTHER' AND d.label LIKE 'Correction in particulars%'", String.class)).isEqualTo("2026-12-10/2026-12-12");
        assertThat(jdbc.queryForObject("SELECT d.starts_on::text FROM exam_date d JOIN exam e ON e.id = d.exam_id "
                + "WHERE e.slug = 'rms-cet' AND d.kind = 'ADMIT_CARD'", String.class)).isEqualTo("2026-12-08");
        assertThat(jdbc.queryForObject("SELECT content->>'fee' FROM exam WHERE slug = 'aissee'", String.class)).contains("6–9 Dec 2026");
        assertThat(jdbc.queryForObject("SELECT content->>'languages' FROM exam WHERE slug = 'aissee'", String.class)).isEqualTo(languages);
        assertThat(jdbc.queryForObject("SELECT string_agg(last_verified_on::text, ',' ORDER BY slug) FROM exam "
                + "WHERE slug IN ('aissee', 'rms-cet', 'rimc', 'netarhat')", String.class)).isEqualTo("2026-12-12,2026-12-12,2026-12-12,2026-12-12");
        assertThat(count("SELECT count(*) FROM exam_notice")).isEqualTo(noticesBefore + 7);
        assertThat(count("SELECT count(*) FROM exam_date")).isEqualTo(datesBefore + 2);

        // Running it again changes nothing.
        jdbc.execute(sql);
        assertThat(count("SELECT count(*) FROM exam_notice")).isEqualTo(noticesBefore + 7);
        assertThat(count("SELECT count(*) FROM exam_date")).isEqualTo(datesBefore + 2);
    }

    private static final String V61 = "db/migration/V61__rimc_guide_2026_12_12.sql";

    /** V61 on the RIMC row as it was before: the guide keys change, exam day stays, the result date and city notice come once. */
    @Test
    void rimcGuideUpdatesTheRowOnce() throws Exception {
        Integer exams = jdbc.queryForObject("SELECT count(*) FROM exam WHERE slug = 'rimc'", Integer.class);
        if (exams == null || exams < 1) {
            mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/v1/admin/exams/import")
                    .header("Authorization", editorToken()).contentType(org.springframework.http.MediaType.APPLICATION_JSON)
                    .content(new ClassPathResource("seed/exams.json").getContentAsString(StandardCharsets.UTF_8)));
        }
        String sql = new ClassPathResource(V61).getContentAsString(StandardCharsets.UTF_8);
        String examDay = jdbc.queryForObject("SELECT content->>'examDay' FROM exam WHERE slug = 'rimc'", String.class);
        String verified = jdbc.queryForObject("SELECT last_verified_on::text FROM exam WHERE slug = 'rimc'", String.class);
        jdbc.update("UPDATE exam SET content = content || '{\"fee\": \"old fee\", \"languages\": null}'::jsonb WHERE slug = 'rimc'");
        jdbc.update("DELETE FROM exam_date d USING exam e WHERE e.id = d.exam_id AND e.slug = 'rimc' AND d.kind = 'RESULT'");
        jdbc.update("DELETE FROM exam_notice WHERE url LIKE '%202611171769931499%'");
        long noticesBefore = count("SELECT count(*) FROM exam_notice");
        long datesBefore = count("SELECT count(*) FROM exam_date");

        jdbc.execute(sql);

        assertThat(jdbc.queryForObject("SELECT content->>'fee' FROM exam WHERE slug = 'rimc'", String.class)).contains("₹98,650");
        assertThat(jdbc.queryForObject("SELECT content->>'languages' FROM exam WHERE slug = 'rimc'", String.class)).startsWith("English and Hindi");
        assertThat(jdbc.queryForObject("SELECT jsonb_array_length(content->'faq') FROM exam WHERE slug = 'rimc'", Integer.class)).isEqualTo(11);
        assertThat(jdbc.queryForObject("SELECT content->>'examDay' FROM exam WHERE slug = 'rimc'", String.class)).isEqualTo(examDay);
        assertThat(jdbc.queryForObject("SELECT last_verified_on::text FROM exam WHERE slug = 'rimc'", String.class)).isEqualTo(verified);
        assertThat(jdbc.queryForObject("SELECT d.starts_on || '/' || d.date_precision || '/' || d.confirmed FROM exam_date d JOIN exam e ON e.id = d.exam_id "
                + "WHERE e.slug = 'rimc' AND d.kind = 'RESULT'", String.class)).isEqualTo("2027-02-01/MONTH/false");
        assertThat(count("SELECT count(*) FROM exam_notice")).isEqualTo(noticesBefore + 1);
        assertThat(count("SELECT count(*) FROM exam_date")).isEqualTo(datesBefore + 1);

        // Running it again changes nothing.
        jdbc.execute(sql);
        assertThat(count("SELECT count(*) FROM exam_notice")).isEqualTo(noticesBefore + 1);
        assertThat(count("SELECT count(*) FROM exam_date")).isEqualTo(datesBefore + 1);
    }

    private long count(String sql) {
        Long n = jdbc.queryForObject(sql, Long.class);
        return n == null ? 0 : n;
    }
}
