// ボトルジオラマ プロンプトメーカー v9（スマホのアプリ用）
// 一度開いたら、電波が弱いところでも開けるように、ページを保存しておく。
// ページを新しくしたときは、下の名前の数字を1つ増やす（v9-1 → v9-2）。
var CACHE = 'bottle-diorama-v9-4';
var FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }));
  self.skipWaiting();
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('bottle-diorama-v9') === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }));
  self.clients.claim();
});

// まずネットから新しいものを取り、つながらないときは保存したものを使う
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function(res){
      if (res.ok && new URL(e.request.url).origin === location.origin){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      }
      return res;
    }).catch(function(){ return caches.match(e.request); })
  );
});
