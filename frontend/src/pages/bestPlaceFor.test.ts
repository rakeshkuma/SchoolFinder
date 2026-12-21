import { describe, expect, it } from 'vitest';
import type { BestPlaceSummary } from '../services/publicApi';
import { bestPlaceFor } from './DirectoryPages';

const places: BestPlaceSummary[] = [
  { slug: 'uttar-pradesh', name: 'Uttar Pradesh', kind: 'STATE', ranked: 20, listed: 5, stateCode: 'UP' },
  { slug: 'lucknow', name: 'Lucknow', kind: 'CITY', ranked: 8, listed: 0, stateCode: 'UP' },
  { slug: 'aurangabad', name: 'Aurangabad', kind: 'CITY', ranked: 4, listed: 0, stateCode: 'MH' },
  { slug: 'agra', name: 'Agra', kind: 'CITY', ranked: 1, listed: 1, stateCode: 'UP' },
];

describe('the best-schools page a place page links to', () => {
  it('is the state page on a state page and the town page on a town page', () => {
    expect(bestPlaceFor(places, 'UP', null)?.slug).toBe('uttar-pradesh');
    expect(bestPlaceFor(places, 'UP', 'lucknow')?.slug).toBe('lucknow');
  });

  it('is none for a district, a thin page or a same-named town in another state', () => {
    expect(bestPlaceFor(places, 'UP', undefined)).toBeUndefined();
    expect(bestPlaceFor(places, 'UP', 'agra')).toBeUndefined();
    expect(bestPlaceFor(places, 'BR', 'aurangabad')).toBeUndefined();
    expect(bestPlaceFor(places, 'MH', 'aurangabad')?.slug).toBe('aurangabad');
  });
});
