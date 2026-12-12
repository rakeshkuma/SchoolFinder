import { describe, expect, it } from 'vitest';
import {
  PERCENTILE_MIN, RISING_STAR, classNumber, durationText, olympiadClassParam, shareOfLeader, gapToNext, improvement, marksText, movementText,
  scopeFor, tagsFor, topPercent,
} from './LeaderboardPage';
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

describe('rank movement, tags and trend', () => {
  it('shows places gained or lost, or New, and nothing for no change', () => {
    expect(movementText(row({ movement: 3 }))).toMatchObject({ text: '▲ 3', tone: 'up', label: 'Up 3 places since last week' });
    expect(movementText(row({ movement: -1 }))).toMatchObject({ text: '▼ 1', tone: 'down', label: 'Down 1 place since last week' });
    expect(movementText(row({ newEntry: true }))).toMatchObject({ text: 'New', tone: 'new' });
    expect(movementText(row({ movement: 0 }))).toBeNull();
    expect(movementText(row({}))).toBeNull();
  });

  it('tags a big climb as a rising star, then lists known badges only', () => {
    expect(tagsFor(row({ movement: RISING_STAR, badges: ['STREAK_7', 'UNKNOWN'] }))).toEqual(['Rising star', 'Consistent learner']);
    expect(tagsFor(row({ movement: RISING_STAR - 1, badges: ['TOP_10'] }))).toEqual(['Top 10 performer']);
    expect(tagsFor(row({}))).toEqual([]);
    expect(tagsFor(row({ badges: ['MATHEMATICS_MASTER', 'MENTAL_ABILITY_CHAMPION'] })))
      .toEqual(['Mathematics master', 'Mental ability champion']);
  });

  it('sizes the bar under a name against the leader, never in a test ranking', () => {
    const leader = row({ points: 400 });
    expect(shareOfLeader(row({ points: 200 }), leader, false)).toBe(50);
    expect(shareOfLeader(row({ points: 1 }), leader, false)).toBe(2);
    expect(shareOfLeader(row({ points: 200 }), leader, true)).toBeNull();
    expect(shareOfLeader(row({ points: 200 }), undefined, false)).toBeNull();
  });

  it('measures improvement from the first recent score to the latest', () => {
    expect(improvement([50, 60, 72])).toBe(22);
    expect(improvement([80, 70])).toBe(-10);
    expect(improvement([90])).toBeNull();
    expect(improvement(undefined)).toBeNull();
  });
});

describe('Olympiad leaderboard classes', () => {
  it('reads ?class= as a whole class from 1 to 12 and ignores anything else', () => {
    expect(olympiadClassParam('5')).toBe(5);
    expect(olympiadClassParam('12')).toBe(12);
    for (const bad of [null, '', '0', '13', '5.5', ' 5', '05', 'V', 'class-5']) expect(olympiadClassParam(bad)).toBe(0);
  });
  it('turns a set level into its class number', () => {
    expect(classNumber('Class V')).toBe(5);
    expect(classNumber('Class X')).toBe(10);
    expect(classNumber('Class XII')).toBe(12);
    expect(classNumber('Class 5')).toBe(0);
    expect(classNumber(null)).toBe(0);
    expect(classNumber('Class XX')).toBe(0);
  });
  it('ranks the Olympiad category on its page', () => {
    expect(scopeFor('olympiad', '').params).toEqual({ category: 'OLYMPIAD' });
  });
});
