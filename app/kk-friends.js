/* Känks friends: friend code, friend list with live status, lobby invites (Firebase via kk-online.js) */
(()=>{if(!window.KO)return;
const KF=window.KF={};
const L=KK.lang();
const T={
de:{title:'Freunde',codeL:'DEIN FREUNDESCODE',codeH:'Gib deinen Code an Freunde weiter – oder füge sie mit ihrem Code hinzu.',share:'📤 Teilen',copy:'📋 Kopieren',copied:'Kopiert ✓',addL:'FREUND HINZUFÜGEN',addPh:'Code, z. B. K7M2QX',add:'Hinzufügen',
  listL:'DEINE FREUNDE · {n}',empty:'Noch keine Freunde. Teil deinen Code oder gib den Code eines Freundes ein.',online:'Online',inLobby:'In Lobby {c}',offline:'Offline',ago:'Zuletzt online {t}',now:'gerade eben',min:'vor {n} Min.',hr:'vor {n} Std.',day:'vor {n} Tagen',
  join:'Beitreten',invite:'Einladen',invited:'Eingeladen ✓',remove:'Entfernen',sure:'Sicher?',errSelf:'Das ist dein eigener Code 😄',errNF:'Kein Spieler mit diesem Code.',errDup:'Ihr seid schon befreundet.',errNet:'Keine Verbindung. Versuch es nochmal.',errName:'Leg zuerst im Profil deinen Namen fest.',addedT:'{n} ist jetzt dein Freund! 🎉',
  frqB:'möchte dein Freund sein',frqY:'Annehmen',invT:'{n} lädt dich ein!',invB:'Lobby {c} · jetzt mitspielen',later:'Später',shareT:'Füg mich in Känks als Freund hinzu! Mein Code: {c}',invMode:'FREUNDE IN DEINE LOBBY {c} EINLADEN',loading:'Wird geladen …',tabF:'👥 Freunde',tabR:'🏆 Rangliste',rT:'DIESE WOCHE',rW:'{w} Siege · {g} Spiele',rEmpty:'Diese Woche hat noch keiner gespielt. Los geht’s!',rKing:'👑 Wochensieger',rUnlucky:'😅 Pechvogel',rYou:'Du',rHint:'Zählt Spiele, in denen dein Profilname mitspielt.'},
tr:{title:'Arkadaşlar',codeL:'ARKADAŞ KODUN',codeH:'Kodunu arkadaşlarınla paylaş – ya da onları kodlarıyla ekle.',share:'📤 Paylaş',copy:'📋 Kopyala',copied:'Kopyalandı ✓',addL:'ARKADAŞ EKLE',addPh:'Kod, örn. K7M2QX',add:'Ekle',
  listL:'ARKADAŞLARIN · {n}',empty:'Henüz arkadaş yok. Kodunu paylaş ya da bir arkadaşının kodunu gir.',online:'Online',inLobby:'{c} lobisinde',offline:'Çevrimdışı',ago:'Son görülme {t}',now:'az önce',min:'{n} dk önce',hr:'{n} sa önce',day:'{n} gün önce',
  join:'Katıl',invite:'Davet et',invited:'Davet edildi ✓',remove:'Kaldır',sure:'Emin misin?',errSelf:'Bu senin kendi kodun 😄',errNF:'Bu kodla oyuncu yok.',errDup:'Zaten arkadaşsınız.',errNet:'Bağlantı yok. Tekrar dene.',errName:'Önce profilinde adını belirle.',addedT:'{n} artık arkadaşın! 🎉',
  frqB:'arkadaşın olmak istiyor',frqY:'Kabul et',invT:'{n} seni davet ediyor!',invB:'Lobi {c} · hemen katıl',later:'Sonra',shareT:'Beni Känks’te arkadaş olarak ekle! Kodum: {c}',invMode:'ARKADAŞLARINI {c} LOBİNE DAVET ET',loading:'Yükleniyor …',tabF:'👥 Arkadaşlar',tabR:'🏆 Sıralama',rT:'BU HAFTA',rW:'{w} galibiyet · {g} oyun',rEmpty:'Bu hafta henüz kimse oynamadı. Hadi!',rKing:'👑 Haftanın kralı',rUnlucky:'😅 Şanssız',rYou:'Sen',rHint:'Profil adınla oynadığın oyunlar sayılır.'},
en:{title:'Friends',codeL:'YOUR FRIEND CODE',codeH:'Share your code with friends – or add them with their code.',share:'📤 Share',copy:'📋 Copy',copied:'Copied ✓',addL:'ADD A FRIEND',addPh:'Code, e.g. K7M2QX',add:'Add',
  listL:'YOUR FRIENDS · {n}',empty:'No friends yet. Share your code or enter a friend’s code.',online:'Online',inLobby:'In lobby {c}',offline:'Offline',ago:'Last online {t}',now:'just now',min:'{n} min ago',hr:'{n} h ago',day:'{n} days ago',
  join:'Join',invite:'Invite',invited:'Invited ✓',remove:'Remove',sure:'Sure?',errSelf:'That’s your own code 😄',errNF:'No player with this code.',errDup:'You’re already friends.',errNet:'No connection. Try again.',errName:'Set your name in your profile first.',addedT:'{n} is now your friend! 🎉',
  frqB:'wants to be your friend',frqY:'Accept',invT:'{n} invites you!',invB:'Lobby {c} · join now',later:'Later',shareT:'Add me as a friend in Känks! My code: {c}',invMode:'INVITE FRIENDS TO YOUR LOBBY {c}',loading:'Loading …',tabF:'👥 Friends',tabR:'🏆 Leaderboard',rT:'THIS WEEK',rW:'{w} wins · {g} games',rEmpty:'Nobody has played this week yet. Let’s go!',rKing:'👑 Champion of the week',rUnlucky:'😅 Unlucky one',rYou:'You',rHint:'Counts games in which your profile name plays.'}};
const t=(k,o)=>{let s=(T[L]||T.de)[k]||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ALPH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const store={get:(k,d)=>{try{return (KO.mock?sessionStorage:localStorage).getItem(k)||d}catch(e){return d}},set:(k,v)=>{try{(KO.mock?sessionStorage:localStorage).setItem(k,v)}catch(e){}}};
const rnd=n=>{const r=crypto.getRandomValues(new Uint32Array(n));let s='';for(const x of r)s+=ALPH[x%ALPH.length];return s};
KF.code=()=>store.get('kk_fcode','');
const cleanCode=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
let room='',started=false,fr={},users={},unw={},invs={},dismissed=new Set(),view=null,invRoom=null,sent={};
async function ensureCode(){let c=KF.code();if(c)return c;const d=await KO.db();
  for(let k=0;k<10;k++){c=rnd(6);if(!(await d.get('codes/'+c))){await d.set('codes/'+c,KO.uid);store.set('kk_fcode',c);return c}}throw new Error('code')}
async function touch(){if(!KF.code())return;const d=await KO.db(),me=KO.me();
  await d.update('users/'+KO.uid,{n:me.name||'?',av:me.av||'imp',c:KF.code(),on:true,s:KO.now(),r:room||'',st:myStats()});d.onDisc('users/'+KO.uid+'/on',false)}
KF.setRoom=c=>{room=c||'';if(started)touch().catch(()=>{});if(c)listen()};
async function start(){if(started||!KO.ok()||!KF.code())return;started=true;try{const d=await KO.db();await touch();
  d.onConn(c=>{if(c)touch()});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')touch()});
  let had=null;d.watch('users/'+KO.uid+'/fr',v=>{fr=v||{};if(had)Object.keys(fr).forEach(id=>{if(!had[id]&&asked.has(id)){asked.delete(id);try{sessionStorage.setItem('kk_frq',JSON.stringify([...asked]))}catch(e){}const n=window.KO.room?KO.name(KO.room,id):'?';KK.toast(t('addedT',{n:n==='?'?(users[id]||{}).n||'…':n}))}});had=Object.assign({},fr);Object.keys(unw).forEach(id=>{if(!fr[id]){unw[id]();delete unw[id];delete users[id]}});
    Object.keys(fr).forEach(id=>{if(!unw[id])unw[id]=d.watch('users/'+id,u=>{users[id]=u;paint();emit()})});paint();emit()});
  listen()}catch(e){started=false;console.error(e)}}
/* invitations and friend requests also reach players who never opened the friends list */
let hears=false;async function listen(){if(hears||!KO.ok())return;hears=true;try{const d=await KO.db();d.watch('inv/'+KO.uid,v=>{invs=v||{};showInv()})}catch(e){hears=false}}
KF.start=start;
/* small API for the Friends tab */
const subs=new Set();const emit=()=>subs.forEach(f=>{try{f()}catch(e){}});
KF.sub=f=>{subs.add(f);return()=>subs.delete(f)};
KF.list=()=>Object.keys(fr).map(id=>{const u=users[id]||{},on=isOn(u);return {id,n:u.n||'…',av:u.av||'imp',on,r:on?u.r||'':'',status:on?(u.r?t('inLobby',{c:u.r}):t('online')):ago(u.s)}}).sort((a,b)=>(b.on-a.on)||String(a.n).localeCompare(String(b.n)));
KF.ready=()=>started;
/* ---------- friend request to somebody in the same lobby: they have to accept ---------- */
const asked=new Set((()=>{try{return JSON.parse(sessionStorage.getItem('kk_frq')||'[]')}catch(e){return []}})());
KF.isFriend=id=>!!fr[id];KF.asked=id=>asked.has(id);
KF.request=async(id,c)=>{await ensureCode();await start();const d=await KO.db();if(fr[id])return;
  if(invs[id]&&invs[id].fr){await accept(id);return}
  await d.set('inv/'+id+'/'+KO.uid,{n:KO.me().name||'?',av:KO.me().av||'imp',r:c,at:KO.now(),fr:1});asked.add(id);try{sessionStorage.setItem('kk_frq',JSON.stringify([...asked]))}catch(e){}emit()};
async function accept(id){await ensureCode();await start();const d=await KO.db();await d.set('users/'+id+'/fr/'+KO.uid,true);await d.set('users/'+KO.uid+'/fr/'+id,true);await d.set('inv/'+KO.uid+'/'+id,null);fr[id]=true;emit()}
/* ---------- add / remove / invite ---------- */
async function addFriend(code){code=cleanCode(code);const d=await KO.db();const fid=await d.get('codes/'+code);
  if(!fid)throw new Error(t('errNF'));if(fid===KO.uid)throw new Error(t('errSelf'));if(fr[fid])throw new Error(t('errDup'));
  /* their side first: only then may this phone read their name */
  await d.set('users/'+fid+'/fr/'+KO.uid,true);await d.set('users/'+KO.uid+'/fr/'+fid,true);const u=await d.get('users/'+fid);return u&&u.n||code}
KF.addByCode=async c=>{await ensureCode();await start();const n=await addFriend(c);return n};
KF.drop=fid=>{removeFriend(fid).catch(()=>{})};
async function removeFriend(fid){const d=await KO.db();await d.set('users/'+KO.uid+'/fr/'+fid,null);await d.set('users/'+fid+'/fr/'+KO.uid,null)}
async function invite(fid,c){const d=await KO.db(),me=KO.me();await d.set('inv/'+fid+'/'+KO.uid,{n:me.name||'?',av:me.av||'imp',r:c,at:KO.now()})}
/* ---------- status ---------- */
function myStats(){const m=KK.json('kk_mywk',{}),wk=KK._week(),gm=m.gm||{};const fav=Object.entries(m.w===wk?gm:(KK.stats().games||{})).sort((a,b)=>b[1]-a[1])[0];return {w:wk,g:m.w===wk?m.g||0:0,win:m.w===wk?m.win||0:0,fav:fav?fav[0]:''}}
let tab='f';
const isOn=u=>!!(u&&u.on&&KO.now()-(u.s||0)<6*3600e3);
function ago(ts){if(!ts)return t('offline');const m=Math.max(0,Math.round((KO.now()-ts)/60000));const w=m<2?t('now'):m<60?t('min',{n:m}):m<1440?t('hr',{n:Math.round(m/60)}):t('day',{n:Math.round(m/1440)});return t('ago',{t:w})}
/* ---------- UI ---------- */
const css=`.kf-ov{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:kfF .25s}
@keyframes kfF{from{opacity:0}}@keyframes kfU{from{transform:translateY(100%)}}
.kf-ov .kf-sh{width:100%;max-width:560px;max-height:90svh;overflow-y:auto;border-radius:32px 32px 0 0;padding:16px 20px calc(24px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(30,20,46,.92),rgba(14,9,22,.96));-webkit-backdrop-filter:blur(30px) saturate(170%);backdrop-filter:blur(30px) saturate(170%);border:1px solid rgba(255,255,255,.14);border-bottom:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.2);animation:kfU .35s cubic-bezier(.2,.8,.2,1);color:#fff;font-family:Inter,system-ui,sans-serif;touch-action:pan-y;position:relative}
.kf-hd{position:sticky;top:-16px;z-index:5;display:flex;align-items:center;gap:12px;margin:-16px -20px 12px;padding:16px 20px 10px;background:linear-gradient(180deg,rgba(28,19,43,.97) 70%,rgba(28,19,43,0))}
.kf-hd h2{margin:0;flex:1;font-family:Unbounded,"Arial Black",sans-serif;font-weight:800;font-size:28px;letter-spacing:-.02em}
.kf-bk{flex:none;width:40px;height:40px;min-height:40px;padding:0;border-radius:50%;display:grid;place-items:center;color:#fff;position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 6px 18px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
.kf-bk svg{width:18px;height:18px}
.kf-lb{font-size:12px;font-weight:800;letter-spacing:.12em;color:rgba(235,235,245,.6);margin:18px 4px 8px}
.kf-code{border-radius:26px;padding:16px;text-align:center;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.16)}
.kf-code b{display:block;font:900 clamp(34px,11vw,46px)/1.15 Unbounded,"Arial Black",sans-serif;letter-spacing:.12em;background:linear-gradient(90deg,#00e08a,#9ffbff,#ff4fd8);-webkit-background-clip:text;background-clip:text;color:transparent}
.kf-code p{margin:6px 0 10px;font-size:13px;color:rgba(235,235,245,.65);font-weight:600}
.kf-qr:not(:empty){width:min(60vw,220px);margin:14px auto 2px;padding:14px;border-radius:22px;background:#fff}.kf-qr svg{display:block;width:100%;height:auto}.kf-btns{display:flex;gap:8px;justify-content:center}.kf-btns button,.kf-sm{min-height:40px;padding:0 16px;border-radius:999px;font:800 14px Inter,system-ui,sans-serif;color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22)}
.kf-add{display:flex;gap:8px}.kf-add input{flex:1;min-width:0;font:800 18px Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);border-radius:18px;padding:0 14px;min-height:50px;outline:0}
.kf-add input::placeholder{letter-spacing:0;text-transform:none;font-weight:600;color:rgba(235,235,245,.4)}
.kf-add button{min-height:50px;padding:0 18px;border-radius:18px;font:800 15px Inter,system-ui,sans-serif;color:#00241a;background:linear-gradient(90deg,#00e08a,#7dffc4);border:0}
.kf-err{min-height:18px;margin:8px 4px 0;font-size:14px;font-weight:700;color:#ff5a6e}.kf-err.ok{color:#00e08a}
.kf-list{display:grid;gap:8px}.kf-f{display:flex;align-items:center;gap:12px;padding:8px 10px 8px 8px;border-radius:22px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
.kf-av{width:46px;height:46px;flex:none;border-radius:15px;background:rgba(255,255,255,.08);display:grid;place-items:center;overflow:hidden;position:relative}.kf-av svg{width:42px;height:42px}
.kf-av i{position:absolute;right:3px;bottom:3px;width:10px;height:10px;border-radius:50%;background:#666;box-shadow:0 0 0 2px #120c1e}.kf-f.on .kf-av i{background:#00e08a}
.kf-tx{flex:1;min-width:0}.kf-tx b{display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kf-tx small{font-size:13px;color:rgba(235,235,245,.6);font-weight:600}.kf-f.on .kf-tx small{color:#00e08a}
.kf-go{min-height:38px;padding:0 14px;border-radius:999px;font:800 13px Inter,system-ui,sans-serif;border:0;color:#00241a;background:linear-gradient(90deg,#00e08a,#7dffc4)}.kf-go.pink{color:#fff;background:linear-gradient(90deg,#8f6bff,#ff4fd8)}.kf-go:disabled{opacity:.55}
.kf-x{width:32px;height:32px;min-height:32px;padding:0;border-radius:50%;color:rgba(235,235,245,.5);background:none;border:0;font-size:18px}.kf-x.sure{width:auto;padding:0 10px;font-size:12px;font-weight:800;color:#fff;background:rgba(255,45,85,.3);border-radius:999px}
.kf-tabs{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:3px;margin:20px 0 0;border-radius:999px;background:rgba(255,255,255,.08)}.kf-tabs button{min-height:40px;border-radius:999px;font:800 14px Inter,system-ui,sans-serif;color:#fff;background:none;border:0}.kf-tabs button.on{background:rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
.kf-pos{width:26px;flex:none;text-align:center;font:900 18px Unbounded,"Arial Black",sans-serif;color:rgba(235,235,245,.7)}.kf-r:first-child{border-color:rgba(255,212,0,.6);background:rgba(255,212,0,.08)}.kf-r:first-child .kf-pos{color:#ffd400}.kf-r.me{box-shadow:inset 0 0 0 1px rgba(0,224,138,.5)}
.kf-fav{width:40px;height:40px;flex:none;display:grid;place-items:center}.kf-fav svg{width:40px;height:40px}
.kf-empty{padding:18px;text-align:center;color:rgba(235,235,245,.6);font-weight:600;font-size:14px;line-height:1.5;border-radius:22px;border:1px dashed rgba(255,255,255,.18)}
.kf-inv{position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);z-index:70;display:flex;align-items:center;gap:12px;padding:12px;border-radius:26px;color:#fff;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,rgba(0,184,115,.92),rgba(10,107,214,.92) 60%,rgba(122,61,255,.92));border:1px solid rgba(255,255,255,.3);box-shadow:0 18px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.35);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);animation:kfD .45s cubic-bezier(.2,.9,.3,1.2)}
@keyframes kfD{from{transform:translateY(-140%)}}
.kf-inv .kf-av{background:rgba(255,255,255,.2)}.kf-inv .kf-tx small{color:rgba(255,255,255,.85)}.kf-inv .kf-go{color:#000;background:#c6ff3d}.kf-inv .kf-x{color:#fff}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const art=(a,n)=>window.KK_AV?KK_AV(a,n):'';
function swipe(ov,sh,close){let y0=null,x0=0,dy=0,t0=0,drag=false;
  sh.addEventListener('touchstart',e=>{if(sh.scrollTop>2||e.touches.length>1){y0=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;t0=Date.now();drag=false},{passive:true});
  sh.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);if(!drag){if(d>8&&dx<d)drag=true;else{if(d<-4||dx>12)y0=null;return}}
    dy=Math.max(0,d);if(e.cancelable)e.preventDefault();sh.style.transition='none';sh.style.transform='translateY('+dy+'px)'},{passive:false});
  const end=()=>{if(!drag){y0=null;return}const v=dy/Math.max(1,Date.now()-t0);y0=null;drag=false;if(dy>120||(dy>45&&v>.55))close();else{sh.style.transition='transform .28s';sh.style.transform=''}};
  sh.addEventListener('touchend',end);sh.addEventListener('touchcancel',end)}
KF.open=async(inviteRoom)=>{if(view)return;invRoom=inviteRoom||null;
  const ov=document.createElement('div');ov.className='kf-ov';ov.innerHTML=`<div class="kf-sh"><div class="kf-hd"><button class="kf-bk" aria-label="Back">${BACK}</button><h2>${esc(t('title'))}</h2></div><div class="kf-body"><div class="kf-empty">${esc(t('loading'))}</div></div></div>`;
  document.body.appendChild(ov);const sh=ov.querySelector('.kf-sh');view=ov;
  const close=()=>{sh.style.transition='transform .24s cubic-bezier(.3,.7,.4,1)';sh.style.transform='translateY(105%)';ov.style.transition='opacity .24s';ov.style.opacity='0';setTimeout(()=>{ov.remove();if(view===ov)view=null},230)};
  ov.querySelector('.kf-bk').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close()});swipe(ov,sh,close);
  const me=KO.me();if(!me.name){ov.querySelector('.kf-body').innerHTML=`<div class="kf-empty">${esc(t('errName'))}</div>`;return}
  try{await ensureCode();await start()}catch(e){ov.querySelector('.kf-body').innerHTML=`<div class="kf-empty">${esc(t('errNet'))}</div>`;return}
  build();paint()};
function build(){if(!view)return;const b=view.querySelector('.kf-body');const c=KF.code();
  b.innerHTML=`${invRoom?`<div class="kf-lb">${esc(t('invMode',{c:invRoom}))}</div>`:''}
  <div class="kf-lb">${esc(t('codeL'))}</div><div class="kf-code"><b>${esc(c)}</b><p>${esc(t('codeH'))}</p><div class="kf-btns"><button data-a="share">${esc(t('share'))}</button><button data-a="copy">${esc(t('copy'))}</button><button data-a="qr">QR</button></div><div class="kf-qr"></div></div>
  <div class="kf-lb">${esc(t('addL'))}</div><form class="kf-add"><input maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t('addPh'))}"><button type="submit">${esc(t('add'))}</button></form><div class="kf-err"></div>
  <div class="kf-tabs"><button data-tab="f" class="${tab==='f'?'on':''}">${esc(t('tabF'))}</button><button data-tab="r" class="${tab==='r'?'on':''}">${esc(t('tabR'))}</button></div>
  <div class="kf-lb kf-ll"></div><div class="kf-list"></div>`;
  b.querySelector('.kf-tabs').onclick=e=>{const x=e.target.closest('[data-tab]');if(!x)return;tab=x.dataset.tab;b.querySelectorAll('.kf-tabs button').forEach(y=>y.classList.toggle('on',y===x));if(tab==='r')touch().catch(()=>{});paint()};
  const inp=b.querySelector('.kf-add input'),err=b.querySelector('.kf-err');inp.oninput=()=>{const v=cleanCode(inp.value);if(v!==inp.value)inp.value=v};
  b.querySelector('.kf-add').onsubmit=async e=>{e.preventDefault();err.className='kf-err';err.textContent='';if(inp.value.length<6){err.textContent=t('errNF');return}
    const btn=b.querySelector('.kf-add button');btn.disabled=true;try{const n=await addFriend(inp.value);inp.value='';err.className='kf-err ok';err.textContent=t('addedT',{n});KK.vib()&&navigator.vibrate&&navigator.vibrate(30)}catch(x){err.textContent=x.message&&x.message.length<80?x.message:t('errNet')}btn.disabled=false};
  b.querySelector('[data-a=share]').onclick=async()=>{const txt=t('shareT',{c}),url=new URL('index.html',location.href).href.split('#')[0]+'#add='+c;if(navigator.share){try{await navigator.share({title:'Känks',text:txt,url});return}catch(x){if(x&&x.name==='AbortError')return}}cp(txt+' '+url,b.querySelector('[data-a=copy]'))};
  /* friends scan this with the camera and are asked to add you */
  b.querySelector('[data-a=qr]').onclick=async()=>{const h=b.querySelector('.kf-qr');if(h.innerHTML){h.innerHTML='';return}
    if(!window.qrcode)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='qrcode.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}).catch(()=>{});if(!window.qrcode)return;
    const q=qrcode(0,'M');q.addData(new URL('index.html',location.href).href.split(/[?#]/)[0]+'#add='+c);q.make();h.innerHTML=q.createSvgTag({cellSize:6,margin:0,scalable:true})};
  b.querySelector('[data-a=copy]').onclick=e=>cp(c,e.target);
  b.querySelector('.kf-list').onclick=async e=>{const btn=e.target.closest('[data-f]');if(!btn)return;const fid=btn.dataset.f,a=btn.dataset.a;
    if(a==='join'){const u=users[fid];if(u&&u.r)location.href=KO.url('lobby.html',u.r);return}
    if(a==='inv'){btn.disabled=true;try{await invite(fid,invRoom);sent[fid]=1;btn.textContent=t('invited')}catch(x){btn.disabled=false}return}
    if(a==='rm'){if(!btn.classList.contains('sure')){btn.classList.add('sure');btn.textContent=t('sure');setTimeout(()=>{if(btn.isConnected){btn.classList.remove('sure');btn.textContent='×'}},2500);return}removeFriend(fid)}}}
function cp(s,btn){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>{if(btn){const o=btn.textContent;btn.textContent=t('copied');setTimeout(()=>btn.textContent=o,1500)}}).catch(()=>prompt('',s))}
function paint(){if(!view)return;const ll=view.querySelector('.kf-ll'),list=view.querySelector('.kf-list');if(!list)return;if(tab==='r'){paintRank(ll,list);return}
  const ids=Object.keys(fr).sort((a,b)=>{const A=users[a]||{},B=users[b]||{};return (isOn(B)-isOn(A))||String(A.n||'').localeCompare(String(B.n||''))});
  ll.textContent=t('listL',{n:ids.length});
  if(!ids.length){list.innerHTML=`<div class="kf-empty">${esc(t('empty'))}</div>`;return}
  list.innerHTML=ids.map(id=>{const u=users[id]||{},on=isOn(u);const status=on?(u.r?t('inLobby',{c:u.r}):t('online')):ago(u.s);
    let act='';if(invRoom){act=u.r===invRoom?'':`<button class="kf-go pink" data-f="${id}" data-a="inv" ${sent[id]?'disabled':''}>${esc(sent[id]?t('invited'):t('invite'))}</button>`}
    else if(on&&u.r&&u.r!==room)act=`<button class="kf-go" data-f="${id}" data-a="join">${esc(t('join'))}</button>`;
    return `<div class="kf-f ${on?'on':''}"><div class="kf-av">${art(u.av,u.n)}<i></i></div><div class="kf-tx"><b>${esc(u.n||'…')}</b><small>${esc(status)}</small></div>${act}<button class="kf-x" data-f="${id}" data-a="rm" aria-label="${esc(t('remove'))}">×</button></div>`}).join('')}
function paintRank(ll,list){const wk=KK._week(),me=KO.me();ll.textContent=t('rT');
  const rows=[{id:KO.uid,n:me.name||'?',av:me.av,st:myStats(),you:true}].concat(Object.keys(fr).map(id=>{const u=users[id]||{};return {id,n:u.n||'…',av:u.av,st:u.st||{}}})).map(r=>{const s=r.st&&r.st.w===wk?r.st:{g:0,win:0,fav:''};return Object.assign(r,{g:s.g||0,win:s.win||0,fav:s.fav||'',lose:(s.g||0)-(s.win||0)})});
  rows.sort((a,b)=>(b.win-a.win)||(b.g-a.g)||String(a.n).localeCompare(String(b.n)));
  if(!rows.some(r=>r.g)){list.innerHTML=`<div class="kf-empty">${esc(t('rEmpty'))}<br><small style="opacity:.7">${esc(t('rHint'))}</small></div>`;return}
  const king=rows[0].win>0?rows[0].id:null,maxL=Math.max(...rows.map(r=>r.lose)),cand=maxL>0&&rows.filter(r=>r.lose===maxL).length===1?rows.find(r=>r.lose===maxL).id:null,unl=cand!==king?cand:null;
  list.innerHTML=rows.map((r,i)=>`<div class="kf-f kf-r${r.you?' me':''}"><b class="kf-pos">${i+1}</b><div class="kf-av">${art(r.av,r.n)}</div><div class="kf-tx"><b>${esc(r.you?t('rYou')+' · '+r.n:r.n)}</b><small>${esc(t('rW',{w:r.win,g:r.g}))}${r.id===king?' · '+esc(t('rKing')):''}${r.id===unl?' · '+esc(t('rUnlucky')):''}</small></div>${r.fav?`<div class="kf-fav">${art(r.fav)}</div>`:''}</div>`).join('')+`<p style="text-align:center;font-size:12px;color:rgba(235,235,245,.5);margin:10px 0 0">${esc(t('rHint'))}</p>`}
setInterval(()=>{if(view)paint()},30000);
/* ---------- incoming invites ---------- */
let banner=null;
async function showInv(){const now=KO.now();const list=Object.entries(invs||{}).filter(([id,v])=>v&&v.r&&!(KO.isBlocked&&KO.isBlocked(id))&&(v.fr?now-(v.at||0)<864e5&&!fr[id]:now-(v.at||0)<15*60e3&&v.r!==room)&&!dismissed.has(id+v.at)).sort((a,b)=>b[1].at-a[1].at);
  if(banner){banner.remove();banner=null}if(!list.length)return;const [fid,v]=list[0];
  const b=document.createElement('div');b.className='kf-inv';b.innerHTML=`<div class="kf-av">${art(v.av,v.n)}</div><div class="kf-tx"><b>${esc(v.fr?v.n:t('invT',{n:v.n}))}</b><small>${esc(v.fr?t('frqB'):t('invB',{c:v.r}))}</small></div><button class="kf-go">${esc(t(v.fr?'frqY':'join'))}</button><button class="kf-x" aria-label="${esc(t('later'))}">×</button>`;
  document.body.appendChild(b);banner=b;if(KK.vib()&&navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}
  const drop=async()=>{dismissed.add(fid+v.at);b.remove();if(banner===b)banner=null;try{const d=await KO.db();await d.set('inv/'+KO.uid+'/'+fid,null)}catch(e){}};
  b.querySelector('.kf-go').onclick=async()=>{if(v.fr){b.querySelector('.kf-go').disabled=true;try{await accept(fid);KK.toast(t('addedT',{n:v.n}))}catch(e){KK.toast(t('errNet'))}await drop();return}await drop();location.href=KO.url('lobby.html',v.r)};b.querySelector('.kf-x').onclick=drop}
/* auto start when the player already uses friends */
if(KF.code()&&KO.ok())setTimeout(start,600);
})();
