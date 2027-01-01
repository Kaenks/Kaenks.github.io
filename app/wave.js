(()=>{
const T={
de:{title:'Gedankenwelle',tag:'Ein Hinweis. Trefft ihr die richtige Stelle?',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',
goalT:'Punkte zum Gewinnen',callT:'Gegner tippen mit',skinT:'Design',sk_blue:'Ozean',sk_pink:'Neonpink',sk_sun:'Sonne',sk_violet:'Galaxie',
howT:'So geht’s',howB:'Einer aus dem Team schaut aufs Handy und sieht eine geheime Stelle zwischen zwei Gegensätzen, zum Beispiel zwischen „Kalt“ und „Heiß“. Er sagt einen Hinweis, der genau dort hinpasst, zum Beispiel „Lauwarmer Kaffee“. Sein Team dreht den Zeiger dahin, wo es die Stelle vermutet. Je näher ihr dran seid, desto mehr Punkte: 4, 3 oder 2. Ist „Gegner tippen mit“ an, rät das nächste Team links oder rechts und kann 1 Punkt holen.',start:'Spiel starten',errP:'Jedes Team braucht mindestens 2 Spieler.',errS:'Für Solo braucht ihr mindestens 3 Spieler.',
all:'Alle zusammen',st1:'Hinweis',st2:'Zeiger',st3:'Links/Rechts',st4:'Auflösung',
turnW:'{n}, du bist dran!',turnB:'Nimm das Handy. Nur du darfst gleich draufschauen.',turnS:'Nimm das Handy. Triffst du mit deinem Hinweis, bekommst du die Punkte.',iAm:'Ich bin {n}',end:'Spiel beenden',
secretE:'Was passt genau hier hin?',secretB:'Sag laut einen Hinweis für die bunte Stelle.',hideB:'Hinweis gesagt',newCard:'Andere Karte',
guessE:'Wo liegt die Stelle?',guessN:'Zieht den Zeiger. {n} verrät nichts mehr!',lockB:'Fertig, auflösen',lockC:'Fertig',
sideE:'Links oder rechts?',sideN:'Liegt die geheime Stelle links oder rechts vom Zeiger?',left:'Links',right:'Rechts',ptsU:'Punkte',
w0:'Ganz nah an „{x}“',w1:'Eher „{x}“',w2:'Fast die Mitte, etwas mehr „{x}“',wm:'Genau in der Mitte',
bull:'Volltreffer! 🎯',near:'Nah dran!',miss:'Daneben!',ptsFor:'+{p} für {t}',sideOk:'+1 für {t}, richtig getippt',sideNo:'Falsch getippt: {t}',next:'Weiter',last:'Ergebnis ansehen',
overE:'Spielende',won:'{t} gewinnt!',tie:'Unentschieden!',pts:'Punkte',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Aynı Dalga',tag:'Bir ipucu. Doğru yeri bulabilecek misiniz?',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',
goalT:'Kazanma puanı',callT:'Rakip de tahmin etsin',skinT:'Tasarım',sk_blue:'Okyanus',sk_pink:'Neon pembe',sk_sun:'Güneş',sk_violet:'Galaksi',
howT:'Nasıl oynanır?',howB:'Takımdan biri telefona bakar ve iki zıt kavram arasında gizli bir yer görür, örneğin „Soğuk“ ile „Sıcak“ arasında. Tam oraya uyan bir ipucu söyler, örneğin „Ilık kahve“. Takımı ibreyi o yerin olduğunu düşündüğü noktaya çevirir. Ne kadar yakınsanız o kadar çok puan: 4, 3 ya da 2. „Rakip de tahmin etsin“ açıksa sıradaki takım sol mu sağ mı der ve 1 puan alabilir.',start:'Oyunu başlat',errP:'Her takımda en az 2 oyuncu olmalı.',errS:'Solo için en az 3 oyuncu gerekiyor.',
all:'Hep birlikte',st1:'İpucu',st2:'İbre',st3:'Sol/Sağ',st4:'Sonuç',
turnW:'{n}, sıra sende!',turnB:'Telefonu al. Birazdan sadece sen bakacaksın.',turnS:'Telefonu al. İpucun tutarsa puanları sen alırsın.',iAm:'Ben {n}',end:'Oyunu bitir',
secretE:'Tam buraya ne uyar?',secretB:'Renkli yer için yüksek sesle bir ipucu söyle.',hideB:'İpucunu söyledim',newCard:'Başka kart',
guessE:'Gizli yer nerede?',guessN:'İbreyi çekin. {n} artık hiçbir şey söylemez!',lockB:'Tamam, sonucu göster',lockC:'Tamam',
sideE:'Sol mu, sağ mı?',sideN:'Gizli yer ibrenin solunda mı, sağında mı?',left:'Sol',right:'Sağ',ptsU:'puan',
w0:'„{x}“ ucuna çok yakın',w1:'Daha çok „{x}“',w2:'Ortaya yakın, biraz daha „{x}“',wm:'Tam ortada',
bull:'Tam isabet! 🎯',near:'Çok yakın!',miss:'Iska!',ptsFor:'{t}: +{p}',sideOk:'{t}: +1, doğru tahmin',sideNo:'Yanlış tahmin: {t}',next:'Devam',last:'Sonucu gör',
overE:'Oyun bitti',won:'{t} kazandı!',tie:'Berabere!',pts:'puan',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Same Wave',tag:'One clue. Can you hit the right spot?',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',
goalT:'Points to win',callT:'Opponents guess too',skinT:'Design',sk_blue:'Ocean',sk_pink:'Neon pink',sk_sun:'Sun',sk_violet:'Galaxy',
howT:'How to play',howB:'One person on the team looks at the phone and sees a secret spot between two opposites, for example between “Cold” and “Hot”. They say a clue that fits exactly there, for example “Lukewarm coffee”. Their team turns the needle to where they think the spot is. The closer you are, the more points you get: 4, 3 or 2. With “Opponents guess too” on, the next team calls left or right and can win 1 point.',start:'Start game',errP:'Every team needs at least 2 players.',errS:'Solo needs at least 3 players.',
all:'Everyone together',st1:'Clue',st2:'Needle',st3:'Left/Right',st4:'Result',
turnW:'{n}, you’re up!',turnB:'Take the phone. In a moment only you may look.',turnS:'Take the phone. If your clue works, you get the points.',iAm:'I’m {n}',end:'End game',
secretE:'What fits right here?',secretB:'Say a clue for the coloured spot out loud.',hideB:'Clue given',newCard:'Different card',
guessE:'Where is the spot?',guessN:'Drag the needle. {n} can’t say anything now!',lockB:'Done, show result',lockC:'Done',
sideE:'Left or right?',sideN:'Is the secret spot left or right of the needle?',left:'Left',right:'Right',ptsU:'points',
w0:'Very close to “{x}”',w1:'More like “{x}”',w2:'Near the middle, a bit more “{x}”',wm:'Right in the middle',
bull:'Bullseye! 🎯',near:'So close!',miss:'Missed!',ptsFor:'+{p} for {t}',sideOk:'+1 for {t}, good call',sideNo:'Wrong call: {t}',next:'Next',last:'See the result',
overE:'Game over',won:'{t} wins!',tie:'It’s a tie!',pts:'points',settings:'Settings',again:'Play again'}};
const ON=!!(window.KO&&KO.code);
const N=NG({key:'kk_wave',T,def:{players:[],goal:10,tc:2,call:0,skin:'blue',tm:[{n:'',e:'🦁',c:5},{n:'',e:'🐬',c:6},{n:'',e:'🦊',c:4},{n:'',e:'🦄',c:3}],tof:{}},views:['setup','turn','secret','guess','side','reveal','over']});
const {$,esc,S}=N,TM=KK.TEAM;let G=null;
if(S.mode){if(S.mode==='solo')S.tc=0;delete S.mode}
if(![8,10,15,20].includes(S.goal))S.goal=10;if(![0,2,3,4].includes(S.tc))S.tc=2;if(Array.isArray(S.tof)||Object.keys(S.tof).length>80)S.tof={};
if(S.tm.length<4||S.tm.some(x=>!x||!TM.COL[x.c]||!x.e))S.tm=[5,6,4,3].map((c,i)=>({n:'',e:['🦁','🐬','🦊','🦄'][i],c}));

/* ---------- design ---------- */
const SKIN={blue:['#64d2ff','#9fe4ff','#00222c'],pink:['#ff4fa3','#ff9acb','#2b0016'],sun:['#ff9f0a','#ffc15c','#2b1500'],violet:['#a98bff','#cdbcff','#150a33']};
function paintSkin(){const k=SKIN[S.skin]?S.skin:'blue';S.skin=k;['--acc','--acc2','--accInk'].forEach((v,i)=>document.documentElement.style.setProperty(v,SKIN[k][i],'important'))}

/* ---------- teams: everybody has a place, new people go to the smallest team ---------- */
function seats(list){const n=S.tc;if(!n)return list.map(p=>Object.assign(p,{t:0}));const out=list.map(p=>Object.assign(p,{t:S.tof[p.id]}));
  out.forEach(p=>{if(!(p.t>=0&&p.t<n))p.t=-1});out.forEach(p=>{if(p.t<0){p.t=KK.smallest(out.filter(q=>q.t>=0),n);S.tof[p.id]=p.t}});return out}
const setTc=n=>{S.tc=n;const l=API.list();if(n){const c=Array(n).fill(0);l.forEach(p=>c[p.t]++);if(Math.max(...c)-Math.min(...c)>1)l.forEach((p,i)=>S.tof[p.id]=i%n)}$('err').textContent='';N.renderSetup()};
const API={min:3,tc:()=>S.tc,setTc,team:k=>S.tm[k],setTeam:(k,o)=>{Object.assign(S.tm[k],o);N.save()},
  list:()=>seats(S.players.map(n=>({id:n,n}))),move:(id,k)=>{S.tof[id]=k;N.save()},
  shuffle:()=>{const l=N.shuffle(API.list());if(S.tc)l.forEach((p,i)=>S.tof[p.id]=i%S.tc);if(!ON)S.players=l.map(p=>p.n);N.save();N.tone(660,.08,.06);N.tone(880,.08,.06,'sine',.07)}};
if(!ON)Object.assign(API,{add:names=>{let m='';for(const v of names){if(S.players.some(n=>n.toLowerCase()===v.toLowerCase())){m=`„${v}“ ${N.t('dup')}`;continue}if(S.players.length>=16){m={de:'Maximal 16 Spieler',tr:'En fazla 16 oyuncu',en:'16 players at most'}[N.L];break}S.players.push(v)}$('err').textContent='';seats(S.players.map(n=>({id:n,n})));N.save();return m},
  del:id=>{S.players=S.players.filter(n=>n!==id);delete S.tof[id];N.save()},clear:()=>{S.players=[];S.tof={};N.save()}});
let TE=null;
const rs=N.renderSetup;N.renderSetup=()=>{rs();paintSkin();$('call').checked=!!S.call;$('callG').classList.toggle('hide',!S.tc);if(TE)TE.draw()};
$('call').onchange=e=>{S.call=e.target.checked?1:0;N.save()};
const steps=(el,c)=>{const l=c?['st1','st2','st3','st4']:['st1','st2','st4'],n=+el.dataset.step;el.innerHTML=l.map((k,i)=>`<span class="${i+1===n?'on':i+1<n?'dn':''}">${esc(N.t(k))}</span>`).join('')};
const paintSteps=c=>document.querySelectorAll('.stp').forEach(e=>steps(e,c));
/* where a value lies, in words */
const where=(v,c)=>{const d=Math.abs(v-.5);if(d<.035)return N.t('wm');return N.t(d>.38?'w0':d>.13?'w1':'w2',{x:c[v<.5?0:1]})};
const tag=(id,x)=>{const e=$(id);e.textContent=x?`${x.e} ${TM.name(x)}`:'👥 '+N.t('all');const s=e.closest('.stage');s.style.setProperty('--c',x?TM.col(x.c):'var(--acc)')};
const bars=(id,l)=>{const e=$(id);e.className='pt7'+(l.length>2?' many':'');e.innerHTML=l.map(x=>`<span class="${x.on?'on':''}" style="--c:${TM.col(x.t.c)}"><i>${x.t.e}</i><i class="l">${esc(TM.name(x.t))}</i><b>${x.v}</b></span>`).join('')};
const solos=(id,l)=>{const e=$(id);e.className='pt7 solo';e.innerHTML=l.map(x=>`<span class="${x.on?'on':''}" style="--c:${KK.faceCol?KK.faceCol(x.n):'#8a7dff'}"><i>${esc(x.n)}</i><b>${x.v}</b></span>`).join('')};
const teamList=(s,tm,names)=>s.map((v,t)=>[v,t]).sort((a,b)=>b[0]-a[0]).map(([v,t],i,a)=>`<li><span class="r">${a.findIndex(x=>x[0]===v)+1}</span><span class="nm" style="color:color-mix(in srgb,${TM.col(tm[t].c)} 75%,#fff)">${tm[t].e} ${esc(TM.name(tm[t]))}<small style="display:block;color:var(--mut);font-weight:600;font-size:12px;overflow:hidden;text-overflow:ellipsis">${names[t].map(esc).join(', ')}</small></span><b>${v}</b></li>`).join('');

/* ---------- cards ---------- */
const CARDS=()=>WAVE[N.L].trim().split('\n').map(l=>l.split('|'));
const pickCard=()=>{const c=CARDS();return c[N.draw('kk_wave_u',c.length)]};

/* ---------- dial ---------- */
const PX=150,PY=155,R=136;
const pt=(v,r)=>{const a=Math.PI*(1-v);return [+(PX+r*Math.cos(a)).toFixed(2),+(PY-r*Math.sin(a)).toFixed(2)]};
const wedge=(v0,v1,r)=>{v0=Math.max(0,v0);v1=Math.min(1,v1);const [x0,y0]=pt(v0,r),[x1,y1]=pt(v1,r);return `M${PX} ${PY}L${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}Z`};
const BANDS=[[.13,2,'#ffb020'],[.08,3,'#ff2d8f'],[.03,4,'#c6ff3d']];
let DC=0;
function dial(host,o){const u='w'+(++DC);const t=o.target;
  let bands='';if(t!=null)BANDS.forEach(([w,p,c])=>{bands+=`<path d="${wedge(t-w,t+w,R-6)}" fill="${c}" opacity="${p===4?1:.92}"/>`;});
  if(t!=null)BANDS.forEach(([w,p])=>{const inner=p===4?0:BANDS.find(b=>b[1]===p+1)[0];const v=p===4?t:t+(w+inner)/2;[v,p===4?null:t-(w+inner)/2].forEach(x=>{if(x==null||x<0||x>1)return;const [lx,ly]=pt(x,R-26);bands+=`<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="${p===4?15:13}" fill="#15101c">${p}</text>`})});
  let ticks='';for(let i=0;i<=20;i++){const [a,b]=pt(i/20,R+4),[c,d]=pt(i/20,R+(i%5?10:14));ticks+=`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="rgba(255,255,255,${i%5?.25:.5})" stroke-width="${i%5?1.2:2}"/>`}
  host.innerHTML=`<svg class="dial${o.open?' open':''}" viewBox="0 0 300 175" role="img" aria-hidden="true">
   <defs><radialGradient id="f${u}" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#2a2140"/><stop offset=".8" stop-color="#140f22"/><stop offset="1" stop-color="#0b0814"/></radialGradient>
   <linearGradient id="l${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--acc) 38%,#1d1730)"/><stop offset=".55" stop-color="#1d1730"/><stop offset="1" stop-color="#120d20"/></linearGradient>
   <linearGradient id="r${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a7dff"/><stop offset=".5" stop-color="#22d3ff"/><stop offset="1" stop-color="#ffb020"/></linearGradient>
   <clipPath id="c${u}"><rect x="-10" y="-10" width="320" height="${PY+2+10}"/></clipPath>
   <filter id="g${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>
   <path d="M${PX-R-8} ${PY}A${R+8} ${R+8} 0 0 1 ${PX+R+8} ${PY}" fill="none" stroke="url(#r${u})" stroke-width="5" filter="url(#g${u})" opacity=".8"/>
   <path d="M${PX-R} ${PY}A${R} ${R} 0 0 1 ${PX+R} ${PY}Z" fill="url(#f${u})" stroke="rgba(255,255,255,.18)" stroke-width="1.5"/>
   <g clip-path="url(#c${u})">${bands}
    <g class="lid"><path d="M${PX-R-2} ${PY}A${R+2} ${R+2} 0 0 1 ${PX+R+2} ${PY}Z" fill="url(#l${u})" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/>
     <path d="M${PX-R+16} ${PY-14}A${R-18} ${R-18} 0 0 1 ${PX+R-16} ${PY-14}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="2"/>
     <text x="${PX}" y="${PY-58}" text-anchor="middle" font-size="30">🤫</text></g></g>
   ${ticks}
   <g class="needle"${o.needle==null?' style="display:none"':''} transform="rotate(${((o.needle??.5)-.5)*180} ${PX} ${PY})">
    <line x1="${PX}" y1="${PY}" x2="${PX}" y2="${PY-R+4}" stroke="#ff3b3b" stroke-width="5" stroke-linecap="round" filter="url(#g${u})" opacity=".7"/>
    <line x1="${PX}" y1="${PY}" x2="${PX}" y2="${PY-R+4}" stroke="#ff5a5a" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="${PX}" cy="${PY-R+12}" r="6" fill="#ff5a5a" stroke="#fff" stroke-width="2"/></g>
   <circle cx="${PX}" cy="${PY}" r="13" fill="#2a2140" stroke="rgba(255,255,255,.4)" stroke-width="2"/><circle cx="${PX}" cy="${PY}" r="5" fill="#fff"/>
  </svg>`;
  return host.querySelector('svg')}
function setNeedle(svg,v){svg.querySelector('.needle').setAttribute('transform',`rotate(${(v-.5)*180} ${PX} ${PY})`)}
function draggable(svg,onV){const get=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());let a=Math.atan2(PY-q.y,q.x-PX);if(a<0)a=q.x<PX?Math.PI:0;return Math.min(.995,Math.max(.005,1-a/Math.PI))};
  let on=false,last=0;svg.addEventListener('pointerdown',e=>{on=true;svg.classList.add('drag');try{svg.setPointerCapture(e.pointerId)}catch(x){}onV(get(e))});
  svg.addEventListener('pointermove',e=>{if(!on)return;const v=get(e);onV(v);const now=Date.now();if(now-last>45){last=now;N.tone(900+v*600,.02,.025,'square')}});
  const up=()=>{on=false;svg.classList.remove('drag')};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up)}
const ends=(id,c)=>{$(id).innerHTML=`<b><i>←</i><span>${esc(c[0])}</span></b><b><span>${esc(c[1])}</span><i>→</i></b>`};
const score4=(needle,target)=>{const d=Math.abs(needle-target);return d<=.03?4:d<=.08?3:d<=.13?2:0};
/* the cover opens, then the result appears */
let RT=0;
function playReveal(target,needle,c,p,lines,done){clearTimeout(RT);const svg=dial($('dw4'),{target,open:false,needle});ends('en4',c);$('rPts').textContent='';$('rPts').className='pts';$('rN').textContent='';N.show('reveal');N.noise(.3,.3);
  requestAnimationFrame(()=>requestAnimationFrame(()=>svg.classList.add('open')));
  RT=setTimeout(()=>{if(N.VIEW!=='reveal')return;const el=$('rPts');el.textContent=N.t(p===4?'bull':p?'near':'miss');el.className='pts pop'+(p?'':' zero');$('rN').textContent=lines.join(' · ');
    if(p===4){N.fanfare();KK.confetti&&KK.confetti()}else if(p){N.tone(660,.15,.1);N.tone(880,.2,.1,'sine',.12)}else N.tone(200,.3,.1,'sawtooth');N.buzz(p?[40,30,40]:80);if(done)done()},950)}

/* ---------- flow ---------- */
function start(){const E=$('err');delete E.dataset.pl;const fail=k=>{E.dataset.pl=1;E.textContent=N.t(k);N.renderSetup();N.show('setup')};
  if(!S.tc){if(S.players.length<3)return fail('errS');E.textContent='';G={solo:true,order:KK.ordered(S.players.slice()),i:0,ps2:Object.fromEntries(S.players.map(n=>[n,0]))};turn();return}
  const l=API.list(),tm=Array.from({length:S.tc},(_,k)=>KK.ordered(l.filter(p=>p.t===k).map(p=>p.n)));if(tm.some(x=>x.length<2))return fail('errP');E.textContent='';
  G={tm,tn:S.tm.slice(0,S.tc).map(x=>Object.assign({},x)),sc:tm.map(()=>0),ps:tm.map(()=>0),team:Math.floor(Math.random()*S.tc),round:0,call:!!S.call};turn()}
const scoreBar=id=>G.solo?solos(id,Object.entries(G.ps2).sort((a,b)=>b[1]-a[1]).map(([n,v])=>({n,v,on:n===G.psy}))):bars(id,G.tn.map((t,i)=>({t,v:G.sc[i],on:i===G.team})));
const newCard=()=>{G.card=pickCard();G.target=.06+Math.random()*.88};
function paintSecret(){dial($('dw1'),{target:G.target,open:true,needle:null});ends('en1',G.card);$('ps1').textContent='🎯 '+where(G.target,G.card)}
function turn(){if(G.solo)G.psy=G.order[G.i%G.order.length];else{const l=G.tm[G.team];G.psy=l[G.ps[G.team]%l.length]}newCard();G.needle=.5;paintSteps(G.call);
  scoreBar('sc1');$('tTeam').classList.toggle('hide',!!G.solo);tag('tTeam',G.solo?null:G.tn[G.team]);$('tWho').textContent=N.t('turnW',{n:G.psy});$('tArt').dataset.n='';$('tArt').innerHTML=KK.face(G.psy);$('tNote').textContent=N.t(G.solo?'turnS':'turnB');
  $('tGo').textContent=N.t('iAm',{n:G.psy});N.show('turn');N.tone(520,.1,.08);N.tone(780,.14,.08,'sine',.1)}
$('tGo').onclick=()=>{if(!G||N.VIEW!=='turn')return;$('secret').style.setProperty('--c',G.solo?'var(--acc)':TM.col(G.tn[G.team].c));paintSecret();N.show('secret');N.buzz(30)};
$('sNew').onclick=()=>{newCard();paintSecret();N.tone(600,.06,.05)};
$('sHide').onclick=()=>{if(!G||N.VIEW!=='secret')return;tag('gE',G.solo?null:G.tn[G.team]);$('gN').textContent=N.t('guessN',{n:G.psy});$('gDone').textContent=N.t(G.call?'lockC':'lockB');
  const svg=dial($('dw2'),{target:null,needle:G.needle}),say=()=>$('ps2').textContent=where(G.needle,G.card);draggable(svg,v=>{G.needle=v;setNeedle(svg,v);say()});ends('en2',G.card);say();
  /* wipe the secret, so nobody can look back at it */$('dw1').innerHTML='';N.show('guess');N.noise(.2,.25)};
$('gDone').onclick=()=>{if(!G||N.VIEW!=='guess')return;if(!G.call){reveal(null);return}tag('sE',G.tn[(G.team+1)%G.tn.length]);
  dial($('dw3'),{target:null,needle:G.needle});ends('en3',G.card);N.show('side');N.tone(440,.1,.08)};
function reveal(side){const p=score4(G.needle,G.target),lines=[];
  if(G.solo){G.ps2[G.psy]+=p;G.i++;if(p)lines.push(N.t('ptsFor',{p,t:G.psy}))}
  else{const t=G.team,o=(t+1)%G.tn.length;G.sc[t]+=p;G.ps[t]++;G.round++;if(p)lines.push(N.t('ptsFor',{p,t:TM.name(G.tn[t])}));
    if(side&&p<4){const ok=side==='L'?G.target<G.needle:G.target>G.needle;if(ok)G.sc[o]++;lines.push(N.t(ok?'sideOk':'sideNo',{t:TM.name(G.tn[o])}))}}
  G.done=won();$('reveal').style.setProperty('--c',G.solo?'var(--acc)':TM.col(G.tn[G.team].c));scoreBar('sc4');$('rNext').textContent=N.t(G.done?'last':'next');$('rNext').disabled=true;playReveal(G.target,G.needle,G.card,p,lines,()=>$('rNext').disabled=false)}
/* the game ends when everybody has had the same number of turns and one is ahead */
function won(){const v=G.solo?Object.values(G.ps2):G.sc,mx=Math.max(...v),k=G.solo?G.i%G.order.length:G.round%G.tn.length;return mx>=S.goal&&!k&&v.filter(x=>x===mx).length===1}
$('sL').onclick=()=>{if(G&&N.VIEW==='side')reveal('L')};$('sR').onclick=()=>{if(G&&N.VIEW==='side')reveal('R')};
$('rNext').onclick=()=>{if(!G||N.VIEW!=='reveal')return;if(G.done){over();return}if(!G.solo)G.team=(G.team+1)%G.tn.length;turn()};
$('tEnd').onclick=()=>{if(G)over()};
function over(){$('oArt').innerHTML=KK_ART('wave','win','art');
  if(G.solo){const list=Object.entries(G.ps2).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]).map(x=>x[0]);KK.record('wave',{players:Object.keys(G.ps2),winners:top});
    $('over').style.setProperty('--c','var(--acc)');$('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{t:top[0]});$('sb').innerHTML=N.board(G.ps2);N.show('over');N.fanfare();return}
  const s=G.sc,mx=Math.max(...s),w=s.map((v,i)=>v===mx?i:-1).filter(i=>i>=0);
  KK.record('wave',{players:G.tm.flat(),winners:w.flatMap(i=>G.tm[i])});
  $('over').style.setProperty('--c',w.length>1?'var(--acc)':TM.col(G.tn[w[0]].c));$('oWin').textContent=w.length>1?N.t('tie'):N.t('won',{t:TM.name(G.tn[w[0]])});
  $('sb').innerHTML=teamList(s,G.tn,G.tm);N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('wave','','art hm');paintSkin();
if(ON)online();else{N.renderSetup();TE=KK.teams(API);N.show('setup')}

/* ================= online: psychic sees the target alone, the team turns the needle live ================= */
function online(){
  const OT={de:{thinks:'{n} überlegt sich einen Hinweis …',thinksB:'Gleich sagt {n} den Hinweis laut. Danach dreht {t} den Zeiger.',youPsy:'Du gibst den Hinweis!',yourTeam:'Euer Team stellt den Zeiger ein – jeder kann ziehen!',watch:'{t} stellt den Zeiger ein …',sideWait:'{t} tippt links oder rechts …',sideYou:'Euer Team tippt: links oder rechts?',errMin:'Jedes Team braucht mindestens 2 Spieler (Solo ab 3).'},
    tr:{thinks:'{n} bir ipucu düşünüyor …',thinksB:'Birazdan {n} ipucunu yüksek sesle söyleyecek. Sonra {t} ibreyi çevirir.',youPsy:'İpucunu sen veriyorsun!',yourTeam:'Takımınız ibreyi ayarlıyor – herkes çekebilir!',watch:'{t} ibreyi ayarlıyor …',sideWait:'{t} sol mu sağ mı tahmin ediyor …',sideYou:'Takımınız tahmin ediyor: sol mu sağ mı?',errMin:'Her takımda en az 2 oyuncu olmalı (Solo 3+).'},
    en:{thinks:'{n} is thinking of a clue …',thinksB:'{n} will say the clue out loud. Then {t} turns the needle.',youPsy:'You give the clue!',yourTeam:'Your team sets the needle – anyone can drag!',watch:'{t} is setting the needle …',sideWait:'{t} is calling left or right …',sideYou:'Your team calls it: left or right?',errMin:'Every team needs at least 2 players (solo 3+).'}};
  const o=(k,x)=>{let v=(OT[N.L]||OT.de)[k]||k;if(x)for(const y in x)v=v.split('{'+y+'}').join(x[y]);return v};
  const C=KO.code;let room=null,st=null,lastPh=null,lastSeq=null,drag=false,svgG=null,lastW=0,revK=null,recK=null,dialK=null;
  const nm=id=>KO.name(room,id),host=()=>KO.isHost(room);
  const wS=KO.mk('div','kowait',$('go')),wT=KO.mk('div','kowait',document.querySelector('#turn .acts')),wG=KO.mk('div','kowait',$('gDone')),wSd=KO.mk('div','kowait',document.querySelector('#side .lr')),wR=KO.mk('div','kowait',$('rNext')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));
  $('toSetup').removeAttribute('data-i');
  const act=fn=>KO.act(C,x=>{if(!x||x.g!=='wave')return;return fn(x)});
  const lobby=KO.boot('wave',r=>{room=r;sync()});$('back').onclick=lobby;
  const card=x=>{const c=(WAVE[N.L]||WAVE.de).trim().split('\n').map(l=>l.split('|'));return c[x.card]||c[0]};
  function pickC(x){const n=WAVE.de.trim().split('\n').length;let u=(x.used||[]).slice();let pool=[...Array(n).keys()].filter(i=>!u.includes(i));if(!pool.length){u=[];pool=[...Array(n).keys()]}const i=pool[Math.floor(Math.random()*pool.length)];u.push(i);x.used=u;x.card=i;x.target=.06+Math.random()*.88}
  /* teams bring their name, colour and icon along; rooms from an older version have none */
  const DT=[{n:'',e:'🦁',c:5},{n:'',e:'🐬',c:6}],tn=(x,i)=>(x.tn||DT)[i]||DT[i%2],nt=x=>(x.team+1)%x.tm.length,tName=(x,i)=>TM.name(tn(x,i)),hue=x=>x.solo?'var(--acc)':TM.col(tn(x,x.team).c);
  const guessers=x=>x.solo?x.order.filter(id=>id!==x.psy):x.tm[x.team].filter(id=>id!==x.psy);
  const callers=x=>x.solo?[]:x.tm[nt(x)];
  function turnX(x){if(x.solo){for(let k=0;k<x.order.length&&!room.players[x.order[x.i%x.order.length]];k++)x.i++;x.psy=x.order[x.i%x.order.length]}else{let list=x.tm[x.team].filter(id=>room.players[id]);if(!list.length)list=x.tm[x.team];x.psy=list[x.ps[x.team]%list.length]}pickC(x);x.needle=.5;x.side=null;x.res=null;x.phase='secret';x.seq=(x.seq||0)+1;return x}
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||(!host()&&g.dataset.k!=='skin'))return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();if(g.dataset.k==='skin'){paintSetup();return}KO.setMeta(C,{cfg:{mode:S.tc?'teams':'solo',goal:S.goal}});paintSetup()});
  $('plG').classList.remove('hide');
  API.setTc=n=>{setTc(n);KO.setMeta(C,{cfg:{mode:S.tc?'teams':'solo',goal:S.goal}})};API.list=()=>room?seats(KO.players(room).filter(p=>p.on).map(p=>({id:p.id,n:p.name}))):[];
  N.renderSetup=()=>{if(room)paintSetup()};TE=KK.teams(API);
  function newGame(){const l=API.list(),solo=!S.tc,ids=KK.ordered(l.map(p=>p.id)),tm=Array.from({length:S.tc},(_,k)=>l.filter(p=>p.t===k).map(p=>p.id));if(solo?ids.length<3:tm.some(t=>t.length<2)){$('err').textContent=o('errMin');return}$('err').textContent='';
    const x={g:'wave',solo,goal:S.goal,call:!solo&&!!S.call,round:0,sc:solo?[0,0]:tm.map(()=>0),ps:solo?[0,0]:tm.map(()=>0),team:solo?0:Math.floor(Math.random()*S.tc),used:KO.used('wave',[])};if(solo){x.order=ids;x.i=0;x.ps2={};ids.forEach(id=>x.ps2[id]=0)}else{x.tm=tm;x.tn=S.tm.slice(0,S.tc).map(t=>({n:String(t.n||'').slice(0,18),e:t.e,c:t.c}))}
    KO.setSt(C,turnX(x))}
  $('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
  $('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.toLobby(C)};
  $('tEnd').onclick=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};
  /* the host can move on when the people who are needed have lost the connection */
  const mkS=(ref,ok,fn)=>{const b=document.createElement('button');b.type='button';b.className='koskip hide';ref.after(b);b.onclick=()=>{if(host()&&st&&ok(st))act(x=>{if(!ok(x))return;return fn(x)})};return x=>{b.textContent=KO.t('skip',{n:x.phase==='secret'?nm(x.psy):x.phase==='guess'?gName(x):tName(x,nt(x))});b.classList.toggle('hide',!(host()&&ok(x)))}};
  const none=l=>!l.some(id=>KO.online(room,id)),nextT=x=>{if(x.solo)x.i++;else{x.ps[x.team]++;x.round=(x.round||0)+1;x.team=nt(x)}return turnX(x)};
  const skA=mkS(wT,x=>x.phase==='secret'&&none([x.psy]),nextT),skB=mkS(wG,x=>x.phase==='guess'&&none(guessers(x)),nextT),skC=mkS(wSd,x=>x.phase==='side'&&none(callers(x)),x=>score(x,null));
  $('sNew').onclick=()=>{if(st&&st.psy===KO.uid)act(x=>{if(x.phase!=='secret'||x.psy!==KO.uid)return;pickC(x);x.seq++;return x})};
  $('sHide').onclick=()=>{if(st&&st.psy===KO.uid)act(x=>{if(x.phase!=='secret')return;x.phase='guess';x.needle=.5;x.seq++;return x})};
  $('gDone').onclick=()=>{if(!st||!guessers(st).includes(KO.uid))return;const v=st._local!=null?st._local:st.needle;act(x=>{if(x.phase!=='guess')return;x.needle=v;if(x.solo||x.call===false)return score(x,null);x.phase='side';x.seq++;return x})};
  const side=v=>{if(!st||!callers(st).includes(KO.uid))return;act(x=>{if(x.phase!=='side')return;return score(x,v)})};
  $('sL').onclick=()=>side('L');$('sR').onclick=()=>side('R');
  function score(x,sd){const t=x.team,p=score4(x.needle,x.target);const ok=sd==='L'?x.target<x.needle:sd==='R'?x.target>x.needle:false;const sp=!x.solo&&p<4&&ok?1:0;
    if(x.solo){x.ps2[x.psy]=(x.ps2[x.psy]||0)+p;x.i++}else{x.sc[t]+=p;x.sc[nt(x)]+=sp;x.ps[t]++;x.round=(x.round||0)+1}x.res={p,sp};x.side=sd;x.phase='reveal';x.seq++;return x}
  $('rNext').onclick=()=>{if(!st||!(host()||st.psy===KO.uid))return;act(x=>{if(x.phase!=='reveal')return;
    if(x.solo){const v=Object.values(x.ps2),mx=Math.max(...v);if(mx>=x.goal&&v.filter(y=>y===mx).length===1&&x.i%x.order.length===0){x.phase='over';x.seq++;return x}return turnX(x)}
    const mx=Math.max(...x.sc);if(mx>=x.goal&&(x.round||0)%x.tm.length===0&&x.sc.filter(y=>y===mx).length===1){x.phase='over';x.seq++;return x}x.team=nt(x);return turnX(x)})};
  function bar(id){const x=st;if(x.solo)solos(id,Object.entries(x.ps2).sort((a,b)=>b[1]-a[1]).map(([i,v])=>({n:nm(i),v,on:i===x.psy})));else bars(id,x.tm.map((_,i)=>({t:tn(x,i),v:x.sc[i]||0,on:i===x.team})))}
  function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{mode:S.tc?'teams':'solo',goal:S.goal});if(!h&&c)S.goal=+c.goal||S.goal;paintSkin();N.applyLang();
    const ps=KO.players(room).filter(p=>p.on);$('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    $('q7t').classList.toggle('hide',!h);$('callG').classList.toggle('hide',!h||!S.tc);$('call').checked=!!S.call;if(h)TE.draw();
    document.querySelectorAll('#setup .seg[data-k] button').forEach(b=>{const g=b.parentNode.dataset.k;b.disabled=!h&&g!=='skin';b.classList.toggle('on',String(S[g])===b.dataset.v)});$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});N.show('setup')}
  const gName=x=>x.solo?N.t('all'):tName(x,x.team);
  function render(){const x=st,me=KO.uid,psy=x.psy===me,c=card(x);paintSteps(!x.solo&&x.call!==false);
    $('tEnd').classList.toggle('hide',!host());skA(x);skB(x);if(!x.solo)skC(x);
    if(x.phase==='secret'){if(psy){bar('sc1');const k=x.seq+':'+x.card;if(dialK!==k){dialK=k;dial($('dw1'),{target:x.target,open:true,needle:null});ends('en1',c);$('ps1').textContent='🎯 '+where(x.target,c);$('secret').style.setProperty('--c',hue(x))}N.show('secret');if(lastPh!=='secret')N.buzz(30)}
      else{bar('sc1');$('tTeam').classList.toggle('hide',!!x.solo);tag('tTeam',x.solo?null:tn(x,x.team));$('tWho').textContent=o('thinks',{n:nm(x.psy)});$('tArt').innerHTML=KO.avHTML(room,Object.assign({id:x.psy},room.players[x.psy]));
        $('tNote').textContent=o('thinksB',{n:nm(x.psy),t:gName(x)});$('tGo').classList.add('hide');wT.textContent='';N.show('turn')}
      KO.turnPing(psy);return}
    if(x.phase==='guess'){const can=guessers(x).includes(me);tag('gE',x.solo?null:tn(x,x.team));$('gDone').textContent=N.t(!x.solo&&x.call!==false?'lockC':'lockB');$('gN').textContent=N.t('guessN',{n:nm(x.psy)});
      if(lastPh!=='guess'||!svgG||!svgG.isConnected){svgG=dial($('dw2'),{target:null,needle:x.needle});ends('en2',c);x._local=null;
        if(can)draggable(svgG,v=>{drag=true;st._local=v;setNeedle(svgG,v);$('ps2').textContent=where(v,c);const now=Date.now();if(now-lastW>110){lastW=now;KO.db().then(d=>d.set('rooms/'+C+'/st/needle',v)).catch(()=>{})}clearTimeout(render._d);render._d=setTimeout(()=>{drag=false;KO.db().then(d=>d.set('rooms/'+C+'/st/needle',st._local))},400)});
        if(lastPh!=='guess')N.noise(.2,.25)}
      else if(!drag)setNeedle(svgG,x.needle);if(!drag)$('ps2').textContent=where(x.needle,c);
      svgG.style.pointerEvents=can?'':'none';$('gDone').classList.toggle('hide',!can);wG.textContent=can?o('yourTeam'):psy?'':o('watch',{t:gName(x)});N.show('guess');KO.turnPing(can);return}
    if(x.phase==='side'){const can=callers(x).includes(me);tag('sE',tn(x,nt(x)));
      if(lastPh!=='side'){dial($('dw3'),{target:null,needle:x.needle});ends('en3',c);N.tone(440,.1,.08)}
      $('sL').disabled=$('sR').disabled=!can;wSd.textContent=can?o('sideYou'):o('sideWait',{t:tName(x,nt(x))});N.show('side');KO.turnPing(can);return}
    if(x.phase==='reveal'){if(revK!==x.seq){revK=x.seq;bar('sc4');$('reveal').style.setProperty('--c',hue(x));$('rNext').textContent=N.t('next');const r=x.res||{p:0,sp:0},ls=[];if(r.p)ls.push(N.t('ptsFor',{p:r.p,t:x.solo?nm(x.psy):tName(x,x.team)}));
        if(!x.solo&&x.side&&r.p<4)ls.push(N.t(r.sp?'sideOk':'sideNo',{t:tName(x,nt(x))}));playReveal(x.target,x.needle,c,r.p,ls)}
      const can=host()||psy;$('rNext').classList.toggle('hide',!can);wR.textContent=can?'':KO.t('wait',{n:nm(x.psy)});N.show('reveal');return}
    if(x.phase==='over'){let top,players,winners;if(x.solo){const list=Object.entries(x.ps2).sort((a,b)=>b[1]-a[1]);top=list.filter(y=>y[1]===list[0][1]).map(y=>nm(y[0]));$('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{t:top[0]});
        const sc={};list.forEach(([i,v])=>sc[nm(i)]=v);$('sb').innerHTML=N.board(sc);players=Object.keys(sc);winners=top}
      else{const s=x.sc,mx=Math.max(...s),w=s.map((v,i)=>v===mx?i:-1).filter(i=>i>=0),ns=x.tm.map(t=>t.map(nm));$('oWin').textContent=w.length>1?N.t('tie'):N.t('won',{t:tName(x,w[0])});
        $('over').style.setProperty('--c',w.length>1?'var(--acc)':TM.col(tn(x,w[0]).c));$('sb').innerHTML=teamList(s,x.tm.map((_,i)=>tn(x,i)),ns);players=ns.flat();winners=w.flatMap(i=>ns[i])}
      if(recK!==x.seq){recK=x.seq;KK.record('wave',{players,winners});N.fanfare()}
      $('oArt').innerHTML=KK_ART('wave','win','art');$('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});N.show('over')}}
  function sync(){const prev=st;st=room.st&&room.st.g==='wave'?room.st:null;if(st&&prev&&prev._local!=null&&st.phase==='guess'&&drag)st._local=prev._local;if(!st){lastPh=null;dialK=null;paintSetup();return}render();lastPh=st.phase;lastSeq=st.seq}
}
})();
