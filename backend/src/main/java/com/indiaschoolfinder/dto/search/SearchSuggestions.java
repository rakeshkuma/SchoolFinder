package com.indiaschoolfinder.dto.search;

import java.util.List;

/**
 * Suggestions of the site-wide search box, best first.
 *
 * @param query        the query as read (trimmed, at most 100 characters)
 * @param correctedTo  the query with typing mistakes corrected ("netrahat" → "netarhat"), or null when nothing changed
 * @param terms        the words to highlight in titles (typed and corrected forms)
 * @param hits         the suggestions, best first; categories are not interleaved arbitrarily: the client groups them
 * @param enterPath    where Enter goes when no suggestion is highlighted
 * @param allSchoolsPath the full school results for this query, or null when the query is not about schools
 */
public record SearchSuggestions(String query, String correctedTo, List<String> terms, List<Hit> hits, String enterPath,
                                String allSchoolsPath) {

    /** One suggestion: an existing page of the site. */
    public record Hit(Category category, String title, String detail, String path) {
    }

    /** What a suggestion is; the client shows one group per category, in the order of their best hit. */
    public enum Category {
        SCHOOL, PLACE, SCHOOL_SEARCH, EXAM, PRACTICE, STUDY, ADMISSION, EXAM_UPDATE, RANKING, SCHOLARSHIP, JOB
    }
}
