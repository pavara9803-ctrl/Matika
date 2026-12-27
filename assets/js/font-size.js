/* font-size.js — අකුරු ප්‍රමාණය වෙනස් කිරීම (සැකසුම් පැනලයේ − / +). ඇප් එකේදී WebView textZoom (සියලු අකුරු), බ්‍රවුසරයේදී html font-size. */
(function () {
  'use strict';
  var STEPS = [80, 90, 100, 110, 125, 150, 175];
  var N = window.MatikaNative;
  function cur() {
    var v = 100;
    try { v = N && N.getTextZoom ? N.getTextZoom() : parseInt(localStorage.getItem('mx_zoom') || '100', 10); } catch (e) {}
    return STEPS.indexOf(v) >= 0 ? v : 100;
  }
  function apply(p) {
    try { if (N && N.setTextZoom) N.setTextZoom(p); else document.documentElement.style.fontSize = p + '%'; } catch (e) {}
    try { localStorage.setItem('mx_zoom', String(p)); } catch (e) {}
    var el = document.getElementById('mx-zoom-val'); if (el) el.textContent = p + '%';
    document.dispatchEvent(new CustomEvent('mx-font-size'));      // matika-ui.js: පටුනේ ස්ථානය නැවත ගණනය
  }
  function init() {
    if (!(N && N.setTextZoom)) { var s = cur(); if (s !== 100) document.documentElement.style.fontSize = s + '%'; }
    var list = document.getElementById('sp-ctl');
    if (!list || document.getElementById('mx-zoom-row')) return;
    var row = document.createElement('div');
    row.id = 'mx-zoom-row';
    row.className = 'sp__row';
    row.innerHTML = '<i class="fa-solid fa-text-height" aria-hidden="true"></i><span>අකුරු ප්‍රමාණය</span>' +
      '<span class="sp__step" data-no-i18n><button type="button" data-zoom="-1" aria-label="A−">−</button>' +
      '<span id="mx-zoom-val">' + cur() + '%</span>' +
      '<button type="button" data-zoom="1" aria-label="A+">+</button></span>';
    list.appendChild(row);
    row.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-zoom]'); if (!b) return;
      e.stopPropagation();
      var i = STEPS.indexOf(cur()) + parseInt(b.getAttribute('data-zoom'), 10);
      apply(STEPS[Math.max(0, Math.min(STEPS.length - 1, i))]);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
