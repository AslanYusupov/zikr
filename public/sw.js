const SHELL = "zikr-ok-v1";
let audioOn = false;

const PACK = [
  "/quran.json",
  "/quran-mean/ru.json",
  "/quran-mean/en.json",
  "/quran-mean/id.json",
  "/quran-mean/tr.json",
  "/quran-mean/ur.json",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/icon-180.png",
  "/fonts/amiri-400.woff2",
  "/fonts/amiri-700.woff2",
  "/fonts/amiri-r-400.woff2",
  "/fonts/amiri-r-700.woff2",
  "/fonts/inter-cyr-500.woff2",
  "/fonts/inter-cyr-700.woff2",
  "/fonts/inter-latin-500.woff2",
  "/fonts/inter-latin-700.woff2",
  "/cosmos.jpg",
  "/mecca.jpg",
  "/desert.jpg",
  "/jungle.jpg",
  "/lake.jpg",
  "/peaks.jpg",
  "/roses.jpg",
  "/shore.jpg",
  "/maldives.jpg",
  "/andromeda.jpg",
  "/orbit-moon.webp",
  "/orbit-sun.webp",
];

function line() {
  return !(self.navigator && self.navigator.onLine === false);
}

function clean(html) {
  return html
    .replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*(?:grok\.com|grok-app-builder\/extensions\.js)[^"']*["'][^>]*>\s*<\/script>/gi, "")
    .replace(/<link\b[^>]*href=["']\/__grok\/manifest\.webmanifest["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*href=["']\/__grok\/icon-180\.png["'][^>]*>/gi, "");
}

function page(html) {
  return new Response(clean(html), { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
}

function stampOf(html) {
  return (html.match(/name="zikr-build"[^>]*content="([^"]+)"/) || html.match(/content="([^"]+)"[^>]*name="zikr-build"/) || [])[1] || "";
}

async function siteHtml() {
  if (!line()) return "";
  try {
    const res = await fetch(self.location.origin + "/?open=" + Date.now(), {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return "";
    const html = await res.text();
    return html.includes("<html") && html.includes("/assets/") && html.includes("zikr-build") ? clean(html) : "";
  } catch {
    return "";
  }
}

function filesOf(html) {
  return [...new Set([...html.matchAll(/\/assets\/[A-Za-z0-9._-]+\.(?:js|css)/g)].map((match) => match[0]))].sort().join("|");
}

function fileMark(html) {
  const files = filesOf(html);
  let n = 0;
  for (let i = 0; i < files.length; i += 1) n = (n * 33 + files.charCodeAt(i)) >>> 0;
  return n.toString(36);
}

async function savedHtml(cache) {
  const saved = await cache.match("/index.html");
  if (!saved) return "";
  try {
    return await saved.text();
  } catch {
    return "";
  }
}

/** Save the new page only after its scripts are stored, so Android does not open a blank screen. */
async function storeFresh(html) {
  const next = stampOf(html);
  if (!next) return "";
  const cache = await caches.open(SHELL);
  const saved = await savedHtml(cache);
  const sameFiles = saved && filesOf(saved) === filesOf(html);
  if (stampOf(saved) === next && sameFiles) return "";
  const assets = [...new Set([...html.matchAll(/\/assets\/[A-Za-z0-9._-]+\.(?:js|css)/g)].map((match) => match[0]))];
  const missing = [];
  for (const src of assets) {
    if (!(await cache.match(src))) missing.push(src);
  }
  try {
    await Promise.all(
      missing.map(async (src) => {
        const res = await fetch(self.location.origin + src + "?open=" + Date.now(), {
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) throw new Error("miss");
        await cache.put(src, res.clone());
      }),
    );
  } catch {
    return "";
  }
  const hadPage = Boolean(saved);
  await cache.put(hadPage ? "/pending.html" : "/index.html", page(html));
  if (!hadPage) return "";
  return stampOf(saved) === next ? `${next}+${fileMark(html)}` : next;
}

async function openFresh(mark) {
  if (!mark) return;
  const open = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const client of open) {
    client.postMessage({ type: "zikr-update", build: mark });
  }
}

function offline() {
  const html =
    "<!doctype html><html lang=\"ru\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Зикр</title><body style=\"margin:0;background:#000;color:#f7f3ea;font:600 1rem/1.45 sans-serif;display:grid;min-height:100vh;place-items:center;text-align:center;padding:1.5rem\"><p>Откройте Зикр один раз, когда интернет есть. После этого он откроется и без VPN, и без сети.</p></body></html>";
  return page(html);
}

let lastLook = 0;

async function watch() {
  const now = Date.now();
  if (now - lastLook < 15000) return;
  lastLook = now;
  const html = await siteHtml();
  const mark = html ? await storeFresh(html) : "";
  if (mark) await openFresh(mark);
}

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "zikr-audio") {
    audioOn = !!event.data.on;
    event.waitUntil(watch());
  }
});

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

function keep(url) {
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_server") || url.pathname.startsWith("/auth/")) return false;
  return (
    url.pathname === "/" ||
    url.pathname.startsWith("/assets/") ||
    url.pathname.startsWith("/fonts/") ||
    url.pathname.startsWith("/quran-mean/") ||
    /\.(?:js|css|woff2|webp|svg|png|jpg|jpeg|json|webmanifest|mp3)$/.test(url.pathname)
  );
}

function pass(req) {
  const fail = () => new Response("", { status: 503, headers: { "cache-control": "no-store" } });
  if (!line()) return Promise.resolve(fail());
  const init = {
    method: req.method,
    headers: req.headers,
    cache: "no-store",
    credentials: "same-origin",
    signal: AbortSignal.timeout(5000),
  };
  const once =
    req.method === "GET" || req.method === "HEAD"
      ? fetch(req.url, init)
      : req.clone().text().then((body) => fetch(req.url, { ...init, body }));
  return once.catch(fail);
}

async function warm(cache) {
  if (!line()) return;
  const missing = [];
  for (const src of PACK) {
    if (!(await cache.match(src))) missing.push(src);
  }
  await Promise.all(
    missing.map(async (src) => {
      try {
        const res = await fetch(self.location.origin + src, { cache: "no-store", signal: AbortSignal.timeout(12000) });
        if (res.ok) await cache.put(src, res.clone());
      } catch {
        /* one file can wait for the next open */
      }
    }),
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/auth/") || url.pathname === "/login") return;
  if (url.pathname.startsWith("/api/ayah/")) return;
  if (url.pathname === "/api/rating" || url.pathname === "/board") return;
  const api = url.pathname.startsWith("/api/") || url.pathname.startsWith("/_server") || url.pathname.startsWith("/auth/");
  if (req.method !== "GET") {
    if (api) event.respondWith(pass(req));
    return;
  }
  // Safari leaves the page waiting forever if the worker sees a request and does not answer.
  if (
    url.pathname === "/sw.js" ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/_server") ||
    url.pathname.startsWith("/auth/") ||
    url.searchParams.has("open") ||
    url.searchParams.has("warm") ||
    url.searchParams.has("probe")
  ) {
    if (url.pathname !== "/sw.js") event.respondWith(pass(req));
    return;
  }
  const navigation = req.mode === "navigate" || req.destination === "document";
  if (!keep(url) && !navigation) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(SHELL);
      if (navigation) {
        const saved = await cache.match("/index.html");
        const refresh = siteHtml()
          .then(async (html) => {
            const mark = html ? await storeFresh(html) : "";
            if (mark) await openFresh(mark);
            await warm(cache);
          })
          .catch(() => undefined);
        try {
          event.waitUntil(refresh);
        } catch {
          /* the saved page still opens */
        }
        if (saved) return saved;
        const html = await siteHtml();
        if (html) {
          await cache.put("/index.html", page(html));
          try {
            event.waitUntil(warm(cache));
          } catch {
            /* the page is already stored */
          }
          return page(html);
        }
        return offline();
      }
      const hit = await cache.match(url.pathname);
      if (hit) return hit;
      if (!line()) return new Response("", { status: 504 });
      try {
        const res = await fetch(url.pathname, { cache: "no-store", signal: AbortSignal.timeout(8000) });
        if (!res.ok) return hit || new Response("", { status: 504 });
        await cache.put(url.pathname, res.clone());
        return res;
      } catch {
        return hit || new Response("", { status: 504 });
      }
    })(),
  );
});
