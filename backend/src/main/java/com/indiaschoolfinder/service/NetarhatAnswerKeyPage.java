package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.util.List;

/**
 * The Netarhat 2026-27 answer key page ({@value #PATH}) for the Class 6 entrance exam held on 6 December 2026: the
 * official status of the paper and the key, the facts of both papers, how many questions SchoolDhundo has verified
 * (none so far: no copy of the real paper could be found), a marks calculator in the app, and what comes next. Its
 * content is one JSON file built by tools/practice/netarhat/answer-key-2026-27.mjs, which writes the same file for the
 * app (frontend/src/content/netarhatAnswerKey2026.json), so the head, the HTML sent to crawlers and the app say the same.
 */
@Service
public class NetarhatAnswerKeyPage {

    public static final String PATH = "/exams/netarhat/2026-27-answer-key";
    static final String RESOURCE = "content/netarhat-answer-key-2026-27.json";
    static final ZoneId INDIA = ZoneId.of("Asia/Kolkata");

    /** A text in English and Hindi. */
    public record Bi(String en, String hi) {
    }

    public record Fact(Bi label, Bi value) {
    }

    public record Subject(Bi name, int questions, int marks) {
    }

    /** A paper: what it is, its subjects, and how many of its questions (or, when written, subjects) we have verified. */
    public record Paper(String id, String kind, int questions, int marks, int verified, Bi name, Bi time, Bi about,
                        List<Subject> subjects) {

        /** What the verified count is out of: the questions of an objective paper, the subjects of a written one. */
        public int total() {
            return "objective".equals(kind) ? questions : subjects.size();
        }
    }

    public record Scoring(Bi note, Bi disclaimer) {
    }

    public record Faq(Bi q, Bi a) {
    }

    public record Source(String label, String url) {
    }

    /** A dated change to the page, so readers can see what was added or corrected. */
    public record Change(LocalDate date, Bi text) {
    }

    public record Content(String path, String exam, String cycle, LocalDate examDate, LocalDate checkedOn,
                          LocalDate publishedOn, OffsetDateTime updatedAt, String title, String description, Bi heading,
                          Bi intro, Bi status, List<Fact> facts, List<Paper> papers, Bi coverageNote, List<Fact> official,
                          List<Bi> stages, Scoring scoring, List<Faq> faq, List<Change> changes, List<Source> sources,
                          Bi share) {

        /** When the text last changed, in India time (the JSON reader turns the stored time into UTC). */
        public OffsetDateTime updatedInIndia() {
            return updatedAt.atZoneSameInstant(INDIA).toOffsetDateTime();
        }

        /** The day the text last changed, in India: what the page and the sitemap show. */
        public LocalDate updatedOn() {
            return updatedInIndia().toLocalDate();
        }
    }

    private final Content content;

    public NetarhatAnswerKeyPage(ObjectMapper objectMapper) {
        this.content = load(objectMapper);
    }

    static Content load(ObjectMapper objectMapper) {
        Content c;
        try (InputStream in = new ClassPathResource(RESOURCE).getInputStream()) {
            c = objectMapper.readValue(in, Content.class);
        } catch (IOException e) {
            throw new UncheckedIOException("Could not read " + RESOURCE, e);
        }
        if (!PATH.equals(c.path()) || c.papers() == null || c.papers().size() != 2 || c.faq() == null || c.faq().isEmpty()
                || c.facts() == null || c.facts().isEmpty() || c.sources() == null || c.sources().isEmpty()
                || c.examDate() == null || c.checkedOn() == null || c.publishedOn() == null || c.updatedAt() == null
                || c.checkedOn().isBefore(c.examDate()) || c.heading() == null || c.heading().hi() == null) {
            throw new IllegalStateException(RESOURCE + " is not the Netarhat 2026-27 answer key page's content");
        }
        for (Paper p : c.papers()) {
            int marks = p.subjects().stream().mapToInt(Subject::marks).sum();
            if (marks != p.marks() || p.verified() < 0 || p.verified() > p.total()) {
                throw new IllegalStateException(RESOURCE + ": paper " + p.id() + " does not add up");
            }
        }
        return c;
    }

    public Content content() {
        return content;
    }
}
