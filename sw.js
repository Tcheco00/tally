/* Tally CFA service worker.
   1. Caches the app so it opens with no connection.
   2. Serves ./notes/<filename> straight out of the local IndexedDB vault,
      so PDF links behave like normal same origin links on iOS. */
const CACHE = "tally-v3";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function idbOpen() {
  return new Promise((res, rej) => {
    const r = indexedDB.open("tallyNotes", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("pdf");
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
function idbGet(key) {
  return idbOpen().then(db => new Promise((res, rej) => {
    const q = db.transaction("pdf", "readonly").objectStore("pdf").get(key);
    q.onsuccess = () => res(q.result);
    q.onerror = () => rej(q.error);
  }));
}

async function serveNote(name) {
  try {
    const blob = await idbGet(name);
    if (blob) {
      return new Response(blob, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'inline; filename="' + name.replace(/"/g, "") + '"'
        }
      });
    }
  } catch (e) { /* fall through */ }
  return new Response(
    "This module has not been imported yet. Open the app, go to Stats, and import your PDFs.",
    { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
}

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin === self.location.origin && url.pathname.indexOf("/notes/") !== -1) {
    const name = decodeURIComponent(url.pathname.split("/notes/").pop());
    e.respondWith(serveNote(name));
    return;
  }
  if (url.origin !== self.location.origin) return;           /* never touch the GitHub API */
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match("./index.html")))
  );
});
