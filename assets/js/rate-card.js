/* ============================================================
   rate-card.js — "මෙම යෙදුමට තරු යොදන්න" කාඩ්පත
   • සැකසුම් මෙනුවේ "මෙම යෙදුමට තරු යොදන්න" එබූ විට පමණක් පෙනේ
     (ඇප් එක භාවිත කරන අතරතුර ස්වයංක්‍රීයව කිසිදා නොපෙන්වයි).
   • "⭐ තරු යොදන්න" → Play Store පිටුව (Android ඇප් එකේ Play Store ඇප් එක කෙලින්ම).
   • Google Play නීති: ත්‍යාග නැත; "කැමතිද?" අසා පෙරීමක් නැත; තරු 5ක් ඉල්ලන්නේ නැත.
   • පාඨ සිංහලෙන්; අනෙක් භාෂා *-common.js ශබ්දකෝෂ මගින් (i18n.js) පරිවර්තනය වේ.
   • app.js සහ site-header.js හි menuAction('rate') මගින් අවශ්‍ය විට පමණක් පූරණය කරයි.
   ============================================================ */
(function () {
  'use strict';
  if (window.MX_RATE) return;
  var PKG = 'app.vercel.matika_snowy.twa';
  var URL = 'https://play.google.com/store/apps/details?id=' + PKG;

  function goStore() {
    var n = null;
    try { n = (window.MatikaNative && typeof window.MatikaNative === 'object') ? window.MatikaNative : null; } catch (e) {}
    if (n && typeof n.openPlayStore === 'function') { try { n.openPlayStore(); return; } catch (e) {} }
    try {
      if (/android/i.test(navigator.userAgent)) {
        location.href = 'intent://details?id=' + PKG + '#Intent;scheme=market;package=com.android.vending;' +
          'S.browser_fallback_url=' + encodeURIComponent(URL) + ';end';
      } else {
        window.open(URL, '_blank', 'noopener');
      }
    } catch (e) { window.open(URL, '_blank', 'noopener'); }
  }

  function css() {
    if (document.getElementById('mxr-css')) return;
    var st = document.createElement('style');
    st.id = 'mxr-css';
    st.textContent =
      '#mxr-scrim{position:fixed;inset:0;z-index:2147482970;background:rgba(0,0,0,.45);animation:mxr-fade .2s ease-out}' +
      '#mxr-card{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147482980;width:min(92vw,420px);box-sizing:border-box;' +
      'padding:18px 18px 14px;border-radius:16px;background:#fffbeb;color:#3f0a0c;border:2px solid #f59e0b;box-shadow:0 16px 40px -8px rgba(0,0,0,.5);' +
      'font-family:inherit;line-height:1.55;animation:mxr-in .25s ease-out}' +
      'html.dark #mxr-card{background:#1e293b;color:#fde68a;border-color:#b45309}' +
      '#mxr-card h2{margin:0 0 8px;font-size:16.5px;font-weight:700}' +
      '#mxr-card p{margin:0 0 14px;font-size:14px;opacity:.92}' +
      '#mxr-card .mxr-b{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}' +
      '#mxr-card button{all:unset;box-sizing:border-box;cursor:pointer;padding:9px 14px;border-radius:10px;font-size:14px;font-weight:700;text-align:center}' +
      '#mxr-card .mxr-rate{background:#b45309;color:#fff;flex:1 1 100%}' +
      '#mxr-card .mxr-rate:hover,#mxr-card .mxr-rate:focus-visible{background:#92400e}' +
      '#mxr-card .mxr-close{color:inherit;opacity:.85}' +
      '#mxr-card .mxr-close:hover{background:rgba(180,83,9,.12)}' +
      '#mxr-card button:focus-visible{outline:2.5px solid #f59e0b;outline-offset:2px}' +
      '@keyframes mxr-in{from{opacity:0;transform:translate(-50%,-46%)}to{opacity:1;transform:translate(-50%,-50%)}}' +
      '@keyframes mxr-fade{from{opacity:0}to{opacity:1}}' +
      '@media (prefers-reduced-motion:reduce){#mxr-card,#mxr-scrim{animation:none}}';
    document.head.appendChild(st);
  }

  function open() {
    if (document.getElementById('mxr-card')) return;
    css();
    var scrim = document.createElement('div');
    scrim.id = 'mxr-scrim';
    var c = document.createElement('div');
    c.id = 'mxr-card';
    c.setAttribute('role', 'dialog');
    c.setAttribute('aria-modal', 'true');
    c.setAttribute('aria-labelledby', 'mxr-title');
    c.innerHTML =
      '<h2 id="mxr-title">🙏 ඔබේ ධර්ම අධ්‍යයනයට මෙය උපකාරී වේද?</h2>' +
      '<p>අභිධම්ම මාතිකා ඇප් එක ඔබට ප්‍රයෝජනවත් නම්, Play Store හි තරු යොදා කෙටි අදහසක් ලියන්න. එවිට ධර්මය හදාරන තවත් අයට මෙය පහසුවෙන් සොයා ගත හැකියි. ඔබේ අවංක අදහස ඇප් එක දියුණු කිරීමටද උපකාරී වේ.</p>' +
      '<div class="mxr-b">' +
        '<button type="button" class="mxr-rate">⭐ තරු යොදන්න</button>' +
        '<button type="button" class="mxr-close">දැන් නොවේ</button>' +
      '</div>';
    document.body.appendChild(scrim);
    document.body.appendChild(c);
    var prev = document.activeElement;
    function close() {
      c.remove(); scrim.remove();
      document.removeEventListener('keydown', onKey);
      try { if (prev && prev.focus) prev.focus(); } catch (e) {}
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    scrim.addEventListener('click', close);
    c.querySelector('.mxr-close').addEventListener('click', close);
    c.querySelector('.mxr-rate').addEventListener('click', function () { close(); goStore(); });
    try { c.querySelector('.mxr-rate').focus(); } catch (e) {}
  }

  window.MX_RATE = { open: open, goStore: goStore };
})();
