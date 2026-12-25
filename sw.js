/* Internetsiz ishlash. Avval internetdagi yangi fayl olinadi, bo‘lmasa saqlangan nusxa ochiladi.
   Shuning uchun har push’da bu faylni o‘zgartirish shart emas. Yangi fayl qo‘shsangiz, FILES ga yozing. */
const CACHE="organ-v1";
const FILES=["./","css/style.css","css/scene.css","js/vocab.js","js/ex.js","js/lessons.js","js/grammar.js","js/gen.js","js/vgen.js","js/fx.js","js/account.js","js/catalog.js","js/covers.js","js/scene.js","js/course.js","js/library.js","js/class.js","js/rating.js","js/play.js","js/talk.js","js/vendor/supabase.js","js/app.js","manifest.webmanifest","icons/icon-192.png"];
const FONTS="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=swap";
const isFont=u=>u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";

async function saveFonts(cache){
  try{
    const res=await fetch(FONTS);if(!res.ok)return;
    const css=await res.clone().text();await cache.put(FONTS,res);
    const latin=css.split("/* latin */").slice(1).map(b=>(b.match(/url\((https:[^)]+)\)/)||[])[1]).filter(Boolean);
    await Promise.all([...new Set(latin)].map(u=>cache.add(u)));
  }catch(e){}
}
self.addEventListener("install",e=>e.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES.map(f=>new Request(f,{cache:"reload"})));
  await saveFonts(cache);
  await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith("organ-")&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));

async function fresh(req,key){
  const cache=await caches.open(CACHE);
  const net=fetch(req.url,{cache:"no-cache"}).then(async res=>{if(res.ok)await cache.put(key,res.clone());return res});
  net.catch(()=>{});
  const saved=await cache.match(key,{ignoreSearch:true,ignoreVary:true});
  if(!saved)return net;
  const slow=new Promise(r=>setTimeout(()=>r(saved),4000));
  try{const res=await Promise.race([net,slow]);return res.status>=500?saved:res}catch(e){return saved}
}
async function font(req){
  const cache=await caches.open(CACHE),saved=await cache.match(req.url,{ignoreVary:true});
  if(saved)return saved;
  const res=await fetch(req);if(res.ok||res.type==="opaque")cache.put(req.url,res.clone());return res;
}
self.addEventListener("fetch",e=>{
  const req=e.request,u=new URL(req.url);
  if(req.method!=="GET")return;
  if(isFont(u)){e.respondWith(font(req));return}
  if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const clean=u.origin+u.pathname;
  e.respondWith(fresh(req,clean.endsWith("/index.html")?clean.slice(0,-10):clean));
});
