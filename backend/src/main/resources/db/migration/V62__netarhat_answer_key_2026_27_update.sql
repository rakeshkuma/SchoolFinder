-- Netarhat 2026-27 (exam held on 6 Dec 2026): an editorial update for the home page's live updates, latest updates and
-- trending lists and /updates, opening the answer key page (/exams/netarhat/2026-27-answer-key). On 13 Dec 2026 neither
-- the school nor anyone else had published the paper or a key, so the title promises the status, the pattern and a marks
-- calculator: never "answer key released" or "solutions". Shown until 31 Dec 2026; the "New" badge goes by itself after
-- seven days. Editors can change or archive it in the admin like any other update. Added once, whatever runs it.
INSERT INTO site_update (category, title, summary, published_on, event_date, event_label, deadline, source_url, source_name,
                         link_path, action_label, status, verification_status, expires_on, priority, origin, topic,
                         created_at, updated_at, created_by, updated_by)
SELECT 'EXAM',
       'Netarhat entrance exam 2026-27 (6 Dec): answer key status, pattern and marks calculator',
       'The Class 6 entrance exam was held on 6 December 2026. Netarhat Vidyalaya has not published the question paper or an '
           || 'answer key yet. See what is known about both papers, estimate Paper 1 marks and practise with free mock tests.',
       DATE '2026-12-13', DATE '2026-12-06', 'Exam held', FALSE,
       'https://www.netarhatvidyalaya.com/', 'Netarhat Vidyalaya',
       '/exams/netarhat/2026-27-answer-key', 'Check the status', 'PUBLISHED', 'UNVERIFIED', DATE '2026-12-31', 10, 'EDITORIAL',
       'netarhat', NOW(), NOW(), 'migration V62', 'migration V62'
WHERE NOT EXISTS (SELECT 1 FROM site_update WHERE link_path = '/exams/netarhat/2026-27-answer-key');
