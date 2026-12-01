// @ts-expect-error The browser app has no Node types; Vitest runs this file in Node.
import { createHash } from 'node:crypto';
// @ts-expect-error As above.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// The deployed files themselves, read through Vite (as utils/sectionAddress.nginx.test.ts does).
import conf from '../../../nginx.conf?raw';
import headers from '../../../security-headers.conf?raw';
import { AD_SLOTS } from './AdSlot';

const here = import.meta.url; // a variable, so Vite does not turn the URL below into an asset import
const read = (path: string): string => readFileSync(new URL('../../../' + path, here), 'utf8');
const sources = import.meta.glob('../../**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const PUBLISHER = 'pub-8560600902928967';

describe('Google AdSense site ownership', () => {
  it('is stated in ads.txt by exactly one Google line, as plain text', () => {
    const text = read('public/ads.txt');
    expect(text.charCodeAt(0)).toBe('g'.charCodeAt(0));
    expect(text.split(/\r?\n/).filter((l) => l.startsWith('google.com'))).toEqual([`google.com, ${PUBLISHER}, DIRECT, f08c47fec0942fa0`]);
  });

  it('is stated once in the <head> of every page, outside the block the server replaces', () => {
    const html = read('index.html');
    const head = html.slice(html.indexOf('<head>'), html.indexOf('</head>'));
    expect(html.match(/name="google-adsense-account"/g)).toHaveLength(1);
    expect(head).toContain(`<meta name="google-adsense-account" content="ca-${PUBLISHER}" />`);
    expect(head.indexOf('google-adsense-account')).toBeLessThan(head.indexOf('<!--# block name="seo_default" -->'));
  });

  it('has an nginx rule for ads.txt that never falls back to the app', () => {
    const start = conf.indexOf('location = /ads.txt {');
    expect(start).toBeGreaterThan(-1);
    const block = conf.slice(start, conf.indexOf('}', start));
    expect(block).toContain('try_files $uri =404;');
    expect(block).toContain('include /etc/nginx/snippets/security-headers.conf;');
    expect(block).not.toContain('index.html');
  });
});

/**
 * Ads are off. Before changing these tests to turn them on: ask for advertising consent separately from analytics
 * (AdSlot now follows the analytics choice), decide about the answer key pages, which Class 5 and 6 pupils read, and
 * update the privacy policy, as it promises.
 */
describe('advertisements', () => {
  it('are off: no ad unit has an ID, no page loads ad code, and the security policy allows none', () => {
    expect(Object.values(AD_SLOTS).filter(Boolean)).toEqual([]);
    expect(read('index.html')).not.toMatch(/adsbygoogle|googlesyndication/);
    expect(headers).not.toMatch(/googlesyndication|doubleclick|adtrafficquality/);
  });

  it('have places only on these pages, never on practice tests, quizzes or the leaderboard', () => {
    const users = Object.entries(sources)
      .filter(([path, code]) => !/\.test\.tsx?$/.test(path) && !path.endsWith('/AdSlot.tsx') && /\bAdSlot\b|adsbygoogle/.test(code))
      .map(([path]) => path.split('/').pop());
    expect(users.sort()).toEqual(['BlogPages.tsx', 'JnvstAnswerKeyPage.tsx', 'JnvstAnswerKeySetsPage.tsx', 'SchoolDetailPage.tsx']);
  });
});

describe('the Content-Security-Policy', () => {
  it('still allows both inline scripts in index.html (Consent Mode and Tag Manager)', () => {
    const inline = [...read('index.html').replace(/\r\n/g, '\n').matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    expect(inline).toHaveLength(2);
    for (const script of inline) {
      expect(headers).toContain(`'sha256-${createHash('sha256').update(script, 'utf8').digest('base64')}'`);
    }
  });
});
