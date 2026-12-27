// ============================================================
// citta-tree.js — සිත් පිටුව: "වර්ගීකරණ සාරාංශය" රුක් සටහන
//   සිත් 121 ම (අංකය = සිත් 121 වගුවේ අංකය) බෙදීම් ක්‍රම 8 අනුව. අංකයක් එබූ විට එම සිතේ විස්තර පත්‍රය විවෘත වේ.
//   සෑම තිරයකම වමේ සිට දකුණට විහිදෙන රුකකි; පටු තිරයක කුඩා අකුරින් සම්පූර්ණයෙන් පෙනේ (CSS container query),
//   “විශාල කර බලන්න” බොත්තමෙන් පූර්ණ ප්‍රමාණයට. එම රාමුව චිත්තවීථි රුක් සටහන්වලටත් (.vtr) මෙහිදීම යෙදේ.
//   දත්ත: citta-atlas.js (CITTA_ATLAS.info) — ගණන් සියල්ල සිත් වලින්ම ගණනය වේ.
// ============================================================
(function () {
  'use strict';
  // .ctr → .ctr-view > .ctr-fit > .ctr සහ ඊට ඉහළින් විශාල කිරීමේ බොත්තම (ඉඩ පටු විට පමණක්)
  function frame(t) {
    var view = document.createElement('div'), fit = document.createElement('div'), b = document.createElement('button'), big = false;
    view.className = 'ctr-view'; fit.className = 'ctr-fit'; b.className = 'ctr-zoom'; b.type = 'button';
    t.parentNode.insertBefore(b, t); t.parentNode.insertBefore(view, t); view.appendChild(fit); fit.appendChild(t);
    function paint() {
      b.textContent = big ? 'තිරයට ගළපන්න' : 'විශාල කර බලන්න';
      b.setAttribute('aria-pressed', String(big)); view.classList.toggle('is-big', big);
      if (big) { view.tabIndex = 0; } else { view.removeAttribute('tabindex'); view.scrollLeft = 0; }
    }
    b.addEventListener('click', function () {
      big = !big; paint();
      if (!big) return;
      // ඉහළම ඇති අග කොටුව පෙනෙන තැනට (වම් කෙළවරේ ඉහළ හිස් නිසා)
      var leaf = t.querySelector('li:not(.is-branch)');
      if (leaf) view.scrollLeft = Math.max(0, leaf.getBoundingClientRect().left - fit.getBoundingClientRect().left - view.clientWidth * .4);
    });
    paint();
    if (!window.ResizeObserver) { b.classList.add('is-on'); return; }
    new ResizeObserver(function () { if (view.clientWidth) b.classList.toggle('is-on', view.clientWidth < 860); }).observe(view);
  }
  Array.prototype.forEach.call(document.querySelectorAll('.vtr .ctr'), frame);

  var A = window.CITTA_ATLAS, box = document.getElementById('citta-cards');
  if (!A || !box) return;

  var ALL = [], C = {};
  for (var n = 1; n <= 121; n++) { C[n] = A.info(n); ALL.push(n); }

  var JATI = { ak: 'අකුසල', ku: 'කුසල', vi: 'විපාක', ki: 'ක්‍රියා' };
  // මූලික කණ්ඩායම් 17 (පිළිවෙළින්)
  var GRP = [['lobha8Full', 'ලෝභ මූල සිත්'], ['dosa2Full', 'දෝස මූල සිත්'], ['moha2Full', 'මෝහ මූල සිත්'],
    ['akusalaVipaka7Full', 'අකුසල විපාක සිත්'], ['kusalaAhetuka8Full', 'කුසල අහේතුක විපාක සිත්'], ['ahetukaKriya3Full', 'අහේතුක ක්‍රියා සිත්'],
    ['kamaKusala8Full', 'කාම සෝභන කුසල් සිත්'], ['kamaVipaka8Full', 'කාම සෝභන විපාක සිත්'], ['kamaKriya8Full', 'කාම සෝභන ක්‍රියා සිත්'],
    ['rupaKusala5Full', 'රූපාවචර කුසල් සිත්'], ['rupaVipaka5Full', 'රූපාවචර විපාක සිත්'], ['rupaKriya5Full', 'රූපාවචර ක්‍රියා සිත්'],
    ['arupaKusala4Full', 'අරූපාවචර කුසල් සිත්'], ['arupaVipaka4Full', 'අරූපාවචර විපාක සිත්'], ['arupaKriya4Full', 'අරූපාවචර ක්‍රියා සිත්'],
    ['lokuttaraMagga20Full', 'ලෝකෝත්තර මාර්ග සිත්'], ['lokuttaraPhala20Full', 'ලෝකෝත්තර ඵල සිත්']];
  var GNAME = {}; GRP.forEach(function (g) { GNAME[g[0]] = g[1]; });
  var PATH = ['සෝතාපත්ති', 'සකදාගාමි', 'අනාගාමි', 'අරහත්'];

  function pick(ids, f) { return ids.filter(function (n) { return f(C[n]); }); }
  function byGrp(ids) {
    return GRP.map(function (g) { return { t: g[1], ids: pick(ids, function (c) { return c.grp === g[0]; }) }; }).filter(function (x) { return x.ids.length; });
  }
  function grpNode(k) { return { t: GNAME[k], ids: pick(ALL, function (c) { return c.grp === k; }) }; }
  function node(t, s, kids) { return { t: t, s: s, kids: kids }; }
  function withS(k, s) { var x = grpNode(k); x.s = s; return x; }
  function paths(k, s, word) {
    var g = grpNode(k);
    return node(g.t, s, PATH.map(function (p) { return { t: p + ' ' + word + ' සිත්', ids: pick(g.ids, function (c) { return c.path === p; }) }; }));
  }

  // භූමිය අනුව (මූලික විභාගය) — s = cittaData හි සාරාංශ කාඩ්පත
  function bhumi() {
    return [
      node('කාමාවචර සිත්', 1, [
        node('අකුසල් සිත්', 2, ['lobha8Full', 'dosa2Full', 'moha2Full'].map(grpNode)),
        node('අහේතුක සිත්', 3, ['akusalaVipaka7Full', 'kusalaAhetuka8Full', 'ahetukaKriya3Full'].map(grpNode)),
        node('කාම සෝභන සිත්', 4, ['kamaKusala8Full', 'kamaVipaka8Full', 'kamaKriya8Full'].map(grpNode))]),
      node('රූපාවචර සිත්', 5, [withS('rupaKusala5Full', 6), withS('rupaVipaka5Full', 7), withS('rupaKriya5Full', 8)]),
      node('අරූපාවචර සිත්', 9, [withS('arupaKusala4Full', 10), withS('arupaVipaka4Full', 11), withS('arupaKriya4Full', 12)]),
      node('ලෝකෝත්තර සිත්', 13, [paths('lokuttaraMagga20Full', 14, 'මග්ග'), paths('lokuttaraPhala20Full', 15, 'ඵල')])];
  }
  // වෙනත් ලක්ෂණයක් අනුව: ලක්ෂණය → මූලික කණ්ඩායම් → සිත්
  function by(opts) {
    return function () {
      return opts.map(function (o) { return { t: o[0], kids: byGrp(pick(ALL, o[1])) }; });
    };
  }
  function eq(k, v) { return function (c) { return c[k] === v; }; }
  function name(re) { return function (c) { return re.test(c.name); }; }
  function jh(r) { return function (c) { return c.jh === r || (r === 4 && c.bhumi === 'arupa'); }; }   // අරූප සිත් පඤ්චම ධ්‍යානයට අයත්ය
  var NONE = 'මේ භේදය නොදැක්වෙන සිත්', SAM = /දිට්ඨිගත|පටිඝ|විචිකිච්ඡා|උද්ධච්ච|ඤාණ(සම්ප|විප්ප)/;

  var METHODS = [
    ['bhumi', 'භූමිය අනුව', bhumi],
    ['jati', 'ජාතිය අනුව', by([['අකුසල සිත්', eq('jati', 'ak')], ['කුසල සිත්', eq('jati', 'ku')], ['විපාක සිත්', eq('jati', 'vi')], ['ක්‍රියා සිත්', eq('jati', 'ki')]])],
    ['ved', 'වේදනාව අනුව', by([['සෝමනස්ස සහගත සිත්', eq('ved', 'so')], ['උපේක්ෂා සහගත සිත්', eq('ved', 'up')], ['දෝමනස්ස සහගත සිත්', eq('ved', 'dom')], ['සුඛ සහගත සිත්', eq('ved', 'su')], ['දුක්ඛ සහගත සිත්', eq('ved', 'du')]])],
    ['hetu', 'හේතු අනුව', by([['අහේතුක සිත්', eq('hetu', 0)], ['ඒකහේතුක සිත්', eq('hetu', 1)], ['ද්විහේතුක සිත්', eq('hetu', 2)], ['ත්‍රිහේතුක සිත්', eq('hetu', 3)]])],
    ['sob', 'සෝභන / අසෝභන අනුව', by([['අසෝභන සිත්', function (c) { return c.jati === 'ak' || c.hetu === 0; }], ['සෝභන සිත්', function (c) { return c.jati !== 'ak' && c.hetu > 0; }]])],
    ['samp', 'සම්පයුත්ත / විප්පයුත්ත අනුව', by([['දිට්ඨිගත සම්පයුත්ත සිත්', name(/දිට්ඨිගත සම්ප/)], ['දිට්ඨිගත විප්පයුත්ත සිත්', name(/දිට්ඨිගත විප්ප/)], ['පටිඝ සම්පයුත්ත සිත්', name(/පටිඝ/)],
      ['විචිකිච්ඡා සම්පයුත්ත සිත්', name(/විචිකිච්ඡා/)], ['උද්ධච්ච සම්පයුත්ත සිත්', name(/උද්ධච්ච/)], ['ඤාණ සම්පයුත්ත සිත්', name(/ඤාණසම්ප/)], ['ඤාණ විප්පයුත්ත සිත්', name(/ඤාණවිප්ප/)],
      [NONE, function (c) { return !SAM.test(c.name); }]])],
    ['sankh', 'සංඛාරය අනුව', by([['අසංඛාරික සිත්', eq('sankhara', 'අසංඛාරික')], ['සසංඛාරික සිත්', eq('sankhara', 'සසංඛාරික')], [NONE, function (c) { return !c.sankhara; }]])],
    ['jhana', 'ධ්‍යානය අනුව', by([['ප්‍රථම ධ්‍යාන සිත්', jh(0)], ['දුතිය ධ්‍යාන සිත්', jh(1)], ['තෘතීය ධ්‍යාන සිත්', jh(2)], ['චතුර්ථ ධ්‍යාන සිත්', jh(3)], ['පඤ්චම ධ්‍යාන සිත්', jh(4)],
      ['ධ්‍යාන නොවන කාමාවචර සිත්', eq('bhumi', 'kama')]])]
  ];

  // ---------- ගණන්: "89 අනුව / 121 අනුව" (ලෝකෝත්තර සිතක් = ධ්‍යාන සිත් 5) ----------
  function idsOf(x) { return x.ids || x.kids.reduce(function (a, k) { return a.concat(idsOf(k)); }, []); }
  function count(x) {
    var ids = idsOf(x), path = {}, plain = 0;
    ids.forEach(function (n) { var c = C[n]; if (c.path) { var k = c.grp + c.path; path[k] = (path[k] || 0) + 1; } else plain++; });
    var ks = Object.keys(path);
    // ධ්‍යාන අනුව වෙන් වූ විට (වේදනාව, ධ්‍යානය) ලෝකෝත්තර සිත් ගණන් ගන්නේ 121 ක්‍රමයෙන් පමණි
    if (!ks.length || ks.some(function (k) { return path[k] !== 5; })) return String(ids.length);
    return (plain + ks.length) + ' / ' + ids.length;
  }

  // ---------- සැකිල්ල ----------
  var state = { m: 'bhumi', names: false };
  function chip(n) { var c = C[n]; return '<button type="button" class="ctr-c is-' + c.jati + '" data-n="' + n + '" title="' + c.name + '" aria-label="' + c.name + '">' + n + '</button>'; }
  function row(n) { var c = C[n]; return '<li><button type="button" class="ctr-r" data-n="' + n + '"><span class="ctr-c is-' + c.jati + '" aria-hidden="true">' + n + '</span><span>' + c.name + '</span></button></li>'; }
  function info(x) { return x.s == null ? '' : '<button type="button" class="ctr-i" data-s="' + x.s + '" aria-haspopup="dialog" aria-label="සාරාංශය බලන්න" title="සාරාංශය බලන්න"><i aria-hidden="true">i</i></button>'; }
  function head(x, open) {
    return '<div class="ctr-n"><button type="button" class="ctr-b" aria-expanded="' + open + '"><span>' + x.t + '</span> <b>' + count(x) + '</b></button>' + info(x) + '</div>';
  }
  function fill(box, names) {
    var ids = box.getAttribute('data-ids').split(',');
    box.className = names ? 'ctr-names' : 'ctr-chips';
    box.innerHTML = names ? '<ul>' + ids.map(row).join('') + '</ul>' : ids.map(chip).join('');
  }
  function li(x) {
    if (x.ids) return '<li class="is-leaf">' + '<div class="ctr-g">' + head(x, false) + '<div class="ctr-chips" data-ids="' + x.ids + '">' + x.ids.map(chip).join('') + '</div></div></li>';
    return '<li class="is-branch">' + head(x, true) + '<ul>' + x.kids.map(li).join('') + '</ul></li>';
  }

  box.innerHTML = '<p class="ca-sec__intro">සිත් 121 ම රුක් සටහනකින්. බෙදීම් ක්‍රමයක් තෝරන්න; අංකයක් එබූ විට එම සිතේ සම්පූර්ණ විස්තරය විවෘත වේ.</p>' +
    '<div class="ctr-ms" role="group" aria-label="බෙදීම් ක්‍රමය">' + METHODS.map(function (m) { return '<button type="button" data-m="' + m[0] + '" aria-pressed="false">' + m[1] + '</button>'; }).join('') + '</div>' +
    '<div class="ctr-bar"><div class="ctr-key">' + Object.keys(JATI).map(function (k) { return '<span><i class="ctr-c is-' + k + '" aria-hidden="true"></i><span>' + JATI[k] + '</span></span>'; }).join('') + '</div>' +
    '<button type="button" class="ctr-all" aria-pressed="false">සියලු සිත්වල නම් පෙන්වන්න</button></div>' +
    '<div class="ctr" id="ctr-tree"></div>' +
    '<div class="ca-namecards ctr-gatha">' + [[16, 'සංග්‍රහ ගාථා - සිත් 89 සාරාංශය'], [17, 'සංග්‍රහ ගාථා - සිත් 121 සාරාංශය']].map(function (g) {
      return '<button type="button" class="ca-namecard" data-s="' + g[0] + '" aria-haspopup="dialog"><span>' + g[1] + '</span><i class="fas fa-chevron-right" aria-hidden="true"></i></button>'; }).join('') + '</div>';
  var tree = box.querySelector('#ctr-tree'), all = box.querySelector('.ctr-all');

  function setLeaf(leaf, names) { leaf.querySelector('.ctr-b').setAttribute('aria-expanded', String(names)); fill(leaf.querySelector('[data-ids]'), names); }
  function draw() {
    var m = METHODS.filter(function (x) { return x[0] === state.m; })[0];
    tree.innerHTML = '<ul class="ctr-root">' + li({ t: 'සියලු සිත්', s: 0, kids: m[2]() }) + '</ul>';
    if (state.names) [].forEach.call(tree.querySelectorAll('.is-leaf'), function (l) { setLeaf(l, true); });
    [].forEach.call(box.querySelectorAll('.ctr-ms button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === state.m)); });
  }
  draw();
  frame(tree);

  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-n')) { A.open(+b.getAttribute('data-n')); return; }
    if (b.hasAttribute('data-s')) { A.summary(+b.getAttribute('data-s')); return; }
    if (b.hasAttribute('data-m')) { state.m = b.getAttribute('data-m'); draw(); return; }
    if (b === all) {
      state.names = !state.names; all.setAttribute('aria-pressed', String(state.names));
      [].forEach.call(tree.querySelectorAll('.is-leaf'), function (l) { setLeaf(l, state.names); });
      return;
    }
    if (!b.classList.contains('ctr-b')) return;
    var open = b.getAttribute('aria-expanded') !== 'true', l = b.closest('li');
    if (l.classList.contains('is-leaf')) setLeaf(l, open);
    else { b.setAttribute('aria-expanded', String(open)); l.classList.toggle('is-shut', !open); }
  });
})();
