/* Känks 5.8 – online rounds for "Schätz mal!", "Emoji-Rätsel" and "Heißer Stuhl": everyone answers on their own phone.
   Each game hands over its data with KK_ON3(id, ctx) when a lobby code is in the address. */
window.KK_ON3=(id,X)=>{
const N=X.N,{$,esc,S}=N,L=N.L,C=KO.code;
const T={de:{in:'Deine Schätzung',send:'Abgeben',sent:'Abgegeben ✓',wait:'{a} von {b} haben abgegeben',rev:'Auflösen',next:'Weiter',last:'Zum Ergebnis',near:'Am nächsten dran: {n}',nobody:'Keiner hat geschätzt',no:'Frage {n} / {r}',em:'Rätsel {n} / {r}',ans:'Deine Antwort',try:'Prüfen',wrong:'Leider falsch – versuch’s nochmal!',ok:'Richtig! +{p} ★',first:'{n} war am schnellsten',none:'Keiner wusste es',got:'{a} von {b} haben es',show:'Lösung zeigen',
   seat:'Du sitzt auf dem heißen Stuhl',seatB:'Die anderen stellen dir Fragen. Antworte ehrlich!',turn:'{n} sitzt auf dem heißen Stuhl',ready:'Stuhl anheizen',read:'Lies die Frage laut vor',yes:'Beantwortet',pass:'Gekniffen',reader:'{n} liest vor',line:'{a} beantwortet · {k} gekniffen',bad:'Gib eine Zahl ein.',end:'Spiel beenden'},
 tr:{in:'Tahminin',send:'Gönder',sent:'Gönderildi ✓',wait:'{b} kişiden {a} gönderdi',rev:'Cevabı göster',next:'Devam',last:'Sonuçlara geç',near:'En yakın: {n}',nobody:'Kimse tahmin etmedi',no:'Soru {n} / {r}',em:'Bilmece {n} / {r}',ans:'Cevabın',try:'Kontrol et',wrong:'Yanlış – tekrar dene!',ok:'Doğru! +{p} ★',first:'En hızlısı {n}',none:'Kimse bilemedi',got:'{b} kişiden {a} bildi',show:'Cevabı göster',
   seat:'Sıcak koltuktasın',seatB:'Diğerleri sana soru soruyor. Dürüstçe cevapla!',turn:'{n} sıcak koltukta',ready:'Koltuğu ısıt',read:'Soruyu yüksek sesle oku',yes:'Cevapladı',pass:'Pas geçti',reader:'{n} okuyor',line:'{a} cevap · {k} pas',bad:'Bir sayı yaz.',end:'Oyunu bitir'},
 en:{in:'Your guess',send:'Submit',sent:'Submitted ✓',wait:'{a} of {b} have submitted',rev:'Reveal',next:'Next',last:'To the result',near:'Closest: {n}',nobody:'Nobody guessed',no:'Question {n} / {r}',em:'Riddle {n} / {r}',ans:'Your answer',try:'Check',wrong:'Not quite – try again!',ok:'Correct! +{p} ★',first:'{n} was fastest',none:'Nobody got it',got:'{a} of {b} got it',show:'Show answer',
   seat:'You’re in the hot seat',seatB:'The others ask you questions. Answer honestly!',turn:'{n} is in the hot seat',ready:'Heat it up',read:'Read the question out loud',yes:'Answered',pass:'Passed',reader:'{n} reads it out',line:'{a} answered · {k} passed',bad:'Enter a number.',end:'End game'}}[L]||{};
const t=(k,o)=>{let v=T[k]??k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
let room=null,st=null,recK=null,raf=0,keep='',sig='';
const nm=i=>KO.name(room,i),host=()=>KO.isHost(room),here=x=>(x||st).order.filter(i=>room.players[i]),live=x=>here(x).filter(i=>KO.online(room,i));
const act=fn=>KO.act(C,x=>{if(!x||x.g!==id)return;return fn(x)});
const css=document.createElement('style');css.textContent=`#on3 .o3f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;width:100%;max-width:440px;margin:auto auto 0}
#on3 .o3f input{min-width:0;min-height:58px;padding:0 18px;border:0;outline:0;border-radius:20px;background:#1c1c1e;color:#fff;font:600 22px var(--sf)!important;text-align:center}#on3 .o3f input:focus{box-shadow:inset 0 0 0 2px var(--acc)}#on3 .o3f input::placeholder{font-size:17px;font-weight:400;color:rgba(235,235,245,.4)}
#on3 .o3f button{min-height:58px;padding:0 22px;border:0;border-radius:999px}
#on3 .o3n{min-height:22px;margin:14px auto 0;text-align:center;font:500 16px/1.35 var(--sf);color:rgba(235,235,245,.65)}#on3 .o3n.good{color:#30d158;font-weight:600}#on3 .o3n.bad{color:#ff9f0a}
#on3 .o3l{width:100%;max-width:440px;margin:16px auto 0;border-radius:24px;overflow:hidden;background:#1c1c1e}#on3 .o3l div{position:relative;display:flex;align-items:center;gap:12px;min-height:48px;padding:6px 16px;font:500 17px var(--sf)}#on3 .o3l div+div::before{content:"";position:absolute;left:16px;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}#on3 .o3l span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}#on3 .o3l b{font-weight:600}#on3 .o3l .w{color:#30d158}
#on3 .o3b{font:800 clamp(40px,13vw,58px)/1.05 var(--sf);color:var(--acc)}#on3 .o3t{font:800 54px/1 var(--sf);color:var(--acc);font-variant-numeric:tabular-nums;margin:6px auto 2px}
#on3 .acts{width:100%}#on3 .o3w{width:96px;margin:16px auto 14px}#on3 .qcard{flex:1 1 auto;max-height:min(50svh,460px)}#on3 .em{font-size:clamp(46px,15vw,70px);line-height:1.2}
@media (max-height:620px){#on3 .qcard{min-height:110px;padding:12px}#on3 .o3l div{min-height:40px}}`;document.head.appendChild(css);
const sec=document.createElement('section');sec.className='stage s5 hide';sec.id='on3';$('over').before(sec);
const view=v=>{if(v==='on3'){N.VIEW='play';['setup','ready','play','over'].forEach(x=>$(x)&&$(x).classList.add('hide'));sec.classList.remove('hide')}else{sec.classList.add('hide');N.show(v)}};
$('go').classList.add('hide');const wS=KO.mk('div','kowait',$('go')),wO=KO.mk('div','kowait',document.querySelector('#over .row2'));$('toSetup').removeAttribute('data-i');
const lobby=KO.boot(id,r=>{room=r;st=r.st&&r.st.g===id?r.st:null;if(!st){paintSetup();return}render()});$('back').onclick=lobby;
const cfg=()=>X.cfg();
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.save();KO.setMeta(C,{cfg:cfg()});N.applyLang()});
function paintSetup(){const h=host(),c=room.meta.cfg;if(!h&&c)X.setCfg(c);N.applyLang();$('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
  document.querySelectorAll('#setup .seg button').forEach(b=>b.disabled=!h);$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});view('setup')}
const draw=(x,n)=>{let u=(x.used||[]).slice();let p=[...Array(n).keys()].filter(i=>!u.includes(i));if(!p.length){u=[];p=[...Array(n).keys()]}const i=p[Math.floor(Math.random()*p.length)];u.push(i);x.used=u.slice(-400);return i};
function newGame(){const ids=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ids.length<2){$('err').textContent=N.t('errP');return}$('err').textContent='';
  const x=Object.assign({g:id,seq:1,order:KK.ordered(ids),sc:{},n:1},cfg());ids.forEach(i=>x.sc[i]=0);M.init(x);KO.setSt(C,x)}
$('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
$('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
const endB=()=>host()?`<button class="glass one5" type="button" data-a="end">${esc(t('end'))}</button>`:'';
const wait=()=>`<p class="o3n">${esc(KO.t('wait',{n:nm(room.meta.host)}))}</p>`;
/* same guards for every "next": only the host phone moves the round on */
const go=(phase,fn)=>{if(!host())return;act(x=>{if(x.phase!==phase)return;fn(x);x.seq++;return x})};
sec.onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.dataset.a==='end'){const f=()=>{if(host())act(x=>{x.phase='over';x.seq++;return x})};KK.confirmLeave?KK.confirmLeave(f,null,{t:t('end')+'?',b:' ',go:t('end')}):f();return}M.click(b.dataset.a)};
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const q=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=q}}return d[b.length]};
const norm=s=>String(s||'').toLowerCase().replace(/ß/g,'ss').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(der|die|das|the|ein|eine|a)\s+/,'').replace(/[^a-z0-9]/g,'');

const GAMES={
guess:{init(x){x.phase='q';x.q=draw(x,X.Q.length);x.a={}},
  paint(){const q=X.Q[st.q],mine=(st.a||{})[KO.uid],ls=live(),done=ls.filter(i=>(st.a||{})[i]!=null).length,unit=q.u[L];
    if(st.phase==='q'){if(host()&&done&&done===ls.length)setTimeout(()=>M.click('rev'),500);
      return `<div class="eyebrow">${esc(t('no',{n:st.n,r:st.rounds}))}</div><div class="qcard" style="--c1:#2f7d3d;--c2:#0b2c14"><small>${esc(unit)}</small><div class="qt">${esc(q.q[L])}</div></div>
      <p class="o3n" id="o3m">${esc(t('wait',{a:done,b:ls.length}))}</p>${mine!=null?`<p class="o3n good" style="margin:auto auto 0">${esc(t('sent'))} · ${esc(X.fmt(mine,unit))}</p>`:`<form class="o3f"><input id="o3i" inputmode="decimal" autocomplete="off" maxlength="14" placeholder="${esc(t('in'))}" aria-label="${esc(t('in'))}"><button class="pri" type="submit">${esc(t('send'))}</button></form>`}
      ${host()?`<div class="acts"><button class="${mine!=null?'main pri':'glass one5'}" type="button" data-a="rev">${esc(t('rev'))}</button></div>`:''}`}
    const l=here().map(i=>[i,(st.a||{})[i]]).sort((a,b)=>(a[1]==null)-(b[1]==null)||Math.abs(a[1]-q.v)-Math.abs(b[1]-q.v)),w=st.win||[];
    return `<div class="eyebrow">${esc(t('no',{n:st.n,r:st.rounds}))}</div><div class="qcard" style="--c1:#2f7d3d;--c2:#0b2c14"><small>${esc(q.q[L])}</small><div class="o3b">${esc(X.fmt(q.v,unit))}</div><small>${esc(unit)}</small></div>
      <p class="o3n good">${esc(w.length?t('near',{n:w.map(nm).join(', ')}):t('nobody'))}</p><div class="o3l">${l.slice(0,8).map(([i,v])=>`<div><span class="${w.includes(i)?'w':''}">${esc(nm(i))}</span><b class="${w.includes(i)?'w':''}">${v==null?'–':esc(X.fmt(v,unit))}</b></div>`).join('')}</div>
      <div class="acts low5">${host()?`<button class="main pri" type="button" data-a="next">${esc(t(st.n>=st.rounds?'last':'next'))}</button>`+endB():''}</div>${host()?'':wait()}`},
  submit(v){const s=String(v).trim().replace(/\s/g,'');let n;if(/^-?\d{1,3}([.,]\d{3})+$/.test(s))n=+s.replace(/[.,]/g,'');else n=parseFloat(s.replace(',','.'));if(!isFinite(n)){msg(t('bad'));return}N.tone(660,.1,.08);N.buzz(20);act(x=>{if(x.phase!=='q'||(x.a||{})[KO.uid]!=null)return;x.a=x.a||{};x.a[KO.uid]=n;x.seq++;return x})},
  click(a){if(a==='rev')go('q',x=>{x.phase='r';const q=X.Q[x.q],e=Object.entries(x.a||{}).map(([i,v])=>[i,Math.abs(v-q.v)]),m=Math.min(...e.map(y=>y[1]));x.win=e.filter(y=>y[1]===m).map(y=>y[0]);x.win.forEach(i=>x.sc[i]=(x.sc[i]||0)+1)});
    if(a==='next')go('r',x=>{if(x.n>=x.rounds){x.phase='over';return}x.n++;x.phase='q';x.q=draw(x,X.Q.length);x.a={};x.win=[]})}},
emoji:{init(x){x.phase='q';M.pick(x);x.ok={}},
  pick(x){const pool=X.ALL.map((q,i)=>i).filter(i=>x.cats.includes(X.ALL[i].c)),u=x.used||[];let p=pool.filter(i=>!u.includes(i));if(!p.length){x.used=[];p=pool}const i=p[Math.floor(Math.random()*p.length)];x.used=(x.used||[]).concat(i).slice(-400);x.q=i;x.t0=KO.now();x.pal=Math.floor(Math.random()*6)},
  paint(){const q=X.ALL[st.q],ok=st.ok||{},ids=Object.keys(ok).sort((a,b)=>ok[a]-ok[b]),mine=ids.indexOf(KO.uid),ls=live(),P=[['#ff9f0a','#5a3a00'],['#8a5cff','#2a1470'],['#ff375f','#560d20'],['#1e90ff','#0a2a5c'],['#00b894','#043d33'],['#d63af9','#470b5a']][st.pal||0];
    const card=`<div class="eyebrow">${esc(t('em',{n:st.n,r:st.rounds}))}</div><div class="qcard" style="--c1:${P[0]};--c2:${P[1]}"><small>${esc(N.t('k_'+q.c))}</small><div class="em">${esc(q.e)}</div>${st.phase==='r'?`<div class="qt">${esc(q.a[L])}</div>`:''}</div>`;
    if(st.phase==='q'){if(host()&&ls.length&&ls.every(i=>ok[i]))setTimeout(()=>M.click('rev'),700);
      return card+`<p class="o3n${mine>=0?' good':''}" id="o3m">${esc(mine>=0?t('ok',{p:[3,2][mine]||1}):t('got',{a:ids.length,b:ls.length}))}</p>${mine>=0?'':`<form class="o3f"><input id="o3i" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="60" placeholder="${esc(t('ans'))}" aria-label="${esc(t('ans'))}" enterkeyhint="go"><button class="pri" type="submit">${esc(t('try'))}</button></form>`}
      ${host()?`<div class="acts${mine>=0?' low5':''}"><button class="glass one5" type="button" data-a="rev">${esc(t('show'))}</button></div>`:''}`}
    return card+`<p class="o3n good">${esc(ids.length?t('first',{n:nm(ids[0])}):t('none'))}</p><div class="o3l">${here().sort((a,b)=>(st.sc[b]||0)-(st.sc[a]||0)).slice(0,8).map(i=>`<div><span>${esc(nm(i))}</span>${ids.includes(i)?`<b class="w">+${[3,2][ids.indexOf(i)]||1}</b>`:''}<b>${st.sc[i]||0} ★</b></div>`).join('')}</div><div class="acts low5">${host()?`<button class="main pri" type="button" data-a="next">${esc(t(st.n>=st.rounds?'last':'next'))}</button>`+endB():''}</div>${host()?'':wait()}`},
  submit(v){const q=X.ALL[st.q],g=norm(v);if(!g)return;const hit=['de','tr','en'].some(l=>String(q.a[l]||'').split(/\s*[\/(]\s*/).some(a=>{const n=norm(a);return n&&(n===g||(n.length>5&&lev(n,g)<=(n.length>10?2:1)))}));
    if(!hit){msg(t('wrong'));N.tone(220,.16,.1,'triangle');N.buzz([20,40,20]);const i=$('o3i');if(i){i.value='';keep='';i.focus()}return}
    N.tone(988,.1,.1);N.tone(1319,.16,.1,'sine',.08);N.buzz(40);act(x=>{if(x.phase!=='q'||(x.ok||{})[KO.uid])return;x.ok=x.ok||{};x.ok[KO.uid]=KO.now();x.seq++;return x})},
  click(a){if(a==='rev')go('q',x=>{x.phase='r';Object.entries(x.ok||{}).sort((p,q)=>p[1]-q[1]).forEach(([i],k)=>x.sc[i]=(x.sc[i]||0)+([3,2][k]||1))});
    if(a==='next')go('r',x=>{if(x.n>=x.rounds){x.phase='over';return}x.n++;x.phase='q';x.ok={};M.pick(x)})}},
hot:{init(x){x.phase='w';x.i=0;x.a={};x.k={};x.order.forEach(i=>{x.a[i]=0;x.k[i]=0})},
  seat:x=>{const h=here(x);return h[x.i%h.length]},reader:x=>{const h=here(x);let r=h[(x.i+1+(x.r||0))%h.length];const s=M.seat(x);if(r===s)r=h[(x.i+1)%h.length];return KO.online(room,r)?r:(room.meta.host!==s?room.meta.host:h.find(i=>i!==s&&KO.online(room,i))||r)},
  paint(){const s=M.seat(st),r=M.reader(st),me=s===KO.uid,rd=r===KO.uid,ln=t('line',{a:st.a[s]||0,k:st.k[s]||0});KO.turnPing(me||rd);
    if(st.phase==='w')return `<div class="eyebrow top5">${esc(N.t('no',{n:Math.floor(st.i/Math.max(1,here().length))+1,r:st.rounds}))}</div><div class="o3w">${KK.face(nm(s))}</div><h2 class="tname">${esc(nm(s))}</h2><p class="o3n">${esc(me?t('seatB'):t('turn',{n:nm(s)}))}</p>${me||host()?`<div class="acts low5"><button class="main pri" type="button" data-a="heat">${esc(t('ready'))}</button>${endB()}</div>`:`<p class="o3n" style="margin-top:auto">${esc(KO.t('wait',{n:nm(s)}))}</p>`}`;
    return `<div class="eyebrow">${esc(me?t('seat'):t('turn',{n:nm(s)}))}</div><div class="o3t" id="o3t"></div><div class="qcard" style="--c1:#ff6a2c;--c2:#8a1c00"><small>${esc(rd?t('read'):t('reader',{n:nm(r)}))}</small><div class="qt">${esc(X.Q()[st.q]||'')}</div></div><p class="o3n">${esc(ln)}</p>${rd?`<div class="acts low5"><button class="main pri" type="button" data-a="yes">${esc(t('yes'))}</button><button class="glass one5" type="button" data-a="pass">${esc(t('pass'))}</button></div>`:''}`},
  after(){cancelAnimationFrame(raf);if(st.phase!=='q')return;const f=()=>{const e=$('o3t');if(!st||st.phase!=='q'||!e)return;const l=Math.max(0,st.end-KO.now());e.textContent=Math.ceil(l/1000);if(l<=0){if(host())go('q',M.nextSeat);return}raf=requestAnimationFrame(f)};f()},
  nextSeat(x){x.i++;x.r=0;x.phase=x.i>=here(x).length*x.rounds?'over':'w'},
  click(a){if(a==='heat')act(x=>{if(x.phase!=='w'||!(M.seat(x)===KO.uid||host()))return;x.phase='q';x.r=0;x.q=draw(x,X.Q().length);x.end=KO.now()+x.time*1000;x.seq++;return x});
    if(a==='yes'||a==='pass'){N.tone(a==='yes'?880:260,.1,.09,a==='yes'?'sine':'triangle');N.buzz(20);act(x=>{if(x.phase!=='q'||M.reader(x)!==KO.uid)return;const s=M.seat(x),k=a==='yes'?'a':'k';x[k][s]=(x[k][s]||0)+1;x.r=(x.r||0)+1;x.q=draw(x,X.Q().length);x.seq++;return x})}}}};
const M=GAMES[id];
const msg=m=>{const e=$('o3m');if(e){e.textContent=m;e.classList.add('bad')}};
function render(){if(st.phase==='over'){cancelAnimationFrame(raf);paintOver();return}
  const old=$('o3i');if(old)keep=old.value;const foc=old&&document.activeElement===old;const s2=st.phase+':'+st.n+':'+st.q+':'+(st.i||0);const fresh=s2!==sig;if(fresh)keep='';sig=s2;
  const c0=fresh?null:sec.querySelector('.qcard');sec.innerHTML=M.paint();if(c0){const c=sec.querySelector('.qcard');if(c)c.style.animation='none'}else if(st.phase!=='w')N.tone(660,.12,.07);
  const f=sec.querySelector('.o3f');if(f){const i=$('o3i');i.value=keep;f.onsubmit=e=>{e.preventDefault();if(i.value.trim())M.submit(i.value)};if(foc)i.focus()}
  view('on3');if(M.after)M.after()}
function paintOver(){const sc={},ids=here();ids.forEach(i=>sc[nm(i)]=id==='hot'?(st.a[i]||0)*2-(st.k[i]||0)*3:st.sc[i]||0);const l=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=l.filter(x=>x[1]===l[0][1]);
  if(recK!==st.seq){recK=st.seq;KK.record(id,{players:Object.keys(sc),winners:top.map(x=>x[0])});N.fanfare()}
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=id==='hot'?ids.slice().sort((a,b)=>sc[nm(b)]-sc[nm(a)]).map((i,k)=>`<li><span class="r">${k+1}</span><span class="nm">${esc(nm(i))}</span><b style="font-size:15px">${st.a[i]||0} ✓ · ${st.k[i]||0} ✕</b></li>`).join(''):N.board(sc,' ★');
  $('toSetup').textContent=KO.t('lobby');document.querySelector('#over .row2').classList.toggle('hide',!host());wO.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});view('over')}
};
