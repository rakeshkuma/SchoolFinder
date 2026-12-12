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

    @Test
    void respectsTheSeedSwitch() throws Exception {
        properties.getExams().setSeedOnEmpty(false);
        properties.getExams().setPracticeAddMissing(List.of("jnvst-mock-10"));

        loader().run(null);

        verify(practice, never()).importSets(any());
    }
}
