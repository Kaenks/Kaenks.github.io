(()=>{
if(!(window.KO&&KO.code))KK.injectOwn('hot',HOT,['_']);
const T={
de:{title:'Heißer Stuhl',tag:'Einer sitzt auf dem heißen Stuhl – alle anderen fragen.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',timeT:'Sekunden pro Person',roundsT:'Runden',
howT:'So geht’s',howB:'Wer auf dem heißen Stuhl sitzt, muss Fragen ehrlich beantworten, solange die Zeit läuft. Die anderen lesen die Fragen vor. Wer eine Frage nicht beantworten will, kann kneifen – das wird gezählt. Am Ende gewinnt, wer am wenigsten gekniffen hat.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
no:'Runde {n} / {r}',readyHint:'Setz dich hin – gleich wird’s heiß!',startT:'Stuhl anheizen 🔥',skipP:'Überspringen',end:'Spiel beenden',
onSeat:'{n} sitzt auf dem Stuhl',askT:'Frage an dich',answered:'Beantwortet – nächste',refuse:'Kneifen',stopT:'Zeit stoppen',timeUp:'Zeit um!',
overE:'Spiel vorbei',won:'{n} ist am ehrlichsten!',tie:'Alle gleich ehrlich!',settings:'Einstellungen',again:'Nochmal',ans:'{a} ✓ · {k} gekniffen'},
tr:{title:'Sıcak Koltuk',tag:'Biri sıcak koltukta – diğerleri soruyor.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',timeT:'Kişi başına saniye',roundsT:'Tur',
howT:'Nasıl oynanır?',howB:'Sıcak koltuktaki kişi süre boyunca soruları dürüstçe cevaplamalı. Diğerleri soruları okur. Cevaplamak istemeyen pas geçebilir – bu sayılır. Sonunda en az pas geçen kazanır.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
no:'TUR {n} / {r}',readyHint:'Otur – şimdi ortalık ısınıyor!',startT:'Koltuğu ısıt 🔥',skipP:'Atla',end:'Oyunu bitir',
onSeat:'{n} koltukta',askT:'Sana soru',answered:'Cevapladım – sonraki',refuse:'Pas',stopT:'Süreyi durdur',timeUp:'Süre doldu!',
overE:'Oyun bitti',won:'En dürüst: {n}!',tie:'Herkes aynı derecede dürüst!',settings:'Ayarlar',again:'Tekrar oyna',ans:'{a} ✓ · {k} pas'},
en:{title:'Hot Seat',tag:'One person in the hot seat – everyone else asks.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',timeT:'Seconds per person',roundsT:'Rounds',
howT:'How to play',howB:'Whoever’s in the hot seat has to answer honestly while the clock runs. The others read out the questions. Don’t want to answer? You can pass – it gets counted. Whoever passed the least wins.',start:'Start game',errP:'Add at least 2 players.',
no:'Round {n} / {r}',readyHint:'Take a seat – it’s about to get hot!',startT:'Heat up the seat 🔥',skipP:'Skip',end:'End game',
onSeat:'{n} is in the hot seat',askT:'Question for you',answered:'Answered – next',refuse:'Pass',stopT:'Stop the clock',timeUp:'Time’s up!',
overE:'Game over',won:'{n} is the most honest!',tie:'Everyone equally honest!',settings:'Settings',again:'Play again',ans:'{a} ✓ · {k} passed'}};
const N=NG({key:'kk_hot',T,def:{players:[],time:90,rounds:1,mood:'a'},views:['setup','ready','play','over']});
const {$,esc,S}=N;let G=null,raf=null;
S.mood=KK.moodFix(S.mood,'a');
/* family without the crush question; couple and 18+ mostly their own cards plus the best general ones */
const Q=()=>{const b=HOT[N.L].trim().split('\n'),x=(window.HOT_M||{})[N.L]||{};return S.mood==='f'?b.filter((_,i)=>i!==21):S.mood==='c'||S.mood==='x'?x[S.mood].split('\n').concat(b.filter((_,i)=>i>52||i%5===0)):b};
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';
  G={order:KK.ordered(S.players.slice()),i:0,a:Object.fromEntries(S.players.map(n=>[n,0])),k:Object.fromEntries(S.players.map(n=>[n,0]))};ready()}
const who=()=>G.order[G.i%G.order.length];
function ready(){if(G.i>=G.order.length*S.rounds){over();return}$('hNo').textContent=N.t('no',{n:Math.floor(G.i/G.order.length)+1,r:S.rounds});$('hWho').textContent=who();$('hArt').innerHTML=KK_ART('hot');N.show('ready')}
function newQ(){G.q=N.draw('kk_hot_used'+(S.mood==='a'?'':'_'+S.mood),Q().length);$('pTxt').textContent=Q()[G.q];const el=$('pq');el.style.animation='none';void el.offsetWidth;el.style.animation=''}
function chips(){$('pChips').innerHTML=G.order.map(n=>`<span class="${n===who()?'now':''}">${esc(n)} · ${G.a[n]} ✓${G.k[n]?' · '+G.k[n]+' ✕':''}</span>`).join('')}
$('hStart').onclick=()=>{$('pWho').textContent=N.t('onSeat',{n:who()});newQ();chips();N.show('play');G.t0=performance.now();cancelAnimationFrame(raf);let last=-1;N.tone(220,.3,.12,'sawtooth');N.buzz(60);
  const loop=now=>{const left=Math.max(0,S.time*1000-(now-G.t0)),s=Math.ceil(left/1000);$('pTime').textContent=s;$('pTime').classList.toggle('low',s<=10);$('pBar').style.width=(left/(S.time*10))+'%';
    if(s!==last&&s<=5&&s>0){N.tone(880,.06,.08,'square');last=s}
    if(left<=0){endTurn(true);return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)};
function endTurn(timeUp){if(G.lk)return;G.lk=1;cancelAnimationFrame(raf);if(timeUp){N.noise(.6,.4);N.buzz([80,40,80]);KK.toast&&KK.toast('⏰ '+N.t('timeUp'))}setTimeout(()=>{G.lk=0;if(N.VIEW!=='play')return;G.i++;ready()},timeUp?600:0)}
$('pNext').onclick=()=>{if(G.lk)return;G.a[who()]++;chips();newQ();N.tone(880,.07,.08);N.buzz(15)};
$('pPass').onclick=()=>{if(G.lk)return;G.k[who()]++;chips();newQ();N.tone(260,.15,.1,'triangle');N.buzz([20,30,20])};
$('pStop').onclick=()=>endTurn(false);
$('hSkipP').onclick=()=>{G.i++;ready()};
$('hEnd').onclick=over;
function over(){cancelAnimationFrame(raf);const sc=Object.fromEntries(G.order.map(n=>[n,G.a[n]+G.k[n]?G.a[n]-G.k[n]*1000:-1e6]));const list=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);
  KK.record('hot',{players:G.order.slice(),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length===list.length?N.t('tie'):top.length>1?N.t('won',{n:top.map(x=>x[0]).join(' & ')}):N.t('won',{n:top[0][0]});
  $('sb').innerHTML=list.map(([n],i)=>`<li><span class="r">${i+1}</span><span class="nm">${esc(n)}</span><b style="font-size:14px">${esc(N.t('ans',{a:G.a[n],k:G.k[n]}))}</b></li>`).join('');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{cancelAnimationFrame(raf);N.renderSetup();N.show('setup')};
const ob=$('back').onclick;$('back').onclick=()=>{cancelAnimationFrame(raf);ob()};
$('hm').innerHTML=KK_ART('hot','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code)KK_ON3('hot',{N,Q,cfg:()=>({time:S.time,rounds:S.rounds,mood:S.mood}),setCfg:c=>{S.mood=c.mood||S.mood;S.time=+c.time||S.time;S.rounds=+c.rounds||S.rounds}});else{N.renderSetup();N.show('setup');}
})();
