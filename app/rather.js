(()=>{
KK.injectOwn('rather',RATHER_CARDS,['f','p']);
const T={
de:{title:'Wer würde eher…?',tag:'Zählt runter, zeigt aufeinander, keine Ausreden.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',modeT:'Fragen',m_f:'Familie',m_p:'Party',m_a:'Beides',
howT:'So geht’s',howB:'Eine Frage erscheint. Tippt auf „3, 2, 1 – Zeigen!“ und alle zeigen gleichzeitig auf die Person, die es am ehesten tun würde. Wer die meisten Finger abbekommt, kriegt einen Punkt. Am Ende seht ihr, wer der Gruppe am meisten zugetraut wird.',start:'Spiel starten',errP:'Füge mindestens 3 Spieler hinzu.',
pre:'Wer würde eher…',q:'Frage {n} / {r}',roundsT:'Anzahl Fragen',count:'3, 2, 1 – Zeigen!',go:'ZEIGT!',skip:'Andere Frage',end:'Spiel beenden',voteE:'Abstimmung',voteH:'Wen hat’s erwischt?',tie2:'Unentschieden',none:'Keiner',
overE:'Spiel vorbei',won:'{n} würde am ehesten alles tun!',tie:'Gleichstand an der Spitze!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Kim daha çok…?',tag:'Geri say, birbirinizi gösterin, bahane yok.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',modeT:'Sorular',m_f:'Aile',m_p:'Parti',m_a:'İkisi de',
howT:'Nasıl oynanır?',howB:'Bir soru çıkar. „3, 2, 1 – Göster!“e dokunun ve herkes aynı anda bunu en çok kimin yapacağını göstersin. En çok parmağı alan 1 puan kazanır. Sonunda grubun en çok kimden şüphelendiğini görürsünüz.',start:'Oyunu başlat',errP:'En az 3 oyuncu ekle.',
pre:'Kim daha çok…',q:'Soru {n} / {r}',roundsT:'Soru sayısı',count:'3, 2, 1 – Göster!',go:'GÖSTER!',skip:'Başka soru',end:'Oyunu bitir',voteE:'Oylama',voteH:'Kim yakalandı?',tie2:'Berabere',none:'Kimse',
overE:'Oyun bitti',won:'Her şeyi en çok {n} yapar!',tie:'Zirvede beraberlik!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Who would rather…?',tag:'Count down, point at each other, no excuses.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',modeT:'Questions',m_f:'Family',m_p:'Party',m_a:'Both',
howT:'How to play',howB:'A question appears. Tap “3, 2, 1 – Point!” and everyone points at the person most likely to do it at the same time. Whoever gets the most fingers gets a point. At the end you’ll see who the group suspects the most.',start:'Start game',errP:'Add at least 3 players.',
pre:'Who would rather…',q:'Question {n} / {r}',roundsT:'Number of questions',count:'3, 2, 1 – Point!',go:'POINT!',skip:'Other question',end:'End game',voteE:'The vote',voteH:'Who got caught?',tie2:'It’s a tie',none:'Nobody',
overE:'Game over',won:'{n} would do anything!',tie:'Tie at the top!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_rather',T,def:{players:[],mode:'a',rounds:10},views:['setup','play','vote','over']});
const {$,esc,S}=N;let G=null;
function pickQ(){const m=S.mode==='a'?(Math.random()<.5?'f':'p'):S.mode;const n=N.lines(RATHER_CARDS,'de',m).length;return {m,i:N.draw('kk_rather_used_'+m,n)}}
function start(){if(S.players.length<3){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';G={sc:Object.fromEntries(S.players.map(n=>[n,0])),n:0};next()}
function paint(){$('rNo').textContent=N.t('q',{n:G.n,r:S.rounds});$('rTxt').textContent=N.lines(RATHER_CARDS,N.L,G.q.m)[G.q.i].replace(/^…/,'');
  $('rChips').innerHTML=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]).map(([n,s])=>`<span>${esc(n)} · ${s}</span>`).join('');$('vTxt').textContent=N.t('pre')+' '+$('rTxt').textContent}
function anim(){const el=$('rq');el.style.animation='none';void el.offsetWidth;el.style.animation=''}
function next(){if(G.n>=S.rounds){over();return}G.n++;G.q=pickQ();paint();N.show('play');anim();N.tone(660,.12,.08)}
$('rSkip').onclick=()=>{G.q=pickQ();paint();anim();N.tone(500,.1,.08)};
$('rCount').onclick=()=>{const cd=$('cd'),b=$('cdN');cd.classList.remove('hide');let k=3;
  const step=()=>{b.className='pop';void b.offsetWidth;
    if(k>0){b.textContent=k;N.tone(440+(3-k)*110,.15,.12,'square');N.buzz(30);k--;setTimeout(step,700)}
    else{b.textContent=N.t('go');b.className='go pop';N.tone(1046,.3,.12,'square');N.tone(1318,.3,.08,'sine',.05);N.buzz([60,40,60]);
      setTimeout(()=>{cd.classList.add('hide');$('vGrid').innerHTML=S.players.filter(n=>n in G.sc).map(n=>`<button class="pt" data-p="${esc(n)}"><span class="n">${esc(n)}</span><small style="opacity:.6">${G.sc[n]} ★</small></button>`).join('');N.show('vote')},1100)}};
  step()};
$('vGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;b.classList.add('sel');G.sc[b.dataset.p]++;N.tone(988,.08);N.tone(1319,.14,.1,'sine',.07);N.buzz(40);setTimeout(next,380)};
$('vTie').onclick=$('vNone').onclick=()=>{N.tone(400,.15,.08,'triangle');next()};
$('rEnd').onclick=over;
function over(){const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('rather',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('rather','','art hm');$('oArt').innerHTML=KK_ART('cup');
N.renderSetup();N.show('setup');
})();
