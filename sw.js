/* 도솔한방병원 아산점 진료부 근무표 - PWA 설치 지원용 최소 서비스 워커
   캐싱 없이 네트워크로 그대로 통과시켜, 항상 최신 근무표를 불러옵니다. */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});
