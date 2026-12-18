// This worker is registered only under the public static review path.
// Never intercept authentication, classroom, cloud or arbitrary GET requests.
const root = self.registration.scope;
const name = "stepup-guest-10.1-" + root;
self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const index = await fetch(root, { credentials: "omit", cache: "reload" });
      if (!index.ok) throw Error("Index unavailable");
      const html = await index.clone().text();
      if (html.includes('id="account"')) throw Error("Private content");
      const urls = [
        ...html.matchAll(/(?:src|href)="\.\/(src\/[a-z0-9/-]+\.(?:js|css))"/gi),
      ].map((m) => new URL(m[1], root).href);
      const cache = await caches.open(name);
      await cache.addAll(
        urls.map(
          (url) => new Request(url, { credentials: "omit", cache: "reload" }),
        ),
      );
      await cache.put(root, index);
    })(),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith("stepup-guest-") && k.endsWith(root) && k !== name)
          await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const { method } = event.request; const url=event.request.url.split("#")[0];
  if (method !== "GET" || !(url === root || url.startsWith(root + "src/")))
    return;
  event.respondWith(
    caches
      .open(name)
      .then(
        async (cache) =>
          (await cache.match(url)) || fetch(event.request),
      ),
  );
});
