/* ============================================================
   matika-toc.js — තික / දුක / සුත්තන්ත මාතිකා: පරිගණක තිරයේ දිගු පටුන (ගසක ආකෘතියෙන්)
   • මාතිකාවේ පද + තෝරාගත් පදයේ කොටස් සියල්ල + පාළිය / අට්ඨකථාව / ටීකා
   • පෙන්වන්නේ matika-ui.js (window.MX_TOC_ITEMS); පේළියක් එබූ විට වසා ඇති කොටසක් වුවද විවෘත වේ.
   ============================================================ */
(function () {
  'use strict';
  function $id(id) { return document.getElementById(id); }
  function T(s) { return window.MX_I18N && MX_I18N.t ? MX_I18N.t(s) : s; }
  function shown(id) { var e = $id(id); return e && !e.classList.contains('hidden') ? e : null; }

  /* now() → { title, padas:[නම්], cur, pada, pick(i) } — එක් එක් මාතිකා වර්ගයේ වත්මන් තත්ත්වය */
  var KINDS = [
    { p: 'tika', view: 'tika-view-pada-detail', av: 'artha-vistara-content', avBody: 'av-body-', mukta: 'ත්‍රික මුක්ත ධර්ම',
      now: function () {
        mxTikaSync();
        var t = tikaFullData[currentTikaIndex];
        return { title: t.title || t.name, padas: t.padas, cur: currentPadaIndex, pick: selectTikaPada };
      },
      sec: function () { toggleArthaVistaraSection(); }, open: function () { return arthaVistaraOpenState; },
      block: function (k) { toggleArthaVistaraBlock(k); }, tab: function (k) { switchTikaTab(k); } },
    { p: 'duka', view: 'duka-view-pada-detail', av: 'duka-artha-vistara-content', avBody: 'duka-av-body-', mukta: 'දුක මුක්ත ධර්ම', muktaFirst: true,
      now: function () {
        mxDukaSync();
        var g = dukaState.currentGochhaka, all = getGochhakaPadas(g), pada = all[dukaState.currentPadaIndex];
        var d = getGochhakaDukas(g).filter(function (x) { return x && (x.padas || []).indexOf(pada) > -1; })[0];
        if (!d) return null;
        return { title: d.name, padas: d.padas, cur: d.padas.indexOf(pada), pick: function (i) { openPadaDetail(all.indexOf(d.padas[i])); } };
      },
      sec: function () { toggleDukaArthaVistaraSection(); }, open: function () { return dukaArthaVistaraOpenState; },
      block: function (k) { toggleDukaArthaVistaraBlock(k); }, tab: function (k) { switchDukaTab(k); } },
    { p: 'suttanta', view: 'suttanta-pada-detail-breakdown', av: 'artha-vistara-content', avBody: 'av-body-', mukta: 'දුක මුක්ත ධර්ම',
      now: function () {
        mxSuttantaSync();
        var t = suttantaFullData[suttantaCurrentMatikaIndex], h = $id('suttanta-detail-title');
        return { title: (h && h.textContent.trim()) || t.title || t.name, padas: t.padas, cur: suttantaCurrentPadaIndex, pick: selectSuttantaPada };
      },
      sec: function () { suttantaToggleArthaVistaraSection(); }, open: function () { return suttantaArthaVistaraOpenState; },
      block: function (k) { suttantaToggleArthaVistaraBlock(k); }, tab: function (k) { switchSuttantaTab(k); } }
  ];
  var AV = [['nirukthi', 'නිරුක්ති විශ්ලේෂණය'], ['abhidheya', 'අභිධෙය්‍යාර්ථ විස්තරය'], ['sangraha', 'සංග්‍රහ විස්තරය'], ['vishesha', 'විශේෂ සටහන්']];
  var TABS = [['skandha', 'ස්කන්ධ'], ['ayatana', 'ආයතන'], ['dhatu', 'ධාතු'], ['sathya', 'සත්‍ය']];
  var booksAsked = false;

  function items() {
    var K = KINDS.filter(function (k) { var v = $id(k.view); return v && v.getClientRects().length; })[0];
    var S = K && K.now(), pada = S && S.padas && S.padas[S.cur];
    if (!pada) return null;
    var out = [], P = window.MXPaliPela, p = K.p;
    // go(scroll): scroll(el) — කොටස විවෘත වූ පසු එතැනට ගෙන යයි
    function add(lvl, label, el, open, sub) {
      out.push({ lvl: lvl, label: T(label), sub: sub ? T(sub) : '', el: el, go: function (scroll) { if (open) open(scroll); else scroll(el); } });
    }
    function mukta() { if (shown(p + '-mukta-section')) add(3, K.mukta, $id(p + '-mukta-section')); }
    function padaCard() { return $id(p + '-pada-name').closest('.p-4'); }
    add(1, S.title, $id(K.view));
    S.padas.forEach(function (x, i) {
      add(2, x.name, i === S.cur ? padaCard() : null, function (scroll) { if (i !== S.cur) S.pick(i); scroll(padaCard()); });
      if (i !== S.cur) { out[out.length - 1].more = true; return; }
      out[out.length - 1].on = true;
      if (shown(p + '-pada-artha-section')) add(3, 'පදයේ අර්ථය', $id(p + '-pada-artha-section'));
      var sec = shown(p + '-artha-vistara-section');
      if (sec) {
        var openSec = function () { if ($id(K.av).classList.contains('hidden')) K.sec(); };
        add(3, 'විස්තරාත්මක විවරණය', sec, function (scroll) { openSec(); scroll(sec); });
        AV.forEach(function (k) {
          var b = $id(K.avBody + k[0]); if (!b) return;
          add(4, k[1], b.parentNode, function (scroll) {
            openSec(); if (!K.open()[k[0]]) K.block(k[0]);
            scroll($id(K.avBody + k[0]).parentNode);
          });
        });
      }
      add(3, 'ස්වරූපාර්ථ', $id(p + '-pada-svartha').parentNode);
      if (K.muktaFirst) mukta();
      TABS.forEach(function (k) {
        var btn = $id(p + '-tab-btn-' + k[0]);
        add(3, k[1], shown(p + '-panel-' + k[0]) && btn, function (scroll) { K.tab(k[0]); scroll(btn); });
      });
      books();
      if (!K.muktaFirst) mukta();
      if (p === 'tika' && shown('maggarammana-extras')) [].forEach.call($id('maggarammana-extras').children, function (s) {
        var h = s.querySelector('h3'); if (h && !s.classList.contains('hidden')) add(3, h.textContent.replace(/\s+/g, ' ').trim(), s);
      });
    });
    function books() {
      var hid = p + '-pali-pela', host = $id(hid);
      if (!P || !host || host.hidden || !host.dataset.key) return;
      var key = host.dataset.key, isOpen = host.dataset.open === '1';
      var onTab = host.querySelector('.pp-tab.is-on'), tabW = onTab && onTab.dataset.w;
      P.order.forEach(function (b) {
        var parts = P.partsOf(b, key); if (parts && !parts.length) return;      // මෙම පදයට විවරණයක් නැති ග්‍රන්ථ
        var cur = isOpen ? host.dataset.book === b : b === 'pali';
        add(3, P.books[b].t, cur ? host : null, function (scroll) { P.openAt(hid, b, parts && parts[0].w, scroll); }, P.books[b].s);
        (parts || []).forEach(function (x) {
          add(4, x.t, isOpen && cur && tabW === x.w ? host.querySelector('.pp-tabs') : null, function (scroll) {
            P.openAt(hid, b, x.w, function (h) { scroll(h.querySelector('.pp-tabs')); });
          });
        });
      });
      // පදයට ඇති කොටස් දැන ගැනීමට ග්‍රන්ථ පූරණය (පිටුව පෙනීමෙන් පසු, එක් වරක් පමණි)
      if (booksAsked) return;
      booksAsked = true;
      setTimeout(function () {
        Promise.all(P.order.map(function (b) { return P.load(b).catch(function () {}); })).then(function () {
          document.dispatchEvent(new CustomEvent('mx-toc-refresh'));
        });
      }, 400);
    }
    return out;
  }
  window.MX_TOC_ITEMS = items;
})();
