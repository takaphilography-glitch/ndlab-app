/* NDLab Service Worker — オフライン対応(現場で電波が無くても起動) */
/* 戦略:
 *  - ナビゲーション(HTML): network-first → 失敗時はキャッシュ済みトップへフォールバック
 *  - 静的アセット(JS/CSS/フォント/画像): stale-while-revalidate
 *  Next.js のハッシュ付きアセットを実行時に取得した順でキャッシュするため、
 *  事前 URL リストは持たず、初回オンライン利用で自動的にキャッシュが満ちる。
 */
const VERSION = "ndlab-v2";
const APP_SHELL = "/ndlab"; // basePath 込みのトップ URL

self.addEventListener("install", (event) => {
  // すぐに新 SW を有効化(初回インストール時にトップを先読み)。
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.add(APP_SHELL).catch(() => {})),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // 同一オリジンのみ扱う(Google Fonts 等のクロスオリジンは素通し → ブラウザ任せ)。
  const sameOrigin = url.origin === self.location.origin;

  // ナビゲーション(ページ遷移): network-first。
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (sameOrigin && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match(APP_SHELL)),
        ),
    );
    return;
  }

  if (!sameOrigin) return;

  // 静的アセット: stale-while-revalidate。
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
