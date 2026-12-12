package com.indiaschoolfinder.dto.practice;

import java.time.Instant;
import java.util.List;

public final class LeaderboardDtos {

    private LeaderboardDtos() {
    }

    public enum Period { TODAY, WEEK, MONTH, ALL }

    /**
     * Which points count and who is compared. All null/false: every point, all of India. {@code daily}: only the daily
     * quiz. State, city and track narrow the participants; city matches only students who chose to show it.
     * {@code test}: one practice set's own ranking (each student's best complete, unflagged attempt, by marks) instead
     * of points. {@code level}: only points from questions of that class's practice sets ("Class V"), so an Olympiad
     * ranking can be class-wise.
     */
    public record Filter(Period period, String exam, String category, String section, boolean daily, String state,
                         String city, String track, String q, String test, String level) {

        public Filter(Period period, String exam, String category, String section, boolean daily, String state,
                      String city, String track, String q) {
            this(period, exam, category, section, daily, state, city, track, q, null, null);
        }

        public Filter(Period period, String exam, String category, String section, boolean daily, String state,
                      String city, String track, String q, String test) {
            this(period, exam, category, section, daily, state, city, track, q, test, null);
        }
    }

    /**
     * One ranked participant. A student who is not publicly listed keeps their rank but shows no name or place
     * ({@code listed} false, nickname and places null). {@code accuracy}: correct ÷ attempted over the counted tests,
     * as a whole percentage; {@code streak}: consecutive days with practice up to today or yesterday. In a test
     * ranking {@code marks}, {@code maxMarks} and {@code seconds} (time taken, null if not timed) are those of the
     * student's best attempt, {@code tests} counts their eligible attempts at that test, and {@code points} is 0.
     * Others see a nickname shortened to its first word and the next word's initial ("Asha S."); only the student
     * themselves sees it whole. {@code movement}: places gained (negative: lost) since the same ranking seven days ago,
     * only in an all-time view; null when not worked out or when the student was not ranked then ({@code newEntry} true
     * in that case). {@code badges}: codes of notable badges the student holds, most notable first.
     */
    public record Row(int rank, boolean listed, String nickname, String initials, String stateCode, String city, String track,
                      long points, int tests, Integer accuracy, int streak, boolean me, java.math.BigDecimal marks,
                      java.math.BigDecimal maxMarks, Integer seconds, Integer movement, boolean newEntry, List<String> badges) {

        public Row(int rank, boolean listed, String nickname, String initials, String stateCode, String city, String track,
                   long points, int tests, Integer accuracy, int streak, boolean me, java.math.BigDecimal marks,
                   java.math.BigDecimal maxMarks, Integer seconds) {
            this(rank, listed, nickname, initials, stateCode, city, track, points, tests, accuracy, streak, me, marks, maxMarks,
                    seconds, null, false, List.of());
        }
    }

    /**
     * The requester's own place, with the students just above and below them. {@code recent}: their latest scores as
     * whole percentages, oldest first (up to eight; in a test view their sittings of that test, otherwise their counted
     * tests in this exam or everywhere); {@code best}: their best such percentage ever.
     */
    public record MyRank(Row row, Row above, Row below, List<Integer> recent, Integer best) {

        public MyRank(Row row, Row above, Row below) {
            this(row, above, below, List.of(), null);
        }
    }

    /**
     * A page of the ranking. {@code participants}: everyone ranked in this view; {@code matches}: the rows found by a
     * name search (equal to participants without one).
     */
    public record Page(Period period, Instant from, long participants, long matches, int page, int size, List<Row> rows,
                       MyRank me) {
    }
}
