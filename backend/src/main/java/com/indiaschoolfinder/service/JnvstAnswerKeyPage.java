package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;

/**
 * The JNVST 2027 answer key page ({@value #PATH}): SchoolDhundo's own, unofficial key to booklet Set F (Hindi) of the
 * Class VI selection test held on 28 November 2026, with each question described in our words, its answer and why, a
 * marks calculator in the app, and the official status (no NVS key, the result expected in March 2027). Its content is
 * one JSON file built by tools/practice/jnvst/answer-key-2027.mjs, which writes the same file for the app
 * (frontend/src/content/jnvstAnswerKey2027.json), so the page head, the HTML sent to crawlers and the app say the same.
 *
 * <p>The booklet is not reproduced: NVS owns the paper, and NVS posts past papers on its own portal. Searched as "navodaya
 * answer key 2027 class 6", "navodaya ka answer key kab aayega" and "navodaya answer key ... set f" (Google suggestions
 * through Ubersuggest, 28 Nov 2026).
 */
@Service
public class JnvstAnswerKeyPage {

    public static final String PATH = "/exams/jnvst/answer-key-2027";
    static final String RESOURCE = "content/jnvst-answer-key-2027.json";
    /** The link preview picture, 1200 × 630 (frontend/public; tools/practice/jnvst/answer-key-files.mjs --share-image). */
    public static final String SHARE_IMAGE = "/images/og/jnvst-answer-key-2027.png";

    /** A text in English and Hindi. */
    public record Bi(String en, String hi) {
    }

    public record Fact(Bi label, Bi value) {
    }

    /** A part of the booklet: questions {@code first}–{@code last}, and what it asked (kinds of question and topics). */
    public record Section(String id, int first, int last, int marks, Bi name, Bi analysis) {
    }

    /** The printable key and explanations (frontend/public{@code path}), printed from this content by the builder. */
    public record Pdf(String path, int kb, int pages) {
    }

    /** One question: what it asks in our words, the answer letter and text, why, and how the answer was checked. */
    public record Question(int n, String section, String answer, String check, Bi asks, Bi answerText, Bi why) {
    }

    public record Qualifying(Bi label, int first, int last, int min) {
    }

    public record Scoring(double perCorrect, double negative, List<Qualifying> qualifying, Bi note, Bi disclaimer) {
    }

    public record Official(Bi label, Bi value) {
    }

    public record Faq(Bi q, Bi a) {
    }

    public record Source(String label, String url) {
    }

    /** A corrected answer, dated, so the page keeps a record of what changed. */
    public record Change(LocalDate date, Bi text) {
    }

    public record Content(String path, String exam, String cycle, LocalDate verifiedOn, LocalDate publishedOn,
                          OffsetDateTime updatedAt, String title, String description, Bi heading, Bi intro, List<Fact> facts,
                          List<Section> sections, Bi setNote, Bi sectionNote, Bi method, Map<String, Bi> checks,
                          Scoring scoring, List<Official> official, List<Faq> faq, List<Change> changes,
                          List<Source> sources, Bi share, Pdf pdf, List<Question> questions) {

        /** The answer letters in question order, "BBBDD…". */
        public String key() {
            StringBuilder s = new StringBuilder();
            questions.forEach(q -> s.append(q.answer()));
            return s.toString();
        }

        /** When the text last changed, in India time (the JSON reader turns the stored time into UTC). */
        public OffsetDateTime updatedInIndia() {
            return updatedAt.atZoneSameInstant(INDIA).toOffsetDateTime();
        }

        /** The day the text last changed, in India: what the page and the sitemap show. */
        public LocalDate updatedOn() {
            return updatedInIndia().toLocalDate();
        }
    }

    static final java.time.ZoneId INDIA = java.time.ZoneId.of("Asia/Kolkata");

    private final Content content;

    public JnvstAnswerKeyPage(ObjectMapper objectMapper) {
        this.content = load(objectMapper);
    }

    static Content load(ObjectMapper objectMapper) {
        Content content;
        try (InputStream in = new ClassPathResource(RESOURCE).getInputStream()) {
            content = objectMapper.readValue(in, Content.class);
        } catch (IOException e) {
            throw new UncheckedIOException("Could not read " + RESOURCE, e);
        }
        if (!PATH.equals(content.path()) || content.questions().size() != 80 || content.sections().size() != 4
                || content.faq().isEmpty() || content.verifiedOn() == null || content.updatedAt() == null
                || content.pdf() == null || !content.pdf().path().matches("/downloads/[a-z0-9-]+\\.pdf")
                || content.pdf().kb() <= 0 || content.pdf().pages() <= 0
                || content.sections().stream().anyMatch(s -> s.analysis() == null || s.analysis().en() == null)) {
            throw new IllegalStateException(RESOURCE + " is not the JNVST 2027 answer key page's content");
        }
        for (int i = 0; i < content.questions().size(); i++) {
            Question q = content.questions().get(i);
            if (q.n() != i + 1 || q.answer() == null || !q.answer().matches("[ABCD]")) {
                throw new IllegalStateException(RESOURCE + ": question " + (i + 1) + " is not complete");
            }
        }
        return content;
    }

    public Content content() {
        return content;
    }
}
