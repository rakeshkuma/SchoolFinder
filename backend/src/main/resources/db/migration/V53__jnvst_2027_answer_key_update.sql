-- JNVST 2027 (held on 28 Nov 2026): an editorial update for the home page's live updates, latest updates and trending
-- lists, pinned (priority 10) for the first week and shown until 6 Dec 2026; the "New" badge goes by itself after seven
-- days (UpdateFeedService.FRESH_DAYS). It opens SchoolDhundo's answer key page; the exam itself is cited from the NVS
-- admission portal, and the summary says the key is SchoolDhundo's, not NVS's. Editors can change or archive it in the
-- admin like any other update.
INSERT INTO site_update (category, title, summary, published_on, event_date, event_label, deadline, source_url, source_name,
                         link_path, action_label, status, verification_status, expires_on, priority, origin, topic,
                         created_at, updated_at, created_by, updated_by)
VALUES ('EXAM',
        'JNVST 2027 answer key: Class 6, Set F (28 Nov 2026), with solutions',
        'Unofficial answer key for the Navodaya Class 6 test of 28 November 2026 (Set F, Hindi booklet): all 80 answers '
            || 'explained in Hindi and English, a calculator for expected marks and a free PDF. NVS has not published an official key.',
        DATE '2026-11-29', DATE '2026-11-28', 'Exam held', FALSE,
        'https://cbseitms.rcil.gov.in/nvs/', 'NVS admission portal',
        '/exams/jnvst/answer-key-2027', 'Check answer key', 'PUBLISHED', 'UNVERIFIED', DATE '2026-12-06', 10, 'EDITORIAL',
        'jnvst', NOW(), NOW(), 'migration V53', 'migration V53');
