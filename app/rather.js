(()=>{
const BASE=JSON.parse(JSON.stringify(window.RATHER_CARDS));
if(!(window.KO&&KO.code))KK.injectOwn('rather',RATHER_CARDS,['f','p']);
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
const {$,esc,S}=N;if(S.mode==='p')S.mode='a';S.mode=KK.moodFix(S.mode,'a');let G=null;
let DQ=new URLSearchParams(location.search).get('dq');
function pickQ(){if(DQ!=null){const i=+DQ;DQ=null;if(i>=0&&i<N.lines(RATHER_CARDS,'de','f').length)return {m:'f',i}}const m=KK.moodDeck(S.mode);const n=N.lines(RATHER_CARDS,'de',m).length;return {m,i:N.draw('kk_rather_used_'+m,n)}}
function start(){if(S.players.length<(S.mode==='c'?2:3)){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';G={sc:Object.fromEntries(S.players.map(n=>[n,0])),n:0};next()}
function paint(){$('rNo').textContent=N.t('q',{n:G.n,r:S.rounds});$('rTxt').textContent=N.lines(RATHER_CARDS,N.L,G.q.m)[G.q.i].replace(/^…/,'');
  $('rChips').innerHTML=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]).map(([n,s])=>`<span>${esc(n)} · ${s}</span>`).join('');$('vTxt').textContent=N.t('pre')+' '+$('rTxt').textContent}
function anim(){const el=$('rq');el.style.animation='none';void el.offsetWidth;el.style.animation=''}
function next(){G.lk=0;if(G.n>=S.rounds){over();return}G.n++;G.q=pickQ();paint();N.show('play');anim();N.tone(660,.12,.08)}
$('rSkip').onclick=()=>{G.q=pickQ();paint();anim();N.tone(500,.1,.08)};
$('rCount').onclick=()=>{const cd=$('cd'),b=$('cdN');cd.classList.remove('hide');let k=3;
  const step=()=>{b.className='pop';void b.offsetWidth;
    if(k>0){b.textContent=k;N.tone(440+(3-k)*110,.15,.12,'square');N.buzz(30);k--;setTimeout(step,700)}
    else{b.textContent=N.t('go');b.className='go pop';N.tone(1046,.3,.12,'square');N.tone(1318,.3,.08,'sine',.05);N.buzz([60,40,60]);
      setTimeout(()=>{cd.classList.add('hide');$('vGrid').innerHTML=S.players.filter(n=>n in G.sc).map(n=>`<button class="pt" data-p="${esc(n)}"><span class="n">${esc(n)}</span><small style="opacity:.6">${G.sc[n]} ★</small></button>`).join('');N.show('vote')},1100)}};
  step()};
$('vGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||G.lk)return;G.lk=1;b.classList.add('sel');G.sc[b.dataset.p]++;N.tone(988,.08);N.tone(1319,.14,.1,'sine',.07);N.buzz(40);setTimeout(next,380)};
$('vTie').onclick=$('vNone').onclick=()=>{if(G.lk)return;N.tone(400,.15,.08,'triangle');next()};
$('rEnd').onclick=over;
function over(){const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('rather',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('rather','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code)online();else{N.renderSetup();N.show('setup')}

/* ================= online: everyone votes secretly on their own phone ================= */
function online(){
  const OT={de:{reads:'{n} liest vor',cnt:'3, 2, 1 – Abstimmen!',voteH:'Tipp auf die Person!',voted:'Abgestimmt ✓',votedN:'{a}/{b} haben abgestimmt',force:'Jetzt auflösen',res:'Ergebnis',next:'Nächste Frage',last:'Zum Ergebnis',got:'{n} bekommt den Punkt!',tieP:'Gleichstand – alle bekommen einen Punkt',noV:'Keine Stimmen'},
    tr:{reads:'{n} okuyor',cnt:'3, 2, 1 – Oyla!',voteH:'Kişiye dokun!',voted:'Oy verildi ✓',votedN:'{a}/{b} oy verdi',force:'Şimdi açıkla',res:'Sonuç',next:'Sonraki soru',last:'Sonuca git',got:'Puan {n}’in!',tieP:'Beraberlik – hepsi bir puan alır',noV:'Oy yok'},
    en:{reads:'{n} reads it out',cnt:'3, 2, 1 – Vote!',voteH:'Tap the person!',voted:'Voted ✓',votedN:'{a}/{b} have voted',force:'Reveal now',res:'Result',next:'Next question',last:'To the results',got:'{n} gets the point!',tieP:'Tie – everyone tied gets a point',noV:'No votes'}};
  const o=(k,x)=>{let v=(OT[N.L]||OT.de)[k]||k;if(x)for(const y in x)v=v.split('{'+y+'}').join(x[y]);return v};
  const C=KO.code;let room=null,st=null,cdK=null,recK=null,lastSeq=null;
  const nm=id=>KO.name(room,id),on=id=>KO.online(room,id),host=()=>KO.isHost(room);
  const wS=KO.mk('div','kowait',$('go')),wP=KO.mk('div','kowait',document.querySelector('#play .acts')),wV=KO.mk('div','kowait',$('vGrid')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));
  const nextB=document.createElement('button');nextB.className='pri hide';nextB.style.cssText='margin-top:18px;min-height:58px;width:100%;max-width:440px';document.querySelector('#vote .acts').after(nextB);
  const force=document.createElement('button');force.className='koskip hide';force.textContent=o('force');nextB.after(force);
  document.querySelector('#vote .acts').classList.add('hide');$('toSetup').removeAttribute('data-i');
  const act=fn=>KO.act(C,x=>{if(!x||x.g!=='rather')return;return fn(x)});
  const lobby=KO.boot('rather',r=>{room=r;sync()});$('back').onclick=lobby;
  const lines=(lang,m)=>N.lines(BASE,BASE[lang]?lang:'de',m);
  function pick(x){const m=KK.moodDeck(x.mode),n=lines('de',m).length;x.used=x.used||{};let u=(x.used[m]||[]).slice();let pool=[...Array(n).keys()].filter(i=>!u.includes(i));if(!pool.length){u=[];pool=[...Array(n).keys()]}const i=pool[Math.floor(Math.random()*pool.length)];u.push(i);x.used[m]=u;return {m,i}}
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();KO.setMeta(C,{cfg:{mode:S.mode,rounds:S.rounds}});N.applyLang()});
  function newGame(){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ids.length<(S.mode==='c'?2:3)){$('err').textContent=N.t('errP');return}$('err').textContent='';
    const x={g:'rather',seq:1,order:KK.ordered(ids),sc:{},n:1,rounds:S.rounds,mode:S.mode,phase:'q',votes:{},used:KO.used('rather',{})};ids.forEach(id=>x.sc[id]=0);x.reader=x.order[0];x.q=pick(x);KO.setSt(C,x)}
  $('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
  $('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
  const canRead=()=>st&&(st.reader===KO.uid||(host()&&!on(st.reader)));
  $('rSkip').onclick=()=>{if(canRead())act(x=>{if(x.phase!=='q')return;x.q=pick(x);x.seq++;return x})};
  $('rCount').onclick=()=>{if(canRead())act(x=>{if(x.phase!=='q')return;x.phase='vote';x.votes={};x.cdAt=KO.now();x.seq++;return x})};
  $('rEnd').onclick=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};
  function finish(x){const c={};Object.values(x.votes||{}).forEach(v=>{c[v]=(c[v]||0)+1});const mx=Math.max(0,...Object.values(c));const top=mx?Object.keys(c).filter(k=>c[k]===mx):[];
    x.sc=x.sc||{};top.forEach(id=>{x.sc[id]=(x.sc[id]||0)+1});x.res={c,top};x.phase='res';x.seq++;return x}
  $('vGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!st||st.phase!=='vote'||(st.votes||{})[KO.uid]||KO.now()<st.cdAt+2600)return;const v=b.dataset.p;N.tone(988,.08);N.buzz(30);
    act(x=>{if(x.phase!=='vote')return;x.votes=x.votes||{};if(x.votes[KO.uid])return;x.votes[KO.uid]=v;if(x.order.filter(on).every(id=>x.votes[id]))return finish(x);x.seq++;return x})};
  force.onclick=()=>{if(host())act(x=>{if(x.phase!=='vote')return;return finish(x)})};
  nextB.onclick=()=>{if(canRead()||host())act(x=>{if(x.phase!=='res')return;if(x.n>=x.rounds){x.phase='over';x.seq++;return x}const ids=x.order.filter(id=>room.players[id]);x.n++;x.reader=ids[(ids.indexOf(x.reader)+1)%ids.length];x.q=pick(x);x.votes={};x.res=null;x.phase='q';x.seq++;return x})};
  const qText=()=>lines(N.L,st.q.m)[st.q.i]?lines(N.L,st.q.m)[st.q.i].replace(/^…/,''):'';
  function chips(){$('rChips').innerHTML=st.order.filter(id=>room.players[id]).map(id=>[id,(st.sc||{})[id]||0]).sort((a,b)=>b[1]-a[1]).map(([id,v])=>`<span class="${id===st.reader?'now':''}${on(id)?'':' koff'}">${esc(nm(id))} · ${v}</span>`).join('')}
  function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{mode:S.mode,rounds:S.rounds});if(!h&&c){S.mode=c.mode||S.mode;S.rounds=+c.rounds||S.rounds}N.applyLang();
    $('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    document.querySelectorAll('#setup .seg button').forEach(b=>b.disabled=!h);$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});N.show('setup')}
  function paintQ(){const me=canRead();$('rNo').textContent=N.t('q',{n:st.n,r:st.rounds})+' · '+(st.reader===KO.uid?KO.t('you'):o('reads',{n:nm(st.reader)}));$('rTxt').textContent=qText();
    $('rCount').textContent=o('cnt');$('rCount').disabled=!me;$('rSkip').disabled=!me;$('rEnd').classList.toggle('hide',!host());wP.textContent=me?'':KO.t('wait',{n:nm(st.reader)});chips();
    if(lastSeq!==st.seq&&st.phase==='q'){const el=$('rq');el.style.animation='none';void el.offsetWidth;el.style.animation=''}KO.turnPing(st.reader===KO.uid);N.show('play')}
  function countdown(){if(cdK===st.cdAt)return;cdK=st.cdAt;const cd=$('cd'),b=$('cdN');const t0=st.cdAt;cd.classList.remove('hide');let last=-1;
    const step=()=>{const el=KO.now()-t0;const k=3-Math.floor(el/700);if(k!==last){last=k;b.className='pop';void b.offsetWidth;if(k>0){b.textContent=k;N.tone(440+(3-k)*110,.15,.12,'square');N.buzz(30)}else{b.textContent=N.t('go');b.className='go pop';N.tone(1046,.3,.12,'square');N.buzz([60,40,60])}}
      if(el<2600&&st&&st.phase==='vote'&&st.cdAt===t0)requestAnimationFrame(step);else{cd.classList.add('hide');if(st)render()}};
    if(KO.now()-t0>2600){cd.classList.add('hide');return}requestAnimationFrame(step)}
  function paintVote(){const mine=(st.votes||{})[KO.uid],res=st.phase==='res';$('vTxt').textContent=N.t('pre')+' '+qText();
    document.querySelector('#vote h2').textContent=res?o('res'):o('voteH');
    const c=(st.res&&st.res.c)||{},tot=Math.max(1,...Object.values(c),1),top=(st.res&&st.res.top)||[];
    $('vGrid').innerHTML=st.order.filter(id=>room.players[id]).map(id=>{const n=c[id]||0;return res?`<div class="pt${top.includes(id)?' sel':''}" style="position:relative;overflow:hidden"><span class="n">${esc(nm(id))}</span><small>${'👉'.repeat(Math.min(n,8))||'–'} ${n}</small><i style="position:absolute;left:0;bottom:0;height:4px;width:${n/tot*100}%;background:var(--acc)"></i></div>`
      :`<button class="pt${mine===id?' sel':''}" data-p="${id}" ${mine?'disabled':''}><span class="n">${esc(nm(id))}</span><small style="opacity:.6">${(st.sc||{})[id]||0} ★${(st.votes||{})[id]?' · ✓':''}</small></button>`}).join('');
    const need=st.order.filter(on),n=need.filter(id=>(st.votes||{})[id]).length;
    if(res){wV.textContent=top.length===1?o('got',{n:nm(top[0])}):top.length?o('tieP'):o('noV');const me=canRead()||host();nextB.textContent=st.n>=st.rounds?o('last'):o('next');nextB.classList.toggle('hide',!me);force.classList.add('hide');
      if(lastSeq!==st.seq&&recK!==st.seq){recK=st.seq;N.tone(988,.08);N.tone(1319,.14,.1,'sine',.07);N.buzz(40)}}
    else{wV.textContent=mine?o('votedN',{a:n,b:need.length}):o('votedN',{a:n,b:need.length});nextB.classList.add('hide');force.classList.toggle('hide',!(host()&&n>0));if(n&&n>=need.length)KO.move(room,'v'+st.seq,()=>force.onclick());else KO.moveOff()}
    N.show('vote')}
  function paintOver(){const sc={};st.order.filter(id=>room.players[id]).forEach(id=>sc[nm(id)]=(st.sc||{})[id]||0);const list=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);
    if(recK!=='o'+st.seq){recK='o'+st.seq;KK.record('rather',{players:Object.keys(sc),winners:top.map(x=>x[0])});N.fanfare()}
    $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(sc,' ★');$('toSetup').textContent=KO.t('lobby');
    document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});N.show('over')}
  function render(){if(!st)return;if(st.phase==='q')paintQ();else if(st.phase==='vote'){if(KO.now()<st.cdAt+2600){countdown();return}paintVote()}else if(st.phase==='res')paintVote();else if(st.phase==='over')paintOver();lastSeq=st.seq}
  function sync(){st=room.st&&room.st.g==='rather'?room.st:null;if(!st){$('cd').classList.add('hide');paintSetup();return}render()}
}
})();
