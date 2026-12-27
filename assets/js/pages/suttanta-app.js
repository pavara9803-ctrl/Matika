// suttanta-app.js — සුත්තන්ත මාතිකා යෙදුම් logic (matika/index.html?v=suttanta)
// ============================================================
// APPLICATION STATE
// ============================================================
var suttantaCurrentView = 'list';
var suttantaCurrentMatikaIndex = 0;
var suttantaCurrentPadaIndex = 0;
var suttantaActiveTab = 'skandha';
var suttantaBookmarks = JSON.parse(localStorage.getItem('suttanta_bookmarks') || '[]');

// ============================================================
// ENGLISH SUPPORT — දත්ත ගොනු වල පාඨ MX_I18N හරහා පරිවර්තනය (ස්ථානීයව; යොමු නොවෙනස්ව පවතී)
// ============================================================
var __suttantaOrig = null;
var __suttantaSyncKey = '';
function mxSuttantaClone(o) {
  if (Array.isArray(o)) return o.map(mxSuttantaClone);
  if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function(k) { r[k] = mxSuttantaClone(o[k]); }); return r; }
  return o;
}
function mxSuttantaApply(target, src, en) {
  Object.keys(src).forEach(function(k) {
    var v = src[k];
    if (typeof v === 'string') target[k] = en ? MX_I18N.t(v) : v;
    else if (Array.isArray(v) || (v && typeof v === 'object')) { if (target[k] && typeof target[k] === 'object') mxSuttantaApply(target[k], v, en); }
  });
}
function mxSuttantaSync() {
  if (!window.MX_I18N || !suttantaFullData || !suttantaFullData.length) return;
  if (!__suttantaOrig) __suttantaOrig = suttantaFullData.map(mxSuttantaClone);
  var en = MX_I18N.lang() !== 'si';
  var key = MX_I18N.lang() + ':' + MX_I18N.version();
  if (key === __suttantaSyncKey) return;
  __suttantaSyncKey = key;
  suttantaFullData.forEach(function(g, i) { mxSuttantaApply(g, __suttantaOrig[i], en); });
}
// භාෂාව මාරු වූ විට (assets/js/pages/matika.js මගින්)
function relangSuttanta() {
    mxSuttantaSync();
    try {
      if (suttantaCurrentView === 'pada-detail') openSuttantaMatikaDetails(suttantaCurrentMatikaIndex, suttantaCurrentPadaIndex);
      else if (suttantaCurrentView === 'bookmarks') showSuttantaBookmarksView();
      else renderSuttantaList();
    } catch (e) {}
}

// ============================================================
// VIEW NAVIGATION
// ============================================================
function showSuttantaView(viewName) {
  suttantaCurrentView = viewName;
  document.querySelectorAll('#mv-view section[id^="suttanta-view-"]').forEach(function(sec) {
    sec.classList.add('hidden');
  });
  
  var targetSec = document.getElementById('suttanta-view-' + viewName);
  if (targetSec) targetSec.classList.remove('hidden');
  
  updateSuttantaBreadcrumb();
  window.scrollTo(0, 0);
}

function updateSuttantaBreadcrumb() {
  var sep = document.getElementById('bc-sep-suttanta');
  var bcText = document.getElementById('bc-suttanta');
  
  if (suttantaCurrentView === 'list' || suttantaCurrentView === 'bookmarks') {
    sep.classList.add('hidden');
    bcText.classList.add('hidden');
  } else if (suttantaCurrentView === 'pada-detail') {
    sep.classList.remove('hidden');
    bcText.classList.remove('hidden');
    if (suttantaFullData[suttantaCurrentMatikaIndex]) {
      bcText.innerText = suttantaFullData[suttantaCurrentMatikaIndex].title;
    }
  }
}

function backToSuttantaList() {
  showSuttantaView('list');
  renderSuttantaList();
}

function scrollToSuttantaList() {
  var container = document.getElementById('suttanta-list-container');
  if (container) container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
// LIST RENDERING
// ============================================================
// ලැයිස්තුවට පහළින් සාමාන්‍ය සටහන් (suttanta-data-1.js: suttantaNotes)
function renderSuttantaNotes() {
  var box = document.getElementById('suttanta-list-notes');
  if (!box) return;
  var T = function(s) { return window.MX_I18N ? MX_I18N.t(s) : s; };
  box.innerHTML = '';
  (window.suttantaNotes || []).forEach(function(note) {
    var div = document.createElement('div');
    div.className = 'bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-slate-700 rounded-lg p-3 mb-2';
    div.innerHTML =
      '<div class="font-bold text-sm text-maroon-900 dark:text-saffron-200 mb-1">' + formatSuttantaText(T(note.title)) + '</div>' +
      '<p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed text-justify">' + formatSuttantaText(T(note.content)) + '</p>';
    box.appendChild(div);
  });
}

function renderSuttantaList() {
  mxSuttantaSync();
  var container = document.getElementById('suttanta-list-container');
  container.innerHTML = '';
  
  if (!suttantaFullData || suttantaFullData.length === 0) {
    container.innerHTML = 
      '<div class="text-center py-8 text-slate-500 text-sm">' +
        '<i class="fa-solid fa-circle-info text-2xl mb-2 opacity-30"></i><br>' +
        'දත්ත නොමැත.' +
      '</div>';
    return;
  }
  
  suttantaFullData.forEach(function(item, index) {
    var card = document.createElement('section');
    card.className = 'tl-card';
    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'tl-head';
    head.onclick = function() { openSuttantaMatikaDetails(index); };
    var num = document.createElement('span'); num.className = 'tl-num'; num.textContent = String(index + 1);
    var ttl = document.createElement('span'); ttl.className = 'tl-title'; ttl.textContent = item.title || '';
    var chev = document.createElement('i'); chev.className = 'fa-solid fa-chevron-right tl-chev'; chev.setAttribute('aria-hidden', 'true');
    head.appendChild(num); head.appendChild(ttl); head.appendChild(chev);
    card.appendChild(head);
    // දුක නම් පමණක් පෙන්වයි; ක්ලික් කළ විට එහි පද සහිත විස්තරය (openSuttantaMatikaDetails) පෙනේ
    container.appendChild(card);
  });
  renderSuttantaNotes();
}

function openSuttantaMatikaDetails(matikaIndex, padaIndex) {
  mxSuttantaSync();
  suttantaCurrentMatikaIndex = matikaIndex;
  suttantaCurrentPadaIndex = (typeof padaIndex === 'number') ? padaIndex : 0;
  
  showSuttantaView('pada-detail');
  
  var item = suttantaFullData[suttantaCurrentMatikaIndex];
  
  document.getElementById('suttanta-detail-title').innerText = item.title;
  document.getElementById('suttanta-detail-subtitle').innerText = item.padas.length + ' පද';
  
  renderSuttantaPadaTabs(item.padas);
  selectSuttantaPada(suttantaCurrentPadaIndex);
  updateSuttantaNavButtons();
}

// පෙර සහ ඊළඟ සුත්තන්ත දුකයට යාම
function goToPrevSuttanta() {
  mxSuttantaSync();
  if (suttantaCurrentMatikaIndex > 0) {
    openSuttantaMatikaDetails(suttantaCurrentMatikaIndex - 1, 0);
    window.scrollTo(0, 0);
  }
}

function goToNextSuttanta() {
  mxSuttantaSync();
  if (suttantaCurrentMatikaIndex < suttantaFullData.length - 1) {
    openSuttantaMatikaDetails(suttantaCurrentMatikaIndex + 1, 0);
    window.scrollTo(0, 0);
  }
}

// බොත්තම් වල සක්‍රීය/අක්‍රීය තත්ත්වය යාවත්කාලීන කිරීම
function updateSuttantaNavButtons() {
  var prevBtn = document.getElementById('suttanta-prev-btn');
  var nextBtn = document.getElementById('suttanta-next-btn');
  if (!prevBtn || !nextBtn) return;

  prevBtn.disabled = (suttantaCurrentMatikaIndex <= 0);
  nextBtn.disabled = (suttantaCurrentMatikaIndex >= suttantaFullData.length - 1);
  if (window.mxPagerNames) {
    var pv = suttantaFullData[suttantaCurrentMatikaIndex - 1], nx = suttantaFullData[suttantaCurrentMatikaIndex + 1];
    mxPagerNames(prevBtn, nextBtn, pv && pv.title, nx && nx.title);
  }
}

// ============================================================
// PADA TABS
// ============================================================
function renderSuttantaPadaTabs(padas) {
  var container = document.getElementById('suttanta-pada-tabs-container');
  container.innerHTML = '';
  
  if (!padas || padas.length === 0) {
    container.innerHTML = '<div class="text-slate-500 text-xs">පද නොමැත.</div>';
    document.getElementById('suttanta-pada-detail-breakdown').classList.add('hidden');
    return;
  }
  
  document.getElementById('suttanta-pada-detail-breakdown').classList.remove('hidden');
  
  padas.forEach(function(pada, index) {
    var btn = document.createElement('button');
    btn.id = 'suttanta-pada-tab-' + index;
    btn.className = 'w-full text-right p-3 rounded-xl border transition-all flex items-center justify-between ' + 
      (index === 0 ? 'bg-saffron-500/20 border-saffron-500 text-maroon-900 dark:text-saffron-200 font-bold' : 'bg-white dark:bg-slate-800 border-amber-200 dark:border-slate-700 text-slate-700 dark:text-slate-300');
    btn.onclick = function() { selectSuttantaPada(index); };
    btn.innerHTML = '<div class="flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-saffron-500 text-maroon-950 font-bold text-xs flex items-center justify-center">' + (index+1) + '</span><span class="text-sm font-bold">' + pada.name + '</span></div>';
    container.appendChild(btn);
  });
}

function selectSuttantaPada(padaIndex) {
  mxSuttantaSync();
  suttantaCurrentPadaIndex = padaIndex;
  var item = suttantaFullData[suttantaCurrentMatikaIndex];
  var pada = item.padas[padaIndex];
  
  // Update tab styles
  item.padas.forEach(function(_, idx) {
    var b = document.getElementById('suttanta-pada-tab-' + idx);
    if (b) {
      if (idx === padaIndex) {
        b.className = 'w-full text-right p-3 rounded-xl border transition-all flex items-center justify-between bg-saffron-500/20 border-saffron-500 text-maroon-900 dark:text-saffron-200 font-bold';
      } else {
        b.className = 'w-full text-right p-3 rounded-xl border transition-all flex items-center justify-between bg-white dark:bg-slate-800 border-amber-200 dark:border-slate-700 text-slate-700 dark:text-slate-300';
      }
    }
  });
  
  document.getElementById('suttanta-pada-name').innerText = pada.name;
  document.getElementById('suttanta-pada-desc').innerText = pada.desc || '';
  
  // පදයේ අර්ථය
  var arthaSection = document.getElementById('suttanta-pada-artha-section');
  var arthaText = document.getElementById('suttanta-pada-artha-text');
  if (pada.padaArtha && String(pada.padaArtha).trim() !== '') {
    arthaText.innerHTML = formatSuttantaText(pada.padaArtha);
    arthaSection.classList.remove('hidden');
  } else {
    arthaSection.classList.add('hidden');
  }
  
  // ස්වරූපාර්ථ
  document.getElementById('suttanta-pada-svartha').innerText = pada.svartha || 'ස්වරූපාර්ථය ඇතුළත් කර නැත.';
  
  // ═══ NEW: විස්තරාත්මක විවරණය ═══
  suttantaRenderArthaVistara(pada.arthaVistara);
  
  // ═══ NEW: දුක මුක්ත ධර්ම ═══
  renderSuttantaMukta(item.mukta);
  
  updateSuttantaBookmarkState();
  renderSuttantaBreakdowns(pada);
  switchSuttantaTab('skandha');
  updateSuttantaNavButtons();
}

// ============================================================
// ARTHA VISTARA (විස්තරාත්මක විවරණය)
// ============================================================
// **bold** සහ නව පේළි පෙන්වීමට (HTML escape සහිත)
function formatSuttantaText(text) {
  var t = String(text == null ? '' : text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong class="text-maroon-900 dark:text-saffron-300">$1</strong>');
  return t.replace(/\n/g, '<br>');
}

// ============================================================
// ARTHA VISTARA (විස්තරාත්මක විවරණය) - තික / දුක මාතිකා පිටු වලට සමානව
// ============================================================
var suttantaArthaVistaraOpenState = {
  nirukthi: true,
  abhidheya: false,
  sangraha: false,
  vishesha: false
};

function suttantaAvBr(s) {
  return String(s == null ? '' : s).replace(/\n/g, '<br>');
}

function suttantaRenderArthaVistara(av) {
  var section = document.getElementById('suttanta-artha-vistara-section');
  var content = document.getElementById('artha-vistara-content');
  var chevron = document.getElementById('artha-vistara-chevron');

  if (!section || !content) return;

  if (!av) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  var html = '';

  // නිරුක්ති විශ්ලේෂණය
  if (av.nirukthi && av.nirukthi.items && av.nirukthi.items.length > 0) {
    html += suttantaRenderArthaVistaraBlock('nirukthi', 'නිරුක්ති විශ්ලේෂණය', 'fa-book', 'text-blue-600 dark:text-blue-400', av.nirukthi.intro, suttantaRenderNirukthiItems(av.nirukthi.items));
  }

  // අභිධෙය්‍යාර්ථ විස්තරය
  if (av.abhidheya && av.abhidheya.items && av.abhidheya.items.length > 0) {
    html += suttantaRenderArthaVistaraBlock('abhidheya', 'අභිධෙය්‍යාර්ථ විස්තරය', 'fa-magnifying-glass-chart', 'text-purple-600 dark:text-purple-400', av.abhidheya.intro, suttantaRenderAbhidheyaItems(av.abhidheya.items));
  }

  // සංග්‍රහ විස්තරය
  if (av.sangraha && av.sangraha.items && av.sangraha.items.length > 0) {
    html += suttantaRenderArthaVistaraBlock('sangraha', 'සංග්‍රහ විස්තරය', 'fa-layer-group', 'text-amber-600 dark:text-amber-400', av.sangraha.intro, suttantaRenderSangrahaItems(av.sangraha.items));
  }

  // විශේෂ සටහන්
  if (av.vishesha && av.vishesha.items && av.vishesha.items.length > 0) {
    html += suttantaRenderArthaVistaraBlock('vishesha', 'විශේෂ සටහන්', 'fa-circle-info', 'text-saffron-600 dark:text-saffron-400', av.vishesha.intro, suttantaRenderVisheshaItems(av.vishesha.items));
  }

  if (html === '') {
    section.classList.add('hidden');
    return;
  }

  content.innerHTML = html;

  Object.keys(suttantaArthaVistaraOpenState).forEach(function(key) {
    var body = document.getElementById('av-body-' + key);
    var chev = document.getElementById('av-chevron-' + key);
    if (!body) return;
    if (suttantaArthaVistaraOpenState[key]) {
      body.classList.remove('hidden');
      if (chev) chev.classList.add('rotate-180');
    } else {
      body.classList.add('hidden');
      if (chev) chev.classList.remove('rotate-180');
    }
  });

  if (chevron) chevron.classList.remove('rotate-180');
}

function suttantaRenderArthaVistaraBlock(key, title, icon, iconColor, intro, bodyHtml) {
  var isOpen = suttantaArthaVistaraOpenState[key] ? '' : 'hidden';
  var chevRotate = suttantaArthaVistaraOpenState[key] ? 'rotate-180' : '';

  return '' +
    '<div class="border border-amber-200 dark:border-slate-700 rounded-xl overflow-hidden bg-amber-50/50 dark:bg-slate-900/50">' +
      '<button onclick="suttantaToggleArthaVistaraBlock(\'' + key + '\')" ' +
              'class="w-full flex items-center justify-between gap-2 p-3 text-left hover:bg-amber-100/60 dark:hover:bg-slate-800 transition-colors">' +
        '<span class="flex items-center gap-2 min-w-0">' +
          '<i class="fa-solid ' + icon + ' ' + iconColor + ' text-sm shrink-0"></i>' +
          '<span class="font-bold text-sm text-maroon-900 dark:text-saffron-200 truncate">' + title + '</span>' +
        '</span>' +
        '<i id="av-chevron-' + key + '" class="fa-solid fa-chevron-down text-saffron-600 text-xs transition-transform ' + chevRotate + '"></i>' +
      '</button>' +
      '<div id="av-body-' + key + '" class="' + isOpen + ' p-3 pt-0 space-y-3">' +
        (intro ? '<p class="text-xs text-slate-600 dark:text-slate-400 italic mt-1 text-justify">' + intro + '</p>' : '') +
        bodyHtml +
      '</div>' +
    '</div>';
}
function suttantaRenderNirukthiItems(items) {
  var html = '<div class="space-y-3">';
  items.forEach(function(item) {
    html += '' +
      '<div class="bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-lg p-3 space-y-2">' +
        '<div class="font-bold text-sm text-maroon-900 dark:text-saffron-200 flex items-center gap-1.5">' +
          '<i class="fa-solid fa-tag text-saffron-600 text-xs"></i> ' + item.name +
        '</div>' +
        (item.pali ? '<div class="text-xs text-amber-800 dark:text-amber-300 italic bg-amber-50 dark:bg-slate-900 p-2 rounded border border-amber-100 dark:border-slate-700"><i class="fa-solid fa-language text-saffron-500"></i> ' + item.pali + '</div>' : '') +
        (item.artha ? '<p class="text-xs text-slate-700 dark:text-slate-300"><strong class="text-maroon-900 dark:text-saffron-300">අර්ථය:</strong> ' + suttantaAvBr(item.artha) + '</p>' : '') +
        (item.vistara ? '<p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed text-justify">' + suttantaAvBr(item.vistara) + '</p>' : '') +
      '</div>';
  });
  html += '</div>';
  return html;
}
function suttantaRenderAbhidheyaItems(items) {
  var html = '<div class="space-y-2">';
  items.forEach(function(item) {
    html += '' +
      '<div class="breakdown-item">' +
        '<span class="num"><i class="fa-solid fa-cube text-saffron-600 text-xs"></i></span>' +
        '<span class="name">' + item.name + (item.count ? ' <span class="text-xs text-saffron-600 font-bold">(' + item.count + ')</span>' : '') + '</span>' +
        '<span class="value">' + suttantaAvBr(item.vistara) + '</span>' +
      '</div>';
  });
  html += '</div>';
  return html;
}
function suttantaRenderSangrahaItems(items) {
  var html = '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">';
  items.forEach(function(item) {
    html += '' +
      '<div class="bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-lg p-3">' +
        '<div class="flex items-center justify-between mb-1">' +
          '<span class="font-bold text-xs text-maroon-900 dark:text-saffron-200">' + item.name + '</span>' +
          '<span class="bg-saffron-500 text-maroon-950 font-bold px-2 py-0.5 rounded-full text-[10px]">' + item.count + '</span>' +
        '</div>' +
        '<p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed text-justify">' + suttantaAvBr(item.vistara) + '</p>' +
      '</div>';
  });
  html += '</div>';
  return html;
}
function suttantaRenderVisheshaItems(items) {
  var html = '<div class="space-y-2">';
  items.forEach(function(item, idx) {
    html += '' +
      '<div class="bg-gradient-to-br from-amber-50 to-amber-100/60 dark:from-slate-900 dark:to-slate-800 border border-amber-300 dark:border-slate-700 rounded-lg p-3">' +
        '<div class="flex items-start gap-2 mb-1.5">' +
          '<span class="w-5 h-5 rounded-full bg-saffron-500 text-maroon-950 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">' + (idx + 1) + '</span>' +
          '<div class="font-bold text-xs text-maroon-900 dark:text-saffron-200">' + item.title + '</div>' +
        '</div>' +
        '<p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed ml-7 text-justify">' + item.content + '</p>' +
      '</div>';
  });
  html += '</div>';
  return html;
}
function suttantaToggleArthaVistaraBlock(key) {
  suttantaArthaVistaraOpenState[key] = !suttantaArthaVistaraOpenState[key];
  var body = document.getElementById('av-body-' + key);
  var chev = document.getElementById('av-chevron-' + key);
  if (!body) return;
  if (suttantaArthaVistaraOpenState[key]) {
    body.classList.remove('hidden');
    if (chev) chev.classList.add('rotate-180');
  } else {
    body.classList.add('hidden');
    if (chev) chev.classList.remove('rotate-180');
  }
}

/**
 * මුළු විස්තරාත්මක විවරණ කොටසම toggle කරයි.
 */
function suttantaToggleArthaVistaraSection() {
  var content = document.getElementById('artha-vistara-content');
  var chevron = document.getElementById('artha-vistara-chevron');
  if (!content) return;
  if (content.classList.contains('hidden')) {
    content.classList.remove('hidden');
    if (chevron) chevron.classList.add('rotate-180');
  } else {
    content.classList.add('hidden');
    if (chevron) chevron.classList.remove('rotate-180');
  }
}

// ============================================================
// SUTTANTA MUKTA (දුක මුක්ත ධර්ම)
// ============================================================
function renderSuttantaMukta(mukta) {
  var section = document.getElementById('suttanta-mukta-section');
  var content = document.getElementById('suttanta-mukta-content');
  
  if (!mukta || String(mukta).trim() === '') {
    section.classList.add('hidden');
    return;
  }
  
  section.classList.remove('hidden');
  content.innerText = mukta;
}

// ============================================================
// TAB SWITCHING
// ============================================================
function switchSuttantaTab(tabName) {
  suttantaActiveTab = tabName;
  ['skandha', 'ayatana', 'dhatu', 'sathya'].forEach(function(t) {
    var btn = document.getElementById('suttanta-tab-btn-' + t);
    var panel = document.getElementById('suttanta-panel-' + t);
    if (t === tabName) {
      btn.className = 'tab-btn flex-1 min-w-[110px] px-3 py-3 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors border-b-2 border-saffron-600 text-saffron-700 dark:text-saffron-400 bg-saffron-500/10';
      panel.classList.remove('hidden');
    } else {
      btn.className = 'tab-btn flex-1 min-w-[110px] px-3 py-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border-b-2 border-transparent text-amber-800 dark:text-slate-400 hover:bg-amber-50 dark:hover:bg-slate-700';
      panel.classList.add('hidden');
    }
  });
}

// ============================================================
// BREAKDOWN RENDERING
// ============================================================
function renderSuttantaBreakdowns(pada) {
  // ස්කන්ධ
  var sList = document.getElementById('suttanta-skandha-list');
  sList.innerHTML = '';
  var sCount = 0;
  if (pada.skandha) {
    pada.skandha.forEach(function(s) {
      if (s.value && s.value !== 'නැත' && s.value !== '-' && s.value !== '×') sCount++;
      var div = document.createElement('div');
      div.className = 'breakdown-item';
      div.innerHTML = '<span class="num">' + s.num + '.</span><span class="name">' + s.name + '</span><span class="value">' + s.value + '</span>';
      sList.appendChild(div);
    });
  }
  document.getElementById('suttanta-skandha-count').innerText = sCount + ' / 5';

  // ආයතන
  var aList = document.getElementById('suttanta-ayatana-list');
  aList.innerHTML = '';
  var aCount = 0;
  if (pada.ayatana) {
    pada.ayatana.forEach(function(a) {
      if (a.value && a.value !== 'නැත' && a.value !== '-' && a.value !== '×') aCount++;
      var div = document.createElement('div');
      div.className = 'breakdown-item';
      div.innerHTML = '<span class="num">' + a.num + '.</span><span class="name">' + a.name + '</span><span class="value">' + a.value + '</span>';
      aList.appendChild(div);
    });
  }
  document.getElementById('suttanta-ayatana-count').innerText = aCount + ' / 12';

  // ධාතු
  var dList = document.getElementById('suttanta-dhatu-list');
  dList.innerHTML = '';
  var dCount = 0;
  if (pada.dhatu) {
    pada.dhatu.forEach(function(d) {
      if (d.value && d.value !== 'නැත' && d.value !== '-' && d.value !== '×') dCount++;
      var div = document.createElement('div');
      div.className = 'breakdown-item';
      div.innerHTML = '<span class="num">' + d.num + '.</span><span class="name">' + d.name + '</span><span class="value">' + d.value + '</span>';
      dList.appendChild(div);
    });
  }
  document.getElementById('suttanta-dhatu-count').innerText = dCount + ' / 18';

  // සත්‍ය
  var satList = document.getElementById('suttanta-sathya-list');
  satList.innerHTML = '';
  var satCount = 0;
  if (pada.sathya) {
    pada.sathya.forEach(function(sat) {
      if (sat.value && sat.value !== 'නැත' && sat.value !== '-' && sat.value !== '×' && sat.num != null && sat.value !== 'සතය විනිර්මුක්ත') satCount++;
      var div = document.createElement('div');
      div.className = 'breakdown-item';
      div.innerHTML = '<span class="num">' + (sat.num != null ? sat.num + '.' : '•') + '</span><span class="name">' + sat.name + '</span><span class="value">' + sat.value + '</span>';
      satList.appendChild(div);
    });
  }
  document.getElementById('suttanta-sathya-count').innerText = satCount + ' / 4';
}

// ============================================================
// BOOKMARKS
// ============================================================
function toggleSuttantaBookmark() {
  var id = suttantaCurrentMatikaIndex + '_' + suttantaCurrentPadaIndex;
  var matika = suttantaFullData[suttantaCurrentMatikaIndex];
  var pada = matika.padas[suttantaCurrentPadaIndex];
  
  var existingIdx = suttantaBookmarks.findIndex(function(b) { return b.id === id; });
  if (existingIdx > -1) {
    suttantaBookmarks.splice(existingIdx, 1);
  } else {
    suttantaBookmarks.push({
      id: id,
      matikaIndex: suttantaCurrentMatikaIndex,
      padaIndex: suttantaCurrentPadaIndex,
      matikaTitle: matika.title,
      padaName: pada.name
    });
  }
  
  localStorage.setItem('suttanta_bookmarks', JSON.stringify(suttantaBookmarks));
  updateSuttantaBookmarksBadge();
  updateSuttantaBookmarkState();
}

function updateSuttantaBookmarkState() {
  var id = suttantaCurrentMatikaIndex + '_' + suttantaCurrentPadaIndex;
  var icon = document.getElementById('suttanta-bookmark-icon');
  if (!icon) return;
  var isFav = suttantaBookmarks.some(function(b) { return b.id === id; });
  if (isFav) {
    icon.className = 'fa-solid fa-bookmark text-saffron-500';
  } else {
    icon.className = 'fa-regular fa-bookmark';
  }
}

function updateSuttantaBookmarksBadge() {
  var badge = document.getElementById('suttanta-fav-badge');
  if (!badge) return;
  if (suttantaBookmarks.length > 0) {
    badge.classList.remove('hidden');
    badge.innerText = suttantaBookmarks.length;
  } else {
    badge.classList.add('hidden');
  }
}

function showSuttantaBookmarksView() {
  mxSuttantaSync();
  showSuttantaView('bookmarks');
  var container = document.getElementById('suttanta-bookmarks-container');
  container.innerHTML = '';
  
  if (suttantaBookmarks.length === 0) {
    container.innerHTML = '<div class="text-center py-8 text-slate-500 text-sm">සුරැකි මාතිකා පද කිසිවක් නොමැත.</div>';
    return;
  }
  
  suttantaBookmarks.forEach(function(b) {
    var card = document.createElement('div');
    card.className = 'mx-card bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-xl p-4 shadow-sm flex items-center justify-between cursor-pointer hover:shadow-md';
    card.onclick = function() {
      openSuttantaMatikaDetails(b.matikaIndex, b.padaIndex);
    };
    
    card.innerHTML = '<div><span class="text-[10px] font-bold px-2 py-0.5 rounded bg-saffron-500/20 text-saffron-600 mb-1 inline-block">සුත්තන්ත මාතිකා</span><h4 class="font-bold text-sm text-maroon-900 dark:text-saffron-200">' + b.matikaTitle + ' - <span class="text-saffron-600">' + b.padaName + '</span></h4></div><button onclick="event.stopPropagation(); removeSuttantaBookmark(\'' + b.id + '\')" class="text-slate-400 hover:text-red-500 p-2"><i class="fa-solid fa-trash-can text-sm"></i></button>';
    container.appendChild(card);
  });
}

function removeSuttantaBookmark(id) {
  suttantaBookmarks = suttantaBookmarks.filter(function(b) { return b.id !== id; });
  localStorage.setItem('suttanta_bookmarks', JSON.stringify(suttantaBookmarks));
  updateSuttantaBookmarksBadge();
  showSuttantaBookmarksView();
}

// ============================================================
// SEARCH
// ============================================================
function handleSuttantaSearch(query) {
  mxSuttantaSync();
  var container = document.getElementById('suttanta-list-container');
  var clearBtn = document.getElementById('suttanta-search-clear');
  
  if (!query || query.trim() === '') {
    clearBtn.classList.add('hidden');
    renderSuttantaList();
    return;
  }
  
  clearBtn.classList.remove('hidden');
  
  var q = query.toLowerCase();
  var results = [];
  
  suttantaFullData.forEach(function(matika, mIdx) {
    matika.padas.forEach(function(pada, pIdx) {
      if (pada.name.toLowerCase().indexOf(q) > -1 || 
          (pada.svartha && pada.svartha.toLowerCase().indexOf(q) > -1) || 
          (pada.desc && pada.desc.toLowerCase().indexOf(q) > -1) ||
          (pada.padaArtha && String(pada.padaArtha).toLowerCase().indexOf(q) > -1) ||
          matika.title.toLowerCase().indexOf(q) > -1) {
        results.push({ matikaIndex: mIdx, padaIndex: pIdx, matika: matika, pada: pada });
      }
    });
  });
  
  container.innerHTML = '';
  
  if (results.length === 0) {
    container.innerHTML = '<div class="text-center py-8 text-slate-500 text-sm"><i class="fa-solid fa-circle-info text-2xl mb-2 opacity-30"></i><br>ගැලපෙන ප්‍රතිඵල හමු නොවීය.</div>';
    return;
  }
  
  results.forEach(function(r) {
    var card = document.createElement('div');
    card.className = 'mx-card bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex items-center justify-between cursor-pointer';
    card.onclick = function() { openSuttantaMatikaDetails(r.matikaIndex, r.padaIndex); };
    
    card.innerHTML = '<div class="flex-1 min-w-0 pr-3"><div class="text-xs text-saffron-600 font-bold mb-1">' + r.matika.title + '</div><h3 class="font-bold text-base text-maroon-900 dark:text-saffron-200 truncate">' + r.pada.name + '</h3><p class="text-xs text-slate-500 mt-1 truncate">' + (r.pada.desc || '') + '</p></div><i class="fa-solid fa-chevron-right text-slate-400"></i>';
    container.appendChild(card);
  });
}

function clearSuttantaSearch() {
  document.getElementById('suttanta-search').value = '';
  document.getElementById('suttanta-search-clear').classList.add('hidden');
  renderSuttantaList();
}

// ============================================================
// INIT
// ============================================================
function initSuttantaApp() {
  renderSuttantaList();
  updateSuttantaBookmarksBadge();
  openSuttantaFromUrl();
}

// සබැඳි (deep link): ?v=suttanta&d=<දුකය 0 සිට>&p=<පදය 0|1> — සෙවුම් පිටුවෙන් කෙලින්ම පදයට පැමිණීමට
function openSuttantaFromUrl() {
  try {
    var q = new URLSearchParams(location.search);
    if (q.has('d')) {
      var d = parseInt(q.get('d'), 10), p = parseInt(q.get('p') || '0', 10);
      if (!isNaN(d) && suttantaFullData[d]) openSuttantaMatikaDetails(d, (isNaN(p) || p < 0 || p >= suttantaFullData[d].padas.length) ? 0 : p);
    }
  } catch (e) { console.error('[suttanta] deep link', e); }
}
