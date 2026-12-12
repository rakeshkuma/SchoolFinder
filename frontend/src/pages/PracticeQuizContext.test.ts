import { describe, expect, it } from 'vitest';
import { cleanParams } from '../utils/analytics';
import { sessionContext } from './PracticePages';

describe('sessionContext (analytics context of a practice session)', () => {
  it('reads the Olympiad class, subject and mock kind from the session address', () => {
    const p = new URLSearchParams({ mode: 'FULL', category: 'OLYMPIAD', level: 'Class V', section: 'Logical Reasoning', mock: 'full', timer: '1' });
    expect(sessionContext(p)).toEqual({ category: 'OLYMPIAD', level: 'Class V', section: 'Logical Reasoning', mock: 'full' });
  });

  it('leaves out filters that are missing', () => {
    expect(sessionContext(new URLSearchParams({ mode: 'DAILY', category: 'OLYMPIAD' })))
      .toEqual({ category: 'OLYMPIAD', level: undefined, section: undefined, mock: undefined });
  });

  it('drops values that are not one of the platform\'s short codes, so typed text never reaches analytics', () => {
    const p = new URLSearchParams({ category: 'olympiad; my email', level: 'Asha Kumari', section: 'x'.repeat(80), mock: 'Full Mock!' });
    expect(sessionContext(p)).toEqual({ category: undefined, level: undefined, section: undefined, mock: undefined });
  });

  it('sends only defined values as event parameters', () => {
    const p = new URLSearchParams({ category: 'OLYMPIAD', level: 'Class X' });
    expect(cleanParams({ mode: 'MINI_MOCK', ...sessionContext(p) })).toEqual({ mode: 'MINI_MOCK', category: 'OLYMPIAD', level: 'Class X' });
  });
});
