/* Hot Takes: everyone votes secretly, then you see how split the group is. Whoever is outnumbered has to explain. */
(()=>{
const T={
de:{title:'Hot Takes',tag:'Steile These, geheime Stimme, volle Diskussion.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',roundsT:'Anzahl Takes',namesT:'Namen zeigen',
howT:'So geht’s',howB:'Eine steile These erscheint. Das Handy geht reihum und jeder stimmt geheim ab. Dann seht ihr, wie gespalten ihr seid. Wer in der Minderheit ist, muss sich erklären. Wer auf der Seite der Mehrheit war, bekommt einen Punkt.',start:'Spiel starten',errP:'Füge mindestens 3 Spieler hinzu.',
q:'Take {n} / {r}',secret:'Geheim abstimmen',yes:'Stimme zu',no:'Nope',skip:'Anderer Take',end:'Spiel beenden',nextQ:'Nächster Take',last:'Zum Ergebnis',
all:'Alle einer Meinung. Langweilig!',split:'Perfekt gespalten. Diskutiert!',ex1:'{n}, erklär dich!',exN:'{n}: Erklärt euch!',exY:'Die Mehrheit ist dagegen. Wer zugestimmt hat, erklärt sich.',exX:'Die Mehrheit ist dafür. Wer dagegen ist, erklärt sich.',def:'Verteidigung: 30 Sekunden',nobody:'–',
overE:'Spiel vorbei',won:'{n} kennt die Gruppe am besten!',tie:'Gleichstand an der Spitze!',settings:'Einstellungen',again:'Nochmal',me:'Deine Stimme',voted:'Abgestimmt ✓',votedN:'{a}/{b} haben abgestimmt',force:'Jetzt auflösen'},
tr:{title:'Hot Takes',tag:'Cesur iddia, gizli oy, bol tartışma.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',roundsT:'İddia sayısı',namesT:'İsimleri göster',
howT:'Nasıl oynanır?',howB:'Cesur bir iddia çıkar. Telefon sırayla dolaşır ve herkes gizlice oy verir. Sonra ne kadar bölündüğünüzü görürsünüz. Azınlıkta kalan kendini savunur. Çoğunluğun tarafında olan bir puan alır.',start:'Oyunu başlat',errP:'En az 3 oyuncu ekle.',
q:'İddia {n} / {r}',secret:'Gizlice oy ver',yes:'Katılıyorum',no:'Hayır',skip:'Başka iddia',end:'Oyunu bitir',nextQ:'Sonraki iddia',last:'Sonuca git',
all:'Herkes aynı fikirde. Sıkıcı!',split:'Tam ortadan bölündünüz. Tartışın!',ex1:'{n}, kendini savun!',exN:'{n}: Kendinizi savunun!',exY:'Çoğunluk karşı. Katılanlar kendini savunsun.',exX:'Çoğunluk katılıyor. Karşı çıkanlar kendini savunsun.',def:'Savunma: 30 saniye',nobody:'–',
overE:'Oyun bitti',won:'Grubu en iyi tanıyan: {n}!',tie:'Zirvede beraberlik!',settings:'Ayarlar',again:'Tekrar oyna',me:'Senin oyun',voted:'Oy verildi ✓',votedN:'{a}/{b} oy verdi',force:'Şimdi açıkla'},
en:{title:'Hot Takes',tag:'Bold claim, secret vote, full debate.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',roundsT:'Number of takes',namesT:'Show names',
howT:'How to play',howB:'A bold claim appears. The phone goes round and everyone votes in secret. Then you see how split you are. Whoever is in the minority has to explain. Everyone on the majority side gets a point.',start:'Start game',errP:'Add at least 3 players.',
q:'Take {n} / {r}',secret:'Vote in secret',yes:'Agree',no:'Nope',skip:'Other take',end:'End game',nextQ:'Next take',last:'To the results',
all:'Everyone agrees. Boring!',split:'Perfectly split. Discuss!',ex1:'{n}, explain yourself!',exN:'{n}: explain yourselves!',exY:'The majority disagrees. If you agreed, explain yourself.',exX:'The majority agrees. If you disagreed, explain yourself.',def:'Defence: 30 seconds',nobody:'–',
overE:'Game over',won:'{n} knows the group best!',tie:'Tie at the top!',settings:'Settings',again:'Play again',me:'Your vote',voted:'Voted ✓',votedN:'{a}/{b} have voted',force:'Reveal now'}};
const N=NG({key:'kk_take',T,def:{players:[],mode:'a',rounds:10,names:true},views:['setup','play','res','over']});
const {$,esc,S}=N;S.mode=KK.moodFix(S.mode,'a');let G=null,lock=0;
const txt=q=>N.lines(TAKES,TAKES[N.L]?N.L:'de',q.m)[q.i]||'';
const pickQ=()=>{const m=KK.moodDeck(S.mode);return {m,i:N.draw('kk_take_used_'+m,N.lines(TAKES,'de',m).length)}};
const flip=()=>{const e=$('rq');e.style.animation='none';void e.offsetWidth;e.style.animation=''};
$('names').checked=S.names!==false;$('names').onchange=e=>{S.names=e.target.checked;N.save()};
/* votes: [[name, 0|1]] → who agreed, who did not, who is outnumbered */
function count(v){const y=v.filter(x=>x[1]).map(x=>x[0]),n=v.filter(x=>!x[1]).map(x=>x[0]);return {y,n,maj:y.length===n.length?null:y.length>n.length?1:0,min:y.length===n.length?[]:y.length>n.length?n:y}}
function paintRes(q,v,no,r,names,last){const c=count(v),p=v.length?Math.round(c.y.length/v.length*100):0;
  $('sNo').textContent=N.t('q',{n:no,r});$('sTxt').textContent=txt(q);$('pY').textContent=`👍 ${p}%`;$('pN').textContent=`${100-p}% 👎`;
  $('sides').classList.toggle('hide',!names);$('sY').textContent=c.y.join(', ')||N.t('nobody');$('sN').textContent=c.n.join(', ')||N.t('nobody');
  $('say').textContent=c.maj===null?N.t('split'):!c.min.length?N.t('all'):names?N.t(c.min.length>1?'exN':'ex1',{n:c.min.join(', ')}):N.t(c.maj?'exX':'exY');
  KK.attachTimer&&KK.attachTimer($('res'),c.min.length?N.t('def'):'',$('sAct'));
  $('nx').textContent=N.t(last?'last':'nextQ');N.show('res');return p}
const grow=p=>{const b=$('bar');b.style.transition='none';b.style.width='50%';void b.offsetWidth;b.style.transition='';b.style.width=p+'%'};
const boo=()=>{N.tone(330,.18,.1,'triangle');N.tone(494,.18,.1,'triangle',.12);N.tone(740,.3,.1,'triangle',.24);N.buzz([30,40,60])};

/* ---------- one phone ---------- */
function start(){if(S.players.length<3){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';const o=KK.ordered(S.players.slice());G={o,sc:Object.fromEntries(o.map(n=>[n,0])),n:0};next()}
function next(){if(G.n>=S.rounds){over();return}G.n++;G.v=[];G.q=pickQ();turn();flip();N.tone(660,.12,.08)}
function turn(){$('rNo').textContent=N.t('q',{n:G.n,r:S.rounds});$('rTxt').textContent=txt(G.q);$('wN').textContent=G.o[(G.v.length+G.n-1)%G.o.length];$('rSkip').disabled=G.v.length>0;N.show('play')}
/* both buttons sound and feel the same, so nobody can hear the vote */
function vote(x){if(Date.now()<lock)return;lock=Date.now()+350;G.v.push([$('wN').textContent,x]);N.tone(620,.07,.08);N.buzz(15);
  if(G.v.length<G.o.length){turn();return}
  const c=count(G.v);if(c.maj!==null)(c.maj?c.y:c.n).forEach(n=>G.sc[n]++);grow(paintRes(G.q,G.v,G.n,S.rounds,S.names!==false,G.n>=S.rounds));boo()}
$('vY').onclick=()=>vote(1);$('vN').onclick=()=>vote(0);
$('rSkip').onclick=()=>{if(G.v.length)return;G.q=pickQ();turn();flip();N.tone(500,.1,.08)};
$('nx').onclick=next;$('rEnd').onclick=()=>over();
function over(){const l=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=l.filter(x=>x[1]===l[0][1]);KK.record('take',{players:l.map(x=>x[0]),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('take','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code)online();else{N.renderSetup();N.show('setup')}

/* ---------- online: everyone votes on their own phone ---------- */
function online(){
  const C=KO.code;let room=null,st=null,recK=null,resK=null,qK=null;
  const nm=id=>KO.name(room,id),on=id=>KO.online(room,id),host=()=>KO.isHost(room);
  const wS=KO.mk('div','kowait',$('go')),wP=KO.mk('div','kowait',document.querySelector('#play .vbtn')),wR=KO.mk('div','kowait',$('sAct')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));
  const force=document.createElement('button');force.className='koskip hide';force.textContent=N.t('force');wP.after(force);$('toSetup').removeAttribute('data-i');
  const act=fn=>KO.act(C,x=>{if(!x||x.g!=='take')return;return fn(x)});
  const lobby=KO.boot('take',r=>{room=r;sync()});$('back').onclick=lobby;
  function pick(x){const m=KK.moodDeck(x.mode),n=N.lines(TAKES,'de',m).length;x.used=x.used||{};let u=(x.used[m]||[]).slice(),pool=[...Array(n).keys()].filter(i=>!u.includes(i));if(!pool.length){u=[];pool=[...Array(n).keys()]}const i=pool[Math.floor(Math.random()*pool.length)];u.push(i);x.used[m]=u;return {m,i}}
  const cfg=()=>{N.save();KO.setMeta(C,{cfg:{mode:S.mode,rounds:S.rounds,names:S.names!==false}})};
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;cfg();N.applyLang()});
  $('names').onchange=e=>{if(!host()){e.target.checked=S.names!==false;return}S.names=e.target.checked;cfg()};
  function newGame(){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ids.length<3){$('err').textContent=N.t('errP');return}$('err').textContent='';
    const x={g:'take',seq:1,order:KK.ordered(ids),sc:{},n:1,rounds:S.rounds,mode:S.mode,names:S.names!==false,phase:'q',votes:{},used:KO.used('take',{})};ids.forEach(i=>x.sc[i]=0);x.q=pick(x);KO.setSt(C,x)}
  $('go').onclick=$('again').onclick=()=>{if(host())newGame()};
  $('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
  const pairs=x=>x.order.filter(i=>(x.votes||{})[i]!=null&&room.players[i]).map(i=>[i,x.votes[i]===1?1:0]);
  function finish(x){const c=count(pairs(x));x.sc=x.sc||{};if(c.maj!==null)(c.maj?c.y:c.n).forEach(i=>{x.sc[i]=(x.sc[i]||0)+1});x.phase='res';x.seq++;return x}
  const send=v=>{if(!st||st.phase!=='q'||(st.votes||{})[KO.uid]!=null)return;N.tone(620,.07,.08);N.buzz(15);const k=st.n;act(x=>{if(x.phase!=='q'||x.n!==k)return;x.votes=x.votes||{};if(x.votes[KO.uid]!=null)return;x.votes[KO.uid]=v;if(x.order.filter(on).every(i=>x.votes[i]!=null))return finish(x);x.seq++;return x})};
  $('vY').onclick=()=>send(1);$('vN').onclick=()=>send(2);
  force.onclick=()=>{if(host())act(x=>{if(x.phase!=='q'||!Object.keys(x.votes||{}).length)return;return finish(x)})};
  $('rSkip').onclick=()=>{if(host())act(x=>{if(x.phase!=='q'||Object.keys(x.votes||{}).length)return;x.q=pick(x);x.seq++;return x})};
  $('rEnd').onclick=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};
  $('nx').onclick=()=>{if(host())act(x=>{if(x.phase!=='res')return;if(x.n>=x.rounds)x.phase='over';else{x.n++;x.q=pick(x);x.votes={};x.phase='q'}x.seq++;return x})};
  function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{mode:S.mode,rounds:S.rounds,names:S.names!==false});if(!h&&c){S.mode=c.mode||S.mode;S.rounds=+c.rounds||S.rounds;S.names=c.names!==false}N.applyLang();$('names').checked=S.names!==false;$('names').disabled=!h;
    $('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    document.querySelectorAll('#setup .seg button').forEach(b=>b.disabled=!h);$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});N.show('setup')}
  function render(){const h=host(),wait=h?'':KO.t('wait',{n:nm(room.meta.host)});
    if(st.phase==='q'){const mine=(st.votes||{})[KO.uid],need=st.order.filter(on),n=need.filter(i=>(st.votes||{})[i]!=null).length,play=st.order.includes(KO.uid),k=st.n+':'+st.q.m+st.q.i;
      $('rNo').textContent=N.t('q',{n:st.n,r:st.rounds});$('rTxt').textContent=txt(st.q);$('wN').textContent=N.t(mine!=null?'voted':'me');
      $('vY').disabled=$('vN').disabled=mine!=null||!play;$('vY').classList.toggle('on',mine===1);$('vN').classList.toggle('on',mine===2);
      wP.textContent=N.t('votedN',{a:n,b:need.length});$('rSkip').disabled=n>0;document.querySelector('#play .acts').classList.toggle('hide',!h);force.classList.toggle('hide',!(h&&n>0));if(n&&n>=need.length)KO.move(room,'v'+st.seq,()=>force.onclick());else KO.moveOff();
      KO.turnPing(mine==null&&play);N.show('play');if(qK!==k){qK=k;flip()}}
    else if(st.phase==='res'){if(resK===st.n+':'+st.q.i&&N.VIEW==='res'){$('sAct').classList.toggle('hide',!h);wR.textContent=wait;return}
      const p=paintRes(st.q,pairs(st).map(([i,v])=>[nm(i),v]),st.n,st.rounds,st.names!==false,st.n>=st.rounds);resK=st.n+':'+st.q.i;grow(p);boo();$('sAct').classList.toggle('hide',!h);wR.textContent=wait}
    else{const sc={};st.order.filter(i=>room.players[i]).forEach(i=>sc[nm(i)]=(st.sc||{})[i]||0);const l=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=l.filter(x=>x[1]===l[0][1]);
      if(recK!==st.seq){recK=st.seq;KK.record('take',{players:l.map(x=>x[0]),winners:top.map(x=>x[0])});N.fanfare()}
      $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(sc,' ★');$('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!h);wO.textContent=wait;N.show('over')}}
  function sync(){st=room.st&&room.st.g==='take'?room.st:null;if(!st){resK=qK=null;paintSetup();return}render()}
}
})();
