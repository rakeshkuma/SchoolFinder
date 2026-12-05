-- JNVST 2027: Set I of the Class 6 answer keys now has all 80 answers and a calculator, so the update for the page with
-- every set (V54) says so. Only its sentence about Set I changes, and only where it is still there, so an editor's own
-- wording is kept. The Set F update (V53) is not touched.
UPDATE site_update
SET summary = REPLACE(summary, 'Set I is done in part and has no calculator yet.', 'Every set has all 80 answers.'),
    updated_at = NOW(),
    updated_by = 'migration V55'
WHERE link_path = '/exams/jnvst/2027-answer-keys'
  AND created_by = 'migration V54'
  AND summary LIKE '%Set I is done in part and has no calculator yet.%';
