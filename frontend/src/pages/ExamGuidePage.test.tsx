import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ExamGuidePage } from './ExamPages';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// A guide with no dates or notices: enough to show the header, the breadcrumb and the preparation card.
const detail = vi.hoisted(() => (slug: string, shortName: string) => ({
  exam: {
    slug, shortName, name: `${shortName} fixture exam`, kind: 'ADMISSION_TEST', conductingAuthority: 'National Testing Agency',
    scope: 'NATIONAL', stateCodes: [], schoolTypes: ['MILITARY'], entryClasses: [6], entryClassText: 'Class VI', boarding: 'RESIDENTIAL',
    applicationFree: false, examMode: 'OFFLINE', currentCycle: 'FIXTURE-2026', academicSession: '2027-28', summary: 'Fixture summary.',
    status: 'AWAITING_NOTIFICATION', applicationDeadline: null, examDate: null, nextDate: null, currentDates: [], officialPaperCount: 0,
    lastVerifiedOn: '2026-12-12', verificationStatus: 'VERIFIED', officialUrl: 'https://example.org/',
  },
  content: {
    forSchools: 'Fixture schools', entryClassText: 'Class VI', eligibility: [], pattern: [], syllabus: [], selection: [], fee: null,
    preparation: [], documents: null, faq: null, papers: [], papersNote: null, officialLinks: [], sources: [], languages: null,
    applicationSteps: null, examDay: null,
  },
  dates: [],
  notices: [],
}));

vi.mock('../hooks/useMember', () => ({ useMember: () => ({ status: 'signedOut' }) }));
vi.mock('../services/publicApi', () => ({
  examService: { get: (slug: string) => Promise.resolve(detail(slug, slug === 'rms-cet' ? 'RMS CET' : 'JNVST')) },
  locationService: { states: () => Promise.resolve([]) },
  practiceService: { list: () => Promise.resolve([]), counts: () => Promise.resolve([]) },
}));

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function render(path: string) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/exams/:slug" element={<ExamGuidePage />} />
          <Route path="/exams/:slug/guide" element={<ExamGuidePage />} />
        </Routes>
      </MemoryRouter>,
    );
  });
}

const dashboard = () => [...container.querySelectorAll('a')].find((a) => a.textContent?.includes('Open the dashboard'));

describe('ExamGuidePage preparation card', () => {
  it('sends the RMS CET guide to its own preparation route, /exams/rms', async () => {
    await render('/exams/rms-cet');
    expect(dashboard()?.getAttribute('href')).toBe('/exams/rms');
    expect(dashboard()?.textContent).toContain('RMS CET Class VI and IX preparation');
    // The guide stays at /exams/rms-cet, so the breadcrumb ends at the exam, not at "Preparation / Guide".
    expect(container.querySelector('nav[aria-label="Breadcrumb"]')?.textContent).not.toContain('Preparation');
  });

  it('keeps the dashboard of an exam whose guide is at /guide at /exams/{slug}', async () => {
    await render('/exams/jnvst/guide');
    expect(dashboard()?.getAttribute('href')).toBe('/exams/jnvst');
    expect(container.querySelector('nav[aria-label="Breadcrumb"]')?.textContent).toContain('Preparation');
  });
});
