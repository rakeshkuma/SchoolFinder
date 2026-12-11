package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.List;

/**
 * The questions parents ask on the JNVST preparation page (/exams/jnvst), in English and Hindi. The app shows the same
 * file (frontend/src/content/jnvstPrepFaq.json; a test keeps the two copies equal), so the FAQ the server sends to
 * crawlers, its FAQPage data and the page people see say the same thing.
 */
public final class JnvstPrepFaq {

    static final String RESOURCE = "content/jnvst-prep-faq.json";

    public record Bi(String en, String hi) {
    }

    public record Item(Bi q, Bi a) {
    }

    record Content(List<Item> faq) {
    }

    private static final List<Item> FAQ = load();

    private JnvstPrepFaq() {
    }

    public static List<Item> faq() {
        return FAQ;
    }

    static List<Item> load() {
        Content content;
        try (InputStream in = new ClassPathResource(RESOURCE).getInputStream()) {
            content = new ObjectMapper().readValue(in, Content.class);
        } catch (IOException e) {
            throw new UncheckedIOException("Could not read " + RESOURCE, e);
        }
        if (content.faq() == null || content.faq().isEmpty() || content.faq().stream().anyMatch(i -> i.q() == null || i.a() == null
                || blank(i.q().en()) || blank(i.q().hi()) || blank(i.a().en()) || blank(i.a().hi()))) {
            throw new IllegalStateException(RESOURCE + " needs every question and answer in English and Hindi");
        }
        return List.copyOf(content.faq());
    }

    private static boolean blank(String s) {
        return s == null || s.isBlank();
    }
}
