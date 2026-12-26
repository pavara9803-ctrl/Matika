// ============================================================
// citta-atlas.js — සිත් පිටුව: සිත් 121 හි ලක්ෂණ, විස්තර පත්‍රය සහ කියවීමේ කොටස්
//   (සිත් 121 වගුවේ පේළියක් එබූ විට විස්තර පත්‍රය විවෘත වේ)
//   දත්ත: data/paramattha/citta-data.js (citta121Data, cittaDetailData, cittaData)
// ============================================================
(function () {
  'use strict';
  if (typeof citta121Data === 'undefined') return;

  var JATI = { ak: 'අකුසල', ku: 'කුසල', vi: 'විපාක', ki: 'ක්‍රියා' };
  var BHUMI = { kama: 'කාමාවචර', rupa: 'රූපාවචර', arupa: 'අරූපාවචර', lok: 'ලෝකෝත්තර' };
  var VED = { so: 'සෝමනස්ස', up: 'උපේක්ෂා', dom: 'දෝමනස්ස', su: 'සුඛ', du: 'දුක්ඛ' };
  var HETU = ['අහේතුක', 'ඒකහේතුක', 'ද්විහේතුක', 'ත්‍රිහේතුක'];
  var JHANA = ['ප්‍රථම', 'දුතිය', 'තෘතීය', 'චතුර්ථ', 'පඤ්චම'];
  var JH_ANGA = ['විතක්ක, විචාර, පීති, සුඛ, ඒකග්ගතා', 'විචාර, පීති, සුඛ, ඒකග්ගතා', 'පීති, සුඛ, ඒකග්ගතා', 'සුඛ, ඒකග්ගතා', 'උපේක්ෂා, ඒකග්ගතා'];
  var ESSAY = { lobha8Full: 1, dosa2Full: 2, moha2Full: 3, akusalaVipaka7Full: 4, kusalaAhetuka8Full: 4, ahetukaKriya3Full: 4,
    kamaKusala8Full: 5, kamaVipaka8Full: 5, kamaKriya8Full: 5, rupaKusala5Full: 6, rupaVipaka5Full: 6, rupaKriya5Full: 6,
    arupaKusala4Full: 7, arupaVipaka4Full: 7, arupaKriya4Full: 7, lokuttaraMagga20Full: 8, lokuttaraPhala20Full: 9 };

  var I = {};      // id → සිත
  var no = 0;
  function add(id, o) { o.id = String(id); I[o.id] = o; return o.id; }

  // ---------- අකුසල 12 ----------
  var AK = [], lobhaNames = [
    'සෝමනස්ස සහගත දිට්ඨිගත සම්පයුත්ත අසංඛාරික සිත', 'සෝමනස්ස සහගත දිට්ඨිගත සම්පයුත්ත සසංඛාරික සිත',
    'සෝමනස්ස සහගත දිට්ඨිගත විප්පයුත්ත අසංඛාරික සිත', 'සෝමනස්ස සහගත දිට්ඨිගත විප්පයුත්ත සසංඛාරික සිත',
    'උපේක්ෂා සහගත දිට්ඨිගත සම්පයුත්ත අසංඛාරික සිත', 'උපේක්ෂා සහගත දිට්ඨිගත සම්පයුත්ත සසංඛාරික සිත',
    'උපේක්ෂා සහගත දිට්ඨිගත විප්පයුත්ත අසංඛාරික සිත', 'උපේක්ෂා සහගත දිට්ඨිගත විප්පයුත්ත සසංඛාරික සිත'];
  var LOBHA = lobhaNames.map(function (n, i) {
    return add(++no, { no: no, name: n, short: 'ලෝභ ' + (i + 1), bhumi: 'kama', jati: 'ak', ved: i < 4 ? 'so' : 'up', hetu: 2,
      sankhara: i % 2 ? 'සසංඛාරික' : 'අසංඛාරික', grp: 'lobha8Full', cet: 'ak:' + i, root: 'ලෝභ මූල' });
  });
  var DOSA = ['දෝමනස්ස සහගත පටිඝ සම්පයුත්ත අසංඛාරික සිත', 'දෝමනස්ස සහගත පටිඝ සම්පයුත්ත සසංඛාරික සිත'].map(function (n, i) {
    return add(++no, { no: no, name: n, short: 'දෝස ' + (i + 1), bhumi: 'kama', jati: 'ak', ved: 'dom', hetu: 2,
      sankhara: i ? 'සසංඛාරික' : 'අසංඛාරික', grp: 'dosa2Full', cet: 'ak:' + (8 + i), root: 'දෝස මූල' });
  });
  var MOHA = [['උපේක්ෂා සහගත විචිකිච්ඡා සම්පයුත්ත සිත', 'විචිකිච්ඡා'], ['උපේක්ෂා සහගත උද්ධච්ච සම්පයුත්ත සිත', 'උද්ධච්ච']].map(function (n, i) {
    return add(++no, { no: no, name: n[0], short: n[1], bhumi: 'kama', jati: 'ak', ved: 'up', hetu: 1, grp: 'moha2Full', cet: 'ak:' + (10 + i), root: 'මෝහ මූල' });
  });

  // ---------- අහේතුක 18 ----------
  var vinn = ['චක්ඛු', 'සෝත', 'ඝාන', 'ජිව්හා', 'කාය'];
  var AV = [], KV = [], AKR = [];
  vinn.forEach(function (v, i) {
    AV.push(add(++no, { no: no, name: (i === 4 ? 'දුක්ඛ' : 'උපේක්ෂා') + ' සහගත ' + v + ' විඤ්ඤාණ සිත', short: v + ' විඤ්ඤාණ', bhumi: 'kama', jati: 'vi', ved: i === 4 ? 'du' : 'up', hetu: 0, grp: 'akusalaVipaka7Full', cet: 'ah:0', vk: 'අකුසල විපාක' }));
  });
  AV.push(add(++no, { no: no, name: 'උපේක්ෂා සහගත සම්පටිච්ඡන සිත', short: 'සම්පටිච්ඡන', bhumi: 'kama', jati: 'vi', ved: 'up', hetu: 0, grp: 'akusalaVipaka7Full', cet: 'ah:1', vk: 'අකුසල විපාක' }));
  AV.push(add(++no, { no: no, name: 'උපේක්ෂා සහගත සන්තීරණ සිත', short: 'සන්තීරණ', bhumi: 'kama', jati: 'vi', ved: 'up', hetu: 0, grp: 'akusalaVipaka7Full', cet: 'ah:1', vk: 'අකුසල විපාක' }));
  vinn.forEach(function (v, i) {
    KV.push(add(++no, { no: no, name: (i === 4 ? 'සුඛ' : 'උපේක්ෂා') + ' සහගත ' + v + ' විඤ්ඤාණ සිත', short: v + ' විඤ්ඤාණ', bhumi: 'kama', jati: 'vi', ved: i === 4 ? 'su' : 'up', hetu: 0, grp: 'kusalaAhetuka8Full', cet: 'ah:0', vk: 'කුසල අහේතුක විපාක' }));
  });
  KV.push(add(++no, { no: no, name: 'උපේක්ෂා සහගත සම්පටිච්ඡන සිත', short: 'සම්පටිච්ඡන', bhumi: 'kama', jati: 'vi', ved: 'up', hetu: 0, grp: 'kusalaAhetuka8Full', cet: 'ah:1', vk: 'කුසල අහේතුක විපාක' }));
  KV.push(add(++no, { no: no, name: 'සෝමනස්ස සහගත සන්තීරණ සිත', short: 'සන්තීරණ (සෝම.)', bhumi: 'kama', jati: 'vi', ved: 'so', hetu: 0, grp: 'kusalaAhetuka8Full', cet: 'ah:2', vk: 'කුසල අහේතුක විපාක' }));
  KV.push(add(++no, { no: no, name: 'උපේක්ෂා සහගත සන්තීරණ සිත', short: 'සන්තීරණ (උපෙ.)', bhumi: 'kama', jati: 'vi', ved: 'up', hetu: 0, grp: 'kusalaAhetuka8Full', cet: 'ah:1', vk: 'කුසල අහේතුක විපාක' }));
  [['උපේක්ෂා සහගත පංචද්වාරාවජ්ජන සිත', 'පඤ්චද්වාරාවජ්ජන', 'up', 'ah:1'], ['උපේක්ෂා සහගත මනෝද්වාරාවජ්ජන සිත', 'මනෝද්වාරාවජ්ජන', 'up', 'ah:3'], ['සෝමනස්ස සහගත හසිතුප්පාද සිත', 'හසිතුප්පාද', 'so', 'ah:4']].forEach(function (a) {
    AKR.push(add(++no, { no: no, name: a[0], short: a[1], bhumi: 'kama', jati: 'ki', ved: a[2], hetu: 0, grp: 'ahetukaKriya3Full', cet: a[3] }));
  });

  // ---------- කාමසෝභන 24 ----------
  function kamaSobhana(jati, grp, base, label) {
    var out = [];
    for (var j = 0; j < 8; j++) {
      var som = j < 4, nana = (j % 4) < 2, sas = j % 2 === 1;
      out.push(add(++no, { no: no,
        name: (som ? 'සෝමනස්ස' : 'උපේක්ෂා') + ' සහගත ඤාණ' + (nana ? 'සම්පයුත්ත' : 'විප්පයුත්ත') + ' ' + (sas ? 'සසංඛාරික' : 'අසංඛාරික') + ' සිත',
        short: (som ? 'සෝම.' : 'උපෙ.') + ' ඤාණ' + (nana ? 'සම්.' : 'වි.') + ' ' + (sas ? 'සසං.' : 'අසං.'),
        bhumi: 'kama', jati: jati, ved: som ? 'so' : 'up', hetu: nana ? 3 : 2, sankhara: sas ? 'සසංඛාරික' : 'අසංඛාරික',
        grp: grp, cet: 'ks:' + (base + Math.floor(j / 2)), kl: label }));
    }
    return out;
  }
  var KK = kamaSobhana('ku', 'kamaKusala8Full', 0, 'මහාකුසල්');
  var KVP = kamaSobhana('vi', 'kamaVipaka8Full', 8, 'මහාවිපාක');
  var KKR = kamaSobhana('ki', 'kamaKriya8Full', 4, 'මහාක්‍රියා');

  // ---------- රූපාවචර 15 ----------
  function rupa(jati, grp, word) {
    return JHANA.map(function (j, r) {
      return add(++no, { no: no, name: JH_ANGA[r] + ' සහිත ' + j + ' ධ්‍යාන ' + word + ' සිත', short: j + ' ධ්‍යාන',
        bhumi: 'rupa', jati: jati, ved: r < 4 ? 'so' : 'up', hetu: 3, jh: r, grp: grp, cet: 'mg:' + r });
    });
  }
  var RK = rupa('ku', 'rupaKusala5Full', 'කුසල්'), RV = rupa('vi', 'rupaVipaka5Full', 'විපාක'), RKR = rupa('ki', 'rupaKriya5Full', 'ක්‍රියා');

  // ---------- අරූපාවචර 12 ----------
  var ARU = ['ආකාසානඤ්චායතන', 'විඤ්ඤාණඤ්චායතන', 'ආකිඤ්චඤ්ඤායතන', 'නේවසඤ්ඤානාසඤ්ඤායතන'];
  function arupa(jati, grp, word) {
    return ARU.map(function (a) {
      return add(++no, { no: no, name: a + ' ' + word + ' සිත', short: a, bhumi: 'arupa', jati: jati, ved: 'up', hetu: 3, grp: grp, cet: 'mg:5' });
    });
  }
  var AK4 = arupa('ku', 'arupaKusala4Full', 'කුසල්'), AV4 = arupa('vi', 'arupaVipaka4Full', 'විපාක'), AKR4 = arupa('ki', 'arupaKriya4Full', 'ක්‍රියා');

  // ---------- ලෝකෝත්තර 8 / 40 ----------
  var PATH = ['සෝතාපත්ති', 'සකදාගාමි', 'අනාගාමි', 'අරහත්'];
  var L8M = [], L8P = [], L40 = { m: [], p: [] };
  var no82 = no;
  PATH.forEach(function (p) { L8M.push(add('l' + (++no), { no: no, name: p + ' මග්ග සිත', short: p + ' මග්ග', bhumi: 'lok', jati: 'ku', hetu: 3, grp: 'lokuttaraMagga20Full' })); });
  PATH.forEach(function (p) { L8P.push(add('l' + (++no), { no: no, name: p + ' ඵල සිත', short: p + ' ඵල', bhumi: 'lok', jati: 'vi', hetu: 3, grp: 'lokuttaraPhala20Full' })); });
  var n121 = no82;
  ['m', 'p'].forEach(function (mp) {
    PATH.forEach(function (p) {
      var arr = [];
      JHANA.forEach(function (j, r) {
        arr.push(add('x' + (++n121), { no: n121, name: p + ' ' + (mp === 'm' ? 'මග්ග' : 'ඵල') + ' සිත - ' + JH_ANGA[r].replace(/,/g, '') + ' සහිත ' + j + ' ධ්‍යාන',
          short: j, bhumi: 'lok', jati: mp === 'm' ? 'ku' : 'vi', ved: r < 4 ? 'so' : 'up', hetu: 3, jh: r,
          grp: mp === 'm' ? 'lokuttaraMagga20Full' : 'lokuttaraPhala20Full', cet: 'lk:' + r, path: p }));
      });
      L40[mp].push({ name: p + ' ' + (mp === 'm' ? 'මග්ග' : 'ඵල'), ids: arr });
    });
  });

  // PDF වගුවේ අංකය (1-121) → සිතේ හැඳුනුම
  //   (වගුවේ 26 = උපෙක්ඛා සන්තීරණ, 27 = සෝමනස්ස සන්තීරණ)
  function idOf(n) { return n === 26 ? '27' : n === 27 ? '26' : n >= 82 ? 'x' + n : String(n); }

  function fact(label, v) { return v ? '<div><span>' + label + '</span><strong>' + v + '</strong></div>' : ''; }

  // සිතේ ලක්ෂණ: [[ලේබලය, අගය], ...] — විස්තර පත්‍රය සහ සෙවුම් දර්ශකය (tools/generate-search-index.js) යන දෙකම භාවිත කරයි
  function factsOf(c) {
    return [['භූමිය', BHUMI[c.bhumi]], ['ජාතිය', c.vk || c.kl || JATI[c.jati]], ['වේදනාව', c.ved && VED[c.ved]], ['හේතු', HETU[c.hetu]],
      ['මූලය', c.root], ['සංඛාරය', c.sankhara], ['ධ්‍යාන අංග', c.jh != null ? JH_ANGA[c.jh] : '']].filter(function (f) { return f[1]; });
  }

  // මේ සිතට පමණක් අදාළ විස්තරය: දිගු විස්තරවලින් (cittaDetailData) එම සිතට වෙන් වූ කොටස තෝරයි.
  //   කණ්ඩායමේ අනෙක් සිත් මෙහි නොපෙන්වයි; සම්පූර්ණ විස්තර "විස්තරාත්මක විග්‍රහය" කොටසේ ඇත.
  //   ධ්‍යාන අංග: "7. රූපාවචර කුසල සිත් 5" විස්තරයෙන්; කෘත්‍ය: "සිත්වල කෘත්‍ය 14" කොටසින්.
  var ANGA = [['විතර්කය', 'අරමුණට සිත නගන්නේ ය.'], ['විචාරය', 'සිත අරමුණෙහි හසුරුවන්නේ ය.'], ['පීතිය', 'අරමුණෙන් සිත පිනවන්නේ ය.'],
    ['සුඛය', 'සිතට ආරම්මණ රසය අනුභව කරවන්නේ ය.'], ['උපේක්ෂාව', 'සොම්නසුත් නො වැ දොම්නසුත් නො වැ මධ්‍යස්ථ වේදනාව ය.'],
    ['ඒකග්ගතාව', 'නොයෙක් අරමුණුවල සිත විසිර යා නො දී එක අරමුණෙක යොදා තබන්නේ ය.']];
  var KICCA = { p: ['පටිසන්ධි', 'නව භවයක් ගැට ගැසීම'], b: ['භවඞ්ග', 'භවයේ පැවැත්ම රැකීම'], c: ['චුති', 'භවයෙන් චුත වීම'],
    t: ['තදාරම්මණ', 'ජවනයේ අරමුණම ගැනීම'], j: ['ජවන', 'අරමුණ වේගයෙන් රස විඳීම'] };
  function block(title, rows) {
    return '<div><h4>' + title + '</h4><ul>' + rows.map(function (r) { return '<li><strong>' + r[0] + '</strong> - ' + r[1] + '</li>'; }).join('') + '</ul></div>';
  }
  function angas(jh) { return block('ධ්‍යාන අංග', jh === 4 ? ANGA.slice(4) : ANGA.slice(jh, 4).concat([ANGA[5]])); }
  function kicca(keys) { return block('කෘත්‍ය', keys.split('').map(function (k) { return KICCA[k]; })); }
  var RAHAT = '<p>මේ සිත රහතන් වහන්සේට පමණක් උපදී.</p>';
  var essayDom = {};
  function essayOf(i) {
    if (!essayDom[i]) { essayDom[i] = document.createElement('template'); essayDom[i].innerHTML = cittaDetailData[i].desc; }
    return essayDom[i].content;
  }
  function ownText(c) {
    var root = essayOf(ESSAY[c.grp]);
    function heads(sel, re) { return [].filter.call(root.querySelectorAll(sel), function (x) { return re.test(x.textContent.trim()); }); }
    function card(hd) { if (!hd) return ''; var k = hd.parentElement.cloneNode(true); k.removeChild(k.querySelector(hd.tagName)); return '<div>' + k.innerHTML + '</div>'; }
    function lis(idx) { var l = root.querySelectorAll('ul > li'); return '<ul>' + idx.map(function (i) { return l[i] ? l[i].outerHTML : ''; }).join('') + '</ul>'; }
    var n = c.no;
    switch (c.grp) {
      case 'lobha8Full': return card(heads('h4', /සිත - /)[n - 1]);
      case 'dosa2Full': return lis([0, 1]) + card(heads('h4', /සිත - /)[n - 9]);
      case 'moha2Full': return lis([n - 10]) + card(heads('h4', /සිත$/)[n - 11]);
      case 'kamaKusala8Full': return lis([c.ved === 'so' ? 0 : -1, 1, c.sankhara === 'අසංඛාරික' ? 2 : -1]);
      case 'kamaVipaka8Full': return '<p>කාමාවචර කුසල් සිත් 8 අතුරෙන් මේ නමින් ම ඇති සිතට ආකාරයෙන් සමාන වූ සහේතුක විපාක සිත ය.</p>' + kicca('pbtc');
      case 'kamaKriya8Full': return '<p>කාමාවචර කුසල් සිත් 8 අතුරෙන් මේ නමින් ම ඇති සිතට ආකාරයෙන් සමාන වූ සහේතුක ක්‍රියා සිත ය.</p>' + RAHAT + kicca('j');
      case 'rupaKusala5Full': return angas(c.jh) + '<div><h4>නීවරණ දුරු කිරීම</h4>' + lis([0, 1, 2, 3, 4].slice(c.jh)) + '</div>';
      case 'rupaVipaka5Full': return angas(c.jh) + kicca('pbc');
      case 'rupaKriya5Full': return RAHAT + angas(c.jh) + kicca('j');
      case 'arupaKusala4Full': return lis([ARU.indexOf(c.short)]) + angas(4);
      case 'arupaVipaka4Full': return lis([ARU.indexOf(c.short)]) + angas(4) + kicca('pbc');
      case 'arupaKriya4Full': return RAHAT + lis([ARU.indexOf(c.short)]) + angas(4) + kicca('j');
      case 'akusalaVipaka7Full': case 'kusalaAhetuka8Full': case 'ahetukaKriya3Full': return card(heads('h5', new RegExp('^' + n + '\\.'))[0]);
      case 'lokuttaraMagga20Full': case 'lokuttaraPhala20Full': return card(root.querySelectorAll('h5')[PATH.indexOf(c.path)]);
    }
    return '';
  }

  function detail(id) {
    var c = I[id], g = citta121Data[c.grp] || {};
    var h = '<p class="ca-d__path">' + BHUMI[c.bhumi] + ' › ' + (g.title || '') + '</p>';
    h += '<h2 class="ca-d__name" id="ca-d-title"><span class="ca-d__no">' + c.no + '</span>' + c.name + '</h2>';
    h += '<div class="ca-d__grid">' + factsOf(c).map(function (f) { return fact(f[0], f[1]); }).join('') + '</div>';
    if (c.cet) h += '<div class="ca-cet" data-cet="' + c.cet + '"><button type="button" class="ca-cet__btn" aria-expanded="false" aria-controls="ca-cet-list"><span>මේ සිත සමඟ යෙදෙන චෛතසික බලන්න</span></button><div class="ca-cet__list" id="ca-cet-list" hidden></div></div>';
    var own = ownText(c);
    if (own) h += '<h3 class="ca-d__h">විස්තරය</h3><div class="ca-d__group ca-d__own">' + own + '</div>';
    return h;
  }

  // ---------- සිත සමඟ යෙදෙන චෛතසික: විස්තර පත්‍රය තුළම ----------
  //   සම්ප්‍රයෝග දත්ත caitasika-atlas.js හිම ඇත; පළමු වරට එබූ විට පමණක් පූරණය වේ.
  var cetOpen = false, cetWait = null;      // cetOpen: පෙර / ඊළඟ සිතට යන විටත් විවෘතව තබයි
  function withCet(ok, fail) {
    if (window.CAITASIKA_ATLAS) { ok(); return; }
    if (cetWait) { cetWait.push([ok, fail]); return; }
    cetWait = [[ok, fail]];
    var files = ['../data/paramattha/caitasika-data.js', '../assets/js/pages/caitasika-atlas.js'];
    (function next() {
      var done = function () { var w = cetWait, good = !!window.CAITASIKA_ATLAS; cetWait = null; w.forEach(function (x) { x[good ? 0 : 1](); }); };
      if (!files.length) { done(); return; }
      var s = document.createElement('script');
      s.src = files.shift(); s.onload = next; s.onerror = done;
      document.body.appendChild(s);
    })();
  }
  function cetHtml(key) {
    var A = window.CAITASIKA_ATLAS, c = A.cittaOf(key), all = c.req.concat(c.opt);
    var h = '<div class="ca-result__top"><span class="ca-result__n">' + all.length + '</span><div><div class="ca-result__t">යෙදෙන චෛතසික</div>' +
      (c.opt.length ? '<div class="ca-cet__key"><span><i></i><span>නියතව යෙදෙන</span> <b>' + c.req.length + '</b></span><span class="is-opt"><i></i><span>විටෙක යෙදෙන</span> <b>' + c.opt.length + '</b></span></div>' : '') + '</div></div>';
    A.rasi.forEach(function (r) {
      r.subs.forEach(function (s) {
        var ids = s.ids.filter(function (id) { return all.indexOf(id) >= 0; }); if (!ids.length) return;
        h += '<section class="ca-cet__g ca-cet__g--' + r.key + '"><h4><span>' + s.name + '</span> <b>' + ids.length + '</b></h4><div class="ca-cet__tiles">' + ids.map(function (id) {
          return '<button type="button" class="ca-cet__t' + (c.opt.indexOf(id) >= 0 ? ' is-opt' : '') + '" data-id="' + id + '" aria-expanded="false"><b>' + id + '</b><span>' + A.list[id - 1].name + '</span></button>';
        }).join('') + '</div></section>';
      });
    });
    return h;
  }
  function setCet(box, open) {
    var list = box.querySelector('.ca-cet__list'), btn = box.querySelector('.ca-cet__btn');
    cetOpen = open;
    btn.setAttribute('aria-expanded', String(open));
    if (!open) { list.hidden = true; return; }
    withCet(function () {
      if (!list.firstChild) list.innerHTML = cetHtml(box.getAttribute('data-cet'));
      list.hidden = btn.getAttribute('aria-expanded') !== 'true';
    }, function () { cetOpen = false; btn.setAttribute('aria-expanded', 'false'); });
  }
  // චෛතසිකයක් එබූ විට: එහි විස්තරය ඒ කාණ්ඩය යටින්ම
  function toggleCet(t) {
    var list = t.closest('.ca-cet__list'), was = t.getAttribute('aria-expanded') === 'true', old = list.querySelector('.ca-cet__d');
    if (old) old.parentNode.removeChild(old);
    [].forEach.call(list.querySelectorAll('.ca-cet__t[aria-expanded="true"]'), function (x) { x.setAttribute('aria-expanded', 'false'); });
    if (was) return;
    t.setAttribute('aria-expanded', 'true');
    var d = document.createElement('div'); d.className = 'ca-cet__d';
    d.innerHTML = '<h5>' + window.CAITASIKA_ATLAS.list[+t.getAttribute('data-id') - 1].name + '</h5>' + window.CAITASIKA_ATLAS.cetBody(+t.getAttribute('data-id'));
    t.closest('.ca-cet__g').appendChild(d);
    setTimeout(function () {                // එබූ නම සහ විස්තරයේ ආරම්භය එකවර පෙනෙන සේ
      var b = body.getBoundingClientRect(), over = Math.min(d.getBoundingClientRect().bottom - b.bottom + 16, t.getBoundingClientRect().top - b.top - 12);
      if (over > 0) body.scrollTop += over;
    }, 30);
  }

  // ---------- විස්තර පත්‍රය (සිත් 121 වගුවේ පේළියක් එබූ විට) ----------
  var dlg = document.getElementById('ca-detail'), body = dlg && dlg.querySelector('.ca-d__body'), curN = 0, curS = -1;   // curS: වර්ගීකරණ සාරාංශයේ කාඩ්පත
  function openN(n) {
    if (!dlg || n < 1 || n > 121) return;
    curN = n; curS = -1;
    var c = I[idOf(n)];
    body.innerHTML = detail(idOf(n)).replace('<span class="ca-d__no">' + c.no + '</span>', '<span class="ca-d__no">' + n + '</span>');
    document.getElementById('ca-prev').disabled = n <= 1;
    document.getElementById('ca-next').disabled = n >= 121;
    document.getElementById('ca-pos').textContent = n + ' / 121';
    var cb = body.querySelector('.ca-cet'); if (cb && cetOpen) setCet(cb, true);
    body.scrollTop = 0;
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    try { history.replaceState(null, '', '#c' + n); } catch (e) {}
  }
  // වර්ගීකරණ සාරාංශය: නම පමණක් ඇති කාඩ්පතක් එබූ විට
  function openS(i) {
    var s = typeof cittaData !== 'undefined' && cittaData[i]; if (!dlg || !s) return;
    curS = i; curN = 0;
    body.innerHTML = '<h2 class="ca-d__name" id="ca-d-title">' + s.category + '</h2><p class="ca-d__desc">' + s.description + '</p>' +
      '<dl class="ca-sum">' + s.items.map(function (it) { return '<div' + (it.name === 'මුළු ගණන' ? ' class="is-total"' : '') + '><dt>' + it.name + '</dt><dd>' + it.role + '</dd></div>'; }).join('') + '</dl>';
    document.getElementById('ca-prev').disabled = i <= 0;
    document.getElementById('ca-next').disabled = i >= cittaData.length - 1;
    document.getElementById('ca-pos').textContent = (i + 1) + ' / ' + cittaData.length;
    body.scrollTop = 0;
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    try { history.replaceState(null, '', '#cs' + i); } catch (e) {}
  }
  function step(d) { if (curS >= 0) openS(curS + d); else openN(curN + d); }
  if (dlg) {
    var close = function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); };
    dlg.querySelector('.ca-d__x').addEventListener('click', close);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    body.addEventListener('click', function (e) {
      var b = e.target.closest('.ca-cet__btn'), t = e.target.closest('.ca-cet__t');
      if (b) setCet(b.parentNode, b.getAttribute('aria-expanded') !== 'true'); else if (t) toggleCet(t);
    });
    dlg.addEventListener('close', function () {
      cetOpen = false;
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      var r = document.querySelector(curS >= 0 ? '.ca-namecard[data-s="' + curS + '"]' : '.ct-row[data-n="' + curN + '"]'); if (r) r.focus();
    });
    document.getElementById('ca-prev').addEventListener('click', function () { step(-1); });
    document.getElementById('ca-next').addEventListener('click', function () { step(1); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  }

  // සිත් 121 වගුව (citta121-table.js) සඳහා
  window.CITTA_ATLAS = {
    open: openN,
    describe: function (n) { var c = I[idOf(n)]; return c ? { name: c.name, group: (citta121Data[c.grp] || {}).title || '', facts: factsOf(c) } : null; },
    info: function (n) { var c = I[idOf(n)]; return c ? { jati: c.jati, hetu: c.hetu, ved: c.ved, bhumi: c.bhumi } : null; }
  };

  function start() {
    buildReading();
    var goSec = window.PMAtlas && PMAtlas.sections();
    function fromHash() {
      if (!dlg || dlg.isConnected === false) return;
      var m = /^#c(s?)(\d{1,3})$/.exec(location.hash); if (!m) return;
      if (!m[1]) { openN(+m[2]); return; }
      if (goSec) goSec('cards', false);      // සෙවුමෙන් ආ සබැඳිය: #cs<n>
      openS(+m[2]);
    }
    fromHash();
    document.addEventListener('pm-hash', fromHash);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();


  // ---------- කියවීමේ කොටස් ----------
  function acc(n, title, html, open) {
    return '<details class="ca-acc"' + (open ? ' open' : '') + '><summary>' + (n != null ? '<span class="ca-acc__n">' + n + '</span>' : '') + '<span>' + title + '</span></summary><div class="ca-acc__body">' + html + '</div></details>';
  }
  function buildReading() {
    var g = document.getElementById('citta-groups');
    if (g) {
      var order = [['citta121Summary'], ['akusala12Full', 'lobha8Full', 'dosa2Full', 'moha2Full'], ['ahetuka18Full', 'akusalaVipaka7Full', 'kusalaAhetuka8Full', 'ahetukaKriya3Full'],
        ['kamaKusala24Full', 'kamaKusala8Full', 'kamaVipaka8Full', 'kamaKriya8Full'], ['rupa15Full', 'rupaKusala5Full', 'rupaVipaka5Full', 'rupaKriya5Full'],
        ['arupa12Full', 'arupaKusala4Full', 'arupaVipaka4Full', 'arupaKriya4Full'], ['lokuttara40Full', 'lokuttaraMagga20Full', 'lokuttaraPhala20Full']];
      g.innerHTML = order.map(function (grp, i) {
        var head = citta121Data[grp[0]];
        var inner = head.desc + grp.slice(1).map(function (k) { return '<h4 class="ca-d__h">' + citta121Data[k].title + '</h4>' + citta121Data[k].desc; }).join('');
        return acc(null, head.title, inner, i === 0);
      }).join('');
    }
    var d = document.getElementById('citta-essays');
    if (d) d.innerHTML = cittaDetailData.map(function (x, i) { return acc(null, x.title, x.desc, i === 0); }).join('');
    var c = document.getElementById('citta-cards');
    if (c && typeof cittaData !== 'undefined') {
      // එක් එක් භූමිය (A / B / C / D) වෙනම පේළියකට; අවසානයේ සංග්‍රහ ගාථා
      var rows = [], last = null;
      cittaData.forEach(function (s, i) {
        var k = (/^([A-D])\d?\. /.exec(s.category) || [0, i ? 'z' : '0'])[1];
        if (k !== last) rows.push([]);
        last = k;
        rows[rows.length - 1].push('<button type="button" class="ca-namecard" data-s="' + i + '" aria-haspopup="dialog"><span>' + s.category + '</span><i class="fas fa-chevron-right" aria-hidden="true"></i></button>');
      });
      c.innerHTML = rows.map(function (r) { return '<div class="ca-namecards">' + r.join('') + '</div>'; }).join('');
      c.addEventListener('click', function (e) { var b = e.target.closest('.ca-namecard'); if (b) openS(+b.getAttribute('data-s')); });
    }
  }
})();
