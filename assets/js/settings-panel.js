/* ============================================================
   settings-panel.js — දකුණු පසින් විවෘත වන සැකසුම් පැනලය (#custom-menu), සියලු පිටුවල
   • තේමා වර්ණ: පුස්කොළ (පෙරනිමි) / ලා දුඹුරු / ලා කොළ / අඳුරු / උපාංගය අනුව
     - abhidhamma_theme: 'light' | 'dark' | (නැත = උපාංගය අනුව) — පිටුවල පවතින තේමා කේතය මෙයම කියවයි
     - mx_tone: 'sepia' | 'green' — ආලෝක තේමාවේ පිටු පැහැය (i18n-boot.js මුලින්ම යොදයි)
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

  function init() {
    var m = document.getElementById('custom-menu');
    if (!m || m.getAttribute('data-sp')) return;
    m.setAttribute('data-sp', '1');
    m.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tone-set]'); if (b) setTone(b.getAttribute('data-tone-set'));
    });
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
