import type { SchoolListFee } from '../services/publicApi';

/** Fee wording shared by the list cards and the place FAQ; the server (PublishedFees.java) writes the same sentences. */

/** "₹1,99,952" in Indian digit grouping. */
export function rupees(amount: number): string {
  const d = String(Math.trunc(amount));
  if (d.length <= 3) return `₹${d}`;
  const head = d.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ',');
  return `₹${head},${d.slice(-3)}`;
}

export function perText(per: SchoolListFee['per']): string {
  return per === 'QUARTER' ? ' a quarter' : per === 'YEAR' ? ' a year' : ' a month';
}

/** "₹14,500–17,500 a month" */
export function feeAmount(f: Pick<SchoolListFee, 'min' | 'max' | 'per'>): string {
  return (f.min === f.max ? rupees(f.min) : `${rupees(f.min)}–${rupees(f.max).slice(1)}`) + perText(f.per);
}

/** "Composite fee 2026-27: ₹14,500–17,500 a month (Class I to XII)" */
export function feeSummary(f: SchoolListFee): string {
  return `${f.label} ${f.session}: ${feeAmount(f)} (${f.classes})`;
}

/** "One-time charges: ₹30,500, plus a refundable deposit of ₹10,000." or null. One-time is registration and admission together. */
export function feeOneTime(f: SchoolListFee): string | null {
  const deposit = f.refundable == null ? null
    : rupees(f.refundable) + (f.refundableMax != null && f.refundableMax > f.refundable ? `–${rupees(f.refundableMax).slice(1)}` : '');
  if (f.oneTime == null) return deposit == null ? null : `Refundable deposit: ${deposit}.`;
  return `One-time charges: ${rupees(f.oneTime)}${deposit == null ? '' : `, plus a refundable deposit of ${deposit}`}.`;
}

/** The answer to "What are the fees of schools in {place}?". */
export function feeRangeAnswer(schools: number, r: { lowSchool: string; low: number; lowPer: SchoolListFee['per']; highSchool: string; high: number; highPer: SchoolListFee['per'] }): string {
  if (schools === 1) {
    const fee = r.low === r.high && r.lowPer === r.highPer ? `${rupees(r.low)}${perText(r.lowPer)}` : `${rupees(r.low)}${perText(r.lowPer)} to ${rupees(r.high)}${perText(r.highPer)}`;
    return `One school on this page publishes its fee on its own website: ${r.lowSchool}, ${fee}, in the classes it lists; one-time admission charges are extra. Its card shows the fee, session and source.`;
  }
  if (r.lowSchool === r.highSchool) {
    return `${schools} schools on this page publish their fees on their own websites. Their regular fees run from ${rupees(r.low)}${perText(r.lowPer)} to ${rupees(r.high)}${perText(r.highPer)}, both at ${r.lowSchool}, in the classes each school lists; one-time admission charges are extra. Each school's card shows its fee, session and source.`;
  }
  return `${schools} schools on this page publish their fees on their own websites. Their regular fees run from ${rupees(r.low)}${perText(r.lowPer)} at ${r.lowSchool} to ${rupees(r.high)}${perText(r.highPer)} at ${r.highSchool}, in the classes each school lists; one-time admission charges are extra. Each school's card shows its fee, session and source.`;
}
