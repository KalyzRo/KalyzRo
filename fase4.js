// Equipos, Tablero, Versus y Alcohol y Romance
const mezcla0=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* cartas de usuario (creadas o editadas): salen antes, intercaladas cada 1-2 cartas del juego. Los mazos se sacan con pop(), de ahí el reverse */
const USR=new Set(),USRA=new WeakSet();
const esUsr=x=>x!==null&&typeof x==="object"?USRA.has(x):USR.has(x);
const mezcla=a=>{const L=[...a];if(!USR.size)return mezcla0(L);const U=L.filter(esUsr);if(!U.length||U.length===L.length)return mezcla0(L);
 const u=mezcla0(U),r=mezcla0(L.filter(x=>!esUsr(x))),o=[];
 while(u.length){o.push(u.shift());const n=1+(Math.random()*2|0);for(let k=0;k<n&&r.length;k++)o.push(r.shift())}
 return o.concat(r).reverse()};
const mazos={};
function robar(id,lista){if(!mazos[id]||!mazos[id].length)mazos[id]=mezcla(lista);return mazos[id].pop()}
function poner(txt,p){const o=mezcla(S.players.filter(x=>x!==p))[0];return conTragos(txt.replaceAll("{P1}",p.name).replaceAll("{P2}",o?o.name:""))}
const sumar=(ps,n=1)=>ps.map(p=>add(S.players.indexOf(p),"tragos",n,true)).join("");
const opcion=(sel,txt,fn)=>`<button class="op ${sel?"sel":""}" aria-pressed="${sel}" onclick="${fn}">${txt}</button>`;
function sorteo(pesos){const t=Object.values(pesos).reduce((a,b)=>a+b,0);let x=Math.random()*t;for(const k in pesos){x-=pesos[k];if(x<0)return k}return Object.keys(pesos)[0]}

/* ---------- Equipos ---------- */
const NOMBRES_EQ=["Los Sin Filtro","Resaca Mañanera","La Última Ronda","Hielo y Limón","Los del Fondo","Plan Improvisado","Sin Cobertura","Los Madrugadores","Los Gañanes","Los Desgraciados","Las Leyendas","Los Cracks","Los Sin Vergüenza","Los Tambaleantes","Los Pesados","Los Cuñados","Los Intocables","Los Mala Influencia","Los Fiesteros","Los Insoportables","Los Mitómanos","Las Fieras","Los Chiflados","Los Trasnochadores","Los Sin Remedio","Los Pringaos","Los Imparables","Los Borrachuzos","Los Descontrolados","Los Cantamañanas"];
let EQ={n:2,lista:[],luego:null};
function repartir(){const n=EQ.n=Math.max(2,Math.min(EQ.n,S.players.length,8));const nombres=mezcla(NOMBRES_EQ);
 EQ.lista=Array.from({length:n},(_,i)=>({nombre:(window.i18nT?i18nT(nombres[i]):nombres[i]),m:[]}));mezcla(S.players).forEach((p,i)=>EQ.lista[i%n].m.push(p))}
// mantiene los equipos al día si entra o sale alguien
function sincronizar(){EQ.lista.forEach(e=>e.m=e.m.filter(p=>S.players.includes(p)));EQ.lista=EQ.lista.filter(e=>e.m.length);if(!EQ.lista.length)return;
 S.players.filter(p=>!EQ.lista.some(e=>e.m.includes(p))).forEach(p=>{const min=Math.min(...EQ.lista.map(e=>e.m.length));mezcla(EQ.lista.filter(e=>e.m.length===min))[0].m.push(p)});
 for(let k=0;k<30;k++){const o=[...EQ.lista].sort((a,b)=>a.m.length-b.m.length),menor=o[0],mayor=o[o.length-1];if(mayor.m.length-menor.m.length<=1)break;const q=mezcla(mayor.m)[0];mayor.m.splice(mayor.m.indexOf(q),1);menor.m.push(q)}}
function pedirEquipos(luego){EQ.luego=luego;repartir();go("equipos")}
VISTAS.equipos=()=>gameTop()+`<h2>Equipos</h2><div>${Array.from({length:Math.min(8,S.players.length)-1},(_,i)=>opcion(EQ.n===i+2,i+2,`EQ.n=${i+2};repartir();render()`)).join(" ")}</div><div class="dos">${EQ.lista.map((e,i)=>`<div class="panel"><input aria-label="Nombre del equipo ${i+1}" maxlength="22" value="${esc(e.nombre)}" onchange="EQ.lista[${i}].nombre=this.value.trim()||EQ.lista[${i}].nombre"><div>${e.m.map(p=>esc(p.name)).join(", ")}</div></div>`).join("")}</div><button class="big" onclick="repartir();render()">Mezclar</button><button class="big pri" onclick="EQ.luego()">Listo</button>`;

/* Classic por equipos: los turnos van alternando de equipo */
let clasicoEquipos=false;
function ordenEquipos(){sincronizar();const o=[],max=Math.max(...EQ.lista.map(e=>e.m.length));
 for(let v=0;v<max;v++)EQ.lista.forEach(e=>o.push(e.m[v%e.m.length]));return o}
function verEq(n){const e=EQ.lista.find(x=>x.nombre===n);if(!e)return;modal(`<h3>${esc(e.nombre)}</h3><p>Participantes</p><div class="panel">${e.m.map(p=>`<div>${esc(p.name)}</div>`).join("")}</div><button class="big pri" onclick="close_()">Cerrar</button>`)}
const eqL=n=>`<a class="eqv" role="button" tabindex="0" onclick="verEq('${String(n).replace(/'/g,"\\'")}')">${esc(n)}</a>`;
const equipoDe=p=>{const e=EQ.lista.find(x=>x.m.includes(p));return e?e.nombre:""};
let pasoEquipo=0;

/* ---------- Tablero ---------- */
const CAS={yonunca:["Yo Nunca","","YN"],vor:["Verdad o Reto","","VR"],camarero:["Camarero","","CA"],genio:["Genio y Borracho","","GB"],popular:["EresPopular","","EP"],prefieres:["¿Qué prefieres?","","QP"],picante:["Picante","","PI"],versus:["Versus","","VS"]};
const ESP={cambio:["Intercambio","#0f8b8d","⇄"],todos:["Todos beben","#c9820a","★"],levanta:["Levantarse","#c9820a","↑"],ex:["El ex","#c9820a","♥"],culo:["Toque rápido","#c9820a","☛"],quieto:["Estatua","#c9820a","■"],rojo:["Prenda roja","#c9820a","●"],impar:["Edad impar","#c9820a","#"],solteros:["Solteros","#c9820a","1"],pareja:["Parejas","#c9820a","2"],pico:["Dar un pico","#c9820a","❤"],copa:["Copa llena","#c9820a","◗"],condon:["Preservativo","#c9820a","◊"],fuerte:["Más fuerte","#c9820a","▲"],virgen:["Más virgen","#c9820a","○"],fantasma:["Más fantasma","#c9820a","☁"]};
/* texto, chupitos y, si procede, "libra" (se marca a quien se salva y bebe el resto). todos/culo no piden marcar */
const ESPT={todos:["¡Todos beben 1 chupito!"],levanta:["El último en levantarse bebe 2 chupitos.",2],ex:["El último en decir el nombre de su ex bebe 3 chupitos.",3],culo:["El primero en tocar un culo que no sea el suyo reparte 4 chupitos."],quieto:["El primero que se mueva bebe 2 chupitos.",2],rojo:["Quien lleve una prenda roja se libra; el resto bebe 1 chupito.",1,"libra"],impar:["Quien tenga una edad impar bebe 1 chupito.",1],solteros:["Los solteros beben 3 chupitos por estar solos.",3],pareja:["Quien tenga pareja bebe 1 chupito, por presumido.",1],condon:["Quien tenga un preservativo bebe 2 chupitos, a ver si lo usas.",2],fuerte:["El/la más fuerte reparte 2 chupitos."],virgen:["El/la más virgen bebe 3 chupitos.",3],fantasma:["El/la más fantasma reparte 2 chupitos."],pico:["Todos deben dar un pico a alguien. Quien no lo haga bebe 3 chupitos.",3],copa:["Quien tenga la copa más llena la vacía hasta la mitad."]};
const CHUP={1:"+1 chupito",2:"+2 chupitos",3:"+3 chupitos"};
let cfg={n:69,equipos:false,mix:{yonunca:25,vor:25,camarero:15,genio:20,popular:15,prefieres:10,picante:0,versus:20}},TB=null;
const mixActivo=()=>Object.keys(cfg.mix).filter(k=>cfg.equipos||k!=="versus").reduce((o,k)=>(o[k]=cfg.mix[k],o),{});
function pctM(m,k){const t=Object.values(m).reduce((a,b)=>a+b,0);return (t?Math.round(m[k]*100/t):0)+"%"}
function mover(k,v){cfg.mix[k]=+v;const m=mixActivo();document.querySelectorAll("[data-m] .mp").forEach(s=>s.textContent=pctM(m,s.parentNode.dataset.m));$("#jugar").disabled=!Object.values(m).some(x=>x>0)}
VISTAS.tabcfg=()=>{const m=mixActivo();return gameTop()+`<h2>Tablero</h2>${TB&&!TB.gana?`<button class="big" onclick="go('tablero')">Continuar partida</button>`:""}<p>Casillas</p><div>${[48,69,90].map(n=>opcion(cfg.n===n,n,`cfg.n=${n};render()`)).join(" ")}</div><p></p><div>${opcion(!cfg.equipos,"Individual","cfg.equipos=false;render()")} ${opcion(cfg.equipos,"Por equipos","cfg.equipos=true;render()")}</div><div class="panel dos">${Object.keys(m).map(k=>`<label class="mix" style="border-left:8px solid ${COL(k)};padding-left:8px"><span data-m="${k}"><span class="mn">${CAS[k][0]}</span> <span class="mp">${pctM(m,k)}</span></span><input type="range" min="0" max="100" step="5" value="${m[k]}" oninput="mover('${k}',this.value)"></label>`).join("")}</div><button id="jugar" class="big pri" ${Object.values(m).some(x=>x>0)?"":"disabled"} onclick="cfg.equipos?pedirEquipos(crearTablero):crearTablero()">Empezar partida</button>`};
function crearTablero(){const m=mixActivo(),esp=mezcla(Object.keys(ESP).filter(k=>k!=="cambio"||S.players.length>1));
 let ie=0;const casillas=Array.from({length:cfg.n-1},(_,i)=>i%5===4?esp[ie++%esp.length]:sorteo(m));
 TB={n:cfg.n,casillas,equipos:cfg.equipos,turno:0,fase:"listo",gana:null,vis:null,dado:1,usadas:[],
  fichas:cfg.equipos?EQ.lista.map(e=>({eq:e,pos:0,v:0})):S.players.map(p=>({p,pos:0,v:0}))};go("tablero")}
function fichasAlDia(){if(TB.equipos){sincronizar();TB.fichas=TB.fichas.filter(f=>EQ.lista.includes(f.eq))}
 else{TB.fichas=TB.fichas.filter(f=>S.players.includes(f.p));S.players.forEach(p=>{if(!TB.fichas.some(f=>f.p===p))TB.fichas.push({p,pos:0,v:0})})}
 TB.turno%=TB.fichas.length}
function verFicha(i){const f=TB.fichas[i];if(!f)return;const mem=TB.equipos?f.eq.m:[f.p];
 modal(`<h3>${nombreF(f)}</h3><p>${TB.equipos?"Participantes":"Jugador"} · casilla ${f.pos}/${TB.n}</p><div class="panel">${mem.map(p=>`<div>${esc(p.name)}</div>`).join("")||"Sin participantes"}</div><button class="big pri" onclick="close_()">Cerrar</button>`)}
const nombreF=f=>esc(TB.equipos?f.eq.nombre:f.p.name);
const activo=f=>TB.equipos?f.eq.m[f.v%f.eq.m.length]:f.p;
/* ---------- Tablero cenital: espiral cuadrada ---------- */
function rejilla(n){let mejor=null;
 for(let C=5;C<=9;C++)for(let R=C;R<=C+3;R++){const sob=C*R-n;if(sob>=3&&sob<=10){const pen=Math.abs(R/C-1.2)+sob*.02;if(!mejor||pen<mejor.pen)mejor={C,R,pen}}}
 if(!mejor)mejor={C:8,R:9};
 const{C,R}=mejor,vis=Array.from({length:R},()=>Array(C).fill(false)),cel=[];let x=0,y=R-1,d=0;const D=[[1,0],[0,-1],[-1,0],[0,1]];
 for(let i=0;i<n;i++){cel.push({x,y});vis[y][x]=true;let[dx,dy]=D[d],nx=x+dx,ny=y+dy;
  if(nx<0||ny<0||nx>=C||ny>=R||vis[ny][nx]){d=(d+1)%4;[dx,dy]=D[d];nx=x+dx;ny=y+dy}x=nx;y=ny}
 const resto=[];for(let j=0;j<R;j++)for(let i=0;i<C;i++)if(!vis[j][i])resto.push({x:i,y:j});
 return{C,R,cel,resto}}
const TIPOS_GLIFO=Object.fromEntries(Object.keys(ESP).map(k=>[k,"★"]));
var dorado,TF,TF2,TE,TM,TM2;
function tabCol(){dorado=COL("tab_borde");TF=COL("tab_fondo");TF2=mixc(TF,"w",.14);TE=COL("tab_esp");TM=COL("tab_meta");TM2=mixc(TM,"b",.6)}
tabCol();
function iconoFrame(t,x,y){const l=`stroke="${dorado}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
 const g={martini:`<path d="M-6-6H6L0 2ZM0 2V8M-4 8H4" ${l}/><circle cx="3" cy="-6" r="1.4" fill="${dorado}"/>`,vino:`<path d="M-4-7H4Q4 0 0 1Q-4 0-4-7ZM0 1V8M-3.5 8H3.5" ${l}/>`,whisky:`<path d="M-5-6H5L4 7H-4Z" ${l}/><path d="M-3-1H3" ${l}/>`,luna:`<path d="M3-7A7 7 0 1 0 6 3A6 6 0 0 1 3-7Z" ${l}/>`,estrella:`<path d="M0-7L1.6-1.6 7 0 1.6 1.6 0 7-1.6 1.6-7 0-1.6-1.6Z" fill="${dorado}"/>`,chupito:`<path d="M-3-6H3L2 7H-2Z" ${l}/>`}[t];
 return `<g transform="translate(${x} ${y})">${g}</g>`}
function patDefs(k,cs){return `<pattern id="pt_${k}" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="scale(${(cs/38).toFixed(3)})">${patTile(k)}</pattern>`}
const dadoPips={1:[[50,50]],2:[[28,28],[72,72]],3:[[27,27],[50,50],[73,73]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]};
const dadoSvg=n=>`<svg viewBox="0 0 100 100" class="dado-svg"><defs><linearGradient id="dgR" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#e4d2b0"/></linearGradient></defs><rect x="6" y="12" width="88" height="86" rx="20" fill="${TM}"/><rect x="6" y="6" width="88" height="86" rx="20" fill="url(#dgR)" stroke="${dorado}" stroke-width="4"/>${dadoPips[n].map(([x,y])=>`<circle cx="${x}" cy="${y-3}" r="8" fill="#7f1020"/><circle cx="${x-2}" cy="${y-5}" r="2.4" fill="#fff" opacity=".4"/>`).join("")}</svg>`;
function geoTab(){if(!TB.g)TB.g=rejilla(TB.n);const g=TB.g,pad=24,cs=(360-2*pad)/g.C;
 return{...g,pad,cs,W:360,H:g.R*cs+2*pad,cen:p=>({x:pad+(p.x+.5)*cs,y:pad+(p.y+.5)*cs})}}
function tableroSvg(){tabCol();const g=geoTab(),{pad,cs,C,R,W,H}=g;
 const usados=[...new Set(TB.casillas.filter(t=>CAS[t]))];
 const defs=usados.map(k=>patDefs(k,cs)).join("");
 const celdas=g.cel.map((c,i)=>{const x=pad+c.x*cs,y=pad+c.y*cs,t=i===0?"salida":TB.casillas[i-1],esp=!!ESP[t]||t==="salida";
  const col=esp?"${TE}":COL(t),txt=esp?dorado:tx(COL(t)),ico=t==="salida"?"":(ESP[t]?TIPOS_GLIFO[t]:"");
  const base=esp?`<rect x="${x+1.5}" y="${y+1.5}" width="${cs-3}" height="${cs-3}" rx="5" fill="${TE}" stroke="${dorado}" stroke-width="1.6"/><rect x="${x+4}" y="${y+4}" width="${cs-8}" height="${cs-8}" rx="3" fill="none" stroke="${dorado}" stroke-width=".6" opacity=".6"/>`:`<rect x="${x+1.5}" y="${y+1.5}" width="${cs-3}" height="${cs-3}" rx="5" fill="url(#pt_${t})"/><rect x="${x+1.5}" y="${y+1.5}" width="${cs-3}" height="${cs-3}" rx="5" fill="url(#brillo)" stroke="#fff" stroke-opacity=".55" stroke-width="1"/>`;
  const num=t==="salida"?`<path d="M${x+cs*.2} ${y+cs*.5}H${x+cs*.75}M${x+cs*.6} ${y+cs*.32}L${x+cs*.78} ${y+cs*.5}L${x+cs*.6} ${y+cs*.68}" stroke="${dorado}" stroke-width="2.4" fill="none" stroke-linecap="round"/><text x="${x+cs/2}" y="${y+cs*.88}" font-size="${cs*.19}" font-weight="900" fill="${dorado}" text-anchor="middle">SALIDA</text>`
   :esp?`<text x="${x+cs/2}" y="${y+cs*.58}" font-size="${cs*.5}" font-weight="900" fill="${dorado}" text-anchor="middle">${ico}</text><text x="${x+cs-6}" y="${y+cs-6}" font-size="${cs*.2}" font-weight="900" fill="${dorado}" opacity=".85" text-anchor="end">${i}</text>`
   :`<text x="${x+cs/2}" y="${y+cs*.64}" font-size="${cs*.42}" font-weight="900" fill="${txt}" stroke="${txt==="#fff6ec"?"#000":"#fff"}" stroke-opacity=".45" stroke-width="2.4" paint-order="stroke" text-anchor="middle">${i}</text>`;
  return `<g><title>${i}: ${t==="salida"?"Salida":ESP[t]?"Especial":CAS[t][0]}</title>${base}${num}</g>`}).join("");
 // bloque META: todas las casillas libres del centro, con borde dorado solo por fuera
 const rs=g.resto,en=(x,y)=>rs.some(r=>r.x===x&&r.y===y);let borde="";
 const fondo=rs.map(r=>`<rect x="${pad+r.x*cs-.6}" y="${pad+r.y*cs-.6}" width="${cs+1.2}" height="${cs+1.2}" fill="url(#metaG)"/>`).join("");
 rs.forEach(r=>{const x=pad+r.x*cs,y=pad+r.y*cs;if(!en(r.x,r.y-1))borde+=`M${x} ${y}H${x+cs}`;if(!en(r.x,r.y+1))borde+=`M${x} ${y+cs}H${x+cs}`;if(!en(r.x-1,r.y))borde+=`M${x} ${y}V${y+cs}`;if(!en(r.x+1,r.y))borde+=`M${x+cs} ${y}V${y+cs}`});
 const mx=rs.map(r=>r.x),my=rs.map(r=>r.y),bw=Math.max(...mx)-Math.min(...mx)+1,bh=Math.max(...my)-Math.min(...my)+1;
 const cx=pad+(rs.reduce((a,r)=>a+r.x+.5,0)/rs.length)*cs,cy=pad+(rs.reduce((a,r)=>a+r.y+.5,0)/rs.length)*cs,s=Math.min(bw,bh,3)*cs/80*(rs.length<bw*bh?.58:1);
 const idx={};g.cel.forEach((c,i)=>idx[c.x+","+c.y]=i);let vd="";const pts=new Set();
 g.cel.forEach((c,i)=>{const x=pad+c.x*cs,y=pad+c.y*cs;[[1,0,x+cs,y,x+cs,y+cs],[0,1,x,y+cs,x+cs,y+cs]].forEach(([dx,dy,x1,y1,x2,y2])=>{const j=idx[(c.x+dx)+","+(c.y+dy)];if(j!==undefined&&Math.abs(j-i)!==1){vd+=`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;pts.add(x1.toFixed(1)+","+y1.toFixed(1));pts.add(x2.toFixed(1)+","+y2.toFixed(1))}})});
 const vallas=`<path d="${vd}" fill="none" stroke="${TF}" stroke-width="6.6" stroke-linecap="round"/><path d="${vd}" fill="none" stroke="${dorado}" stroke-width="2.8" stroke-linecap="round"/>${[...pts].map(p=>{const[a,b]=p.split(",");return `<circle cx="${a}" cy="${b}" r="3.1" fill="${dorado}" stroke="${TF}" stroke-width="1.3"/>`}).join("")}`;
 const meta=`${fondo}<path d="${borde}" stroke="${dorado}" stroke-width="3" stroke-linecap="round" fill="none"/>
 <g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-30 6L0-40L30 6Z" fill="#ffe58a" opacity=".12"/><ellipse cy="26" rx="20" ry="5" fill="#000" opacity=".4"/><path d="M-16 24h32v-6h-32Z" fill="url(#dor)" stroke="#5d3b03"/><path d="M-4 18h8v-10h-8Z" fill="url(#dor)" stroke="#5d3b03"/><path d="M-19-18Q-19 8 0 12Q19 8 19-18Z" fill="url(#dor)" stroke="#5d3b03" stroke-width="1.2"/><path d="M-19-14Q-29-14-27-4Q-25 4-16 2M19-14Q29-14 27-4Q25 4 16 2" stroke="#d9a21f" stroke-width="3" fill="none"/><ellipse cy="-18" rx="19" ry="5" fill="#7a3008"/><path d="M-12-8Q-12 2-6 7" stroke="#fff" stroke-width="2.4" opacity=".55" fill="none"/><path d="M0-6l2 4.4 4.8.6-3.5 3.3.9 4.7L0 4l-4.2 2.3.9-4.7-3.5-3.3 4.8-.6Z" fill="#b3261e"/><text y="${Math.max(-34,-(bh*cs/2)/s+13+(cy-pad-(Math.min(...my)+bh/2)*cs)/s*0)}" font-family="Georgia,serif" font-size="17" font-weight="900" fill="${dorado}" text-anchor="middle" stroke="#2a0a14" stroke-width="2" paint-order="stroke">META</text></g>
 ${(rs.length<bw*bh?[]:[[-.32,.3],[.32,.36]]).map(([a,b])=>iconoFrame("estrella",cx+a*bw*cs,cy+b*bh*cs)).join("")}`;
 const top=["martini","luna","whisky","estrella","vino","chupito","martini"],adorno=top.map((t,i)=>iconoFrame(t,34+i*(W-68)/6,12)+iconoFrame(top[(i+3)%7],34+i*(W-68)/6,H-12)).join("");
 const meta_={x:cx,y:cy+s*34},ptf=pos=>{const lo=Math.floor(pos),fr=pos-lo,P0=lo>=TB.n?meta_:g.cen(g.cel[lo]),P1=lo+1>=TB.n?meta_:g.cen(g.cel[lo+1]);return fr>0?{x:P0.x+(P1.x-P0.x)*fr,y:P0.y+(P1.y-P0.y)*fr}:P0};TB.pt=ptf;
 const enCas={},fich=TB.fichas.map((f,i)=>{const pos=TB.vis&&TB.vis.i===i?TB.vis.pos:f.pos,k=enCas[pos]=(enCas[pos]||0)+1;
  const ce=ptf(pos),ang=(k-1)*2.1+.6,rr=k===1?0:cs*.2,x=ce.x+rr*Math.cos(ang),y=ce.y+rr*Math.sin(ang),r=Math.max(9,cs*.3);
  return `<g data-f="${i}" class="${i===TB.turno?"fturno":""}">${i===TB.turno?`<circle class="halo" cx="${x}" cy="${y}" r="${r*1.9}" fill="#ffe27a" opacity=".5"/><circle class="halo2" cx="${x}" cy="${y}" r="${r*1.35}" fill="none" stroke="#fff3b0" stroke-width="3"/>`:""}<ellipse cx="${x}" cy="${y+r*.85}" rx="${r}" ry="${r*.38}" fill="#000" opacity=".45"/>${f.p&&f.p.e!==undefined?embG(f.p.e,x-r*1.15,y-r*1.15-1.5,r*2.3):`<circle cx="${x}" cy="${y-1.5}" r="${r}" fill="hsl(${TB.fichas.indexOf(f)*67%360} 80% 46%)" stroke="#fff6ec" stroke-width="2"/><text x="${x}" y="${y+r*.3}" font-size="${r*1.0}" font-weight="900" fill="#fff" text-anchor="middle">${nombreF(f).slice(0,2)}</text>`}</g>`}).sort((a,b)=>a.includes("halo")-b.includes("halo")).join("");
 return `<svg viewBox="0 0 ${W} ${H}" class="tab" role="img" aria-label="Tablero"><defs>${defs}
<linearGradient id="brillo" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="metaG" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${TM}"/><stop offset="1" stop-color="${TM2}"/></linearGradient>
<radialGradient id="fondoT" cx=".5" cy=".5" r=".75"><stop stop-color="${TF2}"/><stop offset="1" stop-color="${TF}"/></radialGradient>
<filter id="sombraC" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="3" stdDeviation="2" flood-opacity=".6"/></filter></defs>
<rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" rx="22" fill="${TF}" stroke="${dorado}" stroke-width="2.4"/><rect x="7" y="7" width="${W-14}" height="${H-14}" rx="17" fill="url(#fondoT)" stroke="${dorado}" stroke-opacity=".5" stroke-width="1"/>
${adorno}<g filter="url(#sombraC)">${celdas}</g>${vallas}${meta}</svg><svg viewBox="0 0 ${W} ${H}" class="tab ov" aria-hidden="true">${fich}</svg>`}
VISTAS.tablero=()=>{tabCol();fichasAlDia();const f=TB.fichas[TB.turno],p=activo(f);
 const jugs=TB.fichas.map((q,i)=>`<div class="jug ${i===TB.turno?"on":""}" role="button" tabindex="0" onclick="verFicha(${i})">${q.p&&q.p.e!==undefined?tok(q.p.e):`<span class="pc" style="background:hsl(${i*67%360} 80% 46%)">${nombreF(q).slice(0,2)}</span>`}<span>${nombreF(q)}</span></div>`).join("");
 const leyenda=Object.keys(CAS).filter(k=>TB.casillas.includes(k)).map(k=>`<span class="ley"><i style="background:${COL(k)}"></i>${CAS[k][0]}</span>`).join("")+`<span class="ley"><i style="background:${TE};border-color:${dorado}"></i>Especial</span>`;
 const dado=TB.gana?"":TB.fase==="dado"?`<div class="dado-b rueda">${dadoSvg(TB.dado)}</div>`:TB.fase==="mueve"&&!TB.cad?`<div class="dado-b quieto">${dadoSvg(TB.dado)}</div>`:TB.fase==="listo"?`<button class="dado-b" aria-label="Tirar el dado" onclick="tirar()">${dadoSvg(TB.dado)}<small>Toca el dado</small></button>`:"";
 return gameTop()+`<div class="jugs">${jugs}</div>${TB.equipos?`<p class="turno-t">Juega ${esc(p.name)}</p>`:""}<div class="mesa">${tableroSvg()}</div><div class="leyenda">${leyenda}</div>`+dado+(TB.fase==="carta"&&TB.oculta?`<button class="big pri" onclick="carta()">Ver carta</button>`:"")+(TB.gana?`<div class="panel"><h3>¡${TB.gana} llega a la META!</h3><p>🏆 Puede ordenar a quien quiera que se acabe la bebida.</p></div><button class="big pri" onclick="go('tabcfg')">Nueva partida</button>`:"")};
function tirar(){if(TB.fase!=="listo"||TB.gana)return;const f=TB.fichas[TB.turno];TB.dado=1+(Math.random()*6|0);TB.cad=0;TB.fase="dado";render();
 const ruta=[];for(let p=f.pos+1,q=f.pos+TB.dado;p<=q;p++)ruta.push(p>TB.n?2*TB.n-p:p);TB.pend={f,ruta,fin:()=>llegar(f)};
 const tiempos=[60,60,70,80,90,100,120,140,170,200,240,300,380];let k=0;
 const gira=()=>{const el=document.querySelector(".dado-b.rueda");if(el){const cara=k<tiempos.length?1+(Math.random()*6|0):TB.dado;el.querySelector("svg").outerHTML=dadoSvg(cara)}
  if(k<tiempos.length)wait(gira,tiempos[k++]);else wait(sigue,400)};
 wait(gira,60);
 const sigue=()=>anima(f,ruta,()=>llegar(f))}
// mueve la ficha casilla a casilla y al terminar ejecuta fin()
function anima(f,ruta,fin){if(!ruta.length){TB.pend=null;return fin()}const pend=TB.pend={f,ruta,fin};TB.fase="mueve";TB.vis={i:TB.fichas.indexOf(f),pos:f.pos};render();
 // solo se mueve la ficha (transform); el tablero no se vuelve a dibujar en cada fotograma
 const ini=f.pos,g0=TB.pt(ini),dur=210,t0=performance.now()+250,tot=ruta.length*dur;
 const gf=()=>document.querySelector(`.mesa [data-f="${TB.vis&&TB.vis.i}"]`);let el=gf();if(el)el.style.willChange="transform";
 const cuadro=()=>{if(TB.pend!==pend||view!=="tablero")return;const t=performance.now()-t0;
  if(t>=tot){f.pos=ruta[ruta.length-1];TB.vis=null;TB.pend=null;return fin()}
  if(t>0){const k=Math.min(ruta.length-1,Math.floor(t/dur)),a=k?ruta[k-1]:ini,u=(t-k*dur)/dur,pos=a+(ruta[k]-a)*u,P=TB.pt(pos);
   if(!el||!el.isConnected)el=gf();if(el){el.setAttribute("transform",`translate(${(P.x-g0.x).toFixed(2)} ${(P.y-g0.y-Math.sin(Math.PI*u)*3).toFixed(2)})`)}}
  requestAnimationFrame(cuadro)};requestAnimationFrame(cuadro)}
/* si la animación se interrumpe (abrir 📊, ⚙️, etc.), se completa el movimiento al volver */
function terminaPend(){const d=TB&&TB.pend;if(!d)return false;TB.pend=null;TB.vis=null;if(d.ruta.length)d.f.pos=d.ruta[d.ruta.length-1];d.fin();return true}
function ganar(){const g=TB.fichas.find(f=>f.pos>=TB.n);if(g){TB.gana=nombreF(g);TB.fase="listo";close_();render();return true}return false}
/* Modo picante del Tablero: TODAS las cartas picantes de todos los modos (Verdad, Reto, Yo nunca, Camarero, EresPopular...), según los niveles activos */
function picPool(){const NN=["Suave","Calentando","Extremo"],l=[],k=new Map();
 const juntar=on=>{for(const m in CARTAS.romance)for(const n in CARTAS.romance[m])if(on(+n))for(const t of CARTAS.romance[m][n])if(typeof t==="string"&&!k.has(t)){k.set(t,m);l.push(t)}};
 juntar(n=>nivOn(NN[n-1]));if(!l.length)juntar(()=>true);return{l,k}}
function llegar(f){if(ganar())return;let tipo=TB.casillas[f.pos-1];const p=activo(f);
 if(ESP[tipo]){const u=TB.usadas=TB.usadas||[],ok=k=>k!=="cambio"||S.players.length>1;let libres=Object.keys(ESP).filter(k=>ok(k)&&!u.includes(k));if(u.includes(tipo)||!libres.includes(tipo))tipo=libres.length?libres[Math.random()*libres.length|0]:sorteo(mixActivo());if(ESP[tipo])u.push(tipo)}TB.fase="carta";TB.c={tipo,p,votos:[],ver:false};
 if(!tipo){if(TB.cad>0)return finTurno();TB.fase="listo";return render()}
 if(tipo==="genio")TB.c.q=robar("genio",CARTAS.genio);
 else if(tipo==="versus")TB.c.q=robar("duelo",CARTAS.duelos);
 else if(tipo==="picante"){const pp=picPool(),t=robar("picM",pp.l);TB.c.q=poner(t,p);const k=pp.k.get(t);TB.c.sub=k==="verdad"||k==="reto"?"vor":(k||"yonunca")}
 else if(CAS[tipo]&&tipo!=="vor")TB.c.q=poner(robar(tipo,CARTAS[tipo]),p);
 render();carta()}
function carta(){TB.oculta=false;const c=TB.c,ct=c.tipo==="picante"?(c.sub||"yonunca"):c.tipo,[titulo]=CAS[c.tipo]||ESP[c.tipo],H=`<p>Toca la carta para continuar.</p>`,L=liq(titulo,CAS[c.tipo]?c.tipo:"#e8b04a"),W=`<p class="turno">${esc(c.p.name)}</p>`,T=(x,f,k)=>L+`<div class="card tap" ${k===undefined?cs(c.tipo):""} onclick="${f}">${x}</div>`+W;let o="";
 if(c.tipo==="genio")o+=(c.ver?"":`<div class="t7" data-k="${esc(c.q[0])}">7</div>`)+T(`${esc(c.q[0])}${c.ver?`<br><br>➜ ${esc(c.q[1])}`:""}`,c.ver?"finTurno()":"TB.c.ver=true;carta()")+(c.ver?H:`<p>Toca la carta para ver la respuesta.</p>`);
 else if(ct==="vor")o+=c.q?`${L}<div class="card" ${cs(c.tipo==="picante"?"picante":"vor")}>${esc(c.q)}</div>${W}<button class="big pri" onclick="finTurno()">Hecho</button><button class="big" onclick="finTurno(2)">Me niego (+2 tragos)</button>`:L+`<p class="turno">${esc(c.p.name)}</p>`+["verdad","reto"].map(k=>`<button class="big" ${cc("vor")} onclick="TB.c.q=poner(robar('${k}',CARTAS.${k}),TB.c.p);carta()">${k==="verdad"?"Verdad":"Reto"}</button>`).join("");
 else if(ct==="popular")o+=`${L}<div class="card${c.votos.length?" tap":""}" ${cs(c.tipo)} ${c.votos.length?`onclick="finTurno(1,TB.c.votos)"`:""}>${esc(c.q)}</div>${W}<p>Señalad y marcad al más votado.</p><div class="chips">${S.players.map((p,i)=>opcion(c.votos.includes(i),esc(p.name),`votar(${i})`)).join("")}</div>`+(c.votos.length?H:"");
 else if(ESP[c.tipo]){const e=ESPT[c.tipo];
  if(c.tipo==="cambio")o+=T("Cambias la posición con otra ficha al azar.","especial()",0)+H;
  else if(!e[1])o+=T(e[0],"especial()",0)+H;
  else{const sel=c.sel||(c.sel=[]),n=e[2]?S.players.length-sel.length:sel.length;
   o+=L+`<div class="card" >${esc(e[0])}</div>${W}<p>${e[2]?"Marca a quien lleva algo rojo (se libran):":"Marca a quien debe beber:"}</p><div class="chips">${S.players.map((p,i)=>opcion(sel.includes(i),esc(p.name),`marcaEsp(${i})`)).join("")}</div><button class="big pri" onclick="aplicaEsp()">${n?"Aplicar chupitos":"Nadie bebe"}</button>`}}
 else o+=T(esc(c.q),"finTurno()")+(c.tipo==="prefieres"?"<p>Levantad la mano quienes prefiráis la primera opción y dejadla abajo quienes prefiráis la segunda. La minoría bebe (si hay empate, nadie bebe).</p>":"")+H;
 modal(o,"solo")}
function marcaEsp(i){const v=TB.c.sel||[];TB.c.sel=v.includes(i)?v.filter(x=>x!==i):[...v,i];carta()}
function aplicaEsp(){const c=TB.c,e=ESPT[c.tipo],sel=c.sel||[],ids=e[2]?S.players.map((_,i)=>i).filter(i=>!sel.includes(i)):sel;let av="";
 if(ids.length)av=`<p><b>Beben:</b> ${ids.map(nom).join(", ")}</p><p>${CHUP[e[1]]}</p>`+ids.map(i=>add(i,"chupitos",e[1],true)).join("");
 finTurno();if(av)modal(av+'<button class="pri" onclick="close_()">Vale</button>')}
function votar(i){const v=TB.c.votos;TB.c.votos=v.includes(i)?v.filter(x=>x!==i):[...v,i];carta()}
function finTurno(tragos,votos){const f=TB.fichas[TB.turno];let avisos="";
 if(votos)avisos=`<p><b>Beben:</b> ${votos.map(nom).join(", ")}</p>`+sumar(votos.map(i=>S.players[i]));
 else if(tragos)avisos=sumar([TB.c.p],tragos);
 f.v++;TB.turno=(TB.turno+1)%TB.fichas.length;TB.fase="listo";close_();render();if(avisos)modal(avisos+'<button class="pri" onclick="close_()">Vale</button>')}
function especial(){const c=TB.c,f=TB.fichas[TB.turno];
 if(c.tipo==="todos"){const av=S.players.map((_,i)=>add(i,"chupitos",1,true)).join("");finTurno();if(av)modal(av+'<button class="pri" onclick="close_()">Vale</button>');return}
 if(c.tipo==="cambio"){const o=mezcla(TB.fichas.filter(x=>x!==f))[0];if(o)[f.pos,o.pos]=[o.pos,f.pos]}
  if(!ganar())finTurno()}
// si se sale a mitad de turno, la tirada se repite o se vuelve a mostrar la carta
function tableroVolver(){if(!TB)return;close_();if(terminaPend())return;if(TB.fase!=="listo"&&TB.fase!=="carta"){TB.fase="listo";TB.vis=null}if(TB.fase==="carta")wait(carta,0)}

/* ---------- Versus ---------- */
let VS=null;
function nuevaVersus(){sincronizar();const turno=VS?VS.turno+1:0;
 if(Math.random()<.6){const[a,b]=mezcla(EQ.lista);VS={turno,tipo:"duelo",a,b,pa:mezcla(a.m)[0],pb:mezcla(b.m)[0],q:robar("duelo",CARTAS.duelos),msg:""}}
 else VS={turno,tipo:"mimica",a:EQ.lista[turno%EQ.lista.length],q:robar("peli",CARTAS.peliculas),estado:"oculta",t:TMP('mimica'),msg:""}}
function empezarVersus(){VS=null;nuevaVersus();go("versus")}
VISTAS.versus=()=>{const sig=`<p>Toca la carta para continuar.</p>`,tp=`onclick="nuevaVersus();render()"`;let o=gameTop();
 if(VS.tipo==="duelo")return o+`${liq("Duelo","versus")}<p><b>${esc(VS.pa.name)}</b> (${eqL(VS.a.nombre)}) contra <b>${esc(VS.pb.name)}</b> (${eqL(VS.b.nombre)})</p><div class="card${VS.msg?" tap":""}" ${cs("versus")} ${VS.msg?tp:""}>${esc(VS.q)}</div>`+(VS.msg?`<div class="panel">${VS.msg}</div>`+sig:VS.rep?repHtml():`<p>¿Quién gana?</p><button class="big pri" onclick="duelo('pb')">${esc(VS.pa.name)}</button><button class="big pri" onclick="duelo('pa')">${esc(VS.pb.name)}</button>`);
 o+=`${liq("Mímica de películas","versus")}<p>Actúa: <b>${eqL(VS.a.nombre)}</b></p>`;
 if(VS.estado==="oculta")return o+`<p>Que solo mire quien vaya a actuar.</p><button class="big pri" onclick="VS.estado='ver';render()">Ver película</button>`;
 if(VS.estado==="ver")return o+`<div class="card" ${cs("versus")}>${esc(VS.q)}</div><button class="big pri" onclick="actuar()">Empezar (${TMP('mimica')} s)</button>`;
 if(VS.estado==="on")return o+`<h2 id="crono" class="crono${VS.pausa?" tpausa":""}">${VS.t}</h2><button class="big pri" onclick="finMimica(true)">¡Acertada!</button><button class="big" onclick="finMimica(false)">No la adivinan</button>`;
 if(VS.estado==="acierta")return o+`<p>¿Qué equipo acertó?</p>`+EQ.lista.map((e,i)=>e===VS.a?"":`<button class="big" onclick="mimAcierta(${i})">${eqL(e.nombre)}</button>`).join("");
 if(VS.estado==="reparte")return o+`<p><b>${eqL(VS.g.nombre)}</b></p><p>Reparte 4 tragos. ¿A qué equipo?</p>`+EQ.lista.map((e,i)=>e===VS.g?"":`<button class="big" onclick="mimBebe(${i})">${eqL(e.nombre)}</button>`).join("");
 if(VS.estado==="rep")return o+repHtml();
 return o+`<div class="card tap" ${cs("versus")} ${tp}>${esc(VS.q)}</div><div class="panel">${VS.msg}</div>`+sig};
function duelo(perdedor){if(VS.msg||VS.rep)return;repartoIni(perdedor==="pa"?VS.b:VS.a,perdedor==="pa"?VS.a:VS.b,4);render()}
function repartoIni(gan,perd,tot){const n=perd.m.length;VS.rep={gan,perd,quedan:n===1?0:tot,a:perd.m.map(()=>n===1?tot:0)}}
function repMas(k,d){const r=VS.rep;if(!r||(d>0&&r.quedan<=0)||(d<0&&r.a[k]<=0))return;r.a[k]+=d;r.quedan-=d;render()}
function repOk(){const r=VS.rep;if(!r||r.quedan)return;let h="";const ls=[];r.perd.m.forEach((p,k)=>{if(r.a[k]){h+=sumar([p],r.a[k]);ls.push(`${esc(p.name)} (${r.a[k]})`)}});VS.msg=`<p><b>Beben:</b> ${ls.join(", ")}</p>`+h;VS.rep=null;if(VS.tipo==="mimica")VS.estado="fin";render()}
const repHtml=()=>{const r=VS.rep;return `<p><b>${eqL(r.gan.nombre)}</b></p><p>Repartid 4 tragos como queráis entre:</p><p><b>${eqL(r.perd.nombre)}</b></p><div class="panel">${r.perd.m.map((p,k)=>`<div class="row"><span>${esc(p.name)}</span> <button class="op" onclick="repMas(${k},-1)">−</button> <b>${r.a[k]}</b> <button class="op" onclick="repMas(${k},1)">+</button></div>`).join("")}</div><p><span>Quedan</span> <b>${r.quedan}</b></p><button class="big pri" ${r.quedan?"disabled":""} onclick="repOk()">Repartir</button>`};
function actuar(){VS.estado="on";VS.fin=Date.now()+TMP('mimica')*1000;VS.t=TMP('mimica');VS.pausa=false;render();mimLoop()}
function mimToggle(){if(!VS||VS.estado!=="on")return;if(VS.pausa){VS.pausa=false;VS.fin=Date.now()+VS.resto;mimLoop()}else{VS.resto=Math.max(0,VS.fin-Date.now());VS.pausa=true;bsStop()}const e=$("#crono");if(e)e.classList.toggle("tpausa",VS.pausa)}
function mimLoop(){
 timers.push(setInterval(()=>{const t=Math.ceil((VS.fin-Date.now())/1000);if(t<=0)return finMimica(false);if(t!==VS.t){VS.t=t;$("#crono").textContent=t}},200))}
function mimQuien(e){return`<p><b>Beben:</b> ${e.m.map(p=>esc(p.name)).join(", ")}</p><p>+4 tragos cada uno</p>`+sumar(e.m,4)}
function finMimica(ok){bsStop();VS.pausa=false;if(ok){VS.estado="acierta";return render()}VS.estado="fin";VS.msg=`<p>Nadie ha acertado.</p>`+mimQuien(VS.a);render()}
function mimAcierta(i){VS.g=EQ.lista[i];VS.estado="reparte";render()}
function mimBebe(i){repartoIni(VS.g,EQ.lista[i],4);VS.estado="rep";render()}

/* ---------- Alcohol y Romance ---------- */
const NIVEL={1:"33%",2:"66%",3:"99,999…%"},RN={vor:"Verdad o Reto",yonunca:"Yo Nunca",camarero:"Camarero",popular:"EresPopular",prefieres:"¿Qué prefieres?",combi:"Combinado"};
let RO={v:"solos",modo:"rom",niv:1,sub:"vor",c:null,k:null,turno:0,pic:false};
const PPIC={1:.33,2:.66,3:.99999};
const roRom=()=>RO.v==="solos";
const roSubs=()=>["vor","yonunca",...(RO.v==="grupo"?["camarero","popular"]:["popular","prefieres"]),"combi"];
const roValido=()=>RO.v==="solos"?S.players.length===2:S.players.length>=2;
VISTAS.romance=()=>gameTop()+`<h2>Alcohol y Romance</h2><button class="big" ${cc("ro_solos")} ${S.players.length===2?"":"disabled"} onclick="RO.v='solos';go('rocfg')">Solos Tú y Yo<br><small>2 jugadores</small></button><button class="big" ${cc("ro_grupo")} ${S.players.length>=2?"":"disabled"} onclick="RO.v='grupo';go('rocfg')">Hay Solterxs<br><small>2 o más</small></button><p>Ahora sois ${S.players.length}. Podéis cambiarlo en Ajustes → Editar jugadores o con + Jugador.</p>`;
VISTAS.rocfg=()=>{const subs=roSubs();if(!subs.includes(RO.sub))RO.sub="vor";const solos=RO.v==="solos",rom=roRom();
 return gameTop()+`<h2>${solos?"Solos Tú y Yo":"Hay Solterxs"}</h2>`+(solos?`<p>Solo cartas de Solos Tú y Yo.</p>`:"")+(rom?"":`<p>Cantidad de preguntas picantes</p><div>${[1,2,3].map(n=>opcion(RO.niv===n,NIVEL[n],`RO.niv=${n};render()`)).join(" ")}</div>`)+`<div class="chips">${subs.map(k=>opcion(RO.sub===k,RN[k],`RO.sub='${k}';render()`)).join("")}</div><button class="big pri" onclick="RO.turno=0;rondaRo();go('rojuego')">Jugar</button>`};
function rondaRo(){const base=roSubs().filter(k=>k!=="combi");let k=RO.sub==="combi"?mezcla(base)[0]:RO.sub;
 RO.k=k;RO.c=null;RO.votos=[];S.turn=RO.turno%S.players.length;if(k!=="vor")otraRo()}
function otraRo(tipo){const p=S.players[S.turn],k=tipo||RO.k;let txt;RO.pic=true;
 if(roRom())txt=robar("so"+k,CARTAS["solos_"+k]);
 else{const pic=(CARTAS.romance[k]||{})[RO.niv]||[];
  if(pic.length&&Math.random()<PPIC[RO.niv])txt=robar("ro"+k+RO.niv,pic);
  else{RO.pic=false;txt=robar("cl"+k,CARTAS[k])}}
 RO.c=poner(txt,p);RO.tipo=k}
function roBeben(){const m=sumar(RO.votos.map(i=>S.players[i]));sigRo();if(m)modal(m+'<button class="pri" onclick="close_()">Vale</button>')}
function sigRo(){RO.turno++;rondaRo();render()}
VISTAS.rojuego=()=>{if(!roValido())return VISTAS.romance();const p=S.players[S.turn%S.players.length];let o=gameTop()+liq(RN[RO.k],RO.pic?"picante":(RO.k==="vor"?"vor":RO.k));const qn=`<p class="turno">${esc(p.name)}${roRom()?" · Romántico":" · "+NIVEL[RO.niv]}</p>`;
 if(!RO.c)return o+qn+`<button class="big" ${cc("picante")} onclick="otraRo('verdad');render()">Verdad</button><button class="big" ${cc("picante")} onclick="otraRo('reto');render()">Reto</button>`+bar();
 const roTap=RO.k!=="popular"&&RO.k!=="vor",roPop=RO.k==="popular"&&RO.votos.length;o+=`<div class="card${roTap||roPop?" tap":""}" ${cs(RO.pic?"picante":(RO.tipo==="verdad"||RO.tipo==="reto"?"vor":RO.tipo))} ${roTap?`onclick="sigRo()"`:roPop?`onclick="roBeben()"`:""}>${esc(RO.c)}</div>${qn}`;
 if(RO.k==="popular")o+=`<div class="chips">${S.players.map((q,i)=>opcion(RO.votos.includes(i),esc(q.name),`RO.votos=RO.votos.includes(${i})?RO.votos.filter(x=>x!==${i}):[...RO.votos,${i}];render()`)).join("")}</div>`+(RO.votos.length?"<p>Toca la carta para continuar.</p>":"");
 else o+=(RO.k==="vor"?`<button class="big pri" onclick="sigRo()">Hecho</button>`:`<p>Toca la carta para continuar.</p>`)+(RO.k==="vor"?`<button class="big" onclick="otraRo(RO.tipo);render()">Otra carta</button>`:"");
 return o+bar()};
