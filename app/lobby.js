(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
de:{newL:'Neue Lobby',newLB:'Du bekommst einen Code – deine Freunde treten damit bei, jeder am eigenen Handy.',title:'Online spielen',tag:'Jeder spielt am eigenen Handy mit. Nur wer dran ist, kann tippen – und alle sehen live, was passiert.',youT:'DU',namePh:'Dein Name…',create:'Lobby erstellen',or:'ODER',codeT:'CODE EINGEBEN',join:'Beitreten',
  notReady:'Der Online-Modus wird gerade eingerichtet und ist bald verfügbar. 🛠️',errName:'Gib zuerst deinen Namen ein.',errCode:'Der Code hat 4 Zeichen.',errNF:'Keine Lobby mit diesem Code gefunden.',errNet:'Keine Verbindung. Prüf dein Internet und versuch es nochmal.',errPerm:'Der Server lehnt den Zugriff ab (Firebase-Regeln fehlen).',errTO:'Der Server antwortet nicht (Datenbank nicht erreichbar).',errFull:'Die Lobby ist voll (max. 16).',
  codeShow:'LOBBY-CODE',codeHint:'Freunde geben diesen Code in Känks ein – oder du schickst ihnen den Link.',share:'Link teilen',copy:'Kopieren',copied:'Kopiert ✓',plT:'SPIELER · {n}',host:'Host',you:'Du',
  gameT:'SPIEL',soon:'7 Spiele laufen online – weitere folgen.',startG:'Spiel starten',errMin:'Ihr braucht mindestens 2 Spieler.',waitT:'Warte, bis {n} ein Spiel startet …',leave:'Lobby verlassen',frInv:'Freunde einladen',frOpen:'Meine Freunde',shareT:'Komm in meine Känks-Lobby! Code: {c}',gone:'Diese Lobby gibt es nicht mehr.'},
tr:{newL:'Yeni lobi',newLB:'Bir kod alırsın – arkadaşların bununla katılır, herkes kendi telefonunda.',title:'Online oyna',tag:'Herkes kendi telefonundan katılır. Sadece sırası gelen dokunabilir – herkes canlı olarak görür.',youT:'SEN',namePh:'Adın…',create:'Lobi oluştur',or:'VEYA',codeT:'KODU GİR',join:'Katıl',
  notReady:'Online mod şu anda hazırlanıyor ve yakında kullanılabilir. 🛠️',errName:'Önce adını yaz.',errCode:'Kod 4 karakter.',errNF:'Bu kodla bir lobi bulunamadı.',errNet:'Bağlantı yok. İnternetini kontrol edip tekrar dene.',errPerm:'Sunucu erişimi reddediyor (Firebase kuralları eksik).',errTO:'Sunucu yanıt vermiyor (veritabanına ulaşılamıyor).',errFull:'Lobi dolu (en fazla 16).',
  codeShow:'LOBİ KODU',codeHint:'Arkadaşların bu kodu Känks’e girer – ya da onlara bağlantıyı gönder.',share:'Bağlantıyı paylaş',copy:'Kopyala',copied:'Kopyalandı ✓',plT:'OYUNCULAR · {n}',host:'Host',you:'Sen',
  gameT:'OYUN',soon:'7 oyun online – daha fazlası yolda.',startG:'Oyunu başlat',errMin:'En az 2 oyuncu gerekli.',waitT:'{n} bir oyun başlatana kadar bekle …',leave:'Lobiden çık',frInv:'Arkadaşlarını davet et',frOpen:'Arkadaşlarım',shareT:'Känks lobime gel! Kod: {c}',gone:'Bu lobi artık yok.'},
en:{newL:'New lobby',newLB:'You get a code – your friends join with it, everyone on their own phone.',title:'Play online',tag:'Everyone plays on their own phone. Only the player whose turn it is can tap – and everyone sees it live.',youT:'YOU',namePh:'Your name…',create:'Create lobby',or:'OR',codeT:'ENTER CODE',join:'Join',
  notReady:'Online mode is being set up and will be available soon. 🛠️',errName:'Enter your name first.',errCode:'The code has 4 characters.',errNF:'No lobby found with this code.',errNet:'No connection. Check your internet and try again.',errPerm:'The server refuses access (Firebase rules missing).',errTO:'The server does not respond (database not reachable).',errFull:'The lobby is full (max. 16).',
  codeShow:'LOBBY CODE',codeHint:'Friends enter this code in Känks – or send them the link.',share:'Share link',copy:'Copy',copied:'Copied ✓',plT:'PLAYERS · {n}',host:'Host',you:'You',
  gameT:'GAME',soon:'7 games work online – more are coming.',startG:'Start game',errMin:'You need at least 2 players.',waitT:'Waiting for {n} to start a game …',leave:'Leave lobby',frInv:'Invite friends',frOpen:'My friends',shareT:'Join my Känks lobby! Code: {c}',gone:'This lobby no longer exists.'}};
const L=KK.lang(),t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
document.documentElement.lang=L;
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip));
const GN={slf:{de:'Stopp!',tr:'Dur!',en:'Stop!',page:'slf.html',min:2},tod:{de:'Wahrheit oder Pflicht',tr:'Doğruluk mu cesaret mi',en:'Truth or dare',page:'tod.html',min:2},chain:{de:'Kategorien-Kette',tr:'Kategori Zinciri',en:'Category Chain',page:'chain.html',min:2},imp:{de:'Impostor',tr:'Impostor',en:'Impostor',page:'impostor.html',min:3},rather:{de:'Wer würde eher…?',tr:'Kim daha çok…?',en:'Who would rather…?',page:'rather.html',min:3},lie:{de:'Lügendetektor',tr:'Yalan Makinesi',en:'Lie Detector',page:'lie.html',min:2},wave:{de:'Gedankenwelle',tr:'Aynı Dalga',en:'Same Wave',page:'wave.html',min:3}};
const AVS=['imp','pan','who','bomb','tabu','tod','chain','emoji','wave','lie','hot','guess'];
let me=KO.me(),code=KO.code,room=null,unw=null,sel='tod',leaving=false;
if(!AVS.includes(me.av))me.av='imp';
function paintMe(){$('meAv').innerHTML=KK_ART(me.av)}
$('meName').value=me.name;paintMe();
$('codeIn').oninput=()=>{const v=KO.clean($('codeIn').value);if($('codeIn').value!==v)$('codeIn').value=v};
const TO=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms||9000))]);
const why=e=>{const m=String(e&&(e.code||e.message)||e);return /permission/i.test(m)?t('errPerm'):/timeout/i.test(m)?t('errTO'):t('errNet')+' ('+m.slice(0,80)+')'};
const busy=(b,on)=>{b.disabled=on;b.style.opacity=on?.6:''};
function needName(){me.name=$('meName').value.trim().slice(0,20);if(!me.name){$('err').textContent=t('errName');$('meName').focus();return false}KO.saveMe(me.name,me.av);return true}
if(!KO.ok()){$('notReady').classList.remove('hide');$('startUi').classList.add('hide')}
$('create').onclick=async()=>{if(!needName())return;$('err').textContent='';busy($('create'),true);
  try{code=await TO(KO.create());enter()}catch(e){console.error(e);$('err').textContent=why(e)}busy($('create'),false)};
async function doJoin(c){$('err').textContent='';if(!needName())return;if(!c||c.length!==4){$('err').textContent=t('errCode');return}busy($('join'),true);
  try{const d=await TO(KO.db());const r=await TO(d.get('rooms/'+c));if(!r||!r.meta)throw new Error('notfound');if(!(r.players&&r.players[KO.uid])&&KO.players(r).length>=16){$('err').textContent=t('errFull');busy($('join'),false);return}
    await TO(KO.join(c));code=c;enter()}catch(e){$('err').textContent=e.message==='notfound'?t('errNF'):why(e);code=null}busy($('join'),false)}
$('join').onclick=()=>doJoin(KO.clean($('codeIn').value));
$('codeIn').onkeydown=e=>{if(e.key==='Enter')$('join').click()};
function enter(){if(window.KF)KF.setRoom(code);$('vStart').classList.add('hide');$('vRoom').classList.remove('hide');$('rCode').textContent=code;
  try{const u=new URL(location.href);u.searchParams.set('room',code);history.replaceState(null,'',u.href)}catch(e){}
  if(unw)unw();KO.watch(code,r=>{room=r;paint()}).then(u=>unw=u)}
function paint(){if(leaving)return;if(!room||!room.meta){$('vRoom').classList.add('hide');$('vStart').classList.remove('hide');$('err').textContent=t('gone');code=null;return}
  if(!(room.players&&room.players[KO.uid])){/* removed or rejoining */KO.join(code).catch(()=>{});return}
  if(room.meta.status==='play'&&GN[room.meta.game]){location.href=KO.url(GN[room.meta.game].page,code);return}
  KO.autoHost(code,room);KO.badge(code,room);KO.reactions(code,room);
  const ps=KO.players(room),host=KO.isHost(room),hn=KO.name(room,room.meta.host);
  $('plT').textContent=t('plT',{n:ps.length});
  $('pl').innerHTML=ps.map(p=>`<div class="p ${p.on?'':'off'}"><div class="av">${KK_ART(p.av||'imp')}<i></i></div><b>${esc(p.name||'?')}</b>${p.id===room.meta.host?`<span class="tg">${t('host')}</span>`:''}${p.id===KO.uid?`<span class="tg you">${t('you')}</span>`:''}</div>`).join('');
  if(room.meta.game&&GN[room.meta.game])sel=room.meta.game;
  $('games').innerHTML=Object.keys(GN).map(g=>`<button data-g="${g}" class="${g===sel?'on':''}" ${host?'':'disabled'}>${KK_ART(g)}<span>${esc(GN[g][L])}</span></button>`).join('');
  $('hostDock').classList.toggle('hide',!host);$('waitB').classList.toggle('hide',host);$('waitT').textContent=t('waitT',{n:hn})}
$('games').onclick=e=>{const b=e.target.closest('[data-g]');if(!b||!KO.isHost(room))return;sel=b.dataset.g;KO.setMeta(code,{game:sel});paint()};
$('startG').onclick=async()=>{if(!KO.isHost(room))return;const ps=KO.players(room).filter(p=>p.on);if(ps.length<(GN[sel].min||2)){$('err2').textContent=t('errMin').replace('2',GN[sel].min||2);return}$('err2').textContent='';
  busy($('startG'),true);const d=await KO.db();await d.set('rooms/'+code+'/st',null);await KO.setMeta(code,{game:sel,status:'play'});busy($('startG'),false)};
$('share').onclick=async()=>{const url=KO.shareUrl(code),txt=t('shareT',{c:code});if(navigator.share){try{await navigator.share({title:'Känks',text:txt,url});return}catch(e){if(e&&e.name==='AbortError')return}}copy(txt+' '+url)};
function copy(s){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>{$('copy').textContent=t('copied');setTimeout(()=>$('copy').textContent=t('copy'),1600)}).catch(()=>{prompt('',s)})}
$('copy').onclick=()=>copy(KO.shareUrl(code));
$('leave').onclick=async()=>{leaving=true;if(window.KF)KF.setRoom('');if(unw)unw();try{await KO.leave(code)}catch(e){}location.href=KO.mock?'lobby.html?mock=1':'lobby.html'};
$('back').onclick=()=>{location.href='index.html'};
$('frInv').onclick=()=>{if(!needName2())return;window.KF&&KF.open(code)};
$('frOpen').onclick=async()=>{if(!needName())return;$('err').textContent='';const b=$('frOpen');busy(b,true);
  try{code=await TO(KO.create());enter();setTimeout(()=>window.KF&&KF.open(code),350)}catch(e){console.error(e);$('err').textContent=why(e)}busy(b,false)};
function needName2(){if(!KO.me().name){KO.saveMe(me.name||'',me.av)}return true}
if(!KO.ok())$('frOpen').classList.add('hide');
/* deep link ?room=XXXX */
if(KO.ok()&&code){const c=code;code=null;if(me.name){doJoin(c)}else{$('codeIn').value=c;$('meName').focus()}}
})();
