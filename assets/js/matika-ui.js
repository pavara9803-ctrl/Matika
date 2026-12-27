/* ============================================================
   matika-ui.js — අභිධර්ම මාතිකා : පොදු සංචාලන උපකරණ
   • කියවීමේ ප්‍රගති රේඛාව (header යටින්)
   • "පටුන" — පිටුවේ ශීර්ෂ වලින් ස්වයංක්‍රීයව සැදෙන අන්තර්ගත ලැයිස්තුව
       – phone / tablet : පාවෙන බොත්තමෙන් විවෘත වන පත්‍රයක්
       – laptop (≥1280px) : දකුණු පසින් ස්ථාවර පටුන් තීරුවක්
   • ඉහළට යාමේ බොත්තම
   අන්තර්ගත පාඨ කිසිවක් වෙනස් නොකරයි; ශීර්ෂ පාඨ එලෙසම පටුනට පිටපත් වේ.
   ============================================================ */
(function () {
  'use strict';
  if (window.__matikaUI) return; window.__matikaUI = true;

  var SVG = {
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3.5v6.3M12 14.2v6.3M3.5 12h6.3M14.2 12h6.3M6 6l4.4 4.4M13.6 13.6L18 18M18 6l-4.4 4.4M10.4 13.6L6 18"/></svg>'
  };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RAIL_MIN = 1280;

  /* පෙර / ඊළඟ බොත්තම්වල ඊළඟ මාතිකාවේ නම පෙන්වීම (tika/duka/suttanta) */
  window.mxPagerNames = function (prevBtn, nextBtn, prevName, nextName) {
    [[prevBtn, prevName], [nextBtn, nextName]].forEach(function (x) {
      var el = x[0] && x[0].querySelector('.mx-pager__name');
      if (el) el.textContent = x[1] || '';
      if (x[0] && x[1]) x[0].setAttribute('title', x[1]);
    });
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function init() {
    var header = $('body > header') || $('header');
    var main = $('main');
    if (!main) return;
    var crumb = $('body > nav');
    var html = document.documentElement;

    function headerH() { return header ? header.offsetHeight : 0; }
    /* ශීර්ෂයට යටින් ඇලී සිටින කොටස් තීරුවක් ඇත්නම් එහි උසද */
    function stickyH() { var b = document.querySelector('.ca-secbar'); return headerH() + (b ? b.offsetHeight : 0); }
    function setHeaderVar() { html.style.setProperty('--m-header-h', headerH() + 'px'); }

    /* ---- 1. ප්‍රගති රේඛාව ---- */
    var bar = null;
    if (header) {
      if (getComputedStyle(header).position === 'static') header.style.position = 'relative';
      bar = document.createElement('div');
      bar.className = 'm-progress';
      bar.setAttribute('aria-hidden', 'true');
      header.appendChild(bar);
    }

    /* ---- 2. ශීර්ෂයේ උස ---- */
    setHeaderVar();

    /* ---- 3. පාවෙන බොත්තම් ---- */
    var stack = document.createElement('div');
    stack.className = 'm-fab-stack';
    var tocBtn = document.createElement('button');
    tocBtn.type = 'button';
    tocBtn.className = 'm-fab';
    tocBtn.hidden = true;
    tocBtn.setAttribute('aria-label', 'පටුන');
    tocBtn.setAttribute('title', 'පටුන');
    tocBtn.setAttribute('aria-haspopup', 'dialog');
    tocBtn.innerHTML = SVG.list;
    var topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'm-fab m-fab--top';
    topBtn.setAttribute('aria-label', 'ඉහළට');
    topBtn.setAttribute('title', 'ඉහළට');
    topBtn.innerHTML = SVG.up;
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
    stack.appendChild(tocBtn);
    stack.appendChild(topBtn);
    document.body.appendChild(stack);

    /* ---- 4. පටුන: පත්‍රය (phone/tablet) සහ තීරුව (laptop) ---- */
    var scrim = document.createElement('div');
    scrim.className = 'm-scrim';
    var sheet = document.createElement('aside');
    sheet.className = 'm-sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', 'පටුන');
    sheet.innerHTML =
      '<div class="m-sheet__head"><div class="m-sheet__title">' + SVG.wheel + '<span>පටුන</span></div>' +
      '<button type="button" class="m-sheet__close" aria-label="වසන්න">' + SVG.x + '</button></div>' +
      '<ol class="m-toc"></ol>';
    document.body.appendChild(scrim);
    document.body.appendChild(sheet);
    var sheetList = $('.m-toc', sheet);

    var rail = document.createElement('aside');
    rail.className = 'm-rail';
    rail.setAttribute('aria-label', 'පටුන');
    rail.hidden = true;
    rail.innerHTML = '<div class="m-rail__title">' + SVG.wheel + '<span>පටුන</span></div><ol class="m-toc"></ol>';
    document.body.appendChild(rail);
    var railList = $('.m-toc', rail);

    var headings = [];
    var uid = 0;

    function visible(el) {
      /* checkVisibility() style පමණක් බලයි — ශීර්ෂ සියල්ලේ layout බලෙන් ගණනය නොකරයි (දිගු පිටුවල හිරවීම වළකියි).
         වසා ඇති <details> තුළ ඇති ශීර්ෂද නිවැරදිව ඉවත් කරයි. පැරණි බ්‍රවුසරවලට පහත ක්‍රමය. */
      if (el.checkVisibility) return el.checkVisibility({ visibilityProperty: true });
      if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }
    /* පිටුවම සපයන දිගු පටුන (පරිගණක තිර): window.MX_TOC_ITEMS() → [{ label, sub, lvl, el, go }] හෝ null
       el = දැනට කියවන තැන හඳුනා ගන්නා කොටස (වසා ඇත්නම් null), go = එබූ විට කොටස විවෘත කර එහි element එක සමඟ callback */
    function custom() {
      if (window.innerWidth < 1024 || !window.MX_TOC_ITEMS) return null;
      try { var l = window.MX_TOC_ITEMS(); return l && l.length ? l : null; } catch (e) { return null; }
    }
    function collect() {
      var own = custom(); if (own) return own;
      var all = $all('main h1, main h2, main h3, main h4').filter(function (h) {
        return visible(h) && h.textContent.replace(/\s+/g, ' ').trim().length > 1 &&
          !h.closest('.m-sheet, .m-rail, [role="dialog"], .fixed, a, button');
      });
      if (!all.length) return [];
      var levels = all.map(function (h) { return +h.tagName[1]; });
      var top = Math.min.apply(null, levels);
      var countTop = levels.filter(function (l) { return l === top; }).length;
      // තනි hero ශීර්ෂය නම්, ඊළඟ මට්ටම ප්‍රධාන ලෙස ගන්න
      if (countTop === 1 && all.length > 3) {
        var rest = levels.filter(function (l) { return l > top; });
        var pri = rest.length ? Math.min.apply(null, rest) : top + 1;
        return all.filter(function (h, i) { return levels[i] === top || levels[i] === pri || levels[i] === pri + 1; })
          .map(function (h) { var l = +h.tagName[1]; return { el: h, lvl: l <= pri ? 2 : 3 }; });
      }
      return all.filter(function (h, i) { return levels[i] <= top + 1; })
        .map(function (h) { return { el: h, lvl: +h.tagName[1] === top ? 2 : 3 }; });
    }
    function scrollToEl(el) {
      var y = el.getBoundingClientRect().top + window.pageYOffset - stickyH() - 14;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }
    /* පටුනෙන් තේරූ පේළිය: පරිශීලකයා අනුචලනය කරන තුරු ඉස්මතුව තබයි (පිටුවේ අග කොටස් ඉහළටම ගෙන යා නොහැකි බැවින්) */
    var pin = null;
    function keyOf(items, i) {
      for (var j = i; j > 0 && items[i].lvl > 3 && items[j].lvl !== 3; j--);
      return items[i].lvl + '|' + (j !== i ? items[j].label : '') + '|' + items[i].label;
    }
    ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(function (ev) {
      window.addEventListener(ev, function (e) {
        if (pin && !(e.target.closest && e.target.closest('.m-rail, .m-sheet'))) { pin = null; markCurrent(); }
      }, { passive: true });
    });
    /* ගසක ආකෘතිය: උප කොටස් ඇති පේළිවලට ඊතලයක්. මුලින් පදය පමණක් දිග හැර ඇත; එහි උප කාණ්ඩ (lvl 3) වසා ඇත.
       පරිශීලකයා වෙනස් කළ කාණ්ඩ (folded) එම පදයේ සිටින තාක් පමණක් රැඳේ */
    var folded = {}, foldOf = '';
    function isFolded(it, key) { return key in folded ? folded[key] : it.lvl === 3; }
    function fillOwn(list, items, onPick) {
      var sig = items.map(function (it) { return [it.lvl, it.label, it.sub, it.on].join('|'); }).join('\n');
      list.__items = items; list.__pick = onPick;
      if (list.__sig === sig && list.firstChild) return;      // වෙනසක් නැත්නම් නැවත නොසාදයි (focus / scroll රැකේ)
      var top = list.parentNode.scrollTop, at = $all('a', list).indexOf(document.activeElement), stack = [{ lvl: 0, ol: list }];
      list.innerHTML = ''; list.__sig = sig; list.classList.add('m-tree');
      var here = items.filter(function (it) { return it.lvl === 1 || it.on; }).map(function (it) { return it.label; }).join('|');
      if (here !== foldOf) { foldOf = here; folded = {}; }
      items.forEach(function (it, i) {
        while (stack[stack.length - 1].lvl >= it.lvl) stack.pop();
        var up = stack[stack.length - 1];
        if (!up.ol) { up.ol = document.createElement('ol'); up.li.appendChild(up.ol); }
        var li = document.createElement('li'), row = document.createElement('div'), a = document.createElement('a'), txt = document.createElement('span');
        li.className = 'lvl-' + it.lvl + (it.on ? ' is-open' : '');
        row.className = 'm-tree__row';
        var kids = items[i + 1] && items[i + 1].lvl > it.lvl && it.lvl > 1, key = keyOf(items, i);
        if (kids || it.more) {
          var c = document.createElement('button'); c.type = 'button'; c.className = 'm-tree__c';
          c.setAttribute('aria-label', it.label);
          var set = function () { var f = it.more || isFolded(it, key); li.classList.toggle('is-folded', !!f); c.setAttribute('aria-expanded', String(!f)); };
          set();
          c.addEventListener('click', function () { if (it.more) { a.click(); return; } folded[key] = !isFolded(it, key); set(); markCurrent(); });
          row.appendChild(c);
        }
        a.href = '#';
        txt.textContent = it.label;
        if (it.sub) { var sm = document.createElement('small'); sm.textContent = it.sub; txt.appendChild(sm); }
        a.appendChild(txt);
        a.addEventListener('click', function (e) {
          e.preventDefault();
          if (list.__pick) list.__pick();
          pin = keyOf(list.__items, i);
          if (li.classList.contains('is-folded') && !it.more) { folded[pin] = false; list.__sig = null; fillOwn(list, list.__items, list.__pick); }
          list.__items[i].go(function (el) { scrollToEl(el); setTimeout(markCurrent, 0); });
        });
        row.appendChild(a); li.appendChild(row); up.ol.appendChild(li);
        stack.push({ lvl: it.lvl, li: li, ol: null });
      });
      list.parentNode.scrollTop = top;
      var f = at >= 0 && $all('a', list)[at]; if (f) f.focus({ preventScroll: true });
    }
    function fill(list, items, onPick) {
      if (items[0] && items[0].go) { fillOwn(list, items, onPick); return; }
      list.__sig = null; list.classList.remove('m-tree');
      list.innerHTML = '';
      var n = 0;
      items.forEach(function (it) {
        var h = it.el;
        if (!h.id) h.id = 'm-sec-' + (++uid);
        var li = document.createElement('li');
        li.className = 'lvl-' + it.lvl;
        var a = document.createElement('a');
        a.href = '#' + h.id;
        if (it.lvl === 2) n++;
        var num = document.createElement('span');
        num.className = 'm-toc__n';
        num.textContent = it.lvl === 2 ? String(n) : '';
        var txt = document.createElement('span');
        var dt = h.getAttribute('data-toc'); if (dt && window.MX_I18N && MX_I18N.t) dt = MX_I18N.t(dt); /* TOC-I18N */
        txt.textContent = dt || h.textContent.replace(/\s+/g, ' ').trim();
        a.appendChild(num); a.appendChild(txt);
        a.addEventListener('click', function (e) {
          e.preventDefault();
          if (onPick) onPick();
          var y = h.getBoundingClientRect().top + window.pageYOffset - stickyH() - 14;
          window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
        });
        li.appendChild(a);
        list.appendChild(li);
      });
    }
    function longPage() { return html.scrollHeight > window.innerHeight * 1.8; }

    /* laptop: දකුණු පස පටුන් තීරුව */
    var railOn = false;
    function layoutRail() {
      var want = window.innerWidth >= RAIL_MIN && (longPage() || (headings[0] && headings[0].go)) && headings.length >= 3;
      if (!want) {
        if (railOn) {
          railOn = false; rail.hidden = true; html.classList.remove('m-has-rail');
          main.style.marginLeft = ''; main.style.maxWidth = ''; if (crumb) crumb.style.marginLeft = '';
        }
        return;
      }
      main.style.marginLeft = ''; main.style.maxWidth = ''; if (crumb) crumb.style.marginLeft = '';
      var mainW = main.getBoundingClientRect().width;
      // අකුරු ප්‍රමාණය (font-size.js) අනුව: පටුන මඳක් පළල්, අන්තර්ගතයේ අවම පළලද වැඩි
      var scale = (parseFloat(getComputedStyle(html).fontSize) || 16) / 16;
      var gap = 36, minW = Math.round(272 * Math.min(1.25, Math.max(1, scale))), railW = minW;
      // කුඩා ලැප්ටොප් තිර: දිගු පටුනට ඉඩ සැලසීමට අන්තර්ගතය මඳක් පටු කරයි
      var fit = window.innerWidth - 48 - gap - railW;
      if (headings[0].go && mainW > fit && fit >= 880 * Math.max(1, scale * .85)) { main.style.maxWidth = fit + 'px'; mainW = main.getBoundingClientRect().width; }
      if (headings[0].go) railW = Math.max(minW, Math.min(Math.max(344, minW), window.innerWidth - 48 - mainW - gap));
      var left = Math.max(32, Math.floor((window.innerWidth - (mainW + gap + railW)) / 2));
      if (left + mainW + gap + railW > window.innerWidth - 16) { // ඉඩ මදි
        main.style.maxWidth = '';
        if (railOn) { railOn = false; rail.hidden = true; html.classList.remove('m-has-rail'); }
        return;
      }
      railOn = true;
      html.classList.add('m-has-rail');
      main.style.marginLeft = left + 'px';
      if (crumb) crumb.style.marginLeft = left + 'px';
      rail.style.left = (left + mainW + gap) + 'px';
      rail.style.width = railW + 'px';
      rail.hidden = false;
    }

    function refresh() {
      headings = collect().slice(0, 200);
      var show = longPage() && headings.length >= 3;
      layoutRail();
      tocBtn.hidden = !show || railOn;
      if (railOn) { fill(railList, headings); markCurrent(); }
    }

    var lastFocus = null;
    function open() {
      headings = collect().slice(0, 200);
      fill(sheetList, headings, close);
      markCurrent();
      lastFocus = document.activeElement;
      scrim.classList.add('is-open');
      sheet.classList.add('is-open');
      if (window.MxBack) window.MxBack.add(close);   // Back බොත්තමෙන් වැසීමට
      var cur = $('.is-current', sheetList) || $('a', sheetList);
      setTimeout(function () {
        if (cur) { cur.focus({ preventScroll: true }); cur.scrollIntoView({ block: 'center' }); }
      }, 60);
    }
    function close() {
      scrim.classList.remove('is-open');
      sheet.classList.remove('is-open');
      if (window.MxBack) window.MxBack.remove(close);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    tocBtn.addEventListener('click', open);
    scrim.addEventListener('click', close);
    $('.m-sheet__close', sheet).addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('is-open')) close();
    });

    function markCurrent() {
      var off = stickyH() + 48;
      var cur = -1;
      for (var i = 0; i < headings.length; i++) {
        var hl = headings[i].el;
        if (headings[i].go && (!hl || !hl.getClientRects().length)) continue;     // වසා ඇති කොටස්
        if (hl.getBoundingClientRect().top <= off) cur = i; else break;
      }
      if (pin && headings[0] && headings[0].go) {
        for (var k = 0; k < headings.length; k++) if (keyOf(headings, k) === pin) { cur = k; break; }
      }
      [sheetList, railList].forEach(function (list) {
        var as = $all('a', list), on = as[cur];
        // වැසූ කාණ්ඩයක් තුළ නම් එහි පෙනෙන මව් පේළිය
        while (on && list.classList.contains('m-tree') && on.closest('.is-folded > ol')) on = on.closest('.is-folded > ol').parentNode.querySelector('a');
        as.forEach(function (a) { a.classList.toggle('is-current', a === on); });
      });
      if (railOn && cur >= 0) {
        var a = $('a.is-current', railList);
        if (a) {
          var rr = rail.getBoundingClientRect(), ar = a.getBoundingClientRect();
          if (ar.top < rr.top + 48 || ar.bottom > rr.bottom - 12) rail.scrollTop += (ar.top - rr.top) - rr.height / 2;
        }
      }
    }

    /* ---- scroll handling ---- */
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var max = html.scrollHeight - window.innerHeight;
        var p = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
        if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        topBtn.classList.toggle('is-on', window.pageYOffset > 700);
        if (railOn || sheet.classList.contains('is-open')) markCurrent();
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    var rt = null;
    window.addEventListener('resize', function () {
      setHeaderVar();
      clearTimeout(rt); rt = setTimeout(function () { refresh(); onScroll(); }, 120);
    }, { passive: true });
    onScroll();

    /* ---- අන්තර්ගතය JS මගින් වෙනස් වන විට (views) පටුන නැවත සැකසීම ---- */
    var t = null;
    var mo = new MutationObserver(function (recs) {
      // m-sec id එකතු කිරීම වැනි අපගේම වෙනස්කම් නොසලකා හරින්න
      clearTimeout(t);
      t = setTimeout(function () { refresh(); onScroll(); }, 250);
    });
    mo.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    document.addEventListener('mx-toc-refresh', refresh);
    function relayout() { clearTimeout(rt); rt = setTimeout(function () { setHeaderVar(); refresh(); onScroll(); }, 60); }
    document.addEventListener('mx-font-size', relayout);
    // අන්තර්ගතයේ පළල වෙනස් වන ඕනෑම අවස්ථාවක (අකුරු ප්‍රමාණය, අකුරු පූරණය) පටුන එය මත නොවැටෙන සේ
    if (window.ResizeObserver) {
      var lastW = 0;
      new ResizeObserver(function () { var w = Math.round(main.getBoundingClientRect().width); if (w !== lastW) { lastW = w; relayout(); } }).observe(main);
    }
    document.addEventListener('mx-lang-change', function () { setTimeout(refresh, 60); });
    setTimeout(refresh, 300);
    window.addEventListener('load', function () { setTimeout(function () { setHeaderVar(); refresh(); }, 300); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
