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
    onDisc(p,v){disc.push([p,v])},offset:()=>0,onConn(cb){cb(true)}}}
const loadJs=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('net'));document.head.appendChild(s)});
async function fbDB(){const V='10.12.2';
  if(!window.firebase||!firebase.database){await loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-app-compat.js`);await loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-database-compat.js`)}
  const app=firebase.apps.length?firebase.app():firebase.initializeApp(CFG),db=firebase.database(app);let off=0;db.ref('.info/serverTimeOffset').on('value',s=>{off=s.val()||0});
  return {watch(p,cb){const r=db.ref(p),h=s=>cb(s.val());r.on('value',h);return()=>r.off('value',h)},
    get:async p=>(await db.ref(p).get()).val(),
    set:(p,v)=>db.ref(p).set(v),update:(p,o)=>db.ref(p).update(o),
    tx:async(p,fn)=>{let aborted=false;const r=await db.ref(p).transaction(c=>{if(c===null)return null;const nv=fn(c);if(nv===undefined){aborted=true;return}aborted=false;return nv});return {committed:r.committed&&!aborted,v:r.snapshot.val()}},
    onDisc(p,v){db.ref(p).onDisconnect().set(v)},offset:()=>off,onConn(cb){db.ref('.info/connected').on('value',s=>cb(!!s.val()))}}}
let dbP=null,D=null;
KO.db=()=>dbP||(dbP=(KO.mock?Promise.resolve(mockDB()):fbDB()).then(d=>(D=d)).catch(e=>{dbP=null;throw e}));
KO.now=()=>Date.now()+(D?D.offset():0);
const R=c=>'rooms/'+c;

/* ---------- rooms ---------- */
KO.create=async()=>{const d=await KO.db(),me=KO.me();let code='';
  for(let k=0;k<8;k++){code=rnd(4,ALPH);if(!(await d.get(R(code)+'/meta')))break}
  await d.set(R(code),{meta:{host:KO.uid,created:KO.now(),status:'lobby',game:''},players:{[KO.uid]:{name:me.name,av:me.av,on:true,j:KO.now()}}});
  await KO.presence(code);return code};
KO.join=async code=>{const d=await KO.db(),meta=await d.get(R(code)+'/meta');if(!meta)throw new Error('notfound');
  const me=KO.me(),old=await d.get(R(code)+'/players/'+KO.uid);
  await d.update(R(code)+'/players/'+KO.uid,{name:me.name,av:me.av,on:true,j:old&&old.j||KO.now()});await KO.presence(code);return meta};
let presDone={};
KO.presence=async code=>{if(presDone[code])return;presDone[code]=1;const d=await KO.db(),p=R(code)+'/players/'+KO.uid+'/on';d.onDisc(p,false);d.onConn(c=>{if(c){d.set(p,true);d.onDisc(p,false)}})};
KO.leave=async code=>{const d=await KO.db();const room=await d.get(R(code));if(!room)return;
  const others=KO.players(room).filter(p=>p.id!==KO.uid);
  if(!others.length){await d.set(R(code),null);return}
  await d.set(R(code)+'/players/'+KO.uid,null);
  if(room.meta&&room.meta.host===KO.uid){const nh=others.find(p=>p.on)||others[0];await d.set(R(code)+'/meta/host',nh.id)}};
KO.watch=async(code,cb)=>{const d=await KO.db();return d.watch(R(code),cb)};
KO.players=room=>Object.entries((room&&room.players)||{}).map(([id,p])=>Object.assign({id},p)).sort((a,b)=>(a.j||0)-(b.j||0));
KO.name=(room,id)=>{const p=room&&room.players&&room.players[id];return p?p.name:'?'};
KO.isHost=room=>!!(room&&room.meta&&room.meta.host===KO.uid);
KO.setMeta=async(code,o)=>{const d=await KO.db();await d.update(R(code)+'/meta',o)};
KO.setSt=async(code,st)=>{const d=await KO.db();await d.set(R(code)+'/st',st)};
/* run a guarded change on the shared game state; fn returns the new state or undefined to cancel */
KO.act=async(code,fn)=>{const d=await KO.db();return d.tx(R(code)+'/st',fn)};
/* if the host has been offline for a while, the earliest online player takes over */
let ahT=null;KO.autoHost=(code,room)=>{clearTimeout(ahT);if(!room||!room.meta)return;const ps=KO.players(room),h=room.players&&room.players[room.meta.host];
  if(h&&h.on)return;const first=ps.find(p=>p.on);if(!first||first.id!==KO.uid)return;
  ahT=setTimeout(async()=>{const d=await KO.db();d.tx(R(code)+'/meta',m=>{const hp=room.players[m.host];if(hp&&hp.on)return;m.host=KO.uid;return m})},h?6000:500)};

/* ---------- shared online UI ---------- */
const L=KK.lang();
const TT={de:{you:'Du bist dran!',wait:'Warte auf {n} …',host:'Host',off:'offline',skip:'⏭ {n} überspringen',lobby:'Zur Lobby',hostOnly:'Nur der Host kann das',online:'Online',gone:'Diese Lobby gibt es nicht mehr.'},
  tr:{you:'Sıra sende!',wait:'{n} bekleniyor …',host:'Host',off:'çevrimdışı',skip:'⏭ {n} atla',lobby:'Lobiye dön',hostOnly:'Bunu sadece host yapabilir',online:'Online',gone:'Bu lobi artık yok.'},
  en:{you:'Your turn!',wait:'Waiting for {n} …',host:'Host',off:'offline',skip:'⏭ Skip {n}',lobby:'To the lobby',hostOnly:'Only the host can do that',online:'Online',gone:'This lobby no longer exists.'}};
KO.t=(k,o)=>{let s=(TT[L]||TT.de)[k]||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
if(KO.code){document.documentElement.classList.add('ko');const st=document.createElement('style');st.textContent=`html.ko .kp-row,html.ko .kp-ohint,html.ko #addF,html.ko .chip .x,html.ko .kp-drag-hint{display:none!important}
.kowait{min-height:22px;margin:12px auto 0;text-align:center;font-weight:800;font-size:15px;color:var(--mut,#aaa)}.kowait:empty{display:none}
.kowait.me{color:#c6ff3d;text-shadow:0 0 16px rgba(198,255,61,.5)}
html.ko button:disabled{opacity:.42;filter:saturate(.5)}
.koskip{display:block;margin:12px auto 0;min-height:42px;padding:0 18px;border-radius:999px;font-weight:800;font-size:14px;color:#fff;background:rgba(255,45,85,.22);border:1px solid rgba(255,45,85,.55)}
.chipsb span.koff,.lv span.koff{opacity:.45}.chipsb span.koff::after,.lv span.koff::after{content:" · offline";font-size:11px}`;document.head.appendChild(st)}
let lastTurn=null;
KO.turnPing=isMe=>{if(isMe&&lastTurn!==true){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}}lastTurn=isMe};
KO.badge=(code,room)=>{let b=document.getElementById('koBadge');if(!b){b=document.createElement('div');b.id='koBadge';document.body.appendChild(b);
    const st=document.createElement('style');st.textContent='#koBadge{position:fixed;right:12px;top:calc(env(safe-area-inset-top) + 16px);z-index:40;display:flex;align-items:center;gap:6px;padding:6px 12px 6px 8px;border-radius:999px;font:800 12px/1 Inter,system-ui,sans-serif;color:#fff;background:rgba(20,14,34,.8);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);pointer-events:none}#koBadge i{width:8px;height:8px;border-radius:50%;background:#00e08a;box-shadow:0 0 8px #00e08a}body:has(#play:not(.hide)) #koBadge,body:has(.pk-ov) #koBadge{display:none}#koBadge.off i{background:#ff2d55;box-shadow:0 0 8px #ff2d55}';document.head.appendChild(st)}
  const ps=KO.players(room),on=ps.filter(p=>p.on).length;b.innerHTML=`<i></i>${code} · ${on}/${ps.length}`};
})();
