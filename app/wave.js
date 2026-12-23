(()=>{
const T={
de:{title:'Gedankenwelle',tag:'Ein Hinweis, ein Zeiger, zwei Teams: Wer ist auf einer Wellenlänge?',playersT:'SPIELER (AB 4)',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',teamsT:'TEAMS',tA:'Team Pink',tB:'Team Cyan',shuf:'Teams mischen 🔀',modeT:'Spielmodus',mTeams:'👥 Teams',mSolo:'👤 Solo',soloT:'Jeder für sich',soloB:'Reihum gibt jeder einen Hinweis, alle anderen stellen zusammen den Zeiger ein. Die Punkte bekommt, wer den Hinweis gegeben hat.',errS:'Für Solo braucht ihr mindestens 3 Spieler.',soloGuess:'Alle außer {n}: Stellt den Zeiger ein',clueBy:'Hinweis von',optT:'EINSTELLUNGEN',goalT:'Gewonnen hat, wer zuerst so viele Punkte hat',
howT:'So geht’s',howB:'Auf dem Rad liegt ein geheimes Ziel zwischen zwei Gegensätzen, z. B. „Kalt“ und „Heiß“. Nur einer aus dem Team sieht, wo es liegt, und sagt einen Hinweis, z. B. „Lauwarmer Kaffee“. Sein Team dreht den Zeiger dahin, wo es das Ziel vermutet. Das andere Team tippt: Liegt das Ziel links oder rechts davon? Volltreffer gibt 4 Punkte, knapp daneben 3 oder 2. Richtig getippt bringt dem anderen Team 1 Punkt.',start:'Spiel starten',errP:'Ihr braucht mindestens 4 Spieler.',
turnTeam:'{t} ist dran',turnB:'Nur du schaust jetzt aufs Handy. Die anderen schauen weg!',iAm:'Ich bin {n} – zeigen',end:'Spiel beenden',
secretE:'Nur für deine Augen 🤫',secretB:'Überleg dir einen Hinweis, der genau zu dieser Stelle passt, und sag ihn laut. Dann verdecken und das Handy deinem Team geben.',hideB:'Hinweis gesagt – verdecken',newCard:'Andere Karte',
guessE:'{t}: Stellt den Zeiger ein',guessN:'Zieht den Zeiger dahin, wo ihr das Ziel vermutet. {n} darf nichts mehr verraten!',lockB:'Zeiger festlegen 🔒',
sideE:'{t}: Links oder rechts?',sideN:'Liegt das Ziel links oder rechts vom Zeiger? Richtig getippt gibt einen Punkt.',left:'Links',right:'Rechts',
bull:'Volltreffer! 🎯',near:'Knapp dran!',miss:'Daneben!',ptsFor:'+{p} für {t}',sideOk:'+1 für {t} – richtig getippt!',sideNo:'{t} hat falsch getippt.',next:'Weiter',
overE:'Spielende',won:'{t} gewinnt!',tie:'Unentschieden!',pts:'Punkte',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Aynı Dalga',tag:'Bir ipucu, bir ibre, iki takım: Kim aynı dalga boyunda?',playersT:'OYUNCULAR (EN AZ 4)',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',teamsT:'TAKIMLAR',tA:'Pembe Takım',tB:'Mavi Takım',shuf:'Takımları karıştır 🔀',modeT:'Oyun modu',mTeams:'👥 Takımlar',mSolo:'👤 Solo',soloT:'Herkes kendi için',soloB:'Sırayla herkes ipucu verir, diğerleri birlikte ibreyi ayarlar. Puanı ipucunu veren alır.',errS:'Solo için en az 3 oyuncu gerekiyor.',soloGuess:'{n} hariç herkes: İbreyi ayarlayın',clueBy:'İpucu veren',optT:'AYARLAR',goalT:'Bu puana ilk ulaşan kazanır',
howT:'Nasıl oynanır?',howB:'Çarkta iki zıt kavram arasında gizli bir hedef var, mesela „Soğuk“ ve „Sıcak“. Takımdan sadece biri hedefin yerini görür ve bir ipucu söyler, mesela „Ilık kahve“. Takımı ibreyi hedefin olduğunu düşündüğü yere çevirir. Diğer takım tahmin eder: Hedef ibrenin solunda mı sağında mı? Tam isabet 4 puan, yakın 3 ya da 2 puan. Doğru tahmin diğer takıma 1 puan getirir.',start:'Oyunu başlat',errP:'En az 4 oyuncu gerekiyor.',
turnTeam:'Sıra {t} takımında',turnB:'Şimdi telefona sadece sen bakıyorsun. Diğerleri başka yere baksın!',iAm:'Ben {n} – göster',end:'Oyunu bitir',
secretE:'Sadece senin için 🤫',secretB:'Tam bu noktaya uyan bir ipucu düşün ve yüksek sesle söyle. Sonra gizle ve telefonu takımına ver.',hideB:'İpucunu söyledim – gizle',newCard:'Başka kart',
guessE:'{t}: İbreyi ayarlayın',guessN:'İbreyi hedefin olduğunu düşündüğünüz yere çekin. {n} artık bir şey söyleyemez!',lockB:'İbreyi sabitle 🔒',
sideE:'{t}: SOL MU SAĞ MI?',sideN:'Hedef ibrenin solunda mı sağında mı? Doğru tahmin bir puan getirir.',left:'Sol',right:'Sağ',
bull:'Tam isabet! 🎯',near:'Çok yakın!',miss:'Iska!',ptsFor:'{t} için +{p}',sideOk:'{t} için +1 – doğru tahmin!',sideNo:'{t} yanlış tahmin etti.',next:'Devam',
overE:'Oyun bitti',won:'{t} kazandı!',tie:'Berabere!',pts:'puan',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Same Wave',tag:'One clue, one needle, two teams: who’s on the same wavelength?',playersT:'PLAYERS (4+)',ph:'Enter a name…',add:'Add',dup:'already exists.',teamsT:'TEAMS',tA:'Team Pink',tB:'Team Cyan',shuf:'Shuffle teams 🔀',modeT:'Game mode',mTeams:'👥 Teams',mSolo:'👤 Solo',soloT:'Every player for themselves',soloB:'Everyone takes turns giving a clue, all the others set the needle together. The clue-giver gets the points.',errS:'Solo needs at least 3 players.',soloGuess:'Everyone except {n}: Set the needle',clueBy:'Clue by',optT:'SETTINGS',goalT:'First team to reach this many points wins',
howT:'How to play',howB:'The dial hides a secret target between two opposites, like “Cold” and “Hot”. Only one person on the team sees where it is and gives a clue, like “Lukewarm coffee”. Their team turns the needle to where they think the target is. The other team guesses: is the target left or right of the needle? A bullseye scores 4 points, close scores 3 or 2. A correct left/right call gives the other team 1 point.',start:'Start game',errP:'You need at least 4 players.',
turnTeam:'{t}’s turn',turnB:'Only you look at the phone now. Everyone else, look away!',iAm:'I’m {n} – show me',end:'End game',
secretE:'For your eyes only 🤫',secretB:'Think of a clue that fits exactly this spot and say it out loud. Then hide it and hand the phone to your team.',hideB:'Clue given – hide it',newCard:'Different card',
guessE:'{t}: Set the needle',guessN:'Drag the needle to where you think the target is. {n} can’t give anything away now!',lockB:'Lock the needle 🔒',
sideE:'{t}: Left or right?',sideN:'Is the target left or right of the needle? A correct call scores a point.',left:'Left',right:'Right',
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
if(window.KO&&KO.code)online();else{N.renderSetup();N.show('setup')}

/* ================= online: psychic sees the target alone, the team turns the needle live ================= */
function online(){
  const OT={de:{thinks:'{n} überlegt sich einen Hinweis …',thinksB:'Gleich sagt {n} den Hinweis laut. Danach dreht {t} den Zeiger.',youPsy:'Du gibst den Hinweis!',yourTeam:'Euer Team stellt den Zeiger ein – jeder kann ziehen!',watch:'{t} stellt den Zeiger ein …',sideWait:'{t} tippt links oder rechts …',sideYou:'Euer Team tippt: links oder rechts?',errMin:'Für Teams braucht ihr mindestens 4 Spieler (Solo ab 3).'},
    tr:{thinks:'{n} bir ipucu düşünüyor …',thinksB:'Birazdan {n} ipucunu yüksek sesle söyleyecek. Sonra {t} ibreyi çevirir.',youPsy:'İpucunu sen veriyorsun!',yourTeam:'Takımınız ibreyi ayarlıyor – herkes çekebilir!',watch:'{t} ibreyi ayarlıyor …',sideWait:'{t} sol mu sağ mı tahmin ediyor …',sideYou:'Takımınız tahmin ediyor: sol mu sağ mı?',errMin:'Takımlar için en az 4 oyuncu gerekli (Solo 3+).'},
    en:{thinks:'{n} is thinking of a clue …',thinksB:'{n} will say the clue out loud. Then {t} turns the needle.',youPsy:'You give the clue!',yourTeam:'Your team sets the needle – anyone can drag!',watch:'{t} is setting the needle …',sideWait:'{t} is calling left or right …',sideYou:'Your team calls it: left or right?',errMin:'Teams need at least 4 players (solo 3+).'}};
  const o=(k,x)=>{let v=(OT[N.L]||OT.de)[k]||k;if(x)for(const y in x)v=v.split('{'+y+'}').join(x[y]);return v};
  const C=KO.code;let room=null,st=null,lastPh=null,lastSeq=null,drag=false,svgG=null,lastW=0,revK=null,recK=null,dialK=null;
  const nm=id=>KO.name(room,id),host=()=>KO.isHost(room);
  const wS=KO.mk('div','kowait',$('go')),wT=KO.mk('div','kowait',document.querySelector('#turn .acts')),wG=KO.mk('div','kowait',$('gDone')),wSd=KO.mk('div','kowait',document.querySelector('#side .lr')),wR=KO.mk('div','kowait',$('rNext')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));
  $('toSetup').removeAttribute('data-i');
  const act=fn=>KO.act(C,x=>{if(!x||x.g!=='wave')return;return fn(x)});
  const lobby=KO.boot('wave',r=>{room=r;sync()});$('back').onclick=lobby;
  const card=x=>{const c=(WAVE[N.L]||WAVE.de).trim().split('\n').map(l=>l.split('|'));return c[x.card]||c[0]};
  function pickC(x){const n=WAVE.de.trim().split('\n').length;let u=(x.used||[]).slice();let pool=[...Array(n).keys()].filter(i=>!u.includes(i));if(!pool.length){u=[];pool=[...Array(n).keys()]}const i=pool[Math.floor(Math.random()*pool.length)];u.push(i);x.used=u;x.card=i;x.target=.06+Math.random()*.88}
  const teamOf=(x,id)=>x.solo?-1:x.tm[0].includes(id)?0:x.tm[1].includes(id)?1:-1;
  const guessers=x=>x.solo?x.order.filter(id=>id!==x.psy):x.tm[x.team].filter(id=>id!==x.psy);
  const callers=x=>x.solo?[]:x.tm[1-x.team];
  function turnX(x){if(x.solo){for(let k=0;k<x.order.length&&!room.players[x.order[x.i%x.order.length]];k++)x.i++;x.psy=x.order[x.i%x.order.length]}else{let list=x.tm[x.team].filter(id=>room.players[id]);if(!list.length)list=x.tm[x.team];x.psy=list[x.ps[x.team]%list.length]}pickC(x);x.needle=.5;x.side=null;x.res=null;x.phase='secret';x.seq=(x.seq||0)+1;return x}
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();KO.setMeta(C,{cfg:{mode:S.mode,goal:S.goal}});paintSetup()});
  $('shuf').classList.add('hide');
  function newGame(){const ids=KK.ordered(KO.players(room).filter(p=>p.on).map(p=>p.id));const solo=S.mode==='solo';if(ids.length<(solo?3:4)){$('err').textContent=o('errMin');return}$('err').textContent='';
    const x={g:'wave',solo,goal:S.goal,sc:[0,0],ps:[0,0],team:Math.random()<.5?0:1,used:KO.used('wave',[])};if(solo){x.order=ids;x.i=0;x.ps2={};ids.forEach(id=>x.ps2[id]=0)}else x.tm=[ids.filter((_,i)=>i%2===0),ids.filter((_,i)=>i%2===1)];
    KO.setSt(C,turnX(x))}
  $('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
  $('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
  $('tEnd').onclick=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};
  /* the host can move on when the people who are needed have lost the connection */
  const mkS=(ref,ok,fn)=>{const b=document.createElement('button');b.type='button';b.className='koskip hide';ref.after(b);b.onclick=()=>{if(host()&&st&&ok(st))act(x=>{if(!ok(x))return;return fn(x)})};return x=>{b.textContent=KO.t('skip',{n:x.phase==='secret'?nm(x.psy):x.phase==='guess'?gName(x):tName(1-x.team)});b.classList.toggle('hide',!(host()&&ok(x)))}};
  const none=l=>!l.some(id=>KO.online(room,id)),nextT=x=>{if(x.solo)x.i++;else x.ps[x.team]++;return turnX(x)};
  const skA=mkS(wT,x=>x.phase==='secret'&&none([x.psy]),nextT),skB=mkS(wG,x=>x.phase==='guess'&&none(guessers(x)),nextT),skC=mkS(wSd,x=>x.phase==='side'&&none(callers(x)),x=>score(x,null));
  $('sNew').onclick=()=>{if(st&&st.psy===KO.uid)act(x=>{if(x.phase!=='secret'||x.psy!==KO.uid)return;pickC(x);x.seq++;return x})};
  $('sHide').onclick=()=>{if(st&&st.psy===KO.uid)act(x=>{if(x.phase!=='secret')return;x.phase='guess';x.needle=.5;x.seq++;return x})};
  $('gDone').onclick=()=>{if(!st||!guessers(st).includes(KO.uid))return;const v=st._local!=null?st._local:st.needle;act(x=>{if(x.phase!=='guess')return;x.needle=v;if(x.solo)return score(x,null);x.phase='side';x.seq++;return x})};
  const side=v=>{if(!st||!callers(st).includes(KO.uid))return;act(x=>{if(x.phase!=='side')return;return score(x,v)})};
  $('sL').onclick=()=>side('L');$('sR').onclick=()=>side('R');
  function score(x,sd){const t=x.team,d=Math.abs(x.needle-x.target),p=d<=.03?4:d<=.08?3:d<=.13?2:0;const ok=sd==='L'?x.target<x.needle:sd==='R'?x.target>x.needle:false;const sp=!x.solo&&p<4&&ok?1:0;
    if(x.solo){x.ps2[x.psy]=(x.ps2[x.psy]||0)+p;x.i++}else{x.sc[t]+=p;x.sc[1-t]+=sp;x.ps[t]++}x.res={p,sp};x.side=sd;x.phase='reveal';x.seq++;return x}
  $('rNext').onclick=()=>{if(!st||!(host()||st.psy===KO.uid))return;act(x=>{if(x.phase!=='reveal')return;
    if(x.solo){const v=Object.values(x.ps2),mx=Math.max(...v);if(mx>=x.goal&&v.filter(y=>y===mx).length===1&&x.i%x.order.length===0){x.phase='over';x.seq++;return x}return turnX(x)}
    if(Math.max(...x.sc)>=x.goal&&x.sc[0]!==x.sc[1]){x.phase='over';x.seq++;return x}x.team=1-x.team;return turnX(x)})};
  function bar(id){const x=st;if(x.solo){$(id).innerHTML=Object.entries(x.ps2).sort((a,b)=>b[1]-a[1]).map(([i,v])=>`<span class="p${i===x.psy?' on':''}"><i>${esc(nm(i))}</i><b>${v}</b></span>`).join('');$(id).classList.add('solo');return}
    $(id).classList.remove('solo');$(id).innerHTML=`<span class="a${x.team===0?' on':''}"><i>${esc(tName(0))}</i><b>${x.sc[0]}</b></span><span class="b${x.team===1?' on':''}"><i>${esc(tName(1))}</i><b>${x.sc[1]}</b></span>`}
  function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{mode:S.mode,goal:S.goal});if(!h&&c){S.mode=c.mode||S.mode;S.goal=+c.goal||S.goal}N.applyLang();
    const ps=KO.players(room).filter(p=>p.on);$('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    $('tAL').innerHTML=ps.filter((_,i)=>i%2===0).map(p=>`<li>${esc(p.name)}</li>`).join('')||'<li>–</li>';$('tBL').innerHTML=ps.filter((_,i)=>i%2===1).map(p=>`<li>${esc(p.name)}</li>`).join('')||'<li>–</li>';
    $('teamsG').classList.toggle('hide',S.mode==='solo');$('soloG').classList.toggle('hide',S.mode!=='solo');
    document.querySelectorAll('#setup .seg button').forEach(b=>{b.disabled=!h;const g=b.parentNode.dataset.k;b.classList.toggle('on',String(S[g])===b.dataset.v)});$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});N.show('setup')}
  const gName=x=>x.solo?nm(x.psy):tName(x.team);
  function render(){const x=st,me=KO.uid,psy=x.psy===me,c=card(x);
    $('tEnd').classList.toggle('hide',!host());skA(x);skB(x);if(!x.solo)skC(x);
    if(x.phase==='secret'){if(psy){bar('sc1');const k=x.seq+':'+x.card;if(dialK!==k){dialK=k;dial($('dw1'),{target:x.target,open:true,needle:null});ends('en1',c)}N.show('secret');if(lastPh!=='secret')N.buzz(30)}
      else{bar('sc1');$('tTeam').textContent=x.solo?N.t('clueBy'):N.t('turnTeam',{t:tName(x.team)});$('tWho').textContent=nm(x.psy);$('tWho').className='who '+(x.solo||x.team?'b':'a');
        document.querySelector('#turn .note').textContent=o('thinksB',{n:nm(x.psy),t:gName(x)})+'  „'+c[0]+'“ ↔ „'+c[1]+'“';$('tGo').classList.add('hide');$('tArt').innerHTML=KK_ART('wave','','art');wT.textContent=o('thinks',{n:nm(x.psy)});N.show('turn')}
      KO.turnPing(psy);return}
    if(x.phase==='guess'){const can=guessers(x).includes(me);bar('sc2');$('gE').textContent=x.solo?N.t('soloGuess',{n:nm(x.psy)}):N.t('guessE',{t:tName(x.team)});$('gN').textContent=N.t('guessN',{n:nm(x.psy)});
      if(lastPh!=='guess'||!svgG||!svgG.isConnected){svgG=dial($('dw2'),{target:null,needle:x.needle});ends('en2',c);x._local=null;
        if(can)draggable(svgG,v=>{drag=true;st._local=v;setNeedle(svgG,v);const now=Date.now();if(now-lastW>110){lastW=now;KO.db().then(d=>d.set('rooms/'+C+'/st/needle',v)).catch(()=>{})}clearTimeout(render._d);render._d=setTimeout(()=>{drag=false;KO.db().then(d=>d.set('rooms/'+C+'/st/needle',st._local))},400)});
        if(lastPh!=='guess')N.noise(.2,.25)}
      else if(!drag)setNeedle(svgG,x.needle);
      svgG.style.pointerEvents=can?'':'none';$('gDone').classList.toggle('hide',!can);wG.textContent=can?o('yourTeam'):psy?'':o('watch',{t:gName(x)});N.show('guess');KO.turnPing(can);return}
    if(x.phase==='side'){const can=callers(x).includes(me);bar('sc3');$('sE').textContent=N.t('sideE',{t:tName(1-x.team)});$('sN').textContent=N.t('sideN');
      if(lastPh!=='side'){dial($('dw3'),{target:null,needle:x.needle});ends('en3',c);N.tone(440,.1,.08)}
      $('sL').disabled=$('sR').disabled=!can;wSd.textContent=can?o('sideYou'):o('sideWait',{t:tName(1-x.team)});N.show('side');KO.turnPing(can);return}
    if(x.phase==='reveal'){if(revK!==x.seq){revK=x.seq;bar('sc4');const svg=dial($('dw4'),{target:x.target,open:false,needle:x.needle});ends('en4',c);$('rPts').textContent='';$('rN').textContent='';N.show('reveal');N.noise(.3,.3);
        requestAnimationFrame(()=>requestAnimationFrame(()=>svg.classList.add('open')));const r=x.res||{p:0,sp:0},t=x.team,ot=1-t;
        setTimeout(()=>{const el=$('rPts');el.textContent=r.p?`${N.t(r.p===4?'bull':'near')}`:N.t('miss');el.className='pts pop'+(r.p?'':' zero');
          const ls=[];if(r.p)ls.push(N.t('ptsFor',{p:r.p,t:x.solo?nm(x.psy):tName(t)}));if(!x.solo&&r.p<4)ls.push(r.sp?N.t('sideOk',{t:tName(ot)}):N.t('sideNo',{t:tName(ot)}));$('rN').textContent=ls.join(' · ');
          if(r.p===4){N.fanfare();KK.confetti&&KK.confetti()}else if(r.p){N.tone(660,.15,.1);N.tone(880,.2,.1,'sine',.12)}else N.tone(200,.3,.1,'sawtooth');N.buzz(r.p?[40,30,40]:80)},950)}
      const can=host()||psy;$('rNext').classList.toggle('hide',!can);wR.textContent=can?'':KO.t('wait',{n:nm(x.psy)});N.show('reveal');return}
    if(x.phase==='over'){let top,players,winners;if(x.solo){const list=Object.entries(x.ps2).sort((a,b)=>b[1]-a[1]);top=list.filter(y=>y[1]===list[0][1]).map(y=>nm(y[0]));$('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{t:top[0]});
        const sc={};list.forEach(([i,v])=>sc[nm(i)]=v);$('sb').innerHTML=N.board(sc);players=Object.keys(sc);winners=top}
      else{const s=x.sc,w=s[0]===s[1]?-1:(s[0]>s[1]?0:1);$('oWin').textContent=w<0?N.t('tie'):N.t('won',{t:tName(w)});
        $('sb').innerHTML=[0,1].sort((a,b)=>s[b]-s[a]).map((t,i)=>`<li><span class="r">${i+1}</span><span class="nm" style="color:var(--t${t?'B':'A'})">${esc(tName(t))}<small style="display:block;color:var(--mut);font-weight:600;font-size:12px">${x.tm[t].map(nm).map(esc).join(', ')}</small></span><b>${s[t]}</b></li>`).join('');
        players=[...x.tm[0],...x.tm[1]].map(nm);winners=(w<0?[...x.tm[0],...x.tm[1]]:x.tm[w]).map(nm)}
      if(recK!==x.seq){recK=x.seq;KK.record('wave',{players,winners});N.fanfare()}
      $('oArt').innerHTML=KK_ART('wave','win','art');$('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});N.show('over')}}
  function sync(){const prev=st;st=room.st&&room.st.g==='wave'?room.st:null;if(st&&prev&&prev._local!=null&&st.phase==='guess'&&drag)st._local=prev._local;if(!st){lastPh=null;dialK=null;paintSetup();return}render();lastPh=st.phase;lastSeq=st.seq}
}
})();
