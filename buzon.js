/* Buzón de sugerencias: guarda cada mensaje en Firestore (proyecto "kalyzro") por la API REST, sin cuenta ni librerías.
   La clave de una app web de Firebase no es secreta; la protegen las reglas de Firestore (solo se puede crear, no leer). */
const FB={apiKey:"AIzaSyA3G56X9uPV1E-GvVSHfiqsDJUB6WoWkCI",projectId:"kalyzro"};
const TIPOS_BZ=["Nueva idea de juego","Nueva carta","Sugerencia de mejora","Reportar un fallo"];
let BZ={tipo:0,estado:""};
VISTAS.buzon=()=>`<div class="top"><button onclick="go('menu')">← Menú</button></div><h2>Buzón de sugerencias</h2><p>Cuéntanos tu idea o el fallo que has encontrado. No hace falta cuenta.</p><div class="chips">${TIPOS_BZ.map((t,i)=>opcion(BZ.tipo===i,t,`BZ.tipo=${i};BZ.estado='';render()`)).join("")}</div><textarea id="bzt" rows="5" maxlength="1000" placeholder="Escribe aquí…"></textarea><input id="bzc" maxlength="60" placeholder="Contacto (opcional)"><button class="big pri" onclick="enviarBz()">Enviar</button><p id="bze">${BZ.estado}</p>${(S.bzPend||[]).length?`<p>Pendientes de enviar: ${S.bzPend.length}</p>`:""}`;
async function postBz(m){const f=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==="number"?{integerValue:String(v)}:{stringValue:String(v)}]));
 const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/sugerencias?key=${FB.apiKey}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:f(m)})});if(!r.ok)throw 0}
async function enviarBz(){const t=$("#bzt").value.trim();if(!t){BZ.estado="Escribe algo primero.";return $("#bze").textContent=BZ.estado}
 const m={tipo:TIPOS_BZ[BZ.tipo],texto:t,contacto:$("#bzc").value.trim(),fecha:new Date().toISOString(),idioma:S.lang||"es",version:101};
 try{await postBz(m);BZ.estado="¡Enviado! Gracias.";}catch(e){(S.bzPend=S.bzPend||[]).push(m);save();BZ.estado="Sin conexión: se enviará cuando vuelva."}
 render()}
async function vaciarBz(){if(!S.bzPend||!S.bzPend.length||!navigator.onLine)return;const p=[];for(const m of S.bzPend){try{await postBz(m)}catch(e){p.push(m)}}S.bzPend=p;save()}
addEventListener("online",vaciarBz);setTimeout(vaciarBz,3000);
