/* Känks game art v3 — smooth, glossy, slightly creepy 3D objects drawn in SVG */
(()=>{
let N=0;
const lg=(id,stops,x1=0,y1=0,x2=0,y2=1)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const rg=(id,stops,cx=.35,cy=.3,r=.75,fx,fy)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx!=null?` fx="${fx}" fy="${fy}"`:''}>${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;
const blur=(id,s)=>`<filter id="${id}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
const base=(u,c)=>`<ellipse cx="100" cy="188" rx="56" ry="7" fill="#000" opacity=".55" filter="url(#s${u})"/><ellipse cx="100" cy="104" rx="84" ry="80" fill="${c}" opacity=".22" filter="url(#a${u})"/>`;
const bevel=u=>`<filter id="v${u}" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="b"/>
<feSpecularLighting in="b" surfaceScale="4.5" specularConstant="1.25" specularExponent="42" lighting-color="#fff" result="s"><feDistantLight azimuth="225" elevation="50"/></feSpecularLighting>
<feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
<feOffset in="b" dx="-5" dy="-7" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/>
<feFlood flood-color="#000" flood-opacity=".55"/><feComposite in2="e" operator="in"/><feGaussianBlur stdDeviation="2.4"/><feComposite in2="SourceAlpha" operator="in" result="sh"/>
<feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/></feMerge>
<feComposite in="m" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0"/></filter>`;
const common=u=>blur('s'+u,5)+blur('a'+u,16)+blur('g'+u,4)+blur('G'+u,9)+bevel(u);
const star=(x,y,r,c)=>`<path d="M${x} ${y-r}Q${x+r*.18} ${y-r*.18} ${x+r} ${y}Q${x+r*.18} ${y+r*.18} ${x} ${y+r}Q${x-r*.18} ${y+r*.18} ${x-r} ${y}Q${x-r*.18} ${y-r*.18} ${x} ${y-r}z" fill="${c||'#fff'}"/>`;
const ext=(d,n,c,dx,dy)=>Array.from({length:n},(_,i)=>`<path d="${d}" fill="${c}" transform="translate(${((i+1)*dx).toFixed(1)} ${((i+1)*dy).toFixed(1)})"/>`).reverse().join('');
const A={
imp(u,m){const caught=m==='caught',E=caught?'#5ab0ff':'#ff1f4b';return `<defs>${common(u)}
 ${rg('h'+u,[[0,'#5a1426'],[.45,'#2a0711'],[1,'#070103']],.32,.22,.9)}
 ${lg('r'+u,[[0,'#ff2d55',0],[.45,'#ff2d55',.9],[1,'#ff9a3c']],0,0,1,1)}
 ${rg('f'+u,[[0,'#000'],[.75,'#050103'],[1,'#1c050c']],.5,.42,.62)}
 ${rg('e'+u,[[0,'#fff'],[.35,E],[1,E,0]],.5,.5,.5)}</defs>
 ${base(u,E)}
 <g filter="url(#v${u})">
 <ellipse cx="100" cy="176" rx="62" ry="12" fill="#1a0509" opacity=".9" filter="url(#G${u})"/>
 <path d="M100 14c46 0 70 36 70 82 0 34-12 62-24 84H54C42 158 30 130 30 96c0-46 24-82 70-82z" fill="url(#h${u})"/>
 <path d="M64 40c-14 22-18 60-8 96M138 42c12 24 14 62 4 96M100 140v40" stroke="#000" stroke-width="7" opacity=".35" fill="none" filter="url(#g${u})"/>
 <path d="M100 14c46 0 70 36 70 82 0 34-12 62-24 84" fill="none" stroke="url(#r${u})" stroke-width="5" filter="url(#g${u})"/>
 <path d="M100 14c46 0 70 36 70 82 0 34-12 62-24 84" fill="none" stroke="url(#r${u})" stroke-width="1.6"/>
 <path d="M100 48c28 0 45 22 45 50 0 28-18 46-45 46s-45-18-45-46c0-28 17-50 45-50z" fill="url(#f${u})"/>
 <path d="M58 74c6-18 22-28 42-28" stroke="#ff2d55" stroke-width="1.4" opacity=".35" fill="none"/>
 ${caught?`<g filter="url(#g${u})"><path d="M72 90l18 8M128 90l-18 8" stroke="${E}" stroke-width="7" stroke-linecap="round"/></g><path d="M72 90l18 8M128 90l-18 8" stroke="#dff0ff" stroke-width="2.5" stroke-linecap="round"/>`
 :`<ellipse cx="81" cy="94" rx="22" ry="12" fill="url(#e${u})" opacity=".8" filter="url(#G${u})"/><ellipse cx="119" cy="94" rx="22" ry="12" fill="url(#e${u})" opacity=".8" filter="url(#G${u})"/>
  <path d="M68 94q13-10 26 2q-13 6-26-2z" fill="${E}"/><path d="M132 94q-13-10-26 2q13 6 26-2z" fill="${E}"/><path d="M72 94q9-5 18 1q-9 3-18-1z" fill="#fff"/><path d="M128 94q-9-5-18 1q9 3 18-1z" fill="#fff"/></g>`}
 <path d="M58 44c12-16 26-22 42-22" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".18" fill="none" filter="url(#g${u})"/>`},
pan(u){return `<defs>${common(u)}
 ${rg('m'+u,[[0,'#ffffff'],[.55,'#ece7ff'],[1,'#a99be0']],.38,.25,.85)}
 ${rg('o'+u,[[0,'#000'],[.7,'#0b0616'],[1,'#3a2a66']],.5,.5,.55)}
 ${lg('t'+u,[[0,'#0b0616'],[1,'#0b0616',0]])}</defs>
 ${base(u,'#9a6bff')}
 <g filter="url(#v${u})">
 <g transform="rotate(-9 100 100)">
 <path d="M100 20c42 0 62 28 62 64 0 50-30 92-62 92S38 134 38 84c0-36 20-64 62-64z" fill="#6c5aa8" opacity=".5" filter="url(#G${u})" transform="translate(6 8)"/>
 <path d="M100 20c42 0 62 28 62 64 0 50-30 92-62 92S38 134 38 84c0-36 20-64 62-64z" fill="url(#m${u})"/>
 <path d="M100 20c42 0 62 28 62 64 0 50-30 92-62 92" fill="none" stroke="#c9b8ff" stroke-width="3" opacity=".7" filter="url(#g${u})"/>
 <path d="M62 80q15-18 32-2q-15 15-32 2z" fill="url(#o${u})"/><path d="M138 80q-15-18-32-2q15 15 32 2z" fill="url(#o${u})"/>
 <circle cx="78" cy="81" r="3" fill="#ff2d55" filter="url(#g${u})"/><circle cx="78" cy="81" r="1.6" fill="#ffd0d8"/><circle cx="122" cy="81" r="3" fill="#ff2d55" filter="url(#g${u})"/><circle cx="122" cy="81" r="1.6" fill="#ffd0d8"/>
 <path d="M64 62q14-10 28-3M136 62q-14-10-28-3" stroke="#1a1030" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M76 88c-1 14 2 30-1 44" stroke="url(#t${u})" stroke-width="4.5" fill="none" stroke-linecap="round"/>
 <path d="M70 128q30 22 60 0" stroke="#1a1030" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M76 130q24 10 48 0" stroke="#ff2d6f" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>
 <path d="M128 36l-8 14 6 6-10 14" stroke="#8c7cc8" stroke-width="1.6" fill="none" stroke-linejoin="round" opacity=".9"/>
 <ellipse cx="78" cy="42" rx="18" ry="8" fill="#fff" opacity=".95" transform="rotate(-25 78 42)" filter="url(#g${u})"/><ellipse cx="74" cy="40" rx="8" ry="3.5" fill="#fff" transform="rotate(-25 74 40)"/>
 </g></g>`},
who(u){const Q='M78 84c0-20 12-32 28-32s28 10 28 26c0 14-9 20-18 25-6 3-8 7-8 13v4h-14v-6c0-10 4-16 12-21 8-5 12-8 12-15 0-8-5-12-12-12-8 0-13 6-13 18z';const D='M104.5 128a8.5 8.5 0 1 0 .01 0z';return `<defs>${common(u)}
 ${lg('c'+u,[[0,'#fff6c2'],[.45,'#ffc21a'],[1,'#e07800']],0,0,1,1)}
 ${lg('d'+u,[[0,'#a85a00'],[1,'#4a2200']])}
 ${lg('q'+u,[[0,'#ffffff'],[.6,'#fff0c8'],[1,'#ffd27a']],0,0,0,1)}
 ${lg('h'+u,[[0,'#fff',0],[.5,'#fff',.55],[1,'#fff',0]],0,0,1,1)}</defs>
 ${base(u,'#ffb020')}
 <g filter="url(#v${u})"><g transform="rotate(9 100 100)">
 <rect x="50" y="28" width="104" height="142" rx="26" fill="url(#d${u})" transform="translate(7 9)"/>
 <rect x="50" y="28" width="104" height="142" rx="26" fill="url(#c${u})"/>
 <rect x="56" y="34" width="92" height="130" rx="21" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>
 <path d="M50 120L154 60v22L50 142z" fill="url(#h${u})" opacity=".5"/>
 ${ext(Q,6,'#7a3c00',1.1,1.3)}<path d="${Q}" fill="url(#q${u})"/>
 ${ext(D,6,'#7a3c00',1.1,1.3)}<path d="${D}" fill="url(#q${u})"/>
 </g></g>
 <path d="M66 44h46" transform="rotate(9 100 100)" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5" filter="url(#g${u})"/>
 ${star(160,38,11)}${star(36,72,7,'#fff2a6')}${star(166,152,6,'#fff2a6')}`},
bomb(u){return `<defs>${common(u)}
 ${rg('b'+u,[[0,'#6c6684'],[.35,'#2b2838'],[1,'#050409']],.32,.28,.85)}
 ${rg('k'+u,[[0,'#fffbe0'],[.4,'#ffd35c'],[1,'#ff5a00',0]],.5,.5,.5)}
 ${lg('rim'+u,[[0,'#ff7a00',0],[1,'#ff7a00',.9]],0,0,1,1)}</defs>
 ${base(u,'#ff6a00')}
 <g filter="url(#v${u})">
 <circle cx="96" cy="114" r="60" fill="url(#b${u})"/>
 <path d="M96 54a60 60 0 0 1 58 74" fill="none" stroke="url(#rim${u})" stroke-width="5" filter="url(#g${u})"/>
 <path d="M150 136a60 60 0 0 1-90 28" fill="none" stroke="#ff8a1e" stroke-width="3" opacity=".55" filter="url(#g${u})"/>
 <g filter="url(#g${u})" opacity=".95"><path d="M70 120l14-6 6 12 14-4M112 96l8 14-10 10 6 14" stroke="#ff6a00" stroke-width="4" fill="none" stroke-linejoin="round"/></g>
 <path d="M70 120l14-6 6 12 14-4M112 96l8 14-10 10 6 14" stroke="#ffe29a" stroke-width="1.4" fill="none" stroke-linejoin="round"/>
 <ellipse cx="74" cy="88" rx="18" ry="10" fill="#fff" opacity=".45" transform="rotate(-35 74 88)" filter="url(#g${u})"/><ellipse cx="70" cy="85" rx="7" ry="3.5" fill="#fff" opacity=".85" transform="rotate(-35 70 85)"/>
 <rect x="112" y="44" width="30" height="24" rx="6" fill="#26232f" transform="rotate(35 127 56)"/><rect x="112" y="44" width="30" height="6" rx="3" fill="#4a4558" transform="rotate(35 127 56)"/>
 <path d="M136 48q14-26 34-16" stroke="#3a2a1a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M136 48q14-26 34-16" stroke="#b49a6a" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="4 3"/>
 <circle cx="170" cy="32" r="22" fill="url(#k${u})" filter="url(#G${u})"/><circle cx="170" cy="32" r="7" fill="#fff"/>
 <g fill="#ffe29a"><circle cx="186" cy="18" r="2"/><circle cx="156" cy="14" r="1.6"/><circle cx="188" cy="44" r="1.5"/><circle cx="178" cy="8" r="1.2"/></g></g>`},
esc(u){return `<defs>${common(u)}
 ${lg('b'+u,[[0,'#4a5560'],[.45,'#1c2329'],[1,'#07090b']])}
 ${lg('w'+u,[[0,'#0b2a30'],[1,'#010506']])}
 ${rg('h'+u,[[0,'#fff'],[.35,'#ff4d63'],[1,'#ff1f4b',0]],.5,.5,.5)}</defs>
 ${base(u,'#ff1f4b')}
 <g filter="url(#v${u})">
 <path d="M48 176V74q0-34 52-38 52 4 52 38v102z" fill="url(#b${u})"/>
 <path d="M62 70q4-20 38-22 34 2 38 22v34H62z" fill="url(#w${u})"/>
 <path d="M66 74q6-14 22-18" stroke="#9ffbff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55" filter="url(#g${u})"/>
 <rect x="84" y="40" width="32" height="12" rx="3" fill="#0a0303"/><text x="100" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#ff2d4b" font-family="Inter,system-ui">13</text>
 <rect x="56" y="118" width="88" height="8" rx="4" fill="#29f0ff" opacity=".8" filter="url(#g${u})"/>
 <circle cx="72" cy="146" r="16" fill="url(#h${u})" filter="url(#G${u})"/><circle cx="128" cy="146" r="16" fill="url(#h${u})" filter="url(#G${u})"/>
 <circle cx="72" cy="146" r="5" fill="#fff"/><circle cx="128" cy="146" r="5" fill="#fff"/>
 <path d="M60 176h80" stroke="#2a3138" stroke-width="6"/>
 <g opacity=".55" filter="url(#g${u})"><ellipse cx="100" cy="92" rx="6" ry="9" fill="#ff1f4b"/></g><circle cx="97" cy="90" r="2" fill="#fff" opacity=".8"/>
 <ellipse cx="68" cy="60" rx="10" ry="5" fill="#fff" opacity=".3" transform="rotate(-30 68 60)"/></g>`},
hotel(u){return `<defs>${common(u)}
 ${lg('k'+u,[[0,'#ffe6a3'],[.45,'#c8922e'],[1,'#5a3a0c']],0,0,1,1)}
 ${lg('t'+u,[[0,'#5a0a14'],[.5,'#2a0309'],[1,'#120104']],0,0,1,1)}
 ${rg('r'+u,[[0,'#fff'],[.35,'#ff4d63'],[1,'#ff1f4b',0]],.5,.5,.5)}</defs>
 ${base(u,'#ff1f4b')}
 <g filter="url(#v${u})">
 <path d="M70 34q30-6 54 10l14 18-58 112q-6 10-18 6l-22-10q-10-6-6-18z" fill="url(#t${u})" transform="translate(6 8)" opacity=".5"/>
 <path d="M70 34q30-6 54 10l14 18-58 112q-6 10-18 6l-22-10q-10-6-6-18z" fill="url(#t${u})"/>
 <path d="M76 44q22-4 40 6" stroke="#ff6a7f" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>
 <circle cx="108" cy="58" r="9" fill="#0a0103"/><circle cx="108" cy="58" r="9" fill="none" stroke="url(#k${u})" stroke-width="4"/>
 <text x="0" y="0" transform="translate(84 132) rotate(-62)" text-anchor="middle" font-size="30" font-weight="900" fill="#ff2d4b" font-family="Inter,system-ui" filter="url(#g${u})">313</text>
 <text x="0" y="0" transform="translate(84 132) rotate(-62)" text-anchor="middle" font-size="30" font-weight="900" fill="#ffd1d8" font-family="Inter,system-ui">313</text>
 <g transform="rotate(28 130 70)"><circle cx="130" cy="58" r="17" fill="none" stroke="url(#k${u})" stroke-width="7"/>
 <rect x="126" y="74" width="9" height="74" rx="3" fill="url(#k${u})"/><path d="M135 120h14v8h-6v8h8v9h-16z" fill="url(#k${u})"/>
 <path d="M128 80v60" stroke="#fff" stroke-width="2.5" opacity=".55" stroke-linecap="round"/></g>
 <circle cx="150" cy="150" r="14" fill="url(#r${u})" filter="url(#G${u})" opacity=".8"/>
 <ellipse cx="80" cy="52" rx="10" ry="4" fill="#fff" opacity=".25" transform="rotate(-20 80 52)"/></g>`},
tabu(u){return `<defs>${common(u)}
 ${lg('t'+u,[[0,'#a6ffcf'],[.5,'#18d987'],[1,'#008a5c']],0,0,1,1)}
 ${lg('d'+u,[[0,'#005c3e'],[1,'#002417']])}
 ${lg('l'+u,[[0,'#3a0010'],[1,'#12000a']])}</defs>
 ${base(u,'#00e08a')}
 <g filter="url(#v${u})">
 <path d="M42 54q0-22 22-22h72q22 0 22 22v50q0 22-22 22H94l-32 28v-28q-20 0-20-22z" fill="url(#d${u})" transform="translate(7 9)"/>
 <path d="M42 54q0-22 22-22h72q22 0 22 22v50q0 22-22 22H94l-32 28v-28q-20 0-20-22z" fill="url(#t${u})"/>
 <path d="M48 56q0-18 18-18h70" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6" filter="url(#g${u})"/>
 <path d="M64 80q36 22 72 0q-36 10-72 0z" fill="url(#l${u})"/>
 <path d="M64 80q36 14 72 0" fill="none" stroke="#12000a" stroke-width="3" stroke-linecap="round"/>
 <g stroke="#1a1a1a" stroke-width="3.4" stroke-linecap="round"><path d="M72 76l6 12M78 76l-6 12M90 78l6 12M96 78l-6 12M104 78l6 12M110 78l-6 12M118 77l6 12M124 77l-6 12"/></g>
 <g stroke="#e8e8e8" stroke-width="1.2" stroke-linecap="round" opacity=".7"><path d="M72 76l6 12M90 78l6 12M104 78l6 12M118 77l6 12"/></g>
 <path d="M100 96q2 10-2 18" stroke="#7a0010" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/></g>`},
tod(u){return `<defs>${common(u)}
 ${lg('p'+u,[[0,'#ff9ae6'],[.5,'#ff3dc8'],[1,'#a3127e']],0,0,1,1)}
 ${lg('q'+u,[[0,'#b3afff'],[.5,'#6a5cff'],[1,'#2a1fa8']],0,0,1,1)}
 ${rg('fl'+u,[[0,'#fffbe0'],[.4,'#ffb020'],[1,'#ff2d00']],.5,.75,.75)}</defs>
 ${base(u,'#ff4fd8')}
 <g filter="url(#v${u})">
 <g transform="rotate(-15 78 110)"><rect x="38" y="48" width="80" height="112" rx="18" fill="#140a3a" transform="translate(5 7)" opacity=".8"/><rect x="38" y="48" width="80" height="112" rx="18" fill="url(#q${u})"/><rect x="42" y="52" width="72" height="104" rx="15" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>
  <text x="78" y="124" text-anchor="middle" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="58" fill="#fff" opacity=".95">?</text></g>
 <g transform="rotate(12 122 100)"><rect x="84" y="38" width="80" height="112" rx="18" fill="#4a0738" transform="translate(5 7)" opacity=".8"/><rect x="84" y="38" width="80" height="112" rx="18" fill="url(#p${u})"/><rect x="88" y="42" width="72" height="104" rx="15" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>
  <path d="M118 66h12l-2 40h-8z" fill="#fff"/><circle cx="124" cy="120" r="7" fill="#fff"/><path d="M124 127q2 8-1 14" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="123" cy="143" r="2.6" fill="#fff"/>
  <path d="M96 52h36" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5" filter="url(#g${u})"/></g>
 <path d="M156 18q22 20 8 46q-6 12-18 12q-18 0-18-20q0-12 12-20q0 12 8 12q6-14 8-30z" fill="url(#fl${u})" filter="url(#G${u})" opacity=".85"/><path d="M156 18q22 20 8 46q-6 12-18 12q-18 0-18-20q0-12 12-20q0 12 8 12q6-14 8-30z" fill="url(#fl${u})"/><path d="M148 64q-8-6-4-16q6 4 8 0q8 10-4 16z" fill="#fffbe0"/></g>`},
rather(u){return `<defs>${common(u)}
 ${rg('o'+u,[[0,'#7ff7ff'],[.45,'#00b8ff'],[1,'#003a8c']],.35,.3,.8)}
 ${rg('w'+u,[[0,'#ffffff'],[.6,'#dfe9f5'],[1,'#8aa0bf']],.4,.35,.7)}
 ${rg('i'+u,[[0,'#ff6b8a'],[.5,'#d0103a'],[1,'#4a0010']],.4,.35,.7)}</defs>
 ${base(u,'#00d0ff')}
 <g filter="url(#v${u})">
 <circle cx="100" cy="100" r="74" fill="none" stroke="url(#o${u})" stroke-width="14"/>
 <circle cx="100" cy="100" r="74" fill="none" stroke="#fff" stroke-width="3" opacity=".35" stroke-dasharray="40 300" transform="rotate(-140 100 100)" filter="url(#g${u})"/>
 <circle cx="100" cy="100" r="48" fill="none" stroke="url(#o${u})" stroke-width="8" opacity=".9"/>
 <path d="M100 12v32M100 156v32M12 100h32M156 100h32" stroke="url(#o${u})" stroke-width="10" stroke-linecap="round"/>
 <circle cx="100" cy="100" r="30" fill="url(#w${u})"/>
 <path d="M76 92q8 6 10 14M118 84q10 4 14 14M84 124q10-2 16 6" stroke="#c0163c" stroke-width="1.6" fill="none" opacity=".55"/>
 <circle cx="106" cy="98" r="14" fill="url(#i${u})"/><circle cx="106" cy="98" r="7" fill="#050005"/>
 <circle cx="101" cy="93" r="3.6" fill="#fff" opacity=".95"/>
 <ellipse cx="88" cy="86" rx="10" ry="5" fill="#fff" opacity=".55" transform="rotate(-30 88 86)" filter="url(#g${u})"/></g>
 <ellipse cx="94" cy="88" rx="9" ry="4.5" fill="#fff" opacity=".85" transform="rotate(-30 94 88)"/>
 <circle cx="100" cy="100" r="74" fill="none" stroke="#fff" stroke-width="3" opacity=".45" stroke-dasharray="46 400" transform="rotate(-150 100 100)" filter="url(#g${u})"/>`},
never(u){return `<defs>${common(u)}
 ${lg('b'+u,[[0,'#ff9ad0'],[.45,'#ff2d8f'],[1,'#6a0040']],0,0,1,1)}
 <linearGradient id="sh${u}" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="140" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9b9d6"/><stop offset="1" stop-color="#6c6c8c"/></linearGradient>
 ${rg('e'+u,[[0,'#fff6b0'],[.4,'#ffcc00'],[1,'#ff6a00',0]],.5,.5,.5)}</defs>
 ${base(u,'#ff2d8f')}
 <g filter="url(#v${u})">
 <path d="M64 92V66a36 36 0 0 1 72 0v26" fill="none" stroke="#1a0c1a" stroke-width="20" transform="translate(3 5)" opacity=".6"/>
 <path d="M64 92V66a36 36 0 0 1 72 0v26" fill="none" stroke="url(#sh${u})" stroke-width="18" stroke-linecap="round"/>
 <path d="M70 70a30 30 0 0 1 22-30" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7" filter="url(#g${u})"/>
 <rect x="40" y="86" width="120" height="96" rx="26" fill="#3a0024" transform="translate(4 7)" opacity=".8"/>
 <rect x="40" y="86" width="120" height="96" rx="26" fill="url(#b${u})"/>
 <rect x="46" y="92" width="108" height="84" rx="21" fill="none" stroke="#fff" stroke-width="1.5" opacity=".3"/>
 <path d="M56 100h70" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45" filter="url(#g${u})"/>
 <ellipse cx="100" cy="128" rx="24" ry="13" fill="#14000c"/>
 <ellipse cx="100" cy="128" rx="13" ry="13" fill="url(#e${u})" filter="url(#g${u})"/>
 <ellipse cx="100" cy="128" rx="4" ry="11" fill="#000"/>
 <path d="M94 148h12l3 20h-18z" fill="#14000c"/></g>
 <ellipse cx="100" cy="128" rx="20" ry="16" fill="#ffcc00" opacity=".35" filter="url(#G${u})"/>
 <ellipse cx="97" cy="124" rx="3" ry="2" fill="#fff" opacity=".9"/>
 ${star(152,62,8)}`},
bolt(u){const B='M114 84l-38 58h26l-14 50 48-66h-26l18-42z',C='M46 104a26 26 0 0 1 4-51a36 36 0 0 1 66-12a30 30 0 0 1 46 24a22 22 0 0 1-6 39z';return `<defs>${common(u)}
 ${rg('c'+u,[[0,'#c8c4e2'],[.35,'#5c5680'],[1,'#17132a']],.35,.2,.9)}
 ${lg('cu'+u,[[0,'#ffb000',0],[.65,'#ffb000',0],[1,'#ffcf40',.8]],0,0,0,1)}
 ${lg('y'+u,[[0,'#ffffff'],[.3,'#fff36b'],[.75,'#ffc400'],[1,'#ff9a00']],0,0,1,1)}
 ${rg('L'+u,[[0,'#fff7a0',.95],[1,'#ffcc00',0]],.5,.5,.5)}</defs>
 ${base(u,'#ffd400')}
 <ellipse cx="102" cy="136" rx="54" ry="50" fill="url(#L${u})" filter="url(#G${u})" opacity=".6"/>
 <g stroke="#9fd8ff" stroke-width="3" stroke-linecap="round" opacity=".5"><path d="M56 112l-6 14M68 122l-6 14M146 112l-6 14M160 106l-6 14M58 140l-5 11"/></g>
 <g filter="url(#v${u})"><path d="${C}" fill="#0d0a1c" transform="translate(5 8)"/><path d="${C}" fill="url(#c${u})"/><path d="${C}" fill="url(#cu${u})"/></g>
 <path d="M58 50a30 30 0 0 1 52-12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55" filter="url(#g${u})"/>
 <path d="${B}" fill="url(#y${u})" filter="url(#G${u})" opacity=".9"/>
 <g filter="url(#v${u})">${ext(B,6,'#b35a00',1.2,1.1)}<path d="${B}" fill="url(#y${u})"/></g>
 <path d="M110 92l-22 34" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
 ${star(160,136,8,'#fff6b0')}${star(40,146,6,'#fff6b0')}`},
bid(u){return `<defs>${common(u)}
 <linearGradient id="gh${u}" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="100"><stop offset="0" stop-color="#fff1b0"/><stop offset=".35" stop-color="#ffc53d"/><stop offset=".75" stop-color="#c77800"/><stop offset="1" stop-color="#5a3200"/></linearGradient>
 <linearGradient id="bd${u}" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="100"><stop offset="0" stop-color="#6a4a8a"/><stop offset=".5" stop-color="#2a1640"/><stop offset="1" stop-color="#12081c"/></linearGradient>
 <linearGradient id="gw${u}" gradientUnits="userSpaceOnUse" x1="93" y1="0" x2="107" y2="0"><stop offset="0" stop-color="#d0864a"/><stop offset=".5" stop-color="#8a4a1c"/><stop offset="1" stop-color="#4a2208"/></linearGradient>
 <linearGradient id="gb${u}" gradientUnits="userSpaceOnUse" x1="0" y1="160" x2="0" y2="178"><stop offset="0" stop-color="#d0864a"/><stop offset="1" stop-color="#5a2a0a"/></linearGradient>
 ${rg('co'+u,[[0,'#fff6c0'],[.5,'#ffc21a'],[1,'#a65a00']],.35,.3,.8)}</defs>
 ${base(u,'#ffb020')}
 <g filter="url(#v${u})">
  <rect x="40" y="164" width="104" height="18" rx="9" fill="#2a1604"/><rect x="40" y="160" width="104" height="16" rx="8" fill="url(#gb${u})"/>
  <g transform="translate(156 160)">${[0,1,2].map(i=>`<ellipse cx="0" cy="${10-i*9}" rx="20" ry="7" fill="#7a4200"/><ellipse cx="0" cy="${5-i*9}" rx="20" ry="7" fill="url(#co${u})"/>`).join('')}<text x="0" y="-10" text-anchor="middle" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="9" fill="#8a4a00">€</text></g>
 </g>
 <g filter="url(#v${u})"><g transform="translate(-14 -18) rotate(-32 100 100)">
  <rect x="93" y="92" width="14" height="88" rx="7" fill="url(#gw${u})"/>
  <rect x="58" y="44" width="84" height="56" rx="18" fill="#3a2000" transform="translate(4 6)"/>
  <rect x="58" y="44" width="84" height="56" rx="18" fill="url(#gh${u})"/>
  <rect x="74" y="44" width="10" height="56" fill="url(#bd${u})"/><rect x="116" y="44" width="10" height="56" fill="url(#bd${u})"/>
  <rect x="48" y="38" width="16" height="68" rx="8" fill="url(#gh${u})"/><rect x="136" y="38" width="16" height="68" rx="8" fill="url(#gh${u})"/>
 </g></g>
 <path d="M64 48h40" transform="translate(-14 -18) rotate(-32 100 100)" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55" filter="url(#g${u})"/>
 ${star(176,116,8,'#fff2a6')}`},
slf(u,m){const win=m==='win';return `<defs>${common(u)}
 ${lg('sq'+u,[[0,'#ff7a8c'],[.45,'#ff2d55'],[1,'#b5002c']],0,0,.35,1)}
 ${lg('sh'+u,[[0,'#fff',.75],[.5,'#fff',.08],[1,'#fff',0]])}
 ${lg('bd'+u,[[0,'#ffffff'],[1,'#e9e9f0']])}
 ${lg('st'+u,[[0,'#ff5a6e'],[1,'#d80028']])}</defs>
 ${base(u,'#ff2d55')}
 <g transform="rotate(-8 100 98)">
  ${ext('M58 26h84a32 32 0 0 1 32 32v84a32 32 0 0 1-32 32H58a32 32 0 0 1-32-32V58a32 32 0 0 1 32-32z',8,'#5c0014',1,1.6)}
  <path d="M58 26h84a32 32 0 0 1 32 32v84a32 32 0 0 1-32 32H58a32 32 0 0 1-32-32V58a32 32 0 0 1 32-32z" fill="url(#sq${u})" filter="url(#v${u})"/>
  <path d="M60 31h80a27 27 0 0 1 27 27v18c-30 12-104 12-134 0V58a27 27 0 0 1 27-27z" fill="url(#sh${u})" opacity=".55"/>
  <text x="100" y="104" text-anchor="middle" dominant-baseline="central" font-family="-apple-system,BlinkMacSystemFont,'SF Pro Display',Inter,Arial,sans-serif" font-weight="800" font-size="92" fill="#fff" style="paint-order:stroke" stroke="rgba(120,0,25,.25)" stroke-width="3">${win?'★':'A'}</text>
 </g>
 <g filter="url(#v${u})"><circle cx="152" cy="152" r="30" fill="url(#bd${u})"/><rect x="139" y="139" width="26" height="26" rx="7" fill="url(#st${u})"/></g>
 <circle cx="146" cy="143" r="9" fill="#fff" opacity=".5" filter="url(#g${u})"/>
 ${star(38,44,7,'#fff')}${star(170,58,5,'#ffd0d8')}`},
wave(u){const P=(v,r)=>{const a=Math.PI*(1-v);return `${(100+r*Math.cos(a)).toFixed(1)} ${(128-r*Math.sin(a)).toFixed(1)}`};const W=(v0,v1,r,c)=>`<path d="M100 128L${P(v0,r)}A${r} ${r} 0 0 1 ${P(v1,r)}Z" fill="${c}"/>`;
 const half='M22 128A78 78 0 0 1 178 128Z';return `<defs>${common(u)}
 <linearGradient id="wr${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff2d8f"/><stop offset=".5" stop-color="#8a7dff"/><stop offset="1" stop-color="#22d3ff"/></linearGradient>
 <radialGradient id="wf${u}" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#3b2f5e"/><stop offset=".75" stop-color="#1a1430"/><stop offset="1" stop-color="#0d0a18"/></radialGradient>
 <linearGradient id="wb${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5fd0"/><stop offset="1" stop-color="#2a2060"/></linearGradient></defs>
 <style>.wn${u}{transform-origin:100px 128px;animation:wn${u} 4s ease-in-out infinite}@keyframes wn${u}{0%,100%{transform:rotate(-38deg)}50%{transform:rotate(24deg)}}@media (prefers-reduced-motion:reduce){.wn${u}{animation:none}}</style>
 ${base(u,'#22d3ff')}<g transform="translate(28 2) scale(.72)">
 ${ext(half,10,'#241c46',0,1.4)}
 <path d="${half}" fill="url(#wf${u})"/>
 ${W(.14,.42,72,'#ffb020')}${W(.2,.36,72,'#ff2d8f')}${W(.255,.305,72,'#c6ff3d')}
 <path d="M14 128A86 86 0 0 1 186 128" fill="none" stroke="url(#wr${u})" stroke-width="9" stroke-linecap="round" filter="url(#v${u})"/>
 <path d="M14 128A86 86 0 0 1 186 128" fill="none" stroke="url(#wr${u})" stroke-width="10" stroke-linecap="round" opacity=".55" filter="url(#g${u})"/>
 <path d="M30 112A72 72 0 0 1 92 54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
 <g class="wn${u}"><path d="M100 128L96 70L100 52L104 70Z" fill="#ff4d4d" filter="url(#v${u})"/><path d="M100 128L100 52" stroke="#ffd0d0" stroke-width="1.2" opacity=".7"/></g>
 <circle cx="100" cy="128" r="13" fill="url(#wb${u})" filter="url(#v${u})"/><circle cx="96" cy="124" r="4" fill="#fff" opacity=".7"/>
 <rect x="38" y="140" width="124" height="26" rx="13" fill="url(#wb${u})" filter="url(#v${u})"/>
 <path d="M52 153q8-9 16 0t16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#8af0ff" stroke-width="3.2" stroke-linecap="round"/>
 </g>${star(168,40,8)}${star(32,62,6,'#ffd0ef')}${star(150,28,5)}`},
guess(u){return `<defs>${common(u)}
 <linearGradient id="ar${u}" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="170" y2="0"><stop offset="0" stop-color="#00e08a"/><stop offset=".5" stop-color="#ffd400"/><stop offset="1" stop-color="#ff2d55"/></linearGradient>
 ${rg('bd'+u,[[0,'#6a6290'],[.5,'#2a2440'],[1,'#0e0b18']],.35,.25,.9)}
 ${lg('nd'+u,[[0,'#ffffff'],[1,'#c8c8d8']],0,0,1,0)}</defs>
 ${base(u,'#ffd400')}
 <g filter="url(#v${u})">
  <path d="M22 132a78 78 0 0 1 156 0v18H22z" fill="#08060f" transform="translate(4 7)"/>
  <path d="M22 132a78 78 0 0 1 156 0v18H22z" fill="url(#bd${u})"/>
  <path d="M40 132a60 60 0 0 1 120 0" fill="none" stroke="url(#ar${u})" stroke-width="16" stroke-linecap="round"/>
  <g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M52 104l8 5M74 84l5 8M100 76v10M126 84l-5 8M148 104l-8 5"/></g>
  <path d="M100 132L142 92" stroke="url(#nd${u})" stroke-width="7" stroke-linecap="round"/>
  <circle cx="100" cy="132" r="13" fill="#e8e8f4"/><circle cx="100" cy="132" r="6" fill="#ff2d55"/>
 </g>
 <path d="M44 120a58 58 0 0 1 40-44" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45" filter="url(#g${u})"/>
 <text x="100" y="62" text-anchor="middle" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="30" fill="#fff" opacity=".95">?</text>
 ${star(170,60,8,'#fff6b0')}${star(30,70,6,'#b0ffd8')}`},
emoji(u){const em=(x,y,sz,r,ch,d)=>`<g transform="rotate(${r} ${x} ${y})"><text x="${x}" y="${y+sz*.36}" font-size="${sz}" text-anchor="middle" opacity=".55" filter="url(#s${u})" transform="translate(3 8)">${ch}</text><text class="ae" x="${x}" y="${y+sz*.36}" font-size="${sz}" text-anchor="middle" style="animation-delay:${d}s">${ch}</text></g>`;return `<defs>${common(u)}</defs>
 <style>.ae{font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;transform-box:fill-box;transform-origin:50% 80%;animation:aeB 3.2s ease-in-out infinite}@keyframes aeB{50%{transform:translateY(-5px) rotate(3deg)}}@media (prefers-reduced-motion:reduce){.ae{animation:none}}</style>
 ${base(u,'#ffb020')}
 ${em(46,112,50,-14,'🎬',.4)}${em(156,108,48,14,'🎧',.8)}${em(100,98,86,0,'😂',0)}${em(150,52,30,10,'🎮',1.2)}${em(52,56,28,-10,'🚗',1.6)}
 ${star(176,34,9)}${star(24,92,6,'#fff2a6')}${star(108,30,7)}`},
lie(u){return `<defs>${common(u)}
 ${lg('sc'+u,[[0,'#3a3256'],[1,'#120e20']],0,0,0,1)}
 ${lg('fr'+u,[[0,'#d8d8e8'],[.5,'#8a8aa8'],[1,'#3a3a52']],0,0,1,1)}
 ${rg('lt'+u,[[0,'#ffd0d8'],[.4,'#ff2d55'],[1,'#ff2d55',0]],.5,.5,.5)}</defs>
 ${base(u,'#ff2d55')}
 <g filter="url(#v${u})">
  <rect x="26" y="44" width="148" height="108" rx="24" fill="#0a0612" transform="translate(5 8)"/>
  <rect x="26" y="44" width="148" height="108" rx="24" fill="url(#fr${u})"/>
  <rect x="38" y="56" width="124" height="74" rx="14" fill="url(#sc${u})"/>
  <rect x="80" y="152" width="40" height="14" rx="4" fill="url(#fr${u})"/><rect x="58" y="164" width="84" height="12" rx="6" fill="url(#fr${u})"/>
 </g>
 <g opacity=".25" stroke="#7dffb8" stroke-width="1"><path d="M38 75h124M38 93h124M38 111h124M70 56v74M100 56v74M130 56v74"/></g>
 <path d="M40 98h22l6-12 8 26 8-40 10 46 8-34 6 14h18l6-22 8 30 6-8h16" fill="none" stroke="#7dffb8" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" filter="url(#g${u})"/>
 <path d="M40 98h22l6-12 8 26 8-40 10 46 8-34 6 14h18l6-22 8 30 6-8h16" fill="none" stroke="#e8fff2" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
 <circle cx="156" cy="142" r="14" fill="url(#lt${u})" filter="url(#G${u})"/><circle cx="156" cy="142" r="5" fill="#fff"/>
 <path d="M40 60h60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35" filter="url(#g${u})"/>`},
chain(u){const link=(x,y,r)=>`<g transform="rotate(${r} ${x} ${y})"><rect x="${x-34}" y="${y-18}" width="68" height="36" rx="18" fill="none" stroke="#1a1030" stroke-width="16" transform="translate(3 5)"/><rect x="${x-34}" y="${y-18}" width="68" height="36" rx="18" fill="none" stroke="url(#ch${u})" stroke-width="13"/><path d="M${x-22} ${y-14}h30" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/></g>`;return `<defs>${common(u)}
 <linearGradient id="ch${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8fbff"/><stop offset=".45" stop-color="#22d3ff"/><stop offset="1" stop-color="#5a3dff"/></linearGradient>
 ${rg('fl'+u,[[0,'#fffbe0'],[.4,'#ffb020'],[1,'#ff2d00']],.5,.75,.75)}</defs>
 ${base(u,'#22d3ff')}
 <g filter="url(#v${u})">${link(62,124,-30)}${link(110,96,-30)}${link(156,68,-30)}</g>
 <path d="M172 26q16 14 6 32q-5 8-13 8q-12 0-12-14q0-8 8-14q0 8 6 8q4-10 5-20z" fill="url(#fl${u})" filter="url(#G${u})" opacity=".85"/><path d="M172 26q16 14 6 32q-5 8-13 8q-12 0-12-14q0-8 8-14q0 8 6 8q4-10 5-20z" fill="url(#fl${u})"/>
 ${star(36,160,7,'#b8f4ff')}`},
hot(u){const F='M100 30q26 22 14 56q22-10 22-36q24 28 10 70q-10 34-46 40q-36-6-46-40q-14-42 10-70q0 26 22 36q-12-34 14-56z';return `<defs>${common(u)}
 ${lg('se'+u,[[0,'#ff8a5c'],[.5,'#d92b2b'],[1,'#5a0a14']],0,0,1,1)}
 ${lg('lg'+u,[[0,'#3a2a3a'],[1,'#120a14']],0,0,0,1)}
 ${rg('fi'+u,[[0,'#fffbe0'],[.35,'#ffd35c'],[.7,'#ff6a00'],[1,'#ff2d00',0]],.5,.8,.8)}</defs>
 ${base(u,'#ff5a1f')}
 <path d="${F}" fill="url(#fi${u})" filter="url(#G${u})" opacity=".75" transform="translate(-28 -40) scale(1.28)"/>
 <path d="${F}" fill="url(#fi${u})" opacity=".9" transform="translate(-22 -30) scale(1.22)"/>
 <g filter="url(#v${u})">
  <rect x="62" y="152" width="10" height="34" rx="4" fill="url(#lg${u})"/><rect x="128" y="152" width="10" height="34" rx="4" fill="url(#lg${u})"/>
  <path d="M60 58q0-14 14-14h52q14 0 14 14v66H60z" fill="#3a0610" transform="translate(4 6)"/>
  <path d="M60 58q0-14 14-14h52q14 0 14 14v66H60z" fill="url(#se${u})"/>
  <rect x="48" y="118" width="104" height="38" rx="16" fill="#3a0610" transform="translate(4 6)"/>
  <rect x="48" y="118" width="104" height="38" rx="16" fill="url(#se${u})"/>
  <path d="M74 64v44M100 60v48M126 64v44" stroke="#5a0a14" stroke-width="3" stroke-linecap="round" opacity=".5"/>
 </g>
 <path d="M70 54q14-6 30-6" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55" filter="url(#g${u})"/>
 <path d="M58 126h60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45" filter="url(#g${u})"/>
 ${star(166,70,7,'#ffe08a')}${star(34,96,6,'#ffe08a')}`},
boom(u){return `<defs>${common(u)}
 ${rg('x'+u,[[0,'#ffffff'],[.3,'#fff1a8'],[.65,'#ff8a00'],[1,'#ff2d55',0]],.5,.5,.5)}
 ${rg('y'+u,[[0,'#ffd35c'],[.6,'#ff5a00'],[1,'#a3001e']],.5,.5,.6)}</defs>
 <circle cx="100" cy="100" r="88" fill="#ff5a00" opacity=".45" filter="url(#a${u})"/>
 <path d="M100 6l15 38 37-22-9 42 45 6-37 25 30 32-44-6 6 46-35-29-23 40-12-45-41 18 19-41-43-10 39-22-25-37 45 10z" fill="url(#y${u})" filter="url(#g${u})"/>
 <path d="M100 40l10 26 26-14-8 28 30 4-26 16 20 22-30-4 2 30-22-20-16 26-6-30-28 12 14-28-28-6 26-14-16-26 30 8z" fill="#ffb020"/>
 <circle cx="100" cy="100" r="46" fill="url(#x${u})"/>
 <g fill="#2a1a14" opacity=".75" filter="url(#g${u})"><circle cx="40" cy="160" r="12"/><circle cx="164" cy="164" r="10"/><circle cx="170" cy="40" r="7"/></g>`},
draw(u){return `<defs>${common(u)}
 ${lg('pp'+u,[[0,'#ffffff'],[1,'#d9dcee']],0,0,1,1)}${lg('pb'+u,[[0,'#ffd35c'],[.5,'#ff9a1f'],[1,'#e0521a']],0,0,1,0)}${lg('pe'+u,[[0,'#ff9ac0'],[1,'#ff375f']],0,0,1,0)}</defs>
 ${base(u,'#ff7a3d')}
 <g filter="url(#v${u})">
  <rect x="30" y="38" width="118" height="134" rx="20" fill="#12101c" transform="rotate(-7 89 105) translate(5 8)"/>
  <rect x="30" y="38" width="118" height="134" rx="20" fill="url(#pp${u})" transform="rotate(-7 89 105)"/>
 </g>
 <g transform="rotate(-7 89 105)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="7"><path d="M56 128V96l28-24 28 24v32z" stroke="#0a84ff"/><path d="M76 128v-18h16v18" stroke="#ff375f"/><circle cx="122" cy="64" r="9" stroke="#ffb020"/><path d="M48 148q14-10 26 0t26 0 26 0" stroke="#30d158"/></g>
 <g filter="url(#v${u})" transform="rotate(38 140 108)">
  <rect x="126" y="20" width="30" height="18" rx="7" fill="url(#pe${u})"/><rect x="126" y="36" width="30" height="10" fill="#b9bdd0"/>
  <rect x="126" y="46" width="30" height="84" fill="url(#pb${u})"/><path d="M126 130h30l-15 34z" fill="#ffe3bd"/><path d="M135.500 151h11L141 164z" fill="#1a1a22"/>
 </g>
 ${star(172,44,9,'#ffe08a')}${star(30,60,6,'#9ad8ff')}${star(58,182,5,'#ffb0c8')}`},
wolf(u){return `<defs>${common(u)}
 ${rg('mo'+u,[[0,'#ffffff'],[.6,'#dfe4ff'],[1,'#9aa6e8']],.38,.32,.8)}${lg('wf'+u,[[0,'#5a6390'],[.55,'#2a2f52'],[1,'#0c0e20']],0,0,0,1)}${lg('wi'+u,[[0,'#c9d0f2'],[1,'#7a83b4']],0,0,0,1)}${rg('we'+u,[[0,'#fff'],[.35,'#ffd60a'],[1,'#ff9f0a',0]],.5,.5,.5)}</defs>
 ${base(u,'#7c8cff')}
 <circle cx="104" cy="84" r="76" fill="#aab6ff" opacity=".35" filter="url(#a${u})"/>
 <g filter="url(#v${u})"><circle cx="104" cy="84" r="68" fill="url(#mo${u})"/></g>
 <g fill="#8f9be0" opacity=".5"><circle cx="140" cy="58" r="10"/><circle cx="72" cy="44" r="7"/><circle cx="150" cy="96" r="6"/></g>
 <g filter="url(#v${u})">
  <path d="M50 40l26 34q24-8 48 0l26-34q10 30 4 56l16 22-20 2 6 20-22-4q-12 30-34 50-22-20-34-50l-22 4 6-20-20-2 16-22q-6-26 4-56z" fill="url(#wf${u})"/>
  <path d="M58 60l14 20q-8 4-11 12-5-14-3-32zM142 60l-14 20q8 4 11 12 5-14 3-32z" fill="#e58fa8" opacity=".75"/>
  <path d="M100 96q12 0 16 16l18 14q-4 22-16 32-6 16-18 26-12-10-18-26-12-10-16-32l18-14q4-16 16-16z" fill="url(#wi${u})"/>
  <path d="M86 140q14-9 28 0-2 14-14 18-12-4-14-18z" fill="#12142b"/><path d="M100 158v10M100 168q-9 8-17 3M100 168q9 8 17 3" stroke="#12142b" stroke-width="4" fill="none" stroke-linecap="round"/>
 </g>
 <circle cx="76" cy="114" r="13" fill="url(#we${u})"/><circle cx="124" cy="114" r="13" fill="url(#we${u})"/>
 <path d="M64 105q14 0 24 14-16 3-24-14zM136 105q-14 0-24 14 16 3 24-14z" fill="#ffe36b"/><circle cx="78" cy="113" r="3.600" fill="#1a1020"/><circle cx="122" cy="113" r="3.600" fill="#1a1020"/>
 <path d="M92 144q5-3 9-2" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
 ${star(28,40,7)}${star(182,36,6,'#cfd6ff')}${star(20,140,5,'#cfd6ff')}`},
five(u){return `<defs>${common(u)}
 ${rg('f1'+u,[[0,'#eafff7'],[.35,'#4df0b8'],[1,'#067a55']],.34,.26,.9)}${rg('f2'+u,[[0,'#17332b'],[1,'#04130e']],.5,.4,.7)}${lg('f3'+u,[[0,'#f2f4ff'],[1,'#8a90ac']],0,0,1,1)}</defs>
 ${base(u,'#2ee6a6')}
 <g filter="url(#v${u})">
  <rect x="88" y="14" width="24" height="22" rx="7" fill="url(#f3${u})"/><rect x="76" y="8" width="48" height="14" rx="7" fill="url(#f3${u})"/>
  <rect x="146" y="38" width="22" height="16" rx="6" fill="url(#f3${u})" transform="rotate(42 157 46)"/>
  <circle cx="104" cy="112" r="70" fill="#03241a"/><circle cx="100" cy="106" r="70" fill="url(#f1${u})"/>
 </g>
 <circle cx="100" cy="106" r="53" fill="url(#f2${u})"/>
 <path d="M100 60a46 46 0 1 1-43.700 31.800" fill="none" stroke="#ff375f" stroke-width="9" stroke-linecap="round"/>
 <text x="100" y="126" text-anchor="middle" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="54" fill="#fff">3</text>
 <path d="M48 82q10-28 36-38" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6" filter="url(#g${u})"/>
 <g stroke="#2ee6a6" stroke-width="6" stroke-linecap="round" opacity=".8"><path d="M14 84h14M8 108h16M14 132h14"/></g>
 ${star(178,82,8,'#c8ffe9')}${star(170,150,6)}`},
vamp(u){return `<defs>${common(u)}
 ${rg('mo'+u,[[0,'#ffffff'],[.6,'#ffdfe6'],[1,'#e88aa4']],.38,.32,.8)}${rg('sk'+u,[[0,'#ffffff'],[.6,'#d9dcf2'],[1,'#8b8fb8']],.4,.3,.8)}${lg('cp'+u,[[0,'#3a0a16'],[1,'#0c0206']],0,0,0,1)}${lg('cr'+u,[[0,'#ff4d6d'],[1,'#8a0d24']],0,0,0,1)}${lg('hr'+u,[[0,'#4a4668'],[1,'#0d0b18']],0,0,0,1)}${rg('we'+u,[[0,'#fff'],[.35,'#ff375f'],[1,'#ff375f',0]],.5,.5,.5)}</defs>
 ${base(u,'#ff375f')}
 <g filter="url(#v${u})"><circle cx="104" cy="84" r="68" fill="url(#mo${u})"/></g>
 <g fill="#d9607f" opacity=".4"><circle cx="146" cy="50" r="9"/><circle cx="62" cy="46" r="7"/></g>
 <g filter="url(#v${u})">
  <path d="M26 186q4-38 22-52-12-24-8-52 18 20 34 48h52q16-28 34-48 4 28-8 52 18 14 22 52z" fill="url(#cp${u})"/>
  <path d="M58 138q-8-18-8-34 16 14 26 34l24 48zM142 138q8-18 8-34-16 14-26 34l-24 48z" fill="url(#cr${u})"/>
  <path d="M60 94l-14-14q2 26 18 34zM140 94l14-14q-2 26-18 34z" fill="url(#sk${u})"/>
  <path d="M60 84q0-34 40-34t40 34v22q0 30-40 52-40-22-40-52z" fill="url(#sk${u})"/>
  <path d="M56 96q-8-58 44-58t44 58q-6-20-20-26-14 0-24 18-10-18-24-18-14 6-20 26z" fill="url(#hr${u})"/>
 </g>
 <circle cx="82" cy="104" r="13" fill="url(#we${u})"/><circle cx="118" cy="104" r="13" fill="url(#we${u})"/>
 <path d="M70 97q14 0 22 11-14 4-22-11zM130 97q-14 0-22 11 14 4 22-11z" fill="#ff375f"/><circle cx="83" cy="103" r="3" fill="#1a0510"/><circle cx="117" cy="103" r="3" fill="#1a0510"/>
 <path d="M82 128q18 10 36 0" stroke="#5a1226" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M87 130l4 12 4-10zM105 132l4 10 4-12z" fill="#fff"/>
 ${star(28,40,7,'#ffd0da')}${star(182,36,6,'#ffd0da')}`},
cup(u){return `<defs>${common(u)}
 ${lg('c'+u,[[0,'#fff6c0'],[.45,'#ffc21a'],[1,'#c46a00']],0,0,1,1)}
 ${lg('d'+u,[[0,'#d98500'],[1,'#6a3a00']])}</defs>
 ${base(u,'#c6ff3d')}
 <g filter="url(#v${u})">
 <path d="M56 36h88v28c0 32-19 54-44 54S56 96 56 64z" fill="url(#c${u})"/>
 <path d="M56 50H38q0 36 28 40M144 50h18q0 36-28 40" fill="none" stroke="url(#c${u})" stroke-width="10" stroke-linecap="round"/>
 <rect x="89" y="116" width="22" height="26" fill="url(#d${u})"/><rect x="64" y="140" width="72" height="18" rx="6" fill="url(#c${u})"/><rect x="56" y="156" width="88" height="18" rx="6" fill="url(#d${u})"/>
 <path d="M100 52l7 13 14 2-10 10 2 14-13-7-13 7 2-14-10-10 14-2z" fill="#fff" opacity=".95"/>
 <path d="M68 44q0 28 13 44" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6" filter="url(#g${u})"/></g>`}
};
/* in Turkish the werewolf game is known as Vampir Köylü */
const tr=()=>(window.KK&&KK.lang?KK.lang():document.documentElement.lang)==='tr';
window.KK_ART_IDS=Object.keys(A);
A.take=()=>`<image href="art/take.webp" width="200" height="200"/>`;/* Hot Takes: rendered 3D speech bubble with a flame */
window.KK_ART_G=(id,mood)=>(id==='wolf'&&tr()&&(id='vamp'),A[id])?A[id]('k'+(++N),mood):'';
window.KK_ART=(id,mood,cls)=>`<svg class="${cls||'art'}" viewBox="0 0 200 200" aria-hidden="true">${window.KK_ART_G(id,mood)}</svg>`;
/* 6.9: the same art as a ready-made picture. Drawn once, then the phone only shows an image
   instead of re-rendering dozens of filtered SVGs while you scroll. */
const IMG=new Map();
window.KK_ARTI=(id,cls)=>{if(id==='wolf'&&tr())id='vamp';if(!A[id])return '';
  /* 6.9.3: sharp pre-rendered 480px pictures (SVG filters inside <img> get blurry on iPhone) */
  return `<img class="${cls||'art kai'}" src="art/${id}.webp" alt="" decoding="async" draggable="false">`};
})();
