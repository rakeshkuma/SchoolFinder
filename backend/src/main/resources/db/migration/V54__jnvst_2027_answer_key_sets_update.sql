-- JNVST 2027 (held on 28 Nov 2026): an editorial update for the answer key page with every booklet set, for the home
-- page's live updates, latest updates and trending lists. One row is added, first in those lists (priority 11); the
-- Set F update (V53, priority 10) is not changed and follows it. Both go by themselves after 6 Dec 2026. The title offers
-- answer keys, not question papers, because the booklets are not published here. Editors can change or archive it in the
-- admin like any other update.
INSERT INTO site_update (category, title, summary, published_on, event_date, event_label, deadline, source_url, source_name,
                         link_path, action_label, status, verification_status, expires_on, priority, origin, topic,
                         created_at, updated_at, created_by, updated_by)
VALUES ('EXAM',
        'JNVST 2027 answer key: Class 6, sets A to J (28 Nov 2026), with solutions',
        'Choose your booklet set for the unofficial answers to the Navodaya Class 6 test of 28 November 2026, with explanations in '
            || 'Hindi and English, a marks calculator and a free PDF. Set I is done in part and has no calculator yet.',
        DATE '2026-11-29', DATE '2026-11-28', 'Exam held', FALSE,
        'https://cbseitms.rcil.gov.in/nvs/', 'NVS admission portal',
        '/exams/jnvst/2027-answer-keys', 'Select your booklet set', 'PUBLISHED', 'UNVERIFIED', DATE '2026-12-06', 11, 'EDITORIAL',
        'jnvst', NOW(), NOW(), 'migration V54', 'migration V54');
