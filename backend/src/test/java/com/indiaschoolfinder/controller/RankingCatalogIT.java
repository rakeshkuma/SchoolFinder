package com.indiaschoolfinder.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.indiaschoolfinder.support.AbstractIntegrationTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.ResultActions;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** The public ranking tables: one list at a time, the publisher's ranks kept apart, and nothing shown before approval. */
class RankingCatalogIT extends AbstractIntegrationTest {

    private static final String HEADER = "school_slug,publisher_code,ranking_name,ranking_year,category,scope,rank_position,state_rank,city_rank,score,max_score,rating,source_url,retrieved_date\n";
    private static final String TAIL = ",https://example.org/list,2026-10-01\n";

    @org.springframework.beans.factory.annotation.Autowired com.indiaschoolfinder.config.SchoolListLoader listLoader;
    @org.springframework.beans.factory.annotation.Autowired com.indiaschoolfinder.service.BestPlacesService bestPlaces;

    private String aaa;
    private String bbb;
    private String ccc;

    @BeforeEach
    void clean() {
        jdbc.execute("DELETE FROM ranking_verification");
        jdbc.execute("DELETE FROM ranking_source");
        jdbc.execute("DELETE FROM ranking_import_job");
        jdbc.execute("DELETE FROM ranking_edition WHERE name LIKE 'Test %'");
        aaa = school("Aaa Rank School", "DL", "Delhi", "CBSE", "PRIVATE");
        bbb = school("Bbb Rank School", "DL", "Delhi", "CISCE", "GOVERNMENT");
        ccc = school("Ccc Rank School", "BR", "Patna", "CBSE", "PRIVATE");
    }

    private String school(String name, String state, String city, String board, String type) {
        String slug = name.toLowerCase().replace(' ', '-') + "-" + System.nanoTime();
        jdbc.update("""
                INSERT INTO school (name, slug, school_type, education_board_code, city, state_code, source_url, active, verification_status, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, 'https://example.org', TRUE, 'UNVERIFIED', now(), now())""", name, slug, type, board, city, state);
        return slug;
    }

    private ResultActions upload(String csv, String mode) throws Exception {
        return mockMvc.perform(multipart("/api/v1/admin/import/external-rankings").file(new MockMultipartFile("file", "list.csv", "text/csv", csv.getBytes(StandardCharsets.UTF_8)))
                .param("mode", mode).header("Authorization", adminToken()));
    }

    private String list() {
        return HEADER
                + aaa + ",IIRF,Test Top Schools,2026,All,NATIONAL,1,1,,91.5,100," + TAIL
                + bbb + ",IIRF,Test Top Schools,2026,All,NATIONAL,2,2,,,," + TAIL
                + ccc + ",IIRF,Test Top Schools,2026,All,NATIONAL,3,1,,,," + TAIL;
    }

    private long approveLatestJob() throws Exception {
        JsonNode jobs = body(mockMvc.perform(get("/api/v1/admin/import/ranking-jobs").header("Authorization", adminToken())).andReturn());
        long id = jobs.at("/content/0/id").asLong();
        mockMvc.perform(post("/api/v1/admin/import/ranking-jobs/" + id + "/approve").header("Authorization", adminToken())
                .contentType("application/json").content("{\"note\":\"Checked against the list\"}")).andExpect(status().isOk());
        return id;
    }

    private long edition() throws Exception {
        JsonNode list = body(mockMvc.perform(get("/api/v1/rankings/editions")).andReturn());
        for (JsonNode e : list) if (e.get("name").asText().equals("Test Top Schools")) return e.get("id").asLong();
        throw new AssertionError("no edition");
    }

    @Test
    void nothingIsPublicUntilAnImportIsApprovedAndEveryDecisionIsKept() throws Exception {
        upload(list(), "ALL_OR_NOTHING").andExpect(status().isOk());
        mockMvc.perform(get("/api/v1/rankings/editions")).andExpect(jsonPath("$[?(@.name == 'Test Top Schools')]").isEmpty());
        mockMvc.perform(get("/api/v1/admin/import/ranking-jobs").header("Authorization", adminToken()))
                .andExpect(jsonPath("$.content[0].awaitingApproval").value(3)).andExpect(jsonPath("$.content[0].created").value(3));
        approveLatestJob();
        assertThat(jdbc.queryForObject("SELECT count(*) FROM ranking_verification WHERE status = 'VERIFIED'", Integer.class)).isEqualTo(3);
        mockMvc.perform(post("/api/v1/admin/import/ranking-jobs/1/approve").contentType("application/json").content("{}")).andExpect(status().isUnauthorized());
    }

    @Test
    void ranksStaySeparateAndFiltersNeverRenumber() throws Exception {
        upload(list(), "ALL_OR_NOTHING");
        approveLatestJob();
        long e = edition();
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)))
                .andExpect(jsonPath("$.totalElements").value(3))
                .andExpect(jsonPath("$.content[0].nationalRank").value(1))
                .andExpect(jsonPath("$.content[0].score").value(91.5))
                .andExpect(jsonPath("$.content[0].maxScore").value(100))
                .andExpect(jsonPath("$.content[1].score").doesNotExist())
                .andExpect(jsonPath("$.content[2].schoolName").value("Ccc Rank School"));
        // Ccc is first in its state and third nationally: neither number replaces the other.
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("state", "BR"))
                .andExpect(jsonPath("$.content[0].nationalRank").value(3)).andExpect(jsonPath("$.content[0].stateRank").value(1))
                .andExpect(jsonPath("$.content[0].cityRank").doesNotExist());
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("schoolType", "GOVERNMENT"))
                .andExpect(jsonPath("$.totalElements").value(1)).andExpect(jsonPath("$.content[0].nationalRank").value(2));
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("board", "CISCE").param("q", "bbb"))
                .andExpect(jsonPath("$.totalElements").value(1));
        // Top 100 of a three-school list is three schools.
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("size", "100")).andExpect(jsonPath("$.content.length()").value(3));
        mockMvc.perform(get("/api/v1/rankings/places").param("edition", String.valueOf(e)))
                .andExpect(jsonPath("$.states.length()").value(2)).andExpect(jsonPath("$.cities.length()").value(2));
        // Sorting by state puts Bihar's school first and keeps its national rank of 3; an unknown sort is refused.
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("sort", "STATE"))
                .andExpect(jsonPath("$.content[0].schoolName").value("Ccc Rank School"))
                .andExpect(jsonPath("$.content[0].nationalRank").value(3));
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("sort", "RANDOM"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void bestSchoolsPagesCountOnlyWhatIsRankedOrListedThere() throws Exception {
        // A third Delhi school, so Delhi has the three ranked schools a best-schools page needs to be indexed.
        String ddd = school("Ddd Rank School", "DL", "Delhi", "CBSE", "PRIVATE");
        upload(list() + ddd + ",IIRF,Test Top Schools,2026,All,NATIONAL,4,3,,,," + TAIL, "ALL_OR_NOTHING");
        approveLatestJob();
        mockMvc.perform(get("/api/v1/rankings/best/bihar"))
                .andExpect(jsonPath("$.kind").value("STATE")).andExpect(jsonPath("$.ranked").value(1))
                .andExpect(jsonPath("$.rankingSource").isNotEmpty());
        mockMvc.perform(get("/api/v1/rankings/best/patna"))
                .andExpect(jsonPath("$.kind").value("CITY")).andExpect(jsonPath("$.stateCode").value("BR"))
                .andExpect(jsonPath("$.ranked").value(1))
                .andExpect(jsonPath("$.related[0].slug").value("bihar"));
        mockMvc.perform(get("/api/v1/rankings/best/atlantis")).andExpect(status().isNotFound());
        mockMvc.perform(get("/api/v1/rankings/best/no%20spaces")).andExpect(status().isBadRequest());
        String head = mockMvc.perform(get("/api/v1/seo/head/rankings/best-schools-in-patna")).andReturn().getResponse().getContentAsString();
        org.assertj.core.api.Assertions.assertThat(head).contains("<title>Best Schools in Patna")
                .contains("href=\"http://localhost/rankings/best-schools-in-patna\"").contains("BreadcrumbList");
        org.assertj.core.api.Assertions.assertThat(mockMvc.perform(get("/api/v1/seo/head/rankings/best-schools-in-atlantis"))
                .andReturn().getResponse().getContentAsString()).contains("noindex");
        // The page's content is in the server HTML: the publisher's ranks as printed, linked to each school, and the questions.
        String delhiHead = mockMvc.perform(get("/api/v1/seo/head/rankings/best-schools-in-delhi")).andReturn().getResponse().getContentAsString();
        org.assertj.core.api.Assertions.assertThat(delhiHead).doesNotContain("noindex");
        String page = mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-delhi")).andReturn().getResponse()
                .getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        org.assertj.core.api.Assertions.assertThat(page).contains("<h2>Ranked in IIRF 2026</h2>").contains(">Aaa Rank School</a>")
                .contains(">Ddd Rank School</a>").contains("State #3 · India #4").doesNotContain("Ccc Rank School")
                .contains("<dt>Which are the best schools in Delhi?</dt>").contains("Aaa Rank School (#1)")
                .contains("href=\"/states/delhi\"").contains("href=\"/rankings/methodology\"");
        // The rankings page answers from the published list, for this list only, and says it is not the whole ranking.
        org.assertj.core.api.Assertions.assertThat(mockMvc.perform(get("/api/v1/seo/body/rankings")).andReturn().getResponse()
                        .getContentAsString(java.nio.charset.StandardCharsets.UTF_8))
                .contains("<h2>Quick answers</h2>").contains("Aaa Rank School").contains("That is its place in this list only.")
                .contains("from this ranking, not all of it");
        // The place's directory page links to its best-schools page once that page is indexable (Delhi: 3), not before (Bihar: 1).
        bestPlaces.forgetIndexedPages();
        org.assertj.core.api.Assertions.assertThat(mockMvc.perform(get("/api/v1/seo/body/states/delhi")).andReturn().getResponse()
                        .getContentAsString(java.nio.charset.StandardCharsets.UTF_8))
                .contains("<a href=\"/rankings/best-schools-in-delhi\">Best schools in Delhi</a>: 3 schools in published rankings and lists");
        org.assertj.core.api.Assertions.assertThat(mockMvc.perform(get("/api/v1/seo/body/states/bihar")).andReturn().getResponse()
                .getContentAsString(java.nio.charset.StandardCharsets.UTF_8)).doesNotContain("best-schools-in-bihar");
        mockMvc.perform(get("/api/v1/rankings/best")).andExpect(jsonPath("$[?(@.slug == 'delhi')].stateCode").value("DL"));
        // Bihar has one ranked school: still noindex, so no server content is sent for it.
        org.assertj.core.api.Assertions.assertThat(mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-bihar"))
                .andReturn().getResponse().getContentAsString()).isEmpty();
    }

    @Test
    void aCityWhoseSchoolsPublishFeesShowsThemWithTheirSources() throws Exception {
        listLoader.run(null);
        school("Eee Fee School", "HR", "Gurugram", "CBSE", "PRIVATE");
        // "Sector 14, Gurugram" counts for Gurugram, so the whole of the city's own list (43 schools) is counted.
        mockMvc.perform(get("/api/v1/rankings/best/gurugram"))
                .andExpect(jsonPath("$.listed").value(org.hamcrest.Matchers.greaterThanOrEqualTo(43)))
                .andExpect(jsonPath("$.indexable").value(true))
                .andExpect(jsonPath("$.withFees").value(org.hamcrest.Matchers.greaterThan(0)))
                .andExpect(jsonPath("$.feeRange.lowSchool").isNotEmpty()).andExpect(jsonPath("$.feeRange.highSchool").isNotEmpty());
        String head = mockMvc.perform(get("/api/v1/seo/head/rankings/best-schools-in-gurugram")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8);
        assertThat(head).contains("<title>Best Schools in Gurugram (Gurgaon): Rankings &amp; Fees").contains("from their own fee pages")
                .doesNotContain("noindex");
        String page = mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-gurugram")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8);
        assertThat(page).contains("<dt>What are the fees of schools in Gurugram?</dt>").contains("publish their fees on their own websites")
                .contains("rel=\"nofollow noopener\">School's fee page</a>").contains("Fees are as each school publishes them on its own website, checked ")
                .contains("One-time charges: ");
        // A place where no school publishes a fee keeps its title (Jharkhand: its list publishes none).
        school("Jh Fee School", "JH", "Ranchi", "CBSE", "PRIVATE");
        assertThat(mockMvc.perform(get("/api/v1/seo/head/rankings/best-schools-in-jharkhand")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8)).doesNotContain("Fees").doesNotContain("fee");
    }

    @Test
    void citiesWithoutTheirOwnListShowTheFeesOfTheirStateListNarrowedToTheCity() throws Exception {
        listLoader.run(null);
        school("Noi Fee School", "UP", "Noida", "CBSE", "PRIVATE");
        // Noida's page shows the Uttar Pradesh list narrowed to Noida (Greater Noida too); 14 of those schools publish fees.
        mockMvc.perform(get("/api/v1/rankings/best/noida"))
                .andExpect(jsonPath("$.withFees").value(14))
                .andExpect(jsonPath("$.feeRange.lowSchool").value("Vishwa Bharati Public School, Noida"))
                .andExpect(jsonPath("$.feeRange.low").value(9393)).andExpect(jsonPath("$.feeRange.lowPer").value("MONTH"))
                .andExpect(jsonPath("$.feeRange.highSchool").value("Pathways School Noida"))
                .andExpect(jsonPath("$.feeRange.high").value(379000)).andExpect(jsonPath("$.feeRange.highPer").value("QUARTER"));
        assertThat(mockMvc.perform(get("/api/v1/seo/head/rankings/best-schools-in-noida")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8)).contains("<title>Best Schools in Noida").contains("Rankings &amp; Fees");
        String page = mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-noida")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8);
        assertThat(page).contains("<dt>What are the fees of schools in Noida?</dt>").contains("14 schools on this page publish their fees")
                .contains("Tuition fee 2027-28: ₹36,300–37,800 a quarter (Nursery to IX and XI)")
                .contains("https://www.pathwaysnoida.edu.in/fee-1-12");
        // The sitemap dates the page by the day its fees were read (the seed's checked date, shown on the page).
        String sitemap = mockMvc.perform(get("/sitemaps/pages.xml")).andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        assertThat(sitemap).containsPattern("/rankings/best-schools-in-noida</loc><lastmod>\\d{4}-\\d{2}-\\d{2}</lastmod>");
        // Faridabad: the Haryana list narrowed to Faridabad; five schools publish fees.
        school("Fbd Fee School", "HR", "Faridabad", "CBSE", "PRIVATE");
        mockMvc.perform(get("/api/v1/rankings/best/faridabad"))
                .andExpect(jsonPath("$.withFees").value(5))
                .andExpect(jsonPath("$.feeRange.lowSchool").value("DAV Public School, Sector 14, Faridabad"))
                .andExpect(jsonPath("$.feeRange.low").value(9020)).andExpect(jsonPath("$.feeRange.lowPer").value("MONTH"))
                .andExpect(jsonPath("$.feeRange.highSchool").value("Manav Rachna International School, Sector 14"))
                .andExpect(jsonPath("$.feeRange.high").value(71295)).andExpect(jsonPath("$.feeRange.highPer").value("QUARTER"));
        // Lucknow: two fees, the lowest and highest both at City Montessori School (compared per month).
        school("Lko Fee School", "UP", "Lucknow", "CBSE", "PRIVATE");
        mockMvc.perform(get("/api/v1/rankings/best/lucknow"))
                .andExpect(jsonPath("$.withFees").value(2))
                .andExpect(jsonPath("$.feeRange.lowSchool").value("City Montessori School"))
                .andExpect(jsonPath("$.feeRange.highSchool").value("City Montessori School"));
        assertThat(mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-lucknow")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8)).contains("₹6,370 a month to ₹12,300 a month, both at City Montessori School");
        // Ghaziabad: monthly, quarterly and yearly fees compared per month (₹8,800, ₹14,803, ₹21,050).
        school("Gzb Fee School", "UP", "Ghaziabad", "CBSE", "PRIVATE");
        mockMvc.perform(get("/api/v1/rankings/best/ghaziabad"))
                .andExpect(jsonPath("$.withFees").value(3))
                .andExpect(jsonPath("$.feeRange.lowSchool").value("The Cambridge School, Indirapuram"))
                .andExpect(jsonPath("$.feeRange.low").value(8800)).andExpect(jsonPath("$.feeRange.lowPer").value("MONTH"))
                .andExpect(jsonPath("$.feeRange.highSchool").value("Delhi Public School, Ghaziabad (Vasundhara)"))
                .andExpect(jsonPath("$.feeRange.high").value(252600)).andExpect(jsonPath("$.feeRange.highPer").value("YEAR"));
        // Delhi: the state page shows its whole list, so the school-published fees appear on its cards.
        school("Dl Fee School", "DL", "New Delhi", "CBSE", "PRIVATE");
        assertThat(mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-delhi")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8)).contains("₹1,95,096 a year").contains("₹8,835–9,110 a month")
                .contains("₹2,28,000–3,66,000 a quarter"); // past the 60th school A to Z: the whole list is on the page
        // A state page counts the fees on its lists as a city page does; Jharkhand's list publishes none, so its page is unchanged.
        mockMvc.perform(get("/api/v1/rankings/best/delhi"))
                .andExpect(jsonPath("$.kind").value("STATE"))
                .andExpect(jsonPath("$.withFees").value(7))
                .andExpect(jsonPath("$.feeRange.lowSchool").value("Laxman Public School"));
        assertThat(mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-delhi")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8)).contains("What are the fees of schools in Delhi?");
        mockMvc.perform(get("/api/v1/rankings/best/jharkhand"))
                .andExpect(jsonPath("$.withFees").value(0))
                .andExpect(jsonPath("$.feeRange").doesNotExist());
        // Hisar: one school publishes its fee, so the page uses the one-school wording.
        school("Hsr Fee School", "HR", "Hisar", "CBSE", "PRIVATE");
        mockMvc.perform(get("/api/v1/rankings/best/hisar"))
                .andExpect(jsonPath("$.withFees").value(1))
                .andExpect(jsonPath("$.feeRange.lowSchool").value("Vidya Devi Jindal School"));
        assertThat(mockMvc.perform(get("/api/v1/seo/body/rankings/best-schools-in-hisar")).andReturn().getResponse()
                .getContentAsString(StandardCharsets.UTF_8)).contains("One school on this page publishes its fee");
        // Varanasi: DPS Varanasi's quarterly fee, and only Varanasi's schools.
        school("Vns Fee School", "UP", "Varanasi", "CBSE", "PRIVATE");
        mockMvc.perform(get("/api/v1/rankings/best/varanasi"))
                .andExpect(jsonPath("$.withFees").value(1))
                .andExpect(jsonPath("$.feeRange.lowSchool").value("Delhi Public School, Varanasi"))
                .andExpect(jsonPath("$.feeRange.low").value(33573)).andExpect(jsonPath("$.feeRange.lowPer").value("QUARTER"));
    }

    @Test
    void topTabsFollowThePublishersRanksAndOnlyGroupsWithDataAreOffered() throws Exception {
        upload(list(), "ALL_OR_NOTHING");
        approveLatestJob();
        long e = edition();
        // A Top 2 is ranks 1 and 2, whatever number of rows the list has.
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("maxRank", "2")).andExpect(jsonPath("$.totalElements").value(2));
        mockMvc.perform(get("/api/v1/rankings/places").param("edition", String.valueOf(e)))
                .andExpect(jsonPath("$.boards[?(@.code == 'IB')]").isEmpty())
                .andExpect(jsonPath("$.government.length()").value(1)).andExpect(jsonPath("$.government[0].code").value("OTHER"))
                .andExpect(jsonPath("$.boarding").isEmpty());
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("government", "OTHER"))
                .andExpect(jsonPath("$.totalElements").value(1)).andExpect(jsonPath("$.content[0].nationalRank").value(2));
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("government", "KV")).andExpect(jsonPath("$.totalElements").value(0));
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(e)).param("boarding", "ANY")).andExpect(jsonPath("$.totalElements").value(0));
        mockMvc.perform(get("/api/v1/rankings/sections"))
                .andExpect(jsonPath("$.rankings").value(true)).andExpect(jsonPath("$.government").value(true))
                .andExpect(jsonPath("$.green").value(false));
    }

    @Test
    void aReimportUpdatesTheSameEntryAndDuplicatesAreRefused() throws Exception {
        upload(list(), "ALL_OR_NOTHING");
        approveLatestJob();
        upload(HEADER + aaa + ",IIRF,Test Top Schools,2026,All,NATIONAL,4,,,,," + TAIL, "ALL_OR_NOTHING").andExpect(jsonPath("$.updated").value(1));
        assertThat(jdbc.queryForObject("SELECT count(*) FROM ranking_source", Integer.class)).isEqualTo(3);
        assertThat(jdbc.queryForObject("SELECT verification_status FROM ranking_source WHERE national_rank = 4", String.class)).isEqualTo("UNVERIFIED");
        String twice = HEADER + aaa + ",IIRF,Test Top Schools,2026,All,NATIONAL,1,,,,," + TAIL + aaa + ",IIRF,Test Top Schools,2026,All,NATIONAL,2,,,,," + TAIL;
        upload(twice, "ALL_OR_NOTHING").andExpect(jsonPath("$.committed").value(false));
        JsonNode jobs = body(mockMvc.perform(get("/api/v1/admin/import/ranking-jobs").header("Authorization", adminToken())).andReturn());
        assertThat(jobs.at("/content/0/errors/0/message").asText()).contains("twice");
    }

    @Test
    void aRatingIsNotARankAndTheBoardWithNoListHasNone() throws Exception {
        upload(HEADER + aaa + ",GSP,Test Green,2025-26,Green school rating,NATIONAL,,,,,,GREEN" + TAIL + bbb + ",GSP,Test Green,2025-26,Green school rating,NATIONAL,,,,,,RED" + TAIL, "ALL_OR_NOTHING")
                .andExpect(status().isOk());
        approveLatestJob();
        JsonNode list = body(mockMvc.perform(get("/api/v1/rankings/editions")).andReturn());
        assertThat(list.toString()).doesNotContain("\"boardCode\":\"CBSE\"");
        long id = -1;
        for (JsonNode e : list) if (e.get("name").asText().equals("Test Green")) id = e.get("id").asLong();
        mockMvc.perform(get("/api/v1/rankings/table").param("edition", String.valueOf(id)))
                .andExpect(jsonPath("$.content[0].rating").value("GREEN")).andExpect(jsonPath("$.content[0].nationalRank").doesNotExist());
        upload(HEADER + aaa + ",GSP,Test Green,2025-26,x,NATIONAL,,,,,,PURPLE" + TAIL, "ALL_OR_NOTHING").andExpect(jsonPath("$.committed").value(false));
    }
}
