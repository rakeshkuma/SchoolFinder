import { StatTiles, type StatTile } from '../exam/ExamDiscovery';
import { useApi } from '../../hooks/useApi';
import { noticeService, updateService } from '../../services/publicApi';

/**
 * The counts at the top of /updates. Every number is worked out on the server from the current updates and job
 * notices (the same ones the tabs and /jobs list); a count that cannot be loaded shows a dash, never a guess.
 */
export function UpdateSummaryTiles() {
  const summary = useApi(() => updateService.summary(), [], true, 'updates.summary');
  const jobs = useApi(() => noticeService.list('JOB', { size: 1 }), [], true, 'updates.jobFacets');
  const s = summary.data;
  const staff = (v: string) => (jobs.data ? jobs.data.facets.staff.find((f) => f.value === v)?.count ?? 0 : null);
  const tiles: StatTile[] = [
    { label: 'New today', value: s?.newToday ?? null, help: s ? `${s.newThisWeek} in the last 7 days` : 'Published today', icon: 'sparkle',
      tone: 'bg-emerald-50 text-emerald-700', to: '/updates' },
    { label: 'Open school jobs', value: s?.openJobs ?? null, help: s ? `${s.currentJobs} current job notices` : 'Applications open now', icon: 'users',
      tone: 'bg-royal-50 text-royal-700', to: '/jobs?status=OPEN' },
    { label: 'Teaching jobs', value: staff('TEACHING'), help: 'PRT, TGT, PGT and other teachers', icon: 'graduation',
      tone: 'bg-indigo-50 text-indigo-700', to: '/jobs?staff=TEACHING' },
    { label: 'Non-teaching jobs', value: staff('NON_TEACHING'), help: 'Office, IT, lab, library, hostel', icon: 'building',
      tone: 'bg-sky-50 text-sky-700', to: '/jobs?staff=NON_TEACHING' },
    { label: 'Closing soon', value: s?.closingSoon ?? null, help: 'School jobs, last date within 14 days', icon: 'clock',
      tone: 'bg-amber-50 text-amber-700', to: '/jobs?status=CLOSING_SOON' },
    { label: 'Upcoming exams', value: s?.upcomingExams ?? null, help: s ? `Open admissions: ${s.openAdmissions}` : 'With a date still ahead', icon: 'calendar',
      tone: 'bg-rose-50 text-rose-700', to: '/exams/calendar' },
  ];
  return (
    <section aria-label="Updates at a glance" className="mt-6">
      <StatTiles tiles={tiles} />
    </section>
  );
}
