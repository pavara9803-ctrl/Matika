/* ============================================================
   අභිධර්ම මාතිකා - Application Logic (app.js)
   ============================================================ */

(function () {
  'use strict';

  // SERVICE WORKER ලියාපදිංචිය සහ යාවත්කාලීන දැනුම්දීම: assets/js/sw-update.js බලන්න

  // ============================================================
  // NAVIGATION
  // ============================================================
  var currentView = 'home';

  function initApp() {
    checkIfInstalled();
    console.log('[App] Initialized');
  }

  window.navigateTo = function (viewName) {
    currentView = viewName;
    var sections = document.querySelectorAll('#view-container > section');
    sections.forEach(function (sec) { sec.classList.add('hidden'); });
    var targetSec = document.getElementById('view-' + viewName);
    if (targetSec) targetSec.classList.remove('hidden');
    window.scrollTo(0, 0);
  };

  // ============================================================
  // MENU
  // ============================================================
  window.toggleMenu = function () {
    var menu = document.getElementById('custom-menu');
    if (menu) menu.classList.toggle('hidden');
  };

  document.addEventListener('click', function (event) {
    var menu = document.getElementById('custom-menu');
    if (!menu) return;
    var menuBtn = event.target.closest('button[onclick="toggleMenu()"]');
    if (!menu.contains(event.target) && !menuBtn && !menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
    }
  });

  // ============================================================
  // RATE APP
  // ============================================================
  // Play Store හි යෙදුමේ package id (.well-known/assetlinks.json හි package_name සමඟ සමාන විය යුතුයි)
  var APP_PACKAGE_NAME = 'app.vercel.matika_snowy.twa';

  // ඇප් එකේ ප්‍රසිද්ධ වෙබ් ලිපිනය — බෙදාගැනීමේදී මෙය යැවිය යුතුයි.
  // (Android ඇප් එකේදී location.href = appassets.androidplatform.net/…,
  //  Windows ඇප් එකේදී tauri.localhost/… වන බැවින් ඒවා බෙදාගැනීම නිෂ්ඵලයි)
  var SITE_URL = 'https://matika-snowy.vercel.app/';

  // Android ඇප් එකේ bridge එක (තිබේ නම්)
  function nativeBridge() {
    try {
      var n = window.MatikaNative;
      return (n && typeof n === 'object') ? n : null;
    } catch (e) { return null; }
  }

  function publicUrl() {
    try {
      var h = location.hostname || '';
      if (/^https?:$/i.test(location.protocol) &&
          h && h.indexOf('androidplatform') < 0 && h.indexOf('tauri') < 0 &&
          h !== 'localhost' && h !== '127.0.0.1') {
        return location.href;
      }
    } catch (e) {}
    return SITE_URL;
  }

  // "මෙම යෙදුමට තරු යොදන්න" — කාඩ්පත (rate-card.js) පූරණය කර පෙන්වයි; අසාර්ථක නම් කෙලින්ම Play Store
  function openRateCard() {
    if (window.MX_RATE) { window.MX_RATE.open(); return; }
    var sc = document.createElement('script');
    sc.src = 'assets/js/rate-card.js';
    sc.onload = function () { if (window.MX_RATE) window.MX_RATE.open(); else rateThisApp(); };
    sc.onerror = rateThisApp;
    document.head.appendChild(sc);
  }

  function rateThisApp() {
    var playStoreUrl = 'https://play.google.com/store/apps/details?id=' + APP_PACKAGE_NAME;
    // Android ඇප් එක තුළ: Play Store ඇප් එක කෙලින්ම විවෘත කරයි
    var n = nativeBridge();
    if (n && typeof n.openPlayStore === 'function') {
      try { n.openPlayStore(); return; } catch (e) {}
    }
    try {
      if (/android/i.test(navigator.userAgent)) {
        // Android: intent:// ලින්ක් එක Play Store ඇප් එක (com.android.vending) කෙලින්ම විවෘත කරයි.
        // එය විවෘත කළ නොහැකි නම්, Android විසින්ම S.browser_fallback_url (Play Store වෙබ් පිටුව) විවෘත කරයි.
        // (පෙර වෙනස: market:// + setTimeout fallback නිසා, TWA තුළදී Play Store ඇප් එක ඇරෙන්නේ නැතිව
        //  Chrome වෙබ් පිටුව පමණක් ඇරී තරු යොදන තැන නොපෙනී තිබුණි.)
        window.location.href =
          'intent://details?id=' + APP_PACKAGE_NAME +
          '#Intent;scheme=market;package=com.android.vending;' +
          'S.browser_fallback_url=' + encodeURIComponent(playStoreUrl) + ';end';
      } else {
        window.open(playStoreUrl, '_blank', 'noopener');
      }
    } catch (e) {
      window.open(playStoreUrl, '_blank', 'noopener');
    }
  }

  // ============================================================
  // SHARE APP
  // ============================================================
  // බෙදාගන්නා පණිවිඩය: කෙටි හැඳින්වීම + Play Store ලින්ක් + වෙබ් ලින්ක්
  function shareMessage(webUrl) {
    return '🪷 අභිධර්ම මාතිකා අධ්‍යයනය 🪷\n\n' +
      'අභිධර්ම පිටකයේ මූලය වූ අභිධර්මාතිකාව පහසුවෙන් අධ්‍යයනය කරන්න.\n' +
      ' *සබ්බත්ථික,\n' +
      ' *තික මාතිකා 22,\n' +
      ' *දුක මාතිකා 100 සහ\n' +
      ' *සුත්තන්ත මාතිකා 42 යන මාතිකා ධර්මයන් හි සෑම පදයක්ම — ස්වරූපාර්ථ, ස්කන්ධ, ආයතන, ධාතු සහ සත්‍ය විභාගය සමග — පියවරෙන් පියවර අධ්‍යයනය කළ හැක. ' +
      'සිත්, චෛතසික, රූප සහ නිර්වාණය හා ඒවායේ වර්ගීකරණය සමග පරමාර්ථ ධර්මයන් පිළිබඳ මූලික විස්තර ද ඇතුළත් වේ.\n\n' +
      '📲 Android (Play Store):\nhttps://play.google.com/store/apps/details?id=' + APP_PACKAGE_NAME + '\n\n' +
      '💻 Windows (Microsoft Store):\nhttps://apps.microsoft.com/detail/9NK4S2316VW2\n\n' +
      '🌐 වෙබ් අඩවිය:\n' + webUrl + '\n\n🪷 "සබ්බදානං ධම්මදානං ජිනාති" 🙏🙏🙏';
  }

  // ඇප් අයිකනය බෙදාගැනීමට කලින්ම සූදානම් කරයි (click එකේදී fetch කළහොත් share අවසරය නැති විය හැක)
  var shareIconFile = null;
  function prepareShareIcon() {
    try {
      if (shareIconFile || !navigator.canShare || !window.fetch || typeof File !== 'function') return;
      fetch('assets/icons/share-icon.jpg').then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
        if (!b) return;
        var f = new File([b], 'matika.jpg', { type: 'image/jpeg' });
        if (navigator.canShare({ files: [f] })) shareIconFile = f;
      }).catch(function () {});
    } catch (e) {}
  }
  if (document.readyState === 'complete') setTimeout(prepareShareIcon, 1500);
  else window.addEventListener('load', function () { setTimeout(prepareShareIcon, 1500); });

  function shareThisApp() {
    var url = publicUrl();
    var shareData = { title: 'අභිධර්ම මාතිකා අධ්‍යයනය', text: shareMessage(url) };
    // Android ඇප් එක තුළ navigator.share නැත — native share sheet එක (අයිකනය සමග) භාවිත කරයි
    var n = nativeBridge();
    if (n && typeof n.shareApp === 'function') {
      try { n.shareApp(shareData.text); return; } catch (e) {}
    }
    if (navigator.share) {
      var withIcon = shareIconFile ? { title: shareData.title, text: shareData.text, files: [shareIconFile] } : shareData;
      navigator.share(withIcon).catch(function (err) {
        if (err.name === 'AbortError') return;
        if (withIcon !== shareData) navigator.share(shareData).catch(function (e2) { if (e2.name !== 'AbortError') fallbackShare(shareData); });
        else fallbackShare(shareData);
      });
    } else {
      fallbackShare(shareData);
    }
  }

  function fallbackShare(shareData) {
    var text = shareData.text;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showShareToast('✅ Link එක copy කරන ලදී!', 'success');
      }).catch(function () { showManualShareDialog(text); });
    } else {
      showManualShareDialog(text);
    }
  }

  function showManualShareDialog(text) {
    var modal = document.createElement('div');
    modal.id = 'share-modal';
    modal.className = 'fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4';
    modal.innerHTML =
      '<div class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl p-5 shadow-2xl space-y-4">' +
        '<textarea readonly rows="6" id="share-text-area" class="w-full p-3 rounded-lg border text-xs">' + text + '</textarea>' +
        '<button onclick="closeShareModal()" class="px-4 py-2 bg-slate-200 rounded-lg text-xs">වසන්න</button>' +
      '</div>';
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    if (window.MxBack) window.MxBack.add(window.closeShareModal);   // Back බොත්තමෙන් වැසීමට
  }

  window.closeShareModal = function () {
    var modal = document.getElementById('share-modal');
    if (modal) modal.remove();
    document.body.style.overflow = '';
    if (window.MxBack) window.MxBack.remove(window.closeShareModal);
  };

  function showShareToast(message, type) {
    type = type || 'info';
    var colors = { 'success': 'bg-green-500', 'error': 'bg-red-500', 'info': 'bg-blue-500' };
    var toast = document.createElement('div');
    toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 z-[110] ' +
                      (colors[type] || colors.info) +
                      ' text-white px-5 py-3 rounded-xl shadow-2xl text-sm font-bold';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 300);
    }, 3000);
  }

  // ============================================================
  // PWA INSTALL
  // ============================================================
  var deferredInstallPrompt = null;
  var isAppInstalled = false;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    console.log('[App] Install prompt available');
    showInstallButton();
  });

  function showInstallButton() {
    if (isAppInstalled) return;
    if (isStandalone()) return;
    if (isFromPlayStore()) return;
    var btn = document.getElementById('install-btn');
    if (btn) btn.classList.remove('hidden');
    var menuBtn = document.getElementById('menu-install-btn');
    if (menuBtn) menuBtn.classList.remove('hidden');
  }

  function hideInstallButton() {
    var btn = document.getElementById('install-btn');
    if (btn) btn.classList.add('hidden');
    var menuBtn = document.getElementById('menu-install-btn');
    if (menuBtn) menuBtn.classList.add('hidden');
  }

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.navigator.standalone === true ||
           document.referrer.includes('android-app://');
  }

  function isFromPlayStore() {
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('utm_source') === 'playstore' || urlParams.get('ref') === 'playstore') return true;
    if (localStorage.getItem('abhidhamma_installed') === 'true') return true;
    if (document.referrer &&
        (document.referrer.includes('play.google.com') ||
         document.referrer.includes('market://'))) return true;
    return false;
  }

  window.installApp = function () {
    if (!deferredInstallPrompt) {
      showInstallInstructions();
      return;
    }
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(function (choiceResult) {
      if (choiceResult.outcome === 'accepted') {
        isAppInstalled = true;
        localStorage.setItem('abhidhamma_installed', 'true');
        hideInstallButton();
        showShareToast('✅ යෙදුම සාර්ථකව install කරන ලදී!', 'success');
      }
      deferredInstallPrompt = null;
    });
  };

  function showInstallInstructions() {
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    var isAndroid = /android/i.test(navigator.userAgent);
    var message = '';
    if (isIOS) {
      message = '📱 iOS උපාංගයේ install කිරීමට:\n\n1. Safari browser එකේ පහළ ඇති Share බොත්තම ඔබන්න\n2. "Add to Home Screen" තෝරන්න\n3. "Add" ඔබන්න';
    } else if (isAndroid) {
      message = '📱 Android උපාංගයේ install කිරීමට:\n\n1. Chrome browser එකේ ඉහළ දකුණේ ඇති ⋮ මෙනුව ඔබන්න\n2. "Install app" හෝ "Add to Home screen" තෝරන්න\n3. "Install" ඔබන්න';
    } else {
      message = '💻 Desktop එකේ install කිරීමට:\n\n1. Browser එකේ address bar එකේ ඇති install icon එක ඔබන්න\n2. හෝ browser මෙනුවෙන් "Install" තෝරන්න';
    }
    alert(message);
  }

  window.addEventListener('appinstalled', function () {
    isAppInstalled = true;
    localStorage.setItem('abhidhamma_installed', 'true');
    hideInstallButton();
    deferredInstallPrompt = null;
    var menu = document.getElementById('custom-menu');
    if (menu) menu.classList.add('hidden');
  });

  function checkIfInstalled() {
    if (isStandalone() || isFromPlayStore() || localStorage.getItem('abhidhamma_installed') === 'true') {
      isAppInstalled = true;
      hideInstallButton();
      return true;
    }
    return false;
  }

  window.matchMedia('(display-mode: standalone)').addEventListener('change', function (e) {
    if (e.matches) {
      isAppInstalled = true;
      hideInstallButton();
    }
  });

  // ============================================================
  // MENU ACTIONS
  // ============================================================
  window.menuAction = function (action) {
    var menu = document.getElementById('custom-menu');
    if (menu) menu.classList.add('hidden');
    switch (action) {
      case 'install': window.installApp(); break;
      case 'rate': openRateCard(); break;
      case 'share': shareThisApp(); break;
      case 'about': window.location.href = 'about.html'; break;
      case 'help': window.location.href = 'help.html'; break;
      case 'video': window.location.href = 'help.html#video'; break;
      case 'updates': window.location.href = 'updates.html'; break;
      case 'feedback':
        if (typeof window.openFeedbackModal === 'function') {
          window.openFeedbackModal();
        } else {
          alert('Feedback module loading...');
        }
        break;
    }
  };

  // ?feedback=1 — වෙනත් පිටුවකින් (උදා: updates.html) කෙලින්ම අදහස් පෝරමය විවෘත කිරීමට
  window.addEventListener('load', function () {
    try {
      if (new URLSearchParams(location.search).get('feedback') === '1') {
        setTimeout(function () { if (typeof window.openFeedbackModal === 'function') window.openFeedbackModal(); }, 400);
      }
    } catch (e) {}
  });

  // ============================================================
  // THEME TOGGLE
  // ============================================================
  window.toggleDarkMode = function () {
    var html = document.documentElement;
    var icon = document.getElementById('theme-toggle-icon');
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      localStorage.setItem('abhidhamma_theme', 'light');
      if (icon) icon.className = 'fa-solid fa-moon text-indigo-500 text-lg w-5';
    } else {
      html.classList.add('dark');
      localStorage.setItem('abhidhamma_theme', 'dark');
      if (icon) icon.className = 'fa-solid fa-sun text-amber-500 text-lg w-5';
    }
  };

  if (localStorage.getItem('abhidhamma_theme') === 'dark' ||
      (!localStorage.getItem('abhidhamma_theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    var themeIcon = document.getElementById('theme-toggle-icon');
    if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-amber-500 text-lg w-5';
  }

  // ============================================================
  // INITIALIZE
  // ============================================================
  window.addEventListener('DOMContentLoaded', initApp);

})();