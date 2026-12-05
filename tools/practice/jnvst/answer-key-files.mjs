/**
 * The JNVST 2027 answer key as files: the printable PDF that the page offers for download, and (run on its own) the
 * picture that link previews show. answer-key-2027.mjs builds both from the page's own content; nothing here is
 * downloaded. Microsoft Edge or Google Chrome, already on the computer, prints the HTML headless, so Hindi is shaped
 * exactly as on screen. English text uses the site's own fonts (Inter and Plus Jakarta Sans, from node_modules, SIL OFL);
 * Hindi uses the system's Nirmala UI, whose licence allows embedding (OS/2 fsType 8, editable).
 *
 * The PDF holds SchoolDhundo's key and explanations only. The NVS booklet is not reproduced, so its copyright notices
 * do not apply here; the PDF says who publishes the booklet and that this key is not from NVS.
 *
 *   node tools/practice/jnvst/answer-key-2027.mjs                 the JSON and the PDF (after any change to the text)
 *   node tools/practice/jnvst/answer-key-files.mjs --share-image  the 1200 × 630 preview picture (rarely needed)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const FONTS = path.join(ROOT, 'frontend/node_modules/@fontsource');
const SITE = 'https://schooldhundo.in';
export const PDF_PATH = '/downloads/jnvst-2027-class-6-answer-key-set-f.pdf';
export const SHARE_IMAGE_PATH = '/images/og/jnvst-answer-key-2027.png';

// Chrome first: it finishes before returning. Edge's launcher returns at once and its headless process writes the file
// a moment later, so for Edge the output is awaited (see headless()).
const BROWSERS = [
  process.env.PDF_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

function browser() {
  const found = BROWSERS.find((p) => fs.existsSync(p));
  if (!found) throw new Error('No Edge or Chrome to print with; set PDF_BROWSER to its path.');
  return found;
}

const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/** Waits (up to two minutes) until `file` exists and has stopped growing. */
function awaitFile(file) {
  let last = -1;
  for (let i = 0; i < 240; i++) {
    const size = fs.existsSync(file) ? fs.statSync(file).size : -1;
    if (size > 0 && size === last) return;
    last = size;
    pause(500);
  }
  throw new Error(`the browser did not write ${file}`);
}

/**
 * Runs the browser headless on one local HTML file, with a throwaway profile (the person's own profile is never used),
 * and returns once `output` is written.
 */
function headless(args, html, output) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'sd-answer-key-'));
  const file = path.join(work, 'page.html');
  fs.writeFileSync(file, html);
  fs.rmSync(output, { force: true });
  try {
    execFileSync(browser(), ['--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      '--disable-extensions', '--hide-scrollbars', `--user-data-dir=${path.join(work, 'profile')}`, ...args,
      pathToFileURL(file).href], { stdio: 'pipe', timeout: 180_000 });
    awaitFile(output);
  } finally {
    try {
      fs.rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
    } catch {
      /* the browser may hold a profile file for a moment; the folder is in the system's temp directory */
    }
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fontUrl = (family, weight) => pathToFileURL(path.join(FONTS, family, 'files', `${family}-latin-${weight}-normal.woff2`)).href;
const fontFaces = () => [
  ...[400, 600, 700].map((w) => `@font-face{font-family:Inter;font-weight:${w};src:url("${fontUrl('inter', w)}") format("woff2")}`),
  ...[700, 800].map((w) => `@font-face{font-family:Jakarta;font-weight:${w};src:url("${fontUrl('plus-jakarta-sans', w)}") format("woff2")}`),
].join('\n');

const indiaTime = (iso) => new Date(iso).toLocaleString('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
});
const indiaDate = (day) => new Date(`${day}T12:00:00+05:30`).toLocaleDateString('en-IN', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
});

/** Two columns, English and Hindi, of the same text. */
const both = (b, cls = '') => `<div class="two ${cls}"><p>${esc(b.en)}</p><p lang="hi">${esc(b.hi)}</p></div>`;

/** The PDF's own words (the page has its own interface text). */
const P = {
  status: {
    en: 'Unofficial answer key. SchoolDhundo.in prepared it independently from the Set F (Hindi) booklet; it is not an NVS publication. NVS had not published an answer key when we checked on 28 November 2026.',
    hi: 'अनौपचारिक उत्तर-कुंजी। SchoolDhundo.in ने इसे सेट F (हिंदी) पुस्तिका से स्वतंत्र रूप से तैयार किया है; यह NVS का प्रकाशन नहीं है। 28 नवंबर 2026 को जाँचने तक NVS ने कोई उत्तर-कुंजी प्रकाशित नहीं की थी।',
  },
  online: {
    en: 'Online version, with a calculator for your expected marks:',
    hi: 'ऑनलाइन संस्करण, संभावित अंक निकालने के कैलकुलेटर के साथ:',
  },
  attribution: {
    en: 'The JNVST question booklet is published by Navodaya Vidyalaya Samiti (NVS). SchoolDhundo.in is independent and not connected with NVS. The questions are not reproduced here: each is described in our own words.',
    hi: 'JNVST प्रश्न-पुस्तिका नवोदय विद्यालय समिति (NVS) प्रकाशित करती है। SchoolDhundo.in एक स्वतंत्र वेबसाइट है और NVS से जुड़ी नहीं है। प्रश्न यहाँ दोबारा नहीं छापे गए हैं: हर प्रश्न हमारे अपने शब्दों में बताया गया है।',
  },
  promo: {
    en: 'Free entrance exam preparation, practice papers, detailed solutions, mock tests, school admissions and education updates.',
    hi: 'नवोदय विद्यालय, सैनिक स्कूल, नेतरहाट विद्यालय और ओलंपियाड की तैयारी, अभ्यास प्रश्न-पत्र, मॉक टेस्ट और स्कूल प्रवेश की जानकारी एक ही जगह।',
  },
  mistake: {
    en: 'Found a mistake? Tell us the question number at schooldhundo.in/contact. We check it against the booklet again and note every change on the page.',
    hi: 'कोई गलती मिली? schooldhundo.in/contact पर प्रश्न संख्या बताइए। हम उसे पुस्तिका से दोबारा जाँचते हैं और हर बदलाव पेज पर लिखते हैं।',
  },
};

export const PDF_INFO = {
  title: 'JNVST 2027 Answer Key, Class 6 Set F (28 Nov 2026), with solutions – SchoolDhundo.in',
  subject: 'Unofficial answer key for the JNVST 2027 Class 6 test of 28 November 2026 (booklet Set F, Hindi): all 80 answers explained in Hindi and English. Prepared by SchoolDhundo.in; not an NVS publication.',
  keywords: 'JNVST 2027 answer key, Navodaya answer key 2027, JNVST Set F, Class 6, 28 November 2026, नवोदय उत्तर कुंजी, SchoolDhundo',
  author: 'SchoolDhundo.in',
};

/** The printable answer key: facts, the key, marks, what each part asked, every explanation in both languages. */
export function answerKeyHtml(c, questions) {
  const pageUrl = SITE + c.path;
  const sections = c.sections.map((s) => ({ ...s, qs: questions.filter((q) => q.section === s.id) }));
  const key = sections.map((s) => `<section><h3>${esc(s.name.en)} <span lang="hi">${esc(s.name.hi)}</span></h3>
    <p class="muted">${s.first}–${s.last}</p><ol>${s.qs.map((q) => `<li>${q.n}<b>${q.answer}</b></li>`).join('')}</ol></section>`).join('');
  const solutions = sections.map((s) => `<h3 class="part">${esc(s.name.en)} · <span lang="hi">${esc(s.name.hi)}</span> (${s.first}–${s.last})</h3>
    ${s.qs.map((q) => `<article class="q">
      <header><span class="n">${q.n}</span><span class="a">${q.answer}</span><span>${esc(q.answerText.en)}</span><span lang="hi" class="hi-ans">${esc(q.answerText.hi)}</span></header>
      <div class="two"><div><p class="ask">${esc(q.asks.en)}</p><p>${esc(q.why.en)}</p></div>
      <div lang="hi"><p class="ask">${esc(q.asks.hi)}</p><p>${esc(q.why.hi)}</p></div></div>
    </article>`).join('')}`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(PDF_INFO.title)}</title>
<style>
${fontFaces()}
@page {
  size: A4;
  margin: 16mm 13mm 16mm 13mm;
  @top-left { content: "SchoolDhundo.in"; font: 700 8.5pt Jakarta, Inter, sans-serif; color: #0f2557; }
  @top-right { content: "JNVST 2027 · Class 6 · Set F · Unofficial answer key"; font: 400 7.5pt Inter, sans-serif; color: #64748b; }
  @bottom-left { content: "schooldhundo.in/exams/jnvst/answer-key-2027"; font: 400 7.5pt Inter, sans-serif; color: #64748b; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 400 7.5pt Inter, sans-serif; color: #64748b; }
}
@page :first { @top-left { content: none; } @top-right { content: none; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 400 9pt/1.45 Inter, "Nirmala UI", sans-serif; color: #0b1324; }
[lang=hi] { font-family: "Nirmala UI", Inter, sans-serif; font-size: 9.5pt; line-height: 1.5; }
p { margin: 0 0 4px; }
a { color: #0a4fb8; text-decoration: none; }
.wm { position: fixed; top: 44%; left: 0; right: 0; text-align: center; transform: rotate(-30deg); z-index: -1;
  font: 800 54pt Jakarta, sans-serif; color: #0f2557; opacity: .035; }
.brand { display: flex; justify-content: space-between; align-items: center; gap: 12px; background: #0f2557; color: #fff;
  border-radius: 10px; padding: 10px 14px; }
.brand .name { font: 800 16pt Jakarta, sans-serif; letter-spacing: -.3px; }
.brand .name span { color: #ff8a3d; }
.brand .tag { text-align: right; font-size: 8.5pt; color: #dbe8ff; }
.brand .tag b { color: #fff; font-weight: 600; }
h1 { font: 800 17pt/1.2 Jakarta, sans-serif; color: #0f2557; margin: 12px 0 2px; }
.h1hi { font-size: 12.5pt; font-weight: 700; color: #1b2540; margin: 0 0 8px; }
h2 { font: 700 12pt Jakarta, sans-serif; color: #0f2557; margin: 14px 0 6px; padding-bottom: 3px;
  border-bottom: 2px solid #ff6b1a; break-after: avoid; }
h2 span { font-family: "Nirmala UI", sans-serif; font-weight: 700; font-size: 11pt; color: #1b2540; }
h3 { font: 700 10pt Jakarta, sans-serif; color: #0f2557; margin: 8px 0 3px; break-after: avoid; }
h3 span { font-family: "Nirmala UI", sans-serif; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 14px; break-inside: avoid; }
.status { border: 1px solid #fcd34d; background: #fffbeb; border-radius: 8px; padding: 7px 10px; margin: 8px 0; }
.status p { font-weight: 600; color: #78350f; }
table.facts { width: 100%; border-collapse: collapse; margin: 6px 0; }
table.facts td { border: 1px solid #e2e8f0; padding: 3px 6px; vertical-align: top; }
table.facts td:first-child { width: 22%; font-weight: 600; background: #f8fafc; }
.key { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.key section { border: 1px solid #e2e8f0; border-radius: 8px; padding: 6px 7px; break-inside: avoid; }
.key h3 { margin: 0; font-size: 9pt; }
.key ol { list-style: none; margin: 4px 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px; }
.key li { text-align: center; border-radius: 5px; background: #eef5ff; padding: 1px 0 2px; font-size: 7pt; color: #475569; }
.key li b { display: block; font: 800 11pt Jakarta, sans-serif; color: #0a4fb8; }
.muted { color: #64748b; font-size: 8pt; }
.part { margin-top: 12px; padding: 4px 8px; background: #eef5ff; border-radius: 6px; }
.q { break-inside: avoid; border-bottom: 1px solid #e2e8f0; padding: 5px 0 4px; }
.q header { display: flex; flex-wrap: wrap; gap: 6px; align-items: baseline; font-weight: 600; margin-bottom: 2px; }
.q .n { color: #64748b; min-width: 20px; font-weight: 700; }
.q .a { background: #0a4fb8; color: #fff; border-radius: 4px; padding: 0 5px; font: 800 9pt Jakarta, sans-serif; }
.q .hi-ans { color: #334155; font-weight: 600; }
.q .ask { color: #475569; }
.box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 10px; margin: 6px 0; break-inside: avoid; }
.promo { margin-top: 12px; border-radius: 10px; background: #fff4ec; border: 1px solid #ffe5d2; padding: 10px 12px; break-inside: avoid; }
.promo .head { font: 800 12pt Jakarta, sans-serif; color: #9a3412; }
ul.src { margin: 4px 0; padding-left: 16px; }
</style>
</head>
<body>
<div class="wm" aria-hidden="true">SchoolDhundo.in</div>
<div class="brand"><div class="name">School<span>Dhundo</span>.in</div>
  <div class="tag"><b>Prepare better with SchoolDhundo.in</b><br><span lang="hi">स्कूलढूंढो के साथ करें बेहतर तैयारी।</span></div></div>
<h1>${esc(c.heading.en)}</h1>
<p class="h1hi" lang="hi">${esc(c.heading.hi)}</p>
<div class="status">${both(P.status)}</div>
<table class="facts">${c.facts.map((f) => `<tr><td>${esc(f.label.en)} · <span lang="hi">${esc(f.label.hi)}</span></td>
  <td>${esc(f.value.en)}<br><span lang="hi">${esc(f.value.hi)}</span></td></tr>`).join('')}</table>
${both(c.setNote)}
<p class="muted">Last updated ${esc(indiaTime(c.updatedAt))} (India time) · answers checked on ${esc(indiaDate(c.verifiedOn))} ·
  ${esc(P.online.en)} <a href="${esc(pageUrl)}">${esc(pageUrl.replace('https://', ''))}</a></p>

<h2>Answer key at a glance <span lang="hi">· उत्तर-कुंजी एक नज़र में</span></h2>
<div class="key">${key}</div>
${both(c.sectionNote, 'muted')}

<h2>Marks and qualifying marks <span lang="hi">· अंक और न्यूनतम अंक</span></h2>
${both(c.scoring.note)}
<div class="box">${both(c.scoring.disclaimer)}</div>

<h2>What each part asked <span lang="hi">· विषयवार प्रश्न-पत्र विश्लेषण</span></h2>
${c.sections.map((s) => `<h3>${esc(s.name.en)} · <span lang="hi">${esc(s.name.hi)}</span> (${s.first}–${s.last})</h3>${both(s.analysis)}`).join('')}

<h2>Answers with explanations <span lang="hi">· व्याख्या सहित उत्तर</span></h2>
${both(c.method, 'muted')}
${solutions}

<h2>What NVS has published <span lang="hi">· NVS ने क्या प्रकाशित किया है</span></h2>
${c.official.map((o) => `<h3>${esc(o.label.en)} · <span lang="hi">${esc(o.label.hi)}</span></h3>${both(o.value)}`).join('')}

<h2>Sources <span lang="hi">· स्रोत</span></h2>
<ul class="src">${c.sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('')}</ul>
${both(P.attribution, 'muted')}

<div class="promo">
  <p class="head">Prepare better with SchoolDhundo.in</p>
  ${both(P.promo)}
  <p>Visit: <a href="${SITE}/">${SITE}/</a> · ${esc(P.online.en)} <a href="${esc(pageUrl)}">${esc(pageUrl)}</a></p>
  ${both(P.mistake, 'muted')}
</div>
</body>
</html>
`;
}

/**
 * Adds the author, subject and keywords to a PDF as an incremental update (a new information dictionary, a one-entry
 * cross-reference section and a trailer pointing back to the old one), which every PDF reader understands. The browser
 * writes only the title. Refuses a file without a classic cross-reference table rather than guess.
 */
export function setPdfInfo(file, info) {
  const buf = fs.readFileSync(file);
  const text = buf.toString('latin1');
  const startxref = text.lastIndexOf('startxref');
  const trailerAt = text.lastIndexOf('trailer');
  const prevXref = Number(/startxref\s+(\d+)/.exec(text.slice(startxref))?.[1]);
  if (startxref < 0 || trailerAt < 0 || !text.startsWith('xref', prevXref)) {
    throw new Error(`${file}: no classic cross-reference table; metadata not added`);
  }
  const trailer = text.slice(trailerAt, startxref);
  const size = Number(/\/Size\s+(\d+)/.exec(trailer)[1]);
  const root = /\/Root\s+(\d+\s+\d+\s+R)/.exec(trailer)[1];
  const id = /\/ID\s*(\[[^\]]*\])/.exec(trailer)?.[1];
  const oldInfo = /\/Info\s+(\d+)\s+0\s+R/.exec(trailer)?.[1];
  const oldDict = oldInfo ? new RegExp(`(?:^|\\s)${oldInfo} 0 obj\\s*<<([\\s\\S]*?)>>\\s*endobj`).exec(text)?.[1] ?? '' : '';
  const keep = (k) => new RegExp(`/${k}\\s*(\\([^)]*\\)|<[0-9A-Fa-f]*>)`).exec(oldDict)?.[1];
  const hex = (s) => `<FEFF${Buffer.from(s, 'utf16le').swap16().toString('hex').toUpperCase()}>`;
  const created = keep('CreationDate');
  const entries = [
    `/Title ${hex(info.title)}`, `/Author ${hex(info.author)}`, `/Subject ${hex(info.subject)}`,
    `/Keywords ${hex(info.keywords)}`, `/Creator ${hex('SchoolDhundo.in answer key generator')}`,
    keep('Producer') && `/Producer ${keep('Producer')}`, created && `/CreationDate ${created}`, created && `/ModDate ${created}`,
  ].filter(Boolean).join(' ');
  const object = `\n${size} 0 obj\n<< ${entries} >>\nendobj\n`;
  const objectAt = buf.length + 1;
  const xrefAt = buf.length + Buffer.byteLength(object, 'latin1');
  const tail = `xref\n${size} 1\n${String(objectAt).padStart(10, '0')} 00000 n \ntrailer\n`
    + `<< /Size ${size + 1} /Root ${root} /Info ${size} 0 R${id ? ` /ID ${id}` : ''} /Prev ${prevXref} >>\n`
    + `startxref\n${xrefAt}\n%%EOF\n`;
  const out = Buffer.concat([buf, Buffer.from(object + tail, 'latin1')]);
  const check = out.toString('latin1');
  if (!check.startsWith(`${size} 0 obj`, objectAt) || !check.startsWith('xref', xrefAt)) throw new Error('PDF update offsets are wrong');
  fs.writeFileSync(file, out);
}

/** Pages in a PDF the browser printed (each page is its own, uncompressed /Type /Page dictionary). */
export const pageCount = (file) => (fs.readFileSync(file).toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length;

/** Prints the answer key to frontend/public + PDF_PATH; returns its size and page count. */
export function buildPdf(c, questions) {
  const out = path.join(ROOT, 'frontend/public', PDF_PATH);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const tmp = `${out}.tmp`;
  headless(['--no-pdf-header-footer', `--print-to-pdf=${tmp}`], answerKeyHtml(c, questions), tmp);
  if (fs.statSync(tmp).size < 10_000) throw new Error('the browser printed an empty PDF');
  setPdfInfo(tmp, PDF_INFO);
  fs.renameSync(tmp, out);
  return { path: PDF_PATH, kb: Math.round(fs.statSync(out).size / 1024), pages: pageCount(out) };
}

/** The link preview picture (og:image), 1200 × 630, from the page's facts. */
function shareImageHtml() {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
${fontFaces()}
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
/* Flat colours: a PNG of gradients is several times larger, and WhatsApp skips previews over about 300 KB. */
body { background: #0f2557; color: #fff; font-family: Inter, sans-serif; position: relative; }
.bar { position: absolute; left: 0; right: 0; bottom: 0; height: 14px; background: #ff6b1a; }
.wrap { position: absolute; inset: 0; padding: 54px 64px 60px; display: flex; flex-direction: column; }
.top { display: flex; justify-content: space-between; align-items: center; }
.name { font: 800 36px Jakarta, sans-serif; letter-spacing: -.5px; }
.name span { color: #ff8a3d; }
.badge { font: 700 22px Inter, sans-serif; background: #e8590c; border-radius: 999px; padding: 9px 22px; }
h1 { margin: 46px 0 0; font: 800 84px/1.02 Jakarta, sans-serif; letter-spacing: -2px; }
.hi { margin-top: 14px; font: 700 50px "Nirmala UI", sans-serif; color: #ffbd4a; }
.sub { margin-top: 18px; font: 600 30px Inter, sans-serif; color: #dbe8ff; }
.chips { margin-top: auto; display: flex; gap: 14px; align-items: center; }
.chip { font: 700 24px Inter, sans-serif; background: #132e69; border: 2px solid #3b5998; border-radius: 14px; padding: 10px 20px; }
.url { margin-left: auto; font: 600 24px Inter, sans-serif; color: #bcd5ff; }
</style></head><body><div class="bar"></div><div class="wrap">
<div class="top"><div class="name">School<span>Dhundo</span>.in</div><div class="badge">Exam held on 28 Nov 2026</div></div>
<h1>JNVST 2027 Answer Key</h1>
<div class="hi" lang="hi">नवोदय कक्षा 6 उत्तर-कुंजी · सेट F</div>
<div class="sub">All 80 answers explained in Hindi and English</div>
<div class="chips"><span class="chip">Marks calculator</span><span class="chip">Free PDF</span><span class="chip">Unofficial key</span>
<span class="url">schooldhundo.in</span></div>
</div></body></html>`;
}

/** The PNG's width and height, from its header. */
const pngSize = (file) => { const b = fs.readFileSync(file); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

export function buildShareImage() {
  const out = path.join(ROOT, 'frontend/public', SHARE_IMAGE_PATH);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  headless(['--force-device-scale-factor=1', '--window-size=1200,630', `--screenshot=${out}`], shareImageHtml(), out);
  const [w, h] = pngSize(out);
  if (w !== 1200 || h !== 630) throw new Error(`share image is ${w} × ${h}, not 1200 × 630`);
  return { path: SHARE_IMAGE_PATH, kb: Math.round(fs.statSync(out).size / 1024) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv.includes('--share-image')) {
  const img = buildShareImage();
  console.log(`wrote frontend/public${img.path}: 1200 × 630, ${img.kb} KB`);
}
