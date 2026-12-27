// ============================================================
// citta121-table.js — "සිත් 121 වගුව" කොටස (citta.html)
//   දත්ත: data/paramattha/citta121-table.js (PDF වගුවේ පාඨය එලෙසම)
//   පේළියක් එබූ විට එම සිතේ විස්තර පත්‍රය විවෘත වේ (citta-atlas.js).
// ============================================================
(function () {
  'use strict';
  var T = window.CITTA121_TABLE;
  var box = document.getElementById('ct-root');
  if (!T || !box) return;

  var CLS = {
    'සෝමනස්ස සහගත': 'v-so', 'උපෙක්ඛා සහගත': 'v-up', 'දෝමනස්ස සහගත': 'v-dom', 'සුඛ සහගත': 'v-su', 'දුක්ඛ සහගත': 'v-du',
    'දිට්ඨිගත සම්පයුත්ත': 'k-sam', 'ඤාණ සම්පයුත්ත': 'k-sam', 'දිට්ඨිගත විප්පයුත්ත': 'k-vip', 'ඤාණ විප්පයුත්ත': 'k-vip',
    'පටිඝ සම්පයුත්ත': 'k-pat', 'අසඞ්ඛාරික': 's-a', 'සසඞ්ඛාරික': 's-s'
  };
  var JH = ['පඨම', 'දුතිය', 'තතිය', 'චතුත්ථ', 'පඤ්චම'];
  // පෙරහන්: "a" = සිතේ ලක්ෂණය (සිත් 121 සියල්ලටම), "t" = වගුවේ පාඨය
  var FILTERS = [
    { key: 'ved', mode: 'a', name: 'වේදනාව', opts: [['so', 'සෝමනස්ස'], ['up', 'උපෙක්ඛා'], ['dom', 'දෝමනස්ස'], ['su', 'සුඛ'], ['du', 'දුක්ඛ']] },
    { key: 'jati', mode: 'a', name: 'ජාතිය', opts: [['ak', 'අකුසල'], ['ku', 'කුසල'], ['vi', 'විපාක'], ['ki', 'ක්‍රියා']] },
    { key: 'hetu', mode: 'a', name: 'හේතු', opts: [['0', 'අහේතුක'], ['1', 'ඒකහේතුක'], ['2', 'ද්විහේතුක'], ['3', 'ත්‍රිහේතුක']] },
    { key: 'k', mode: 't', name: 'දිට්ඨි / ඥාණ', opts: ['දිට්ඨිගත සම්පයුත්ත', 'දිට්ඨිගත විප්පයුත්ත', 'ඤාණ සම්පයුත්ත', 'ඤාණ විප්පයුත්ත'] },
    { key: 's', mode: 't', name: 'සඞ්ඛාර', opts: ['අසඞ්ඛාරික', 'සසඞ්ඛාරික'] },
    { key: 'j', mode: 'j', name: 'ධ්‍යානය', opts: JH.map(function (j) { return j + 'ජ්ඣාන'; }) }
  ];
  FILTERS.forEach(function (f) { f.opts = f.opts.map(function (o) { return Array.isArray(o) ? o : [o, o]; }); });
  var state = { q: '' };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // වගුවේ පාඨය භාෂාව අනුව පාලියෙන්:  සිංහල → සිංහල අකුරු; English → රෝමන් (IAST); မြန်မာ → မြန်မာ අකුරු (pali-script.js).
  // .ct-t අංග data-no-i18n වන නිසා සාමාන්‍ය පරිවර්තනය (i18n.js) ඒවාට බලපාන්නේ නැත.
  function curLang() {
    if (window.MX_I18N) return MX_I18N.lang();
    var q = /[?&]lang=(en|si|my|zh-Hant|zh)\b/.exec(location.search); if (q) return q[1];
    try { var v = localStorage.getItem('matika-lang'); return (v === 'en' || v === 'my' || v === 'zh' || v === 'zh-Hant') ? v : 'si'; } catch (e) { return 'si'; }
  }
  function rend(si, pa) {     // වත්මන් භාෂාවේ පාඨය
    var l = curLang();
    if (l === 'si' || pa == null) return si;
    if (l === 'my' && window.PaliScript) return PaliScript.toMyanmar(pa);
    return pa;
  }
  function num(n) { return (curLang() === 'my' && window.PaliScript) ? PaliScript.digits(n) : String(n); }
  function tt(si, pa) {   // attribute string for a bilingual element
    if (pa == null) pa = si;
    return ' class="ct-t" data-no-i18n data-si="' + esc(si) + '" data-pa="' + esc(pa) + '"';
  }
  function tv(si, pa) { return rend(si, pa); }

  // කාණ්ඩ 7: එක් එක් කාණ්ඩයට වෙන්වූ වර්ණය (.ct-k0 … .ct-k6) සහ අයිකනය
  var ICON = ['fa-fire', 'fa-link-slash', 'fa-seedling', 'fa-gem', 'fa-cloud', 'fa-dharmachakra', 'fa-award'], PARTS = [];
  T.forEach(function (g) { g.parts.forEach(function (p) { PARTS.push({ p: p, k: PARTS.length }); }); });
  function range(p) {
    var a = p.subs[0].rows[0].n, l = p.subs[p.subs.length - 1].rows, b = l[l.length - 1].n;
    return '<span class="ct-prange" data-no-i18n><span class="ct-d" data-d="' + a + '">' + num(a) + '</span> – <span class="ct-d" data-d="' + b + '">' + num(b) + '</span></span>';
  }

  // ---------- සැකිල්ල ----------
  var h = '<div class="ct-hint" role="note"><i class="fa-solid fa-hand-pointer" aria-hidden="true"></i><span><strong>ඕනෑම සිතක් එබූ විට</strong> එම සිතේ විස්තරය (භූමිය, ජාතිය, වේදනාව, හේතු, චෛතසික ආදිය) පැත්තෙන් විවෘත වේ.</span></div>';
  h += '<div class="ct-tools">';
  // කාණ්ඩ 7 ම වෙත කෙලින්ම (එක් එක් කාණ්ඩයේ වර්ණයෙන්)
  h += '<div class="ct-jump" role="group" aria-label="කොටසට යන්න">' + PARTS.map(function (x) {
    var t = x.p.title + ' ' + x.p.count, r = x.p.p + ' ' + x.p.count;
    return '<a href="#ct-p' + x.k + '" class="ca-opt ct-k' + x.k + '"><i aria-hidden="true"></i><span class="ct-t" data-no-i18n data-si="' + esc(t) + '" data-pa="' + esc(r) + '">' + tv(t, r) + '</span></a>'; }).join('') + '</div>';
  h += '<label class="ca-search ct-search"><span class="sr-only">සිතක් හෝ අංකයක් සොයන්න</span><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input id="ct-q" type="search" placeholder="සොයන්න: අංකය (උදා: 57) හෝ නම" autocomplete="off"></label>';
  h += FILTERS.map(function (f) {
    return '<div class="ct-frow"><span class="ct-flabel">' + f.name + '</span>' + f.opts.map(function (o) {
      return '<button type="button" class="ca-opt ct-f" data-f="' + f.key + '" data-v="' + esc(o[0]) + '" aria-pressed="false">' + o[1] + '</button>'; }).join('') + '</div>';
  }).join('');
  h += '<div class="ct-status" aria-live="polite"><span id="ct-count"></span><button type="button" id="ct-clear" class="ca-clear" hidden>පෙරහන් ඉවත් කරන්න</button></div>';
  h += '</div>';

  T.forEach(function (g, gi) {
    h += '<section class="ct-group" id="ct-g' + gi + '"><h3 class="ct-gtitle" data-no-i18n><span' + tt(g.title, g.p) + '>' + tv(g.title, g.p) + '</span> <span class="ct-d" data-d="' + g.count + '">' + num(g.count) + '</span>' +
      (g.note ? ' <small' + tt('(' + g.note + ')', '(' + g.pnote + ')') + '>' + tv('(' + g.note + ')', '(' + g.pnote + ')') + '</small>' : '') + '</h3>';
    g.parts.forEach(function (p) {
      var k = PARTS.filter(function (x) { return x.p === p; })[0].k;
      h += '<div class="ct-part ct-k' + k + '" id="ct-p' + k + '"><div class="ct-phead"><span class="ct-pic" aria-hidden="true"><i class="fa-solid ' + ICON[k] + '"></i></span>' +
        '<h4 class="ct-ptitle" data-no-i18n><span' + tt(p.title, p.p) + '>' + tv(p.title, p.p) + '</span> <span class="ct-d ct-pcount" data-d="' + p.count + '">' + num(p.count) + '</span></h4>' + range(p) + '</div><div class="ct-pbody">';
      p.subs.forEach(function (s) {
        var cols = s.cols || [];
        h += '<div class="ct-sub"><div class="ct-shead"><span class="ct-sbar"><span class="ct-sname ct-t" data-no-i18n data-si="' + esc(s.name) + '" data-pa="' + esc(s.p) + '">' + tv(s.name, s.p) + '</span><span class="ct-scount ct-d" data-no-i18n data-d="' + s.rows.length + '">' + num(s.rows.length) + '</span></span>' +
          (cols.length ? '<span class="ct-chead" aria-hidden="true"><span class="ct-n ct-d ct-gap" data-d="' + s.rows[0].n + '">' + num(s.rows[0].n) + '</span><span class="ct-cols ct-c' + cols.length + '">' + cols.map(function (c, ci) { return '<span' + tt(c, s.pcols[ci]) + '>' + tv(c, s.pcols[ci]) + '</span>'; }).join('') + '</span><span class="ct-go ct-gap"><em>විස්තරය</em><b>›</b></span></span>' : '') + '</div>';
        s.rows.forEach(function (row) {
          var multi = row.c.length > 1;
          var cells = row.c.map(function (c, ci) { return '<span class="ct-cell ct-t ' + (CLS[c] || CLS[c.replace(/ සිත$/, '')] || 'ct-name') + '" data-no-i18n data-si="' + esc(c) + '" data-pa="' + esc(row.p[ci]) + '">' + tv(c, row.p[ci]) + '</span>'; }).join('');
          var inf = (window.CITTA_ATLAS && CITTA_ATLAS.info(row.n)) || {};
          var data = 'data-ved="' + (inf.ved || '') + '" data-jati="' + (inf.jati || '') + '" data-hetu="' + (inf.hetu != null ? inf.hetu : '') + '" ' +
            'data-n="' + row.n + '" data-txt="' + esc(row.c.join(' ') + ' ' + s.name + ' ' + p.title + ' ' + g.title + ' ' + row.p.join(' ') + ' ' + s.p + ' ' + p.p + ' ' + g.p + (window.PaliScript ? ' ' + PaliScript.toMyanmar(row.p.join(' ')) : '')) + '"' +
            (row.jh != null ? ' data-j="' + JH[row.jh] + 'ජ්ඣාන"' : '');
          h += '<button type="button" class="ct-row' + (row.jh != null ? ' ct-jh' + row.jh : '') + '" ' + data + ' title="සිත ' + row.n + ' හි විස්තරය බලන්න" aria-haspopup="dialog">' +
            '<span class="ct-n ct-d" data-d="' + row.n + '">' + num(row.n) + '</span><span class="ct-cells' + (multi ? ' ct-c' + row.c.length : '') + '">' + cells + '</span>' +
            '<span class="ct-go" aria-hidden="true"><em>විස්තරය</em><b>›</b></span></button>';
        });
        h += '</div>';
      });
      h += '</div></div>';
    });
    h += '</section>';
  });
  h += '<p class="ct-empty" hidden>ගැළපෙන සිතක් නැත. පෙරහන් ඉවත් කර නැවත බලන්න.</p>';
  if (window.CITTA121_TABLE_FIXES) {
    h += '<details class="ca-acc ct-src"><summary><span>මූලාශ්‍රය සහ නිවැරදි කළ මුද්‍රණ දෝෂ</span></summary><div class="ca-acc__body"><p>මෙම වගුව "සිත් 121" PDF වගුවේ පාඨය සහ අංක එලෙසම පෙන්වයි. නිවැරදි කළේ පහත මුද්‍රණ දෝෂ පමණි:</p><ul>' +
      CITTA121_TABLE_FIXES.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div></details>';
  }
  box.innerHTML = h;

  // ---------- පෙරහන් ----------
  var rows = Array.prototype.slice.call(box.querySelectorAll('.ct-row'));
  function norm(s) { return String(s || '').replace(/‍/g, '').toLowerCase(); }
  function qnorm(s) { return window.PaliScript ? PaliScript.undigits(s) : s; }
  function apply() {
    var q = norm(qnorm(state.q).trim()), shown = 0, active = !!q;
    FILTERS.forEach(function (f) { if (state[f.key]) active = true; });
    rows.forEach(function (r) {
      var t = r.getAttribute('data-txt'), ok = true;
      FILTERS.forEach(function (f) {
        var v = state[f.key]; if (!v || !ok) return;
        if (f.mode === 'a') ok = r.getAttribute('data-' + f.key) === v;
        else if (f.mode === 'j') ok = r.getAttribute('data-j') === v;
        else ok = t.indexOf(v) >= 0;
      });
      if (q) { if (/^\d+$/.test(q)) ok = ok && r.getAttribute('data-n') === q; else ok = ok && norm(t).indexOf(q) >= 0; }
      r.hidden = !ok; if (ok) shown++;
    });
    ['.ct-sub', '.ct-part', '.ct-group'].forEach(function (sel) {
      box.querySelectorAll(sel).forEach(function (el) { el.hidden = !el.querySelector('.ct-row:not([hidden])'); });
    });
    document.getElementById('ct-count').textContent = active ? 'ගැළපෙන සිත් ' + shown : 'සිත් 121';
    document.getElementById('ct-clear').hidden = !active;
    box.querySelector('.ct-empty').hidden = shown > 0;
  }
  box.querySelectorAll('.ct-f').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-f'), v = b.getAttribute('data-v');
      state[k] = state[k] === v ? null : v;
      box.querySelectorAll('.ct-f[data-f="' + k + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === state[k])); });
      apply();
    });
  });
  document.getElementById('ct-q').addEventListener('input', function (e) { state.q = e.target.value; apply(); });
  document.getElementById('ct-clear').addEventListener('click', function () {
    state = { q: '' };
    document.getElementById('ct-q').value = '';
    box.querySelectorAll('.ct-f').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    apply();
  });
  box.querySelectorAll('.ct-jump a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href')); if (!t) return;
      e.preventDefault();
      var y = t.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--m-header-h')) || 64) - ((document.querySelector('.ca-secbar') || {}).offsetHeight || 0) - 10;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  // ---------- පේළිය → සිතේ විස්තරය ----------
  box.addEventListener('click', function (e) {
    var r = e.target.closest('.ct-row'); if (!r || !window.CITTA_ATLAS) return;
    window.CITTA_ATLAS.open(+r.getAttribute('data-n'));
  });
  // ---------- භාෂා මාරුව: සිංහල ⇄ පාලි (රෝමන්) ----------
  function syncLang() {
    box.querySelectorAll('.ct-t').forEach(function (el) { el.textContent = rend(el.getAttribute('data-si'), el.getAttribute('data-pa')); });
    box.querySelectorAll('.ct-d').forEach(function (el) { el.textContent = num(el.getAttribute('data-d')); });
  }
  document.addEventListener('mx-lang-change', syncLang);
  syncLang();
  apply();
})();
