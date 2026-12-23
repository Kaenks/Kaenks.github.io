(()=>{
const T={
de:{title:'Kategorien-Kette',tag:'Reihum etwas nennen – wer zu lange braucht, verliert ein Leben.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',livesT:'Leben',timeT:'Sekunden pro Zug',sndT:'Timer-Sound',sTick:'Tick-Tack',sHeart:'Herzschlag',sBeat:'Beat',
howT:'So geht’s',howB:'Ein Thema erscheint, z. B. „Tiere“. Reihum nennt jeder etwas Passendes – ohne Wiederholung! Wer etwas gesagt hat, tippt auf „Gesagt – weiter“. Läuft die Zeit ab, ist ein Leben weg und ein neues Thema kommt. Wer zuletzt übrig ist, gewinnt.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
catT:'Thema',turnT:'Dran ist',nextT:'Danach: {n}',undo:'↩ Rückgängig',sure:'Wirklich beenden? Nochmal tippen',tap:'Gesagt – weiter',again2:'Weiter mit neuem Thema',boom:'{n} verliert ein Leben!',boomL:'Verliert ein Leben',end:'Spiel beenden',
overE:'Spiel vorbei',won:'{n} hält die Kette!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Kategori Zinciri',tag:'Sırayla bir şey söyle – geç kalan can kaybeder.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',livesT:'Can',timeT:'Hamle başına saniye',sndT:'Zamanlayıcı sesi',sTick:'Tik-tak',sHeart:'Kalp atışı',sBeat:'Ritim',
howT:'Nasıl oynanır?',howB:'Bir konu çıkar, mesela „Hayvanlar“. Sırayla herkes uygun bir şey söyler – tekrar yok! Söyleyen „Söyledim – devam“a dokunur. Süre biterse bir can gider ve yeni konu gelir. Sona kalan kazanır.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
catT:'Konu',turnT:'Sıra',nextT:'Sonra: {n}',undo:'↩ Geri al',sure:'Emin misin? Tekrar dokun',tap:'Söyledim – devam',again2:'Yeni konuyla devam',boom:'{n} bir can kaybetti!',boomL:'Bir can kaybetti',end:'Oyunu bitir',
overE:'Oyun bitti',won:'Zinciri tutan: {n}!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Category Chain',tag:'Take turns naming things – too slow and you lose a life.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',livesT:'Lives',timeT:'Seconds per turn',sndT:'Timer sound',sTick:'Tick-tock',sHeart:'Heartbeat',sBeat:'Beat',
howT:'How to play',howB:'A topic appears, like “Animals”. Take turns naming something that fits – no repeats! Once you’ve said something, tap “Said it – next”. If time runs out you lose a life and a new topic comes up. Last one standing wins.',start:'Start game',errP:'Add at least 2 players.',
catT:'Topic',turnT:'Your turn',nextT:'Next: {n}',undo:'↩ Undo',sure:'Really end? Tap again',tap:'Said it – next',again2:'Next with a new topic',boom:'{n} loses a life!',boomL:'Loses a life',end:'End game',
overE:'Game over',won:'{n} holds the chain!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_chain',T,def:{players:[],lives:2,time:8,snd:'tick'},views:['setup','play','over']});
const {$,esc,S}=N;let G=null,raf=null;
/* preview the timer sound when choosing it */
{const sg=document.querySelector('.seg[data-k="snd"]');if(sg)sg.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;
  [0,1,2].forEach(i=>setTimeout(()=>{const hi=i===2;if(v==='heart'){N.tone(hi?70:55,.12,.25,'sine');N.tone(hi?65:50,.1,.18,'sine',.16)}else if(v==='beat'){N.tone(hi?160:110,.1,.22,'square');N.noise(.05,.15,.25)}else N.tone(hi?1200:900,.04,.06,'square')},i*420))})}
const CIRC=276.5;
const catText=()=>BLITZ.cats[N.L].trim().split('\n')[G.c].trim();
function newCat(){G.c=N.draw('kk_chain_used',BLITZ.cats.de.trim().split('\n').length);$('cCat').textContent=catText()}
const alive=()=>G.order.filter(n=>G.lv[n]>0);
function ring(name,dead){const r=document.querySelector('#play .ring');r.classList.toggle('dead',!!dead);$('cLab').textContent=N.t(dead?'boomL':'turnT');const b=$('cWho');b.textContent=name;const L=[...String(name)].length;b.style.fontSize=L>12?'clamp(18px,5.4vw,24px)':L>8?'clamp(20px,6.6vw,30px)':''}
function lives(){$('cLv').innerHTML=G.order.map(n=>`<span class="${G.lv[n]<=0?'out':n===G.cur?'now':''}">${esc(n)} ${'♥'.repeat(Math.max(0,G.lv[n]))}</span>`).join('')}
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';
  G={order:KK.ordered(S.players.slice()),lv:{},i:0,dead:false};G.order.forEach(n=>G.lv[n]=S.lives);G.cur=G.order[0];newCat();N.show('play');turn()}
function turn(resume){G.dead=false;G.lock=performance.now()+650;ring(G.cur,false);$('cNext').textContent=alive().length>1?N.t('nextT',{n:nextAlive()}):'';$('cTap').textContent=N.t('tap');lives();G.t0=performance.now()-(resume?S.time*1000-resume:0);cancelAnimationFrame(raf);let lastS=-1;
  const loop=now=>{const left=Math.max(0,S.time*1000-(now-G.t0)),p=left/(S.time*1000);$('cArc').setAttribute('stroke-dashoffset',(CIRC*(1-p)).toFixed(1));
    const s=Math.ceil(left/1000);$('cSec').textContent=s;if(s!==lastS&&s>0){lastS=s;const hi=s<=3;if(S.snd==='heart'){N.tone(hi?70:55,.12,.25,'sine');N.tone(hi?65:50,.1,.18,'sine',.16)}else if(S.snd==='beat'){N.tone(hi?160:110,.1,.22,'square');N.noise(.05,.15,.25)}else{N.tone(hi?1200:900,.04,.06,'square')}}
    if(left<=0){boom();return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
function nextAlive(){const a=G.order;let i=a.indexOf(G.cur);for(let k=1;k<=a.length;k++){const n=a[(i+k)%a.length];if(G.lv[n]>0)return n}return G.cur}
function boom(){cancelAnimationFrame(raf);G.dead=true;G.lv[G.cur]--;const pl=$('play');pl.classList.remove('boom');void pl.offsetWidth;pl.classList.add('boom');
  N.noise(.8,.6);N.tone(90,.5,.25,'sawtooth');N.buzz([100,50,150]);$('cSec').textContent='💥';ring(G.cur,true);$('cTap').textContent=N.t('again2');lives();
  if(alive().length<=1)setTimeout(over,1300)}
let undoT=null;
function showUndo(){const u=$('cUndo');u.classList.remove('hide');u.style.animation='none';void u.offsetWidth;u.style.animation='';clearTimeout(undoT);undoT=setTimeout(()=>{u.classList.add('hide');G.undo=null},3000)}
$('cTap').onclick=()=>{if(!G)return;if(performance.now()<G.lock)return;if(G.dead){if(alive().length<=1)return;if(G.lv[G.cur]<=0)G.cur=nextAlive();newCat();turn();return}
  const left=Math.max(500,S.time*1000-(performance.now()-G.t0));G.undo={prev:G.cur,left};
  N.tone(700+Math.random()*300,.05,.07);N.buzz(15);G.cur=nextAlive();turn();showUndo()};
$('cUndo').onclick=()=>{if(!G||!G.undo||G.dead)return;cancelAnimationFrame(raf);G.cur=G.undo.prev;const left=G.undo.left;G.undo=null;$('cUndo').classList.add('hide');clearTimeout(undoT);N.tone(500,.08,.06,'triangle');N.buzz(20);turn(left)};
const stop=()=>{cancelAnimationFrame(raf)};
let sureT=null;$('cEnd').onclick=()=>{const b=$('cEnd');if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent=N.t('sure');clearTimeout(sureT);sureT=setTimeout(()=>{b.classList.remove('sure');b.textContent=N.t('end')},2500);return}stop();over()};
$('cBack').onclick=()=>{stop();over()};
function over(){stop();const list=Object.entries(G.lv).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('chain',{players:G.order.slice(),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.lv,' ♥');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{stop();N.renderSetup();N.show('setup')};
const ob=$('back').onclick;$('back').onclick=()=>{stop();ob()};
$('hm').innerHTML=KK_ART('chain','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code)online();else{N.renderSetup();N.show('setup')}

/* ================= online: every player on their own phone ================= */
function online(){
  const C=KO.code;let room=null,st=null,raf2=null,seen=null,boomK=null,lock=0,lastCur=null,recK=null,overT=null,first=true,lastS=-1,tried=null;
  const nm=id=>KO.name(room,id),on=id=>!!(room&&room.players&&room.players[id]&&room.players[id].on);
  const mk=(cls,after)=>{const e=document.createElement('div');e.className=cls;after.after(e);return e};
  const wS=mk('kowait',$('go')),wO=mk('kowait',document.querySelector('#over .row2'));
  const sk=document.createElement('button');sk.className='koskip hide';$('cEnd').before(sk);
  $('toSetup').removeAttribute('data-i');
  const lobby=()=>{cancelAnimationFrame(raf2);location.href=KO.url('lobby.html',C)};
  $('back').onclick=lobby;$('cBack').onclick=lobby;
  const nCats=BLITZ.cats.de.trim().split('\n').length;
  const catTxt=i=>(BLITZ.cats[N.L]||BLITZ.cats.de).trim().split('\n')[i].trim();
  function drawC(s){let used=(s.used||[]).slice();let pool=[...Array(nCats).keys()].filter(i=>!used.includes(i));if(!pool.length){used=[];pool=[...Array(nCats).keys()]}const i=pool[Math.floor(Math.random()*pool.length)];used.push(i);s.used=used;return i}
  const ids=s=>(s.order||[]).filter(id=>room.players&&room.players[id]);
  const aliveIds=s=>ids(s).filter(id=>(s.lv||{})[id]>0);
  function nextAlive(s){const a=ids(s);let i=a.indexOf(s.cur);for(let k=1;k<=a.length;k++){const n=a[(i+k)%a.length];if((s.lv||{})[n]>0)return n}return s.cur}
  const act=(fn,who)=>KO.act(C,s=>{if(!s||s.g!=='chain')return;return fn(s)});
  function newGame(){const list=KO.players(room).filter(p=>p.on).map(p=>p.id);if(list.length<2){$('err').textContent=N.t('errP');return}$('err').textContent='';
    const s={g:'chain',seq:1,order:KK.ordered(list),lv:{},dead:false,phase:'play',dur:S.time*1000,lives:S.lives,snd:S.snd,used:KO.used('chain',[])};list.forEach(id=>s.lv[id]=S.lives);s.cur=s.order[0];s.c=drawC(s);s.t0=KO.now()+1200;KO.setSt(C,s)}
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!KO.isHost(room))return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();KO.setMeta(C,{cfg:{lives:S.lives,time:S.time,snd:S.snd}});N.applyLang()});
  $('go').onclick=()=>{if(KO.isHost(room))newGame()};$('again').onclick=()=>{if(KO.isHost(room))newGame()};
  $('toSetup').onclick=async()=>{if(!KO.isHost(room)){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
  $('cTap').onclick=()=>{if(!st||st.phase!=='play')return;const mine=st.cur===KO.uid,host=KO.isHost(room),q=st.seq;
    if(st.dead){if(!(mine||host)||st.fin)return;act(s=>{if(!s.dead||s.seq!==q||aliveIds(s).length<=1)return;if((s.lv[s.cur]||0)<=0)s.cur=nextAlive(s);s.c=drawC(s);s.t0=KO.now()+400;s.dead=false;s.undo=null;s.seq++;return s});return}
    if(!mine||performance.now()<lock)return;N.tone(700+Math.random()*300,.05,.07);N.buzz(15);
    act(s=>{if(s.dead||s.seq!==q||s.cur!==KO.uid)return;const now=KO.now(),left=Math.max(500,s.dur-(now-s.t0));s.undo={by:KO.uid,prev:s.cur,left,until:now+3000};s.cur=nextAlive(s);s.t0=now;s.seq++;return s})};
  $('cUndo').onclick=()=>{if(!st||!st.undo||st.undo.by!==KO.uid)return;const q=st.seq;N.tone(500,.08,.06,'triangle');N.buzz(20);
    act(s=>{if(!s.undo||s.undo.by!==KO.uid||s.dead||s.seq!==q||KO.now()>s.undo.until)return;s.cur=s.undo.prev;s.t0=KO.now()-(s.dur-s.undo.left);s.undo=null;s.seq++;return s})};
  let sureT=null;$('cEnd').onclick=()=>{if(!KO.isHost(room))return;const b=$('cEnd');if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent=N.t('sure');clearTimeout(sureT);sureT=setTimeout(()=>{b.classList.remove('sure');b.textContent=N.t('end')},2500);return}
    b.classList.remove('sure');b.textContent=N.t('end');act(s=>{s.phase='over';s.seq++;return s})};
  sk.onclick=()=>{if(!st||!KO.isHost(room))return;const q=st.seq;act(s=>{if(s.seq!==q||on(s.cur))return;s.cur=nextAlive(s);s.t0=KO.now();s.dead=false;s.undo=null;s.seq++;return s})};
  function boomTry(q){if(tried===q)return;tried=q;act(s=>{if(s.dead||s.seq!==q||s.phase!=='play'||KO.now()<s.t0+s.dur-150)return;s.lv[s.cur]=(s.lv[s.cur]||0)-1;s.dead=true;s.undo=null;s.seq++;if(aliveIds(s).length<=1)s.fin=true;return s})}
  function loop(){cancelAnimationFrame(raf2);const s=st;if(!s||s.phase!=='play')return;
    const step=()=>{if(st!==s)return;const mine=s.cur===KO.uid;
      if(s.dead){$('cArc').setAttribute('stroke-dashoffset',CIRC.toFixed(1));$('cSec').textContent='💥';return}
      const left=Math.min(s.dur,Math.max(0,s.dur-(KO.now()-s.t0))),p=left/s.dur;$('cArc').setAttribute('stroke-dashoffset',(CIRC*(1-p)).toFixed(1));
      const sec=Math.ceil(left/1000);$('cSec').textContent=sec;
      if(sec!==lastS&&sec>0){lastS=sec;if(mine){const hi=sec<=3;if(s.snd==='heart'){N.tone(hi?70:55,.12,.25,'sine');N.tone(hi?65:50,.1,.18,'sine',.16)}else if(s.snd==='beat'){N.tone(hi?160:110,.1,.22,'square');N.noise(.05,.15,.25)}else N.tone(hi?1200:900,.04,.06,'square')}}
      if(left<=0){boomTry(s.seq);return}raf2=requestAnimationFrame(step)};raf2=requestAnimationFrame(step)}
  function paintSetup(){const host=KO.isHost(room),cfg=room.meta.cfg;if(!host&&cfg){S.lives=+cfg.lives||S.lives;S.time=+cfg.time||S.time;S.snd=cfg.snd||S.snd}
    if(host&&(!cfg||+cfg.lives!==S.lives||+cfg.time!==S.time||cfg.snd!==S.snd))KO.setMeta(C,{cfg:{lives:S.lives,time:S.time,snd:S.snd}});
    N.applyLang();$('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    document.querySelectorAll('#setup .seg button').forEach(b=>b.disabled=!host);$('go').classList.toggle('hide',!host);wS.textContent=host?'':KO.t('wait',{n:nm(room.meta.host)});N.show('setup')}
  function render(){const s=st,host=KO.isHost(room),mine=s.cur===KO.uid;clearTimeout(overT);
    if(s.phase==='over'||(s.fin&&s.dead&&boomK===s.seq&&false)){showOver(s);return}
    if(!room.players[s.cur])KO.move(room,'g'+s.seq,()=>sk.onclick());else KO.moveOff();
    N.show('play');$('cCat').textContent=catTxt(s.c);
    if(s.cur!==lastCur){lastCur=s.cur;lastS=-1;if(mine){lock=performance.now()+650;if(!first)N.tone(988,.08,.07)}}
    KO.turnPing(mine&&!s.dead);
    ring(s.dead?nm(s.cur):(mine?KO.t('you'):nm(s.cur)),s.dead);
    const al=aliveIds(s);$('cNext').textContent=!s.dead&&al.length>1?N.t('nextT',{n:nm(nextAlive(s))}):'';
    $('cLv').innerHTML=ids(s).map(id=>`<span class="${s.lv[id]<=0?'out':id===s.cur?'now':''}${on(id)?'':' koff'}">${esc(nm(id))} ${'♥'.repeat(Math.max(0,s.lv[id]))}</span>`).join('');
    if(s.dead){$('cTap').textContent=s.fin?'💥':N.t('again2');$('cTap').disabled=!!s.fin||!(mine||host)}
    else{$('cTap').textContent=mine?N.t('tap'):KO.t('wait',{n:nm(s.cur)});$('cTap').disabled=!mine}
    const u=s.undo,showU=!!(u&&u.by===KO.uid&&!s.dead&&KO.now()<u.until);$('cUndo').classList.toggle('hide',!showU);if(showU){const ms=u.until-KO.now();$('cUndo').style.setProperty('--ud',ms+'ms');clearTimeout(render._u);render._u=setTimeout(()=>{if(st===s)$('cUndo').classList.add('hide')},ms)}
    $('cEnd').classList.toggle('hide',!host);sk.classList.toggle('hide',!(host&&!s.dead&&!on(s.cur)));sk.textContent=KO.t('skip',{n:nm(s.cur)});
    if(s.dead&&boomK!==s.seq){boomK=s.seq;if(!first){const pl=$('play');pl.classList.remove('boom');void pl.offsetWidth;pl.classList.add('boom');N.noise(.8,.6);N.tone(90,.5,.25,'sawtooth');N.buzz([100,50,150])}}
    if(s.fin&&s.dead)overT=setTimeout(()=>{if(st===s)showOver(s)},first?0:1300);
    loop()}
  function showOver(s){cancelAnimationFrame(raf2);const host=KO.isHost(room);
    if(recK!==s.seq){recK=s.seq;const lv={};ids(s).forEach(id=>lv[nm(id)]=Math.max(0,s.lv[id]||0));const list=Object.entries(lv).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);
      KK.record('chain',{players:list.map(x=>x[0]),winners:top.map(x=>x[0])});$('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(lv,' ♥');if(!first)N.fanfare()}
    $('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host);wO.textContent=host?'':KO.t('wait',{n:nm(room.meta.host)});N.show('over')}
  function sync(){if(!room||!room.meta){lobby();return}if(room.meta.status!=='play'||room.meta.game!=='chain'){lobby();return}
    if(!(room.players&&room.players[KO.uid])){KO.join(C).catch(lobby);return}
    KO.autoHost(C,room);KO.badge(C,room);KO.reactions(C,room);KO.penSync(C,room);st=room.st&&room.st.g==='chain'?room.st:null;
    if(!st){cancelAnimationFrame(raf2);paintSetup();first=false;return}render();first=false}
  KO.join(C).then(()=>KO.watch(C,r=>{room=r;sync()})).catch(lobby);
}
})();
