(()=>{
const T={
de:{title:'Schnell, 3!',tag:'Nenn 3 Dinge, bevor die Zeit um ist. Klingt leicht – ist es nicht.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',roundsT:'Karten pro Person',diffS:'Leicht: 8 Sekunden. Mittel: 5. Schwer: 4.',
howT:'So geht’s',howB:'Du bekommst eine Aufgabe, z. B. „3 Tiere mit Streifen“. Du hast nur wenige Sekunden, um drei zu nennen. Die anderen entscheiden, ob es gilt. Schaffst du es nicht, darf die nächste Person den Punkt klauen – aber mit anderen Antworten.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
no:'Karte {n} / {r}',ready:'Bereit? Die Zeit läuft sofort los.',steal:'Du darfst klauen! Gleiche Aufgabe, andere Antworten.',stealE:'Klau-Chance',letsgo:'Los!',name3:'Nenn 3',judge:'Die anderen entscheiden.',up:'Zeit um! Hat es gereicht?',yes:'Geschafft ✓',no3:'Nicht geschafft',end:'Spiel beenden',
overE:'Spiel vorbei',won:'{n} ist am schnellsten im Kopf!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Çabuk, 3 tane!',tag:'Süre bitmeden 3 tane söyle. Kolay mı sandın?',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',roundsT:'Kişi başına kart',diffS:'Kolay: 8 saniye. Orta: 5. Zor: 4.',
howT:'Nasıl oynanır?',howB:'Bir görev alırsın, mesela „3 çizgili hayvan“. Üç tane söylemek için sadece birkaç saniyen var. Diğerleri geçerli mi diye karar verir. Başaramazsan sıradaki kişi puanı çalabilir – ama farklı cevaplarla.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
no:'Kart {n} / {r}',ready:'Hazır mısın? Süre hemen başlıyor.',steal:'Puanı çalabilirsin! Aynı görev, farklı cevaplar.',stealE:'Çalma şansı',letsgo:'Başla!',name3:'3 tane söyle',judge:'Diğerleri karar verir.',up:'Süre doldu! Yetişti mi?',yes:'Başardı ✓',no3:'Başaramadı',end:'Oyunu bitir',
overE:'Oyun bitti',won:'En hızlı kafa: {n}!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Quick, 3!',tag:'Name 3 things before time runs out. Sounds easy – it isn’t.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',roundsT:'Cards per person',diffS:'Easy: 8 seconds. Medium: 5. Hard: 4.',
howT:'How to play',howB:'You get a task, like “3 animals with stripes”. You only have a few seconds to name three. The others decide if it counts. If you fail, the next person can steal the point – but with different answers.',start:'Start game',errP:'Add at least 2 players.',
no:'Card {n} / {r}',ready:'Ready? The clock starts right away.',steal:'You can steal! Same task, different answers.',stealE:'Chance to steal',letsgo:'Go!',name3:'Name 3',judge:'The others decide.',up:'Time’s up! Was it enough?',yes:'Done ✓',no3:'Not done',end:'End game',
overE:'Game over',won:'{n} has the quickest mind!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_five',T,def:{players:[],rounds:5,diff:'m'},views:['setup','ready','play','over']});
const {$,esc,S}=N;let G=null,raf=0;
const Q=FIVE.trim().split('\n').map(l=>{const a=l.split('|');return {de:a[0],tr:a[1],en:a[2]}}),SEC=()=>({e:8,m:5,h:4}[S.diff]||5);
const own=()=>G.o[G.i%G.o.length],who=()=>G.steal||own();
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';const o=KK.ordered(S.players.slice());G={o,sc:Object.fromEntries(o.map(n=>[n,0])),i:0,steal:null,q:N.draw('kk_five_used',Q.length)};ready()}
function ready(){cancelAnimationFrame(raf);if(G.i>=G.o.length*S.rounds){over();return}
  $('rNo').textContent=G.steal?N.t('stealE'):N.t('no',{n:Math.floor(G.i/G.o.length)+1,r:S.rounds});$('rWho').textContent=who();$('rArt').innerHTML=KK.face(who());$('rHint').textContent=N.t(G.steal?'steal':'ready');
  $('rSc').innerHTML=G.o.map(n=>`<span class="${n===who()?'now':''}">${esc(n)} · ${G.sc[n]} ★</span>`).join('');N.show('ready')}
$('rGo').onclick=()=>{const q=Q[G.q][N.L];$('qTxt').textContent=q;$('pHint').textContent=N.t('judge');$('ring').classList.remove('low');N.show('play');N.tone(880,.14,.12);N.buzz(40);G.done=false;
  const t0=performance.now(),d=SEC()*1000;let last=-1;const f=now=>{if(N.VIEW!=='play')return;const l=Math.max(0,d-(now-t0)),s=Math.ceil(l/1000);$('sec').textContent=s;$('arc').style.strokeDashoffset=314*(1-l/d);$('ring').classList.toggle('low',s<=2);
    if(s!==last){last=s;if(s>0)N.tone(s<=2?1150:760,.06,.1,'square')}
    if(l<=0){if(!G.done){G.done=true;$('pHint').textContent=N.t('up');N.tone(150,.55,.22,'sawtooth');N.noise(.3,.3);N.buzz([120,50,160])}return}raf=requestAnimationFrame(f)};cancelAnimationFrame(raf);raf=requestAnimationFrame(f)};
const step=()=>{G.steal=null;G.i++;G.q=N.draw('kk_five_used',Q.length);ready()};
$('bYes').onclick=()=>{cancelAnimationFrame(raf);const w=who(),snap={i:G.i,steal:G.steal,q:G.q};G.sc[w]++;N.tone(988,.08);N.tone(1319,.16,.1,'sine',.07);N.buzz(30);step();if(N.VIEW==='ready'&&KK.undo)KK.undo(()=>{G.sc[w]--;Object.assign(G,snap);ready()})};
$('bNo').onclick=()=>{cancelAnimationFrame(raf);N.tone(240,.2,.1,'triangle');if(G.steal||G.o.length<2){step();return}G.steal=G.o[(G.i+1)%G.o.length];ready()};
$('rEnd').onclick=over;
function over(){cancelAnimationFrame(raf);const l=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=l.filter(x=>x[1]===l[0][1]);KK.record('five',{players:G.o.slice(),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
{const ob=$('back').onclick;$('back').onclick=()=>{cancelAnimationFrame(raf);ob()}}
$('hm').innerHTML=KK_ART('five','','art hm');$('oArt').innerHTML=KK_ART('cup');N.renderSetup();N.show('setup');
})();
