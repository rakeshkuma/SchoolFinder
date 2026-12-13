package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * The Netarhat 2026-27 answer key page's content (tools/practice/netarhat/answer-key-2026-27.mjs): the app and the server
 * read the same file, the papers follow advertisement no. 262, every text is in English and Hindi, and nothing claims an
 * official key, a released paper or verified answers that the page does not have.
 */
class NetarhatAnswerKeyPageTest {

    private static final ObjectMapper MAPPER = new ObjectMapper().findAndRegisterModules();
    private static final NetarhatAnswerKeyPage.Content PAGE = NetarhatAnswerKeyPage.load(MAPPER);

    @Test
    void theAppAndTheServerReadTheSameContent() throws Exception {
        String server = new ClassPathResource(NetarhatAnswerKeyPage.RESOURCE).getContentAsString(StandardCharsets.UTF_8);
        String app = Files.readString(Path.of("..", "frontend", "src", "content", "netarhatAnswerKey2026.json"), StandardCharsets.UTF_8);
        assertThat(app.replace("\r\n", "\n")).as("re-run node tools/practice/netarhat/answer-key-2026-27.mjs")
                .isEqualTo(server.replace("\r\n", "\n"));
    }

    @Test
    void bothPapersFollowTheAdvertisement() {
        assertThat(PAGE.examDate()).isEqualTo(LocalDate.of(2026, 12, 6));
        assertThat(PAGE.papers()).extracting(NetarhatAnswerKeyPage.Paper::id).containsExactly("paper1", "paper2");
        NetarhatAnswerKeyPage.Paper one = PAGE.papers().get(0), two = PAGE.papers().get(1);
        assertThat(one.questions()).isEqualTo(100);
        assertThat(one.subjects()).hasSize(5).allMatch(s -> s.questions() == 20 && s.marks() == 20);
        assertThat(two.kind()).isEqualTo("written");
        assertThat(two.subjects()).hasSize(4).allMatch(s -> s.marks() == 25);
        assertThat(one.total()).isEqualTo(100);
        assertThat(two.total()).isEqualTo(4);
    }

    /**
     * No copy of the 6 December paper had been found when the page went up, so nothing is verified and the page must not
     * say otherwise. When questions are added, this test must change with them, on purpose.
     */
    @Test
    void itClaimsNoAnswersAndNoOfficialKey() {
        assertThat(PAGE.papers()).allMatch(p -> p.verified() == 0);
        assertThat(PAGE.status().en()).contains("not published").contains("0 of 100");
        List<String> english = new ArrayList<>(List.of(PAGE.title(), PAGE.description(), PAGE.heading().en(), PAGE.intro().en()));
        PAGE.faq().forEach(f -> english.add(f.a().en()));
        for (String s : english) {
            String lower = s.toLowerCase(Locale.ROOT);
            assertThat(lower).as(s).doesNotContain("key released").doesNotContain("key is out").doesNotContain("official answer key released")
                    .doesNotContain("expected cut-off is").doesNotContain("guaranteed");
        }
    }

    @Test
    void everyTextIsInEnglishAndHindiAndTheHeadFitsTheSearchResult() {
        assertThat(PAGE.title().length()).isLessThanOrEqualTo(SeoHeadService.TITLE_MAX);
        assertThat(PAGE.description().length()).isLessThanOrEqualTo(SeoHeadService.DESCRIPTION_MAX);
        assertThat(PAGE.title()).startsWith("Netarhat Answer Key 2026-27");
        assertThat(PAGE.faq()).hasSizeGreaterThanOrEqualTo(6).allMatch(f -> bilingual(f.q()) && bilingual(f.a()));
        assertThat(PAGE.facts()).allMatch(f -> bilingual(f.label()) && bilingual(f.value()));
        assertThat(PAGE.official()).allMatch(f -> bilingual(f.label()) && bilingual(f.value()));
        assertThat(PAGE.stages()).hasSize(3).allMatch(NetarhatAnswerKeyPageTest::bilingual);
        assertThat(PAGE.changes()).isNotEmpty().allMatch(c -> bilingual(c.text()) && !c.date().isBefore(PAGE.examDate()));
        assertThat(PAGE.papers()).allMatch(p -> bilingual(p.name()) && bilingual(p.about()) && bilingual(p.time())
                && p.subjects().stream().allMatch(s -> bilingual(s.name())));
        assertThat(List.of(PAGE.heading(), PAGE.intro(), PAGE.status(), PAGE.coverageNote(), PAGE.share(),
                PAGE.scoring().note(), PAGE.scoring().disclaimer())).allMatch(NetarhatAnswerKeyPageTest::bilingual);
        assertThat(PAGE.sources()).allMatch(s -> s.url().startsWith("https://"));
    }

    @Test
    void theDatesAreIndianAndInOrder() {
        assertThat(PAGE.updatedInIndia().getOffset().getTotalSeconds()).isEqualTo(19_800);
        assertThat(PAGE.updatedOn()).isAfterOrEqualTo(PAGE.publishedOn());
        assertThat(PAGE.checkedOn()).isAfterOrEqualTo(PAGE.examDate());
    }

    /** Both languages present, and the Hindi really in Devanagari. */
    private static boolean bilingual(NetarhatAnswerKeyPage.Bi b) {
        return b != null && b.en() != null && !b.en().isBlank() && b.hi() != null && b.hi().codePoints().anyMatch(c -> c >= 0x0900 && c <= 0x097F);
    }
}
