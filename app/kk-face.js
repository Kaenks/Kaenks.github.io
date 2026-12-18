/* Känks faces: one face, many looks. Code = "f" + 8 base-36 digits:
   skin, hair, hair colour, beard, eyes, glasses, background, shirt. Fits in the 16 characters the database allows. */
(()=>{
const SKIN=[['#ffe4cf','#f2c3a0','#d99d78'],['#f8cfae','#e8aa82','#c9845c'],['#ecb68c','#d6966a','#b4724a'],['#d49a6c','#bb7c50','#985c36'],['#b07448','#965c34','#784220'],['#86522e','#6c3e20','#522c14'],['#5e3a22','#4a2c18','#36200e']];
const HC=['#1f1b22','#3d2618','#6e4426','#d9a94f','#b24a28','#9b9aa3','#ecebf0','#ff6fae','#4d8dff'];
const EYE=['#6b3e1e','#2e1c10','#8d6a2c','#3d8a4c','#3b7fd6','#7d8b9a'];
const BG=[['#f2a7bd','#fbd9e2'],['#9cc7ee','#d6e9fa'],['#a9dbb0','#dcf2dd'],['#f5c27a','#fbe4bf'],['#c3b2f0','#e6ddfb'],['#f4ab90','#fbd8c9'],['#8fd8cc','#d0f1ea'],['#e9a5d8','#f8d6ef']];
const SH=['#3a3a44','#efeae2','#e5626f','#5b8fd6','#6fbf73','#f2cd5c','#a785d8','#e8975a'];
const N={skin:SKIN.length,hair:12,hc:HC.length,beard:5,eye:EYE.length,gl:4,bg:BG.length,sh:SH.length},K=Object.keys(N);
const parse=c=>{const o={};const s=/^f[0-9a-z]{8}$/.test(c||'')?c.slice(1):'00000000';K.forEach((k,i)=>o[k]=Math.min(N[k]-1,parseInt(s[i],36)||0));return o};
const code=o=>'f'+K.map(k=>(o[k]||0).toString(36)).join('');
const sh=(h,p)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=p<0?0:255,a=Math.abs(p);r=Math.round(r+(f-r)*a);g=Math.round(g+(f-g)*a);b=Math.round(b+(f-b)*a);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};

/* ---- clay renderer (6.2): every part is a piece of modelling clay with its own light and a soft shadow ---- */
const HEAD='M100 46C142 46 158 74 158 108C158 148 132 172 100 172S42 148 42 108C42 74 58 46 100 46Z';
let U=0;
/* small helpers: a lump of clay and a rolled strand */
const lump=(x,y,rx,ry,r,g)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r||0} ${x} ${y})" fill="url(#${g})" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>`;
const coil=(x,y,r,g,dk)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="#000" stroke-opacity=".2" stroke-width="1.2"/><path d="M${x-r*.45} ${y}a${r*.45} ${r*.45} 0 1 1 ${r*.45} ${r*.45}" stroke="${dk}" stroke-width="${Math.max(1.4,r*.22)}" fill="none" stroke-linecap="round" opacity=".55"/>`;
const strand=(d,g)=>`<path d="${d}" fill="url(#${g})" stroke="#000" stroke-opacity=".2" stroke-width="1.2" stroke-linejoin="round"/>`;
function hairParts(i,g,dk,u){
 const L=(...a)=>a.map(x=>lump(...x,g)).join(''),C=(...a)=>a.map(x=>coil(...x,g,dk)).join(''),S=(...a)=>a.map(d=>strand(d,g)).join('');
 const cap='M44 104C40 62 66 40 100 40S160 62 156 104C150 80 130 66 100 66S50 80 44 104Z';
 return [
  ['',''],
  ['',`<path d="${cap}" fill="url(#${g})" opacity=".92"/><path d="${cap}" fill="url(#st${u})"/>`],
  ['',`<path d="M44 106C40 80 48 66 56 60L62 104Z" fill="url(#fd${u})"/><path d="M156 106C160 80 152 66 144 60L138 104Z" fill="url(#fd${u})"/>`+L([70,52,20,13,-25],[96,40,24,14,-8],[124,44,22,14,12],[142,60,15,11,35],[84,60,18,10,-15],[112,56,20,10,5])],
  ['',S('M44 104C40 60 70 36 104 38C134 40 156 58 156 100C146 76 126 66 104 68C86 70 66 76 50 92Z')+L([66,60,22,12,-30],[96,48,28,14,-12],[128,50,24,13,10],[146,70,13,12,40])+S('M120 44C96 40 66 54 56 84C74 66 96 60 124 62Z')],
  ['',C([56,82,11],[64,62,12],[80,48,12],[100,42,12],[120,46,12],[136,60,12],[146,80,11],[74,68,9],[92,60,9],[110,58,9],[128,66,9],[48,102,9],[152,102,9])],
  [L([48,92,18,18,0],[58,62,19,19,0],[78,42,19,19,0],[100,34,20,20,0],[122,42,19,19,0],[142,62,19,19,0],[152,92,18,18,0],[46,120,15,15,0],[154,120,15,15,0]),L([60,80,13,13,0],[76,62,13,13,0],[96,54,13,13,0],[116,56,13,13,0],[134,66,13,13,0],[146,84,12,12,0],[52,100,10,10,0],[148,100,10,10,0])],
  [S('M46 100C40 52 70 36 100 36S160 52 154 100L164 196H36Z'),S('M100 40C74 42 52 58 46 104C44 130 46 150 48 160C50 124 56 94 72 74C84 62 96 54 100 40Z','M100 40C126 42 148 58 154 104C156 130 154 150 152 160C150 124 144 94 128 74C116 62 104 54 100 40Z')],
  [S('M44 98C38 50 70 34 100 34S162 50 156 98C164 116 156 130 164 146C170 162 160 180 164 198H36C40 180 30 162 36 146C44 130 36 116 44 98Z'),S('M100 40C72 42 50 62 46 104C46 124 50 138 46 154C56 136 52 116 58 98C66 80 88 66 100 40Z','M100 40C128 42 150 62 154 104C154 124 150 138 154 154C144 136 148 116 142 98C134 80 112 66 100 40Z')],
  [L([100,26,20,18,0]),`<path d="${cap}" fill="url(#${g})"/>`+L([100,44,10,6,0])+`<path d="M82 30q18-10 36 0" stroke="${dk}" stroke-width="2.5" fill="none" opacity=".5"/>`],
  [S('M42 104C38 58 66 36 100 36S162 58 158 104L160 150C150 158 136 156 130 150H70C64 156 50 158 40 150Z'),S('M46 100C44 58 70 40 100 40S156 58 154 100C146 92 140 82 138 70C124 80 112 82 100 82S76 80 62 70C60 82 54 92 46 100Z')],
  [S('M34 116C30 60 62 30 100 30S170 60 166 116C166 150 160 176 150 200H50C40 176 34 150 34 116Z'),S('M100 34C62 34 40 62 38 106C36 132 44 156 52 172C54 140 54 116 56 104C58 76 76 58 100 58S142 76 144 104C146 116 146 140 148 172C156 156 164 132 162 106C160 62 138 34 100 34Z')+`<path d="M56 104C58 76 76 58 100 58S142 76 144 104" stroke="${dk}" stroke-width="3" fill="none" opacity=".45"/><path d="M60 46q40-22 80 0" stroke="#fff" stroke-width="3" fill="none" opacity=".25"/>`],
  ['',`<path d="M44 106C40 82 48 70 56 64L62 104Z" fill="url(#fd${u})"/><path d="M156 106C160 82 152 70 144 64L138 104Z" fill="url(#fd${u})"/>`+S('M54 84C50 46 76 24 106 22C138 20 156 40 148 72C140 62 126 58 108 60C84 62 66 70 54 84Z')+L([116,30,24,13,15],[90,34,20,12,-20])]
 ][i]}
function beardParts(i,h,g,u){const dk=sh(h,-.3);return ['',
 `<path d="M48 120C50 154 72 174 100 174S150 154 152 120C146 140 130 146 120 142C112 150 88 150 80 142C70 146 54 140 48 120Z" fill="url(#st${u})"/><path d="M76 138q24 10 48 0" stroke="${h}" stroke-width="3" opacity=".25" fill="none"/>`,
 lump(88,141,13,5.5,8,g)+lump(112,141,13,5.5,-8,g),
 lump(89,141,12,5,8,g)+lump(111,141,12,5,-8,g)+strand('M90 156Q100 152 110 156L106 174Q100 178 94 174Z',g),
 strand('M48 124C50 160 72 182 100 182S150 160 152 124C146 138 136 146 126 144C118 140 110 138 100 138S82 140 74 144C64 146 54 138 48 124Z',g)+lump(88,140,13,5.5,8,g)+lump(112,140,13,5.5,-8,g)+`<path d="M70 150q8 14 18 20M130 150q-8 14-18 20M100 156v18" stroke="${dk}" stroke-width="2.2" opacity=".4" fill="none" stroke-linecap="round"/>`][i]}
function face(c,o2){o2=o2||{};const o=parse(c),u='kf'+(++U),[s0,s1,s2]=SKIN[o.skin],h=HC[o.hc],[b0,b1]=BG[o.bg],sc=SH[o.sh],e=EYE[o.eye],scarf=o.hair===10,dk=sh(h,-.38),g='hg'+u;
  const [hb,hf]=hairParts(o.hair,g,dk,u),bald=o.hair===0;
  const browC=scarf?'#3a2418':bald||o.hair===1?sh(h,o.hc>=5?-.1:.05):h;
  const pf=`filter="url(#pf${u})"`;
  const eye=x=>`<ellipse cx="${x}" cy="112" rx="11.5" ry="12" fill="url(#ew${u})"/><circle cx="${x+1}" cy="113.5" r="6.6" fill="${e}"/><circle cx="${x+1}" cy="113.5" r="6.6" fill="url(#ir${u})"/><circle cx="${x+1}" cy="113.5" r="3.1" fill="#140d0a"/><ellipse cx="${x+3.6}" cy="110" rx="2.4" ry="2" fill="#fff"/><circle cx="${x-2}" cy="117" r="1" fill="#fff" opacity=".6"/>`;
  const lid=x=>`<path d="M${x-14} 109C${x-10} 96 ${x+10} 96 ${x+14} 109C${x+6} 103 ${x-6} 103 ${x-14} 109Z" fill="${s1}"/>`;
  const gl=['',
   `<g ${pf}><path d="M64 112a15 15 0 1 0 30 0a15 15 0 1 0-30 0zM70 112a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0z" fill-rule="evenodd" fill="#2a2a30" transform="translate(-1 0) scale(1)"/><path d="M106 112a15 15 0 1 0 30 0a15 15 0 1 0-30 0zM112 112a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0z" fill-rule="evenodd" fill="#2a2a30"/><path d="M92 108q8-5 16 0" stroke="#2a2a30" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M64 108l-20-4M136 108l20-4" stroke="#2a2a30" stroke-width="5" stroke-linecap="round"/></g>`,
   `<g ${pf}><path d="M60 98h36a4 4 0 0 1 4 4v14a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10z M66 104v11a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5v-11z" fill-rule="evenodd" fill="#3b2a22"/><path d="M104 98h36v18a10 10 0 0 1-10 10h-20a10 10 0 0 1-10-10v-14a4 4 0 0 1 4-4z M106 104v11a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5v-11z" fill-rule="evenodd" fill="#3b2a22"/><path d="M96 104h8M60 103l-16-3M140 103l16-3" stroke="#3b2a22" stroke-width="5" stroke-linecap="round"/></g>`,
   `<g ${pf}><path d="M58 100h40v10c0 12-8 18-20 18s-20-6-20-18zM102 100h40v10c0 12-8 18-20 18s-20-6-20-18z" fill="#1d1d24"/><path d="M56 101h88M44 99l14 2M156 99l-14 2" stroke="#1d1d24" stroke-width="5" stroke-linecap="round"/></g><path d="M66 106q6-2 12 0M110 106q6-2 12 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`][o.gl];
  const smile=o.beard===4?`<path d="M86 150q14 8 28 0" stroke="#4a1820" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M78 146Q100 170 122 146Q100 156 78 146Z" fill="#5a1d26"/><path d="M83 148Q100 157 117 148L115 152Q100 160 85 152Z" fill="#fbf6ef"/><path d="M84 157Q100 168 116 157" stroke="${s0}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M74 144q3-4 7-2M126 144q-3-4-7-2" stroke="${s2}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 200 200" ${o2.cls?`class="${o2.cls}"`:''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<radialGradient id="bg${u}" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b0}"/></radialGradient>
<radialGradient id="sk${u}" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="${s0}"/><stop offset=".7" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></radialGradient>
<radialGradient id="${g}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${sh(h,.3)}"/><stop offset=".55" stop-color="${h}"/><stop offset="1" stop-color="${sh(h,-.32)}"/></radialGradient>
<radialGradient id="nz${u}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${sh(s0,.15)}"/><stop offset="1" stop-color="${s2}"/></radialGradient>
<radialGradient id="ew${u}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1ece5"/><stop offset="1" stop-color="#cfc6bb"/></radialGradient>
<radialGradient id="ir${u}" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
<radialGradient id="ck${u}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff6f7f" stop-opacity=".4"/><stop offset="1" stop-color="#ff6f7f" stop-opacity="0"/></radialGradient>
<linearGradient id="fd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h}" stop-opacity=".95"/><stop offset="1" stop-color="${h}" stop-opacity=".05"/></linearGradient>
<linearGradient id="swg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(sc,.18)}"/><stop offset="1" stop-color="${sh(sc,-.2)}"/></linearGradient>
<pattern id="st${u}" width="7" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="${dk}" opacity=".7"/><circle cx="5" cy="3.5" r=".6" fill="${dk}" opacity=".55"/><circle cx="2.5" cy="5" r=".5" fill="${dk}" opacity=".5"/></pattern>
<pattern id="kn${u}" width="10" height="9" patternUnits="userSpaceOnUse"><path d="M0 0l5 6 5-6" stroke="#000" stroke-opacity=".16" stroke-width="2" fill="none"/></pattern>
<filter id="pf${u}" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="sb"/><feOffset in="sb" dx="1.5" dy="4" result="so"/><feFlood flood-color="#2a0c00" flood-opacity=".32"/><feComposite in2="so" operator="in" result="shd"/>
 <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/>
 <feDiffuseLighting in="b" surfaceScale="6" diffuseConstant="1.1" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting>
 <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".95" k2=".28" k3="0" k4="0" result="m"/>
 <feSpecularLighting in="b" surfaceScale="6" specularConstant=".32" specularExponent="12" lighting-color="#fff8ee" result="s"><fePointLight x="40" y="0" z="170"/></feSpecularLighting>
 <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .28 -.09" result="n2"/>
 <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="9" result="mo"/><feColorMatrix in="mo" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 -.2" result="mo2"/>
 <feMerge result="all"><feMergeNode in="m"/><feMergeNode in="mo2"/><feMergeNode in="n2"/><feMergeNode in="s"/></feMerge><feComposite in="all" in2="SourceAlpha" operator="in" result="clay"/>
 <feMerge><feMergeNode in="shd"/><feMergeNode in="clay"/></feMerge></filter>
<clipPath id="hc${u}"><path d="${HEAD}"/></clipPath><clipPath id="cl${u}"><circle cx="100" cy="100" r="100"/></clipPath></defs>
<g clip-path="url(#cl${u})"><rect width="200" height="200" fill="${o2.flat?'none':`url(#bg${u})`}"/>
<ellipse cx="100" cy="196" rx="86" ry="14" fill="#000" opacity=".12"/>
${hb?`<g ${pf}>${hb}</g>`:''}
<g ${pf}><path d="M14 214C16 186 48 174 100 174S184 186 186 214Z" fill="url(#swg${u})"/></g>
<path d="M14 214C16 186 48 174 100 174S184 186 186 214Z" fill="url(#kn${u})"/>
<g ${pf}><path d="M80 150h40v30c-6 10-34 10-40 0z" fill="${s2}"/><path d="M68 178Q100 202 132 178" stroke="${sh(sc,-.12)}" stroke-width="12" fill="none" stroke-linecap="round"/></g>
<path d="M72 180Q100 198 128 180" stroke="#000" stroke-opacity=".18" stroke-width="2" stroke-dasharray="1 4" fill="none"/>
${scarf?'':`<g ${pf}><ellipse cx="41" cy="114" rx="11" ry="14" fill="${s1}"/><ellipse cx="159" cy="114" rx="11" ry="14" fill="${s1}"/></g><path d="M42 108q-5 6 0 13M158 108q5 6 0 13" stroke="${s2}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`}
<g ${pf}><path d="${HEAD}" fill="url(#sk${u})"/></g>
<g clip-path="url(#hc${u})" opacity=".07" stroke="#000" fill="none" stroke-width="1.2"><path d="M82 60a14 10 0 0 1 36 0M86 64a10 7 0 0 1 28 0M90 68a6 4 0 0 1 20 0"/></g>
<circle cx="68" cy="138" r="14" fill="url(#ck${u})"/><circle cx="132" cy="138" r="14" fill="url(#ck${u})"/>
${o.beard?`<g ${pf}>${beardParts(o.beard,h,g,u)}</g>`:''}
${o.gl===3?'':eye(78)+eye(122)}<g ${pf}>${o.gl===3?'':lid(78)+lid(122)}</g>
<g ${pf}><path d="M62 94Q76 84 92 91M108 91Q124 84 138 94" stroke="${browC}" stroke-width="8.5" fill="none" stroke-linecap="round"/></g>
<g ${pf}><ellipse cx="100" cy="130" rx="12" ry="11" fill="url(#nz${u})"/></g><path d="M94 137q2 1.5 4 .5M106 137q-2 1.5-4 .5" stroke="${sh(s2,-.4)}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
${smile}
${hf?`<g ${pf}>${hf}</g>`:''}${gl}
</g></svg>`}
/* ready-made faces: a mix of looks */
const PRE=['f12100000','f32011012','f06304023','f45001034','f24140040','f18203151','f50041062','f2a800073','f03403075','f3b030003','f19304016','f61011320','f27202032','f02525241','f46000057','f14403064','f33120170','f26704001','f52031015','f00645123'];
const hash=s=>{let x=2166136261;for(const ch of String(s))x=Math.imul(x^ch.charCodeAt(0),16777619);return x>>>0};
const isF=a=>/^f[0-9a-z]{8}$/.test(a||'');
window.KK_FACE=face;
window.KK_FACES={N,K,parse,code,PRE,isF,HC,SKIN,EYE,BG,SH,
  /* anybody without a face yet (older profiles chose a game picture) gets a fixed one from their name */
  of:(av,seed)=>isF(av)?av:PRE[hash(seed||av||'k')%PRE.length],
  rand:()=>code(Object.fromEntries(K.map(k=>[k,Math.floor(Math.random()*N[k])])))};
window.KK_AV=(av,seed,o)=>face(KK_FACES.of(av,seed),o);
})();

/* ---------- the face builder: one sheet, a big preview, a row of topics, then the choices ---------- */
(()=>{
const F=KK_FACES,L=()=>(window.KK&&KK.lang?KK.lang():'de');
const T={de:{t:'Deine Figur',ok:'Fertig',x:'Abbrechen',rnd:'Zufall',pre:'Fertige',skin:'Haut',hair:'Frisur',hc:'Haarfarbe',beard:'Bart',eye:'Augen',gl:'Brille',bg:'Hintergrund',sh:'Shirt',
  H:['Glatze','Rasiert','Taper Fade','Kurz','Locken','Afro','Lang glatt','Lang gewellt','Dutt','Bob','Kopftuch','Tolle'],B:['Rasiert','Dreitagebart','Schnurrbart','Ziegenbart','Vollbart'],G:['Keine','Rund','Eckig','Sonnenbrille'],
  E:['Braun','Dunkelbraun','Haselnuss','Grün','Blau','Grau'],C:['Schwarz','Dunkelbraun','Braun','Blond','Rot','Grau','Weiß','Pink','Blau']},
 tr:{t:'Karakterin',ok:'Tamam',x:'Vazgeç',rnd:'Rastgele',pre:'Hazır',skin:'Ten',hair:'Saç',hc:'Saç rengi',beard:'Sakal',eye:'Gözler',gl:'Gözlük',bg:'Arka plan',sh:'Tişört',
  H:['Kel','Kısa kazıma','Taper fade','Kısa','Kıvırcık','Afro','Uzun düz','Uzun dalgalı','Topuz','Küt','Başörtüsü','Kabarık'],B:['Sakalsız','Kirli sakal','Bıyık','Keçi sakalı','Dolgun sakal'],G:['Yok','Yuvarlak','Köşeli','Güneş gözlüğü'],
  E:['Kahverengi','Koyu kahve','Ela','Yeşil','Mavi','Gri'],C:['Siyah','Koyu kahve','Kahverengi','Sarı','Kızıl','Gri','Beyaz','Pembe','Mavi']},
 en:{t:'Your character',ok:'Done',x:'Cancel',rnd:'Random',pre:'Ready-made',skin:'Skin',hair:'Hair',hc:'Hair colour',beard:'Beard',eye:'Eyes',gl:'Glasses',bg:'Background',sh:'Shirt',
  H:['Bald','Buzz cut','Taper fade','Short','Curls','Afro','Long straight','Long wavy','Bun','Bob','Headscarf','Quiff'],B:['Shaved','Stubble','Moustache','Goatee','Full beard'],G:['None','Round','Square','Sunglasses'],
  E:['Brown','Dark brown','Hazel','Green','Blue','Grey'],C:['Black','Dark brown','Brown','Blonde','Red','Grey','White','Pink','Blue']}};
const TABS=['pre','hair','hc','beard','skin','eye','gl','bg','sh'];
const css=`.kfe{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;animation:kfeF .2s ease-out}
.kfe .p{width:100%;max-width:520px;height:min(94svh,820px);background:#1c1c1e;color:#fff;border-radius:28px 28px 0 0;display:flex;flex-direction:column;overflow:hidden;animation:kfeU .32s cubic-bezier(.2,.9,.25,1);padding-bottom:env(safe-area-inset-bottom)}
.kfe .nb{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:8px;padding:14px 16px 6px}.kfe .nb b{text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:600 17px var(--sf,system-ui)}
.kfe .nb button{min-width:44px;height:44px;border:0;border-radius:22px;background:rgba(120,120,128,.24);color:#fff;font:600 16px var(--sf,system-ui);padding:0 14px}.kfe .nb .ok{background:#0a84ff}
.kfe .pv{display:grid;justify-items:center;gap:12px;padding:6px 0 14px}.kfe .pv .big{width:min(42vw,170px);aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.45);transition:transform .2s}.kfe .pv .big.pop{transform:scale(1.04)}
.kfe .pv .big svg,.kfe .gr svg{width:100%;height:100%;display:block}
.kfe .rnd{min-height:36px;padding:0 16px;border:0;border-radius:18px;background:rgba(120,120,128,.24);color:#fff;font:600 15px var(--sf,system-ui)}
.kfe .tb{display:flex;gap:8px;overflow-x:auto;padding:4px 16px 12px;scrollbar-width:none;flex:none}.kfe .tb::-webkit-scrollbar{display:none}
.kfe .tb button{flex:none;min-height:38px;padding:0 15px;border:0;border-radius:19px;background:rgba(120,120,128,.2);color:rgba(235,235,245,.85);font:600 15px var(--sf,system-ui)}.kfe .tb button.on{background:#fff;color:#000}
.kfe .bd{flex:1;overflow-y:auto;padding:4px 16px 20px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.kfe .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:12px 10px}.kfe .gr button{border:0;background:none;padding:0;color:rgba(235,235,245,.75);font:500 12.5px/1.2 var(--sf,system-ui);display:grid;gap:6px;justify-items:center;min-width:0}
.kfe .gr button i{display:block;width:100%;aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px transparent;transition:box-shadow .15s,transform .15s}.kfe .gr button.on i{box-shadow:0 0 0 3px #1c1c1e,0 0 0 5.5px #fff}.kfe .gr button:active i{transform:scale(.94)}
.kfe .gr button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kfe .gr button.on span{color:#fff}
.kfe .kfsw{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px 8px}.kfe .kfsw button,.kfe .gr button{width:auto;height:auto;min-height:0;min-width:0;margin:0;box-shadow:none;border-radius:0}.kfe .kfsw button{border:0;background:none;padding:0;display:grid;align-content:start;justify-items:center;gap:6px;color:rgba(235,235,245,.75);font:500 12px var(--sf,system-ui)}
.kfe .kfsw button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kfe .kfsw button i{width:50px;height:50px;flex:none;border-radius:50%;display:block;background:var(--k);box-shadow:inset 0 -6px 12px rgba(0,0,0,.25),inset 0 4px 8px rgba(255,255,255,.25)}.kfe .kfsw button.on i{box-shadow:0 0 0 3px #1c1c1e,0 0 0 5.5px #fff,inset 0 -6px 12px rgba(0,0,0,.25)}
@keyframes kfeF{from{opacity:0}}@keyframes kfeU{from{transform:translateY(100%)}}@media (prefers-reduced-motion:reduce){.kfe,.kfe .p{animation:none}}`;
KK_FACES.edit=(cur,done)=>{if(!document.getElementById('kfeCss'))document.head.appendChild(Object.assign(document.createElement('style'),{id:'kfeCss',textContent:css}));
  const t=T[L()]||T.de,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let o=F.parse(F.isF(cur)?cur:F.PRE[0]),tab=F.isF(cur)?'hair':'pre';
  const w=document.createElement('div');w.className='kfe';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
  w.innerHTML=`<div class="p"><div class="nb"><button type="button" data-x="1">${esc(t.x)}</button><b>${esc(t.t)}</b><button type="button" class="ok" data-ok="1">${esc(t.ok)}</button></div>
   <div class="pv"><div class="big"></div><button type="button" class="rnd" data-r="1">🎲 ${esc(t.rnd)}</button></div><div class="tb">${TABS.map(k=>`<button type="button" data-t="${k}">${esc(t[k])}</button>`).join('')}</div><div class="bd"></div></div>`;
  document.body.appendChild(w);const $=s=>w.querySelector(s),vib=n=>{try{if(window.KK&&KK.vib&&KK.vib()&&navigator.vibrate)navigator.vibrate(n)}catch(e){}};
  const big=()=>{$('.big').innerHTML=KK_FACE(F.code(o));const b=$('.big');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
  const with_=(k,v)=>F.code(Object.assign({},o,{[k]:v}));
  const body=()=>{w.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));const bd=$('.bd'),c=F.code(o);let h='';
    if(tab==='pre')h=`<div class="gr">${F.PRE.map(p=>`<button type="button" data-c="${p}" class="${p===c?'on':''}"><i>${KK_FACE(p)}</i></button>`).join('')}</div>`;
    else if(['hair','beard','gl'].includes(tab)){const nm={hair:t.H,beard:t.B,gl:t.G}[tab];h=`<div class="gr">${nm.map((n,i)=>`<button type="button" data-k="${tab}" data-v="${i}" class="${o[tab]===i?'on':''}"><i>${KK_FACE(with_(tab,i))}</i><span>${esc(n)}</span></button>`).join('')}</div>`}
    else{const col={skin:F.SKIN.map(s=>`radial-gradient(circle at 35% 30%,${s[0]},${s[1]} 60%,${s[2]})`),hc:F.HC,eye:F.EYE,bg:F.BG.map(b=>`linear-gradient(135deg,${b[1]},${b[0]})`),sh:F.SH}[tab],nm={hc:t.C,eye:t.E}[tab];
      h=`<div class="kfsw">${col.map((k,i)=>`<button type="button" data-k="${tab}" data-v="${i}" class="${o[tab]===i?'on':''}" aria-label="${esc(nm?nm[i]:t[tab]+' '+(i+1))}"><i style="--k:${k}"></i>${nm?`<span>${esc(nm[i])}</span>`:''}</button>`).join('')}</div>`}
    bd.innerHTML=h};
  const close=ok=>{const p=$('.p');p.style.transition='transform .22s ease-in';p.style.transform='translateY(100%)';w.style.transition='opacity .22s';w.style.opacity='0';setTimeout(()=>w.remove(),220);if(ok&&done)done(F.code(o))};
  w.addEventListener('click',e=>{if(e.target===w){close(false);return}const b=e.target.closest('button');if(!b)return;
    if(b.dataset.x)return close(false);if(b.dataset.ok){vib([15,25,15]);return close(true)}
    if(b.dataset.r){o=F.parse(F.rand());if(o.hair===10)o.beard=0;vib(12);big();body();return}
    if(b.dataset.t){tab=b.dataset.t;body();$('.bd').scrollTop=0;b.scrollIntoView({inline:'nearest',block:'nearest',behavior:'smooth'});return}
    if(b.dataset.c){o=F.parse(b.dataset.c);vib(8);big();body();return}
    if(b.dataset.k){o[b.dataset.k]=+b.dataset.v;vib(8);big();body()}});
  big();body()};
})();
