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
let U=0;
/* hair: [behind the head, in front of the forehead] */
const HAIR=(h,u)=>{const f=`url(#hg${u})`,hi=`url(#hh${u})`;return [
 ['',`<path d="M70 58q30-18 60 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".22"/>`],
 ['',`<path d="M50 104C47 64 70 42 100 42s53 22 50 62c-5-17-18-30-50-30S55 87 50 104z" fill="${f}" opacity=".82"/><path d="M58 76c10-12 24-18 42-18s32 6 42 18" stroke="${sh(h,.25)}" stroke-width="3" fill="none" opacity=".35"/><path d="M66 52q34-20 68 0" stroke="${hi}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".35"/>`],
 ['',`<path d="M49 108c-3-16-1-28 5-38l10 0c-5 10-7 24-6 38z" fill="url(#fd${u})"/><path d="M151 108c3-16 1-28-5-38l-10 0c5 10 7 24 6 38z" fill="url(#fd${u})"/><path d="M56 82C52 44 76 26 104 26c30 0 48 18 42 56-8-14-24-20-46-20-20 0-34 6-44 20z" fill="${f}"/><path d="M62 50q34-28 78 2" stroke="${hi}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`],
 ['',`<path d="M48 104C42 58 66 36 102 36c34 0 54 20 50 66-4-14-10-24-18-30-22 10-52 12-74 2-6 8-10 18-12 30z" fill="${f}"/><path d="M60 72c22 10 52 8 74-2-4-10-12-18-20-22-14 14-34 22-54 24z" fill="${f}"/><path d="M70 48q30-16 62 4" stroke="${hi}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>`],
 ['',`<g fill="${f}">${[[56,80,13],[66,62,14],[82,50,15],[100,46,15],[118,50,15],[134,62,14],[144,80,13],[74,72,11],[92,64,12],[110,64,12],[127,72,11],[50,98,10],[150,98,10]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="${hi}" opacity=".45">${[[80,46,5],[100,40,5],[118,46,5],[64,58,4],[136,58,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`],
 [`<circle cx="100" cy="82" r="66" fill="${f}"/>`,`<g fill="${f}">${[[52,86,18],[60,62,20],[78,46,20],[100,40,21],[122,46,20],[140,62,20],[148,86,18]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="${hi}" opacity=".35">${[[76,36,7],[100,30,7],[124,36,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`],
 [`<path d="M48 100C44 56 68 38 100 38s56 18 52 62l6 92H42z" fill="${f}"/>`,`<path d="M100 42C70 42 50 60 48 104c-1 14 0 30 2 40 4-30 10-58 26-74 12-10 22-16 24-28z" fill="${f}"/><path d="M100 42c30 0 50 18 52 62 1 14 0 30-2 40-4-30-10-58-26-74-12-10-22-16-24-28z" fill="${f}"/><path d="M72 52q14-8 26-8M104 44q16 0 28 10" stroke="${hi}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>`],
 [`<path d="M46 100C40 54 68 38 100 38s60 16 54 62c8 16 0 30 8 46 6 14-4 32-2 46H40c2-14-8-32-2-46 8-16 0-30 8-46z" fill="${f}"/>`,`<path d="M100 42C70 42 48 62 48 104c0 14 2 26 4 34 0-24 8-46 22-62 10-10 22-18 26-34z" fill="${f}"/><path d="M100 42c30 0 52 20 52 62 0 14-2 26-4 34 0-24-8-46-22-62-10-10-22-18-26-34z" fill="${f}"/><path d="M70 54q14-10 28-10M106 46q18 2 28 14" stroke="${hi}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>`],
 [`<circle cx="100" cy="28" r="20" fill="${f}"/>`,`<path d="M50 102C46 62 70 40 100 40s54 22 50 62c-6-20-16-32-28-36-14 6-30 6-44 0-12 4-22 16-28 36z" fill="${f}"/><path d="M84 30q16-10 32 0" stroke="${hi}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/><path d="M72 52q28-14 58 2" stroke="${hi}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>`],
 [`<path d="M46 102C42 56 68 38 100 38s58 18 54 64l2 46c-12 6-22 4-28-2H72c-6 6-16 8-28 2z" fill="${f}"/>`,`<path d="M48 100C46 60 68 40 100 40s54 20 52 60c-6-8-10-18-12-28-10 6-24 8-40 8s-30-2-40-8c-2 10-6 20-12 28z" fill="${f}"/><path d="M68 52q32-16 66 2" stroke="${hi}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>`],
 [`<path d="M38 112C34 60 62 32 100 32s66 28 62 80c0 30-6 56-18 80H56c-12-24-18-50-18-80z" fill="${f}"/>`,`<path d="M100 36c-34 0-56 24-58 64-1 22 4 44 12 60 2-22 2-44 2-56 0-26 18-44 44-44s44 18 44 44c0 12 0 34 2 56 8-16 13-38 12-60-2-40-24-64-58-64z" fill="${f}"/><path d="M56 104c0-26 18-44 44-44s44 18 44 44" stroke="${sh(h,-.25)}" stroke-width="3" fill="none" opacity=".5"/><path d="M64 50q34-24 74 0" stroke="${hi}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/>`],
 ['',`<path d="M49 104c-2-12-1-22 3-30h8c-4 8-5 18-4 30z" fill="${f}" opacity=".5"/><path d="M151 104c2-12 1-22-3-30h-8c4 8 5 18 4 30z" fill="${f}" opacity=".5"/><path d="M56 80c-2-26 12-44 34-50 6-10 22-16 38-10 18 6 26 24 20 44-2 8-4 12-6 16-6-14-20-18-44-18-18 0-32 6-42 18z" fill="${f}"/><path d="M92 32q20-14 44 0" stroke="${hi}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`]
]};
const NOHAIR_HAT=[0,1];
/* sculpted lines in the hair, like marks in modelling clay */
const GR=['','',
 '<path d="M74 40q26-10 56 2M70 52q30-12 64 0M66 64q34-10 70 2"/>',
 '<path d="M66 60q24 6 50 0M70 50q28 2 52-6M84 44q14 12 40 14"/>',
 '<path d="M62 62a6 6 0 1 1 8 4M80 50a6 6 0 1 1 8 4M100 44a6 6 0 1 1 8 4M118 50a6 6 0 1 1 8 4M134 62a6 6 0 1 1 8 4"/>',
 '<path d="M60 64a7 7 0 1 1 9 5M78 46a7 7 0 1 1 9 5M100 38a7 7 0 1 1 9 5M122 46a7 7 0 1 1 9 5M140 64a7 7 0 1 1 9 5M52 90a6 6 0 1 1 8 4M148 90a6 6 0 1 1 -8 4"/>',
 '<path d="M96 46q-26 14-40 64M88 50q-14 20-22 70M104 46q26 14 40 64M112 50q14 20 22 70"/>',
 '<path d="M94 48q-24 16-36 56M104 48q24 16 36 56M60 120q6 10 0 22M140 120q-6 10 0 22"/>',
 '<path d="M90 24q10-6 20 0M88 32q12 4 24 0M70 56q30-14 60 0"/>',
 '<path d="M66 58q34-16 68 0M74 48q26-10 52 0"/>',
 '<path d="M62 90q38-34 76 0"/>',
 '<path d="M100 26q22-6 40 10M96 34q22-2 38 16M70 62q30-14 62-4"/>'];
function face(c,o2){o2=o2||{};const o=parse(c),u='kf'+(++U),[s0,s1,s2]=SKIN[o.skin],h=HC[o.hc],[b0,b1]=BG[o.bg],sc=SH[o.sh],e=EYE[o.eye],[hb,hf]=HAIR(h,u)[o.hair],scarf=o.hair===10;
  const beard=[ '',
   `<path d="M54 112c2 30 20 50 46 52 26-2 44-22 46-52-6 18-18 26-28 22-6-2-12-2-18-2s-12 0-18 2c-10 4-22-4-28-22z" fill="${h}" opacity=".32"/>`,
   `<path d="M80 134c6-6 14-7 20-3 6-4 14-3 20 3-6 5-14 6-20 2-6 4-14 3-20-2z" fill="${h}"/>`,
   `<path d="M82 133c6-5 12-6 18-2 6-4 12-3 18 2-5 4-12 5-18 1-6 4-13 3-18-1z" fill="${h}"/><path d="M90 146c4 10 16 10 20 0l-2 16c-4 4-12 4-16 0z" fill="${h}"/>`,
   `<path d="M52 108c0 34 18 58 48 60 30-2 48-26 48-60-4 10-8 16-14 20-8-6-20-8-34-8s-26 2-34 8c-6-4-10-10-14-20z" fill="${h}"/><path d="M82 133c6-5 12-6 18-2 6-4 12-3 18 2-5 4-12 5-18 1-6 4-13 3-18-1z" fill="${sh(h,-.2)}"/><path d="M60 140q12 16 30 22" stroke="${sh(h,.35)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".35"/>`][o.beard];
  const mouthOpen=o.beard!==4;
  const gl=['',
   `<g fill="none" stroke="#1c1c22" stroke-width="4"><circle cx="80" cy="108" r="15"/><circle cx="120" cy="108" r="15"/><path d="M95 106q5-4 10 0M65 104l-12-4M135 104l12-4"/></g>`,
   `<g fill="rgba(255,255,255,.12)" stroke="#1c1c22" stroke-width="4" stroke-linejoin="round"><rect x="63" y="95" width="33" height="26" rx="7"/><rect x="104" y="95" width="33" height="26" rx="7"/><path d="M96 105h8M63 102l-10-3M137 102l10-3" fill="none"/></g>`,
   `<g><path d="M60 98h36l-2 14c-2 10-28 12-32 0zM104 98h36l-2 14c-2 10-28 12-32 0z" fill="#16161c"/><path d="M58 98h84M96 101q4-3 8 0" stroke="#16161c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M68 103l8 0M112 103l8 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/></g>`][o.gl];
  const eyes=o.gl===3?'':[80,120].map(x=>`<ellipse cx="${x}" cy="109" rx="10" ry="9.5" fill="#fbf7f2"/><circle cx="${x+1}" cy="109" r="6.8" fill="${e}"/><circle cx="${x+1}" cy="109" r="6.8" fill="url(#ir${u})"/><circle cx="${x+1}" cy="109" r="3.2" fill="#120c0a"/><circle cx="${x+3.2}" cy="106" r="2.1" fill="#fff" opacity=".9"/><path d="M${x-11} 106q11-11 22 0q-11-5-22 0z" fill="${s1}"/><path d="M${x-11} 106q11-7 22 0" stroke="${sh(s2,-.4)}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('');
  const brows=scarf?`<path d="M68 92q12-7 22-2M110 90q10-5 22 2" stroke="#2a1c14" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M68 92q12-7 22-2M110 90q10-5 22 2" stroke="${o.hair===0?sh(s2,-.3):sh(h,-.08)}" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 200 200" ${o2.cls?`class="${o2.cls}"`:''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<radialGradient id="bg${u}" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b0}"/></radialGradient>
<radialGradient id="sk${u}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${s0}"/><stop offset=".62" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></radialGradient>
<linearGradient id="hg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(h,.18)}"/><stop offset="1" stop-color="${sh(h,-.22)}"/></linearGradient>
<linearGradient id="hh${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="sh${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(sc,.12)}"/><stop offset="1" stop-color="${sh(sc,-.25)}"/></linearGradient>
<radialGradient id="ir${u}" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
<linearGradient id="fd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h}" stop-opacity=".9"/><stop offset="1" stop-color="${h}" stop-opacity=".1"/></linearGradient>
<pattern id="dt${u}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.2" fill="#000"/></pattern>
<filter id="pf${u}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/>
 <feSpecularLighting in="b" surfaceScale="5" specularConstant=".5" specularExponent="14" lighting-color="#fff" result="sp"><fePointLight x="40" y="10" z="150"/></feSpecularLighting>
 <feComposite in="sp" in2="SourceAlpha" operator="in" result="sp2"/>
 <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="b2"/><feOffset in="b2" dx="-3" dy="-4" result="o"/>
 <feComposite in="SourceAlpha" in2="o" operator="out" result="rim"/><feFlood flood-color="#000" flood-opacity=".22"/><feComposite in2="rim" operator="in" result="rim2"/>
 <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .22 -.07" result="n2"/><feComposite in="n2" in2="SourceAlpha" operator="in" result="n3"/>
 <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rim2"/><feMergeNode in="n3"/><feMergeNode in="sp2"/></feMerge></filter>
<filter id="ds${u}" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer></filter>
<clipPath id="hc${u}"><path d="M100 46c36 0 50 28 50 60 0 34-22 58-50 58s-50-24-50-58c0-32 14-60 50-60z"/></clipPath>
<clipPath id="cl${u}"><circle cx="100" cy="100" r="100"/></clipPath></defs>
<g clip-path="url(#cl${u})"><rect width="200" height="200" fill="${o2.flat?'none':`url(#bg${u})`}"/>
<g filter="url(#pf${u})">${hb}</g>
<g filter="url(#pf${u})"><path d="M26 212c4-36 32-52 74-52s70 16 74 52z" fill="url(#sh${u})"/><path d="M74 164q26 18 52 0" stroke="${sh(sc,-.18)}" stroke-width="9" fill="none" stroke-linecap="round"/>${[60,72,128,140].map(x=>`<path d="M${x} ${x<100?186-(x-60)/2:186-(140-x)/2}v26" stroke="${sh(sc,-.12)}" stroke-width="2.5" opacity=".5"/>`).join('')}</g>
<g filter="url(#pf${u})"><path d="M84 138h32v26c-4 10-28 10-32 0z" fill="${s2}"/>
${scarf?'':`<ellipse cx="51" cy="112" rx="9" ry="12" fill="${s1}"/><ellipse cx="149" cy="112" rx="9" ry="12" fill="${s1}"/>`}
<path d="M100 46c36 0 50 28 50 60 0 34-22 58-50 58s-50-24-50-58c0-32 14-60 50-60z" fill="url(#sk${u})"/></g>
${scarf?'':`<path d="M48 108q4-4 6 2M152 108q-4-4-6 2" stroke="${sh(s2,-.25)}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".6"/>`}
<g clip-path="url(#hc${u})"><g filter="url(#ds${u})" opacity=".9">${hf.replace(/fill="url\(#h[gh]${u}\)"/g,'fill="#000"').replace(/stroke="url\(#hh${u}\)"/g,'stroke="none"')}</g></g>
<ellipse cx="72" cy="128" rx="10" ry="6.5" fill="#ff7f8f" opacity=".28"/><ellipse cx="128" cy="128" rx="10" ry="6.5" fill="#ff7f8f" opacity=".28"/>
${beard?`<g filter="url(#pf${u})">${beard}</g>`:''}
<g filter="url(#pf${u})"><path d="M96 112q4-4 8 0l5 16q2 8-9 9-11-1-9-9z" fill="${s1}"/></g><path d="M94 134q2 2 4 1M106 134q-2 2-4 1" stroke="${sh(s2,-.35)}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
${mouthOpen?`<path d="M84 141q16 15 32 0q-16 5-32 0z" fill="#6e2530"/><path d="M87 142q13 4 26 0l-2 4q-11 3-22 0z" fill="#fbf4ee"/><path d="M80 139q2-3 5-1M120 139q-2-3-5-1" stroke="${sh(s2,-.3)}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:`<path d="M87 143q13 7 26 0" stroke="#5a1a22" stroke-width="4" fill="none" stroke-linecap="round"/>`}
${eyes}
${brows.replace('stroke-width="5.5"','stroke-width="7"').replace('stroke-width="5"','stroke-width="6.5"')}
<g filter="url(#pf${u})">${hf}</g>${GR[o.hair]?`<clipPath id="hq${u}">${hf.replace(/<path[^>]*fill="none"[^>]*\/>/g,'')}</clipPath><g clip-path="url(#hq${u})" stroke="${sh(h,-.35)}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55">${GR[o.hair]}</g>`:''}${gl}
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
