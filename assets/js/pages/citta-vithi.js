/* ============================================================
   citta-vithi.js — චිත්තවීථි පටුන (paramattha/index.html?v=citta#sec-vithi)
   • මුලින් පෙනෙන්නේ පටුන පමණි; මාතෘකාවක් එබූ විට ඒ මාතෘකාව පමණක් පෙන්වයි
   • A–F බොත්තම්: පටුනේ ඒ කාණ්ඩය පමණක් (නැවත එබූ විට සියල්ල)
   • “වීථි සටහන්” (#vt-charts): සටහන් පමණක් — citta-vithi-charts.js
   • ලිපිනය: #vt-b (කාණ්ඩය) | #vt-b3 (මාතෘකාව) | #vt-b3-1 (උප මාතෘකාව)
   ============================================================ */
(function () {
  'use strict';
  /* ---------- වීථි සටහන් සහ වගු ----------
     වීථි සටහන් (.vg-t): මුල් වගුව වෙනුවට ඕනෑම තිරයකට ගැළපෙන සටහන (citta-vithi-charts.js — “වීථි සටහන්” කොටසේ ආකාරයම).
     තීරු 4ක පෙළ වගු: 1024px ට අඩු තිරවල පේළියකට කාඩ්පතක්.
     දත්ත ගන්නේ template එකේ මුල් සිංහල වගුවෙන්ම (පරිවර්තනය i18n මගින්). */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function kind(c) { var m = /(?:^| )vg-(\w+)/.exec(c.className); return m ? m[1] : 'bh'; }
  function columns(tr) {
    var o = [];
    Array.prototype.forEach.call(tr.cells, function (c) { for (var i = 0; i < c.colSpan; i++) o.push(i ? null : c); });
    return o;
  }
  // අනුයාත එකම සිත් එක් කොටසකට: { k, ab, name, n: [චිත්තක්ෂණ අංක], w: තීරු ගණන }
  function segments(cells, nums, from, names) {
    var out = [], last = null;
    for (var i = from; i < cells.length; i++) {
      var c = cells[i]; if (!c) { if (last) last.w++; continue; }
      var ab = c.textContent.trim(), k = kind(c), no = nums[i] ? nums[i].textContent.trim() : '';
      if (!ab) { last = { k: 'none', w: 1, n: [] }; out.push(last); continue; }
      if (last && last.k === k && last.ab === ab && k !== 'sp') { last.w++; last.n.push(no); continue; }
      last = { k: k, ab: ab, name: names[ab] || '', n: [no], w: 1 }; out.push(last);
    }
    return out;
  }
  function bar(segs) {
    var b = el('div', 'vgm-bar'); b.setAttribute('aria-hidden', 'true');
    segs.forEach(function (s) {
      var x = el('span', 'k-' + s.k); x.style.flexGrow = s.w;
      if (s.k === 'sp') x.textContent = '…';
      else if (s.k !== 'none') { x.appendChild(el('span', '', s.ab)); if (s.w > 2) x.appendChild(el('small', '', '×' + s.w)); }
      b.appendChild(x);
    });
    return b;
  }
  // තීරු 4ක පෙළ වගු: පේළියකට කාඩ්පතක්
  function cards(table) {
    var rows = Array.prototype.slice.call(table.rows), heads = Array.prototype.slice.call(rows[0].cells), box = el('div', 'vgm-cards');
    rows.slice(1).forEach(function (tr) {
      var dl = el('dl');
      Array.prototype.forEach.call(tr.cells, function (c, i) {
        var r = el('div'); r.appendChild(el('dt', '', heads[i].textContent.trim()));
        var dd = el('dd'); dd.innerHTML = c.innerHTML; r.appendChild(dd); dl.appendChild(r);
      });
      box.appendChild(dl);
    });
    return box;
  }
  // මුල් සිංහල පිටපත (template) සහ සංකේතවල නම්
  function source() { var tpl = document.getElementById('pmv-citta'); return tpl && tpl.content && tpl.content.querySelector('#sec-vithi'); }
  function symbols(src) {
    var names = {};
    Array.prototype.forEach.call(src.querySelectorAll('.vg-leg tr'), function (tr) { names[tr.cells[0].textContent.trim()] = tr.cells[1].textContent.trim(); });
    names['ච'] = 'චක්ඛුවිඤ්ඤාණ';
    return names;
  }
  window.VT_KIT = { el: el, kind: kind, columns: columns, segments: segments, bar: bar, source: source, symbols: symbols };

  function redraw(sec) {
    var src = source(); if (!src) return;
    var q = 'table.vg-t, table.vt-tbl', a = sec.querySelectorAll(q), b = src.querySelectorAll(q), names = symbols(src);
    if (a.length !== b.length) return;
    Array.prototype.forEach.call(b, function (t, i) {
      var made = null;
      if (t.classList.contains('vt-rvt')) return;
      if (t.classList.contains('vg-t')) { if (window.VT_CHARTS) window.VT_CHARTS.replace(a[i], t, names); return; }
      if (t.rows[0].cells.length >= 4) made = cards(t);
      if (!made) return;
      var w = a[i].parentNode; w.classList.add('has-vgm'); w.parentNode.insertBefore(made, w.nextSibling);
    });
  }

  function init() {
    var sec = document.getElementById('sec-vithi'); if (!sec) return;
    var $ = function (s) { return sec.querySelector(s); };
    var $$ = function (s) { return Array.prototype.slice.call(sec.querySelectorAll(s)); };
    var toc = $('#vt-toc'), bar = $('.vt-bar'), pager = $('.vt-pager'), jump = $$('.vt-jump button');
    var links = $$('.vt-tl'), groups = $$('.vt-tg'), cur = null, group = null, backY = 0;
    var ids = links.map(function (a) { return a.hash.slice(1); });
    // පෙර/ඊළඟ බොත්තම්වල නම්: මුල් සිංහල පාඨය යොදා, පරිවර්තනය i18n මගින්
    var names = links.map(function (a) { return a.querySelector('.vt-tl__t'); });

    redraw(sec);

    // ---------- “වීථි සටහන්” ----------
    var charts = $('#vt-charts'), inCharts = false, chartsY = 0, backLabel = $('.vt-back span');
    function closeTopic() {
      if (window.MxBack) window.MxBack.remove(back);
      cur = null; bar.hidden = true; pager.hidden = true;
      $$('.vt-card.is-on, .vt-grp.is-on').forEach(function (x) { x.classList.remove('is-on'); });
    }
    function showCharts(y) {
      if (cur) closeTopic();
      if (!charts.querySelector('.vch-g') && window.VT_CHARTS) window.VT_CHARTS.gallery(charts);
      if (y == null) Array.prototype.forEach.call(charts.querySelectorAll('.vch-g'), function (d) { d.open = false; });   // කාණ්ඩ එබූ විට පමණක් විවෘත වේ
      if (!inCharts && window.MxBack) window.MxBack.add(leaveCharts);
      inCharts = true; group = null;
      charts.hidden = false; toc.hidden = true;
      paintGroup(); url('vt-charts');
      if (y == null) toTop($('.vt-jump')); else to(y);
    }
    function leaveCharts() { toToc(); }
    $('.vt-charts-link').addEventListener('click', function () { showCharts(); });
    charts.addEventListener('click', function (e) {
      var a = e.target.closest('a.vch-go'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); chartsY = window.pageYOffset; open(a.hash.slice(1));
    });

    // පටුනේ කාණ්ඩ මුලින් වසා ඇත (HTML); එබූ විට පමණක් විවෘත වේ
    function shut() { groups.forEach(function (d) { d.open = false; }); }

    function url(h) { try { history.replaceState(history.state, '', location.pathname + location.search + '#' + h); } catch (e) {} }
    function offset() { var b = document.querySelector('.ca-secbar'); return (b ? b.offsetHeight : 0) + (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--m-header-h')) || 64) + 12; }
    function to(y) { window.scrollTo({ top: Math.max(0, y), behavior: 'instant' }); }
    function toTop(el) { to(el.getBoundingClientRect().top + window.pageYOffset - offset()); }

    function paintGroup() {
      jump.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.g === (inCharts ? 'charts' : group))); });
      if (cur || inCharts) return;
      groups.forEach(function (d) { d.hidden = !!group && d.id !== 'vt-' + group; if (group && !d.hidden) d.open = true; });
    }
    function setNames() {
      var i = ids.indexOf(cur);
      Array.prototype.forEach.call(pager.querySelectorAll('button'), function (b) {
        var n = names[i + (+b.dataset.step)];
        b.disabled = !n;
        b.querySelector('.mx-pager__name').textContent = n ? n.textContent : '';
      });
    }

    function open(id, sub, keep) {
      var card = document.getElementById(id); if (!card || ids.indexOf(id) < 0) return;
      var was = cur;
      if (!was) { backY = window.pageYOffset; if (window.MxBack) window.MxBack.add(back); }
      cur = id; group = card.dataset.g;
      $$('.vt-card, .vt-grp').forEach(function (x) { x.classList.toggle('is-on', x === card || (x.classList.contains('vt-grp') && x.dataset.g === group)); });
      charts.hidden = true; backLabel.textContent = inCharts ? 'වීථි සටහන්' : 'පටුනට';
      toc.hidden = true; bar.hidden = false; pager.hidden = false;
      $('.vt-pos').textContent = card.id.slice(3).toUpperCase() + ' · ' + (ids.indexOf(id) + 1) + ' / ' + ids.length;
      paintGroup(); setNames(); url(sub || id);
      if (keep) return;
      var t = sub && document.getElementById(sub);
      if (t) { var d = t.closest('details'); if (d) d.open = true; toTop(t); } else toTop($('.vt-jump'));
    }
    // පටුනට ආපසු (බොත්තම හෝ උපාංගයේ Back)
    function back() { if (inCharts) showCharts(chartsY); else toToc(null, true); }
    function toToc(g, restore) {
      var last = cur;
      if (inCharts) { inCharts = false; charts.hidden = true; if (window.MxBack) window.MxBack.remove(leaveCharts); }
      if (window.MxBack) window.MxBack.remove(back);
      cur = null; group = g;
      $$('.vt-card.is-on, .vt-grp.is-on').forEach(function (x) { x.classList.remove('is-on'); });
      toc.hidden = false; bar.hidden = true; pager.hidden = true;
      paintGroup();
      url(g ? 'vt-' + g : 'sec-vithi');
      if (!restore) { if (!g) shut(); toTop($('.vt-jump')); return; }
      var a = last && links[ids.indexOf(last)];
      if (a) a.closest('details').open = true;
      if (backY) to(backY); else toTop($('.vt-jump'));
      if (a) a.focus({ preventScroll: true });
    }

    toc.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#vt-"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var h = a.hash.slice(1), m = /^(vt-[a-f]\d+)(-\d+)?$/.exec(h);
      open(m[1], m[2] ? h : null);
    });
    jump.forEach(function (b) { b.addEventListener('click', function () {
      if (b.dataset.g === 'charts') { if (inCharts && !cur) toToc(); else showCharts(); return; }
      toToc(!cur && group === b.dataset.g ? null : b.dataset.g);
    }); });
    $('.vt-back').addEventListener('click', back);
    pager.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-step]'); if (!b) return;
      var id = ids[ids.indexOf(cur) + (+b.dataset.step)]; if (id) open(id);
    });
    // වෙනත් කොටසකට ගිය විට / “චිත්තවීථි” නැවත එබූ විට පටුනට
    var nav = document.getElementById('ca-secnav');
    if (nav) nav.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-sec]'); if (!b) return;
      if (!cur && !group && !inCharts) { shut(); return; }
      var y = window.pageYOffset; toToc(null, true); shut(); to(y);
      if (b.dataset.sec !== 'vithi') url('sec-' + b.dataset.sec);
    });
    document.addEventListener('mx-lang-change', function () { if (cur) setTimeout(setNames, 0); });

    // සෙවුමෙන් (home-search.js): පාඨය ඇති මාතෘකාව පෙන්වීම
    window.VT_REVEAL = function (el) {
      var c = el.closest('#sec-vithi .vt-card'), g = el.closest('#sec-vithi .vt-grp');
      if (c) open(c.id, null, true); else if (g) toToc(g.dataset.g);
    };

    function fromHash() {
      if (sec.isConnected && location.hash === '#vt-charts') {
        var vb = nav && nav.querySelector('[data-sec="vithi"]'); if (sec.hidden && vb) vb.click();
        showCharts(); return;
      }
      var m = sec.isConnected && /^#(vt-([a-f])(\d+)?)(-\d+)?$/.exec(location.hash); if (!m) return;
      var h = location.hash.slice(1), b = nav && nav.querySelector('[data-sec="vithi"]');
      if (sec.hidden && b) b.click();
      if (!m[3]) { toToc(m[2]); return; }
      if (!cur) url('sec-vithi');
      open(m[1], m[4] ? h : null);
    }
    fromHash();
    document.addEventListener('pm-hash', fromHash);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
