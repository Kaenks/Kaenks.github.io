(()=>{
KK.injectOwn('tod',TOD_CARDS,['t','p']);
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
tr:{title:'Doğruluk mu cesaret mi',tag:'Sırlar ortaya, cesaret sahneye.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',howT:'Nasıl oynanır?',howB:'Sırası gelen „Doğruluk“ ya da „Cesaret“ seçer. Doğruluk: soruyu dürüstçe cevapla. Cesaret: görevi yap. Yaparsan 1 puan. Bir kez başka kart isteyebilirsin. Pas geçen ceza çarkını çevirir!',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',dup:'zaten var.',
optT:'AYARLAR',pickT:'Sıra kimde?',pkB:'🍾 Şişe',pkR:'🎰 Rulet',pkO:'🔢 Sırayla',spiceT:'Seviye',spM:'😇 Rahat',spF:'😈 Cüretkâr',nextT:'Sonra: {n}',whoT:'Sıra kimde?',turn:'Sıra sende',truth:'Doğruluk',dare:'Cesaret',done:'Yaptım ✓',other:'Başka kart',chicken:'Pas geç',end:'Oyunu bitir',overE:'Oyun bitti',won:'{n} kazandı!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
de:{title:'Wahrheit oder Pflicht',tag:'Geheimnisse raus, Mut zeigen.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',howT:'So geht’s',howB:'Wer dran ist, wählt „Wahrheit“ oder „Pflicht“. Wahrheit: Frage ehrlich beantworten. Pflicht: Aufgabe erledigen. Geschafft gibt 1 Punkt. Einmal pro Zug darfst du eine andere Karte ziehen. Wer kneift, muss das Strafen-Rad drehen!',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',dup:'gibt es schon.',
optT:'EINSTELLUNGEN',pickT:'Wer ist dran?',pkB:'🍾 Flasche',pkR:'🎰 Roulette',pkO:'🔢 Reihum',spiceT:'Schärfe',spM:'😇 Locker',spF:'😈 Frech',nextT:'Danach: {n}',whoT:'Wer ist dran?',turn:'Du bist dran',truth:'Wahrheit',dare:'Pflicht',done:'Geschafft ✓',other:'Andere Karte',chicken:'Kneifen',end:'Spiel beenden',overE:'Spiel vorbei',won:'{n} hat gewonnen!',tie:'Unentschieden!',settings:'Einstellungen',again:'Nochmal'},
en:{title:'Truth or dare',tag:'Spill the secrets, show some nerve.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',howT:'How to play',howB:'Whoever’s turn it is picks “Truth” or “Dare”. Truth: answer honestly. Dare: do the task. Done gives 1 point. You can draw a different card once per turn. Chicken out and you spin the penalty wheel!',start:'Start game',errP:'Add at least 2 players.',dup:'already exists.',
optT:'SETTINGS',pickT:'Who’s up?',pkB:'🍾 Bottle',pkR:'🎰 Roulette',pkO:'🔢 In order',spiceT:'Spice',spM:'😇 Easy',spF:'😈 Cheeky',nextT:'Next: {n}',whoT:'Who’s up?',turn:'Your turn',truth:'Truth',dare:'Dare',done:'Done ✓',other:'Other card',chicken:'Chicken out',end:'End game',overE:'Game over',won:'{n} wins!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const DEF={players:[],pick:'bottle',spice:'mild'};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_tod')||'{}'))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
{const sp=KK.players();if(sp)S.players=sp.slice(0,16);}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_tod',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let G=null,VIEW='setup';
function show(id){VIEW=id;['setup','choose','card','over'].forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)}
function applyLang(){document.documentElement.lang=L;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip));document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)))}
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;S[g.dataset.k]=b.dataset.v;renderSetup()});
window.__KKSetup=a=>{S.players=a.slice();renderSetup()};
function renderSetup(){applyLang();$('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');save()}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;L=b.dataset.lang;try{localStorage.setItem('kk_lang',L)}catch(e){}renderSetup();rerender()};
$('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${t('dup')}`;else if(S.players.length<16)S.players.push(v)});$('pName').value='';$('err').textContent=msg;renderSetup();$('pName').focus()};
$('pList').onclick=e=>{const b=e.target.closest('[data-del]');if(b){S.players.splice(+b.dataset.del,1);renderSetup()}};
let ac=null;function tone(f,d,v,type,delay){if(!KK.snd())return;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function buzz(p){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
const lines=(L2,k)=>{const C=window.TOD_CARDS[L2];let a=C[k].trim().split('\n');if(S.spice==='frech'&&C[k+'w'])a=a.concat(C[k+'w'].trim().split('\n'));return a.map(x=>x.trim()).filter(Boolean)};
function draw(k){const key='kk_tod_u_'+k+'_'+S.spice+'_'+L;let used=[];try{used=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}
  const n=lines(L,k).length;let pool=[...Array(n).keys()].filter(i=>!used.includes(i));if(!pool.length){used=[];pool=[...Array(n).keys()]}
  const i=pool[Math.floor(Math.random()*pool.length)];used.push(i);try{localStorage.setItem(key,JSON.stringify(used))}catch(e){}return i}
function start(){if(S.players.length<2){$('err').textContent=t('errP');show('setup');return}$('err').textContent='';G={sc:Object.fromEntries(S.players.map(n=>[n,0])),order:KK.ordered(S.players.slice()),i:0,cur:null,last:null};next()}
const who=()=>G.cur;
async function next(){const ps=Object.keys(G.sc);
  if(S.pick==='order'||!KK.pick){G.cur=G.order[G.i%G.order.length]}
  else{const pool=ps.length>2&&G.last?ps.filter(n=>n!==G.last):ps;show('choose');$('choose').style.visibility='hidden';G.cur=await KK.pick(pool,{mode:S.pick,title:t('whoT')})||pool[0];$('choose').style.visibility=''}
  G.last=G.cur;choose()}
function choose(){G.re=true;$('cWho').textContent=who();$('cNext').textContent=S.pick==='order'?t('nextT',{n:G.order[(G.i+1)%G.order.length]}):'';$('chips').innerHTML=S.players.filter(n=>n in G.sc).map(n=>`<span class="${n===who()?'now':''}">${esc(n)} · ${G.sc[n]}</span>`).join('');show('choose')}
function paintCard(){const k=G.k;$('k3').className='card3 '+(k==='t'?'t':'d');$('kType').textContent=t(k==='t'?'truth':'dare');$('kTxt').textContent=lines(L,k==='t'?'t':'p')[G.ci]||'';if(KK.attachTimer)KK.attachTimer($('card'),$('kTxt').textContent,document.querySelector('#card .acts3'));$('kWho').textContent=who();$('kNew').disabled=!G.re}
function pick(k){G.k=k;G.ci=draw(k==='t'?'t':'p');paintCard();show('card');tone(k==='t'?660:880,.15,.1);buzz(25);const el=$('k3');el.style.animation='none';void el.offsetWidth;el.style.animation=''}
$('pT').onclick=()=>pick('t');$('pD').onclick=()=>pick('d');
$('kNew').onclick=()=>{if(!G.re)return;G.re=false;G.ci=draw(G.k==='t'?'t':'p');paintCard();const el=$('k3');el.style.animation='none';void el.offsetWidth;el.style.animation='';tone(500,.1,.08)};
$('kDone').onclick=()=>{const w=who(),snap={i:G.i,cur:G.cur,last:G.last,k:G.k,ci:G.ci,re:G.re};G.sc[w]=(G.sc[w]||0)+1;tone(988,.08);tone(1319,.14,.1,'sine',.07);buzz(40);G.i++;
  if(KK.undo)KK.undo(()=>{document.querySelectorAll('.pk-ov').forEach(o=>o.remove());G.sc[w]--;Object.assign(G,snap);$('choose').style.visibility='';paintCard();show('card')});next()};
$('kSkip').onclick=()=>{tone(300,.2,.1,'triangle');buzz([20,30,20]);const w=who();G.i++;if(KK.penalty){const o=KK.penalty({who:w});const done=()=>next();const mo=new MutationObserver(()=>{if(!document.body.contains(o)){mo.disconnect();done()}});mo.observe(document.body,{childList:true})}else next()};
$('endG').onclick=over;
function over(){const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('tod',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});$('oWin').textContent=top.length>1?t('tie'):t('won',{n:top[0][0]});
  $('sb').innerHTML=list.map(([n,s],i)=>`<li><span class="r">${i+1}</span><span class="nm">${esc(n)}</span><b>${s}</b></li>`).join('');show('over');[523,659,784,1047].forEach((f,i)=>tone(f,.25,.08,'sine',i*.13));buzz([60,40,60])}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{if(VIEW==='setup')location.href='index.html';else{renderSetup();show('setup')}};
function rerender(){if(!G)return;if(VIEW==='card')paintCard();else if(VIEW==='choose'&&G.cur)choose()}
$('hm').innerHTML=KK_ART('tod','','art hm');$('oArt').innerHTML=KK_ART('cup');
renderSetup();show('setup');
})();
