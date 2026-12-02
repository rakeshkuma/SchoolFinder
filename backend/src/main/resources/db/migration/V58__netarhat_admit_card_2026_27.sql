-- Netarhat 2026-27, checked against the school's website on 2 December 2026. Notice no. 408 (25 Nov 2026) moves the
-- admit-card download from 9 to 30 November 2026; the exam date (6 Dec 2026), eligibility, paper pattern and selection
-- stages still match the website and advertisement no. 262. Adds the admit-card page and notice, and the exam centres the
-- advertisement lists. Only the content keys named here are replaced (jsonb ||). The same text is in seed/exams.json;
-- ExamSeedMigrationTest keeps the two equal. Each statement changes nothing on a database that already has it.
UPDATE exam
SET content = content || '{"faq":[{"question":"Can girls apply to Netarhat Awasiya Vidyalaya?","answer":"No. Advertisement no. 262 invites applications from boys for 100 seats in Class 6.","guidance":false},{"question":"Is the application free?","answer":"Yes. The advertisement invites free (निःशुल्क) applications.","guidance":false},{"question":"When can I download the Netarhat admit card for the 2026-27 entrance exam?","answer":"From 30 November 2026, on the school’s website, according to Notice no. 408 of 25 November 2026. The download page asks for the category, date of birth and mobile number. An admit card does not confirm eligibility: certificates are checked before admission.","guidance":false},{"question":"Where is the Netarhat entrance exam held?","answer":"In the five divisional headquarters of Jharkhand: Chaibasa (Kolhan), Hazaribagh (North Chotanagpur), Ranchi (South Chotanagpur), Medininagar (Palamu) and Dumka (Santhal Pargana), according to advertisement no. 262.","guidance":false}],"officialLinks":[{"label":"Netarhat Vidyalaya website","url":"https://www.netarhatvidyalaya.com/"},{"label":"Download the admit card (official page)","url":"https://www.netarhatvidyalaya.com/netar/home/download-admit-card"},{"label":"Admit card notice no. 408, 25.11.2026 (PDF, Hindi)","url":"https://www.netarhatvidyalaya.com/pdf/2026/251126_notc_408_net_admit_card_rej_lst_notc.pdf"},{"label":"2026-27 advertisement (PDF, Hindi)","url":"https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/140826_advt_net_2627_ntrht.pdf"},{"label":"Date-revision notice 24.09.2026 (PDF)","url":"https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/24_09_26_dt_ext_notc_304_net_2627.pdf"}],"sources":[{"label":"2026-27 advertisement (PDF, Hindi)","url":"https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/140826_advt_net_2627_ntrht.pdf"},{"label":"Date-revision notice 24.09.2026 (PDF)","url":"https://www.netarhatvidyalaya.com/master_login/dashboard/assest/file/24_09_26_dt_ext_notc_304_net_2627.pdf"},{"label":"Admit card notice no. 408, 25.11.2026 (PDF, Hindi)","url":"https://www.netarhatvidyalaya.com/pdf/2026/251126_notc_408_net_admit_card_rej_lst_notc.pdf"},{"label":"Netarhat Vidyalaya website","url":"https://www.netarhatvidyalaya.com/"},{"label":"netarhatvidyalaya.com","url":"https://www.netarhatvidyalaya.com/gdln.php"}]}'::jsonb,
    last_verified_on = DATE '2026-12-02',
    updated_at = now()
WHERE slug = 'netarhat';

UPDATE exam_date d
SET starts_on = DATE '2026-11-30',
    label = 'Admit card download (revised from 09.11.2026)',
    source_url = 'https://www.netarhatvidyalaya.com/pdf/2026/251126_notc_408_net_admit_card_rej_lst_notc.pdf'
FROM exam e
WHERE e.id = d.exam_id AND e.slug = 'netarhat' AND d.cycle = 'Netarhat 2026-27' AND d.kind = 'ADMIT_CARD';

INSERT INTO exam_notice (exam_id, cycle, kind, title, published_on, url)
SELECT e.id, 'Netarhat 2026-27', 'ADMIT_CARD', 'Notice no. 408: admit cards for the Netarhat entrance examination 2026-27 can be downloaded from 30.11.2026', DATE '2026-11-25', 'https://www.netarhatvidyalaya.com/pdf/2026/251126_notc_408_net_admit_card_rej_lst_notc.pdf'
FROM exam e
WHERE e.slug = 'netarhat'
  AND NOT EXISTS (SELECT 1 FROM exam_notice x WHERE x.exam_id = e.id AND x.url = 'https://www.netarhatvidyalaya.com/pdf/2026/251126_notc_408_net_admit_card_rej_lst_notc.pdf');
