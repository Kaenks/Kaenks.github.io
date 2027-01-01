(()=>{
const T={
de:{title:'Wortblitz',tag:'Thema, Buchstabe, zack – wer ist am schnellsten?',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',goalT:'Punkte zum Sieg',lvT:'Buchstaben',lvAll:'Alle (A–Z)',lvEasy:'Nur leichte',
howT:'So geht’s',howB:'Ein Thema erscheint, dann zieht ein Gewitter auf und der Blitz schlägt in einen Buchstaben ein. Wer zuerst ein passendes Wort mit diesem Buchstaben ruft, hat’s. Tippt auf „Gewusst! Weiter“ und wählt, wer den Punkt bekommt. Zu schwer? Neuer Buchstabe oder neues Thema. Wer zuerst die Punkte erreicht, gewinnt.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
r:'Runde {n}',catT:'Thema',newCat:'Neues Thema',newL:'Neuer Buchstabe',gotIt:'Gewusst! Weiter',end:'Spiel beenden',
whoH:'Wer hat’s gewusst?',info:'„{c}“ mit {l}',none:'Keiner – nächste Runde',
overE:'Spiel vorbei',won:'{n} ist der Blitz!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Kelime Şimşeği',tag:'Konu, harf, şak – en hızlı kim?',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',goalT:'Kazanmak için puan',lvT:'Harfler',lvAll:'Hepsi',lvEasy:'Sadece kolay',
howT:'Nasıl oynanır?',howB:'Bir konu çıkar, sonra fırtına kopar ve şimşek bir harfe çarpar. Bu harfle uygun bir kelimeyi ilk söyleyen kazanır. „Bildi! Devam“a dokunun ve puanı kimin aldığını seçin. Çok mu zor? Yeni harf ya da yeni konu. Puan hedefine ilk ulaşan kazanır.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
r:'TUR {n}',catT:'Konu',newCat:'Yeni konu',newL:'Yeni harf',gotIt:'Bildi! Devam',end:'Oyunu bitir',
whoH:'Kim bildi?',info:'„{c}“ – {l} harfiyle',none:'Kimse – sonraki tur',
overE:'Oyun bitti',won:'Şimşek {n}!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Word Blitz',tag:'Topic, letter, bam – who’s the fastest?',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',goalT:'Points to win',lvT:'Letters',lvAll:'All (A–Z)',lvEasy:'Easy only',
howT:'How to play',howB:'A topic appears, then a storm rolls in and lightning strikes a letter. The first to shout a matching word with that letter has it. Tap “Got it! Next” and pick who gets the point. Too hard? New letter or new topic. First to reach the target wins.',start:'Start game',errP:'Add at least 2 players.',
r:'Round {n}',catT:'Topic',newCat:'New topic',newL:'New letter',gotIt:'Got it! Next',end:'End game',
whoH:'Who got it?',info:'“{c}” with {l}',none:'Nobody – next round',
overE:'Game over',won:'{n} is lightning fast!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_blitz',T,def:{players:[],goal:10,lv:'all'},views:['setup','play','score','over']});
const {$,esc,S}=N;let G=null,rolling=false,timers=[];
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const stop=()=>{timers.forEach(clearTimeout);timers=[];rolling=false;$('play').classList.remove('dim','flash','shake')};
const letters=()=>[...(S.lv==='easy'?BLITZ.easy:BLITZ.letters)[N.L]];
const catText=()=>BLITZ.cats[N.L].trim().split('\n')[G.c].trim();
function newCat(){const n=BLITZ.cats.de.trim().split('\n').length;G.c=N.draw('kk_blitz_used',n);$('bCat').textContent=catText()}
function btns(){['bOk','bRe','bCatSkip'].forEach(id=>$(id).disabled=rolling)}
function boltPath(){let x=50+(Math.random()*30-15),y=0,d=`M${x} ${y}`;const tx=50,ty=100;const n=7;
  for(let i=1;i<=n;i++){y=ty*i/n;x=i===n?tx:x+(tx-x)/(n-i+1)+(Math.random()*22-11);d+=` L${x.toFixed(1)} ${y.toFixed(1)}`}return d}
function roll(){if(rolling)return;stop();rolling=true;btns();
  const st=$('storm'),pl=$('play'),L=letters();st.querySelectorAll('.spark').forEach(e=>e.remove());
  $('bL').className='final';$('bL').textContent='';$('bBolt').classList.remove('go');$('bRing').classList.remove('go');pl.classList.add('dim');
  const W=st.clientWidth,H=st.clientHeight;let t=0,k=0;const total=2300;
  const spawn=()=>{const s=document.createElement('span');s.className='spark';s.textContent=L[Math.floor(Math.random()*L.length)];
    const size=34+Math.random()*Math.min(W,H)*.32;s.style.fontSize=size+'px';s.style.left=(8+Math.random()*84)+'%';s.style.top=(8+Math.random()*84)+'%';s.style.setProperty('--r',(Math.random()*40-20)+'deg');
    st.appendChild(s);setTimeout(()=>s.remove(),520);N.tone(300+Math.random()*900,.035,.045,'square')};
  const tick=()=>{spawn();if(k%3===0)spawn();k++;const p=t/total;const gap=p<.6?45+p*60:80+Math.pow((p-.6)/.4,2)*260;t+=gap;
    if(t<total)later(tick,gap);else later(strike,180)};
  N.noise(2.4,.12);tick()}
function strike(){const L=letters(),pl=$('play');let l;do{l=L[Math.floor(Math.random()*L.length)]}while(l===G.l&&L.length>1);G.l=l;
  $('bPath').setAttribute('d',boltPath());const bo=$('bBolt');bo.classList.remove('go');void bo.offsetWidth;bo.classList.add('go');
  later(()=>{pl.classList.remove('dim','flash','shake');void pl.offsetWidth;pl.classList.add('flash','shake');
    $('bL').textContent=l;$('bL').className='final';void $('bL').offsetWidth;$('bL').className='final show';
    const r=$('bRing');r.classList.remove('go');void r.offsetWidth;r.classList.add('go');
    N.noise(1.4,.7);N.tone(70,.7,.25,'sawtooth');N.tone(55,.9,.2,'sine',.05);N.buzz([50,30,120]);rolling=false;btns()},200)}
function round(nc){G.n++;$('bNo').textContent=N.t('r',{n:G.n});if(nc!==false)newCat();N.show('play');roll()}
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';
  G={sc:Object.fromEntries(S.players.map(n=>[n,0])),n:0,l:null};round()}
function scoreView(){$('sNo').textContent=N.t('r',{n:G.n});$('sInfo').textContent=N.t('info',{c:catText(),l:G.l});
  $('bGridP').innerHTML=Object.keys(G.sc).map(n=>`<button class="pt" data-p="${esc(n)}"><span class="n">${esc(n)}</span><small style="opacity:.75;font-weight:800">${G.sc[n]} / ${S.goal} ⚡</small></button>`).join('');
  $('sNow').innerHTML=N.board(G.sc,' ⚡');N.show('score')}
$('bOk').onclick=()=>{if(rolling)return;stop();N.tone(880,.08,.08);scoreView()};
$('bGridP').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||G.lk)return;G.lk=1;const n=b.dataset.p;G.sc[n]++;b.classList.add('sel');N.tone(988,.08);N.tone(1319,.14,.1,'sine',.07);N.buzz(40);
  setTimeout(()=>{G.lk=0;if(N.VIEW!=='score')return;if(G.sc[n]>=S.goal)over();else round()},450)};
$('sNone').onclick=()=>{if(G.lk)return;N.tone(400,.15,.08,'triangle');round()};
$('bRe').onclick=()=>{if(!rolling)roll()};
$('bCatSkip').onclick=()=>{if(rolling)return;newCat();roll()};
$('bEnd').onclick=$('bBack').onclick=()=>{if(G.lk)return;stop();over()};
function over(){stop();const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('bolt',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ⚡');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{stop();N.renderSetup();N.show('setup')};
const ob=$('back').onclick;$('back').onclick=()=>{stop();ob()};
$('hm').innerHTML=KK_ART('bolt','','art hm');$('oArt').innerHTML=KK_ART('cup');
N.renderSetup();N.show('setup');
})();
