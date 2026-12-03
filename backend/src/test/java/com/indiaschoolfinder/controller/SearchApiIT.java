package com.indiaschoolfinder.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.indiaschoolfinder.dto.exam.ExamImportRequest;
import com.indiaschoolfinder.dto.practice.PracticeImportRequest;
import com.indiaschoolfinder.service.ExamService;
import com.indiaschoolfinder.service.PracticeService;
import com.indiaschoolfinder.service.search.UniversalSearchService;
import com.indiaschoolfinder.support.AbstractIntegrationTest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** The home page's site-wide search, against the real exam catalogue and practice bank and a few schools. */
class SearchApiIT extends AbstractIntegrationTest {

    @Autowired ExamService examService;
    @Autowired PracticeService practiceService;
    @Autowired UniversalSearchService searchService;

    private JsonNode suggest(String q) throws Exception {
        return body(mockMvc.perform(get("/api/v1/search/suggest").param("q", q))
                .andExpect(status().isOk()).andExpect(header().string("Cache-Control", "max-age=60, public")).andReturn());
    }

    private static List<String> paths(JsonNode r) {
        List<String> out = new ArrayList<>();
        r.get("hits").forEach(h -> out.add(h.get("path").asText()));
        return out;
    }

    private static String first(JsonNode r) {
        return r.get("hits").get(0).get("path").asText();
    }

    @Test
    void findsSchoolsExamsMockTestsAndPagesInEnglishHindiAndHinglish() throws Exception {
        jdbc.execute("TRUNCATE exam RESTART IDENTITY CASCADE");
        jdbc.execute("TRUNCATE practice_set RESTART IDENTITY");
        try (InputStream in = new ClassPathResource("seed/exams.json").getInputStream()) {
            examService.importExams(objectMapper.readValue(in, ExamImportRequest.class));
        }
        try (InputStream in = new ClassPathResource("seed/practice.json").getInputStream()) {
            practiceService.importSets(objectMapper.readValue(in, PracticeImportRequest.class));
        }
        createSchool(school("Delhi Public School Sector 30", Map.of("stateCode", "UP", "city", "Noida", "boardCode", "CBSE")));
        createSchool(school("Apeejay School Saket", Map.of("city", "New Delhi", "boardCode", "CBSE")));
        createSchool(school("Kendriya Vidyalaya Andrews Ganj", Map.of("city", "New Delhi", "boardCode", "CBSE",
                "schoolType", "GOVERNMENT", "network", "KENDRIYA_VIDYALAYA")));
        searchService.refresh();

        // Exams and their mock tests, with typing mistakes and in Hindi.
        assertThat(first(suggest("Netarhat"))).isEqualTo("/exams/netarhat");
        JsonNode typo = suggest("Netrahat");
        assertThat(typo.get("correctedTo").asText()).isEqualTo("netarhat");
        assertThat(first(typo)).isEqualTo("/exams/netarhat");
        assertThat(paths(suggest("Netarhat free ock test")).subList(0, 4)).allMatch(p -> p.startsWith("/exams/practice/netarhat-paper1-mock-"));
        assertThat(first(suggest("Netarhat mock test 3"))).isEqualTo("/exams/practice/netarhat-paper1-mock-3");
        assertThat(first(suggest("netarhat mock test 4"))).isEqualTo("/exams/practice/netarhat-paper1-mock-4");
        assertThat(first(suggest("नेतरहाट मॉक टेस्ट"))).startsWith("/exams/practice/netarhat-paper1-mock-");
        assertThat(first(suggest("Netarhat ka mock test"))).startsWith("/exams/practice/netarhat-paper1-mock-");
        assertThat(paths(suggest("Netarhat entrance exam"))).first().isEqualTo("/exams/netarhat");
        assertThat(first(suggest("AISSEE"))).isEqualTo("/exams/aissee");
        assertThat(first(suggest("Saink school exam"))).isEqualTo("/exams/aissee");
        assertThat(first(suggest("Sainik School free mock test"))).startsWith("/exams/practice/aissee-");
        assertThat(first(suggest("JNV exam"))).isEqualTo("/exams/jnvst");
        assertThat(first(suggest("Navodya entrance exam"))).isEqualTo("/exams/jnvst");
        assertThat(first(suggest("JNV exam syllabus"))).isEqualTo("/exams/jnvst/guide#pattern");
        assertThat(first(suggest("Navodaya syllabus"))).isEqualTo("/exams/jnvst/guide#pattern");
        assertThat(paths(suggest("JNVST question paper"))).anyMatch(p -> p.startsWith("/exams/jnvst/") && (p.endsWith("#papers")
                || p.contains("answer-keys")));
        assertThat(paths(suggest("नवोदय विद्यालय"))).contains("/exams/jnvst");
        assertThat(paths(suggest("Olympiad class 5"))).first().isEqualTo("/exams/olympiad/class-5");
        assertThat(paths(suggest("Class 5 maths olympiad"))).anyMatch(p -> p.startsWith("/exams/practice/olympiad-") || p.equals("/exams/olympiad/class-5"));
        assertThat(paths(suggest("Navodaya exam ki date"))).first().isEqualTo("/exams/jnvst/guide#dates");
        assertThat(first(suggest("Sainik school ka syllabus"))).isEqualTo("/exams/aissee/guide#pattern");
        assertThat(first(suggest("Teacher jobs"))).isEqualTo("/jobs");
        assertThat(first(suggest("Sainik School mock test"))).startsWith("/exams/practice/aissee-");
        assertThat(first(suggest("Best boarding schools in India"))).isIn("/rankings/boarding", "/boarding");

        // Schools: names, abbreviations, places and filters read from the words.
        JsonNode dps = suggest("DPS Noida");
        assertThat(first(dps)).startsWith("/schools/delhi-public-school-sector-30");
        JsonNode cbse = suggest("CBSE schools in Delhi");
        assertThat(cbse.get("hits").get(0).get("title").asText()).isEqualTo("CBSE schools in Delhi");
        assertThat(cbse.get("hits").get(0).get("detail").asText()).isEqualTo("2 schools");
        assertThat(first(cbse)).isEqualTo("/schools?state=DL&board=CBSE#directory");
        assertThat(cbse.get("enterPath").asText()).isEqualTo("/schools?state=DL&board=CBSE#directory");
        assertThat(suggest("KV Delhi").get("hits").get(0).get("title").asText()).isEqualTo("Kendriya Vidyalayas in Delhi");
        assertThat(suggest("Government schools in Delhi").get("hits").get(0).get("detail").asText()).isEqualTo("1 school");

        // Nothing invented, nothing unsafe.
        assertThat(suggest("zzqx").get("hits")).isEmpty();
        assertThat(suggest("<script>alert(1)</script>").get("hits")).isEmpty();
        assertThat(suggest("x".repeat(500)).get("query").asText()).hasSize(100);
        assertThat(suggest("a").get("hits")).isEmpty();
    }
}
