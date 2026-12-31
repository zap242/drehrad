// Netz zuerst, bei Ausfall die zuletzt geladene Fassung. Nur eigene Dateien, keine Musik und keine Server-Anfragen.
const C='drehrad-v1';
const FILES=['./','drehrad.webmanifest','apple-touch-icon.png','drehrad-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('nocache'))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(key,k))}return r}).catch(()=>caches.match(key).then(m=>m||Response.error())));
});
