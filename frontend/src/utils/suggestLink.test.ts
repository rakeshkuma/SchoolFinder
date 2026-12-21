import { describe, expect, it } from 'vitest';
import { suggestHref, suggestParams } from './suggestLink';

describe('suggest-an-update links', () => {
  it('put the school in the fragment, so crawlers only see /suggest', () => {
    expect(suggestHref('st-xaviers-ranchi')).toBe('/suggest#school=st-xaviers-ranchi');
    expect(suggestHref('a b', 'CORRECTION')).toBe('/suggest#school=a+b&topic=CORRECTION');
  });

  it('read the fragment and still accept old ?school= links', () => {
    expect(suggestParams(new URLSearchParams(''), '#school=a+b&topic=CORRECTION')).toEqual({ school: 'a b', topic: 'CORRECTION' });
    expect(suggestParams(new URLSearchParams('school=x&topic=FEES'), '')).toEqual({ school: 'x', topic: 'FEES' });
    expect(suggestParams(new URLSearchParams(''), '')).toEqual({ school: '', topic: null });
  });
});
