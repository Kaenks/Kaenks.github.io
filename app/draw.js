(()=>{
const T={
de:{title:'Doodle King',tag:'Einer malt, alle raten. Wer’s zuerst erkennt, punktet.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',timeT:'Zeit zum Malen',roundsT:'Runden',diffS:'Bestimmt, wie schwer die Wörter sind.',
howT:'So geht’s',howB:'Du bekommst heimlich drei Wörter und suchst dir eines aus. Dann malst du es am Handy, ohne zu reden und ohne Buchstaben. Die anderen rufen, was es ist. Wer es zuerst errät, bekommt 2 Punkte. Du bekommst 1 Punkt, wenn es jemand errät.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
no:'Runde {n} / {r}',onlyYou:'Nur du schaust jetzt aufs Handy. Gleich malst du.',iam:'Ich bin {n}',pickW:'Such dir ein Wort aus',pickH:'Nicht verraten!',other:'Andere Wörter',peek:'Wort: gedrückt halten',guessed:'Erraten!',give:'Aufgeben',up:'Zeit um!',whoT:'Wer hat’s zuerst erraten?',nobody:'Niemand',itWas:'Das war’s',end:'Spiel beenden',
overE:'Spiel vorbei',won:'{n} ist der Doodle King!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Doodle King',tag:'Biri çizer, herkes tahmin eder. İlk bilen puanı alır.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',timeT:'Çizim süresi',roundsT:'Tur sayısı',diffS:'Kelimelerin ne kadar zor olduğunu belirler.',
howT:'Nasıl oynanır?',howB:'Gizlice üç kelime görürsün ve birini seçersin. Sonra onu telefonda çizersin – konuşmak ve harf yazmak yok. Diğerleri ne olduğunu söyler. İlk bilen 2 puan alır. Biri bilirse sen de 1 puan alırsın.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
no:'Tur {n} / {r}',onlyYou:'Şimdi telefona sadece sen bak. Birazdan çiziyorsun.',iam:'Ben {n}',pickW:'Bir kelime seç',pickH:'Kimseye söyleme!',other:'Başka kelimeler',peek:'Kelime: basılı tut',guessed:'Bilindi!',give:'Vazgeç',up:'Süre doldu!',whoT:'İlk kim bildi?',nobody:'Hiç kimse',itWas:'Cevap buydu',end:'Oyunu bitir',
overE:'Oyun bitti',won:'Doodle King: {n}!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Doodle King',tag:'One draws, everyone guesses. First to get it scores.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',timeT:'Drawing time',roundsT:'Rounds',diffS:'Sets how hard the words are.',
howT:'How to play',howB:'You secretly see three words and pick one. Then you draw it on the phone – no talking, no letters. The others shout what it is. Whoever gets it first scores 2 points. You score 1 point if somebody gets it.',start:'Start game',errP:'Add at least 2 players.',
no:'Round {n} / {r}',onlyYou:'Only you look at the phone now. You’re about to draw.',iam:'I am {n}',pickW:'Pick a word',pickH:'Keep it secret!',other:'Other words',peek:'Word: press and hold',guessed:'Got it!',give:'Give up',up:'Time’s up!',whoT:'Who got it first?',nobody:'Nobody',itWas:'That was it',end:'End game',
overE:'Game over',won:'{n} is the Doodle King!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_draw',T,def:{players:[],time:90,rounds:2,diff:'e'},views:['setup','ready','pick','play','who','over']});
const {$,esc,S}=N;let G=null,raf=0,pad=null;
/* things that can be drawn: animals, objects, food, places, sports, jobs, winter */
const W=[];['animal','object','food','place','sport','job','winter','action'].forEach(c=>['e','m','h'].forEach(l=>((QC_WORDS[c]||{})[l]||'').split(';').filter(Boolean).forEach(x=>{const a=x.split('|');W.push({l:c==='action'&&l==='e'?'m':l,tr:a[0],de:a[1]||a[0],en:a[2]||a[1]||a[0]})})));
const pool=d=>W.map((w,i)=>i).filter(i=>W[i].l===(d||S.diff||'e'));
const three=()=>[0,1,2].map(()=>KK.fresh('kk_draw_u_'+S.diff,pool()));
const who=()=>G.o[G.i%G.o.length];
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';const o=KK.ordered(S.players.slice());G={o,sc:Object.fromEntries(o.map(n=>[n,0])),i:0,pics:[]};ready()}
function ready(){cancelAnimationFrame(raf);if(G.i>=G.o.length*S.rounds){over();return}$('rNo').textContent=N.t('no',{n:Math.floor(G.i/G.o.length)+1,r:S.rounds});$('rWho').textContent=who();$('rArt').innerHTML=KK.face(who());$('rGo').textContent=N.t('iam',{n:who()});N.show('ready')}
const words=()=>{G.ch=three();$('wList').innerHTML=G.ch.map(i=>`<button type="button" data-w="${i}">${esc(W[i][N.L])}</button>`).join('')};
$('rGo').onclick=()=>{words();$('wNew').disabled=false;N.show('pick')};
$('wNew').onclick=()=>{words();$('wNew').disabled=true;N.tone(500,.1,.07)};
$('wList').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;G.w=+b.dataset.w;play()};
/* the bar above the picture: clock and the word, visible only while a finger is on it */
const top=(w,id)=>`<div class="dtop"><span class="dt" id="dT"></span><button class="dw" type="button" id="dW"></button></div>`;
const hold=(b,w)=>{const off=()=>{b.textContent=N.t('peek')};off();b.onpointerdown=e=>{e.preventDefault();b.textContent=w};b.onpointerup=b.onpointercancel=b.onpointerleave=off;b.oncontextmenu=e=>e.preventDefault()};
function play(){const p=$('pad');p.innerHTML=top()+'<div id="dP" style="display:contents"></div>'+`<div class="dbt"><button class="pri" type="button" id="dOk">${esc(N.t('guessed'))}</button><button type="button" id="dNo">${esc(N.t('give'))}</button></div>`;N.show('play');pad=KK_PAD.make($('dP'),{draw:true});pad.all();hold($('dW'),W[G.w][N.L]);N.tone(700,.12,.08);N.buzz(30);
  $('dOk').onclick=()=>who2(true);$('dNo').onclick=()=>who2(false);
  const end=Date.now()+S.time*1000;let last=-1;cancelAnimationFrame(raf);const f=()=>{if(N.VIEW!=='play')return;const s=Math.max(0,Math.ceil((end-Date.now())/1000)),e=$('dT');e.textContent=s;e.classList.toggle('low',s<=10);if(s!==last){last=s;if(s<=5&&s>0)N.tone(900,.06,.08,'square')}if(!s){N.tone(200,.5,.18,'sawtooth');N.buzz([80,50,120]);who2(null);return}raf=requestAnimationFrame(f)};f()}
function who2(ok){cancelAnimationFrame(raf);G.img=pad.image(300);G.pics.push({src:G.img,w:G.w,n:who(),e:!pad.get().length});$('wImg').src=G.img;$('wSol').textContent=W[G.w][N.L];$('wE').textContent=N.t(ok===null?'up':'itWas');
  $('wGrid').innerHTML=G.o.filter(n=>n!==who()).map(n=>`<button class="pt" data-p="${esc(n)}"><span class="n">${esc(n)}</span><small style="opacity:.7;font-weight:800">${G.sc[n]} ★</small></button>`).join('');
  if(ok===false){N.tone(300,.2,.1,'triangle');$('wHint').textContent=''}else $('wHint').textContent=N.t('whoT');$('wGrid').classList.toggle('hide',ok===false);$('wNone').textContent=N.t(ok===false?'next':'nobody');N.show('who')}
for(const l in T)T[l].next={de:'Weiter',tr:'Devam',en:'Next'}[l];
$('wGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||G.lock)return;G.lock=1;const p=b.dataset.p,d=who();b.classList.add('sel');G.sc[p]+=2;G.sc[d]++;N.tone(988,.08);N.tone(1319,.16,.1,'sine',.07);N.buzz(30);setTimeout(()=>{G.lock=0;G.i++;ready();if(N.VIEW==='ready'&&KK.undo)KK.undo(()=>{G.sc[p]-=2;G.sc[d]--;G.i--;G.pics.pop();$('wImg').src=G.img;who2(true)})},420)};
$('wNone').onclick=()=>{if(G.lock)return;N.tone(400,.12,.08,'triangle');G.i++;ready()};
$('rEnd').onclick=()=>over();
function gal(p){p=p.filter(x=>!x.e);$('gal').classList.toggle('hide',!p.length);$('gal').innerHTML=p.map(x=>`<figure><img src="${x.src}" alt=""><figcaption>${esc(W[x.w][N.L])}<br>${esc(x.n)}</figcaption></figure>`).join('')}
function over(){cancelAnimationFrame(raf);const l=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),t=l.filter(x=>x[1]===l[0][1]);KK.record('draw',{players:G.o.slice(),winners:t.map(x=>x[0])});$('oWin').textContent=t.length>1?N.t('tie'):N.t('won',{n:t[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');gal(G.pics);N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
{const ob=$('back').onclick;$('back').onclick=()=>{cancelAnimationFrame(raf);ob()}}
$('hm').innerHTML=KK_ART('draw','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code)KK_ON3('draw',{N,W,pool,top,hold,gal,cfg:()=>({rounds:S.rounds,time:S.time,diff:S.diff}),setCfg:c=>{S.rounds=+c.rounds||S.rounds;S.time=+c.time||S.time;S.diff=c.diff||S.diff}});else{N.renderSetup();N.show('setup')}
})();
