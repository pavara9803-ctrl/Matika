/* ============================================================
   settings-panel.js — දකුණු පසින් විවෘත වන සැකසුම් පැනලය (#custom-menu), සියලු පිටුවල
   • තේමා වර්ණ: පුස්කොළ (පෙරනිමි) / ලා දුඹුරු / ලා කොළ / අඳුරු / උපාංගය අනුව
     - abhidhamma_theme: 'light' | 'dark' | (නැත = උපාංගය අනුව) — පිටුවල පවතින තේමා කේතය මෙයම කියවයි
     - mx_tone: 'sepia' | 'green' — ආලෝක තේමාවේ පිටු පැහැය (i18n-boot.js මුලින්ම යොදයි)
   • “යෙදුම install කරන්න”: browser එකෙන් විවෘත කළ සියලු පිටුවල. Browser එක install කවුළුව දෙන්නේ නම්
     (beforeinstallprompt — i18n-boot.js) එය විවෘත කරයි; නැත්නම් එම browser එකේ පියවර පෙන්වයි
   • පිටත ආවරණය සහ Esc මගින් වැසීම
   ============================================================ */
(function () {
  'use strict';
  var html = document.documentElement, mq = window.matchMedia('(prefers-color-scheme: dark)');
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  function current() {
    var t = get('abhidhamma_theme'), tone = get('mx_tone');
    if (!t) return 'auto';
    if (t === 'dark') return 'dark';
    return tone === 'sepia' || tone === 'green' ? tone : 'leaf';
  }
  function mark() {
    var c = current();
    Array.prototype.forEach.call(document.querySelectorAll('[data-tone-set]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-tone-set') === c));
    });
  }
  function setTone(t) {
    var theme = t === 'auto' ? null : t === 'dark' ? 'dark' : 'light';
    put('abhidhamma_theme', theme); put('theme', theme); put('samprayoga_theme', null);
    var tone = t === 'sepia' || t === 'green' ? t : null;
    put('mx_tone', tone);
    if (tone) html.setAttribute('data-tone', tone); else html.removeAttribute('data-tone');
    html.classList.toggle('dark', t === 'dark' || (t === 'auto' && mq.matches));
    mark();
  }

  /* ── Browser එකෙන් install කිරීම ── */
  function isApp() {
    return !!window.MatikaNative || !!window.__TAURI__ || html.classList.contains('is-desktop-app') || !/^https?:$/.test(location.protocol) ||
      /androidplatform\.net$|^tauri\.localhost$/.test(location.hostname) || navigator.standalone === true ||
      /^android-app:/.test(document.referrer) || window.matchMedia('(display-mode: standalone)').matches;
  }
  function steps() {
    var u = navigator.userAgent, ios = /iPad|iPhone|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1);
    if (/FBAN|FBAV|Instagram|; wv\)/.test(u)) return ['මෙම පිටුව Chrome හෝ Safari browser එකෙන් විවෘත කර නැවත උත්සාහ කරන්න.'];
    if (ios) return ['Browser එකේ Share බොත්තම ඔබන්න.', '“Add to Home Screen” තෝරන්න.', '“Add” ඔබන්න.'];
    if (/Android/i.test(u)) return ['Browser එකේ මෙනුව (⋮) ඔබන්න.', '“Install app” හෝ “Add to Home screen” තෝරන්න.', '“Install” ඔබන්න.'];
    if (/Firefox\//.test(u)) return ['මෙම පිටුව Chrome හෝ Edge browser එකෙන් විවෘත කර නැවත උත්සාහ කරන්න.'];
    if (/Edg\//.test(u)) return ['Address bar එකේ දකුණු කෙළවරේ ඇති install අයිකනය ඔබන්න.', 'එය නැත්නම්: මෙනුව (⋯) → Apps → “Install this site as an app”.'];
    if (/Chrome\//.test(u)) return ['Address bar එකේ දකුණු කෙළවරේ ඇති install අයිකනය ඔබන්න.', 'එය නැත්නම්: මෙනුව (⋮) → “Cast, save, and share” → “Install page as app”.'];
    return ['Safari හි File මෙනුවෙන් “Add to Dock” තෝරන්න.'];
  }
  function installRow(list) {
    if (!list || isApp()) return;
    var b = document.createElement('button'), h = document.createElement('div');
    b.type = 'button'; b.id = 'menu-install-btn';
    b.setAttribute('aria-controls', 'sp-install'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<i class="fa-solid fa-download text-green-600" aria-hidden="true"></i><span>යෙදුම install කරන්න</span>';
    h.id = 'sp-install'; h.className = 'sp__help'; h.hidden = true;
    h.innerHTML = '<ol>' + steps().map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      '<p>දැනටමත් install කර ඇත්නම්, එය ඔබේ උපාංගයේ ඇප් ලැයිස්තුවේ ඇත.</p>';
    function help(open) { h.hidden = !open; b.setAttribute('aria-expanded', String(open)); }
    b.addEventListener('click', function () {
      var e = window.MX_BIP;
      if (!e) { help(h.hidden); return; }
      window.MX_BIP = null;                       /* එක් සිදුවීමක් භාවිත කළ හැක්කේ එක් වරක් පමණි */
      help(false);
      try { Promise.resolve(e.prompt()).catch(function () { help(true); }); } catch (x) { help(true); }
    });
    window.addEventListener('appinstalled', function () { window.MX_BIP = null; help(false); b.classList.add('hidden'); });
    list.insertBefore(h, list.firstChild);
    list.insertBefore(b, h);
  }

  function init() {
    var m = document.getElementById('custom-menu');
    if (!m || m.getAttribute('data-sp')) return;
    m.setAttribute('data-sp', '1');
    m.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tone-set]'); if (b) setTone(b.getAttribute('data-tone-set'));
    });
    installRow(m.querySelector('.sp__list'));
    var gear = document.querySelector('.ht-btn--gear');
    var back = document.createElement('div');
    back.className = 'sp-back'; back.hidden = true; back.setAttribute('aria-hidden', 'true');
    m.parentNode.insertBefore(back, m);
    function sync() {
      var open = !m.classList.contains('hidden');
      if (open && back.hidden) mark();
      back.hidden = !open;
      if (gear) gear.setAttribute('aria-expanded', String(open));
    }
    new MutationObserver(sync).observe(m, { attributes: true, attributeFilter: ['class'] });
    sync();
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !m.classList.contains('hidden')) { m.classList.add('hidden'); if (gear) gear.focus(); }
    });
    var follow = function () { if (current() === 'auto') html.classList.toggle('dark', mq.matches); };
    follow();
    if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
