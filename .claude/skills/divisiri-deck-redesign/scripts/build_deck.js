#!/usr/bin/env node
// Build a Divisiri product deck in the house style from a deck.json.
// usage: node build_deck.js <deck.json> <out.pptx>
// Image paths inside deck.json are resolved relative to the json file's folder.
const pptxgen = require('pptxgenjs');
const sizeOf = require('image-size');
const fs = require('fs');
const path = require('path');

const [, , jsonPath, outPath] = process.argv;
if (!jsonPath || !outPath) { console.error('usage: node build_deck.js <deck.json> <out.pptx>'); process.exit(1); }
const deck = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const base = path.dirname(path.resolve(jsonPath));
const res = (p) => (path.isAbsolute(p) ? p : path.resolve(base, p));
const ASSETS = path.resolve(__dirname, '..', 'assets');
const LOGO_HEADER = path.join(ASSETS, 'logo-header.png'); // 2151x509
const LOGO_COVER = path.join(ASSETS, 'logo-cover.png');   // 1600x914

const C = { navy: '0B2A5B', blue: '0B52C4', orange: 'E27F18', green: '1B6B0A', bg: 'F4F7FB', line: 'D5DDEA',
  text: '1F2A44', muted: '5B6882', white: 'FFFFFF', brand: deck.brandColor || 'C8383F' };
const SANS = 'Calibri', SERIF = 'Georgia';
const FOOTER = 'Divisiri  |  Holistic Care. Healthier Life';

// ---------- helpers ----------
function dims(p) { const d = sizeOf(fs.readFileSync(res(p))); return { w: d.width, h: d.height }; }
function fit(p, maxW, maxH) {           // contain image inside a box, keep aspect ratio
  const d = dims(p), r = d.w / d.h;
  let w = maxW, h = w / r;
  if (h > maxH) { h = maxH; w = h * r; }
  return { w, h };
}
const rect = (s, x, y, w, h, color) => s.addShape('rect', { x, y, w, h, fill: { color }, line: { color } });
const card = (s, x, y, w, h, fill, r = 0.08) => s.addShape('roundRect', { x, y, w, h, rectRadius: r, fill: { color: fill }, line: { color: C.line, width: 1 } });
const ACCENTS = [C.orange, C.blue, C.green];

function leftBars(s) { rect(s, 0, 0, 0.25, 7.5, C.blue); rect(s, 0, 0, 0.25, 1.6, C.orange); }
function footer(s, n, onDark) {
  s.addShape('line', { x: 0.6, y: 7.0, w: onDark ? 7.6 : 12.13, h: 0, line: { color: C.line, width: 0.75 } });
  s.addText(FOOTER, { x: 0.6, y: 7.05, w: 7, h: 0.3, fontFace: SANS, fontSize: 10, color: C.muted, valign: 'middle', margin: 0 });
  s.addText(String(n), { x: 11.7, y: 7.05, w: 1.03, h: 0.3, fontFace: SANS, fontSize: 10, color: onDark ? 'B9C6DD' : C.muted, align: 'right', valign: 'middle', margin: 0 });
}
function headerLogo(s, x = 11.26) { s.addImage({ path: LOGO_HEADER, x, y: 0.26, w: 1.84, h: 1.84 * 509 / 2151 }); }
function titleSize(t) { return t.length > 58 ? 22 : t.length > 46 ? 26 : 30; }
function chrome(s, n, title, sub) {
  s.background = { color: C.white };
  leftBars(s);
  s.addText(title, { x: 0.6, y: 0.35, w: 10.4, h: 0.7, fontFace: SANS, fontSize: titleSize(title), bold: true, color: C.navy, valign: 'middle', margin: 0 });
  if (sub) s.addText(sub, { x: 0.6, y: 1.0, w: 10.4, h: 0.4, fontFace: SANS, fontSize: 15, color: C.muted, valign: 'middle', margin: 0 });
  headerLogo(s);
  footer(s, n, false);
}
function bullets(items, size) {
  return items.map((t) => ({ text: t, options: { bullet: { indent: 14 }, fontSize: size, color: C.text, fontFace: SANS, breakLine: true, paraSpaceAfter: 8 } }));
}

// ---------- slide types ----------
const T = {};

T.cover = (p, n, d) => {
  const s = p.addSlide(); s.background = { color: C.bg };
  s.addImage({ path: LOGO_COVER, x: 0.4, y: 0.3, w: 3.6, h: 3.6 * 914 / 1600 });
  const name = deck.product;
  s.addText(name, { x: 0.7, y: 2.4, w: 11.5, h: 1.2, fontFace: SANS, fontSize: name.length > 14 ? 54 : 66, bold: true, color: C.brand, valign: 'middle', margin: 0 });
  s.addText(deck.tagline || '', { x: 0.7, y: 3.55, w: 11.5, h: 0.6, fontFace: SANS, fontSize: 28, bold: true, color: C.navy, valign: 'middle', margin: 0 });
  rect(s, 0.7, 4.3, 1.2, 0.06, C.orange);
};

T.quote = (p, n, d) => {
  const s = p.addSlide(); s.background = { color: C.bg };
  const f = fit(d.image, 4.65, 5.6);
  s.addImage({ path: res(d.image), x: 0.9, y: 0.75, w: f.w, h: f.h });
  rect(s, 6.2, 1.5, 0.08, 3.2, C.orange);
  const q = d.text, size = q.length > 190 ? 22 : q.length > 120 ? 24 : 26;
  s.addText(q, { x: 6.55, y: 1.4, w: 6.2, h: 3.4, fontFace: SERIF, fontSize: size, italic: true, color: C.navy, valign: 'middle', margin: 0 });
  if (d.author) s.addText(d.author, { x: 6.55, y: 5.0, w: 6, h: 0.5, fontFace: SANS, fontSize: 18, bold: true, color: C.orange, valign: 'middle', margin: 0 });
  s.addShape('line', { x: 0.6, y: 7.0, w: 12.13, h: 0, line: { color: C.line, width: 0.75 } });
  s.addText(FOOTER, { x: 0.6, y: 7.05, w: 7, h: 0.3, fontFace: SANS, fontSize: 10, color: C.muted, valign: 'middle', margin: 0 });
  s.addText(String(n), { x: 11.7, y: 7.05, w: 1.03, h: 0.3, fontFace: SANS, fontSize: 10, color: C.muted, align: 'right', valign: 'middle', margin: 0 });
  headerLogo(s);
};

// infographic on the left, key-points panel on the right (problem / solution / mechanism slides)
T.image_points = (p, n, d) => {
  const s = p.addSlide(); chrome(s, n, d.title, d.subtitle);
  const f = fit(d.image, 8.4, 5.05), ch = f.h + 0.1;
  card(s, 0.6, 1.65, f.w + 0.1, ch, C.white, 0.07);
  s.addImage({ path: res(d.image), x: 0.65, y: 1.7, w: f.w, h: f.h });
  const px = Math.max(0.6 + f.w + 0.35, 9.35), pw = 12.75 - px;
  card(s, px, 1.65, pw, ch, C.bg, 0.07);
  s.addText(d.panelTitle || 'Key points', { x: px + 0.2, y: 1.8, w: pw - 0.4, h: 0.4, fontFace: SANS, fontSize: 14, bold: true, color: C.orange, charSpacing: 3, margin: 0 });
  const total = d.points.join(' ').length, size = total > 650 ? 11 : total > 450 ? 12 : 13;
  s.addText(bullets(d.points, size), { x: px + 0.2, y: 2.3, w: pw - 0.4, h: ch - 0.85, valign: 'top', margin: 0 });
};

// grid of cards (ingredient roles etc.). card = {title, value?, text}
T.cards = (p, n, d) => {
  const s = p.addSlide(); chrome(s, n, d.title, d.subtitle);
  const items = d.cards, k = items.length;
  const cols = k <= 4 ? Math.max(k, 1) : k <= 6 ? 3 : 4, rows = Math.ceil(k / cols);
  const gx = 0.27, gy = 0.2, x0 = 0.6, y0 = 1.75, W = 12.13, H = 4.95;
  const cw = (W - gx * (cols - 1)) / cols, ch = Math.min((H - gy * (rows - 1)) / rows, 2.5);
  items.forEach((it, i) => {
    const x = x0 + (i % cols) * (cw + gx), y = y0 + Math.floor(i / cols) * (ch + gy);
    card(s, x, y, cw, ch, C.bg, 0.1);
    rect(s, x, y + 0.2, 0.07, 0.7, ACCENTS[i % 2]);
    s.addText(it.title, { x: x + 0.2, y: y + 0.12, w: cw - 0.3, h: 0.5, fontFace: SANS, fontSize: 14, bold: true, color: C.navy, valign: 'top', margin: 0 });
    let ty = y + 0.62;
    if (it.value) { s.addText(it.value, { x: x + 0.2, y: y + 0.62, w: cw - 0.3, h: 0.35, fontFace: SANS, fontSize: 13, bold: true, color: C.orange, valign: 'middle', margin: 0 }); ty = y + 1.0; }
    s.addText(it.text || '', { x: x + 0.2, y: ty, w: cw - 0.35, h: ch - (ty - y) - 0.1, fontFace: SANS, fontSize: 12, color: C.text, valign: 'top', margin: 0 });
  });
};

// product photo + navy panel with numbered USP points
T.usp = (p, n, d) => {
  const s = p.addSlide(); s.background = { color: C.white };
  leftBars(s);
  rect(s, 8.4, 0, 4.93, 7.5, C.navy);
  const f = fit(deck.jar, 5.08, 5.08), jx = 0.6 + (7.8 - f.w) / 2, jy = 1.06;
  card(s, jx - 0.08, jy - 0.08, f.w + 0.16, f.h + 0.16, C.white, 0.12);
  s.addImage({ path: res(deck.jar), x: jx, y: jy, w: f.w, h: f.h });
  headerLogo(s, 6.37);
  const t = d.title || `Why ${deck.product}`;
  s.addText(t, { x: 8.9, y: 0.9, w: 4.1, h: 1.0, fontFace: SANS, fontSize: t.length > 18 ? 26 : 32, bold: true, color: C.orange, valign: 'middle', margin: 0 });
  const pts = d.points, k = pts.length, top = 2.2, avail = 4.5, step = Math.min(avail / k, 1.3);
  pts.forEach((txt, i) => {
    const y = top + i * step;
    s.addShape('ellipse', { x: 8.9, y: y + 0.1, w: 0.5, h: 0.5, fill: { color: C.orange }, line: { color: C.orange } });
    s.addText(String(i + 1), { x: 8.9, y: y + 0.1, w: 0.5, h: 0.5, fontFace: SANS, fontSize: 16, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });
    s.addText(txt, { x: 9.6, y, w: 3.4, h: step - 0.1, fontFace: SANS, fontSize: txt.length > 48 ? 16 : 18, color: C.white, valign: 'middle', margin: 0 });
  });
  footer(s, n, true);
};

// data table / FAQ. columns: [..], rows: [[..]], style: 'data' (numbers centred) | 'faq' (first column bold, left)
T.table = (p, n, d) => {
  const s = p.addSlide(); chrome(s, n, d.title, d.subtitle);
  const rows = d.rows, k = rows.length, faq = d.style === 'faq';
  const size = faq ? (k > 7 ? 10 : 11) : (k > 14 ? 11 : k > 10 ? 12 : 13);
  const widths = d.colW || (faq ? [4.2, 7.93] : [7.43, 2.5, 2.2].slice(0, d.columns.length));
  const hdr = (t, j) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.navy }, fontFace: SANS, fontSize: 12, align: !faq && j > 0 ? 'center' : 'left' } });
  const body = rows.map((r, i) => r.map((t, j) => ({ text: String(t), options: { fontFace: SANS, fontSize: size, color: faq && j === 0 ? C.navy : C.text, bold: faq && j === 0, align: !faq && j > 0 ? 'center' : 'left', fill: { color: i % 2 ? C.bg : C.white } } })));
  const rowH = faq ? 0.6 : Math.min(0.36, 4.75 / (k + 1));
  s.addTable([d.columns.map(hdr), ...body], { x: 0.6, y: d.subtitle ? 1.55 : 1.3, w: 12.13, colW: widths, rowH, border: { type: 'solid', color: C.line, pt: 0.75 }, margin: [0.03, 0.1, 0.03, 0.1], valign: 'middle' });
  if (d.note) {  // long notes wrap onto two lines and grow upward so they never touch the footer line
    const two = d.note.length > 170;
    s.addText(d.note, { x: 0.6, y: two ? 6.5 : 6.73, w: 12.1, h: two ? 0.42 : 0.22, fontFace: SANS, fontSize: two ? 9 : 10, color: C.muted, valign: 'bottom', margin: 0 });
  }
};

// stacked statement cards (quality & safety etc.). rows: [{heading, text}]
T.rows = (p, n, d) => {
  const s = p.addSlide(); chrome(s, n, d.title, d.subtitle);
  const k = d.rows.length, gap = 0.25, top = d.subtitle ? 1.75 : 1.55, avail = 6.75 - top;
  const h = Math.min((avail - gap * (k - 1)) / k, 1.7);
  d.rows.forEach((r, i) => {
    const y = top + i * (h + gap), long = (r.text || '').length > 110;
    card(s, 0.6, y, 12.13, h, C.bg, 0.07);
    rect(s, 0.6, y + 0.02, 0.1, h - 0.04, ACCENTS[(i + 1) % 3]);
    s.addText(r.heading, { x: 1.0, y: y + 0.1, w: 11.4, h: h * 0.4, fontFace: SANS, fontSize: 22, bold: true, color: C.navy, valign: 'middle', margin: 0 });
    s.addText(r.text || '', { x: 1.0, y: y + h * 0.5, w: 11.4, h: h * 0.45, fontFace: SANS, fontSize: long ? 14 : 16, color: C.text, valign: 'top', margin: 0 });
  });
};

// ---------- assemble ----------
const pres = new pptxgen(); pres.layout = 'LAYOUT_WIDE';
pres.title = `${deck.product}: ${deck.tagline || ''}`; pres.company = 'Divisiri';
deck.slides.forEach((d, i) => {
  const fn = T[d.type];
  if (!fn) throw new Error(`slide ${i + 1}: unknown type "${d.type}" (use ${Object.keys(T).join(', ')})`);
  fn(pres, i + 1, d);
});
pres.writeFile({ fileName: outPath }).then(() => console.log('wrote', outPath));
