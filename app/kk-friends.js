/* Känks friends: friend code, friend list with live status, lobby invites (Firebase via kk-online.js) */
(()=>{if(!window.KO)return;
const KF=window.KF={};
const L=KK.lang();
const T={
de:{ph:'Name oder Benutzername',minL:'Gib mindestens 3 Zeichen ein.',none:'Niemand gefunden. Vielleicht ist die Person noch nicht auffindbar. Dann schick ihr deinen Code.',soon:'Die Suche ist noch nicht freigeschaltet. Mit dem Freundescode klappt es schon.',res:'Gefunden',reqs:'Anfragen · {n}',ask:'Anfragen',asked:'Angefragt',isFr:'Freund ✓',reqS:'Anfrage an {n} gesendet',born:'geb. {d}',mine:'Dein Freundescode',mineB:'Damit können dich Freunde direkt hinzufügen.',sh:'Teilen',cp:'Kopieren',qr:'QR-Code',find:'Über die Suche auffindbar',findB:'Andere sehen Bild, Name und Benutzername.',birth:'Geburtsdatum in der Suche zeigen',birthB:'Hilft Freunden, dich zu erkennen. Alle in der Suche sehen es.',fQ:'Sollen Freunde dich finden?',fB:'In der Suche sehen andere dann dein Bild, deinen Namen und deinen Benutzernamen. Befreundet seid ihr erst, wenn du eine Anfrage annimmst.',fY:'Ja, auffindbar sein',fN:'Nein, nur mit Code',noUser:'Leg zuerst im Profil einen Benutzernamen fest.',tF:'Freunde',tR:'Rangliste',fav:'Lieblingsspiel',close:'Schließen',title:'Freunde',codeL:'DEIN FREUNDESCODE',codeH:'Gib deinen Code an Freunde weiter – oder füge sie mit ihrem Code hinzu.',share:'📤 Teilen',copy:'📋 Kopieren',copied:'Kopiert ✓',addL:'FREUND HINZUFÜGEN',addPh:'Code, z. B. K7M2QX',add:'Hinzufügen',
  listL:'DEINE FREUNDE · {n}',empty:'Noch keine Freunde. Teil deinen Code oder gib den Code eines Freundes ein.',online:'Online',inLobby:'In Lobby {c}',offline:'Offline',ago:'Zuletzt online {t}',now:'gerade eben',min:'vor {n} Min.',hr:'vor {n} Std.',day:'vor {n} Tagen',
  join:'Beitreten',invite:'Einladen',invited:'Eingeladen ✓',remove:'Entfernen',sure:'Sicher?',errSelf:'Das ist dein eigener Code 😄',errNF:'Kein Spieler mit diesem Code.',errDup:'Ihr seid schon befreundet.',errNet:'Keine Verbindung. Versuch es nochmal.',errName:'Leg zuerst im Profil deinen Namen fest.',addedT:'{n} ist jetzt dein Freund! 🎉',
  frqB:'möchte dein Freund sein',frqY:'Annehmen',invT:'{n} lädt dich ein!',invB:'Lobby {c} · jetzt mitspielen',later:'Später',shareT:'Füg mich in Känks als Freund hinzu! Mein Code: {c}',invMode:'FREUNDE IN DEINE LOBBY {c} EINLADEN',loading:'Wird geladen …',tabF:'👥 Freunde',tabR:'🏆 Rangliste',rT:'DIESE WOCHE',rW:'{w} Siege · {g} Spiele',rEmpty:'Diese Woche hat noch keiner gespielt. Los geht’s!',rKing:'👑 Wochensieger',rUnlucky:'😅 Pechvogel',rYou:'Du',rHint:'Zählt Spiele, in denen dein Profilname mitspielt.'},
tr:{ph:'İsim ya da kullanıcı adı',minL:'En az 3 karakter yaz.',none:'Kimse bulunamadı. Belki aramada görünmüyor. Ona kodunu gönder.',soon:'Arama henüz açık değil. Arkadaş koduyla şimdiden olur.',res:'Bulunanlar',reqs:'İstekler · {n}',ask:'İstek gönder',asked:'İstendi',isFr:'Arkadaş ✓',reqS:'{n} için istek gönderildi',born:'d. {d}',mine:'Arkadaş kodun',mineB:'Arkadaşların seni bununla hemen ekleyebilir.',sh:'Paylaş',cp:'Kopyala',qr:'QR kodu',find:'Aramada görün',findB:'Diğerleri resmini, adını ve kullanıcı adını görür.',birth:'Doğum tarihini aramada göster',birthB:'Arkadaşların seni tanımasına yardım eder. Aramada herkes görür.',fQ:'Arkadaşların seni bulabilsin mi?',fB:'Aramada diğerleri resmini, adını ve kullanıcı adını görür. Ancak isteği kabul edersen arkadaş olursunuz.',fY:'Evet, bulunabilir olayım',fN:'Hayır, sadece kodla',noUser:'Önce profilinde bir kullanıcı adı belirle.',tF:'Arkadaşlar',tR:'Sıralama',fav:'Favori oyun',close:'Kapat',title:'Arkadaşlar',codeL:'ARKADAŞ KODUN',codeH:'Kodunu arkadaşlarınla paylaş – ya da onları kodlarıyla ekle.',share:'📤 Paylaş',copy:'📋 Kopyala',copied:'Kopyalandı ✓',addL:'ARKADAŞ EKLE',addPh:'Kod, örn. K7M2QX',add:'Ekle',
  listL:'ARKADAŞLARIN · {n}',empty:'Henüz arkadaş yok. Kodunu paylaş ya da bir arkadaşının kodunu gir.',online:'Online',inLobby:'{c} lobisinde',offline:'Çevrimdışı',ago:'Son görülme {t}',now:'az önce',min:'{n} dk önce',hr:'{n} sa önce',day:'{n} gün önce',
  join:'Katıl',invite:'Davet et',invited:'Davet edildi ✓',remove:'Kaldır',sure:'Emin misin?',errSelf:'Bu senin kendi kodun 😄',errNF:'Bu kodla oyuncu yok.',errDup:'Zaten arkadaşsınız.',errNet:'Bağlantı yok. Tekrar dene.',errName:'Önce profilinde adını belirle.',addedT:'{n} artık arkadaşın! 🎉',
  frqB:'arkadaşın olmak istiyor',frqY:'Kabul et',invT:'{n} seni davet ediyor!',invB:'Lobi {c} · hemen katıl',later:'Sonra',shareT:'Beni Känks’te arkadaş olarak ekle! Kodum: {c}',invMode:'ARKADAŞLARINI {c} LOBİNE DAVET ET',loading:'Yükleniyor …',tabF:'👥 Arkadaşlar',tabR:'🏆 Sıralama',rT:'BU HAFTA',rW:'{w} galibiyet · {g} oyun',rEmpty:'Bu hafta henüz kimse oynamadı. Hadi!',rKing:'👑 Haftanın kralı',rUnlucky:'😅 Şanssız',rYou:'Sen',rHint:'Profil adınla oynadığın oyunlar sayılır.'},
en:{ph:'Name or username',minL:'Enter at least 3 characters.',none:'Nobody found. Maybe they can’t be found yet. Send them your code instead.',soon:'Search isn’t switched on yet. The friend code already works.',res:'Found',reqs:'Requests · {n}',ask:'Request',asked:'Requested',isFr:'Friend ✓',reqS:'Request sent to {n}',born:'born {d}',mine:'Your friend code',mineB:'Friends can add you directly with it.',sh:'Share',cp:'Copy',qr:'QR code',find:'Can be found in search',findB:'Others see your picture, name and username.',birth:'Show birthday in search',birthB:'Helps friends recognise you. Everyone in search can see it.',fQ:'Should friends be able to find you?',fB:'Others will see your picture, name and username in search. You only become friends when you accept a request.',fY:'Yes, let them find me',fN:'No, only with a code',noUser:'Set a username in your profile first.',tF:'Friends',tR:'Leaderboard',fav:'Favourite game',close:'Close',title:'Friends',codeL:'YOUR FRIEND CODE',codeH:'Share your code with friends – or add them with their code.',share:'📤 Share',copy:'📋 Copy',copied:'Copied ✓',addL:'ADD A FRIEND',addPh:'Code, e.g. K7M2QX',add:'Add',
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
/* a small copy of the photo for friends and the search – never if you said no to showing it */
let picK='',picV='';async function myPic(){const ph=KK.get('kk_photo',''),a=KK.get('kk_pubpic','');if(!ph||a==='0'||(a!=='1'&&KK.get('kk_find','')!=='1'))return '';const k=ph.length+ph.slice(-20);if(k!==picK){picV=await KO.smallPic(ph);picK=k}return picV}
/* search: only people who said yes are listed. Under 18: found by username only, and never with a birthday. */
const norm=x=>String(x||'').toLowerCase().replace(/ß/g,'ss').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
const me2=()=>(KO.mock&&JSON.parse(sessionStorage.getItem('kk_mprof')||'null'))||KK.profile()||{};
KF.publish=async()=>{if(!KO.ok())return;const on=KK.get('kk_find','')==='1',p=me2(),was=store.get('kk_dir','');if(!on&&!was)return;let v=null;
  if(on&&p.name&&p.user){const young=KK.under18()||!p.birth;v={n:p.name,u:p.user,ul:norm(p.user),av:p.av||''};if(!young){v.nl=norm(p.name);if(KK.get('kk_findb','')==='1')v.b=p.birth}const pic=await myPic();if(pic)v.p=pic}
  const j=v?JSON.stringify(v):'';if(j===was)return;const d=await KO.db();await d.set('dir/'+KO.uid,v);store.set('kk_dir',j)};
KF.saveMe=()=>{if(started)touch().catch(()=>{});KF.publish().catch(()=>{})};
KF.search=async q=>{q=norm(q).replace(/^@/,'');const d=await KO.db(),[a,b]=await Promise.all([d.find('dir','ul',q,12),d.find('dir','nl',q,12)]),seen=new Set([KO.uid]);return a.concat(b).filter(x=>x&&typeof x.n==='string'&&typeof x.u==='string'&&!seen.has(x.id)&&seen.add(x.id)&&!(KO.isBlocked&&KO.isBlocked(x.id)))};
KF.avHTML=u=>u&&KO.picOk(u.p)?`<img src="${u.p}" alt="">`:window.KK_AV?KK_AV(u&&u.av,u&&u.n):'';
async function touch(){if(!KF.code())return;const d=await KO.db(),me=KO.me();
  await d.update('users/'+KO.uid,{n:me.name||'?',av:me.av||'',u:(KK.profile()||{}).user||'',c:KF.code(),on:true,s:KO.now(),r:room||'',st:myStats()});d.onDisc('users/'+KO.uid+'/on',false);
  const p=await myPic(),k=p?p.length+p.slice(-20):'-';if(store.get('kk_upic','')!==k){await d.set('users/'+KO.uid+'/p',p||null);store.set('kk_upic',k)}}
KF.setRoom=c=>{room=c||'';if(started)touch().catch(()=>{});if(c)listen()};
async function start(){if(started||!KO.ok()||!KF.code())return;started=true;try{const d=await KO.db();await touch();
  d.onConn(c=>{if(c)touch()});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')touch()});
  let had=null;d.watch('users/'+KO.uid+'/fr',v=>{fr=v||{};if(had)Object.keys(fr).forEach(id=>{if(!had[id]&&asked.has(id)){asked.delete(id);try{(KO.mock?sessionStorage:localStorage).setItem('kk_frq',JSON.stringify([...asked]))}catch(e){}const n=window.KO.room?KO.name(KO.room,id):'?',say=x=>KK.toast(t('addedT',{n:x||'…'}));if(n!=='?')say(n);else d.get('users/'+id+'/n').then(say,()=>say(''))}});had=Object.assign({},fr);Object.keys(unw).forEach(id=>{if(!fr[id]){unw[id]();delete unw[id];delete users[id]}});
    Object.keys(fr).forEach(id=>{if(!unw[id])unw[id]=d.watch('users/'+id,u=>{users[id]=u;paint();emit()})});paint();emit()});
  listen()}catch(e){started=false;console.error(e)}}
/* invitations and friend requests also reach players who never opened the friends list */
let hears=false;async function listen(){if(hears||!KO.ok())return;hears=true;try{const d=await KO.db();d.watch('inv/'+KO.uid,v=>{invs=v||{};showInv();paint()})}catch(e){hears=false}}
KF.start=start;
/* small API for the Friends tab */
const subs=new Set();const emit=()=>subs.forEach(f=>{try{f()}catch(e){}});
KF.sub=f=>{subs.add(f);return()=>subs.delete(f)};
KF.list=()=>Object.keys(fr).map(id=>{const u=users[id]||{},on=isOn(u);return {id,n:u.n||'…',av:u.av||'',p:u.p,on,r:on?u.r||'':'',status:on?(u.r?t('inLobby',{c:u.r}):t('online')):ago(u.s)}}).sort((a,b)=>(b.on-a.on)||String(a.n).localeCompare(String(b.n)));
KF.ready=()=>started;
/* ---------- friend request to somebody in the same lobby: they have to accept ---------- */
const asked=new Set((()=>{try{return JSON.parse((KO.mock?sessionStorage:localStorage).getItem('kk_frq')||'[]')}catch(e){return []}})());
KF.isFriend=id=>!!fr[id];KF.asked=id=>asked.has(id);
KF.request=async(id,c)=>{await ensureCode();await start();const d=await KO.db();if(fr[id])return;
  if(invs[id]&&invs[id].fr){await accept(id);return}
  const rq={n:KO.me().name||'?',av:KO.me().av||'',at:KO.now(),fr:1},pc=await myPic();if(c)rq.r=c;if(pc)rq.p=pc;const un=me2().user;if(un)rq.u=un;await d.set('inv/'+id+'/'+KO.uid,rq);asked.add(id);try{(KO.mock?sessionStorage:localStorage).setItem('kk_frq',JSON.stringify([...asked]))}catch(e){}emit()};
async function accept(id){await ensureCode();await start();const d=await KO.db();await d.set('users/'+id+'/fr/'+KO.uid,true);await d.set('users/'+KO.uid+'/fr/'+id,true);await d.set('inv/'+KO.uid+'/'+id,null);fr[id]=true;emit()}
/* ---------- add / remove / invite ---------- */
async function addFriend(code){code=cleanCode(code);const d=await KO.db();const fid=await d.get('codes/'+code);
  if(!fid)throw new Error(t('errNF'));if(fid===KO.uid)throw new Error(t('errSelf'));if(fr[fid])throw new Error(t('errDup'));
  /* their side first: only then may this phone read their name */
  await d.set('users/'+fid+'/fr/'+KO.uid,true);await d.set('users/'+KO.uid+'/fr/'+fid,true);const u=await d.get('users/'+fid);return u&&u.n||code}
KF.addByCode=async c=>{await ensureCode();await start();const n=await addFriend(c);return n};
KF.drop=fid=>{removeFriend(fid).catch(()=>{})};
async function removeFriend(fid){const d=await KO.db();await d.set('users/'+KO.uid+'/fr/'+fid,null);await d.set('users/'+fid+'/fr/'+KO.uid,null)}
async function invite(fid,c){const d=await KO.db(),me=KO.me();await d.set('inv/'+fid+'/'+KO.uid,{n:me.name||'?',av:me.av||'',r:c,at:KO.now()})}
/* ---------- status ---------- */
function myStats(){const m=KK.json('kk_mywk',{}),wk=KK._week(),gm=m.gm||{};const fav=Object.entries(m.w===wk?gm:(KK.stats().games||{})).sort((a,b)=>b[1]-a[1])[0];return {w:wk,g:m.w===wk?m.g||0:0,win:m.w===wk?m.win||0:0,fav:fav?fav[0]:''}}
let tab='f';
const isOn=u=>!!(u&&u.on&&KO.now()-(u.s||0)<6*3600e3);
function ago(ts){if(!ts)return t('offline');const m=Math.max(0,Math.round((KO.now()-ts)/60000));const w=m<2?t('now'):m<60?t('min',{n:m}):m<1440?t('hr',{n:Math.round(m/60)}):t('day',{n:Math.round(m/1440)});return t('ago',{t:w})}
/* ---------- UI ---------- */
const css=`.kf-ov{position:fixed;inset:0;z-index:75;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.5);animation:kfF .25s}
@keyframes kfF{from{opacity:0}}@keyframes kfU{from{transform:translateY(100%)}}
.kf-ov,.kf-inv,.kf-ask{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;color:#fff}
.kf-sh{box-sizing:border-box;width:100%;max-width:600px;height:calc(100svh - env(safe-area-inset-top) - 14px);display:flex;flex-direction:column;border-radius:38px 38px 0 0;overflow:hidden;background:radial-gradient(90% 260px at 15% 0,color-mix(in srgb,var(--w1,#7b2cff) 36%,transparent),transparent),radial-gradient(80% 240px at 100% 100%,color-mix(in srgb,var(--w2,#ff2d87) 18%,transparent),transparent),var(--sheet,#17142a);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 -14px 50px rgba(0,0,0,.5);animation:kfU .35s cubic-bezier(.2,.8,.2,1);touch-action:pan-y}
.kf-hd{flex:none;display:flex;align-items:center;gap:12px;padding:18px 18px 12px 22px}.kf-hd h2{margin:0;flex:1;font:800 30px/1.1 -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif;letter-spacing:-.02em}
.kf-bk{flex:none;width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.13);box-shadow:var(--rim)}.kf-bk svg{width:20px;height:20px}
.kf-body{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px 18px calc(28px + env(safe-area-inset-bottom))}
.kf-q{display:flex;align-items:center;gap:10px;height:52px;padding:0 8px 0 16px;border-radius:999px;background:rgba(255,255,255,.1);box-shadow:var(--rim)}.kf-q>svg{flex:none;width:20px;height:20px;opacity:.65}
.kf-q input{flex:1;min-width:0;height:50px;border:0;outline:0;background:none;color:#fff;font:400 17px -apple-system,Inter,system-ui,sans-serif}.kf-q input::placeholder{color:rgba(235,235,245,.5)}.kf-q input::-webkit-search-cancel-button{display:none}
.kf-q button{flex:none;width:36px;height:36px;min-height:36px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:#140a00;background:var(--y,#ffd84d)}.kf-q button svg{width:18px;height:18px}.kf-q:focus-within{box-shadow:inset 0 0 0 2px var(--y,#ffd84d)}
.kf-lb{margin:24px 4px 10px;font-size:20px;font-weight:700;letter-spacing:-.01em}.kf-lb:empty{display:none}
.kf-g{border-radius:26px;overflow:hidden;background:var(--s1,rgba(255,255,255,.085));box-shadow:var(--rim)}
.kf-f{position:relative;display:flex;align-items:center;gap:13px;min-height:68px;padding:9px 14px;box-sizing:border-box}.kf-f+.kf-f::before{content:"";position:absolute;left:75px;right:0;top:0;height:.5px;background:rgba(255,255,255,.14)}
.kf-av{position:relative;flex:none;width:48px;height:48px;border-radius:50%}.kf-av>svg,.kf-av>img,.kf-av>.kini{display:grid;width:48px;height:48px;border-radius:50%;object-fit:cover}
.kf-av>i{position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:#30d158;box-shadow:0 0 0 2.5px var(--sheet,#17142a);display:none}.kf-f.on .kf-av>i{display:block}
.kf-tx{flex:1;min-width:0}.kf-tx b{display:block;font-size:17px;font-weight:600;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kf-tx small{display:block;margin-top:1px;font-size:14px;line-height:1.3;color:rgba(235,235,245,.65);overflow-wrap:anywhere}.kf-f.on .kf-tx small{color:#4be07a}
.kf-go{flex:none;min-height:36px;padding:0 15px;border:0;border-radius:999px;font:700 15px -apple-system,Inter,system-ui,sans-serif;color:#140a00;background:var(--y,#ffd84d)}.kf-go:disabled{opacity:.6}.kf-go:active{transform:scale(.95)}
.kf-tg{flex:none;font-size:14px;font-weight:600;color:rgba(235,235,245,.65)}.kf-tg.ok{color:#4be07a}
.kf-x{flex:none;width:36px;height:36px;min-height:36px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:rgba(235,235,245,.6);background:rgba(255,255,255,.09);font:500 15px -apple-system,Inter,sans-serif}.kf-x svg{width:14px;height:14px}.kf-x.sure{width:auto;padding:0 13px;border-radius:999px;color:#fff;font-weight:700;background:#e5342b}
.kf-tabs{display:grid;grid-template-columns:1fr 1fr;gap:3px;margin-top:24px;padding:4px;border-radius:999px;background:rgba(255,255,255,.09)}.kf-tabs button{min-height:42px;border:0;border-radius:999px;color:#fff;background:none;font:600 16px -apple-system,Inter,system-ui,sans-serif}.kf-tabs button.on{background:var(--y,#ffd84d);color:#140a00}
.kf-lb.kf-ll{margin-top:18px}.kf-lb.kf-ll:empty{display:block;margin:14px 0 0}
.kf-pos{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:15px;background:rgba(255,255,255,.12)}.kf-f:nth-child(1) .kf-pos{background:linear-gradient(135deg,#ffe066,#ff9f0a);color:#140a00}.kf-f:nth-child(2) .kf-pos{background:linear-gradient(135deg,#f2f4f8,#a9b0bd);color:#140a00}.kf-f:nth-child(3) .kf-pos{background:linear-gradient(135deg,#f0b27a,#a9642e);color:#140a00}
.kf-r{gap:11px}.kf-r+.kf-r::before{left:116px}.kf-r.me{background:color-mix(in srgb,var(--y,#ffd84d) 13%,transparent)}.kf-fav{flex:none;width:44px;height:44px}.kf-fav svg{width:44px;height:44px;display:block}
.kf-empty{padding:20px 18px;text-align:center;font-size:15px;line-height:1.45;color:rgba(235,235,245,.7);text-wrap:balance}
.kf-code{padding:18px;text-align:center}.kf-code b{display:block;font:800 clamp(32px,10vw,42px)/1.1 ui-rounded,-apple-system,Inter,sans-serif;letter-spacing:.16em;text-indent:.16em;color:var(--y,#ffd84d)}.kf-code p{margin:6px 0 14px;font-size:14px;color:rgba(235,235,245,.65)}
.kf-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.kf-btns button{min-height:44px;padding:0 6px;border:0;border-radius:999px;color:#fff;background:rgba(255,255,255,.13);font:600 15px -apple-system,Inter,system-ui,sans-serif}.kf-btns button:active{transform:scale(.96)}
.kf-qr:not(:empty){width:min(56vw,210px);margin:16px auto 0;padding:14px;border-radius:22px;background:#fff}.kf-qr svg{display:block;width:100%;height:auto}
.kf-sw{display:flex;align-items:center;gap:14px;padding:12px 16px;position:relative}.kf-sw+.kf-sw::before{content:"";position:absolute;left:16px;right:0;top:0;height:.5px;background:rgba(255,255,255,.14)}.kf-sw span{flex:1;min-width:0;font-size:17px;line-height:1.25}.kf-sw small{display:block;margin-top:2px;font-size:13.5px;line-height:1.35;color:rgba(235,235,245,.65)}
.kf-sw input{flex:none;appearance:none;-webkit-appearance:none;width:51px;height:31px;margin:0;border-radius:999px;background:rgba(120,120,128,.4);position:relative;transition:background .25s}.kf-sw input::after{content:"";position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.2);transition:transform .25s cubic-bezier(.3,1.4,.5,1)}.kf-sw input:checked{background:#30d158}.kf-sw input:checked::after{transform:translateX(20px)}.kf-sw input:focus-visible{outline:2px solid var(--y);outline-offset:2px}
.kf-inv{position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);z-index:90;max-width:560px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:28px;background:color-mix(in srgb,var(--w1,#7b2cff) 26%,var(--sheet,#17142a));box-shadow:var(--rim),0 18px 40px rgba(0,0,0,.5);animation:kfD .45s cubic-bezier(.2,.9,.3,1.2)}
@keyframes kfD{from{transform:translateY(-140%)}}
.kf-ask{position:fixed;inset:0;z-index:92;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.6);animation:kfF .2s}.kf-ask>div{box-sizing:border-box;width:min(100%,390px);padding:26px 20px 18px;border-radius:36px;text-align:center;background:radial-gradient(100% 180px at 50% 0,color-mix(in srgb,var(--w1,#7b2cff) 44%,transparent),transparent),var(--sheet,#17142a);box-shadow:var(--rim),0 30px 70px rgba(0,0,0,.5)}
.kf-ask .kf-av{width:84px;height:84px;margin:0 auto 14px;box-shadow:0 0 0 4px var(--y,#ffd84d)}.kf-ask .kf-av>*{width:84px;height:84px}.kf-ask h2{margin:0;font:800 25px/1.15 -apple-system,Inter,sans-serif;text-wrap:balance}.kf-ask p{margin:10px 0 16px;font-size:16px;line-height:1.4;color:rgba(255,255,255,.8);text-wrap:balance}.kf-ask .kf-g{margin-bottom:14px;text-align:start}
.kf-ask .b{display:block;width:100%;min-height:54px;margin-top:8px;border:0;border-radius:999px;font:700 17px -apple-system,Inter,sans-serif;color:#fff;background:rgba(255,255,255,.13)}.kf-ask .b.m{background:var(--y,#ffd84d);color:#140a00}
@media (prefers-reduced-motion:reduce){.kf-ov,.kf-sh,.kf-inv,.kf-ask{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const XI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',SI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500L20.500 20.500"/></svg>',GO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const av=u=>`<div class="kf-av">${KF.avHTML(u)}<i></i></div>`;
const day=b=>{const d=new Date(b+'T12:00:00');return isNaN(d)?'':d.toLocaleDateString(L==='tr'?'tr-TR':L==='en'?'en-GB':'de-AT')};
function swipe(ov,sh,close){let y0=null,x0=0,dy=0,t0=0,drag=false;
  sh.addEventListener('touchstart',e=>{if(sh.querySelector('.kf-body').scrollTop>2||e.touches.length>1||e.target.closest('input')){y0=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;t0=Date.now();drag=false},{passive:true});
  sh.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);if(!drag){if(d>8&&dx<d)drag=true;else{if(d<-4||dx>12)y0=null;return}}
    dy=Math.max(0,d);if(e.cancelable)e.preventDefault();sh.style.transition='none';sh.style.transform='translateY('+dy+'px)'},{passive:false});
  const end=()=>{if(!drag){y0=null;return}const v=dy/Math.max(1,Date.now()-t0);y0=null;drag=false;if(dy>120||(dy>45&&v>.55))close();else{sh.style.transition='transform .28s';sh.style.transform=''}};
  sh.addEventListener('touchend',end);sh.addEventListener('touchcancel',end)}
KF.open=async(inviteRoom)=>{if(view)return;invRoom=inviteRoom||null;
  const ov=document.createElement('div');ov.className='kf-ov';ov.innerHTML=`<div class="kf-sh"><div class="kf-hd"><h2>${esc(t('title'))}</h2><button class="kf-bk" type="button" aria-label="${esc(t('close'))}">${XI}</button></div><div class="kf-body"><div class="kf-empty">${esc(t('loading'))}</div></div></div>`;
  document.body.appendChild(ov);const sh=ov.querySelector('.kf-sh');view=ov;
  const close=()=>{sh.style.transition='transform .24s cubic-bezier(.3,.7,.4,1)';sh.style.transform='translateY(105%)';ov.style.transition='opacity .24s';ov.style.opacity='0';setTimeout(()=>{ov.remove();if(view===ov)view=null},230)};
  ov.querySelector('.kf-bk').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close()});swipe(ov,sh,close);
  const me=KO.me();if(!me.name){ov.querySelector('.kf-body').innerHTML=`<div class="kf-empty">${esc(t('errName'))}</div>`;return}
  try{await ensureCode();await start()}catch(e){ov.querySelector('.kf-body').innerHTML=`<div class="kf-empty">${esc(t('errNet'))}</div>`;return}
  build();paint()};
let hits=null,hitQ='';
function build(){if(!view)return;const b=view.querySelector('.kf-body'),c=KF.code(),young=KK.under18();hits=null;
  b.innerHTML=`<form class="kf-q">${SI}<input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" placeholder="${esc(t('ph'))}" aria-label="${esc(t('ph'))}"><button type="submit" aria-label="${esc(t('ph'))}">${GO}</button></form><div class="kf-res" aria-live="polite"></div><div class="kf-rq"></div>
  ${invRoom?`<div class="kf-lb">${esc(t('invMode',{c:invRoom})).toLowerCase().replace(/^./,x=>x.toUpperCase()).replace(invRoom.toLowerCase(),invRoom)}</div>`:`<div class="kf-tabs"><button type="button" data-tab="f" class="${tab==='f'?'on':''}">${esc(t('tF'))}</button><button type="button" data-tab="r" class="${tab==='r'?'on':''}">${esc(t('tR'))}</button></div>`}
  <div class="kf-lb kf-ll"></div><div class="kf-g kf-list"></div>
  <div class="kf-lb">${esc(t('mine'))}</div><div class="kf-g kf-code"><b>${esc(c)}</b><p>${esc(t('mineB'))}</p><div class="kf-btns"><button type="button" data-a="share">${esc(t('sh'))}</button><button type="button" data-a="copy">${esc(t('cp'))}</button><button type="button" data-a="qr">${esc(t('qr'))}</button></div><div class="kf-qr"></div></div>
  <div class="kf-g" style="margin-top:16px"><label class="kf-sw"><span>${esc(t('find'))}<small>${esc(t('findB'))}</small></span><input type="checkbox" id="kfFind"${KK.get('kk_find','')==='1'?' checked':''}></label>${young?'':`<label class="kf-sw" id="kfBw"><span>${esc(t('birth'))}<small>${esc(t('birthB'))}</small></span><input type="checkbox" id="kfBirth"${KK.get('kk_findb','')==='1'?' checked':''}></label>`}</div>`;
  if(invRoom)tab='f';
  const q=s=>b.querySelector(s),inp=q('.kf-q input'),sync=()=>{const w=q('#kfBw');if(w)w.style.display=q('#kfFind').checked?'':'none'};sync();
  q('#kfFind').onchange=e=>{if(e.target.checked&&!me2().user){e.target.checked=false;KK.toast(t('noUser'));return}KK.set('kk_find',e.target.checked?'1':'0');sync();listen();KF.publish().catch(()=>KK.toast(t('soon')))};
  if(q('#kfBirth'))q('#kfBirth').onchange=e=>{KK.set('kk_findb',e.target.checked?'1':'0');KF.publish().catch(()=>KK.toast(t('soon')))};
  if(q('.kf-tabs'))q('.kf-tabs').onclick=e=>{const x=e.target.closest('[data-tab]');if(!x)return;tab=x.dataset.tab;b.querySelectorAll('.kf-tabs button').forEach(y=>y.classList.toggle('on',y===x));if(tab==='r')touch().catch(()=>{});paint()};
  /* one field for everything: a six-digit friend code adds at once, everything else searches names and usernames */
  let tm=null,run=0;const res=q('.kf-res'),msg=m=>{hits=null;res.innerHTML=m?`<p class="kf-empty">${esc(m)}</p>`:''};
  const go=async hard=>{const v=inp.value.trim(),me=++run;clearTimeout(tm);if(!v){msg('');return}if(v.replace(/^@/,'').length<3){msg(hard?t('minL'):'');return}
    if(hard&&/^[A-Z0-9]{6}$/.test(v.toUpperCase())&&!/[01IO]/.test(v.toUpperCase())){try{const d=await KO.db();if(await d.get('codes/'+v.toUpperCase())){const n=await addFriend(v);if(me!==run)return;inp.value='';inp.blur();msg('');KK.toast(t('addedT',{n}));return}}catch(x){if(me===run&&(x.message===t('errSelf')||x.message===t('errDup'))){msg(x.message);return}}}
    try{const h=await KF.search(v);if(me!==run)return;hits=h;hitQ=v;if(!h.length)msg(t('none'));else paint()}catch(x){if(me===run)msg(/permission/i.test(String(x&&(x.code||x.message)))||/index/i.test(String(x&&x.message))?t('soon'):t('errNet'))}};
  inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>go(false),450)};q('.kf-q').onsubmit=e=>{e.preventDefault();go(true)};
  q('[data-a=share]').onclick=async()=>{const txt=t('shareT',{c}),url=new URL('index.html',location.href).href.split('#')[0]+'#add='+c;if(navigator.share){try{await navigator.share({title:'Känks',text:txt,url});return}catch(x){if(x&&x.name==='AbortError')return}}cp(txt+' '+url,q('[data-a=copy]'))};
  /* friends scan this with the camera and are asked to add you */
  q('[data-a=qr]').onclick=async()=>{const h=q('.kf-qr');if(h.innerHTML){h.innerHTML='';return}
    if(!window.qrcode)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='qrcode.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}).catch(()=>{});if(!window.qrcode)return;
    const z=qrcode(0,'M');z.addData(new URL('index.html',location.href).href.split(/[?#]/)[0]+'#add='+c);z.make();h.innerHTML=z.createSvgTag({cellSize:6,margin:0,scalable:true})};
  q('[data-a=copy]').onclick=e=>cp(c,e.target);
  b.addEventListener('click',async e=>{const btn=e.target.closest('[data-f]');if(!btn)return;const fid=btn.dataset.f,a=btn.dataset.a;
    if(a==='ask'){btn.disabled=true;const h=(hits||[]).find(x=>x.id===fid);try{await KF.request(fid,room);if(asked.has(fid))KK.toast(t('reqS',{n:h?h.n:''}));paint()}catch(x){console.error(x);btn.disabled=false;KK.toast(t('errNet'))}return}
    if(a==='yes'){btn.disabled=true;const n=(invs[fid]||{}).n;try{await accept(fid);KK.toast(t('addedT',{n}))}catch(x){btn.disabled=false;KK.toast(t('errNet'))}return}
    if(a==='no'){const v=invs[fid];if(v)dismissed.add(fid+v.at);delete invs[fid];showInv();paint();try{const d=await KO.db();await d.set('inv/'+KO.uid+'/'+fid,null)}catch(x){}return}
    if(a==='join'){const u=users[fid];if(u&&u.r)location.href=KO.url('lobby.html',u.r);return}
    if(a==='inv'){btn.disabled=true;try{await invite(fid,invRoom);sent[fid]=1;btn.textContent=t('invited')}catch(x){btn.disabled=false}return}
    if(a==='rm'){if(!btn.classList.contains('sure')){btn.classList.add('sure');btn.textContent=t('sure');setTimeout(()=>{if(btn.isConnected){btn.classList.remove('sure');btn.innerHTML=XI}},2500);return}removeFriend(fid)}})}
function cp(s,btn){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>{if(btn){const o=btn.textContent;btn.textContent=t('copied');setTimeout(()=>btn.textContent=o,1500)}}).catch(()=>prompt('',s))}
function paint(){if(!view)return;const ll=view.querySelector('.kf-ll'),list=view.querySelector('.kf-list');if(!list)return;
  if(hits&&hits.length)view.querySelector('.kf-res').innerHTML=`<div class="kf-lb">${esc(t('res'))}</div><div class="kf-g">${hits.map(h=>`<div class="kf-f">${av(h)}<div class="kf-tx"><b>${esc(h.n)}</b><small>@${esc(h.u)}${/^\d{4}-\d\d-\d\d$/.test(h.b||'')?'<br>'+esc(t('born',{d:day(h.b)})):''}</small></div>${fr[h.id]?`<span class="kf-tg ok">${esc(t('isFr'))}</span>`:asked.has(h.id)?`<span class="kf-tg">${esc(t('asked'))}</span>`:`<button type="button" class="kf-go" data-f="${esc(h.id)}" data-a="ask">${esc(t('ask'))}</button>`}</div>`).join('')}</div>`;
  const rq=Object.entries(invs||{}).filter(([id,v])=>v&&v.fr&&!fr[id]&&!(KO.isBlocked&&KO.isBlocked(id))&&!dismissed.has(id+v.at));
  view.querySelector('.kf-rq').innerHTML=rq.length?`<div class="kf-lb">${esc(t('reqs',{n:rq.length}))}</div><div class="kf-g">${rq.map(([id,v])=>`<div class="kf-f">${av(v)}<div class="kf-tx"><b>${esc(v.n||'?')}</b><small>${v.u?'@'+esc(v.u):esc(t('frqB'))}</small></div><button type="button" class="kf-go" data-f="${esc(id)}" data-a="yes">${esc(t('frqY'))}</button><button type="button" class="kf-x" data-f="${esc(id)}" data-a="no" aria-label="${esc(t('later'))}">${XI}</button></div>`).join('')}</div>`:'';
  if(tab==='r'){paintRank(ll,list);return}
  const ids=Object.keys(fr).sort((a,b)=>{const A=users[a]||{},B=users[b]||{};return (isOn(B)-isOn(A))||String(A.n||'').localeCompare(String(B.n||''))});
  ll.textContent='';if(!ids.length){list.innerHTML=`<p class="kf-empty">${esc(t('empty'))}</p>`;return}
  if(list.querySelector('.sure'))return;/* do not take the question away while it is being answered */
  list.innerHTML=ids.map(id=>{const u=users[id]||{},on=isOn(u);const status=on?(u.r?t('inLobby',{c:u.r}):t('online')):ago(u.s);
    let act='';if(invRoom){act=u.r===invRoom?'':`<button type="button" class="kf-go" data-f="${id}" data-a="inv" ${sent[id]?'disabled':''}>${esc(sent[id]?t('invited'):t('invite'))}</button>`}
    else if(on&&u.r&&u.r!==room)act=`<button type="button" class="kf-go" data-f="${id}" data-a="join">${esc(t('join'))}</button>`;
    return `<div class="kf-f ${on?'on':''}">${av(u)}<div class="kf-tx"><b>${esc(u.n||'…')}</b><small>${esc(status)}</small></div>${act}<button type="button" class="kf-x" data-f="${id}" data-a="rm" aria-label="${esc(t('remove'))}">${XI}</button></div>`}).join('')}
function paintRank(ll,list){const wk=KK._week(),me=KO.me();ll.textContent=KK.lang()==='de'?'Diese Woche':KK.lang()==='tr'?'Bu hafta':'This week';
  const mine={id:KO.uid,n:me.name||'?',av:me.av,p:null,st:myStats(),you:true},ph=KK.get('kk_photo','');
  const rows=[mine].concat(Object.keys(fr).map(id=>{const u=users[id]||{};return {id,n:u.n||'…',av:u.av,p:u.p,st:u.st||{}}})).map(r=>{const s=r.st&&r.st.w===wk?r.st:{g:0,win:0,fav:''};return Object.assign(r,{g:s.g||0,win:s.win||0,fav:s.g?s.fav||'':'',lose:(s.g||0)-(s.win||0)})});
  rows.sort((a,b)=>(b.win-a.win)||(b.g-a.g)||String(a.n).localeCompare(String(b.n)));
  if(!rows.some(r=>r.g)){list.innerHTML=`<p class="kf-empty">${esc(t('rEmpty'))}<br><small>${esc(t('rHint'))}</small></p>`;return}
  const king=rows[0].win>0?rows[0].id:null,maxL=Math.max(...rows.map(r=>r.lose)),cand=maxL>0&&rows.filter(r=>r.lose===maxL).length===1?rows.find(r=>r.lose===maxL).id:null,unl=cand!==king?cand:null;
  const logo=f=>f&&window.KK_ART_G&&KK_ART_G(f)?`<div class="kf-fav" role="img" aria-label="${esc(t('fav'))}">${KK_ART(f)}</div>`:'';
  list.innerHTML=rows.map((r,i)=>`<div class="kf-f kf-r${r.you?' me':''}"><b class="kf-pos">${i+1}</b>${r.you&&ph?`<div class="kf-av"><img src="${ph}" alt=""></div>`:av(r)}<div class="kf-tx"><b>${esc(r.you?r.n+' ('+t('rYou')+')':r.n)}</b><small>${esc(t('rW',{w:r.win,g:r.g}))}${r.id===king?'<br>'+esc(t('rKing')):r.id===unl?'<br>'+esc(t('rUnlucky')):''}</small></div>${logo(r.fav)}</div>`).join('')}
setInterval(()=>{if(view)paint()},30000);
/* ---------- incoming invites ---------- */
let banner=null;
async function showInv(){const now=KO.now();const list=Object.entries(invs||{}).filter(([id,v])=>v&&(v.r||v.fr)&&!(KO.isBlocked&&KO.isBlocked(id))&&(v.fr?now-(v.at||0)<30*864e5&&!fr[id]:now-(v.at||0)<15*60e3&&v.r!==room)&&!dismissed.has(id+v.at)).sort((a,b)=>b[1].at-a[1].at);
  if(banner){banner.remove();banner=null}if(!list.length||view)return;/* the open friends window lists requests itself */const [fid,v]=list[0];
  const b=document.createElement('div');b.className='kf-inv';b.innerHTML=`${av(v)}<div class="kf-tx"><b>${esc(v.fr?v.n:t('invT',{n:v.n}))}</b><small>${esc(v.fr?t('frqB'):t('invB',{c:v.r}))}</small></div><button class="kf-go">${esc(t(v.fr?'frqY':'join'))}</button><button class="kf-x" aria-label="${esc(t('later'))}">${XI}</button>`;
  document.body.appendChild(b);banner=b;if(KK.vib()&&navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}
  const drop=async()=>{dismissed.add(fid+v.at);b.remove();if(banner===b)banner=null;try{const d=await KO.db();await d.set('inv/'+KO.uid+'/'+fid,null)}catch(e){}};
  b.querySelector('.kf-go').onclick=async()=>{if(v.fr){b.querySelector('.kf-go').disabled=true;try{await accept(fid);KK.toast(t('addedT',{n:v.n}))}catch(e){KK.toast(t('errNet'))}await drop();return}await drop();location.href=KO.url('lobby.html',v.r)};b.querySelector('.kf-x').onclick=drop}
/* auto start when the player already uses friends */
if(KF.code()&&KO.ok())setTimeout(start,600);
/* people who can be found also hear about requests without having opened this window before */
if(KK.get('kk_find','')==='1'&&KO.ok())setTimeout(()=>{listen();KF.publish().catch(()=>{})},900);
/* asked once on the home screen */
KF.askFind=()=>{const p=me2();if(KK.get('kk_find','')||!p.name||!p.user||!KO.ok()||document.querySelector('.kf-ask,.onb'))return;const o=document.createElement('div');o.className='kf-ask';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');const ph=KK.get('kk_photo','');
  o.innerHTML=`<div><div class="kf-av">${ph?`<img src="${ph}" alt="">`:KF.avHTML({n:p.name,av:p.av})}</div><h2>${esc(t('fQ'))}</h2><p>${esc(t('fB'))}</p>${KK.under18()||!p.birth?'':`<div class="kf-g"><label class="kf-sw"><span>${esc(t('birth'))}<small>${esc(t('birthB'))}</small></span><input type="checkbox"></label></div>`}<button type="button" class="b m">${esc(t('fY'))}</button><button type="button" class="b">${esc(t('fN'))}</button></div>`;
  const [y,n]=o.querySelectorAll('.b');y.onclick=()=>{const c=o.querySelector('input');KK.set('kk_find','1');KK.set('kk_findb',c&&c.checked?'1':'0');o.remove();listen();KF.publish().catch(()=>{})};n.onclick=()=>{KK.set('kk_find','0');o.remove()};document.body.appendChild(o)};
if(/(^|\/)(index\.html)?$/.test(location.pathname)&&!navigator.webdriver)setTimeout(()=>{if(!document.querySelector('.sheet:not(.hide),.ksh,.gcov,.intro:not(.hide)'))KF.askFind()},2600);
})();
