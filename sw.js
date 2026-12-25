/* 오프라인에서도 열리게 앱 셸 + 커리큘럼 DB를 캐시한다. */
const CACHE = 'curri-shell-v23';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './data/curriculum_db.json',
  './data/univ_departments.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/univ/snu.svg',
  './assets/univ/yonsei.png',
  './assets/univ/korea.svg',
  './assets/univ/kaist.svg',
  './assets/univ/postech.png',
  './assets/univ/sogang.png',
  './assets/univ/skku.png',
  './assets/univ/hanyang.png',
  './assets/univ/cau.svg',
  './assets/univ/khu.png',
  './assets/univ/hufs.svg',
  './assets/univ/uos.svg',
  './assets/univ/konkuk.png',
  './assets/univ/dongguk.png',
  './assets/univ/pnu.svg',
  './assets/univ/knu.png',
  './assets/univ/ewha.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // CDN 폰트 등은 네트워크로

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
