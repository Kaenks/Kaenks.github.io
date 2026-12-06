(()=>{
KK.injectOwn('never',NEVER_CARDS,['f','p']);
const T={
de:{title:'Ich hab noch nie…',tag:'Wer hat’s schon gemacht? Raus mit der Sprache.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',modeT:'Karten',m_f:'Familie',m_p:'Party',m_a:'Beides',livesT:'Leben pro Spieler',
howT:'So geht’s',howB:'Eine Karte wird vorgelesen. Wer das schon mal gemacht hat, tippt auf seinen Namen und verliert ein Leben. Ein zweiter Tipp nimmt es zurück. Wer keine Leben mehr hat, ist raus. Wer am Ende übrig bleibt, hat die weißeste Weste.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
pre:'Ich hab noch nie…',k:'Karte {n}',tapHint:'Schon gemacht? Tipp auf deinen Namen.',next:'Nächste Karte',skip:'Andere Karte',end:'Spiel beenden',
overE:'Spiel vorbei',won:'{n} hat die weißeste Weste!',tie:'Mehrere Unschuldsengel!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Daha önce hiç…',tag:'Kim yaptı? Hadi itiraf edin.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',modeT:'Kartlar',m_f:'Aile',m_p:'Parti',m_a:'İkisi de',livesT:'Oyuncu başına can',
howT:'Nasıl oynanır?',howB:'Bir kart okunur. Bunu daha önce yapan adına dokunur ve bir can kaybeder. İkinci dokunuş geri alır. Canı biten elenir. Sona kalan en temiz sicile sahiptir.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
pre:'Daha önce hiç…',k:'Kart {n}',tapHint:'Yaptın mı? Adına dokun.',next:'Sonraki kart',skip:'Başka kart',end:'Oyunu bitir',
overE:'Oyun bitti',won:'En temiz sicil: {n}!',tie:'Birden fazla melek var!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Never have I ever',tag:'Who’s done it? Time to confess.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',modeT:'Cards',m_f:'Family',m_p:'Party',m_a:'Both',livesT:'Lives per player',
howT:'How to play',howB:'A card is read out. Anyone who has done it taps their name and loses a life. Tap again to undo. Out of lives means you’re out. Whoever is left at the end has the cleanest record.',start:'Start game',errP:'Add at least 2 players.',
pre:'Never have I ever…',k:'Card {n}',tapHint:'Done it? Tap your name.',next:'Next card',skip:'Other card',end:'End game',
overE:'Game over',won:'{n} has the cleanest record!',tie:'Several angels left!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_never',T,def:{players:[],mode:'a',lives:5},views:['setup','play','over']});
const {$,esc,S}=N;let G=null;
function pickQ(){const m=S.mode==='a'?(Math.random()<.5?'f':'p'):S.mode;const n=N.lines(NEVER_CARDS,'de',m).length;return {m,i:N.draw('kk_never_used_'+m,n)}}
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';
  G={lv:Object.fromEntries(S.players.map(n=>[n,S.lives||5])),n:0,hit:new Set()};next()}
const alive=()=>Object.keys(G.lv).filter(n=>G.lv[n]>0);
function grid(){const max=S.lives||5;$('nGrid').innerHTML=Object.keys(G.lv).map(n=>{const l=G.lv[n],h=G.hit.has(n),out=l<=0&&!h;
  return `<button class="pt${h?' sel hit':''}${out?' out':''}" data-p="${esc(n)}"${out?' disabled':''}><span class="n">${esc(n)}</span><span class="lv">${Array.from({length:max},(_,i)=>`<i class="${i<l?'':'off'}${h&&i===l?' last':''}"></i>`).join('')}</span></button>`}).join('')}
function paint(){$('nNo').textContent=N.t('k',{n:G.n});$('nTxt').textContent=N.lines(NEVER_CARDS,N.L,G.q.m)[G.q.i].replace(/^…/,'');grid()}
function anim(){const el=$('nq');el.style.animation='none';void el.offsetWidth;el.style.animation=''}
function next(){if(G.n>0&&alive().length<=1){over();return}G.hit=new Set();G.n++;G.q=pickQ();paint();N.show('play');anim();N.tone(660,.12,.08)}
$('nGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled)return;const n=b.dataset.p;
  if(G.hit.has(n)){G.hit.delete(n);G.lv[n]++;N.tone(700,.08,.08)}else{G.hit.add(n);G.lv[n]--;N.tone(220,.18,.12,'sawtooth');N.buzz(35)}grid()};
$('nNext').onclick=next;
$('nSkip').onclick=()=>{G.hit.forEach(n=>G.lv[n]++);G.hit=new Set();G.q=pickQ();paint();anim();N.tone(500,.1,.08)};
$('nEnd').onclick=over;
function over(){const list=Object.entries(G.lv).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('never',{players:Object.keys(G.lv),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.lv,' ♥');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('never','','art hm');$('oArt').innerHTML=KK_ART('cup');
N.renderSetup();N.show('setup');
})();
