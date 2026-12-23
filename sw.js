/* 學習打卡看板音檔 Service Worker
   音檔以 base64 文字檔（audio/*.b64.txt）存在 GitHub Pages 同站，
   這裡攔截 audio/*.mp3 請求，解碼後以 audio/mpeg 回應（含 Range），
   讓 iPhone 以同站音檔串流播放，不再依賴 Google Drive 跨站連結。 */
var CACHE = "studyboard-audio-v1";
var mem = {};

self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(clients.claim()); });

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (!/\.mp3$/.test(url.pathname) || url.pathname.indexOf("/audio/") < 0) return;
  e.respondWith(handleAudio(e.request, url));
});

function getBytes(url) {
  var key = url.pathname;
  if (mem[key]) return Promise.resolve(mem[key]);
  var b64Url = url.href.replace(/\.mp3$/, ".b64.txt");
  return caches.open(CACHE).then(function (cache) {
    return cache.match(b64Url).then(function (cached) {
      if (cached) return cached;
      return fetch(b64Url).then(function (res) {
        if (res.ok) cache.put(b64Url, res.clone());
        return res;
      });
    });
  }).then(function (res) {
    if (!res.ok) throw new Error("http " + res.status);
    return res.text();
  }).then(function (text) {
    var bin = atob(text.replace(/\s/g, ""));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    mem[key] = bytes;
    return bytes;
  });
}

function handleAudio(request, url) {
  return getBytes(url).then(function (bytes) {
    var range = request.headers.get("range");
    if (range) {
      var m = /bytes=(\d*)-(\d*)/.exec(range);
      if (m) {
        var start = m[1] ? parseInt(m[1], 10) : 0;
        var end = m[2] ? parseInt(m[2], 10) : bytes.length - 1;
        if (start >= bytes.length) {
          return new Response(null, {
            status: 416,
            headers: { "Content-Range": "bytes */" + bytes.length }
          });
        }
        end = Math.min(end, bytes.length - 1);
        return new Response(bytes.slice(start, end + 1), {
          status: 206,
          headers: {
            "Content-Type": "audio/mpeg",
            "Content-Length": String(end - start + 1),
            "Content-Range": "bytes " + start + "-" + end + "/" + bytes.length,
            "Accept-Ranges": "bytes"
          }
        });
      }
    }
    return new Response(bytes, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(bytes.length),
        "Accept-Ranges": "bytes"
      }
    });
  }).catch(function () {
    return new Response("audio load failed", { status: 502 });
  });
}
