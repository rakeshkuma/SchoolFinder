package com.indiaschoolfinder.config;

import com.indiaschoolfinder.dto.practice.PracticeImportRequest;
import com.indiaschoolfinder.repository.PracticeSetRepository;
import com.indiaschoolfinder.service.PracticeService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validator;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;
import java.util.Set;

/**
 * Loads seed/practice.json into an empty database through the editors' import; like {@link ExamCatalogLoader}. On a
 * database that already has sets, adds only the listed new sets it lacks (app.exams.practice-add-missing).
 */
@Slf4j
@Component
public class PracticeCatalogLoader implements ApplicationRunner {

    private final PracticeSetRepository repository;
    private final PracticeService practiceService;
    private final ResourceLoader resourceLoader;
    private final AppProperties properties;
    private final ObjectMapper objectMapper;
    private final Validator validator;

    public PracticeCatalogLoader(PracticeSetRepository repository, PracticeService practiceService, ResourceLoader resourceLoader,
                                 AppProperties properties, ObjectMapper objectMapper, Validator validator) {
        this.repository = repository;
        this.practiceService = practiceService;
        this.resourceLoader = resourceLoader;
        this.properties = properties;
        this.objectMapper = objectMapper;
        this.validator = validator;
    }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        if (!properties.getExams().isSeedOnEmpty()) {
            return;
        }
        if (repository.count() > 0) {
            addMissing();
            return;
        }
        PracticeImportRequest request = readSeed();
        if (request != null) {
            log.info("Practice sets loaded: {}", practiceService.importSets(request).size());
        }
    }

    /** Adds the listed seed sets the database does not have yet; sets already there are left exactly as they are. */
    void addMissing() throws Exception {
        List<String> wanted = properties.getExams().getPracticeAddMissing();
        if (wanted == null || wanted.isEmpty()) {
            return;
        }
        List<String> missing = wanted.stream().filter(slug -> repository.findBySlug(slug).isEmpty()).toList();
        if (missing.isEmpty()) {
            return;
        }
        PracticeImportRequest seed = readSeed();
        if (seed == null) {
            return;
        }
        List<PracticeImportRequest.SetRecord> sets = seed.sets().stream().filter(r -> missing.contains(r.slug())).toList();
        if (sets.size() < missing.size()) {
            log.warn("Practice sets to add that the seed file does not have: {}",
                    missing.stream().filter(slug -> sets.stream().noneMatch(r -> r.slug().equals(slug))).toList());
        }
        if (!sets.isEmpty()) {
            log.info("Practice sets added from the seed file: {}", practiceService.importSets(new PracticeImportRequest(sets)));
        }
    }

    private PracticeImportRequest readSeed() throws Exception {
        Resource resource = resourceLoader.getResource(properties.getExams().getPracticeSeedLocation());
        if (!resource.exists()) {
            return null;
        }
        PracticeImportRequest request;
        try (InputStream in = resource.getInputStream()) {
            request = objectMapper.readValue(in, PracticeImportRequest.class);
        }
        Set<ConstraintViolation<PracticeImportRequest>> violations = validator.validate(request);
        if (!violations.isEmpty()) {
            log.error("Practice catalogue rejected: {}", violations);
            return null;
        }
        return request;
    }
}
