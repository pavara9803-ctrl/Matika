/* ============================================================
   pm-toc.js — සතර පරමාර්ථ (සිත් / චෛතසික / රූප / නිබ්බාන): පරිගණක තිරයේ දිගු පටුන (ගසක ආකෘතියෙන්)
   • පරමාර්ථයේ කොටස් සියල්ල (ඉහළ කොටස් තීරුව) + විවෘත කොටසේ අනු කොටස් (මාතෘකා, පාඩම්, වීථි, රාශි …)
   • පෙන්වන්නේ matika-ui.js (window.MX_TOC_ITEMS); පේළියක් එබූ විට වසා ඇති කොටසක් වුවද විවෘත වේ.
   ලේබල පිටුවේ දැනට පෙනෙන පාඨයෙන්ම (එබැවින් භාෂාව අනුව වෙනස් වේ).
   ============================================================ */
(function () {
  'use strict';
  var slot = document.getElementById('pm-view'); if (!slot) return;
  function all(s, c) { return Array.prototype.slice.call(c.querySelectorAll(s)); }
  function text(e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  // ගණන වෙනම අංගයක ඇති නම් (…<span>13</span>) අතර ඉඩක් තබයි
  function label(e) {
    return Array.prototype.map.call(e.childNodes, function (n) { return n.nodeType === 8 ? '' : n.textContent; }).join(' ').replace(/\s+/g, ' ').trim();
  }

  // ---------- වසා ඇති කොටස් විවෘත කිරීම ----------
  var FOLDS = [
    { box: 'details', shut: function (b) { return !b.open; }, open: function (b) { b.open = true; } },
    { box: '#rupa-deta-content > div', shut: function (b) { return b.children[1].classList.contains('hidden'); }, open: function (b) { b.querySelector('button').click(); } },
    { box: '.lesson-card', shut: function (b) { var c = b.querySelector('.accordion-content'); return c && !c.classList.contains('open'); }, open: function (b) { b.querySelector('button').click(); } }
  ];
  function reveal(el) {
    FOLDS.forEach(function (f) { var b = el.closest(f.box); if (b && f.shut(b)) f.open(b); });
    var full = el.closest('.rd-full');                                  // රූප පාඩම්: “සම්පූර්ණ” ටැබය
    if (full && full.classList.contains('hidden')) { var tab = full.parentNode.querySelector('.rd-tab'); if (tab) tab.click(); }
  }

  // ---------- සාමාන්‍ය කොටසක අනු කොටස් ----------
  var FOLD = 'details.ca-acc, details.les, #rupa-deta-content > div, .lesson-card';
  var SEL = FOLD + ', h2:not(.sr-only), h3, h4, h5.rd-h, .section-title, .ca-sub, .ca-namecard, #niyata-aniyata-cards > div, .tracking-wider.font-bold';
  function parts(sec, add) {
    var intro = sec.id === 'sec-intro', head = false, seen = {};       // head = මේ වන විට 3 වන මට්ටමේ මාතෘකාවක් ඇත
    all(SEL, sec).forEach(function (e) {
      if (e.closest('table, figure, dialog, .ctr')) return;
      var fold = e.matches(FOLD), box = !fold && e.closest(FOLD), lvl = 3, t = '', go = null;
      if (e.matches('.tracking-wider')) { if (!intro) return; t = text(e); }
      else if (fold) {
        t = text(e.matches('.les') ? e.querySelector('.les-t') : e.matches('details') ? e.querySelector('summary') : e.querySelector('h4') || e.querySelector('button'));
        if (e.matches('.lesson-card') && head) lvl = 4;
      } else if (box) {
        if (box.matches('.lesson-card') || e.closest('summary, button')) return;      // පාඩමේ නම දැනටමත් ගෙන ඇත
        if (e.closest('[id^="rupa-deta-sum-"]')) return;
        lvl = 4; t = text(e);
      } else if (e.matches('.ca-sub')) { lvl = 4; t = label(e.querySelector('.ca-sub__name')); }
      else if (e.matches('.ca-namecard')) {
        lvl = head ? 4 : 3; t = text(e.querySelector('span'));
        go = function (scroll) { scroll(e); e.click(); };                             // කාඩ්පතේ විස්තර පත්‍රය
      } else if (e.matches('#niyata-aniyata-cards > div')) t = text(e.querySelector('.badge'));
      else if (e.matches('h4') && head) { lvl = 4; t = text(e); }
      else t = label(e);
      if (t.length < 2 || seen[lvl + t + (box ? all(FOLD, sec).indexOf(box) : '')]) return;
      seen[lvl + t + (box ? all(FOLD, sec).indexOf(box) : '')] = true;
      if (lvl === 3) head = true;
      if (e.matches('.ct-ptitle')) e = e.closest('.ct-part');                          // හිස ඉහළ ඇලී (sticky) තිබිය හැකි නිසා කාණ්ඩයේ මුල
      add(lvl, t, e, go || function (scroll) { reveal(e); scroll(e); });
    });
  }

  // ---------- සිත්: වර්ගීකරණ රුක් සටහන ----------
  function tree(sec, add) {
    var view = sec.querySelector('.ctr-view');
    all('.ctr-ms button', sec).forEach(function (b) {
      var on = b.getAttribute('aria-pressed') === 'true';
      add(3, text(b), on ? view : null, function (scroll) { b.click(); scroll(view); });
      if (on) all('.ctr-root > li > ul > li', sec).forEach(function (li) {
        var n = li.querySelector('.ctr-b'); add(4, label(n), li, function (scroll) { scroll(li); });
      });
    });
    all('.ca-namecard', sec).forEach(function (c) { add(3, text(c.querySelector('span')), c, function (scroll) { scroll(c); c.click(); }); });
  }

  // ---------- සිත්: චිත්තවීථි ----------
  function vithi(sec, add) {
    var charts = sec.querySelector('#vt-charts'), link = sec.querySelector('.vt-charts-link'), groups = all('.vt-toc > .vt-tg', sec);
    add(3, text(link.querySelector('.vt-tg__t')), charts.hidden ? null : charts, function () { if (charts.hidden) link.click(); });
    groups.slice(1).forEach(function (g) {
      function box() { return all('.vch-g', charts).filter(function (d) { return text(d.querySelector('.vt-tg__t')) === text(g.querySelector('.vt-tg__t')); })[0]; }
      add(4, text(g.querySelector('.vt-tg__t')), charts.hidden ? null : box(), function (scroll) {
        if (charts.hidden) link.click();
        setTimeout(function () { var d = box() || charts; if (d.open === false) d.open = true; scroll(d); }, 0);
      });
    });
    groups.forEach(function (g) {
      var pill = sec.querySelector('.vt-jump [data-g="' + g.id.slice(3) + '"]');
      add(3, text(g.querySelector('.vt-tg__t')), g, function (scroll) {
        if (pill.getAttribute('aria-pressed') !== 'true' || !g.getClientRects().length) pill.click();
        g.open = true; scroll(g);
      });
      all('.vt-tl', g).forEach(function (a) {
        var card = document.getElementById(a.hash.slice(1));
        add(4, text(a.querySelector('.vt-tl__t')), card && card.classList.contains('is-on') ? card : null, function () { a.click(); });
      });
    });
  }

  function items() {
    var v = slot.querySelector('.pm-view'), nav = v && v.querySelector('.ca-secnav'), h1 = v && v.querySelector('h1');
    if (!nav || !h1) return null;
    var out = [], tabs = all('button[data-sec]', nav);
    function add(lvl, t, el, go) { out.push({ lvl: lvl, label: t, sub: '', el: el, go: go }); return out[out.length - 1]; }
    add(1, text(h1), h1, function (scroll) { scroll(h1); });
    tabs.forEach(function (b) {
      var sec = v.querySelector('#sec-' + b.dataset.sec), on = b.getAttribute('aria-selected') === 'true'; if (!sec) return;
      var it = add(2, text(b), on ? sec : null, function (scroll) { if (!on || b.dataset.sec === 'vithi') b.click(); scroll(sec); });
      if (!on) { it.more = true; return; }
      it.on = true;
      if (b.dataset.sec === 'cards') tree(sec, add); else if (b.dataset.sec === 'vithi') vithi(sec, add); else parts(sec, add);
    });
    return out;
  }
  window.MX_TOC_ITEMS = items;
})();
