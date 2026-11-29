/**
 * The JNVST 2027 answer keys for sets A to J as files: the printable PDF and the link preview picture. They look like the
 * Set F files because they take their styles from answer-key-files.mjs, which is only read: the Set F PDF and picture
 * are never rebuilt here. answer-key-sets-2027.mjs builds the PDF from the page's own content.
 *
 *   node tools/practice/jnvst/answer-key-sets-2027.mjs                 the JSON and the PDF
 *   node tools/practice/jnvst/answer-key-sets-2027.mjs --share-image   also the 1200 × 630 preview picture
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { answerKeyHtml, pageCount, setPdfInfo } from './answer-key-files.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const SITE = 'https://schooldhundo.in';
export const PDF_PATH = '/downloads/jnvst-2027-class-6-answer-key-sets-a-to-j.pdf';
export const SHARE_IMAGE_PATH = '/images/og/jnvst-2027-answer-keys-all-sets.png';

const PDF_INFO = {
  title: 'JNVST 2027 Answer Key, Class 6, Sets A to J (28 Nov 2026), with solutions – SchoolDhundo.in',
  subject: 'Unofficial answer keys for the JNVST 2027 Class 6 test of 28 November 2026, booklet sets A to J (Set I in part), with the explanations in Hindi and English. Prepared by SchoolDhundo.in; not an NVS publication.',
  keywords: 'JNVST 2027 answer key, Navodaya answer key 2027, JNVST all sets, Set A, Set B, Set C, Set D, Class 6, 28 November 2026, नवोदय उत्तर कुंजी, SchoolDhundo',
  author: 'SchoolDhundo.in',
};

// Chrome first: it finishes before returning, and Edge's output is awaited.
const BROWSERS = [
  process.env.PDF_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

/** Runs the browser headless on one local HTML file with a throwaway profile, until `output` has stopped growing. */
function headless(args, html, output) {
  const exe = BROWSERS.find((p) => fs.existsSync(p));
  if (!exe) throw new Error('No Edge or Chrome to print with; set PDF_BROWSER to its path.');
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'sd-answer-keys-'));
  const file = path.join(work, 'page.html');
  fs.writeFileSync(file, html);
  fs.rmSync(output, { force: true });
  try {
    execFileSync(exe, ['--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
      '--hide-scrollbars', `--user-data-dir=${path.join(work, 'profile')}`, ...args, pathToFileURL(file).href],
    { stdio: 'pipe', timeout: 180_000 });
    let last = -1;
    for (let i = 0; ; i++) {
      const size = fs.existsSync(output) ? fs.statSync(output).size : -1;
      if (size > 0 && size === last) break;
      if (i === 240) throw new Error(`the browser did not write ${output}`);
      last = size;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500);
    }
  } finally {
    try {
      fs.rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
    } catch {
      /* the browser may hold a profile file for a moment; the folder is in the system's temp directory */
    }
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const both = (b, cls = '') => `<div class="two ${cls}"><p>${esc(b.en)}</p><p lang="hi">${esc(b.hi)}</p></div>`;
const h2 = (en, hi) => `<h2>${en} <span lang="hi">· ${hi}</span></h2>`;

/** The Set F PDF's styles (fonts, colours, key grid), with this PDF's own running heads. */
function styles(setF) {
  const css = /<style>([\s\S]*?)<\/style>/.exec(answerKeyHtml(setF, setF.questions))[1];
  const out = css.replace('JNVST 2027 · Class 6 · Set F · Unofficial answer key', 'JNVST 2027 · Class 6 · Sets A to J · Unofficial answer keys')
    .replace('schooldhundo.in/exams/jnvst/answer-key-2027', 'schooldhundo.in/exams/jnvst/2027-answer-keys');
  if (/Set F|answer-key-2027/.test(out)) throw new Error('the Set F styles have changed: check the running heads');
  return out;
}

/** The PDF: every set's key, the marks, then each question once with its number in every set and the explanation. */
function pdfHtml(c, setF, questions) {
  const url = SITE + c.path;
  const keys = c.sets.map((s) => `<h3 class="part">Set ${s.set} · ${esc(s.language.en)} (${esc(s.code)})${s.pending ? ` · ${80 - s.pending} of 80, the rest pending` : ''}</h3>
    <div class="key">${setF.sections.map((p) => `<section><h3>${esc(p.name.en)} <span lang="hi">${esc(p.name.hi)}</span></h3><ol>${
  s.order.slice(p.first - 1, p.last).map((f, i) => `<li>${p.first + i}<b>${f ? questions[f - 1].answer : '–'}</b></li>`).join('')}</ol></section>`).join('')}</div>`);
  const numbers = (f) => c.sets.map((s) => [s.set, s.order.indexOf(f) + 1]).filter(([, n]) => n)
    .map(([set, n]) => `<b>${set}</b> ${n}`).join(' · ');
  const solutions = setF.sections.map((p) => `<h3 class="part">${esc(p.name.en)} · <span lang="hi">${esc(p.name.hi)}</span></h3>${
    questions.filter((q) => q.section === p.id).map((q) => `<article class="q">
      <header><span class="a">${q.answer}</span><span>${esc(q.answerText.en)}</span><span lang="hi" class="hi-ans">${esc(q.answerText.hi)}</span></header>
      <p class="muted">Question number by set · <span lang="hi">सेट के अनुसार प्रश्न संख्या</span>: ${numbers(q.n)}</p>
      <div class="two"><div><p class="ask">${esc(q.asks.en)}</p><p>${esc(q.why.en)}</p></div>
      <div lang="hi"><p class="ask">${esc(q.asks.hi)}</p><p>${esc(q.why.hi)}</p></div></div></article>`).join('')}`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(PDF_INFO.title)}</title><style>${styles(setF)}
.set { break-inside: avoid; } .set .part { margin-top: 8px; }</style></head><body>
<div class="wm" aria-hidden="true">SchoolDhundo.in</div>
<div class="brand"><div class="name">School<span>Dhundo</span>.in</div>
  <div class="tag"><b>Prepare better with SchoolDhundo.in</b><br><span lang="hi">स्कूलढूंढो के साथ करें बेहतर तैयारी।</span></div></div>
<h1>${esc(c.heading.en)}</h1><p class="h1hi" lang="hi">${esc(c.heading.hi)}</p>
<div class="status">${both(c.intro)}</div>
<table class="facts">${c.facts.map((f) => `<tr><td>${esc(f.label.en)} · <span lang="hi">${esc(f.label.hi)}</span></td>
  <td>${esc(f.value.en)}<br><span lang="hi">${esc(f.value.hi)}</span></td></tr>`).join('')}</table>
${both(c.matchNote)}
<p class="muted">Updated ${esc(c.updatedAt.slice(0, 10))} · Online, with a marks calculator: <a href="${url}">${esc(url.replace('https://', ''))}</a></p>
${h2('Answer keys by set', 'सेट के अनुसार उत्तर-कुंजी')}${keys.map((k) => `<div class="set">${k}</div>`).join('')}
${h2('Marks and qualifying marks', 'अंक और न्यूनतम अंक')}${both(setF.scoring.note)}<div class="box">${both(setF.scoring.disclaimer)}</div>
${h2('Answers with explanations', 'व्याख्या सहित उत्तर')}${solutions}
${h2('How these keys were prepared', 'ये कुंजियाँ कैसे तैयार की गईं')}${both(c.method)}${both(c.paperNote)}
${c.sets.map((s) => `<h3>Set ${s.set}</h3>${both(s.check, 'muted')}`).join('')}
${h2('Sources', 'स्रोत')}<ul class="src">${c.sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('')}</ul>
<p class="muted">Found a mistake? Tell us the set and the question number at schooldhundo.in/contact.</p>
</body></html>`;
}

/** Prints the PDF to frontend/public + PDF_PATH; returns its path, size and page count. */
export function buildSetsPdf(c, setF, questions) {
  const out = path.join(ROOT, 'frontend/public', PDF_PATH);
  const tmp = `${out}.tmp`;
  headless(['--no-pdf-header-footer', `--print-to-pdf=${tmp}`], pdfHtml(c, setF, questions), tmp);
  if (fs.statSync(tmp).size < 10_000) throw new Error('the browser printed an empty PDF');
  setPdfInfo(tmp, PDF_INFO);
  fs.renameSync(tmp, out);
  return { path: PDF_PATH, kb: Math.round(fs.statSync(out).size / 1024), pages: pageCount(out) };
}

/** The link preview picture (og:image), 1200 × 630, in the same design as the Set F one. */
export function buildSetsShareImage(setF) {
  const out = path.join(ROOT, 'frontend/public', SHARE_IMAGE_PATH);
  const fonts = styles(setF).split('\n').filter((l) => l.startsWith('@font-face')).join('\n');
  headless(['--force-device-scale-factor=1', '--window-size=1200,630', `--screenshot=${out}`],
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${fonts}
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
body { background: #0f2557; color: #fff; font-family: Inter, sans-serif; position: relative; }
.bar { position: absolute; left: 0; right: 0; bottom: 0; height: 14px; background: #ff6b1a; }
.wrap { position: absolute; inset: 0; padding: 54px 64px 60px; box-sizing: border-box; display: flex; flex-direction: column; }
.top, .chips { display: flex; align-items: center; }
.top { justify-content: space-between; }
.name { font: 800 36px Jakarta, sans-serif; } .name span { color: #ff8a3d; }
.badge { font: 700 22px Inter, sans-serif; background: #e8590c; border-radius: 999px; padding: 9px 22px; }
h1 { margin: 40px 0 0; font: 800 84px/1.02 Jakarta, sans-serif; letter-spacing: -2px; }
.hi { margin-top: 14px; font: 700 50px "Nirmala UI", sans-serif; color: #ffbd4a; }
.sets { margin-top: 26px; display: flex; gap: 12px; }
.sets b { width: 74px; height: 74px; border-radius: 16px; background: #132e69; border: 2px solid #3b5998;
  display: grid; place-items: center; font: 800 40px Jakarta, sans-serif; }
.chips { margin-top: auto; gap: 14px; }
.chip { font: 700 24px Inter, sans-serif; background: #132e69; border: 2px solid #3b5998; border-radius: 14px; padding: 10px 20px; }
.url { margin-left: auto; font: 600 24px Inter, sans-serif; color: #bcd5ff; }
</style></head><body><div class="bar"></div><div class="wrap">
<div class="top"><div class="name">School<span>Dhundo</span>.in</div><div class="badge">Exam held on 28 Nov 2026</div></div>
<h1>JNVST 2027 Answer Key</h1><div class="hi" lang="hi">नवोदय कक्षा 6 · अपना सेट चुनें</div>
<div class="sets">${[...'ABCDEFGHIJ'].map((s) => `<b>${s}</b>`).join('')}</div>
<div class="chips"><span class="chip">Marks calculator</span><span class="chip">Free PDF</span><span class="chip">Unofficial keys</span>
<span class="url">schooldhundo.in</span></div></div></body></html>`, out);
  const png = fs.readFileSync(out);
  if (png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) throw new Error('the share image is not 1200 × 630');
  return { path: SHARE_IMAGE_PATH, kb: Math.round(png.length / 1024) };
}
