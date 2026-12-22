package com.indiaschoolfinder.dto.practice;

import com.indiaschoolfinder.entity.PracticeSet;

/**
 * One published practice set, with only what a page needs to count sets and questions (per exam, category or Olympiad
 * class). The home page and the exams page used to fetch the full list just to count it: 472 KB of JSON for 442 sets
 * in December 2026.
 */
public record PracticeSetCountDto(String examSlug, PracticeSet.Category category, String level, int questionCount) {

    public static PracticeSetCountDto of(PracticeSetSummaryDto s) {
        return new PracticeSetCountDto(s.examSlug(), s.category(), s.level(), s.questionCount());
    }
}
