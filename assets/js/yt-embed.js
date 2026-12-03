/* ============================================================
   yt-embed.js — YouTube වීඩියෝ click-to-play facade
   • පිටුව load වන විට YouTube player එක load නොවේ (ඇප් එක ඉක්මන් වේ).
   • පරිශීලකයා thumbnail එක ඔබූ විට පමණක් iframe එක ඇතුළත් වේ.
   • JavaScript නැති විට / offline විට: <noscript> තුළ ඇති සබැඳියෙන් YouTube වෙත යා හැක.
   ============================================================ */
(function () {
  'use strict';

  function play(btn) {
    var id = btn.getAttribute('data-yt');
    if (!id || btn.dataset.loaded === '1') return;
    btn.dataset.loaded = '1';

    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
                '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    frame.title = btn.getAttribute('data-title') || 'YouTube වීඩියෝව';
    frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.loading = 'eager';

    btn.innerHTML = '';
    btn.appendChild(frame);

    /* මුල් පිටුවේ කුඩා card එක: player එක සම්පූර්ණ පළලට විහිදීම */
    var card = btn.closest ? btn.closest('.vg-home') : null;
    if (card) card.classList.add('is-playing');
  }

  /* ---------- භාෂාව අනුව වීඩියෝව මාරු කිරීම ----------
     data-yt       = සිංහල වීඩියෝව
     data-yt-alt   = සිංහල නොවන භාෂාවකදී පෙන්විය යුතු වීඩියෝව          */

  function curLang() {
    try {
      return (window.MX_I18N && window.MX_I18N.lang && window.MX_I18N.lang()) || 'si';
    } catch (e) { return 'si'; }
  }

  function facade(btn, id) {
    btn.innerHTML =
      '<img class="ytf__img" src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" ' +
      'width="480" height="360" loading="lazy" referrerpolicy="no-referrer">' +
      '<span class="ytf__btn" aria-hidden="true"><i class="fa-solid fa-play"></i></span>';
    btn.dataset.loaded = '';
    var img = btn.querySelector('.ytf__img');
    if (img) img.addEventListener('error', function () { img.style.display = 'none'; });
    var card = btn.closest ? btn.closest('.vg-home') : null;
    if (card) card.classList.remove('is-playing');
  }

  function applyLang(root) {
    var list = (root || document).querySelectorAll('.ytf[data-yt-alt]');
    for (var i = 0; i < list.length; i++) {
      var btn = list[i];
      if (!btn.dataset.ytSi) btn.dataset.ytSi = btn.getAttribute('data-yt') || '';
      var si = btn.dataset.ytSi;
      var alt = btn.getAttribute('data-yt-alt');
      var want = (curLang() !== 'si' && alt) ? alt : si;
      var now = btn.getAttribute('data-yt');
      if (want === now) continue;

      btn.setAttribute('data-yt', want);
      facade(btn, want);

      /* එම card එකේ ඇති YouTube සබැඳිද මාරු කරයි */
      var card = btn.closest ? (btn.closest('.vg-home') || btn.closest('.vg__card')) : null;
      if (!card) continue;
      var links = card.querySelectorAll('a[href*="youtu.be/"], a[href*="watch?v="]');
      for (var j = 0; j < links.length; j++) {
        links[j].href = 'https://youtu.be/' + want;
      }
    }
  }

  function init(root) {
    var list = (root || document).querySelectorAll('.ytf[data-yt]');
    for (var i = 0; i < list.length; i++) {
      (function (btn) {
        if (btn.dataset.bound === '1') return;
        btn.dataset.bound = '1';

        /* thumbnail එක load නොවුණොත් (offline ආදී විට) රාමුව හිස්ව තබන්න */
        var img = btn.querySelector('.ytf__img');
        if (img) img.addEventListener('error', function () { img.style.display = 'none'; });

        btn.addEventListener('click', function () { play(btn); });
      })(list[i]);
    }
  }

  var bound = false;
  function bindLang() {
    applyLang();
    if (!bound && window.MX_I18N && window.MX_I18N.onChange) {
      bound = true;
      window.MX_I18N.onChange(function () { applyLang(); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { init(); bindLang(); });
  } else {
    init();
    bindLang();
  }
  /* i18n.js මෙයට පසුව load වන බැවින් නැවත උත්සාහ කරයි */
  document.addEventListener('DOMContentLoaded', bindLang);
  window.addEventListener('load', bindLang);

  window.MX_YT = { init: init, applyLang: applyLang };
})();
