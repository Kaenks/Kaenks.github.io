(()=>{
KK.injectOwn('lie',LIE,['story','list']);
const T={
de:{title:'Lügendetektor',tag:'Wahr oder gelogen? Wer durchschaut dich?',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',roundsT:'Runden pro Spieler',modeT:'Modus',mQuick:'⚡ Schnell',mClassic:'🤥 Klassisch',
howT:'So geht’s',howB:'Schnell: Du bekommst eine konkrete Frage und das Handy sagt dir heimlich, ob du ehrlich antwortest oder dir etwas ausdenkst. Alle anderen tippen: Wahr oder gelogen? Klassisch: Du nennst 3 Antworten zu einem Thema, eine davon ist gelogen. Du tippst sie heimlich ein, dann stehen sie groß auf dem Bildschirm und alle stimmen ab. Wer richtig liegt, bekommt einen Punkt. Für jeden, den du reinlegst, bekommst du einen.',start:'Spiel starten',errP:'Füge mindestens 3 Spieler hinzu.',
no:'RUNDE {n} / {r}',qK:'Deine Frage',lK:'Nenne 3 – eins ist gelogen',sTrue:'WAHRHEIT',sTrueB:'Antworte ehrlich und erzähl, was wirklich war.',sLie:'LÜGE',sLieB:'Denk dir eine glaubwürdige Geschichte aus!',
hideQ:'Verstanden – verdecken',hideC:'Fertig – verdecken',quickHint:'Merk dir deine Rolle. Gleich siehst nur noch die Frage.',classicHint:'Tipp deine 3 Antworten ein und markiere die Lüge. Die anderen sehen gleich nur die Antworten.',aPh:'Antwort {n}',lieBtn:'🤥 Lüge',needLie:'Markiere, welche Antwort gelogen ist.',otherTopic:'Andere Frage',end:'Spiel beenden',handSub:'Nur {n} schaut jetzt hin – gleich kommt deine geheime Aufgabe.',
tells:'{n} ERZÄHLT',ans:'Antwort {n}',quickVote:'{n} erzählt jetzt. Danach tippt jeder: Wahr oder gelogen?',classicVote:'{n} liest die Antworten vor. Jeder tippt, welche gelogen ist.',vTrue:'Wahr',vLie:'Gelogen',reveal:'Aufdecken 🔍',waitAll:'Erst alle abstimmen lassen',
wasTrue:'WAHR!',wasLie:'GELOGEN!',stLie:'LÜGE',stTrue:'WAHR',gainR:'+1 für {n}',gainNone:'Keiner lag richtig!',gainT:'{n} hat {k} reingelegt: +{k}',next:'Weiter',
overE:'Spiel vorbei',won:'{n} ist der beste Lügner!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Yalan Makinesi',tag:'Doğru mu yalan mı? Seni kim çözecek?',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',roundsT:'Oyuncu başına tur',modeT:'Mod',mQuick:'⚡ Hızlı',mClassic:'🤥 Klasik',
howT:'Nasıl oynanır?',howB:'Hızlı: Somut bir soru alırsın ve telefon sana gizlice dürüst mü cevap vereceğini yoksa uyduracağını söyler. Diğerleri tahmin eder: Doğru mu yalan mı? Klasik: Bir konu hakkında 3 cevap verirsin, biri yalan. Bunları gizlice yazarsın, sonra ekranda büyükçe görünür ve herkes oy verir. Doğru bilen 1 puan alır. Kandırdığın her kişi için sen 1 puan alırsın.',start:'Oyunu başlat',errP:'En az 3 oyuncu ekle.',
no:'TUR {n} / {r}',qK:'Sorun',lK:'3 tane söyle – biri yalan',sTrue:'DOĞRU',sTrueB:'Dürüst cevap ver, gerçekte ne olduysa anlat.',sLie:'YALAN',sLieB:'İnandırıcı bir hikâye uydur!',
hideQ:'Anladım – gizle',hideC:'Tamam – gizle',quickHint:'Rolünü aklında tut. Birazdan sadece soru görünecek.',classicHint:'3 cevabını yaz ve yalan olanı işaretle. Diğerleri birazdan sadece cevapları görecek.',aPh:'Cevap {n}',lieBtn:'🤥 Yalan',needLie:'Hangi cevabın yalan olduğunu işaretle.',otherTopic:'Başka soru',end:'Oyunu bitir',handSub:'Şimdi sadece {n} baksın – gizli görevin geliyor.',
tells:'{n} ANLATIYOR',ans:'Cevap {n}',quickVote:'{n} şimdi anlatıyor. Sonra herkes tahmin eder: Doğru mu yalan mı?',classicVote:'{n} cevapları okuyor. Herkes hangisinin yalan olduğunu tahmin eder.',vTrue:'Doğru',vLie:'Yalan',reveal:'Açıkla 🔍',waitAll:'Önce herkes oy versin',
wasTrue:'DOĞRU!',wasLie:'YALAN!',stLie:'YALAN',stTrue:'DOĞRU',gainR:'{n} için +1',gainNone:'Kimse bilemedi!',gainT:'{n}, {k} kişiyi kandırdı: +{k}',next:'Devam',
overE:'Oyun bitti',won:'En iyi yalancı: {n}!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Lie Detector',tag:'True or made up? Who can see through you?',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',roundsT:'Rounds per player',modeT:'Mode',mQuick:'⚡ Quick',mClassic:'🤥 Classic',
howT:'How to play',howB:'Quick: you get a concrete question and the phone secretly tells you whether to answer honestly or make something up. Everyone else guesses: true or lie? Classic: you give 3 answers on a topic, one of them is a lie. You type them in secretly, then they show up big on screen and everyone votes. Guess right and you get a point. For everyone you fool, you get one.',start:'Start game',errP:'Add at least 3 players.',
no:'ROUND {n} / {r}',qK:'Your question',lK:'Name 3 – one is a lie',sTrue:'TRUTH',sTrueB:'Answer honestly and tell what really happened.',sLie:'LIE',sLieB:'Make up a believable story!',
hideQ:'Got it – hide',hideC:'Done – hide',quickHint:'Remember your role. In a moment only the question is shown.',classicHint:'Type your 3 answers and mark the lie. The others will only see the answers.',aPh:'Answer {n}',lieBtn:'🤥 Lie',needLie:'Mark which answer is the lie.',otherTopic:'Other question',end:'End game',handSub:'Only {n} looks now – your secret task is coming.',
tells:'{n} IS TELLING',ans:'Answer {n}',quickVote:'{n} tells their story now. Then everyone taps: true or lie?',classicVote:'{n} reads the answers out. Everyone taps which one is the lie.',vTrue:'True',vLie:'Lie',reveal:'Reveal 🔍',waitAll:'Let everyone vote first',
wasTrue:'TRUE!',wasLie:'A LIE!',stLie:'LIE',stTrue:'TRUE',gainR:'+1 for {n}',gainNone:'Nobody got it!',gainT:'{n} fooled {k}: +{k}',next:'Next',
overE:'Game over',won:'{n} is the best liar!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_lie',T,def:{players:[],rounds:1,mode:'quick'},views:['setup','turn','vote','over']});
const {$,esc,S}=N;let G=null;
if(!['quick','classic'].includes(S.mode))S.mode='quick';
const LET=['A','B','C'];
const src=k=>LIE[N.L][k].trim().split('\n');
const pop=el=>{el.style.animation='none';void el.offsetWidth;el.style.animation=''};
function start(){if(S.players.length<3){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';
  G={sc:Object.fromEntries(S.players.map(n=>[n,0])),order:KK.ordered(S.players.slice()),i:0,mode:S.mode};turn()}
const who=()=>G.order[G.i%G.order.length];
const voters=()=>Object.keys(G.sc).filter(n=>n!==who());
function newTopic(){const k=G.mode==='quick'?'story':'list',list=src(k);G.tp=list[N.draw('kk_lie_u_'+k+'_'+N.L,list.length)];$('tTopic').textContent=G.tp;
  if(G.mode==='quick'){G.truth=Math.random()<.5;$('tSecret').innerHTML=`<div class="secret ${G.truth?'true':'lie'}">${esc(N.t(G.truth?'sTrue':'sLie'))}<small>${esc(N.t(G.truth?'sTrueB':'sLieB'))}</small></div>`}
  pop($('tc'))}
async function turn(){if(G.i>=G.order.length*S.rounds){over();return}
  const w=who();N.show('turn');$('turn').style.visibility='hidden';
  if(KK.handoff)await KK.handoff(w,N.t('handSub',{n:w}));$('turn').style.visibility='';
  $('tNo').textContent=N.t('no',{n:Math.floor(G.i/G.order.length)+1,r:S.rounds});$('tWho').textContent=w;$('tErr').textContent='';
  const q=G.mode==='quick';$('tK').textContent=N.t(q?'qK':'lK');$('tHint').textContent=N.t(q?'quickHint':'classicHint');$('tGo').textContent=N.t(q?'hideQ':'hideC');
  $('tSecret').innerHTML='';$('wr').classList.toggle('hide',q);
  if(!q){G.ans=['','',''];G.lie=-1;$('wr').innerHTML=LET.map((l,i)=>`<label data-i="${i}"><b>${l}</b><input maxlength="80" autocomplete="off" placeholder="${esc(N.t('aPh',{n:l}))}"><button type="button" data-lie="${i}">${esc(N.t('lieBtn'))}</button></label>`).join('')}
  newTopic();N.tone(660,.12,.08)}
$('wr').addEventListener('click',e=>{const b=e.target.closest('[data-lie]');if(!b)return;G.lie=+b.dataset.lie;$('wr').querySelectorAll('label').forEach((l,i)=>l.classList.toggle('lie',i===G.lie));$('tErr').textContent='';N.tone(300,.1,.08,'sawtooth');N.buzz(15)});
$('tNew').onclick=()=>{newTopic();N.tone(500,.08,.06)};
$('tGo').onclick=()=>{if(G.mode==='classic'){if(G.lie<0){$('tErr').textContent=N.t('needLie');N.buzz([30,30,30]);return}G.ans=[...$('wr').querySelectorAll('input')].map(x=>x.value.trim())}
  G.votes={};vote()};
function vote(){const w=who(),q=G.mode==='quick';$('vE').textContent=N.t('tells',{n:w});$('vK').textContent=N.t(q?'qK':'lK');$('vTopic').textContent=G.tp;
  $('vSt').className='st';$('vSt').innerHTML=q?'':G.ans.map((a,i)=>`<div class="s"><b>${LET[i]}</b><span>${esc(a||N.t('ans',{n:LET[i]}))}</span><em></em></div>`).join('');
  $('vStamp').className='stamp hide';$('vHint').textContent=N.t(q?'quickVote':'classicVote',{n:w});$('vGain').textContent='';
  paintRows();$('vGo').textContent=N.t('reveal');$('vGo').onclick=reveal;N.show('vote');N.noise(.2,.2)}
function paintRows(done){const q=G.mode==='quick';
  $('vRows').innerHTML=voters().map(n=>{const v=G.votes[n];let cls='',res='';if(done){const ok=q?(v==='t')===G.truth:+v===G.lie;cls=ok?' ok':' no';res=`<span class="res">${ok?'✓':'✗'}</span>`}
    const opts=q?`<button data-v="t" class="t${v==='t'?' on':''}">${esc(N.t('vTrue'))}</button><button data-v="l" class="${v==='l'?'on':''}">${esc(N.t('vLie'))}</button>`:LET.map((l,i)=>`<button data-v="${i}" class="${v===String(i)?'on':''}">${l}</button>`).join('');
    return `<div class="vr${cls}" data-n="${esc(n)}"><span class="nm">${esc(n)} <small style="opacity:.6">· ${G.sc[n]}★</small></span>${done?res:`<div class="opts">${opts}</div>`}</div>`}).join('');
  const all=voters().every(n=>G.votes[n]!=null);if(!done){$('vGo').disabled=!all;$('vGo').title=all?'':N.t('waitAll')}}
$('vRows').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const n=b.closest('[data-n]').dataset.n;G.votes[n]=b.dataset.v;paintRows();N.tone(820,.05,.06);N.buzz(10)};
function reveal(){const q=G.mode==='quick',w=who();$('vGo').disabled=true;
  /* drum roll */
  for(let k=0;k<10;k++)N.tone(90+k*6,.06,.12,'square',k*.08);
  setTimeout(()=>{const right=voters().filter(n=>q?(G.votes[n]==='t')===G.truth:+G.votes[n]===G.lie),fooled=voters().length-right.length;
    right.forEach(n=>G.sc[n]++);G.sc[w]+=fooled;
    if(q){const st=$('vStamp');st.textContent=N.t(G.truth?'wasTrue':'wasLie');st.className='stamp '+(G.truth?'t':'l')}
    else{$('vSt').classList.add('rev');[...$('vSt').children].forEach((s,i)=>{s.classList.add(i===G.lie?'lie':'tru');s.querySelector('em').textContent=N.t(i===G.lie?'stLie':'stTrue')})}
    paintRows(true);
    $('vGain').textContent=[right.length?N.t('gainR',{n:right.join(', ')}):N.t('gainNone'),fooled?N.t('gainT',{n:w,k:fooled}):''].filter(Boolean).join(' · ');
    if(fooled>right.length){N.tone(200,.4,.12,'sawtooth');N.tone(150,.5,.12,'sawtooth',.15)}else{N.tone(988,.1,.08);N.tone(1319,.18,.1,'sine',.08)}N.buzz([60,40,90]);
    $('vGo').textContent=N.t('next');$('vGo').disabled=false;$('vGo').onclick=()=>{G.i++;turn()}},850)}
$('tEnd').onclick=over;
function over(){const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('lie',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('lie','','art hm');$('oArt').innerHTML=KK_ART('cup');
N.renderSetup();N.show('setup');
})();
