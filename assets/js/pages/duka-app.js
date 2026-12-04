// ============================================================
// දුක මාතිකා App Logic (duka-app.js)
// ============================================================

// ගොනුවක් නැතිවුවත් (js/duka/*.js) සම්පූර්ණ පිටුව කැඩී නොයන සේ safe load
var dukaGochhakaData = [
  (typeof gochhaka01Hetu !== 'undefined' ? gochhaka01Hetu : null),
  (typeof gochhaka02Cullantara !== 'undefined' ? gochhaka02Cullantara : null),
  (typeof gochhaka03Asava !== 'undefined' ? gochhaka03Asava : null),
  (typeof gochhaka04Samyojana !== 'undefined' ? gochhaka04Samyojana : null),
  (typeof gochhaka05Gantha !== 'undefined' ? gochhaka05Gantha : null),
  (typeof gochhaka06Ogha !== 'undefined' ? gochhaka06Ogha : null),
  (typeof gochhaka07Yoga !== 'undefined' ? gochhaka07Yoga : null),
  (typeof gochhaka08Nivarana !== 'undefined' ? gochhaka08Nivarana : null),
  (typeof gochhaka09Paramasa !== 'undefined' ? gochhaka09Paramasa : null),
  (typeof gochhaka10Mahantara !== 'undefined' ? gochhaka10Mahantara : null),
  (typeof gochhaka11Upadana !== 'undefined' ? gochhaka11Upadana : null),
  (typeof gochhaka12Kilesa !== 'undefined' ? gochhaka12Kilesa : null),
  (typeof gochhaka13Pitthi !== 'undefined' ? gochhaka13Pitthi : null)
].filter(function(g, i) {
  if (!g) console.warn('[Duka App] ගොච්ඡක ගොනුව load වී නැත: ගොච්ඡක ' + (i + 1));
  return !!g;
});

var dukaState = {
  currentGochhaka: null,
  currentDukaPair: null,
  currentPada: null,
  currentPadaIndex: 0,
  activeTab: 'skandha',
  bookmarks: JSON.parse(localStorage.getItem('duka_bookmarks') || '[]')
};

// ═══ අර්ථ විස්තර accordion තත්ත්වය ═══
var dukaArthaVistaraOpenState = {
  nirukthi: true,
  abhidheya: false,
  sangraha: false,
  vishesha: false
};

// ============================================================
// ENGLISH SUPPORT — දත්ත ගොනු වල පාඨ MX_I18N හරහා පරිවර්තනය (ස්ථානීයව; යොමු නොවෙනස්ව පවතී)
// ============================================================
var __dukaOrig = null;
var __dukaSyncKey = '';
function mxDukaClone(o) {
  if (Array.isArray(o)) return o.map(mxDukaClone);
  if (o && typeof o === 'object') { var r = {}; Object.keys(o).forEach(function(k) { r[k] = mxDukaClone(o[k]); }); return r; }
  return o;
}
function mxDukaApply(target, src, en) {
  Object.keys(src).forEach(function(k) {
    var v = src[k];
    if (typeof v === 'string') target[k] = en ? MX_I18N.t(v) : v;
    else if (Array.isArray(v) || (v && typeof v === 'object')) { if (target[k] && typeof target[k] === 'object') mxDukaApply(target[k], v, en); }
  });
}
function mxDukaSync() {
  if (!window.MX_I18N || !dukaGochhakaData.length) return;
  if (!__dukaOrig) __dukaOrig = dukaGochhakaData.map(mxDukaClone);
  var en = MX_I18N.lang() !== 'si';
  var key = MX_I18N.lang() + ':' + MX_I18N.version();
  if (key === __dukaSyncKey) return;
  __dukaSyncKey = key;
  dukaGochhakaData.forEach(function(g, i) { mxDukaApply(g, __dukaOrig[i], en); });
}
document.addEventListener('DOMContentLoaded', function() {
  if (!window.MX_I18N) return;
  MX_I18N.onChange(function() {
    mxDukaSync();
    var vis = function(id) { var e = document.getElementById(id); return e && !e.classList.contains('hidden'); };
    try {
      if (vis('duka-view-pada-detail')) openPadaDetail(dukaState.currentPadaIndex);
      else if (vis('duka-view-pada-pair') && dukaState.currentDukaPair) { var dp = dukaState.currentDukaPair; var dk = getGochhakaDukas(dukaState.currentGochhaka).find(function(d) { return d.number === dp.number; }) || {}; openDukaPair(dp.number, dp.padaIndex1, dp.padaIndex2, dk.name || dp.name, dk.pali || dp.pali); }
      else if (vis('duka-view-duka-list') && dukaState.currentGochhaka) openGochhaka(dukaState.currentGochhaka.id);
      else if (vis('duka-view-bookmarks')) renderDukaBookmarks();
      else renderGochhakaList();
    } catch (e) {}
  });
});

// ============================================================
// දත්ත ව්‍යුහය ලබා ගැනීමේ helper
// ============================================================
function getGochhakaPadas(gochhaka) {
  if (!gochhaka) return [];
  if (gochhaka.padas && Array.isArray(gochhaka.padas)) return gochhaka.padas;
  if (gochhaka.dukas && Array.isArray(gochhaka.dukas)) {
    var allPadas = [];
    gochhaka.dukas.forEach(function(duka) {
      if (duka && duka.padas && Array.isArray(duka.padas)) {
        duka.padas.forEach(function(pada) { allPadas.push(pada); });
      }
    });
    return allPadas;
  }
  return [];
}

function getGochhakaDukas(gochhaka) {
  if (!gochhaka) return [];
  if (gochhaka.dukas && Array.isArray(gochhaka.dukas) && gochhaka.dukas.length > 0) {
    return gochhaka.dukas;
  }
  if (gochhaka.padas && Array.isArray(gochhaka.padas) && gochhaka.padas.length > 0) {
    var dukas = [];
    var dukaNumber = 1;
    for (var i = 0; i < gochhaka.padas.length; i += 2) {
      var pada1 = gochhaka.padas[i];
      var pada2 = gochhaka.padas[i + 1] || null;
      dukas.push({
        number: dukaNumber,
        name: 'දුක මාතිකා ' + dukaNumber,
        pali: pada1.name + (pada2 ? ' - ' + pada2.name : ''),
        padas: pada2 ? [pada1, pada2] : [pada1]
      });
      dukaNumber++;
    }
    return dukas;
  }
  return [];
}

function getGochhakaMishrakaDukas(gochhaka) {
  if (!gochhaka || !gochhaka.mishrakaDukas) return [];
  return gochhaka.mishrakaDukas;
}

// ============================================================
// INIT
// ============================================================
function initDukaApp() {
  console.log('[Duka App] Initializing...');
  console.log('[Duka App] Total gochhakas:', dukaGochhakaData.length);

  renderGochhakaList();
  updateDukaBookmarkBadge();
  openDukaFromUrl();
}

// ═══ සබැඳි (deep link): ?g=<ගොච්ඡක අංකය>&d=<දුක අංකය>&k=<පදය 0|1> — සෙවුම් පිටුවෙන් කෙලින්ම පදයට පැමිණීමට ═══
function openDukaFromUrl() {
  var q;
  try { q = new URLSearchParams(location.search); } catch (e) { return; }
  if (!q.has('g')) return;
  var gid = parseInt(q.get('g'), 10), dn = parseInt(q.get('d') || '', 10), k = parseInt(q.get('k') || '0', 10);
  var g = dukaGochhakaData.find(function(x) { return x && x.id === gid; });
  if (!g) return;
  try {
    var duka = isNaN(dn) ? null : getGochhakaDukas(g).find(function(d) { return d && d.number === dn; });
    if (duka) openDukaDirect(g, duka, (k === 1 ? 1 : 0)); else openGochhaka(gid);
  } catch (err) { console.error('[duka-app] deep link', err); }
}

// ============================================================
// දර්ශන මාරු කිරීමේ helper
// ============================================================
function showDukaView(viewId) {
  ['duka-view-list', 'duka-view-duka-list', 'duka-view-pada-pair', 'duka-view-pada-detail', 'duka-view-bookmarks'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) {
      if (id === viewId) el.classList.remove('hidden');
      else el.classList.add('hidden');
    }
  });
}

// ============================================================
// 1. ගොච්ඡක ලැයිස්තුව render කිරීම
// ============================================================
function renderGochhakaList() {
  mxDukaSync();
  var container = document.getElementById('gochhaka-list');
  if (!container) return;

  container.innerHTML = '';

  dukaGochhakaData.forEach(function(gochhaka) {
    if (!gochhaka) return;

    var dukas = getGochhakaDukas(gochhaka);
    var mishraka = getGochhakaMishrakaDukas(gochhaka);
    var totalDukas = dukas.length + mishraka.length;

    var card = document.createElement('section');
    card.className = 'tl-card';

    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'tl-head';
    head.onclick = function() { openGochhaka(gochhaka.id); };
    var num = document.createElement('span'); num.className = 'tl-num'; num.textContent = String(gochhaka.id);
    var ttl = document.createElement('span'); ttl.className = 'tl-title'; ttl.textContent = gochhaka.title || '';
    var cnt = document.createElement('span'); cnt.className = 'tl-count'; cnt.textContent = 'දුක ' + totalDukas;
    var chev = document.createElement('i'); chev.className = 'fa-solid fa-chevron-right tl-chev'; chev.setAttribute('aria-hidden', 'true');
    head.appendChild(num); head.appendChild(ttl); head.appendChild(cnt); head.appendChild(chev);
    card.appendChild(head);

    // ගොච්ඡක නම් පමණක් පෙන්වයි; ගොච්ඡකයක් ක්ලික් කළ විට එහි දුක ලැයිස්තුව (openGochhaka) පෙනේ
    container.appendChild(card);
  });
}

// ලැයිස්තුවෙන් කෙලින්ම දුකයක පදයක විස්තරයට යාම (ගොච්ඡකය විවෘත කර, පදයේ විස්තරය පෙන්වයි)
function openDukaDirect(gochhaka, duka, k) {
  openGochhaka(gochhaka.id);
  var allPadas = getGochhakaPadas(gochhaka);
  var pd = (duka.padas || [])[k] || (duka.padas || [])[0];
  var idx = allPadas.indexOf(pd);
  if (idx < 0) return;
  openDukaPair(duka.number, allPadas.indexOf((duka.padas || [])[0]), (duka.padas || [])[1] ? allPadas.indexOf(duka.padas[1]) : -1, duka.name, duka.pali || '');
  openPadaDetail(idx);
}

// ============================================================
// 2. ගොච්ඡකයක් click → දුක ලැයිස්තුව
// ============================================================
function openGochhaka(gochhakaId) {
  mxDukaSync();
  var gochhaka = dukaGochhakaData.find(function(g) { return g.id === gochhakaId; });
  if (!gochhaka) return;

  dukaState.currentGochhaka = gochhaka;

  showDukaView('duka-view-duka-list');

  var dukas = getGochhakaDukas(gochhaka);
  var mishraka = getGochhakaMishrakaDukas(gochhaka);

  document.getElementById('duka-list-title').innerText = gochhaka.title;
  document.getElementById('duka-list-subtitle').innerText = 'මෙම ගොච්ඡකයේ දුක මාතිකා ' + dukas.length + ' ක් ඇත' + (mishraka.length > 0 ? ' (මිශ්‍රක දුක ' + mishraka.length + ' සමඟ)' : '');

  renderDukaList(gochhaka);
  renderGochhakaNotes(gochhaka);
  renderMishrakaDukas(gochhaka);

  if (typeof updateBreadcrumbDuka === 'function') updateBreadcrumbDuka('duka-list');
  window.scrollTo(0, 0);
}

// සටහනක content එකේ "|" සහිත පේළි 2කට වඩා ඇත්නම් ඒවා වගුවක් ලෙස පෙන්වයි.
//  - පළමු පේළිය = ශීර්ෂය
//  - "| ..." ලෙස ආරම්භ වන පේළියක පළමු කොටුව හිස් නම්, ඉහළ කොටුව rowspan ලෙස එක් වේ (දුකයේ නම)
//  - ශීර්ෂයේ තීරු අඩු නම් ආරම්භයට හිස් තීරු එකතු වේ
//  - "|" නැති පේළි සාමාන්‍ය ඡේද ලෙස පෙන්වයි
function noteTableHtml(lines) {
  var rows = lines.map(function(l) {
    var cells = l.split('|').map(function(s) { return s.trim(); });
    if (cells.length > 1 && cells[cells.length - 1] === '') cells.pop(); // අවසාන "|"
    return cells;
  });
  var cols = rows.reduce(function(m, r) { return Math.max(m, r.length); }, 0);
  var head = rows[0].slice();
  while (head.length < cols) head.unshift('');
  var body = rows.slice(1).map(function(r) {
    r = r.slice();
    while (r.length < cols) r.push('');
    return r;
  });

  // පළමු තීරුවේ හිස් කොටු ඉහළ කොටුවට rowspan ලෙස එක් කිරීම
  var spans = body.map(function() { return 1; });
  var anchor = -1;
  body.forEach(function(r, i) {
    if (r[0] === '' && anchor >= 0) { spans[anchor]++; spans[i] = 0; }
    else anchor = i;
  });

  var isNum = function(s) { return /^([0-9၀-၉]+|×|-)$/.test(s); };
  var th = 'border border-amber-200 dark:border-slate-600 px-2 py-1 font-bold text-maroon-900 dark:text-saffron-200 bg-amber-100 dark:bg-slate-800 whitespace-nowrap';
  var td = 'border border-amber-200 dark:border-slate-600 px-2 py-1 align-top';

  var html = '<div class="overflow-x-auto mt-1"><table class="w-full border-collapse text-[11px] text-slate-700 dark:text-slate-300">';
  html += '<thead><tr>' + head.map(function(c) {
    return '<th class="' + th + (isNum(c) || c.length <= 2 ? ' text-center' : ' text-left') + '">' + c + '</th>';
  }).join('') + '</tr></thead><tbody>';
  body.forEach(function(r, i) {
    html += '<tr class="' + (i % 2 ? 'bg-white/40 dark:bg-slate-800/40' : '') + '">';
    r.forEach(function(c, j) {
      if (j === 0) {
        if (spans[i] === 0) return;
        html += '<td class="' + td + ' font-bold text-maroon-900 dark:text-saffron-200"' +
          (spans[i] > 1 ? ' rowspan="' + spans[i] + '"' : '') + '>' + c + '</td>';
      } else {
        html += '<td class="' + td + (isNum(c) ? ' text-center' : '') + '">' + c + '</td>';
      }
    });
    html += '</tr>';
  });
  return html + '</tbody></table></div>';
}

function noteContentHtml(content) {
  var lines = String(content == null ? '' : content).split('\n');
  var out = '', buf = [], para = [];
  var flushPara = function() {
    if (para.length) out += '<p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed text-justify">' + para.join('<br>') + '</p>';
    para = [];
  };
  var flushTable = function() {
    if (buf.length >= 2) out += noteTableHtml(buf);
    else if (buf.length) para = para.concat(buf);
    buf = [];
  };
  lines.forEach(function(l) {
    if (l.indexOf('|') !== -1) { flushPara(); buf.push(l); }
    else { flushTable(); flushPara(); if (l.trim()) para.push(l); }
  });
  flushTable(); flushPara();
  return out;
}

function renderGochhakaNotes(gochhaka) {
  var container = document.getElementById('duka-list-notes');
  if (!container) return;

  if (!gochhaka.notes || gochhaka.notes.length === 0) {
    container.classList.add('hidden');
    return;
  }

  container.classList.remove('hidden');
  container.innerHTML = '<h3 class="text-sm font-bold text-maroon-900 dark:text-saffron-200 mb-2"><i class="fa-solid fa-circle-info text-saffron-600"></i> ගොච්ඡක සටහන්</h3>';

  gochhaka.notes.forEach(function(note) {
    var div = document.createElement('div');
    div.className = 'bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-slate-700 rounded-lg p-3 mb-2';
    div.innerHTML =
      '<div class="font-bold text-sm text-maroon-900 dark:text-saffron-200 mb-1">' + note.title + '</div>' +
      noteContentHtml(note.content);
    container.appendChild(div);
  });
}

// මිශ්‍රක දුකයක අමතර විස්තර (මූලාශ්‍ර නය, පද දෙකේ ස්වරූපාර්ථ/සංග්‍රහ, මුක්ත ධර්ම, සප්පදේස/නාම) — ඇති විට පමණක්
function mishrakaExtraHtml(m) {
  var T = function(s) { return window.MX_I18N ? MX_I18N.t(s) : s; };
  var html = '';
  var tags = [m.source, m.padesa, m.nama].filter(Boolean);
  if (tags.length) {
    html += '<div class="flex flex-wrap gap-1 mt-2">' + tags.map(function(t) {
      return '<span class="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 dark:bg-slate-700 text-purple-800 dark:text-purple-200">' + t + '</span>';
    }).join('') + '</div>';
  }
  if (Array.isArray(m.padas) && m.padas.length) {
    html += '<div class="mt-2 space-y-1">' + m.padas.map(function(p, i) {
      if (!p) return '';
      return '<div class="bg-white dark:bg-slate-800 border border-purple-100 dark:border-slate-700 rounded p-2">' +
        '<p class="text-[11px] font-bold text-purple-900 dark:text-purple-200"><span>' + (i + 1) + '.</span> <span>' + (p.name || '') + '</span></p>' +
        (p.svartha ? '<p class="text-[10px] text-slate-700 dark:text-slate-300 text-justify mt-1"><b>' + T('ස්වරූපාර්ථය') + ':</b> <span>' + p.svartha + '</span></p>' : '') +
        (p.sangraha ? '<p class="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5"><b>' + T('සංග්‍රහය') + ':</b> <span>' + p.sangraha + '</span></p>' : '') +
      '</div>';
    }).join('') + '</div>';
  }
  if (m.mukta) {
    html += '<div class="mt-2 bg-amber-50 dark:bg-slate-800 border-l-4 border-amber-400 p-2 rounded">' +
      '<p class="text-[10px] text-slate-700 dark:text-slate-300 text-justify"><b>' + T('දුක මුක්ත ධර්ම') + ':</b> <span>' + m.mukta + '</span></p></div>';
  }
  return html;
}

function renderMishrakaDukas(gochhaka) {
  var container = document.getElementById('duka-mishraka-container');
  if (!container) return;

  var mishraka = getGochhakaMishrakaDukas(gochhaka);

  if (mishraka.length === 0) {
    container.classList.add('hidden');
    return;
  }

  container.classList.remove('hidden');
  container.innerHTML = '<h3 class="text-sm font-bold text-purple-900 dark:text-purple-200 mb-2"><i class="fa-solid fa-code-branch text-purple-600"></i> මිශ්‍රක දුක (' + mishraka.length + ')</h3>';

  mishraka.forEach(function(m, idx) {
    var card = document.createElement('div');
    card.className = 'bg-purple-50 dark:bg-slate-900 border border-purple-200 dark:border-slate-700 rounded-xl p-4 mb-2';
    card.innerHTML =
      '<div class="flex items-start gap-2 mb-2">' +
        '<span class="w-7 h-7 rounded-full bg-purple-500 text-white font-bold text-xs flex items-center justify-center shrink-0">' + (idx + 1) + '</span>' +
        '<div class="flex-1 min-w-0">' +
          '<h4 class="font-bold text-sm text-purple-900 dark:text-purple-200">' + m.name + '</h4>' +
          '<p class="text-[10px] text-purple-700 dark:text-purple-400 italic mt-1">' + m.pali + '</p>' +
        '</div>' +
      '</div>' +
      '<p class="text-xs text-slate-700 dark:text-slate-300 mb-2 text-justify">' + m.desc + '</p>' +
      '<div class="bg-white dark:bg-slate-800 border-l-4 border-purple-500 p-2 rounded">' +
        '<p class="text-[10px] text-slate-600 dark:text-slate-400 text-justify">' + m.note + '</p>' +
      '</div>' + mishrakaExtraHtml(m);
    container.appendChild(card);
  });
}

// ============================================================
// දුක ලැයිස්තුව render කිරීම
// ============================================================
function renderDukaList(gochhaka) {
  mxDukaSync();
  var container = document.getElementById('duka-list-container');
  if (!container) return;

  container.innerHTML = '';

  var dukas = getGochhakaDukas(gochhaka);

  dukas.forEach(function(duka, index) {
    if (!duka) return;

    var dukaNumber = duka.number || (index + 1);
    var dukaName = duka.name || ('දුක මාතිකා ' + dukaNumber);
    var dukaPali = duka.pali || '';
    var padas = duka.padas || [];

    var pada1 = padas[0] || null;
    var pada2 = padas[1] || null;

    var card = document.createElement('section');
    card.className = 'tl-card';

    var open = function() {
      var allPadas = getGochhakaPadas(gochhaka);
      var idx1 = allPadas.indexOf(pada1);
      var idx2 = pada2 ? allPadas.indexOf(pada2) : -1;
      openDukaPair(dukaNumber, idx1, idx2, dukaName, dukaPali);
    };

    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'tl-head';
    head.onclick = open;
    var num = document.createElement('span'); num.className = 'tl-num'; num.textContent = String(dukaNumber);
    var ttl = document.createElement('span'); ttl.className = 'tl-title'; ttl.textContent = dukaName;
    head.appendChild(num); head.appendChild(ttl);
    card.appendChild(head);

    var ul = document.createElement('ul');
    ul.className = 'tl-padas';
    [pada1, pada2].forEach(function(pd, k) {
      if (!pd) return;
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'tl-pada';
      b.onclick = function() { var all = getGochhakaPadas(gochhaka); var ix = all.indexOf(pd); if (ix < 0) { open(); return; } open(); openPadaDetail(ix); };
      var n = document.createElement('span'); n.className = 'tl-pn'; n.textContent = String(k + 1);
      var t = document.createElement('span'); t.className = 'tl-pt'; t.textContent = pd.name;
      var c = document.createElement('i'); c.className = 'fa-solid fa-chevron-right tl-chev'; c.setAttribute('aria-hidden', 'true');
      b.appendChild(n); b.appendChild(t); b.appendChild(c);
      li.appendChild(b); ul.appendChild(li);
    });
    card.appendChild(ul);
    container.appendChild(card);
  });
}

// ============================================================
// 3. දුකයක් click → පද දෙක
// ============================================================
function openDukaPair(dukaNumber, padaIndex1, padaIndex2, dukaName, dukaPali) {
  mxDukaSync();
  var gochhaka = dukaState.currentGochhaka;
  if (!gochhaka) return;

  var allPadas = getGochhakaPadas(gochhaka);
  var pada1 = allPadas[padaIndex1];
  var pada2 = (padaIndex2 >= 0 && padaIndex2 < allPadas.length) ? allPadas[padaIndex2] : null;

  dukaState.currentDukaPair = {
    number: dukaNumber,
    name: dukaName || ('දුක මාතිකා ' + dukaNumber),
    pali: dukaPali || '',
    pada1: pada1,
    pada2: pada2,
    padaIndex1: padaIndex1,
    padaIndex2: padaIndex2
  };

  showDukaView('duka-view-pada-pair');

  document.getElementById('duka-pair-title').innerText = dukaState.currentDukaPair.name;
  document.getElementById('duka-pair-subtitle').innerText = dukaState.currentDukaPair.pali || (gochhaka.title + ' → දුක මාතිකා ' + dukaNumber);

  renderDukaPair(pada1, pada2);

  if (typeof updateBreadcrumbDuka === 'function') updateBreadcrumbDuka('pada-pair');
  window.scrollTo(0, 0);
}

function renderDukaPair(pada1, pada2) {
  var container = document.getElementById('duka-pair-container');
  if (!container) return;
  container.innerHTML = '';

  if (pada1) container.appendChild(createPadaPairCard(pada1, 1, dukaState.currentDukaPair.padaIndex1));
  if (pada2) container.appendChild(createPadaPairCard(pada2, 2, dukaState.currentDukaPair.padaIndex2));
}

function createPadaPairCard(pada, number, padaIndex) {
  var card = document.createElement('div');
  card.className = 'mx-card mx-card--accent bg-gradient-to-br from-saffron-500/10 to-amber-100/30 dark:from-slate-800 dark:to-slate-800/50 border-2 border-saffron-500/40 rounded-xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all fade-in';
  card.onclick = function() { openPadaDetail(padaIndex); };

  card.innerHTML =
    '<div class="flex items-center justify-between mb-3">' +
      '<div class="flex items-center gap-2">' +
        '<span class="w-9 h-9 rounded-full bg-saffron-500 text-maroon-950 font-bold text-sm flex items-center justify-center shrink-0">' + number + '</span>' +
        '<h3 class="font-bold text-base text-maroon-900 dark:text-saffron-200">' + pada.name + '</h3>' +
      '</div>' +
      '<i class="fa-solid fa-chevron-right text-saffron-500"></i>' +
    '</div>' +
    '<p class="text-xs text-slate-600 dark:text-slate-300 mb-3">' + (pada.desc || '') + '</p>' +
    '<div class="text-[10px] text-saffron-600 dark:text-saffron-400 font-bold"><i class="fa-solid fa-hand-pointer"></i> ස්වරූපාර්ථ + ස්කන්ධ/ආයතන/ධාතු/සත්‍ය බැලීමට click කරන්න</div>';

  return card;
}

// ============================================================
// 4. පදයක් click → ස්වරූපාර්ථ + බෙදීම්
// ============================================================
function openPadaDetail(padaIndex) {
  mxDukaSync();
  var gochhaka = dukaState.currentGochhaka;
  if (!gochhaka) return;

  var padas = getGochhakaPadas(gochhaka);
  var pada = padas[padaIndex];
  if (!pada) return;

  dukaState.currentPada = pada;
  dukaState.currentPadaIndex = padaIndex;

  showDukaView('duka-view-pada-detail');

  document.getElementById('duka-pada-name').innerText = pada.name;
  document.getElementById('duka-pada-desc').innerText = pada.desc || '';

  // padaArtha පෙන්වීම
  var padaArthaSection = document.getElementById('duka-pada-artha-section');
  var padaArthaText = document.getElementById('duka-pada-artha-text');
  if (padaArthaSection && padaArthaText) {
    if (pada.padaArtha && String(pada.padaArtha).trim() !== '') {
      padaArthaText.innerHTML = formatDukaPadaArtha(pada.padaArtha);
      padaArthaSection.classList.remove('hidden');
    } else {
      padaArthaSection.classList.add('hidden');
    }
  }

  // arthaVistara render කිරීම
  renderDukaArthaVistara(pada);

  // ස්වරූපාර්ථය
  document.getElementById('duka-pada-svartha').innerText = pada.svartha || 'ස්වරූපාර්ථය ඇතුළත් කර නැත.';

  // දුක මුක්ත ධර්ම
  renderDukaMukta(pada);

  renderDukaPadaTabs(pada);
  updateDukaBookmarkButton();
  renderDukaBreakdowns(pada);
  switchDukaTab('skandha');
  updateDukaNavButtons();

  if (typeof updateBreadcrumbDuka === 'function') updateBreadcrumbDuka('pada-detail');
  window.scrollTo(0, 0);
}

// පද විස්තර පිටුවේ: වත්මන් පදය අයත් දුකයේ පද දෙකම පෙන්වා (තික පිටුවේ මෙන්) ඒවා අතර මාරු විය හැක
function renderDukaPadaTabs(current) {
  var box = document.getElementById('duka-pada-tabs');
  if (!box) return;
  box.innerHTML = '';
  var g = dukaState.currentGochhaka, owner = null;
  if (g) getGochhakaDukas(g).forEach(function(d) { if (d && (d.padas || []).indexOf(current) > -1) owner = d; });
  if (!owner || (owner.padas || []).length < 2) { box.classList.add('hidden'); return; }
  var all = getGochhakaPadas(g);
  owner.padas.forEach(function(pd, k) {
    var ix = all.indexOf(pd);
    var active = pd === current;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'w-full text-left p-3 rounded-xl border transition-all flex items-center gap-2 ' +
      (active ? 'bg-saffron-500/20 border-saffron-500 text-maroon-900 dark:text-saffron-200 font-bold'
              : 'bg-white dark:bg-slate-800 border-amber-200 dark:border-slate-700 text-slate-700 dark:text-slate-300');
    if (active) btn.setAttribute('aria-current', 'true');
    btn.onclick = function() { if (!active && ix > -1) openPadaDetail(ix); };
    var n = document.createElement('span');
    n.className = 'w-6 h-6 rounded-full bg-saffron-500 text-maroon-950 font-bold text-xs flex items-center justify-center shrink-0';
    n.textContent = String(k + 1);
    var t = document.createElement('span');
    t.className = 'text-sm font-bold';
    t.textContent = pd.name;
    btn.appendChild(n); btn.appendChild(t);
    box.appendChild(btn);
  });
  box.classList.remove('hidden');
}

// ============================================================
// PREV / NEXT PADA NAVIGATION (පෙර පදය සහ ඊළඟ පදය)
// ගොච්ඡක 13 පුරා සියලු පද එක දිගු පිළිවෙලක් ලෙස සලකා, එක් පදයක් බැගින් ඉදිරියට/පසුපසට යයි.
// ============================================================

// සියලු ගොච්ඡක වල සියලු පද (පිළිවෙලින්) ලැයිස්තුවක් ලෙස
function getAllPadaPositions() {
  var list = [];
  dukaGochhakaData.forEach(function(g) {
    getGochhakaPadas(g).forEach(function(p, i) {
      list.push({ gochhaka: g, padaIndex: i });
    });
  });
  return list;
}

// දැනට විවෘතව ඇති පදයේ ස්ථානය (ලැයිස්තුවේ index)
function getCurrentPadaPosition(list) {
  if (!dukaState.currentGochhaka) return -1;
  for (var i = 0; i < list.length; i++) {
    if (list[i].gochhaka.id === dukaState.currentGochhaka.id &&
        list[i].padaIndex === dukaState.currentPadaIndex) {
      return i;
    }
  }
  return -1;
}

// "පද දෙකට" ආපසු යන විට නිවැරදි දුකයේ පද දෙක පෙන්වන සේ pair දර්ශනය යාවත්කාලීන කිරීම
function syncDukaPairForPada(gochhaka, padaIndex) {
  var allPadas = getGochhakaPadas(gochhaka);
  var pada = allPadas[padaIndex];
  var dukas = getGochhakaDukas(gochhaka);

  for (var i = 0; i < dukas.length; i++) {
    var d = dukas[i];
    if (d && d.padas && d.padas.indexOf(pada) > -1) {
      var p1 = d.padas[0];
      var p2 = d.padas[1] || null;
      var number = d.number || (i + 1);

      dukaState.currentDukaPair = {
        number: number,
        name: d.name || ('දුක මාතිකා ' + number),
        pali: d.pali || '',
        pada1: p1,
        pada2: p2,
        padaIndex1: allPadas.indexOf(p1),
        padaIndex2: p2 ? allPadas.indexOf(p2) : -1
      };

      var t = document.getElementById('duka-pair-title');
      var st = document.getElementById('duka-pair-subtitle');
      if (t) t.innerText = dukaState.currentDukaPair.name;
      if (st) st.innerText = dukaState.currentDukaPair.pali || (gochhaka.title + ' → දුක මාතිකා ' + number);
      renderDukaPair(p1, p2);
      return;
    }
  }
}

function goToAdjacentPada(offset) {
  var list = getAllPadaPositions();
  var pos = getCurrentPadaPosition(list);
  if (pos === -1) return;

  var target = pos + offset;
  if (target < 0 || target >= list.length) return;

  var t = list[target];
  dukaState.currentGochhaka = t.gochhaka;
  syncDukaPairForPada(t.gochhaka, t.padaIndex);
  openPadaDetail(t.padaIndex);
}

function goToPrevPada() { goToAdjacentPada(-1); }
function goToNextPada() { goToAdjacentPada(1); }

function updateDukaNavButtons() {
  var prevBtn = document.getElementById('duka-prev-btn');
  var nextBtn = document.getElementById('duka-next-btn');
  if (!prevBtn || !nextBtn) return;

  var list = getAllPadaPositions();
  var pos = getCurrentPadaPosition(list);

  if (pos === -1) {
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  prevBtn.disabled = (pos <= 0);
  nextBtn.disabled = (pos >= list.length - 1);

  if (window.mxPagerNames) {
    var nm = function (e) { if (!e) return ''; var pd = getGochhakaPadas(e.gochhaka)[e.padaIndex]; return pd ? pd.name : ''; };
    mxPagerNames(prevBtn, nextBtn, nm(list[pos - 1]), nm(list[pos + 1]));
  }
}

// ═══ padaArtha format කිරීම ═══
function formatDukaPadaArtha(text) {
  if (!text) return '';
  return String(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-maroon-900 dark:text-saffron-300">$1</strong>')
    .replace(/\n/g, '<br>');
}

// ═══ arthaVistara render කිරීම ═══
function renderDukaArthaVistara(pada) {
  var section = document.getElementById('duka-artha-vistara-section');
  var content = document.getElementById('duka-artha-vistara-content');

  if (!section || !content) return;

  if (!pada || !pada.arthaVistara) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');

  var av = pada.arthaVistara;
  var html = '';

  if (av.nirukthi && av.nirukthi.items && av.nirukthi.items.length > 0) {
    html += renderDukaArthaVistaraBlock('nirukthi', 'නිරුක්ති විශ්ලේෂණය', 'fa-book', 'text-blue-600 dark:text-blue-400', av.nirukthi.intro, renderDukaNirukthiItems(av.nirukthi.items));
  }

  if (av.abhidheya && av.abhidheya.items && av.abhidheya.items.length > 0) {
    html += renderDukaArthaVistaraBlock('abhidheya', 'අභිධෙය්‍යාර්ථ විස්තරය', 'fa-magnifying-glass-chart', 'text-purple-600 dark:text-purple-400', av.abhidheya.intro, renderDukaAbhidheyaItems(av.abhidheya.items));
  }

  if (av.sangraha && av.sangraha.items && av.sangraha.items.length > 0) {
    html += renderDukaArthaVistaraBlock('sangraha', 'සංග්‍රහ විස්තරය', 'fa-layer-group', 'text-amber-600 dark:text-amber-400', av.sangraha.intro, renderDukaSangrahaItems(av.sangraha.items));
  }

  if (av.vishesha && av.vishesha.items && av.vishesha.items.length > 0) {
    html += renderDukaArthaVistaraBlock('vishesha', 'විශේෂ සටහන්', 'fa-circle-info', 'text-saffron-600 dark:text-saffron-400', av.vishesha.intro, renderDukaVisheshaItems(av.vishesha.items));
  }

  if (html === '') {
    section.classList.add('hidden');
    return;
  }

  content.innerHTML = html;

  Object.keys(dukaArthaVistaraOpenState).forEach(function(key) {
    var body = document.getElementById('duka-av-body-' + key);
    var chev = document.getElementById('duka-av-chevron-' + key);
    if (!body) return;
    if (dukaArthaVistaraOpenState[key]) {
      body.classList.remove('hidden');
      if (chev) chev.classList.add('rotate-180');
    } else {
      body.classList.add('hidden');
      if (chev) chev.classList.remove('rotate-180');
    }
  });
}

function renderDukaArthaVistaraBlock(key, title, icon, iconColor, intro, bodyHtml) {
  var isOpen = dukaArthaVistaraOpenState[key] ? '' : 'hidden';
  var chevRotate = dukaArthaVistaraOpenState[key] ? 'rotate-180' : '';

  return '' +
    '<div class="border border-amber-200 dark:border-slate-700 rounded-xl overflow-hidden bg-amber-50/50 dark:bg-slate-900/50">' +
      '<button onclick="toggleDukaArthaVistaraBlock(\'' + key + '\')" ' +
              'class="w-full flex items-center justify-between gap-2 p-3 text-left hover:bg-amber-100/60 dark:hover:bg-slate-800 transition-colors">' +
        '<span class="flex items-center gap-2 min-w-0">' +
          '<i class="fa-solid ' + icon + ' ' + iconColor + ' text-sm shrink-0"></i>' +
          '<span class="font-bold text-sm text-maroon-900 dark:text-saffron-200 truncate">' + title + '</span>' +
        '</span>' +
        '<i id="duka-av-chevron-' + key + '" class="fa-solid fa-chevron-down text-saffron-600 text-xs transition-transform ' + chevRotate + '"></i>' +
      '</button>' +
      '<div id="duka-av-body-' + key + '" class="' + isOpen + ' p-3 pt-0 space-y-3">' +
        (intro ? '<p class="text-xs text-slate-600 dark:text-slate-400 italic mt-1 text-justify">' + intro + '</p>' : '') +
        bodyHtml +
      '</div>' +
    '</div>';
}

function renderDukaNirukthiItems(items) {
  var html = '<div class="space-y-3">';
  items.forEach(function(item) {
    html += '' +
      '<div class="bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-lg p-3 space-y-2">' +
        '<div class="font-bold text-sm text-maroon-900 dark:text-saffron-200 flex items-center gap-1.5">' +
          '<i class="fa-solid fa-tag text-saffron-600 text-xs"></i> ' + item.name +
        '</div>' +
        (item.pali ? '<div class="text-xs text-amber-800 dark:text-amber-300 italic bg-amber-50 dark:bg-slate-900 p-2 rounded border border-amber-100 dark:border-slate-700"><i class="fa-solid fa-language text-saffron-500"></i> ' + item.pali + '</div>' : '') +
        (item.artha ? '<p class="text-xs text-slate-700 dark:text-slate-300"><strong class="text-maroon-900 dark:text-saffron-300">අර්ථය:</strong> ' + item.artha + '</p>' : '') +
        (item.vistara ? '<p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed text-justify">' + item.vistara + '</p>' : '') +
      '</div>';
  });
  html += '</div>';
  return html;
}

function renderDukaAbhidheyaItems(items) {
  var html = '<div class="space-y-2">';
  items.forEach(function(item) {
    html += '' +
      '<div class="breakdown-item">' +
        '<span class="num"><i class="fa-solid fa-cube text-saffron-600 text-xs"></i></span>' +
        '<span class="name">' + item.name + (item.count ? ' <span class="text-xs text-saffron-600 font-bold">(' + item.count + ')</span>' : '') + '</span>' +
        '<span class="value">' + item.vistara + '</span>' +
      '</div>';
  });
  html += '</div>';
  return html;
}

function renderDukaSangrahaItems(items) {
  var html = '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">';
  items.forEach(function(item) {
    html += '' +
      '<div class="bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-lg p-3">' +
        '<div class="flex items-center justify-between mb-1">' +
          '<span class="font-bold text-xs text-maroon-900 dark:text-saffron-200">' + item.name + '</span>' +
          '<span class="bg-saffron-500 text-maroon-950 font-bold px-2 py-0.5 rounded-full text-[10px]">' + item.count + '</span>' +
        '</div>' +
        '<p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed text-justify">' + item.vistara + '</p>' +
      '</div>';
  });
  html += '</div>';
  return html;
}

function renderDukaVisheshaItems(items) {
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

function toggleDukaArthaVistaraBlock(key) {
  dukaArthaVistaraOpenState[key] = !dukaArthaVistaraOpenState[key];
  var body = document.getElementById('duka-av-body-' + key);
  var chev = document.getElementById('duka-av-chevron-' + key);
  if (!body) return;
  if (dukaArthaVistaraOpenState[key]) {
    body.classList.remove('hidden');
    if (chev) chev.classList.add('rotate-180');
  } else {
    body.classList.add('hidden');
    if (chev) chev.classList.remove('rotate-180');
  }
}

// ═══ දුක මුක්ත ධර්ම render කිරීම ═══
function renderDukaMukta(pada) {
  var section = document.getElementById('duka-mukta-section');
  var content = document.getElementById('duka-mukta-content');

  if (!section || !content) return;

  var mukta = pada && pada.mukta;
  if (!mukta) {
    getGochhakaDukas(dukaState.currentGochhaka).forEach(function(d) {
      if (!mukta && d && d.mukta && d.padas && d.padas.indexOf(pada) !== -1) mukta = d.mukta;
    });
  }

  if (!mukta) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  content.innerText = mukta;
}

// ============================================================
// BREAKDOWN LISTS
// ============================================================
function renderDukaBreakdowns(pada) {
  renderBreakdown('duka-skandha-list', pada.skandha, 'duka-skandha-count', 5);
  renderBreakdown('duka-ayatana-list', pada.ayatana, 'duka-ayatana-count', 12);
  renderBreakdown('duka-dhatu-list', pada.dhatu, 'duka-dhatu-count', 18);
  renderBreakdown('duka-sathya-list', pada.sathya, 'duka-sathya-count', 4);
}

function renderBreakdown(listId, items, countId, totalCount) {
  var list = document.getElementById(listId);
  if (!list) return;
  list.innerHTML = '';

  if (!items || items.length === 0) {
    list.innerHTML = '<div class="text-center py-4 text-slate-400 text-xs">දත්ත නොමැත</div>';
    if (countId) {
      var countEl = document.getElementById(countId);
      if (countEl) countEl.innerText = '0 / ' + (totalCount || 0);
    }
    return;
  }

  var filledCount = 0;
  items.forEach(function(item) {
    if (item.value && item.value !== 'නැත' && item.value !== '-' && item.value !== '×') {
      filledCount++;
    }
    var div = document.createElement('div');
    div.className = 'breakdown-item';
    div.innerHTML = '<span class="num">' + item.num + '.</span><span class="name">' + item.name + '</span><span class="value">' + item.value + '</span>';
    list.appendChild(div);
  });

  if (countId) {
    var countEl = document.getElementById(countId);
    if (countEl) countEl.innerText = filledCount + ' / ' + (totalCount || items.length);
  }
}

function switchDukaTab(tabName) {
  dukaState.activeTab = tabName;
  ['skandha', 'ayatana', 'dhatu', 'sathya'].forEach(function(t) {
    var btn = document.getElementById('duka-tab-btn-' + t);
    var panel = document.getElementById('duka-panel-' + t);
    if (t === tabName) {
      if (btn) btn.className = 'tab-btn flex-1 min-w-[110px] px-3 py-3 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors border-b-2 border-saffron-600 text-saffron-700 dark:text-saffron-400 bg-saffron-500/10';
      if (panel) panel.classList.remove('hidden');
    } else {
      if (btn) btn.className = 'tab-btn flex-1 min-w-[110px] px-3 py-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border-b-2 border-transparent text-amber-800 dark:text-slate-400 hover:bg-amber-50 dark:hover:bg-slate-700';
      if (panel) panel.classList.add('hidden');
    }
  });
}

function backToGochhakaList() {
  dukaState.currentGochhaka = null;
  dukaState.currentDukaPair = null;
  dukaState.currentPada = null;
  showDukaView('duka-view-list');
  if (typeof updateBreadcrumbDuka === 'function') updateBreadcrumbDuka('list');
  window.scrollTo(0, 0);
}

function backToDukaList() {
  if (!dukaState.currentGochhaka) { backToGochhakaList(); return; }
  dukaState.currentDukaPair = null;
  dukaState.currentPada = null;
  showDukaView('duka-view-duka-list');
  if (typeof updateBreadcrumbDuka === 'function') updateBreadcrumbDuka('duka-list');
  window.scrollTo(0, 0);
}

function backToPadaPair() {
  if (!dukaState.currentDukaPair) { backToDukaList(); return; }
  dukaState.currentPada = null;
  showDukaView('duka-view-pada-pair');
  if (typeof updateBreadcrumbDuka === 'function') updateBreadcrumbDuka('pada-pair');
  window.scrollTo(0, 0);
}

// ============================================================
// BOOKMARKS
// ============================================================
function toggleDukaBookmark() {
  if (!dukaState.currentGochhaka || !dukaState.currentPada) return;
  var id = 'duka_' + dukaState.currentGochhaka.id + '_' + dukaState.currentPadaIndex;
  var existingIdx = dukaState.bookmarks.findIndex(function(b) { return b.id === id; });

  if (existingIdx > -1) {
    dukaState.bookmarks.splice(existingIdx, 1);
  } else {
    dukaState.bookmarks.push({
      id: id,
      gochhakaId: dukaState.currentGochhaka.id,
      gochhakaTitle: dukaState.currentGochhaka.title,
      padaIndex: dukaState.currentPadaIndex,
      padaName: dukaState.currentPada.name
    });
  }

  localStorage.setItem('duka_bookmarks', JSON.stringify(dukaState.bookmarks));
  updateDukaBookmarkBadge();
  updateDukaBookmarkButton();
}

function updateDukaBookmarkButton() {
  if (!dukaState.currentGochhaka || !dukaState.currentPada) return;
  var id = 'duka_' + dukaState.currentGochhaka.id + '_' + dukaState.currentPadaIndex;
  var icon = document.getElementById('duka-bookmark-icon');
  if (!icon) return;
  var isFav = dukaState.bookmarks.some(function(b) { return b.id === id; });
  icon.className = isFav ? 'fa-solid fa-bookmark text-saffron-500' : 'fa-regular fa-bookmark';
}

function updateDukaBookmarkBadge() {
  var badge = document.getElementById('duka-fav-badge');
  if (!badge) return;
  if (dukaState.bookmarks.length > 0) {
    badge.classList.remove('hidden');
    badge.innerText = dukaState.bookmarks.length;
  } else {
    badge.classList.add('hidden');
  }
}

// ============================================================
// OPEN DUKA MATIKA
// ============================================================
function openDukaMatika() {
  var section = document.getElementById('gochhaka-section');
  if (!section) return;
  section.classList.remove('hidden');
  renderGochhakaList();
  setTimeout(function() {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ============================================================
// SEARCH
// ============================================================
function searchDukaMatika(query) {
  mxDukaSync();
  if (!query || query.trim() === '') return [];
  var q = query.toLowerCase().trim();
  var results = [];

  dukaGochhakaData.forEach(function(gochhaka) {
    if (!gochhaka) return;

    if (gochhaka.title.toLowerCase().indexOf(q) > -1) {
      results.push({ type: 'gochhaka', gochhakaId: gochhaka.id, gochhakaTitle: gochhaka.title, matchText: gochhaka.title, matchType: 'ගොච්ඡකය' });
    }

    var allPadas = getGochhakaPadas(gochhaka);
    allPadas.forEach(function(pada, padaIdx) {
      if (!pada || !pada.name) return;

      var nameMatch = pada.name.toLowerCase().indexOf(q) > -1;
      var descMatch = pada.desc && pada.desc.toLowerCase().indexOf(q) > -1;
      var svarthaMatch = pada.svartha && pada.svartha.toLowerCase().indexOf(q) > -1;
      var padaArthaMatch = pada.padaArtha && pada.padaArtha.toLowerCase().indexOf(q) > -1;

      if (nameMatch || descMatch || svarthaMatch || padaArthaMatch) {
        var matchType = nameMatch ? 'පදය' : (descMatch ? 'විස්තරය' : (padaArthaMatch ? 'පදයේ අර්ථය' : 'ස්වරූපාර්ථය'));
        results.push({
          type: 'pada',
          gochhakaId: gochhaka.id,
          gochhakaTitle: gochhaka.title,
          padaIndex: padaIdx,
          padaName: pada.name,
          padaDesc: pada.desc || '',
          matchText: pada.name,
          matchType: matchType
        });
      }
    });
  });

  return results;
}

function renderDukaSearchResults(results) {
  var container = document.getElementById('gochhaka-list');
  if (!container) return;

  container.innerHTML = '';

  if (results.length === 0) {
    container.innerHTML = '<div class="text-center py-8 text-slate-500 text-sm"><i class="fa-solid fa-magnifying-glass text-2xl mb-2 opacity-30"></i><br>ගැලපෙන ප්‍රතිඵල හමු නොවීය.</div>';
    return;
  }

  var summary = document.createElement('div');
  summary.className = 'text-xs text-amber-800 dark:text-saffron-400 bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-slate-700 rounded-lg p-3 mb-3';
  summary.innerHTML = '<i class="fa-solid fa-circle-info"></i> <strong>' + results.length + '</strong> ප්‍රතිඵල හමු විය';
  container.appendChild(summary);

  results.forEach(function(result) {
    var card = document.createElement('div');
    card.className = 'mx-card bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all fade-in';

    if (result.type === 'pada') {
      card.onclick = function() {
        dukaState.currentGochhaka = dukaGochhakaData.find(function(g) { return g.id === result.gochhakaId; });
        showDukaView('duka-view-pada-detail');
        openPadaDetail(result.padaIndex);
      };

      card.innerHTML =
        '<div class="flex items-start gap-3">' +
          '<div class="w-9 h-9 rounded-full bg-saffron-500 text-maroon-950 font-bold text-xs flex items-center justify-center shrink-0"><i class="fa-solid fa-book"></i></div>' +
          '<div class="flex-1 min-w-0">' +
            '<div class="flex items-center gap-2 mb-1 flex-wrap">' +
              '<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-saffron-500/20 text-saffron-700 dark:text-saffron-300">' + result.matchType + '</span>' +
              '<span class="text-[10px] text-slate-500">' + result.gochhakaTitle + '</span>' +
            '</div>' +
            '<h4 class="font-bold text-sm text-maroon-900 dark:text-saffron-200 mb-1">' + result.padaName + '</h4>' +
            (result.padaDesc ? '<p class="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2">' + result.padaDesc + '</p>' : '') +
          '</div>' +
          '<i class="fa-solid fa-chevron-right text-slate-400 shrink-0"></i>' +
        '</div>';

    } else {
      card.onclick = function() { openGochhaka(result.gochhakaId); };

      card.innerHTML =
        '<div class="flex items-start gap-3">' +
          '<div class="w-9 h-9 rounded-full bg-maroon-700 text-saffron-200 font-bold text-xs flex items-center justify-center shrink-0">' + result.gochhakaId + '</div>' +
          '<div class="flex-1 min-w-0">' +
            '<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-maroon-500/20 text-maroon-700 dark:text-maroon-300 mb-1 inline-block">ගොච්ඡකය</span>' +
            '<h4 class="font-bold text-sm text-maroon-900 dark:text-saffron-200">' + result.matchText + '</h4>' +
          '</div>' +
          '<i class="fa-solid fa-chevron-right text-slate-400 shrink-0"></i>' +
        '</div>';
    }

    container.appendChild(card);
  });
}

function performDukaSearch(query) {
  var results = searchDukaMatika(query);
  renderDukaSearchResults(results);
}

function handleDukaSearch(query) {
  var clearBtn = document.getElementById('duka-search-clear');

  if (!query || query.trim() === '') {
    if (clearBtn) clearBtn.classList.add('hidden');
    renderGochhakaList();
    return;
  }

  if (clearBtn) clearBtn.classList.remove('hidden');

  if (typeof performDukaSearch === 'function') {
    performDukaSearch(query);
  } else {
    var results = searchDukaMatika(query);
    renderDukaSearchResults(results);
  }
}

function clearDukaSearch() {
  var searchInput = document.getElementById('duka-search');
  if (searchInput) searchInput.value = '';
  var clearBtn = document.getElementById('duka-search-clear');
  if (clearBtn) clearBtn.classList.add('hidden');
  renderGochhakaList();
}

// ============================================================
// BOOKMARKS VIEW
// ============================================================
function showDukaBookmarksView() {
  showDukaView('duka-view-bookmarks');
  if (typeof updateBreadcrumbDuka === 'function') updateBreadcrumbDuka('bookmarks');
  renderDukaBookmarks();
  window.scrollTo(0, 0);
}

function renderDukaBookmarks() {
  mxDukaSync();
  var container = document.getElementById('duka-bookmarks-container');
  if (!container) return;
  container.innerHTML = '';

  if (dukaState.bookmarks.length === 0) {
    container.innerHTML = '<div class="text-center py-12 text-slate-500 text-sm"><i class="fa-regular fa-bookmark text-4xl mb-3 opacity-30"></i><br>සුරැකි මාතිකා පද කිසිවක් නොමැත.</div>';
    return;
  }

  dukaState.bookmarks.forEach(function(b) {
    var gochhaka = dukaGochhakaData.find(function(g) { return g.id === b.gochhakaId; });
    if (!gochhaka) return;

    var card = document.createElement('div');
    card.className = 'mx-card bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 rounded-xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all flex items-center justify-between gap-2';

    card.onclick = function(e) {
      if (e.target.closest('button')) return;
      dukaState.currentGochhaka = gochhaka;
      showDukaView('duka-view-pada-detail');
      openPadaDetail(b.padaIndex);
    };

    card.innerHTML =
      '<div class="flex-1 min-w-0">' +
        '<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-saffron-500/20 text-saffron-700 dark:text-saffron-300 mb-1 inline-block">' + gochhaka.title + '</span>' +
        '<h4 class="font-bold text-sm text-maroon-900 dark:text-saffron-200 truncate">' + b.padaName + '</h4>' +
      '</div>' +
      '<button onclick="event.stopPropagation(); removeDukaBookmark(\'' + b.id + '\')" class="text-slate-400 hover:text-red-500 p-2 transition-colors shrink-0"><i class="fa-solid fa-trash-can text-sm"></i></button>';
    container.appendChild(card);
  });
}

function removeDukaBookmark(id) {
  dukaState.bookmarks = dukaState.bookmarks.filter(function(b) { return b.id !== id; });
  localStorage.setItem('duka_bookmarks', JSON.stringify(dukaState.bookmarks));
  updateDukaBookmarkBadge();
  renderDukaBookmarks();
}

// ============================================================
// BREADCRUMB UPDATE
// ============================================================
function updateBreadcrumbDuka(view) {
  var sep = document.getElementById('bc-sep-gochhaka');
  var gochhakaSpan = document.getElementById('bc-gochhaka');
  if (!sep || !gochhakaSpan) return;

  var text = '';

  if (view === 'duka-list' && dukaState.currentGochhaka) {
    text = dukaState.currentGochhaka.title;
  } else if (view === 'pada-pair' && dukaState.currentDukaPair) {
    text = dukaState.currentDukaPair.name || dukaState.currentGochhaka.title;
  } else if (view === 'pada-detail' && dukaState.currentPada) {
    text = dukaState.currentGochhaka.title + ' → ' + dukaState.currentPada.name;
  } else if (view === 'bookmarks') {
    text = 'සුරැකි මාතිකා';
  }

  if (text) {
    sep.classList.remove('hidden');
    gochhakaSpan.classList.remove('hidden');
    gochhakaSpan.innerText = text;
  } else {
    sep.classList.add('hidden');
    gochhakaSpan.classList.add('hidden');
  }
}

// ============================================================
// THEME TOGGLE
// ============================================================
function toggleDarkMode() {
  var html = document.documentElement;
  var icon = document.getElementById('theme-toggle-icon');
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    localStorage.setItem('abhidhamma_theme', 'light');
    if (icon) icon.className = 'fa-solid fa-moon text-lg';
  } else {
    html.classList.add('dark');
    localStorage.setItem('abhidhamma_theme', 'dark');
    if (icon) icon.className = 'fa-solid fa-sun text-lg';
  }
}

if (localStorage.getItem('abhidhamma_theme') === 'dark' ||
    (!localStorage.getItem('abhidhamma_theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.documentElement.classList.add('dark');
  var themeIcon = document.getElementById('theme-toggle-icon');
  if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-lg';
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  console.log('[Duka App] DOMContentLoaded fired');
  initDukaApp();
});