const VERSION="hikayati-v1";
const SHELL=["./", "index.html", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "img/s1_0.jpg", "img/s1_1.jpg", "img/s1_2.jpg", "img/s1_3.jpg", "img/s1_4.jpg", "img/s1_5.jpg", "img/s2_0.jpg", "img/s2_1.jpg", "img/s2_2.jpg", "img/s2_3.jpg", "img/s2_4.jpg", "img/s2_5.jpg", "img/s3_0.jpg", "img/s3_1.jpg", "img/s3_2.jpg", "img/s3_3.jpg", "img/s3_4.jpg", "img/s3_5.jpg", "img/s4_0.jpg", "img/s4_1.jpg", "img/s4_2.jpg", "img/s4_3.jpg", "img/s4_4.jpg", "img/s4_5.jpg", "img/s5_0.jpg", "img/s5_1.jpg", "img/s5_2.jpg", "img/s5_3.jpg", "img/s5_4.jpg", "img/s5_5.jpg", "img/s6_0.jpg", "img/s6_1.jpg", "img/s6_2.jpg", "img/s6_3.jpg", "img/s6_4.jpg", "img/s6_5.jpg", "img/s7_0.jpg", "img/s7_1.jpg", "img/s7_2.jpg", "img/s7_3.jpg", "img/s7_4.jpg", "img/s7_5.jpg", "img/s8_0.jpg", "img/s8_1.jpg", "img/s8_2.jpg", "img/s8_3.jpg", "img/s8_4.jpg", "img/s8_5.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html")));return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})));return}
 if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res}).catch(()=>h)))}
});
