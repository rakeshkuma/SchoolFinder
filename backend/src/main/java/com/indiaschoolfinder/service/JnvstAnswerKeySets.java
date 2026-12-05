package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.indiaschoolfinder.service.JnvstAnswerKeyPage.Bi;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * The JNVST 2027 answer key page for booklet sets A to J ({@value #PATH}). The booklets that were read have Set F's 80
 * questions, usually in another order, so a set is only its question order, and the questions, answers and explanations
 * come from the Set F page ({@link JnvstAnswerKeyPage}), which is read and never changed. An order of 0 is a question
 * nobody has seen in that booklet: it is shown as pending, without an answer.
 *
 * <p>Built by tools/practice/jnvst/answer-key-sets-2027.mjs, which writes the same file for the app
 * (frontend/src/content/jnvstAnswerKeySets2027.json). As on the Set F page, the booklets are not reproduced.
 */
@Service
public class JnvstAnswerKeySets {

    public static final String PATH = "/exams/jnvst/2027-answer-keys";
    static final String RESOURCE = "content/jnvst-answer-key-sets-2027.json";
    /** The link preview picture, 1200 × 630 (frontend/public; the builder's --share-image). */
    public static final String SHARE_IMAGE = "/images/og/jnvst-2027-answer-keys-all-sets.png";

    /**
     * One booklet set: the booklet that was read ({@code language}, and the printed {@code code}), how its key was
     * checked, how many questions are pending, and the Set F question number at each place (0 when pending).
     * {@code sameAs} names an earlier set whose order is exactly the same.
     */
    public record BookletSet(String set, Bi language, String code, String sameAs, int pending, Bi check, List<Integer> order) {

        public boolean complete() {
            return pending == 0;
        }
    }

    /** A question of a set, in that booklet's numbering. The answer is null while the question is pending. */
    public record Row(int n, int setF, Bi asks, String answer, Bi answerText, Bi why) {

        public boolean isPending() {
            return setF == 0;
        }
    }

    /** A topic one part of the booklet asked about, with its Set F question numbers. */
    public record Topic(Bi name, List<Integer> questions) {
    }

    public record Part(String id, List<Topic> topics) {
    }

    public record Content(String path, String exam, String cycle, LocalDate publishedOn, LocalDate verifiedOn, OffsetDateTime updatedAt, String title,
                          String description, Bi heading, Bi intro, List<JnvstAnswerKeyPage.Fact> facts,
                          Bi matchNote, Bi method, Bi paperNote, Map<Integer, Bi> asks, Map<Integer, Bi> answers,
                          Map<Integer, Bi> whys, List<Part> analysis, List<JnvstAnswerKeyPage.Official> official,
                          List<JnvstAnswerKeyPage.Faq> faq, List<JnvstAnswerKeyPage.Change> changes, Bi share,
                          List<JnvstAnswerKeyPage.Source> sources, List<BookletSet> sets, JnvstAnswerKeyPage.Pdf pdf) {

        /** When the text last changed, in India time. */
        public OffsetDateTime updatedInIndia() {
            return updatedAt.atZoneSameInstant(JnvstAnswerKeyPage.INDIA).toOffsetDateTime();
        }

        /** The day the text last changed, in India: what the pages and the sitemap show. */
        public LocalDate updatedOn() {
            return updatedInIndia().toLocalDate();
        }
    }

    private final Content content;
    private final JnvstAnswerKeyPage setF;

    public JnvstAnswerKeySets(ObjectMapper objectMapper, JnvstAnswerKeyPage setF) {
        this.setF = setF;
        this.content = load(objectMapper);
    }

    static Content load(ObjectMapper objectMapper) {
        Content content;
        try (InputStream in = new ClassPathResource(RESOURCE).getInputStream()) {
            content = objectMapper.readValue(in, Content.class);
        } catch (IOException e) {
            throw new UncheckedIOException("Could not read " + RESOURCE, e);
        }
        if (!PATH.equals(content.path()) || content.updatedAt() == null || content.sets().isEmpty() || content.faq().isEmpty()
                || content.pdf() == null || !content.pdf().path().matches("/downloads/[a-z0-9-]+\\.pdf")) {
            throw new IllegalStateException(RESOURCE + " is not the JNVST 2027 answer key sets' content");
        }
        for (BookletSet s : content.sets()) {
            List<Integer> seen = s.order().stream().filter(n -> n != 0).toList();
            Set<Integer> distinct = new HashSet<>(seen);
            if (s.order().size() != 80 || distinct.size() != seen.size()
                    || seen.stream().anyMatch(n -> n < 1 || n > 80) || 80 - seen.size() != s.pending()) {
                throw new IllegalStateException(RESOURCE + ": set " + s.set() + " does not hold each question once");
            }
        }
        return content;
    }

    public Content content() {
        return content;
    }

    /** Every question of a set in its own numbering, with the Set F answer. */
    public List<Row> rows(BookletSet set) {
        List<Row> rows = new ArrayList<>(80);
        for (int i = 0; i < set.order().size(); i++) {
            int number = set.order().get(i);
            if (number == 0) {
                rows.add(new Row(i + 1, 0, null, null, null, null));
            } else {
                rows.add(row(i + 1, setF.content().questions().get(number - 1)));
            }
        }
        return rows;
    }

    private Row row(int n, JnvstAnswerKeyPage.Question q) {
        return new Row(n, q.n(), content.asks().getOrDefault(q.n(), q.asks()), q.answer(),
                content.answers().getOrDefault(q.n(), q.answerText()), content.whys().getOrDefault(q.n(), q.why()));
    }

    /** Each of the 80 questions once, in Set F order, worded for every set. */
    public List<Row> questions() {
        return setF.content().questions().stream().map(q -> row(q.n(), q)).toList();
    }

    /** A question's number in each set where it has been seen: "A 4 · B 2 · C 3". */
    public String numbers(int question) {
        return content.sets().stream().filter(s -> s.order().contains(question))
                .map(s -> s.set() + " " + (s.order().indexOf(question) + 1)).collect(Collectors.joining(" · "));
    }

    /** The four parts of the booklet, which are the same in every set. */
    public List<JnvstAnswerKeyPage.Section> sections() {
        return setF.content().sections();
    }
}
