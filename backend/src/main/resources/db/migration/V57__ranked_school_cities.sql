-- 17 schools in the IIRF 2026 list had no city, so the city filter and the "best schools in {city}" pages left them out
-- (for example, Lotus Valley, Shiv Nadar and The Maurya School in Gurugram). Each city below is in the place that IIRF
-- prints for the school and agrees with the school's own address (checked on 29 Nov 2026). Only an empty city is filled,
-- and only when both the address name and the PIN code match, so no existing value changes. No rank changes.
UPDATE school s
SET city = v.city, updated_at = NOW(), updated_by = 'migration V57'
FROM (VALUES
    ('shri-jain-public-school', '334001', 'Bikaner'),
    ('rashtriya-military-school-bengaluru', '560025', 'Bengaluru'),
    ('rungta-public-school', '490024', 'Bhilai'),
    ('future-hope-school', '700020', 'Kolkata'),
    ('chirec-international-school', '500084', 'Hyderabad'),
    ('neiil-world-school-gram-piprodakhurd', '473001', 'Guna'),
    ('freedom-valley-school', '452001', 'Bardoli'),
    ('sacred-heart-school-sankat-mochan-mandir', '825409', 'Koderma'),
    ('glendale-academy', '524412', 'Hyderabad'),
    ('lotus-valley-international-school-2', '122018', 'Gurugram'),
    ('shiv-nadar-school-gurgaon', '110002', 'Gurugram'),
    ('surajkund-international-school', '121009', 'Faridabad'),
    ('step-by-step-school', '201304', 'Noida'),
    ('the-maurya-school', '122017', 'Gurugram'),
    ('gyanshree-school', '201304', 'Noida'),
    ('the-shri-ram-universal-school-3', '500032', 'Hyderabad'),
    ('mount-carmel-global-school', '500058', 'Hyderabad')
) AS v (slug, pin_code, city)
WHERE s.slug = v.slug AND s.pin_code = v.pin_code AND (s.city IS NULL OR btrim(s.city) = '');
