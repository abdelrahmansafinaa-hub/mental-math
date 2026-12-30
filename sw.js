const C='mma-f15a0bb1',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/lalezar-arabic-400-normal.woff2", "fonts/lalezar-latin-400-normal.woff2", "fonts/readex-pro-arabic-wght-normal.woff2", "fonts/readex-pro-latin-wght-normal.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mma-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// الشبكة أولاً للصفحة حتى تصل التحديثات، والنسخة المحفوظة عند انقطاع الإنترنت
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(e.request.mode==='navigate'?fetch(e.request).catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||fetch(e.request)))});
