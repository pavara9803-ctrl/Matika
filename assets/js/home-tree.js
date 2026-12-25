/* ============================================================
   home-tree.js — සියලු පිටුවල (index.html සහ site-header.js මගින්)
   මෙනු බොත්තමෙන් (≡) වම් පසින් විවෘත වන "අන්තර්ගත රුක" (tree) :
   මාතිකා → තික 22 / දුක 13 / සුත්තන්ත / සබ්බත්ථික, සතර පරමාර්ථ → 4
   • අන්තර්ගත පාඨ වෙනස් නොකරයි — සංචාලනයට පමණි
   • පිටත ටච් කිරීමෙන් හෝ Esc මගින් වැසේ
   ============================================================ */
(function () {
  'use strict';

  function panel() { return document.getElementById('home-tree'); }
  function btn() { return document.getElementById('home-tree-btn'); }

  function closeSideMenu() {
    var m = document.getElementById('custom-menu');
    if (m) m.classList.add('hidden');
  }

  /* පැනලයට පිටත ආවරණය — එබූ විට යටින් ඇති දේ ක්‍රියා නොකර පැනලය පමණක් වසයි */
  var back = null;
  function backdrop(show) {
    var p = panel();
    if (!back) {
      back = document.createElement('div');
      back.className = 'ht-back'; back.setAttribute('aria-hidden', 'true');
      p.parentNode.insertBefore(back, p);
    }
    back.hidden = !show;
  }

  /* දැනට සිටින පිටුව සලකුණු කර, එය අයත් කොටස් විවෘත කරයි */
  function norm(path) { return path.replace(/index\.html$/, '').replace(/\.html$/, ''); }
  function markCurrent(p) {
    var best = null, score = 0, q = new URLSearchParams(location.search);
    Array.prototype.forEach.call(p.querySelectorAll('a.ht__link'), function (a) {
      a.classList.remove('is-cur'); a.removeAttribute('aria-current');
      if (norm(a.pathname) !== norm(location.pathname)) return;
      var s = 1, ok = true;
      new URLSearchParams(a.search).forEach(function (v, k) { if (q.get(k) === v) s += 2; else ok = false; });
      if (a.hash && a.getAttribute('href').charAt(0) !== '#') { if (a.hash === location.hash) s += 1; else ok = false; }
      if (ok && s > score) { best = a; score = s; }
    });
    if (!best) return;
    best.classList.add('is-cur'); best.setAttribute('aria-current', 'page');
    for (var d = best.parentElement; d && d !== p; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
    var r = best.getBoundingClientRect(), pr = p.getBoundingClientRect();
    if (r.bottom > pr.bottom || r.top < pr.top) p.scrollTop += r.top - pr.top - p.clientHeight / 2;
  }

  window.openHomeTree = function () {
    var p = panel(), b = btn();
    if (!p) return;
    closeSideMenu();
    p.hidden = false; backdrop(true);
    markCurrent(p);
    if (b) b.setAttribute('aria-expanded', 'true');
  };

  window.closeHomeTree = function () {
    var p = panel(), b = btn();
    if (!p) return;
    p.hidden = true; backdrop(false);
    if (b) b.setAttribute('aria-expanded', 'false');
  };

  window.toggleHomeTree = function () {
    var p = panel();
    if (!p) return;
    if (p.hidden) window.openHomeTree(); else window.closeHomeTree();
  };

  /* පිටත ටච් කළ විට වසන්න */
  document.addEventListener('click', function (e) {
    var p = panel();
    if (!p || p.hidden) return;
    if (p.contains(e.target)) {
      /* එම පිටුවේම වෙනත් කොටසකට (#…) යන සබැඳි: කොටස තේරීමට පිටුව නැවත පූරණය කරයි */
      var a = e.target.closest && e.target.closest('a.ht__link');
      if (a && !e.defaultPrevented && a.hash && a.getAttribute('href').charAt(0) !== '#' && a.pathname === location.pathname && a.search === location.search) {
        e.preventDefault(); location.hash = a.hash; location.reload();
      }
      return;
    }
    if (e.target.closest && e.target.closest('#home-tree-btn')) return;
    window.closeHomeTree();
  });

  /* Esc යතුරෙන් වසා, focus එක බොත්තමට නැවත දෙන්න */
  document.addEventListener('keydown', function (e) {
    var p = panel();
    if (e.key === 'Escape' && p && !p.hidden) {
      window.closeHomeTree();
      var b = btn();
      if (b) b.focus();
    }
  });

  /* තවත් මෙනුව (☰) විවෘත කළ විට රුක වසන්න */
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('button[onclick="toggleMenu()"]')) window.closeHomeTree();
  }, true);
})();
