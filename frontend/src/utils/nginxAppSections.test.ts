import { describe, expect, it } from 'vitest';
// The deployed nginx file and the router, read through Vite (the app's types have no Node modules).
import conf from '../../nginx.conf?raw';
import app from '../App.tsx?raw';

/**
 * nginx answers an address outside the app's sections with a real 404 (13 Dec 2026; before, every address got 200 and a
 * noindex tag, a "soft 404"). Its list of sections must match the top-level routes of App.tsx: a route missing from the
 * list would send its pages with a 404 status, and search engines would drop them.
 */
const sectionsBlock = /location ~\* \^\/\(\?:([a-z|-]+)\)\(\?:\/\|\$\) \{\s*try_files \$uri \/index\.html;\s*\}/.exec(conf);
const nginxSections = new Set(sectionsBlock?.[1].split('|') ?? []);
const sectionRe = new RegExp(`^/(?:${sectionsBlock?.[1] ?? 'x^'})(?:/|$)`, 'i');

/** First path segments of App.tsx's routes, leaving out the admin area's own children (they live under /admin). */
const routeSections = new Set(
  [...app.replace(/<Route path="admin" element=\{<AdminLayout \/>\}>[\s\S]*?<\/Route>/, '').matchAll(/path="([^"]+)"/g)]
    .map(([, path]) => path.split('/')[0])
    .filter((s) => s !== '*'),
);

/** What nginx does with a path that is not a file: the app shell (200), or the shell with a 404. */
function status(path: string): 200 | 404 {
  return path === '/' || sectionRe.test(path) ? 200 : 404;
}

describe('nginx: real 404 for addresses outside the app', () => {
  it('lists exactly the top-level sections of the app', () => {
    expect(sectionsBlock, 'the sections location in nginx.conf').not.toBeNull();
    expect([...nginxSections].sort()).toEqual([...routeSections].sort());
    expect(routeSections.size).toBeGreaterThan(30);
  });

  it('serves the home page and the shell, and answers anything else with the app shell and a 404', () => {
    expect(conf).toMatch(/location = \/ \{\s*try_files \$uri \/index\.html;\s*\}/);
    expect(conf).toMatch(/location \/ \{\s*try_files \$uri =404;\s*error_page 404 \/index\.html;\s*\}/);
  });

  it('keeps every kind of page in the sitemaps at 200', () => {
    for (const path of [
      '/', '/schools', '/schools/jnv-pulwama', '/states/bihar', '/states/bihar/patna', '/states/odisha/city/kendrapara',
      '/exams/jnvst', '/exams/netarhat/2026-27-answer-key', '/exams/practice/jnvst-mock-1', '/rankings/best-schools-in-patna',
      '/boards/CBSE', '/boarding/girls', '/network/jnv', '/jobs', '/blog', '/blog/cbse-vs-icse', '/blog/category/parenting',
      '/about', '/privacy', '/terms', '/disclaimer', '/contact', '/editorial-policy', '/corrections-policy', '/data-deletion',
      '/updates', '/fees', '/compare', '/nearby', '/find', '/reviews', '/advertise', '/claim-school', '/admissions/guide',
      '/admin', '/admin/blog', '/account', '/signin', '/saved', '/suggest', '/Schools/JNV-Pulwama', '/schools/',
    ]) {
      expect(status(path), path).toBe(200);
    }
  });

  it('gives a 404 to addresses no page lives at', () => {
    for (const path of ['/this-page-does-not-exist', '/school/jnv-pulwama', '/schoolsx', '/wp-login.php', '/audit', '/practice', '/hi']) {
      expect(status(path), path).toBe(404);
    }
  });
});
