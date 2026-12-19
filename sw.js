// 改版時記得把版本號加一，舊快取才會在 activate 時被清掉。
var CACHE = "2048-v1";

var PRECACHE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "favicon.ico",
  "js/animframe_polyfill.js",
  "js/application.js",
  "js/bind_polyfill.js",
  "js/classlist_polyfill.js",
  "js/game_manager.js",
  "js/grid.js",
  "js/html_actuator.js",
  "js/keyboard_input_manager.js",
  "js/local_storage_manager.js",
  "js/tile.js",
  "style/main.css",
  "style/fonts/clear-sans.css",
  "style/fonts/ClearSans-Bold-webfont.eot",
  "style/fonts/ClearSans-Bold-webfont.svg",
  "style/fonts/ClearSans-Bold-webfont.woff",
  "style/fonts/ClearSans-Light-webfont.eot",
  "style/fonts/ClearSans-Light-webfont.svg",
  "style/fonts/ClearSans-Light-webfont.woff",
  "style/fonts/ClearSans-Regular-webfont.eot",
  "style/fonts/ClearSans-Regular-webfont.svg",
  "style/fonts/ClearSans-Regular-webfont.woff",
  "meta/apple-touch-icon.png",
  "meta/apple-touch-startup-image-640x1096.png",
  "meta/apple-touch-startup-image-640x920.png",
  "meta/icon-192.png",
  "meta/icon-512-maskable.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // cache: "reload" 繞過 HTTP 快取，確保新版本抓到的是新檔案
      return cache.addAll(PRECACHE.map(function (url) {
        return new Request(url, { cache: "reload" });
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf("2048-") === 0 && key !== CACHE) return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function put(request, response) {
  if (response.ok) {
    var copy = response.clone();
    caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
  }
  return response;
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // 首頁 network-first：有網路就拿新版，離線才用快取
    event.respondWith(
      fetch(request).then(function (response) {
        return put(request, response);
      }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match("./");
        });
      })
    );
    return;
  }

  // 其他靜態檔 stale-while-revalidate
  event.respondWith(
    caches.match(request).then(function (cached) {
      var network = fetch(request).then(function (response) {
        return put(request, response);
      });
      if (cached) {
        network.catch(function () {});
        return cached;
      }
      return network;
    })
  );
});
