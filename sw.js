// Only cache the static LabDeck shell. User data belongs to the app.
const SCOPE = self.registration.scope;
const CACHE = "labdeck-shell-v74-0|" + SCOPE;
const SHELL = ["index.html","labdeck-config.js","modules.md","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
const files = new Set(SHELL.map(x=>new URL(x,SCOPE).href));
self.addEventListener("install",e=>{
  // Keep the current worker if a required asset is unavailable.
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...files].map(url=>new Request(url,{cache:"reload"})))));
});
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith("labdeck-shell-")&&k!==CACHE&&k.endsWith("|"+SCOPE))await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||!req.url.startsWith(SCOPE))return;
  const url=new URL(req.url);url.search="";url.hash="";
  const page=req.mode==="navigate"&&(url.href===SCOPE||url.href===new URL("index.html",SCOPE).href);
  if(!page&&!files.has(url.href))return;
  const key=page?new URL("index.html",SCOPE).href:url.href;
  const cached=()=>caches.match(key,{cacheName:CACHE}).catch(()=>undefined);
  const net=fetch(req);
  e.waitUntil(net.then(async res=>{
    if(!res.ok||res.redirected||res.status!==200)return;
    const copy=res.clone();
    if(key.endsWith("modules.md") && !/^# [^#]/m.test(await res.clone().text()))return;
    await (await caches.open(CACHE)).put(key,copy);
  }).catch(()=>{}));
  const fallback=async res=>(await cached())||res||Response.error();
  const response=net.then(r=>r.ok?r:fallback(r),()=>fallback());
  e.respondWith(Promise.race([response,new Promise(resolve=>setTimeout(async()=>resolve((await cached())||response),page?4000:2400))]));
});
