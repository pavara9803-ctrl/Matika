/* ============================================================
   paramattha.js — සතර පරමාර්ථ: එකම පිටුවේ කොටස් 5 අතර මාරුව (paramattha/index.html)
   • ලිපිනය: index.html (හැඳින්වීම) | ?v=citta | ?v=caitasika | ?v=rupa | ?v=nibbana  (+ #sec-…, #c5, #r3, #sit=…)
   • සෑම කොටසක්ම <template id="pmv-…"> එකකය. තේරූ කොටස #pm-view තුළට එක් කරයි; ඉවත් වන කොටස
     (තේරීම්, විවෘත පාඩම් ආදී තත්ත්වය සමඟම) මතකයේ රැඳේ. එබැවින් කොටස් අතර සමාන id / CSS ගැටෙන්නේ නැත.
   • කොටසේ දත්ත සහ ස්ක්‍රිප්ට් පූරණය වන්නේ එය මුලින්ම විවෘත කළ විට පමණි.
   • Back / Forward බොත්තම් කොටස් අතර ද ක්‍රියා කරයි.
   ============================================================ */
(function () {
  'use strict';
  var SCRIPT = document.currentScript && document.currentScript.src;
  var ROOT = SCRIPT ? SCRIPT.replace(/assets\/js\/pages\/paramattha\.js(\?.*)?$/, '') : '../';
  var D = 'data/paramattha/', J = 'assets/js/pages/';
  var VIEWS = {
    home:      { crumb: 'සතර පරමාර්ථ', title: 'සතර පරමාර්ථ - අභිධර්ම මාතිකා', js: [] },
    citta:     { crumb: 'චිත්ත පරමාර්ථය', title: 'අභිධර්ම චිත්ත විභාගය - අභිධර්ම මාතිකා',
                 js: [D + 'citta-data.js', J + 'citta-atlas.js', J + 'citta-tree.js', 'assets/js/pali-script.js', D + 'citta121-table.js', J + 'citta121-table.js', J + 'citta-vithi-charts.js', J + 'citta-vithi.js'] },
    caitasika: { crumb: 'චෛතසික පරමාර්ථය', title: 'චෛතසික හා සම්ප්‍රයෝග සංග්‍රහනය - අභිධර්ම මාතිකා',
                 js: [D + 'caitasika-data.js', J + 'caitasika.js', J + 'samprayoga.js', J + 'caitasika-atlas.js'] },
    rupa:      { crumb: 'රූප පරමාර්ථය', title: 'අභිධර්ම රූප විභාගය (Rupa Vibhagaya App)',
                 js: [D + 'rupa-data.js', D + 'rupa-deta-full.js', D + 'rupa-deta.js', J + 'rupa-atlas.js'] },
    nibbana:   { crumb: 'නිබ්බාන පරමාර්ථය', title: 'නිබ්බාන පරමාර්ථය - අභිධර්ම මාතිකා',
                 js: [J + 'nibbana.js'], init: initNibbana }
  };

  var slot = document.getElementById('pm-view');
  var made = {};          // නම → { el, css, y }
  var cur = null;
  if (!slot) return;

  function initNibbana() {
    var go = window.PMAtlas && PMAtlas.sections();
    if (!go) return;
    Array.prototype.forEach.call(slot.querySelectorAll('.nb-node[data-go]'), function (b) {
      b.addEventListener('click', function () { go(b.dataset.go, true); });
    });
  }

  function viewOf(search) {
    var v = new URLSearchParams(search).get('v');
    return v && v !== 'home' && Object.prototype.hasOwnProperty.call(VIEWS, v) ? v : 'home';
  }

  // ---------- කොටස සෑදීම (පළමු වරට) ----------
  function make(v) {
    var frag = document.getElementById('pmv-' + v).content.cloneNode(true);
    var css = frag.querySelector('style');
    css.parentNode.removeChild(css);
    var el = document.createElement('div');
    el.className = 'pm-view'; el.setAttribute('data-view', v);
    el.appendChild(frag);
    sectionPager(el);
    return (made[v] = { el: el, css: css, y: 0 });
  }

  // ---------- පෙර / ඊළඟ: පරමාර්ථයේ කොටස් පිළිවෙළින්; පළමු / අවසාන කොටසෙන් පමණක් පෙර / ඊළඟ පරමාර්ථයට ----------
  function sectionPager(el) {
    var nav = el.querySelector('.ca-secnav'), box = el.querySelector('.pm-next'); if (!nav || !box) return;
    var tabs = Array.prototype.slice.call(nav.querySelectorAll('button[data-sec]'));
    var names = tabs.map(function (b) { return b.textContent.trim(); });          // මුල් සිංහල නම්; පරිවර්තනය i18n මගින්
    var ends = { '-1': box.children[0], '1': box.children[1] };
    var vp = el.querySelector('.vt-pager'), sig = '';

    function button(i, d) {
      var b = document.createElement('button'), dir = document.createElement('span'), nm = document.createElement('span');
      b.type = 'button'; b.className = 'mx-pager__btn mx-pager__btn--' + (d < 0 ? 'prev' : 'next');
      dir.className = 'mx-pager__dir'; dir.textContent = d < 0 ? '← පෙර කොටස' : 'ඊළඟ කොටස →';
      nm.className = 'mx-pager__name'; nm.textContent = names[i];
      b.appendChild(dir); b.appendChild(nm);
      b.addEventListener('click', function () {
        tabs[i].click();
        var sec = el.querySelector('#sec-' + tabs[i].dataset.sec);
        if (sec) { sec.tabIndex = -1; sec.style.outline = 'none'; sec.focus({ preventScroll: true }); }
      });
      return b;
    }
    // වීථියක් විවෘතව ඇති විට එහිම පෙර / ඊළඟ බොත්තම් ඇති දිශාවට මෙතැන බොත්තමක් අනවශ්‍යය
    function inner(k, d) {
      if (k !== 'vithi' || !vp || vp.hidden) return false;
      return !vp.querySelector('[data-step="' + d + '"]').disabled;
    }
    function paint() {
      var i = tabs.findIndex(function (b) { return b.getAttribute('aria-selected') === 'true'; }); if (i < 0) return;
      var k = tabs[i].dataset.sec, hide = [-1, 1].map(function (d) { return inner(k, d); }), now = i + '|' + hide;
      if (now === sig) return;
      sig = now;
      box.textContent = '';
      [-1, 1].forEach(function (d, n) {
        var x = tabs[i + d] ? button(i + d, d) : ends[d];
        x.style.visibility = hide[n] || x.tagName === 'SPAN' ? 'hidden' : '';
        box.appendChild(x);
      });
      box.hidden = hide[0] && hide[1];
      // ලිපිනයේ #sec-… පෙර කොටසේ නම්, නැවත පූරණයේදී වත්මන් කොටසම පෙනීමට
      if (el.isConnected && /^#sec-/.test(location.hash) && location.hash !== '#sec-' + k) {
        try { history.replaceState(history.state, '', location.pathname + location.search + '#sec-' + k); } catch (e) {}
      }
    }
    var mo = new MutationObserver(paint);
    mo.observe(nav, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    if (vp) mo.observe(vp, { attributes: true, subtree: true, attributeFilter: ['hidden', 'disabled'] });
  }

  function place(v) {
    var m = made[v] || make(v), old = cur && made[cur];
    if (old) {
      if (window.MX_I18N && MX_I18N.detach) MX_I18N.detach(old.el); else slot.removeChild(old.el);
      old.css.parentNode.removeChild(old.css);
    }
    cur = v; window.PM_VIEW = v;
    // කොටසේ CSS: පොදු CSS ගොනුවලට පෙර (පෙර තිබූ අනුපිළිවෙලම)
    var anchor = document.getElementById('pm-css-anchor');
    anchor.parentNode.insertBefore(m.css, anchor);
    slot.appendChild(m.el);
    chrome(v);
  }

  // ---------- මාවත (breadcrumb), පටුන සහ මාතෘකාව ----------
  function chrome(v) {
    Array.prototype.forEach.call(document.querySelectorAll('.pm-sw__a'), function (a) {
      var on = viewOf(a.search) === v;
      a.classList.toggle('is-cur', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    ['pm-crumb-up', 'pm-crumb-sep'].forEach(function (id) { document.getElementById(id).style.display = v === 'home' ? 'none' : ''; });
    document.getElementById('pm-crumb-cur').textContent = VIEWS[v].crumb;
    if (window.MX_I18N && MX_I18N.setTitle) MX_I18N.setTitle(VIEWS[v].title); else document.title = VIEWS[v].title;
  }

  function fireHash() { document.dispatchEvent(new CustomEvent('pm-hash')); }

  // ---------- කොටසක් පෙන්වීම (පිටුව නැවත පූරණය නොකර) ----------
  function show(v, y) {
    if (v === cur) { if (location.hash) fireHash(); return; }
    if (cur) made[cur].y = window.pageYOffset;
    var first = !made[v], el;
    place(v);
    el = made[v].el;
    window.scrollTo(0, y === 'keep' ? made[v].y : 0);
    if (!first) { if (y !== 'keep' && location.hash) fireHash(); return; }
    var list = VIEWS[v].js, left = list.length;
    if (window.MX_TOC) window.MX_TOC(el.querySelector('.ca-secbar .ca-secnav'), 'ca-secnav', true);
    if (!left) return;
    el.style.visibility = 'hidden';                  // දත්ත පිරවෙන තුරු අඩක් සෑදුණු කොටසක් නොපෙන්වයි
    var t = setTimeout(function () { el.style.visibility = ''; }, 2500);
    list.forEach(function (src) {
      var s = document.createElement('script');
      s.src = ROOT + src; s.async = false;           // ලැයිස්තුවේ අනුපිළිවෙළින්ම ක්‍රියාත්මක වේ
      s.onload = s.onerror = function () {
        if (--left) return;
        if (VIEWS[v].init && cur === v) VIEWS[v].init();
        clearTimeout(t); el.style.visibility = '';
      };
      document.body.appendChild(s);
    });
  }

  // කොටසේ විවෘත විස්තර පත්‍රයක් (dialog) ඇත්නම් එය වැසී අවසන් වූ පසු ඉදිරියට
  function afterDialog(fn) {
    var d = slot.querySelector('dialog[open]');
    if (!d || !d.close) { fn(); return; }
    d.addEventListener('close', function () { setTimeout(fn, 0); }, { once: true });
    d.close();
  }

  function go(a) {
    var search = a.search, hash = a.hash;
    afterDialog(function () {
      var n = window.MxBack && MxBack.leave ? MxBack.leave() : 0;
      if (window.closeHomeTree) window.closeHomeTree();
      var menu = document.getElementById('custom-menu'); if (menu) menu.classList.add('hidden');
      var url = location.pathname + search + hash, v = viewOf(search);
      if (v === cur && !hash) { window.scrollTo(0, 0); return; }
      history[n || v === cur ? 'replaceState' : 'pushState'](null, '', url);
      show(v);
    });
  }

  function norm(p) { return p.replace(/index\.html$/, ''); }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.origin !== location.origin || norm(a.pathname) !== norm(location.pathname)) return;
    if (a.getAttribute('href').charAt(0) === '#' || a.classList.contains('sr-item')) return;   // සෙවුම් ප්‍රතිඵල: home-search.js
    e.preventDefault();
    go(a);
  }, true);

  window.addEventListener('popstate', function () {
    var v = viewOf(location.search);
    if (v === cur) return;
    var d = slot.querySelector('dialog[open]'); if (d && d.close) d.close();
    show(v, 'keep');
  });

  // ---------- ආරම්භය: ලිපිනයේ කොටස පිටුව පෙන්වීමට පෙර ----------
  var v0 = viewOf(location.search);
  place(v0);
  VIEWS[v0].js.forEach(function (src) { document.write('<script src="' + ROOT + src + '"><\/script>'); });
  if (VIEWS[v0].init) document.addEventListener('DOMContentLoaded', VIEWS[v0].init);
})();
