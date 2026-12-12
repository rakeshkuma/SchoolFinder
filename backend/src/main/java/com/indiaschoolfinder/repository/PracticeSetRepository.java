package com.indiaschoolfinder.repository;

import com.indiaschoolfinder.entity.PracticeSet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.QueryHints;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.QueryHint;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.stream.Stream;

public interface PracticeSetRepository extends JpaRepository<PracticeSet, Long> {

    Optional<PracticeSet> findBySlug(String slug);

    Optional<PracticeSet> findBySlugAndPublishedTrue(String slug);

    List<PracticeSet> findByPublishedTrueOrderByDisplayOrderAscTitleAsc();

    /** The published sets with these slugs (for the few sets one session or score needs, not the whole bank). */
    List<PracticeSet> findBySlugInAndPublishedTrue(Collection<String> slugs);

    /**
     * Every published set's grouping and questions (slug, exam or null, level, category, content), in display order,
     * fetched a few rows at a time and not kept by the persistence context: to build the bank's question list without
     * holding every set in memory at once. Close the stream.
     */
    @QueryHints(@QueryHint(name = "org.hibernate.fetchSize", value = "8"))
    @Query("select p.slug, p.examSlug, p.level, p.category, p.content from PracticeSet p where p.published = true"
            + " order by p.displayOrder, p.title")
    Stream<Object[]> streamPublishedContent();

    /** How many sets are published and when the newest of them last changed: one row, read before reusing summaries. */
    @Query("select count(p), max(p.updatedAt) from PracticeSet p where p.published = true")
    List<Object[]> publishedSignature();

    /** Published sets without their questions (slug, title, kind, minutes, last update): for links and the sitemap. */
    @Query("select p.slug, p.title, p.kind, p.durationMinutes, p.updatedAt from PracticeSet p where p.published = true"
            + " order by p.displayOrder, p.title")
    List<Object[]> findPublishedOutline();

    /** The same for one exam. */
    @Query("select p.slug, p.title, p.kind, p.durationMinutes, p.updatedAt from PracticeSet p where p.published = true"
            + " and p.examSlug = :exam order by p.displayOrder, p.title")
    List<Object[]> findPublishedOutlineByExam(@Param("exam") String exam);

    /** The same for one category, with each set's level last (slug, title, kind, minutes, last update, level). */
    @Query("select p.slug, p.title, p.kind, p.durationMinutes, p.updatedAt, p.level from PracticeSet p where p.published = true"
            + " and p.category = :category order by p.displayOrder, p.title")
    List<Object[]> findPublishedOutlineByCategory(@Param("category") PracticeSet.Category category);

    /**
     * Every published set with what groups it (slug, title, kind, minutes, exam or null, category, level), in display
     * order: for the practice centre's server-rendered list, without loading any questions.
     */
    @Query("select p.slug, p.title, p.kind, p.durationMinutes, p.examSlug, p.category, p.level from PracticeSet p"
            + " where p.published = true order by p.displayOrder, p.title")
    List<Object[]> findPublishedCatalogue();
}
