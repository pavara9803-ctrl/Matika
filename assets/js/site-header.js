/* ============================================================
   site-header.js — මුල් පිටුවේ ශීර්ෂයම (අන්තර්ගත රුක · සෙවුම · භාෂාව · සැකසුම්) අනෙක් පිටු සඳහා
   • පිටුවේ පවතින <header> එක ප්‍රතිස්ථාපනය කරයි (පිටු මාතෘකාව sr-only; "සුරැකි මාතිකා" වැනි බොත්තම් සැකසුම් මෙනුවට)
   • අන්තර්ගත රුක (home-tree.js) සහ සෙවුම (home-search.js) පූරණය කරයි
   • මෙම ගොනුව <header> අවසානයෙන් පසුව, සමකාලීනව (sync) පූරණය විය යුතුයි
   ============================================================ */
(function () {
  'use strict';
  var hdr = document.querySelector('body > header') || document.querySelector('header');
  if (!hdr || hdr.classList.contains('home-header') || document.getElementById('home-tree-btn')) return;

  var cs = document.currentScript;
  var ROOT = (cs && cs.src) ? cs.src.replace(/assets\/js\/site-header\.js(\?.*)?$/, '') : './';
  window.MX_ROOT = ROOT;
  window.MX_NO_URLQ = true;            /* අනෙක් පිටුවල URL එකට ?q= නොලියන්න */

  var SYMS = "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\" focusable=\"false\">\n<symbol id=\"ic-bodhi\" viewBox=\"0 0 24 24\">\n<path class=\"bo__leaf\" d=\"M12 1.8c.9 2.3 2.2 3.6 4.1 4.9 3.7 2.4 4.8 6.4 2.8 9.8-1.4 2.3-3.9 3.6-6.9 3.4-3 .2-5.5-1.1-6.9-3.4-2-3.4-.9-7.4 2.8-9.8 1.9-1.3 3.2-2.6 4.1-4.9z\" fill=\"currentColor\" fill-opacity=\".16\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<path class=\"bo__vein\" d=\"M12 22.4V8.2M12 16.6l-3.9-3.6M12 16.6l3.9-3.6M12 12.6L9.3 10M12 12.6l2.7-2.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</symbol>\n<symbol id=\"ic-menu\" viewBox=\"0 0 24 24\">\n<path d=\"M4 6.5h16M4 12h10.5M4 17.5h16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n<circle cx=\"19\" cy=\"12\" r=\"1.6\" fill=\"currentColor\"/>\n</symbol>\n<symbol id=\"ic-gear\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"12\" r=\"3\"/>\n<path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z\"/>\n</g>\n</symbol>\n</svg>";
  var TREE = "<div id=\"home-tree\" class=\"ht\" role=\"dialog\" aria-labelledby=\"ht-title\" hidden>\n<span id=\"ht-title\" class=\"sr-only\">අන්තර්ගත රුක</span>\n<ul class=\"ht__root\">\n<li>\n<a class=\"ht__link\" href=\"{R}index.html\" onclick=\"closeHomeTree();\"><span class=\"ht__t\">මුල් පිටුව</span></a></li>\n<li>\n<details open>\n<summary><span class=\"ht__caret\" aria-hidden=\"true\"></span><span class=\"ht__grp\"><span class=\"ht__t\">මාතිකා</span></span></summary>\n<ul>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=sabbattika\"><span class=\"ht__t\">සබ්බත්ථික මාතිකා සහ ස්වරූපාර්ථ</span></a></li>\n<li>\n<details>\n<summary><span class=\"ht__caret\" aria-hidden=\"true\"></span><span class=\"ht__grp\"><span class=\"ht__t\">තික මාතිකා</span></span></summary>\n<ul>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika\"><span class=\"ht__t\">පටුන</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=0\"><span class=\"ht__t\">01. කුසල ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=1\"><span class=\"ht__t\">02. වේදනා ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=2\"><span class=\"ht__t\">03. විපාක ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=3\"><span class=\"ht__t\">04. උපාදින්න ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=4\"><span class=\"ht__t\">05. සංකිලිට්ඨ ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=5\"><span class=\"ht__t\">06. විතර්ක ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=6\"><span class=\"ht__t\">07. ප්‍රීති ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=7\"><span class=\"ht__t\">08. දස්සන ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=8\"><span class=\"ht__t\">09. දස්සනහේතු ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=9\"><span class=\"ht__t\">10. ආචයගාමී ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=10\"><span class=\"ht__t\">11. සෙක්ඛ ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=11\"><span class=\"ht__t\">12. පරිත්ත ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=12\"><span class=\"ht__t\">13. පරිත්තාරම්මණ ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=13\"><span class=\"ht__t\">14. හීන ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=14\"><span class=\"ht__t\">15. මිච්ඡත්ත ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=15\"><span class=\"ht__t\">16. මග්ගාරම්මණ ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=16\"><span class=\"ht__t\">17. උප්පන්න ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=17\"><span class=\"ht__t\">18. අතීත ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=18\"><span class=\"ht__t\">19. අතීතාරම්මණ ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=19\"><span class=\"ht__t\">20. අජ්ඣත්ත ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=20\"><span class=\"ht__t\">21. අජ්ඣත්තාරම්මණ ත්‍රිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=tika&t=21\"><span class=\"ht__t\">22. සනිදස්සන ත්‍රිකය</span></a></li>\n</ul>\n</details>\n</li>\n<li>\n<details>\n<summary><span class=\"ht__caret\" aria-hidden=\"true\"></span><span class=\"ht__grp\"><span class=\"ht__t\">දුක මාතිකා</span></span></summary>\n<ul>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka\"><span class=\"ht__t\">පටුන</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=1\"><span class=\"ht__t\">01. හේතු ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=2\"><span class=\"ht__t\">02. චුල්ලන්තර දුකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=3\"><span class=\"ht__t\">03. ආසව ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=4\"><span class=\"ht__t\">04. සංයෝජන ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=5\"><span class=\"ht__t\">05. ගන්ථ ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=6\"><span class=\"ht__t\">06. ඕඝ ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=7\"><span class=\"ht__t\">07. යෝග ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=8\"><span class=\"ht__t\">08. නීවරණ ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=9\"><span class=\"ht__t\">09. පරාමාස ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=10\"><span class=\"ht__t\">10. මහන්තර දුකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=11\"><span class=\"ht__t\">11. උපාදාන ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=12\"><span class=\"ht__t\">12. කිලෙස ගොච්ඡකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=duka&g=13\"><span class=\"ht__t\">13. පිට්ඨි දුකය</span></a></li>\n</ul>\n</details>\n</li>\n<li><a class=\"ht__link\" href=\"{R}matika/index.html?v=suttanta\"><span class=\"ht__t\">සුත්තන්ත මාතිකා</span></a></li>\n</ul>\n</details>\n</li>\n<li>\n<details>\n<summary><span class=\"ht__caret\" aria-hidden=\"true\"></span><span class=\"ht__grp\"><span class=\"ht__t\">සතර පරමාර්ථ</span></span></summary>\n<ul>\n<li><a class=\"ht__link\" href=\"{R}paramattha/index.html\"><span class=\"ht__t\">පටුන</span></a></li>\n<li><details><summary><span class=\"ht__caret\" aria-hidden=\"true\"></span><span class=\"ht__grp\"><span class=\"ht__t\">චිත්තය</span></span></summary><ul>\n<li><a class=\"ht__link\" href=\"{R}paramattha/index.html?v=citta\"><span class=\"ht__t\">පටුන</span></a></li><li><a class=\"ht__link\" href=\"{R}paramattha/index.html?v=citta#sec-vithi\"><span class=\"ht__t\">චිත්තවීථි</span></a></li></ul></details></li>\n<li><a class=\"ht__link\" href=\"{R}paramattha/index.html?v=caitasika\"><span class=\"ht__t\">චෛතසිකය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}paramattha/index.html?v=rupa\"><span class=\"ht__t\">රූපය</span></a></li>\n<li><a class=\"ht__link\" href=\"{R}paramattha/index.html?v=nibbana\"><span class=\"ht__t\">නිර්වාණය</span></a></li>\n</ul>\n</details>\n</li>\n</ul>\n</div>".replace(/\{R\}/g, ROOT);
  var MENU = "<div id=\"custom-menu\" class=\"hidden sp\" role=\"dialog\" aria-labelledby=\"sp-title\">\n    <div class=\"sp__bar\"><span id=\"sp-title\" class=\"sp__title\">සැකසුම්</span><button type=\"button\" class=\"sp__x\" onclick=\"toggleMenu()\" title=\"වසන්න\" aria-label=\"වසන්න\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 6l12 12M18 6L6 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg></button></div>\n    <div class=\"sp__sec sp__tones\"><i class=\"fa-solid fa-palette text-indigo-500\" aria-hidden=\"true\"></i><span class=\"sp__dots\" role=\"group\" aria-label=\"තේමාව\"><button type=\"button\" class=\"sp__dot sp__dot--leaf\" data-tone-set=\"leaf\" aria-pressed=\"false\" title=\"පුස්කොළ පැහැය\" aria-label=\"පුස්කොළ පැහැය\"></button><button type=\"button\" class=\"sp__dot sp__dot--sepia\" data-tone-set=\"sepia\" aria-pressed=\"false\" title=\"ලා දුඹුරු පැහැය\" aria-label=\"ලා දුඹුරු පැහැය\"></button><button type=\"button\" class=\"sp__dot sp__dot--green\" data-tone-set=\"green\" aria-pressed=\"false\" title=\"ලා කොළ පැහැය\" aria-label=\"ලා කොළ පැහැය\"></button><button type=\"button\" class=\"sp__dot sp__dot--dark\" data-tone-set=\"dark\" aria-pressed=\"false\" title=\"අඳුරු තේමාව\" aria-label=\"අඳුරු තේමාව\"></button><button type=\"button\" class=\"sp__dot sp__dot--auto\" data-tone-set=\"auto\" aria-pressed=\"false\" title=\"උපාංගයේ තේමාව අනුව\" aria-label=\"උපාංගයේ තේමාව අනුව\"></button></span><span hidden><i id=\"theme-toggle-icon\"></i></span></div>\n    <div class=\"sp__sec\" id=\"sp-ctl\"></div>\n    <div class=\"sp__list py-1\">\n        <button id=\"menu-install-btn\" class=\"hidden\" type=\"button\" onclick=\"menuAction('install')\"><i class=\"fa-solid fa-download text-green-600\" aria-hidden=\"true\"></i><span>යෙදුම install කරන්න</span></button>\n        <button type=\"button\" onclick=\"menuAction('rate')\"><i class=\"fa-solid fa-star text-yellow-500\" aria-hidden=\"true\"></i><span>මෙම යෙදුමට තරු යොදන්න</span></button>\n        <button type=\"button\" onclick=\"menuAction('share')\"><i class=\"fa-solid fa-share-nodes text-blue-500\" aria-hidden=\"true\"></i><span>මෙම යෙදුම බෙදාගන්න</span></button>\n        <button type=\"button\" onclick=\"menuAction('updates')\"><i class=\"fa-solid fa-clipboard-check text-green-600\" aria-hidden=\"true\"></i><span>නිවැරදි කළ කරුණු</span><span data-mxu-badge data-no-i18n class=\"hidden sp__badge\"></span></button>\n        <button type=\"button\" onclick=\"menuAction('help')\"><i class=\"fa-solid fa-circle-question text-purple-600\" aria-hidden=\"true\"></i><span>ඇප් එක භාවිත කරන ආකාරය</span></button>\n        <button type=\"button\" onclick=\"menuAction('feedback')\"><i class=\"fa-solid fa-comment-dots text-saffron-600\" aria-hidden=\"true\"></i><span>අදහස් එවන්න</span></button>\n        <button type=\"button\" onclick=\"menuAction('about')\"><i class=\"fa-solid fa-circle-info text-saffron-600\" aria-hidden=\"true\"></i><span>මෙම යෙදුම ගැන</span></button>\n        <a href=\"https://buddhistapps.vercel.app/\" target=\"_blank\" rel=\"noopener\" onclick=\"var m=document.getElementById('custom-menu'); if (m) m.classList.add('hidden');\"><i class=\"fa-solid fa-dharmachakra text-maroon-700 dark:text-saffron-400\" aria-hidden=\"true\"></i><span>අප ගැන</span><i class=\"fa-solid fa-arrow-up-right-from-square sp__ext\" aria-hidden=\"true\"></i></a>\n    </div>\n</div>";
  var TREEBTN = "<button id=\"home-tree-btn\" type=\"button\" onclick=\"toggleHomeTree()\" aria-haspopup=\"true\" aria-expanded=\"false\" aria-controls=\"home-tree\" class=\"ht-btn p-2 rounded-lg bg-maroon-800 hover:bg-maroon-700 text-saffron-200\" title=\"අන්තර්ගත රුක\" aria-label=\"අන්තර්ගත රුක\"><svg class=\"bo bo--menu\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><use href=\"#ic-menu\"/></svg><i class=\"fa-solid fa-caret-down ht-btn__caret\" aria-hidden=\"true\"></i></button>";
  var GEAR = "<button onclick=\"toggleMenu()\" class=\"ht-btn ht-btn--gear p-2 rounded-lg bg-maroon-800 hover:bg-maroon-700 text-saffron-200 ml-1\" title=\"සැකසුම්\" aria-label=\"සැකසුම්\">\n    <svg class=\"bo bo--gear\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><use href=\"#ic-gear\"/></svg>\n</button>";

  /* ── පිටුවේ මාතෘකාව සහ විශේෂ බොත්තම් එකතු කරගැනීම ── */
  var h1 = hdr.querySelector('h1');
  var grp = h1 && h1.parentElement;
  var titleNode = !h1 ? null : ((grp && grp !== hdr && !grp.classList.contains('justify-between') && !grp.querySelector('button,a')) ? grp : h1);
  var extras = [];
  Array.prototype.forEach.call(hdr.querySelectorAll('button, a'), function (el) {
    if (titleNode && titleNode.contains(el)) return;
    var oc = el.getAttribute('onclick') || '';
    if (/toggleDarkMode|toggleMenu|toggleHomeTree/.test(oc)) return;                    /* තේමාව: දැන් සැකසුම් මෙනුවේ */
    var href = el.getAttribute('href') || '';
    if (el.tagName === 'A' && /(^|\/)index\.html(#.*)?$/.test(href)) return;            /* මුල් පිටුවට / ආපසු: රුකේ තිබේ */
    if (el.tagName === 'A' && /^\.\.?\/?$/.test(href)) return;
    if (/scrollToTop/.test(oc)) return;                                                 /* ඉහළට: අවශ්‍ය නැත */
    extras.push(el);
  });

  /* ── නව ශීර්ෂය ── */
  var svg = document.createElement('div');
  svg.innerHTML = SYMS;
  document.body.insertBefore(svg.firstChild, document.body.firstChild);

  var header = document.createElement('header');
  header.className = 'home-header sticky top-0 z-30 bg-maroon-900 text-amber-100 shadow-md border-b-2 border-saffron-500';
  header.setAttribute('data-mx-site-header', '');
  header.innerHTML =
    '<div class="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">' +
    '<div class="flex items-center space-x-2 space-x-reverse">' + TREEBTN + '</div>' +
    '<form class="hs-wrap" role="search" onsubmit="return false" data-no-i18n>' +
    '<i class="fa-solid fa-magnifying-glass hs-ico" aria-hidden="true"></i>' +
    '<input id="hs-q" class="hs-input" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false">' +
    '<button type="button" id="hs-x" class="hs-x hidden" aria-label="✕">✕</button></form>' +
    GEAR + '</div>';

  /* පිටුවේ මාතෘකාව (h1) screen-reader සඳහා පමණක් තබයි */
  if (h1) { h1.className = 'sr-only'; header.appendChild(h1); }

  hdr.parentNode.insertBefore(header, hdr);
  hdr.parentNode.removeChild(hdr);

  /* ── මෙනුව, රුක, සෙවුම් ප්‍රතිඵල පැනලය ── */
  var wrap = document.createElement('div');
  wrap.innerHTML = MENU + TREE;
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  var list = document.querySelector('#custom-menu .sp__list');
  extras.slice().reverse().forEach(function (el) {
    var label = el.getAttribute('title') || '';
    el.className = '';
    el.removeAttribute('title');
    var i = el.querySelector('i'); if (i) i.className = i.className.replace(/\btext-\S+/g, '');
    var span = document.createElement('span'); span.textContent = label; el.appendChild(span);
    if (list) list.insertBefore(el, list.firstChild);
  });
  var panel = document.createElement('section');
  panel.id = 'hs-panel'; panel.className = 'hs-panel hs-panel--overlay'; panel.hidden = true;
  panel.setAttribute('aria-live', 'polite'); panel.setAttribute('data-no-i18n', '');
  panel.innerHTML = '<div class="sr-chips" id="hs-chips" role="group"></div><p class="sr-count" id="hs-count"></p><div id="hs-list"></div>';
  document.body.appendChild(panel);
  function place() { panel.style.top = header.getBoundingClientRect().bottom + 'px'; }
  place(); window.addEventListener('resize', place);
  panel.addEventListener('transitionend', place);
  new MutationObserver(place).observe(panel, { attributes: true, attributeFilter: ['hidden'] });

  /* ── පරමාර්ථ මාරුව (.pm-sw) සහ පිටුවේ කොටස් (.ca-secnav): දුරකථන තිරවලදී “පටුන” බොත්තමක් —
        එබූ විට ලැයිස්තුව පහළට විවෘත වේ (paramattha.css) ── */
  function tocButton(nav, id, showCurrent) {
    if (!nav || (nav.previousElementSibling && nav.previousElementSibling.classList.contains('pm-toc'))) return;
    nav.id = nav.id || id;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pm-toc';
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', nav.id);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
      '<span class="pm-toc__t">පටුන</span>' + (showCurrent ? '<span class="pm-toc__cur" data-no-i18n></span>' : '') +
      '<svg class="pm-toc__caret" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    nav.parentNode.insertBefore(b, nav);
    function isOpen() { return nav.classList.contains('is-open'); }
    function set(open) { nav.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open)); }
    b.addEventListener('click', function () {
      set(!isOpen());
      if (isOpen()) nav.scrollIntoView({ block: 'nearest', behavior: 'smooth' });   /* ලැයිස්තුව සම්පූර්ණයෙන් තිරයට */
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a, button'); if (!a) return;
      if (a.classList.contains('is-cur') && b.offsetParent) e.preventDefault();   /* දැනට සිටින පිටුව — ලැයිස්තුව වැසීම පමණයි */
      set(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { set(false); b.focus(); } });
    if (!showCurrent) return;
    /* පිටුව මත පාවෙන ලැයිස්තුව — පිටත එබූ විටද වැසේ */
    document.addEventListener('click', function (e) { if (isOpen() && !nav.contains(e.target) && !b.contains(e.target)) set(false); });
    /* දැනට තේරූ කොටසේ නම (භාෂාව මාරු වූ විටද යාවත්කාලීන වේ) */
    var cur = b.querySelector('.pm-toc__cur');
    function sync() {
      var s = nav.querySelector('[aria-selected="true"]'), t = s ? s.textContent.trim() : '';
      if (cur.textContent !== t) cur.textContent = t;
    }
    new MutationObserver(sync).observe(nav, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-selected'] });
    sync();
  }
  window.MX_TOC = tocButton;   /* පසුව එක් කරන කොටස් සඳහා (pages/paramattha.js) */
  document.addEventListener('DOMContentLoaded', function () {
    tocButton(document.querySelector('nav.pm-sw'), 'pm-sw', false);
    tocButton(document.querySelector('.ca-secbar .ca-secnav'), 'ca-secnav', true);
  });

  /* ── සැකසුම් මෙනුවේ ක්‍රියා (මුල් පිටුවේ app.js නොමැති පිටු සඳහා) ── */
  if (typeof window.toggleMenu !== 'function') {
    window.toggleMenu = function () { var m = document.getElementById('custom-menu'); if (m) m.classList.toggle('hidden'); };
    document.addEventListener('click', function (e) {
      var m = document.getElementById('custom-menu');
      if (!m || m.classList.contains('hidden')) return;
      if (!m.contains(e.target) && !e.target.closest('button[onclick="toggleMenu()"]')) m.classList.add('hidden');
    });
  }
  if (typeof window.menuAction !== 'function') {
    var PKG = 'app.vercel.matika_snowy.twa';
    /* ඇප් අයිකනය බෙදාගැනීමට කලින්ම සූදානම් කරයි (click එකේදී fetch කළහොත් share අවසරය නැති විය හැක) */
    var shareIcon = null;
    var prepIcon = function () {
      try {
        if (!navigator.canShare || !window.fetch || typeof File !== 'function') return;
        fetch(ROOT + 'assets/icons/share-icon.jpg').then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
          if (!b) return;
          var f = new File([b], 'matika.jpg', { type: 'image/jpeg' });
          if (navigator.canShare({ files: [f] })) shareIcon = f;
        }).catch(function () {});
      } catch (e) {}
    };
    if (document.readyState === 'complete') setTimeout(prepIcon, 1500);
    else window.addEventListener('load', function () { setTimeout(prepIcon, 1500); });
    window.menuAction = function (a) {
      var m = document.getElementById('custom-menu'); if (m) m.classList.add('hidden');
      if (a === 'about' || a === 'help' || a === 'updates') { location.href = ROOT + a + '.html'; return; }
      if (a === 'feedback') { location.href = ROOT + 'index.html?feedback=1'; return; }
      var nat = (window.MatikaNative && typeof window.MatikaNative === 'object') ? window.MatikaNative : null;
      if (a === 'rate' && !window.MX_RATE_DIRECT) {
        /* කාඩ්පත (rate-card.js) පූරණය කර පෙන්වයි; අසාර්ථක නම් කෙලින්ම Play Store */
        if (window.MX_RATE) { window.MX_RATE.open(); return; }
        var sc = document.createElement('script');
        sc.src = ROOT + 'assets/js/rate-card.js';
        sc.onload = function () { if (window.MX_RATE) window.MX_RATE.open(); else { window.MX_RATE_DIRECT = 1; window.menuAction('rate'); window.MX_RATE_DIRECT = 0; } };
        sc.onerror = function () { window.MX_RATE_DIRECT = 1; window.menuAction('rate'); window.MX_RATE_DIRECT = 0; };
        document.head.appendChild(sc);
        return;
      }
      if (a === 'rate') {
        var u = 'https://play.google.com/store/apps/details?id=' + PKG;
        if (nat && typeof nat.openPlayStore === 'function') { try { nat.openPlayStore(); return; } catch (e) {} }
        try {
          if (/android/i.test(navigator.userAgent)) location.href = 'intent://details?id=' + PKG + '#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=' + encodeURIComponent(u) + ';end';
          else window.open(u, '_blank', 'noopener');
        } catch (e) { window.open(u, '_blank', 'noopener'); }
        return;
      }
      if (a === 'share') {
        var h = location.hostname || '';
        var pub = (/^https?:$/i.test(location.protocol) && h && h.indexOf('androidplatform') < 0 &&
                   h.indexOf('tauri') < 0 && h !== 'localhost' && h !== '127.0.0.1')
          ? location.href : 'https://matika-snowy.vercel.app/';
        var d = { title: 'අභිධර්ම මාතිකා අධ්‍යයනය', text:
          '🪷 අභිධර්ම මාතිකා අධ්‍යයනය 🪷\n\n' +
          'අභිධර්ම පිටකයේ මූලය වූ අභිධර්මාතිකාව පහසුවෙන් අධ්‍යයනය කරන්න.\n' +
          ' *සබ්බත්ථික,\n' +
          ' *තික මාතිකා 22,\n' +
          ' *දුක මාතිකා 100 සහ\n' +
          ' *සුත්තන්ත මාතිකා 42 යන මාතිකා ධර්මයන් හි සෑම පදයක්ම — ස්වරූපාර්ථ, ස්කන්ධ, ආයතන, ධාතු සහ සත්‍ය විභාගය සමග — පියවරෙන් පියවර අධ්‍යයනය කළ හැක. ' +
          'සිත්, චෛතසික, රූප සහ නිර්වාණය හා ඒවායේ වර්ගීකරණය සමග පරමාර්ථ ධර්මයන් පිළිබඳ මූලික විස්තර ද ඇතුළත් වේ.\n\n' +
          '📲 Android (Play Store):\nhttps://play.google.com/store/apps/details?id=' + PKG + '\n\n' +
          '💻 Windows (Microsoft Store):\nhttps://apps.microsoft.com/detail/9NK4S2316VW2\n\n' +
          '🌐 වෙබ් අඩවිය:\n' + pub + '\n\n🪷 "සබ්බදානං ධම්මදානං ජිනාති" 🙏🙏🙏' };
        if (nat && typeof nat.shareApp === 'function') { try { nat.shareApp(d.text); return; } catch (e) {} }
        var copy = function () { if (navigator.clipboard) navigator.clipboard.writeText(d.text).catch(function () {}); };
        if (navigator.share) {
          var wi = shareIcon ? { title: d.title, text: d.text, files: [shareIcon] } : d;
          navigator.share(wi).catch(function (err) {
            if (err.name === 'AbortError') return;
            if (wi !== d) navigator.share(d).catch(function (e2) { if (e2.name !== 'AbortError') copy(); });
            else copy();
          });
        } else copy();
      }
    };
  }
  if (typeof window.toggleDarkMode !== 'function') {
    window.toggleDarkMode = function () {
      var h = document.documentElement, dk = !h.classList.contains('dark');
      h.classList.toggle('dark', dk);
      try { localStorage.setItem('abhidhamma_theme', dk ? 'dark' : 'light'); } catch (e) {}
    };
  }

  /* ── රුක සහ සෙවුම් පූරණය ── */
  function load(src) { var s = document.createElement('script'); s.src = ROOT + src; document.body.appendChild(s); }
  load('assets/js/settings-panel.js');
  load('assets/js/font-size.js');
  load('assets/js/home-tree.js');
  load('assets/js/home-search.js');
})();
