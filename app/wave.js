(()=>{
const T={
de:{title:'Gedankenwelle',tag:'Ein Hinweis, ein Zeiger, zwei Teams: Wer ist auf einer Wellenlänge?',playersT:'SPIELER (AB 4)',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',teamsT:'TEAMS',tA:'Team Pink',tB:'Team Cyan',shuf:'Teams mischen 🔀',modeT:'Spielmodus',mTeams:'👥 Teams',mSolo:'👤 Solo',soloT:'Jeder für sich',soloB:'Reihum gibt jeder einen Hinweis, alle anderen stellen zusammen den Zeiger ein. Die Punkte bekommt, wer den Hinweis gegeben hat.',errS:'Für Solo braucht ihr mindestens 3 Spieler.',soloGuess:'ALLE AUSSER {n}: STELLT DEN ZEIGER EIN',clueBy:'Hinweis von',optT:'EINSTELLUNGEN',goalT:'Gewonnen hat, wer zuerst so viele Punkte hat',
howT:'So geht’s',howB:'Auf dem Rad liegt ein geheimes Ziel zwischen zwei Gegensätzen, z. B. „Kalt“ und „Heiß“. Nur einer aus dem Team sieht, wo es liegt, und sagt einen Hinweis, z. B. „Lauwarmer Kaffee“. Sein Team dreht den Zeiger dahin, wo es das Ziel vermutet. Das andere Team tippt: Liegt das Ziel links oder rechts davon? Volltreffer gibt 4 Punkte, knapp daneben 3 oder 2. Richtig getippt bringt dem anderen Team 1 Punkt.',start:'Spiel starten',errP:'Ihr braucht mindestens 4 Spieler.',
turnTeam:'{t} ist dran',turnB:'Nur du schaust jetzt aufs Handy. Die anderen schauen weg!',iAm:'Ich bin {n} – zeigen',end:'Spiel beenden',
secretE:'NUR FÜR DEINE AUGEN 🤫',secretB:'Überleg dir einen Hinweis, der genau zu dieser Stelle passt, und sag ihn laut. Dann verdecken und das Handy deinem Team geben.',hideB:'Hinweis gesagt – verdecken',newCard:'Andere Karte',
guessE:'{t}: STELLT DEN ZEIGER EIN',guessN:'Zieht den Zeiger dahin, wo ihr das Ziel vermutet. {n} darf nichts mehr verraten!',lockB:'Zeiger festlegen 🔒',
sideE:'{t}: LINKS ODER RECHTS?',sideN:'Liegt das Ziel links oder rechts vom Zeiger? Richtig getippt gibt einen Punkt.',left:'Links',right:'Rechts',
bull:'Volltreffer! 🎯',near:'Knapp dran!',miss:'Daneben!',ptsFor:'+{p} für {t}',sideOk:'+1 für {t} – richtig getippt!',sideNo:'{t} hat falsch getippt.',next:'Weiter',
overE:'Spielende',won:'{t} gewinnt!',tie:'Unentschieden!',pts:'Punkte',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Aynı Dalga',tag:'Bir ipucu, bir ibre, iki takım: Kim aynı dalga boyunda?',playersT:'OYUNCULAR (EN AZ 4)',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',teamsT:'TAKIMLAR',tA:'Pembe Takım',tB:'Mavi Takım',shuf:'Takımları karıştır 🔀',modeT:'Oyun modu',mTeams:'👥 Takımlar',mSolo:'👤 Solo',soloT:'Herkes kendi için',soloB:'Sırayla herkes ipucu verir, diğerleri birlikte ibreyi ayarlar. Puanı ipucunu veren alır.',errS:'Solo için en az 3 oyuncu gerekiyor.',soloGuess:'{n} HARİÇ HERKES: İBREYİ AYARLAYIN',clueBy:'İpucu veren',optT:'AYARLAR',goalT:'Bu puana ilk ulaşan kazanır',
howT:'Nasıl oynanır?',howB:'Çarkta iki zıt kavram arasında gizli bir hedef var, mesela „Soğuk“ ve „Sıcak“. Takımdan sadece biri hedefin yerini görür ve bir ipucu söyler, mesela „Ilık kahve“. Takımı ibreyi hedefin olduğunu düşündüğü yere çevirir. Diğer takım tahmin eder: Hedef ibrenin solunda mı sağında mı? Tam isabet 4 puan, yakın 3 ya da 2 puan. Doğru tahmin diğer takıma 1 puan getirir.',start:'Oyunu başlat',errP:'En az 4 oyuncu gerekiyor.',
turnTeam:'Sıra {t} takımında',turnB:'Şimdi telefona sadece sen bakıyorsun. Diğerleri başka yere baksın!',iAm:'Ben {n} – göster',end:'Oyunu bitir',
secretE:'SADECE SENİN İÇİN 🤫',secretB:'Tam bu noktaya uyan bir ipucu düşün ve yüksek sesle söyle. Sonra gizle ve telefonu takımına ver.',hideB:'İpucunu söyledim – gizle',newCard:'Başka kart',
guessE:'{t}: İBREYİ AYARLAYIN',guessN:'İbreyi hedefin olduğunu düşündüğünüz yere çekin. {n} artık bir şey söyleyemez!',lockB:'İbreyi sabitle 🔒',
sideE:'{t}: SOL MU SAĞ MI?',sideN:'Hedef ibrenin solunda mı sağında mı? Doğru tahmin bir puan getirir.',left:'Sol',right:'Sağ',
bull:'Tam isabet! 🎯',near:'Çok yakın!',miss:'Iska!',ptsFor:'{t} için +{p}',sideOk:'{t} için +1 – doğru tahmin!',sideNo:'{t} yanlış tahmin etti.',next:'Devam',
overE:'Oyun bitti',won:'{t} kazandı!',tie:'Berabere!',pts:'puan',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Same Wave',tag:'One clue, one needle, two teams: who’s on the same wavelength?',playersT:'PLAYERS (4+)',ph:'Enter a name…',add:'Add',dup:'already exists.',teamsT:'TEAMS',tA:'Team Pink',tB:'Team Cyan',shuf:'Shuffle teams 🔀',modeT:'Game mode',mTeams:'👥 Teams',mSolo:'👤 Solo',soloT:'Every player for themselves',soloB:'Everyone takes turns giving a clue, all the others set the needle together. The clue-giver gets the points.',errS:'Solo needs at least 3 players.',soloGuess:'EVERYONE EXCEPT {n}: SET THE NEEDLE',clueBy:'Clue by',optT:'SETTINGS',goalT:'First team to reach this many points wins',
howT:'How to play',howB:'The dial hides a secret target between two opposites, like “Cold” and “Hot”. Only one person on the team sees where it is and gives a clue, like “Lukewarm coffee”. Their team turns the needle to where they think the target is. The other team guesses: is the target left or right of the needle? A bullseye scores 4 points, close scores 3 or 2. A correct left/right call gives the other team 1 point.',start:'Start game',errP:'You need at least 4 players.',
turnTeam:'{t}’s turn',turnB:'Only you look at the phone now. Everyone else, look away!',iAm:'I’m {n} – show me',end:'End game',
secretE:'FOR YOUR EYES ONLY 🤫',secretB:'Think of a clue that fits exactly this spot and say it out loud. Then hide it and hand the phone to your team.',hideB:'Clue given – hide it',newCard:'Different card',
guessE:'{t}: SET THE NEEDLE',guessN:'Drag the needle to where you think the target is. {n} can’t give anything away now!',lockB:'Lock the needle 🔒',
sideE:'{t}: LEFT OR RIGHT?',sideN:'Is the target left or right of the needle? A correct call scores a point.',left:'Left',right:'Right',
bull:'Bullseye! 🎯',near:'So close!',miss:'Missed!',ptsFor:'+{p} for {t}',sideOk:'+1 for {t} – good call!',sideNo:'{t} called it wrong.',next:'Next',
overE:'Game over',won:'{t} wins!',tie:'It’s a tie!',pts:'points',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_wave',T,def:{players:[],goal:10,mode:'teams'},views:['setup','turn','secret','guess','side','reveal','over']});
const {$,esc,S}=N;let G=null;
if(![8,10,15].includes(S.goal))S.goal=10;if(!['teams','solo'].includes(S.mode))S.mode='teams';

/* ---------- teams ---------- */
const teams=()=>{const a=[],b=[];S.players.forEach((n,i)=>(i%2?b:a).push(n));return [a,b]};
const tName=i=>N.t(i?'tB':'tA');
function renderTeams(){const [a,b]=teams();$('tAL').innerHTML=a.map(n=>`<li>${esc(n)}</li>`).join('')||'<li>–</li>';$('tBL').innerHTML=b.map(n=>`<li>${esc(n)}</li>`).join('')||'<li>–</li>'}
const rs=N.renderSetup;N.renderSetup=()=>{rs();renderTeams();$('teamsG').classList.toggle('hide',S.mode==='solo');$('soloG').classList.toggle('hide',S.mode!=='solo')};
$('shuf').onclick=()=>{N.shuffle(S.players);N.save();N.renderSetup();N.tone(660,.08,.06);N.tone(880,.08,.06,'sine',.07)};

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
  host.innerHTML=`<svg class="dial${o.open?' open':''}" viewBox="0 0 300 175" role="img" aria-label="dial">
   <defs><radialGradient id="f${u}" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#2a2140"/><stop offset=".8" stop-color="#140f22"/><stop offset="1" stop-color="#0b0814"/></radialGradient>
   <linearGradient id="l${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3156"/><stop offset=".55" stop-color="#1d1730"/><stop offset="1" stop-color="#120d20"/></linearGradient>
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
const ends=(id,c)=>{$(id).innerHTML=`<b>${esc(c[0])}</b><b>${esc(c[1])}</b>`};
function scoreBar(id){if(G.solo){$(id).innerHTML=Object.entries(G.ps2).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<span class="p${n===G.psy?' on':''}"><i>${esc(n)}</i><b>${v}</b></span>`).join('');$(id).classList.add('solo');return}$(id).classList.remove('solo');const s=G.sc;$(id).innerHTML=`<span class="a${G.team===0?' on':''}"><i>${esc(tName(0))}</i><b>${s[0]}</b></span><span class="b${G.team===1?' on':''}"><i>${esc(tName(1))}</i><b>${s[1]}</b></span>`}

/* ---------- flow ---------- */
function start(){if(S.mode==='solo'){if(S.players.length<3){$('err').textContent=N.t('errS');N.show('setup');return}$('err').textContent='';G={solo:true,order:KK.ordered(S.players.slice()),i:0,ps2:Object.fromEntries(S.players.map(n=>[n,0])),sc:[0,0],team:0};turn();return}
  if(S.players.length<4){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';
  const [a,b]=teams();G={tm:[a,b],sc:[0,0],team:Math.random()<.5?0:1,ps:[0,0],round:0};turn()}
function turn(){if(G.solo){G.psy=G.order[G.i%G.order.length]}else{const t0=G.team,list=G.tm[t0];G.psy=list[G.ps[t0]%list.length]}const t=G.team;G.card=pickCard();G.target=.06+Math.random()*.88;G.needle=.5;
  scoreBar('sc1');$('tTeam').textContent=G.solo?N.t('clueBy'):N.t('turnTeam',{t:tName(t)});$('tWho').textContent=G.psy;$('tWho').className='who '+(G.solo?'b':t?'b':'a');
  $('tGo').textContent=N.t('iAm',{n:G.psy});$('tArt').innerHTML=KK_ART('wave','','art');N.show('turn');N.tone(520,.1,.08);N.tone(780,.14,.08,'sine',.1)}
$('tGo').onclick=()=>{dial($('dw1'),{target:G.target,open:true,needle:null});ends('en1',G.card);N.show('secret');N.buzz(30)};
$('sNew').onclick=()=>{G.card=pickCard();G.target=.06+Math.random()*.88;dial($('dw1'),{target:G.target,open:true,needle:null});ends('en1',G.card);N.tone(600,.06,.05)};
$('sHide').onclick=()=>{const t=G.team;scoreBar('sc2');$('gE').textContent=G.solo?N.t('soloGuess',{n:G.psy}):N.t('guessE',{t:tName(t)});$('gN').textContent=N.t('guessN',{n:G.psy});
  const svg=dial($('dw2'),{target:null,needle:G.needle});draggable(svg,v=>{G.needle=v;setNeedle(svg,v)});ends('en2',G.card);N.show('guess');N.noise(.2,.25)};
$('gDone').onclick=()=>{if(G.solo){reveal(null);return}const o=1-G.team;scoreBar('sc3');$('sE').textContent=N.t('sideE',{t:tName(o)});$('sN').textContent=N.t('sideN');
  dial($('dw3'),{target:null,needle:G.needle});ends('en3',G.card);N.show('side');N.tone(440,.1,.08)};
function reveal(side){const t=G.team,o=1-t,d=Math.abs(G.needle-G.target);const p=d<=.03?4:d<=.08?3:d<=.13?2:0;
  const sideOk=side==='L'?G.target<G.needle:G.target>G.needle;const sp=!G.solo&&p<4&&sideOk?1:0;
  if(G.solo){G.ps2[G.psy]+=p;G.i++}else{G.sc[t]+=p;G.sc[o]+=sp;G.ps[t]++}G.round=(G.round||0)+1;
  scoreBar('sc4');const svg=dial($('dw4'),{target:G.target,open:false,needle:G.needle});ends('en4',G.card);
  $('rPts').textContent='';$('rN').textContent='';N.show('reveal');N.noise(.3,.3);
  requestAnimationFrame(()=>requestAnimationFrame(()=>svg.classList.add('open')));
  setTimeout(()=>{const el=$('rPts');el.textContent=p?`${N.t(p===4?'bull':'near')}`:N.t('miss');el.className='pts pop'+(p?'':' zero');
    const lines=[];if(p)lines.push(N.t('ptsFor',{p,t:G.solo?G.psy:tName(t)}));if(!G.solo&&p<4)lines.push(sp?N.t('sideOk',{t:tName(o)}):N.t('sideNo',{t:tName(o)}));$('rN').textContent=lines.join(' · ');
    if(p===4){N.fanfare();KK.confetti&&KK.confetti()}else if(p){N.tone(660,.15,.1);N.tone(880,.2,.1,'sine',.12)}else N.tone(200,.3,.1,'sawtooth');N.buzz(p?[40,30,40]:80)},950)}
$('sL').onclick=()=>reveal('L');$('sR').onclick=()=>reveal('R');
$('rNext').onclick=()=>{if(G.solo){const v=Object.values(G.ps2),mx=Math.max(...v);if(mx>=S.goal&&v.filter(x=>x===mx).length===1&&G.i%G.order.length===0){over();return}if(mx>=S.goal&&G.i%G.order.length===0&&v.filter(x=>x===mx).length>1){turn();return}turn();return}if(Math.max(...G.sc)>=S.goal&&G.sc[0]!==G.sc[1]){over();return}G.team=1-G.team;turn()};
$('tEnd').onclick=over;
function over(){if(G.solo){const list=Object.entries(G.ps2).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]).map(x=>x[0]);KK.record('wave',{players:Object.keys(G.ps2),winners:top});
    $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{t:top[0]});$('oArt').innerHTML=KK_ART('wave','win','art');$('sb').innerHTML=N.board(G.ps2);N.show('over');N.fanfare();return}
  const s=G.sc,w=s[0]===s[1]?-1:(s[0]>s[1]?0:1);
  KK.record('wave',{players:S.players.slice(),winners:w<0?[...G.tm[0],...G.tm[1]]:G.tm[w].slice()});
  $('oWin').textContent=w<0?N.t('tie'):N.t('won',{t:tName(w)});$('oArt').innerHTML=KK_ART('wave','win','art');
  $('sb').innerHTML=[0,1].sort((x,y)=>s[y]-s[x]).map((t,i)=>`<li><span class="r">${i+1}</span><span class="nm" style="color:var(--t${t?'B':'A'})">${esc(tName(t))}<small style="display:block;color:var(--mut);font-weight:600;font-size:12px">${G.tm[t].map(esc).join(', ')}</small></span><b>${s[t]}</b></li>`).join('');
  N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('wave','','art hm');
N.renderSetup();N.show('setup');
})();
