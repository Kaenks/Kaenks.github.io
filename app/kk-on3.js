/* Känks 5.8 – online rounds for "Schätz mal!", "Emoji-Rätsel" and "Heißer Stuhl": everyone answers on their own phone.
   Each game hands over its data with KK_ON3(id, ctx) when a lobby code is in the address. */
window.KK_ON3=(id,X)=>{
const N=X.N,{$,esc,S}=N,L=N.L,C=KO.code;
const T={de:{in:'Deine Schätzung',send:'Abgeben',sent:'Abgegeben ✓',wait:'{a} von {b} haben abgegeben',rev:'Auflösen',next:'Weiter',last:'Zum Ergebnis',near:'Am nächsten dran: {n}',nobody:'Keiner hat geschätzt',no:'Frage {n} / {r}',em:'Rätsel {n} / {r}',ans:'Deine Antwort',try:'Prüfen',lock:'Noch {n} Sekunden warten …',wrong:'Leider falsch – versuch’s nochmal!',ok:'Richtig! +{p} ★',first:'{n} war am schnellsten',none:'Keiner wusste es',got:'{a} von {b} haben es',show:'Lösung zeigen',
   seat:'Du sitzt auf dem heißen Stuhl',seatB:'Die anderen stellen dir Fragen. Antworte ehrlich!',turn:'{n} sitzt auf dem heißen Stuhl',ready:'Stuhl anheizen',read:'Lies die Frage laut vor',yes:'Beantwortet',pass:'Gekniffen',reader:'{n} liest vor',line:'{a} beantwortet · {k} gekniffen',bad:'Gib eine Zahl ein.',end:'Spiel beenden',pickE:'Such dir ein Wort aus',pickB:'Nur du siehst es. Danach malst du.',picks:'{n} sucht ein Wort aus …',draws:'{n} malt',youD:'Du malst!',dgot:'{a} von {b} haben es erraten',gs:'Was ist das?',skip:'Überspringen',was:'{n} hat gemalt'},
 tr:{in:'Tahminin',send:'Gönder',sent:'Gönderildi ✓',wait:'{b} kişiden {a} gönderdi',rev:'Cevabı göster',next:'Devam',last:'Sonuçlara geç',near:'En yakın: {n}',nobody:'Kimse tahmin etmedi',no:'Soru {n} / {r}',em:'Bilmece {n} / {r}',ans:'Cevabın',try:'Kontrol et',lock:'{n} saniye bekle …',wrong:'Yanlış – tekrar dene!',ok:'Doğru! +{p} ★',first:'En hızlısı {n}',none:'Kimse bilemedi',got:'{b} kişiden {a} bildi',show:'Cevabı göster',
   seat:'Sıcak koltuktasın',seatB:'Diğerleri sana soru soruyor. Dürüstçe cevapla!',turn:'{n} sıcak koltukta',ready:'Koltuğu ısıt',read:'Soruyu yüksek sesle oku',yes:'Cevapladı',pass:'Pas geçti',reader:'{n} okuyor',line:'{a} cevap · {k} pas',bad:'Bir sayı yaz.',end:'Oyunu bitir',pickE:'Bir kelime seç',pickB:'Sadece sen görüyorsun. Sonra çiziyorsun.',picks:'{n} bir kelime seçiyor …',draws:'{n} çiziyor',youD:'Sen çiziyorsun!',dgot:'{b} kişiden {a} bildi',gs:'Bu ne?',skip:'Atla',was:'Çizen: {n}'},
 en:{in:'Your guess',send:'Submit',sent:'Submitted ✓',wait:'{a} of {b} have submitted',rev:'Reveal',next:'Next',last:'To the result',near:'Closest: {n}',nobody:'Nobody guessed',no:'Question {n} / {r}',em:'Riddle {n} / {r}',ans:'Your answer',try:'Check',lock:'Wait {n} more seconds …',wrong:'Not quite – try again!',ok:'Correct! +{p} ★',first:'{n} was fastest',none:'Nobody got it',got:'{a} of {b} got it',show:'Show answer',
   seat:'You’re in the hot seat',seatB:'The others ask you questions. Answer honestly!',turn:'{n} is in the hot seat',ready:'Heat it up',read:'Read the question out loud',yes:'Answered',pass:'Passed',reader:'{n} reads it out',line:'{a} answered · {k} passed',bad:'Enter a number.',end:'End game',pickE:'Pick a word',pickB:'Only you can see it. Then you draw.',picks:'{n} is picking a word …',draws:'{n} is drawing',youD:'You’re drawing!',dgot:'{a} of {b} got it',gs:'What is it?',skip:'Skip',was:'{n} drew this'}}[L]||{};
const t=(k,o)=>{let v=T[k]??k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
let room=null,st=null,recK=null,raf=0,keep='',sig='';
const nm=i=>KO.name(room,i),host=()=>KO.isHost(room),here=x=>(x||st).order.filter(i=>room.players[i]),live=x=>here(x).filter(i=>KO.online(room,i));
/* eight rows fit; whoever is further down still sees their own row, with the place in front */
const top8=(l,id)=>{const k=l.findIndex(x=>id(x)===KO.uid);return k<8?l.slice(0,8).map(x=>[x,'']):[...l.slice(0,7).map(x=>[x,'']),[l[k],k+1+'. ']]};
const atI=x=>x.order[x.i%x.order.length],fwd=x=>{do x.i++;while(x.i<x.order.length*x.rounds&&!room.players[atI(x)]);return x.i>=x.order.length*x.rounds};
const act=fn=>KO.act(C,x=>{if(!x||x.g!==id)return;return fn(x)});
const css=document.createElement('style');css.textContent=`#on3 .o3f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;width:100%;max-width:440px;margin:auto auto 0}
#on3 .o3f input{min-width:0;min-height:58px;padding:0 18px;border:0;outline:0;border-radius:20px;background:#1c1c1e;color:#fff;font:600 22px var(--sf)!important;text-align:center}#on3 .o3f input:focus{box-shadow:inset 0 0 0 2px var(--acc)}#on3 .o3f input::placeholder{font-size:17px;font-weight:400;color:rgba(235,235,245,.4)}
#on3 .o3f button{min-height:58px;padding:0 22px;border:0;border-radius:999px}
#on3 .o3n{min-height:22px;margin:14px auto 0;text-align:center;font:500 16px/1.35 var(--sf);color:rgba(235,235,245,.65)}#on3 .o3n.good{color:#30d158;font-weight:600}#on3 .o3n.bad{color:#ff9f0a}
#on3 .o3l{width:100%;max-width:440px;margin:16px auto 0;border-radius:24px;overflow:hidden;background:#1c1c1e}#on3 .o3l div{position:relative;display:flex;align-items:center;gap:12px;min-height:48px;padding:6px 16px;font:500 17px var(--sf)}#on3 .o3l div+div::before{content:"";position:absolute;left:16px;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}#on3 .o3l span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}#on3 .o3l b{font-weight:600}#on3 .o3l .w{color:#30d158}
#on3 .o3b{font:800 clamp(40px,13vw,58px)/1.05 var(--sf);color:var(--acc)}#on3 .o3t{font:800 54px/1 var(--sf);color:var(--acc);font-variant-numeric:tabular-nums;margin:6px auto 2px}
#on3 .acts{width:100%}#on3 .o3w{width:96px;margin:16px auto 14px}#on3 .qcard{flex:1 1 auto;max-height:min(50svh,460px)}#on3 .gk .o3b{position:relative;color:#fff}#on3 .gk.gold .o3b{color:#2b1400}#on3 .em{font-size:clamp(46px,15vw,70px);line-height:1.2}
@media (max-height:620px){#on3 .qcard{min-height:110px;padding:12px}#on3 .o3l div{min-height:40px}}`;document.head.appendChild(css);
const sec=document.createElement('section');sec.className='stage s5 hide';sec.id='on3';$('over').before(sec);
const view=v=>{if(v==='on3'){N.VIEW='play';['setup','ready','play','over'].forEach(x=>$(x)&&$(x).classList.add('hide'));sec.classList.remove('hide')}else{sec.classList.add('hide');N.show(v)}};
$('go').classList.add('hide');const wS=KO.mk('div','kowait',$('go')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));$('toSetup').removeAttribute('data-i');
const lobby=KO.boot(id,r=>{room=r;st=r.st&&r.st.g===id?r.st:null;if(!st){paintSetup();return}render()});$('back').onclick=lobby;
const cfg=()=>X.cfg();
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();KO.setMeta(C,{cfg:cfg()});N.applyLang()});
document.querySelectorAll('#setup input.sw').forEach(i=>i.addEventListener('change',()=>{if(host())KO.setMeta(C,{cfg:cfg()})}));
function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,cfg());if(!h&&c)X.setCfg(c);N.applyLang();$('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
  document.querySelectorAll('#setup .seg button,#setup input.sw').forEach(b=>b.disabled=!h);$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});view('setup')}
const draw=(x,n)=>{let u=(x.used||[]).slice();let p=[...Array(n).keys()].filter(i=>!u.includes(i));if(!p.length){u=[];p=[...Array(n).keys()]}const i=p[Math.floor(Math.random()*p.length)];u.push(i);x.used=u.slice(-400);return i};
function newGame(){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ids.length<(X.min||2)){$('err').textContent=N.t(X.errMin||'errP');return}$('err').textContent='';
  const x=Object.assign({g:id,seq:1,order:KK.ordered(ids),sc:{},n:1,used:KO.used(id,[])},cfg());ids.forEach(i=>x.sc[i]=0);M.init(x);KO.setSt(C,x)}
$('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
$('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.toLobby(C)};
const endB=()=>host()?`<button class="glass one5" type="button" data-a="end">${esc(t('end'))}</button>`:'';
const wait=()=>`<p class="o3n">${esc(KO.t('wait',{n:nm(room.meta.host)}))}</p>`;
/* same guards for every "next": only the host phone moves the round on */
const go=(phase,fn)=>{if(!host())return;act(x=>{if(x.phase!==phase)return;fn(x);x.seq++;return x})};
sec.onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.dataset.a==='end'){const f=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};KK.confirmLeave?KK.confirmLeave(f,null,{t:t('end')+'?',b:' ',go:t('end')}):f();return}M.click(b.dataset.a)};
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const q=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=q}}return d[b.length]};
const norm=s=>String(s||'').toLowerCase().replace(/ß/g,'ss').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(der|die|das|the|ein|eine|a)\s+/,'').replace(/[^a-z0-9]/g,'');

const rg=(f,q)=>{const r=f(q),u=q.u[L];return {a:X.fmt(r[0],u),b:X.fmt(r[1],u)}};let lockT=0;
/* a typed answer counts in all three languages and with one or two typos */
const right=(a,g)=>['de','tr','en'].some(l=>String(a[l]||'').split(/\s*[\/(]\s*/).some(x=>{const n=norm(x);return n&&(n===g||(n.length>5&&lev(n,g)<=(n.length>10?2:1)))}));
const strokes=()=>Object.entries(st.dr||{}).sort((a,b)=>a[0]-b[0]).map(e=>e[1]).filter(Array.isArray);
const put=(p,v)=>KO.db().then(d=>d.set('rooms/'+C+'/st/'+p,v)).catch(()=>{});
let pad=null,pics=[];if(id==='draw'&&window.visualViewport)visualViewport.addEventListener('resize',()=>{sec.style.setProperty('--kb',Math.max(0,Math.round(innerHeight-visualViewport.height))+'px');window.scrollTo(0,0)});
const GAMES={
draw:{init(x){x.phase='p';x.i=0;pics=[];M.deal(x)},
  artist:x=>atI(x),
  deal(x){const p=X.pool(x.diff);x.ch=[];for(let k=0;k<3;k++){let u=(x.used||[]).slice(),l=p.filter(i=>!u.includes(i));if(!l.length){u=x.ch.slice();l=p.filter(i=>!u.includes(i))}const i=l[Math.floor(Math.random()*l.length)];x.ch.push(i);u.push(i);x.used=u.slice(-600)}x.ok={};x.dr=null;x.w=null;x.n=x.i+1},
  paint(){const a=M.artist(st),me=a===KO.uid,w=st.w!=null&&X.W[st.w],ok=st.ok||{};KO.turnPing(me&&st.phase==='p');const tot=st.order.length*st.rounds;
    if(st.phase==='p'){if(me)return `<div class="eyebrow">${esc(t('pickE'))}</div><div class="dwords">${st.ch.map(i=>`<button type="button" data-a="w${i}">${esc(X.W[i][L])}</button>`).join('')}</div><p class="o3n" style="margin-bottom:auto">${esc(t('pickB'))}</p>`;
      return `<div class="eyebrow top5">${esc(N.t('no',{n:Math.floor(st.i/st.order.length)+1,r:st.rounds}))}</div><div class="o3w">${KK.face(nm(a))}</div><h2 class="tname">${esc(nm(a))}</h2><p class="o3n">${esc(t('picks',{n:nm(a)}))}</p>${host()?`<div class="acts low5">${KO.online(room,a)?'':`<button class="main pri" type="button" data-a="skip">${esc(t('skip'))}</button>`}${endB()}</div>`:''}`}
    if(st.phase==='q')return (me?X.top():`<div class="dtop"><span class="dt" id="dT"></span><span class="dw" style="background:none;padding:0;justify-content:flex-start">${esc(t('draws',{n:nm(a)}))}</span></div><form class="o3f dgf" style="margin:0 auto 12px"><input id="o3i" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="40" placeholder="${esc(t('gs'))}" aria-label="${esc(t('gs'))}" enterkeyhint="go"><button class="pri" type="submit">${esc(t('try'))}</button></form>`)+`<div id="oP" style="display:contents"></div><p class="o3n" id="o3m"></p>${host()?`<div class="acts"><button class="glass one5" type="button" data-a="rev">${esc(t('show'))}</button></div>`:''}`;
    const ids=Object.keys(ok).sort((x,y)=>ok[x]-ok[y]),src=KK_PAD.image(strokes(),300);if(!pics.some(p=>p.i===st.i))pics.push({i:st.i,src,w:st.w,n:nm(a)});
    return `<div class="eyebrow">${esc(t('was',{n:nm(a)}))}</div><div class="dsol"><img src="${src}" alt=""><b>${esc(w[L])}</b></div><p class="o3n good">${esc(ids.length?t('first',{n:nm(ids[0])}):t('none'))}</p><div class="o3l">${top8(here().sort((x,y)=>(st.sc[y]||0)-(st.sc[x]||0)),i=>i).map(([i,pl])=>`<div><span>${pl}${esc(nm(i))}</span>${ids.includes(i)?`<b class="w">+${[3,2][ids.indexOf(i)]||1}</b>`:i===a&&ids.length?`<b class="w">+${Math.min(3,ids.length)}</b>`:''}<b>${st.sc[i]||0} ★</b></div>`).join('')}</div><div class="acts low5">${host()?`<button class="main pri" type="button" data-a="next">${esc(t(st.i+1>=tot?'last':'next'))}</button>`+endB():''}</div>${host()?'':wait()}`},
  /* the picture stays in place while strokes and answers come in */
  live(){if(st.phase!=='q'||!$('oP'))return false;const a=M.artist(st),me=a===KO.uid,ok=st.ok||{},c=Object.keys(ok).length,ls=live().filter(i=>i!==a);if(!me&&pad)pad.set(strokes());const m=$('o3m'),f=sec.querySelector('.dgf');
    if(ok[KO.uid]){if(f)f.remove();m.className='o3n good';m.textContent=X.W[st.w][L]+' ✓ · '+t('dgot',{a:c,b:ls.length})}else if(!m.classList.contains('bad')||me)m.textContent=t('dgot',{a:c,b:ls.length});
    if(host()&&ls.length&&ls.every(i=>ok[i]))setTimeout(()=>M.click('rev'),600);return true},
  after(){cancelAnimationFrame(raf);if(st.phase!=='q'){pad=null;sec.style.removeProperty('--dh');return}const me=M.artist(st)===KO.uid,o=$('oP');sec.style.setProperty('--dh',(me?292:258)+(host()?70:0)+'px');
    if(!o.firstChild){pad=KK_PAD.make(o,me?{draw:true,on:(i,s)=>put(i<0?'dr':'dr/'+i,s)}:{});pad.set(strokes());if(me)X.hold($('dW'),X.W[st.w][L])}M.live();
    let last=-1;const f=()=>{const e=$('dT');if(!st||st.phase!=='q'||!e)return;const l=Math.max(0,Math.ceil((st.end-KO.now())/1000));e.textContent=l;e.classList.toggle('low',l<=10);if(l!==last){last=l;if(l<=5&&l>0)N.tone(900,.06,.07,'square')}if(!l){if(host())M.click('rev');return}raf=requestAnimationFrame(f)};f()},
  submit(v){const g=norm(v),i=$('o3i'),m=$('o3m');if(!g||(st.ok||{})[KO.uid])return;i.value='';keep='';if(!right(X.W[st.w],g)){m.className='o3n bad';m.textContent=t('wrong');clearTimeout(lockT);lockT=setTimeout(()=>{m.classList.remove('bad');M.live()},1600);N.tone(220,.14,.1,'triangle');N.buzz([20,40,20]);i.focus();return}
    N.tone(988,.1,.1);N.tone(1319,.16,.1,'sine',.08);N.buzz(40);i.blur();put('ok/'+KO.uid,KO.now())},
  click(a){if(a[0]==='w'){const w=+a.slice(1);act(x=>{if(x.phase!=='p'||M.artist(x)!==KO.uid||!x.ch.includes(w))return;x.phase='q';x.w=w;x.ok={};x.dr=null;x.end=KO.now()+x.time*1000;x.seq++;return x})}
    const nx=x=>{if(fwd(x)){x.phase='over';return}x.phase='p';M.deal(x)};
    if(a==='skip')go('p',nx);if(a==='next')go('r',nx);
    if(a==='rev')go('q',x=>{x.phase='r';const l=Object.entries(x.ok||{}).sort((p,q)=>p[1]-q[1]),d=M.artist(x);l.forEach(([i],k)=>x.sc[i]=(x.sc[i]||0)+([3,2][k]||1));x.sc[d]=(x.sc[d]||0)+Math.min(3,l.length)})}},
guess:{init(x){M.rk='';x.phase='q';x.q=draw(x,X.Q.length);x.a={}},
  paint(){const q=X.Q[st.q],mine=(st.a||{})[KO.uid],ls=live(),done=ls.filter(i=>(st.a||{})[i]!=null).length,unit=q.u[L],gd=X.LOOK.gold(st.q,st.n,st.rounds);
    if(st.phase==='q'){if(host()&&done&&done===ls.length)setTimeout(()=>M.click('rev'),500);
      return `<div class="eyebrow">${esc(t('no',{n:st.n,r:st.rounds}))}</div><div class="qcard gk${gd?' gold':''}" style="${X.LOOK.vars(st.q,st.n,st.rounds)}">${gd?`<small><b>${esc(X.kind(st.q,st.n,st.rounds))}</b></small>`:''}<small>${esc(unit)}</small><div class="qt">${esc(q.q[L])}</div></div>
      ${st.diff==='e'?`<p class="o3n good">${esc(N.t('rng',rg(X.range,q)))}</p>`:''}<p class="o3n" id="o3m">${esc(t('wait',{a:done,b:ls.length}))}</p>${mine!=null?`<p class="o3n good" style="margin:auto auto 0">${esc(t('sent'))} · ${esc(X.fmt(mine,unit))}</p>`:`<form class="o3f"><input id="o3i" inputmode="decimal" autocomplete="off" maxlength="14" placeholder="${esc(t('in'))}" aria-label="${esc(t('in'))}"><button class="pri" type="submit">${esc(t('send'))}</button></form>`}
      ${host()?`<div class="acts"><button class="${mine!=null?'main pri':'glass one5'}" type="button" data-a="rev">${esc(t('rev'))}</button></div>`:''}`}
    const l=here().map(i=>[i,(st.a||{})[i]]).sort((a,b)=>(a[1]==null)-(b[1]==null)||Math.abs(a[1]-q.v)-Math.abs(b[1]-q.v)),w=st.win||[];
    return `<div class="eyebrow">${esc(t('no',{n:st.n,r:st.rounds}))}</div><div class="qcard gk${gd?' gold':''}" style="${X.LOOK.vars(st.q,st.n,st.rounds)}">${gd?`<small><b>${esc(X.kind(st.q,st.n,st.rounds))}</b></small>`:''}<small>${esc(q.q[L])}</small><div class="o3b">${esc(X.fmt(q.v,unit))}</div><small>${esc(unit)}</small></div>
      <p class="o3n good">${esc(w.length?t('near',{n:w.map(nm).join(', ')}):st.diff==='h'&&Object.keys(st.a||{}).length?N.t('near',rg(X.near,q)):t('nobody'))}</p><div class="o3l">${top8(l,x=>x[0]).map(([[i,v],pl])=>`<div><span class="${w.includes(i)?'w':''}">${pl}${esc(nm(i))}</span><b class="${w.includes(i)?'w':''}">${v==null?'–':esc(X.fmt(v,unit))}</b></div>`).join('')}</div>
      <div class="acts low5">${host()?`<button class="main pri" type="button" data-a="next">${esc(t(st.n>=st.rounds?'last':'next'))}</button>`+endB():''}</div>${host()?'':wait()}`},
  after(){X.light(X.LOOK.vars(st.q,st.n,st.rounds));if(st.phase!=='r'){X.stopRoll();return}const k=st.n+':'+st.q,b=sec.querySelector('.o3b');if(b&&M.rk!==k){M.rk=k;X.roll(b,X.fmt(X.Q[st.q].v,X.Q[st.q].u[L]))}},
  submit(v){const s=String(v).trim().replace(/\s/g,'');let n;if(/^-?\d{1,3}([.,]\d{3})+$/.test(s))n=+s.replace(/[.,]/g,'');else n=parseFloat(s.replace(',','.'));if(!isFinite(n)){msg(t('bad'));return}N.tone(660,.1,.08);N.buzz(20);act(x=>{if(x.phase!=='q'||(x.a||{})[KO.uid]!=null)return;x.a=x.a||{};x.a[KO.uid]=n;x.seq++;return x})},
  click(a){if(a==='rev')go('q',x=>{x.phase='r';const q=X.Q[x.q],e=Object.entries(x.a||{}).map(([i,v])=>[i,Math.abs(v-q.v)]),m=Math.min(...e.map(y=>y[1]));const [lo,hi]=X.near(q);x.win=e.filter(y=>y[1]===m&&(x.diff!=='h'||((x.a[y[0]])>=lo&&x.a[y[0]]<=hi))).map(y=>y[0]);const p=X.LOOK.gold(x.q,x.n,x.rounds)?2:1;x.win.forEach(i=>x.sc[i]=(x.sc[i]||0)+p)});
    if(a==='next')go('r',x=>{if(x.n>=x.rounds){x.phase='over';return}x.n++;x.phase='q';x.q=draw(x,X.Q.length);x.a={};x.win=[]})}},
emoji:{init(x){x.phase='q';M.pick(x);x.ok={}},
  pick(x){const pool=X.ALL.map((q,i)=>i).filter(i=>x.cats.includes(X.ALL[i].c)&&!(X.ALL[i].ne&&L==='en')),u=x.used||[];let p=pool.filter(i=>!u.includes(i));if(!p.length){x.used=[];p=pool}const i=p[Math.floor(Math.random()*p.length)];x.used=(x.used||[]).concat(i).slice(-400);x.q=i;x.t0=KO.now();x.pal=Math.floor(Math.random()*6)},
  paint(){const q=X.ALL[st.q],ok=st.ok||{},ids=Object.keys(ok).sort((a,b)=>ok[a]-ok[b]),mine=ids.indexOf(KO.uid),ls=live(),P=[['#ff9f0a','#5a3a00'],['#8a5cff','#2a1470'],['#ff375f','#560d20'],['#1e90ff','#0a2a5c'],['#00b894','#043d33'],['#d63af9','#470b5a']][st.pal||0];
    const card=`<div class="eyebrow">${esc(t('em',{n:st.n,r:st.rounds}))}</div><div class="qcard" style="--c1:${P[0]};--c2:${P[1]}"><small>${esc(N.t('k_'+q.c))}</small><div class="em">${esc(q.e)}</div>${st.phase==='r'?`<div class="qt">${esc(q.a[L])}</div>`:''}</div>`;
    if(st.phase==='q'){if(host()&&ls.length&&ls.every(i=>ok[i]))setTimeout(()=>M.click('rev'),700);
      return card+`${st.diff==='e'?`<p class="o3n">💡 ${esc(X.tip(q))}</p>`:''}<p class="o3n${mine>=0?' good':''}" id="o3m">${esc(mine>=0?t('ok',{p:[3,2][mine]||1}):t('got',{a:ids.length,b:ls.length}))}</p>${mine>=0?'':`<form class="o3f"><input id="o3i" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="60" placeholder="${esc(t('ans'))}" aria-label="${esc(t('ans'))}" enterkeyhint="go"><button class="pri" type="submit">${esc(t('try'))}</button></form>`}
      ${host()?`<div class="acts${mine>=0?' low5':''}"><button class="glass one5" type="button" data-a="rev">${esc(t('show'))}</button></div>`:''}`}
    return card+`<p class="o3n good">${esc(ids.length?t('first',{n:nm(ids[0])}):t('none'))}</p><div class="o3l">${top8(here().sort((a,b)=>(st.sc[b]||0)-(st.sc[a]||0)),i=>i).map(([i,pl])=>`<div><span>${pl}${esc(nm(i))}</span>${ids.includes(i)?`<b class="w">+${[3,2][ids.indexOf(i)]||1}</b>`:''}<b>${st.sc[i]||0} ★</b></div>`).join('')}</div><div class="acts low5">${host()?`<button class="main pri" type="button" data-a="next">${esc(t(st.n>=st.rounds?'last':'next'))}</button>`+endB():''}</div>${host()?'':wait()}`},
  submit(v){const q=X.ALL[st.q],g=norm(v);if(!g)return;if(st.diff==='h'&&Date.now()<lockT){msg(t('lock',{n:Math.ceil((lockT-Date.now())/1000)}));return}const hit=right(q.a,g);
    if(!hit){if(st.diff==='h')lockT=Date.now()+5000;msg(t('wrong'));N.tone(220,.16,.1,'triangle');N.buzz([20,40,20]);const i=$('o3i');if(i){i.value='';keep='';i.focus()}return}
    N.tone(988,.1,.1);N.tone(1319,.16,.1,'sine',.08);N.buzz(40);act(x=>{if(x.phase!=='q'||(x.ok||{})[KO.uid])return;x.ok=x.ok||{};x.ok[KO.uid]=KO.now();x.seq++;return x})},
  click(a){if(a==='rev')go('q',x=>{x.phase='r';Object.entries(x.ok||{}).sort((p,q)=>p[1]-q[1]).forEach(([i],k)=>x.sc[i]=(x.sc[i]||0)+([3,2][k]||1))});
    if(a==='next')go('r',x=>{if(x.n>=x.rounds){x.phase='over';return}x.n++;x.phase='q';x.ok={};M.pick(x)})}},
hot:{init(x){x.phase='w';x.i=0;x.a={};x.k={};x.order.forEach(i=>{x.a[i]=0;x.k[i]=0})},
  seat:x=>atI(x),reader:x=>{const s=M.seat(x),h=here(x).filter(i=>i!==s);if(!h.length)return s;const r=h[(x.i+(x.r||0))%h.length];return KO.online(room,r)?r:(room.meta.host!==s?room.meta.host:h.find(i=>i!==s&&KO.online(room,i))||r)},
  paint(){const s=M.seat(st),r=M.reader(st),me=s===KO.uid,rd=r===KO.uid,ln=t('line',{a:st.a[s]||0,k:st.k[s]||0});KO.turnPing(me||rd);
    if(st.phase==='w')return `<div class="eyebrow top5">${esc(N.t('no',{n:Math.floor(st.i/st.order.length)+1,r:st.rounds}))}</div><div class="o3w">${KK.face(nm(s))}</div><h2 class="tname">${esc(nm(s))}</h2><p class="o3n">${esc(me?t('seatB'):t('turn',{n:nm(s)}))}</p>${me||host()?`<div class="acts low5"><button class="main pri" type="button" data-a="heat">${esc(t('ready'))}</button>${endB()}</div>`:`<p class="o3n" style="margin-top:auto">${esc(KO.t('wait',{n:nm(s)}))}</p>`}`;
    return `<div class="eyebrow">${esc(me?t('seat'):t('turn',{n:nm(s)}))}</div><div class="o3t" id="o3t"></div><div class="qcard" style="--c1:#ff6a2c;--c2:#8a1c00"><small>${esc(rd?t('read'):t('reader',{n:nm(r)}))}</small><div class="qt">${esc(X.Q()[st.q]||'')}</div></div><p class="o3n">${esc(ln)}</p>${rd?`<div class="acts low5"><button class="main pri" type="button" data-a="yes">${esc(t('yes'))}</button><button class="glass one5" type="button" data-a="pass">${esc(t('pass'))}</button></div>`:''}`},
  after(){cancelAnimationFrame(raf);if(st.phase!=='q')return;const f=()=>{const e=$('o3t');if(!st||st.phase!=='q'||!e)return;const l=Math.max(0,st.end-KO.now());e.textContent=Math.ceil(l/1000);if(l<=0){if(host())go('q',M.nextSeat);return}raf=requestAnimationFrame(f)};f()},
  nextSeat(x){x.r=0;x.phase=fwd(x)?'over':'w'},
  click(a){if(a==='heat')act(x=>{if(x.phase!=='w'||!(M.seat(x)===KO.uid||host()))return;x.phase='q';x.r=0;x.q=draw(x,X.Q().length);x.end=KO.now()+x.time*1000;x.seq++;return x});
    if(a==='yes'||a==='pass'){N.tone(a==='yes'?880:260,.1,.09,a==='yes'?'sine':'triangle');N.buzz(20);act(x=>{if(x.phase!=='q'||M.reader(x)!==KO.uid)return;const s=M.seat(x),k=a==='yes'?'a':'k';x[k][s]=(x[k][s]||0)+1;x.r=(x.r||0)+1;x.q=draw(x,X.Q().length);x.seq++;return x})}}},
wolf:{
  /* roles are dealt once; each phone only shows its own. Night choices go to st/na, votes to st/v */
  init(x){const ids=x.order.slice(),n=ids.length,w=x.wolves||(n<7?1:n<12?2:3),d=Array(Math.min(w,Math.max(1,Math.floor((n-1)/2)))).fill('wolf');if(x.seer!==false)d.push('seer');if(x.guard!==false)d.push('guard');while(d.length<n)d.push('vil');
    for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}x.r={};ids.forEach((u,i)=>x.r[u]=d[i]);x.dead={};x.n=0;M.night(x)},
  night(x){x.n=(x.n||0)+1;x.phase='n';x.na={};x.v={};x.kill=null;x.out=null;x.sus=null},
  alive:x=>here(x).filter(i=>!(x.dead||{})[i]),
  role:(x,i)=>(x.r||{})[i]||'vil',
  win(x){const a=M.alive(x),w=a.filter(i=>M.role(x,i)==='wolf').length;return !w?'vil':w*2>=a.length?'wolf':''},
  grid(l,sel,off,cnt){return `<div class="pgrid wog">${l.map(i=>`<button class="pt${sel===i?' sel':''}" type="button" data-a="p${i}"${off===i?' disabled':''}><span class="n">${esc(nm(i))}</span>${cnt&&cnt[i]?`<small>${'●'.repeat(Math.min(cnt[i],6))}</small>`:''}</button>`).join('')}</div>`},
  paint(){const x=st,me=KO.uid,al=M.alive(x),r=M.role(x,me),dead=!al.includes(me),na=x.na||{},v=x.v||{},T=N.t,ICN=X.IC,live2=al.filter(i=>KO.online(room,i));
    document.body.classList.toggle('day',x.phase!=='n');
    const card=`<div class="wrole"><i>${ICN[r]}</i><b>${esc(T('r_'+r))}</b><small>${esc(T('s_'+r))}</small></div>`;
    if(x.phase==='n'){const done=live2.filter(i=>na[i]!=null).length,head=`<div class="eyebrow">🌙 ${esc(T('nightN',{n:x.n}))}</div>`,hb=host()?`<div class="acts low5"><button class="glass one5" type="button" data-a="night">${esc(T('oNight'))}</button>${endB()}</div>`:'';
      if(dead)return head+`<div class="wbig">👻</div><p class="hint">${esc(T('oDead'))}</p><p class="o3n">${esc(T('ow',{a:done,b:live2.length}))}</p>`+hb;
      const mine=na[me];let ask=T('q_'+r),extra='',l=al.filter(i=>i!==me),off=null;
      if(r==='wolf'){const pk=al.filter(i=>i!==me&&M.role(x,i)==='wolf');l=al.filter(i=>M.role(x,i)!=='wolf');if(pk.length)extra=T('pack',{n:pk.map(nm).join(', ')})+pk.filter(i=>na[i]!=null).map(i=>' · '+T('want',{a:nm(i),b:nm(na[i])})).join('')}
      if(r==='guard'){l=al;off=x.last;if(x.last)extra=T('twice')}
      if(r==='seer'&&mine!=null)return head+card+`<div class="wres">${esc(T(M.role(x,mine)==='wolf'?'isW':'notW',{n:nm(mine)}))}</div><p class="o3n good">${esc(T('od'))} · ${esc(T('ow',{a:done,b:live2.length}))}</p>`+hb;
      return head+card+`<p class="wask">${extra?`<small style="display:block;font-weight:500;opacity:.75;margin-bottom:6px">${esc(extra)}</small>`:''}${esc(ask)}</p>`+M.grid(l,mine,off)+`<p class="o3n${mine!=null?' good':''}">${mine!=null?esc(T('od'))+' · ':''}${esc(T('ow',{a:done,b:live2.length}))}</p>`+hb}
    if(x.phase==='m'){const k=x.kill,b=k?`<div class="wbig">🪦</div><h2 class="tname">${esc(T('died',{n:nm(k)}))}</h2><p class="hint">${esc(T('was',{n:nm(k),r:X.rn(M.role(x,k))}))}${x.sus?' '+esc(T('sus',{n:nm(x.sus)})):''}</p>`:`<div class="wbig">🎉</div><h2 class="tname">${esc(T('safe'))}</h2><p class="hint">${esc(T('safeB'))}${x.sus?' '+esc(T('sus',{n:nm(x.sus)})):''}</p>`;
      return `<div class="eyebrow">🌅 ${esc(T('nightN',{n:x.n}))}</div>`+b+(dead?'':`<p class="o3n">${esc(ICN[r]+' '+T('r_'+r))}</p>`)+(host()?`<div class="acts low5"><button class="main limeb" type="button" data-a="go">${esc(T('next'))}</button></div>`:wait())}
    if(x.phase==='d'){const cnt={};Object.entries(v).forEach(([u,t])=>{if(al.includes(u)&&al.includes(t))cnt[t]=(cnt[t]||0)+1});const nv=live2.filter(i=>v[i]!=null).length;
      return `<div class="eyebrow">${esc(T('talkE'))}</div>${x.end?`<div class="wt" id="wT"></div>`:''}<p class="hint">${esc(dead?T('oDead'):T('oVote'))}</p>`+(dead?M.grid(al,null,null,cnt).replace(/<button/g,'<button disabled'):M.grid(al.filter(i=>i!==me),v[me],null,cnt))+`<p class="o3n">${esc(T('oVotes',{a:nv,b:live2.length}))}</p>`+(host()?`<div class="acts low5"><button class="main limeb" type="button" data-a="vote">${esc(T('oEnd'))}</button></div>`:'')}
    if(x.phase==='o'){const o=x.out;return `<div class="eyebrow">${esc(T('talkE'))}</div>`+(o?`<div class="wbig">${ICN[M.role(x,o)]}</div><h2 class="tname">${esc(T('out',{n:nm(o)}))}</h2><p class="hint">${esc(T('was',{n:nm(o),r:X.rn(M.role(x,o))}))}</p>`:`<div class="wbig">🤝</div><h2 class="tname">${esc(T('oTie'))}</h2><p class="hint">${esc(T('oNo'))}</p>`)+(host()?`<div class="acts low5"><button class="main limeb" type="button" data-a="go">${esc(T('next'))}</button></div>`:wait())}
    return ''},
  after(){cancelAnimationFrame(raf);const x=st;
    /* the host phone moves on by itself once every phone that is still online has chosen */
    if(host()){const al=M.alive(x),l=al.filter(i=>KO.online(room,i));if(x.phase==='n'&&l.length&&l.every(i=>(x.na||{})[i]!=null))setTimeout(()=>M.click('night'),700);if(x.phase==='d'&&l.length&&l.every(i=>(x.v||{})[i]!=null))setTimeout(()=>M.click('vote'),1400)}
    if(x.phase==='d'&&x.end){let l0=-1;const f=()=>{const e=$('wT');if(!st||st.phase!=='d'||!e)return;const l=Math.max(0,Math.ceil((x.end-KO.now())/1000));e.textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0');if(l!==l0){l0=l;if(l<=5&&l>0)N.tone(900,.07,.08)}if(!l){N.tone(300,.5,.15);return}raf=requestAnimationFrame(f)};f()}},
  click(a){const x=st,me=KO.uid;
    if(a[0]==='p'){const p=a.slice(1);if(!M.alive(x).includes(me))return;N.buzz(15);N.tone(440,.06,.04);if(x.phase==='n'){if(x.na&&x.na[me]!=null&&M.role(x,me)==='seer')return;put('na/'+me,p)}else if(x.phase==='d')put('v/'+me,(x.v||{})[me]===p?null:p);return}
    if(a==='night')go('n',y=>{const al=M.alive(y),na=y.na||{},c={},s={};al.forEach(i=>{const t=na[i];if(t==null)return;if(M.role(y,i)==='wolf')c[t]=(c[t]||0)+1;if(M.role(y,i)==='vil')s[t]=(s[t]||0)+1});
      const top=Object.entries(c).sort((p,q)=>q[1]-p[1]||(p[0]<q[0]?-1:1))[0],sav=al.filter(i=>M.role(y,i)==='guard').map(i=>na[i]).find(t=>t!=null)||null;y.last=sav;
      const k=top&&top[0]!==sav&&al.includes(top[0])?top[0]:null;if(k){y.dead=Object.assign({},y.dead,{[k]:1})}y.kill=k;const sv=Object.entries(s).filter(e=>e[0]!==k).sort((p,q)=>q[1]-p[1])[0];y.sus=sv&&sv[1]>1?sv[0]:null;y.phase='m'});
    if(a==='vote')go('d',y=>{const al=M.alive(y),c={};Object.entries(y.v||{}).forEach(([u,t])=>{if(al.includes(u)&&al.includes(t))c[t]=(c[t]||0)+1});const l=Object.entries(c).sort((p,q)=>q[1]-p[1]);
      y.out=l.length&&(l.length<2||l[0][1]>l[1][1])?l[0][0]:null;if(y.out)y.dead=Object.assign({},y.dead,{[y.out]:1});y.phase='o'});
    if(a==='go'){if(x.phase==='m')go('m',y=>{if(M.win(y)){y.phase='over';return}y.phase='d';y.v={};y.end=y.time?KO.now()+y.time*1000:0});
      if(x.phase==='o')go('o',y=>{if(M.win(y)){y.phase='over';return}M.night(y)})}},
  over(){const x=st,side=M.win(x)||(M.alive(x).some(i=>M.role(x,i)==='wolf')?'wolf':'vil'),ids=here(),win=ids.filter(i=>(M.role(x,i)==='wolf')===(side==='wolf'));document.body.classList.toggle('day',side!=='wolf');
    if(recK!==x.seq){recK=x.seq;KK.record('wolf',{players:ids.map(nm),winners:win.map(nm)});N.fanfare()}
    $('oArt').innerHTML=side==='wolf'?KK_ART('wolf'):KK_ART('cup');$('oWin').textContent=N.t(side==='wolf'?'wW':'wV');
    $('sb').innerHTML=ids.slice().sort((a,b)=>win.includes(b)-win.includes(a)).map(i=>`<li><span class="r">${X.IC[M.role(x,i)]}</span><span class="nm${(x.dead||{})[i]?' wdead':''}">${esc(nm(i))}</span><b style="font-size:15px">${esc(N.t('r_'+M.role(x,i)))}</b></li>`).join('')}
},
};
const M=GAMES[id];
const msg=m=>{const e=$('o3m');if(e){e.textContent=m;e.classList.add('bad')}};
function render(){if(st.phase==='over'){cancelAnimationFrame(raf);paintOver();return}
  const old=$('o3i');if(old)keep=old.value;const foc=old&&document.activeElement===old;const s2=st.phase+':'+st.n+':'+st.q+':'+(st.i||0);const fresh=s2!==sig;if(!fresh&&M.live&&M.live())return;if(fresh)keep='';sig=s2;
  const c0=fresh?null:sec.querySelector('.qcard');sec.innerHTML=M.paint();if(c0){const c=sec.querySelector('.qcard');if(c)c.style.animation='none'}else if(st.phase!=='w'&&id!=='draw')N.tone(660,.12,.07);
  const f=sec.querySelector('.o3f');if(f){const i=$('o3i');i.value=keep;f.onsubmit=e=>{e.preventDefault();if(i.value.trim())M.submit(i.value)};if(foc)i.focus()}
  view('on3');if(M.after)M.after()}
function paintOver(){if(M.over){M.over();$('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});view('over');return}
const sc={},ids=here();ids.forEach(i=>sc[nm(i)]=id==='hot'?((st.a[i]||0)+(st.k[i]||0)?(st.a[i]||0)-(st.k[i]||0)*1000:-1e6):st.sc[i]||0);const l=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=l.filter(x=>x[1]===l[0][1]);
  if(recK!==st.seq){recK=st.seq;KK.record(id,{players:Object.keys(sc),winners:top.map(x=>x[0])});N.fanfare()}
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=id==='hot'?ids.slice().sort((a,b)=>sc[nm(b)]-sc[nm(a)]).map((i,k)=>`<li><span class="r">${k+1}</span><span class="nm">${esc(nm(i))}</span><b style="font-size:15px">${st.a[i]||0} ✓ · ${st.k[i]||0} ✕</b></li>`).join(''):N.board(sc,' ★');
  $('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});if(id==='draw')X.gal(pics);view('over')}
};
