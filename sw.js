// Opens instantly from the phone, fetches any newer version in the background for next time.
const C='sock-v1',F=['./','font.woff2','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sock-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(key);
    const net=fetch(e.request.mode==='navigate'?'./':e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
