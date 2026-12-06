package com.indiaschoolfinder.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.indiaschoolfinder.dto.common.SchoolListDtos;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import java.io.InputStream;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class PublishedFeesTest {

    private static final Set<String> AGGREGATORS = Set.of("edustoke", "uniapply", "ezyschooling", "schoolsuniverse", "careers360",
            "myschooladmission", "extramarks", "yellowslate", "schooldhundo");

    @Test
    void everyFeeBelongsToASchoolInItsListAndComesFromTheSchoolsOwnSite() throws Exception {
        Set<String> listed = new HashSet<>();
        try (InputStream in = new ClassPathResource("seed/school-lists.json").getInputStream()) {
            for (JsonNode l : new ObjectMapper().readTree(in).get("lists")) {
                for (JsonNode i : l.get("items")) listed.add(l.get("key").asText() + "\n" + i.get("name").asText());
            }
        }
        SchoolListDtos.FeeSeed seed = PublishedFees.load();
        assertThat(seed.checkedOn()).isNotNull();
        assertThat(seed.fees()).isNotEmpty();
        Set<String> seen = new HashSet<>();
        for (SchoolListDtos.FeeSeedItem f : seed.fees()) {
            String id = f.list() + "\n" + f.name();
            assertThat(listed).as(f.name()).contains(id);
            assertThat(seen.add(id)).as("one fee per school: " + f.name()).isTrue();
            assertThat(f.session()).as(f.name()).matches("20\\d{2}-\\d{2}");
            assertThat(f.per()).as(f.name()).isIn("MONTH", "QUARTER", "YEAR");
            assertThat(f.min()).as(f.name()).isPositive().isLessThanOrEqualTo(f.max());
            assertThat(f.source()).as(f.name()).startsWith("http");
            assertThat(AGGREGATORS.stream().noneMatch(a -> f.source().contains(a))).as("a school's own page: " + f.source()).isTrue();
            if (f.refundableMax() != null) assertThat(f.refundableMax()).isGreaterThan(f.refundable());
        }
    }

    @Test
    void feesReadInIndianRupees() {
        SchoolListDtos.Fee monthly = fee(14500, 17500, "MONTH", 30500, 10000, null);
        assertThat(PublishedFees.rupees(199952)).isEqualTo("₹1,99,952");
        assertThat(PublishedFees.rupees(950)).isEqualTo("₹950");
        assertThat(PublishedFees.rupees(5000)).isEqualTo("₹5,000");
        assertThat(PublishedFees.rupees(12345678)).isEqualTo("₹1,23,45,678");
        assertThat(PublishedFees.amount(monthly)).isEqualTo("₹14,500–17,500 a month");
        assertThat(PublishedFees.amount(fee(199952, 199952, "YEAR", null, null, null))).isEqualTo("₹1,99,952 a year");
        assertThat(PublishedFees.summary(monthly)).isEqualTo("Composite fee 2026-27: ₹14,500–17,500 a month (Class I to XII)");
        assertThat(PublishedFees.oneTime(monthly)).isEqualTo("One-time charges: ₹30,500, plus a refundable deposit of ₹10,000.");
        assertThat(PublishedFees.oneTime(fee(1, 1, "MONTH", 240000, 430000, 540000)))
                .isEqualTo("One-time charges: ₹2,40,000, plus a refundable deposit of ₹4,30,000–5,40,000.");
        assertThat(PublishedFees.oneTime(fee(1, 1, "MONTH", null, null, null))).isNull();
        assertThat(PublishedFees.oneTime(fee(1, 1, "MONTH", null, 5000, null))).isEqualTo("Refundable deposit: ₹5,000.");
        assertThat(PublishedFees.oneTime(fee(1, 1, "MONTH", 66000, null, null))).isEqualTo("One-time charges: ₹66,000.");
    }

    @Test
    void theRangeComparesSchoolsPerMonth() {
        // ₹30,000 a quarter is ₹10,000 a month, less than ₹12,000 a month; ₹2,40,000 a year is ₹20,000 a month.
        PublishedFees fees = new PublishedFees(new SchoolListDtos.FeeSeed(java.time.LocalDate.of(2026, 12, 6), List.of(
                item("A", 12000, 15000, "MONTH"), item("B", 30000, 45000, "QUARTER"), item("C", 240000, 240000, "YEAR"))));
        List<PublishedFees.Named> range = fees.range("city-x");
        assertThat(range).extracting(PublishedFees.Named::name).containsExactly("B", "C");
        assertThat(fees.forList("city-x")).extracting(PublishedFees.Named::name).containsExactly("A", "B", "C");
        assertThat(fees.forItem("city-x", "B")).isPresent();
        assertThat(fees.forItem("city-y", "B")).isEmpty();
        assertThat(PublishedFees.rangeAnswer(1, "P", 36300, "QUARTER", "P", 37800, "QUARTER"))
                .isEqualTo("One school on this page publishes its fee on its own website: P, ₹36,300 a quarter to ₹37,800 a quarter,"
                        + " in the classes it lists; one-time admission charges are extra. Its card shows the fee, session and source.");
        assertThat(PublishedFees.rangeAnswer(2, "C", 6370, "MONTH", "C", 12300, "MONTH"))
                .startsWith("2 schools on this page publish their fees on their own websites. Their regular fees run from ₹6,370 a month to ₹12,300 a month, both at C, in the classes");
        assertThat(PublishedFees.rangeAnswer(3, "B", 30000, "QUARTER", "C", 240000, "YEAR"))
                .startsWith("3 schools on this page publish their fees on their own websites. Their regular fees run from ₹30,000 a quarter at B to ₹2,40,000 a year at C");
    }

    private static SchoolListDtos.Fee fee(int min, int max, String per, Integer once, Integer refundable, Integer refundableMax) {
        return new SchoolListDtos.Fee("2026-27", "Class I to XII", "Composite fee", min, max, per, once, refundable, refundableMax, null,
                "https://example.org/fees", java.time.LocalDate.of(2026, 12, 6));
    }

    private static SchoolListDtos.FeeSeedItem item(String name, int min, int max, String per) {
        return new SchoolListDtos.FeeSeedItem("city-x", name, "2026-27", "Class I to XII", "Composite fee", min, max, per, null, null, null, null,
                "https://example.org/" + name);
    }
}
