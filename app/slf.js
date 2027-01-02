/* Känks – Stopp! (letter + 6 categories, everyone writes on their own phone, STOPP leaves 10 seconds, the group votes) */
(()=>{
/* ---------- categories: id, emoji, de, tr, en ---------- */
const CAT=[['city','🏙️','Stadt','Şehir','City'],['country','🌍','Land','Ülke','Country'],['river','🌊','Fluss','Nehir','River'],['animal','🐾','Tier','Hayvan','Animal'],
 ['brand','🏷️','Marke','Marka','Brand'],['celeb','⭐','Promi','Ünlü','Celeb'],['movie','🎬','Film','Film','Movie'],['series','📺','Serie','Dizi','Series'],
 ['song','🎵','Song','Şarkı','Song'],['rapper','🎤','Rapper','Rapçi','Rapper'],['food','🍔','Essen','Yemek','Food'],['drink','🥤','Getränk','İçecek','Drink'],
 ['job','💼','Beruf','Meslek','Job'],['name','🙋','Vorname','İsim','First name'],['sport','⚽','Sport','Spor','Sport'],['footballer','🥅','Fußballer','Futbolcu','Footballer'],
 ['car','🚗','Automarke','Araba markası','Car brand'],['app','📱','App','Uygulama','App'],['clothes','👕','Klamotte','Kıyafet','Clothing'],['body','🦵','Körperteil','Vücut','Body part'],
 ['hobby','🎨','Hobby','Hobi','Hobby'],['fruit','🍓','Obst','Meyve','Fruit'],['plant','🌿','Pflanze','Bitki','Plant'],['thing','📦','Gegenstand','Eşya','Object'],
 ['game','🎮','Game','Oyun','Video game'],['influencer','🤳','Influencer','Fenomen','Influencer']];
const CD=Object.fromEntries(CAT.map(c=>[c[0],c]));
const PAL=['#0a84ff','#30d158','#64d2ff','#ff9f0a','#ff375f','#5e5ce6','#bf5af2','#5e5ce6','#ff453a','#32ade6','#ff9f0a','#66d4cf','#ac8e68','#30d158','#0a84ff','#34c759','#8e8e93','#5e5ce6','#ff2d55','#ff9f0a','#bf5af2','#ff453a','#30d158','#ac8e68','#5e5ce6','#ff375f'];
const cCol=id=>PAL[CAT.findIndex(c=>c[0]===id)%PAL.length]||'#8e8e93';
const cIco=id=>`<span class="ci" style="--cc:linear-gradient(180deg,color-mix(in srgb,${cCol(id)} 85%,#fff),${cCol(id)})">${cEmo(id)}</span>`;
const DEF=['city','country','animal','brand','celeb','movie'];
const LET={de:{all:'ABCDEFGHIJKLMNOPRSTUVWZ',easy:'ABDEFGHIKLMNOPRSTW'},tr:{all:'ABCÇDEFGHIİKLMNOÖPRSŞTUÜVYZ',easy:'ABDEFGHİKLMNOPRSTUY'},en:{all:'ABCDEFGHIJKLMNOPRSTUVWYZ',easy:'ABCDEFGHIKLMNOPRSTW'}};
const SHOW=3000,STOP_MS=10000;

const T={
de:{title:'Stopp!',tag:'Ein Buchstabe, sechs Kategorien – und dann drückt jemand STOPP.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',
 catsT:'Kategorien',catsB:'Wähle genau 6 Kategorien.',catN:'{n} von 6 gewählt',catMax:'Schon 6 – tipp zuerst eine an, um sie abzuwählen.',
 timeT:'Zeit',timeB:'So viel Zeit habt ihr pro Runde. Drückt jemand STOPP, bleiben nur noch 10 Sekunden.',min:'Min',sec:'Sek',
 roundsT:'Runden',diffT:'Buchstaben',lvEasy:'Nur leichte',lvAll:'Alle',lvB:'„Nur leichte“ lässt Buchstaben wie C, J, Q, X, Y weg.',
 howT:'So geht’s',howB:'Reihum stoppt einer den Buchstaben. Dann schreibt jeder am eigenen Handy zu allen 6 Kategorien ein Wort mit diesem Buchstaben. Wer alles ausgefüllt hat, darf STOPP drücken – dann haben alle nur noch 10 Sekunden. Danach zeigt jeder seine Wörter und die anderen stimmen mit 👍 oder 👎 ab. Gleiches Wort wie jemand anderes: 5 Punkte. Eigenes Wort: 10 Punkte. Als Einziger in der Kategorie ein Wort: 20 Punkte.',
 onlyOnline:'Stopp! spielt ihr online – jeder schreibt am eigenen Handy. Öffne eine Lobby und wähle dort Stopp! aus.',start:'Spiel starten',openLobby:'Online-Lobby öffnen',
 errMin:'Ihr braucht mindestens 2 Spieler.',errCats:'Wähle genau 6 Kategorien.',
 round:'Runde {r} von {n}',youPick:'Du stoppst den Buchstaben!',pickN:'Tipp auf STOPP, wann immer du willst.',picks:'{n}',picksN:'stoppt gleich den Buchstaben …',pickFor:'{n} ist offline – du kannst für {n} stoppen.',
 letterT:'Euer Buchstabe',go:'LOS! ✍️',stopB:'STOPP ✋',stopW:'Stopp',tap:'Tippen',stopNeed:'Füll alle 6 aus, dann kannst du stoppen.',stopReady:'Alles ausgefüllt – jetzt STOPP drücken!',stopped:'{n} hat gestoppt!',youStopped:'Du hast gestoppt!',ten:'Noch 10 Sekunden!',stoppedB:'Gestoppt',
 timeUp:'Zeit um! ✋',collect:'Antworten werden eingesammelt …',spect:'Du schaust diese Runde zu.',
 rvE:'Runde {r} · Buchstabe {l}',rvMine:'Deine Wörter',rvN:'Passt das Wort? Stimm ab mit 👍 oder 👎.',rvNMine:'Die anderen stimmen jetzt über deine Wörter ab.',rvNSpec:'Die Spieler stimmen ab.',
 empty:'nichts geschrieben',wrongL:'falscher Buchstabe',waitV:'Warte auf {n} …',allV:'Alle haben abgestimmt ✓',next:'Weiter ›',
 scT:'Punkte der Runde',lg20:'Einziger 20',lg10:'Eigenes 10',lg5:'Gleiches 5',total:'{p} gesamt',nextR:'Nächste Runde',final:'Zum Ergebnis 🏆',end:'Spiel beenden',waitH:'Warte auf {n} …',
 overE:'Spielende',won:'{n} gewinnt!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal',you:'Du'},
tr:{title:'Dur!',tag:'Bir harf, altı kategori – ve biri DUR’a basıyor.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',
 catsT:'Kategoriler',catsB:'Tam 6 kategori seç.',catN:'6’dan {n} seçildi',catMax:'Zaten 6 – önce birini kaldırmak için ona dokun.',
 timeT:'Süre',timeB:'Her tur için süreniz. Biri DUR’a basarsa sadece 10 saniye kalır.',min:'dk',sec:'sn',
 roundsT:'Turlar',diffT:'Harfler',lvEasy:'Sadece kolay',lvAll:'Hepsi',lvB:'„Sadece kolay“ zor harfleri dışarıda bırakır.',
 howT:'Nasıl oynanır?',howB:'Sırayla biri harfi durdurur. Sonra herkes kendi telefonunda 6 kategorinin hepsine bu harfle başlayan bir kelime yazar. Hepsini dolduran DUR’a basabilir – o zaman herkesin sadece 10 saniyesi kalır. Sonra herkes kelimelerini gösterir, diğerleri 👍 ya da 👎 ile oylar. Başkasıyla aynı kelime: 5 puan. Kendi kelimen: 10 puan. Kategoride tek kelime yazan sensen: 20 puan.',
 onlyOnline:'Dur! online oynanır – herkes kendi telefonunda yazar. Bir lobi aç ve orada Dur!’u seç.',start:'Oyunu başlat',openLobby:'Online lobi aç',
 errMin:'En az 2 oyuncu gerekli.',errCats:'Tam 6 kategori seç.',
 round:'Tur {r} / {n}',youPick:'Harfi sen durduruyorsun!',pickN:'İstediğin an DUR’a dokun.',picks:'{n}',picksN:'birazdan harfi durduracak …',pickFor:'{n} çevrimdışı – onun yerine sen durdurabilirsin.',
 letterT:'Harfiniz',go:'BAŞLA! ✍️',stopB:'DUR ✋',stopW:'Dur',tap:'Dokun',stopNeed:'6’sını da doldur, sonra durdurabilirsin.',stopReady:'Hepsi dolu – şimdi DUR’a bas!',stopped:'{n} durdurdu!',youStopped:'Sen durdurdun!',ten:'Son 10 saniye!',stoppedB:'Durduruldu',
 timeUp:'Süre doldu! ✋',collect:'Cevaplar toplanıyor …',spect:'Bu turu izliyorsun.',
 rvE:'Tur {r} · Harf {l}',rvMine:'Senin kelimelerin',rvN:'Kelime uyuyor mu? 👍 ya da 👎 ile oyla.',rvNMine:'Diğerleri şimdi senin kelimelerini oyluyor.',rvNSpec:'Oyuncular oyluyor.',
 empty:'boş',wrongL:'yanlış harf',waitV:'{n} bekleniyor …',allV:'Herkes oyladı ✓',next:'Devam ›',
 scT:'Turun puanları',lg20:'Tek 20',lg10:'Farklı 10',lg5:'Aynı 5',total:'toplam {p}',nextR:'Sonraki tur',final:'Sonuca 🏆',end:'Oyunu bitir',waitH:'{n} bekleniyor …',
 overE:'Oyun bitti',won:'{n} kazandı!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna',you:'Sen'},
en:{title:'Stop!',tag:'One letter, six categories – and then someone hits STOP.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',
 catsT:'Categories',catsB:'Pick exactly 6 categories.',catN:'{n} of 6 picked',catMax:'Already 6 – tap one first to remove it.',
 timeT:'Time',timeB:'Your time per round. If someone hits STOP, only 10 seconds are left.',min:'min',sec:'sec',
 roundsT:'Rounds',diffT:'Letters',lvEasy:'Easy only',lvAll:'All',lvB:'“Easy only” leaves out J, U, V, Y and Z.',
 howT:'How to play',howB:'Players take turns stopping the letter. Then everyone writes a word starting with that letter for all 6 categories on their own phone. Once you’ve filled in everything you can hit STOP – then everyone has only 10 seconds left. Afterwards everyone shows their words and the others vote 👍 or 👎. Same word as someone else: 5 points. Your own word: 10 points. The only word in the category: 20 points.',
 onlyOnline:'Stop! is played online – everyone writes on their own phone. Open a lobby and pick Stop! there.',start:'Start game',openLobby:'Open online lobby',
 errMin:'You need at least 2 players.',errCats:'Pick exactly 6 categories.',
 round:'Round {r} of {n}',youPick:'You stop the letter!',pickN:'Tap STOP whenever you like.',picks:'{n}',picksN:'is about to stop the letter …',pickFor:'{n} is offline – you can stop for {n}.',
 letterT:'Your letter',go:'GO! ✍️',stopB:'STOP ✋',stopW:'Stop',tap:'Tap',stopNeed:'Fill in all 6, then you can stop.',stopReady:'All filled in – hit STOP now!',stopped:'{n} hit STOP!',youStopped:'You hit STOP!',ten:'10 seconds left!',stoppedB:'Stopped',
 timeUp:'Time’s up! ✋',collect:'Collecting answers …',spect:'You’re watching this round.',
 rvE:'Round {r} · Letter {l}',rvMine:'Your words',rvN:'Does the word fit? Vote 👍 or 👎.',rvNMine:'The others are voting on your words now.',rvNSpec:'The players are voting.',
 empty:'nothing written',wrongL:'wrong letter',waitV:'Waiting for {n} …',allV:'Everyone has voted ✓',next:'Next ›',
 scT:'Round points',lg20:'Only one 20',lg10:'Unique 10',lg5:'Same 5',total:'{p} total',nextR:'Next round',final:'See results 🏆',end:'End game',waitH:'Waiting for {n} …',
 overE:'Game over',won:'{n} wins!',tie:'It’s a tie!',settings:'Settings',again:'Play again',you:'You'}};

const N=NG({key:'kk_slf',T,def:{players:[],cats:DEF.slice(),time:120,rounds:5,lv:'easy'},views:['setup','roll','write','review','score','over']});
const {$,esc,S}=N;
const fixS=()=>{if(!Array.isArray(S.cats)||S.cats.length!==6||!S.cats.every(c=>CD[c]))S.cats=DEF.slice();S.time=Math.min(595,Math.max(15,Math.round((+S.time||120)/5)*5));if(![3,5,7,10].includes(+S.rounds))S.rounds=5;S.rounds=+S.rounds;if(!['easy','all'].includes(S.lv))S.lv='easy'};fixS();
const LI={de:2,tr:3,en:4};
const cName=id=>{const c=CD[id];return c?c[LI[N.L]||2]:id};
const cEmo=id=>CD[id]?CD[id][1]:'•';
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const sortCats=a=>CAT.map(c=>c[0]).filter(id=>a.includes(id));
let canEdit=true,onCfg=()=>{};

/* ---------- setup: categories ---------- */
function renderCats(){$('cats').innerHTML=CAT.map(c=>`<button type="button" data-c="${c[0]}" aria-pressed="${S.cats.includes(c[0])}"${canEdit?'':' disabled'}>${c[1]} ${esc(cName(c[0]))}</button>`).join('');
  const n=S.cats.length;$('catN').textContent=N.t('catN',{n});$('catN').classList.toggle('ok',n===6)}
$('cats').onclick=e=>{const b=e.target.closest('[data-c]');if(!b||!canEdit)return;const id=b.dataset.c;
  if(S.cats.includes(id))S.cats=S.cats.filter(x=>x!==id);
  else if(S.cats.length<6)S.cats=sortCats(S.cats.concat(id));
  else{$('catN').textContent=N.t('catMax');$('catN').classList.remove('ok');N.buzz(40);N.tone(220,.12,.08,'triangle');return}
  N.tone(S.cats.includes(id)?880:520,.05,.05);N.buzz(8);N.save();renderCats();onCfg()};

/* ---------- setup: iPhone-style time wheel ---------- */
const IH=40,MINS=[...Array(10).keys()],SECS=[...Array(12).keys()].map(i=>i*5);
$('wheel').innerHTML=['m','s'].map(k=>{const vals=k==='m'?MINS:SECS;return `<div class="whc"><div class="whs" data-k="${k}"><div class="whp"></div>${vals.map(v=>`<div class="whi">${k==='s'?String(v).padStart(2,'0'):v}</div>`).join('')}<div class="whp"></div></div><span class="whu" data-u="${k}"></span></div>`}).join('');
const WS=[...document.querySelectorAll('.whs')];let wProg=0;
const wIdx=el=>Math.max(0,Math.min(el.querySelectorAll('.whi').length-1,Math.round(el.scrollTop/IH)));
function wPaint(el){const its=el.querySelectorAll('.whi'),top=el.scrollTop;its.forEach((it,i)=>{const d=(i*IH-top)/IH;const a=Math.max(-1,Math.min(1,d/3));it.style.transform=`rotateX(${(-a*62).toFixed(1)}deg) scale(${(1-Math.abs(a)*.12).toFixed(3)})`;it.style.opacity=(1-Math.min(1,Math.abs(d)*.3)).toFixed(2)})}
function setWheel(){const m=Math.floor(S.time/60),s=S.time%60;WS.forEach(el=>{const i=el.dataset.k==='m'?MINS.indexOf(Math.min(9,m)):Math.max(0,SECS.indexOf(s));if(el.clientHeight&&wIdx(el)!==i){wProg++;el.scrollTop=i*IH;setTimeout(()=>wProg--,60)}wPaint(el)});
  $('tmV').textContent=fmt(S.time);document.querySelectorAll('.whu').forEach(u=>u.textContent=N.t(u.dataset.u==='m'?'min':'sec'));$('wheel').classList.toggle('off',!canEdit)}
let wUser=false;
WS.forEach(el=>{let tm=null,last=-1;
  ['pointerdown','touchstart','wheel'].forEach(ev=>el.addEventListener(ev,()=>{wUser=true},{passive:true}));
  el.addEventListener('scroll',()=>{wPaint(el);const i=wIdx(el);if(i!==last){if(last>=0&&wUser){N.tone(2200,.012,.025,'square');N.buzz(4)}last=i}
    clearTimeout(tm);tm=setTimeout(()=>{if(!wUser||!canEdit)return;wUser=false;const m=MINS[wIdx(WS[0])],s=SECS[wIdx(WS[1])];let v=m*60+s;
      if(v<15){v=15;WS[1].scrollTo({top:SECS.indexOf(15)*IH,behavior:'smooth'})}
      if(v!==S.time){S.time=v;N.save();$('tmV').textContent=fmt(v);onCfg()}},140)},{passive:true});
  new ResizeObserver(()=>{if(el.clientHeight)setWheel()}).observe(el)});
/* keep a swipe on the wheel from closing the settings sheet */
['touchstart','touchmove'].forEach(ev=>$('wheel').addEventListener(ev,e=>e.stopPropagation(),{passive:true}));

const rs=N.renderSetup;N.renderSetup=()=>{rs();renderCats();setWheel()};
$('hm').innerHTML=KK_ART('slf','','art hm');

/* ---------- shared helpers ---------- */
const letters=x=>(LET[x.lang]||LET.de)[x.lv==='all'?'all':'easy'];
const loc=lang=>lang==='tr'?'tr':lang==='en'?'en':'de';
const strip=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function okL(w,L,lang){w=String(w||'').trim();if(!w||!L)return false;const f=[...w][0].toLocaleUpperCase(loc(lang));if(f===L)return true;return lang!=='tr'&&strip(f)===L}
const norm=(w,lang)=>strip(String(w||'').trim().toLocaleLowerCase(loc(lang))).replace(/ß/g,'ss').replace(/[^\p{L}\p{N}]/gu,'');
const ansOf=(x,u)=>((x.ans||{})[u])||null;
const wordOf=(x,u,ci)=>{const a=ansOf(x,u);const w=a&&a.w?a.w[ci]:'';return String(w||'').trim()};
function judge(x,u,ci){const w=wordOf(x,u,ci);if(!w)return {st:'empty',up:0,dn:0,vs:{}};if(!okL(w,x.letter,x.lang))return {st:'letter',up:0,dn:0,vs:{}};
  const vs=(((x.votes||{})[u]||{})[ci])||{};let up=0,dn=0;for(const k in vs){if(vs[k]>0)up++;else if(vs[k]<0)dn++}return {st:dn>up?'no':'ok',up,dn,vs}}
function scoreRound(x){const rp={};x.order.forEach(u=>rp[u]=[0,0,0,0,0,0]);
  for(let ci=0;ci<6;ci++){const val=x.order.filter(u=>judge(x,u,ci).st==='ok').map(u=>[u,norm(wordOf(x,u,ci),x.lang)]);const cnt={};val.forEach(([,n])=>cnt[n]=(cnt[n]||0)+1);
    val.forEach(([u,n])=>{rp[u][ci]=val.length===1?20:cnt[n]>=2?5:10})}
  x.rp=rp;x.tot=x.tot||{};x.order.forEach(u=>{x.tot[u]=(x.tot[u]||0)+rp[u].reduce((a,b)=>a+b,0)});x.phase='score'}
const oct=(cx,cy,r)=>Array.from({length:8},(_,i)=>{const a=Math.PI/8+i*Math.PI/4;return (cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)}).join(' ');
const stopWord=()=>N.t('stopW');
const roundBtn=(sub,rip)=>`${rip?'<span class="ripple"></span><span class="ripple r2"></span>':''}<span class="ic"><i></i></span><span>${esc(stopWord())}</span>${sub?`<small>${esc(sub)}</small>`:''}`;
const reelHtml=a=>a.map(l=>`<i>${esc(l)}</i>`).join('');

/* ---------- big effects ---------- */
let fxT=[];const fxClear=()=>{fxT.forEach(clearTimeout);fxT=[];const f=$('fx');if(f)f.remove()};
function playReveal(x,done){fxClear();const el=KO.now()-x.t0;if(el>=SHOW-200){done();return}
  const set=letters(x),seq=[];for(let i=0;i<26;i++)seq.push(set[Math.floor(Math.random()*set.length)]);seq.push(x.letter);
  const f=document.createElement('div');f.id='fx';
  f.innerHTML=`<div class="fxT">${esc(N.t('letterT'))}</div><div class="reelW lg"><div class="bloom"></div><div class="reelM"><div class="reel">${reelHtml(seq)}</div></div><div class="sheen"></div></div><div class="fxGo lg">${esc(N.t('go'))}</div>`;
  document.body.appendChild(f);const R=f.querySelector('.reel'),n=seq.length-1;
  const at=(ms,fn)=>fxT.push(setTimeout(fn,Math.max(0,ms-el)));
  if(el<1500){const rest=1500-el;R.style.transitionDuration=rest+'ms';requestAnimationFrame(()=>requestAnimationFrame(()=>{R.style.transform=`translateY(calc(var(--rh) * ${-n}))`}));
    /* ticks that slow down like a real picker wheel */
    let t=0;const tickAt=[];for(let k=1;k<=18;k++){t=1500*(1-Math.pow(1-k/18,1.9));tickAt.push(t)}tickAt.forEach((ms,k)=>at(ms,()=>{N.tone(1500+k*30,.015,.03,'square');N.buzz(5)}))}
  else{R.style.transition='none';R.style.transform=`translateY(calc(var(--rh) * ${-n}))`}
  at(1500,()=>{f.classList.add('land');N.tone(659,.35,.12);N.tone(988,.4,.1,'sine',.06);N.tone(1319,.5,.07,'sine',.12);N.noise(.25,.25);N.buzz([30,40,70])});
  at(2250,()=>{f.classList.add('go');N.tone(880,.1,.08);N.tone(1175,.18,.08,'sine',.09);N.buzz(20)});
  at(SHOW,()=>{f.style.transition='opacity .25s';f.style.opacity='0';setTimeout(()=>{f.remove();done()},220)})}
function stopFx(name,mine){document.querySelectorAll('#stopOv').forEach(e=>e.remove());const o=document.createElement('div');o.id='stopOv';o.className='ovl';
  o.innerHTML=`<div class="card lg"><div class="gStop round">${roundBtn()}</div><h2>${esc(mine?N.t('youStopped'):N.t('stopped',{n:name}))}</h2><p>${esc(N.t('ten'))}</p></div>`;
  document.body.appendChild(o);setTimeout(()=>o.remove(),2150);
  [0,.28,.56,.84].forEach((t,i)=>{N.tone(i%2?740:988,.22,.1,'triangle',t)});N.buzz([240,90,240,90,240]);
  document.body.classList.remove('quake');void document.body.offsetWidth;document.body.classList.add('quake');setTimeout(()=>document.body.classList.remove('quake'),450)}
function upFx(){if($('upOv'))return;const o=document.createElement('div');o.id='upOv';o.className='ovl';o.innerHTML=`<div class="card lg"><div class="hand">✋</div><h2>${esc(N.t('timeUp').replace(/\s*✋/,''))}</h2><p>${esc(N.t('collect'))}</p></div>`;document.body.appendChild(o);
  N.tone(330,.3,.12,'triangle');N.tone(220,.5,.12,'triangle',.18);N.buzz([400,120,250])}
const upClear=()=>{const o=$('upOv');if(o)o.remove()};

/* ---------- offline: this game lives in the online lobby ---------- */
if(!(window.KO&&KO.code)){
  const pl=$('plG');document.body.appendChild(pl);pl.classList.add('hide');
  $('offN').classList.remove('hide');$('go').dataset.i='openLobby';onCfg=()=>{};
  N.renderSetup();N.show('setup');
  $('go').onclick=()=>{location.href='lobby.html'};
  return}

/* ================= online ================= */
const C=KO.code;let room=null,st=null,lastPh=null;
const nm=id=>KO.name(room,id),host=()=>KO.isHost(room),onl=id=>KO.online(room,id);
const act=fn=>KO.act(C,x=>{if(!x||x.g!=='slf')return;return fn(x)});
const dbSet=(p,v)=>KO.db().then(d=>d.set('rooms/'+C+'/st/'+p,v)).catch(()=>{});
const lobby=KO.boot('slf',r=>{room=r;sync()});$('back').onclick=lobby;
const pushCfg=()=>{if(host())KO.setMeta(C,{cfg:{cats:S.cats,time:S.time,rounds:S.rounds,lv:S.lv}})};onCfg=pushCfg;
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();pushCfg();paintSetup()});
const wS=KO.mk('div','kowait',$('go'));
let cfgPushed=false;
function paintSetup(){const h=host(),c=room.meta.cfg;canEdit=h;
  if(!h&&c){if(Array.isArray(c.cats)&&c.cats.length)S.cats=c.cats.filter(id=>CD[id]);S.time=+c.time||S.time;S.rounds=+c.rounds||S.rounds;S.lv=c.lv||S.lv}
  if(h&&!c&&!cfgPushed){cfgPushed=true;pushCfg()}
  N.applyLang();$('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
  renderCats();setWheel();document.querySelectorAll('#setup .seg[data-k] button').forEach(b=>{b.disabled=!h;b.classList.toggle('on',String(S[b.parentNode.dataset.k])===b.dataset.v)});
  $('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});stopLoops();N.show('setup')}
function newGame(){const ids=KK.ordered(KO.players(room).filter(p=>p.on).map(p=>p.id));
  if(ids.length<2){$('err').textContent=N.t('errMin');return}if(S.cats.length!==6){$('err').textContent=N.t('errCats');return}$('err').textContent='';
  const tot={};ids.forEach(i=>tot[i]=0);
  KO.setSt(C,{g:'slf',cats:sortCats(S.cats),time:S.time,rounds:S.rounds,lv:S.lv,lang:N.L,order:ids,ri:0,picker:ids[0],used:[''],phase:'roll',seq:1,tot})}
$('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
$('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.toLobby(C)};
const rnd=x=>N.t('round',{r:x.ri+1,n:x.rounds});
const inGame=x=>x.order.includes(KO.uid);

/* ---------- loops ---------- */
let reelK=null,tick=null;
function stopLoops(){reelK=null;clearInterval(tick);tick=null;document.body.classList.remove('wr','hurry')}

/* ---------- phase: roll ---------- */
const canPick=x=>x.picker===KO.uid||(host()&&!onl(x.picker));
function renderRoll(x){clearInterval(tick);tick=null;document.body.classList.remove('wr','hurry');fxClear();upClear();
  const mine=x.picker===KO.uid,can=canPick(x);$('rlE').textContent=rnd(x);
  $('rlW').textContent=mine?N.t('youPick'):nm(x.picker);$('rlN').textContent=mine?N.t('pickN'):(can?N.t('pickFor',{n:nm(x.picker)}):N.t('picksN'));
  const b=$('rlStop');if(!b.innerHTML)b.innerHTML=roundBtn(N.t('tap'),true);b.classList.toggle('hide',!can);b.disabled=false;
  const rk2=x.ri+':'+x.seq;if(reelK!==rk2){reelK=rk2;const set=N.shuffle(letters(x).split(''));const R=$('rlReel');R.innerHTML=reelHtml(set.concat(set));R.style.setProperty('--dur',(set.length*.13).toFixed(2)+'s')}
  N.show('roll');KO.turnPing(mine)}
$('rlStop').onclick=()=>{if(!st||!canPick(st))return;$('rlStop').disabled=true;N.buzz(30);
  act(x=>{if(x.phase!=='roll'||!canPick(x))return;const all=letters(x).split(''),used=(x.used||[]).filter(Boolean);let pool=all.filter(l=>!used.includes(l));const fresh=!pool.length;if(fresh)pool=all;
    const l=pool[Math.floor(Math.random()*pool.length)];x.used=(fresh?['']:['',...used]).concat(l);x.letter=l;x.phase='write';x.t0=KO.now();x.end=x.t0+SHOW+x.time*1000;
    ['stopBy','stopAt','ans','votes','rv','rp'].forEach(k=>delete x[k]);x.seq++;return x}).catch(()=>{$('rlStop').disabled=false})};

/* ---------- phase: write ---------- */
let rk=null,myW=['','','','','',''],saveT=null,stopSeen=null,upDone=null,lastSec=null,collecting=false,revealK=null;
const roundKey=x=>x.ri+':'+x.letter+':'+x.t0;
function saveAns(done){if(!st||!inGame(st)||st.phase!=='write')return;clearTimeout(saveT);dbSet('ans/'+KO.uid,{w:myW.map(s=>String(s||'').trim().slice(0,40)),done:!!done})}
function buildWrite(x){const spec=!inGame(x);const a=ansOf(x,KO.uid);myW=[0,1,2,3,4,5].map(i=>(a&&a.w&&a.w[i])||'');
  $('fl').innerHTML=x.cats.map((id,i)=>`<label class="fr" data-i="${i}">${cIco(id)}<span class="cl">${esc(cName(id))}</span><input type="text" data-i="${i}" maxlength="40" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="${i<5?'next':'done'}" placeholder="${esc(x.letter)}…" value="${esc(myW[i])}"${spec?' disabled':''}><span class="ok"></span></label>`).join('');
  $('wL').textContent=x.letter;$('wR').textContent=rnd(x);$('wS').textContent=spec?N.t('spect'):x.cats.map(cName).join(' · ');
  document.querySelectorAll('#fl .fr').forEach(r=>markRow(r));upDone=null;lastSec=null;collecting=false}
function markRow(r){const i=+r.dataset.i,w=myW[i].trim();const good=w&&okL(w,st.letter,st.lang);r.classList.toggle('good',!!good);r.classList.toggle('bad',!!w&&!good);r.querySelector('.ok').textContent=good?'✓':w?'!':''}
$('fl').addEventListener('input',e=>{const inp=e.target.closest('input');if(!inp||!st)return;const i=+inp.dataset.i;myW[i]=inp.value;markRow(inp.closest('.fr'));paintStop();clearTimeout(saveT);saveT=setTimeout(()=>saveAns(false),650)});
$('fl').addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();const inp=e.target.closest('input');if(!inp)return;const nx=document.querySelector(`#fl input[data-i="${+inp.dataset.i+1}"]`);if(nx)nx.focus();else inp.blur()});
const sbIn=t=>`<span class="ic"><i></i></span><span>${esc(t)}</span>`;
function paintStop(){const x=st;if(!x||x.phase!=='write')return;const b=$('wStop'),h=$('wHint'),full=myW.every(w=>w.trim()),rem=x.end-KO.now();
  if(x.stopBy){b.disabled=true;b.innerHTML=sbIn(N.t('stoppedB'));h.textContent=x.stopBy===KO.uid?N.t('youStopped'):N.t('stopped',{n:nm(x.stopBy)});return}
  if(!inGame(x)){b.disabled=true;b.innerHTML=sbIn(stopWord());h.textContent=N.t('spect');return}
  b.disabled=!full||rem<=0;b.innerHTML=sbIn(stopWord());h.textContent=full?N.t('stopReady'):N.t('stopNeed')}
$('wStop').onclick=()=>{const x=st;if(!x||x.phase!=='write'||x.stopBy||!inGame(x)||!myW.every(w=>w.trim()))return;$('wStop').disabled=true;saveAns(false);
  act(y=>{if(y.phase!=='write'||y.stopBy)return;const n=KO.now();if(n>=y.end||n<y.t0+SHOW-300)return;y.stopBy=KO.uid;y.stopAt=n;y.end=Math.min(y.end,n+STOP_MS);y.seq++;return y})};
function onTick(){const x=st;if(!x||x.phase!=='write')return;const now=KO.now();if(now<x.t0+SHOW)return;const rem=Math.max(0,x.end-now),secs=Math.ceil(rem/1000);
  $('tmT').textContent=fmt(secs);{const p=Math.max(0,Math.min(1,rem/(x.time*1000)));$('tmF').setAttribute('stroke-dashoffset',(119.38*(1-p)).toFixed(2));$('tmr').style.setProperty('--tc',rem<=STOP_MS?'var(--red)':p<.35?'var(--orange)':'var(--green)')}
  const hurry=rem>0&&rem<=STOP_MS;document.body.classList.toggle('hurry',hurry);
  if(hurry&&secs!==lastSec){lastSec=secs;N.tone(secs<=3?1180:880,.07,.09,'square');N.buzz(secs<=3?[60,40,60]:35)}
  if(rem<=0&&upDone!==rk){upDone=rk;document.body.classList.remove('hurry');document.querySelectorAll('#fl input').forEach(i=>{i.disabled=true;i.blur()});saveAns(true);upFx();paintStop()}
  if(rem<=0&&host()&&!collecting){const ready=x.order.filter(onl).every(u=>{const a=ansOf(x,u);return a&&a.done});if(ready||now>x.end+6000){collecting=true;
      act(y=>{if(y.phase!=='write'||KO.now()<y.end)return;const s0=y.stopBy||y.picker,i0=Math.max(0,y.order.indexOf(s0));y.rv={o:[...y.order.slice(i0),...y.order.slice(0,i0)],i:0};y.phase='review';y.seq++;return y}).finally(()=>{setTimeout(()=>collecting=false,1500)})}}}
function renderWrite(x){reelK=null;const k=roundKey(x);
  if(rk!==k){rk=k;buildWrite(x)}
  const showW=()=>{N.show('write');document.body.classList.add('wr');paintStop();onTick();if(!tick)tick=setInterval(onTick,100);
    if(inGame(x)&&KO.now()<x.end&&!document.activeElement.closest?.('#fl')){const f=document.querySelector('#fl input');if(f&&!myW[0])setTimeout(()=>f.focus(),60)}};
  if(revealK!==k){revealK=k;N.show('write');document.body.classList.add('wr');playReveal(x,showW)}else if(!$('fx'))showW();
  if(x.stopBy&&stopSeen!==k){stopSeen=k;if(KO.now()-x.stopAt<2500)stopFx(nm(x.stopBy),x.stopBy===KO.uid)}
  paintStop()}

/* keep the STOPP button above the iPhone keyboard */
{const dock=document.querySelector('.wdock'),vv=window.visualViewport;const kb=()=>{if(!vv)return;const off=Math.max(0,innerHeight-vv.height-vv.offsetTop);const on=off>60;dock.style.transform=on?`translateY(${-off}px)`:'';document.body.classList.toggle('kbd',on)};
  if(vv){vv.addEventListener('resize',kb);vv.addEventListener('scroll',kb)}}

/* ---------- phase: review ---------- */
let rvK=null,advK=null;
const voters=(x,a)=>x.order.filter(u=>u!==a&&onl(u));
const votable=j=>j.st==='ok'||j.st==='no';
function renderReview(x){stopLoops();fxClear();upClear();const a=x.rv.o[x.rv.i],mine=a===KO.uid,k=roundKey(x)+':'+x.rv.i;
  $('rvE').textContent=N.t('rvE',{r:x.ri+1,l:x.letter});$('rvW').textContent=mine?N.t('rvMine'):nm(a);
  $('rvD').innerHTML=x.rv.o.map((_,i)=>`<i class="${i===x.rv.i?'on':i<x.rv.i?'done':''}"></i>`).join('');
  $('rvN').textContent=mine?N.t('rvNMine'):inGame(x)?N.t('rvN'):N.t('rvNSpec');
  if(rvK!==k){rvK=k;$('rvL').innerHTML=x.cats.map((id,ci)=>{const w=wordOf(x,a,ci);return `<div class="rr" data-ci="${ci}" style="animation-delay:${ci*60}ms">${cIco(id)}<div class="rc"><small>${esc(cName(id))}</small><span class="wd${w?'':' em'}">${esc(w||'—')}</span><span class="tg"></span><span class="cnt"></span></div><div class="vb"></div></div>`}).join('');
    N.tone(520,.08,.06);N.tone(780,.1,.06,'sine',.08);N.buzz(20)}
  const vs=voters(x,a);let missing=new Set(),anyV=false;
  document.querySelectorAll('#rvL .rr').forEach(r=>{const ci=+r.dataset.ci,j=judge(x,a,ci),can=!mine&&inGame(x)&&votable(j),my=j.vs[KO.uid]||0;
    r.classList.toggle('v',j.st==='ok');r.classList.toggle('x',j.st!=='ok');
    r.querySelector('.tg').textContent=j.st==='empty'?N.t('empty'):j.st==='letter'?N.t('wrongL'):'';
    r.querySelector('.cnt').textContent=votable(j)?`👍 ${j.up} · 👎 ${j.dn}`:'';
    const vb=r.querySelector('.vb');if(can){if(!vb.firstChild)vb.innerHTML='<button type="button" class="up" data-v="1" aria-label="👍">👍</button><button type="button" class="dn" data-v="-1" aria-label="👎">👎</button>';
      vb.querySelector('.up').classList.toggle('on',my>0);vb.querySelector('.dn').classList.toggle('on',my<0)}else vb.innerHTML='';
    if(votable(j)){anyV=true;vs.forEach(u=>{if(!j.vs[u])missing.add(u)})}});
  const allDone=!missing.size;
  $('rvWait').textContent=allDone?(anyV?N.t('allV'):''):N.t('waitV',{n:[...missing].map(nm).join(', ')});
  $('rvNext').classList.toggle('hide',!host());
  if(host()&&allDone&&advK!==k){advK=k;setTimeout(()=>advance(x.rv.i,k),anyV?1300:1600)}
  N.show('review');KO.turnPing(!mine&&missing.has(KO.uid))}
function advance(i,k){act(y=>{if(y.phase!=='review'||y.rv.i!==i)return;y.rv.i++;if(y.rv.i>=y.rv.o.length)scoreRound(y);y.seq++;return y})}
$('rvNext').onclick=()=>{if(st&&st.phase==='review'&&host())advance(st.rv.i)};
$('rvL').onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!st||st.phase!=='review')return;const r=b.closest('.rr'),ci=+r.dataset.ci,a=st.rv.o[st.rv.i];if(a===KO.uid||!inGame(st))return;
  const v=+b.dataset.v;r.querySelectorAll('.vb button').forEach(x=>x.classList.toggle('on',x===b));N.tone(v>0?990:330,.06,.07,v>0?'sine':'triangle');N.buzz(12);dbSet(`votes/${a}/${ci}/${KO.uid}`,v)};

/* ---------- phase: score ---------- */
let scK=null;
function renderScore(x){stopLoops();fxClear();upClear();const k=roundKey(x)+':s',last=x.ri+1>=x.rounds;$('scE').textContent=rnd(x)+' · '+x.letter;
  if(scK!==k){scK=k;const rp=x.rp||{},ids=x.order.slice().sort((a,b)=>((x.tot||{})[b]||0)-((x.tot||{})[a]||0));
    $('scL').innerHTML=ids.map((u,i)=>{const p=rp[u]||[0,0,0,0,0,0],sum=[0,1,2,3,4,5].reduce((s,c)=>s+(+p[c]||0),0);
      return `<div class="sc lg${u===KO.uid?' me':''}" style="animation-delay:${i*90}ms"><div class="sch"><span class="r">${ids.findIndex(v=>((x.tot||{})[v]||0)===((x.tot||{})[u]||0))+1}</span><span class="n">${esc(nm(u))}${u===KO.uid?' · '+esc(N.t('you')):''}</span><span class="pl">+${sum}</span><span class="tt">${esc(N.t('total',{p:(x.tot||{})[u]||0}))}</span></div>
      <div class="chs">${x.cats.map((id,ci)=>{const pt=+p[ci]||0,w=wordOf(x,u,ci);return `<span class="p${pt}" title="${esc(cName(id))}"><em>${cEmo(id)} ${esc(w||'—')}</em><b>${pt}</b></span>`}).join('')}</div></div>`}).join('');
    N.fanfare()}
  const h=host();$('scNext').textContent=last?N.t('final'):N.t('nextR');$('scNext').classList.toggle('hide',!h);$('scEnd').classList.toggle('hide',!h||last);
  $('scWait').textContent=h?'':N.t('waitH',{n:nm(room.meta.host)});N.show('score')}
$('scNext').onclick=()=>{if(!host())return;act(x=>{if(x.phase!=='score')return;if(x.ri+1>=x.rounds){x.phase='over';x.seq++;return x}
  x.ri++;x.picker=x.order[x.ri%x.order.length];x.phase='roll';['letter','t0','end','stopBy','stopAt','ans','votes','rv','rp'].forEach(k=>delete x[k]);x.seq++;return x})};
$('scEnd').onclick=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};

/* ---------- phase: over ---------- */
let recK=null;
function renderOver(x){stopLoops();fxClear();upClear();const sc={};x.order.forEach(u=>sc[nm(u)]=(x.tot||{})[u]||0);
  const list=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=list.filter(y=>y[1]===list[0][1]).map(y=>y[0]);
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0]});$('sb').innerHTML=N.board(sc);$('oArt').innerHTML=KK_ART('slf','win','art');
  if(recK!==x.seq){recK=x.seq;KK.record('slf',{players:Object.keys(sc),winners:top});N.fanfare();KK.confetti&&KK.confetti()}
  $('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host());$('oWait').textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});N.show('over')}

function sync(){st=room.st&&room.st.g==='slf'?room.st:null;if(!st){lastPh=null;rk=null;revealK=null;fxClear();upClear();paintSetup();return}
  const ph=st.phase;if(ph==='roll')renderRoll(st);else if(ph==='write')renderWrite(st);else if(ph==='review')renderReview(st);else if(ph==='score')renderScore(st);else if(ph==='over')renderOver(st);lastPh=ph}
})();
