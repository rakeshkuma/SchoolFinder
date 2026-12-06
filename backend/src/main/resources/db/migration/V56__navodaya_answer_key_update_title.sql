-- The update for the JNVST 2027 answer keys page (V54): its title now starts with "Navodaya", the name most people search
-- by. Only the title changes, and only where it is still V54's, so an editor's own title is kept. The Set F update (V53)
-- is not touched.
UPDATE site_update
SET title = 'Navodaya (JNVST) answer key 2027: Class 6, sets A to J (28 Nov 2026), with solutions',
    updated_at = NOW(),
    updated_by = 'migration V56'
WHERE link_path = '/exams/jnvst/2027-answer-keys'
  AND created_by = 'migration V54'
  AND title = 'JNVST 2027 answer key: Class 6, sets A to J (28 Nov 2026), with solutions';
