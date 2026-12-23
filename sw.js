/* Keeps a copy of the game on the device. Online, the newest page is always fetched first. */
const CACHE='beast-brawl-2370946959';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','fonts/baloo-2-latin-600-normal.woff2','fonts/baloo-2-latin-800-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('beast-brawl-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    /* a slow connection falls back to the saved copy after 4 seconds */
    const net=fetch(e.request).then(r=>{if(!r.ok)throw 0;const c=r.clone();caches.open(CACHE).then(k=>k.put('index.html',c));return r});net.catch(()=>{});
    const wait=new Promise((_,no)=>setTimeout(no,4000));
    e.respondWith(Promise.race([net,wait]).catch(()=>caches.match('index.html').then(r=>r||net)));
  }else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
