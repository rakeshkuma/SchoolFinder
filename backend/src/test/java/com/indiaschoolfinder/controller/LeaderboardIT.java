package com.indiaschoolfinder.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.indiaschoolfinder.service.PracticeService;
import com.indiaschoolfinder.support.AbstractIntegrationTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.MediaType;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Rankings from real attempts: order, ties, privacy, filters and "my rank". */
class LeaderboardIT extends AbstractIntegrationTest {

    @Autowired
    private PracticeService practice;

    @BeforeEach
    void clean() throws Exception {
        jdbc.execute("TRUNCATE participant RESTART IDENTITY CASCADE");
        jdbc.execute("TRUNCATE practice_set RESTART IDENTITY");
        jdbc.execute("TRUNCATE exam RESTART IDENTITY CASCADE");
        for (String[] seed : new String[][]{{"seed/practice.json", "practice-sets"}, {"seed/exams.json", "exams"}}) {
            JsonNode catalogue = objectMapper.readTree(new ClassPathResource(seed[0]).getInputStream());
            mockMvc.perform(post("/api/v1/admin/" + seed[1] + "/import").header("Authorization", editorToken())
                    .contentType(MediaType.APPLICATION_JSON).content(json(catalogue))).andExpect(status().isOk());
        }
    }

    private String join(String nickname, String state, String age, boolean listed) throws Exception {
        Map<String, Object> p = new HashMap<>(Map.of("nickname", nickname, "stateCode", state, "showCity", false, "age", age,
                "publicListing", listed));
        return body(mockMvc.perform(post("/api/v1/participants").contentType(MediaType.APPLICATION_JSON).content(json(p)))
                .andExpect(status().isCreated()).andReturn()).get("token").asText();
    }

    private List<String> jnvst(int from, int to) {
        return practice.bankIndex().keySet().stream().filter(id -> id.startsWith("jnvst-")).sorted().toList().subList(from, to);
    }

    /** Answers every question, the first {@code right} correctly. */
    private void take(String token, List<String> ids, int right) throws Exception {
        Map<String, Integer> answers = new HashMap<>();
        for (int i = 0; i < ids.size(); i++) {
            int answer = practice.bankIndex().get(ids.get(i)).question().answer();
            answers.put(ids.get(i), i < right ? answer : (answer + 1) % 2);
        }
        Map<String, Object> a = new HashMap<>(Map.of("clientId", UUID.randomUUID().toString(), "title", "Practice", "mode", "QUICK",
                "questionIds", ids, "answers", answers, "durationSeconds", 60));
        mockMvc.perform(post("/api/v1/participants/me/attempts").header("X-Participant-Token", token)
                .contentType(MediaType.APPLICATION_JSON).content(json(a))).andExpect(status().isCreated());
    }

    /** A sitting of one whole set (mode SET), the first {@code right} answered correctly, the rest wrongly. */
    private void sit(String token, String slug, List<String> ids, int right, int seconds) throws Exception {
        Map<String, Integer> answers = new HashMap<>();
        for (int i = 0; i < ids.size(); i++) {
            int answer = practice.bankIndex().get(ids.get(i)).question().answer();
            answers.put(ids.get(i), i < right ? answer : (answer + 1) % 2);
        }
        Map<String, Object> a = new HashMap<>(Map.of("clientId", UUID.randomUUID().toString(), "title", "Mock", "mode", "SET",
                "examSlug", "jnvst", "setSlug", slug, "questionIds", ids, "answers", answers, "durationSeconds", seconds));
        mockMvc.perform(post("/api/v1/participants/me/attempts").header("X-Participant-Token", token)
                .contentType(MediaType.APPLICATION_JSON).content(json(a))).andExpect(status().isCreated());
    }

    private List<String> setIds(String slug) {
        return practice.bankIndex().keySet().stream().filter(id -> id.startsWith(slug + "/")).toList();
    }

    @Test
    void ranksOneTestByEachStudentsBestCompleteAttemptNeverByTime() throws Exception {
        List<String> mock = setIds("jnvst-mock-1");
        String asha = join("Asha Star", "BR", "ADULT", true);
        String ravi = join("Ravi Kumar", "UP", "ADULT", true);
        String meera = join("Meera Calm", "BR", "ADULT", true);
        String kabir = join("Kabir Quick", "DL", "ADULT", true);
        sit(asha, "jnvst-mock-1", mock, 60, 6000);
        sit(asha, "jnvst-mock-1", mock, 50, 6000);          // a worse retake does not lower her best
        sit(ravi, "jnvst-mock-1", mock, 70, 7000);          // more marks, slower: still first
        sit(meera, "jnvst-mock-1", mock, 60, 3000);         // same marks as Asha, faster, but Asha scored first
        sit(kabir, "jnvst-mock-1", mock.subList(0, 10), 10, 600); // claims the mock but sat 10 questions: not ranked
        sit(kabir, "jnvst-mat-1", setIds("jnvst-mat-1").subList(0, 20), 20, 900);
        sit(kabir, "jnvst-mock-1", setIds("jnvst-mat-1").subList(0, 20), 20, 900); // another set's questions: not ranked

        mockMvc.perform(get("/api/v1/leaderboard").param("test", "jnvst-mock-1").header("X-Participant-Token", meera))
                .andExpect(jsonPath("$.participants").value(3))
                .andExpect(jsonPath("$.rows[0].nickname").value("Ravi K.")) // others see first name and an initial
                .andExpect(jsonPath("$.rows[0].marks").value(87.5))
                .andExpect(jsonPath("$.rows[0].maxMarks").value(100))
                .andExpect(jsonPath("$.rows[0].seconds").value(7000))
                .andExpect(jsonPath("$.rows[1].nickname").value("Asha S."))
                .andExpect(jsonPath("$.rows[1].marks").value(75))
                .andExpect(jsonPath("$.rows[1].tests").value(2))
                .andExpect(jsonPath("$.rows[1].accuracy").value(75))
                .andExpect(jsonPath("$.rows[2].nickname").value("Meera Calm")) // her own name, whole
                .andExpect(jsonPath("$.rows[2].rank").value(3))
                .andExpect(jsonPath("$.me.row.rank").value(3))
                .andExpect(jsonPath("$.me.above.nickname").value("Asha S."))
                .andExpect(jsonPath("$.me.recent[0]").value(75)).andExpect(jsonPath("$.me.best").value(75))
                .andExpect(jsonPath("$.rows[0].newEntry").value(true)); // no one was ranked a week ago
        mockMvc.perform(get("/api/v1/leaderboard").param("test", "jnvst-mock-1").param("state", "BR"))
                .andExpect(jsonPath("$.participants").value(2));
        mockMvc.perform(get("/api/v1/leaderboard").param("test", "jnvst-mat-1"))
                .andExpect(jsonPath("$.participants").value(1)).andExpect(jsonPath("$.rows[0].marks").value(25));
        // The points ranking is unchanged by the test view and shows no marks.
        mockMvc.perform(get("/api/v1/leaderboard")).andExpect(jsonPath("$.rows[0].marks").doesNotExist());
        mockMvc.perform(get("/api/v1/leaderboard").param("test", "no-such-set")).andExpect(jsonPath("$.participants").value(0));
        mockMvc.perform(get("/api/v1/leaderboard").param("test", "Bad Slug")).andExpect(status().isBadRequest());
    }

    @Test
    void ranksOlympiadStudentsClassByClass() throws Exception {
        String asha = join("Asha Star", "BR", "ADULT", true);
        String ravi = join("Ravi Kumar", "UP", "ADULT", true);
        take(asha, setIds("olympiad-class5-maths-2").subList(0, 3), 3); // 30 Olympiad points, all from Class V
        take(ravi, setIds("olympiad-class6-maths-2").subList(0, 2), 2); // 20 Olympiad points, all from Class VI
        take(ravi, jnvst(0, 2), 2);                                    // entrance points: not Olympiad, not a class

        mockMvc.perform(get("/api/v1/leaderboard").param("category", "OLYMPIAD"))
                .andExpect(jsonPath("$.participants").value(2))
                .andExpect(jsonPath("$.rows[0].nickname").value("Asha S."));
        mockMvc.perform(get("/api/v1/leaderboard").param("category", "OLYMPIAD").param("level", "Class V"))
                .andExpect(jsonPath("$.participants").value(1))
                .andExpect(jsonPath("$.rows[0].nickname").value("Asha S."))
                .andExpect(jsonPath("$.rows[0].points").value(30))
                .andExpect(jsonPath("$.rows[0].tests").value(1));
        mockMvc.perform(get("/api/v1/leaderboard").param("category", "OLYMPIAD").param("level", "Class VI"))
                .andExpect(jsonPath("$.participants").value(1))
                .andExpect(jsonPath("$.rows[0].nickname").value("Ravi K."))
                .andExpect(jsonPath("$.rows[0].points").value(20));
        mockMvc.perform(get("/api/v1/leaderboard").param("category", "OLYMPIAD").param("level", "Class X"))
                .andExpect(jsonPath("$.participants").value(0));
        mockMvc.perform(get("/api/v1/leaderboard").param("level", "Class XIII")).andExpect(status().isBadRequest());
        mockMvc.perform(get("/api/v1/leaderboard").param("level", "5")).andExpect(status().isBadRequest());
    }

    @Test
    void ranksByPointsThenAccuracyThenWhoGotThereFirstAndHidesPrivateStudents() throws Exception {
        String asha = join("Asha Star", "BR", "ADULT", true);
        String esha = join("Esha Bright", "BR", "ADULT", true);
        String bina = join("Bina Quiet", "BR", "MINOR", true); // under 18 without consent: ranked, never named
        String dev = join("Dev Rising", "BR", "MINOR_WITH_GUARDIAN", true);
        String cyrus = join("Cyrus Delhi", "DL", "ADULT", true);
        take(asha, jnvst(0, 3), 3);  // 30 points, 100%
        take(esha, jnvst(0, 3), 3);  // 30 points, 100%: level with Asha, who got there first
        take(bina, jnvst(0, 4), 3);  // 30 points, 75%
        take(dev, jnvst(0, 2), 2);   // 20 points
        take(cyrus, jnvst(0, 1), 1); // 10 points

        mockMvc.perform(get("/api/v1/leaderboard"))
                .andExpect(jsonPath("$.participants").value(5))
                .andExpect(jsonPath("$.rows[0].nickname").value("Asha S.")).andExpect(jsonPath("$.rows[0].rank").value(1))
                .andExpect(jsonPath("$.rows[1].nickname").value("Esha B.")).andExpect(jsonPath("$.rows[1].rank").value(2))
                .andExpect(jsonPath("$.rows[2].rank").value(3))
                .andExpect(jsonPath("$.rows[2].listed").value(false))
                .andExpect(jsonPath("$.rows[2].nickname").doesNotExist())
                .andExpect(jsonPath("$.rows[2].stateCode").doesNotExist())
                .andExpect(jsonPath("$.rows[2].accuracy").value(75))
                .andExpect(jsonPath("$.rows[3].nickname").value("Dev R."))
                .andExpect(jsonPath("$.rows[3].initials").value("DR"))
                .andExpect(jsonPath("$.rows[4].nickname").value("Cyrus D."))
                .andExpect(jsonPath("$.me").doesNotExist());

        // State filter, and a private student sees their own place with the students around them.
        mockMvc.perform(get("/api/v1/leaderboard").param("state", "BR").header("X-Participant-Token", bina))
                .andExpect(jsonPath("$.participants").value(4))
                .andExpect(jsonPath("$.me.row.rank").value(3))
                .andExpect(jsonPath("$.me.row.me").value(true))
                .andExpect(jsonPath("$.me.row.nickname").value("Bina Quiet"))
                .andExpect(jsonPath("$.me.above.nickname").value("Esha B."))
                .andExpect(jsonPath("$.me.below.nickname").value("Dev R."))
                .andExpect(jsonPath("$.me.recent[0]").value(75));

        // Search finds listed students only; paging keeps the full ranking's positions.
        mockMvc.perform(get("/api/v1/leaderboard").param("q", "quiet")).andExpect(jsonPath("$.matches").value(0));
        mockMvc.perform(get("/api/v1/leaderboard").param("q", "DEV")).andExpect(jsonPath("$.matches").value(1))
                .andExpect(jsonPath("$.rows[0].rank").value(4));
        // A full name others cannot see cannot be confirmed by searching for it.
        mockMvc.perform(get("/api/v1/leaderboard").param("q", "Rising")).andExpect(jsonPath("$.matches").value(0));
        mockMvc.perform(get("/api/v1/leaderboard").param("size", "2").param("page", "2"))
                .andExpect(jsonPath("$.rows.length()").value(1)).andExpect(jsonPath("$.rows[0].rank").value(5));

        // Exam, category and subject views; an exam nobody practised is an empty ranking, not an error.
        String section = practice.bankIndex().get(jnvst(0, 1).get(0)).question().section();
        mockMvc.perform(get("/api/v1/leaderboard").param("exam", "jnvst").param("category", "ENTRANCE").param("section", section)
                .param("period", "TODAY")).andExpect(jsonPath("$.participants").value(5));
        mockMvc.perform(get("/api/v1/leaderboard").param("exam", "aissee")).andExpect(jsonPath("$.participants").value(0))
                .andExpect(jsonPath("$.rows.length()").value(0));
        mockMvc.perform(get("/api/v1/leaderboard").param("daily", "true")).andExpect(jsonPath("$.participants").value(0));
        mockMvc.perform(get("/api/v1/leaderboard").param("period", "YEAR")).andExpect(status().isBadRequest());

        // A week later Dev practises more and climbs from 4th to 1st; movement is against the ranking a week ago.
        jdbc.update("UPDATE points_ledger SET earned_at = earned_at - interval '8 days'");
        jdbc.update("UPDATE practice_attempt SET created_at = created_at - interval '8 days'");
        take(dev, jnvst(4, 8), 4); // +40: 60 points
        jdbc.update("INSERT INTO participant_achievement (participant_id, code, earned_at) SELECT id, 'STREAK_7', now() FROM participant WHERE nickname = 'Dev Rising' ON CONFLICT DO NOTHING");
        jdbc.update("INSERT INTO participant_achievement (participant_id, code, earned_at) SELECT id, 'FIRST_TEST', now() FROM participant WHERE nickname = 'Dev Rising' ON CONFLICT DO NOTHING");
        mockMvc.perform(get("/api/v1/leaderboard"))
                .andExpect(jsonPath("$.rows[0].nickname").value("Dev R.")).andExpect(jsonPath("$.rows[0].movement").value(3))
                .andExpect(jsonPath("$.rows[0].newEntry").value(false))
                .andExpect(jsonPath("$.rows[0].badges.length()").value(1)).andExpect(jsonPath("$.rows[0].badges[0]").value("STREAK_7"))
                .andExpect(jsonPath("$.rows[1].nickname").value("Asha S.")).andExpect(jsonPath("$.rows[1].movement").value(-1))
                .andExpect(jsonPath("$.rows[3].listed").value(false)).andExpect(jsonPath("$.rows[3].badges.length()").value(0)); // a private student shows no badges
        mockMvc.perform(get("/api/v1/leaderboard").param("period", "WEEK"))
                .andExpect(jsonPath("$.rows[0].movement").doesNotExist()).andExpect(jsonPath("$.rows[0].newEntry").value(false));
    }

    /** Questions of one exam and section, in a fixed order. */
    private List<String> bySection(String exam, String section, int n) {
        return practice.bankIndex().entrySet().stream()
                .filter(e -> exam.equals(e.getValue().set().getExamSlug()) && section.equals(e.getValue().question().section()))
                .map(Map.Entry::getKey).sorted().limit(n).toList();
    }

    private List<String> badgesOf(String nickname) {
        return jdbc.queryForList("""
                SELECT a.code FROM participant_achievement a JOIN participant p ON p.id = a.participant_id
                WHERE p.nickname = ? ORDER BY a.code""", String.class, nickname);
    }

    @Test
    void subjectBadgesCountDifferentQuestionsRightAcrossExams() throws Exception {
        String ravi = join("Ravi Maths", "BR", "ADULT", true);
        List<String> arithmetic = bySection("jnvst", "Arithmetic", 25);
        List<String> mathematics = bySection("aissee", "Mathematics", 25);
        List<String> mental = bySection("jnvst", "Mental Ability", 50);
        org.assertj.core.api.Assertions.assertThat(arithmetic).hasSize(25);
        org.assertj.core.api.Assertions.assertThat(mathematics).hasSize(25);
        org.assertj.core.api.Assertions.assertThat(mental).hasSize(50);

        take(ravi, arithmetic, 25);
        take(ravi, arithmetic, 25);                     // a retake adds nothing
        take(ravi, mathematics.subList(0, 24), 24);     // 49 different maths questions right
        take(ravi, mental.subList(0, 25), 25);
        take(ravi, mental.subList(25, 50), 24);         // 49 mental ability questions right, one wrong
        org.assertj.core.api.Assertions.assertThat(badgesOf("Ravi Maths"))
                .doesNotContain("MATHEMATICS_MASTER", "MENTAL_ABILITY_CHAMPION");

        take(ravi, mathematics.subList(24, 25), 1);     // the 50th, from another exam
        take(ravi, mental.subList(49, 50), 1);          // the one missed, now right
        org.assertj.core.api.Assertions.assertThat(badgesOf("Ravi Maths"))
                .contains("MATHEMATICS_MASTER", "MENTAL_ABILITY_CHAMPION", "JNVST_CHAMPION");
        mockMvc.perform(get("/api/v1/leaderboard"))
                // 149 of 150 right also earns accuracy, which comes first
                .andExpect(jsonPath("$.rows[0].badges[0]").value("ACCURACY_CHAMPION"))
                .andExpect(jsonPath("$.rows[0].badges[1]").value("MATHEMATICS_MASTER"))
                .andExpect(jsonPath("$.rows[0].badges[2]").value("MENTAL_ABILITY_CHAMPION"))
                .andExpect(jsonPath("$.rows[0].badges[3]").value("JNVST_CHAMPION"));
        mockMvc.perform(get("/api/v1/leaderboard/achievements"))
                .andExpect(jsonPath("$[?(@.code == 'MATHEMATICS_MASTER')].target").value(50))
                .andExpect(jsonPath("$[?(@.code == 'MENTAL_ABILITY_CHAMPION')].group").value("Subjects"));
    }
}
