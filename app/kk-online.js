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
KO.me=()=>{const p=(KO.mock&&JSON.parse(ss('kk_mprof')||'null'))||KK.profile()||{};return {name:KK.cleanName(p.name),av:p.av||''}};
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
    onDisc(p,v){disc.push([p,v])},offDisc(p){for(let i=disc.length;i--;)if(disc[i][0]===p)disc.splice(i,1)},offset:()=>0,onConn(cb){cb(true)},
    inc:async(p,n)=>{const d=load();setAt(d,p,(+getAt(d,p)||0)+(n||1));commit(d)},
    find:async(path,child,q,n)=>Object.entries(getAt(load(),path)||{}).filter(([,v])=>v&&typeof v[child]==='string'&&v[child].startsWith(q)).slice(0,n).map(([id,v])=>Object.assign({id},clone(v))),
    old:async(path,child,before,n)=>{const o=getAt(load(),path)||{};return Object.keys(o).filter(k=>((child?getAt(o[k],child):o[k])||0)<=before).slice(0,n)}}}
const loadJs=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.async=false;/* loaded side by side, run in order */s.src=/^https?:/.test(src)?src:src+'?v='+KK.VERSION;s.onload=res;s.onerror=()=>rej(new Error('net'));document.head.appendChild(s)});
async function fbDB(){const V='10.12.2';
  if(!window.firebase||!firebase.database){await Promise.all([loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-app-compat.js`),loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-database-compat.js`),loadJs(`https://www.gstatic.com/firebasejs/${V}/firebase-auth-compat.js`).catch(()=>{})])}
  const app=firebase.apps.length?firebase.app():firebase.initializeApp(CFG);
  /* invisible sign-in: every phone gets its own protected id (falls back to the local id if Anonymous Auth is off) */
  if(firebase.auth){try{const au=firebase.auth(app);const u=await new Promise(res=>{const un=au.onAuthStateChanged(x=>{un();res(x)})})||(await Promise.race([au.signInAnonymously(),new Promise((_,r)=>setTimeout(()=>r(new Error('authTO')),6000))])).user;
    if(u&&u.uid){KO.uid=u.uid;KO.authed=true}}catch(e){console.warn('anon auth off',e&&e.code)}}
  const db=firebase.database(app);let off=0;db.ref('.info/serverTimeOffset').on('value',s=>{off=s.val()||0});
  return {watch(p,cb){const r=db.ref(p),h=s=>cb(s.val());r.on('value',h);return()=>r.off('value',h)},
    get:async p=>(await db.ref(p).get()).val(),
    set:(p,v)=>db.ref(p).set(v),update:(p,o)=>db.ref(p).update(o),
    tx:async(p,fn)=>{let aborted=false;const r=await db.ref(p).transaction(c=>{if(c===null)return null;const nv=fn(c);if(nv===undefined){aborted=true;return}aborted=false;return nv});return {committed:r.committed&&!aborted,v:r.snapshot.val()}},
    onDisc(p,v){db.ref(p).onDisconnect().set(v)},offDisc(p){db.ref(p).onDisconnect().cancel().catch(()=>{})},offset:()=>off,onConn(cb){db.ref('.info/connected').on('value',s=>cb(!!s.val()))},
    inc:async(p,n)=>{try{await db.ref(p).transaction(c=>(+c||0)+(n||1))}catch(e){}},
    find:async(path,child,q,n)=>{const s=await db.ref(path).orderByChild(child).startAt(q).endAt(q+'\uf8ff').limitToFirst(n).get(),r=[];s.forEach(c=>{r.push(Object.assign({},c.val(),{id:c.key}))});return r},
    old:async(path,child,before,n)=>{try{const s=await (child?db.ref(path).orderByChild(child):db.ref(path).orderByValue()).endAt(before).limitToFirst(n).get();return Object.keys(s.val()||{})}catch(e){return []}}}}
let dbP=null,D=null;
KO.db=()=>dbP||(dbP=(KO.mock?Promise.resolve(mockDB()):fbDB()).then(d=>(D=d)).catch(e=>{dbP=null;throw e}));
KO.now=()=>Date.now()+(D?D.offset():0);
const R=c=>'rooms/'+c;

/* ---------- rooms ---------- */
KO.create=async()=>{const d=await KO.db(),me=KO.me();let code='';
  for(let k=0;k<8;k++){code=rnd(4,ALPH);if(!(await d.get(R(code)+'/meta')))break}
  await d.set(R(code),{meta:{host:KO.uid,created:KO.now(),status:'lobby',game:''},players:{[KO.uid]:{name:me.name,av:me.av,on:true,j:KO.now()}}});
  d.set('rc/'+code,KO.now()).catch(()=>{});await KO.presence(code);KO.sendPic(code);KO.cleanup();try{d.inc('an/l/'+KK.day(),1)}catch(e){}return code};
/* remove lobbies older than a day so the database stays small */
KO.cleanup=async()=>{try{const d=await KO.db();const ks=await d.old('rc','',KO.now()-864e5,25);for(const k of ks){await d.set(R(k),null).catch(()=>{});await d.set('rc/'+k,null).catch(()=>{})}}catch(e){}};
/* known: the lobby if it was just read; otherwise the three parts are asked for at the same time instead of one after the other */
KO.join=async(code,known)=>{const d=await KO.db(),ask=p=>{const q=d.get(R(code)+p);q.catch(()=>{});return q};
  const q=known?[known.meta,known.ban&&known.ban[KO.uid],known.players]:[ask('/meta'),ask('/ban/'+KO.uid),ask('/players')];
  const meta=await q[0];if(!meta)throw new Error('notfound');if(await q[1])throw new Error('banned');
  const me=KO.me(),all=await q[2]||{},old=all[KO.uid];
  /* two people with the same name: the second one becomes "Alex 2", otherwise their points would be mixed up */
  {const tk=new Set(Object.entries(all).filter(([i,p])=>i!==KO.uid&&p&&p.name).map(([,p])=>String(p.name).toLowerCase()));let n=me.name,k=2;while(tk.has(n.toLowerCase()))n=me.name.slice(0,20)+' '+k++;me.name=n}
  await d.update(R(code)+'/players/'+KO.uid,{name:me.name,av:me.av,on:true,j:old&&old.j||KO.now()});await KO.presence(code);KO.sendPic(code);return meta};
/* ---------- profile photos in the lobby: a small copy, only if you said yes; it disappears together with the lobby ---------- */
const PICOK=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]{40,24000}$/;
KO.pic=(room,id)=>{const x=room&&room.rx&&room.rx[id],p=x&&x.p;return typeof p==='string'&&PICOK.test(p)&&!KO.isBlocked(id)?p:''};
KO.avHTML=(room,p)=>{const s=KO.pic(room,p.id);return s?`<img class="kopic" src="${s}" alt="">`:window.KK_AV?KK_AV(p.av,p.name):''};
/* used by KK.face: the picture or figure of a player in this lobby, found by name */
KO.faceOf=n=>{const p=KO.room&&KO.players(KO.room).find(p=>String(p.name).toLowerCase()===String(n).toLowerCase());return p?KO.avHTML(KO.room,p):''};
KO.smallPic=s=>small(s);KO.picOk=p=>typeof p==='string'&&PICOK.test(p);
const small=src=>new Promise(res=>{const i=new Image();i.onerror=()=>res('');i.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),s=Math.min(i.naturalWidth,i.naturalHeight);g.imageSmoothingQuality='high';g.drawImage(i,(i.naturalWidth-s)/2,(i.naturalHeight-s)/2,s,s,0,0,128,128);let d='';for(const q of [.8,.6,.4]){d=c.toDataURL('image/jpeg',q);if(d.length<16000)break}res(PICOK.test(d)?d:'')}catch(e){res('')}};i.src=src});
KO.sendPic=async code=>{try{const ph=KK.get('kk_photo',''),on=!!ph&&KK.get('kk_pubpic','')==='1',key=on?ph.length+ph.slice(-24):'-',k='kk_picsent_'+code+KO.uid;if(ss(k)===key||(!on&&ss(k)==null)){if(!on)ss(k,'-');return}
  const p=on?await small(ph):null;const d=await KO.db();await d.set(R(code)+'/rx/'+KO.uid+'/p',p||null);ss(k,key)}catch(e){}};
/* asked once per phone, the answer can be changed under "Edit profile" */
KO.askPic=code=>{if(!KK.get('kk_photo','')||KK.get('kk_pubpic',''))return;const T={de:['Dein Foto in der Lobby zeigen?','Alle in der Lobby sehen dann dein Profilfoto. Sonst sehen sie deine Figur. Das Foto wird mit der Lobby wieder gelöscht.','Foto zeigen','Lieber die Figur'],tr:['Fotoğrafın lobide görünsün mü?','Lobideki herkes profil fotoğrafını görür. Yoksa figürünü görürler. Lobi silinince fotoğraf da silinir.','Fotoğrafı göster','Figür kalsın'],en:['Show your photo in the lobby?','Everyone in the lobby will see your profile photo. Otherwise they see your figure. It is deleted together with the lobby.','Show photo','Keep the figure']}[KK.lang()];
  const set=v=>{KK.set('kk_pubpic',v);gOff();if(v==='1')KO.sendPic(code)};gShow('pic',T[1],[[T[2],()=>set('1'),1],[T[3],()=>set('0')]],T[0],KK.get('kk_photo',''))};
let presDone={};
KO.presence=async code=>{if(presDone[code])return;presDone[code]=1;const d=await KO.db(),p=R(code)+'/players/'+KO.uid+'/on';d.onDisc(p,false);d.onConn(c=>{if(c&&!KO.quitting){d.set(p,true);d.onDisc(p,false)}})};
KO.leave=async code=>{const d=await KO.db();const room=KO.room&&KO.room.meta&&KO.roomC===code?KO.room:await d.get(R(code));if(!room)return;
  const others=KO.players(room).filter(p=>p.id!==KO.uid);try{sessionStorage.removeItem('kk_picsent_'+code+KO.uid)}catch(e){}
  if(!others.length){try{await d.set(R(code),null);return}catch(e){}}
  /* all changes go out at once (the server works them off in this order): host first – after leaving, the database rules no longer let this phone change the lobby */
  d.offDisc(R(code)+'/players/'+KO.uid+'/on');
  const w=[];if(others.length&&room.meta&&room.meta.host===KO.uid){const nh=others.find(p=>p.on)||others[0];w.push(d.set(R(code)+'/meta/host',nh.id))}
  w.push(d.set(R(code)+'/rx/'+KO.uid,null).catch(()=>{}),d.set(R(code)+'/players/'+KO.uid,null));await Promise.all(w)};
/* leave for good: never waits longer than a moment for the server, so the button always works */
KO.quit=async(code,to)=>{if(KO.quitting)return;KO.quitting=true;KO.forget();try{if(window.KF)KF.setRoom('')}catch(e){}
  try{await Promise.race([KO.leave(code),new Promise(r=>setTimeout(r,1500))])}catch(e){}location.href=to||(KO.mock?'lobby.html?mock=1':'index.html#online')};
/* "leave?" – a guest leaves the lobby, the host can also take everybody back to the lobby */
KO.quitAsk=(code,inGame)=>{if(document.getElementById('koQuit'))return;const T={de:['Lobby verlassen?','Spiel verlassen?','Die anderen spielen ohne dich weiter.','Du kannst alle zurück in die Lobby bringen oder ganz rausgehen. Dann wird jemand anderes Host.','Alle zurück zur Lobby','Lobby verlassen','Bleiben','Du kannst mit dem Code wieder beitreten.','Einen Moment …'],
   tr:['Lobiden çık?','Oyundan çık?','Diğerleri sensiz devam eder.','Herkesi lobiye döndürebilir ya da tamamen çıkabilirsin. O zaman başka biri host olur.','Herkes lobiye dönsün','Lobiden çık','Kal','Kodla tekrar katılabilirsin.','Bir saniye …'],
   en:['Leave the lobby?','Leave the game?','The others keep playing without you.','You can take everyone back to the lobby or leave completely. Then someone else becomes host.','Everyone back to the lobby','Leave lobby','Stay','You can join again with the code.','One moment …']}[KK.lang()];
  css18();const o=document.createElement('div');o.id='koQuit';o.className='ko18';o.style.zIndex=9500;o.setAttribute('role','alertdialog');o.setAttribute('aria-modal','true');const host=inGame&&KO.isHost(KO.room);
  o.innerHTML='<div><span aria-hidden="true">👋</span><h2></h2><p></p></div>';o.querySelector('h2').textContent=T[inGame?1:0];o.querySelector('p').textContent=T[!inGame?7:host?3:2];
  const add=(t,fn,c)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className=c||'';b.onclick=()=>fn(b);o.firstChild.appendChild(b)};
  if(host)add(T[4],async b=>{b.disabled=true;b.textContent=T[8];try{await KO.toLobby(code)}catch(e){}o.remove()},'m');
  add(T[5],b=>{o.querySelectorAll('button').forEach(x=>x.disabled=true);b.textContent=T[8];KO.quit(code)},host?'':'m');add(T[6],()=>o.remove());o.onclick=e=>{if(e.target===o)o.remove()};document.body.appendChild(o)};
/* the back arrow inside an online game: before 7.1.2 a guest was sent to the lobby and from there straight back into the game */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#back,#cBack');if(!b||!KO.code||/(lobby|tv|index)\.html$|\/$/.test(location.pathname))return;e.preventDefault();e.stopImmediatePropagation();KO.quitAsk(KO.code,true)},true);
/* texts from other phones never reach the page as code, whatever someone puts into the database */
const safe=v=>{if(typeof v==='string')return v.replace(/</g,'‹');if(Array.isArray(v))return v.map(safe);if(v&&typeof v==='object'){const o={};for(const k in v)if(!/[<>"'&]/.test(k))o[k]=safe(v[k]);return o}return v};
KO.watch=async(code,cb)=>{gCb=cb;const d=await KO.db();return d.watch(R(code),v=>{if(KO.quitting)return;v=safe(v);keepUsed(v);KO.room=v;KO.roomC=code;cb(gate18(code,v))})};
/* cards already seen online: the host phone remembers them, so the next round and the next evening start with fresh ones */
let uK='';const keepUsed=r=>{const s=r&&r.st;if(!s||!s.used||!s.g||!KO.isHost(r))return;const j=JSON.stringify(s.used);if(j===uK)return;uK=j;KK.set('kk_onu_'+s.g,j)};
KO.used=(g,d)=>{const u=KK.json('kk_onu_'+g,d);return u&&typeof u==='object'&&Array.isArray(u)===Array.isArray(d)?u:d};
/* entries without a name are leftovers of a phone that already left */
KO.players=room=>Object.entries((room&&room.players)||{}).filter(([,p])=>p&&typeof p.name==='string').map(([id,p])=>Object.assign({id},p)).sort((a,b)=>(a.j||0)-(b.j||0));
KO.name=(room,id)=>{const p=room&&room.players&&room.players[id];return p?p.name:'?'};
/* ---------- 5.8: stay in the game ---------- */
/* after changing pages the server can mark the old connection as "gone" late – then this phone would look offline although it is here */
let hT=0,hW=null;KO.heal=(code,room)=>{const me=room&&room.players&&room.players[KO.uid];if(!me||me.on!==false)return;
  /* just repaired: look again in a moment instead of staying offline until the next change */
  if(Date.now()-hT<1500){clearTimeout(hW);hW=setTimeout(()=>{if(KO.roomC===code)KO.heal(code,KO.room)},1600);return}hT=Date.now();
  KO.db().then(d=>{if(KO.quitting)return;const p=R(code)+'/players/'+KO.uid+'/on';d.onDisc(p,false);return d.set(p,true)}).catch(()=>{})};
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
KO.next=async g=>{if(!KO.code||!KO.PAGES[g])return;await KO.setMeta(KO.code,{game:g,status:'play',cfg:null,pen:null});await KO.setSt(KO.code,null);KK.go(KO.url(KO.PAGES[g],KO.code))};
/* ---------- block, kick, report ---------- */
KO.blocked=()=>{try{const b=JSON.parse(KK.get('kk_block','{}'));return b&&typeof b==='object'?b:{}}catch(e){return {}}};
KO.isBlocked=id=>!!KO.blocked()[id];
KO.block=(id,name)=>{const b=KO.blocked();b[id]=String(name||'?').slice(0,24);KK.set('kk_block',JSON.stringify(b))};
KO.unblock=id=>{const b=KO.blocked();delete b[id];KK.set('kk_block',JSON.stringify(b))};
/* only the host can remove someone; a removed player cannot come back into this lobby */
KO.kick=async(code,id)=>{const d=await KO.db();await d.set(R(code)+'/ban/'+id,true);await d.set(R(code)+'/players/'+id,null)};
KO.report=async(code,id,name,why)=>{const d=await KO.db();await d.set('reports/'+KO.uid+'/'+id,{n:String(name||'?').slice(0,24),w:why,r:code||'',at:KO.now(),by:KO.me().name||'?'})};
KO.isHost=room=>!!(room&&room.meta&&room.meta.host===KO.uid);
/* end the game for everybody: one single change, so all phones switch once and nobody waits for the server */
KO.toLobby=async code=>{const d=await KO.db();await d.update(R(code),{st:null,'meta/status':'lobby'})};
KO.setMeta=async(code,o)=>{const d=await KO.db();await d.update(R(code)+'/meta',o)};
KO.setSt=async(code,st)=>{const d=await KO.db();if(is18(st)&&GAMEPG)st={g:'a18',seq:KO.now(),ids:st.order||[],ok:KK.adultOk()&&!KK.under18()?{[KO.uid]:true}:{},next:st};await d.set(R(code)+'/st',st)};
/* ---------- 18+ online: a round only starts after every phone has said yes itself; one "no" and the group plays with "friends" ---------- */
const GAMEPG=/(take|tod|rather|never|hot)\.html$/.test(location.pathname),is18=s=>!!s&&(s.mode==='x'||s.mood==='x'||s.spice==='x');
const CSS18=`.ko18{position:fixed;inset:0;z-index:9400;display:grid;place-items:center;padding:20px;background:radial-gradient(80% 45% at 50% 20%,color-mix(in srgb,var(--w2,#ff2d87) 34%,transparent),transparent),#0a0a12;color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}
.ko18>div{width:min(100%,380px);display:grid;gap:12px;text-align:center;padding:28px 22px 22px;border-radius:34px;background:var(--sheet,#17142a);box-shadow:var(--rim),0 30px 70px rgba(0,0,0,.5)}
.ko18 span{font-size:58px;line-height:1}.ko18 h2{margin:0;font:800 26px/1.15 -apple-system,Inter,sans-serif!important}.ko18 p{margin:0 0 8px;font-size:17px;line-height:1.4;color:rgba(255,255,255,.8);text-wrap:balance}
.ko18 button{min-height:54px;border:0;border-radius:999px;font:700 17px -apple-system,Inter,sans-serif;color:#fff;background:rgba(255,255,255,.13)}.ko18 button.m{background:var(--y,#ffd84d);color:#140a00}.ko18 button:disabled{opacity:.5}
.ko18 span img{width:104px;height:104px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 4px var(--y,#ffd84d)}
`;
let gEl=null,gKey='',gNo=0;const gOff=()=>{if(gEl){gEl.remove();gEl=null}gKey=''};
function css18(){if(!document.getElementById('ko18s')){const s=document.createElement('style');s.id='ko18s';s.textContent=CSS18;document.head.appendChild(s)}}
function gShow(key,text,btns,title,img){if(gKey===key)return;gOff();gKey=key;const T=KK.MOODT[KK.lang()]||KK.MOODT.de,o=document.createElement('div');gEl=o;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.className='ko18';
  css18();
  o.innerHTML='<div><span aria-hidden="true">🔞</span><h2></h2><p aria-live="polite"></p></div>';o.querySelector('h2').textContent=title||T.xT;if(img){const i=new Image();i.src=img;i.alt='';o.querySelector('span').replaceChildren(i)}o.querySelector('p').textContent=text;
  btns.forEach(([t,fn,main])=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(main)b.className='m';b.onclick=()=>{o.querySelectorAll('button').forEach(x=>x.disabled=true);fn()};o.firstChild.appendChild(b)});document.body.appendChild(o)}
function gate18(code,r){const s=r&&r.st;if(!GAMEPG)return r;if(!s||!(r.players&&r.players[KO.uid])){gOff();return r}
  const T=KK.MOODT[KK.lang()]||KK.MOODT.de,hide=()=>Object.assign({},r,{st:null}),yes=()=>KK.adultOk()&&!KK.under18(),mark=()=>{try{sessionStorage.setItem('kk_adult','1')}catch(e){}};
  const out=()=>KO.quit(code);
  if(s.g==='a18no'){gOff();if(gNo!==s.seq){gNo=s.seq;KK.toast(T.xNA)}
    /* the host phone switches the mood back; this also updates everyone else's settings */
    if(KO.isHost(r))setTimeout(()=>{const b=document.querySelector('.seg.mood [data-v=a],.seg.mood [data-v=frech]');if(b)b.click();KO.act(code,x=>x&&x.g==='a18no'?null:undefined)},0);return hide()}
  if(s.g==='a18'){const ids=s.ids||[],on=i=>KO.online(r,i),need=ids.filter(i=>on(i)&&!(s.ok||{})[i]),mine=ids.includes(KO.uid),said=!!(s.ok||{})[KO.uid];
    const no=()=>KO.act(code,x=>x&&x.g==='a18'&&x.seq===s.seq?{g:'a18no',seq:x.seq}:undefined);
    const ok=()=>{mark();KO.act(code,x=>{if(!x||x.g!=='a18'||x.seq!==s.seq)return;x.ok=x.ok||{};x.ok[KO.uid]=true;return ids.filter(on).every(i=>x.ok[i])?x.next:x})};
    if(mine&&!said){if(KK.under18()){if(gKey!=='u'+s.seq){gOff();gKey='u'+s.seq;no()}}
      else if(yes()){if(gKey!=='y'+s.seq){gOff();gKey='y'+s.seq;ok()}}
      else gShow('q'+s.seq,T.xW,[[T.xOY,ok,1],[T.xN,no]])}
    else{if(!need.length&&KO.isHost(r))KO.act(code,x=>x&&x.g==='a18'&&x.seq===s.seq?x.next:undefined);
      gShow('w'+s.seq+need.join(),need.length?T.xWt.split('{n}').join(need.map(i=>KO.name(r,i)).join(', ')):'…',KO.isHost(r)?[[T.xC,no]]:[[T.xOut,out]])}
    return hide()}
  /* somebody who joins while an 18+ round is running is asked first and sees nothing before that */
  if(is18(s)&&!yes()){if(KK.under18())gShow('late0',T.xIn+' '+T.xNo,[[T.xOut,out,1]]);else gShow('late',T.xIn+' '+T.xO.split('?')[0]+'?',[[T.xOY,()=>{mark();gOff();gRe&&gRe()},1],[T.xOut,out]]);gRe=()=>{KO.db().then(d=>d.get(R(code))).then(v=>gCb&&gCb(gate18(code,safe(v))))};return hide()}
  gOff();return r}
let gRe=null,gCb=null;
/* run a guarded change on the shared game state; fn returns the new state or undefined to cancel */
KO.act=async(code,fn)=>{const d=await KO.db();return d.tx(R(code)+'/st',fn)};
/* if the host has been offline for a while, the earliest online player takes over */
let ahT=null;KO.autoHost=(code,room)=>{clearTimeout(ahT);if(!room||!room.meta)return;const ps=KO.players(room),h=room.players&&room.players[room.meta.host];
  if(h&&h.on)return;const first=ps.find(p=>p.on);if(!first||first.id!==KO.uid)return;
  ahT=setTimeout(async()=>{const d=await KO.db();d.tx(R(code)+'/meta',m=>{const hp=room.players[m.host];if(hp&&hp.on)return;m.host=KO.uid;return m})},h?6000:500)};

/* the lobby as last seen by this phone: on the way back from a game it is shown at once while the connection is still being made */
KO.keep=(code,r)=>ss('kk_room',JSON.stringify({code,uid:KO.uid,at:Date.now(),r:{meta:r.meta,players:r.players||{},rx:r.rx||null}}));
KO.kept=code=>{try{const k=JSON.parse(ss('kk_room')||'null');ss('kk_room','null');return k&&k.code===code&&Date.now()-k.at<30000&&k.r.meta.status==='lobby'&&k.r.players[k.uid]?k:null}catch(e){return null}};

/* standard wiring for an online game page: join, watch, leave to lobby when the host ends the game */
KO.boot=(gid,sync)=>{const C=KO.code;KO.remember(C);KO.watchNet();const lobby=r=>{if(r&&r.meta)KO.keep(C,r);KK.go(KO.url('lobby.html',C))};
  KO.join(C).then(()=>KO.watch(C,r=>{if(!r||!r.meta){lobby();return}if(r.meta.status!=='play'||r.meta.game!==gid){lobby(r);return}
    if(!(r.players&&r.players[KO.uid])){KO.join(C).catch(lobby);return}KO.room=r;KO.heal(C,r);KO.autoHost(C,r);KO.badge(C,r);document.documentElement.classList.toggle('kohost',KO.isHost(r));KO.reactions(C,r);KO.penSync(C,r);if(late(C,r))return;sync(r)})).catch(lobby);waitAll();return lobby};
/* somebody who joins in the middle of a round watches a friendly screen until the next one – no secrets, no votes */
const LATE=['imp','rather','guess','emoji','draw','hot','take','lie'];let lateE=null;
function late(C,r){const s=r.st,no=s&&LATE.includes(s.g)&&Array.isArray(s.order)&&!s.order.includes(KO.uid)&&!['over','win'].includes(s.phase);
  if(!no){if(lateE){lateE.remove();lateE=null}return false}
  const T={de:['Du bist gleich dabei!','Gerade läuft eine Runde. Beim nächsten Spiel spielst du mit.','Alle zurück zur Lobby'],tr:['Birazdan sen de varsın!','Şu an bir tur oynanıyor. Bir sonraki oyunda sen de oynarsın.','Herkes lobiye dönsün'],en:['You’re in next!','A round is running right now. You’ll play in the next game.','Everyone back to the lobby']}[KK.lang()];
  if(!lateE){lateE=document.createElement('div');lateE.id='koLate';lateE.style.cssText='position:fixed;inset:0;z-index:30;display:grid;place-content:center;justify-items:center;gap:12px;padding:32px;text-align:center;color:#fff;background:#0f0b1c;font:500 17px/1.4 -apple-system,Inter,system-ui,sans-serif';
    lateE.innerHTML='<div style="font-size:64px">🍿</div><h2 style="margin:0;font:800 28px/1.15 -apple-system,Inter,sans-serif"></h2><p style="margin:0;max-width:300px;color:rgba(235,235,245,.7)"></p><button type="button" style="margin-top:14px;min-height:52px;padding:0 26px;border:0;border-radius:999px;background:var(--y,#ffd84d);color:#140a00;font:700 16px Inter,sans-serif"></button>';
    lateE.querySelector('h2').textContent=T[0];lateE.querySelector('p').textContent=T[1];const b=lateE.querySelector('button');b.textContent=T[2];b.onclick=async()=>{b.disabled=true;await KO.toLobby(C)};document.body.appendChild(lateE)}
  lateE.querySelector('button').style.display=KO.isHost(r)?'':'none';return true}
/* "start" waits a moment for phones that are still loading the game */
function waitAll(){let pass=false,busy=false;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#go,#again');if(!b||pass||!KO.isHost(KO.room))return;const off=()=>KO.players(KO.room).filter(p=>!p.on);if(!off().length)return;
  e.preventDefault();e.stopImmediatePropagation();if(busy)return;busy=true;const t0=Date.now();KK.toast({de:'Warte kurz auf {n} …',tr:'{n} bekleniyor …',en:'Waiting for {n} …'}[KK.lang()].replace('{n}',off().map(p=>p.name).join(', ')));
  const f=()=>{if(off().length&&Date.now()-t0<5000){setTimeout(f,250);return}busy=false;pass=true;try{b.click()}finally{pass=false}};f()},true)}
/* the host phone moves on by itself when everybody who is still there has answered (somebody lost the connection) */
let mvK='',mvT=0;KO.move=(room,key,fn)=>{if(mvK===key)return;mvK=key;clearTimeout(mvT);if(KO.isHost(room))mvT=setTimeout(()=>{if(mvK===key)fn()},4000)};
KO.moveOff=()=>{mvK='';clearTimeout(mvT)};
/* guests see the host's settings from the start */
let c1=false;KO.cfg1=(room,cfg)=>{if(c1||!KO.isHost(room)||(room.meta&&room.meta.cfg))return;c1=true;KO.setMeta(KO.code,{cfg}).catch(()=>{})};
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
html.ko button:disabled{opacity:.42;filter:saturate(.5)}
html.ko .vgrid .on:disabled,html.ko .vbtn .on:disabled,html.ko .opts .on:disabled{opacity:1;filter:none}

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
      fly(b.dataset.e,KO.t('youS'));const d=await KO.db();d.update(R(rxCode)+'/rx/'+KO.uid,{e:b.dataset.e,at:KO.now(),n:KO.me().name||'?'}).catch(()=>{})}}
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
  let p=room&&room.meta&&room.meta.pen;if(p&&KO.now()-(+p.id||0)>3e5)p=null;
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
  if(penO){penO.classList.add('pk-shared');const xb=penO.querySelector('.pk-x');if(xb&&mine)xb.style.display='none';if(xb&&!mine)xb.addEventListener('click',async()=>{penO=null;if(KO.isHost(penRoom)&&!KO.online(penRoom,who)){const d=await KO.db();d.set(penPath(),null)}})}}
let lastTurn=null;
KO.turnPing=isMe=>{if(isMe&&lastTurn!==true){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}}lastTurn=isMe};
KO.badge=(code,room)=>{let b=document.getElementById('koBadge');if(!b){b=document.createElement('div');b.id='koBadge';document.body.appendChild(b);
    const st=document.createElement('style');st.textContent='#koBadge{position:fixed;right:12px;top:calc(env(safe-area-inset-top) + 16px);z-index:40;display:flex;align-items:center;gap:6px;padding:6px 12px 6px 8px;border-radius:999px;font:800 12px/1 Inter,system-ui,sans-serif;color:#fff;background:rgba(20,14,34,.8);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);pointer-events:none}#koBadge i{width:8px;height:8px;border-radius:50%;background:#00e08a;box-shadow:0 0 8px #00e08a}body:has(.pk-ov) #koBadge{display:none}body:has(#play:not(.hide)) #koBadge{display:none}#koBadge.off i{background:#ff2d55;box-shadow:0 0 8px #ff2d55}';document.head.appendChild(st)}
  const ps=KO.players(room),on=ps.filter(p=>p.on).length;b.innerHTML=`<i></i>${code} · ${on}/${ps.length}`};
})();
