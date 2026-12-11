package com.indiaschoolfinder.service;

import com.indiaschoolfinder.enums.SchoolNetwork;
import com.indiaschoolfinder.exception.ResourceNotFoundException;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/** Title length (Google shows about 60 characters) and the network page addresses. */
class SeoHeadTitleTest {

    /** The same examples as frontend/src/content/jnvstPrep.test.ts, so the app and the server give one title. */
    @Test
    void jnvstPracticeSetsAreTitledAsParentsSearchWithinSixtyCharacters() {
        assertThat(SeoHeadService.jnvstSetTitle("jnvst-mock-1")).isEqualTo("Free Navodaya Mock Test 1, Class 6 – नवोदय मॉक टेस्ट");
        assertThat(SeoHeadService.jnvstSetTitle("jnvst-mat-6")).isEqualTo("Navodaya Mental Ability Test 6, Class 6 – मानसिक योग्यता");
        assertThat(SeoHeadService.jnvstSetTitle("jnvst-arithmetic-7")).isEqualTo("Navodaya Maths Test 7, Class 6 (Arithmetic) – अंकगणित");
        assertThat(SeoHeadService.jnvstSetTitle("jnvst-evs-4")).isEqualTo("Navodaya EVS Test 4, Class 6 – पर्यावरण अध्ययन");
        assertThat(SeoHeadService.jnvstSetTitle("jnvst-language-3")).isEqualTo("Navodaya Language Test 3, Class 6 – भाषा");
        // Older sets with other names, and other exams, keep their own titles.
        assertThat(SeoHeadService.jnvstSetTitle("jnvst-reading-1")).isNull();
        assertThat(SeoHeadService.jnvstSetTitle("aissee-class6-mock-1")).isNull();
        for (String slug : java.util.List.of("jnvst-mock-10", "jnvst-mat-10", "jnvst-arithmetic-10", "jnvst-evs-10", "jnvst-language-10")) {
            assertThat(SeoHeadService.jnvstSetTitle(slug).length()).as(slug).isLessThanOrEqualTo(SeoHeadService.TITLE_MAX);
        }
    }

    @Test
    void featuredBoardingPagesMatchTheAppAndFitSearchResults() throws java.io.IOException {
        java.nio.file.Path app = java.nio.file.Path.of("../frontend/src/content/boarding.ts");
        if (java.nio.file.Files.exists(app)) {
            // Every featured page of the app has a server head, and the server names no page the app lacks.
            java.util.Set<String> slugs = new java.util.TreeSet<>();
            java.util.regex.Matcher m = java.util.regex.Pattern.compile("^\\s{4}slug: '([a-z0-9-]+)'", java.util.regex.Pattern.MULTILINE)
                    .matcher(java.nio.file.Files.readString(app));
            while (m.find()) slugs.add(m.group(1));
            assertThat(slugs).isEqualTo(new java.util.TreeSet<>(SeoHeadService.BOARDING_FEATURES.keySet()));
        }
        SeoHeadService.BOARDING_FEATURES.values().forEach(f -> {
            assertThat(SeoHeadService.fitTitle(f[0] + " | SchoolDhundo").length()).as(f[0]).isLessThanOrEqualTo(SeoHeadService.TITLE_MAX);
            assertThat(f[1].length()).as(f[1]).isBetween(70, SeoHeadService.DESCRIPTION_MAX);
        });
    }

    @Test
    void placeDescriptionsLoseWholeSentencesNeverHalfOne() {
        // Short place: both sentences fit.
        assertThat(SeoHeadService.fitDescription(SeoHeadService.placeDescription("65 schools in Kolkata, West Bengal")))
                .isEqualTo("65 schools in Kolkata, West Bengal, with board and classes. " + SeoHeadService.PLACE_DETAILS);
        // Long place (cut with "…" on the live site until 19 Nov 2026): the second sentence goes whole.
        assertThat(SeoHeadService.fitDescription(SeoHeadService.placeDescription(
                "14 schools in Daman, Dadra and Nagar Haveli and Daman and Diu")))
                .isEqualTo("14 schools in Daman, Dadra and Nagar Haveli and Daman and Diu, with board and classes.");
    }

    @Test
    void keepsTheSiteNameOnlyWhileTheTitleFitsInSixtyCharacters() {
        assertThat(SeoHeadService.fitTitle("Schools in Bihar | SchoolDhundo")).isEqualTo("Schools in Bihar | SchoolDhundo");
        // 66 characters with the suffix: Ubersuggest flagged these as too long; the place and topic are what matter.
        assertThat(SeoHeadService.fitTitle("Best Schools in Dehradun: Rankings & School Lists | SchoolDhundo"))
                .isEqualTo("Best Schools in Dehradun: Rankings & School Lists");
        // A title without the suffix is never cut.
        String long_ = "A".repeat(80);
        assertThat(SeoHeadService.fitTitle(long_)).isEqualTo(long_);
        assertThat(SeoHeadService.DEFAULT_TITLE.length()).isLessThanOrEqualTo(SeoHeadService.TITLE_MAX);
    }

    @Test
    void profileTitlesFitBySheddingTheSchemePrefixThenTheTopicThenNetworkWords() {
        String admissions = ": Admissions & Details";
        // Short enough as it is: unchanged, with the site name.
        assertThat(SeoHeadService.schoolTitle("Delhi Public School R. K. Puram", null, "", ": Fees, Admissions & Details"))
                .isEqualTo("Delhi Public School R. K. Puram: Fees, Admissions & Details | SchoolDhundo");
        assertThat(SeoHeadService.schoolTitle("Sainik School Amethi", "Amethi", "", admissions))
                .isEqualTo("Sainik School Amethi: Admissions & Details | SchoolDhundo");
        // "PM SHRI School" goes first (the record and the heading keep it), then the topic.
        assertThat(SeoHeadService.schoolTitle("PM SHRI School Jawahar Navodaya Vidyalaya Sukma", "Sukma", "", admissions))
                .isEqualTo("Jawahar Navodaya Vidyalaya Sukma: Admissions & Details | SchoolDhundo");
        assertThat(SeoHeadService.schoolTitle("PM SHRI School Jawahar Navodaya Vidyalaya, Birauli, Samastipur", "Samastipur", "", admissions))
                .isEqualTo("Jawahar Navodaya Vidyalaya, Birauli, Samastipur | SchoolDhundo");
        assertThat(SeoHeadService.schoolTitle("Jawahar Navodaya Vidyalaya, Chendayad", "Kannur", "", admissions))
                .isEqualTo("Jawahar Navodaya Vidyalaya, Chendayad, Kannur | SchoolDhundo");
        // Only a name still too long is shortened to the initials people search by (fitTitle then drops the site name).
        assertThat(SeoHeadService.schoolTitle("PM SHRI School Jawahar Navodaya Vidyalaya, Pilla Salki Dam Site Tudipaju. Phulbani, Kandhamal",
                "Kandhamal", "", admissions)).isEqualTo("JNV Pilla Salki Dam Site Tudipaju. Phulbani, Kandhamal | SchoolDhundo");
        assertThat(SeoHeadService.schoolTitle("PM SHRI Kendriya Vidyalaya No. 2 Air Force Station Hindan Ghaziabad Uttar Pradesh",
                "Ghaziabad", "", admissions)).isEqualTo("KV No. 2 Air Force Station Hindan Ghaziabad Uttar Pradesh | SchoolDhundo");
        // The PIN code that tells namesakes apart is always kept; the topic gives way to it.
        assertThat(SeoHeadService.schoolTitle("Calcutta Public School", "Kolkata", " (700159)", ": ICSE/ISC School Details"))
                .isEqualTo("Calcutta Public School, Kolkata (700159) | SchoolDhundo");
        assertThat(SeoHeadService.fitTitle(SeoHeadService.schoolTitle(
                "PM SHRI School Jawahar Navodaya Vidyalaya, Pilla Salki Dam Site Tudipaju. Phulbani, Kandhamal", "Kandhamal", "", admissions)))
                .hasSizeLessThanOrEqualTo(SeoHeadService.TITLE_MAX);
    }

    @Test
    void networkWordsAndTheSchemePrefixAreRecognisedAsRecorded() {
        assertThat(SeoHeadService.withoutSchemePrefix("PM SHRI Kendriya Vidyalaya Andrews Ganj")).isEqualTo("Kendriya Vidyalaya Andrews Ganj");
        assertThat(SeoHeadService.withoutSchemePrefix("PM Shri School Jawahar Navodaya Vidyalaya, Roopvel")).isEqualTo("Jawahar Navodaya Vidyalaya, Roopvel");
        assertThat(SeoHeadService.withoutSchemePrefix("PM SHRI School")).isEqualTo("PM SHRI School");
        assertThat(SeoHeadService.withoutSchemePrefix("Shri Ram School")).isEqualTo("Shri Ram School");
        assertThat(SeoHeadService.networkInitials("Jawahar Navodaya Vidyalaya, Chendayad")).isEqualTo("JNV Chendayad");
        assertThat(SeoHeadService.networkInitials("Jaawahar Navodaya Vidyalaya Mandi")).isEqualTo("JNV Mandi");
        assertThat(SeoHeadService.networkInitials("Jawahar Navodaya Vidayalaya, Amipur")).isEqualTo("JNV Amipur");
        assertThat(SeoHeadService.networkInitials("Kendriya Vidyalaya No. 1 Jammu")).isEqualTo("KV No. 1 Jammu");
        assertThat(SeoHeadService.networkInitials("Kenriya Vidyalaya Ziro")).isEqualTo("KV Ziro");
        assertThat(SeoHeadService.networkInitials("Delhi Public School")).isEqualTo("Delhi Public School");
    }

    @Test
    void districtPagesSayDistrict() {
        assertThat(SeoHeadService.districtName("Patna")).isEqualTo("Patna District");
        assertThat(SeoHeadService.districtName("Mumbai Suburban")).isEqualTo("Mumbai Suburban District");
        assertThat(SeoHeadService.districtName("Leh District")).isEqualTo("Leh District");
    }

    @Test
    void placeTitlesLeadWithTheirCountAndShortenOnlyWhenTheyWouldNotFit() {
        assertThat(SeoHeadService.placeTitle(412, "Patna District", "Bihar")).isEqualTo("List of 412 Schools in Patna District, Bihar | SchoolDhundo");
        assertThat(SeoHeadService.placeTitle(14, "Gandhidham", "Gujarat")).isEqualTo("List of 14 Schools in Gandhidham, Gujarat | SchoolDhundo");
        // A state page names no state after itself; thousands are grouped.
        assertThat(SeoHeadService.placeTitle(2345, "Bihar", null)).isEqualTo("List of 2,345 Schools in Bihar | SchoolDhundo");
        // One school is no list (such a page is noindex anyway).
        assertThat(SeoHeadService.placeTitle(1, "Bhim Tal", "Uttarakhand")).isEqualTo("Schools in Bhim Tal, Uttarakhand | SchoolDhundo");
        // Found by the 19 Nov crawl at 65 and 61 characters even without the site name: the state goes first.
        assertThat(SeoHeadService.placeTitle(12, "Diu District", "Dadra and Nagar Haveli and Daman and Diu"))
                .isEqualTo("List of 12 Schools in Diu District | SchoolDhundo");
        assertThat(SeoHeadService.placeTitle(30, "Silvassa", "Dadra and Nagar Haveli and Daman and Diu"))
                .isEqualTo("List of 30 Schools in Silvassa | SchoolDhundo");
        // Then the count: 61 characters with it, even without the state.
        assertThat(SeoHeadService.placeTitle(1234, "Sri Potti Sriramulu Nellore District", "Andhra Pradesh"))
                .isEqualTo("Schools in Sri Potti Sriramulu Nellore District | SchoolDhundo");
        // Exactly 60 without the site name: kept whole (fitTitle then drops the site name).
        String sixty = "List of 14 Schools in " + "X".repeat(60 - "List of 14 Schools in , Goa".length()) + ", Goa";
        assertThat(sixty).hasSize(60);
        assertThat(SeoHeadService.fitTitle(SeoHeadService.placeTitle(14, sixty.substring(22, sixty.length() - 5), "Goa"))).isEqualTo(sixty);
    }

    @Test
    void practiceSetDescriptionsTellSetsOfOneTopicApart() {
        String covers = "20 questions over the nine topics the prospectus lists for the Arithmetic Test, from number system to "
                + "simplification, with worked answers. More text.";
        String one = SeoHeadService.practiceDescription("jnvst-arithmetic-1", covers, null);
        String two = SeoHeadService.practiceDescription("jnvst-arithmetic-2", covers, null);
        assertThat(one).startsWith("Practice set 1: 20 questions").endsWith(SeoHeadService.PRACTICE_NOTE)
                .hasSizeLessThanOrEqualTo(SeoHeadService.DESCRIPTION_MAX);
        assertThat(two).startsWith("Practice set 2: ").isNotEqualTo(one).hasSizeLessThanOrEqualTo(SeoHeadService.DESCRIPTION_MAX);
        assertThat(SeoHeadService.practiceDescription("aissee-class6-mock-2", "A full-length paper in the Class VI pattern.", null))
                .startsWith("Mock test 2: A full-length paper");
        // An address without a number keeps the description as before.
        assertThat(SeoHeadService.practiceDescription("netarhat-guide", "Short. Second.", null)).isEqualTo(
                "Short. " + SeoHeadService.PRACTICE_NOTE);
    }

    @Test
    void olympiadAddresses() {
        assertThat(OlympiadPages.classNumber("Class V")).isEqualTo(5);
        assertThat(OlympiadPages.classNumber("Class X")).isEqualTo(10);
        assertThat(OlympiadPages.classNumber("Class V–VI")).isZero();
        assertThat(OlympiadPages.classNumber(null)).isZero();
        // The old address, /exams/practice?category=OLYMPIAD with an optional class=5, stands for the new page.
        assertThat(OlympiadPages.addressFor("5")).isEqualTo("/exams/olympiad/class-5");
        assertThat(OlympiadPages.addressFor(null)).isEqualTo("/exams/olympiad");
        assertThat(OlympiadPages.addressFor("13")).isEqualTo("/exams/olympiad");
        assertThat(OlympiadPages.addressFor("5; drop")).isEqualTo("/exams/olympiad");
        var page = new OlympiadPages.ClassPage(9, java.util.List.of(), 40, java.util.List.of("Maths", "Science", "English", "Reasoning", "IOQM-style Maths"));
        assertThat(page.title()).isEqualTo("Class 9 Olympiad Preparation: Maths, Science & English").hasSizeLessThanOrEqualTo(SeoHeadService.TITLE_MAX);
        assertThat(page.description()).isEqualTo("Class 9 Olympiad practice: 40 original questions in Maths, Science, English, Reasoning and "
                + "IOQM-style Maths, with timed mock tests and explained answers.").hasSizeLessThanOrEqualTo(160);
        assertThat(new OlympiadPages.ClassPage(1, java.util.List.of(), 6, java.util.List.of("Reasoning")).description())
                .isEqualTo("Class 1 Olympiad practice: 6 original questions in Reasoning, with explained answers.");
        assertThat(new OlympiadPages.ClassPage(1, java.util.List.of(), 6, java.util.List.of("Reasoning")).title())
                .isEqualTo("Class 1 Olympiad Preparation: Practice Tests");
    }

    @Test
    void descriptionsFitBingsLimitByLeavingOffWholeSentencesFirst() {
        // The home page's own description, which Bing Webmaster Tools flagged at 179 characters, now fits.
        assertThat(SeoHeadService.DEFAULT_DESCRIPTION.length()).isLessThanOrEqualTo(SeoHeadService.DESCRIPTION_MAX);
        assertThat(SeoHeadService.DEFAULT_TITLE.length()).isLessThanOrEqualTo(50);
        // Short enough: unchanged.
        assertThat(SeoHeadService.fitDescription("Schools in Bihar.")).isEqualTo("Schools in Bihar.");
        // Too long: the last sentence goes, so what remains still ends a sentence.
        String profile = "PM SHRI School Jawahar Navodaya Vidyalaya, Birauli, Samastipur, Samastipur district, Bihar. CBSE school, "
                + "Class VI to Class XII. See admission dates, affiliation number and contact details, with official sources, on SchoolDhundo.";
        assertThat(SeoHeadService.fitDescription(profile)).isEqualTo("PM SHRI School Jawahar Navodaya Vidyalaya, Birauli, Samastipur, "
                + "Samastipur district, Bihar. CBSE school, Class VI to Class XII.");
        // One sentence that is too long by itself is cut at a word, never mid-word.
        String one = "A ".repeat(70) + "sentence with no full stop until the very end of it.";
        String cut = SeoHeadService.fitDescription(one);
        assertThat(cut).hasSizeLessThanOrEqualTo(SeoHeadService.DESCRIPTION_MAX).endsWith("…").doesNotContain(" …");
        assertThat(SeoHeadService.fitDescription(null)).isNull();
        // Initials are not sentence ends: a long opening with "R. K." is cut at a word instead of after "R. K.".
        String initials = "Delhi Public School R. K. Puram, " + "Sector 12, ".repeat(15) + "New Delhi. CBSE school.";
        assertThat(SeoHeadService.fitDescription(initials)).startsWith("Delhi Public School R. K. Puram, Sector 12,").endsWith("…")
                .hasSizeLessThanOrEqualTo(SeoHeadService.DESCRIPTION_MAX);
    }

    @Test
    void aBylineIsAPersonWithAJobTitle() {
        var author = SeoHeadService.author("Rakesh Kumar, Editor", "https://schooldhundo.in");
        assertThat(author).containsEntry("@type", "Person").containsEntry("name", "Rakesh Kumar").containsEntry("jobTitle", "Editor")
                .containsEntry("url", "https://schooldhundo.in/about");
        assertThat(SeoHeadService.author("Test Author", "https://schooldhundo.in")).containsEntry("name", "Test Author")
                .doesNotContainKey("jobTitle");
    }

    @Test
    void networkSlugsAreTheEnumNamesInKebabCase() {
        assertThat(SeoHeadService.network("sainik-school")).isEqualTo(SchoolNetwork.SAINIK_SCHOOL);
        assertThat(SeoHeadService.network("jawahar-navodaya-vidyalaya")).isEqualTo(SchoolNetwork.JAWAHAR_NAVODAYA_VIDYALAYA);
        assertThat(SeoHeadService.network("eklavya-model-residential-school")).isEqualTo(SchoolNetwork.EKLAVYA_MODEL_RESIDENTIAL_SCHOOL);
        assertThatThrownBy(() -> SeoHeadService.network("no-such-network")).isInstanceOf(ResourceNotFoundException.class);
        assertThat(SeoHeadService.networkCriteria(SchoolNetwork.KENDRIYA_VIDYALAYA, 5).network()).isEqualTo(SchoolNetwork.KENDRIYA_VIDYALAYA);
        assertThat(SeoHeadService.networkCriteria(SchoolNetwork.KENDRIYA_VIDYALAYA, 5).sortBy()).isEqualTo("recommended");
    }
}
