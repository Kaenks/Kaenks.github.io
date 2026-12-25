(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W=window.QC_WORDS,CN=window.QC_CATS,LANGS=['tr','de','en'];
const CATS=['animal','job','film','food','object','place','sport','action','party','pop','winter'];
if(window.KK_ADD_PACKS)KK_ADD_PACKS(W,CN,CATS);
{const cw=KK.custom();if(cw.length>=3){W.custom={e:cw.map(x=>{x=x.replace(/[|;]/g,' ');return x+'|'+x+'|'+x}).join(';'),m:'',h:''};CN.custom=['Kendi kelimelerin','Eigene Wörter','Your words'];CATS.unshift('custom')}}
const T={
tr:{quit:'Oyundan çık',title:'Ben kimim?',tag:'Telefon alnında – herkes anlatıyor, sen tahmin ediyorsun.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',setT:'AYARLAR',timeT:'Süre',roundsT:'Tur sayısı',diffT:'Zorluk',d_e:'Kolay',d_m:'Orta',d_x:'Karışık',catsT:'KATEGORİLER',tiltT:'Eğerek oyna',tiltS:'Öne eğ: bildim · Arkaya eğ: geç (dokunmak da çalışır)',invT:'Yönü değiştir',invS:'Eğme ters çalışıyorsa aç',noTilt:'Bu cihazda eğme kullanılamıyor – dokunarak oyna.',howT:'Nasıl oynanır?',howB:'Sırası gelen telefonu ekran dışarı bakacak şekilde alnına tutar. Diğerleri kelimeyi anlatır ama söylemez. Bildiysen ekranın sağına, geçmek için soluna dokun.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',errC:'En az bir kategori seç.',dup:'zaten var.',
round:'Tur {r} / {n}',readyB:'Telefonu alnına tut, ekran diğerlerine baksın. Hazır olunca başla!',leftL:'Geç',rightL:'Bildim',leftS:'GEÇ',rightS:'BİLDİM',startT:'Başla',timeUp:'Süre doldu',fix:'Yanlış işaretlenen bir kelimeye dokunarak düzelt.',next:'Sıradaki',pts:'{n} puan',overE:'Oyun bitti',won:'{n} kazandı!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
de:{quit:'Spiel verlassen',title:'Wer bin ich?',tag:'Handy an die Stirn – alle erklären, du rätst.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',setT:'EINSTELLUNGEN',timeT:'Zeit',roundsT:'Runden',diffT:'Schwierigkeit',d_e:'Leicht',d_m:'Mittel',d_x:'Gemischt',catsT:'KATEGORIEN',tiltT:'Mit Kippen spielen',tiltS:'Nach vorne kippen: erraten · nach hinten: weiter (Tippen geht weiterhin)',invT:'Richtung tauschen',invS:'Einschalten, falls Kippen verkehrt herum reagiert',noTilt:'Kippen ist auf diesem Gerät nicht verfügbar – spiel mit Tippen.',howT:'So geht’s',howB:'Wer dran ist, hält das Handy mit dem Bildschirm nach außen an die Stirn. Die anderen erklären den Begriff, ohne ihn zu sagen. Erraten: rechts auf den Bildschirm tippen. Überspringen: links tippen.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',errC:'Wähle mindestens eine Kategorie.',dup:'gibt es schon.',
round:'Runde {r} / {n}',readyB:'Handy an die Stirn, Bildschirm zu den anderen. Los, wenn du bereit bist!',leftL:'Weiter',rightL:'Erraten',leftS:'WEITER',rightS:'ERRATEN',startT:'Los',timeUp:'Zeit ist um',fix:'Falsch markiert? Tippe auf das Wort.',next:'Nächster Spieler',pts:'{n} Punkte',overE:'Spiel vorbei',won:'{n} hat gewonnen!',tie:'Unentschieden!',settings:'Einstellungen',again:'Nochmal'},
en:{quit:'Leave game',title:'Who am I?',tag:'Phone on your forehead – everyone explains, you guess.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',setT:'SETTINGS',timeT:'Time',roundsT:'Rounds',diffT:'Difficulty',d_e:'Easy',d_m:'Medium',d_x:'Mixed',catsT:'CATEGORIES',tiltT:'Play with tilting',tiltS:'Tilt forward: got it · back: skip (tapping still works)',invT:'Swap direction',invS:'Turn on if tilting works the wrong way round',noTilt:'Tilting isn’t available on this device – play by tapping.',howT:'How to play',howB:'Whoever’s turn it is holds the phone to their forehead, screen facing out. The others explain the word without saying it. Got it: tap the right side. Skip: tap the left side.',start:'Start game',errP:'Add at least 2 players.',errC:'Choose at least one category.',dup:'already exists.',
round:'Round {r} / {n}',readyB:'Phone on your forehead, screen facing the others. Go when you’re ready!',leftL:'Skip',rightL:'Got it',leftS:'SKIP',rightS:'GOT IT',startT:'Go',timeUp:'Time’s up',fix:'Marked wrong? Tap the word.',next:'Next player',pts:'{n} points',overE:'Game over',won:'{n} wins!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const DEF={players:[],time:60,rounds:1,diff:'x',tilt:false,inv:false,cats:['animal','job','film','food','object']};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_who')||'{}'))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
/* only categories and packs this phone can pick */
S.cats=(Array.isArray(S.cats)?S.cats:[]).filter(c=>CATS.includes(c));if(!S.cats.length)S.cats=DEF.cats.slice();
{const sp=KK.players();if(sp)S.players=sp.slice(0,16);}
if(!S.players.length){for(const k of['kk_bomb','kk_imp']){try{const q=JSON.parse(localStorage.getItem(k)||'{}');if(Array.isArray(q.players)&&q.players.length){S.players=q.players.slice(0,16);break}}catch(e){}}}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_who',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const cname=c=>CN[c][LANGS.indexOf(L)];
const main=w=>w[L]||w.de||w.tr;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let G=null,VIEW='setup',timer=null;

function show(id){VIEW=id;['setup','ready','end','over'].forEach(x=>$(x).classList.toggle('hide',x!==id));$('play').classList.toggle('hide',id!=='play');$('hdr').classList.toggle('hide',id==='play');window.scrollTo(0,0)}
function applyLang(){document.documentElement.lang=L;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip))}
window.__KKSetup=a=>{S.players=a.slice();renderSetup()};
function renderSetup(){applyLang();
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)));
  $('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');
  $('tilt').checked=!!S.tilt;$('inv').checked=!!S.inv;$('invRow').classList.toggle('hide',!S.tilt);
  $('cats').innerHTML=CATS.map(c=>`<button class="pill" data-cat="${c}" aria-pressed="${S.cats.includes(c)}">${esc(cname(c))}</button>`).join('');save()}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;L=b.dataset.lang;try{localStorage.setItem('kk_lang',L)}catch(e){}renderSetup();rerender()};
$('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${t('dup')}`;else if(S.players.length<16)S.players.push(v)});$('pName').value='';$('err').textContent=msg;renderSetup();$('pName').focus()};
$('pList').onclick=e=>{const b=e.target.closest('[data-del]');if(b){S.players.splice(+b.dataset.del,1);renderSetup()}};
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;renderSetup()});
$('tilt').onchange=e=>{S.tilt=e.target.checked;renderSetup()};$('inv').onchange=e=>{S.inv=e.target.checked;save()};
$('cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;const c=b.dataset.cat;S.cats=S.cats.includes(c)?S.cats.filter(x=>x!==c):[...S.cats,c];renderSetup()};

let ac=null;function tone(f,d,v,type,delay){if(!KK.snd())return;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function buzz(p){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
let wl=null;async function wake(on){try{if(on&&!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}else if(!on&&wl){await wl.release();wl=null}}catch(e){}}

function deck(){let used=[];try{used=JSON.parse(localStorage.getItem('kk_who_used')||'[]')}catch(e){}
  const lv=S.diff==='x'?['e','m']:[S.diff];let all=[];const add=(c,l)=>((W[c]||{})[l]||'').split(';').filter(Boolean).forEach(x=>{const[tr,de,en]=x.split('|');all.push({tr,de,en,c})});
  S.cats.forEach(c=>{const n=all.length;lv.forEach(l=>add(c,l));if(all.length===n)Object.keys(W[c]||{}).forEach(l=>add(c,l))});
  let p=all.filter(w=>!used.includes(w.tr));if(p.length<20){used=[];p=all}try{localStorage.setItem('kk_who_used',JSON.stringify(used))}catch(e){}return shuffle(p)}
function markUsed(w){try{const u=JSON.parse(localStorage.getItem('kk_who_used')||'[]');u.push(w.tr);localStorage.setItem('kk_who_used',JSON.stringify(u.slice(-600)))}catch(e){}}
function start(){
  if(S.players.length<2){$('err').textContent=t('errP');show('setup');return}
  if(!S.cats.length){$('err').textContent=t('errC');show('setup');return}
  const dk=deck();if(!dk.length){$('err').textContent=t('errC');show('setup');return}
  $('err').textContent='';G={ps:KK.ordered(S.players).map(n=>({n,s:0})),turn:0,deck:dk,log:[]};showReady();
}
const cur=()=>G.ps[G.turn%G.ps.length];
function showReady(){$('rRound').textContent=t('round',{r:Math.floor(G.turn/G.ps.length)+1,n:S.rounds});$('rWho').textContent=cur().n;show('ready')}
$('startT').onclick=()=>{if(S.tilt)enableTilt();G.log=[];G.cd=true;$('card2').className='card2';$('huge').textContent='';$('wCat').textContent='';$('tsc').textContent='0';$('tnum').textContent=S.time;$('tbar').style.transform='scaleX(1)';$('tbar').classList.remove('low');
  show('play');wake(true);const cd=$('cdn');cd.classList.remove('hide');let n=3;
  const step=()=>{if(!G||!G.cd)return;if(n===0){cd.classList.add('hide');G.cd=false;G.end=Date.now()+S.time*1000;G.left=S.time;next();tone(880,.2);buzz(60);clearInterval(timer);timer=setInterval(tick,200);return}cd.textContent=n;tone(520,.12);buzz(20);n--;setTimeout(step,850)};step()};
function fit(){const el=$('huge');el.style.fontSize='';let f=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>el.clientWidth+1&&f>14){f-=2;el.style.fontSize=f+'px'}}
function next(){if(!G.deck.length)G.deck=deck();G.w=G.deck.pop();markUsed(G.w);$('huge').textContent=main(G.w);$('wCat').textContent=cname(G.w.c);fit()}
function tick(){const ms=Math.max(0,G.end-Date.now()),s=Math.ceil(ms/1000);$('tnum').textContent=s;$('tbar').style.transform=`scaleX(${ms/(S.time*1000)})`;$('tbar').classList.toggle('low',s<=10);
  if(s!==G.left){G.left=s;if(s<=5&&s>0)tone(900,.07,.08)}if(ms<=0)finish()}
let lock=false;
function mark(ok){if(!G||G.cd||G.paused||lock||VIEW!=='play')return;lock=true;G.log.push({w:G.w,ok});$('tsc').textContent=G.log.filter(l=>l.ok).length;
  $('card2').className='card2 '+(ok?'ok':'no');if(ok){tone(988,.08);tone(1319,.14,.1,'sine',.07);buzz(40)}else{tone(300,.12,.08,'triangle');buzz([20,30,20])}
  setTimeout(()=>{$('card2').className='card2';lock=false;if(VIEW==='play'&&!G.cd)next()},450)}
let tiltOn=false,armed=true,motionOk=false;
function onMotion(e){const g=e.accelerationIncludingGravity;if(!g||g.z==null)return;motionOk=true;if(!tiltOn||VIEW!=='play'||!G||G.cd||lock)return;
  const z=g.z*(S.inv?-1:1);if(Math.abs(z)<3.5){armed=true;return}if(!armed)return;if(z<-6.5){armed=false;mark(true)}else if(z>6.5){armed=false;mark(false)}}
let listening=false;
async function enableTilt(){tiltOn=true;armed=false;try{if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'){const r=await DeviceMotionEvent.requestPermission();if(r!=='granted')throw 0}
  if(!listening){addEventListener('devicemotion',onMotion);listening=true}setTimeout(()=>{if(!motionOk&&VIEW==='play'){tiltOn=false}},2500)}catch(e){tiltOn=false;$('err').textContent=t('noTilt')}}
/* leave during a turn: pause, ask, then resume or leave */
$('pX').onclick=e=>{e.stopPropagation();if(!G||VIEW!=='play'||G.paused)return;const wasCd=G.cd;G.paused=true;
  if(wasCd){G.cd=false;$('cdn').classList.add('hide')}else{clearInterval(timer);G.rem=Math.max(0,G.end-Date.now())}
  const leave=()=>{G.paused=false;G.rem=null;clearInterval(timer);tiltOn=false;wake(false);if(KK.leaveNow)KK.leaveNow();else{renderSetup();show('setup')}};
  const resume=()=>{G.paused=false;if(VIEW!=='play')return;if(wasCd){$('startT').click();return}G.end=Date.now()+(G.rem||0);G.rem=null;clearInterval(timer);timer=setInterval(tick,200)};
  if(KK.confirmLeave)KK.confirmLeave(leave,resume);else leave()};
$('zR').onclick=()=>mark(true);$('zL').onclick=()=>mark(false);
function finish(){clearInterval(timer);tiltOn=false;wake(false);tone(220,.6,.15);buzz([80,60,80]);lock=false;renderEnd();show('end')}
function renderEnd(){const p=G.log.filter(l=>l.ok).length;$('eWho').textContent=cur().n;$('ePts').textContent=t('pts',{n:p});
  $('wl').innerHTML=G.log.map((l,i)=>`<li data-i="${i}"><span>${esc(main(l.w))}</span><span class="${l.ok?'y':'n'}">${l.ok?'✓':'✗'}</span></li>`).join('')||'<li>—</li>'}
$('wl').onclick=e=>{const li=e.target.closest('li[data-i]');if(li){const l=G.log[+li.dataset.i];l.ok=!l.ok;renderEnd()}};
$('nextT').onclick=()=>{cur().s+=G.log.filter(l=>l.ok).length;G.turn++;if(G.turn>=G.ps.length*S.rounds)return over();showReady()};
function over(){const list=[...G.ps].sort((a,b)=>b.s-a.s),top=list.filter(x=>x.s===list[0].s);KK.record('who',{players:G.ps.map(p=>p.n),winners:top.map(p=>p.n)});$('oWin').textContent=top.length>1?t('tie'):t('won',{n:top[0].n});
  $('sb').innerHTML=list.map(p=>`<li><span class="r">${list.findIndex(x=>x.s===p.s)+1}</span><span class="nm">${esc(p.n)}</span><b>${p.s}</b></li>`).join('');show('over');[523,659,784,1047].forEach((f,i)=>tone(f,.25,.08,'sine',i*.13));buzz([60,40,60])}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{clearInterval(timer);if(G){G.cd=false;G.paused=false}tiltOn=false;wake(false);if(VIEW==='setup')KK.home();else{renderSetup();show('setup')}};
document.addEventListener('visibilitychange',()=>{if(!G||VIEW!=='play'||G.cd||G.paused)return;if(document.hidden){clearInterval(timer);G.rem=G.end-Date.now()}else if(G.rem!=null){G.end=Date.now()+G.rem;G.rem=null;timer=setInterval(tick,200)}});
addEventListener('resize',()=>{if(VIEW==='play')fit()});
function rerender(){if(!G)return;if(VIEW==='ready')showReady();else if(VIEW==='end')renderEnd()}
$('hm').innerHTML=KK_ART('who','','art hm');$('rArt').innerHTML=KK_ART('who');$('oArt').innerHTML=KK_ART('cup');
renderSetup();show('setup');
})();
