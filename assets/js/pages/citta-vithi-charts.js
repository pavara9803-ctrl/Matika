/* ============================================================
   citta-vithi-charts.js — චිත්තවීථි › “වීථි සටහන්”: වීථි සටහන් පමණක් එක තැනක (#vt-charts)
   • එක් වීථියක්: චිත්තක්ෂණයකට එක් කොටුවක් බැගින්; තිරයේ පළල අනුව පේළිවලට කැඩේ
   • වීථි කිහිපයක්: එකම පරිමාණයට එක යට එක; අනුයාත එකම සිත් එක් කොටසකට (×ගණන)
   • රූපවීථි: මුල් වගුව, එබූ විට විවෘත වේ
   දත්ත ගන්නේ template එකේ මුල් සිංහල වගුවලින්ම (පරිවර්තනය i18n මගින්).
   replace(): මාතෘකා (A–F) තුළ ඇති සටහන් ද මේ ආකාරයටම.
   VT_KIT (el, kind, columns, segments, bar, source, symbols) සපයන්නේ citta-vithi.js.
   ============================================================ */
(function () {
  'use strict';

  function beads(K, cells, nums) {
    var ol = K.el('ol', 'vch-b');
    cells.forEach(function (c, i) {
      var ab = c ? c.textContent.trim() : ''; if (!ab) return;
      var k = K.kind(c), li = K.el('li', 'k-' + k);
      if (k === 'sp') { li.appendChild(K.el('span', '', ab)); ol.appendChild(li); return; }
      var no = nums[i] ? nums[i].textContent.trim() : '';
      if (!no) li.className += ' is-out';                       // අරමුණේ ආයුෂයට පිටත සිත්
      li.appendChild(K.el('small', '', no || '–'));
      li.appendChild(K.el('b', '', ab));
      li.appendChild(K.el('i', '', 'ooo'));                     // උප්පාද, ඨිති, භඞ්ග
      ol.appendChild(li);
    });
    return ol;
  }

  function lanes(K, rows, nums, names) {
    var labelled = K.columns(rows[0])[0].classList.contains('vg-l'), from = labelled ? 1 : 0;
    var box = K.el('div', 'vch-m'), scale = K.el('div', 'vch-lane vch-scale'), sb = K.el('div', 'vgm-bar');
    scale.setAttribute('aria-hidden', 'true');
    scale.appendChild(K.el('span', 'vch-no'));
    nums.slice(from).forEach(function (c) {
      var x = K.el('span', '', c ? c.textContent.trim() : ''); x.style.flexGrow = 1; sb.appendChild(x);
    });
    scale.appendChild(sb); box.appendChild(scale);
    rows.forEach(function (tr) {
      var cells = K.columns(tr), lane = K.el('div', 'vch-lane'), segs = K.segments(cells, nums, from, names), b = K.bar(segs);
      segs.forEach(function (s, i) { if (s.w === 2 && s.k !== 'none' && s.k !== 'sp') b.children[i].appendChild(K.el('small', 'is-2', '×2')); });   // පළල් තිරයේ පමණි
      b.removeAttribute('aria-hidden');
      lane.appendChild(K.el('span', 'vch-no', labelled ? cells[0].textContent.trim() : ''));
      lane.appendChild(b); box.appendChild(lane);
    });
    return box;
  }

  // සටහනේ ඇති සංකේතවල නම් පමණක්
  function key(K, rows, names) {
    var ul = K.el('ul', 'vch-key'), seen = {};
    rows.forEach(function (tr) {
      K.columns(tr).forEach(function (c) {
        var ab = c ? c.textContent.trim() : '', k = c && K.kind(c);
        if (!ab || k === 'sp' || k === 'l' || seen[ab] || !names[ab]) return;
        seen[ab] = true;
        var li = K.el('li', 'k-' + k);
        li.appendChild(K.el('b', '', ab)); li.appendChild(K.el('span', '', names[ab])); ul.appendChild(li);
      });
    });
    return ul;
  }

  function foot(K, f, id) {
    var box = K.el('div', 'vch-foot'), notes = f.querySelectorAll('.vg-note'), a = K.el('a', 'vch-go', 'විස්තරය කියවන්න');
    if (notes.length) {
      var d = K.el('details', 'vch-note');
      d.appendChild(K.el('summary', '', 'සටහන ගැන'));
      Array.prototype.forEach.call(notes, function (n) { var p = K.el('p'); p.innerHTML = n.innerHTML; d.appendChild(p); });
      box.appendChild(d);
    }
    a.href = '#' + id; box.appendChild(a);
    return box;
  }

  // වගුවේ (table.vg-t) සිතුවම: කොටු හෝ පේළි + සංකේත
  function draw(K, box, t, names) {
    var rows = Array.prototype.slice.call(t.rows), nums = K.columns(rows[1]), body = rows.slice(2);
    box.appendChild(body.length > 1 ? lanes(K, body, nums, names) : beads(K, K.columns(body[0]), nums));
    box.appendChild(key(K, body, names));
  }

  function chart(K, f, names) {
    var rupa = f.classList.contains('vt-rv'), t = f.querySelector('table'), h = K.el('h4', 'vch-h');
    var box = K.el(rupa ? 'details' : 'article', rupa ? 'vch vch--rv' : 'vch');
    h.innerHTML = f.querySelector(rupa ? 'summary' : '.vg-h').innerHTML;
    if (rupa) {
      var s = K.el('summary'), w = K.el('div', 'vt-tw');
      s.appendChild(h); w.appendChild(t.cloneNode(true));
      box.appendChild(s); box.appendChild(w);
    } else {
      box.appendChild(h);
      draw(K, box, t, names);
    }
    box.appendChild(foot(K, f, f.closest('.vt-card').id));
    return box;
  }

  // කෙටි සලකුණු: වීථියේ සිත් පහළ වන පිළිවෙළට කාණ්ඩ කර
  var LEGEND = [['භවංග සිත්', 'භ තී න ද ආ'], ['ආවර්ජන සිත්', 'ප ම', ' is-one'], ['පඤ්ච විඤ්ඤාණ සිත්', 'ච සෝ ඝා ජි කා'],
    ['සම්පටිච්ඡන ආදී සිත්', 'සං ණ වො'], ['ජවන සහ තදාරම්මණ සිත්', 'ජ ත'], ['අර්පණා වීථිවල සිත්', 'පරි උප අනු ගෝ වෝ ඣා අභි මාර් ඵල'],
    ['චුති සහ පටිසන්ධි සිත්', 'චු ප්‍රති'], ['සිතක කුඩා ක්ෂණ තුන', 'ooo', ' is-one']];

  // මාතෘකාවක් තුළ ඇති වගුවක් (live) වෙනුවට සටහන; t = එහි මුල් සිංහල වගුව
  function replace(live, t, names) {
    var K = window.VT_KIT, wrap = live.parentNode, box = K.el('div', 'vch');
    if (t.classList.contains('vg-leg')) {                         // A5: කෙටි සලකුණු
      var row = {}, dl = K.el('dl', 'vch-leg');
      Array.prototype.forEach.call(t.rows, function (tr) { row[tr.cells[0].textContent.trim()] = tr; });
      LEGEND.forEach(function (g) {
        var d = K.el('div'), dd = K.el('dd'), ul = K.el('ul', 'vch-key' + (g[2] || ''));
        g[1].split(' ').forEach(function (ab) {
          var tr = row[ab]; if (!tr) return;
          var li = K.el('li', 'k-' + K.kind(tr.cells[0]));
          li.appendChild(K.el('b', '', ab)); li.appendChild(K.el('span', '', tr.cells[1].textContent.trim())); ul.appendChild(li);
        });
        dd.appendChild(ul); d.appendChild(K.el('dt', '', g[0])); d.appendChild(dd); dl.appendChild(d);
      });
      box.appendChild(dl); wrap.parentNode.replaceChild(box, wrap);
      return;
    }
    var fig = live.closest('figure.vg'), from = t.closest('figure.vg'); if (!fig || !from) return;
    var h = K.el('figcaption', 'vch-h'); h.innerHTML = from.querySelector('.vg-h').innerHTML;
    var notes = Array.prototype.slice.call(fig.querySelectorAll('.vg-note'));
    draw(K, box, t, names);
    notes.forEach(function (n) { box.appendChild(n); });
    fig.textContent = ''; box.insertBefore(h, box.firstChild); fig.appendChild(box);
  }

  // host = #vt-charts; කාණ්ඩ (B–F) පටුනේ අනුපිළිවෙළින්ම
  function gallery(host) {
    var K = window.VT_KIT, src = K && K.source(); if (!src) return;
    var names = K.symbols(src);
    Array.prototype.forEach.call(src.querySelectorAll('.vt-toc > .vt-tg[id]'), function (g) {
      var k = g.id.slice(3), list = src.querySelectorAll('.vt-card[data-g="' + k + '"] figure.vg, .vt-card[data-g="' + k + '"] .vt-rv');
      if (!list.length) return;
      var d = K.el('details', 'vt-tg vch-g'), s = K.el('summary'), n = K.el('span', 'vt-tg__n', String(list.length)), b = K.el('div', 'vch-list');
      n.setAttribute('data-no-i18n', '');
      s.appendChild(K.el('span', 'vt-tg__t', g.querySelector('.vt-tg__t').textContent)); s.appendChild(n); d.appendChild(s);
      Array.prototype.forEach.call(list, function (f) { b.appendChild(chart(K, f, names)); });
      d.appendChild(b); host.appendChild(d);
    });
  }

  window.VT_CHARTS = { gallery: gallery, replace: replace };
})();
