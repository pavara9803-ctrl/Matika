/* ============================================================
   matika.js — මාතිකා: එකම පිටුවේ කොටස් 4 අතර මාරුව (matika/index.html)
   • ලිපිනය: ?v=sabbattika (පෙරනිමි) | ?v=tika[&t=&p=&open=] | ?v=duka[&g=&d=&k=] | ?v=suttanta[&d=&p=]
   • සෑම කොටසක්ම <template id="mv-…"> එකකය. තේරූ කොටස #mv-view තුළට (එහි මාවත #mv-crumb තුළට) එක් කරයි;
     ඉවත් වන කොටස (විවෘත පදය ආදී තත්ත්වය සමඟම) මතකයේ රැඳේ.
   • දත්ත, ස්ක්‍රිප්ට් සහ පරිවර්තන ගොනු පූරණය වන්නේ එම කොටස මුලින්ම විවෘත කළ විට පමණි.
   • Back / Forward බොත්තම් කොටස් අතර ද ක්‍රියා කරයි (back-nav.js සමඟ).
   ============================================================ */
(function () {
  'use strict';
  var SCRIPT = document.currentScript && document.currentScript.src;
  var ROOT = SCRIPT ? SCRIPT.replace(/assets\/js\/pages\/matika\.js(\?.*)?$/, '') : '../';
  var J = 'assets/js/pages/', M = 'data/matika/';
  function files(dir, names) { return names.split(' ').map(function (n) { return M + dir + '/' + n + '.js'; }); }
  function has(k) { return new URLSearchParams(location.search).has(k); }

  /* js: දත්ත + යෙදුම; init: පළමු වරට; open: ලිපිනයේ පදයට / එය නැතිනම් ලැයිස්තුවට; relang: භාෂාව මාරු වූ විට */
  var VIEWS = {
    sabbattika: { title: 'සබ්බත්ථික මාතිකා', wide: true,
      js: [M + 'sabbatika-data.js', J + 'sabbattika-app.js'],
      init: function () { initSabbattika(); }, open: function () {}, relang: function () {} },
    tika: { title: 'තික මාතිකා',
      js: files('tika', 'tika-data 01-kusala-tika 02-vedana-tika 03-vipaka-tika 04-upadinnna-tika 05-sankilittha-tika 06-vitakka-tika 07-piti-tika ' +
        '08-dassana-tika 09-dassanahetu-tika 10-avayagami-tika 11-sekha-tika 12-paritta-tika 13-parittarammana-tika 14-hina-tika 15-micchatta-tika ' +
        '16-maggarammana-tika 17-uppanna-tika 18-atita-tika 19-atitarammana-tika 20-ajjhatta-tika 21-ajjhattarammana-tika 22-sanidassana-tika').concat(J + 'tika-app.js'),
      init: function () { initTikaApp(); },
      open: function () { if (has('t')) openTikaFromUrl(); else backToTikaList(); }, relang: function () { relangTika(); } },
    duka: { title: 'දුක මාතිකා',
      js: files('duka', 'gochhaka-01-hetu gochhaka-02-cullantara gochhaka-03-asava gochhaka-04-samyojana gochhaka-05-gantha gochhaka-06-ogha gochhaka-07-yoga ' +
        'gochhaka-08-nivarana gochhaka-09-paramasa gochhaka-10-mahantara gochhaka-11-upadana gochhaka-12-kilesa gochhaka-13-pitthi').concat(J + 'duka-app.js'),
      init: function () { initDukaApp(); },
      open: function () { if (has('g')) openDukaFromUrl(); else backToGochhakaList(); }, relang: function () { relangDuka(); } },
    suttanta: { title: 'සුත්තන්ත මාතිකා',
      js: files('suttanta', 'suttanta-data-1 suttanta-data-2 suttanta-data-3 suttanta-data-4').concat(J + 'suttanta-app.js'),
      init: function () { initSuttantaApp(); },
      open: function () { if (has('d')) openSuttantaFromUrl(); else backToSuttantaList(); }, relang: function () { relangSuttanta(); } }
  };

  var slot = document.getElementById('mv-view'), crumb = document.getElementById('mv-crumb');
  if (!slot || !crumb) return;
  var made = {};          // නම → { el, crumb, css, y, key, back, lang, ready }
  var cur = null, seq = 0, moving = false;

  function viewOf(search) {
    var v = new URLSearchParams(search).get('v');
    return v && Object.prototype.hasOwnProperty.call(VIEWS, v) ? v : 'sabbattika';
  }
  /* ලිපිනය සැසඳීමට: තාවකාලික පරාමිති (pp — පාළි ඡේදය, lang) නොසලකා */
  function keyOf(search) {
    var q = new URLSearchParams(search);
    q.delete('pp'); q.delete('lang');
    if (!q.has('v')) q.set('v', 'sabbattika');
    return q.toString();
  }
  function lang() { return window.MX_I18N ? MX_I18N.lang() : 'si'; }

  // ---------- කොටස සෑදීම (පළමු වරට) ----------
  function make(v) {
    var frag = document.getElementById('mv-' + v).content.cloneNode(true);
    var css = frag.querySelector('style'), bc = frag.querySelector('[data-crumb]');
    css.parentNode.removeChild(css); bc.parentNode.removeChild(bc);
    bc.style.display = 'contents';
    var el = document.createElement('div');
    el.className = 'mv-view' + (VIEWS[v].wide ? ' space-y-6' : ''); el.setAttribute('data-view', v);
    el.appendChild(frag);
    return (made[v] = { el: el, crumb: bc, css: css, y: 0 });
  }
  function remove(n) { if (window.MX_I18N) MX_I18N.detach(n); else n.parentNode.removeChild(n); }

  function place(v) {
    var m = made[v] || make(v), old = cur && made[cur];
    if (old) { remove(old.el); remove(old.crumb); old.css.parentNode.removeChild(old.css); }
    cur = v; window.MATIKA_VIEW = v;
    // කොටසේ CSS: පොදු CSS ගොනුවලට පෙර (පෙර තිබූ අනුපිළිවෙලම)
    var anchor = document.getElementById('mv-css-anchor');
    anchor.parentNode.insertBefore(m.css, anchor);
    crumb.appendChild(m.crumb);
    slot.appendChild(m.el);
    [crumb, document.querySelector('main')].forEach(function (e) {
      e.classList.toggle('max-w-4xl', !!VIEWS[v].wide); e.classList.toggle('max-w-3xl', !VIEWS[v].wide);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.mv-sw .pm-sw__a'), function (a) {
      var on = viewOf(a.search) === v;
      a.classList.toggle('is-cur', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    // “සුරැකි මාතිකා” (සැකසුම් මෙනුවේ): දැනට සිටින කොටසට අදාළ එක පමණි
    Array.prototype.forEach.call(document.querySelectorAll('[data-mv]'), function (b) { b.style.display = b.getAttribute('data-mv') === v ? '' : 'none'; });
    var h1 = document.getElementById('mv-h1'); if (h1) h1.textContent = VIEWS[v].title;
    var t = VIEWS[v].title + ' - අභිධර්ම මාතිකා';
    if (window.MX_I18N) MX_I18N.setTitle(t); else document.title = t;
    document.dispatchEvent(new CustomEvent('mx-view'));
  }

  // පළමු වරට: ස්ක්‍රිප්ට් පූරණය වූ පසු
  function start(v) {
    VIEWS[v].init();
    made[v].ready = true; made[v].lang = lang();
  }

  /* කොටසක් පෙන්වීම. mode: 'open' — ලිපිනයේ පදයට / ලැයිස්තුවට; 'keep' — පෙර තිබූ තත්ත්වයම (y = scroll ස්ථානයද) */
  function show(v, mode, y) {
    var my = ++seq;
    window.MATIKA_NEXT = v;                            // i18n-boot.js: මෙම කොටසේ ශබ්දකෝෂ
    var next = function () { if (my === seq) swap(v, mode, y); };
    if (window.MX_I18N) MX_I18N.ensure(next); else next();
  }
  function swap(v, mode, y) {
    var key = keyOf(location.search), m;
    if (v !== cur) {
      if (cur) made[cur].y = window.pageYOffset;
      place(v);
    }
    m = made[v]; m.key = key;
    if (m.ready) {
      if (m.lang !== lang()) { m.lang = lang(); VIEWS[v].relang(); }
      if (mode === 'keep') {
        if (window.MxBack) MxBack.view(m.back || null);
        window.scrollTo(0, y ? m.y : 0);
      } else { window.scrollTo(0, 0); VIEWS[v].open(); }
      return;
    }
    window.scrollTo(0, 0);
    if (m.loading) return;
    m.loading = true;
    m.el.style.visibility = 'hidden';                  // දත්ත පිරවෙන තුරු අඩක් සෑදුණු කොටසක් නොපෙන්වයි
    var t = setTimeout(function () { m.el.style.visibility = ''; }, 2500);
    var left = VIEWS[v].js.length;
    VIEWS[v].js.forEach(function (src) {
      var s = document.createElement('script');
      s.src = ROOT + src; s.async = false;             // ලැයිස්තුවේ අනුපිළිවෙළින්ම ක්‍රියාත්මක වේ
      s.onload = s.onerror = function () {
        if (--left) return;
        clearTimeout(t); m.el.style.visibility = ''; m.loading = false;
        if (window.MxBack) MxBack.wire();
        if (cur !== v) { made[v] = null; delete made[v]; VIEWS[v].js = []; return; }   // මේ අතරතුර වෙනත් කොටසකට ගොස් ඇත
        if (window.MXPaliPela) MXPaliPela.boot();
        start(v);
      };
      document.body.appendChild(s);
    });
    if (!left) { m.el.style.visibility = ''; clearTimeout(t); m.loading = false; if (window.MXPaliPela) MXPaliPela.boot(); start(v); }
  }

  function go(a) {
    var v = viewOf(a.search), url = location.pathname + a.search + a.hash, same = v === cur;
    var tab = !same && made[v] && a.closest('.pm-sw, .m-topnav');      // පටුන / සංචාලන තීරුව: පෙර සිටි තැනටම
    var was = cur && made[cur], menu = document.getElementById('custom-menu');
    if (was) was.back = window.MxBack ? MxBack.current() : null;
    moving = true;
    var done = function (n) {
      moving = false;
      history[same || n ? 'replaceState' : 'pushState'](null, '', url);
      show(v, tab ? 'keep' : 'open');
    };
    if (window.MxBack) MxBack.leaveTo(same, done); else done(0);
    if (window.closeHomeTree) window.closeHomeTree();
    if (menu) menu.classList.add('hidden');
  }

  function norm(p) { return p.replace(/index\.html$/, ''); }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.origin !== location.origin || norm(a.pathname) !== norm(location.pathname)) return;
    if (a.getAttribute('href').charAt(0) === '#' || a.classList.contains('sr-item')) return;   // සෙවුම් ප්‍රතිඵල: home-search.js
    e.preventDefault();
    if (!moving) go(a);
  }, true);

  window.addEventListener('popstate', function () {
    if (moving) return;
    var v = viewOf(location.search), k = keyOf(location.search), m = made[v];
    if (v === cur && m.key === k) return;
    if (v !== cur && made[cur]) { made[cur].back = window.MxBack ? MxBack.current() : null; }
    if (window.MxBack) MxBack.leave();
    show(v, m && m.key === k ? 'keep' : 'open', true);
  });

  // ---------- ආරම්භය: ලිපිනයේ කොටස පිටුව පෙන්වීමට පෙර ----------
  var v0 = viewOf(location.search);
  place(v0);
  made[v0].key = keyOf(location.search);
  VIEWS[v0].js.forEach(function (src) { document.write('<script src="' + ROOT + src + '"><\/script>'); });
  document.addEventListener('DOMContentLoaded', function () {
    if (window.MX_I18N) MX_I18N.onChange(function (l) {
      var m = made[cur];
      if (m && m.ready) { m.lang = l; VIEWS[cur].relang(); }
    });
    start(v0);
  });
})();
