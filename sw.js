/* Service worker: la app abre sin conexión.
   - index.html: primero la red (si tarda más de 4 s, la copia guardada), así cada versión nueva se ve a la primera.
   - Voces: caché propia que sobrevive a las versiones; solo se borra un archivo de voz cuando cambia su contenido.
   - Dibujos para pintar (dib/): caché propia, se guarda cada lámina la primera vez que se ve.
   - Resto (iconos, fuentes, manifiesto): copia guardada. No se guarda nada de otros sitios. */
const VER="7d82043c12",SHELL="club-shell-"+VER,VOICE="club-voz",DIBC="club-dib",VOICES=["a-es.8dcebe585c.json", "a-ca.c5e276456e.json", "a-en.d3e6a65d8b.json"];
const CORE=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png","fonts/andika-latin-400-normal.woff2","fonts/andika-latin-700-normal.woff2","fonts/fredoka-latin-500-normal.woff2","fonts/fredoka-latin-700-normal.woff2"];
const last=u=>u.pathname.split("/").pop();
self.addEventListener("install",e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==SHELL&&k!==VOICE&&k!==DIBC)await caches.delete(k);
  const vc=await caches.open(VOICE);for(const r of await vc.keys())if(!VOICES.includes(last(new URL(r.url))))await vc.delete(r);
  await self.clients.claim();
})())});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const n=last(u);
  if(VOICES.includes(n)){
    e.respondWith(caches.open(VOICE).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;const res=await fetch(r);if(res.ok)await c.put(r,res.clone());return res}));return;
  }
  if(u.pathname.includes("/dib/")&&n.endsWith(".png")){
    e.respondWith(caches.open(DIBC).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;const res=await fetch(r);if(res.ok)await c.put(r,res.clone());return res}));return;
  }
  if(r.mode==="navigate"||n===""||n==="index.html"){
    e.respondWith((async()=>{const c=await caches.open(SHELL);
      try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),4000);const res=await fetch(u.href,{signal:ctl.signal,cache:"no-cache",credentials:"same-origin"});clearTimeout(tm);if(res.ok)await c.put("index.html",res.clone());return res}
      catch(err){return (await c.match("index.html"))||(await c.match("./"))||Response.error()}})());return;
  }
  if(CORE.some(p=>last(new URL(p,location.href))===n))e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)));
});
