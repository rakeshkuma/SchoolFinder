package com.indiaschoolfinder.controller;

import com.indiaschoolfinder.config.SchoolListLoader;
import com.indiaschoolfinder.service.SchoolListService;
import com.indiaschoolfinder.support.AbstractIntegrationTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class SchoolListIT extends AbstractIntegrationTest {

    @Autowired SchoolListLoader loader;
    @Autowired SchoolListService service;

    @BeforeEach
    void load() throws Exception {
        loader.run(null);
    }

    private void school(String name, String state, String city) {
        jdbc.update("""
                INSERT INTO school (name, slug, school_type, city, state_code, source_url, active, verification_status, created_at, updated_at)
                VALUES (?, ?, 'PRIVATE', ?, ?, 'https://example.org', TRUE, 'UNVERIFIED', now(), now())""",
                name, "list-" + System.nanoTime(), city, state);
    }

    @Test
    void everyListIsLoadedAndHasNoRank() throws Exception {
        mockMvc.perform(get("/api/v1/school-lists"))
                .andExpect(jsonPath("$.length()").value(14))
                .andExpect(jsonPath("$[?(@.key == 'india-top')].entries").value(100))
                .andExpect(jsonPath("$[?(@.key == 'state-br')].entries").value(69))
                .andExpect(jsonPath("$[?(@.key == 'board-state')].entries").value(5));
        String body = mockMvc.perform(get("/api/v1/school-lists/board-state")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        assertThat(body).doesNotContain("rank").doesNotContain("position");
    }

    @Test
    void aListReadsAToZAndCanBeSearched() throws Exception {
        mockMvc.perform(get("/api/v1/school-lists/board-cambridge"))
                .andExpect(jsonPath("$.content[0].name").value("Hebron School"))
                .andExpect(jsonPath("$.content[5].name").value("Unison World School"));
        mockMvc.perform(get("/api/v1/school-lists/board-cambridge").param("q", "ooty")).andExpect(jsonPath("$.totalElements").value(1));
        // A search matches from the start of a word: Agra's schools, never Prayagraj's; Greater Noida still counts as Noida.
        mockMvc.perform(get("/api/v1/school-lists/state-up").param("q", "agra"))
                .andExpect(jsonPath("$.content[?(@.place =~ /.*Prayagraj.*/)]").isEmpty())
                .andExpect(jsonPath("$.content[?(@.name == 'Delhi Public School, Agra')]").isNotEmpty());
        mockMvc.perform(get("/api/v1/school-lists/state-up").param("q", "noida"))
                .andExpect(jsonPath("$.content[?(@.place =~ /.*Greater Noida.*/)]").isNotEmpty());
        // Punctuation is taken literally.
        mockMvc.perform(get("/api/v1/school-lists/state-up").param("q", "st. mary"))
                .andExpect(jsonPath("$.content[?(@.name == 'St. Mary\\'s Academy, Meerut')]").isNotEmpty());
        mockMvc.perform(get("/api/v1/school-lists/state-up").param("q", "(")).andExpect(status().isOk());
        mockMvc.perform(get("/api/v1/school-lists/no-such-list")).andExpect(status().isNotFound());
    }

    @Test
    void aStateWithoutAListGathersEveryListsSchoolsOnce() throws Exception {
        // Bishop Cotton Boys' School is on the India, CISCE and boarding lists: one card, from the start of "Bengaluru".
        mockMvc.perform(get("/api/v1/school-lists/nearby-KA").param("q", "bengaluru").param("size", "100"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[?(@.name == \"Bishop Cotton Boys' School\")]").value(org.hamcrest.Matchers.hasSize(1)))
                .andExpect(jsonPath("$.content[?(@.name == 'Rashtriya Military School, Bengaluru')]").isNotEmpty())
                .andExpect(jsonPath("$.content[?(@.place =~ /.*Patna.*/)]").isEmpty());
        // A city with neither its own list nor a state list gets the gathered list; a Jharkhand town keeps Jharkhand's.
        assertThat(service.forPlace("KA", "Bengaluru")).singleElement().satisfies(pl -> assertThat(pl.list().key()).isEqualTo("nearby-KA"));
        assertThat(service.forPlace("JH", "Ranchi")).singleElement().satisfies(pl -> assertThat(pl.list().key()).isEqualTo("state-jh"));
        assertThat(service.forPlace("KA", null)).isEmpty();
    }

    @Test
    void aProfileLinksOnlyWhenExactlyOneSchoolFits() throws Exception {
        school("HEBRON SCHOOL", "TN", "Ooty");
        // Two spellings of one name in a state: neither school is linked.
        school("Kasiga School", "UK", "Dehradun");
        school("Kasiga-School", "UK", "Mussoorie");
        service.match();
        mockMvc.perform(get("/api/v1/school-lists/board-cambridge").param("q", "hebron")).andExpect(jsonPath("$.content[0].slug").isNotEmpty());
        mockMvc.perform(get("/api/v1/school-lists/board-cambridge").param("q", "kasiga")).andExpect(jsonPath("$.content[0].slug").doesNotExist());
    }

    @Test
    void aSchoolOfTheSameNameInAnotherTownIsNotLinked() throws Exception {
        // The Gurugram list's "DAV Public School, Sector 14" once opened the Faridabad school of that name.
        // The directory knows Gurugram from its other schools, as the live directory does.
        school("Another School", "HR", "Gurugram");
        school("D A V Public School, Sector 14", "HR", "Faridabad");
        service.match();
        mockMvc.perform(get("/api/v1/school-lists/city-gurugram").param("q", "DAV Public School, Sector 14"))
                .andExpect(jsonPath("$.content[0].slug").doesNotExist());
        // The Gurugram school of that name is the one it opens.
        school("DAV Public School Sector 14", "HR", "Gurugram");
        service.match();
        mockMvc.perform(get("/api/v1/school-lists/city-gurugram").param("q", "DAV Public School, Sector 14"))
                .andExpect(jsonPath("$.content[0].slug").isNotEmpty());
        // Ooty and Ootacamund are one town.
        school("Good Shepherd International School", "TN", "Ootacamund");
        service.match();
        mockMvc.perform(get("/api/v1/school-lists/board-ib").param("q", "good shepherd")).andExpect(jsonPath("$.content[0].slug").isNotEmpty());
    }

    @Test
    void aSchoolThatPublishesItsFeeShowsItWithItsSource() throws Exception {
        mockMvc.perform(get("/api/v1/school-lists/city-gurugram").param("q", "ridge valley"))
                .andExpect(jsonPath("$.content[0].fee.per").value("QUARTER"))
                .andExpect(jsonPath("$.content[0].fee.session").value("2026-27"))
                .andExpect(jsonPath("$.content[0].fee.sourceUrl").value("https://ridgevalleyschool.org/fee-structure"))
                .andExpect(jsonPath("$.content[0].fee.checkedOn").value("2026-12-06"));
        mockMvc.perform(get("/api/v1/school-lists/city-gurugram").param("q", "amity")).andExpect(jsonPath("$.content[0].fee").doesNotExist());
    }
}
