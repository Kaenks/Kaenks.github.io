(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W=window.QC_WORDS,CN=window.QC_CATS,LANGS=['tr','de','en'];
const CATS=['animal','food','object','place','job','sport','film','action','party','pop','winter'];
if(window.KK_ADD_PACKS)KK_ADD_PACKS(W,CN,CATS);
{const cw=KK.custom();if(cw.length>=3){W.custom={e:cw.map(x=>{x=x.replace(/[|;]/g,' ');return x+'|'+x+'|'+x}).join(';'),m:'',h:''};CN.custom=['Kendi kelimelerin','Eigene Wörter','Your words'];CATS.unshift('custom')}}
const T={
tr:{diffS:'Gizli kelimenin ne kadar zor olduğunu belirler.',tag:'Herkes kelimeyi biliyor – biri hariç. Kim o?',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',setT:'AYARLAR',impN:'Impostor sayısı',timeT:'Tartışma süresi',hint:'Impostor’a ipucu',hintS:'Impostor kategoriyi görür',catsT:'KATEGORİLER',howT:'Nasıl oynanır?',howB:'Telefon sırayla dolaşır. Herkes gizli kelimeyi görür, Impostor ise görmez. Sırayla kelimeyle ilgili tek bir şey söyleyin – çok açık olmadan. Sonra tartışın ve Impostor’u oylayın.',start:'Oyunu başlat',errP:'En az 3 oyuncu ekle.',errI:'Impostor sayısı için daha fazla oyuncu gerekli.',errC:'En az bir kategori seç.',dup:'zaten var.',
passTo:'Telefonu ver:',parS:'Paranoia: Belki de hiç Impostor yok …',noneB:'Impostor yok',trueT:'Doğru!',foolT:'Oyuna geldiniz!',noImp:'Hiç Impostor yoktu.',wrongT:'{n} masum. Hiç Impostor yoktu.',thereT:'Bir Impostor vardı: {i}',yourRole:'Rolün',nextTo:'Sıradaki: {n}',hold:'Görmek için basılı tut',holdS:'Kimse bakmasın!',holdA:'Gizli rolü görmek için basılı tut',nextP:'Gördüm, devam',nextLast:'Herkes gördü – başla',youImp:'Sen Impostor’sun!',impHint:'İpucu: {c}',impNo:'Belli etme ve kelimeyi tahmin et.',
talkT:'Tartışma başladı',starts:'{n} başlıyor',disc:'tartışma',pause:'Durdur',cont:'Devam',toVote:'Oylamaya geç',tipT:'Kural',tipB:'Sırayla kelimeyle ilgili tek bir kelime ya da cümle söyleyin. Impostor dikkatlice dinleyip uyum sağlamaya çalışır.',
voteE:'Oylama',voteT:'Impostor kim?',reveal:'Açıkla',caught:'Yakalandı!',escaped:'Kaçtı!',caughtT:'{n} gerçekten Impostor’du.',escT:'{n} masum. Impostor: {i}',wordWas:'Gizli kelime',scoreT:'PUANLAR',settings:'Ayarlar',again:'Yeni tur'},
de:{diffS:'Bestimmt, wie schwer das geheime Wort ist.',tag:'Alle kennen das Wort – bis auf einen. Wer ist es?',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',setT:'EINSTELLUNGEN',impN:'Anzahl Impostor',timeT:'Diskussionszeit',hint:'Tipp für den Impostor',hintS:'Der Impostor sieht die Kategorie',catsT:'KATEGORIEN',howT:'So geht’s',howB:'Das Handy geht reihum. Alle sehen das geheime Wort – nur der Impostor nicht. Reihum sagt jeder ein Wort dazu, ohne zu viel zu verraten. Dann diskutiert ihr und stimmt ab, wer der Impostor ist.',start:'Spiel starten',errP:'Füge mindestens 3 Spieler hinzu.',errI:'Für so viele Impostor braucht ihr mehr Spieler.',errC:'Wähle mindestens eine Kategorie.',dup:'gibt es schon.',
passTo:'Gib das Handy an',parS:'Paranoia: Vielleicht gibt es gar keinen Impostor …',noneB:'Es gibt keinen Impostor',trueT:'Richtig!',foolT:'Reingelegt!',noImp:'Es gab gar keinen Impostor.',wrongT:'{n} ist unschuldig. Es gab gar keinen Impostor.',thereT:'Es gab doch einen Impostor: {i}',yourRole:'Deine Rolle',nextTo:'Weiter an {n}',hold:'Gedrückt halten zum Ansehen',holdS:'Niemand anderes schaut hin!',holdA:'Gedrückt halten, um die geheime Rolle zu sehen',nextP:'Gesehen, weiter',nextLast:'Alle haben’s gesehen – los',youImp:'Du bist der Impostor!',impHint:'Tipp: {c}',impNo:'Lass dir nichts anmerken und errate das Wort.',
talkT:'Die Diskussion läuft',starts:'{n} fängt an',disc:'Diskussion',pause:'Pause',cont:'Weiter',toVote:'Zur Abstimmung',tipT:'Regel',tipB:'Reihum sagt jeder ein Wort oder einen kurzen Satz zum Begriff. Der Impostor hört genau zu und versucht, nicht aufzufallen.',
voteE:'Abstimmung',voteT:'Wer ist der Impostor?',reveal:'Aufdecken',caught:'Erwischt!',escaped:'Entkommen!',caughtT:'{n} war wirklich Impostor.',alsoT:'Mit dabei: {i}',escT:'{n} ist unschuldig. Impostor: {i}',wordWas:'Das geheime Wort',scoreT:'PUNKTE',settings:'Einstellungen',again:'Neue Runde'},
en:{diffS:'Sets how hard the secret word is.',tag:'Everyone knows the word – except one. Who is it?',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',setT:'SETTINGS',impN:'Number of impostors',timeT:'Discussion time',hint:'Hint for the impostor',hintS:'The impostor sees the category',catsT:'CATEGORIES',howT:'How to play',howB:'Pass the phone around. Everyone sees the secret word – except the impostor. Take turns saying one thing about it without giving too much away. Then discuss and vote for the impostor.',start:'Start game',errP:'Add at least 3 players.',errI:'You need more players for that many impostors.',errC:'Choose at least one category.',dup:'already exists.',
passTo:'Pass the phone to',parS:'Paranoia: maybe there is no impostor at all …',noneB:'There is no impostor',trueT:'Correct!',foolT:'Fooled!',noImp:'There was no impostor.',wrongT:'{n} is innocent. There was no impostor.',thereT:'There was an impostor: {i}',yourRole:'Your role',nextTo:'Pass to {n}',hold:'Press and hold to look',holdS:'Nobody else looks!',holdA:'Press and hold to see your secret role',nextP:'Seen it, next',nextLast:'Everyone’s seen it – go',youImp:'You are the impostor!',impHint:'Hint: {c}',impNo:'Don’t give yourself away and guess the word.',
talkT:'Discussion time',starts:'{n} starts',disc:'discussion',pause:'Pause',cont:'Resume',toVote:'Go to vote',tipT:'Rule',tipB:'Take turns saying one word or a short phrase about the word. The impostor listens closely and tries to blend in.',
voteE:'Vote',voteT:'Who is the impostor?',reveal:'Reveal',caught:'Caught!',escaped:'Got away!',caughtT:'{n} really was an impostor.',alsoT:'Also in on it: {i}',escT:'{n} is innocent. Impostor: {i}',wordWas:'The secret word',scoreT:'SCORES',settings:'Settings',again:'New round'}};
const DEF={diff:'m',players:[],imp:1,time:180,hint:true,cats:['animal','food','object','place','job'],scores:{}};
for(const l in T)Object.assign(T[l],KK.DIFFT[l]);
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_imp')||'{}'))}catch(e){S={...DEF}}
/* only categories and packs this phone can pick */
S.cats=(Array.isArray(S.cats)?S.cats:[]).filter(c=>CATS.includes(c));if(!S.cats.length)S.cats=DEF.cats.slice();
{const sp=KK.players();if(sp)S.players=sp.slice(0,16);else if(!S.players.length){try{const q=JSON.parse(localStorage.getItem('qc_v6')||'{}');if(Array.isArray(q.players))S.players=q.players.map(p=>p.n).slice(0,16)}catch(e){}}}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_imp',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const cname=c=>CN[c][LANGS.indexOf(L)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let R=null,VIEW='setup',timer=null;

function show(id){VIEW=id;['setup','pass','talk','vote','result'].forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)}
function applyLang(){document.documentElement.lang=L;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip))}
window.__KKSetup=a=>{S.players=a.slice();renderSetup()};
function renderSetup(){
  applyLang();
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)));
  $('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');
  $('hint').checked=S.hint;
  $('cats').innerHTML=CATS.map(c=>`<button class="pill" data-cat="${c}" aria-pressed="${S.cats.includes(c)}">${esc(cname(c))}</button>`).join('');
  save();
}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;L=b.dataset.lang;try{localStorage.setItem('kk_lang',L)}catch(e){}renderSetup();rerender()};
$('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>KK.cleanName(x)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${t('dup')}`;else if(S.players.length<16)S.players.push(v)});$('pName').value='';$('err').textContent=msg;renderSetup();$('pName').focus()};
$('pList').onclick=e=>{const b=e.target.closest('[data-del]');if(b){S.players.splice(+b.dataset.del,1);renderSetup()}};
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(b){S[g.dataset.k]=isNaN(+b.dataset.v)?b.dataset.v:+b.dataset.v;renderSetup()}});
$('hint').onchange=e=>{S.hint=e.target.checked;save()};
$('cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;const c=b.dataset.cat;S.cats=S.cats.includes(c)?S.cats.filter(x=>x!==c):[...S.cats,c];renderSetup()};

/* sound */
let ac=null;function tone(f,d,v,delay){if(!KK.snd())return;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(delay||0);o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function buzz(p){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}

/* round */
function pickWord(){
  let used=[];try{used=JSON.parse(localStorage.getItem('kk_imp_used')||'[]')}catch(e){}
  let all=[];const add=(c,l)=>((W[c]||{})[l]||'').split(';').filter(Boolean).forEach(x=>{const[tr,de,en]=x.split('|');all.push({tr,de,en,c})});
  /* packs and own words only have one level: they are always in */
  S.cats.forEach(c=>{const n=all.length;({e:['e'],h:['m','h']}[S.diff]||['e','m']).forEach(l=>add(c,l));if(all.length===n)Object.keys(W[c]||{}).forEach(l=>add(c,l))});
  let p=all.filter(w=>!used.includes(w.tr));if(!p.length){used=used.slice(-40);p=all.filter(w=>!used.includes(w.tr));if(!p.length)p=all}
  const w=p[Math.floor(Math.random()*p.length)];if(!w)return null;used.push(w.tr);try{localStorage.setItem('kk_imp_used',JSON.stringify(used.slice(-400)))}catch(e){}
  return w;
}
/* paranoia (0): usually one impostor, sometimes none. NONE is the extra answer in the vote. */
const NONE='-none-',impN=()=>S.imp||(Math.random()<.35?0:1);
function resText(caught,imps,who){if(!imps.length)return caught?[t('trueT'),t('noImp')]:[t('foolT'),who&&who!==NONE?t('wrongT',{n:who}):t('noImp')];
  const rest=imps.filter(n=>n!==who);return caught?[t('caught'),t('caughtT',{n:who})+(rest.length?' '+t('alsoT',{i:rest.join(', ')}):'')]:[t('escaped'),who===NONE?t('thereT',{i:imps.join(', ')}):t('escT',{n:who,i:imps.join(', ')})]}
function startRound(){
  if(S.players.length<3){$('err').textContent=t('errP');show('setup');return}
  if(S.players.length-S.imp<2){$('err').textContent=t('errI');show('setup');return}
  if(!S.cats.length){$('err').textContent=t('errC');show('setup');return}
  $('err').textContent='';
  const order=KK.ordered(S.players),imps=shuffle(order.slice()).slice(0,impN()),w=pickWord();
  if(!w){$('err').textContent=t('errC');show('setup');return}
  R={order,imps,w,i:0,seen:false,par:!S.imp,vote:null,left:S.time,starter:order[Math.floor(Math.random()*order.length)]};
  showPass();
}
function showPass(){
  const n=R.order[R.i];R.seen=false;$('passName').textContent=n;$('vault').classList.remove('open');
  $('dots').innerHTML=R.order.map((_,i)=>`<i class="${i<=R.i?'on':''}"></i>`).join('');
  const imp=R.imps.includes(n),word=R.w[L]||R.w.de||R.w.tr;
  paintSecret(imp,word,cname(R.w.c),S.hint);
  $('nextP').disabled=true;$('nextP').textContent=R.i===R.order.length-1?t('nextLast'):t('nextTo',{n:R.order[R.i+1]});show('pass');fitWord();
}
/* both roles use the same dark card and the same sound, so neither light nor noise gives anyone away */
const RI={crew:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M8.5 12.5l2.500 2.500 4.500-5"/></svg>'};
function paintSecret(imp,word,cat,hint){const e=$('secret');e.className='secret '+(imp?'imp':'crew');
  e.innerHTML=`<div class="ric">${imp?KK_ART('imp'):RI.crew}</div><small>${esc(t('yourRole'))}</small><div class="rn">${imp?'Impostor':'Crew'}</div>`+(imp?`<div class="wd">${esc(hint?t('impHint',{c:cat}):'???')}</div><div class="hn">${esc(t('impNo'))}</div>`:`<div class="wd">${esc(word)}</div><div class="hn">${esc(cat)}</div>`)}
function fitWord(){const el=$('secret').querySelector('.wd');if(!el)return;el.style.fontSize='';let f=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>el.clientWidth+1&&f>12){f-=1;el.style.fontSize=f+'px'}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(VIEW==='pass')fitWord()});
addEventListener('resize',()=>{if(VIEW==='pass')fitWord()});
const open=e=>{if(e)e.preventDefault();if(!R)return;$('vault').classList.add('open');if(!R.seen){R.seen=true;buzz(25)}if(!R.done)$('nextP').disabled=false};
const close=()=>$('vault').classList.remove('open');
$('vault').addEventListener('pointerdown',e=>{try{$('vault').setPointerCapture(e.pointerId)}catch(x){}open(e)});document.addEventListener('visibilitychange',close);addEventListener('blur',close);['pointerup','pointercancel','lostpointercapture'].forEach(ev=>$('vault').addEventListener(ev,close));
$('vault').addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')open(e)});$('vault').addEventListener('keyup',close);
$('vault').addEventListener('contextmenu',e=>e.preventDefault());
$('nextP').onclick=()=>{close();if(R.i<R.order.length-1){R.i++;showPass()}else startTalk()};
function fmt(s){return S.time?`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:'∞'}
function paintTalk(){$('starter').textContent=t('starts',{n:R.starter});$('tm').textContent=fmt(R.left);$('arc').setAttribute('stroke-dashoffset',S.time?289*(1-R.left/S.time):0);$('tPause').textContent=t(R.paused?'cont':'pause')}
function startTalk(){R.paused=false;R.left=S.time;paintTalk();show('talk');tone(880,.2);clearInterval(timer);if(S.time)timer=setInterval(tickT,1000)}
function tickT(){if(R.paused)return;R.left--;if(R.left<=10&&R.left>0)tone(900,.06,.06);paintTalk();if(R.left<=0){clearInterval(timer);tone(300,.5,.15);buzz([80,60,80]);toVote()}}
$('tPause').onclick=()=>{R.paused=!R.paused;paintTalk()};
function toVote(){clearInterval(timer);R.vote=null;paintVote();show('vote')}
$('toVote').onclick=toVote;
function paintVote(){$('vgrid').innerHTML=R.order.map(n=>`<button class="glass${R.vote===n?' on':''}" data-v="${esc(n)}">${esc(n)}</button>`).join('')+(R.par?`<button class="glass vnone${R.vote===NONE?' on':''}" data-v="${NONE}">${esc(t('noneB'))}</button>`:'');$('reveal').disabled=!R.vote}
$('vgrid').onclick=e=>{const b=e.target.closest('[data-v]');if(b){R.vote=b.dataset.v;paintVote()}};
$('reveal').onclick=()=>{
  const caught=R.imps.length?R.imps.includes(R.vote):R.vote===NONE;R.caught=caught;
  S.players.forEach(n=>{if(S.scores[n]==null)S.scores[n]=0});
  R.gain={};
  if(caught)R.order.forEach(n=>{if(!R.imps.includes(n)){S.scores[n]+=1;R.gain[n]=1}});
  else R.imps.forEach(n=>{S.scores[n]+=2;R.gain[n]=2});
  save();KK.record('imp',{players:S.players.slice(),winners:R.caught?S.players.filter(n=>!R.imps.includes(n)):R.imps.slice()});paintResult();show('result');
  if(caught){[660,880,1175].forEach((f,i)=>tone(f,.2,.1,i*.12));buzz(60)}else{tone(330,.3,.12);tone(220,.5,.12,.25);buzz([80,50,80])}
};
let paintResult=()=>{
  const c=R.caught;$('rM').innerHTML=KK_ART('imp',c?'caught':'');{const x=resText(c,R.imps,R.vote);$('rTitle').textContent=x[0];$('rText').textContent=x[1]}$('rTitle').style.color=c?'var(--grn)':'var(--red)';
  $('rWord').textContent=R.w[L]||R.w.de||R.w.tr;
  const list=S.players.map(n=>[n,S.scores[n]||0]).sort((a,b)=>b[1]-a[1]);
  $('sb').innerHTML=list.map(([n,s])=>`<li><span class="r">${list.findIndex(x=>x[1]===s)+1}</span><span class="nm">${esc(n)}</span>${R.gain[n]?`<span class="plus">+${R.gain[n]}</span>`:''}<b>${s}</b></li>`).join('');
}
{const b=document.createElement('button');b.type='button';b.className='koskip';b.id='scR';b.style.margin='14px auto 6px';b.style.padding='0 18px';b.textContent={de:'Punkte zurücksetzen',tr:'Puanları sıfırla',en:'Reset scores'}[L]||'';$('sb').after(b);b.onclick=()=>{S.scores={};R.gain={};save();paintResult();b.classList.add('hide')};const p0=paintResult;paintResult=()=>{p0();b.classList.toggle('hide',!Object.values(S.scores).some(x=>x>0))};if(window.KO&&KO.code)b.remove()}
$('again').onclick=startRound;$('go').onclick=startRound;
$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{clearInterval(timer);if(VIEW==='setup')KK.home();else{renderSetup();show('setup')}};
function rerender(){if(!R)return;if(VIEW==='pass')showPass();else if(VIEW==='talk')paintTalk();else if(VIEW==='vote')paintVote();else if(VIEW==='result')paintResult()}
$('hm').innerHTML=KK_ART('imp','','art hm');$('lockM').innerHTML=KK_ART('imp');
if(window.KO&&KO.code){applyLang();online()}else{renderSetup();show('setup')}

/* ================= online: everyone sees their own secret role ================= */
function online(){
  const OT={de:{role:'Deine geheime Rolle',seen:'Gesehen ✓',seenOk:'Rolle gesehen ✓',seenN:'{a}/{b} haben ihre Rolle gesehen',vote:'Abstimmen',voted:'Abgestimmt ✓',votedN:'{a}/{b} haben abgestimmt',force:'Jetzt auflösen',self:'Du kannst nicht für dich selbst stimmen',tieT:'Gleichstand – der Impostor entkommt!',votesFor:'{n} Stimmen'},
    tr:{role:'Gizli rolün',seen:'Gördüm ✓',seenOk:'Rol görüldü ✓',seenN:'{a}/{b} rolünü gördü',vote:'Oy ver',voted:'Oy verildi ✓',votedN:'{a}/{b} oy verdi',force:'Şimdi açıkla',self:'Kendine oy veremezsin',tieT:'Beraberlik – Impostor kaçtı!',votesFor:'{n} oy'},
    en:{role:'Your secret role',seen:'Seen it ✓',seenOk:'Role seen ✓',seenN:'{a}/{b} have seen their role',vote:'Vote',voted:'Voted ✓',votedN:'{a}/{b} have voted',force:'Reveal now',self:'You can’t vote for yourself',tieT:'Tie – the impostor got away!',votesFor:'{n} votes'}};
  const o=(k,x)=>{let v=(OT[L]||OT.de)[k]||k;if(x)for(const y in x)v=v.split('{'+y+'}').join(x[y]);return v};
  const C=KO.code;let room=null,st=null,myVote=null,lastPh=null,resK=null,tmr=null;
  const nm=id=>KO.name(room,id),on=id=>KO.online(room,id),host=()=>KO.isHost(room);
  const wS=KO.mk('div','kowait',$('go')),wP=KO.mk('div','kowait',$('nextP')),wT=KO.mk('div','kowait',document.querySelector('#talk .row2')),wV=KO.mk('div','kowait',$('reveal')),wR=KO.mk('div','kowait',document.querySelector('#result .row2'));
  const force=document.createElement('button');force.className='koskip hide';wV.after(force);force.textContent=o('force');
  $('toSetup').removeAttribute('data-i');
  const act=fn=>KO.act(C,x=>{if(!x||x.g!=='imp')return;if(!x.imps)x.imps=[];return fn(x)});
  const lobby=KO.boot('imp',r=>{room=r;sync()});$('back').onclick=lobby;
  /* setup (host only) */
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;S[g.dataset.k]=isNaN(+b.dataset.v)?b.dataset.v:+b.dataset.v;cfg()});
  $('hint').onchange=e=>{if(!host()){e.target.checked=S.hint;return}S.hint=e.target.checked;cfg()};
  $('cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b||!host())return;const c=b.dataset.cat;S.cats=S.cats.includes(c)?S.cats.filter(x=>x!==c):[...S.cats,c];cfg()};
  function cfg(){try{localStorage.setItem('kk_imp',JSON.stringify(S))}catch(e){}KO.setMeta(C,{cfg:{imp:S.imp,time:S.time,hint:S.hint,diff:S.diff,cats:S.cats}});paintSetup()}
  function newRound(keep){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);
    if(ids.length<3){$('err').textContent=t('errP');return}if(ids.length-S.imp<2){$('err').textContent=t('errI');return}if(!S.cats.length){$('err').textContent=t('errC');return}$('err').textContent='';
    const sc=keep&&st&&st.sc?st.sc:{};ids.forEach(id=>{if(sc[id]==null)sc[id]=0});
    KO.setSt(C,{g:'imp',seq:1,order:ids,imps:shuffle(ids.slice()).slice(0,impN()),par:!S.imp,w:pickWord(),hint:!!S.hint,time:S.time,phase:'role',seen:{},votes:{},sc,starter:ids[Math.floor(Math.random()*ids.length)]})}
  $('go').onclick=()=>{if(host())newRound(false)};$('again').onclick=()=>{if(host())newRound(true)};
  $('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.toLobby(C)};
  /* role: hold to look at your own secret */
  $('nextP').onclick=()=>{close();act(x=>{x.seen=x.seen||{};if(x.phase!=='role'||x.seen[KO.uid])return;x.seen[KO.uid]=true;const need=x.order.filter(id=>on(id));if(need.every(id=>x.seen[id])){x.phase='talk';x.t0=KO.now()}x.seq++;return x})};
  $('toVote').onclick=()=>{if(host())act(x=>{if(x.phase!=='talk')return;x.phase='vote';x.seq++;return x})};
  $('tPause').classList.add('hide');
  $('vgrid').onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!st||st.phase!=='vote'||(st.votes||{})[KO.uid])return;if(b.dataset.v===KO.uid){wV.textContent=o('self');return}myVote=b.dataset.v;paintVote()};
  function tally(x){const c={};Object.values(x.votes||{}).forEach(v=>{c[v]=(c[v]||0)+1});const mx=Math.max(0,...Object.values(c));const top=Object.keys(c).filter(k=>c[k]===mx);return {c,top}}
  function finish(x){const {c,top}=tally(x);const caught=top.length===1&&(x.imps.length?x.imps.includes(top[0]):top[0]===NONE);x.res={caught,top:top.length===1?top[0]:null,c,tie:top.length>1};x.gain={};
    x.sc=x.sc||{};if(caught)x.order.forEach(id=>{if(!x.imps.includes(id)){x.sc[id]=(x.sc[id]||0)+1;x.gain[id]=1}});else x.imps.forEach(id=>{x.sc[id]=(x.sc[id]||0)+2;x.gain[id]=2});x.phase='result';x.seq++;return x}
  $('reveal').onclick=()=>{if(!myVote||!st||st.phase!=='vote')return;const v=myVote;act(x=>{if(x.phase!=='vote')return;x.votes=x.votes||{};if(x.votes[KO.uid])return;x.votes[KO.uid]=v;const need=x.order.filter(id=>on(id));if(need.every(id=>x.votes[id]))return finish(x);x.seq++;return x})};
  force.onclick=()=>{if(host())act(x=>{if(x.phase!=='vote'||!Object.keys(x.votes||{}).length)return;return finish(x)})};
  function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{imp:S.imp,time:S.time,hint:S.hint,diff:S.diff,cats:S.cats});if(!h&&c){S.imp=c.imp!=null?c.imp:S.imp;S.time=c.time!=null?c.time:S.time;S.hint=!!c.hint;S.diff=c.diff||S.diff;S.cats=c.cats||S.cats}
    applyLang();document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v);b.disabled=!h}));
    $('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');$('hint').checked=S.hint;$('hint').disabled=!h;
    $('cats').innerHTML=CATS.map(c=>`<button class="pill" data-cat="${c}" aria-pressed="${S.cats.includes(c)}" ${h?'':'disabled'}>${esc(cname(c))}</button>`).join('');
    $('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});show('setup')}
  function paintRole(){const imp=st.imps.includes(KO.uid),word=st.w[L]||st.w.de||st.w.tr,seen=!!(st.seen||{})[KO.uid];
    document.querySelector('#pass .eyebrow')&&(document.querySelector('#pass .eyebrow').textContent='');$('passName').textContent=o('role');
    paintSecret(imp,word,cname(st.w.c),st.hint);
    const need=st.order.filter(id=>on(id)),n=need.filter(id=>(st.seen||{})[id]).length;
    $('dots').innerHTML=st.order.map(id=>`<i class="${(st.seen||{})[id]?'on':''}"></i>`).join('');
    if(R)R.done=seen;$('nextP').textContent=seen?o('seenOk'):o('seen');$('nextP').disabled=seen||!(R&&R.seen);
    if(need.length&&n>=need.length)KO.move(room,'r'+st.seq,()=>act(x=>{if(x.phase!=='role')return;x.phase='talk';x.t0=KO.now();x.seq++;return x}));else KO.moveOff();wP.textContent=o('seenN',{a:n,b:need.length});show('pass');fitWord()}
  function paintTalk2(){clearInterval(tmr);const tick=()=>{const left=st.time?Math.max(0,Math.ceil((st.t0+st.time*1000-KO.now())/1000)):0;
      $('starter').textContent=t('starts',{n:nm(st.starter)});$('tm').textContent=st.time?`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`:'∞';$('arc').setAttribute('stroke-dashoffset',st.time?289*(1-left/st.time):0);
      if(st.time&&left<=10&&left>0)tone(900,.06,.06);
      if(st.time&&left<=0){clearInterval(tmr);const q=st.seq;act(x=>{if(x.phase!=='talk'||x.seq!==q)return;x.phase='vote';x.seq++;return x})}};
    tick();if(st.time)tmr=setInterval(tick,1000);$('toVote').classList.toggle('hide',!host());wT.textContent=host()?'':'';show('talk')}
  function paintVote(){const voted=(st.votes||{})[KO.uid];if(voted)myVote=voted;
    $('vgrid').innerHTML=st.order.map(id=>`<button class="glass${myVote===id?' on':''}" data-v="${id}" ${voted||id===KO.uid?'disabled':''}>${esc(nm(id))}${(st.votes||{})[id]?' ✓':''}</button>`).join('')+(st.par?`<button class="glass vnone${myVote===NONE?' on':''}" data-v="${NONE}" ${voted?'disabled':''}>${esc(t('noneB'))}</button>`:'');
    const need=st.order.filter(id=>on(id)),n=need.filter(id=>(st.votes||{})[id]).length;
    $('reveal').textContent=voted?o('voted'):o('vote');$('reveal').disabled=!!voted||!myVote;wV.textContent=o('votedN',{a:n,b:need.length});
    force.classList.toggle('hide',!(host()&&n>0));if(n&&n>=need.length)KO.move(room,'v'+st.seq,()=>force.onclick());else KO.moveOff();show('vote')}
  function paintRes(){const r=st.res||{},c=r.caught;$('rM').innerHTML=KK_ART('imp',c?'caught':'');const imps=st.imps.map(nm),x=resText(c,imps,r.top===NONE?NONE:r.top?nm(r.top):null);$('rTitle').textContent=x[0];$('rTitle').style.color=c?'var(--grn)':'var(--red)';
    $('rText').textContent=r.tie?(imps.length?o('tieT')+' Impostor: '+imps.join(', '):t('noImp')):x[1];$('rWord').textContent=st.w[L]||st.w.de||st.w.tr;
    const list=st.order.map(id=>[id,(st.sc||{})[id]||0]).sort((a,b)=>b[1]-a[1]);
    $('sb').innerHTML=list.map(([id,v])=>`<li><span class="r">${list.findIndex(x=>x[1]===v)+1}</span><span class="nm">${esc(nm(id))} <small style="opacity:.55">${esc(o('votesFor',{n:(r.c||{})[id]||0}))}</small></span>${(st.gain||{})[id]?`<span class="plus">+${st.gain[id]}</span>`:''}<b>${v}</b></li>`).join('');
    if(resK!==st.seq){resK=st.seq;KK.record('imp',{players:st.order.map(nm),winners:(c?st.order.filter(id=>!st.imps.includes(id)):st.imps).map(nm)});if(lastPh&&lastPh!=='result'){if(c){[660,880,1175].forEach((f,i)=>tone(f,.2,.1,i*.12));buzz(60)}else{tone(330,.3,.12);tone(220,.5,.12,.25);buzz([80,50,80])}}}
    $('toSetup').textContent=KO.t('lobby');document.querySelector('#result .row2').classList.toggle('hide',!host());wR.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});show('result')}
  function sync(){st=room.st&&room.st.g==='imp'?room.st:null;if(st&&!st.imps)st.imps=[];/* the server does not store empty lists */if(!st){clearInterval(tmr);lastPh=null;myVote=null;R=null;paintSetup();return}
    if(st.phase==='role'){if(lastPh!=='role'){R={seen:false};st.seq0=st.seq;myVote=null}paintRole();if(lastPh!=='role')KO.turnPing(true)}
    else if(st.phase==='talk'){if(lastPh!=='talk'){tone(880,.2)}paintTalk2()}
    else if(st.phase==='vote'){clearInterval(tmr);if(lastPh!=='vote'){myVote=null;buzz([80,60,80])}paintVote()}
    else if(st.phase==='result'){clearInterval(tmr);paintRes()}
    lastPh=st.phase}
}
})();
