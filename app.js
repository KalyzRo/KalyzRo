const $=s=>document.querySelector(s);
const VISTAS={};
const DEFC={prefieres:"#ffd400",yonunca:"#1f8fff",vor:"#ff1f4b",camarero:"#ff8a00",genio:"#ffe58f",popular:"#1fe06a",picante:"#ff2d95",versus:"#b620ff",menu_tablero:"#00d1c8",menu_beber:"#b3160e",menu_classic:"#b6f500",menu_romance:"#ff2d95",menu_versus:"#b620ff",bs_cara:"#ffc21a",bs_caballos:"#00d1c8",bs_moneda:"#9b5cff",bs_bomba:"#ff3b30",ro_solos:"#ff2d95",ro_grupo:"#ff6a3d",cl_combi:"#00d1c8",cl_equipos:"#c9d3e6",tab_fondo:"#10040c",tab_borde:"#e8b84a",tab_esp:"#2a1030",tab_meta:"#5d0d17"};
const mb=(k,t,f)=>`<button class="big" ${cc(k)} onclick="${f}">${t}</button>`;
const COL=k=>(S.col&&/^#[0-9a-f]{6}$/i.test(S.col[k]||"")&&S.col[k])||DEFC[k]||"#7f1020";
const tx=h=>{const n=parseInt(h.slice(1),16);return (.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))>140?"#2b1015":"#fff6ec"};
const mixc=(h,o,t)=>{const a=parseInt(h.slice(1),16),b=o==="w"?[255,255,255]:[0,0,0],c=[a>>16,a>>8&255,a&255].map((v,i)=>Math.round(v+(b[i]-v)*t));return "#"+c.map(v=>v.toString(16).padStart(2,"0")).join("")};
const PAT={
 yonunca:(l,d)=>`<path d="M-5 14Q10-2 25 14T55 14T85 14" stroke="${l}" stroke-width="3.5" fill="none" opacity=".75"/><path d="M-5 44Q10 28 25 44T55 44T85 44" stroke="${d}" stroke-width="3.5" fill="none" opacity=".55"/><circle cx="14" cy="30" r="3" fill="${l}" opacity=".7"/><circle cx="44" cy="58" r="3" fill="${l}" opacity=".7"/><circle cx="50" cy="29" r="2" fill="${d}" opacity=".6"/>`,
 vor:(l,d)=>`<path d="M0 60L60 0V60Z" fill="${d}" opacity=".5"/><path d="M0 10l7-7 7 7 7-7 7 7 7-7 7 7 7-7 7 7" stroke="${l}" stroke-width="2.5" fill="none" opacity=".75"/><path d="M0 54l7-7 7 7 7-7 7 7 7-7 7 7 7-7 7 7" stroke="${l}" stroke-width="2.5" fill="none" opacity=".6"/>`,
 camarero:(l,d)=>`<circle cx="12" cy="14" r="8" fill="none" stroke="${l}" stroke-width="2.5" opacity=".85"/><circle cx="40" cy="20" r="5" fill="${l}" opacity=".5"/><circle cx="26" cy="46" r="10" fill="none" stroke="${l}" stroke-width="2.5" opacity=".65"/><circle cx="52" cy="48" r="4" fill="${d}" opacity=".5"/><circle cx="52" cy="6" r="3" fill="${l}" opacity=".6"/><circle cx="6" cy="52" r="2.4" fill="${d}" opacity=".5"/>`,
 genio:(l,d)=>`<path d="M0 .5H60M0 30H60M.5 0V60M30 0V60" stroke="${l}" stroke-width="1.4" opacity=".65"/><path d="M15 9l6 6-6 6-6-6zM45 39l6 6-6 6-6-6z" fill="${d}" opacity=".5"/><path d="M45 12v10M40 17h10" stroke="${d}" stroke-width="2.2" opacity=".7"/><circle cx="15" cy="45" r="3" fill="${l}" opacity=".7"/>`,
 prefieres:(l,d)=>`<text x="2" y="30" font-size="30" font-weight="900" fill="${l}" opacity=".6">⇄</text><text x="34" y="56" font-size="26" font-weight="900" font-family="Georgia,serif" fill="${d}" opacity=".5">A</text><text x="36" y="22" font-size="22" font-weight="900" font-family="Georgia,serif" fill="${d}" opacity=".5">B</text><circle cx="12" cy="52" r="3" fill="${l}" opacity=".6"/>`,
 popular:(l,d)=>`<text x="4" y="26" font-size="28" font-weight="900" font-family="Georgia,serif" fill="${l}" opacity=".6">?</text><text x="32" y="54" font-size="32" font-weight="900" font-family="Georgia,serif" fill="${d}" opacity=".5" transform="rotate(-12 40 44)">?</text><text x="38" y="22" font-size="14" font-weight="900" font-family="Georgia,serif" fill="${l}" opacity=".55">?</text>`,
 picante:(l,d)=>`<path d="M10 20C-6 8 2-3 10 5C18-3 26 8 10 20Z" fill="${l}" opacity=".6"/><path d="M42 50C26 38 34 27 42 35C50 27 58 38 42 50Z" fill="${d}" opacity=".5" transform="translate(-2 -2)"/><path d="M48 14C42 9 45 5 48 8C51 5 54 9 48 14Z" fill="${l}" opacity=".6"/>`,
 versus:(l,d)=>`<path d="M24 2L10 32H22L16 58L42 24H28L34 2Z" fill="${l}" opacity=".5"/><path d="M52 4l-6 14h6l-3 12 12-16h-7z" fill="${d}" opacity=".5"/>`};
const ray=(n)=>Array.from({length:n},(_,i)=>{const a=i*Math.PI*2/n;return `M30 30L${(30+50*Math.cos(a)).toFixed(1)} ${(30+50*Math.sin(a)).toFixed(1)}`}).join("");
Object.assign(PAT,{
 menu_tablero:(l,d)=>`<path d="M0 0H60V60H0Z" fill="none"/><path d="M30 2L58 30 30 58 2 30Z" fill="none" stroke="${l}" stroke-width="2.4" opacity=".7"/><path d="M30 14L46 30 30 46 14 30Z" fill="${d}" opacity=".5"/><circle cx="30" cy="30" r="4" fill="${l}" opacity=".85"/><path d="M0 0L8 8M60 0L52 8M0 60L8 52M60 60L52 52" stroke="${l}" stroke-width="2.4" opacity=".7"/>`,
 menu_beber:(l,d)=>`<g transform="translate(2 14) scale(1.1)" opacity=".8"><path d="M15 40C2 32 5 18 14 8C15 16 20 17 21 10C30 20 30 34 15 40Z" fill="${l}"/><path d="M15 38C9 33 11 26 15 21C17 26 20 27 20 31C20 35 18 37 15 38Z" fill="#fff" opacity=".45"/></g><g transform="translate(32 -4) scale(0.9)" opacity=".65"><path d="M15 40C2 32 5 18 14 8C15 16 20 17 21 10C30 20 30 34 15 40Z" fill="${d}"/><path d="M15 38C9 33 11 26 15 21C17 26 20 27 20 31C20 35 18 37 15 38Z" fill="#fff" opacity=".45"/></g><g transform="translate(30 34) scale(0.8)" opacity=".55"><path d="M15 40C2 32 5 18 14 8C15 16 20 17 21 10C30 20 30 34 15 40Z" fill="${l}"/><path d="M15 38C9 33 11 26 15 21C17 26 20 27 20 31C20 35 18 37 15 38Z" fill="#fff" opacity=".45"/></g><circle cx="10" cy="6" r="1.6" fill="${l}"/><circle cx="52" cy="30" r="1.6" fill="${l}"/>`,
 menu_classic:(l,d)=>`<text x="4" y="26" font-size="26" fill="${l}" opacity=".75">♠</text><text x="34" y="26" font-size="26" fill="${d}" opacity=".7">♥</text><text x="4" y="56" font-size="26" fill="${d}" opacity=".7">♦</text><text x="34" y="56" font-size="26" fill="${l}" opacity=".75">♣</text>`,
 menu_romance:(l,d)=>`<g transform="translate(16 22) rotate(-12) scale(0.7)" opacity=".75"><path d="M0 -6C-14 -18 -26 -2 0 18C26 -2 14 -18 0 -6Z" fill="${l}"/><path d="M-8 -6Q-4 -10 0 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/></g><g transform="translate(44 14) rotate(14) scale(0.9)" opacity=".8"><path d="M-12 0Q-6 -9 0 -4Q6 -9 12 0Q0 12 -12 0Z" fill="${d}"/><path d="M-12 0Q0 3 12 0" stroke="#000" stroke-opacity=".35" stroke-width="1.4" fill="none"/></g><g transform="translate(40 46) rotate(-18) scale(0.8)" opacity=".75"><path d="M-12 0Q-6 -9 0 -4Q6 -9 12 0Q0 12 -12 0Z" fill="${l}"/><path d="M-12 0Q0 3 12 0" stroke="#000" stroke-opacity=".35" stroke-width="1.4" fill="none"/></g><g transform="translate(12 52) rotate(8) scale(0.6)" opacity=".7"><path d="M-12 0Q-6 -9 0 -4Q6 -9 12 0Q0 12 -12 0Z" fill="${d}"/><path d="M-12 0Q0 3 12 0" stroke="#000" stroke-opacity=".35" stroke-width="1.4" fill="none"/></g>`,
 menu_versus:(l,d)=>`<path d="M8 8L52 52M52 8L8 52" stroke="${l}" stroke-width="5" opacity=".6" stroke-linecap="round"/><path d="M8 8L52 52M52 8L8 52" stroke="${d}" stroke-width="1.6" opacity=".7" stroke-linecap="round"/><circle cx="30" cy="30" r="8" fill="${d}" opacity=".6"/><path d="M33 20L25 32H30L27 41L36 28H31Z" fill="${l}"/>`,
 bs_cara:(l,d)=>`<circle cx="30" cy="30" r="25" fill="none" stroke="${l}" stroke-width="3" opacity=".75"/><circle cx="30" cy="30" r="16" fill="none" stroke="${d}" stroke-width="3" opacity=".55"/><circle cx="30" cy="30" r="6" fill="${l}" opacity=".6"/>`,
 bs_caballos:(l,d)=>`<path d="M8 52V24A11 11 0 0 1 30 24V52" fill="none" stroke="${l}" stroke-width="4.5" opacity=".7"/><path d="M34 60V36A9 9 0 0 1 52 36V60" fill="none" stroke="${d}" stroke-width="4" opacity=".55"/><circle cx="19" cy="10" r="2.6" fill="${d}" opacity=".6"/>`,
 bs_moneda:(l,d)=>`<path d="M15 6v18M6 15h18" stroke="${l}" stroke-width="3.5" opacity=".75" stroke-linecap="round"/><path d="M45 36v14M38 43h14" stroke="${d}" stroke-width="3.5" opacity=".6" stroke-linecap="round"/><circle cx="46" cy="14" r="6" fill="none" stroke="${l}" stroke-width="2.5" opacity=".6"/><circle cx="14" cy="46" r="4" fill="${d}" opacity=".5"/>`,
 bs_bomba:(l,d)=>`<path d="${ray(14)}" stroke="${l}" stroke-width="3" opacity=".42"/><circle cx="30" cy="30" r="9" fill="${d}" opacity=".55"/><circle cx="30" cy="30" r="3.5" fill="${l}" opacity=".8"/>`,
 ro_solos:(l,d)=>`<g transform="translate(30 30) rotate(0) scale(1.1)" opacity=".7"><path d="M0 -6C-14 -18 -26 -2 0 18C26 -2 14 -18 0 -6Z" fill="${l}"/><path d="M-8 -6Q-4 -10 0 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/></g><g transform="translate(8 10) rotate(-10) scale(0.5)" opacity=".7"><path d="M-12 0Q-6 -9 0 -4Q6 -9 12 0Q0 12 -12 0Z" fill="${d}"/><path d="M-12 0Q0 3 12 0" stroke="#000" stroke-opacity=".35" stroke-width="1.4" fill="none"/></g><g transform="translate(52 52) rotate(10) scale(0.5)" opacity=".7"><path d="M-12 0Q-6 -9 0 -4Q6 -9 12 0Q0 12 -12 0Z" fill="${d}"/><path d="M-12 0Q0 3 12 0" stroke="#000" stroke-opacity=".35" stroke-width="1.4" fill="none"/></g>`,
 ro_grupo:(l,d)=>`<path d="M6 6l9 9M15 6l-9 9" stroke="${l}" stroke-width="3.2" opacity=".7" stroke-linecap="round"/><circle cx="43" cy="45" r="7" fill="none" stroke="${d}" stroke-width="3.2" opacity=".6"/><path d="M40 6l9 9M49 6l-9 9" stroke="${d}" stroke-width="3" opacity=".55" stroke-linecap="round"/><circle cx="14" cy="46" r="4" fill="${l}" opacity=".6"/>`,
 cl_combi:(l,d)=>[[8,8,20],[34,14,-30],[16,36,45],[44,40,-15],[26,56,60],[52,6,10]].map(([x,y,r],i)=>`<rect x="${x}" y="${y}" width="9" height="5" rx="1" fill="${i%2?d:l}" opacity=".62" transform="rotate(${r} ${x+4} ${y+2})"/>`).join(""),
 cl_equipos:(l,d)=>`<path d="M0 58L15 34 30 58L45 34 60 58" fill="none" stroke="${l}" stroke-width="4" opacity=".7"/><path d="M0 28L15 4 30 28L45 4 60 28" fill="none" stroke="${d}" stroke-width="4" opacity=".55"/>`});
const EM={
 flama:(l,d)=>`<path d="M30 4C34 16 50 24 50 40C50 52 41 58 30 58C19 58 10 52 10 40C10 31 16 28 18 20C24 26 24 18 30 4Z" fill="${l}"/><path d="M30 24C33 32 42 36 42 44C42 51 37 55 30 55C23 55 18 51 18 44C18 38 24 36 24 30C27 33 28 29 30 24Z" fill="#ffd34a"/><path d="M30 40C32 44 36 46 36 50C36 53 33 55 30 55C27 55 24 53 24 50C24 46 28 45 30 40Z" fill="#fff6c8"/>`,
 labios:(l,d)=>`<path d="M4 30Q16 12 30 22Q44 12 56 30Q30 56 4 30Z" fill="${l}"/><path d="M4 30Q30 38 56 30" stroke="${d}" stroke-width="2.4" fill="none"/><path d="M14 24Q20 19 26 23" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>`,
 corazon:(l,d)=>`<path d="M30 54C-6 28 8 2 30 18C52 2 66 28 30 54Z" fill="${l}"/><path d="M14 16Q20 10 26 15" stroke="#fff" stroke-width="3" fill="none" opacity=".65" stroke-linecap="round"/>`,
 pica:(l,d)=>`<path d="M30 4C52 22 58 34 48 44C42 49 34 46 31 40C32 48 35 52 40 56H20C25 52 28 48 29 40C26 46 18 49 12 44C2 34 8 22 30 4Z" fill="${l}"/>`,
 rombo:(l,d)=>`<path d="M30 2L58 30 30 58 2 30Z" fill="${l}"/><path d="M30 12L48 30 30 48 12 30Z" fill="${d}"/><circle cx="30" cy="30" r="6" fill="${l}"/>`,
 rayo:(l,d)=>`<path d="M36 2L10 34H28L22 58L50 24H32Z" fill="${l}"/><path d="M36 2L10 34H28L22 58L50 24H32Z" fill="none" stroke="${d}" stroke-width="2"/>`,
 moneda:(l,d)=>`<circle cx="30" cy="30" r="27" fill="${l}"/><circle cx="30" cy="30" r="21" fill="none" stroke="${d}" stroke-width="3"/><path d="M30 16L34 26H44L36 32 39 42 30 36 21 42 24 32 16 26H26Z" fill="${d}"/>`,
 caballo:(l,d)=>`<path d="M10 54V26A20 20 0 0 1 50 26V54H38V26A8 8 0 0 0 22 26V54Z" fill="${l}"/><rect x="6" y="50" width="16" height="8" rx="2" fill="${d}"/><rect x="38" y="50" width="16" height="8" rx="2" fill="${d}"/>`,
 bomba:(l,d)=>`<circle cx="28" cy="36" r="20" fill="${d}"/><path d="M14 28Q18 18 28 18" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/><path d="M38 20Q46 10 52 12" stroke="${l}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M52 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffd34a"/>`,
 burbujas:(l,d)=>`<circle cx="18" cy="38" r="14" fill="${l}"/><circle cx="42" cy="22" r="10" fill="${l}" opacity=".85"/><circle cx="46" cy="46" r="6" fill="${l}" opacity=".7"/><circle cx="13" cy="33" r="4" fill="#fff" opacity=".6"/><circle cx="39" cy="18" r="3" fill="#fff" opacity=".6"/>`,
 copa:(l,d)=>`<path d="M8 6H52L30 34Z" fill="${l}"/><path d="M30 34V54M18 56H42" stroke="${l}" stroke-width="5" stroke-linecap="round"/><circle cx="42" cy="8" r="7" fill="${d}"/>`,
 interr:(l,d)=>`<text x="30" y="52" font-size="62" font-weight="900" font-family="Georgia,serif" text-anchor="middle" fill="${l}">?</text>`,
 lampara:(l,d)=>`<path d="M6 40Q8 28 26 28H42Q54 28 56 20Q58 34 48 42Q40 50 26 50Q10 50 6 40Z" fill="${l}"/><path d="M26 28Q30 18 34 28" fill="${l}"/><circle cx="50" cy="8" r="3" fill="#fff" opacity=".8"/><circle cx="40" cy="14" r="2" fill="#fff" opacity=".6"/>`,
 cruz:(l,d)=>`<path d="M8 8L52 52M52 8L8 52" stroke="${l}" stroke-width="9" stroke-linecap="round"/><circle cx="30" cy="30" r="9" fill="${d}"/>`,
 galones:(l,d)=>`<path d="M4 4L30 30 4 56M30 4L56 30 30 56" stroke="${l}" stroke-width="9" fill="none" stroke-linejoin="round"/>`,
 fichas:(l,d)=>`<circle cx="22" cy="34" r="20" fill="${l}"/><circle cx="22" cy="34" r="13" fill="none" stroke="${d}" stroke-width="3" stroke-dasharray="6 5"/><circle cx="40" cy="22" r="16" fill="${d}"/><circle cx="40" cy="22" r="10" fill="none" stroke="${l}" stroke-width="3" stroke-dasharray="5 4"/>`};
const MOTIVO={yonunca:"burbujas",vor:"cruz",camarero:"copa",genio:"lampara",popular:"interr",prefieres:"interr",picante:"labios",versus:"rayo",menu_tablero:"rombo",menu_beber:"flama",menu_classic:"pica",menu_romance:"labios",menu_versus:"rayo",bs_cara:"moneda",bs_caballos:"caballo",bs_moneda:"moneda",bs_bomba:"bomba",ro_solos:"corazon",ro_grupo:"copa",cl_combi:"fichas",cl_equipos:"galones"};
const patTile=k=>{if(k.startsWith("tab_"))return `<rect width="60" height="60" fill="${COL(k)}"/>`;const c=COL(k),l=mixc(c,"w",.45),d=mixc(c,"b",.45);return `<rect width="60" height="60" fill="${c}"/>${(PAT[k]||PAT.yonunca)(l,d)}`};
/* escena de botón: un solo dibujo grande con brillo y sombra (no un estampado repetido) */
const texCache={};
const tex=k=>{const c=COL(k),key=k+c;if(texCache[key])return texCache[key];const l=mixc(c,"w",.5),d=mixc(c,"b",.5),m=(EM[MOTIVO[k]]||EM.rombo);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="64" viewBox="0 0 300 64" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mixc(c,"w",.18)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mixc(c,"b",.5)}"/></linearGradient><radialGradient id="b" cx=".85" cy=".4" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs><rect width="300" height="64" fill="url(#a)"/><rect width="300" height="64" fill="url(#b)"/><g transform="translate(205 -14) scale(1.35)" opacity=".92" style="filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))">${m(l,d)}</g><g transform="translate(14 30) scale(.5) rotate(-12 30 30)" opacity=".4">${m(l,d)}</g><g transform="translate(150 6) scale(.28)" opacity=".5">${m(l,d)}</g><path d="M-10 64L40 0H70L20 64Z" fill="#fff" opacity=".08"/><rect width="300" height="64" fill="url(#g)"/></svg>`;
 return texCache[key]="url('data:image/svg+xml,"+encodeURIComponent(svg)+"')"};
var ART={};
const artUri=k=>{const c=COL(k),key="a"+k+c;return texCache[key]||(texCache[key]="url('data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 64" width="360" height="64" preserveAspectRatio="xMidYMid slice">${ART[k](c,mixc(c,"w",.5),mixc(c,"b",.5))}</svg>`)+"')")};
const cc=k=>{const c=COL(k),n=mixc(c,"w",.5),dk=tx(c)==="#fff6ec",art=!!ART[k];return `style="background-color:${c};background-image:${art?"linear-gradient(180deg,rgba(255,255,255,.22),rgba(0,0,0,.28)),"+artUri(k):"linear-gradient(135deg,rgba(255,255,255,.26),rgba(0,0,0,.34)),"+tex(k)};background-size:${art?"100% 100%,cover":"100% 100%,60px 60px"};background-position:center;color:${tx(c)};border:2px solid ${n};text-shadow:0 1px 4px ${dk?"#000a":"#fff9"};box-shadow:0 0 5px ${n},0 0 16px ${c},0 0 26px ${c}88,inset 0 0 8px ${n}99,inset 0 1px 0 #fff6"`};
/* carta: color del grupo, sin dibujo */
const cs=k=>{const c=COL(k),n=mixc(c,"w",.5),dk=tx(c)==="#fff6ec";return `style="background-color:${c};background-image:linear-gradient(160deg,rgba(255,255,255,.28),rgba(0,0,0,.22));color:${tx(c)};border:2px solid ${n};text-shadow:0 1px 3px ${dk?"#0008":"#fff8"};box-shadow:0 0 14px ${c}99,inset 0 1px 0 #fff6"`};
const liq=(t,k)=>{const c=k&&k[0]==="#"?k:COL(k||"vor"),hi=mixc(c,"w",.5),lo=mixc(c,"b",.4);return `<div class="liq" style="--c:${c};--hi:${hi};--lo:${lo}">${t}</div>`};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const EMB=["T-Rex","Triceratops","Estegosaurio","Braquiosaurio","Deportivo","OVNI","Cohete","Barco pirata","Moto","Submarino","Zorro","Tigre","Panda","Pulpo","Búho","Dragón","Tiburón","Camaleón","Trofeo","Corona","Guindilla","Dado","Pizza","Fantasma","Robot","Calavera"].concat(["Unicornio","Cactus"]);
const KEYS=[["tragos","Tragos"],["cubatas","Cubatas"],["chupitos","Chupitos"],["cervezas","Cervezas"],["vino","Vino"],["deuda","Deuda"]];
let S={players:[],turn:0},view="lang",card="",kind="",deck={},sel=-1,warned=false;
try{S=Object.assign(S,JSON.parse(localStorage.getItem("kalyzro")||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem("kalyzro",JSON.stringify(S))}catch(e){}try{window.bibCopia&&bibCopia()}catch(e){}};
var tok=i=>`<span class="tok" style="background:hsl(${i*47%360} 65% 42%)">${EMB[i].slice(0,2)}</span>`;
const logo=`<img src="icono.png" alt="KalyzRo" width="130" height="130">`;
const h=(c,vb="0 0 60 60")=>`<svg viewBox="${vb}" preserveAspectRatio="none">${c}</svg>`;
const r=(x,y,w,H,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${H}" fill="${f}"/>`;
const hs=a=>a.map((c,i)=>r(0,i*60/a.length,60,60/a.length+.3,c)).join("");
const vs=a=>a.map((c,i)=>r(i*60/a.length,0,60/a.length+.3,60,c)).join("");
const cross=(bg,a,b)=>r(0,0,60,60,bg)+r(16,0,14,60,a)+r(0,23,60,14,a)+(b?r(20,0,6,60,b)+r(0,27,60,6,b):"");
const FLAGS=[["de","Alemán",hs(["#000","#d00","#fc0"])],["ca","Catalán",hs("#fc0 #d00 #fc0 #d00 #fc0 #d00 #fc0 #d00 #fc0".split(" "))],["zh","Chino",r(0,0,60,60,"#de2910")+'<text x="8" y="34" font-size="28" fill="#ffde00">★</text>'],["es","Español",r(0,0,60,60,"#c60b1e")+r(0,15,60,30,"#ffc400")],["fi","Finlandés",cross("#fff","#003580")],["fr","Francés",vs(["#0055a4","#fff","#ef4135"])],["gl","Gallego",r(0,0,60,60,"#fff")+'<path d="M0 0L60 60" stroke="#09c" stroke-width="14"/>'],["en","Inglés",'<defs><clipPath id="enA"><path d="M0 0H60L0 60Z"/></clipPath><clipPath id="enB"><path d="M60 0V60H0Z"/></clipPath></defs><g clip-path="url(#enA)"><rect x="0" y="0.00" width="60" height="8.87" fill="#b22234"/><rect x="0" y="8.57" width="60" height="8.87" fill="#fff"/><rect x="0" y="17.14" width="60" height="8.87" fill="#b22234"/><rect x="0" y="25.71" width="60" height="8.87" fill="#fff"/><rect x="0" y="34.29" width="60" height="8.87" fill="#b22234"/><rect x="0" y="42.86" width="60" height="8.87" fill="#fff"/><rect x="0" y="51.43" width="60" height="8.87" fill="#b22234"/><rect x="0" y="0" width="26" height="26" fill="#3c3b6e"/><circle cx="5" cy="5" r="1.1" fill="#fff"/><circle cx="12" cy="5" r="1.1" fill="#fff"/><circle cx="19" cy="5" r="1.1" fill="#fff"/><circle cx="5" cy="12" r="1.1" fill="#fff"/><circle cx="12" cy="12" r="1.1" fill="#fff"/><circle cx="19" cy="12" r="1.1" fill="#fff"/><circle cx="5" cy="19" r="1.1" fill="#fff"/><circle cx="12" cy="19" r="1.1" fill="#fff"/><circle cx="19" cy="19" r="1.1" fill="#fff"/></g><g clip-path="url(#enB)"><rect width="60" height="60" fill="#012169"/><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="10"/><path d="M0 0L60 60M60 0L0 60" stroke="#c8102e" stroke-width="4"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="16"/><path d="M30 0V60M0 30H60" stroke="#c8102e" stroke-width="9"/></g><path d="M60 0L0 60" stroke="#fff" stroke-width="1.5"/>'],["it","Italiano",vs(["#009246","#fff","#ce2b37"])],["ja","Japonés",r(0,0,60,60,"#fff")+'<circle cx="30" cy="30" r="15" fill="#bc002d"/>'],["no","Noruego",cross("#ba0c2f","#fff","#00205b")],["pt","Portugués",r(0,0,24,60,"#006600")+r(24,0,36,60,"#e00")+'<circle cx="24" cy="30" r="9" fill="#ffd400"/><circle cx="24" cy="30" r="5" fill="#e00"/>'],["ru","Ruso",hs(["#fff","#0039a6","#d52b1e"])],["sv","Sueco",cross("#006aa7","#fecc00")],["eu","Vasco",r(0,0,60,60,"#d52b1e")+'<path d="M0 0L60 60M60 0L0 60" stroke="#009b48" stroke-width="9"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="9"/>']];
function modal(html,c){$("#over").innerHTML=`<div class="modal ${c||""}"><div>${html}</div></div>`}
const close=()=>$("#over").innerHTML="";
const PADRE={game:()=>mode==="combi"?"combi":"classic",combi:"classic",classic:"menu",bs:"menu",bsg:"bs",tabcfg:"menu",tablero:"tabcfg",romance:"menu",rocfg:"romance",rojuego:"rocfg",equipos:"menu",versus:"equipos",biblio:"menu",bcat:"biblio",bsolos:"biblio",rep:"biblio",settings:()=>back,score:()=>back,join:()=>joinEd?"edit":back,edit:()=>back,buzon:"menu",colores:"settings",players:"mode",mode:"lang"};
const padre=v=>{const p=PADRE[v];return typeof p==="function"?p():p};
let navNoPush=false;
function go(v){const antes=view;if(typeof bsStop==="function"){bsStop();if(v==="bsg")bsVolver();if(v==="tablero")tableroVolver()}view=v;if(v==="game"&&!card&&kind!=="vor"){round()}else render();scrollTo(0,0);
 if(antes!==view){const a=$("#app");try{window.i18nRefrescar&&i18nRefrescar()}catch(e){}if(a&&!matchMedia("(prefers-reduced-motion: reduce)").matches){a.classList.remove("in-f","in-b");void a.offsetWidth;a.classList.add(padre(antes)===v?"in-b":"in-f")}
  if(!navNoPush)try{history.pushState({v},"")}catch(e){}}}
function cierraModal(){if($("#over .modal")){close_();if(view==="tablero"&&typeof TB!=="undefined"&&TB&&TB.fase==="carta")TB.oculta=true;render();return true}return false}
function atras(){if(cierraModal())return;const p=padre(view);if(p)go(p)}
addEventListener("popstate",()=>{if(cierraModal()){try{history.pushState({v:view},"")}catch(e){}return}const p=padre(view);navNoPush=true;try{if(p)go(p);else history.pushState({v:view},"")}finally{navNoPush=false}});
try{history.replaceState({v:view},"")}catch(e){}
const AGUA={tragos:12,cubatas:1,chupitos:4,cervezas:3,vino:3};
function add(i,k,d,quiet){const p=S.players[i];p[k]=Math.max(0,p[k]+d);
 let msg="";
 if(d>0&&AGUA[k]){p.ag=p.ag||{};const antes=p.ag[k]||0;p.ag[k]=antes+d;if(Math.floor(p.ag[k]/AGUA[k])>Math.floor(antes/AGUA[k]))msg=`<p>💧 ${esc(p.name)}: toca un vaso de agua.</p>`}
 if(d>0&&(k==="cubatas"||k==="cervezas"||k==="vino"))p.tragos=0;
 if(k==="tragos"){p.total=Math.max(0,(p.total||0)+d);if(p.tragos>=12){p.cubatas+=Math.floor(p.tragos/12);p.tragos%=12}}
 save();if(quiet)return msg;render();if(msg)modal(msg+'<button class="pri" onclick="close_()">Vale</button>')}
window.close_=close;
const NOMBRES={yonunca:"Yo Nunca",vor:"Verdad o Reto",camarero:"Camarero",genio:"Genio y Borracho",popular:"EresPopular",prefieres:"¿Qué prefieres?",combi:"Combinado"};
let mode="",flipped=false,votes=[],mix={yonunca:20,vor:20,camarero:20,genio:20,popular:20,prefieres:20};
const conTragos=t=>typeof t==="string"?t.replace(/^Reparte (?=(a )?quien )/,()=>`Reparte ${2+Math.random()*4|0} tragos `):t;
function next(k){if(!deck[k]||!deck[k].length)deck[k]=mezcla(CARTAS[k]);
 const me=S.players[S.turn];const others=S.players.filter(p=>p!==me);
 const o=others[Math.random()*others.length|0];
 let c=deck[k].pop();
 card=Array.isArray(c)?c:conTragos(c.replaceAll("{P1}",me.name).replaceAll("{P2}",o.name));kind=(k==="verdad"||k==="reto")?"vor":k;render()}
function pickType(){const total=Object.values(mix).reduce((a,b)=>a+b,0);let x=Math.random()*total;
 for(const k in mix){x-=mix[k];if(x<0)return k}}
function round(){flipped=false;votes=[];card="";kind=mode==="combi"?pickType():mode;if(kind==="vor"||kind==="verdad"||kind==="reto"){kind="vor";render()}else next(kind)}
function start(m){mode=m;card="";kind="";go("game")}
function turn(){if(clasicoEquipos){const o=ordenEquipos();pasoEquipo=(pasoEquipo+1)%o.length;S.turn=S.players.indexOf(o[pasoEquipo])}else S.turn=(S.turn+1)%S.players.length;save();round()}
function flip(){flipped=!flipped;render()}
function vote(i){votes=votes.includes(i)?votes.filter(v=>v!==i):[...votes,i];render()}
function drinkVoted(){if(!votes.length)return;const who=votes.map(i=>esc(S.players[i].name)).join(", ");
 const msg=votes.map(i=>add(i,"tragos",1,true)).join("");turn();
 modal(`<h2>Beben</h2><p>${who}: +1 trago</p>${msg}<button class="pri" onclick="close_()">Vale</button>`)}
function setMix(k,v,el){mix[k]=+v;document.querySelectorAll("[data-k] .mp").forEach(s=>s.textContent=pct(s.parentNode.dataset.k));
 $("#go").disabled=!Object.values(mix).some(x=>x>0)}
function pct(k){const t=Object.values(mix).reduce((a,b)=>a+b,0);return (t?Math.round(mix[k]*100/t):0)+"%"}
function game(){const p=S.players[S.turn];let o=gameTop()+liq(NOMBRES[kind]||NOMBRES[mode],kind);const who=`<p class="turno">${clasicoEquipos?`${eqL(equipoDe(p))} · `:""}${esc(p.name)}</p>`;
 const nextBtn=`<p>Toca la carta para continuar.</p>`,tapC=`onclick="turn()"`;
 if(kind==="vor")o+=`<p>Turno de ${esc(p.name)}</p>`+(card?`<div class="card" ${cs("vor")}>${esc(card)}</div>${who}<button class="big pri" onclick="turn()">Hecho</button><button class="big" onclick="refuse()">Me niego (+2 tragos)</button>`:`<button class="big" ${cc("vor")} onclick="next('verdad')">Verdad</button><button class="big" ${cc("vor")} onclick="next('reto')">Reto</button>`);
 else if(kind==="genio")o+=`${flipped?"":`<div class="t7" data-k="${esc(card[0])}">7</div>`}<button class="card flip ${flipped?"back":""}" ${cs("genio")} onclick="${flipped?"turn()":"flip()"}">${esc(card[flipped?1:0])}</button>${who}<p>${flipped?"Quien acertó primero reparte tragos.":"Toca la carta para ver la respuesta."}</p>`+(flipped?nextBtn:"");
 else{o+=`<div class="card${kind==="popular"&&!votes.length?"":" tap"}" ${cs(kind)} ${kind==="popular"?(votes.length?`onclick="drinkVoted()"`:""):tapC}>${esc(card)}</div>${who}`;
  if(kind==="prefieres")o+=`<p>Levantad la mano quienes prefiráis la primera opción y dejadla abajo quienes prefiráis la segunda. La minoría bebe (si hay empate, nadie bebe).</p>`+nextBtn;
  if(kind==="yonunca")o+=`<p>Quien lo haya hecho, que levante la mano.</p>`+nextBtn;
  if(kind==="camarero")o+=`<p>Apuntad los tragos repartidos en 📊.</p>`+nextBtn;
  if(kind==="popular")o+=`<p>A la de tres, señalad. Marca al más votado (a todos si hay empate).</p><div class="grid">${S.players.map((q,i)=>`<button class="em ${votes.includes(i)?"sel":""}" aria-pressed="${votes.includes(i)}" onclick="vote(${i})">${tok(q.e)}<br>${esc(q.name)}</button>`).join("")}</div>${votes.length?"<p>Toca la carta para continuar.</p>":""}`}
 return o+bar()}
function addPlayer(){const input=$("#name"),n=input.value.trim();if(!n)return;
 const used=S.players.map(p=>p.e);let e=sel;
 if(e<0||used.includes(e)){const free=EMB.map((_,i)=>i).filter(i=>!used.includes(i));e=free.length?free[Math.random()*free.length|0]:Math.random()*EMB.length|0}
 S.players.push({name:n,e,tragos:0,deuda:0,cubatas:0,chupitos:0,cervezas:0,vino:0,total:0});sel=-1;save();render()}
const form=()=>`<div class="alta"><input id="name" maxlength="20" placeholder="Nombre del jugador" onkeydown="if(event.key==='Enter')addPlayer()"><button class="pri" onclick="addPlayer()">Añadir</button></div><p class="pista">Elige emblema (opcional): desliza ← →</p><div class="tira">${EMB.map((n,i)=>`<button class="em ${sel===i?"sel":""}" aria-pressed="${sel===i}" ${S.players.some(p=>p.e===i)?"disabled":""} aria-label="${n}" onclick="pick(${i})">${tok(i)}</button>`).join("")}</div>`;
function pick(i){const v=$("#name").value,x=$(".tira").scrollLeft;sel=sel===i?-1:i;render();$("#name").value=v;$(".tira").scrollLeft=x}
const list=()=>S.players.map((p,i)=>`<div class="row panel">${tok(p.e)}<span>${esc(p.name)}</span><button aria-label="Quitar" onclick="quitar(${i})">✕</button></div>`).join("");
function quitar(i){S.players.splice(i,1);if(i<S.turn)S.turn--;if(S.turn>=S.players.length)S.turn=0;card="";save();render();votes=[];flipped=false;E.sucio=true}
let back="menu";
let joinEd=false;function open_(v){if(!["score","join","settings","edit"].includes(view))back=view;go(v)}
const gameTop=()=>`<div class="top"><button onclick="atras()">${padre(view)==="menu"?"← Menú":"←"}</button><span><button onclick="open_('score')">📊</button> <button aria-label="Ajustes" onclick="open_('settings')">⚙️</button></span></div>`;
function bar(){return ""}
const marcador=()=>`<div class="tres">${S.players.map((p,i)=>`<div class="ficha">${tok(p.e)}<b class="nom">${esc(p.name)}</b>${KEYS.map(([k,l])=>`<div class="met"><span>${l}</span><div><button aria-label="Restar ${l} a ${esc(p.name)}" onclick="add(${i},'${k}',-1)">−</button><b>${p[k]}</b><button aria-label="Sumar ${l} a ${esc(p.name)}" onclick="add(${i},'${k}',1)">+</button></div></div>`).join("")}</div>`).join("")}</div>`;
function render(){let o="";
 if(view==="lang")o=logo+`<h1>KalyzRo</h1><div class="panel"><b>⚠️ Atención</b><br>Juego para mayores de edad. Si vais a beber alcohol, con moderación y un vaso de agua cada 12 tragos, cubata, 4 chupitos, 3 cervezas o 3 copas de vino. Nadie está obligado a beber. Si bebes, no conduzcas.<br><small>Al elegir idioma confirmas que eres mayor de edad.</small></div><div class="flags">${FLAGS.map(([c,n,f])=>`<button class="flag" aria-label="${n}" onclick="setLang('${c}')">${h(f)}</button>`).join("")}</div>`;
 if(view==="mode")o=`<div class="top"><button onclick="go('lang')">← Idioma</button></div>${logo}<button class="big pri" onclick="go('players')">Un Móvil</button><button class="big" disabled>Sala Multijugador (próximamente)</button>`;
 if(view==="players")o=`<div class="top"><button onclick="go('mode')">←</button></div><h2>Jugadores</h2>${form()}<div class="lista">${list()}</div><button class="big pri" ${S.players.length<2?"disabled":""} onclick="go('menu')">Empezar</button>`;
 if(view==="menu")o=`<div class="top"><button onclick="soon('Buzón de sugerencias')">?</button><button onclick="soon('Biblioteca')">📖</button><button onclick="open_('settings')">⚙️</button></div><h1>KalyzRo</h1><button class="big" onclick="go('tabcfg')">Tablero</button><button class="big" onclick="go('bs')">Beber y Sufrir</button><button class="big pri" onclick="go('classic')">Classic</button><button class="big" onclick="go('romance')">Alcohol y Romance</button><button class="big" onclick="pedirEquipos(empezarVersus)">Versus</button>`;
 if(view==="classic")o=gameTop()+`<h2>Classic</h2>`+["yonunca","vor","camarero","genio","popular"].map(k=>`<button class="big" ${cc(k)} onclick="start('${k}')">${NOMBRES[k]}</button>`).join("")+`<button class="big" onclick="go('combi')">Combinado</button><button class="big" onclick="clasicoEquipos?(clasicoEquipos=false,render()):pedirEquipos(()=>{clasicoEquipos=true;pasoEquipo=0;S.turn=S.players.indexOf(ordenEquipos()[0]);go('classic')})">Por equipos: ${clasicoEquipos?"Sí":"No"}</button>`;
 if(view==="combi")o=gameTop()+`<h2>Combinado</h2><div class="panel">${Object.keys(mix).map(k=>`<label class="mix"><span data-k="${k}"><span class="mn">${NOMBRES[k]}</span>: <span class="mp">${pct(k)}</span></span><input type="range" min="0" max="100" step="5" value="${mix[k]}" oninput="setMix('${k}',this.value,this)"></label>`).join("")}</div><button id="go" class="big pri" ${Object.values(mix).some(x=>x>0)?"":"disabled"} onclick="start('combi')">Jugar</button>`;
 if(view==="game")o=game();
 if(view==="bs")o=gameTop()+`<h2>Beber y Sufrir</h2>`+Object.keys(JUEGOS).map(k=>`<button class="big pri" onclick="bsOpen('${k}')">${JUEGOS[k].nombre}</button>`).join("");
 if(view==="bsg")o=bsHtml()+bar();
 if(view==="score")o=`<button onclick="go(back)">← Volver</button><h2>Marcador y deudas</h2>`+marcador();
 if(view==="join")o=`<button onclick="go(joinEd?'edit':back);joinEd=false">← Volver</button><h2>Añadir jugador</h2>${form()}<div class="lista">${list().replace(/<button[^>]*>✕<\/button>/g,"")}</div>`;
 if(view==="settings")o=`<button onclick="go(back)">← Volver</button><h2>Ajustes</h2><button class="big" onclick="idiomaModal()">Cambiar idioma</button><button class="big" onclick="size()">Cambiar tamaño de letra</button><button class="big" onclick="go('edit')">Editar jugadores</button>${tiemposUI()}<button class="big" onclick="go('colores')">Colores de los grupos</button><button class="big" onclick="compartir()">Compartir la app</button>`;
 if(view==="colores")o=`<button onclick="go('settings')">← Volver</button><h2>Colores de los grupos</h2><div class="panel">${[["yonunca","Yo Nunca"],["vor","Verdad o Reto"],["camarero","Camarero"],["genio","Genio y Borracho"],["popular","EresPopular"],["picante","Picantes (Alcohol y Romance)"],["versus","Versus"]].map(([k,n])=>`<label class="colr"><span class="muestra" ${cc(k)}>${n}</span><input type="color" value="${COL(k)}" onchange="S.col=S.col||{};S.col[\'${k}\']=this.value;save();render()"></label>`).join("")}</div><button class="big" onclick="S.col={};save();render()">Restaurar colores</button>`;
 if(view==="edit")o=`<button onclick="go('settings')">← Volver</button><h2>Editar jugadores</h2>`+S.players.map((p,i)=>`<div class="row panel">${tok(p.e)}<input aria-label="Nombre" maxlength="20" value="${esc(p.name)}" onchange="renombrar(${i},this.value)"><button aria-label="Quitar" ${S.players.length<=2?"disabled":""} onclick="quitar(${i})">✕</button></div>`).join("")+`<button class="big pri" onclick="joinEd=true;go('join')">Añadir jugador</button><p>Para quitar a alguien tienen que quedar al menos 2 jugadores.</p>`;
 if(VISTAS[view])o=VISTAS[view]();
 $("#pie").innerHTML="";$("#app").innerHTML=o;const barra=$("#app .bar");if(barra)$("#pie").appendChild(barra);document.documentElement.style.fontSize=(S.size||16)+"px";ajustar()}
// encoge el contenido lo necesario para que quepa sin desplazarse (hasta un mínimo legible)
function ajustar(){const a=$("#app"),b=$("#pie .bar"),bh=b?b.offsetHeight:0;$("main").style.paddingBottom=(bh+6)+"px";a.style.zoom=1;
 const libre=innerHeight-bh-14;let z=1;for(let i=0;i<5;i++){const h=a.getBoundingClientRect().height;if(h<=libre)break;z=Math.max(.6,z*libre/h*.99);a.style.zoom=z}
 /* solo el tablero: centrado vertical */
 a.style.setProperty("--cy","0px");if(view==="tablero"){const h=a.getBoundingClientRect().height,l2=libre-8;if(h<l2)a.style.setProperty("--cy",Math.max(0,(l2-h)/2/z)+"px")}}
addEventListener("resize",()=>{if(document.activeElement.tagName!=="INPUT")ajustar()});
function setLang(c){if(c!=="es"){modal('<p>Este idioma llegará más adelante. De momento, toca la bandera de España.</p><button class="pri" onclick="close_()">Vale</button>');return}go("mode")}
const APP_URL="https://kalyzro.github.io/KalyzRo/";
const msgComp=()=>(window.i18nT?i18nT("Prueba KalyzRo, el juego para beber con amigos (solo mayores de edad):"):"Prueba KalyzRo, el juego para beber con amigos (solo mayores de edad):");
function compartir(){modal(`<h3>Compartir la app</h3><button class="big pri" onclick="compWa()">Enviar por WhatsApp</button><button class="big" onclick="compCopia()">Copiar enlace</button>${navigator.share?'<button class="big" onclick="compNativo()">Otras apps…</button>':""}<p id="compm"></p><button class="big" onclick="close_()">Cerrar</button>`)}
function compWa(){window.open("https://wa.me/?text="+encodeURIComponent(msgComp()+" "+APP_URL),"_blank")}
async function compCopia(){try{await navigator.clipboard.writeText(APP_URL)}catch(e){const t=document.createElement("textarea");t.value=APP_URL;document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(_){}t.remove()}$("#compm").textContent="¡Enlace copiado!"}
function compNativo(){try{navigator.share({title:"KalyzRo",text:msgComp(),url:APP_URL})}catch(e){}}
function soon(n){modal(`<h2>${n}</h2><p>Llega en las próximas fases.</p><button class="pri" onclick="close_()">Vale</button>`)}
function refuse(){const i=S.turn;turn();add(i,"tragos",2)}
const TMR={bomba:["💣 Bomba",3,15,1],genio:["🧠 Genio y Borracho",3,20,1],mimica:["🎬 Mímica",20,120,5]};
function tiemposUI(){return `<button class="big" onclick="cronoModal()">⏱ Cronómetro</button>`}
function cronoModal(){modal(`<h3>Cronómetro</h3><div class="panel">${Object.keys(TMR).map(k=>`<div class="tmr"><span>${TMR[k][0]}</span><button aria-label="-" onclick="tmCambia('${k}',-1)">−</button><b>${TMP(k)} s</b><button aria-label="+" onclick="tmCambia('${k}',1)">+</button></div>`).join("")}</div><button class="big" onclick="S.tm={};save();cronoModal()">Valores por defecto</button><button class="big pri" onclick="close_()">Cerrar</button>`)}
function tmCambia(k,d){const r=TMR[k];S.tm=S.tm||{};S.tm[k]=Math.min(r[2],Math.max(r[1],TMP(k)+d*r[3]));save();cronoModal()}
function size(){S.size=({16:18,18:20,20:16})[S.size||16];save();render()}
function renombrar(i,v){v=v.trim();if(v){S.players[i].name=v;card="";votes=[];flipped=false;save()}render()}
render();
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js");
/* ---- instalar la app y evitar recargas ---- */
let instEv=null;
const esApp=()=>(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
const esIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const tI=t=>window.i18nT?i18nT(t):t;
function cierraInst(recuerda){const e=document.getElementById("inst");if(e)e.remove();if(recuerda){try{sessionStorage.setItem("noInst","1")}catch(x){}}}
function ofreceInstalar(){let n=0;try{n=sessionStorage.getItem("noInst")}catch(x){}if(n||esApp()||document.getElementById("inst"))return;
 const ios=!instEv&&esIOS();if(!instEv&&!ios)return;
 const d=document.createElement("div");d.id="inst";
 d.innerHTML=`<b>${tI("Instalar KalyzRo")}</b><span>${ios?tI("Para instalarla: toca el botón Compartir y elige «Añadir a pantalla de inicio»."):tI("Úsala como una app: se abre a pantalla completa y funciona sin conexión.")}</span><div>${ios?"":`<button class="pri" id="iok">${tI("Instalar")}</button>`}<button id="ino">${ios?tI("Vale"):tI("Ahora no")}</button></div>`;
 document.body.appendChild(d);
 const ok=document.getElementById("iok");if(ok)ok.onclick=async()=>{const e=instEv;instEv=null;cierraInst(false);if(e){e.prompt();try{await e.userChoice}catch(x){}}};
 document.getElementById("ino").onclick=()=>cierraInst(true)}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();instEv=e;setTimeout(ofreceInstalar,600)});
addEventListener("appinstalled",()=>{instEv=null;cierraInst(false)});
addEventListener("load",()=>setTimeout(ofreceInstalar,1500));
// es una app, no una pestaña: sin recargar con teclado (el gesto de bajar para recargar se anula en CSS)
addEventListener("keydown",e=>{const k=(e.key||"").toLowerCase();if(k==="f5"||((e.ctrlKey||e.metaKey)&&k==="r"))e.preventDefault()});

/* pausar y reanudar los temporizadores tocándolos */
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
 if(t.closest(".t7"))t7toggle();else if(t.closest("svg.bomba"))bombaToggle();else if(t.closest("#crono.crono"))mimToggle()});
