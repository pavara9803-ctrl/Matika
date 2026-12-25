// භාවිතය:  node tools/generate-search-index.js
// තික / දුක / සුත්තන්ත / සබ්බත්ථික දත්ත ගොනු කියවා සෙවුම් දර්ශකය (data/search/search-index.js) සාදයි.
// දත්ත ගොනු (data/matika/**) වෙනස් කළ සෑම විටම මෙය නැවත ධාවනය කර, ඉන්පසු tools/generate-precache.js ධාවනය කරන්න.
const vm = require('vm'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const sb = { console: { log() {}, warn() {}, error() {} }, document: { addEventListener() {}, readyState: 'loading', getElementById() { return null; } }, localStorage: { getItem() { return null; } } };
sb.window = sb; sb.globalThis = sb; vm.createContext(sb);
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb, { filename: f });
const dir = d => fs.readdirSync(path.join(ROOT, d)).sort();

load('data/matika/tika/tika-data.js');
dir('data/matika/tika').filter(f => /^\d\d-/.test(f)).forEach(f => load('data/matika/tika/' + f));
dir('data/matika/duka').filter(f => /\.js$/.test(f)).forEach(f => load('data/matika/duka/' + f));
['1', '2', '3', '4'].forEach(n => load('data/matika/suttanta/suttanta-data-' + n + '.js'));
load('data/matika/sabbatika-data.js');

// පරමාර්ථ (සිත් / චෛතසික / රූප / නිබ්බාන) දත්ත — atlas ස්ක්‍රිප්ට් වල PMAtlas.create() ග්‍රහණය කර රූප විස්තර ලබාගනී
const caps = [];
const sb2 = { console: sb.console, localStorage: sb.localStorage, location: { hash: '', search: '', pathname: '' }, history: { replaceState() {} }, navigator: {}, matchMedia() { return { matches: false }; }, setTimeout() {}, addEventListener() {},
  document: Object.assign({}, sb.document, { querySelector() { return null; }, querySelectorAll() { return []; } }),
  PMAtlas: { create(c) { caps.push(c); return { open() {}, openHtml() {}, state: {} }; } } };
sb2.window = sb2; sb2.globalThis = sb2; vm.createContext(sb2);
const load2 = f => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb2, { filename: f }); } catch (e) { console.error('⚠', f, e.message.slice(0, 80)); } };
['data/paramattha/citta-data.js', 'data/paramattha/citta121-table.js', 'data/paramattha/caitasika-data.js', 'data/paramattha/rupa-data.js', 'data/paramattha/rupa-deta-full.js', 'data/paramattha/rupa-deta.js', 'assets/js/pages/rupa-atlas.js', 'assets/js/pages/citta-atlas.js', 'assets/js/pages/caitasika-atlas.js'].forEach(load2);
const g2 = n => { try { return vm.runInContext(n, sb2); } catch (e) { return undefined; } };
const PLAIN = new Map();   // plain() ප්‍රතිඵලය → මුල් HTML (පරිවර්තන දර්ශක සඳහා)
const plain = h => { const t = plain0(h); if (t && h && /</.test(String(h))) PLAIN.set(t, String(h)); return t; };
const plain0 = h => String(h || '').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<br\s*\/?>|<\/(p|div|li|tr|h\d)>/gi, ' · ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/\s*·\s*(·\s*)+/g, ' · ').replace(/\s+/g, ' ').trim();

const LBL = {
  desc: 'විස්තරය', padaArtha: 'පදාර්ථ', svartha: 'ස්වරූපාර්ථ', nirukthi: 'නිරුක්ති', abhidheya: 'අභිධෙය්‍යාර්ථ', sangraha: 'සංග්‍රහ',
  vishesha: 'විශේෂ සටහන්', skandha: 'ස්කන්ධ', ayatana: 'ආයතන', dhatu: 'ධාතු', sathya: 'සත්‍ය', mukta: 'මුක්ත ධර්ම', notes: 'සටහන්', note: 'සටහන්', pali: 'පාළි',
  lakkhana: 'ලක්ඛණ', rasa: 'රස', paccupatthana: 'පච්චුපට්ඨාන', padatthana: 'පදට්ඨාන', result: 'ප්‍රතිඵලය'
};
const SKIP = new Set(['id', 'num', 'number', 'count', 'dukaCount', 'mishrakaCount']);
const clean = s => String(s).replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const JOIN = new Map();    // එකතු කළ කොටස් පාඨය → මුල් (raw) කොටස් ලැයිස්තුව (පරිවර්තන දර්ශක සඳහා)
function collect(o, label, out) {
  if (o == null) return;
  if (typeof o === 'string') { const t = clean(o); if (t) (out[label] = out[label] || new Map()).has(t) || out[label].set(t, o); return; }
  if (Array.isArray(o)) { o.forEach(x => collect(x, label, out)); return; }
  if (typeof o === 'object') Object.keys(o).forEach(k => { if (!SKIP.has(k) || (typeof o[k] === 'string' && /[\u0D80-\u0DFF]/.test(o[k]))) collect(o[k], LBL[k] || label, out); });
}
function sections(o, firstLabel) {
  const out = {}; collect(o, firstLabel || 'විස්තරය', out);
  return Object.keys(out).map(k => { const j = Array.from(out[k].keys()).join(' · '); if (!JOIN.has(j)) JOIN.set(j, Array.from(out[k].values())); return [k, j]; });
}
const E = [];
const push = (y, n, c, l, p, s) => { const sec = s.filter(x => x[1]); E.push({ y, n: clean(n), c: clean(c), l, p: p ? clean(p) : '', s: sec }); };

// ත්‍රික
sb.tikaFullData.forEach((t, i) => (t.padas || []).forEach((p, j) => {
  const { name, ...rest } = p; push('tika', name, t.title, 'matika/index.html?v=tika&t=' + i + '&p=' + j, '', sections(rest));
}));
// මග්ගාරම්මණ ත්‍රිකයේ විශේෂ කොටස් (විස්තරාත්මක විශ්ලේෂණය, මාර්ගය අරමුණු නොකරන ධර්ම, විශේෂ සටහන්)
sb.tikaFullData.forEach((t, i) => {
  const D = t.detailedAnalysis, l = j => 'matika/index.html?v=tika&t=' + i + '&p=' + j; if (!D) return;
  (D.sections || []).forEach((x, j) => { const { title, ...rest } = x; push('tika', title, t.title + ' › විස්තරාත්මක විශ්ලේෂණය', l(j), '', sections(rest, 'විස්තරාත්මක විශ්ලේෂණය')); });
  push('tika', 'විස්තරාත්මක විශ්ලේෂණය', t.title, l(0), '', sections({ a: D.introduction, b: t.introduction }));
  const N = t.maggaArammanaNaKarana; if (N) { const { title, ...rest } = N; push('tika', title, t.title, l(0), '', sections(rest)); }
  (t.specialNotes || []).forEach(n => push('tika', n.title, t.title + ' › විශේෂ සටහන්', l(0), '', sections({ c: n.content })));
});
// දුක
const goch = Object.keys(sb).filter(k => /^gochhaka\d\d/.test(k)).sort().map(k => sb[k]).filter(Boolean);
goch.forEach(g => {
  (g.dukas || []).forEach(d => (d.padas || []).forEach((p, k) => {
    const { name, ...rest } = p;
    const extra = sections({ mukta: d.mukta });
    push('duka', name, g.title + ' › ' + d.number + '. ' + d.name, 'matika/index.html?v=duka&g=' + g.id + '&d=' + d.number + '&k=' + k, d.pali, sections(rest).concat(extra));
  }));
  (g.mishrakaDukas || []).forEach(m => push('duka', m.name, g.title + ' › මිශ්‍රක දුක', 'matika/index.html?v=duka&g=' + g.id, m.pali, sections({ desc: m.desc, note: m.note, svartha: (m.padas || []).map(p => { const j = [p.name, p.svartha].filter(Boolean); JOIN.set(clean(j.join(' — ')), j); return j.join(' — '); }), mukta: m.mukta }).concat(sections({ sangraha: m.sangraha }, 'සංග්‍රහ'), sections({ s: m.source, p: m.padesa }, 'මූලාශ්‍රය'))));
  if (g.description) push('duka', g.title, 'දුක මාතිකා', 'matika/index.html?v=duka&g=' + g.id, '', sections({ desc: g.description }));
  (g.notes || []).forEach(n => push('duka', n.title, g.title + ' › ගොච්ඡක සටහන්', 'matika/index.html?v=duka&g=' + g.id, '', sections({ c: n.content })));
});
// සුත්තන්ත
sb.suttantaFullData.forEach((d, i) => (d.padas || []).forEach((p, j) => {
  const { name, ...rest } = p;
  push('suttanta', name, (d.title || '') + ' › ' + (d.name || ''), 'matika/index.html?v=suttanta&d=' + i + '&p=' + j, d.pali, sections(rest).concat(sections({ mukta: d.mukta })));
}));
// සබ්බත්ථික
const sab = sb.sabbattikaMatika;
Object.keys(sab).forEach(k => {
  const v = sab[k]; const title = (v && v.title) || k;
  const s = sections(Object.assign({}, v, { title: undefined }));
  push('sabbattika', title, 'සබ්බත්ථික මාතිකා', 'matika/index.html?v=sabbattika', '', s);
});


// ───────── පරමාර්ථ ─────────
const P = 'paramattha/';
// සතර පරමාර්ථ එකම පිටුවේය: එක් එක් කොටස <!-- view:<නම> --> සලකුණු අතර ඇති <template> එකයි
const PM = fs.readFileSync(path.join(ROOT, 'paramattha/index.html'), 'utf8');
const MT = fs.readFileSync(path.join(ROOT, 'matika/index.html'), 'utf8');
const view = (v, src) => { const m = new RegExp('<!-- view:' + v + ' -->\\s*<template[^>]*>([\\s\\S]*)</template>\\s*<!-- /view:' + v + ' -->').exec(src || PM); if (!m) throw new Error('කොටස නැත: ' + v); return m[1]; };
// සිත්
const CITTA_PA = new Map();   // සිත් 121 වගුවේ නම → පාළි නම (වගුව අනෙක් භාෂාවලදී පාළියෙන් පෙන්වන නිසා)
const CT = g2('CITTA121_TABLE') || [];
CT.forEach(sec => (sec.parts || []).forEach(part => (part.subs || []).forEach(sub => (sub.rows || []).forEach(r => {
  const ctx = ['සිත් 121', sec.title, part.title, sub.name].filter(Boolean).join(' › ');
  CITTA_PA.set(clean((r.c || []).join(' ')), (r.p || []).join(' '));
  const d = sb2.CITTA_ATLAS.describe(r.n);   // විස්තර පත්‍රයේ භූමිය, ජාතිය, වේදනාව, හේතු ආදිය
  push('citta', (r.c || []).join(' '), ctx, P + 'index.html?v=citta#c' + r.n, '', [['පාලි', (r.p || []).join(' ')], ['අංකය', 'සිත ' + r.n], ['විස්තරය', d.name + ' · ' + d.group]].concat(d.facts));
  JOIN.set(d.name + ' · ' + d.group, [d.name, d.group]);
}))));
(g2('cittaDetailData') || []).forEach(d => push('citta', d.title, 'සිත් › විස්තරය', P + 'index.html?v=citta#sec-essays', '', [['විස්තරය', plain(d.desc)]]));
const c121 = g2('citta121Data') || {};
Object.keys(c121).forEach(k => { const d = c121[k]; if (d && d.title) push('citta', d.title, 'සිත් 121 › විස්තරය', P + 'index.html?v=citta#sec-groups', '', [['විස්තරය', plain(d.desc)]]); });
(g2('cittaData') || []).forEach(c => push('citta', c.category, 'සිත් › ' + (c.category || ''), P + 'index.html?v=citta#sec-cards', '', sections({ d: c.description, items: c.items })));
// චෛතසික 52 (atlas හි අනුපිළිවෙලම: සබ්බචිත්ත → ප්‍රකීර්ණක → අකුසල → සෝභන)
const CG = [['සර්ව චිත්ත සාධාරණ', 'sabbacittaData'], ['ප්‍රකීර්ණක', 'pakirnakaData2'], ['අකුසල', 'akusalaData2'], ['සෝභන', 'sobhanaData']];
let cn = 0;
const CA = sb2.CAITASIKA_ATLAS;
CG.forEach(([gname, v]) => (g2(v) || []).forEach(d => { cn++; const { name, pali, num, yedena, ...rest } = d; const L = CA.lr[cn - 1] || {}, M = CA.meta[cn]; push('cetasika', name, 'චෛතසික 52 › ' + gname, P + 'index.html?v=caitasika#c' + cn, pali, sections({ lakshana: rest.lakshana, desc: rest.desc }, 'විස්තරය').concat(
  sections({ yedena: typeof yedena === 'number' ? 'සිත් ' + yedena : yedena }, 'යෙදෙන සිත්'), rest.noyedena ? sections({ n: 'සිත් ' + rest.noyedena }, 'නොයෙදෙන සිත්') : [],
  sections({ d: L.pali_definition }, 'පාළි'), ...['lakkhana', 'rasa', 'paccupatthana', 'padatthana'].map(k => sections(L[k] ? [L[k].sinhala, L[k].pali] : [], LBL[k])),
  sections({ notes: L.notes }), [['රාශිය', M.rasi.name + ' › ' + M.sub.name], ['අංකය', 'චෛතසික ' + cn]])); }));
(g2('CAITASIKA_LESSONS') || []).forEach(l => push('cetasika', l.title, 'චෛතසික › පාඩම ' + l.n, P + 'index.html?v=caitasika#sec-lessons', '', [['පාඩම', plain(l.html)]]));
const LR = g2('CAITASIKA_LR_DATA');
if (LR) { push('cetasika', LR.title, 'චෛතසික › හැඳින්වීම', P + 'index.html?v=caitasika', '', sections({ i: LR.intro })); }
// චෛතසික රාශි (සිතියමේ "රාශිය ගැන")
const CHTML = view('caitasika');
CA.rasi.forEach(r => {
  const t = (new RegExp('<template id="' + r.tpl + '">([\\s\\S]*?)</template>').exec(CHTML) || [])[1];
  push('cetasika', r.name, 'චෛතසික රාශිය', P + 'index.html?v=caitasika#rasi=' + r.key, '', [['විස්තරය', plain(t)]].concat(r.subs.map(s => sections(s.ids.map(i => CA.list[i - 1].name), s.name)[0])));
});
// සිතක් තේරූ විට ඒ සමඟ යෙදෙන චෛතසික (#sit=<කාණ්ඩය>:<අංකය>)
CA.cittaGroups.forEach(g => g.items.forEach((c, i) => {
  const nm = ids => ids.map(x => CA.list[x - 1].name);
  push('cetasika', c.title, 'චෛතසික › සිත් අනුව › ' + g.name + ' › ' + c.label, P + 'index.html?v=caitasika#sit=' + g.key + ':' + i, '',
    [...sections(nm(c.req), 'නියතව යෙදෙන'), ...sections(nm(c.opt), 'විටෙක යෙදෙන'), ['ගණන', CA.breakdown(c).join(' + ') + ' = ' + (c.req.length + c.opt.length)]]);
}));
// සම්ප්‍රයෝග නය 16 / සංග්‍රහ නය 33 / සිත් අනුව වගු (samprayoga.js මගින් පුරවන) — වගුව ඇති කොටසට සබැඳේ
[['quick-samprayoga-body', 'quickSamprayogaData'], ['niyata-aniyata-cards', 'niyataAniyataData'], ['samprayoga-table-body', 'samprayogaData'], ['lokkuttara-table-body', 'lokkuttaraData'],
  ['mahaggata-table-body', 'mahaggataData'], ['kamasohana-table-body', 'kamasohanaData'], ['akusala-table-body', 'akusalaData'], ['ahetuka-table-body', 'ahetuka18Data'],
  ['sangraha5-table-body', 'sangraha5Data'], ['akusala-citta-table-body', 'akusalaCittaData'], ['ahetuka-citta-table-body', 'ahetukaCittaData'], ['kamasohana-citta-table-body', 'kamasohanaCittaData'],
  ['rupavacara-table-body', 'rupavacaraData'], ['lokuttara-detail-table-body', 'lokuttaraDetailData'], ['ahetuka18-detail-body', 'ahetuka18Detail'], ['ahetuka-naya-cards', 'ahetukaNayaData'],
  ['kusala8-table-body', 'lobha8Data'], ['akusala2-table-body', 'dosa2Data'], ['abyakata2-table-body', 'moha2Data'], ['akusala-sangraha7-body', 'akusalaSangraha7Data']].forEach(([id, v]) => {
  const at = CHTML.indexOf('id="' + id + '"'); if (at < 0) { console.error('⚠ වගුව නැත:', id); return; }
  const sec = Array.from(CHTML.slice(0, at).matchAll(/<section id="(sec-[\w-]+)"[^>]*aria-label="([^"]*)"/g)).pop();
  const h = Array.from(CHTML.slice(sec.index, at).matchAll(/<h[34][^>]*>([\s\S]*?)<\/h[34]>/g)).pop();
  const ctx = ['චෛතසික', sec[2], h && plain(h[1])].filter((x, i, a) => x && a.indexOf(x) === i).join(' › ');
  let grp = '';
  (g2(v) || []).forEach(r => {
    if (r.group) { grp = r.group; return; }
    const { name, rashi, badge, label, sub, num, key, ...rest } = r;
    const total = r.total != null ? r.total : r.count, unit = v === 'samprayogaData' || v === 'ahetukaNayaData' ? 'සිත් ' : 'චෛතසික ';
    push('cetasika', sub ? name + ' — ' + sub : name || rashi || badge || label, ctx + (grp ? ' › ' + grp : ''), P + 'index.html?v=caitasika#' + sec[1], '',
      sections(rest).concat(sections({ s: sub }, 'සිත්'), typeof total === 'number' ? [['ගණන', unit + total]] : []));
  });
});
// රූප 28 (PMAtlas detail HTML)
const rc = caps.find(c => c.hash === 'r');
if (rc) Object.keys(rc.items).forEach(id => { const it = rc.items[id]; let h = ''; try { h = rc.detail(id, {}); } catch (e) {} push('rupa', it.name, 'රූප 28 › ' + (it.cat || ''), P + 'index.html?v=rupa#r' + id, '', [['විස්තරය', plain(h)]]); });
const RD = g2('rupaDetaData') || {}, RF = g2('rupaDetaFull') || {};
Object.keys(Object.assign({}, RD, RF)).forEach(k => { const a = RD[k] || {}, f = RF[k] || {}; push('rupa', a.title || k, 'රූප › ' + (a.subtitle || 'පාඩම'), P + 'index.html?v=rupa#sec-deta', '', [['පාඩම', plain(f.html || a.content)], ['සාරාංශය', f.html ? plain(a.content) : ''], ['මූලාශ්‍රය', f.pages ? 'අභිධර්මචන්ද්‍රිකාව · පිටු ' + f.pages : '']]); });
const RI = g2('rupaIntroData'); if (RI) push('rupa', RI.title, 'රූප › හැඳින්වීම', P + 'index.html?v=rupa#sec-lr', '', sections(RI));
const RB = g2('rupaBhavanaMethod'); if (RB) push('rupa', RB.title, 'රූප › භාවනා ක්‍රමය', P + 'index.html?v=rupa#sec-lr', '', sections(RB));
const VC = g2('vibhagaCategories') || {}; Object.keys(VC).forEach(k => push('rupa', VC[k].title, 'රූප › විභාග', P + 'index.html?v=rupa#sec-vibhaga', '', [['විස්තරය', plain(VC[k].desc)]]));
// නිබ්බාන (static HTML)
{
  const html = view('nibbana');
  const re = /<section id="(sec-[a-z]+)"[^>]*aria-label="([^"]+)"[\s\S]*?(?=<section id="sec-[a-z]+"|<\/main>|$)/g; let m;
  while ((m = re.exec(html))) {
    const secId = m[1], label = m[2], parts = m[0].split(/(?=<h[34][^>]*>)/);
    parts.forEach((pt, i) => {
      const hm = /<h[34][^>]*>([\s\S]*?)<\/h[34]>/.exec(pt); const txt = plain(pt.replace(/<h[34][^>]*>[\s\S]*?<\/h[34]>/, ''));
      if (txt.length < 20) return;
      push('nibbana', hm ? plain(hm[1]) : label, 'නිබ්බාන › ' + label, P + 'index.html?v=nibbana#' + secId, '', [['විස්තරය', txt]]);
    });
  }
}

// ───────── පිටුවල ස්ථිතික පාඨ (HTML) — දත්ත ගොනුවල නැති හැඳින්වීම්, විග්‍රහ, උපදෙස් ආදිය ─────────
//   දැනටමත් දර්ශකයේ ඇති පාඨය නැවත නොයොදයි (ඡේදයෙන් 70% කට වඩා දැනටමත් ඇත්නම්, නැති වාක්‍ය පමණක් එක් කරයි).
{
  const nz = s => String(s).replace(/[‌‍­]/g, '').replace(/\s+/g, ' ').trim();
  const corpus = nz(E.map(e => e.n + ' ' + e.s.map(x => x[1]).join(' ')).join(' \n '));
  const missing = t => t.split(/ · /).map(x => x.trim()).filter((x, i, a) => x.replace(/[^\u0D80-\u0DFFa-zA-Z]/g, '').length >= 8 && corpus.indexOf(nz(x)) < 0 && a.indexOf(x) === i);
  const known = t => { const ch = nz(t).split(/\s*(?:·|\.|\?|!|;|।)\s*/).filter(x => x.length >= 18); if (!ch.length) return corpus.indexOf(nz(t)) >= 0; return ch.filter(x => corpus.indexOf(x) >= 0).length / ch.length >= 0.7; };
  const PAGES = [
    ['index.html', 'මුල් පිටුව'], ['about.html', 'මෙම යෙදුම ගැන'], ['help.html', 'භාවිත කරන ආකාරය'], ['privacy.html', 'Privacy Policy'],
    ['matika/index.html?v=tika', 'තික මාතිකා'], ['matika/index.html?v=duka', 'දුක මාතිකා'], ['matika/index.html?v=suttanta', 'සුත්තන්ත මාතිකා'], ['matika/index.html?v=sabbattika', 'සබ්බත්ථික මාතිකා'],
    ['paramattha/index.html', 'සතර පරමාර්ථ'], ['paramattha/index.html?v=citta', 'සිත්'], ['paramattha/index.html?v=caitasika', 'චෛතසික'], ['paramattha/index.html?v=rupa', 'රූප'], ['paramattha/index.html?v=nibbana', 'නිබ්බාන']
  ];
  const TYPE = f => /citta/.test(f) ? 'citta' : /caitasika/.test(f) ? 'cetasika' : /rupa/.test(f) ? 'rupa' : /nibbana/.test(f) ? 'nibbana' : /v=tika/.test(f) ? 'tika' : /duka/.test(f) ? 'duka' : /suttanta/.test(f) ? 'suttanta' : /sabbattika/.test(f) ? 'sabbattika' : 'page';
  let added = 0; const seenT = new Set();
  const NOISE = /^(සුරැකි මාතිකා|මාතිකා පද තෝරන්න:?|මුල් පිටුව|යාවත්කාලීන වෙමින්.*)$/;   // UI බොත්තම් / ලැයිස්තු පමණක් ඇති කොටස්
  PAGES.forEach(([file, ptitle]) => {
    const pv = /^(paramattha|matika)\/index\.html(?:\?v=(\w+))?$/.exec(file);
    let html = pv ? view(pv[2] || 'home', pv[1] === 'matika' ? MT : PM).replace(/<div data-crumb>[\s\S]*?<\/div>/, '') : fs.readFileSync(path.join(ROOT, file), 'utf8');
    const b = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html); html = b ? b[1] : html;
    html = html.replace(/<(script|style|svg|template|noscript)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<(header|footer|nav)\b[\s\S]*?<\/\1>/gi, ' ');
    // කොටස් (#sec-*) අනුව බෙදීම — pm-atlas / caitasika පිටුවල #sec-<k> සබැඳිය එම කොටස විවෘත කරයි
    const secs = []; const re = /<section id="sec-([\w-]+)"[^>]*?(?:aria-label="([^"]*)")?[^>]*>/g; let m, last = 0, lastSec = null;
    while ((m = re.exec(html))) { secs.push([lastSec, html.slice(last, m.index)]); lastSec = { id: m[1], label: m[2] || '' }; last = m.index; }
    secs.push([lastSec, html.slice(last)]);
    secs.forEach(([sec, chunk]) => {
      const parts = chunk.split(/(?=<h[1-4][\s>])/i);
      let head = sec ? sec.label : '';
      parts.forEach(pt => {
        const hm = /^<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i.exec(pt);
        if (hm) { const h = plain(hm[1]); if (h) head = h; }
        const txt = plain(hm ? pt.slice(hm[0].length) : pt);
        if (NOISE.test(head) || (txt && seenT.has(txt))) return;
        const part = txt.replace(/[\s·\d]/g, '').length < 40 || known(txt), miss = part ? missing(txt).filter(x => !seenT.has(x)) : null;
        if (part && !miss.length) {   // පාඨය දැනටමත් ඇත; ශීර්ෂය පමණක් අලුත් නම් එය එක් කරයි
          if (!hm || head.replace(/[^\u0D80-\u0DFFa-zA-Z]/g, '').length < 6 || corpus.indexOf(nz(head)) >= 0 || seenT.has(head)) return;
          miss.push(txt || head);
        }
        seenT.add(head);
        seenT.add(txt); if (part) miss.forEach(x => seenT.add(x));
        const ctx = [ptitle, sec && sec.label && sec.label !== head ? sec.label : ''].filter(Boolean).join(' › ');
        push(TYPE(file), head || ptitle, ctx, file + (sec ? '#sec-' + sec.id : ''), '', part ? sections(miss) : [['විස්තරය', txt]]);
        added++;
      });
    });
  });
  // පිටු ස්ක්‍රිප්ට් තුළ ඇති ලැයිස්තු: මූලාශ්‍ර (about.html), සිත් 121 වගුවේ නිවැරදි කළ මුද්‍රණ දෝෂ, පාළි කොටස් හැඳින්වීම (pali-pela.js)
  const src = /var aboutSources = (\[[\s\S]*?\n\]);/.exec(fs.readFileSync(path.join(ROOT, 'about.html'), 'utf8'));
  vm.runInNewContext(src[1]).forEach(x => push('page', x.name, 'මෙම යෙදුම ගැන › මූලාශ්‍ර', 'about.html', '', sections({ a: x.author, t: x.type })));
  push('citta', 'මූලාශ්‍රය සහ නිවැරදි කළ මුද්‍රණ දෝෂ', 'සිත් › සිත් 121 වගුව', P + 'index.html?v=citta#sec-table', '', sections({ f: g2('CITTA121_TABLE_FIXES') }));
  const pp = fs.readFileSync(path.join(ROOT, 'assets/js/pali-pela.js'), 'utf8');
  for (const m of pp.matchAll(/\{ t: '([^']+)', s: '[^']*',(?: full: '([^']+)',)? d: '([^']+)' \}/g)) push('page', m[2] || m[1], 'පාළිය · අට්ඨකථාව · ටීකාව', 'matika/index.html?v=tika&t=0&p=0', '', sections({ d: m[3] }));
  console.log('   ස්ථිතික පිටු කොටස්: ' + added);
}

// ───────── නිවැරදි කළ / අලුතින් එක් කළ කරුණු (updates.html ← data/updates/corrections.js) ─────────
//   පරිවර්තන සටහනේම ඇති නිසා (what.en ආදිය) ශබ්දකෝෂය වෙනුවට ඒවා කෙලින්ම (e.tr) යොදයි.
const UPTR = new Map();
{
  const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'data/updates/corrections.js'), 'utf8'))(w);
  (w.MATIKA_UPDATES || []).forEach(r => (r.items || []).forEach((it, i) => {
    const add = it.type === 'add', T = typeof r.title === 'string' ? { si: r.title } : r.title || {}, W = typeof it.what === 'string' ? { si: it.what } : it.what || {};
    push('update', T.si || '', [add ? 'අලුතින් එක් කළ කරුණු' : 'නිවැරදි කළ කරුණු', r.date].concat(it.where || []).join(' › '), 'updates.html?tab=' + (add ? 'add' : 'fix') + '#u-' + r.id + '-' + i, '',
      [['විස්තරය', W.si || ''], [add ? 'එක් කළ පාඨය' : 'දැන්', it.after || ''], ['පෙර', it.before || '']]);
    UPTR.set(E[E.length - 1], { T, W });
  }));
}

// ───────── පාළිය · අට්ඨකථාව · ටීකාව (data/matika/pali) — වෙනම දර්ශකයක (search-index-pali.js) ─────────
//   සබැඳිය: පදයේ පිටුව + &pp=<ග්‍රන්ථය>.<කොටස>.<ඡේදය> → pali-pela.js එම ඡේදය විවෘත කර ඉස්මතු කරයි
const EP = [];
{
  const W = {}; ['dhammasangani-pali', 'atthasalini', 'mulatika', 'anutika'].forEach(f => new Function('window', fs.readFileSync(path.join(ROOT, 'data/matika/pali/' + f + '.js'), 'utf8'))(W));
  const BK = [['pali', 'MX_PALI_PELA', 'ධම්මසඞ්ගණීපාළි'], ['attha', 'MX_ATTHASALINI', 'අට්ඨසාලිනී'], ['mula', 'MX_MULATIKA', 'ධම්මසඞ්ගණී මූලටීකා'], ['anu', 'MX_ANUTIKA', 'ධම්මසඞ්ගණී අනුටීකා']];
  const PART = { pali: { nk: 'නික්ඛෙපකණ්ඩය', ak: 'අට්ඨකථාකණ්ඩය' }, cm: { mv: 'මාතිකාපදවණ්ණනා', nk: 'නික්ඛෙපකණ්ඩවණ්ණනා', ak: 'අට්ඨකථාකණ්ඩවණ්ණනා' } };
  const padaOf = key => {
    const [k, v] = key.split(':'), a = v.split(',').map(Number);
    if (k === 't') { const t = sb.tikaFullData[a[0]], p = t && t.padas[a[1]]; return p && { n: p.name, c: t.title, l: 'matika/index.html?v=tika&t=' + a[0] + '&p=' + a[1] }; }
    if (k === 'd') { const g = goch.find(x => x.id === a[0]), d = g && (g.dukas || []).find(x => x.number === a[1]), p = d && d.padas[a[2]]; return p && { n: p.name, c: g.title + ' › ' + d.number + '. ' + d.name, l: 'matika/index.html?v=duka&g=' + a[0] + '&d=' + a[1] + '&k=' + a[2] }; }
    if (k === 's') { const d = sb.suttantaFullData[a[0]], p = d && d.padas[a[1]]; return p && { n: p.name, c: (d.title || '') + ' › ' + (d.name || ''), l: 'matika/index.html?v=suttanta&d=' + a[0] + '&p=' + a[1] }; }
  };
  BK.forEach(([book, v, bname]) => {
    const D = W[v], seen = new Set();
    Object.keys(D.map).forEach(key => Object.keys(D.map[key]).forEach(part => D.map[key][part].forEach(n => {
      n = String(n); if (seen.has(n)) return; seen.add(n);
      const raw = D.text[n]; if (!raw) return;
      const pd = padaOf(key); if (!pd) return;
      const txt = raw.replace(/[\u0001\u0002]/g, '').replace(/\s+/g, ' ').trim();
      const bm = /\u0001([^\u0002]{2,60})\u0002/.exec(raw);
      const head = (book === 'pali' ? '§' + n + ' ' : '') + (bm ? bm[1].replace(/[‘’'"]/g, '').trim() : txt.replace(/^\d+(?:\s*[-–]\s*\d+)?\.\s*/, '').slice(0, 48).trim() + '…');
      const ctx = [bname, (book === 'pali' ? PART.pali : PART.cm)[part], pd.c, pd.n].join(' › ');
      E2push(EP, 'pali', head, ctx, pd.l + '&pp=' + book + '.' + part + '.' + encodeURIComponent(n), '', [[bname, txt]]);
    })));
  });
  function E2push(arr, y, n, c, l, p, s) { arr.push({ y, n: clean(n), c: clean(c), l, p, s: s.filter(x => x[1]) }); }
  console.log('   පාළි / අට්ඨකථා / ටීකා ඡේද: ' + EP.length);
}

// භාෂා 4 ක නාම/සන්දර්භ පරිවර්තන (assets/i18n) — ඉංග්‍රීසි/බුරුම/චීන අකුරින් ද සෙවීමට
const LANGNAME = { e: 'en', m: 'my', z: 'zh', h: 'zh-Hant' };
const TRD = {}, TRP = new Map();   // TRP: ශබ්දකෝෂය → ඉලක්කම් සහිත පාඨ සඳහා [RegExp, ආදේශය] (i18n.js lookup() මෙන්)
const LANGS = { e: /^en-/, m: /^my-/, z: /^zh-(?!Hant)/, h: /^zh-Hant-/ };
Object.keys(LANGS).forEach(code => {
  const D = {}, P = []; const mx = { add(o) { Object.assign(D, o); }, addPatterns(a) { P.push(...a); }, addRegex() {}, addPattern() {}, t(x) { const k = String(x).replace(/\s+/g, ' ').trim(); return D[k] != null ? D[k] : x; }, lang() { return LANGNAME[code]; } };
  dir('assets/i18n').filter(f => LANGS[code].test(f)).forEach(f => { try { new Function('MX_I18N', 'window', fs.readFileSync(path.join(ROOT, 'assets/i18n/' + f), 'utf8'))(mx, {}); } catch (e) {} });
  const tr = s => s.split(' › ').map(x => D[x] || D[x.replace(/^\d+\.\s*/, '')] || x).join(' › ');
  E.concat(EP).forEach(e => { const n = D[e.n]; const c = tr(e.c); if (n || c !== e.c) e[code] = [n || '', c !== e.c ? c : '']; });
  TRD[code] = D; TRP.set(D, P);
});

// ───────── විස්තර පාඨයේ පරිවර්තන (භාෂාවකට එක් ගොනුවක්: data/search/search-index-<භාෂාව>.js) ─────────
//   E හි අනුපිළිවෙලටම: [ [ලේබලය, පරිවර්තිත පාඨය, මුල් කොටසේ අංකය], ... ] හෝ 0. සෙවුම ඒ ඒ භාෂාවේ අකුරින් ලියූ විට (හෝ එම භාෂාව තෝරා ඇති විට) පූරණය වේ.
//   ඇප් එකේ තිරයේ පෙනෙන පරිවර්තනය (assets/i18n) ම භාවිත කරයි: පාඨයක් සම්පූර්ණයෙන්ම, නැත්නම් HTML පාඨ කොටස් (text node) අනුව.
const SIN = /[\u0D80-\u0DFF]/;
const nk = s => String(s).replace(/\s+/g, ' ').trim();
const deTag = s => plain0(String(s)).replace(/\*\*/g, '');
// assets/js/i18n.js හි ක්‍රමයම: inline අංග ඇති block අංගයක් එක් යතුරක් (<n>…</n>, ⟦n⟧) ලෙස, නැත්නම් text node අනුව
const VOID = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'wbr', 'col', 'area', 'base', 'embed', 'param', 'track']);
const BLK = new Set('div,p,ul,ol,li,table,thead,tbody,tr,td,th,h1,h2,h3,h4,h5,h6,section,article,blockquote,details,summary,pre,dl,dt,dd,header,footer,nav,main,figure,form,select,textarea'.split(','));
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&amp;/g, '&');
function parseHtml(html) {
  const root = { t: '#root', k: [] }, st = [root]; const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*)>|([^<]+)|</g; let m;
  html = String(html).replace(/<(script|style|svg|template|noscript)\b[\s\S]*?<\/\1>/gi, ' ');
  while ((m = re.exec(html))) {
    const top = st[st.length - 1];
    if (m[4] != null || m[0] === '<') { top.k.push({ x: ent(m[4] != null ? m[4] : '<') }); continue; }
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) { for (let i = st.length - 1; i > 0; i--) if (st[i].t === tag) { st.length = i; break; } continue; }
    const el = { t: tag, k: [] }; top.k.push(el);
    if (!VOID.has(tag) && !/\/\s*$/.test(m[3])) st.push(el);
  }
  return root;
}
const txtOf = n => n.x != null ? n.x : n.k.map(txtOf).join('');
const hasBlk = n => n.k && n.k.some(c => c.t && (BLK.has(c.t) || hasBlk(c)));
const escK = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function trHtml(html, D) {
  let hit = 0; const out = [];
  const sig = el => { const holes = []; let n = 0; const rec = node => node.k.map(c => { if (c.x != null) return escK(c.x); if (!SIN.test(txtOf(c))) { holes.push(txtOf(c)); return '⟦' + holes.length + '⟧'; } const i = ++n; return '<' + i + '>' + rec(c) + '</' + i + '>'; }).join(''); return { key: nk(rec(el)), holes }; };
  (function walk(node) {
    node.k.forEach(c => {
      if (c.x != null) { const k = nk(c.x); if (!SIN.test(k)) { if (k) out.push(k); return; } const v = D[k]; if (v != null) { hit++; out.push(String(v)); } return; }
      if (c.k.some(x => x.t) && !hasBlk(c) && SIN.test(txtOf(c))) {
        const sg = sig(c), v = D[sg.key];
        if (v != null) { hit++; out.push(String(v).replace(/⟦(\d+)⟧/g, (m, i) => ' ' + (sg.holes[i - 1] || '') + ' ').replace(/<\/?\d+>/g, ' ')); if (BLK.has(c.t)) out.push(' · '); return; }
      }
      walk(c);
      if (BLK.has(c.t) || c.t === 'br') out.push(' · ');
    });
  })(parseHtml(html));
  return hit ? clean(out.join(' ').replace(/\s*·\s*(·\s*)+/g, ' · ').replace(/^\s*·\s*|\s*·\s*$/g, '')) : '';
}
function patTr(k, D) {
  for (const [re, r] of TRP.get(D) || []) { re.lastIndex = 0; if (re.test(k)) { re.lastIndex = 0; try { return k.replace(re, r); } catch (e) { return null; } } }
  return null;
}
function trPiece(raw, D) {
  const v = D[nk(raw)] ?? D[nk(clean(raw))] ?? patTr(nk(clean(raw)), D);
  if (v != null) return clean(deTag(v));
  if (PLAIN.has(raw)) return trHtml(PLAIN.get(raw), D);
  if (/<[a-z]/i.test(raw)) return trHtml(raw, D);
  return '';
}
function trText(text, D) {
  const pieces = JOIN.get(text) || (PLAIN.has(text) ? [text] : null);
  if (pieces) return Array.from(new Set(pieces.map(p => trPiece(p, D)).filter(Boolean))).join(' · ');
  return trPiece(text, D);
}
const PS = (() => { const w = {}; new Function('window', 'globalThis', fs.readFileSync(path.join(ROOT, 'assets/js/pali-script.js'), 'utf8'))(w, w); return w.PaliScript; })();
const LCODE = { e: 'en', m: 'my', z: 'zh', h: 'zh-Hant' };
// i18n ශබ්දකෝෂවල නැති කොටස් ලේබල
const LBLTR = {
  'පදාර්ථ': ['Word meaning', 'ပုဒ်အနက်', '词义', '詞義'], 'නිරුක්ති': ['Etymology', 'နိရုတ္တိအနက်', '词源', '詞源'],
  'පාළි': ['Pāḷi', 'ပါဠိ', '巴利', '巴利'], 'පාලි': ['Pāḷi', 'ပါဠိ', '巴利', '巴利'], 'අභිධෙය්‍යාර්ථ': ['Denotation', 'အဘိဓေယျအနက်', '所指义', '所指義'],
  'සංග්‍රහ': ['Classification', 'သင်္ဂြိုဟ်', '摄类', '攝類'], 'මුක්ත ධර්ම': ['Excluded dhammas', 'ကင်းလွတ်သော ဓမ္မများ', '不摄之法', '不攝之法'], 'පාඩම': ['Lesson', 'သင်ခန်းစာ', '课', '課'],
  'පෙර': ['Before', 'ယခင်', '更正前', '更正前'], 'දැන්': ['Now', 'ယခု', '更正后', '更正後'], 'එක් කළ පාඨය': ['Added text', 'ထည့်သွင်းသော စာသား', '新增文句', '新增文句'],
  'ප්‍රතිඵලය': ['Result', 'ရလဒ်', '结果', '結果'], 'මූලාශ්‍රය': ['Source', 'မူရင်း', '出处', '出處'], 'රාශිය': ['Group', 'အုပ်စု', '类别', '類別']
};
const lblTr = (l, D, code) => (LBLTR[l] && LBLTR[l]['emzh'.indexOf(code)]) || D[l] || l;
Object.keys(LCODE).forEach(code => {
  const D = TRD[code]; let n = 0;
  // පිටු ශීර්ෂ වැනි (inline අංග සහිත) නම්: block යතුරෙන් පරිවර්තනය
  const trName = x => { if (!SIN.test(x)) return ''; const v = PLAIN.has(x) ? trHtml('<div>' + PLAIN.get(x) + '</div>', D) || trPiece(x, D) : trPiece(x, D); return v && !SIN.test(v) ? v : ''; };
  E.concat(EP).forEach(e => {
    const cur = e[code] || ['', ''];
    const pa = CITTA_PA.get(e.n);
    const up = UPTR.get(e);
    const nn = up ? up.T[LCODE[code]] || '' : cur[0] || (pa ? (code === 'm' ? PS.toMyanmar(pa) : pa) : trName(e.n));
    const cc = cur[1] || (SIN.test(e.c) ? e.c.split(' › ').map(x => trName(x) || x).join(' › ') : '');
    if (nn || (cc && cc !== e.c)) e[code] = [nn, cc !== e.c ? cc : ''];
  });
  const T = E.map(e => {
    const out = [], up = UPTR.get(e);
    if (up && up.W[LCODE[code]]) out.push([lblTr('විස්තරය', D, code), clean(up.W[LCODE[code]]), 0]);
    e.s.forEach(([l, t], si) => { if (!SIN.test(t) || up && si === 0) return; const x = trText(t, D); if (x && x.replace(/[\u0D80-\u0DFF]/g, '').length > x.length * 0.6) out.push([lblTr(l, D, code), x, si]); });
    if (out.length) n++;
    return out.length ? out : 0;
  });
  const txt = '(window.MATIKA_SEARCH_TR = window.MATIKA_SEARCH_TR || {})[' + JSON.stringify(LCODE[code]) + '] = { n: ' + E.length + ', d: ' + JSON.stringify(T) + ' };\n';
  fs.writeFileSync(path.join(ROOT, 'data/search/search-index-' + LCODE[code] + '.js'), txt);
  console.log('✅ ' + LCODE[code] + ' පරිවර්තන: ' + n + ' / ' + E.length + ' සටහන් · ' + (txt.length / 1024).toFixed(0) + ' KB');
});
const out = 'window.MATIKA_SEARCH = ' + JSON.stringify(E) + ';\n';
fs.mkdirSync(path.join(ROOT, 'data/search'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'data/search/search-index.js'), out);
const outP = 'window.MATIKA_SEARCH_PALI = ' + JSON.stringify(EP) + ';\n';
fs.writeFileSync(path.join(ROOT, 'data/search/search-index-pali.js'), outP);
console.log('✅ පාළි දර්ශකය: ' + EP.length + ' ඡේද · ' + (outP.length / 1024).toFixed(0) + ' KB');
const by = {}; E.forEach(e => by[e.y] = (by[e.y] || 0) + 1);
console.log('✅ සෙවුම් දර්ශකය: ' + E.length + ' සටහන් ' + JSON.stringify(by) + ' · ' + (out.length / 1024).toFixed(0) + ' KB');

