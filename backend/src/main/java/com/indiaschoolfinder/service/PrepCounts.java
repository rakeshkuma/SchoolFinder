package com.indiaschoolfinder.service;

import com.indiaschoolfinder.dto.practice.PracticeSetSummaryDto;
import com.indiaschoolfinder.entity.PracticeSet;

import java.util.List;

/**
 * What one class of a preparation page offers, counted from the published sets whose slug starts with the class's prefix
 * (for example "rms-cet-class6-"): full mock tests, subject-wise tests and the questions in them. A question with a Hindi
 * version is one question, not two, so bilingual sets are not counted twice.
 */
public record PrepCounts(int mocks, int tests, int questions) {

    public static PrepCounts of(List<PracticeSetSummaryDto> sets, String prefix) {
        int mocks = 0, tests = 0, questions = 0;
        for (PracticeSetSummaryDto s : sets) {
            if (!s.slug().startsWith(prefix)) continue;
            if (s.kind() == PracticeSet.Kind.MOCK) mocks++;
            else tests++;
            questions += s.questionCount();
        }
        return new PrepCounts(mocks, tests, questions);
    }

    /** "10 full mock tests, 40 subject-wise tests and 3,000 questions" (singular forms for one). */
    public String phrase() {
        return plural(mocks, "full mock test") + ", " + plural(tests, "subject-wise test") + " and "
                + String.format(java.util.Locale.ENGLISH, "%,d", questions) + (questions == 1 ? " question" : " questions");
    }

    private static String plural(int n, String noun) {
        return n + " " + noun + (n == 1 ? "" : "s");
    }
}
