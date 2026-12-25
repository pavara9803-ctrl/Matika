/* ============================================================
   i18n.js — සිංහල / English / မြန်မာ (Burmese) / (පසුව 中文) භාෂා මාරුව (Language switch)
   • සිංහල මුල් පාඨය කිසිවිටෙක වෙනස් නොකෙරේ; අනෙක් භාෂා පෙනෙන්නේ තිරයේ පමණි.
   • මුල් පාඨය → පරිවර්තන assets/i18n/<භාෂා>-*.js ගොනුවල ඇත:
       MX_I18N.add({ 'සිංහල පාඨය': 'English text' });          // en-*.js
       MX_I18N.add({ 'සිංහල පාඨය': 'မြန်မာ စာသား' }, 'my');   // my-*.js
   • පරිවර්තනයක් නැති පාඨ: මියන්මාර් / චීන දසුනේදී English පෙන්වයි; එයත් නැත්නම් සිංහලෙන් ම.
   • තෝරාගත් භාෂාව localStorage('matika-lang') හි සුරැකේ; ?lang=en|my යොදා ද විවෘත කළ හැක.
   ============================================================ */
(function () {
  'use strict';
  if (window.MX_I18N) return;

  var KEY = 'matika-lang';
  var SIN = /[඀-෿]/;
  var SCRIPT = document.currentScript && document.currentScript.src;
  var ROOT = SCRIPT ? SCRIPT.replace(/assets\/js\/i18n\.js(\?.*)?$/, '') : './';
  var ATTRS = ['title', 'aria-label', 'placeholder', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, HEAD: 1, TITLE: 1 };

  /* භාෂා ලැයිස්තුව. READY=false නම් තේරීම් මෙනුවේ නොපෙන්වයි (පරිවර්තනය තවම සූදානම් නැත). */
  var LANGS = [
    { code: 'si', short: 'සිං', name: 'සිංහල', ready: true },
    { code: 'en', short: 'EN', name: 'English', ready: true },
    { code: 'my', short: 'မြန်', name: 'မြန်မာဘာသာ', ready: true },
    { code: 'zh', short: '简体', name: '简体中文', ready: true },
    { code: 'zh-Hant', short: '繁體', name: '繁體中文', ready: true }
  ];
  /* පරිවර්තන ගොනු ලැයිස්තුව (AVAILABLE) සහ අකුරු — i18n-boot.js හි (පිටුවේ <head> හි පූරණය වේ) */
  var BOOT = window.MX_I18N_BOOT || null;
  var dicts = { en: Object.create(null), my: Object.create(null), zh: Object.create(null), 'zh-Hant': Object.create(null) };  // සිංහල (සාමාන්‍යකරණය කළ) → පරිවර්තනය
  var patterns = { en: [], my: [], zh: [], 'zh-Hant': [] };    // [RegExp, replacement|function] — ඉලක්කම් අඩංගු පාඨ සඳහා
  var lang = 'si';
  var applied = false;     /* DOM එක දැනට පරිවර්තිත තත්ත්වයේ ඇත්ද */
  var listeners = [];
  var observer = null;
  var loaded = {};
  var pending = 0;

  /* වේගවත් මාර්ගය: දැනටමත් සාමාන්‍යකරණය වූ පාඨයක් (බොහෝමයක්) නැවත සකසන්නේ නැත */
  var ODDWS = /[^\S ]| {2}|^ | $/;
  function norm(s) {
    s = String(s);
    return ODDWS.test(s) ? s.replace(/\s+/g, ' ').trim() : s;
  }

  /* ---------- පරිවර්තනය ---------- */
  /* ශබ්දකෝෂ Object.create(null) — prototype නැති නිසා සෘජු සෙවීම ආරක්ෂිතයි සහ වේගවත් */
  var has = function (o, k) { return o[k] !== undefined; };
  /* සෙවුම් පිළිවෙළ: තෝරාගත් භාෂාව → English (පරිවර්තනයක් නැති විට) */
  function chain() { return lang === 'si' ? [] : lang === 'en' ? ['en'] : [lang, 'en']; }
  function dget(k) {
    var c = chain();
    for (var i = 0; i < c.length; i++) if (has(dicts[c[i]], k)) return dicts[c[i]][k];
    return null;
  }
  function lookup(s) {
    if (!SIN.test(s)) return null;            /* සිංහල නැති (හිස් / ඉලක්කම් / English) — ඉක්මනින් ඉවතට */
    var k = norm(s);
    var c = chain();
    for (var j = 0; j < c.length; j++) {
      if (has(dicts[c[j]], k)) return dicts[c[j]][k];
      var ps = patterns[c[j]];
      for (var i = 0; i < ps.length; i++) {
        if (ps[i][0].test(k)) return k.replace(ps[i][0], ps[i][1]);
      }
    }
    return null;
  }

  /* පරිවර්තනය ඇත්නම් තෝරාගත් භාෂාවෙන්, නැත්නම් මුල් පාඨය */
  function t(s) {
    if (lang === 'si' || typeof s !== 'string') return s;
    var r = lookup(s);
    return r == null ? s : r;
  }

  /* ---------- DOM ---------- */
  function skipNode(n) {
    for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
      if (SKIP[p.nodeName] || p.hasAttribute('data-no-i18n')) return true;
    }
    return false;
  }

  function doText(node) {
    var cur = node.nodeValue;
    if (node.__mxt !== undefined && cur === node.__mxt) return;      // දැනටමත් පරිවර්තිතයි
    var en = lookup(cur);
    if (en == null) { node.__mxo = undefined; node.__mxt = undefined; return; }
    var lead = cur.match(/^\s*/)[0], trail = cur.match(/\s*$/)[0];
    node.__mxo = cur;
    node.__mxt = lead + en + trail;
    node.nodeValue = node.__mxt;
  }

  function undoText(node) {
    if (node.__mxo !== undefined && node.nodeValue === node.__mxt) node.nodeValue = node.__mxo;
    node.__mxo = undefined; node.__mxt = undefined;
  }

  function doAttrs(el) {
    if (!el.hasAttributes()) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      var cur = el.getAttribute(a);
      if (cur == null) continue;
      var rec = el.__mxa && el.__mxa[a];
      if (rec && cur === rec.t) continue;
      var en = lookup(cur);
      if (en == null) { if (rec) delete el.__mxa[a]; continue; }
      (el.__mxa || (el.__mxa = {}))[a] = { o: cur, t: en };
      el.setAttribute(a, en);
    }
  }

  function undoAttrs(el) {
    if (!el.__mxa) return;
    for (var a in el.__mxa) {
      if (el.getAttribute(a) === el.__mxa[a].t) el.setAttribute(a, el.__mxa[a].o);
    }
    el.__mxa = null;
  }

  function doAttrsH(el) { doAttrs(el); doHtml(el); }
  function undoAttrsH(el) { undoHtml(el); undoAttrs(el); }

  /* DOM ගස සෘජුව (firstChild/nextSibling) ගමන් කරයි — TreeWalker + JS filter එකට වඩා
     බොහෝ වේගවත් (සෑම node එකකටම JS callback එකක් නැත). */
  function visit(el, fn, attrFn) {
    attrFn(el);                               /* doHtml මගින් el හි දරුවන් නැවත සැකසිය හැක — ඉන්පසු ගමන් කරයි */
    for (var c = el.firstChild; c; c = c.nextSibling) {
      var t = c.nodeType;
      if (t === 3) fn(c);
      else if (t === 1) {
        if (SKIP[c.nodeName]) {
          /* <textarea> ඇතුළත පාඨය නොවෙනස් — නමුත් එහි placeholder / title පරිවර්තනය කරයි */
          if (c.nodeName === 'TEXTAREA' && !c.hasAttribute('data-no-i18n')) doAttrs(c);
        } else if (!c.hasAttribute('data-no-i18n')) {
          visit(c, fn, attrFn);
        }
      }
    }
  }

  function walk(root, fn, attrFn) {
    if (!root) return;
    if (root.nodeType === 3) { if (!skipNode(root)) fn(root); return; }
    if (root.nodeType === 9) root = root.body;
    if (!root || (root.nodeType !== 1 && root.nodeType !== 11)) return;
    if (root.nodeType === 1) {
      if (SKIP[root.nodeName]) {
        if (root.nodeName === 'TEXTAREA' && !root.hasAttribute('data-no-i18n') && !skipNode(root)) doAttrs(root);
        return;
      }
      if (root.hasAttribute('data-no-i18n') || skipNode(root)) return;
      visit(root, fn, attrFn);
      return;
    }
    /* DocumentFragment */
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c, fn, attrFn);
  }


  /* ---------- Inline markup සහිත block පරිවර්තනය ----------
     <p>සිංහල <strong>සිංහල</strong> ...</p> වැනි අංගයක් (block-level අංග නැති, උප-අංග ඇති) එක් පරිවර්තන
     ඒකකයක් ලෙස සලකයි. යතුර: innerHTML, ඉන් සිංහල නැති අංග ⟦n⟧ ලෙසත්, සිංහල ඇති අංග <n>…</n> ලෙසත් ආදේශ කර ඇත. */
  var BLOCKSEL = 'div,p,ul,ol,li,table,thead,tbody,tr,td,th,h1,h2,h3,h4,h5,h6,section,article,blockquote,details,summary,pre,dl,dt,dd,header,footer,nav,main,figure,form,select,textarea';
  var BLOCK = {};
  BLOCKSEL.split(',').forEach(function (n) { BLOCK[n.toUpperCase()] = 1; });
  function isCand(el) {
    if (el.nodeType !== 1 || !el.firstElementChild || SKIP[el.nodeName]) return false;
    /* ඉක්මන් ප්‍රතික්ෂේපය: සෘජු දරුවෙකු block අංගයක් නම් (විශාල container) — සම්පූර්ණ උප-ගස පරීක්ෂා නොකරයි */
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (BLOCK[c.nodeName]) return false;
    return SIN.test(el.textContent) && !el.querySelector(BLOCKSEL);
  }
  function esc(x) { return x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function sig(el) {
    var holes = [], holeNodes = [], tags = [];
    function rec(node) {
      var s = '';
      for (var c = node.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) s += esc(c.nodeValue);
        else if (c.nodeType === 1) {
          if (!SIN.test(c.textContent)) { holes.push(c.outerHTML); holeNodes.push(c); s += '⟦' + holes.length + '⟧'; }
          else { tags.push(c); var i = tags.length; s += '<' + i + '>' + rec(c) + '</' + i + '>'; }
        }
      }
      return s;
    }
    return { key: norm(rec(el)), holes: holes, holeNodes: holeNodes, tags: tags };
  }

  /* මුල් දරු node ලැයිස්තු සුරකියි (මුල් අංගය පළමුව, ඉන්පසු tags ලේඛන පිළිවෙළින්) */
  function saveKids(el, tags) {
    var out = [{ n: el, k: [].slice.call(el.childNodes) }];
    for (var i = 0; i < tags.length; i++) out.push({ n: tags[i], k: [].slice.call(tags[i].childNodes) });
    return out;
  }
  function restoreKids(saved) {
    for (var i = 0; i < saved.length; i++) {
      var n = saved[i].n, k = saved[i].k;
      while (n.firstChild) n.removeChild(n.firstChild);
      for (var j = 0; j < k.length; j++) n.appendChild(k[j]);
    }
  }
  /* පරිවර්තිත සැකිල්ල (<n>…</n>, ⟦n⟧) මුල් අංගම (node) නැවත භාවිත කර ගොඩනගයි.
     innerHTML භාවිත නොකරන නිසා බොත්තම් / සබැඳිවල click handlers සහ JS යොමු (references) නොනැසේ. */
  var TOK = /<(\/?)(\d+)>|⟦(\d+)⟧/g;
  function applyTemplate(el, en, sg) {
    var nodes = [el].concat(sg.tags), i;
    for (i = 0; i < nodes.length; i++) { var n = nodes[i]; while (n.firstChild) n.removeChild(n.firstChild); }
    var stack = [el], last = 0, m, used = {};
    TOK.lastIndex = 0;
    while ((m = TOK.exec(en))) {
      if (m.index > last) stack[stack.length - 1].appendChild(document.createTextNode(en.slice(last, m.index)));
      last = TOK.lastIndex;
      if (m[3]) {
        var h = sg.holeNodes[+m[3] - 1];
        if (!h || used['h' + m[3]]) return false;
        used['h' + m[3]] = 1;
        stack[stack.length - 1].appendChild(h);
      } else {
        var t = sg.tags[+m[2] - 1];
        if (!t) return false;
        if (m[1]) { if (stack[stack.length - 1] !== t) return false; stack.pop(); }
        else { if (used['t' + m[2]]) return false; used['t' + m[2]] = 1; stack[stack.length - 1].appendChild(t); stack.push(t); }
      }
    }
    if (last < en.length) stack[stack.length - 1].appendChild(document.createTextNode(en.slice(last)));
    return stack.length === 1;
  }
  function doHtml(el) {
    var st = el.__mxh;
    if (st) {
      if (el.textContent === st.tt) return;   /* දැනටමත් පරිවර්තිතයි, වෙනසක් නැත */
      el.__mxh = undefined;                    /* පිටුවේ කේතය අන්තර්ගතය වෙනස් කර ඇත */
    }
    if (!isCand(el)) return;
    var sg = sig(el), en = dget(sg.key);
    if (en == null) return;
    var saved = saveKids(el, sg.tags);
    if (!applyTemplate(el, en, sg)) { restoreKids(saved); return; }
    el.__mxh = { s: saved, tt: el.textContent };
  }
  function undoHtml(el) {
    var st = el.__mxh;
    if (!st) return;
    if (el.textContent === st.tt) restoreKids(st.s);
    el.__mxh = undefined;
  }
  /* පරිවර්තන යතුරු එකතු කිරීම (මෙවලම් සඳහා): root තුළ ඇති ඒකක (සිංහල) */
  function collect(root) {
    var out = [];
    (function rec(el) {
      for (var c = el.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { var k = norm(c.nodeValue); if (SIN.test(k)) out.push(k); }
        else if (c.nodeType === 1 && !SKIP[c.nodeName]) {
          if (isCand(c)) out.push(sig(c).key); else rec(c);
        }
      }
    })(root);
    return out;
  }

  var origTitle = null;
  function doHead() {
    if (!origTitle) origTitle = document.title;   /* i18n.js <head> හි කලින් ධාවනය වුවහොත් <title> තවම නැති විය හැක */
    var en = lang !== 'si' ? lookup(origTitle) : null;
    document.title = en != null ? en : origTitle;
    var metas = document.querySelectorAll(
      'meta[name="description"],meta[name="keywords"],meta[property="og:title"],meta[property="og:description"],' +
      'meta[name="twitter:title"],meta[name="twitter:description"],meta[name="apple-mobile-web-app-title"]');
    for (var i = 0; i < metas.length; i++) {
      var m = metas[i];
      if (m.__mxo === undefined) m.__mxo = m.getAttribute('content') || '';
      var r = lang !== 'si' ? lookup(m.__mxo) : null;
      m.setAttribute('content', r != null ? r : m.__mxo);
    }
  }

  function applyAll() {
    if (observer) observer.disconnect();
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    LANGS.forEach(function (l) { html.classList.toggle('lang-' + l.code, lang === l.code); });
    html.classList.toggle('lang-tr', lang !== 'si');   /* පරිවර්තිත (සිංහල නොවන) දසුන */
    if (lang === 'my') ensureFont('my');
    /* භාෂා දෙකක් අතර මාරුවේදී ද පළමුව මුල් පාඨයට — කිසිවක් පරිවර්තනය කර නැති නම් (පිටුව load වූ විට) මඟ හරියි */
    if (applied) walk(document, undoText, undoAttrsH);
    applied = false;
    if (lang !== 'si') { walk(document, doText, doAttrsH); applied = true; }
    doHead();
    updateButtons();
    observe();
  }

  function observe() {
    if (!observer) return;
    /* පිටුව parse වන අතරතුර (body තවම නැති විට) ද — parser එක් කරන අංග එසැණින් පරිවර්තනය වේ */
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  function initObserver() {
    observer = new MutationObserver(function (muts) {
      if (lang === 'si' || pending > 0) return; /* ශබ්දකෝෂ පූරණය වන අතර නවතා ඇත; ඉන් පසු applyAll සියල්ල ආවරණය කරයි */
      observer.disconnect();
      muts.forEach(function (m) {
        if (m.type === 'childList') {
          for (var i = 0; i < m.addedNodes.length; i++) walk(m.addedNodes[i], doText, doAttrsH);
        } else if (m.type === 'characterData') {
          if (m.target.nodeType === 3 && !skipNode(m.target)) doText(m.target);
        } else if (m.type === 'attributes') {
          if (m.target.nodeType === 1 && !skipNode(m.target)) doAttrs(m.target);
        }
      });
      observe();
    });
    observe();
  }

  /* ---------- භාෂා තේරීම (බොත්තම + මෙනුව) ---------- */
  var pickers = [];       // { btn, menu }
  function shortOf(code) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i].short; return code; }
  function closeMenus() {
    pickers.forEach(function (p) { p.menu.hidden = true; p.btn.setAttribute('aria-expanded', 'false'); });
  }
  function updateButtons() {
    pickers.forEach(function (p) {
      p.btn.textContent = shortOf(lang);
      p.btn.setAttribute('lang', lang);
      p.btn.setAttribute('title', 'Language / භාෂාව / ဘာသာစကား');
      p.btn.setAttribute('aria-label', 'Language / භාෂාව / ဘာသာစကား');
      [].forEach.call(p.menu.children, function (it) {
        it.setAttribute('aria-checked', String(it.getAttribute('data-lang') === lang));
      });
    });
  }

  function makePicker(cls) {
    var wrap = document.createElement('span');
    wrap.className = 'mx-lang-wrap';
    wrap.setAttribute('data-mx-lang-toggle', '');
    wrap.setAttribute('data-no-i18n', '');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cls;
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    var menu = document.createElement('div');
    menu.className = 'mx-lang-menu';
    menu.setAttribute('role', 'menu');
    menu.hidden = true;
    LANGS.forEach(function (l) {
      if (!l.ready) return;
      var it = document.createElement('button');
      it.type = 'button';
      it.setAttribute('role', 'menuitemradio');
      it.setAttribute('data-lang', l.code);
      it.setAttribute('lang', l.code);
      it.textContent = l.name;
      /* ඇඟිල්ල තැබූ සැණින් (click එකට පෙර) පූරණය ආරම්භ කරයි */
      it.addEventListener('pointerdown', function () { warm(l.code); });
      it.addEventListener('click', function (e) { e.stopPropagation(); closeMenus(); setLang(l.code); });
      menu.appendChild(it);
    });
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      closeMenus();
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      /* මෙනුව විවෘත කළ සැණින් අනෙක් භාෂාවල ශබ්දකෝෂ පසුබිමින් පූරණය — තේරූ විට ප්‍රමාදයක් නැත */
      if (open) LANGS.forEach(function (l) { if (l.ready) warm(l.code); });
    });
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    pickers.push({ btn: btn, menu: menu });
    return { wrap: wrap, btn: btn };
  }

  function injectToggle() {
    if (document.querySelector('[data-mx-lang-toggle]')) return;
    var header = document.querySelector('body > header') || document.querySelector('header');
    var cls = 'mx-lang-btn p-2 rounded-lg bg-maroon-800 hover:bg-maroon-700 text-saffron-200 ml-1 font-bold text-sm';
    if (header) {
      var theme = header.querySelector('[onclick*="toggleDarkMode"]') || header.querySelector('[onclick*="toggleMenu"]');
      var bar = header.querySelector('.flex.items-center.justify-between') || header.firstElementChild || header;
      var pk = makePicker(cls);
      pk.btn.style.minWidth = '2.4rem';
      if (theme && theme.parentNode) theme.parentNode.insertBefore(pk.wrap, theme);
      else bar.appendChild(pk.wrap);
    } else {
      var f = makePicker('mx-lang-btn');
      f.wrap.style.cssText = 'position:fixed;top:10px;right:10px;z-index:60';
      f.btn.style.cssText = 'padding:6px 10px;border-radius:10px;background:#581113;color:#fde68a;font-weight:700;font-size:14px;border:1px solid #f59e0b';
      document.body.appendChild(f.wrap);
    }
    document.addEventListener('click', closeMenus);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenus(); });
    updateButtons();
  }

  /* ---------- මියන්මාර් / චීන අකුරු (font) — i18n-boot.js ---------- */
  function ensureFont(code) { if (BOOT) BOOT.font(code); }

  /* අකුරු පූරණය වන තෙක් (උපරිම ms) බලා සිටී — පසුව අකුරු මාරු වී පාඨය "පැනීම" වළක්වයි */
  function fontsReady(code, ms, cb) {
    var done = false;
    function go() { if (!done) { done = true; cb(); } }
    if (code !== 'my' || !document.fonts || !document.fonts.load) { go(); return; }
    var fam = '"Noto Sans Myanmar"', sample = 'ကခဂ';
    setTimeout(go, ms);
    try {
      Promise.all([document.fonts.load('16px ' + fam, sample), document.fonts.load('700 16px ' + fam, sample)])
        .then(go, go);
    } catch (e) { go(); }
  }

  /* පරිවර්තනය යෙදූ පසු සැඟවූ පිටුව පෙන්වයි (i18n-boot.js) */
  function reveal() {
    if (BOOT) BOOT.reveal();
    else document.documentElement.classList.remove('mx-i18n-wait');
  }

  /* ---------- පරිවර්තන ගොනු පූරණය ---------- */
  function dictFiles(code) {
    if (code === 'si') return [];
    if (BOOT) return BOOT.files(code);
    return ['en-common.js', 'en-app.js'];
  }

  /* loaded[f]: 'loading' (ඉල්ලා ඇත, තවම ක්‍රියාත්මක වී නැත) | 'done'.
     ඉක්මන් භාෂා මාරුවකදී (උදා: my → en → my) දෙවන ඉල්ලීම තවම පූරණය වෙමින් පවතින
     ගොනුව "පූරණය වී ඇතැයි" සලකා කලින්ම මාරු නොවීමට — එම ගොනුව අවසන් වන තුරු බලා සිටී.
     (පෙර: අඩක් පූරණය වූ ශබ්දකෝෂ සමඟ මාරු වී, වෙනත් භාෂාවක පාඨ මිශ්‍ර වී පෙනුණි.) */
  var waiters = {};
  function loadDicts(code, done) {
    var files = dictFiles(code).filter(function (f) { return loaded[f] !== 'done'; });
    if (!files.length) { done(); return; }
    var left = files.length;
    function one() { if (--left === 0) done(); }
    files.forEach(function (f) {
      if (loaded[f] === 'loading') { waiters[f].push(one); return; }
      loaded[f] = 'loading';
      waiters[f] = [one];
      pending++;
      var s = document.createElement('script');
      s.src = ROOT + 'assets/i18n/' + f;
      s.onload = s.onerror = function (e) {
        /* දෝෂයකදී (offline ආදී) ඊළඟ මාරුවේදී නැවත උත්සාහ කිරීමට */
        if (e && e.type === 'error') delete loaded[f]; else loaded[f] = 'done';
        pending--;
        var w = waiters[f] || [];
        delete waiters[f];
        w.forEach(function (fn) { fn(); });
      };
      document.head.appendChild(s);
    });
  }

  /* පසුබිම් පූර්ව-පූරණය: භාෂාව තෝරා ගැනීමට පෙරම ශබ්දකෝෂ සහ අකුරු සූදානම් කරයි.
     ශබ්දකෝෂ add() මගින් එක් වන්නේ මතකයට පමණි — දැනට පෙනෙන භාෂාව වෙනස් නොවේ. */
  function warm(code) {
    if (!code || code === 'si' || code === lang) return;
    ensureFont(code);
    loadDicts(code, function () {});
  }
  var LAST = 'matika-lang-last';   /* අවසන් වරට භාවිත කළ සිංහල නොවන භාෂාව */
  function warmLast() {
    var l = null;
    try { l = localStorage.getItem(LAST); } catch (e) {}
    if (!l || l === lang || validLang(l) !== l) return;
    var go = function () { warm(l); };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 1500);
  }

  /* ---------- API ---------- */
  function validLang(l) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === l && LANGS[i].ready) return l;
    return 'si';
  }
  /* ---------- භාෂා මාරුව: සෙලවීමකින් තොරව ----------
     • නව භාෂාවේ ශබ්දකෝෂ සහ අකුරු පූරණය වන තුරු පිටුව පැරණි භාෂාවෙන්ම නොසෙල්වී තබයි.
     • ඉන්පසු එකවරම (එක් frame එකක) මාරු කරයි — හැකි නම් මෘදු crossfade (View Transition).
     • පාඨයේ දිග වෙනස් වුවද, තිරයේ ඉහළ පෙනෙන කොටස එම ස්ථානයේම රඳවා තබයි (පිටුව "පැනීම" නැත). */
  var switchSeq = 0;
  function scrollAnchor() {
    if ((window.pageYOffset || document.documentElement.scrollTop) < 4 || !document.elementFromPoint) return null;
    var y = Math.max(8, Math.min(window.innerHeight * 0.35, 220));
    var el = document.elementFromPoint(window.innerWidth / 2, y);
    /* පරිවර්තනයේදී ඉවත් / නැවත සැකසිය හැකි inline අංග (<strong>, <span>…) වෙනුවට ඒවා දරන block අංගය */
    while (el && el.parentElement && !BLOCK[el.nodeName] && el.parentElement !== document.body) el = el.parentElement;
    /* පිටුව භාෂා මාරුවේදී කොටසක් නැවත අඳිනවා නම් (අංගය ඉවත් වේ) — ඉතිරි වන මුතුන් අංගයක් භාවිත කරයි */
    var list = [];
    for (var n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
      list.push({ el: n, top: n.getBoundingClientRect().top });
    }
    return list.length ? list : null;
  }
  function keepAnchor(list) {
    if (!list) return;
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (!a.el.isConnected) continue;
      var d = a.el.getBoundingClientRect().top - a.top;
      if (Math.abs(d) > 1) window.scrollBy(0, d);
      return;
    }
  }
  function setBusy(on) {
    document.documentElement.classList.toggle('mx-i18n-busy', on);
  }
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function commit(l, seq) {
    var changed = l !== lang;
    var anchor = scrollAnchor();
    function run() {
      /* View Transition මගින් ප්‍රමාද වූ run — මේ අතරතුර වෙනත් භාෂාවක් තෝරා ඇත්නම් නොකරයි */
      if (seq != null && seq !== switchSeq) return;
      lang = l;
      applyAll();
      keepAnchor(anchor);
      if (changed) fire();
      keepAnchor(anchor);
      /* පිටුවේ නැවත ඇඳීම් (MutationObserver පරිවර්තනය) microtask වලින් පසු — නැවතත් රඳවයි */
      return Promise.resolve().then(function () {
        keepAnchor(anchor);
        if (window.requestAnimationFrame) requestAnimationFrame(function () { keepAnchor(anchor); });
      });
    }
    setBusy(false);
    if (changed && document.startViewTransition && !reduceMotion) {
      try { document.startViewTransition(run); return; } catch (e) {}
    }
    run();
  }

  function setLang(l) {
    l = validLang(l);
    try { localStorage.setItem(KEY, l); } catch (e) {}
    var seq = ++switchSeq;
    if (l === 'si') { commit(l, seq); return; }
    try { localStorage.setItem(LAST, l); } catch (e) {}
    ensureFont(l);
    var busyT = setTimeout(function () { if (seq === switchSeq) setBusy(true); }, 120);
    loadDicts(l, function () {
      fontsReady(l, 400, function () {
        clearTimeout(busyT);
        if (seq !== switchSeq) return;      /* මේ අතරතුර වෙනත් භාෂාවක් තෝරා ඇත */
        commit(l, seq);
      });
    });
  }

  function fire() {
    listeners.forEach(function (fn) { try { fn(lang); } catch (e) {} });
    try { document.dispatchEvent(new CustomEvent('mx-lang-change', { detail: { lang: lang } })); } catch (e) {}
  }

  var dictVersion = 0;
  window.MX_I18N = {
    lang: function () { return lang; },
    version: function () { return dictVersion; },
    setLang: setLang,
    t: t,
    /* add(obj [, code]) — code: 'en' (පෙරනිමි) | 'my' | 'zh' | 'zh-Hant' */
    add: function (obj, code) {
      code = dicts[code] ? code : 'en';
      dictVersion++;
      var d = dicts[code], own = Object.prototype.hasOwnProperty;
      for (var k in obj) if (own.call(obj, k)) d[norm(k)] = obj[k];
      if (lang !== 'si' && document.body && pending === 0) applyAll(); /* පූරණය වන අතර නොකරයි — අවසානයේ එක් වරක් */
    },
    addPatterns: function (arr, code) { code = patterns[code] ? code : 'en'; patterns[code] = patterns[code].concat(arr); },
    languages: function () { return LANGS.filter(function (l) { return l.ready; }).map(function (l) { return l.code; }); },
    onChange: function (fn) { listeners.push(fn); },
    /* පිටුව තුළ කොටස් මාරුව (pages/paramattha.js): අංගය මුල් පාඨයට ගෙන පිටුවෙන් ඉවත් කරයි — නැවත එක් කළ විට එවකට ඇති භාෂාවට පරිවර්තනය වේ */
    detach: function (n) {
      if (observer) observer.disconnect();
      if (applied) walk(n, undoText, undoAttrsH);
      if (n.parentNode) n.parentNode.removeChild(n);
      observe();
    },
    /* පිටුව තුළ වෙනත් කොටසකට අවශ්‍ය ශබ්දකෝෂ පූරණය කර ඉන්පසු cb (pages/matika.js) */
    ensure: function (cb) {
      var need = dictFiles(lang).some(function (f) { return loaded[f] !== 'done'; });
      if (!need) { cb(); return; }
      loadDicts(lang, function () { if (lang !== 'si') applyAll(); cb(); });
    },
    setTitle: function (s) { origTitle = s; doHead(); },
    collect: collect,
    sig: sig
  };

  /* alert / confirm පණිවිඩද පරිවර්තනය කරයි */
  ['alert', 'confirm'].forEach(function (n) {
    var orig = window[n];
    if (typeof orig !== 'function') return;
    window[n] = function (msg) { return orig.call(window, t(msg)); };
  });

  /* ---------- ආරම්භය ---------- */
  var q = /[?&]lang=(en|si|my|zh-Hant|zh)\b/.exec(location.search);
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  lang = validLang((q && q[1]) || saved || 'si');
  if (q) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  if (lang !== 'si') { try { localStorage.setItem('matika-lang-last', lang); } catch (e) {} }

  /* ආරම්භය:
     • i18n-boot.js මගින් <head> හිදීම පූරණය වුවහොත් (සිංහල නොවන භාෂා): ශබ්දකෝෂ වහාම පූරණය
       කර, පිටුව parse වන අතරතුරම පරිවර්තනය කරයි (MutationObserver).
     • DOMContentLoaded වූ පසු: භාෂා බොත්තම, අවසන් සම්පූර්ණ පරිවර්තන ගමන, පසුව පිටුව පෙන්වයි. */
  var domReady = false, dictsReady = false, started = false;
  function finish() {
    if (!domReady || !dictsReady || started) return;
    started = true;
    if (lang !== 'si') {
      /* පෙර ගමනින් පරිවර්තිත node මඟ හැරේ — ඉතිරි වූ ඒවා පමණක් */
      if (applied) { walk(document, doText, doAttrsH); doHead(); updateButtons(); }
      else applyAll();
      fire();
      /* අකුරු සඳහා උපරිම 400ms පමණක් බලා සිටී */
      fontsReady(lang, 400, reveal);
    } else {
      applyAll();
      reveal();
    }
    warmLast();
  }
  function start() {
    if (domReady) return;
    domReady = true;
    try { injectToggle(); } catch (e) { if (window.console) console.warn('[i18n] toggle', e); }
    finish();
  }

  initObserver();
  if (lang !== 'si') {
    ensureFont(lang);
    loadDicts(lang, function () {
      dictsReady = true;
      if (!domReady) applyAll();      /* මෙතෙක් parse වූ කොටස; ඉතිරිය MutationObserver මගින් */
      finish();
    });
  } else dictsReady = true;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  /* English අකුරු සඳහා සුළු පෙනුම් සැකසුම් */
  var st = document.createElement('style');
  st.textContent =
    'html.lang-en body{font-family:Inter,"Segoe UI",system-ui,-apple-system,Roboto,"Noto Serif Sinhala",sans-serif}' +
    'html.lang-en p,html.lang-en li,html.lang-en td{hyphens:auto;-webkit-hyphens:auto;line-height:1.7}' +
    'html.lang-en [lang="si"]{font-family:"Noto Serif Sinhala",serif}' +
    /* මියන්මාර්: Noto Sans Myanmar (Google Fonts) → පද්ධතියේ Myanmar Text / Padauk; රේඛා උස වැඩියෙන් */
    'html.lang-my body{font-family:"Noto Sans Myanmar","Myanmar Text","Padauk","Pyidaungsu",system-ui,sans-serif;line-height:1.9}' +
    'html.lang-my p,html.lang-my li,html.lang-my td,html.lang-my summary{line-height:1.95}' +
    'html.lang-my h1,html.lang-my h2,html.lang-my h3,html.lang-my h4{line-height:1.6}' +
    'html.lang-zh body{font-family:"Noto Serif SC","Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif}' +
    'html.lang-zh-Hant body{font-family:"Noto Serif TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif}' +
    'html.lang-my [lang="si"],html.lang-zh [lang="si"],html.lang-zh-Hant [lang="si"]{font-family:"Noto Serif Sinhala",serif}' +
    /* භාෂා මෙනුව */
    '.mx-lang-wrap{position:relative;display:inline-block}' +
    /* භාෂා මාරුව: ශබ්දකෝෂ පූරණය වන විට බොත්තම මත කුඩා දර්ශකයක්; crossfade කෙටි කාලයක් */
    'html.mx-i18n-busy .mx-lang-btn{opacity:.55;cursor:progress}' +
    'html.mx-i18n-busy,html.mx-i18n-busy *{cursor:progress}' +
    '::view-transition-old(root),::view-transition-new(root){animation-duration:.18s}' +
    '.mx-lang-menu{position:absolute;right:0;top:calc(100% + 6px);min-width:10rem;background:#fffaf0;color:#3b1010;border:1px solid #f59e0b;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.28);padding:4px;z-index:70;text-align:left}' +
    '.mx-lang-menu[hidden]{display:none}' +
    '.mx-lang-menu button{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:8px;font-size:15px;line-height:1.6;background:none;border:0;cursor:pointer;color:inherit;font-family:inherit}' +
    '.mx-lang-menu button:hover{background:#fef3c7}' +
    '.mx-lang-menu button[aria-checked="true"]{background:#fde68a;font-weight:700}' +
    ':root.dark .mx-lang-menu{background:#2a1a14;color:#f1e6d8;border-color:#b45309}' +
    ':root.dark .mx-lang-menu button:hover{background:#3b2a20}' +
    ':root.dark .mx-lang-menu button[aria-checked="true"]{background:#5a3a1a}';
  document.head.appendChild(st);
})();
