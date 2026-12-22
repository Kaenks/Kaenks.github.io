/* Känks online: lobby rooms shared over Firebase Realtime Database.
   A mock backend (localStorage + BroadcastChannel, one "phone" per tab) is used with ?mock=1 for testing. */
(()=>{
const KO=window.KO={};
const qs=new URLSearchParams(location.search);
const CFG=window.KK_FB;
const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
if(qs.get('mock')==='1')ss('kk_mock','1');
KO.mock=ss('kk_mock')==='1';
KO.ok=()=>KO.mock||!!(CFG&&CFG.databaseURL);
const ALPH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rnd=(n,a)=>{a=a||'abcdefghijkmnpqrstuvwxyz23456789';const r=crypto.getRandomValues(new Uint32Array(n));let s='';for(const x of r)s+=a[x%a.length];return s};
KO.uid=(()=>{const k='kk_uid';if(KO.mock){let u=ss(k);if(!u){u=rnd(12);ss(k,u)}return u}let u=KK.get(k,'');if(!u){u=rnd(16);KK.set(k,u)}return u})();
KO.clean=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/[O0]/g,'').slice(0,4);
KO.code=(()=>{const c=KO.clean(qs.get('room'));return c.length===4?c:null})();
KO.me=()=>{const p=(KO.mock&&JSON.parse(ss('kk_mprof')||'null'))||KK.profile()||{};return {name:String(p.name||'').trim().slice(0,20),av:p.av||'imp'}};
KO.saveMe=(name,av)=>{const p=Object.assign({},KK.profile()||{},{name,av});if(KO.mock)ss('kk_mprof',JSON.stringify(p));else KK.setProfile(p)};
KO.url=(page,code)=>{const u=new URL(page,location.href);u.search='';u.searchParams.set('room',code);if(KO.mock)u.searchParams.set('mock','1');return u.href};
KO.shareUrl=code=>{const u=new URL('lobby.html',location.href);u.search='?room='+code;return u.href};

/* ---------- backends ---------- */
const getAt=(o,p)=>p.split('/').filter(Boolean).reduce((a,k)=>a==null?null:(a[k]===undefined?null:a[k]),o);
const setAt=(o,p,v)=>{const ks=p.split('/').filter(Boolean);let c=o;for(let i=0;i<ks.length-1;i++){if(typeof c[ks[i]]!=='object'||c[ks[i]]===null)c[ks[i]]={};c=c[ks[i]]}if(v==null)delete c[ks[ks.length-1]];else c[ks[ks.length-1]]=v};
const clone=v=>v==null?null:JSON.parse(JSON.stringify(v));
function mockDB(){const K='kk_mockdb',bc='BroadcastChannel' in window?new BroadcastChannel('kkmock'):null;
  const load=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(e){return {}}};
  const ws=new Set();
  const fire=()=>{const d=load();ws.forEach(w=>{const v=getAt(d,w.p),s=JSON.stringify(v);if(s!==w.s){w.s=s;try{w.cb(clone(v))}catch(e){console.error(e)}}})};
  const commit=d=>{localStorage.setItem(K,JSON.stringify(d));bc&&bc.postMessage(1);setTimeout(fire,0)};
  if(bc)bc.onmessage=fire;addEventListener('storage',e=>{if(e.key===K)fire()});
  const disc=[];addEventListener('pagehide',()=>{if(!disc.length)return;const d=load();disc.forEach(([p,v])=>setAt(d,p,v));localStorage.setItem(K,JSON.stringify(d));bc&&bc.postMessage(1)});
  return {watch(p,cb){const w={p,cb,s:undefined};ws.add(w);setTimeout(fire,0);return()=>ws.delete(w)},
    get:async p=>clone(getAt(load(),p)),
    set:async(p,v)=>{const d=load();setAt(d,p,clone(v));commit(d)},
    update:async(p,o)=>{const d=load();for(const k in o)setAt(d,p+'/'+k,clone(o[k]));commit(d)},
    tx:async(p,fn)=>{const d=load(),cur=getAt(d,p);if(cur==null)return {committed:false,v:null};const nv=fn(clone(cur));if(nv===undefined)return {committed:false,v:clone(cur)};setAt(d,p,clone(nv));commit(d);return {committed:true,v:clone(nv)}},
    onDisc(p,v){disc.push([p,v])},offset:()=>0,onConn(cb){cb(true)},
    inc:async(p,n)=>{const d=load();setAt(d,p,(+getAt(d,p)||0)+(n||1));commit(d)},
    old:async(path,child,before,n)=>{const o=getAt(load(),path)||{};return Object.keys(o).filter(k=>(getAt(o[k],child)||0)<=before).slice(0,n)}}}
const loadJs=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('net'));document.head.appendChild(s)});
async function fbDB(){const V='10.12.2';
  if(!window.firebase||!firebase.database){await loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-app-compat.js`);await Promise.all([loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-database-compat.js`),loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-auth-compat.js`).catch(()=>{})])}
  const app=firebase.apps.length?firebase.app():firebase.initializeApp(CFG);
  /* invisible sign-in: every phone gets its own protected id (falls back to the local id if Anonymous Auth is off) */
  if(firebase.auth){try{const au=firebase.auth(app);const u=await new Promise(res=>{const un=au.onAuthStateChanged(x=>{un();res(x)})})||(await Promise.race([au.signInAnonymously(),new Promise((_,r)=>setTimeout(()=>r(new Error('authTO')),6000))])).user;
    if(u&&u.uid){KO.uid=u.uid;KO.authed=true}}catch(e){console.warn('anon auth off',e&&e.code)}}
  const db=firebase.database(app);let off=0;db.ref('.info/serverTimeOffset').on('value',s=>{off=s.val()||0});
  return {watch(p,cb){const r=db.ref(p),h=s=>cb(s.val());r.on('value',h);return()=>r.off('value',h)},
    get:async p=>(await db.ref(p).get()).val(),
    set:(p,v)=>db.ref(p).set(v),update:(p,o)=>db.ref(p).update(o),
    tx:async(p,fn)=>{let aborted=false;const r=await db.ref(p).transaction(c=>{if(c===null)return null;const nv=fn(c);if(nv===undefined){aborted=true;return}aborted=false;return nv});return {committed:r.committed&&!aborted,v:r.snapshot.val()}},
    onDisc(p,v){db.ref(p).onDisconnect().set(v)},offset:()=>off,onConn(cb){db.ref('.info/connected').on('value',s=>cb(!!s.val()))},
    inc:async(p,n)=>{try{await db.ref(p).transaction(c=>(+c||0)+(n||1))}catch(e){}},
    old:async(path,child,before,n)=>{try{const s=await db.ref(path).orderByChild(child).endAt(before).limitToFirst(n).get();return Object.keys(s.val()||{})}catch(e){return []}}}}
let dbP=null,D=null;
KO.db=()=>dbP||(dbP=(KO.mock?Promise.resolve(mockDB()):fbDB()).then(d=>(D=d)).catch(e=>{dbP=null;throw e}));
KO.now=()=>Date.now()+(D?D.offset():0);
const R=c=>'rooms/'+c;

/* ---------- rooms ---------- */
KO.create=async()=>{const d=await KO.db(),me=KO.me();let code='';
  for(let k=0;k<8;k++){code=rnd(4,ALPH);if(!(await d.get(R(code)+'/meta')))break}
  await d.set(R(code),{meta:{host:KO.uid,created:KO.now(),status:'lobby',game:''},players:{[KO.uid]:{name:me.name,av:me.av,on:true,j:KO.now()}}});
  await KO.presence(code);KO.cleanup();try{d.inc('an/l/'+KK.day(),1)}catch(e){}return code};
/* remove lobbies older than a day so the database stays small */
KO.cleanup=async()=>{try{const d=await KO.db();const ks=await d.old('rooms','meta/created',KO.now()-864e5,25);for(const k of ks)await d.set(R(k),null).catch(()=>{})}catch(e){}};
KO.join=async code=>{const d=await KO.db(),meta=await d.get(R(code)+'/meta');if(!meta)throw new Error('notfound');if(await d.get(R(code)+'/ban/'+KO.uid))throw new Error('banned');
  const me=KO.me(),old=await d.get(R(code)+'/players/'+KO.uid);
  await d.update(R(code)+'/players/'+KO.uid,{name:me.name,av:me.av,on:true,j:old&&old.j||KO.now()});await KO.presence(code);return meta};
let presDone={};
KO.presence=async code=>{if(presDone[code])return;presDone[code]=1;const d=await KO.db(),p=R(code)+'/players/'+KO.uid+'/on';d.onDisc(p,false);d.onConn(c=>{if(c){d.set(p,true);d.onDisc(p,false)}})};
KO.leave=async code=>{const d=await KO.db();const room=await d.get(R(code));if(!room)return;
  const others=KO.players(room).filter(p=>p.id!==KO.uid);
  if(!others.length){try{await d.set(R(code),null);return}catch(e){}}
  /* hand over the host first – after leaving, the database rules no longer let this phone change the lobby */
  if(room.meta&&room.meta.host===KO.uid){const nh=others.find(p=>p.on)||others[0];await d.set(R(code)+'/meta/host',nh.id)}
  await d.set(R(code)+'/players/'+KO.uid,null)};
/* texts from other phones never reach the page as code, whatever someone puts into the database */
const safe=v=>{if(typeof v==='string')return v.replace(/</g,'‹');if(Array.isArray(v))return v.map(safe);if(v&&typeof v==='object'){const o={};for(const k in v)if(!/[<>"'&]/.test(k))o[k]=safe(v[k]);return o}return v};
KO.watch=async(code,cb)=>{const d=await KO.db();return d.watch(R(code),v=>{v=safe(v);keepUsed(v);cb(v)})};
/* cards already seen online: the host phone remembers them, so the next round and the next evening start with fresh ones */
let uK='';const keepUsed=r=>{const s=r&&r.st;if(!s||!s.used||!s.g||!KO.isHost(r))return;const j=JSON.stringify(s.used);if(j===uK)return;uK=j;KK.set('kk_onu_'+s.g,j)};
KO.used=(g,d)=>{const u=KK.json('kk_onu_'+g,d);return u&&typeof u==='object'&&Array.isArray(u)===Array.isArray(d)?u:d};
KO.players=room=>Object.entries((room&&room.players)||{}).map(([id,p])=>Object.assign({id},p)).sort((a,b)=>(a.j||0)-(b.j||0));
KO.name=(room,id)=>{const p=room&&room.players&&room.players[id];return p?p.name:'?'};
/* ---------- 5.8: stay in the game ---------- */
/* after changing pages the server can mark the old connection as "gone" late – then this phone would look offline although it is here */
let hT=0;KO.heal=(code,room)=>{const me=room&&room.players&&room.players[KO.uid];if(!me||me.on!==false||Date.now()-hT<1500)return;hT=Date.now();
  KO.db().then(d=>{const p=R(code)+'/players/'+KO.uid+'/on';d.onDisc(p,false);return d.set(p,true)}).catch(()=>{})};
/* remember the lobby for two hours, so the app can offer the way back */
KO.remember=c=>KK.set('kk_lastroom',JSON.stringify({c,at:Date.now()}));KO.forget=()=>KK.set('kk_lastroom','null');
KO.last=()=>{const l=KK.json('kk_lastroom',null);return l&&l.c&&Date.now()-l.at<72e5?l.c:''};
/* is that lobby still there and am I still in it? */
KO.lastOk=async()=>{const c=KO.last();if(!c)return '';try{const d=await KO.db(),m=await d.get(R(c)+'/meta');if(!m||await d.get(R(c)+'/ban/'+KO.uid)){KO.forget();return ''}return c}catch(e){return ''}};
/* connection gone for a moment: say so, reconnect by itself, say when it is back */
let wOn=false,wT=null,wEl=null,wWas=false;
KO.watchNet=()=>{if(wOn)return;wOn=true;const X={de:['Verbindung weg – wir verbinden neu …','Wieder verbunden ✓'],tr:['Bağlantı koptu – yeniden bağlanıyoruz …','Yeniden bağlandı ✓'],en:['Connection lost – reconnecting …','Back online ✓']}[KK.lang()]||['…','✓'];
  const show=(t,ok)=>{if(!wEl){wEl=document.createElement('div');wEl.setAttribute('role','status');wEl.style.cssText='position:fixed;left:50%;translate:-50% 0;bottom:calc(env(safe-area-inset-bottom) + 96px);z-index:9600;padding:12px 18px;border-radius:999px;background:rgba(44,44,46,.96);color:#fff;font:600 15px -apple-system,Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.5);white-space:nowrap;pointer-events:none';document.body.appendChild(wEl)}wEl.textContent=t;wEl.style.color=ok?'#30d158':'#fff';wEl.style.display=''};
  KO.db().then(d=>d.onConn(c=>{const b=document.getElementById('koBadge');if(b)b.classList.toggle('off',!c);clearTimeout(wT);if(c){if(wEl&&wEl.style.display!=='none'){show(X[1],true);wT=setTimeout(()=>{wEl.style.display='none'},1800)}wWas=true}else if(wWas)wT=setTimeout(()=>show(X[0]),2500)})).catch(()=>{})};
/* every online game, also for "next game" on the end screen */
KO.PAGES={take:'take.html',slf:'slf.html',tod:'tod.html',chain:'chain.html',imp:'impostor.html',rather:'rather.html',lie:'lie.html',wave:'wave.html',pan:'mime-on.html',never:'never.html',guess:'guess.html',emoji:'emoji.html',hot:'hot.html',draw:'draw.html',wolf:'wolf.html',bomb:'bomb.html'};
KO.next=async g=>{if(!KO.code||!KO.PAGES[g])return;await KO.setMeta(KO.code,{game:g,status:'play',cfg:null});await KO.setSt(KO.code,null);location.href=KO.url(KO.PAGES[g],KO.code)};
/* ---------- block, kick, report ---------- */
KO.blocked=()=>{try{const b=JSON.parse(KK.get('kk_block','{}'));return b&&typeof b==='object'?b:{}}catch(e){return {}}};
KO.isBlocked=id=>!!KO.blocked()[id];
KO.block=(id,name)=>{const b=KO.blocked();b[id]=String(name||'?').slice(0,24);KK.set('kk_block',JSON.stringify(b))};
KO.unblock=id=>{const b=KO.blocked();delete b[id];KK.set('kk_block',JSON.stringify(b))};
/* only the host can remove someone; a removed player cannot come back into this lobby */
KO.kick=async(code,id)=>{const d=await KO.db();await d.set(R(code)+'/ban/'+id,true);await d.set(R(code)+'/players/'+id,null)};
KO.report=async(code,id,name,why)=>{const d=await KO.db();await d.set('reports/'+KO.uid+'/'+id,{n:String(name||'?').slice(0,24),w:why,r:code||'',at:KO.now(),by:KO.me().name||'?'})};
KO.isHost=room=>!!(room&&room.meta&&room.meta.host===KO.uid);
KO.setMeta=async(code,o)=>{const d=await KO.db();await d.update(R(code)+'/meta',o)};
KO.setSt=async(code,st)=>{const d=await KO.db();await d.set(R(code)+'/st',st)};
/* run a guarded change on the shared game state; fn returns the new state or undefined to cancel */
KO.act=async(code,fn)=>{const d=await KO.db();return d.tx(R(code)+'/st',fn)};
/* if the host has been offline for a while, the earliest online player takes over */
let ahT=null;KO.autoHost=(code,room)=>{clearTimeout(ahT);if(!room||!room.meta)return;const ps=KO.players(room),h=room.players&&room.players[room.meta.host];
  if(h&&h.on)return;const first=ps.find(p=>p.on);if(!first||first.id!==KO.uid)return;
  ahT=setTimeout(async()=>{const d=await KO.db();d.tx(R(code)+'/meta',m=>{const hp=room.players[m.host];if(hp&&hp.on)return;m.host=KO.uid;return m})},h?6000:500)};

/* standard wiring for an online game page: join, watch, leave to lobby when the host ends the game */
KO.boot=(gid,sync)=>{const C=KO.code;KO.remember(C);KO.watchNet();const lobby=()=>{location.href=KO.url('lobby.html',C)};
  KO.join(C).then(()=>KO.watch(C,r=>{if(!r||!r.meta){lobby();return}if(r.meta.status!=='play'||r.meta.game!==gid){lobby();return}
    if(!(r.players&&r.players[KO.uid])){KO.join(C).catch(lobby);return}KO.room=r;KO.heal(C,r);KO.autoHost(C,r);KO.badge(C,r);document.documentElement.classList.toggle('kohost',KO.isHost(r));KO.reactions(C,r);KO.penSync(C,r);sync(r)})).catch(lobby);return lobby};
KO.online=(room,id)=>!!(room&&room.players&&room.players[id]&&room.players[id].on);
KO.mk=(tag,cls,ref,where)=>{const e=document.createElement(tag);e.className=cls;if(ref)ref[where||'after'](e);return e};
/* ---------- shared online UI ---------- */
const L=KK.lang();
const TT={de:{you:'Du bist dran!',wait:'Warte auf {n} …',host:'Host',off:'offline',skip:'⏭ {n} überspringen',lobby:'Zur Lobby',hostOnly:'Nur der Host kann das',online:'Online',gone:'Diese Lobby gibt es nicht mehr.',youS:'Du'},
  tr:{you:'Sıra sende!',wait:'{n} bekleniyor …',host:'Host',off:'çevrimdışı',skip:'⏭ {n} atla',lobby:'Lobiye dön',hostOnly:'Bunu sadece host yapabilir',online:'Online',gone:'Bu lobi artık yok.',youS:'Sen'},
  en:{you:'Your turn!',wait:'Waiting for {n} …',host:'Host',off:'offline',skip:'⏭ Skip {n}',lobby:'To the lobby',hostOnly:'Only the host can do that',online:'Online',gone:'This lobby no longer exists.',youS:'You'}};
KO.t=(k,o)=>{let s=(TT[L]||TT.de)[k]||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
if(KO.code){document.documentElement.classList.add('ko');const st=document.createElement('style');st.textContent=`html.ko .kp-row,html.ko .kp-ohint,html.ko #addF,html.ko .chip .x,html.ko .kp-drag-hint{display:none!important}
.kowait{min-height:22px;margin:12px auto 0;text-align:center;font-weight:800;font-size:15px;color:var(--mut,#aaa)}.kowait:empty{display:none}
.kowait.me{color:#c6ff3d;text-shadow:0 0 16px rgba(198,255,61,.5)}
html.ko [data-adult]{display:none!important}
html.ko button:disabled{opacity:.42;filter:saturate(.5)}

.koskip{display:block;margin:12px auto 0;min-height:42px;padding:0 18px;border-radius:999px;font-weight:800;font-size:14px;color:#fff;background:rgba(255,45,85,.22);border:1px solid rgba(255,45,85,.55)}
.chipsb span.koff,.lv span.koff{opacity:.45}.chipsb span.koff::after,.lv span.koff::after{content:" · offline";font-size:11px}`;document.head.appendChild(st)}
/* ---------- emoji reactions flying over every phone ---------- */
const RX=['😂','🔥','😱','👏','😈','💀','❤️','🤯'];let rxSeen=null,rxCode=null,rxLast=0;
KO.reactions=(code,room)=>{rxCode=code;
  if(!document.getElementById('koRx')){const st=document.createElement('style');st.textContent=`#koRx{position:fixed;right:12px;top:calc(env(safe-area-inset-top) + 50px);z-index:45;display:flex;flex-direction:row-reverse;align-items:center;gap:6px;pointer-events:none}
#koRx>button{pointer-events:auto;width:42px;height:42px;min-height:42px;padding:0;border-radius:50%;font-size:21px;display:grid;place-items:center;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 8px 22px rgba(0,0,0,.4);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
#koRx .rxs{pointer-events:auto;display:flex;gap:2px;padding:4px;border-radius:999px;background:rgba(24,16,38,.88);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 10px 26px rgba(0,0,0,.45);transform-origin:right center;animation:rxIn .22s cubic-bezier(.2,.9,.3,1.3)}
#koRx .rxs.hide{display:none}#koRx .rxs button{width:38px;height:38px;min-height:38px;padding:0;border-radius:50%;font-size:23px;background:none;border:0}#koRx .rxs button:active{transform:scale(1.3)}
@keyframes rxIn{from{opacity:0;transform:scale(.6)}}
.rxF{position:fixed;bottom:80px;z-index:46;pointer-events:none;display:grid;justify-items:center;animation:rxUp 2.6s cubic-bezier(.2,.6,.4,1) forwards}
.rxF b{font-size:46px;line-height:1;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))}.rxF small{margin-top:2px;padding:2px 8px;border-radius:999px;font:800 11px Inter,system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.45)}
@keyframes rxUp{0%{opacity:0;transform:translateY(20px) scale(.5)}12%{opacity:1;transform:translateY(0) scale(1.15)}80%{opacity:1}100%{opacity:0;transform:translateY(-62vh) scale(.95) rotate(var(--r))}}
body:has(.pk-ov) #koRx{display:none}body:has(#play:not(.hide)) #koRx{top:46%}`;document.head.appendChild(st);
    const w=document.createElement('div');w.id='koRx';w.innerHTML=`<button type="button" aria-label="Reaction">😀</button><div class="rxs hide">${RX.map(e=>`<button type="button" data-e="${e}">${e}</button>`).join('')}</div>`;document.body.appendChild(w);
    const bar=w.querySelector('.rxs');w.firstChild.onclick=()=>bar.classList.toggle('hide');
    bar.onclick=async e=>{const b=e.target.closest('[data-e]');if(!b)return;const now=Date.now();if(now-rxLast<700)return;rxLast=now;bar.classList.add('hide');
      fly(b.dataset.e,KO.t('youS'));const d=await KO.db();d.set(R(rxCode)+'/rx/'+KO.uid,{e:b.dataset.e,at:KO.now(),n:KO.me().name||'?'}).catch(()=>{})}}
  const rx=(room&&room.rx)||{};
  if(rxSeen===null){rxSeen={};for(const k in rx)rxSeen[k]=rx[k].at;return}
  for(const k in rx){const r=rx[k];if(!r||k===KO.uid||rxSeen[k]===r.at||KO.isBlocked(k))continue;rxSeen[k]=r.at;if(KO.now()-r.at<8000)fly(r.e,r.n)}};
function fly(e,n){if(!RX.includes(e))return;const f=document.createElement('div');f.className='rxF';f.style.left=(12+Math.random()*68)+'vw';f.style.setProperty('--r',((Math.random()-.5)*40).toFixed(0)+'deg');
  f.innerHTML=`<b>${e}</b><small>${String(n||'').replace(/[<>&"']/g,'')}</small>`;document.body.appendChild(f);setTimeout(()=>f.remove(),2700);if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(15)}catch(x){}}
/* ---------- shared penalty wheel: everyone watches, only the chosen player spins ---------- */
let penId=null,penO=null,penRoom=null,penCode=null;
const penPath=()=>'rooms/'+penCode+'/meta/pen';
KO.penSync=(code,room)=>{penCode=code;penRoom=room;
  if(KK.penaltyFor&&!KK._penOnline){KK._penOnline=1;KK.penaltyFor=losers=>KO.penStart(losers)}
  const p=room&&room.meta&&room.meta.pen;
  if(!p){if(penO){penO.remove();penO=null}document.querySelectorAll('.pk-ov.pk-shared').forEach(x=>x.remove());penId=null;return}
  if(p.id!==penId){penId=p.id;if(penO){penO.remove();penO=null}openPen(p);return}
  if(penO&&penO.sync)penO.sync({tier:p.tier,idxs:p.idxs,target:p.wt,sid:p.sid})};
KO.penStart=async losers=>{const room=penRoom;if(!room)return;const ps=KO.players(room);let pool=(losers||[]).map(n=>{const f=ps.find(p=>p.name===n);return f&&f.id}).filter(Boolean);
  if(!pool.length)pool=ps.filter(p=>p.on).map(p=>p.id);const tier=KK.penTier?KK.penTier():'f';
  const d=await KO.db();await d.set(penPath(),{id:KO.now(),by:KO.uid,pool,target:Math.floor(Math.random()*pool.length),tier,idxs:KK.penPick?KK.penPick(tier):[]})};
async function openPen(p){const myId=p.id,room=penRoom,names=p.pool.map(id=>KO.name(room,id));
  if(p.pool.length>1&&KK.pick){await KK.pick(names,{mode:'roulette',target:p.target,auto:true,pen:true});document.querySelectorAll('.pk-ov').forEach(x=>{if(!x.classList.contains('pn-ov'))x.classList.add('pk-shared')})}
  if(penId!==myId||!KK.penalty)return;const cur=(penRoom&&penRoom.meta&&penRoom.meta.pen)||p;if(!cur||cur.id!==myId)return;
  const who=cur.pool[cur.target],mine=who===KO.uid;
  const upd=async fn=>{const d=await KO.db();d.tx(penPath(),x=>{if(!x||x.id!==myId)return;return fn(x)})};
  penO=KK.penalty({who:names[cur.target],sync:{tier:cur.tier,idxs:cur.idxs,target:cur.wt,sid:cur.sid,ctrl:mine,
    onTier:(tr,ix)=>upd(x=>{if(x.wt!=null)return;x.tier=tr;x.idxs=ix;return x}),
    onSpin:i=>upd(x=>{if(x.wt!=null)return;x.wt=i;x.sid=KO.now();return x}),
    onDone:async()=>{const d=await KO.db();d.set(penPath(),null)}}});
  if(penO){penO.classList.add('pk-shared');const xb=penO.querySelector('.pk-x');if(xb&&mine)xb.style.display='none';if(xb&&!mine)xb.addEventListener('click',()=>{penO=null})}}
let lastTurn=null;
KO.turnPing=isMe=>{if(isMe&&lastTurn!==true){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}}lastTurn=isMe};
KO.badge=(code,room)=>{let b=document.getElementById('koBadge');if(!b){b=document.createElement('div');b.id='koBadge';document.body.appendChild(b);
    const st=document.createElement('style');st.textContent='#koBadge{position:fixed;right:12px;top:calc(env(safe-area-inset-top) + 16px);z-index:40;display:flex;align-items:center;gap:6px;padding:6px 12px 6px 8px;border-radius:999px;font:800 12px/1 Inter,system-ui,sans-serif;color:#fff;background:rgba(20,14,34,.8);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);pointer-events:none}#koBadge i{width:8px;height:8px;border-radius:50%;background:#00e08a;box-shadow:0 0 8px #00e08a}body:has(.pk-ov) #koBadge{display:none}body:has(#play:not(.hide)) #koBadge{display:none}#koBadge.off i{background:#ff2d55;box-shadow:0 0 8px #ff2d55}';document.head.appendChild(st)}
  const ps=KO.players(room),on=ps.filter(p=>p.on).length;b.innerHTML=`<i></i>${code} · ${on}/${ps.length}`};
})();
