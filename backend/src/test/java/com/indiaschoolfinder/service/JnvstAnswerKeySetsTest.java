package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * The JNVST 2027 answer keys for booklet sets A to J (tools/practice/jnvst/answer-key-sets-2027.mjs): the app and the
 * server read the same file, each set's key is the one read from its booklet, and nothing unseen has an answer.
 */
class JnvstAnswerKeySetsTest {

    /** Read from the booklets on 29 Nov 2026; the frontend test pins the same lines. */
    static final Map<String, String> KEYS = Map.of(
            "F", JnvstAnswerKeyPageTest.VERIFIED_KEY,
            "A", "BBDBDDCABCCBDCDBBCDA" + "CBDBCCBBAADCDCBBCABD" + "CAAACBBBACBBCBAACABB" + "CCACBCCBCDCDACDACBAC",
            "B", "DBBBDCADCBBCCDBDDABC" + "BBCCBDDCDBABACCABCDB" + "BACCAABBBCACCABBABAB" + "CCBCDACBACCCACBCDACD",
            "C", "BDBBADDCBBCCCDBDABCD" + "DDDCBBABBCCBCACDBBAC" + "ACCBAAABCBBBABCACBAB" + "ACBACCDACDCCBCDCCACB",
            "D", "BBBDCADDCCBBDCDBCDAB" + "DBBBDDBCBCACCCABADCB" + "ACCABABABBCAACBCBBBA" + "CDACDCCACBACBACCCBCD",
            "E", "BBDBDDCABCCBDCDBBCDA" + "CBDBCCBBAADCDCBBCABD" + "CAAACBBBACBBCBAACABB" + "CCACBCCBCDCDACDACBAC",
            "G", "DBBBADDCCBBCDCBDDABC" + "CBBDCADCDCBBCBABDCBA" + "CBBAAACCAABABCBBBCBA" + "CCBCDACBACCCACBCDACD",
            "H", "BDBBCADDBBCCDCDBABCD" + "BBACDCCBABCBDCDBDBCA" + "BABACABCBBACBBBACAAC" + "ACBACCDACDCCBCDCCACB",
            "I", "BBDBDDCABCCBDCDBBCDA" + "CBDBCCBBAADCDCBBCABD" + "CAAACBBBACBBCBAACABB" + "CCACBCCBCDCDACDACBAC",
            "J", "BDBBDCADCCBBCDBDCDAB" + "BBCABDCBDBCCBBAADCDC" + "AACABBCAAACBBBACBBCB" + "ACBACCCACBCCBCDCDACD");

    private static final ObjectMapper MAPPER = new ObjectMapper().findAndRegisterModules();
    private static final JnvstAnswerKeySets SETS = new JnvstAnswerKeySets(MAPPER, new JnvstAnswerKeyPage(MAPPER));

    @Test
    void theAppAndTheServerReadTheSameContent() throws Exception {
        String server = new ClassPathResource(JnvstAnswerKeySets.RESOURCE).getContentAsString(StandardCharsets.UTF_8);
        String app = Files.readString(Path.of("..", "frontend", "src", "content", "jnvstAnswerKeySets2027.json"), StandardCharsets.UTF_8);
        assertThat(app.replace("\r\n", "\n")).as("re-run node tools/practice/jnvst/answer-key-sets-2027.mjs")
                .isEqualTo(server.replace("\r\n", "\n"));
    }

    @Test
    void everySetHasTheKeyReadFromItsBooklet() {
        assertThat(SETS.content().sets()).extracting(JnvstAnswerKeySets.BookletSet::set)
                .containsExactly("A", "B", "C", "D", "E", "F", "G", "H", "I", "J");
        for (JnvstAnswerKeySets.BookletSet set : SETS.content().sets()) {
            List<JnvstAnswerKeySets.Row> rows = SETS.rows(set);
            assertThat(rows.stream().map(r -> r.isPending() ? "?" : r.answer()).collect(Collectors.joining()))
                    .as("set " + set.set()).isEqualTo(KEYS.get(set.set()));
            assertThat(rows).extracting(JnvstAnswerKeySets.Row::n).startsWith(1, 2, 3).endsWith(79, 80);
        }
    }

    @Test
    void everySetIsCompleteAndAnUnseenQuestionWouldHaveNoAnswer() {
        for (JnvstAnswerKeySets.BookletSet set : SETS.content().sets()) {
            assertThat(SETS.rows(set)).as("set " + set.set()).hasSize(80).noneMatch(JnvstAnswerKeySets.Row::isPending);
            assertThat(set.pending()).as("set " + set.set()).isZero();
        }
        JnvstAnswerKeySets.BookletSet a = SETS.content().sets().getFirst();
        List<Integer> order = new ArrayList<>(a.order());
        order.set(20, 0);
        var unseen = new JnvstAnswerKeySets.BookletSet(a.set(), a.language(), a.code(), null, 1, a.check(), order);
        assertThat(SETS.rows(unseen)).filteredOn(JnvstAnswerKeySets.Row::isPending).singleElement()
                .matches(r -> r.n() == 21 && r.answer() == null && r.asks() == null && r.answerText() == null && r.why() == null);
    }

    @Test
    void noQuestionIsWordedForSetFOnly() {
        for (JnvstAnswerKeySets.BookletSet set : SETS.content().sets()) {
            assertThat(SETS.rows(set)).filteredOn(r -> !r.isPending())
                    .noneMatch(r -> r.asks().en().matches(".*Passage \\d.*") || r.asks().hi().matches(".*अनुच्छेद \\d.*"));
        }
    }

    @Test
    void onlySetsWithExactlyTheSameOrderSaySo() {
        for (JnvstAnswerKeySets.BookletSet set : SETS.content().sets()) {
            var twin = SETS.content().sets().stream()
                    .filter(s -> s.set().compareTo(set.set()) < 0 && s.order().equals(set.order())).findFirst();
            assertThat(set.sameAs()).as("set " + set.set()).isEqualTo(twin.map(JnvstAnswerKeySets.BookletSet::set).orElse(null));
        }
        // Set F question 1 is question 4 in Set A. Question 32 is question 21 in Sets A, E and I, which have the same order.
        assertThat(SETS.numbers(1)).startsWith("A 4 · ").contains("F 1");
        assertThat(SETS.numbers(32)).contains("A 21").contains("E 21").contains("I 21");
    }

    @Test
    void everyQuestionIsGivenOnceAndEveryTopicCoversItsPart() {
        assertThat(SETS.questions()).hasSize(80).extracting(JnvstAnswerKeySets.Row::n)
                .containsExactlyElementsOf(java.util.stream.IntStream.rangeClosed(1, 80).boxed().toList());
        assertThat(SETS.content().analysis()).extracting(JnvstAnswerKeySets.Part::id).containsExactly("mat", "evs", "arith", "lang");
        assertThat(SETS.content().analysis().stream().flatMap(p -> p.topics().stream()).flatMap(t -> t.questions().stream()).sorted().toList())
                .containsExactlyElementsOf(java.util.stream.IntStream.rangeClosed(1, 80).boxed().toList());
    }

    @Test
    void thePdfAndTheSharePictureAreThere() throws Exception {
        Path pdf = Path.of("..", "frontend", "public", SETS.content().pdf().path());
        assertThat(pdf).as("re-run node tools/practice/jnvst/answer-key-sets-2027.mjs").exists();
        assertThat(Math.round(Files.size(pdf) / 1024.0)).isEqualTo(SETS.content().pdf().kb());
        byte[] png = Files.readAllBytes(Path.of("..", "frontend", "public", JnvstAnswerKeySets.SHARE_IMAGE));
        assertThat(java.nio.ByteBuffer.wrap(png, 16, 8).getInt()).isEqualTo(1200);
        assertThat(java.nio.ByteBuffer.wrap(png, 20, 4).getInt()).isEqualTo(630);
    }
}
