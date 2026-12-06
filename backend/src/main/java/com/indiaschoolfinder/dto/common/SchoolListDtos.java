package com.indiaschoolfinder.dto.common;

import java.util.List;

/** Lists of schools compiled by the site. They carry no rank, so nothing here can be read as one. */
public final class SchoolListDtos {

    private SchoolListDtos() {
    }

    public record Summary(String key, String kind, String code, String title, long entries, long profiles) {
    }

    /**
     * One school in a list. {@code schoolId} and {@code slug} are null until a directory school can be matched; {@code fee}
     * is null unless the school publishes its fee on its own website (seed/school-fees.json).
     */
    public record Item(long id, String name, String place, String board, String type, String websiteUrl, Long schoolId, String slug,
                       String imageUrl, String imageCredit, Fee fee) {
    }

    /**
     * A fee as the school itself publishes it: the regular fee for the classes named, per month, quarter or year, and what
     * a new student pays once. Never an estimate. {@code per} is MONTH, QUARTER or YEAR.
     */
    public record Fee(String session, String classes, String label, int min, int max, String per, Integer oneTime,
                      Integer refundable, Integer refundableMax, String note, String sourceUrl, java.time.LocalDate checkedOn) {
    }

    /** The file fees are loaded from; its "_note" for editors is ignored. */
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties(ignoreUnknown = true)
    public record FeeSeed(java.time.LocalDate checkedOn, List<FeeSeedItem> fees) {
    }

    public record FeeSeedItem(String list, String name, String session, String classes, String label, int min, int max, String per,
                              Integer oneTime, Integer refundable, Integer refundableMax, String note, String source) {
    }

    /** The file these lists are loaded from. */
    public record Seed(int version, List<SeedList> lists) {
    }

    public record SeedList(String key, String kind, String code, String title, List<SeedItem> items) {
    }

    public record SeedItem(String name, String place, String stateCode, String board, String type, String website) {
    }
}
