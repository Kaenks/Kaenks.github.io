(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
tr:{diffS:'Kolay: 2 yasaklı kelime. Orta: 4. Zor: 4 ve pas geçmek 1 puan.',tag:'Anlat – ama yasak kelimeleri söyleme!',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',teamsT:'TAKIMLAR',final:'🔥 FİNAL: ÇİFT PUAN',solo:'Solo',soloT:'Herkes kendi için',soloB:'Anlatan, takımı yerine kendi için puan toplar. Bir başkası yasak kelimeleri kontrol eder.',errS:'En az 2 oyuncu ekle.',n:'takım',team:'Takım {n}',shuf:'Takımları karıştır',setT:'AYARLAR',timeT:'Süre',roundsT:'Tur sayısı',howT:'Nasıl oynanır?',howB:'Anlatıcı kartı görür ve terimi takımına anlatır – ama yasak kelimeleri ve terimin kendisini kullanamaz. Rakip takım ekranı izler ve yasak kelime söylenirse „Yasak!“a basar.',start:'Oyunu başlat',errP:'Her takımda en az 2 oyuncu olmalı.',dup:'zaten var.',
round:'Tur {r} / {n}',explainer:'Anlatan',readyB:'Rakip takımdan biri ekranı birlikte izlesin – yasak kelime kontrolü onda!',startT:'Başla',forb:'Yasak',skip:'Geç',no:'Yasak!',ok:'Bildi',timeUp:'Süre doldu',fix:'Yanlış işaretlenen bir karta dokunarak düzelt.',next:'Devam',pts:'{n} puan',overE:'Oyun bitti',won:'{n} kazandı!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
de:{diffS:'Leicht: 2 verbotene Wörter. Mittel: 4. Schwer: 4, und Weiter kostet einen Punkt.',tag:'Erklären – aber ohne die verbotenen Wörter!',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',teamsT:'TEAMS',final:'🔥 FINALE: DOPPELTE PUNKTE',solo:'Solo',soloT:'Jeder für sich',soloB:'Wer erklärt, sammelt die Punkte für sich selbst. Ein anderer Spieler passt auf verbotene Wörter auf.',errS:'Füge mindestens 2 Spieler hinzu.',n:'Teams',team:'Team {n}',shuf:'Teams mischen',setT:'EINSTELLUNGEN',timeT:'Zeit',roundsT:'Runden',howT:'So geht’s',howB:'Der Erklärer sieht die Karte und erklärt den Begriff seinem Team – ohne die verbotenen Wörter und ohne den Begriff selbst. Das gegnerische Team schaut mit und drückt „Verboten!“, wenn eins fällt.',start:'Spiel starten',errP:'Jedes Team braucht mindestens 2 Spieler.',dup:'gibt es schon.',
round:'Runde {r} / {n}',explainer:'Erklärer',readyB:'Jemand aus dem gegnerischen Team schaut mit aufs Handy – und passt auf verbotene Wörter auf!',startT:'Los',forb:'Verboten',skip:'Weiter',no:'Verboten!',ok:'Erraten',timeUp:'Zeit ist um',fix:'Falsch markiert? Tippe auf die Karte.',next:'Weiter',pts:'{n} Punkte',overE:'Spiel vorbei',won:'{n} hat gewonnen!',tie:'Unentschieden!',settings:'Einstellungen',again:'Nochmal'},
en:{diffS:'Easy: 2 forbidden words. Medium: 4. Hard: 4, and skipping costs a point.',tag:'Explain it – without the forbidden words!',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',teamsT:'TEAMS',final:'🔥 FINAL: DOUBLE POINTS',solo:'Solo',soloT:'Every player for themselves',soloB:'The explainer scores points for themselves. Another player watches for forbidden words.',errS:'Add at least 2 players.',n:'teams',team:'Team {n}',shuf:'Shuffle teams',setT:'SETTINGS',timeT:'Time',roundsT:'Rounds',howT:'How to play',howB:'The explainer sees the card and explains the term to their team – without the forbidden words or the term itself. The other team watches and hits “Forbidden!” if one slips out.',start:'Start game',errP:'Every team needs at least 2 players.',dup:'already exists.',
round:'Round {r} / {n}',explainer:'Explainer',readyB:'Someone from the other team watches the screen too – and listens for forbidden words!',startT:'Go',forb:'Forbidden',skip:'Skip',no:'Forbidden!',ok:'Got it',timeUp:'Time’s up',fix:'Marked wrong? Tap the card.',next:'Continue',pts:'{n} points',overE:'Game over',won:'{n} wins!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const COL=['#18d987','#4da3ff','#ff5a6e','#ffb020','#b45cff','#ff8fab','#22d3ff','#f5d90a','#ff6b3d','#2ee6a6','#e879f9','#7cf29a','#4dd0ff','#ffa94d','#c6ff3d','#ff4d6d'];
const DEF={diff:'m',players:[],tc:2,time:60,rounds:3,order:null};
for(const l in T)Object.assign(T[l],KK.DIFFT[l]);
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_psst')||'{}'))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
{const sp=KK.players();if(sp)S.players=sp.slice(0,16);}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_psst',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let G=null,VIEW='setup',timer=null,lock=false;

function teamsOf(){const ord=(S.order||[]).filter(n=>S.players.includes(n));S.players.forEach(n=>{if(!ord.includes(n))ord.push(n)});S.order=ord;
  if(S.tc===0)return ord.map(n=>[n]);return Array.from({length:S.tc},(_,k)=>ord.filter((_,i)=>i%S.tc===k))}
const tLabel=(m,k)=>S.tc===0?m[0]:t('team',{n:k+1});
function show(id){VIEW=id;['setup','ready','play','end','over'].forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)}
function applyLang(){document.documentElement.lang=L;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip));
  document.querySelectorAll('.seg[data-k="tc"] button').forEach(b=>b.textContent=b.dataset.v==='0'?t('solo'):b.dataset.v+' '+t('n'))}
window.__KKSetup=a=>{S.players=a.slice();renderSetup()};
function renderSetup(){applyLang();
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)));
  $('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');
  $('teams').innerHTML=S.tc===0?`<div class="tm"><b>${esc(t('soloT'))}</b><span>${esc(t('soloB'))}</span></div>`:teamsOf().map((m,k)=>`<div class="tm" style="border-color:${COL[k]}55"><b style="color:${COL[k]}">${esc(t('team',{n:k+1}))}</b><span>${m.map(esc).join(' · ')||'—'}</span></div>`).join('');save()}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;L=b.dataset.lang;try{localStorage.setItem('kk_lang',L)}catch(e){}renderSetup();rerender()};
$('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>KK.cleanName(x)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${t('dup')}`;else if(S.players.length<16)S.players.push(v)});$('pName').value='';$('err').textContent=msg;renderSetup();$('pName').focus()};
$('pList').onclick=e=>{const b=e.target.closest('[data-del]');if(b){S.players.splice(+b.dataset.del,1);renderSetup()}};
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(b){S[g.dataset.k]=isNaN(+b.dataset.v)?b.dataset.v:+b.dataset.v;renderSetup()}});
$('shuf').onclick=()=>{S.order=shuffle(S.players.slice());renderSetup()};

let ac=null;function tone(f,d,v,type,delay){if(!KK.snd())return;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function buzz(p){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}

function deck(){let used=[];try{used=JSON.parse(localStorage.getItem('kk_psst_used_'+L)||'[]')}catch(e){}
  const all=window.PSST_CARDS[L].trim().split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a.length>=5);
  let p=all.filter(c=>!used.includes(c[0]));if(p.length<8){used=[];p=all}try{localStorage.setItem('kk_psst_used_'+L,JSON.stringify(used))}catch(e){}return shuffle(p.slice())}
function markUsed(c){try{const k='kk_psst_used_'+L,u=JSON.parse(localStorage.getItem(k)||'[]');u.push(c[0]);localStorage.setItem(k,JSON.stringify(u.slice(-200)))}catch(e){}}
function start(){const teams=teamsOf();if(S.tc===0?teams.length<2:teams.some(m=>m.length<2)){$('err').textContent=t(S.tc===0?'errS':'errP');renderSetup();show('setup');return}
  $('err').textContent='';G={teams:teams.map((m,k)=>({n:tLabel(m,k),k,c:COL[k%COL.length],ps:m,a:0,s:0})),turn:0,deck:deck(),lang:L};showReady()}
const cur=()=>G.teams[G.turn%G.teams.length];
function board(el){const list=[...G.teams].sort((a,b)=>b.s-a.s);el.innerHTML=list.map((x,i)=>`<div class="brow${i===0&&x.s>0?' top':''}"><span class="r">${list.findIndex(y=>y.s===x.s)+1}</span><span class="nm" style="color:${x.c}">${esc(x.n)}<small>${x.ps.map(esc).join(' · ')}</small></span><b>${x.s}</b></div>`).join('')}
function showReady(){const tm=cur();$('rRound').textContent=t('round',{r:Math.floor(G.turn/G.teams.length)+1,n:S.rounds})+(isFinal()?' · '+t('final'):'');$('rTeam').textContent=tm.n;$('rTeam').style.color=tm.c;$('rWho').textContent=tm.ps[tm.a%tm.ps.length];board($('rBoard'));show('ready')}
function fit(){const el=$('term');el.style.fontSize='';let f=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>el.clientWidth+1&&f>14){f-=1;el.style.fontSize=f+'px'}}
function nextCard(){if(L!==G.lang){G.lang=L;G.deck=deck()}if(!G.deck.length)G.deck=deck();G.card=G.deck.pop();markUsed(G.card);$('term').textContent=G.card[0];$('forb').innerHTML=G.card.slice(1,S.diff==='e'?3:5).map(w=>`<span>${esc(w)}</span>`).join('');fit()}
$('startT').onclick=()=>{G.log=[];const tm=cur();$('pTeam').textContent=tm.n;$('pTeam').style.color=tm.c;$('pPts').textContent='0';$('pSec').textContent=S.time;$('tbar').style.transform='scaleX(1)';$('tbar').classList.remove('low');$('term').textContent='';$('forb').innerHTML='';
  show('play');const cd=$('cdn');cd.classList.remove('hide');let n=3;G.cd=true;
  const step=()=>{if(!G||!G.cd)return;if(n===0){cd.classList.add('hide');G.cd=false;G.end=Date.now()+S.time*1000;G.left=S.time;nextCard();tone(880,.2);buzz(60);clearInterval(timer);timer=setInterval(tick,200);return}cd.textContent=n;tone(520,.12);buzz(20);n--;setTimeout(step,850)};step()};
function tick(){const ms=Math.max(0,G.end-Date.now()),s=Math.ceil(ms/1000);$('pSec').textContent=s+' s';$('tbar').style.transform=`scaleX(${ms/(S.time*1000)})`;$('tbar').classList.toggle('low',s<=10);if(s!==G.left){G.left=s;if(s<=5&&s>0)tone(900,.07,.08)}if(ms<=0)finish()}
const score=()=>G.log.reduce((a,l)=>a+(l.r==='y'?1:l.r==='n'||S.diff==='h'?-1:0),0);
function act(r){if(!G||G.cd||lock||VIEW!=='play')return;lock=true;G.log.push({c:G.card,r});$('pPts').textContent=score();
  const pc=$('pcard');pc.classList.remove('ok','no');if(r==='y'){pc.classList.add('ok');tone(988,.08);tone(1319,.14,.1,'sine',.07);buzz(40)}else if(r==='n'){pc.classList.add('no');tone(160,.4,.18,'sawtooth');buzz([60,40,60])}else{tone(400,.08,.06,'triangle');buzz(15)}
  setTimeout(()=>{pc.classList.remove('ok','no');lock=false;if(VIEW==='play')nextCard()},380)}
$('bOk').onclick=()=>act('y');$('bNo').onclick=()=>act('n');$('bSkip').onclick=()=>act('z');
function finish(){clearInterval(timer);lock=false;tone(220,.6,.15);buzz([80,60,80]);renderEnd();show('end')}
function renderEnd(){const tm=cur();$('eTeam').textContent=tm.n;$('eTeam').style.color=tm.c;$('ePts').textContent=t('pts',{n:score()*(isFinal()?2:1)}).replace(/^(-?1) Punkte$/,'$1 Punkt').replace(/^(-?1) points$/,'$1 point')+(isFinal()?' (×2)':'');
  $('wl').innerHTML=G.log.map((l,i)=>`<li data-i="${i}"><span>${esc(l.c[0])}</span><span class="${l.r}">${l.r==='y'?'+1':l.r==='n'||S.diff==='h'?'−1':'0'}</span></li>`).join('')||'<li>—</li>'}
$('wl').onclick=e=>{const li=e.target.closest('li[data-i]');if(!li)return;const l=G.log[+li.dataset.i];l.r=l.r==='y'?'n':l.r==='n'?'z':'y';renderEnd()};
const isFinal=()=>S.rounds>1&&Math.floor(G.turn/G.teams.length)+1===S.rounds;
$('nextT').onclick=()=>{const tm=cur();tm.s+=score()*(isFinal()?2:1);tm.a++;G.turn++;if(G.turn>=G.teams.length*S.rounds)return over();showReady()};
function over(){const list=[...G.teams].sort((a,b)=>b.s-a.s),top=list.filter(x=>x.s===list[0].s);KK.record('tabu',{players:G.teams.flatMap(x=>x.ps||[]),winners:top.flatMap(x=>x.ps||[])});$('oWin').textContent=top.length>1?t('tie'):t('won',{n:top[0].n});board($('oBoard'));show('over');[523,659,784,1047].forEach((f,i)=>tone(f,.25,.08,'sine',i*.13));buzz([60,40,60])}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{clearInterval(timer);if(G)G.cd=false;if(VIEW==='setup')KK.home();else{renderSetup();show('setup')}};
document.addEventListener('visibilitychange',()=>{if(!G||VIEW!=='play'||G.cd)return;if(document.hidden){clearInterval(timer);G.rem=G.end-Date.now()}else if(G.rem!=null){G.end=Date.now()+G.rem;G.rem=null;timer=setInterval(tick,200)}});
function rerender(){if(!G)return;if(VIEW==='ready')showReady();else if(VIEW==='end')renderEnd();else if(VIEW==='over')over()}
$('hm').innerHTML=KK_ART('tabu','','art hm');$('rArt').innerHTML=KK_ART('tabu');$('oArt').innerHTML=KK_ART('cup');
renderSetup();show('setup');
})();
