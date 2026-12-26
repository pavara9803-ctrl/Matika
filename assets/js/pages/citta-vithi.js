/* ============================================================
   citta-vithi.js — චිත්තවීථි පටුන (paramattha/index.html?v=citta#sec-vithi)
   • මුලින් පෙනෙන්නේ පටුන පමණි; මාතෘකාවක් එබූ විට ඒ මාතෘකාව පමණක් පෙන්වයි
   • A–F බොත්තම්: පටුනේ ඒ කාණ්ඩය පමණක් (නැවත එබූ විට සියල්ල)
   • ලිපිනය: #vt-b (කාණ්ඩය) | #vt-b3 (මාතෘකාව) | #vt-b3-1 (උප මාතෘකාව)
   ============================================================ */
(function () {
  'use strict';
  function init() {
    var sec = document.getElementById('sec-vithi'); if (!sec) return;
    var $ = function (s) { return sec.querySelector(s); };
    var $$ = function (s) { return Array.prototype.slice.call(sec.querySelectorAll(s)); };
    var toc = $('#vt-toc'), bar = $('.vt-bar'), pager = $('.vt-pager'), jump = $$('.vt-jump button');
    var links = $$('.vt-tl'), groups = $$('.vt-tg'), cur = null, group = null, backY = 0;
    var ids = links.map(function (a) { return a.hash.slice(1); });
    // පෙර/ඊළඟ බොත්තම්වල නම්: මුල් සිංහල පාඨය යොදා, පරිවර්තනය i18n මගින්
    var names = links.map(function (a) { return a.querySelector('.vt-tl__t'); });

    if (window.innerWidth < 640) groups.forEach(function (d) { d.open = false; });

    function url(h) { try { history.replaceState(history.state, '', location.pathname + location.search + '#' + h); } catch (e) {} }
    function offset() { var b = document.querySelector('.ca-secbar'); return (b ? b.offsetHeight : 0) + (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--m-header-h')) || 64) + 12; }
    function to(y) { window.scrollTo({ top: Math.max(0, y), behavior: 'instant' }); }
    function toTop(el) { to(el.getBoundingClientRect().top + window.pageYOffset - offset()); }

    function paintGroup() {
      jump.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.g === group)); });
      if (cur) return;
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
      toc.hidden = true; bar.hidden = false; pager.hidden = false;
      $('.vt-pos').textContent = card.id.slice(3).toUpperCase() + ' · ' + (ids.indexOf(id) + 1) + ' / ' + ids.length;
      paintGroup(); setNames(); url(sub || id);
      if (keep) return;
      var t = sub && document.getElementById(sub);
      if (t) { var d = t.closest('details'); if (d) d.open = true; toTop(t); } else toTop($('.vt-jump'));
    }
    // පටුනට ආපසු (බොත්තම හෝ උපාංගයේ Back)
    function back() { toToc(null, true); }
    function toToc(g, restore) {
      var last = cur;
      if (window.MxBack) window.MxBack.remove(back);
      cur = null; group = g;
      $$('.vt-card.is-on, .vt-grp.is-on').forEach(function (x) { x.classList.remove('is-on'); });
      toc.hidden = false; bar.hidden = true; pager.hidden = true;
      paintGroup();
      url(g ? 'vt-' + g : 'sec-vithi');
      if (!restore) { toTop($('.vt-jump')); return; }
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
    jump.forEach(function (b) { b.addEventListener('click', function () { toToc(!cur && group === b.dataset.g ? null : b.dataset.g); }); });
    $('.vt-back').addEventListener('click', back);
    pager.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-step]'); if (!b) return;
      var id = ids[ids.indexOf(cur) + (+b.dataset.step)]; if (id) open(id);
    });
    // වෙනත් කොටසකට ගිය විට / “චිත්තවීථි” නැවත එබූ විට පටුනට
    var nav = document.getElementById('ca-secnav');
    if (nav) nav.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-sec]'); if (!b || (!cur && !group)) return;
      var y = window.pageYOffset; toToc(null, true); to(y);
      if (b.dataset.sec !== 'vithi') url('sec-' + b.dataset.sec);
    });
    document.addEventListener('mx-lang-change', function () { if (cur) setTimeout(setNames, 0); });

    // සෙවුමෙන් (home-search.js): පාඨය ඇති මාතෘකාව පෙන්වීම
    window.VT_REVEAL = function (el) {
      var c = el.closest('#sec-vithi .vt-card'), g = el.closest('#sec-vithi .vt-grp');
      if (c) open(c.id, null, true); else if (g) toToc(g.dataset.g);
    };

    function fromHash() {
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
