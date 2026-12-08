package com.indiaschoolfinder.service;

import com.indiaschoolfinder.dto.practice.PracticeSetSummaryDto;
import com.indiaschoolfinder.entity.PracticeSet;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class PrepCountsTest {

    private static PracticeSetSummaryDto set(String slug, PracticeSet.Kind kind, int questions) {
        return new PracticeSetSummaryDto(slug, "rms-cet", slug, kind, "Class V", "", 30, questions, List.of(), null,
                PracticeSet.Category.ENTRANCE, BigDecimal.ONE, BigDecimal.ZERO, true, List.of(), null);
    }

    @Test
    void countsOnlyTheClassOfThePrefixAndEachQuestionOnce() {
        List<PracticeSetSummaryDto> sets = List.of(set("rms-cet-class6-mock-1", PracticeSet.Kind.MOCK, 200),
                set("rms-cet-class6-english-1", PracticeSet.Kind.QUIZ, 25), set("rms-cet-class6-english-2", PracticeSet.Kind.QUIZ, 1000),
                set("rms-cet-class9-mock-1", PracticeSet.Kind.MOCK, 200));
        PrepCounts six = PrepCounts.of(sets, "rms-cet-class6-");
        assertThat(six).isEqualTo(new PrepCounts(1, 2, 1225));
        assertThat(six.phrase()).isEqualTo("1 full mock test, 2 subject-wise tests and 1,225 questions");
        assertThat(PrepCounts.of(sets, "aissee-class6-")).isEqualTo(new PrepCounts(0, 0, 0));
    }
}
