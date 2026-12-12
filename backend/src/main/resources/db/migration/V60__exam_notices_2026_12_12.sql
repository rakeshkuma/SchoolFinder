-- Exam notices published up to 12 December 2026, each read in the conducting body's own PDF on 12 December 2026:
--   AISSEE-2027: NTA extended the last date to 05.12.2026, late fee 06–09.12.2026 (notice of 02.12.2026); one-time
--     correction 10–12.12.2026, 11:50 p.m. (notice of 10.12.2026). Exam date (31.01.2027) unchanged.
--   RMS CET 2026: admit cards released 08.12.2026; test on 13.12.2026, 2:00–4:30 p.m.
--   RIMCEE 2026: admit cards released 30.11.2026; the advisory of 25.11.2026 gives the three-paper timetable of 06.12.2026.
--   Netarhat 2026-27: notice no. 410 (27.11.2026) and no. 418 (03.12.2026, exam centres; two sittings).
-- Only the content keys named here are replaced (jsonb ||). The same values are in seed/exams.json; ExamSeedMigrationTest
-- keeps the two equal. Every statement changes nothing on a database that already has it. The list of rejected Netarhat
-- applicants may name children: it is never linked.

UPDATE exam
SET content = content || '{"fee":"AISSEE-2027 application fee: ₹850 (General / Defence / OBC-NCL), ₹700 (SC/ST), not refundable; late applications (6–9 Dec 2026) pay a ₹500 late fee. School fees differ by Sainik School — see each school’s fee structure.","faq":[{"question":"Have the AISSEE-2027 dates been announced?","answer":"Yes. NTA’s public notice of 3 November 2026 opened applications, and its notice of 2 December 2026 extended the last date to 5 December 2026, with late applications and a ₹500 late fee from 6 to 9 December. Corrections to the form were allowed once, from 10 to 12 December 2026 (11:50 p.m.). The exam is on 31 January 2027 and admit cards are due on 25 January 2027.","guidance":false},{"question":"What is the age limit for Class 6 in AISSEE-2027?","answer":"10 to 12 years on 31 March 2027: the child must be born between 1 April 2015 and 31 March 2017 (both days inclusive). For Class 9 it is 13 to 15 years: born between 1 April 2012 and 31 March 2014.","guidance":false},{"question":"Can girls apply to Sainik Schools?","answer":"Yes. Admission for girls is open in Class VI, and in Class IX where vacancies exist, with the same age limits as boys. For approved New Sainik Schools, check the school’s own admission policy.","guidance":false},{"question":"Is there negative marking?","answer":"No. The AISSEE-2027 bulletin says there is no negative marking for a wrong response, so it is worth attempting every question.","guidance":true},{"question":"What marks are needed to qualify?","answer":"At least 25% in each subject and 40% in aggregate. Existing Sainik Schools prescribe no minimum for SC/ST candidates; approved New Sainik Schools apply the rule to everyone. Admission then follows e-counselling on the merit list, a medical check and document verification.","guidance":false},{"question":"Will NTA publish an answer key?","answer":"The AISSEE-2027 bulletin says the attempted question papers and provisional answer keys will be displayed on the NTA AISSEE website on a date to be announced. NTA’s final answer keys for earlier years are linked under Official papers.","guidance":false}],"officialLinks":[{"label":"NTA AISSEE page","url":"https://exams.nta.nic.in/sainik-school-society/"},{"label":"AISSEE-2027 public notice (PDF)","url":"https://nta.ac.in/Download/Notice/Notice_20261103151121.PDF"},{"label":"Extension of registration dates, 2 Dec 2026 (PDF)","url":"https://nta.ac.in/Download/Notice/Notice_20261202190130.pdf"},{"label":"Correction window 10–12 Dec 2026, public notice (PDF)","url":"https://nta.ac.in/Download/Notice/Notice_20261210140310.pdf"},{"label":"AISSEE-2027 information bulletin (PDF)","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611031403322790.pdf"},{"label":"National Testing Agency","url":"https://nta.ac.in/"}],"sources":[{"label":"AISSEE-2027 information bulletin (PDF)","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611031403322790.pdf"},{"label":"NTA public notice, 3 Nov 2026 (AISSEE-2027 schedule)","url":"https://nta.ac.in/Download/Notice/Notice_20261103151121.PDF"},{"label":"Extension of registration dates, 2 Dec 2026 (PDF)","url":"https://nta.ac.in/Download/Notice/Notice_20261202190130.pdf"},{"label":"Correction window 10–12 Dec 2026, public notice (PDF)","url":"https://nta.ac.in/Download/Notice/Notice_20261210140310.pdf"},{"label":"AISSEE-2026 information bulletin (PDF)","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2025/10/20251010937989896.pdf"},{"label":"NTA AISSEE page","url":"https://exams.nta.nic.in/sainik-school-society/"},{"label":"nta.ac.in","url":"https://nta.ac.in/Download/Notice/Notice_20251010181643.pdf"},{"label":"nta.ac.in","url":"https://nta.ac.in/Download/Notice/Notice_20251030154635.pdf"},{"label":"nta.ac.in","url":"https://nta.ac.in/Download/Notice/Notice_20260227175656.pdf"},{"label":"nta.ac.in","url":"https://nta.ac.in/Download/Notice/Notice_20260211210548.pdf"},{"label":"nta.ac.in","url":"https://nta.ac.in/Download/Notice/Notice_20260112162229.pdf"},{"label":"nta.ac.in","url":"https://nta.ac.in/Download/Notice/Notice_20260106211946.pdf"},{"label":"nta.ac.in","url":"https://nta.ac.in/Download/Notice/Notice_20251025180445.pdf"}]}'::jsonb,
    last_verified_on = DATE '2026-12-12',
    updated_at = now()
WHERE slug = 'aissee';

UPDATE exam_date d
SET starts_on = DATE '2026-12-05',
    ends_on = NULL,
    label = 'Last date to apply (extended from 02.12.2026)',
    source_url = 'https://nta.ac.in/Download/Notice/Notice_20261202190130.pdf'
FROM exam e
WHERE e.id = d.exam_id AND e.slug = 'aissee' AND d.cycle = 'AISSEE-2027' AND d.kind = 'APPLICATION_END';

UPDATE exam_date d
SET starts_on = DATE '2026-12-06',
    ends_on = DATE '2026-12-09',
    label = 'Late applications with a ₹500 late fee (extended from 03–06.12.2026)',
    source_url = 'https://nta.ac.in/Download/Notice/Notice_20261202190130.pdf'
FROM exam e
WHERE e.id = d.exam_id AND e.slug = 'aissee' AND d.cycle = 'AISSEE-2027' AND d.kind = 'LATE_APPLICATION_END';

UPDATE exam_date d
SET starts_on = DATE '2026-12-10',
    ends_on = DATE '2026-12-12',
    label = 'Correction in particulars, once only, until 11:50 p.m. (moved from 07–09.12.2026)',
    source_url = 'https://nta.ac.in/Download/Notice/Notice_20261210140310.pdf'
FROM exam e
WHERE e.id = d.exam_id AND e.slug = 'aissee' AND d.cycle = 'AISSEE-2027' AND d.kind = 'OTHER' AND d.label IN ('Correction in particulars', 'Correction in particulars, once only, until 11:50 p.m. (moved from 07–09.12.2026)');

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'AISSEE-2027', 'DATE_CHANGE', 'Extension of Registration Dates for the All India Sainik Schools Entrance Examination (AISSEE)–2027', DATE '2026-12-02', 'https://nta.ac.in/Download/Notice/Notice_20261202190130.pdf'
FROM exam e
WHERE e.slug = 'aissee'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://nta.ac.in/Download/Notice/Notice_20261202190130.pdf');

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'AISSEE-2027', 'OTHER', 'Correction in the particulars of the Online Application Form of All India Sainik Schools Entrance Examination (AISSEE)-2027', DATE '2026-12-10', 'https://nta.ac.in/Download/Notice/Notice_20261210140310.pdf'
FROM exam e
WHERE e.slug = 'aissee'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://nta.ac.in/Download/Notice/Notice_20261210140310.pdf');

UPDATE exam
SET content = content || '{"faq":[{"question":"When is RMS CET 2026?","answer":"On 13 December 2026 (Sunday), from 2:00 p.m. to 4:30 p.m. NTA conducts it as a pen-and-paper (OMR) test for admission to Class VI and Class IX in the 2027-28 session. NTA released the admit cards on 8 December 2026 on its RMS CET website (log in with the application number and password); the exam-city slip of 26 November 2026 is not an admit card.","guidance":false},{"question":"What is the age limit for RMS CET Class 6 and Class 9?","answer":"Class 6: born between 1 April 2014 and 31 March 2017. Class 9: born between 1 April 2011 and 31 March 2014 (both days inclusive). Wards of armed forces personnel killed in action get six months'' relaxation in the upper age limit.","guidance":false},{"question":"What is the RMS CET exam pattern?","answer":"Both classes: 200 one-mark questions in 150 minutes, with no negative marking. Class 6: English, Intelligence, Mathematics and General Knowledge, 50 questions each. Class 9: Paper I (English 50, Hindi 20, Social Science 30) and Paper II (Mathematics 50, Science 50).","guidance":false},{"question":"What are the qualifying marks in RMS CET?","answer":"Class 6: 35% in English and 40% in each of Intelligence, Mathematics and General Knowledge. Class 9: 50% in Paper I and 50% in Paper II. Then come an interview (20 marks for Class 6, 50 for Class 9) and a medical examination.","guidance":false},{"question":"Has the RMS CET Class 9 Social Science syllabus changed?","answer":"Yes. NTA''s corrigendum of 6 November 2026 replaced it with the chapters of NCERT''s \"Exploring Society: India and Beyond\", Parts 1 and 2. The syllabus of other classes and subjects is unchanged.","guidance":false},{"question":"Where can I find RMS CET previous year question papers?","answer":"We found no RMS CET previous-year paper on an official website. After the test, NTA displays the question papers and provisional answer keys on its RMS CET website for candidates to challenge. The practice questions on SchoolDhundo are written by us, not taken from past papers.","guidance":false},{"question":"How many Rashtriya Military Schools are there?","answer":"Five: Chail in Himachal Pradesh, Ajmer and Dholpur in Rajasthan, and Belagavi (Belgaum) and Bengaluru in Karnataka.","guidance":false},{"question":"Are day scholars admitted to Rashtriya Military Schools?","answer":"No. All admissions are as boarders.","guidance":false}],"examDay":["13 December 2026 (Sunday), 2:00 p.m. to 4:30 p.m.: one sitting of 150 minutes, pen and paper; answers are marked on an OMR sheet.","Download the admit card (released 8 December 2026) from the NTA RMS CET website with your application number and password. It is not sent by post, and the exam-city slip is not an admit card."],"officialLinks":[{"label":"NTA RMS CET website (notices, admit card, answer keys)","url":"https://exams.nta.nic.in/rmscet/"},{"label":"Admit card release notice (8 Dec 2026, PDF)","url":"https://nta.ac.in/Download/Notice/Notice_20261208150038.pdf"},{"label":"RMS CET-2026 information bulletin (NTA, PDF)","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/20261015369621797.pdf"},{"label":"Corrigendum: revised Class IX Social Science syllabus (6 Nov 2026, PDF)","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611071460576263.pdf"},{"label":"Advance exam-city intimation notice (26 Nov 2026, PDF)","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/20261126721409967.pdf"},{"label":"Rashtriya Military Schools: admission procedure","url":"https://www.rashtriyamilitaryschools.edu.in/admission.html"}],"sources":[{"label":"NTA public notice, 23 Sep 2026: applications, eligibility, fee and exam date","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/09/20260924964301053.pdf"},{"label":"NTA RMS CET-2026 information bulletin","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/10/20261015369621797.pdf"},{"label":"NTA corrigendum, 6 Nov 2026: Class IX Social Science syllabus","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611071460576263.pdf"},{"label":"NTA notice, 26 Nov 2026: exam city intimation and exam date","url":"https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/20261126721409967.pdf"},{"label":"Admit card release notice (8 Dec 2026, PDF)","url":"https://nta.ac.in/Download/Notice/Notice_20261208150038.pdf"}]}'::jsonb,
    last_verified_on = DATE '2026-12-12',
    updated_at = now()
WHERE slug = 'rms-cet';

INSERT INTO exam_date (exam_id, cycle, kind, label, starts_on, ends_on, date_precision, confirmed, note, source_url, sort_order)
SELECT e.id, 'RMS-CET-2026', 'ADMIT_CARD', 'Admit cards on the NTA RMS CET website', DATE '2026-12-08', NULL, 'DAY', true, NULL, 'https://nta.ac.in/Download/Notice/Notice_20261208150038.pdf',
       COALESCE((SELECT min(x.sort_order) FROM exam_date x WHERE x.exam_id = e.id AND x.cycle = 'RMS-CET-2026' AND x.kind = 'EXAM'), 0)
FROM exam e
WHERE e.slug = 'rms-cet'
  AND NOT EXISTS (SELECT 1 FROM exam_date x WHERE x.exam_id = e.id AND x.cycle = 'RMS-CET-2026' AND x.kind = 'ADMIT_CARD' AND x.starts_on = DATE '2026-12-08');

UPDATE exam_date d
SET starts_on = DATE '2026-12-13',
    ends_on = NULL,
    label = 'Entrance test, 2:00 – 4:30 p.m. (pen and paper, OMR)',
    source_url = 'https://nta.ac.in/Download/Notice/Notice_20261208150038.pdf'
FROM exam e
WHERE e.id = d.exam_id AND e.slug = 'rms-cet' AND d.cycle = 'RMS-CET-2026' AND d.kind = 'EXAM';

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'RMS-CET-2026', 'ADMIT_CARD', 'Release of Admit Cards for Rashtriya Military Schools Common Entrance Test (RMSs CET)-2026', DATE '2026-12-08', 'https://nta.ac.in/Download/Notice/Notice_20261208150038.pdf'
FROM exam e
WHERE e.slug = 'rms-cet'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://nta.ac.in/Download/Notice/Notice_20261208150038.pdf');

UPDATE exam
SET content = content || '{"examDay":["The written test is pen and paper, at an NTA examination centre in one of 39 cities; your centre is on the admit card.","In the December 2026 test all three papers were on one day: English 10:00 a.m. – 12:00 noon, a 45-minute lunch break, Mathematics 1:00 – 2:30 p.m., a 15-minute break, and General Knowledge 3:00 – 4:00 p.m. Entry closed at 9:30 a.m., candidates could not leave before the last paper, and they brought their own lunch."]}'::jsonb,
    last_verified_on = DATE '2026-12-12',
    updated_at = now()
WHERE slug = 'rimc';

INSERT INTO exam_date (exam_id, cycle, kind, label, starts_on, ends_on, date_precision, confirmed, note, source_url, sort_order)
SELECT e.id, 'RIMCEE-2026', 'ADMIT_CARD', 'Admit cards on the NTA RIMCEE website', DATE '2026-11-30', NULL, 'DAY', true, NULL, 'https://nta.ac.in/Download/Notice/Notice_20261130212307.pdf',
       COALESCE((SELECT min(x.sort_order) FROM exam_date x WHERE x.exam_id = e.id AND x.cycle = 'RIMCEE-2026' AND x.kind = 'EXAM'), 0)
FROM exam e
WHERE e.slug = 'rimc'
  AND NOT EXISTS (SELECT 1 FROM exam_date x WHERE x.exam_id = e.id AND x.cycle = 'RIMCEE-2026' AND x.kind = 'ADMIT_CARD' AND x.starts_on = DATE '2026-11-30');

UPDATE exam_date d
SET starts_on = DATE '2026-12-06',
    ends_on = NULL,
    label = 'Written examination: English, Mathematics and General Knowledge, 10:00 a.m. – 4:00 p.m. (pen and paper)',
    source_url = 'https://nta.ac.in/Download/Notice/Notice_20261125175249.pdf'
FROM exam e
WHERE e.id = d.exam_id AND e.slug = 'rimc' AND d.cycle = 'RIMCEE-2026' AND d.kind = 'EXAM';

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'RIMCEE-2026', 'OTHER', 'Important Advisory to Candidates Regarding Examination Schedule, Reporting Time, Lunch Break and Other Instructions for RIMC Entrance Examination Scheduled on 06 December 2026', DATE '2026-11-25', 'https://nta.ac.in/Download/Notice/Notice_20261125175249.pdf'
FROM exam e
WHERE e.slug = 'rimc'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://nta.ac.in/Download/Notice/Notice_20261125175249.pdf');

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'RIMCEE-2026', 'ADMIT_CARD', 'Release of Admit Cards for Rashtriya Indian Military College Entrance Examination (RIMCEE) – 2026', DATE '2026-11-30', 'https://nta.ac.in/Download/Notice/Notice_20261130212307.pdf'
FROM exam e
WHERE e.slug = 'rimc'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://nta.ac.in/Download/Notice/Notice_20261130212307.pdf');

UPDATE exam
SET last_verified_on = DATE '2026-12-12',
    updated_at = now()
WHERE slug = 'netarhat';

UPDATE exam_date d
SET starts_on = DATE '2026-12-06',
    ends_on = NULL,
    label = 'Entrance examination in two sittings, at the five divisional headquarters (revised from 22.11.2026)',
    source_url = 'https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/exam_notice_03122026.pdf'
FROM exam e
WHERE e.id = d.exam_id AND e.slug = 'netarhat' AND d.cycle = 'Netarhat 2026-27' AND d.kind = 'EXAM';

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'Netarhat 2026-27', 'OTHER', 'Notice no. 410: last chance for applicants whose applications were rejected to send certificates issued before 08.10.2026, by 29.11.2026 (5:00 p.m.)', DATE '2026-11-27', 'https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/notice_doc_27112026.pdf'
FROM exam e
WHERE e.slug = 'netarhat'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/notice_doc_27112026.pdf');

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'Netarhat 2026-27', 'OTHER', 'Notice no. 418: exam centres and roll-number ranges for the entrance examination on 06.12.2026 (two sittings)', DATE '2026-12-03', 'https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/exam_notice_03122026.pdf'
FROM exam e
WHERE e.slug = 'netarhat'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/exam_notice_03122026.pdf');
