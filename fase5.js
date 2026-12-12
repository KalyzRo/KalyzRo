const nivOn=n=>!S.nv||S.nv[n]!==false;
/* ---------- Menús con diseño propio ---------- */
VISTAS.menu=()=>`<div class="top"><button aria-label="Buzón" onclick="go('buzon')">?</button><button aria-label="Biblioteca" onclick="go('biblio')">📖</button><button onclick="open_('settings')">⚙️</button></div><h1>KalyzRo</h1>`+
 mb("menu_tablero","Tablero","go('tabcfg')")+mb("menu_beber","Beber y Sufrir","go('bs')")+mb("menu_classic","Classic","go('classic')")+mb("menu_romance","Alcohol y Romance","go('romance')")+mb("menu_versus","Versus","pedirEquipos(empezarVersus)");
VISTAS.classic=()=>gameTop()+`<h2>Classic</h2>`+["yonunca","vor","camarero","genio","popular","prefieres"].map(k=>mb(k,NOMBRES[k],`start('${k}')`)).join("")+mb("cl_combi","Combinado","go('combi')")+mb("cl_equipos",`Por equipos: ${clasicoEquipos?"Sí":"No"}`,"clasicoEquipos?(clasicoEquipos=false,render()):pedirEquipos(()=>{clasicoEquipos=true;pasoEquipo=0;S.turn=S.players.indexOf(ordenEquipos()[0]);go('classic')})");
VISTAS.bs=()=>gameTop()+`<h2>Beber y Sufrir</h2>`+Object.keys(JUEGOS).map(k=>mb("bs_"+k,JUEGOS[k].nombre,`bsOpen('${k}')`)).join("");
const LISTA_COL=[["yonunca","Yo Nunca"],["vor","Verdad o Reto"],["camarero","Camarero"],["genio","Genio y Borracho"],["popular","EresPopular"],["prefieres","¿Qué prefieres?"],["picante","Picantes"],["versus","Versus"],["menu_tablero","Menú: Tablero"],["menu_beber","Menú: Beber y Sufrir"],["menu_classic","Menú: Classic"],["menu_romance","Menú: Alcohol y Romance"],["menu_versus","Menú: Versus"],["bs_cara","Cara o Cruz"],["bs_caballos","Carrera de Caballos"],["bs_moneda","La Moneda"],["bs_bomba","La Bomba"],["ro_solos","Solos Tú y Yo"],["ro_grupo","Hay Solterxs"],["cl_combi","Combinado"],["cl_equipos","Por equipos"],["tab_fondo","Tablero: fondo"],["tab_borde","Tablero: marco y adornos"],["tab_esp","Tablero: casillas especiales"],["tab_meta","Tablero: META"]];
VISTAS.colores=()=>`<button onclick="go('settings')">← Volver</button><h2>Colores</h2><p>Cada opción tiene su color y su dibujo. Puedes cambiarlos, aunque se repitan.</p><div class="panel">${LISTA_COL.map(([k,n])=>`<label class="colr"><span class="muestra" ${cc(k)}>${n}</span><input type="color" aria-label="Color de ${n}" value="${COL(k)}" onchange="S.col=S.col||{};S.col['${k}']=this.value;save();render()"></label>`).join("")}</div><button class="big" onclick="S.col={};save();render()">Restaurar colores</button>`;

/* ---------- Fila de jugadores y hoja de bebidas ---------- */
function bar(){return `<div class="bar mini ${S.barUp?"up":""}"><button class="asa" aria-label="Jugadores" aria-expanded="${!!S.barUp}" onclick="toggleBar()"><svg viewBox="0 0 24 10" width="30" height="12"><path d="M3 8l9-6 9 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="fila">${S.players.map((p,i)=>`<button class="fj ${i===S.turn?"on":""}" aria-label="Anotar bebidas de ${esc(p.name)}" onclick="abrirJ(${i})">${tok(p.e)}<span>${esc(p.name)}</span>${p.tragos?`<i>${p.tragos}</i>`:""}</button>`).join("")}</div></div>`}
function toggleBar(){S.barUp=!S.barUp;save();const e=document.querySelector("#pie .bar");if(e){e.classList.toggle("up",!!S.barUp);const b=e.querySelector(".asa");if(b)b.setAttribute("aria-expanded",String(!!S.barUp))}if(typeof ajustar==="function")ajustar()}
function abrirJ(i,msg=""){const p=S.players[i];if(!p)return;$("#over").innerHTML=`<div class="modal abajo" onclick="if(event.target===this)close_()"><div class="hoja"><div class="cab">${tok(p.e)}<b>${esc(p.name)}</b><button aria-label="Cerrar" onclick="close_()">✕</button></div>${msg}<div class="cuad">${KEYS.map(([k,l])=>`<div class="met"><span>${l}</span><div><button aria-label="Restar ${l}" onclick="addS(${i},'${k}',-1)">−</button><b>${p[k]}</b><button aria-label="Sumar ${l}" onclick="addS(${i},'${k}',1)">+</button></div></div>`).join("")}</div></div></div>`}
function addS(i,k,d){const m=add(i,k,d,true)||"";render();abrirJ(i,m?`<div class="aviso">${m}</div>`:"")}
{const vv=VISTAS.versus,tt=VISTAS.tablero;
 VISTAS.versus=()=>vv()+bar();
 VISTAS.tablero=()=>{const f=TB.fichas&&TB.fichas[TB.turno];if(f){const q=S.players.indexOf(activo(f));if(q>=0)S.turn=q}return tt()+bar()}}

/* ---------- Biblioteca de cartas (solo en este dispositivo) ---------- */
const CARTAS_BASE=JSON.parse(JSON.stringify(CARTAS));
const LIB=[["yonunca","Yo Nunca","yonunca"],["verdad","Verdad","vor"],["reto","Reto","vor"],["camarero","Camarero","camarero"],["genio","Genio y Borracho","genio"],["popular","EresPopular","popular"],["prefieres","¿Qué prefieres?","prefieres"],["solos_verdad","Solos: Verdad","ro_solos"],["solos_reto","Solos: Reto","ro_solos"],["solos_yonunca","Solos: Yo Nunca","ro_solos"],["solos_popular","Solos: EresPopular","ro_solos"],["solos_prefieres","Solos: ¿Qué prefieres?","ro_solos"],["duelos","Duelos de Versus","versus"],["peliculas","Mímica","versus"],["bomba","Categorías de La Bomba","bs_bomba"]];
const CON_PIC=["yonunca","verdad","reto","camarero","popular","prefieres"],NIV3={Suave:1,Calentando:2,Extremo:3};
const bib=()=>{const b=S.bib=S.bib||{mias:{},oc:{},ed:{},usar:true};b.meta=b.meta||{};if(!b.repBase)b.repBase=Date.now();b.ign=b.ign||[];return b};
const clave=c=>JSON.stringify(c);
function lista(cat){const b=bib(),oc=b.oc[cat]||[],ed=b.ed[cat]||{};
 const mt=b.meta[cat]||{};
 const et=(b.edt||{})[cat]||{},base=(CARTAS_BASE[cat]||[]).map(c=>({src:"base",k:clave(c),ts:ed[clave(c)]!==undefined?(et[clave(c)]||1):0,v:ed[clave(c)]!==undefined?ed[clave(c)]:c,niv:(mt[clave(c)]||{}).niv||((CARTAS_META[cat]||{})[c]||{}).niv,pic:(mt[clave(c)]||{}).pic!==undefined?(mt[clave(c)]||{}).pic:((CARTAS_META[cat]||{})[c]||{}).pic})).filter(x=>!oc.includes(x.k));
 const mias=(b.mias[cat]||[]).map((c,i)=>({src:"mia",i,o:c,ts:c.ts||(i+1),v:cat==="genio"?[c.t,c.a]:c.t,niv:c.niv,pic:c.pic}));return[...base,...mias].sort((x,y)=>(y.ts||0)-(x.ts||0))}
const textoH=(cat,v)=>cat==="genio"?`<span>${esc(v[0])}</span>  →  <span>${esc(v[1])}</span>`:`<span>${esc(v)}</span>`;
const texto=(cat,v)=>cat==="genio"?v[0]+"  →  "+v[1]:v;
function aplicarBiblio(){const b=bib();USR.clear();
 LIB.forEach(([cat])=>{const ok=x=>!CON_PIC.includes(cat)||nivOn(x.niv||"Suave");const Lc=lista(cat),ed=b.ed[cat]||{};const base=Lc.filter(x=>x.src==="base"&&ok(x)),mias=b.usar===false?[]:Lc.filter(x=>x.src==="mia"&&ok(x));
  const mk=v=>{if(v!==null&&typeof v==="object")USRA.add(v);else USR.add(v)};
  base.filter(x=>ed[x.k]!==undefined).forEach(x=>mk(x.v));mias.forEach(x=>mk(x.v));
  CARTAS[cat]=[...base.map(x=>x.v),...mias.map(x=>x.v)];if(!CARTAS[cat].length)CARTAS[cat]=Lc.map(x=>x.v)});
 CARTAS.romance=JSON.parse(JSON.stringify(CARTAS_BASE.romance));
 CON_PIC.filter(cat=>CARTAS.romance[cat]).forEach(cat=>lista(cat).filter(x=>x.pic&&(x.src==="base"||b.usar!==false)).forEach(x=>CARTAS.romance[cat][NIV3[x.niv]||1].push(x.v)));
 Object.keys(mazos).forEach(k=>delete mazos[k]);deck={};mazoBomba=[]}
aplicarBiblio();
let bcat="yonunca";
VISTAS.biblio=()=>`<div class="top"><button onclick="go('menu')">← Menú</button></div><h2>Mis cartas</h2><p>Se guardan solo en este móvil.</p>`+
 `<button class="big" onclick="bib().usar=bib().usar===false;aplicarBiblio();save();render()">Usar mis cartas en las partidas: ${bib().usar===false?"No":"Sí"}</button>`+
 LIB.filter(x=>!x[0].startsWith("solos_")).map(([cat,n,k])=>mb(k,`${n} <small>(${lista(cat).length})</small>`,`bcat='${cat}';go('bcat')`)).join("")+mb("ro_solos",`Solos tú y yo <small>(${LIB.filter(x=>x[0].startsWith("solos_")).reduce((a,x)=>a+lista(x[0]).length,0)})</small>`,`go('bsolos')`)+`<button class="big" onclick="repIr()">Buscar repetidas</button>`;
function restaurarBib(){S.bib={mias:{},oc:{},ed:{},usar:true};aplicarBiblio();save();close_();render()}
let lpT=null,SEL=null;
const lpIni=(cat,i)=>{lpC();if(SEL)return;lpT=setTimeout(()=>{lpT=null;if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}accionesCarta(cat,i)},550)};
const lpC=()=>{if(lpT){clearTimeout(lpT);lpT=null}};
function accionesCarta(cat,i){const x=lista(cat)[i];modal(`<p>${esc(texto(cat,x.v))}</p><button class="big pri" onclick="close_();formCarta('${cat}',${i})">✎ Editar</button><button class="big" onclick="close_();confirmarBorrar('${cat}',${i})">🗑 Eliminar</button><button class="big" onclick="close_();SEL=new Set([${i}]);render()">☑ Seleccionar varias</button><button class="big" onclick="close_()">Cancelar</button>`)}
function metaCarta(cat,i,campo,val){const b=bib(),it=lista(cat)[i];let o;
 if(it.src==="mia")o=b.mias[cat][it.i];else o=((b.meta[cat]=b.meta[cat]||{})[it.k]=b.meta[cat][it.k]||{});
 if(campo==="pic")o.pic=!it.pic;else o.niv=val;aplicarBiblio();save();render()}
VISTAS.bsolos=()=>`<div class="top"><button onclick="go('biblio')">← Volver</button></div><h2>Solos tú y yo</h2>`+LIB.filter(x=>x[0].startsWith("solos_")).map(([cat,n,k])=>mb(k,`${n} <small>(${lista(cat).length})</small>`,`bcat='${cat}';go('bcat')`)).join("");
VISTAS.bcat=()=>{const L=lista(bcat),n=LIB.find(x=>x[0]===bcat),cp=CON_PIC.includes(bcat);return `<button onclick="go('${bcat.startsWith("solos_")?"bsolos":"biblio"}')">← Volver</button><h2>${n[1]}</h2><button class="big pri" onclick="formCarta('${bcat}',-1)">+ Añadir carta</button>${SEL?`<div class="panel"><b>${SEL.size} seleccionadas</b><button class="big pri" onclick="selBorrar('${bcat}')">🗑 Eliminar seleccionadas</button><button class="big" onclick="SEL=null;render()">Cancelar selección</button></div>`:""}<p>Mantén pulsada una carta para editarla o eliminarla.${bcat==="genio"?"":" Usa {P1} y {P2} para nombres al azar."}</p>`+L.map((x,i)=>`<div class="panel carta-l"><span class="lp ${SEL&&SEL.has(i)?"sel":""}" onclick="selT(${i})" oncontextmenu="return false" onpointerdown="lpIni('${bcat}',${i})" onpointerup="lpC()" onpointerleave="lpC()" onpointercancel="lpC()">${textoH(bcat,x.v)}${x.src==="mia"?" <small>· mía</small>":""}</span>${cp?`<select aria-label="Intensidad" onchange="metaCarta('${bcat}',${i},'niv',this.value)">${["Suave","Calentando","Extremo"].map(v=>`<option value="${v}" ${(x.niv||"Suave")===v?"selected":""}>${v}</option>`).join("")}</select><button class="pic ${x.pic?"on":""}" aria-pressed="${!!x.pic}" aria-label="Picante" onclick="metaCarta('${bcat}',${i},'pic')">🌶</button>`:""}</div>`).join("")};
let avisada=null;
function formCarta(cat,n){avisada=null;const it=n>=0?lista(cat)[n]:null,g=cat==="genio",extra=CON_PIC.includes(cat)&&(!it||it.src==="mia");
 modal(`<h3>${it?"Editar carta":"Nueva carta"}</h3><textarea id="ct" rows="3" placeholder="${g?"Pregunta":"Texto de la carta"}">${esc(it?(g?it.v[0]:it.v):"")}</textarea>${g?`<textarea id="ca" rows="2" placeholder="Respuesta">${esc(it?it.v[1]:"")}</textarea>`:""}<div id="dupmsg"></div>`+
 ""+
 `<div id="avRep"></div><button id="gcBtn" class="big pri" onclick="guardarCarta('${cat}',${n})">Guardar</button><button class="big" onclick="close_()">Cancelar</button>`)}
function parecida(cat,t,it){const n=norm(cat,cat==="genio"?[t]:t),m=bg(n),tt=Math.max(n.length-1,0);
 for(const x of lista(cat)){if(it&&x.src===it.src&&(x.src==="mia"?x.i===it.i:x.k===it.k))continue;const nx=norm(cat,x.v);if(nx===n||dice2(m,tt,bg(nx),Math.max(nx.length-1,0))>=.85)return{x,n}}return null}
function buscaDup(cat,v,it){const n=norm(cat,v),m=bg(n),t=Math.max(n.length-1,0);
 for(const x of lista(cat)){if(it&&((it.src==="mia"&&x.src==="mia"&&x.i===it.i)||(it.src==="base"&&x.src==="base"&&x.k===it.k)))continue;
  const n2=norm(cat,x.v);if(n2===n)return x;const m2=bg(n2),t2=Math.max(n2.length-1,0);if(t2<=t*1.35+2&&t<=t2*1.35+2&&dice2(m,t,m2,t2)>=.85)return x}return null}
function guardarCarta(cat,n){const t=$("#ct").value.trim(),g=cat==="genio",a=g?$("#ca").value.trim():"";if(!t||(g&&!a))return;
 const b=bib(),it=n>=0?lista(cat)[n]:null,niv="Suave",pic=false;
 if(!it)(b.mias[cat]=b.mias[cat]||[]).push({t,a,niv,pic,ts:Date.now()});
 else if(it.src==="mia")Object.assign(b.mias[cat][it.i],{t,a,ts:Date.now()});
 else{(b.ed[cat]=b.ed[cat]||{})[it.k]=g?[t,a]:t;((b.edt=b.edt||{})[cat]=b.edt[cat]||{})[it.k]=Date.now()}
 aplicarBiblio();save();close_();render()}
function confirmarBorrar(cat,n){if(lista(cat).length<=1)return modal('<p>Debe quedar al menos una carta.</p><button class="pri" onclick="close_()">Vale</button>');
 modal(`<p>¿Eliminar esta carta?</p><button class="pri" onclick="borrarCarta('${cat}',${n});close_()">Eliminar</button> <button onclick="close_()">Cancelar</button>`)}
function quitarItem(cat,it){const b=bib();if(it.src==="base")(b.oc[cat]=b.oc[cat]||[]).push(it.k);else{const q=it.o?b.mias[cat].indexOf(it.o):it.i;if(q>=0)b.mias[cat].splice(q,1)}aplicarBiblio();save()}
function borrarCarta(cat,n){quitarItem(cat,lista(cat)[n]);render()}
/* repetidas: se normaliza (mayúsculas, tildes, signos, espacios) y se compara la similitud */
let REP=[];
const norm=(cat,v)=>(cat==="genio"?v[0]:v).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9ñ ]/g," ").replace(/\s+/g," ").trim();
const bg=s=>{const m=new Map();for(let i=0;i<s.length-1;i++){const x=s.slice(i,i+2);m.set(x,(m.get(x)||0)+1)}return m};
function dice2(A,ta,B,tb){let n=0;for(const[k,v]of A){const w=B.get(k);if(w)n+=v<w?v:w}return ta+tb?2*n/(ta+tb):0}
function buscarRep(){REP=[];const rb=bib().repBase,ign=bib().ign;LIB.forEach(([cat,nom_])=>{const L=lista(cat).map(x=>{const n=norm(cat,x.v),m=bg(n);return{...x,n,m,t:Math.max(n.length-1,0)}});
 L.sort((p,q)=>p.t-q.t);
 for(let i=0;i<L.length;i++){const A=L[i];for(let j=i+1;j<L.length;j++){const B=L[j];if(B.t>A.t*1.35+2)break;if((A.ts||0)<=rb&&(B.ts||0)<=rb)continue;
  if(A.n===B.n||dice2(A.m,A.t,B.m,B.t)>=.85){if(ign.includes(cat+"|"+A.n+"|"+B.n)||ign.includes(cat+"|"+B.n+"|"+A.n))continue;REP.push({cat,nom:nom_,a:A,b:B})}}}})}
function repIr(){REP=null;go('rep');setTimeout(()=>{buscarRep();if(view==='rep')render()},40)}
VISTAS.rep=()=>{if(REP===null)return `<h2>Repetidas</h2><div class="panel">Buscando…</div>`;const r=REP[0];if(!r)return `<button onclick="go('biblio')">← Volver</button><h2>Repetidas</h2><div class="panel">No hay cartas repetidas.</div>`;
 return `<button onclick="go('biblio')">← Volver</button><h2>Repetidas</h2><p>${r.nom} · quedan ${REP.length}</p><div class="vs"><div class="panel">${textoH(r.cat,r.a.v)}</div><div class="panel">${textoH(r.cat,r.b.v)}</div></div><button class="big pri" onclick="elimRep(0)">Eliminar la izquierda</button><button class="big pri" onclick="elimRep(1)">Eliminar la derecha</button><button class="big" onclick="mantenerRep()">Mantener ambas</button>`};
function elimRep(l){const r=REP[0],x=l?r.b:r.a;quitarItem(r.cat,x);REP=REP.filter(q=>q.a!==x&&q.b!==x);render()}
function mantenerRep(){const r=REP[0];bib().ign.push(r.cat+"|"+r.a.n+"|"+r.b.n);REP.shift();save();render()}

function selT(i){if(!SEL)return;SEL.has(i)?SEL.delete(i):SEL.add(i);render()}
function selBorrar(cat){const L=lista(cat);if(!SEL||!SEL.size)return;if(L.length-SEL.size<1)return modal('<p>Debe quedar al menos una carta.</p><button class="pri" onclick="close_()">Vale</button>');
 modal(`<p>¿Eliminar ${SEL.size} cartas?</p><button class="big pri" onclick="selHecho('${cat}')">Eliminar</button><button class="big" onclick="close_()">Cancelar</button>`)}
function selHecho(cat){const L=lista(cat),its=[...SEL].map(i=>L[i]).filter(Boolean);
 its.filter(x=>x.src==="mia").sort((a,b)=>b.i-a.i).forEach(x=>quitarItem(cat,x));its.filter(x=>x.src!=="mia").forEach(x=>quitarItem(cat,x));SEL=null;close_();render()}
{const g0=go;go=function(v){if(v!=="bcat")SEL=null;return g0.apply(this,arguments)}}

/* ---------- Copia de seguridad de la biblioteca (IndexedDB) + almacenamiento persistente ---------- */
(function(){let t=null;
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 const abre=()=>new Promise((ok,ko)=>{try{const r=indexedDB.open("kalyzro_bib",1);r.onupgradeneeded=()=>r.result.createObjectStore("k");r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}});
 const vacia=b=>!b||(!Object.values(b.mias||{}).some(a=>a&&a.length)&&!Object.values(b.oc||{}).some(a=>a&&a.length)&&!Object.keys(b.ed||{}).some(k=>Object.keys(b.ed[k]||{}).length)&&!Object.keys(b.meta||{}).some(k=>Object.keys(b.meta[k]||{}).length));
 window.bibCopia=()=>{clearTimeout(t);t=setTimeout(async()=>{try{const d=await abre();const b=S.bib;const tx=d.transaction("k","readwrite");if(vacia(b)&&!(S.bibBorrada))tx.objectStore("k").delete("bib");else tx.objectStore("k").put(JSON.stringify(b),"bib")}catch(e){}},400)};
 (async()=>{try{if(!vacia(S.bib))return bibCopia();const d=await abre();const r=d.transaction("k").objectStore("k").get("bib");r.onsuccess=()=>{try{if(!r.result)return;const b=JSON.parse(r.result);if(vacia(b)||!vacia(S.bib))return;S.bib=b;aplicarBiblio();save();if(typeof render==="function")render()}catch(e){}}}catch(e){}})()})();
