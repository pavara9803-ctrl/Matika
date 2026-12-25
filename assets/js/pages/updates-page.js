// updates.html — නිවැරදි කළ කරුණු පිටුව
(function () {
  'use strict';
  var UI = {
    kicker: { si: 'යාවත්කාලීන සටහන්', en: 'Update notes', my: 'အပ်ဒိတ်မှတ်စုများ', zh: '更新说明', 'zh-Hant': '更新說明' },
    title: { si: 'නිවැරදි කළ කරුණු', en: 'Corrected points', my: 'ပြင်ဆင်ထားသော အချက်များ', zh: '已更正的内容', 'zh-Hant': '已更正的內容' },
    lead: {
      si: 'මෘදුකාංගයේ තොරතුරු නිවැරදි කරන සෑම අවස්ථාවකම, වෙනස් කළේ කුමක් දැයි මෙහි සටහන් වේ. අදාළ පදයට සෘජුව ම යාමට “පිටුවේ බලන්න” ඔබන්න.',
      en: 'Whenever information in the app is corrected, what changed is recorded here. Tap “View in page” to jump straight to the term.',
      my: 'အက်ပ်ထဲရှိ အချက်အလက်များကို ပြင်ဆင်တိုင်း ဘာပြောင်းလဲသည်ကို ဤနေရာတွင် မှတ်တမ်းတင်ထားသည်။ သက်ဆိုင်ရာ ပုဒ်သို့ တိုက်ရိုက်သွားရန် “စာမျက်နှာတွင်ကြည့်ရန်” ကို နှိပ်ပါ။',
      zh: '应用内的信息每次更正，都会在此记录改动内容。点击“在页面中查看”可直接跳到相应条目。',
      'zh-Hant': '應用內的資訊每次更正，都會在此記錄改動內容。點擊「在頁面中查看」可直接跳到相應條目。'
    },
    all: { si: 'සියල්ල', en: 'All', my: 'အားလုံး', zh: '全部', 'zh-Hant': '全部' },
    tika: { si: 'තික මාතිකා', en: 'Tika Matika', my: 'တိကမာတိကာ', zh: '三法母论', 'zh-Hant': '三法母論' },
    duka: { si: 'දුක මාතිකා', en: 'Duka Matika', my: 'ဒုကမာတိကာ', zh: '二法母论', 'zh-Hant': '二法母論' },
    suttanta: { si: 'සුත්තන්ත මාතිකා', en: 'Suttanta Matika', my: 'သုတ္တန်မာတိကာ', zh: '经藏母论', 'zh-Hant': '經藏母論' },
    sabbattika: { si: 'සබ්බත්ථික', en: 'Sabbatthika', my: 'သဗ္ဗတ္ထိက', zh: 'Sabbatthika', 'zh-Hant': 'Sabbatthika' },
    paramattha: { si: 'පරමාර්ථ', en: 'Paramattha', my: 'ပရမတ္ထ', zh: '胜义法', 'zh-Hant': '勝義法' },
    before: { si: 'පෙර', en: 'Before', my: 'ယခင်', zh: '更正前', 'zh-Hant': '更正前' },
    after: { si: 'දැන්', en: 'Now', my: 'ယခု', zh: '更正后', 'zh-Hant': '更正後' },
    go: { si: 'පිටුවේ බලන්න', en: 'View in page', my: 'စာမျက်နှာတွင်ကြည့်ရန်', zh: '在页面中查看', 'zh-Hant': '在頁面中查看' },
    isNew: { si: 'අලුත්', en: 'New', my: 'အသစ်', zh: '新', 'zh-Hant': '新' },
    items: { si: 'නිවැරදි කිරීම්', en: 'corrections', my: 'ပြင်ဆင်ချက်', zh: '项更正', 'zh-Hant': '項更正' },
    reportH: { si: 'දෝෂයක් දුටුවේ ද?', en: 'Found an error?', my: 'အမှားတစ်ခု တွေ့ပါသလား။', zh: '发现错误了吗？', 'zh-Hant': '發現錯誤了嗎？' },
    reportT: {
      si: 'ධර්ම කරුණක හෝ පරිවර්තනයක වැරදීමක් ඔබට පෙනේ නම් අපට දන්වන්න. එය පරීක්ෂා කර බලා, නිවැරදි කළ යුතු නම් සකස් කර මෙම පිටුවේ සටහන් කරන්නෙමු.',
      en: 'If you notice a mistake in a point of Dhamma or in a translation, please let us know. We will check it and, if it needs correcting, fix it and record it on this page.',
      my: 'ဓမ္မအချက်တစ်ခု သို့မဟုတ် ဘာသာပြန်ချက်တစ်ခုတွင် အမှားတွေ့ပါက ကျွန်ုပ်တို့ကို အကြောင်းကြားပါ။ စစ်ဆေးပြီး ပြင်ရန်လိုပါက ပြင်ဆင်၍ ဤစာမျက်နှာတွင် မှတ်တမ်းတင်ပါမည်။',
      zh: '如果您发现法义内容或译文有误，请告知我们。我们会核实，如需更正，将予以修改并记录在此页面。',
      'zh-Hant': '如果您發現法義內容或譯文有誤，請告知我們。我們會核實，如需更正，將予以修改並記錄在此頁面。'
    },
    reportB: { si: 'දෝෂයක් දන්වන්න', en: 'Report an error', my: 'အမှားကို အကြောင်းကြားရန်', zh: '报告错误', 'zh-Hant': '回報錯誤' },
    tabFix: { si: 'නිවැරදි කළ කරුණු', en: 'Corrections', my: 'ပြင်ဆင်ချက်များ', zh: '更正', 'zh-Hant': '更正' },
    tabAdd: { si: 'අලුතින් එක් කළ කරුණු', en: 'Newly added points', my: 'အသစ်ထည့်သွင်းထားသော အချက်များ', zh: '新增内容', 'zh-Hant': '新增內容' },
    leadAdd: {
      si: 'මූලාශ්‍රයට අනුව මෘදුකාංගයට අලුතින් එක් කළ පාළි පාඨ, අර්ථ විවරණ සහ සටහන් මෙහි දැක්වේ. අදාළ පදයට සෘජුව ම යාමට “පිටුවේ බලන්න” ඔබන්න.',
      en: 'Pāli texts, explanations and notes newly added to the app from the source are listed here. Tap “View in page” to jump straight to the term.',
      my: 'မူရင်းအတိုင်း အက်ပ်ထဲသို့ အသစ်ထည့်သွင်းထားသော ပါဠိစာသား၊ အနက်ဖွင့်ချက်နှင့် မှတ်ချက်များကို ဤနေရာတွင် ဖော်ပြထားသည်။ “စာမျက်နှာတွင်ကြည့်ရန်” ကို နှိပ်၍ သက်ဆိုင်ရာပုဒ်သို့ တိုက်ရိုက်သွားပါ။',
      zh: '此处列出依原典新增到应用中的巴利文句、释义与说明。点击“在页面中查看”可直接跳到相应条目。',
      'zh-Hant': '此處列出依原典新增到應用中的巴利文句、釋義與說明。點擊「在頁面中查看」可直接跳到相應條目。'
    },
    added: { si: 'එක් කළ පාඨය', en: 'Added text', my: 'ထည့်သွင်းသော စာသား', zh: '新增文句', 'zh-Hant': '新增文句' },
    itemsAdd: { si: 'එක් කිරීම්', en: 'additions', my: 'ထည့်သွင်းချက်', zh: '项新增', 'zh-Hant': '項新增' },
    emptyAdd: { si: 'තව ම අලුතින් එක් කළ කරුණු සටහන් කර නොමැත.', en: 'No additions recorded yet.', my: 'ထည့်သွင်းချက် မှတ်တမ်း မရှိသေးပါ။', zh: '尚无新增记录。', 'zh-Hant': '尚無新增記錄。' },
    empty: { si: 'තව ම නිවැරදි කළ කරුණු සටහන් කර නොමැත.', en: 'No corrections recorded yet.', my: 'ပြင်ဆင်ချက် မှတ်တမ်း မရှိသေးပါ။', zh: '尚无更正记录。', 'zh-Hant': '尚無更正記錄。' }
  };
  var filter = 'all';
  var tab = /(^|[?&])tab=add(&|$)/.test(location.search) ? 'add' : 'fix';
  var autoTab = !/(^|[?&])tab=/.test(location.search);
  function isAdd(it) { return it.type === 'add'; }
  function inTab(it) { return tab === 'add' ? isAdd(it) : !isAdd(it); }
  var newIds = {};

  function lang() { return (window.MX_I18N && window.MX_I18N.lang && window.MX_I18N.lang()) || 'si'; }
  function L(o) { if (!o) return ''; if (typeof o === 'string') return o; var l = lang(); return o[l] || o.en || o.si || ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtDate(d) {
    try {
      var l = lang(), loc = { si: 'si-LK', en: 'en-GB', my: 'my-MM', zh: 'zh-CN', 'zh-Hant': 'zh-TW' }[l] || 'en-GB';
      var p = d.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).toLocaleDateString(loc, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
    } catch (e) { return d; }
  }
  function fixLink(u) { return /^https?:/.test(u) ? u : window.MX_UPDATES.root() + u; }

  function render() {
    var data = window.MX_UPDATES.list();
    // fix සටහන් නොමැතිව එක් කිරීම් පමණක් ඇති විට, එක් කිරීම් ටැබය පෙරනිමියෙන් විවෘත කරන්න
    if (autoTab && data && data.length) {
      autoTab = false;
      var hasFix = false, hasAdd = false;
      data.forEach(function (r) { (r.items || []).forEach(function (it) { if (it.type === 'add') hasAdd = true; else hasFix = true; }); });
      if (hasAdd && !hasFix) tab = 'add';
    }
    var set = function (id, k) { var e = document.getElementById(id); if (e) e.textContent = L(UI[k]); };
    set('up-kicker', 'kicker'); set('up-title', tab === 'add' ? 'tabAdd' : 'title'); set('up-lead', tab === 'add' ? 'leadAdd' : 'lead');
    document.title = L(tab === 'add' ? UI.tabAdd : UI.title) + ' - මාතිකා';

    var nFix = 0, nAdd = 0;
    data.forEach(function (r) { (r.items || []).forEach(function (it) { if (isAdd(it)) nAdd++; else nFix++; }); });
    var te = document.getElementById('up-tabs');
    if (te) te.innerHTML =
      '<button type="button" role="tab" data-t="fix" aria-selected="' + (tab === 'fix') + '"><i class="fa-solid fa-pen-to-square" aria-hidden="true"></i>' + esc(L(UI.tabFix)) + '<span class="up-tab__n">' + nFix + '</span></button>' +
      '<button type="button" role="tab" data-t="add" aria-selected="' + (tab === 'add') + '"><i class="fa-solid fa-circle-plus" aria-hidden="true"></i>' + esc(L(UI.tabAdd)) + '<span class="up-tab__n">' + nAdd + '</span></button>';

    var areas = [];
    data.forEach(function (r) { (r.items || []).forEach(function (it) { if (!inTab(it)) return; (it.areas || []).forEach(function (a) { if (areas.indexOf(a) < 0) areas.push(a); }); }); });
    var fh = '';
    if (areas.length > 1) {
      fh = '<button type="button" class="ca-chip" data-f="all" aria-pressed="' + (filter === 'all') + '">' + esc(L(UI.all)) + '</button>';
      areas.forEach(function (a) { fh += '<button type="button" class="ca-chip" data-f="' + esc(a) + '" aria-pressed="' + (filter === a) + '">' + esc(L(UI[a]) || a) + '</button>'; });
    }
    var fe = document.getElementById('up-filters');
    fe.innerHTML = fh;
    if (filter !== 'all' && areas.indexOf(filter) < 0) filter = 'all';

    var out = '<aside class="up-report" data-no-i18n><h2>' + esc(L(UI.reportH)) + '</h2><p>' + esc(L(UI.reportT)) +
      '</p><a class="up-report__b" href="' + esc(window.MX_UPDATES.root()) + 'index.html?feedback=1"><i class="fa-solid fa-comment-dots" aria-hidden="true"></i> ' + esc(L(UI.reportB)) + '</a></aside>';
    data.forEach(function (r) {
      var its = (r.items || []).filter(function (it) { return inTab(it) && (filter === 'all' || (it.areas || []).indexOf(filter) >= 0); });
      if (!its.length) return;
      out += '<section class="up-rel"><div class="up-rel__h"><h2>' + esc(L(r.title)) + '</h2>' +
        (newIds[r.id] ? '<span class="up-new">' + esc(L(UI.isNew)) + '</span>' : '') +
        '<span class="up-rel__d">' + esc(fmtDate(r.date)) + ' · ' + its.length + ' ' + esc(L(tab === 'add' ? UI.itemsAdd : UI.items)) + '</span></div>';
      its.forEach(function (it) {
        var wh = (it.where || []).map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>');
        out += '<article id="u-' + esc(r.id) + '-' + r.items.indexOf(it) + '" class="up-item' + (isAdd(it) ? ' up-item--add' : '') + '">' + (wh ? '<p class="up-where">' + wh + '</p>' : '') +
          '<p class="up-what" data-no-i18n>' + esc(L(it.what)) + '</p>';
        if (it.before || it.after) {
          out += '<div class="up-cmp" data-no-i18n>' +
            (it.before ? '<p class="up-q up-q--b"><b>' + esc(L(UI.before)) + '</b>' + esc(it.before) + '</p>' : '') +
            (it.after ? '<p class="up-q up-q--a"><b>' + esc(L(isAdd(it) ? UI.added : UI.after)) + '</b>' + esc(it.after) + '</p>' : '') + '</div>';
        }
        if (it.link) out += '<a class="up-go" href="' + esc(fixLink(it.link)) + '" data-no-i18n><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>' + esc(L(UI.go)) + '</a>';
        out += '</article>';
      });
      out += '</section>';
    });
    document.getElementById('up-list').innerHTML = out || '<p class="up-empty" data-no-i18n>' + esc(L(tab === 'add' ? UI.emptyAdd : UI.empty)) + '</p>';
  }

  function init() {
    window.MX_UPDATES.ready(function () {
      window.MX_UPDATES.unseenReleases().forEach(function (r) { newIds[r.id] = true; });   // "අලුත්" ලකුණ සඳහා (බැලූ බව සටහන් කිරීමට පෙර)
      window.MX_UPDATES.markSeen();
      render();
      // සෙවුමෙන් ආ සබැඳිය: #u-<සටහන>-<අංකය> → ඒ කරුණ වෙත
      var t = /^#u-/.test(location.hash) && document.getElementById(location.hash.slice(1));
      if (t) { t.style.scrollMarginTop = '90px'; t.scrollIntoView({ block: 'start' }); }
    });
    var te = document.getElementById('up-tabs');
    if (te) te.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-t]'); if (!b) return;
      var t = b.getAttribute('data-t'); if (t === tab) return;
      tab = t; filter = 'all';
      try { history.replaceState(null, '', location.pathname + (tab === 'add' ? '?tab=add' : '')); } catch (x) {}
      render();
    });
    document.getElementById('up-filters').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return;
      filter = b.getAttribute('data-f'); render();
    });
    if (window.MX_I18N && window.MX_I18N.onChange) window.MX_I18N.onChange(render);
    document.addEventListener('mx-lang-change', render);
  }
  function boot() { if (window.MX_UPDATES) init(); else setTimeout(boot, 30); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
