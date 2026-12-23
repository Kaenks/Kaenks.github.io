/* Quiet Cinema online: the actor sees the word on their own phone, the guessers see only the clock.
   4+ players: two teams (the other team sees the word too, to check). 2–3 players: everyone for themselves. */
(()=>{
const T={
de:{title:'Quiet Cinema',tag:'Pantomime online – jeder am eigenen Handy.',playersT:'SPIELER',ph:'',add:'+',dup:'',optT:'EINSTELLUNGEN',timeT:'Zeit pro Zug',roundsT:'Runden',
howT:'So geht’s',howB:'Wer dran ist, sieht das Wort auf seinem Handy und spielt es ohne Worte vor. Ab 4 Spielern gibt es zwei Teams: Dein Team rät, das andere Team sieht das Wort mit. Mit 2–3 Spielern raten alle anderen. Jedes erratene Wort gibt einen Punkt.',start:'Spiel starten',errP:'Ihr braucht mindestens 2 Spieler.',
round:'Runde {r} / {n}',acts:'{n} spielt vor',you:'Du spielst vor!',youH:'Tipp auf Los – nur du siehst das Wort.',wait:'Warte, bis {n} startet …',letsgo:'Los!',
guessH:'Rate!',guessS:'{n} spielt vor – ruft eure Antworten!',seeH:'{n} spielt vor – dein Team rät nicht, schau nur zu.',ok:'✓ Erraten',skip:'Weiter',sc:'{n} Punkte in diesem Zug',
timeUp:'Zeit um!',nextT:'Weiter',teamA:'Team Neon',teamB:'Team Lime',overE:'Spiel vorbei',won:'{n} gewinnt!',tie:'Unentschieden!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Quiet Cinema',tag:'Online pandomim – herkes kendi telefonunda.',playersT:'OYUNCULAR',ph:'',add:'+',dup:'',optT:'AYARLAR',timeT:'Tur süresi',roundsT:'Tur sayısı',
howT:'Nasıl oynanır?',howB:'Sırası gelen kelimeyi kendi telefonunda görür ve konuşmadan anlatır. 4 kişiden itibaren iki takım olur: Senin takımın tahmin eder, diğer takım kelimeyi görür. 2–3 kişide herkes tahmin eder. Bilinen her kelime 1 puan.',start:'Oyunu başlat',errP:'En az 2 oyuncu gerekli.',
round:'Tur {r} / {n}',acts:'{n} anlatıyor',you:'Sıra sende!',youH:'Başla’ya dokun – kelimeyi sadece sen görürsün.',wait:'{n} başlatana kadar bekle …',letsgo:'Başla!',
guessH:'Tahmin et!',guessS:'{n} anlatıyor – tahminlerinizi bağırın!',seeH:'{n} anlatıyor – takımın tahmin etmiyor, sadece izle.',ok:'✓ Bildi',skip:'Geç',sc:'Bu turda {n} puan',
timeUp:'Süre doldu!',nextT:'Devam',teamA:'Takım Neon',teamB:'Takım Lime',overE:'Oyun bitti',won:'{n} kazandı!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Quiet Cinema',tag:'Charades online – everyone on their own phone.',playersT:'PLAYERS',ph:'',add:'+',dup:'',optT:'SETTINGS',timeT:'Time per turn',roundsT:'Rounds',
howT:'How to play',howB:'Whoever’s turn it is sees the word on their phone and acts it out without words. With 4+ players there are two teams: your team guesses, the other team sees the word too. With 2–3 players everyone else guesses. Every word guessed is a point.',start:'Start game',errP:'You need at least 2 players.',
round:'Round {r} / {n}',acts:'{n} is acting',you:'Your turn!',youH:'Tap Go – only you see the word.',wait:'Waiting for {n} to start …',letsgo:'Go!',
guessH:'Guess!',guessS:'{n} is acting – shout your guesses!',seeH:'{n} is acting – your team isn’t guessing, just watch.',ok:'✓ Got it',skip:'Next',sc:'{n} points this turn',
timeUp:'Time’s up!',nextT:'Continue',teamA:'Team Neon',teamB:'Team Lime',overE:'Game over',won:'{n} wins!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_mimeon',T,def:{players:[],time:60,rounds:2},views:['setup','ready','play','end','over']});
const {$,esc,S}=N;
const TC=['#8f6bff','#c6ff3d'];
const WORDS=window.QC_WORDS,LG=['tr','de','en'];
let P=null;function parsed(){if(P)return P;P=[];for(const c in WORDS){if(c==='idiom')continue;for(const l of['e','m','h'])(WORDS[c][l]||'').split(';').filter(Boolean).forEach((x,i)=>{const a=x.split('|');P.push({k:c+'|'+l+'|'+i,c,tr:a[0],de:a[1]||a[0],en:a[2]||a[1]||a[0]})})}return P}
const word=k=>parsed().find(w=>w.k===k);
const catName=c=>{const cn=window.QC_CATS&&QC_CATS[c];return cn?cn[LG.indexOf(N.L)]||cn[1]:c};
$('hm').innerHTML=KK_ART('pan','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(!(window.KO&&KO.code)){location.href='pantomime.html';return}

const C=KO.code;let room=null,st=null,lastSeq=null,recK=null,cdK=null,tk=null,endK=null;
const nm=id=>KO.name(room,id),on=id=>KO.online(room,id),host=()=>KO.isHost(room);
  $('go').classList.add('hide');/* shown once the lobby state has loaded */
const wS=KO.mk('div','kowait',$('go')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));
$('toSetup').removeAttribute('data-i');
const act=fn=>KO.act(C,x=>{if(!x||x.g!=='pan')return;return fn(x)});
const lobby=KO.boot('pan',r=>{room=r;sync()});$('back').onclick=lobby;
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;S[g.dataset.k]=+b.dataset.v;N.save();KO.setMeta(C,{cfg:{time:S.time,rounds:S.rounds}});N.applyLang()});

/* ---------- state helpers ---------- */
const teamOf=(x,id)=>x.teams.findIndex(t=>t.includes(id));
const tName=(x,i)=>x.mode==='t'?(i===0?N.t('teamA'):N.t('teamB')):nm(x.teams[i][0]);
function pick(x){const all=parsed();x.used=x.used||[];let pool=all.filter(w=>!x.used.includes(w.k));if(!pool.length){x.used=[];pool=all}const w=pool[Math.floor(Math.random()*pool.length)];x.used.push(w.k);if(x.used.length>400)x.used=x.used.slice(-400);return w.k}
function setActor(x){let ti=0,tm=[];for(let k=0;k<x.teams.length;k++){ti=x.turn%x.teams.length;tm=x.teams[ti].filter(id=>room.players[id]);if(tm.length||x.turn>=x.total-1)break;x.turn++}const pos=(x.pos[ti]||0)%Math.max(1,tm.length);x.actor=tm[pos]||x.teams[ti][0];x.ti=ti}
function newGame(){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ids.length<2){$('err').textContent=N.t('errP');return}$('err').textContent='';
  const ord=N.shuffle(ids.slice()),mode=ids.length>=4?'t':'s';const teams=mode==='t'?[ord.filter((_,i)=>i%2===0),ord.filter((_,i)=>i%2===1)]:ord.map(id=>[id]);
  const x={g:'pan',seq:1,mode,teams,sc:teams.map(()=>0),pos:{},turn:0,total:(S.rounds||2)*teams.length,dur:(S.time||60)*1000,phase:'ready',log:[],used:KO.used('pan',[])};setActor(x);KO.setSt(C,x)}
$('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
$('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
const isActor=()=>st&&st.actor===KO.uid;
const ctrl=()=>st&&(isActor()||(host()&&!on(st.actor)));
const adv=x=>{x.pos=x.pos||{};x.pos[x.ti]=(x.pos[x.ti]||0)+1;x.turn++;if(x.turn>=x.total){x.phase='over';x.seq++;return x}setActor(x);x.phase='ready';x.log=[];x.w=null;x.seq++;return x};
const skP=document.createElement('button');skP.type='button';skP.className='koskip hide';$('pActs').after(skP);skP.onclick=()=>{if(host())act(x=>{if(x.phase!=='play'||on(x.actor))return;x.phase='end';x.seq++;return x})};
$('rGo').onclick=()=>{if(ctrl())act(x=>{if(x.phase!=='ready')return;if(!on(x.actor))return adv(x);x.phase='play';x.cdAt=KO.now();x.end=x.cdAt+2400+x.dur;x.log=[];x.w=pick(x);x.seq++;return x})};
const mark=ok=>{if(!isActor()||!st||st.phase!=='play'||KO.now()<st.cdAt+2400)return;if(ok){N.tone(988,.08);N.tone(1319,.14,.1,'sine',.07);N.buzz(40)}else N.tone(330,.1,.08,'triangle');
  act(x=>{if(x.phase!=='play'||KO.now()>x.end)return;x.log=x.log||[];x.log.push({k:x.w,ok});if(ok)x.sc[x.ti]=(x.sc[x.ti]||0)+1;x.w=pick(x);x.seq++;return x})};
$('pOk').onclick=()=>mark(true);$('pSkip').onclick=()=>mark(false);
function timeUp(){if(endK===st.seq)return;endK=st.seq;act(x=>{if(x.phase!=='play'||KO.now()<x.end)return;x.phase='end';x.seq++;return x})}
$('eNext').onclick=()=>{if(ctrl()||host())act(x=>{if(x.phase!=='end')return;x.pos=x.pos||{};return adv(x)})};

/* ---------- painting ---------- */
function board(el){const solo=st.mode!=='t';el.classList.toggle('solo',solo);
  el.innerHTML=st.teams.map((tm,i)=>`<div class="${i===st.ti?'now':''}" style="--tc:${solo?TC[0]:TC[i]}"><small>${esc(tName(st,i))}</small><b>${st.sc[i]||0}</b>${st.mode==='t'?`<small>${esc(tm.filter(id=>room.players[id]).map(nm).join(', '))}</small>`:''}</div>`).join('')}
const roundTxt=()=>N.t('round',{r:Math.floor(st.turn/st.teams.length)+1,n:Math.round(st.total/st.teams.length)});
function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{time:S.time,rounds:S.rounds});if(!h&&c){S.time=+c.time||S.time;S.rounds=+c.rounds||S.rounds}N.applyLang();
  $('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
  document.querySelectorAll('#setup .seg button').forEach(b=>b.disabled=!h);$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});N.show('setup')}
function paintReady(){const me=isActor();$('rNo').textContent=roundTxt();$('rAv').innerHTML=KO.avHTML(room,Object.assign({id:st.actor},room.players[st.actor]));
  $('rWho').textContent=me?N.t('you'):N.t('acts',{n:nm(st.actor)});const tm=$('rTm');tm.textContent=st.mode==='t'?tName(st,st.ti):'';tm.classList.toggle('hide',st.mode!=='t');tm.style.setProperty('--tc',TC[st.ti]||TC[0]);tm.style.color=st.mode==='t'&&st.ti===1?'#000':'#fff';
  $('rHint').textContent=me?N.t('youH'):N.t('wait',{n:nm(st.actor)});$('rGo').classList.toggle('hide',!ctrl());$('rGo').textContent=on(st.actor)?N.t('letsgo'):KO.t('skip',{n:nm(st.actor)});board($('rSb'));KO.turnPing(me);N.show('ready')}
function sees(){if(isActor())return true;if(st.mode!=='t')return false;return teamOf(st,KO.uid)!==st.ti}
function paintPlay(){const me=isActor(),w=st.w&&word(st.w);$('pNo').textContent=roundTxt()+' · '+(me?KO.t('youS'):nm(st.actor));
  const c=$('pCard');if(sees()&&w){c.className='qcard';c.innerHTML=`<small class="cat">${esc(catName(w.c))}</small><div class="qt" style="font-size:clamp(26px,8vw,40px)">${esc(w[N.L]||w.de)}</div>${me?'':`<small>${esc(N.t('seeH',{n:nm(st.actor)}))}</small>`}`}
  else{c.className='qcard guess';c.innerHTML=`<div class="big">🎬</div><div class="qt" style="text-align:center">${esc(N.t('guessH'))}</div><small style="text-align:center">${esc(N.t('guessS',{n:nm(st.actor)}))}</small>`}
  $('pActs').classList.toggle('hide',!me);skP.textContent=KO.t('skip',{n:nm(st.actor)});skP.classList.toggle('hide',!(host()&&!on(st.actor)));const n=(st.log||[]).filter(l=>l.ok).length;$('pSc').textContent=N.t('sc',{n});
  if(lastSeq!==st.seq&&lastSeq!==null&&!me&&n>(paintPlay.n||0)){N.tone(988,.08);N.buzz(25)}paintPlay.n=n;N.show('play');clock()}
function clock(){clearInterval(tk);const step=()=>{if(!st||st.phase!=='play'){clearInterval(tk);return}const ms=Math.min(st.dur,Math.max(0,st.end-KO.now())),s=Math.ceil(ms/1000);
    $('tNum').textContent=s;$('tBar').style.transform=`scaleX(${Math.min(1,ms/st.dur)})`;$('clk').classList.toggle('low',s<=10);
    if(s<=5&&s>0&&step.s!==s){step.s=s;N.tone(880,.06,.06,'square')}
    if(ms<=0){clearInterval(tk);N.tone(220,.6,.15);N.buzz([80,60,80]);if(ctrl()||host())timeUp()}};tk=setInterval(step,250);step()}
function countdown(){if(cdK===st.cdAt)return;cdK=st.cdAt;const cd=$('cd'),b=$('cdN'),t0=st.cdAt;cd.classList.remove('hide');let last=-1;
  const step=()=>{const el=KO.now()-t0,k=3-Math.floor(el/800);if(k!==last){last=k;b.className='pop';void b.offsetWidth;if(k>0){b.textContent=k;N.tone(440+(3-k)*110,.15,.12,'square');N.buzz(30)}else{b.textContent=N.t('letsgo');b.className='go pop';N.tone(1046,.3,.12,'square')}}
    if(el<2400&&st&&st.cdAt===t0)requestAnimationFrame(step);else cd.classList.add('hide')};
  if(KO.now()-t0>2400){cd.classList.add('hide');return}requestAnimationFrame(step)}
function paintEnd(){$('eWho').textContent=st.mode==='t'?tName(st,st.ti)+' · '+nm(st.actor):nm(st.actor);
  $('eList').innerHTML=(st.log||[]).map(l=>{const w=word(l.k);return `<li class="${l.ok?'ok':'no'}"><span>${esc(w?(w[N.L]||w.de):'?')}</span><i>${l.ok?'✓':'✗'}</i></li>`}).join('')||`<li><span>–</span></li>`;
  $('eNext').classList.toggle('hide',!(ctrl()||host()));board($('eSb'));N.show('end')}
function paintOver(){const sc={};st.teams.forEach((tm,i)=>sc[tName(st,i)]=st.sc[i]||0);const list=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);
  if(recK!=='o'+st.seq){recK='o'+st.seq;const ps=st.teams.flat().filter(id=>room.players[id]).map(nm),wi=st.teams.filter((_,i)=>top.some(t=>t[0]===tName(st,i))).flat().map(nm);KK.record('pan',{players:ps,winners:wi});N.fanfare()}
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(sc,' ★');$('toSetup').textContent=KO.t('lobby');
  document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});N.show('over')}
function render(){if(!st)return;if(st.phase!=='play')clearInterval(tk);
  if(st.phase==='ready')paintReady();else if(st.phase==='play'){paintPlay();if(KO.now()<st.cdAt+2400)countdown()}
  else if(st.phase==='end')paintEnd();else if(st.phase==='over')paintOver();lastSeq=st.seq}
function sync(){st=room.st&&room.st.g==='pan'?room.st:null;if(!st){$('cd').classList.add('hide');clearInterval(tk);paintSetup();return}render()}
})();
