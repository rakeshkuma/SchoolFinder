import { describe, expect, it } from 'vitest';
import { PERCENTILE_MIN, durationText, gapToNext, marksText, scopeFor, topPercent } from './LeaderboardPage';
import type { LeaderboardRow } from '../services/participantApi';

const row = (over: Partial<LeaderboardRow>): LeaderboardRow => ({
  rank: 1, listed: true, nickname: 'A', initials: 'A', stateCode: null, city: null, track: null, points: 0, tests: 1,
  accuracy: null, streak: 0, me: false, ...over,
});

describe('leaderboard ranking menu', () => {
  it('follows an exam guide link to that exam', () => {
    expect(scopeFor(null, 'jnvst').key).toBe('jnvst');
    expect(scopeFor(null, 'rms-cet').key).toBe('rms-cet');
  });

  it('prefers the choice made in the menu', () => {
    expect(scopeFor('daily', 'jnvst').key).toBe('daily');
  });

  it('falls back to everything', () => {
    expect(scopeFor(null, '').key).toBe('');
    expect(scopeFor(null, 'rms').key).toBe('');
  });
});

describe('personal numbers', () => {
  it('shows a percentile only when enough students are ranked', () => {
    expect(topPercent(1, PERCENTILE_MIN - 1)).toBeNull();
    expect(topPercent(1, 200)).toBe(1);
    expect(topPercent(9, 200)).toBe(5);
    expect(topPercent(200, 200)).toBe(100);
  });

  it('says how far the student above is, in points or marks', () => {
    expect(gapToNext(row({ points: 70 }), row({ rank: 4, points: 120 }), false)).toBe('50 points behind #4');
    expect(gapToNext(row({ points: 70 }), row({ rank: 4, points: 70 }), false)).toBe('Level on points with #4: accuracy decides');
    expect(gapToNext(row({ marks: 82.5 }), row({ rank: 2, marks: 85 }), true)).toBe('2.5 marks behind #2');
    expect(gapToNext(row({ marks: 84 }), row({ rank: 2, marks: 85 }), true)).toBe('1 mark behind #2');
    expect(gapToNext(row({}), null, true)).toBeNull();
  });

  it('formats marks and time', () => {
    expect(marksText(row({ marks: 87.5, maxMarks: 100 }))).toBe('87.5 / 100');
    expect(marksText(row({ marks: null }))).toBe('–');
    expect(durationText(null)).toBe('–');
    expect(durationText(45)).toBe('45 s');
    expect(durationText(38 * 60)).toBe('38 min');
    expect(durationText(72 * 60)).toBe('1 h 12 min');
  });
});
