/* ============================================================
   pali-bold.js — සතර පරමාර්ථ පිටුවේ විස්තර අතර ඇති පාලි පාඨ සහ වචන තද අකුරින් පෙන්වීම
   • ලැයිස්තුව: data/paramattha/pali-bold.js
   • HTML / දත්ත / පරිවර්තන යතුරු වෙනස් නොකරයි: පෙන්වන පාඨය පමණක් <b class="pb"> තුළට ගනී.
     භාෂාව මාරු කිරීමට පෙර i18n.js මගින් undo() කැඳවා මුල් පාඨය නැවත තබයි.
   • සිංහල නොවන භාෂාවලදී ලැයිස්තුව රෝමානු / මියන්මාර අකුරට හරවා සොයයි.
   ============================================================ */
(function () {
  'use strict';
  var DATA = window.PALI_BOLD_DATA, root = document.getElementById('pm-view');
  if (!DATA || !root) return;
  var SKIP = 'h1,h2,h3,h4,h5,h6,strong,b,button,summary,script,style,svg,input,textarea,.pali-text,.gatha-box,.vt-gatha,.pb-w,[data-no-i18n]';
  var WORD = /[\u0D80-\u0DFF\u200C\u200Da-zA-Z\u00C0-\u024F\u1E00-\u1EFF\u1000-\u109F]/;

  function lang() { return window.MX_I18N && MX_I18N.lang ? MX_I18N.lang() : 'si'; }
  // දිග නොවෙනස් වන ලෙස සමාන අකුරු එකකට
  function fold(s) { return s.replace(/ේ/g, 'ෙ').replace(/ෝ/g, 'ො').replace(/[A-ZĀĪŪṬḌṆṄÑḶṂ]/g, function (c) { return c.toLowerCase(); }).replace(/[ṅṁ]/g, 'ṃ'); }
  function rx(s) { return s.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&').replace(/\s+/g, '\\s+').replace(/්/g, '්\\u200C?'); }

  // ---------- සිංහල අකුරින් ඇති පාලි → රෝමානු ----------
  var C = { ක: 'k', ඛ: 'kh', ග: 'g', ඝ: 'gh', ඞ: 'ṅ', ච: 'c', ඡ: 'ch', ජ: 'j', ඣ: 'jh', ඤ: 'ñ', ට: 'ṭ', ඨ: 'ṭh', ඩ: 'ḍ', ඪ: 'ḍh', ණ: 'ṇ', ත: 't', ථ: 'th',
    ද: 'd', ධ: 'dh', න: 'n', ප: 'p', ඵ: 'ph', බ: 'b', භ: 'bh', ම: 'm', ය: 'y', ර: 'r', ල: 'l', ව: 'v', ස: 's', හ: 'h', ළ: 'ḷ' };
  var V = { 'ා': 'ā', 'ි': 'i', 'ී': 'ī', 'ු': 'u', 'ූ': 'ū', 'ෙ': 'e', 'ො': 'o' };
  var I = { අ: 'a', ආ: 'ā', ඉ: 'i', ඊ: 'ī', උ: 'u', ඌ: 'ū', එ: 'e', ඒ: 'e', ඔ: 'o', ඕ: 'o' };
  function roman(s) {
    var o = '', i, c, n;
    for (i = 0; i < s.length; i++) {
      c = s.charAt(i);
      if (C[c]) { o += C[c]; n = s.charAt(i + 1); if (n === '්') i++; else if (V[n]) { o += V[n]; i++; } else o += 'a'; }
      else if (I[c]) o += I[c];
      else if (c === 'ං') o += 'ṃ';
      else if (c !== '\u200C' && c !== '\u200D') o += c;
    }
    return o;
  }

  // ---------- භාෂාවට අදාළ සෙවුම ----------
  function byLen(a, b) { return b.length - a.length; }
  var cache = {};
  /* find(t): තද කළ යුතු [මුල, අග] ලැයිස්තුව (t = fold කළ පාඨය) */
  function finder(l) {
    if (cache[l]) return cache[l];
    var si = l === 'si', my = l === 'my';
    var conv = si ? String : my ? function (s) { return PaliScript.toMyanmar(roman(s)); } : function (s) { return fold(roman(s)); };
    var single = DATA.phrases.filter(function (p) { return !/\s/.test(p); });
    var gloss = '(?:' + DATA.gloss.concat(si ? [] : single).map(conv).sort(byLen).map(rx).join('|') + ')(?=' + (si ? '\\s+[-–]\\s' : '\\s*[:：]|\\s+[-–]\\s') + ')';
    if (si) {
      var all = new RegExp(DATA.phrases.slice().sort(byLen).map(rx).join('|') + '|' + gloss, 'g');
      return (cache[l] = function (t) { return hits(t, all); });
    }
    // සිංහල නොවන: ලැයිස්තුවේ පාලි වචනවලින් පමණක් සෑදුණු, වචන දෙකක් හෝ වැඩි පේළි (පරිවර්තනවල විරාම ලකුණු වෙනස් විය හැක)
    var words = Object.create(null);
    DATA.phrases.concat(DATA.gloss).forEach(function (p) { p.split(/[\s,;:.\-–—0-9]+/).forEach(function (w) { if (w) words[conv(w)] = 1; }); });
    var one = new RegExp(gloss + (my ? '' : '|[a-zāīūṭḍṇñḷṃ]{2,}(?:[aiu]ṃ|tīti)'), 'g');   // රෝමානු: -ṃ / -tīti අගැති වචන
    // ධාතු ආදී නාම ලැයිස්තු පමණක් ඇති පේළි (පඨවි, ආපො, තෙජො…) පාඨ නොවේ
    var LIST = new RegExp('^(?:(?:' + ['පඨවී', 'ආපො', 'තෙජො', 'වායො', 'වණ්ණ', 'සන්තති', 'ජරතා', 'අනිච්චතා'].map(conv).join('|') + ')[\\s,၊]*)+$');
    var tok = my ? /[\u1000-\u1049\u104C-\u109F]+/g : /[a-zāīūṭḍṇñḷṃ]+/g, strong = my ? /..(?:ံ|န္တိ|တီတိ|ော|ေါ|ဿ|တွာ|ေသု|ေဟိ|ေန|ာနိ|ာတိ)$/ : /..(?:ṃ|o|nti|tīti|āti|ssa|mhi|tvā|esu|ehi|ena|āni|eva|ñca|ati|eti)$/, gap = /^[\s,၊]*$/;
    return (cache[l] = function (t) {
      var out = hits(t, one), m, run = null;
      function end() { if (run && run.n > 1 && run.s && !LIST.test(t.slice(run.a, run.b))) out.push([run.a, run.b]); run = null; }
      tok.lastIndex = 0;
      while ((m = tok.exec(t))) {
        var a = m.index, b = a + m[0].length;
        if (!words[m[0]] && !(!my && /..[aiu]ṃ$/.test(m[0]))) { end(); continue; }
        if (run && !gap.test(t.slice(run.b, a))) end();
        if (!run) run = { a: a, n: 0, s: false };
        run.b = b; run.n++; run.s = run.s || strong.test(m[0]);
      }
      end();
      out.sort(function (x, y) { return x[0] - y[0] || y[1] - x[1]; });
      return out.filter(function (h, i) { for (var j = 0; j < i; j++) if (out[j][1] > h[0]) return false; return true; });
    });
  }
  function hits(t, re) {
    var o = [], m; re.lastIndex = 0;
    while ((m = re.exec(t))) {
      var a = m.index, b = a + m[0].length;
      if ((a && WORD.test(t.charAt(a - 1))) || (b < t.length && WORD.test(t.charAt(b)))) { re.lastIndex = a + 1; continue; }
      o.push([a, b]);
    }
    return o;
  }

  function wrap(node, find) {
    var raw = node.nodeValue;
    if (raw.length < 4) return;
    var h = find(fold(raw)), last = 0, f;
    if (!h.length) return;
    f = document.createElement('span');
    h.forEach(function (x) {
      if (x[0] > last) f.appendChild(document.createTextNode(raw.slice(last, x[0])));
      var e = document.createElement('b'); e.className = 'pb'; e.textContent = raw.slice(x[0], x[1]);
      f.appendChild(e); last = x[1];
    });
    if (last < raw.length) f.appendChild(document.createTextNode(raw.slice(last)));
    f.className = 'pb-w'; f.__o = node;
    node.parentNode.replaceChild(f, node);
  }
  function apply(el) {
    el = el || root;
    if (!el.isConnected || (el.parentNode && el.parentNode.closest && el.parentNode.closest(SKIP))) return;
    var l = lang(), find = finder(l), has = l === 'si' ? /[\u0D80-\u0DFF]/ : l === 'my' ? /[\u1000-\u109F]/ : /[āīūṃṅñṭḍṇḷ]|[a-z]{4}/i, list = [];
    if (el.nodeType === 3) list.push(el);
    else if (el.nodeType === 1) {
      var w = document.createTreeWalker(el, 5, { acceptNode: function (n) {
        if (n.nodeType === 1) return n.matches(SKIP) ? 2 : 3;
        return has.test(n.nodeValue) ? 1 : 3;
      } }), n;
      if (el.matches(SKIP)) return;
      while ((n = w.nextNode())) list.push(n);
    }
    list.forEach(function (n) { wrap(n, find); });
  }
  function undo() {
    Array.prototype.forEach.call(root.querySelectorAll('.pb-w'), function (s) { if (s.__o) s.parentNode.replaceChild(s.__o, s); });
    queue = [];
  }

  // අලුතින් එක් වන කොටස් (පාඩම්, විස්තර පත්‍ර): i18n.js පරිවර්තනය කළ පසු
  var queue = [], raf = 0;
  function flush() { raf = 0; var q = queue; queue = []; q.forEach(function (n) { if (n.isConnected) apply(n); }); }
  function add(n) { queue.push(n); if (!raf) raf = setTimeout(flush, 0); }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'characterData') { add(m.target); return; }
      Array.prototype.forEach.call(m.addedNodes, function (n) { if (!(n.className === 'pb-w')) add(n); });
    });
  }).observe(root, { childList: true, subtree: true, characterData: true });

  window.PALI_BOLD = { apply: apply, undo: undo };
  add(root);
})();
