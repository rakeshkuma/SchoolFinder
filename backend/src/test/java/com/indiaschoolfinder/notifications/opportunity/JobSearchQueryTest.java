package com.indiaschoolfinder.notifications.opportunity;

import com.indiaschoolfinder.entity.SiteUpdate;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class JobSearchQueryTest {

    private static SiteUpdate notice(String title, String institution, String city, String state, SiteUpdate.Sector sector,
                                     SiteUpdate.StaffKind kind, String posts, String subjects) {
        SiteUpdate u = new SiteUpdate();
        u.setTitle(title);
        u.setInstitutionName(institution);
        u.setCity(city);
        u.setStateCode(state);
        u.setSector(sector);
        u.setStaffKind(kind);
        u.setPostTypes(posts);
        u.setSubjects(subjects);
        return u;
    }

    private final SiteUpdate kvDelhi = notice("PM SHRI Kendriya Vidyalaya Janakpuri: walk-in interview for PGT Computer Science",
            "Kendriya Vidyalaya Janakpuri", "New Delhi", "DL", SiteUpdate.Sector.GOVERNMENT, SiteUpdate.StaffKind.TEACHING, "PGT",
            "Computer Science");
    private final SiteUpdate clerkOdisha = notice("Doon International School, Bhubaneswar: Clerical Staff", "Doon International School",
            "Bhubaneswar", "OD", SiteUpdate.Sector.PRIVATE, SiteUpdate.StaffKind.NON_TEACHING, "ADMIN_STAFF", null);

    @Test
    void wordsThatOnlySayAJobAreDropped() {
        assertThat(JobSearchQuery.words("Latest school jobs near me 2026")).isEmpty();
        assertThat(JobSearchQuery.matches("teacher vacancy", kvDelhi)).isTrue();
        assertThat(JobSearchQuery.matches("jobs", clerkOdisha)).isTrue();
    }

    @Test
    void typedQueriesFindTheRightNotices() {
        assertThat(JobSearchQuery.matches("Teacher jobs in Delhi", kvDelhi)).isTrue();
        assertThat(JobSearchQuery.matches("PGT Computer Science", kvDelhi)).isTrue();
        assertThat(JobSearchQuery.matches("KVS contractual teacher", kvDelhi)).isFalse(); // "contractual" is not in the notice
        assertThat(JobSearchQuery.matches("KVS teacher", kvDelhi)).isTrue();
        assertThat(JobSearchQuery.matches("Government teacher vacancy Delhi", kvDelhi)).isTrue();
        assertThat(JobSearchQuery.matches("Private school jobs in Delhi", kvDelhi)).isFalse();
        assertThat(JobSearchQuery.matches("Teacher jobs in Delhi", clerkOdisha)).isFalse();
    }

    @Test
    void hindiAndShortFormsReadAsTheirEnglishWords() {
        assertThat(JobSearchQuery.matches("स्कूल क्लर्क भर्ती", clerkOdisha)).isTrue();
        assertThat(JobSearchQuery.matches("school clerk vacancy", clerkOdisha)).isTrue();
        assertThat(JobSearchQuery.matches("non-teaching jobs Odisha", clerkOdisha)).isTrue();
        assertThat(JobSearchQuery.matches("कंप्यूटर शिक्षक भर्ती", kvDelhi)).isTrue();
        assertThat(JobSearchQuery.matches("सरकारी शिक्षक भर्ती", kvDelhi)).isTrue();
        assertThat(JobSearchQuery.matches("सरकारी शिक्षक भर्ती", clerkOdisha)).isFalse();
    }
}
