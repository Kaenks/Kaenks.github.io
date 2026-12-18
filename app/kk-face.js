/* Känks faces 3: clean, slim "Bitmoji-like" characters drawn in SVG.
   Code = "g" + 14 base-36 digits (fits the 16 characters the database allows).
   Old "f" codes (6.1/6.2) are converted, so nobody loses their character. */
(()=>{
const SKIN=[['#fde7d6','#f4cdb0','#dfa886'],['#f9dac1','#eebe9a','#d49873'],['#f2c8a2','#e2ab81','#c4875e'],['#e8b68b','#d49b6d','#b4794c'],['#dba274','#c1865a','#9e6640'],
 ['#c68c5e','#aa7046','#8a5432'],['#ab7242','#8f5b31','#704420'],['#8c5832','#734526','#56331a'],['#6d4228','#58341e','#422515'],['#50301d','#402517','#2c190f']];
const HC=['#1a1612','#32221a','#583824','#7e5535','#a57b4c','#dbb46d','#a8472b','#8f8d93','#e4e2e7','#e96aa6','#4a7bd8','#7c50c6'];
const EC=['#3a2214','#6b3f1f','#8b6a2f','#4e8a52','#3c7bc8','#7f8c99','#7ab8e0'];
const BG=[['#140b2b','#6a3cf0'],['#05161f','#0fa3d8'],['#22061a','#e0287a'],['#061a10','#21b866'],['#1f0c02','#ff7a1a'],['#0b0b10','#3a3a48'],['#1a1402','#f2b705'],['#1b0326','#c03cff'],['#02181a','#00e0c6'],['#d9d9e2','#ffffff']];
const SH=['#1f1f24','#f2efea','#8a8f98','#d94c5a','#3f6fc4','#263a66','#5ea866','#5d6440','#e7c25a','#c9a988'];
const N={skin:10,shape:5,hair:18,hc:12,beard:7,eye:5,ec:7,brow:5,nose:5,mouth:5,gl:5,top:4,sh:10,bg:10},K=Object.keys(N);
const D36=n=>n.toString(36);
/* old 6.1/6.2 codes: skin,hair,hc,beard,eye colour,glasses,bg,shirt */
const OS=[0,2,3,5,6,8,9],OH=[0,1,2,5,4,9,12,13,11,15,17,6],OC=[0,1,2,5,6,7,8,9,10],OB=[0,2,3,4,6],OE=[1,0,2,3,4,5],OG=[0,1,2,4];
const hash=s=>{let x=2166136261;for(const ch of String(s))x=Math.imul(x^ch.charCodeAt(0),16777619);return x>>>0};
const parse=c=>{c=String(c||'');const o={};
  if(/^g[0-9a-z]{14}$/.test(c)){K.forEach((k,i)=>o[k]=Math.min(N[k]-1,parseInt(c[i+1],36)||0));return o}
  K.forEach(k=>o[k]=0);
  if(/^f[0-9a-z]{8}$/.test(c)){const d=[...c.slice(1)].map(x=>parseInt(x,36)||0),h=hash(c);
    o.skin=OS[Math.min(6,d[0])];o.hair=OH[Math.min(11,d[1])];o.hc=OC[Math.min(8,d[2])];o.beard=OB[Math.min(4,d[3])];o.ec=OE[Math.min(5,d[4])];o.gl=OG[Math.min(3,d[5])];o.bg=Math.min(7,d[6]);o.sh=Math.min(7,d[7]);
    const fem=[11,12,13,15,17].includes(o.hair);o.shape=fem?(h%2?0:4):[0,2,3][h%3];o.eye=fem?3:0;o.brow=fem?2:0;o.nose=fem?0:1;o.mouth=h%3===0?1:0;o.top=h%4===1?1:0}
  return o};
const code=o=>'g'+K.map(k=>D36(Math.max(0,Math.min(N[k]-1,o[k]|0)))).join('');
const sh=(h,p)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=p<0?0:255,a=Math.abs(p);r=Math.round(r+(f-r)*a);g=Math.round(g+(f-g)*a);b=Math.round(b+(f-b)*a);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};
const mix=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=(x,y)=>Math.round(x+(y-x)*t);return '#'+((1<<24)|(f(A>>16,B>>16)<<16)|(f(A>>8&255,B>>8&255)<<8)|f(A&255,B&255)).toString(16).slice(1)};

/* ---- face shapes: [half width, jaw half width, jaw y, chin y, chin half width] ---- */
const SHAPES=[[44,35,136,164,14],[46,39,134,162,19],[45,40,142,163,21],[42.5,33,141,167,13],[45.5,31,138,165,10]];
const T0=42;
function headPath(s){const [W,J,Jy,C,c]=SHAPES[s],sq=s===2;
  const R=[[100+W*.56,T0,100+W,T0+24,100+W,T0+58],
    [100+W,T0+58+(Jy-T0-58)*.5,100+J+(W-J)*.45,Jy-8,100+J,Jy],
    sq?[100+J-1,Jy+10,100+c+8,C,100,C]:[100+J-5,Jy+(C-Jy)*.75,100+c+(J-c)*.45,C,100,C]];
  const f=n=>+n.toFixed(1),m=x=>f(200-x);let d=`M100 ${T0}`;R.forEach(s=>d+=`C${f(s[0])} ${f(s[1])} ${f(s[2])} ${f(s[3])} ${f(s[4])} ${f(s[5])}`);
  for(let i=R.length-1;i>=0;i--){const s=R[i],p=i?R[i-1]:[0,0,0,0,100,T0];d+=`C${m(s[2])} ${f(s[3])} ${m(s[0])} ${f(s[1])} ${m(p[4])} ${f(p[5])}`}
  return d+'Z'}

/* ---- hair: each style gives back (behind head), front (main shapes), extra details, and whether the sides fade ---- */
const CAP='M57 110C53 72 70 40 100 40S147 72 143 110H139C139 96 137 86 131 80C120 72 80 72 69 80C63 86 61 96 61 110Z';
function HAIR(i,u,h){
  const dk=sh(h,-.42),lt=sh(h,h==='#1a1612'||h==='#32221a'?.32:.4);
  const D=(d,o)=>`<path d="${d}" fill="${dk}" opacity="${(o||.4)*.45}" filter="url(#b1${u})"/>`,Lh=(d,o)=>`<path d="${d}" fill="${lt}" opacity="${o||.45}"/>`;
  const streak=(x,y,len,bend,w,dark)=>{const p=`M${x} ${y}C${x+bend*.5} ${y+len*.4} ${x+bend} ${y+len*.7} ${x+bend*1.1} ${y+len}C${x+bend*.6+w*.3} ${y+len*.6} ${x+w} ${y+len*.3} ${x+w} ${y}Z`;return `<g filter="url(#b05${u})">${dark?D(p,dark===1?.22:dark*.6):Lh(p,.22)}</g>`};
  const swirl=(x,y,r)=>`<path d="M${x-r} ${y}a${r} ${r} 0 1 1 ${r} ${r}" stroke="${dk}" stroke-width="${(r*.42).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".32"/><path d="M${x-r*.9} ${y-r*.5}a${r} ${r} 0 0 1 ${r*1.3} ${-r*.5}" stroke="${lt}" stroke-width="${(r*.3).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".35"/>`;
  const curls=pts=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#hg${u})"/>`).join('')+`<g filter="url(#b03${u})">${pts.map(([x,y,r])=>swirl(x,y,r*.5)).join('')}</g>`;
  const fringe=(x0,x1,y,n,lean,top)=>{let d='',w=(x1-x0)/n;for(let j=0;j<n;j++){const a=x1-j*w,b=a-w,t=y+3+(j%2)*1.5;d+=`C${(a-w*.2).toFixed(1)} ${y-1} ${(a-w*.45+lean).toFixed(1)} ${t-2} ${(a-w*.55+lean).toFixed(1)} ${t}C${(a-w*.6+lean).toFixed(1)} ${t-3} ${(b+w*.15).toFixed(1)} ${y-2} ${b.toFixed(1)} ${y-1}`}return d};
  const mir=s=>`<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
  switch(i){
  case 0:return{f:[],x:''};
  case 1:return{f:[CAP],buzz:1,x:''};
  case 2:return{fade:1,sq:1,f:['M62 90C56 52 76 32 102 32C128 32 146 52 139 90C137 84 133 80 128 77C118 71 82 71 72 77C67 80 63 84 62 90Z'],
    x:[streak(74,46,18,-6,6),streak(86,38,24,-4,7),streak(100,35,26,-2,7),streak(114,37,24,2,7),streak(126,44,20,4,6),streak(92,36,14,-2,6,0),streak(110,35,12,2,6,0)].join('')};
  case 3:return{fade:1,sq:1,f:['M60 90C54 54 74 28 102 28C130 28 148 52 141 88C139 84 137 82 135 81'+fringe(66,135,81,8,-2)+'C70 83 64 86 60 90Z'],
    x:[streak(78,40,40,-3,6),streak(90,34,48,-2,6),streak(102,32,50,0,6),streak(114,34,48,1,6),streak(126,40,40,2,6),streak(84,32,20,-2,5,0),streak(108,30,18,1,5,0)].join('')+Lh('M74 44C88 34 112 32 128 40C114 38 92 40 76 50Z',.35)};
  case 4:return{fade:1,sq:1,f:['M62 84C58 56 76 38 100 38S142 56 138 84C130 76 116 72 100 72S70 76 62 84Z'],x:curls([[66,70,8],[134,70,8],[70,56,10],[130,56,10],[82,44,11],[118,44,11],[100,38,12],[90,56,10],[110,56,10],[78,68,8],[122,68,8],[100,64,9],[89,70,7],[111,70,7]])};
  case 5:return{side:1,sq:1,f:['M57 106C51 62 72 32 102 32C134 32 152 60 143 106C141 91 137 83 131 78C119 71 97 73 82 66C77 75 66 85 61 106Z'],
    x:D('M82 66C80 54 82 44 89 36C85 46 84 56 85 66Z',.5)+[streak(92,40,24,10,6,1),streak(104,38,26,12,6,1),streak(116,42,24,12,6,1)].join('')+Lh('M90 44C106 38 126 46 138 64C124 52 108 48 92 50Z',.4)};
  case 6:return{fade:1,sq:1,f:['M60 100C54 60 74 32 102 32C130 32 148 58 140 100C139 88 136 80 131 76C120 70 110 69 100 69C90 69 80 70 69 76C64 80 61 88 60 100Z'],
    x:[78,90,102,114,124].map((x,j)=>`<path d="M${x} 71C${x-1} 60 ${x+1} 50 ${x+(x-100)*.15+4} 41C${x+3} 50 ${x+3} 60 ${x+3.5} 71Z" fill="${dk}" opacity=".22" filter="url(#b05${u})"/>`).join('')+Lh('M72 54C88 40 116 38 134 50C116 44 92 46 74 60Z',.45)};
  case 7:return{b:'M48 130C38 70 64 32 100 32S162 70 152 130C146 134 140 134 136 130H64C60 134 54 134 48 130Z',
    f:['M56 98C52 60 72 36 100 36S148 60 144 98C138 72 120 56 100 52C80 56 62 72 56 98Z','M100 46C120 44 140 56 146 80C150 96 150 112 146 130C142 114 138 102 132 92C124 80 112 70 101 60Z','M100 46C80 44 60 56 54 80C50 96 50 112 54 130C58 114 62 102 68 92C76 80 88 70 99 60Z'],
    x:streak(118,52,50,14,5,1)+streak(76,52,50,-14,-5,1)+Lh('M104 44C120 46 136 56 142 74C132 60 118 52 104 50Z',.4)+Lh('M96 44C80 46 64 56 58 74C68 60 82 52 96 50Z',.3)};
  case 8:return{side:1,sq:1,f:['M52 108C42 60 70 26 102 26C136 26 160 58 148 108C145 98 142 92 139 88'+fringe(60,139,86,8,3)+'C57 92 54 100 52 108Z'],
    x:[streak(70,44,42,-4,6),streak(84,36,52,-2,6),streak(98,34,54,0,6),streak(112,36,52,2,6),streak(126,42,44,5,6),streak(138,56,34,6,5)].join('')+Lh('M70 46C86 32 118 30 136 44C118 38 90 38 72 54Z',.4)};
  case 9:{const ring=[],tx=[];for(let j=0;j<22;j++){const a=Math.PI*2*j/22,x=100+Math.cos(a)*54,y=72+Math.sin(a)*41;if(y<124)ring.push([+x.toFixed(1),+y.toFixed(1),11])}
    for(let j=0;j<26;j++){const a=j*2.39996,r=Math.sqrt(j/26)*50,x=100+Math.cos(a)*r,y=66+Math.sin(a)*r*.8;if(y<70||Math.abs(x-100)>40)tx.push([+x.toFixed(1),+y.toFixed(1),4.5])}
    return{b:`<ellipse cx="100" cy="72" rx="54" ry="42" fill="url(#hg${u})"/>`+ring.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#hg${u})"/>`).join('')+`<g filter="url(#b03${u})">${tx.map(([x,y,r])=>swirl(x,y,r)).join('')}</g><ellipse cx="92" cy="36" rx="30" ry="10" fill="${lt}" opacity=".22" filter="url(#b4${u})"/>`,
    f:['M57 112C53 74 70 44 100 44S147 74 143 112H139C139 98 137 88 131 82C120 74 80 74 69 82C63 88 61 98 61 112Z'],x:`<g filter="url(#b03${u})">${[[72,60],[88,52],[104,50],[120,54],[132,64],[64,76],[136,78]].map(([x,y])=>swirl(x,y,4)).join('')}</g>`}}
  case 10:{let s='';for(let j=0;j<9;j++){const x=64+j*9,t=38+Math.pow((x-100)/36,2)*18,b=76+Math.abs(x-100)*.12;s+=`<rect x="${x-4.6}" y="${t}" width="9.2" height="${b-t}" rx="4.6" fill="url(#hg${u})"/>`;for(let y=t+5;y<b-3;y+=6)s+=`<path d="M${x-4} ${y}Q${x} ${y+4.5} ${x+4} ${y+1}" stroke="${dk}" stroke-width="1.6" fill="none" opacity=".55" stroke-linecap="round"/>`}
    return{fade:1,sq:1,f:[],x:s}}
  case 11:return{f:[CAP.replace('C120 72 80 72 69 80','C120 74 80 74 69 80')],b:`<circle cx="100" cy="37" r="15" fill="url(#hg${u})"/>`,
    x:`<circle cx="100" cy="35" r="15" fill="url(#hg${u})"/>`+Lh('M89 28C94 21 106 21 111 28C105 25 95 25 89 32Z',.5)+`<path d="M86 42C92 46 108 46 114 42L113 46C107 49 93 49 87 46Z" fill="${dk}" opacity=".5"/>`+[78,90,110,122].map(x=>`<path d="M${x} 76C${x+(100-x)*.3} 62 ${x+(100-x)*.6} 52 ${100+(x-100)*.35} 46" stroke="${dk}" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>`).join('')};
  case 12:return{b:'M44 104C38 54 68 30 100 30S162 54 156 104C158 140 160 170 166 206H34C40 170 42 140 44 104Z',
    f:['M56 98C52 58 74 34 100 34S148 58 144 98C138 72 122 56 100 52C78 56 62 72 56 98Z','M100 40C126 40 148 58 152 94C155 126 154 156 158 188C152 192 146 192 142 188C142 154 142 122 138 102C134 82 120 64 100 54Z','M100 40C74 40 52 58 48 94C45 126 46 156 42 188C48 192 54 192 58 188C58 154 58 122 62 102C66 82 80 64 100 54Z'],
    x:streak(144,80,90,4,4,1)+streak(56,80,90,-4,-4,1)+Lh('M104 40C124 42 142 54 148 76C138 62 122 50 104 46Z',.45)+Lh('M96 40C76 42 58 54 52 76C62 62 78 50 96 46Z',.35)};
  case 13:return{b:'M44 104C36 54 68 30 100 30S164 54 156 104C152 126 164 140 160 160C156 178 166 190 164 206H36C34 190 44 178 40 160C36 140 48 126 44 104Z',
    f:['M56 98C52 58 74 34 100 34S148 58 144 98C138 72 122 56 100 52C78 56 62 72 56 98Z','M100 40C126 40 150 58 152 92C154 114 146 128 152 144C158 160 152 174 158 190C152 192 146 190 142 186C146 172 140 160 140 146C140 128 146 112 138 96C130 78 118 62 100 52Z','M100 40C74 40 50 58 48 92C46 114 54 128 48 144C42 160 48 174 42 190C48 192 54 190 58 186C54 172 60 160 60 146C60 128 54 112 62 96C70 78 82 62 100 52Z'],
    x:Lh('M104 40C124 42 142 54 148 76C138 62 122 50 104 46Z',.45)+Lh('M96 40C76 42 58 54 52 76C62 62 78 50 96 46Z',.35)+D('M146 100C150 116 144 128 148 142C142 130 144 116 142 104Z',.35)+D('M54 100C50 116 56 128 52 142C58 130 56 116 58 104Z',.35)};
  case 14:{const B=[[54,68,15],[72,46,15],[100,36,16],[128,46,15],[146,68,15],[44,96,14],[156,96,14],[40,124,14],[160,124,14],[42,152,14],[158,152,14],[46,180,14],[154,180,14],[60,196,12],[140,196,12]];
    return{b:B.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#hg${u})"/>`).join('')+`<path d="M40 90H160V206H40Z" fill="url(#hg${u})"/>`,
    f:['M57 104C53 66 72 40 100 40S147 66 143 104C138 84 124 72 100 70C76 72 62 84 57 104Z'],
    x:curls([[64,62,9],[80,50,10],[100,46,11],[120,50,10],[136,62,9],[56,84,8],[144,84,8],[52,108,8],[148,108,8],[50,132,8],[150,132,8],[50,156,8],[150,156,8],[52,180,8],[148,180,8]])+`<g filter="url(#b03${u})">${[[48,96],[152,96],[44,150],[156,150],[60,192],[140,192],[40,122],[160,122]].map(([x,y])=>swirl(x,y,5)).join('')}</g>`}}
  case 15:return{b:'M44 104C38 56 68 32 100 32S162 56 156 104C158 124 158 140 154 156C146 162 136 160 132 156H68C64 160 54 162 46 156C42 140 42 124 44 104Z',
    f:['M54 98C50 58 74 34 100 34S150 58 146 98C140 72 124 58 96 56C80 58 64 74 54 98Z','M100 40C128 40 150 60 152 96C154 120 154 140 156 156C148 162 138 160 134 156C138 130 138 108 132 92C124 74 110 62 92 58Z','M88 46C66 50 50 66 48 96C46 120 46 140 44 156C52 162 62 160 66 156C62 130 62 110 66 94C70 78 78 66 92 58Z'],
    x:Lh('M100 42C126 44 144 58 150 80C140 66 124 54 102 50Z',.45)+D('M136 120C138 134 138 146 140 156L136 156C134 144 134 132 136 120Z',.35)};
  case 16:{let s='';for(let j=0;j<16;j++){const x=38+j*8.3;if(x>70&&x<130)continue;s+=`<path d="M${x} 96V206" stroke="url(#hg${u})" stroke-width="7.5" stroke-linecap="round"/><path d="M${x} 98V206" stroke="${dk}" stroke-width="7.5" stroke-dasharray="2 4.5" opacity=".28"/>`}
    let fr='';[[60,64],[54,70],[140,136],[146,130]].forEach(([x0,x1])=>{const p=`M${x1} 74C${x0} 100 ${x0} 150 ${x0-2} 196`;fr+=`<path d="${p}" stroke="url(#hg${u})" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="${p}" stroke="${dk}" stroke-width="7.5" fill="none" stroke-dasharray="2 4.5" opacity=".28"/>`});
    return{b:'M46 104C40 56 68 32 100 32S160 56 154 104L158 206H42Z',bx:s,f:['M56 100C52 60 74 36 100 36S148 60 144 100C138 76 120 66 100 66C80 66 62 76 56 100Z'],
    x:Lh('M74 48C88 38 114 38 128 46C114 42 90 44 76 54Z',.35)+fr}}
  case 17:return{hijab:1,f:[],x:''};
  }}

/* ---- beards (drawn inside the face's own shape, so they always fit the jaw) ---- */
const MOU='M83 144C84 136 93 132 100 135C107 132 116 136 117 144C113 141 107 140 100 141C93 140 87 141 83 144Z';
const FULL='M54 100H58C60 112 64 122 72 128C80 133 88 134 94 134C97 133 103 133 106 134C112 134 120 133 128 128C136 122 140 112 142 100H146L150 212H50Z';
const SHORT='M56 104H60C62 116 68 126 76 131C84 135 92 136 100 136S116 135 124 131C132 126 138 116 140 104H144L150 212H50Z';
const GOAT='M89 153C94 155.5 106 155.5 111 153C113 161 110 168 100 172C90 168 87 161 89 153Z';

/* ---- feature styles ---- */
const EYES=[[13.6,9.4,7,0],[14.4,11,8.2,0],[14,6.8,5,0],[13.6,9.4,7,1],[14.4,11,8.2,1]];
const BROWS=[[5.2,1.8,3,94],[7.2,3.2,1.4,93.5],[3.6,1.2,5,94],[7.6,3.8,3,93.5],[5.2,1.8,3,94]];
const NOSES=[[7,125,0],[8.5,127,0],[11,127,0],[8,130,0],[7.5,124,1]];

let U=0;
function face(c,o2){o2=o2||{};const o=parse(c),u='k'+(++U).toString(36),[s0,s1,s2]=SKIN[o.skin],h=HC[o.hc],[b0,b1]=BG[o.bg],tc=SH[o.sh],ec=EC[o.ec];
  const W=SHAPES[o.shape][0],k=W/43,HX=`matrix(${k} 0 0 1 ${+(100-100*k).toFixed(2)} 0)`,head=headPath(o.shape);
  const H=HAIR(o.hair,u,h),hij=!!H.hijab,dk=sh(s2,-.32),lip=mix(s2,'#b8404f',.42),lipL=mix(s1,'#d46c72',.38);
  const browC=o.hc===8?'#c9c6cc':sh(h,o.hc>=4&&o.hc<=6?-.25:-.05);
  const blur=(id,s)=>`<filter id="${id}${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
  /* eye (right side of the picture; the left one is a mirror) */
  const [ew,eu,ed,lash]=EYES[o.eye],ex=119,ey=111,ir=Math.min(eu*.86,8.6);
  const white=`M${ex-ew} ${ey+1}C${ex-ew*.5} ${ey-eu} ${ex+ew*.55} ${ey-eu-.5} ${ex+ew} ${ey-1}C${ex+ew*.5} ${ey+ed} ${ex-ew*.5} ${ey+ed} ${ex-ew} ${ey+1}Z`;
  const eye=`<path d="M${ex-ew+1} ${ey-3}C${ex-ew*.4} ${ey-eu-5.5} ${ex+ew*.6} ${ey-eu-5.5} ${ex+ew+1.5} ${ey-3.5}C${ex+ew*.6} ${ey-eu-3.2} ${ex-ew*.4} ${ey-eu-3.2} ${ex-ew+1} ${ey-3}Z" fill="${dk}" opacity=".45" filter="url(#b05${u})"/>
<path d="${white}" fill="url(#ew${u})"/><g clip-path="url(#ec${u})"><circle cx="${ex}" cy="${ey-.3}" r="${ir}" fill="url(#ir${u})"/><circle cx="${ex}" cy="${ey-.3}" r="${ir*.46}" fill="#0c0705"/><path d="M${ex-ew-2} ${ey-eu-2}H${ex+ew+2}V${ey-eu+2.2}C${ex+4} ${ey-eu+1.2} ${ex-4} ${ey-eu+1.2} ${ex-ew-2} ${ey-eu+2.6}Z" fill="#000" opacity=".16"/></g>
<path d="M${ex-ew} ${ey+1}C${ex-ew*.5} ${ey-eu} ${ex+ew*.55} ${ey-eu-.5} ${ex+ew} ${ey-1}L${ex+ew+2.4} ${ey-2.8}C${ex+ew*.55} ${ey-eu-3} ${ex-ew*.5} ${ey-eu-2} ${ex-ew-.6} ${ey}Z" fill="#22160f"/>
<path d="M${ex-ew+2} ${ey+2}C${ex-ew*.4} ${ey+ed+1.6} ${ex+ew*.5} ${ey+ed+1.3} ${ex+ew-.5} ${ey}C${ex+ew*.5} ${ey+ed+.4} ${ex-ew*.4} ${ey+ed+.7} ${ex-ew+2} ${ey+2}Z" fill="${dk}" opacity=".55"/>`+
   (lash?`<path d="M${ex+ew-1} ${ey-2.5}l5 -3.4l-3.6 4.4zM${ex+ew-4.5} ${ey-4.4}l3.6 -4.6l-1.6 5.2zM${ex+ew-8} ${ey-5.6}l2.2 -4.6l-.4 5z" fill="#22160f"/>`:'');
  const shine=x=>`<circle cx="${x+2.2}" cy="${ey-2.6}" r="${ir*.27}" fill="#fff"/><circle cx="${x-2}" cy="${ey+1.8}" r="${ir*.12}" fill="#fff" opacity=".7"/>`;
  /* brow */
  const [ti,to,ba,by]=BROWS[o.brow];
  const brow=`<path d="M107 ${by-ti/2}C114 ${by-ba-ti/2} 127 ${by-ba-to} 134 ${by+1.5}C127 ${by-ba+to*.3} 114 ${by-ba+ti*.6} 107 ${by+ti/2}C105 ${by+ti/2} 105 ${by-ti/2} 107 ${by-ti/2}Z" fill="${browC}"${o.brow===4?` clip-path="url(#bs${u})"`:''} filter="url(#b03${u})"/>`;
  /* nose */
  const [nw,nt,up]=NOSES[o.nose],nose=`<path d="M95 104C93 113 92 120 91.5 ${nt-4}L94.5 ${nt-4}C95 119 96 112 97.5 104Z" fill="${s2}" opacity=".55" filter="url(#b15${u})"/>
<ellipse cx="100" cy="${nt-3}" rx="3.4" ry="2.6" fill="${s0}" opacity=".7" filter="url(#b1${u})"/><ellipse cx="100" cy="${nt+4}" rx="${nw}" ry="2.4" fill="${s2}" opacity=".5" filter="url(#b15${u})"/>
<ellipse cx="100" cy="${nt}" rx="${nw-.5}" ry="${up?5:5.5}" fill="${s2}" opacity=".45" filter="url(#b15${u})"/><ellipse cx="100" cy="${nt-1}" rx="${nw-1.5}" ry="${up?4.2:4.6}" fill="${s1}" filter="url(#b05${u})"/><ellipse cx="99" cy="${nt-3}" rx="${nw*.4}" ry="2.2" fill="#fff" opacity=".35" filter="url(#b1${u})"/>
<ellipse cx="${100+nw-4.6}" cy="${nt+1.8}" rx="${up?2.3:2}" ry="${up?1.5:1.1}" fill="${sh(s2,-.5)}" opacity=".7"/><ellipse cx="${100-nw+4.6}" cy="${nt+1.8}" rx="${up?2.3:2}" ry="${up?1.5:1.1}" fill="${sh(s2,-.5)}" opacity=".7"/>`;
  /* mouth */
  const ML=['M85 141.5C92 147.6 108 147.6 115 141.5C108 150.4 92 150.4 85 141.5Z','M84 141C92 144 108 144 116 141C112 154 88 154 84 141Z','M87 144.5C95 146.8 106 145 115 139.6C108 149 95 150.4 87 144.5Z','M88 144C95 145.2 105 145.2 112 144C105 147.6 95 147.6 88 144Z','M86 143.5C92 146.5 108 146.5 114 143.5C108 148.6 92 148.6 86 143.5Z'][o.mouth];
  const upper=o.mouth===4?`<path d="M86 143.5C91 138.6 96 138 100 140.2C104 138 109 138.6 114 143.5C108 145.4 92 145.4 86 143.5Z" fill="${lip}"/>`:`<path d="M87 142.6C92 140.2 96.5 140.4 100 141.6C103.5 140.4 108 140.2 113 142.6C107 143.8 93 143.8 87 142.6Z" fill="${lip}" opacity=".55"/>`;
  const lower=o.mouth===1?`<path d="M88 150C94 155.5 106 155.5 112 150C106 153.4 94 153.4 88 150Z" fill="${lipL}" opacity=".8"/>`:o.mouth===4?`<path d="M86.5 145C92 154 108 154 113.5 145C108 147.4 92 147.4 86.5 145Z" fill="${lipL}"/><ellipse cx="102" cy="149" rx="5" ry="1.6" fill="#fff" opacity=".3"/>`:`<path d="M${o.mouth===2?91:90} 147.5C95 152.4 105 152.4 110 ${o.mouth===2?145.5:147.5}C104 149.6 96 149.6 ${o.mouth===2?91:90} 147.5Z" fill="${lipL}" opacity=".75"/><ellipse cx="101" cy="149.4" rx="4" ry="1.1" fill="#fff" opacity=".25"/>`;
  const mouth=upper+lower+`<path d="${ML}" fill="${o.mouth===1?'#3b1219':sh(lip,-.45)}"/>`+(o.mouth===1?`<g clip-path="url(#mc${u})"><path d="M84 140C92 145.4 108 145.4 116 140V145.6C108 148 92 148 84 145.6Z" fill="#fbf8f3"/><ellipse cx="100" cy="152" rx="8" ry="3.4" fill="#c4505e"/></g>`:'')+
    (o.mouth===2?`<path d="M113 141.2C115 140.2 116.4 140.6 117 142" stroke="${dk}" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".5"/>`:o.mouth===3?'':`<path d="M84.2 141.4C85 142.4 85.4 143.4 85.2 144.4M115.8 141.4C115 142.4 114.6 143.4 114.8 144.4" stroke="${dk}" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".4"/>`);
  /* beard */
  const bb=o.beard,bclip=sc=>`<clipPath id="bc${u}"><path d="${head}" transform="matrix(${sc[0]} 0 0 ${sc[1]} ${+(100-100*sc[0]).toFixed(2)} ${+(60-60*sc[1]).toFixed(2)})"/></clipPath>`;
  const bsc=[[1,1],[1,1],[1,1],[1,1],[1,1],[1.02,1.05],[1.05,1.13]][bb];
  const beardBack=bb===1||bb===2?`<g clip-path="url(#bc${u})"><path d="${FULL}" fill="${h}" opacity="${bb===1?.2:.4}" filter="url(#b15${u})"/><path d="${MOU}" fill="${h}" opacity="${bb===1?.15:.3}" filter="url(#b1${u})"/></g>`:
    bb>=5?`<g clip-path="url(#bc${u})"><path d="${bb===6?FULL:SHORT}" fill="url(#bd${u})" filter="url(#b1${u})"/>${bb===6?`<ellipse cx="100" cy="160" rx="16" ry="7" fill="${sh(h,.3)}" opacity=".22" filter="url(#b2${u})"/>`:''}</g>`:'';
  const beardFront=bb>=3?`<path d="${MOU}" fill="url(#bd${u})" filter="url(#b05${u})"/>`+(bb===4?`<path d="${GOAT}" fill="url(#bd${u})" filter="url(#b05${u})"/>`:''):'';
  /* top (clothes) */
  const tD=sh(tc,-.2),tL=sh(tc,.12),body='M12 216C14 194 34 183 62 178C72 176 80 174 86 172C92 178 108 178 114 172C120 174 128 176 138 178C166 183 186 194 188 216Z';
  const top=o.top===1?`<path d="M62 184C58 166 72 156 86 154H114C128 156 142 166 138 184Z" fill="${tD}"/><path d="${body}" fill="url(#tg${u})"/><path d="M72 178C82 168 92 168 100 178C108 168 118 168 128 178C122 188 108 190 100 186C92 190 78 188 72 178Z" fill="${tL}"/><path d="M78 178C86 172 94 173 100 181C106 173 114 172 122 178C114 176 106 178 100 184C94 178 86 176 78 178Z" fill="${tD}" opacity=".7"/><path d="M93 186C92 192 92 198 91 206M107 186C108 192 108 198 109 206" stroke="#f4f1ec" stroke-width="2.2" stroke-linecap="round" fill="none"/>`:
    o.top===2?`<path d="${body}" fill="url(#tg${u})"/><path d="M100 182L86 170C82 174 79 178 78 182L90 192Z" fill="${tL}"/><path d="M100 182L114 170C118 174 121 178 122 182L110 192Z" fill="${tL}"/><path d="M100 184V216" stroke="${tD}" stroke-width="1.6"/><circle cx="102.6" cy="194" r="1.4" fill="${tD}"/><circle cx="102.6" cy="206" r="1.4" fill="${tD}"/>`:
    o.top===3?`<path d="${body}" fill="url(#tg${u})"/><path d="M84 150C84 146 116 146 116 150L118 178C112 184 88 184 82 178Z" fill="url(#tg${u})"/><path d="M84 160C96 163 104 163 116 160M83 170C96 174 104 174 117 170" stroke="${tD}" stroke-width="2.2" fill="none" opacity=".45" stroke-linecap="round"/>`:
    `<path d="${body}" fill="url(#tg${u})"/><path d="M83 171C89 182 111 182 117 171L114 172C108 179 92 179 86 172Z" fill="${tD}"/>`;
  const folds=`<path d="M42 216C44 202 48 194 54 188C50 198 48 206 48 216ZM158 216C156 202 152 194 146 188C150 198 152 206 152 216Z" fill="#000" opacity=".12"/>`;
  /* glasses */
  const lens=(x,sq)=>sq?`M${x-13} ${101}h26a3 3 0 0 1 3 3v9a8 8 0 0 1-8 8h-16a8 8 0 0 1-8-8v-9a3 3 0 0 1 3-3z`:`M${x} 98.5a12 12 0 1 1 0 24a12 12 0 1 1 0-24z`;
  const GL=[[],['#b49c6a',1.7,0,0],['#16161a',3.4,1,0],['#e2d4c4',3.2,1,0],['#17171c',2.6,0,1]][o.gl];
  const glasses=o.gl?`<g>${[81,119].map(x=>`<path d="${lens(x,GL[2])}" fill="${GL[3]?'url(#sg'+u+')':'#fff'}" fill-opacity="${GL[3]?1:.1}" stroke="${GL[0]}" stroke-width="${GL[1]}"/>`).join('')}
<path d="M${GL[2]?94:93} 108Q100 104 ${GL[2]?106:107} 108M${GL[2]?68:69} 105L57 103M${GL[2]?132:131} 105L143 103" stroke="${GL[0]}" stroke-width="${GL[1]}" fill="none" stroke-linecap="round"/>
<path d="M72 103l7 0l-9 12l-3 0zM110 103l7 0l-9 12l-3 0z" fill="#fff" opacity="${GL[3]?.22:.3}"/></g>`:'';
  /* hair layers */
  const hairBack=(H.b?(H.b[0]==='<'?H.b:`<path d="${H.b}" fill="url(#hg${u})"/>`):'')+(H.bx||'');
  const hf=H.f.map(d=>`<path d="${d}" fill="url(#hg${u})"${H.buzz?` opacity=".72" filter="url(#b03${u})"`:''}/>`).join('');
  const fade=H.fade||H.side?`<path d="${CAP}" fill="url(#fd${u})" filter="url(#b05${u})" opacity="${H.side?1:.85}"/>`:'';
  const hairShadow=H.f.length&&!H.buzz?`<g clip-path="url(#hd${u})"><g transform="${HX}${H.sq?' matrix(1 0 0 .9 0 10)':''}">${H.f.map(d=>`<path d="${d}" transform="translate(0 3.5)" fill="#3a1a0a" opacity=".28" filter="url(#b2${u})"/>`).join('')}</g></g>`:'';
  /* hijab */
  const hjOut='M50 112C48 70 72 46 100 46S152 70 150 112C150 140 142 160 130 172L138 192C126 187 112 185 100 185S74 187 62 192L70 172C58 160 50 140 50 112Z',hjIn='M100 64C124 64 139 82 139 107C139 136 124 160 100 160S61 136 61 107C61 82 76 64 100 64Z';
  const hijB=hij?`<path d="M30 150C26 74 60 34 100 34S174 74 170 150C172 176 180 194 190 216H10C20 194 28 176 30 150Z" fill="url(#tg${u})"/>`:'';
  const hijF=hij?`<path d="${hjOut}${hjIn}" fill-rule="evenodd" fill="url(#tg${u})"/><path d="${hjIn}" fill="none" stroke="${tD}" stroke-width="3" opacity=".5"/><path d="M62 186C78 180 92 178 100 178S122 180 138 186C128 196 112 200 100 200S72 196 62 186Z" fill="${tD}" opacity=".35"/><path d="M60 60C76 44 124 44 140 60C124 52 76 52 60 64Z" fill="#fff" opacity=".18"/>`:'';
  const ears=hij||o.hair===16?'':`<g transform="${HX}"><g filter="url(#ls${u})">${[0,1].map(m=>`<g${m?' transform="matrix(-1 0 0 1 200 0)"':''}><ellipse cx="${144.5}" cy="116" rx="7.2" ry="11.6" fill="${s1}"/><path d="M146 108C150 110 150.5 120 147 125C148 119 147.5 113 145 110Z" fill="${s2}" opacity=".9"/></g>`).join('')}</g></g>`;
  const vb=o2.vb||'14 18 172 172';
  return `<svg viewBox="${vb}" ${o2.cls?`class="${o2.cls}"`:''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<radialGradient id="bg${u}" cx=".5" cy=".42" r=".72"><stop offset="0" stop-color="${b1}"/><stop offset=".55" stop-color="${mix(b1,b0,.55)}"/><stop offset="1" stop-color="${b0}"/></radialGradient>
<radialGradient id="sk${u}" cx=".46" cy=".4" r=".66"><stop offset="0" stop-color="${s0}"/><stop offset=".62" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></radialGradient>
<linearGradient id="nk${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(s2,-.12)}"/><stop offset=".5" stop-color="${s2}"/><stop offset="1" stop-color="${s1}"/></linearGradient>
<linearGradient id="hg${u}" gradientUnits="userSpaceOnUse" x1="80" y1="24" x2="110" y2="150"><stop offset="0" stop-color="${sh(h,.16)}"/><stop offset=".4" stop-color="${h}"/><stop offset="1" stop-color="${sh(h,-.28)}"/></linearGradient>
<radialGradient id="cg${u}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${sh(h,.18)}"/><stop offset=".6" stop-color="${h}"/><stop offset="1" stop-color="${sh(h,-.38)}"/></radialGradient>
<linearGradient id="bd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(h,.06)}"/><stop offset="1" stop-color="${sh(h,-.22)}"/></linearGradient>
<linearGradient id="fd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h}" stop-opacity=".95"/><stop offset=".45" stop-color="${h}" stop-opacity=".75"/><stop offset="1" stop-color="${h}" stop-opacity=".12"/></linearGradient>
<linearGradient id="tg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tL}"/><stop offset="1" stop-color="${sh(tc,-.12)}"/></linearGradient>
<linearGradient id="ew${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4ddd6"/><stop offset=".5" stop-color="#fdfcfa"/><stop offset="1" stop-color="#f1ece6"/></linearGradient>
<radialGradient id="ir${u}" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="${sh(ec,.35)}"/><stop offset=".55" stop-color="${ec}"/><stop offset="1" stop-color="${sh(ec,-.5)}"/></radialGradient>
<radialGradient id="ck${u}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a7a" stop-opacity=".1"/><stop offset="1" stop-color="#ff7a7a" stop-opacity="0"/></radialGradient>
<linearGradient id="sg${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f4a"/><stop offset="1" stop-color="#0d0f14"/></linearGradient>
<filter id="ls${u}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feDiffuseLighting in="b" surfaceScale="7" diffuseConstant="1.05" lighting-color="#fff" result="d"><feDistantLight azimuth="240" elevation="58"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".92" k2=".08" result="m"/><feSpecularLighting in="b" surfaceScale="7" specularConstant=".2" specularExponent="10" lighting-color="#fff6ee" result="s"><fePointLight x="70" y="20" z="190"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3=".6" result="o"/><feComposite in="o" in2="SourceAlpha" operator="in"/></filter>
<filter id="lh${u}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="4.5" result="b"/><feDiffuseLighting in="b" surfaceScale="6" diffuseConstant="1.05" lighting-color="#fff" result="d"><feDistantLight azimuth="240" elevation="55"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".9" k2=".14" result="m"/><feSpecularLighting in="b" surfaceScale="6" specularConstant=".6" specularExponent="22" lighting-color="#fff" result="s"><fePointLight x="80" y="10" z="150"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3=".7" result="o"/><feComposite in="o" in2="SourceAlpha" operator="in"/></filter>
<filter id="lc${u}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b"/><feDiffuseLighting in="b" surfaceScale="5" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="240" elevation="60"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".85" k2=".18" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>
<filter id="ds${u}" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dy="3" result="o"/><feFlood flood-color="#1a0a00" flood-opacity=".3"/><feComposite in2="o" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
${blur('b03',.35)}${blur('b05',.6)}${blur('b1',1)}${blur('b15',1.6)}${blur('b2',2.2)}${blur('b4',4)}
<mask id="rm${u}" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><path d="${head}" fill="#fff"/><path d="${head}" transform="translate(-6 3)" fill="#000"/></mask><mask id="rl${u}" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><path d="${head}" fill="#fff"/><path d="${head}" transform="translate(7 2)" fill="#000"/></mask>
<clipPath id="cl${u}"><circle cx="100" cy="100" r="100"/></clipPath><mask id="hm${u}" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><rect x="104" y="0" width="96" height="200" fill="#fff"/><path d="${head}" fill="#000" transform="${HX} translate(0 -2)"/></mask><clipPath id="hd${u}"><path d="${head}"/></clipPath>
<clipPath id="ec${u}"><path d="${white}"/></clipPath><clipPath id="mc${u}"><path d="${ML}"/></clipPath><clipPath id="bs${u}"><path d="M100 80H122.5L120.5 110H100ZM125 80H140V110H123Z"/></clipPath>${bclip(bsc)}</defs>
<g clip-path="url(#cl${u})">${o2.flat?'':`<rect width="200" height="200" fill="url(#bg${u})"/>`}
${hijB}<g transform="${HX}"><g filter="url(#lh${u})">${hairBack}</g></g>
<g filter="url(#lc${u})">${top}</g>
${o.top===3||hij?'':`<path d="M86 138V170C86 175 82 178 77 180.5C90 184 110 184 123 180.5C118 178 114 175 114 170V138Z" fill="url(#nk${u})"/><path d="${head}" transform="translate(0 7)" fill="${sh(s2,-.3)}" opacity=".5" filter="url(#b2${u})" clip-path="url(#nc${u})"/>`}
${o.top===3&&!hij?`<path d="M84 150C84 146 116 146 116 150L118 178C112 184 88 184 82 178Z" fill="url(#tg${u})"/><path d="M84 160C96 163 104 163 116 160M83 170C96 174 104 174 117 170" stroke="${tD}" stroke-width="2.2" fill="none" opacity=".45" stroke-linecap="round"/>`:''}
${ears}
<g filter="url(#ls${u})"><path d="${head}" fill="url(#sk${u})"/></g>
<ellipse cx="96" cy="72" rx="20" ry="9" fill="${s0}" opacity=".3" filter="url(#b4${u})"/>${o2.flat?'':`<rect width="200" height="200" fill="${sh(b1,.35)}" opacity=".75" mask="url(#rm${u})" filter="url(#b1${u})"/><rect width="200" height="200" fill="#fff" opacity=".18" mask="url(#rl${u})" filter="url(#b1${u})"/>`}
<ellipse cx="100" cy="157" rx="8" ry="3" fill="${s0}" opacity=".45" filter="url(#b15${u})"/>
<circle cx="78" cy="130" r="13" fill="url(#ck${u})"/><circle cx="122" cy="130" r="13" fill="url(#ck${u})"/>
${hairShadow}
<g transform="${HX}">${beardBack}</g>
${mouth}
<g transform="${HX}">${beardFront}</g>
${nose}
${eye}<g transform="matrix(-1 0 0 1 200 0)">${eye}</g>${shine(ex)}${shine(200-ex)}
${brow}<g transform="matrix(-1 0 0 1 200 0)">${brow}</g>
<g transform="${HX}">${fade}<g${H.sq?' transform="matrix(1 0 0 .9 0 10)"':''}><g filter="url(#lh${u})">${hf}${H.xs||''}</g>${o2.flat||!H.f.length?'':H.f.map(d=>`<path d="${d}" fill="none" stroke="${sh(b1,.35)}" stroke-width="2.2" opacity=".55" mask="url(#hm${u})" filter="url(#b05${u})"/>`).join('')}${H.x||''}</g></g>
${hijF}${glasses}
</g></svg>`.replace('clip-path="url(#nc'+u+')"','clip-path="url(#nc'+u+')"').replace('</defs>',`<clipPath id="nc${u}"><path d="M86 138V170C86 175 82 178 77 180.5C90 184 110 184 123 180.5C118 178 114 175 114 170V138Z"/></clipPath></defs>`)}

const PRE=['g32202011100101','g10c10312040017','g60401000210132','g54e10402400084','g23320030120053','g20b00322010315','g82a05001200126','g04d50442440031','g42606013300218','g70g00302110143','g10830050000004','g30h00322040072','g91104001210105','g24f90312420307','g33711014120062','g80900402210086','g22562030302241','g50006011114103','g43c00410001394','g00350040410146','g32576053301295','g64d20322440018','g70205004220007','g11b60332413162'];
const isF=a=>/^(f[0-9a-z]{8}|g[0-9a-z]{14})$/.test(a||'');
const ART=['imp','pan','who','bomb','tabu','tod','chain','emoji','wave','lie','hot','guess','wolf','draw','slf','five','never'];
const isArt=a=>ART.includes(a);
const artBG=[['#3a2f6b','#6d5bd0'],['#1f4d6b','#3d9bd6'],['#6b2f4d','#d0507f'],['#2f5b3f','#4fb37a'],['#6b4a1f','#e09a3d'],['#2d2d36','#5a5a6e']];
const artFace=(a,o2)=>{o2=o2||{};const g='ab'+(++U).toString(36),[c0,c1]=artBG[hash(a)%artBG.length];return `<svg viewBox="0 0 200 200" ${o2.cls?`class="${o2.cls}"`:''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><radialGradient id="${g}" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c0}"/></radialGradient></defs>${o2.flat?'':`<rect width="200" height="200" fill="url(#${g})"/>`}<g transform="translate(10 12) scale(.9)">${window.KK_ART_G?KK_ART_G(a):''}</g></svg>`};
window.KK_FACE=c=>isArt(c)?artFace(c):face(c);
window.KK_FACES={N,K,parse,code,PRE,isF,isArt,ART,HC,SKIN,EC,EYE:EC,BG,SH,SHAPES,
  of:(av,seed)=>isF(av)||isArt(av)?av:PRE[hash(seed||av||'k')%PRE.length],
  rand:()=>{const o=Object.fromEntries(K.map(k=>[k,Math.floor(Math.random()*N[k])]));const fem=Math.random()<.5;
    o.hair=fem?[11,12,13,14,15,16,17,7][Math.floor(Math.random()*8)]:[1,2,3,4,5,6,8,9,10][Math.floor(Math.random()*9)];
    if(fem){o.beard=0;o.eye=3+(Math.random()<.5|0);o.brow=[0,2][Math.random()*2|0]}else{o.eye=Math.random()*3|0;if(o.brow===2)o.brow=0}
    if(o.hc>=9&&Math.random()<.7)o.hc=Math.random()*6|0;if(o.gl&&Math.random()<.5)o.gl=0;return code(o)}};
window.KK_AV=(av,seed,o)=>{const c=KK_FACES.of(av,seed);return isArt(c)?artFace(c,o):face(c,o)};
})();

/* ---------- the face builder: one sheet, a big preview, a row of topics, then the choices ---------- */
(()=>{
const F=KK_FACES,L=()=>(window.KK&&KK.lang?KK.lang():'de');
const T={de:{fig:'Spielfiguren',t:'Deine Figur',ok:'Fertig',x:'Abbrechen',rnd:'Zufall',pre:'Fertige',shape:'Gesicht',skin:'Haut',hair:'Frisur',hc:'Haarfarbe',beard:'Bart',eye:'Augen',ec:'Augenfarbe',brow:'Brauen',nose:'Nase',mouth:'Mund',gl:'Brille',top:'Oberteil',sh:'Farbe',bg:'Hintergrund',
  shapeN:['Oval','Rund','Kantig','Schmal','V-Form'],hairN:['Glatze','Buzz Cut','Taper Fade','French Crop','Locken + Fade','Seitenscheitel','Slick Back','Mittelscheitel','Fluffy','Afro','Twists','Dutt','Lang glatt','Lang gewellt','Lang lockig','Bob','Braids','Kopftuch'],
  beardN:['Rasiert','Stoppeln','Dreitagebart','Schnurrbart','Ziegenbart','Kurzer Bart','Vollbart'],eyeN:['Normal','Groß','Schmal','Wimpern','Wimpern groß'],browN:['Natürlich','Dick','Schmal','Buschig','Mit Cut'],
  noseN:['Klein','Mittel','Breit','Lang','Stupsnase'],mouthN:['Lächeln','Grinsen','Schmunzeln','Neutral','Volle Lippen'],glN:['Keine','Rund','Eckig','Transparent','Sonnenbrille'],topN:['T-Shirt','Hoodie','Hemd','Rollkragen'],
  ecN:['Dunkelbraun','Braun','Haselnuss','Grün','Blau','Grau','Hellblau'],hcN:['Schwarz','Dunkelbraun','Braun','Hellbraun','Dunkelblond','Blond','Rot','Grau','Weiß','Pink','Blau','Lila']},
 tr:{fig:'Oyun karakterleri',t:'Karakterin',ok:'Tamam',x:'Vazgeç',rnd:'Rastgele',pre:'Hazır',shape:'Yüz',skin:'Ten',hair:'Saç',hc:'Saç rengi',beard:'Sakal',eye:'Gözler',ec:'Göz rengi',brow:'Kaşlar',nose:'Burun',mouth:'Ağız',gl:'Gözlük',top:'Üst',sh:'Renk',bg:'Arka plan',
  shapeN:['Oval','Yuvarlak','Köşeli','İnce','V yüz'],hairN:['Kel','Kısa kazıma','Taper fade','French crop','Kıvırcık + fade','Yandan ayrık','Geriye tarama','Ortadan ayrık','Kabarık','Afro','Twist','Topuz','Uzun düz','Uzun dalgalı','Uzun kıvırcık','Küt','Örgü','Başörtüsü'],
  beardN:['Sakalsız','Hafif kirli','Kirli sakal','Bıyık','Keçi sakalı','Kısa sakal','Dolgun sakal'],eyeN:['Normal','Büyük','Çekik','Kirpikli','Büyük kirpikli'],browN:['Doğal','Kalın','İnce','Gür','Kesikli'],
  noseN:['Küçük','Orta','Geniş','Uzun','Kalkık'],mouthN:['Gülümseme','Sırıtma','Yarım gülüş','Nötr','Dolgun dudak'],glN:['Yok','Yuvarlak','Köşeli','Şeffaf','Güneş gözlüğü'],topN:['Tişört','Kapüşonlu','Gömlek','Balıkçı yaka'],
  ecN:['Koyu kahve','Kahverengi','Ela','Yeşil','Mavi','Gri','Açık mavi'],hcN:['Siyah','Koyu kahve','Kahverengi','Açık kahve','Koyu sarı','Sarı','Kızıl','Gri','Beyaz','Pembe','Mavi','Mor']},
 en:{fig:'Game characters',t:'Your character',ok:'Done',x:'Cancel',rnd:'Random',pre:'Ready-made',shape:'Face',skin:'Skin',hair:'Hair',hc:'Hair colour',beard:'Beard',eye:'Eyes',ec:'Eye colour',brow:'Brows',nose:'Nose',mouth:'Mouth',gl:'Glasses',top:'Top',sh:'Colour',bg:'Background',
  shapeN:['Oval','Round','Angular','Narrow','V-shape'],hairN:['Bald','Buzz cut','Taper fade','French crop','Curls + fade','Side part','Slick back','Middle part','Fluffy','Afro','Twists','Bun','Long straight','Long wavy','Long curly','Bob','Braids','Headscarf'],
  beardN:['Shaved','Light stubble','Stubble','Moustache','Goatee','Short beard','Full beard'],eyeN:['Normal','Big','Narrow','Lashes','Big lashes'],browN:['Natural','Thick','Thin','Bushy','With slit'],
  noseN:['Small','Medium','Wide','Long','Button'],mouthN:['Smile','Grin','Smirk','Neutral','Full lips'],glN:['None','Round','Square','Clear','Sunglasses'],topN:['T-shirt','Hoodie','Shirt','Turtleneck'],
  ecN:['Dark brown','Brown','Hazel','Green','Blue','Grey','Light blue'],hcN:['Black','Dark brown','Brown','Light brown','Dark blonde','Blonde','Red','Grey','White','Pink','Blue','Purple']}};
const TABS=['pre','fig','shape','skin','hair','hc','beard','eye','ec','brow','nose','mouth','gl','top','sh','bg'];
const GRID=['shape','hair','beard','eye','brow','nose','mouth','gl','top'],VB={eye:'64 84 72 72',brow:'62 76 76 76',nose:'68 100 64 64',mouth:'68 112 64 64',beard:'36 76 128 128',gl:'50 70 100 100',top:'26 92 148 148',shape:'24 30 152 152'};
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
.kfe .gr{display:grid;grid-template-columns:repeat(4,1fr);content-visibility:auto;gap:12px 10px}.kfe .gr button{border:0;background:none;padding:0;color:rgba(235,235,245,.75);font:500 12.5px/1.2 var(--sf,system-ui);display:grid;gap:6px;justify-items:center;min-width:0}
.kfe .gr button i{display:block;width:100%;aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px transparent;transition:box-shadow .15s,transform .15s}.kfe .gr button.on i{box-shadow:0 0 0 3px #1c1c1e,0 0 0 5.5px #fff}.kfe .gr button:active i{transform:scale(.94)}
.kfe .gr button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kfe .gr button.on span{color:#fff}
.kfe .kfsw{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px 8px}.kfe .kfsw button,.kfe .gr button{width:auto;height:auto;min-height:0;min-width:0;margin:0;box-shadow:none;border-radius:0}.kfe .kfsw button{border:0;background:none;padding:0;display:grid;align-content:start;justify-items:center;gap:6px;color:rgba(235,235,245,.75);font:500 12px var(--sf,system-ui)}
.kfe .kfsw button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kfe .kfsw button i{width:50px;height:50px;flex:none;border-radius:50%;display:block;background:var(--k);box-shadow:inset 0 -6px 12px rgba(0,0,0,.25),inset 0 4px 8px rgba(255,255,255,.25)}.kfe .kfsw button.on i{box-shadow:0 0 0 3px #1c1c1e,0 0 0 5.5px #fff,inset 0 -6px 12px rgba(0,0,0,.25)}
@keyframes kfeF{from{opacity:0}}@keyframes kfeU{from{transform:translateY(100%)}}@media (prefers-reduced-motion:reduce){.kfe,.kfe .p{animation:none}}`;
KK_FACES.edit=(cur,done)=>{if(!document.getElementById('kfeCss'))document.head.appendChild(Object.assign(document.createElement('style'),{id:'kfeCss',textContent:css}));
  const t=T[L()]||T.de,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let art=F.isArt(cur)?cur:null,o=F.parse(F.isF(cur)?cur:F.PRE[0]),tab=art?'fig':F.isF(cur)?'hair':'pre';if(F.isF(cur)&&cur[0]==='f')tab='pre';
  const w=document.createElement('div');w.className='kfe';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
  w.innerHTML=`<div class="p"><div class="nb"><button type="button" data-x="1">${esc(t.x)}</button><b>${esc(t.t)}</b><button type="button" class="ok" data-ok="1">${esc(t.ok)}</button></div>
   <div class="pv"><div class="big"></div><button type="button" class="rnd" data-r="1">🎲 ${esc(t.rnd)}</button></div><div class="tb">${TABS.map(k=>`<button type="button" data-t="${k}">${esc(t[k])}</button>`).join('')}</div><div class="bd"></div></div>`;
  document.body.appendChild(w);const $=s=>w.querySelector(s),vib=n=>{try{if(window.KK&&KK.vib&&KK.vib()&&navigator.vibrate)navigator.vibrate(n)}catch(e){}};
  const big=()=>{$('.big').innerHTML=KK_FACE(art||F.code(o));const b=$('.big');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
  const with_=(k,v)=>F.code(Object.assign({},o,{[k]:v}));
  const body=()=>{w.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));const bd=$('.bd'),c=art||F.code(o);let h='';
    if(tab==='fig')h=`<div class="gr">${F.ART.map(p=>`<button type="button" data-c="${p}" class="${p===c?'on':''}"><i>${KK_FACE(p)}</i></button>`).join('')}</div>`;
    else if(tab==='pre')h=`<div class="gr">${F.PRE.map(p=>`<button type="button" data-c="${p}" class="${p===c?'on':''}"><i>${KK_FACE(p)}</i></button>`).join('')}</div>`;
    else if(GRID.includes(tab)){const nm=t[tab+'N'],vb=VB[tab];h=`<div class="gr">${nm.map((n,i)=>`<button type="button" data-k="${tab}" data-v="${i}" class="${o[tab]===i?'on':''}"><i>${KK_FACE(with_(tab,i),vb?{vb}:null)}</i><span>${esc(n)}</span></button>`).join('')}</div>`}
    else{const col={skin:F.SKIN.map(s=>`radial-gradient(circle at 35% 30%,${s[0]},${s[1]} 60%,${s[2]})`),hc:F.HC,ec:F.EC,bg:F.BG.map(b=>`linear-gradient(135deg,${b[1]},${b[0]})`),sh:F.SH}[tab],nm={hc:t.hcN,ec:t.ecN}[tab];
      h=`<div class="kfsw">${col.map((k,i)=>`<button type="button" data-k="${tab}" data-v="${i}" class="${o[tab]===i?'on':''}" aria-label="${esc(nm?nm[i]:t[tab]+' '+(i+1))}"><i style="--k:${k}"></i>${nm?`<span>${esc(nm[i])}</span>`:''}</button>`).join('')}</div>`}
    bd.innerHTML=h};
  const close=ok=>{const p=$('.p');p.style.transition='transform .22s ease-in';p.style.transform='translateY(100%)';w.style.transition='opacity .22s';w.style.opacity='0';setTimeout(()=>w.remove(),220);if(ok&&done)done(art||F.code(o))};
  w.addEventListener('click',e=>{if(e.target===w){close(false);return}const b=e.target.closest('button');if(!b)return;
    if(b.dataset.x)return close(false);if(b.dataset.ok){vib([15,25,15]);return close(true)}
    if(b.dataset.r){art=null;o=F.parse(F.rand());vib(12);big();body();return}
    if(b.dataset.t){tab=b.dataset.t;body();$('.bd').scrollTop=0;b.scrollIntoView({inline:'nearest',block:'nearest',behavior:'smooth'});return}
    if(b.dataset.c){if(F.isArt(b.dataset.c)){art=b.dataset.c}else{art=null;o=F.parse(b.dataset.c)}vib(8);big();body();return}
    if(b.dataset.k){art=null;o[b.dataset.k]=+b.dataset.v;vib(8);big();body()}});
  big();body()};
})();
