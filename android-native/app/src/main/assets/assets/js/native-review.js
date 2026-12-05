// ============================================================
// native-review.js — Play Store "තරු දීම" ඉල්ලීමේ කාඩ්පත (Android ඇප් එකේ පමණක්)
//   • window.MatikaNative ඇති විට පමණක් (වෙබ් අඩවිය / Windows / macOS / Linux හි නොපෙනේ).
//   • දින 5ක් (වෙනස් දින) ඇප් එක භාවිත කර, පාඩම් පිටු 15ක් බැලූ පසු පමණක්.
//   • කියවමින් සිටින අතරතුර නොව, මුල් පිටුවට පැමිණි විට (ස්වාභාවික නැවතීමක) පමණක්.
//   • බොත්තම් තුනක්: "තරු යොදන්න" (Play Store පිටුව — නැවත නොපෙන්වයි) /
//     "පසුව" (දින 18කට පසු නැවත, උපරිම 3 වතාවක්) / "එපා" (නැවත කිසිදා නොපෙන්වයි).
//   • Google Play නීති: ත්‍යාග නැත; "කැමතිද?" අසා පෙරීමක් (review gating) නැත; තරු 5ක් ඉල්ලන්නේ නැත.
//   • "තරු යොදන්න" මගින් Play Store පිටුව විවෘත කරයි (In-App Review කවුළුව quota නිසා
//     සමහර විට කිසිවක් නොපෙන්වන බැවින්, බොත්තමක් එබූ පසු සැමවිටම යමක් පෙනීමට).
//   • පාඨ සිංහලෙන්; අනෙක් භාෂා *-common.js ශබ්දකෝෂ මගින් (i18n.js) පරිවර්තනය වේ.
//   • window.MX_REVIEW.ask() — අවශ්‍ය තැනකින් කෙලින්ම In-App Review ඉල්ලීමට.
//   • prepare-assets.mjs මගින් සෑම HTML පිටුවකටම එක් කරයි.
// ============================================================
(function () {
  'use strict';
  var N = window.MatikaNative;
  if (!N || typeof N.openPlayStore !== 'function') return;

  var KEY = 'mx-review';
  var MIN_DAYS = 5;          // භාවිත කළ වෙනස් දින ගණන
  var MIN_VIEWS = 15;        // බැලූ පාඩම් පිටු ගණන
  var LATER_DAYS = 18;       // "පසුව" එබූ පසු නැවත පෙන්වීමට පෙර දින
  var MAX_SHOWS = 3;         // උපරිම පෙන්වීම් වාර

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  window.MX_REVIEW = {
    ask: function () {
      var s = load(); s.status = 'rated'; s.at = Date.now(); save(s);
      try { if (typeof N.requestReview === 'function') N.requestReview(); else N.openPlayStore(); } catch (e) {}
    },
    state: load
  };

  var s = load();
  // පැරණි අනුවාදය (In-App Review ස්වයංක්‍රීයව කැඳවූ) දැනටමත් ඉල්ලා ඇත්නම් නැවත නොඉල්ලයි
  if (s.done && !s.status) s.status = 'asked';

  // භාවිතය සටහන් කිරීම
  var t = today();
  if (s.lastDay !== t) { s.days = (s.days || 0) + 1; s.lastDay = t; }
  var p = location.pathname || '';
  if (p.indexOf('/matika/') >= 0 || p.indexOf('/paramattha/') >= 0) s.views = (s.views || 0) + 1;
  save(s);

  if (s.status) return;
  if ((s.days || 0) < MIN_DAYS || (s.views || 0) < MIN_VIEWS) return;
  if ((s.shows || 0) >= MAX_SHOWS) return;
  if (s.next && Date.now() < s.next) return;
  // මුල් පිටුවේ පමණක් (පාඩමක් කියවා අවසන් වී ආපසු පැමිණි විට)
  if (!/(\/|\/index\.html)$/.test(p) || /\/(matika|paramattha)\//.test(p)) return;

  function css() {
    if (document.getElementById('mxa-css')) return;
    var st = document.createElement('style');
    st.id = 'mxa-css';
    st.textContent =
      '#mxa-card{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147482980;width:min(92vw,420px);box-sizing:border-box;' +
      'padding:16px 16px 12px;border-radius:16px;background:#fffbeb;color:#3f0a0c;border:2px solid #f59e0b;box-shadow:0 12px 32px -6px rgba(0,0,0,.45);' +
      'font-family:inherit;line-height:1.55;animation:mxa-in .3s ease-out}' +
      'html.dark #mxa-card{background:#1e293b;color:#fde68a;border-color:#b45309}' +
      '#mxa-card h2{margin:0 0 6px;font-size:16px;font-weight:700}' +
      '#mxa-card p{margin:0 0 12px;font-size:13.5px;opacity:.92}' +
      '#mxa-card .mxa-b{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}' +
      '#mxa-card button{all:unset;box-sizing:border-box;cursor:pointer;padding:8px 14px;border-radius:10px;font-size:13.5px;font-weight:700;text-align:center}' +
      '#mxa-card .mxa-rate{background:#b45309;color:#fff;flex:1 1 100%}' +
      '#mxa-card .mxa-rate:hover,#mxa-card .mxa-rate:focus-visible{background:#92400e}' +
      '#mxa-card .mxa-later,#mxa-card .mxa-no{color:inherit;opacity:.85}' +
      '#mxa-card .mxa-later:hover,#mxa-card .mxa-no:hover{background:rgba(180,83,9,.12)}' +
      '#mxa-card button:focus-visible{outline:2.5px solid #f59e0b;outline-offset:2px}' +
      '@keyframes mxa-in{from{opacity:0;transform:translate(-50%,14px)}to{opacity:1;transform:translate(-50%,0)}}' +
      '@media (prefers-reduced-motion:reduce){#mxa-card{animation:none}}';
    document.head.appendChild(st);
  }

  function show() {
    // වෙනත් දැනුම්දීමක් (යාවත්කාලීන කිරීම / නිවැරදි කළ කරුණු / නව අනුවාදය) පෙනේ නම් මෙවර නොපෙන්වයි
    if (document.getElementById('mxa-card') || document.getElementById('mxu-notice') ||
        document.getElementById('sw-update') || document.querySelector('.m-sheet.is-open, #home-tree:not([hidden])')) return;
    css();
    var c = document.createElement('div');
    c.id = 'mxa-card';
    c.setAttribute('role', 'region');
    c.setAttribute('aria-label', 'ඇප් එක ඇගයීම');
    c.innerHTML =
      '<h2>🙏 ඔබේ ධර්ම අධ්‍යයනයට මෙය උපකාරී වේද?</h2>' +
      '<p>අභිධම්ම මාතිකා ඇප් එක ඔබට ප්‍රයෝජනවත් නම්, Play Store හි තරු යොදා කෙටි අදහසක් ලියන්න. එවිට ධර්මය හදාරන තවත් අයට මෙය පහසුවෙන් සොයා ගත හැකියි. ඔබේ අවංක අදහස ඇප් එක දියුණු කිරීමටද උපකාරී වේ.</p>' +
      '<div class="mxa-b">' +
        '<button type="button" class="mxa-rate">⭐ තරු යොදන්න</button>' +
        '<button type="button" class="mxa-later">පසුව</button>' +
        '<button type="button" class="mxa-no">එපා</button>' +
      '</div>';
    document.body.appendChild(c);

    var st = load();
    st.shows = (st.shows || 0) + 1;
    st.next = Date.now() + LATER_DAYS * 86400000;   // නොසලකා හැරියහොත් ද "පසුව" ලෙස සලකයි
    save(st);

    function close() { c.remove(); }
    c.querySelector('.mxa-rate').addEventListener('click', function () {
      var x = load(); x.status = 'rated'; x.at = Date.now(); save(x); close();
      try { N.openPlayStore(); } catch (e) {}
    });
    c.querySelector('.mxa-later').addEventListener('click', function () {
      var x = load(); x.next = Date.now() + LATER_DAYS * 86400000; save(x); close();
    });
    c.querySelector('.mxa-no').addEventListener('click', function () {
      var x = load(); x.status = 'never'; save(x); close();
    });
  }

  // පිටුව සැකසී, අනෙක් දැනුම්දීම් පෙනීමට ඉඩ දී (තත්පර 4කට පසු)
  function start() { setTimeout(show, 4000); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
