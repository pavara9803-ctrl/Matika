// ============================================================
// sw.js - Service Worker for Offline Support
// Version: 27.0.0 (නව අනුවාදයකදී වෙනස් නොවූ ගොනු පැරණි cache එකෙන් පිටපත් කරයි — බාගන්නේ වෙනස් වූ ගොනු පමණි; LATER බාගැනීම සෙමින්)
// Version: 26.0.0 (html/js/css: cache එකෙන් වහාම, පසුබිමේ යාවත්කාලීන — ක්ෂණික පිටු මාරුව)
// Version: 25.0.0 (core/later precache; install අසාර්ථක වුවහොත් අඩක් cache වූ අනුවාදයක් නොපවතී; clear-cache පසු ස්වයං-අලුත්වැඩියාව)
// Version: 24.0.0 (html/js/css/json: network-first නමුත් තත්පර 1.5-2ක් තුළ පිළිතුරු නොලැබුණහොත් cache එක වහාම පෙන්වයි —
//   දත්ත අවසන් / සංඥාව දුර්වල විට ඇප් එක පමාවීම නැති කිරීමට; නව අනුවාදය සක්‍රිය වන්නේ පරිශීලකයා යාවත්කාලීන කිරීමට එබූ විට පමණි)
// ============================================================

// precache-manifest.js (generate-precache.js මගින් සාදයි) - සියලු ගොනු ස්වයංක්‍රීයව ඇතුළත් කරයි
try { importScripts('./precache-manifest.js'); } catch (e) { console.warn('[SW] precache-manifest.js not found - using static list only'); }
const CACHE_NAME = 'abhidhamma-matika-' + (self.PRECACHE_VERSION || 'v28.0.0');
const OFFLINE_URL = './index.html';

// ============================================================
// යෙදුමට අවශ්‍ය සියලුම ස්ථිතික ගොනු
// ============================================================
const ASSETS_TO_CACHE = [
  // ප්‍රධාන ගොනු — අනෙක් සියලු ගොනු precache-manifest.js (tools/generate-precache.js) මගින් ස්වයංක්‍රීයව එක් වේ
  './',
  './index.html',
  './about.html',
  './privacy.html',
  './manifest.json',
  './assets/css/matika-ui.css',
  './assets/js/matika-ui.js',
  './assets/js/matika-theme.js',
  './assets/js/app.js',
  './assets/css/tailwind-built.css',
];

// CORE: offline ක්‍රියාවට අත්‍යවශ්‍ය ගොනු — install විට සියල්ලම cache විය යුතුයි (එසේ නොවුණහොත් install අසාර්ථක වී පසුව නැවත උත්සාහ කරයි;
//       එබැවින් අඩක් cache වූ "කැඩුණු" අනුවාදයක් කිසිදා ක්‍රියාත්මක නොවේ).
// LATER: භාෂා (i18n) ගොනු, අමතර අයිකන — පිටුව විවෘත වී ටික වෙලාවකින් පසුබිමේ බාගැනේ (අසාර්ථක වුවද ප්‍රශ්නයක් නැත).
const CORE_ASSETS = Array.from(new Set(ASSETS_TO_CACHE.concat(self.PRECACHE_CORE || self.PRECACHE_URLS || [])));
const LATER_ASSETS = (self.PRECACHE_LATER || []).filter((u) => CORE_ASSETS.indexOf(u) === -1);

// ============================================================
// CDN සම්පත් (අසාර්ථක වුවද යෙදුම ක්‍රියාත්මක වේ)
// ============================================================
const CDN_ASSETS = [
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Noto+Serif+Sinhala:wght@400;600;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;600;700&display=swap',
];

// ============================================================
// වෙනස් නොවූ ගොනු පැරණි cache එකෙන් පිටපත් කිරීම
// ============================================================
// පෙර සෑම නව අනුවාදයකදීම ගොනු 280+ (MB 45ක් පමණ) network එකෙන් නැවත බාගත් නිසා, ඔන්ලයින් විට
// ටික වේලාවක් පිටු / බොත්තම් මාරුව හිර විය. දැන් precache-manifest.js හි PRECACHE_HASH (SHA-256)
// සමඟ ගැළපෙන පැරණි පිටපතක් ඇත්නම් එය පිටපත් කරයි; බාගන්නේ වෙනස් වූ ගොනු පමණි.
const FILE_HASH = self.PRECACHE_HASH || {};
let oldCachesP = null;
function oldCaches() {
  if (!oldCachesP) oldCachesP = caches.keys().then((names) => Promise.all(
    names.filter((n) => n !== CACHE_NAME && n.indexOf('abhidhamma-matika-') === 0).reverse().map((n) => caches.open(n))));
  return oldCachesP;
}
async function sha16(buf) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
  let h = '';
  for (let i = 0; i < 8; i++) h += d[i].toString(16).padStart(2, '0');
  return h;
}
async function copyFromOld(cache, url) {
  const want = FILE_HASH[url] || (url === './' ? FILE_HASH['./index.html'] : undefined);
  if (!want || !self.crypto || !crypto.subtle) return false;
  try {
    for (const c of await oldCaches()) {
      const r = await c.match(url);
      if (!r || !r.ok) continue;
      const buf = await r.arrayBuffer();
      if (await sha16(buf) !== want) continue;
      await cache.put(url, new Response(buf, { status: r.status, statusText: r.statusText, headers: r.headers }));
      return true;
    }
  } catch (e) {}
  return false;
}

// ============================================================
// 1. INSTALL EVENT
// ============================================================
// එක් ගොනුවක් cache කරයි. network දෝෂයක් → throw (install අසාර්ථක). 404 → ගොනුව මඟ හැර ඉදිරියට.
async function putOne(cache, url) {
  if (await copyFromOld(cache, url)) return;   // වෙනස් නොවූ ගොනුවක් — network එක අවශ්‍ය නැත
  const res = await fetch(new Request(url, { cache: 'reload' }));
  if (res.ok) { await cache.put(url, res); return; }
  if (res.status === 404) { console.warn('[SW] Missing (404), skipped:', url); return; }
  throw new Error('HTTP ' + res.status + ' for ' + url);
}

// cache එකේ නැති CORE ගොනු පමණක් නැවත ගෙන එයි (clear cache / storage evict වූ පසු ස්වයං-අලුත්වැඩියාව)
async function ensureCore() {
  const cache = await caches.open(CACHE_NAME);
  const have = new Set((await cache.keys()).map((r) => new URL(r.url).href));
  const missing = CORE_ASSETS.filter((u) => !have.has(new URL(u, self.location.href).href));
  for (let i = 0; i < missing.length; i += 6) {
    await Promise.all(missing.slice(i, i + 6).map((u) => putOne(cache, u)));
  }
  return missing.length;
}

// CDN CSS (Font Awesome, Google Fonts) සහ ඒවායේ font ගොනු — අසාර්ථක වුවද ඇප් එක ක්‍රියා කරයි
async function cacheCdn(cache) {
  await Promise.allSettled(CDN_ASSETS.map(async (cssUrl) => {
    const res = await fetch(cssUrl);
    if (!res.ok) return;
    const text = await res.clone().text();
    await cache.put(cssUrl, res);
    const base = new URL(cssUrl);
    const fonts = Array.from(new Set((text.match(/url\(([^)]+)\)/g) || []).map((m) =>
      new URL(m.slice(4, -1).replace(/['"]/g, '').trim(), base).href)));
    await Promise.allSettled(fonts.filter((u) => !/^data:/.test(u)).map(async (u) => {
      if (await cache.match(u)) return;
      const r = await fetch(u);
      if (r.ok) await cache.put(u, r);
    }));
  }));
}

let laterRunning = null;
function fillLater() {
  if (laterRunning) return laterRunning;
  laterRunning = (async () => {
    const cache = await caches.open(CACHE_NAME);
    const todo = [];
    for (const u of LATER_ASSETS) { if (!(await cache.match(u))) todo.push(u); }
    // පිටුවේ ඉල්ලීම්වලට ඉඩ තබමින් සෙමින් (වරකට 2, අතරින් අතර විරාමයක්) බාගනී
    for (let i = 0; i < todo.length; i += 2) {
      await Promise.allSettled(todo.slice(i, i + 2).map((u) => putOne(cache, u)));
      await new Promise((r) => setTimeout(r, 300));
    }
  })().finally(() => { laterRunning = null; });
  return laterRunning;
}

// ============================================================
// 1. INSTALL EVENT
// ============================================================
self.addEventListener('install', (event) => {
  console.log('[SW] Installing version ' + CACHE_NAME + '...');

  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // CORE සියල්ල සාර්ථක විය යුතුයි — එකක් හෝ අසාර්ථක නම් throw වී install අවලංගු වේ
      for (let i = 0; i < CORE_ASSETS.length; i += 6) {
        await Promise.all(CORE_ASSETS.slice(i, i + 6).map((u) => putOne(cache, u)));
      }
      await cacheCdn(cache); // best-effort
      // LATER ගොනු: වෙනස් නොවූ ඒවා පමණක් පැරණි cache එකෙන් පිටපත් කරයි (network නැත; activate විට පැරණි cache මැකේ)
      for (const u of LATER_ASSETS) { try { await copyFromOld(cache, u); } catch (e) {} }
      // skipWaiting() මෙතැන කැඳවන්නේ නැත — පරිශීලකයා "යාවත්කාලීන කරන්න" එබූ විට
      // sw-update.js මගින් එවන SKIP_WAITING පණිවිඩයෙන් පමණක් සක්‍රිය වේ.
      console.log('[SW] Installation complete (waiting for user to apply update).');
    })()
  );
});

// ============================================================
// 2. ACTIVATE EVENT
// ============================================================
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...');
  
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', cache);
            return caches.delete(cache);
          }
        })
      );
      
      oldCachesP = null;   // පැරණි cache මැකූ නිසා
      await self.clients.claim();
      console.log('[SW] Activation complete.');
    })()
  );
});

// ============================================================
// 3. FETCH EVENT
// ============================================================
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  if (request.method !== 'GET') return;
  if (!request.url.startsWith('http')) return;
  
  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // HTML navigation - Network-first
  const isHTMLNavigation = request.mode === 'navigate' || 
    (request.headers.get('accept') || '').includes('text/html');

  if (isHTMLNavigation) {
    event.respondWith(handleHTMLRequest(event, request));
    return;
  }

  // Assets - Cache-first
  event.respondWith(handleAssetRequest(event, request));
});

// ============================================================
// cache නැති රූප/fonts/CDN සඳහා උපරිම බලා සිටීම
// ============================================================
const ASSET_FETCH_TIMEOUT_MS = 8000;

// HTML පිටු: cache එකේ ඇත්නම් **වහාම** දෙයි (සාමාන්‍ය Android ඇප් එකක් මෙන් ක්ෂණික පිටු මාරුව);
// පසුබිමේ network එකෙන් අලුත් පිටපත ගෙන cache එක යාවත්කාලීන කරයි (ඊළඟ විවෘත කිරීමේදී නව අනුවාදය).
// පෙර network-first නිසා සෑම පිටු මාරුවකදීම තත්පර 2ක් දක්වා network එකට බලා සිටියේය.
// ?t=..&p=.. වැනි query නොසලකා එක් පිටපතක් පමණක් තබා ගනී.
async function handleHTMLRequest(event, request) {
  const url = new URL(request.url);
  const key = url.origin + url.pathname;
  const cache = await caches.open(CACHE_NAME);
  let cached = await cache.match(key);
  if (!cached) cached = await caches.match(request, { ignoreSearch: true });
  if (!cached && url.pathname.endsWith('/')) cached = await cache.match(key + 'index.html');

  const network = fetch(request).then(async (res) => {
    if (res && res.status === 200 && res.type === 'basic' && !res.redirected) {
      await cache.put(key, res.clone());
    }
    return res;
  });

  if (cached) {
    network.catch(() => {});
    try { event.waitUntil(network.catch(() => {})); } catch (e) {}
    return cached;
  }

  try {
    return await network;
  } catch (error) {
    console.log('[SW] Network failed for HTML, no cache:', request.url);
    const offlinePage = await caches.match(OFFLINE_URL);
    if (offlinePage) return offlinePage;
    return new Response(
      '<html><body style="font-family:sans-serif;text-align:center;padding:2rem;">' +
      '<h1>නොබැඳි තත්ත්වයේ සිටී</h1>' +
      '<p>කරුණාකර අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කරන්න.</p>' +
      '</body></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
}

// එම ආයතනයේ js / css / json ගොනු
function isCodeAsset(url) {
  return url.origin === self.location.origin && /\.(js|css|json)$/i.test(url.pathname);
}

// විශාල අන්තර්ගත ගොනු (භාෂා ශබ්දකෝෂ — 1 MB+, මාතිකා/පරමාර්ථ දත්ත):
// cache එකේ ඇත්නම් වහාම දෙයි; පසුබිමේ network එකෙන් පරීක්ෂා කර, ගොනුව වෙනස් වී ඇත්නම්
// පමණක් cache එක අලුත් කරයි (ඊළඟ පිටුවේදී නව අනුවාදය). පෙර network-first නිසා
// සිංහල නොවන භාෂාවකදී සෑම පිටුවකම MB ගණනක් බාගැනීමට (තත්පර 1.5ක් දක්වා) බලා සිටියේය.
function isBigContentAsset(url) {
  return url.origin === self.location.origin &&
    /\.js$/i.test(url.pathname) &&
    (url.pathname.indexOf('/assets/i18n/') !== -1 || url.pathname.indexOf('/data/') !== -1);
}

async function staleWhileRevalidate(event, request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request, { cache: 'no-cache' }).then(async (res) => {
    if (res && res.status === 200) {
      const etag = res.headers.get('etag');
      const old = cached && cached.headers.get('etag');
      // වෙනසක් නැත්නම් MB ගණනක් නැවත cache එකට ලිවීම මඟ හරියි
      if (!cached || !etag || etag !== old) await cache.put(request, res.clone());
    }
    return res;
  });
  if (cached) {
    try { event.waitUntil(network.catch(() => {})); } catch (e) {}
    return cached;
  }
  return network;
}

async function handleAssetRequest(event, request) {
  const url = new URL(request.url);

  if (isBigContentAsset(url)) {
    try {
      return await staleWhileRevalidate(event, request);
    } catch (error) {
      const fallback = await caches.match(request, { ignoreSearch: true });
      if (fallback) return fallback;
      return new Response('', { status: 408, statusText: 'Offline - Resource not available' });
    }
  }

  // js / css / json: cache එකෙන් වහාම, පසුබිමේ යාවත්කාලීන (stale-while-revalidate) —
  // පෙර network-first නිසා සෑම පිටුවකම ගොනු ගණනාවක් සඳහා තත්පර 1.5ක් දක්වා බලා සිටියේය.
  if (isCodeAsset(url)) {
    try {
      return await staleWhileRevalidate(event, request);
    } catch (error) {
      console.warn('[SW] Fetch failed:', request.url, error.message);
      return new Response('', { status: 408, statusText: 'Offline - Resource not available' });
    }
  }

  // රූප, fonts, CDN - cache-first
  try {
    const cachedResponse = await caches.match(request, { ignoreSearch: true });
    if (cachedResponse) return cachedResponse;

    // cache එකේ නැති ගොනුවක් සඳහා අනන්තයට බලා නොසිට තත්පර 8කින් අත්හරින්න
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ASSET_FETCH_TIMEOUT_MS);
    let networkResponse;
    try {
      networkResponse = await fetch(request, { signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
    if (networkResponse && networkResponse.status === 200 && networkResponse.type !== 'opaque') {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    console.warn('[SW] Fetch failed:', request.url, error.message);
    return new Response('', { status: 408, statusText: 'Offline - Resource not available' });
  }
}

// ============================================================
// 4. MESSAGE EVENT
// ============================================================
self.addEventListener('message', (event) => {
  if (!event.data) return;
  const { type, urls } = event.data;
  
  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  
  if (type === 'WARM') {
    // පිටුව විවෘත වූ විට: cache එක සම්පූර්ණදැයි පරීක්ෂා කර අඩුපාඩු පිරවීම, පසුව පසුබිමේ LATER ගොනු
    const port = event.source;
    event.waitUntil((async () => {
      try {
        await ensureCore();
        if (port) port.postMessage({ type: 'OFFLINE_READY', version: CACHE_NAME });
      } catch (e) { console.warn('[SW] ensureCore failed:', e && e.message); }
      try { await fillLater(); } catch (e) {}
    })());
    return;
  }

  if (type === 'CACHE_URLS' && Array.isArray(urls)) {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) => {
        return Promise.allSettled(urls.map((url) => cache.add(url)));
      })
    );
  }
});

self.addEventListener('error', (event) => console.error('[SW] Global error:', event.error));
self.addEventListener('unhandledrejection', (event) => console.error('[SW] Unhandled rejection:', event.reason));