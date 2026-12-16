'use strict';
const base = self.registration.scope;
const prefix = 'dalongbao:' + base + ':';
const version = prefix + '4d815eae21e0';
const files = ["index.html", "manifest.json", "avatar.jpg", "apple-touch-icon.png", "icon-192.png", "icon-512.png"].map(name => new URL(name, base).href);
const home = files[0];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(files.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  const key = url.href === base ? home : url.href;
  if (!files.includes(key)) return;
  // 仅缓存本目录的应用资源。联网时检查更新，断网时读取已安装版本。
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(request);
      if (response.ok) return response;
    } catch (_) {}
    return (await caches.match(key, {cacheName:version})) || response || Response.error();
  })());
});
