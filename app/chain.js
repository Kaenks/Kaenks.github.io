(()=>{
const T={
de:{title:'Kategorien-Kette',tag:'Reihum etwas nennen – wer zu lange braucht, verliert ein Leben.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',livesT:'Leben',timeT:'Sekunden pro Zug',sndT:'Timer-Sound',sTick:'Tick-Tack',sHeart:'Herzschlag',sBeat:'Beat',
howT:'So geht’s',howB:'Ein Thema erscheint, z. B. „Tiere“. Reihum nennt jeder etwas Passendes – ohne Wiederholung! Wer etwas gesagt hat, tippt auf „Gesagt – weiter“. Läuft die Zeit ab, ist ein Leben weg und ein neues Thema kommt. Wer zuletzt übrig ist, gewinnt.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
catT:'Thema',turnT:'Dran ist',nextT:'Danach: {n}',undo:'↩ Rückgängig',sure:'Wirklich beenden? Nochmal tippen',tap:'Gesagt – weiter',again2:'Weiter mit neuem Thema',boom:'{n} verliert ein Leben!',end:'Spiel beenden',
overE:'Spiel vorbei',won:'{n} hält die Kette!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Kategori Zinciri',tag:'Sırayla bir şey söyle – geç kalan can kaybeder.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',livesT:'Can',timeT:'Hamle başına saniye',sndT:'Zamanlayıcı sesi',sTick:'Tik-tak',sHeart:'Kalp atışı',sBeat:'Ritim',
howT:'Nasıl oynanır?',howB:'Bir konu çıkar, mesela „Hayvanlar“. Sırayla herkes uygun bir şey söyler – tekrar yok! Söyleyen „Söyledim – devam“a dokunur. Süre biterse bir can gider ve yeni konu gelir. Sona kalan kazanır.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
catT:'Konu',turnT:'Sıra',nextT:'Sonra: {n}',undo:'↩ Geri al',sure:'Emin misin? Tekrar dokun',tap:'Söyledim – devam',again2:'Yeni konuyla devam',boom:'{n} bir can kaybetti!',end:'Oyunu bitir',
overE:'Oyun bitti',won:'Zinciri tutan: {n}!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Category Chain',tag:'Take turns naming things – too slow and you lose a life.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',livesT:'Lives',timeT:'Seconds per turn',sndT:'Timer sound',sTick:'Tick-tock',sHeart:'Heartbeat',sBeat:'Beat',
howT:'How to play',howB:'A topic appears, like “Animals”. Take turns naming something that fits – no repeats! Once you’ve said something, tap “Said it – next”. If time runs out you lose a life and a new topic comes up. Last one standing wins.',start:'Start game',errP:'Add at least 2 players.',
catT:'Topic',turnT:'Your turn',nextT:'Next: {n}',undo:'↩ Undo',sure:'Really end? Tap again',tap:'Said it – next',again2:'Next with a new topic',boom:'{n} loses a life!',end:'End game',
overE:'Game over',won:'{n} holds the chain!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_chain',T,def:{players:[],lives:2,time:8,snd:'tick'},views:['setup','play','over']});
const {$,esc,S}=N;let G=null,raf=null;
const CIRC=276.5;
const catText=()=>BLITZ.cats[N.L].trim().split('\n')[G.c].trim();
function newCat(){G.c=N.draw('kk_chain_used',BLITZ.cats.de.trim().split('\n').length);$('cCat').textContent=catText()}
const alive=()=>G.order.filter(n=>G.lv[n]>0);
function lives(){$('cLv').innerHTML=G.order.map(n=>`<span class="${G.lv[n]<=0?'out':n===G.cur?'now':''}">${esc(n)} ${'♥'.repeat(Math.max(0,G.lv[n]))}</span>`).join('')}
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';
  G={order:KK.ordered(S.players.slice()),lv:{},i:0,dead:false};G.order.forEach(n=>G.lv[n]=S.lives);G.cur=G.order[0];newCat();N.show('play');turn()}
function turn(resume){G.dead=false;G.lock=performance.now()+650;$('cWho').textContent=G.cur;$('cNext').textContent=alive().length>1?N.t('nextT',{n:nextAlive()}):'';$('cTap').textContent=N.t('tap');lives();G.t0=performance.now()-(resume?S.time*1000-resume:0);cancelAnimationFrame(raf);let lastS=-1;
  const loop=now=>{const left=Math.max(0,S.time*1000-(now-G.t0)),p=left/(S.time*1000);$('cArc').setAttribute('stroke-dashoffset',(CIRC*(1-p)).toFixed(1));
    const s=Math.ceil(left/1000);$('cSec').textContent=s;if(s!==lastS&&s>0){lastS=s;const hi=s<=3;if(S.snd==='heart'){N.tone(hi?70:55,.12,.25,'sine');N.tone(hi?65:50,.1,.18,'sine',.16)}else if(S.snd==='beat'){N.tone(hi?160:110,.1,.22,'square');N.noise(.05,.15,.25)}else{N.tone(hi?1200:900,.04,.06,'square')}}
    if(left<=0){boom();return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
function nextAlive(){const a=G.order;let i=a.indexOf(G.cur);for(let k=1;k<=a.length;k++){const n=a[(i+k)%a.length];if(G.lv[n]>0)return n}return G.cur}
function boom(){cancelAnimationFrame(raf);G.dead=true;G.lv[G.cur]--;const pl=$('play');pl.classList.remove('boom');void pl.offsetWidth;pl.classList.add('boom');
  N.noise(.8,.6);N.tone(90,.5,.25,'sawtooth');N.buzz([100,50,150]);$('cSec').textContent='💥';$('cWho').textContent=N.t('boom',{n:G.cur});$('cTap').textContent=N.t('again2');lives();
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
N.renderSetup();N.show('setup');
})();
