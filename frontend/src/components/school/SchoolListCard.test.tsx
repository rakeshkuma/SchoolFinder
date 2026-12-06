import { afterEach, describe, expect, it } from 'vitest';
import { render, type Rendered } from '../../test/render';
import type { SchoolListItem } from '../../services/publicApi';
import { SchoolListCard } from './SchoolListSection';

const item: SchoolListItem = {
  id: 1, name: 'Ridge Valley School', place: 'DLF Phase IV, Gurugram', board: 'CBSE', type: 'Day co-ed', websiteUrl: 'https://ridgevalleyschool.org',
  schoolId: null, slug: null, imageUrl: null, imageCredit: null,
};

describe('SchoolListCard', () => {
  let view: Rendered | undefined;
  afterEach(() => view?.unmount());

  it('shows a published fee with its session, admission charges, note and the school’s own fee page', () => {
    view = render(<ul><SchoolListCard item={{ ...item, fee: {
      session: '2026-27', classes: 'Class I to XII', label: 'Tuition fee', min: 57525, max: 61740, per: 'QUARTER', oneTime: 66000, refundable: 45000,
      refundableMax: null, note: 'Meals ₹7,740 a quarter extra.', sourceUrl: 'https://ridgevalleyschool.org/fee-structure', checkedOn: '2026-12-06',
    } }} /></ul>);
    const text = view.container.textContent ?? '';
    expect(text).toContain('Tuition fee 2026-27: ₹57,525–61,740 a quarter (Class I to XII).');
    expect(text).toContain('One-time charges: ₹66,000, plus a refundable deposit of ₹45,000.');
    expect(text).toContain('Meals ₹7,740 a quarter extra.');
    const link = [...view.container.querySelectorAll('a')].find((a) => a.textContent?.startsWith('School’s fee page'));
    expect(link?.getAttribute('href')).toBe('https://ridgevalleyschool.org/fee-structure');
    expect(link?.getAttribute('rel')).toContain('nofollow');
  });

  it('shows no fee where the school publishes none', () => {
    view = render(<ul><SchoolListCard item={item} /></ul>);
    expect(view.container.textContent).not.toContain('fee');
  });
});
