'use strict';
const C='tebak-kata-v1',FILES=['./','index.html','style.css','engine.js','audio.js','offline.js','app.js','offline.json','bg.svg','icon.svg','icon-192.png','icon-512.png','app.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Ambil dari jaringan dulu supaya pembaruan masuk; kalau gagal, pakai simpanan.
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  e.respondWith(fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(q,copy))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())))});
