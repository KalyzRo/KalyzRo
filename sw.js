const C="kalyzro-104",F=["./","index.html","app.js","cartas_genio.js","cartas_g2.js","cartas_g3.js","cartas_g4.js","cartas_g5.js","cartas_g6.js","bs.js","arte.js","fase4.js","fase5.js","buzon.js","fase6.js","fase8.js","i18n.js","lang_en.js","lang_fr.js","lang_de.js","lang_ca.js","lang_gl.js","lang_it.js","lang_sv.js","lang_no.js","lang_fi.js","lang_ru.js","lang_ja.js","lang_zh.js","lang_eu.js","lang_pt.js","cartas.js","icono.png","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// Con conexión usa la versión nueva (y la guarda); sin conexión, la guardada.
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
