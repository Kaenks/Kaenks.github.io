(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
de:{newL:'Neue Lobby',newLB:'Erstellen, Code teilen, losspielen.',title:'Online spielen',tag:'Jeder spielt am eigenen Handy.',youT:'DU',namePh:'Dein Name…',create:'Lobby erstellen',or:'ODER',codeT:'Hast du einen Code?',join:'Beitreten',
  notReady:'Der Online-Modus wird gerade eingerichtet und ist bald verfügbar. 🛠️',errName:'Gib zuerst deinen Namen ein.',errCode:'Der Code hat 4 Zeichen.',errNF:'Keine Lobby mit diesem Code gefunden.',errNet:'Keine Verbindung. Prüf dein Internet und versuch es nochmal.',errPerm:'Der Server lehnt den Zugriff ab (Firebase-Regeln fehlen).',errTO:'Der Server antwortet nicht (Datenbank nicht erreichbar).',errFull:'Die Lobby ist voll (max. 16).',
  codeShow:'LOBBY-CODE',codeHint:'Freunde geben diesen Code in Känks ein – oder du schickst ihnen den Link.',share:'Link teilen',copy:'Kopieren',copied:'Kopiert ✓',plT:'SPIELER · {n}',host:'Host',you:'Du',
  tvB:'📺 Auf Fernseher zeigen',tvT:'Auf Fernseher zeigen',tvH:'Öffne am Fernseher im Browser kaenks.github.io/app/tv.html und gib den Code ein, der dort steht.',tvPh:'TV-Code',tvGo:'Verbinden',tvOk:'Fernseher verbunden ✓',tvNF:'Diesen TV-Code gibt es nicht.',gameT:'SPIEL',soon:'16 Spiele laufen online.',startG:'Spiel starten',errMin:'Ihr braucht mindestens 2 Spieler.',waitT:'Warte, bis {n} ein Spiel startet …',leave:'Lobby verlassen',frInv:'Freunde einladen',frOpen:'Meine Freunde',shareT:'Komm in meine Känks-Lobby! Code: {c}',gone:'Diese Lobby gibt es nicht mehr.',qrB:'QR-Code zeigen',qrT:'Mit der Handykamera scannen – und schon bist du drin.',qrX:'Fertig',errBan:'Du wurdest aus dieser Lobby entfernt.',blk:'blockiert',aReport:'Melden',aBlock:'Blockieren',aUnblock:'Nicht mehr blockieren',aKick:'Aus der Lobby werfen',aCancel:'Abbrechen',rWhy:'Warum meldest du {n}?',frA:'Freund',frF:'Freund hinzufügen',frW:'Angefragt',frY:'Freund ✓',frS:'Anfrage an {n} gesendet',rPic:'Unangemessenes Bild',rName:'Unangemessener Name',rBeh:'Beleidigend / belästigend',rOther:'Etwas anderes',rDone:'Danke! Deine Meldung ist angekommen.',bDone:'{n} ist blockiert.',bHint:'Blockierte Spieler wirfst du als Host automatisch raus. Ihre Reaktionen und Einladungen siehst du nicht mehr.',kDone:'{n} wurde entfernt.',errAct:'Das hat nicht geklappt. Versuch es nochmal.'},
tr:{newL:'Yeni lobi',newLB:'Oluştur, kodu paylaş, oyna.',title:'Online oyna',tag:'Herkes kendi telefonunda oynar.',youT:'SEN',namePh:'Adın…',create:'Lobi oluştur',or:'VEYA',codeT:'Kodun var mı?',join:'Katıl',
  notReady:'Online mod şu anda hazırlanıyor ve yakında kullanılabilir. 🛠️',errName:'Önce adını yaz.',errCode:'Kod 4 karakter.',errNF:'Bu kodla bir lobi bulunamadı.',errNet:'Bağlantı yok. İnternetini kontrol edip tekrar dene.',errPerm:'Sunucu erişimi reddediyor (Firebase kuralları eksik).',errTO:'Sunucu yanıt vermiyor (veritabanına ulaşılamıyor).',errFull:'Lobi dolu (en fazla 16).',
  codeShow:'LOBİ KODU',codeHint:'Arkadaşların bu kodu Känks’e girer – ya da onlara bağlantıyı gönder.',share:'Bağlantıyı paylaş',copy:'Kopyala',copied:'Kopyalandı ✓',plT:'OYUNCULAR · {n}',host:'Host',you:'Sen',
  tvB:'📺 Televizyonda göster',tvT:'Televizyonda göster',tvH:'Televizyonun tarayıcısında kaenks.github.io/app/tv.html adresini aç ve orada yazan kodu gir.',tvPh:'TV kodu',tvGo:'Bağlan',tvOk:'Televizyon bağlandı ✓',tvNF:'Bu TV kodu yok.',gameT:'OYUN',soon:'16 oyun online oynanır.',startG:'Oyunu başlat',errMin:'En az 2 oyuncu gerekli.',waitT:'{n} bir oyun başlatana kadar bekle …',leave:'Lobiden çık',frInv:'Arkadaşlarını davet et',frOpen:'Arkadaşlarım',shareT:'Känks lobime gel! Kod: {c}',gone:'Bu lobi artık yok.',qrB:'QR kodu göster',qrT:'Telefon kamerasıyla tara – hemen lobiye gir.',qrX:'Tamam',errBan:'Bu lobiden çıkarıldın.',blk:'engellendi',aReport:'Şikâyet et',aBlock:'Engelle',aUnblock:'Engeli kaldır',aKick:'Lobiden at',aCancel:'Vazgeç',rWhy:'{n} neden şikâyet ediyorsun?',frA:'Arkadaş',frF:'Arkadaş ekle',frW:'İstendi',frY:'Arkadaş ✓',frS:'{n} için istek gönderildi',rPic:'Uygunsuz resim',rName:'Uygunsuz isim',rBeh:'Hakaret / taciz',rOther:'Başka bir şey',rDone:'Teşekkürler! Şikâyetin bize ulaştı.',bDone:'{n} engellendi.',bHint:'Host olduğunda engellediğin oyuncular otomatik atılır. Tepkilerini ve davetlerini artık görmezsin.',kDone:'{n} çıkarıldı.',errAct:'Olmadı. Tekrar dene.'},
en:{newL:'New lobby',newLB:'Create it, share the code, play.',title:'Play online',tag:'Everyone plays on their own phone.',youT:'YOU',namePh:'Your name…',create:'Create lobby',or:'OR',codeT:'Got a code?',join:'Join',
  notReady:'Online mode is being set up and will be available soon. 🛠️',errName:'Enter your name first.',errCode:'The code has 4 characters.',errNF:'No lobby found with this code.',errNet:'No connection. Check your internet and try again.',errPerm:'The server refuses access (Firebase rules missing).',errTO:'The server does not respond (database not reachable).',errFull:'The lobby is full (max. 16).',
  codeShow:'LOBBY CODE',codeHint:'Friends enter this code in Känks – or send them the link.',share:'Share link',copy:'Copy',copied:'Copied ✓',plT:'PLAYERS · {n}',host:'Host',you:'You',
  tvB:'📺 Show on TV',tvT:'Show on TV',tvH:'On the TV, open kaenks.github.io/app/tv.html in the browser and enter the code shown there.',tvPh:'TV code',tvGo:'Connect',tvOk:'TV connected ✓',tvNF:'This TV code doesn’t exist.',gameT:'GAME',soon:'16 games work online.',startG:'Start game',errMin:'You need at least 2 players.',waitT:'Waiting for {n} to start a game …',leave:'Leave lobby',frInv:'Invite friends',frOpen:'My friends',shareT:'Join my Känks lobby! Code: {c}',gone:'This lobby no longer exists.',qrB:'Show QR code',qrT:'Scan with your phone camera – and you’re in.',qrX:'Done',errBan:'You were removed from this lobby.',blk:'blocked',aReport:'Report',aBlock:'Block',aUnblock:'Unblock',aKick:'Remove from lobby',aCancel:'Cancel',rWhy:'Why are you reporting {n}?',frA:'Friend',frF:'Add friend',frW:'Requested',frY:'Friend ✓',frS:'Request sent to {n}',rPic:'Inappropriate picture',rName:'Inappropriate name',rBeh:'Insulting / harassing',rOther:'Something else',rDone:'Thanks! Your report was sent.',bDone:'{n} is blocked.',bHint:'If you’re the host, blocked players are removed automatically. You no longer see their reactions or invites.',kDone:'{n} was removed.',errAct:'That didn’t work. Please try again.'}};
const L=KK.lang(),t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
document.documentElement.lang=L;
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip));
const GN={take:{de:'Hot Takes',tr:'Hot Takes',en:'Hot Takes',page:'take.html',min:3},wolf:{de:'Werwolf',tr:'Vampir Köylü',en:'Werewolf',page:'wolf.html',min:4},draw:{de:'Doodle King',tr:'Doodle King',en:'Doodle King',page:'draw.html',min:2},slf:{de:'Stopp!',tr:'Dur!',en:'Stop!',page:'slf.html',min:2},tod:{de:'Wahrheit oder Pflicht',tr:'Doğruluk mu cesaret mi',en:'Truth or dare',page:'tod.html',min:2},chain:{de:'Kategorien-Kette',tr:'Kategori Zinciri',en:'Category Chain',page:'chain.html',min:2},imp:{de:'Impostor',tr:'Impostor',en:'Impostor',page:'impostor.html',min:3},rather:{de:'Wer würde eher…?',tr:'Hangimiz…?',en:'Who’s most likely to…?',page:'rather.html',min:3},lie:{de:'Lügendetektor',tr:'Yalan Makinesi',en:'Lie Detector',page:'lie.html',min:2},wave:{de:'Gedankenwelle',tr:'Aynı Dalga',en:'Same Wave',page:'wave.html',min:3},pan:{de:'Quiet Cinema',tr:'Quiet Cinema',en:'Charades',page:'mime-on.html',min:2},never:{de:'Ich hab noch nie…',tr:'Daha önce hiç…',en:'Never have I ever',page:'never.html',min:2},guess:{de:'Schätz mal!',tr:'Tahmin Et!',en:'Guess it!',page:'guess.html',min:2},emoji:{de:'Emoji-Rätsel',tr:'Emoji Bilmecesi',en:'Emoji Riddles',page:'emoji.html',min:2},hot:{de:'Heißer Stuhl',tr:'Sıcak Koltuk',en:'Hot Seat',page:'hot.html',min:2},bomb:{de:'Bombe',tr:'Bomba',en:'Bomb',page:'bomb.html',min:2}};
const AVS=['imp','pan','who','bomb','tabu','tod','chain','emoji','wave','lie','hot','guess'];
const G0=new URLSearchParams(location.search).get('g');let me=KO.me(),code=KO.code,room=null,unw=null,sel=(g=>GN[g]?g:'tod')(new URLSearchParams(location.search).get('g')),leaving=false,preview=false;const kicking={};
if(window.KK_FACES&&!KK_FACES.isF(me.av)&&!KK_FACES.isArt(me.av))me.av=KK_FACES.of(me.av,me.name);
function paintMe(){$('meAv').innerHTML=KK_AV(me.av,me.name)}
$('meName').value=me.name;paintMe();$('meBox').classList.toggle('hide',!!me.name);$('codeIn').setAttribute('aria-label',t('codeT'));
$('codeIn').oninput=()=>{const v=KO.clean($('codeIn').value);if($('codeIn').value!==v)$('codeIn').value=v;if(v.length===4&&me.name&&!$('join').disabled){$('codeIn').blur();doJoin(v)}};
const TO=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms||9000))]);
const why=e=>{const m=String(e&&(e.code||e.message)||e);return /permission/i.test(m)?t('errPerm'):/timeout/i.test(m)?t('errTO'):t('errNet')};
const busy=(b,on)=>{b.disabled=on;b.style.opacity=on?.6:''};
function needName(){$('meName').value||$('meBox').classList.remove('hide');me.name=KK.cleanName($('meName').value);if(!me.name){$('err').textContent=t('errName');$('meName').focus();return false}KO.saveMe(me.name,me.av);return true}
if(!KO.ok()){$('notReady').classList.remove('hide');$('startUi').classList.add('hide')}
$('create').onclick=async()=>{if(!needName())return;$('err').textContent='';busy($('create'),true);
  try{code=await TO(KO.create());if(new URLSearchParams(location.search).get('g')===sel)KO.setMeta(code,{game:sel});enter()}catch(e){console.error(e);$('err').textContent=why(e)}busy($('create'),false)};
async function doJoin(c){$('err').textContent='';if(!needName())return;if(!c||c.length!==4){$('err').textContent=t('errCode');return}busy($('join'),true);
  try{const d=await TO(KO.db());const r=await TO(d.get('rooms/'+c));if(!r||!r.meta)throw new Error('notfound');if(!(r.players&&r.players[KO.uid])&&KO.players(r).length>=16){$('err').textContent=t('errFull');busy($('join'),false);return}
    await TO(KO.join(c,r));code=c;enter()}catch(e){if(preview){preview=false;room=null;$('vRoom').classList.add('hide');$('vStart').classList.remove('hide')}$('err').textContent=e.message==='notfound'?t('errNF'):e.message==='banned'?t('errBan'):why(e);code=null}busy($('join'),false)}
$('join').onclick=()=>doJoin(KO.clean($('codeIn').value));
$('codeIn').onkeydown=e=>{if(e.key==='Enter')$('join').click()};
function enter(){preview=false;KO.askPic(code);setTimeout(tvAuto,600);KO.remember(code);KO.watchNet();if(window.KF)KF.setRoom(code);$('vStart').classList.add('hide');$('vRoom').classList.remove('hide');$('rCode').textContent=code;
  try{const u=new URL(location.href);u.searchParams.set('room',code);history.replaceState(null,'',u.href)}catch(e){}
  if(unw)unw();KO.watch(code,r=>{room=r;KO.heal(code,r);paint()}).then(u=>unw=u)}
let plH='',plN=0,gmH='';
/* friend button: 0 = yourself or blocked, 1 = can be asked, 2 = asked, 3 = friend */
const frSt=id=>id===KO.uid||KO.isBlocked(id)||!window.KF||!KF.request?0:KF.isFriend(id)?3:KF.asked(id)?2:1;
const frBtn=id=>{const s=frSt(id);return s===1?`<button type="button" class="frb1" data-fr="${esc(id)}">＋ ${esc(t('frA'))}</button>`:s?`<span class="tg ${s===3?'you':'ask'}">${esc(t(s===3?'frY':'frW'))}</span>`:''};
function paint(){if(leaving)return;if(!room||!room.meta){$('vRoom').classList.add('hide');$('vStart').classList.remove('hide');$('err').textContent=t('gone');code=null;KO.forget();return}
  if(!(room.players&&room.players[KO.uid])){if(room.ban&&room.ban[KO.uid]){if(unw)unw();unw=null;if(window.KF)KF.setRoom('');$('vRoom').classList.add('hide');$('vStart').classList.remove('hide');$('err').textContent=t('errBan');document.querySelectorAll('#koBadge,#koRx').forEach(x=>x.remove());code=null;try{const u=new URL(location.href);u.searchParams.delete('room');history.replaceState(null,'',u.href)}catch(e){}return}/* rejoining after a short disconnect */KO.join(code).catch(()=>{});return}
  if(room.meta.status==='play'&&GN[room.meta.game]){KK.go(KO.url(GN[room.meta.game].page,code));return}
  if(!preview){
  KO.autoHost(code,room);KO.badge(code,room);KO.reactions(code,room)}
  const ps=KO.players(room),host=KO.isHost(room),hn=KO.name(room,room.meta.host);
  if(host)ps.forEach(p=>{if(p.id!==KO.uid&&KO.isBlocked(p.id)&&!kicking[p.id]){kicking[p.id]=1;KO.kick(code,p.id).catch(()=>{delete kicking[p.id]})}});
  $('plT').textContent=t('plT',{n:ps.length});
  {const h=ps.map(p=>`<div class="p ${p.on?'':'off'}${p.id!==KO.uid?' tap':''}" data-id="${esc(p.id)}"><div class="av">${KO.avHTML(room,p)}<i></i></div><b>${esc(p.name||'?')}</b>${frBtn(p.id)}${p.id===room.meta.host?`<span class="tg">${t('host')}</span>`:''}${p.id===KO.uid?`<span class="tg you">${t('you')}</span>`:''}${KO.isBlocked(p.id)?`<span class="tg blk">${t('blk')}</span>`:''}</div>`).join('');const k=ps.map(p=>[p.id,p.name,p.on,p.av,KO.pic(room,p.id).length,p.id===room.meta.host,KO.isBlocked(p.id),frSt(p.id)].join()).join('|');if(k!==plH){plH=k;$('pl').innerHTML=h;$('pl').classList.toggle('still',plN>=ps.length);plN=ps.length}}
  if(room.meta.game&&GN[room.meta.game])sel=room.meta.game;
  {const k=[sel,host,L].join();if(k!==gmH){gmH=k;$('games').innerHTML=Object.keys(GN).sort((x,y)=>(y===G0)-(x===G0)).map(g=>`<button data-g="${g}" class="${g===sel?'on':''}" ${host?'':'disabled'}>${KK_ART(g)}<span>${esc(GN[g][L])}</span></button>`).join('')}}
  $('hostDock').classList.toggle('hide',!host);$('waitB').classList.toggle('hide',host);$('waitT').textContent=t('waitT',{n:hn})}
$('games').onclick=e=>{const b=e.target.closest('[data-g]');if(!b||!KO.isHost(room))return;sel=b.dataset.g;KO.setMeta(code,{game:sel});paint()};
$('startG').onclick=async()=>{if(!KO.isHost(room))return;const ps=KO.players(room).filter(p=>p.on);if(ps.length<(GN[sel].min||2)){$('err2').textContent=t('errMin').replace('2',GN[sel].min||2);return}$('err2').textContent='';
  busy($('startG'),true);const d=await KO.db();await d.set('rooms/'+code+'/st',null);await KO.setMeta(code,{game:sel,status:'play',cfg:null,pen:null});busy($('startG'),false)};
$('share').onclick=async()=>{const url=KO.shareUrl(code),txt=t('shareT',{c:code});if(navigator.share){try{await navigator.share({title:'Känks',text:txt,url});return}catch(e){if(e&&e.name==='AbortError')return}}copy(txt+' '+url)};
function copy(s){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>{$('copy').textContent=t('copied');setTimeout(()=>$('copy').textContent=t('copy'),1600)}).catch(()=>{prompt('',s)})}
$('copy').onclick=()=>copy(KO.shareUrl(code));
/* TV: the phone sends this lobby to a TV that shows tv.html – the same way a friend invitation travels */
const tvQ=new URLSearchParams(location.search).get('tv');if(tvQ)try{sessionStorage.setItem('kk_tvq',tvQ)}catch(e){}
async function sendTV(c){c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);if(c.length!==6||!code)return false;const d=await KO.db(),to=await d.get('codes/'+c);if(!to)return false;const m=KO.me();
  await d.set('inv/'+to+'/'+KO.uid,{n:m.name||'?',av:m.av||'',r:code,at:KO.now(),tv:1});try{sessionStorage.removeItem('kk_tvq');localStorage.setItem('kk_tvlast',c)}catch(e){}return true}
const tvAuto=()=>{let q=null;try{q=sessionStorage.getItem('kk_tvq')}catch(e){}if(q&&code)sendTV(q).then(ok=>KK.toast(ok?t('tvOk'):t('tvNF')))};
$('tvBtn').onclick=()=>{if(!code)return;let last='';try{last=localStorage.getItem('kk_tvlast')||''}catch(e){}const o=document.createElement('div');o.className='qrsh';
  o.innerHTML=`<div class="card tvc"><div style="font-size:44px;line-height:1">📺</div><b>${esc(t('tvT'))}</b><p>${esc(t('tvH'))}</p><input id="tvIn" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t('tvPh'))}" value="${esc(last)}"><p class="tve" id="tvE" role="alert"></p><button type="button" id="tvGo">${esc(t('tvGo'))}</button></div>`;
  document.body.appendChild(o);const i=o.querySelector('#tvIn');i.focus();
  const go=async()=>{const b=o.querySelector('#tvGo');b.disabled=true;let ok=false;try{ok=await sendTV(i.value)}catch(e){}b.disabled=false;if(ok){o.remove();KK.toast(t('tvOk'))}else o.querySelector('#tvE').textContent=t('tvNF')};
  o.querySelector('#tvGo').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()};o.onclick=e=>{if(e.target===o)o.remove()}};
/* QR code: friends scan it with the camera and land in this lobby */
$('qrBtn').onclick=()=>{if(!code||!window.qrcode)return;let svg='';try{const q=qrcode(0,'M');q.addData(KO.shareUrl(code));q.make();svg=q.createSvgTag({cellSize:8,margin:0,scalable:true})}catch(e){return}
  const o=document.createElement('div');o.className='qrsh';o.innerHTML=`<div class="card"><div class="qr">${svg}</div><b>${esc(code)}</b><p>${esc(t('qrT'))}</p><button type="button">${esc(t('qrX'))}</button></div>`;
  o.onclick=e=>{if(e.target===o||e.target.closest('button'))o.remove()};document.body.appendChild(o)};
$('leave').onclick=()=>{leaving=true;$('leave').disabled=true;$('leave').textContent='…';KO.quit(code)};
$('back').onclick=()=>{if(code&&!$('vRoom').classList.contains('hide'))KO.quitAsk(code);else location.href='index.html#online'};
if(window.KF&&KF.sub)KF.sub(()=>{if(code&&room)paint()});
$('frInv').onclick=()=>{if(!needName2())return;window.KF&&KF.open(code)};
$('frOpen').onclick=async()=>{if(!needName())return;$('err').textContent='';const b=$('frOpen');busy(b,true);
  try{code=await TO(KO.create());enter();setTimeout(()=>window.KF&&KF.open(code),350)}catch(e){console.error(e);$('err').textContent=why(e)}busy(b,false)};
function needName2(){if(!KO.me().name){KO.saveMe(me.name||'',me.av)}return true}
if(!KO.ok())$('frOpen').classList.add('hide');
/* ---------- tap a player: report, block, remove (host) ---------- */
{const st=document.createElement('style');st.textContent=`.pl .p.tap{cursor:pointer}.pl .p.tap:active{background:rgba(255,255,255,.06)}.pl .p .tg.blk{background:rgba(255,69,58,.18);color:#ff453a}
.ksh{position:fixed;inset:0;z-index:80;display:flex;align-items:flex-end;justify-content:center;padding:10px 10px calc(10px + env(safe-area-inset-bottom));background:rgba(0,0,0,.45);animation:kshF .2s ease}
.ksh .in{width:100%;max-width:440px;display:grid;gap:8px;animation:kshU .32s cubic-bezier(.2,.9,.3,1)}
.ksh .grp{border-radius:22px;overflow:hidden;background:rgba(44,44,50,.78);border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 20px 50px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%)}
.ksh h3{margin:0;padding:14px 18px 10px;text-align:center;font:600 13px var(--sf,system-ui);color:rgba(235,235,245,.6)}
.ksh button{display:block;width:100%;min-height:56px;padding:0 18px;border:0;border-top:1px solid rgba(255,255,255,.1);background:none;color:#0a84ff;font:500 19px var(--sf,system-ui)}
.ksh button.red{color:#ff453a}.ksh .grp.c button{border:0;font-weight:600}.ksh p{margin:0;padding:0 18px 12px;text-align:center;font:400 13px var(--sf,system-ui);color:rgba(235,235,245,.6)}
@keyframes kshF{from{opacity:0}}@keyframes kshU{from{transform:translateY(110%)}}`;document.head.appendChild(st)}
function sheet(title,items,hint){return new Promise(res=>{const o=document.createElement('div');o.className='ksh';
  o.innerHTML=`<div class="in"><div class="grp"><h3>${esc(title)}</h3>${hint?`<p>${esc(hint)}</p>`:''}${items.map((it,i)=>`<button type="button" data-i="${i}" class="${it.red?'red':''}">${esc(it.t)}</button>`).join('')}</div><div class="grp c"><button type="button" data-i="-1">${esc(t('aCancel'))}</button></div></div>`;
  const done=v=>{o.remove();res(v)};o.onclick=e=>{const b=e.target.closest('[data-i]');if(b)done(+b.dataset.i);else if(e.target===o)done(-1)};document.body.appendChild(o)})}
const say=m=>{if(KK.toast)KK.toast(m);else $('err2').textContent=m};
const askFr=async(id,b)=>{if(b)b.disabled=true;try{await KF.request(id,code);if(KF.asked(id))say(t('frS',{n:KO.name(room,id)}))}catch(x){console.error(x);say(t('errAct'));if(b)b.disabled=false}};
$('pl').onclick=async e=>{const fb=e.target.closest('[data-fr]');if(fb){askFr(fb.dataset.fr,fb);return}const row=e.target.closest('.p.tap');if(!row||!room||!code)return;const id=row.dataset.id,nm=KO.name(room,id),host=KO.isHost(room),bl=KO.isBlocked(id);
  const acts=[...(frSt(id)===1?[{t:'＋ '+t('frF'),k:'fr'}]:[]),{t:t('aReport'),k:'rep',red:true},{t:bl?t('aUnblock'):t('aBlock'),k:bl?'unb':'blk',red:!bl}];if(host)acts.push({t:t('aKick'),k:'kick',red:true});
  const i=await sheet(nm,acts);if(i<0)return;const k=acts[i].k;
  if(k==='fr'){askFr(id);return}
  try{if(k==='rep'){const rs=[['name',t('rName')],['pic',t('rPic')],['beh',t('rBeh')],['other',t('rOther')]];const j=await sheet(t('rWhy',{n:nm}),rs.map(r=>({t:r[1]})));if(j<0)return;await KO.report(code,id,nm,rs[j][0]);say(t('rDone'));
      const j2=await sheet(nm,[{t:t('aBlock'),red:true}],t('bHint'));if(j2===0&&!KO.isBlocked(id)){KO.block(id,nm);if(window.KF&&KF.drop)KF.drop(id);if(KO.isHost(room))await KO.kick(code,id);say(t('bDone',{n:nm}))}}
    else if(k==='blk'){KO.block(id,nm);if(window.KF&&KF.drop)KF.drop(id);if(host)await KO.kick(code,id);say(t('bDone',{n:nm}))}
    else if(k==='unb'){KO.unblock(id)}
    else if(k==='kick'){await KO.kick(code,id);say(t('kDone',{n:nm}))}}catch(err){console.error(err);say(t('errAct'))}
  paint()};
/* deep link ?room=XXXX */
const wait5=p=>{document.body.classList.add('lwait');p.finally(()=>document.body.classList.remove('lwait'))};
if(KO.ok()&&code){const c=code;code=null;if(me.name){const k=KO.kept(c);
  if(k){KO.uid=k.uid;code=c;room=k.r;preview=true;plN=99;$('vStart').classList.add('hide');$('vRoom').classList.remove('hide');$('rCode').textContent=c;paint();doJoin(c)}else wait5(doJoin(c))}else{$('codeIn').value=c;$('meName').focus()}}
else if(KO.ok()&&me.name&&new URLSearchParams(location.search).get('new')){try{const u=new URL(location.href);u.searchParams.delete('new');history.replaceState(null,'',u.href)}catch(e){}wait5($('create').onclick())}
})();
