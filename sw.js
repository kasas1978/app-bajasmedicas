const C='bajas-v17',F=['./','index.html','manifest.json','leyes.json','favicon.png','apple-touch-icon.png','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
/* Red primero. Sin conexión, o si la red tarda más de 4 segundos, la copia guardada */
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET')return;
  const red=fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok&&!u.search){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}
    return r;
  });
  /* la comprobación de versión (?_=) no usa la copia */
  if(u.searchParams.has('_')){e.respondWith(red);return}
  const copia=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(new Promise((ok,mal)=>{
    const t=setTimeout(()=>copia().then(r=>r&&ok(r)),4000);
    red.then(r=>{clearTimeout(t);ok(r)},er=>{clearTimeout(t);copia().then(r=>r?ok(r):mal(er))});
  }));
});
