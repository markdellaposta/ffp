const CACHE = 'ffp-pwa-v1';
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
const EXTRA = ['https://cdn.tailwindcss.com','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Permanent+Marker&display=swap'];
self.addEventListener('install', e => e.waitUntil((async()=>{const c=await caches.open(CACHE); await c.addAll(CORE); await Promise.allSettled(EXTRA.map(u=>c.add(new Request(u,{mode:'no-cors'})))); await self.skipWaiting();})()));
self.addEventListener('activate', e => e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith('ffp-pwa-') && k!==CACHE) await caches.delete(k); await self.clients.claim();})()));
self.addEventListener('fetch', e=>{if(e.request.method!=='GET')return; e.respondWith((async()=>{const c=await caches.open(CACHE); try{const r=await fetch(e.request); if(r.ok || r.type==='opaque') await c.put(e.request,r.clone()).catch(()=>{}); return r;}catch(err){return await c.match(e.request) || (e.request.mode==='navigate' ? await c.match('./index.html') : undefined) || Response.error();}})());});
