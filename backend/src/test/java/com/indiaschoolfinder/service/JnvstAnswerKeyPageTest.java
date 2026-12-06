package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * The JNVST 2027 answer key page's content (tools/practice/jnvst/answer-key-2027.mjs): the app and the server read the
 * same file, all 80 answers are the ones checked against the Set F booklet, and every text is in English and Hindi.
 */
class JnvstAnswerKeyPageTest {

    /** Checked against the Set F (Hindi) booklet on 28 Nov 2026; the frontend test pins the same line. */
    static final String VERIFIED_KEY = "BBBDDCADCCBBCDBDCDAB" + "BACBCDBADBDCCBCCBBDA" + "ACABBAAACCBBAABCBCBB" + "CDACDCCACBACBACCCBCD";

    private static final ObjectMapper MAPPER = new ObjectMapper().findAndRegisterModules();
    private static final JnvstAnswerKeyPage.Content PAGE = JnvstAnswerKeyPage.load(MAPPER);

    @Test
    void theAppAndTheServerReadTheSameContent() throws Exception {
        String server = new ClassPathResource(JnvstAnswerKeyPage.RESOURCE).getContentAsString(StandardCharsets.UTF_8);
        String app = Files.readString(Path.of("..", "frontend", "src", "content", "jnvstAnswerKey2027.json"), StandardCharsets.UTF_8);
        assertThat(app.replace("\r\n", "\n")).as("re-run node tools/practice/jnvst/answer-key-2027.mjs")
                .isEqualTo(server.replace("\r\n", "\n"));
    }

    @Test
    void eightyQuestionsInFourPartsWithTheVerifiedAnswers() {
        assertThat(PAGE.questions()).hasSize(80);
        assertThat(PAGE.key()).isEqualTo(VERIFIED_KEY);
        assertThat(PAGE.sections()).extracting(JnvstAnswerKeyPage.Section::id).containsExactly("mat", "evs", "arith", "lang");
        for (JnvstAnswerKeyPage.Section s : PAGE.sections()) {
            assertThat(PAGE.questions()).filteredOn(q -> q.section().equals(s.id())).hasSize(20)
                    .allMatch(q -> q.n() >= s.first() && q.n() <= s.last());
        }
        assertThat(PAGE.questions()).allMatch(q -> PAGE.checks().containsKey(q.check()));
    }

    @Test
    void everyTextIsInEnglishAndHindiAndTheHeadFitsTheSearchResult() {
        assertThat(PAGE.title().length()).isLessThanOrEqualTo(SeoHeadService.TITLE_MAX);
        assertThat(PAGE.description().length()).isLessThanOrEqualTo(SeoHeadService.DESCRIPTION_MAX);
        assertThat(PAGE.description()).startsWith("Unofficial");
        for (JnvstAnswerKeyPage.Question q : PAGE.questions()) {
            assertThat(List.of(q.asks(), q.answerText(), q.why())).as("question " + q.n()).allMatch(JnvstAnswerKeyPageTest::bilingual);
        }
        assertThat(PAGE.faq()).hasSizeGreaterThanOrEqualTo(8).allMatch(f -> bilingual(f.q()) && bilingual(f.a()));
        assertThat(PAGE.sections()).allMatch(s -> bilingual(s.name()) && bilingual(s.analysis()));
        assertThat(PAGE.official()).hasSize(3).allMatch(o -> bilingual(o.label()) && bilingual(o.value()));
        assertThat(List.of(PAGE.heading(), PAGE.intro(), PAGE.setNote(), PAGE.method(), PAGE.share())).allMatch(JnvstAnswerKeyPageTest::bilingual);
    }

    @Test
    void theMarkingIsTheProspectusOneAndTheDatesAreIndian() {
        assertThat(PAGE.scoring().perCorrect()).isEqualTo(1.25);
        assertThat(PAGE.scoring().negative()).isZero();
        assertThat(PAGE.scoring().qualifying()).extracting(JnvstAnswerKeyPage.Qualifying::min).containsExactly(14, 7, 7);
        // The wording the calculator must show under every estimate.
        assertThat(PAGE.scoring().disclaimer().en()).startsWith("This is an estimated score based on an independently prepared "
                + "answer key. The official examination result may differ.");
        assertThat(PAGE.verifiedOn()).isEqualTo(LocalDate.of(2026, 11, 28));
        // The stored time is India time; the day shown and sent to search engines is India's, not UTC's.
        assertThat(PAGE.updatedInIndia().getOffset().getTotalSeconds()).isEqualTo(19_800);
        assertThat(PAGE.updatedOn()).isAfterOrEqualTo(PAGE.verifiedOn());
    }

    /** The PDF and the link preview picture the page points to are in the app's public folder, as the JSON describes them. */
    @Test
    void theDownloadAndThePreviewPictureExist() throws Exception {
        Path pdf = Path.of("..", "frontend", "public", PAGE.pdf().path());
        assertThat(pdf).as("re-run node tools/practice/jnvst/answer-key-2027.mjs").exists();
        assertThat(Files.size(pdf) / 1024).isBetween(PAGE.pdf().kb() - 1L, PAGE.pdf().kb() + 1L);
        assertThat(new String(Files.readAllBytes(pdf), 0, 5, StandardCharsets.ISO_8859_1)).isEqualTo("%PDF-");
        Path image = Path.of("..", "frontend", "public", JnvstAnswerKeyPage.SHARE_IMAGE);
        byte[] png = Files.readAllBytes(image);
        assertThat(java.nio.ByteBuffer.wrap(png, 16, 8).getInt()).as("width").isEqualTo(1200);
        assertThat(java.nio.ByteBuffer.wrap(png, 20, 4).getInt()).as("height").isEqualTo(630);
        assertThat(png.length).as("small enough for WhatsApp previews").isLessThan(300 * 1024);
    }

    private static boolean bilingual(JnvstAnswerKeyPage.Bi b) {
        return b != null && b.en() != null && !b.en().isBlank() && b.hi() != null && !b.hi().isBlank();
    }
}
