(()=>{
const BASE=JSON.parse(JSON.stringify(window.NEVER_CARDS));
if(!(window.KO&&KO.code))KK.injectOwn('never',NEVER_CARDS,['f','p']);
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
const {$,esc,S}=N;if(S.mode==='p')S.mode='a';S.mode=KK.moodFix(S.mode,'a');let G=null;
function pickQ(){const m=KK.moodDeck(S.mode);const n=N.lines(NEVER_CARDS,'de',m).length;return {m,i:N.draw('kk_never_used_'+m,n)}}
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
let nLk=0;$('nNext').onclick=()=>{const n=performance.now();if(n<nLk)return;nLk=n+450;next()};
$('nSkip').onclick=()=>{G.hit.forEach(n=>G.lv[n]++);G.hit=new Set();G.q=pickQ();paint();anim();N.tone(500,.1,.08)};
$('nEnd').onclick=over;
function over(){const list=Object.entries(G.lv).sort((a,b)=>b[1]-a[1]),none=list[0][1]<=0,top=none?[]:list.filter(x=>x[1]===list[0][1]);KK.record('never',{players:Object.keys(G.lv),winners:top.map(x=>x[0])});
  $('oWin').textContent=none?{de:'Hier ist niemand unschuldig!',tr:'Burada masum kimse yok!',en:'Nobody here is innocent!'}[N.L]:top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.lv,' ♥');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('never','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code)online();else{N.renderSetup();N.show('setup')}

/* ================= online: everyone taps only their own name on their own phone ================= */
function online(){
  const OT={de:{reads:'{n} liest vor',mine:'Schon gemacht? Tipp auf deinen Namen.',done:'{a} haben’s schon gemacht'},
    tr:{reads:'{n} okuyor',mine:'Yaptın mı? Adına dokun.',done:'{a} kişi yapmış'},
    en:{reads:'{n} reads it out',mine:'Done it? Tap your own name.',done:'{a} have done it'}};
  const o=(k,x)=>{let v=(OT[N.L]||OT.de)[k]||k;if(x)for(const y in x)v=v.split('{'+y+'}').join(x[y]);return v};
  const C=KO.code;let room=null,st=null,lastSeq=null,recK=null;
  const nm=id=>KO.name(room,id),on=id=>KO.online(room,id),host=()=>KO.isHost(room);
  $('go').classList.add('hide');/* shown once the lobby state has loaded */
  const wS=KO.mk('div','kowait',$('go')),wP=KO.mk('div','kowait',document.querySelector('#play .acts')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));
  $('toSetup').removeAttribute('data-i');
  const act=fn=>KO.act(C,x=>{if(!x||x.g!=='never')return;return fn(x)});
  const lobby=KO.boot('never',r=>{room=r;sync()});$('back').onclick=lobby;
  const lines=(lang,m)=>N.lines(BASE,BASE[lang]?lang:'de',m);
  function pick(x){const m=KK.moodDeck(x.mode),n=lines('de',m).length;x.used=x.used||{};let u=(x.used[m]||[]).slice();let pool=[...Array(n).keys()].filter(i=>!u.includes(i));if(!pool.length){u=[];pool=[...Array(n).keys()]}const i=pool[Math.floor(Math.random()*pool.length)];u.push(i);x.used[m]=u;return {m,i}}
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();KO.setMeta(C,{cfg:{mode:S.mode,lives:S.lives}});N.applyLang()});
  function newGame(){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ids.length<2){$('err').textContent=N.t('errP');return}$('err').textContent='';
    const x={g:'never',seq:1,order:KK.ordered(ids),lv:{},hit:{},n:1,lives:S.lives||5,mode:S.mode,phase:'q',used:KO.used('never',{})};ids.forEach(id=>x.lv[id]=x.lives);x.reader=x.order[0];x.q=pick(x);KO.setSt(C,x)}
  $('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
  $('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
  const canRead=()=>st&&(st.reader===KO.uid||(host()&&!on(st.reader)));
  const alive=x=>x.order.filter(id=>room.players[id]&&(x.lv[id]||0)>0);
  $('nGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled||!st||st.phase!=='q'||b.dataset.p!==KO.uid)return;const was=!!(st.hit||{})[KO.uid];
    if(was)N.tone(700,.08,.08);else{N.tone(220,.18,.12,'sawtooth');N.buzz(35)}
    act(x=>{if(x.phase!=='q')return;x.hit=x.hit||{};if(x.hit[KO.uid]){delete x.hit[KO.uid];x.lv[KO.uid]++}else{if((x.lv[KO.uid]||0)<=0)return;x.hit[KO.uid]=true;x.lv[KO.uid]--}x.seq++;return x})};
  $('nNext').onclick=()=>{if(canRead())act(x=>{if(x.phase!=='q')return;x.hit={};const al=alive(x);if(al.length<=1){x.phase='over';x.seq++;return x}
    const ids=x.order.filter(id=>room.players[id]);let i=ids.indexOf(x.reader);for(let k=0;k<ids.length;k++){i=(i+1)%ids.length;if((x.lv[ids[i]]||0)>0)break}x.reader=ids[i];x.n++;x.q=pick(x);x.seq++;return x})};
  $('nSkip').onclick=()=>{if(canRead())act(x=>{if(x.phase!=='q')return;Object.keys(x.hit||{}).forEach(id=>x.lv[id]++);x.hit={};x.q=pick(x);x.seq++;return x})};
  $('nEnd').onclick=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};
  function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{mode:S.mode,lives:S.lives});if(!h&&c){S.mode=c.mode||S.mode;S.lives=+c.lives||S.lives}N.applyLang();
    $('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    document.querySelectorAll('#setup .seg button').forEach(b=>b.disabled=!h);$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});N.show('setup')}
  function paintQ(){const me=canRead(),max=st.lives||5,hit=st.hit||{};
    $('nNo').textContent=N.t('k',{n:st.n})+' · '+(st.reader===KO.uid?KO.t('you'):o('reads',{n:nm(st.reader)}));
    $('nTxt').textContent=(lines(N.L,st.q.m)[st.q.i]||'').replace(/^…/,'');
    $('nGrid').innerHTML=st.order.filter(id=>room.players[id]).map(id=>{const l=st.lv[id]||0,h=!!hit[id],out=l<=0&&!h,mine=id===KO.uid;
      return `<button class="pt${h?' sel hit':''}${out?' out':''}${on(id)?'':' koff'}" data-p="${id}"${out||!mine?' disabled':''} style="${mine||out?'':'opacity:.85'}"><span class="n">${esc(nm(id))}${mine?' ('+KO.t('youS')+')':''}</span><span class="lv">${Array.from({length:max},(_,i)=>`<i class="${i<l?'':'off'}${h&&i===l?' last':''}"></i>`).join('')}</span></button>`}).join('');
    const nh=Object.keys(hit).length;document.querySelector('#play .hint')&&(document.querySelector('#play .hint').textContent=o('mine'));
    $('nNext').disabled=!me;$('nSkip').disabled=!me;$('nEnd').classList.toggle('hide',!host());
    wP.textContent=(nh?o('done',{a:nh})+' · ':'')+(me?'':KO.t('wait',{n:nm(st.reader)}));
    if(lastSeq!==null&&st.phase==='q'&&st.q&&(!paintQ.k||paintQ.k!==st.n+':'+st.q.m+st.q.i)){const el=$('nq');el.style.animation='none';void el.offsetWidth;el.style.animation='';N.tone(660,.12,.08)}
    paintQ.k=st.n+':'+st.q.m+st.q.i;KO.turnPing(st.reader===KO.uid);N.show('play')}
  function paintOver(){const sc={};st.order.filter(id=>room.players[id]).forEach(id=>sc[nm(id)]=st.lv[id]||0);const list=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);
    if(recK!=='o'+st.seq){recK='o'+st.seq;KK.record('never',{players:Object.keys(sc),winners:top.map(x=>x[0])});N.fanfare()}
    $('oWin').textContent=list[0][1]<=0?{de:'Hier ist niemand unschuldig!',tr:'Burada masum kimse yok!',en:'Nobody here is innocent!'}[N.L]:top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(sc,' ♥');$('toSetup').textContent=KO.t('lobby');
    document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});N.show('over')}
  function render(){if(!st)return;if(st.phase==='q')paintQ();else if(st.phase==='over')paintOver();lastSeq=st.seq}
  function sync(){st=room.st&&room.st.g==='never'?room.st:null;if(!st){paintSetup();return}render()}
}
})();
