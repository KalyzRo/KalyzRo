// Beber y Sufrir. Para añadir un minijuego: otra entrada en JUEGOS con nombre, reset() y html().
const JUEGOS={};
let bs=null,E={},timers=[];
const wait=(f,ms)=>timers.push(setTimeout(f,ms));
function bsStop(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]}
function bsOpen(k){bsStop();bs=k;JUEGOS[k].reset();view="bsg";render();scrollTo(0,0)}
function bsVolver(){
 if(E.sucio)return JUEGOS[bs].reset();
 if(bs==="cara"&&E.res&&!E.fin)E.res=null;
 if(bs==="moneda"){if(E.paso===4)E.paso=3;S.turn=E.paso===1?E.q:E.paso===2?E.r:E.m}
 if(bs==="bomba"&&E.estado==="on")E.estado="listo"}
function bsHtml(){return gameTop()+`<h2>${JUEGOS[bs].nombre}</h2>`+JUEGOS[bs].html()}
const nom=i=>esc(S.players[i].name);
// suma 1 trago a varios y devuelve la lista y los avisos (agua, cubata)
function beben(ids){const avisos=ids.map(i=>add(i,"tragos",1,true)).join("");
 return ids.length?`<p><b>Beben:</b> ${ids.map(nom).join(", ")}</p>${avisos}`:"<p>No bebe nadie.</p>"}
const lado=()=>Math.random()<.5?"cara":"cruz";
const LADO={cara:"Cara",cruz:"Cruz"};

const moneda=(res,gira)=>`<div class="moneda ${gira?"gira-"+res:""}" ${!gira&&res==="cruz"?'style="transform:rotateY(180deg)"':""}><div>${CARA}</div><div class="atras">${CRUZ}</div></div>`;

JUEGOS.cara={nombre:"Cara o Cruz",
 reset(){E={ap:{},res:null,fin:false,msg:""}},
 html(){const todos=S.players.every((_,i)=>E.ap[i]);
  let o=E.res?moneda(E.res,!E.fin):`<button class="boton-moneda" aria-label="Lanzar la moneda" ${todos?"":"disabled"} onclick="lanzar()">${moneda(null)}</button><p>${todos?"Toca la moneda para lanzarla":"Apostad todos y tocad la moneda"}</p>`;
  if(E.fin)return o+`<div class="panel"><h3>Ha salido ${LADO[E.res]}</h3>${E.msg}</div><button class="big pri" onclick="bsOpen('cara')">Otra vez</button>`;
  if(E.res)return o+"<p>La moneda está en el aire…</p>";
  return o+S.players.map((p,i)=>`<div class="row panel">${tok(p.e)}<span>${esc(p.name)}</span>${["cara","cruz"].map(l=>`<button class="op ${E.ap[i]===l?"sel":""}" aria-pressed="${E.ap[i]===l}" onclick="apostar(${i},'${l}')">${LADO[l]}</button>`).join("")}</div>`).join("").replace(/^/,'<div class="apuestas">')+"</div>"}};
function apostar(i,v){E.ap[i]=v;render()}
function lanzar(){if(E.res)return;E.res=lado();render();scrollTo(0,0);
 wait(()=>{E.msg=beben(S.players.map((_,i)=>i).filter(i=>E.ap[i]&&E.ap[i]!==E.res));E.fin=true;render()},1600)}

/* Carrera de caballos */
function punto(r,t){const a=55,L=4*a+2*Math.PI*r;let d=t*L,cx=180,cy=135;
 if(d<a)return[cx+d,cy+r];d-=a;
 if(d<Math.PI*r){const q=d/r;return[cx+a+r*Math.sin(q),cy+r*Math.cos(q)]}d-=Math.PI*r;
 if(d<2*a)return[cx+a-d,cy-r];d-=2*a;
 if(d<Math.PI*r){const q=d/r;return[cx-a-r*Math.sin(q),cy-r*Math.cos(q)]}d-=Math.PI*r;
 return[cx-a+d,cy+r]}
function pista(pasos){const radios=[112,92,72,52];
 const ov=(r,f,s,w)=>`<rect x="${125-r}" y="${135-r}" width="${110+2*r}" height="${2*r}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const arbol=(x,y)=>`<path d="M${x} ${y}v12" stroke="#6b3f1d" stroke-width="4"/><circle cx="${x}" cy="${y-3}" r="10" fill="#2f7d32"/><circle cx="${x-4}" cy="${y-6}" r="5" fill="#4aa24d"/>`;
 return `<svg class="pista-svg" viewBox="0 0 360 270"><rect width="360" height="270" rx="16" fill="#7cb85a"/>${ov(122,"#e2bd7a","#fff",3)}${[102,82,62].map(r=>ov(r,"none","#fff",1.5)).join("")}${ov(42,"#7cb85a","#fff",3)}${[122,42].map(r=>ov(r,"none","#a8895a",3).replace("/>",' stroke-dasharray="1 8"/>')).join("")}${[[18,18],[342,18],[18,244],[342,244],[130,128],[180,122],[232,128]].map(a=>arbol(...a)).join("")}<path d="M187 177V257" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>${Array.from({length:20},(_,i)=>`<rect x="${158+(i%2)*4}" y="${177+i*4}" width="4" height="4" fill="#111"/><rect x="${158+(1-i%2)*4}" y="${177+i*4}" width="4" height="4" fill="#fff"/>`).join("")}<text x="214" y="170" font-size="11" font-weight="900" fill="#fff">SALIDA ▸</text><text x="132" y="170" font-size="11" font-weight="900" fill="#fff">META</text>${pasos.map((n,p)=>{const r=radios[p],L=220+2*Math.PI*r,[x,y]=punto(r,(14+n*(L-18)/6)/L);return `<g transform="translate(${x-8} ${y-12}) scale(.19)">${naipe(11,p)}</g>`}).join("")}</svg>`}
JUEGOS.caballos={nombre:"Carrera de Caballos",
 reset(){const m=[];for(let p=0;p<4;p++)for(const n of[1,2,3,4,5,6,7,10,11,12])m.push([n,p]);
  for(let i=m.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[m[i],m[j]]=[m[j],m[i]]}
  E={ap:{},mazo:m,pasos:[0,0,0,0],carta:null,msg:"",en:false,gana:null}},
 html(){if(!E.en){const todos=S.players.every((_,i)=>E.ap[i]!==undefined);
   return "<p>Cada jugador apuesta por un palo.</p>"+S.players.map((p,i)=>`<div class="panel"><div>${tok(p.e)} <b>${esc(p.name)}</b></div><div class="palos">${PALOS.map((n,k)=>`<button class="op ${E.ap[i]===k?"sel":""}" aria-pressed="${E.ap[i]===k}" onclick="apostar(${i},${k})"><svg viewBox="-15 -15 30 30" width="30" height="30">${figura(k,0,0,1)}</svg><br>${n}</button>`).join("")}</div></div>`).join("")+`<button class="big pri" ${todos?"":"disabled"} onclick="E.en=true;render();scrollTo(0,0)">A la pista</button>`}
  let o=pista(E.pasos)+`<p>${PALOS.map((n,p)=>`<span>${n} ${E.pasos[p]}/6</span>`).join(" · ")}</p>`;
  o+=E.gana===null?`<button class="big pri" onclick="sacar()">Sacar carta</button>`:`<div class="panel"><h3>¡Ganan ${PALOS[E.gana]}!</h3><p>${ganadores()}</p></div><button class="big pri" onclick="bsOpen('caballos')">Otra carrera</button>`;
  if(E.carta)o+=`<svg class="naipe" viewBox="0 0 100 150" aria-label="${E.carta[0]} de ${PALOS[E.carta[1]]}">${naipe(...E.carta)}</svg><div class="panel"><b>${E.carta[0]} de ${PALOS[E.carta[1]]}</b>${E.msg}</div>`;
  return o}};
function ganadores(){const g=S.players.map((_,i)=>i).filter(i=>E.ap[i]===E.gana);return g.length?`${g.map(nom).join(", ")}: repartid 3 tragos cada uno.`:"Nadie había apostado por este palo."}
function sacar(){if(E.gana!==null)return;E.carta=E.mazo.pop();const p=E.carta[1];E.pasos[p]++;
 E.msg=beben(S.players.map((_,i)=>i).filter(i=>E.ap[i]!==undefined&&E.ap[i]!==p));
 if(E.pasos[p]>=6)E.gana=p;render()}

/* El juego de la moneda */
function anillo(marcas,onclick,bloq){const n=S.players.length;
 return `<div class="anillo"><div class="centro">${CARA}</div>${S.players.map((p,i)=>{const a=2*Math.PI*i/n-Math.PI/2;
 return `<button class="${marcas.sel===i?"sel":""}" style="left:${50+39*Math.cos(a)}%;top:${50+39*Math.sin(a)}%" ${onclick&&!bloq.includes(i)?`onclick="${onclick}(${i})"`:"disabled"}>${tok(p.e)}<br>${esc(p.name)}<br>${marcas.q===i?"🗣️":""}${marcas.r===i?"🎯":""}${marcas.m===i?"🪙":""}</button>`}).join("")}</div>`}
let preguntador=0;
JUEGOS.moneda={nombre:"El Juego de la Moneda",
 reset(){preguntador%=S.players.length;E={paso:1,q:preguntador,r:null,m:null,lado:null,res:null,msg:""};S.turn=E.q},
 html(){const{paso,q,r,m}=E;
  if(paso===1)return `<p><b>${nom(q)}</b>, toca a quién quieres preguntar.</p>`+anillo({q,sel:r},"elegirR",[q])+(r===null?"":`<div class="panel">Susurra la pregunta al oído de <b>${nom(r)}</b>.</div><button class="big pri" onclick="E.paso=2;S.turn=E.r;render()">Ya se la he dicho</button>`);
  if(paso===2)return `<p><b>${nom(r)}</b>, toca a quién encaja con la pregunta.</p>`+anillo({q,r,m,sel:m},"elegirM",[r])+`<button class="big pri" ${m===null?"disabled":""} onclick="E.paso=3;S.turn=E.m;render()">Entregar la moneda</button>`;
  if(paso===3)return `<p><b>${nom(m)}</b>, elige lado y lanza.</p>`+moneda(null)+["cara","cruz"].map(l=>`<button class="op ${E.lado===l?"sel":""}" aria-pressed="${E.lado===l}" onclick="E.lado='${l}';render()">${LADO[l]}</button> `).join("")+`<button class="big pri" ${E.lado?"":"disabled"} onclick="tirarM()">Lanzar</button>`;
  if(paso===4)return moneda(E.res,true)+"<p>La moneda está en el aire…</p>";
  return moneda(E.res)+`<div class="panel"><h3>Ha salido ${LADO[E.res]}</h3>${E.msg}</div><button class="big pri" onclick="preguntador=E.m;bsOpen('moneda')">Siguiente ronda</button>`}};
function elegirR(i){E.r=i;render()}
function elegirM(i){E.m=E.m===i?null:i;render()}
function tirarM(){if(E.paso!==3)return;E.res=lado();E.paso=4;render();
 wait(()=>{E.msg=E.res===E.lado?`<p>¡Acierto! <b>${nom(E.q)}</b>, di la pregunta en voz alta.</p>`:`<p>Fallo: la pregunta queda en secreto.</p>${beben([E.m])}`;E.paso=5;render()},1600)}

/* La bomba */
const TMP=k=>(S.tm&&S.tm[k])||({bomba:5,genio:7,mimica:60})[k];
const bombaSvg=n=>`<svg class="bomba" viewBox="0 0 100 100"${typeof E==="object"&&E.pausa&&n!==undefined?' style="opacity:.45"':""}><circle cx="45" cy="60" r="33" fill="#1b1b24"/><circle cx="33" cy="48" r="9" fill="#fff" opacity=".3"/><path d="M58 24l12 9-7 9-12-9z" fill="#44445a"/><path d="M68 29q6-18 20-12" stroke="#c9a26b" stroke-width="4" fill="none"/><path d="M88 5l3 8 8-3-4 8 5 5-9 1-1 9-5-8-8 3 4-8-5-6 9 1z" fill="#ffb01f"/>${n===undefined?"":`<text id="crono" x="45" y="72" font-size="30" font-weight="900" fill="#ffd25a" stroke="#000" stroke-width="1" paint-order="stroke" text-anchor="middle">${n}</text>`}</svg>`;
let mazoBomba=[];
JUEGOS.bomba={nombre:"La Bomba",
 reset(){if(!mazoBomba.length)mazoBomba=mezcla(CARTAS.bomba);E={cat:mazoBomba.pop(),estado:"listo",t:TMP("bomba"),msg:""};S.turn%=S.players.length},
 html(){const q=nom(S.turn);
  let o=`<div class="card">${esc(E.cat)}</div>${bombaSvg(E.estado==="on"?E.t:undefined)}`;
  if(E.estado==="listo")return o+`<p>Empieza <b>${q}</b>. Tienes ${TMP('bomba')} segundos para decir una palabra y pasar.</p><button class="big pri" onclick="encender()">Encender la bomba</button>`;
  if(E.estado==="on")return o+`<p>La tiene <b>${q}</b></p><button class="big pri" onclick="pasar()">Pasar bomba</button>`;
  return `<div class="boom">¡BOOM!</div><div class="panel">${E.msg}</div><button class="big pri" onclick="bsOpen('bomba')">Otra bomba</button>`}};
function encender(){if(E.estado!=="listo")return;E.estado="on";E.fin=Date.now()+TMP('bomba')*1000;E.t=TMP('bomba');E.pausa=false;bombaLoop();render()}
function bombaToggle(){if(bs!=="bomba"||E.estado!=="on")return;if(E.pausa){E.pausa=false;E.fin=Date.now()+E.resto;bombaLoop()}else{E.resto=Math.max(0,E.fin-Date.now());E.pausa=true;bsStop()}const e=document.querySelector("svg.bomba");if(e)e.style.opacity=E.pausa?.45:""}
function bombaLoop(){
 timers.push(setInterval(()=>{const t=Math.ceil((E.fin-Date.now())/1000);
  if(t<=0)return explota();
  if(t!==E.t){E.t=t;$("#crono").textContent=t;if(navigator.vibrate)navigator.vibrate(60)}},100));}
function pasar(){if(E.pausa){E.pausa=false;bombaLoop()}else if(Date.now()>=E.fin)return explota();S.turn=(S.turn+1)%S.players.length;E.t=TMP('bomba');E.fin=Date.now()+TMP('bomba')*1000;render()}
function explota(){bsStop();E.estado="boom";E.msg=beben([S.turn]);if(navigator.vibrate)navigator.vibrate([300,100,300]);render()}
