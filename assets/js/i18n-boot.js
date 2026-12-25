/* ============================================================
   i18n-boot.js — පිටුවේ <head> හි (සමමුහුර්තව) පූරණය වේ. i18n.js ට පෙර.
   ප්‍රශ්නය: සිංහල නොවන භාෂාවකදී පිටුව මුලින් සිංහලෙන් ඇඳී, ඉන්පසු පරිවර්තනයට
            මාරු වීම නිසා සෑම පිටු මාරුවකදීම "සෙලවීමක් / load වන ස්වභාවයක්" පෙනුණි.
   විසඳුම:
   • තෝරාගත් භාෂාව වහාම <html> මත සලකුණු කරයි (lang-xx, lang-tr) — අකුරු/රේඛා උස
     පළමු ඇඳීමේ සිටම නිවැරදියි.
   • පරිවර්තනය යෙදෙන තුරු body සඟවයි (mx-i18n-wait); i18n.js පරිවර්තනය කළ සැණින්
     පෙන්වයි. ආරක්ෂාවට තත්පර 2.5කින් කෙසේ හෝ පෙන්වයි.
   • භාෂා ශබ්දකෝෂ ගොනු සහ අකුරු (fonts) <head> සිටම පූර්ව-පූරණය (preload) කරයි.
   • භාෂා ගොනු ලැයිස්තුව (AVAILABLE) — නව පරිවර්තන ගොනුවක් සූදානම් වූ විට මෙහි ලියන්න.
   ============================================================ */
(function () {
  'use strict';
  if (window.MX_I18N_BOOT) return;

  var SCRIPT = document.currentScript && document.currentScript.src;
  var ROOT = SCRIPT ? SCRIPT.replace(/assets\/js\/i18n-boot\.js(\?.*)?$/, '') : './';
  var CODES = ['si', 'en', 'my', 'zh', 'zh-Hant'];

  /* බිඳෙන ගොනු (404) පූරණය නොකිරීමට: සූදානම් වූ පරිවර්තන ගොනු මෙහි ලියන්න. */
  var AVAILABLE = {
    my: ['my-app.js', 'my-common.js', 'my-duka.js', 'my-paramattha.js', 'my-paramattha2.js', 'my-paramattha3.js',
         'my-matika.js', 'my-sabbattika.js', 'my-suttanta.js', 'my-tika.js', 'my-nibbana.js', 'my-vithi.js', 'my-paramattha4.js', 'my-pali.js'],
    zh: ['zh-app.js', 'zh-common.js', 'zh-sabbattika.js', 'zh-tika.js', 'zh-duka.js', 'zh-suttanta.js', 'zh-matika.js', 'zh-paramattha.js', 'zh-paramattha3.js', 'zh-paramattha2.js', 'zh-nibbana.js', 'zh-vithi.js', 'zh-paramattha4.js', 'zh-pali.js'],
    'zh-Hant': ['zh-Hant-app.js', 'zh-Hant-common.js', 'zh-Hant-sabbattika.js', 'zh-Hant-tika.js', 'zh-Hant-duka.js', 'zh-Hant-suttanta.js', 'zh-Hant-matika.js', 'zh-Hant-paramattha.js', 'zh-Hant-paramattha3.js', 'zh-Hant-paramattha2.js', 'zh-Hant-nibbana.js', 'zh-Hant-vithi.js', 'zh-Hant-paramattha4.js', 'zh-Hant-pali.js']
  };

  /* මියන්මාර් අකුරු (චීන සඳහා පද්ධතියේ අකුරු — විශාල CJK webfont බාගත නොකරයි) */
  var FONTS = {
    my: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;600;700&display=swap'
  };

  /* එම පිටුවට අවශ්‍ය පරිවර්තන ගොනු (English + තෝරාගත් භාෂාව) */
  function files(lang) {
    var p = location.pathname;
    var out = ['en-common.js', 'en-app.js'];
    if (/\/paramattha\//.test(p)) out.push('en-paramattha.js', 'en-paramattha2.js', 'en-paramattha3.js', 'en-paramattha4.js');
    if (/\/paramattha\/(index\.html)?$/.test(p)) out.push('en-nibbana.js', 'en-vithi.js');
    if (/\/matika\//.test(p)) out.push('en-matika.js', 'en-pali.js');
    if (/\/matika\/(index\.html)?$/.test(p)) {        /* එකම පිටුවේ කොටස් (pages/matika.js) — දැනට අවශ්‍ය කොටසේ පමණි */
      var v = window.MATIKA_NEXT || (/[?&]v=(tika|duka|suttanta)\b/.exec(location.search) || [])[1] || 'sabbattika';
      out.push('en-' + v + '.js');
    }
    if (lang !== 'en' && lang !== 'si') {
      var ok = AVAILABLE[lang] || [];
      out.slice().forEach(function (f) {
        var g = f.replace(/^en-/, lang + '-');
        if (ok.indexOf(g) >= 0) out.push(g);
      });
    }
    return out;
  }

  var fontAdded = {};
  function font(lang) {
    var code = lang;
    if (!FONTS[code] || fontAdded[code] || !document.head) return;
    fontAdded[code] = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = FONTS[code];
    document.head.appendChild(l);
  }

  var preloaded = {};
  function preload(lang) {
    if (lang === 'si' || !document.head) return;
    files(lang).forEach(function (f) {
      if (preloaded[f]) return;
      preloaded[f] = true;
      var l = document.createElement('link');
      l.rel = 'preload'; l.as = 'script'; l.href = ROOT + 'assets/i18n/' + f;
      document.head.appendChild(l);
    });
  }

  var q = /[?&]lang=(en|si|my|zh-Hant|zh)\b/.exec(location.search);
  var saved = null;
  try { saved = localStorage.getItem('matika-lang'); } catch (e) {}
  var lang = (q && q[1]) || saved || 'si';
  if (CODES.indexOf(lang) < 0) lang = 'si';

  var html = document.documentElement;
  /* Browser එකෙන් install කිරීමේ අවස්ථාව අල්ලා තබයි — බොත්තම settings-panel.js හි */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.MX_BIP = e;
  });
  /* තෝරාගත් පිටු පැහැය (settings-panel.js) — පළමු ඇඳීමට පෙර යොදයි */
  try { var tone = localStorage.getItem('mx_tone'); if (tone === 'sepia' || tone === 'green') html.setAttribute('data-tone', tone); } catch (e) {}
  /* බොත්තම් එබීමේ ප්‍රමාදය (double-tap zoom බලාපොරොත්තුව) ඉවත් කිරීම */
  var st = document.createElement('style');
  st.textContent =
    'html.mx-i18n-wait body{visibility:hidden!important}' +
    'a,button,summary,label,select,input,[role="button"],[onclick]{touch-action:manipulation}';
  (document.head || html).appendChild(st);

  /* ---------- පිටුව "එකවර" පෙන්වීම ----------
     පිටුවේ කොටස් කෑලි කෑලි ඇඳෙමින් (header → අන්තර්ගතය → JS මගින් සාදන ලැයිස්තු) සහ
     fade/slide සජීවිකරණ සමඟ පෙනීම "load වන" හැඟීමක් ඇති කළේය. දැන් පිටුව සම්පූර්ණයෙන්
     සැකසී (DOMContentLoaded හසුරුවන්නන් සියල්ල ධාවනය වී, පරිවර්තනයද යෙදී) අවසන් වූ පසු
     එකවරම පෙන්වයි; පිටුව විවෘත වන විට ඇති ඇතුළුවීමේ සජීවිකරණ ඉවත් කරයි. */
  var dcl = false;
  document.addEventListener('DOMContentLoaded', function () { dcl = true; });

  /* Android ඇප් එක: පැරණි තිරයේ රූපය (cover) ඉවත් කිරීමට සංඥාව */
  function nativeReady() {
    try { if (window.MatikaNative && window.MatikaNative.pageReady) window.MatikaNative.pageReady(); } catch (e) {}
  }
  /* Back මගින් මතකයේ (bfcache) සිට නැවත පෙන්වූ පිටුව — scripts නැවත ධාවනය නොවේ */
  window.addEventListener('pageshow', function (e) { if (e.persisted) nativeReady(); });

  var timer = null, shown = false;
  function show() {
    if (shown) return;
    shown = true;
    clearTimeout(timer);
    /* පිටුව විවෘත වන විට පමණක් ඇති ඇතුළුවීමේ සජීවිකරණ (fade-in / slide) — ඉවත් කරයි */
    try {
      var els = document.querySelectorAll('.fade-in,.fade-in-up');
      for (var i = 0; i < els.length; i++) els[i].classList.remove('fade-in', 'fade-in-up');
    } catch (e) {}
    html.classList.remove('mx-i18n-wait');
    nativeReady();
  }
  function reveal() {
    if (shown) return;
    /* DOMContentLoaded තවම නැත්නම්: පිටුවේ හසුරුවන්නන් (ලැයිස්තු ඇඳීම) අවසන් වූ පසුව */
    if (!dcl && document.readyState !== 'complete') {
      document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 0); });
      return;
    }
    show();
  }

  html.classList.add('mx-i18n-wait');
  /* i18n.js කිසියම් හේතුවකින් පූරණය නොවුණහොත් පිටුව සදහටම සැඟවී නොසිටීමට */
  timer = setTimeout(show, 2500);

  if (lang !== 'si') {
    html.setAttribute('lang', lang);
    html.classList.add('lang-' + lang, 'lang-tr');
    preload(lang);
    font(lang);
    /* i18n.js සහ ශබ්දකෝෂ HTML පිටුව parse වන අතරතුරම පූරණය / ක්‍රියාත්මක කරයි —
       DOMContentLoaded වන විට පරිවර්තනය දැනටමත් බොහෝ දුරට අවසන් (පෙර: ඉන් පසුව පමණක් ආරම්භ විය) */
    var sc = document.createElement('script');
    sc.src = ROOT + 'assets/js/i18n.js';
    sc.async = false;
    (document.head || html).appendChild(sc);
  }

  window.MX_I18N_BOOT = {
    lang: lang,
    root: ROOT,
    files: files,
    font: font,
    preload: preload,
    reveal: reveal
  };
})();
