(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W=window.QC_WORDS,CN=window.QC_CATS,LANGS=['tr','de','en'];
const CATS=['animal','food','object','place','job','sport','film','action','party','pop','winter'];
if(window.KK_ADD_PACKS)KK_ADD_PACKS(W,CN,CATS);
{const cw=KK.custom();if(cw.length>=3){W.custom={e:cw.map(x=>{x=x.replace(/[|;]/g,' ');return x+'|'+x+'|'+x}).join(';'),m:'',h:''};CN.custom=['Kendi kelimelerin','Eigene Wörter','Your words'];CATS.unshift('custom')}}
const T={
tr:{tag:'Herkes kelimeyi biliyor – biri hariç. Kim o?',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',setT:'AYARLAR',impN:'Impostor sayısı',timeT:'Tartışma süresi',hint:'Impostor’a ipucu',hintS:'Impostor kategoriyi görür',catsT:'KATEGORİLER',howT:'Nasıl oynanır?',howB:'Telefon sırayla dolaşır. Herkes gizli kelimeyi görür, Impostor ise görmez. Sırayla kelimeyle ilgili tek bir şey söyleyin – çok açık olmadan. Sonra tartışın ve Impostor’u oylayın.',start:'Oyunu başlat',errP:'En az 3 oyuncu ekle.',errI:'Impostor sayısı için daha fazla oyuncu gerekli.',errC:'En az bir kategori seç.',dup:'zaten var.',
passTo:'Telefonu ver:',hold:'Görmek için basılı tut',holdS:'Kimse bakmasın!',holdA:'Gizli rolü görmek için basılı tut',nextP:'Gördüm, devam',nextLast:'Herkes gördü – başla',youImp:'Sen Impostor’sun!',impHint:'İpucu: {c}',impNo:'Belli etme ve kelimeyi tahmin et.',
talkT:'Tartışma başladı',starts:'{n} başlıyor',disc:'tartışma',pause:'Durdur',cont:'Devam',toVote:'Oylamaya geç',tipT:'Kural',tipB:'Sırayla kelimeyle ilgili tek bir kelime ya da cümle söyleyin. Impostor dikkatlice dinleyip uyum sağlamaya çalışır.',
voteE:'Oylama',voteT:'Impostor kim?',reveal:'Açıkla',caught:'Yakalandı!',escaped:'Kaçtı!',caughtT:'{n} gerçekten Impostor’du.',escT:'{n} masum. Impostor: {i}',wordWas:'Gizli kelime',scoreT:'PUANLAR',settings:'Ayarlar',again:'Yeni tur'},
de:{tag:'Alle kennen das Wort – bis auf einen. Wer ist es?',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',setT:'EINSTELLUNGEN',impN:'Anzahl Impostor',timeT:'Diskussionszeit',hint:'Tipp für den Impostor',hintS:'Der Impostor sieht die Kategorie',catsT:'KATEGORIEN',howT:'So geht’s',howB:'Das Handy geht reihum. Alle sehen das geheime Wort – nur der Impostor nicht. Reihum sagt jeder ein Wort dazu, ohne zu viel zu verraten. Dann diskutiert ihr und stimmt ab, wer der Impostor ist.',start:'Spiel starten',errP:'Füge mindestens 3 Spieler hinzu.',errI:'Für so viele Impostor braucht ihr mehr Spieler.',errC:'Wähle mindestens eine Kategorie.',dup:'gibt es schon.',
passTo:'Gib das Handy an',hold:'Gedrückt halten zum Ansehen',holdS:'Niemand anderes schaut hin!',holdA:'Gedrückt halten, um die geheime Rolle zu sehen',nextP:'Gesehen, weiter',nextLast:'Alle haben’s gesehen – los',youImp:'Du bist der Impostor!',impHint:'Tipp: {c}',impNo:'Lass dir nichts anmerken und errate das Wort.',
talkT:'Die Diskussion läuft',starts:'{n} fängt an',disc:'Diskussion',pause:'Pause',cont:'Weiter',toVote:'Zur Abstimmung',tipT:'Regel',tipB:'Reihum sagt jeder ein Wort oder einen kurzen Satz zum Begriff. Der Impostor hört genau zu und versucht, nicht aufzufallen.',
voteE:'Abstimmung',voteT:'Wer ist der Impostor?',reveal:'Aufdecken',caught:'Erwischt!',escaped:'Entkommen!',caughtT:'{n} war wirklich der Impostor.',escT:'{n} ist unschuldig. Impostor: {i}',wordWas:'Das geheime Wort',scoreT:'PUNKTE',settings:'Einstellungen',again:'Neue Runde'},
en:{tag:'Everyone knows the word – except one. Who is it?',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',setT:'SETTINGS',impN:'Number of impostors',timeT:'Discussion time',hint:'Hint for the impostor',hintS:'The impostor sees the category',catsT:'CATEGORIES',howT:'How to play',howB:'Pass the phone around. Everyone sees the secret word – except the impostor. Take turns saying one thing about it without giving too much away. Then discuss and vote for the impostor.',start:'Start game',errP:'Add at least 3 players.',errI:'You need more players for that many impostors.',errC:'Choose at least one category.',dup:'already exists.',
passTo:'Pass the phone to',hold:'Press and hold to look',holdS:'Nobody else looks!',holdA:'Press and hold to see your secret role',nextP:'Seen it, next',nextLast:'Everyone’s seen it – go',youImp:'You are the impostor!',impHint:'Hint: {c}',impNo:'Don’t give yourself away and guess the word.',
talkT:'Discussion time',starts:'{n} starts',disc:'discussion',pause:'Pause',cont:'Resume',toVote:'Go to vote',tipT:'Rule',tipB:'Take turns saying one word or a short phrase about the word. The impostor listens closely and tries to blend in.',
voteE:'Vote',voteT:'Who is the impostor?',reveal:'Reveal',caught:'Caught!',escaped:'Got away!',caughtT:'{n} really was the impostor.',escT:'{n} is innocent. Impostor: {i}',wordWas:'The secret word',scoreT:'SCORES',settings:'Settings',again:'New round'}};
const DEF={players:[],imp:1,time:180,hint:true,cats:['animal','food','object','place','job'],scores:{}};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_imp')||'{}'))}catch(e){S={...DEF}}
{const sp=KK.players();if(sp)S.players=sp.slice(0,12);else if(!S.players.length){try{const q=JSON.parse(localStorage.getItem('qc_v6')||'{}');if(Array.isArray(q.players))S.players=q.players.map(p=>p.n).slice(0,12)}catch(e){}}}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_imp',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const cname=c=>CN[c][LANGS.indexOf(L)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let R=null,VIEW='setup',timer=null;

function show(id){VIEW=id;['setup','pass','talk','vote','result'].forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)}
function applyLang(){document.documentElement.lang=L;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip))}
function renderSetup(){
  applyLang();
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)));
  $('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');
  $('hint').checked=S.hint;
  $('cats').innerHTML=CATS.map(c=>`<button class="pill" data-cat="${c}" aria-pressed="${S.cats.includes(c)}">${esc(cname(c))}</button>`).join('');
  save();
}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;L=b.dataset.lang;try{localStorage.setItem('kk_lang',L)}catch(e){}renderSetup();rerender()};
$('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${t('dup')}`;else if(S.players.length<12)S.players.push(v)});$('pName').value='';$('err').textContent=msg;renderSetup();$('pName').focus()};
$('pList').onclick=e=>{const b=e.target.closest('[data-del]');if(b){S.players.splice(+b.dataset.del,1);renderSetup()}};
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(b){S[g.dataset.k]=+b.dataset.v;renderSetup()}});
$('hint').onchange=e=>{S.hint=e.target.checked;save()};
$('cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;const c=b.dataset.cat;S.cats=S.cats.includes(c)?S.cats.filter(x=>x!==c):[...S.cats,c];renderSetup()};

/* sound */
let ac=null;function tone(f,d,v,delay){if(!KK.snd())return;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(delay||0);o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function buzz(p){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}

/* round */
function pickWord(){
  let used=[];try{used=JSON.parse(localStorage.getItem('kk_imp_used')||'[]')}catch(e){}
  let all=[];S.cats.forEach(c=>['e','m'].forEach(l=>((W[c]||{})[l]||'').split(';').filter(Boolean).forEach(x=>{const[tr,de,en]=x.split('|');all.push({tr,de,en,c})})));
  let p=all.filter(w=>!used.includes(w.tr));if(!p.length){used=[];p=all}
  const w=p[Math.floor(Math.random()*p.length)];used.push(w.tr);try{localStorage.setItem('kk_imp_used',JSON.stringify(used.slice(-400)))}catch(e){}
  return w;
}
function startRound(){
  if(S.players.length<3){$('err').textContent=t('errP');show('setup');return}
  if(S.players.length-S.imp<2){$('err').textContent=t('errI');show('setup');return}
  if(!S.cats.length){$('err').textContent=t('errC');show('setup');return}
  $('err').textContent='';
  const order=S.players.slice(),imps=shuffle(order.slice()).slice(0,S.imp);
  R={order,imps,w:pickWord(),i:0,seen:false,vote:null,left:S.time,starter:order[Math.floor(Math.random()*order.length)]};
  showPass();
}
function showPass(){
  const n=R.order[R.i];R.seen=false;$('passName').textContent=n;$('vault').classList.remove('open');
  $('dots').innerHTML=R.order.map((_,i)=>`<i class="${i<=R.i?'on':''}"></i>`).join('');
  const imp=R.imps.includes(n),word=R.w[L]||R.w.de||R.w.tr;
  $('secret').className='secret'+(imp?' imp':'');
  $('secret').innerHTML=imp?`<div class="wd">IMPOSTOR</div>${S.hint?`<div class="hn">${esc(t('impHint',{c:cname(R.w.c)}))}</div>`:''}`:`<div class="cat">${esc(cname(R.w.c))}</div><div class="wd">${esc(word)}</div>`;
  $('nextP').disabled=true;$('nextP').textContent=t(R.i===R.order.length-1?'nextLast':'nextP');show('pass');fitWord();
}
function fitWord(){const el=$('secret').querySelector('.wd');if(!el)return;el.style.fontSize='';let f=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>el.clientWidth+1&&f>12){f-=1;el.style.fontSize=f+'px'}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(VIEW==='pass')fitWord()});
addEventListener('resize',()=>{if(VIEW==='pass')fitWord()});
const open=e=>{if(e)e.preventDefault();$('vault').classList.add('open');if(!R.seen){R.seen=true;buzz(25)}$('nextP').disabled=false};
const close=()=>$('vault').classList.remove('open');
$('vault').addEventListener('pointerdown',open);['pointerup','pointerleave','pointercancel'].forEach(ev=>$('vault').addEventListener(ev,close));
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
function paintVote(){$('vgrid').innerHTML=R.order.map(n=>`<button class="glass${R.vote===n?' on':''}" data-v="${esc(n)}">${esc(n)}</button>`).join('');$('reveal').disabled=!R.vote}
$('vgrid').onclick=e=>{const b=e.target.closest('[data-v]');if(b){R.vote=b.dataset.v;paintVote()}};
$('reveal').onclick=()=>{
  const caught=R.imps.includes(R.vote);R.caught=caught;
  S.players.forEach(n=>{if(S.scores[n]==null)S.scores[n]=0});
  R.gain={};
  if(caught)R.order.forEach(n=>{if(!R.imps.includes(n)){S.scores[n]+=1;R.gain[n]=1}});
  else R.imps.forEach(n=>{S.scores[n]+=2;R.gain[n]=2});
  save();KK.record('imp',{players:S.players.slice(),winners:R.caught?S.players.filter(n=>!R.imps.includes(n)):R.imps.slice()});paintResult();show('result');
  if(caught){[660,880,1175].forEach((f,i)=>tone(f,.2,.1,i*.12));buzz(60)}else{tone(330,.3,.12);tone(220,.5,.12,.25);buzz([80,50,80])}
};
function paintResult(){
  const c=R.caught;$('rM').innerHTML=KK_ART('imp',c?'caught':'');$('rTitle').textContent=t(c?'caught':'escaped');$('rTitle').style.color=c?'var(--grn)':'var(--red)';
  $('rText').textContent=c?t('caughtT',{n:R.vote}):t('escT',{n:R.vote,i:R.imps.join(', ')});
  $('rWord').textContent=R.w[L]||R.w.de||R.w.tr;
  const list=S.players.map(n=>[n,S.scores[n]||0]).sort((a,b)=>b[1]-a[1]);
  $('sb').innerHTML=list.map(([n,s],i)=>`<li><span class="r">${i+1}</span><span class="nm">${esc(n)}</span>${R.gain[n]?`<span class="plus">+${R.gain[n]}</span>`:''}<b>${s}</b></li>`).join('');
}
$('again').onclick=startRound;$('go').onclick=startRound;
$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{clearInterval(timer);if(VIEW==='setup')location.href='index.html';else{renderSetup();show('setup')}};
function rerender(){if(!R)return;if(VIEW==='pass')showPass();else if(VIEW==='talk')paintTalk();else if(VIEW==='vote')paintVote();else if(VIEW==='result')paintResult()}
$('hm').innerHTML=KK_ART('imp','','art hm');$('lockM').innerHTML=KK_ART('imp');
renderSetup();show('setup');
})();
