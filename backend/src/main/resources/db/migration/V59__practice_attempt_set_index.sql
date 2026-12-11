-- The per-test leaderboard (LeaderboardService.testSql) reads one practice set's attempts by participant.
CREATE INDEX idx_practice_attempt_set ON practice_attempt (set_slug, participant_id)
    WHERE participant_id IS NOT NULL AND set_slug IS NOT NULL;
