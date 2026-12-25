(()=>{
const BASE=JSON.parse(JSON.stringify(window.TOD_CARDS));
if(!(window.KO&&KO.code))KK.injectOwn('tod',TOD_CARDS,['t','p']);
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
for(const l in T)Object.assign(T[l],KK.MOODT[l]);
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_tod')||'{}'))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
{const sp=KK.players();if(sp)S.players=sp.slice(0,16);}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_tod',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let G=null,VIEW='setup';
function show(id){VIEW=id;['setup','choose','card','over'].forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)}
S.spice=KK.moodFix(S.spice,'frech');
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
/* mild = family, frech = friends, c = couple (with the mild cards), x = 18+ (with the cheeky cards) */
const deckOf=(C,k,sp)=>C[k+sp]&&/^pk_/.test(sp)?C[k+sp].trim().split('\n'):({mild:[k],frech:[k,k+'w'],c:[k+'c',k],x:[k+'x',k+'w']}[sp]||[k]).flatMap(d=>(C[d]||'').trim().split('\n'));
const lines=(L2,k)=>{const C=window.TOD_CARDS[L2];return deckOf(C,k,S.spice).map(x=>x.trim()).filter(Boolean)};
function draw(k){const key='kk_tod_u_'+k+'_'+S.spice+'_'+L;let used=[];try{used=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}
  const n=lines(L,k).length;let pool=[...Array(n).keys()].filter(i=>!used.includes(i));if(!pool.length){used=used.filter(i=>i<n).slice(-Math.floor(n/4));pool=[...Array(n).keys()].filter(i=>!used.includes(i))}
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
$('kDone').onclick=()=>{const w=who(),snap={i:G.i,cur:G.cur,last:G.last,k:G.k,ci:G.ci,re:G.re};KK.nightLog&&KK.nightLog(G.k==='t'?'truth':'dare',{who:w});G.sc[w]=(G.sc[w]||0)+1;tone(988,.08);tone(1319,.14,.1,'sine',.07);buzz(40);G.i++;
  if(KK.undo)KK.undo(()=>{document.querySelectorAll('.pk-ov').forEach(o=>o.remove());G.sc[w]--;Object.assign(G,snap);$('choose').style.visibility='';paintCard();show('card')});next()};
$('kSkip').onclick=()=>{tone(300,.2,.1,'triangle');buzz([20,30,20]);const w=who();G.i++;if(KK.penalty){const o=KK.penalty({who:w});const done=()=>next();const mo=new MutationObserver(()=>{if(!document.body.contains(o)){mo.disconnect();done()}});mo.observe(document.body,{childList:true})}else next()};
$('endG').onclick=over;
function over(){KK.undoClear&&KK.undoClear();const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('tod',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});$('oWin').textContent=top.length>1?t('tie'):t('won',{n:top[0][0]});
  $('sb').innerHTML=list.map(([n,s],i)=>`<li><span class="r">${i+1}</span><span class="nm">${esc(n)}</span><b>${s}</b></li>`).join('');show('over');[523,659,784,1047].forEach((f,i)=>tone(f,.25,.08,'sine',i*.13));buzz([60,40,60])}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{if(VIEW==='setup')KK.home();else{renderSetup();show('setup')}};
function rerender(){if(!G)return;if(VIEW==='card')paintCard();else if(VIEW==='choose'&&G.cur)choose()}
$('hm').innerHTML=KK_ART('tod','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code){applyLang();online()}else{renderSetup();show('setup')}

/* ================= online: every player on their own phone ================= */
function online(){
  const C=KO.code;let room=null,st=null,lastSpin=null,spinning=false,penO=null,penK=null,penClosed=null,cardK=null,recK=null,first=true;
  const nm=id=>KO.name(room,id),on=id=>!!(room&&room.players&&room.players[id]&&room.players[id].on);
  const mk=(tag,cls,after)=>{const e=document.createElement(tag);e.className=cls;after.after(e);return e};
  const wS=mk('div','kowait',$('go')),wC=mk('div','kowait',$('picks')||document.querySelector('#choose .picks')),wK=mk('div','kowait',document.querySelector('#card .acts3')),wO=mk('div','kowait',document.querySelector('#over .row2'));
  const sk=document.createElement('button');sk.className='koskip hide';$('endG').before(sk);
  $('toSetup').removeAttribute('data-i');
  const lobby=r=>{if(r&&r.meta)KO.keep(C,r);KK.go(KO.url('lobby.html',C))};
  $('back').onclick=lobby;
  const linesO=(k,sp)=>{const c=BASE[L]||BASE.de;return deckOf(c,k,sp).map(x=>x.trim()).filter(Boolean)};
  function drawO(s,k){const kk=k==='t'?'t':'p',key=kk+s.spice,n=linesO(kk,s.spice).length;s.used=s.used||{};let used=(s.used[key]||[]).slice();let pool=[...Array(n).keys()].filter(i=>!used.includes(i));if(!pool.length){used=[];pool=[...Array(n).keys()]}
    const i=pool[Math.floor(Math.random()*pool.length)];used.push(i);s.used[key]=used;return i}
  function nextTurn(s){const ids=(s.order||[]).filter(id=>room.players&&room.players[id]);s.seq=(s.seq||0)+1;
    if(s.pick==='order'){s.cur=ids[(s.i||0)%ids.length];s.spin=null}
    else{const live=ids.filter(on);const base=live.length>=2?live:ids;const pool=base.length>2&&s.last?base.filter(x=>x!==s.last):base;const target=Math.floor(Math.random()*pool.length);s.cur=pool[target];s.spin={id:s.seq,pool,target,mode:s.pick}}
    s.last=s.cur;s.phase='choose';s.re=true;s.k=null;s.ci=null;s.pen=null;return s}
  /* guarded actions: only the current player (or the host where noted) can change the game */
  const act=(fn,hostOk)=>KO.act(C,s=>{if(!s||s.g!=='tod')return;const ok=s.cur===KO.uid||(hostOk&&KO.isHost(room));if(!ok)return;return fn(s)});
  function newGame(){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ids.length<2){$('err').textContent=t('errP');return}
    const s={g:'tod',seq:0,order:KK.ordered(ids),sc:{},i:0,cur:null,last:null,pick:S.pick,spice:S.spice,used:KO.used('tod',{})};ids.forEach(id=>s.sc[id]=0);KO.setSt(C,nextTurn(s))}
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!KO.isHost(room))return;S[g.dataset.k]=b.dataset.v;save();KO.setMeta(C,{cfg:{pick:S.pick,spice:S.spice}});applyLang()});
  $('go').onclick=()=>{if(KO.isHost(room))newGame()};$('again').onclick=()=>{if(KO.isHost(room))newGame()};
  $('toSetup').onclick=async()=>{if(!KO.isHost(room)){lobby();return}await KO.toLobby(C)};
  $('pT').onclick=()=>act(s=>{if(s.phase!=='choose')return;s.k='t';s.ci=drawO(s,'t');s.phase='card';s.seq++;return s});
  $('pD').onclick=()=>act(s=>{if(s.phase!=='choose')return;s.k='d';s.ci=drawO(s,'d');s.phase='card';s.seq++;return s});
  $('kNew').onclick=()=>act(s=>{if(s.phase!=='card'||!s.re)return;s.re=false;s.ci=drawO(s,s.k);s.seq++;return s});
  $('kDone').onclick=()=>act(s=>{if(s.phase!=='card')return;s.sc=s.sc||{};s.sc[s.cur]=(s.sc[s.cur]||0)+1;s.i=(s.i||0)+1;return nextTurn(s)});
  $('kSkip').onclick=()=>act(s=>{if(s.phase!=='card')return;const tr=KK.penTier();s.phase='pen';s.seq++;s.pen={k:s.seq,tier:tr,idxs:KK.penPick(tr)};return s});
  $('endG').onclick=()=>act(s=>{s.phase='over';s.seq++;return s},true);
  sk.onclick=()=>act(s=>{if(on(s.cur))return;s.i=(s.i||0)+1;return nextTurn(s)},true);
  function paintSetup(){const host=KO.isHost(room),cfg=room.meta.cfg;if(!host&&cfg){S.pick=cfg.pick||S.pick;S.spice=cfg.spice||S.spice}
    if(host&&(!cfg||cfg.pick!==S.pick||cfg.spice!==S.spice))KO.setMeta(C,{cfg:{pick:S.pick,spice:S.spice}});
    applyLang();$('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    document.querySelectorAll('#setup .seg button').forEach(b=>b.disabled=!host);$('go').classList.toggle('hide',!host);wS.textContent=host?'':KO.t('wait',{n:nm(room.meta.host)});show('setup')}
  function chips(s){if(s.cur&&!room.players[s.cur])KO.move(room,'g'+s.seq,()=>sk.onclick());else KO.moveOff();return (s.order||[]).filter(id=>room.players[id]).map(id=>`<span class="${id===s.cur?'now':''}${on(id)?'':' koff'}">${esc(nm(id))} · ${(s.sc||{})[id]||0}</span>`).join('')}
  function render(){const s=st,host=KO.isHost(room),mine=s.cur===KO.uid;
    if(s.phase!=='pen'&&penO){penO.remove();penO=null}
    if(s.phase==='over'){if(recK!==s.seq){recK=s.seq;const list=Object.entries(s.sc||{}).filter(([id])=>room.players[id]).map(([id,v])=>[nm(id),v]).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);
        KK.record('tod',{players:list.map(x=>x[0]),winners:top.map(x=>x[0])});$('oWin').textContent=top.length>1?t('tie'):t('won',{n:top[0][0]});
        $('sb').innerHTML=list.map(([n,v],i)=>`<li><span class="r">${i+1}</span><span class="nm">${esc(n)}</span><b>${v}</b></li>`).join('');if(!first)[523,659,784,1047].forEach((f,i)=>tone(f,.25,.08,'sine',i*.13))}
      $('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host);wO.textContent=host?'':KO.t('wait',{n:nm(room.meta.host)});show('over');return}
    if(s.spin&&s.spin.id!==lastSpin){lastSpin=s.spin.id;if(!first&&s.phase==='choose'&&KK.pick){spinning=true;show('choose');$('pT').disabled=$('pD').disabled=true;$('choose').style.visibility='hidden';
        KK.pick(s.spin.pool.map(nm),{mode:s.spin.mode,title:t('whoT'),target:s.spin.target,auto:true}).then(()=>{spinning=false;$('choose').style.visibility='';if(st)render()});return}}
    if(spinning)return;
    KO.turnPing(mine&&s.phase!=='over');
    sk.classList.toggle('hide',!(host&&!on(s.cur)));sk.textContent=KO.t('skip',{n:nm(s.cur)});$('endG').classList.toggle('hide',!host);
    if(s.phase==='choose'){$('choose').querySelector('.eyebrow').textContent=mine?KO.t('you'):t('whoT');$('cWho').textContent=nm(s.cur);
      const ids=(s.order||[]).filter(id=>room.players[id]);$('cNext').textContent=s.pick==='order'&&ids.length?t('nextT',{n:nm(ids[((s.i||0)+1)%ids.length])}):'';
      $('pT').disabled=$('pD').disabled=!mine;wC.textContent=mine?'':KO.t('wait',{n:nm(s.cur)});$('chips').innerHTML=chips(s);show('choose');return}
    if(s.phase==='card'||s.phase==='pen'){const k=s.k==='t'?'t':'p',key=s.seq+'';
      if(cardK!==s.k+':'+s.ci){cardK=s.k+':'+s.ci;$('k3').className='card3 '+(s.k==='t'?'t':'d');$('kType').textContent=t(s.k==='t'?'truth':'dare');$('kTxt').textContent=linesO(k,s.spice)[s.ci]||'';
        if(KK.attachTimer)KK.attachTimer($('card'),$('kTxt').textContent,document.querySelector('#card .acts3'));const el=$('k3');el.style.animation='none';void el.offsetWidth;el.style.animation='';if(!first){tone(s.k==='t'?660:880,.15,.1);buzz(25)}}
      $('kWho').textContent=mine?KO.t('you'):nm(s.cur);$('kDone').disabled=$('kSkip').disabled=!mine||s.phase==='pen';$('kNew').disabled=!mine||!s.re||s.phase==='pen';
      wK.textContent=mine?'':KO.t('wait',{n:nm(s.cur)});show('card');
      if(s.phase==='pen'&&s.pen&&KK.penalty){if(penO&&penK!==s.pen.k){penO.remove();penO=null}
        if(!penO&&penClosed!==s.pen.k){penK=s.pen.k;const P=s.pen;
          penO=KK.penalty({who:nm(s.cur),sync:{tier:P.tier,idxs:P.idxs,target:P.target,sid:P.sid,ctrl:mine,
            onTier:(tr,ix)=>act(x=>{if(x.phase!=='pen'||!x.pen||x.pen.target!=null)return;x.pen.tier=tr;x.pen.idxs=ix;x.seq++;return x}),
            onSpin:i=>act(x=>{if(x.phase!=='pen'||!x.pen||x.pen.target!=null)return;x.seq++;x.pen.target=i;x.pen.sid=x.seq;return x}),
            onDone:()=>act(x=>{if(x.phase!=='pen')return;x.i=(x.i||0)+1;return nextTurn(x)})}});
          const xb=penO.querySelector('.pk-x');if(xb){if(mine)xb.style.display='none';else xb.addEventListener('click',()=>{penClosed=P.k;penO=null})}}
        else if(penO&&penO.sync)penO.sync(s.pen)}}}
  let prevSt=null;
  function sync(){if(!room||!room.meta){lobby();return}if(room.meta.status!=='play'||room.meta.game!=='tod'){lobby(room);return}
    if(!(room.players&&room.players[KO.uid])){KO.join(C).catch(lobby);return}
    KO.autoHost(C,room);KO.badge(C,room);KO.reactions(C,room);KO.penSync(C,room);st=room.st&&room.st.g==='tod'?room.st:null;
    if(st&&prevSt&&prevSt.phase==='card'&&st.seq!==prevSt.seq&&st.phase==='choose'&&((st.sc||{})[prevSt.cur]||0)>((prevSt.sc||{})[prevSt.cur]||0)&&KK.nightLog)KK.nightLog(prevSt.k==='t'?'truth':'dare',{who:nm(prevSt.cur)});prevSt=st;
    if(!st){if(penO){penO.remove();penO=null}document.querySelectorAll('.pk-ov').forEach(o=>o.remove());spinning=false;$('choose').style.visibility='';paintSetup();first=false;return}
    render();first=false}
  KO.join(C).then(()=>KO.watch(C,r=>{room=r;sync()})).catch(lobby);
}
})();
