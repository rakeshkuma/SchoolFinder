package com.indiaschoolfinder.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.indiaschoolfinder.dto.practice.PracticeImportRequest;
import com.indiaschoolfinder.entity.PracticeSet;
import com.indiaschoolfinder.repository.PracticeSetRepository;
import com.indiaschoolfinder.service.PracticeService;
import jakarta.validation.Validation;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.core.io.DefaultResourceLoader;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/** New practice sets reach a database that already has sets, without touching the sets it has. */
class PracticeCatalogLoaderTest {

    private final PracticeSetRepository repository = mock(PracticeSetRepository.class);
    private final PracticeService practice = mock(PracticeService.class);
    private final AppProperties properties = new AppProperties();

    private PracticeCatalogLoader loader() {
        return new PracticeCatalogLoader(repository, practice, new DefaultResourceLoader(), properties,
                new ObjectMapper().registerModule(new JavaTimeModule()), Validation.buildDefaultValidatorFactory().getValidator());
    }

    @Test
    void addsOnlyTheListedSetsTheDatabaseLacks() throws Exception {
        properties.getExams().setPracticeAddMissing(List.of("jnvst-mock-1", "jnvst-mock-10", "jnvst-evs-5", "no-such-set"));
        when(repository.count()).thenReturn(300L);
        when(repository.findBySlug(anyString())).thenReturn(Optional.empty());
        when(repository.findBySlug("jnvst-mock-1")).thenReturn(Optional.of(new PracticeSet())); // already there: left alone

        loader().run(null);

        ArgumentCaptor<PracticeImportRequest> imported = ArgumentCaptor.forClass(PracticeImportRequest.class);
        verify(practice).importSets(imported.capture());
        assertThat(imported.getValue().sets()).extracting(PracticeImportRequest.SetRecord::slug)
                .containsExactlyInAnyOrder("jnvst-mock-10", "jnvst-evs-5");
    }

    @Test
    void doesNothingWhenEveryListedSetIsThere() throws Exception {
        properties.getExams().setPracticeAddMissing(List.of("jnvst-mock-1"));
        when(repository.count()).thenReturn(300L);
        when(repository.findBySlug("jnvst-mock-1")).thenReturn(Optional.of(new PracticeSet()));

        loader().run(null);

        verify(practice, never()).importSets(any());
    }

    /**
     * Every slug the release lists in app.exams.practice-add-missing is in the seed file and passes the import rules: a
     * misspelt slug would otherwise be skipped without a word and the set would never go live.
     */
    @Test
    void everyListedSetOfTheReleaseIsInTheSeedAndValid() throws Exception {
        java.util.Properties config = new java.util.Properties();
        try (var in = getClass().getResourceAsStream("/application.properties")) {
            config.load(in);
        }
        List<String> listed = java.util.Arrays.stream(config.getProperty("app.exams.practice-add-missing").split(","))
                .map(String::trim).filter(s -> !s.isEmpty()).toList();
        assertThat(listed).contains("olympiad-class3-maths-2", "olympiad-class8-reasoning-2");
        properties.getExams().setPracticeAddMissing(listed);
        when(repository.count()).thenReturn(300L);
        when(repository.findBySlug(anyString())).thenReturn(Optional.empty());

        loader().run(null);

        ArgumentCaptor<PracticeImportRequest> imported = ArgumentCaptor.forClass(PracticeImportRequest.class);
        verify(practice).importSets(imported.capture());
        assertThat(imported.getValue().sets()).extracting(PracticeImportRequest.SetRecord::slug)
                .containsExactlyInAnyOrderElementsOf(listed);
        assertThat(Validation.buildDefaultValidatorFactory().getValidator().validate(imported.getValue())).isEmpty();
    }

    @Test
    void respectsTheSeedSwitch() throws Exception {
        properties.getExams().setSeedOnEmpty(false);
        properties.getExams().setPracticeAddMissing(List.of("jnvst-mock-10"));

        loader().run(null);

        verify(practice, never()).importSets(any());
    }
}
