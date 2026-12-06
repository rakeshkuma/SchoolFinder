import { describe, expect, it } from 'vitest';
import type { SchoolListFee } from '../services/publicApi';
import { feeAmount, feeOneTime, feeRangeAnswer, feeSummary, rupees } from './schoolFees';

const fee: SchoolListFee = {
  session: '2026-27', classes: 'Class I to XII', label: 'Composite fee', min: 14500, max: 17500, per: 'MONTH',
  oneTime: 30500, refundable: 10000, refundableMax: null, note: null, sourceUrl: 'https://example.org/fees', checkedOn: '2026-12-06',
};

describe('school fees', () => {
  it('writes rupees in Indian digit groups', () => {
    expect(rupees(950)).toBe('₹950');
    expect(rupees(5000)).toBe('₹5,000');
    expect(rupees(199952)).toBe('₹1,99,952');
    expect(rupees(12345678)).toBe('₹1,23,45,678');
  });

  it('reads each fee as the school publishes it, in the same words as the server', () => {
    expect(feeAmount(fee)).toBe('₹14,500–17,500 a month');
    expect(feeAmount({ min: 199952, max: 199952, per: 'YEAR' })).toBe('₹1,99,952 a year');
    expect(feeSummary(fee)).toBe('Composite fee 2026-27: ₹14,500–17,500 a month (Class I to XII)');
    expect(feeOneTime(fee)).toBe('One-time charges: ₹30,500, plus a refundable deposit of ₹10,000.');
    expect(feeOneTime({ ...fee, oneTime: 240000, refundable: 430000, refundableMax: 540000 }))
      .toBe('One-time charges: ₹2,40,000, plus a refundable deposit of ₹4,30,000–5,40,000.');
    expect(feeOneTime({ ...fee, oneTime: null, refundable: null })).toBeNull();
    expect(feeOneTime({ ...fee, oneTime: null })).toBe('Refundable deposit: ₹10,000.');
    expect(feeOneTime({ ...fee, refundable: null })).toBe('One-time charges: ₹30,500.');
    expect(feeRangeAnswer(1, { lowSchool: 'P', low: 9000, lowPer: 'MONTH', highSchool: 'P', high: 9000, highPer: 'MONTH' }))
      .toBe('One school on this page publishes its fee on its own website: P, ₹9,000 a month, in the classes it lists; one-time admission charges are extra. Its card shows the fee, session and source.');
    expect(feeRangeAnswer(2, { lowSchool: 'C', low: 6370, lowPer: 'MONTH', highSchool: 'C', high: 12300, highPer: 'MONTH' }))
      .toMatch(/^2 schools on this page publish their fees on their own websites. Their regular fees run from ₹6,370 a month to ₹12,300 a month, both at C, in the classes/);
    expect(feeRangeAnswer(3, { lowSchool: 'B', low: 30000, lowPer: 'QUARTER', highSchool: 'C', high: 240000, highPer: 'YEAR' }))
      .toMatch(/^3 schools on this page publish their fees on their own websites\. Their regular fees run from ₹30,000 a quarter at B to ₹2,40,000 a year at C/);
  });
});
