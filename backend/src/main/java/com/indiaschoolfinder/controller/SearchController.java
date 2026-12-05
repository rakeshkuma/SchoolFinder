package com.indiaschoolfinder.controller;

import com.indiaschoolfinder.dto.search.SearchSuggestions;
import com.indiaschoolfinder.service.search.UniversalSearchService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;

/** The home page's site-wide search box. Public and read-only; the query is never stored. */
@Validated
@RestController
@RequestMapping("/api/v1/search")
@Tag(name = "Search", description = "Site-wide suggestions: schools, places, exams, mock tests, papers, admissions, notices, rankings and jobs")
public class SearchController {

    private final UniversalSearchService search;

    public SearchController(UniversalSearchService search) {
        this.search = search;
    }

    @Operation(summary = "Suggestions for a query in English, Hindi or Hinglish (2+ characters; longer input is cut to 100)")
    @GetMapping("/suggest")
    public ResponseEntity<SearchSuggestions> suggest(@RequestParam(defaultValue = "") String q,
                                                     @RequestParam(defaultValue = "12") @Min(1) @Max(20) int limit) {
        return ResponseEntity.ok().cacheControl(CacheControl.maxAge(Duration.ofMinutes(1)).cachePublic())
                .body(search.suggest(q, limit));
    }
}
