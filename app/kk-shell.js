/* Känks shell (Apple style): liquid-glass tab bar, Arcade-style home, Search and Friends tabs,
   Game-Center profile, profile photo menu, edit profile. Works on index.html (full) and lobby.html (tab bar only). */
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
de:{gM:'Guten Morgen',gD:'Hallo',gE:'Guten Abend',dqT:'Frage des Tages',dqP:'Wer würde eher',ulS:'Bald verfügbar',ulL:'Einmal zahlen. Kein Abo. Keine Werbung.',ul1:'Große Extra-Packs für viele Spiele',ul2:'Neue Packs automatisch dabei',ul3:'Einer hat es, die ganze Lobby spielt mit',ul4:'Gründer-Abzeichen für dein Profil',ulF:'Alles, was jetzt gratis ist, bleibt gratis.',pkT:'Packs',pkB:'Wörter für Impostor und „Wer bin ich?“. Diese Packs sind gratis.',pkN:'{n} Wörter',onBk:'Zurück in deine Lobby',onS:'Jeder spielt am eigenen Handy.',onNew:'Neue Lobby',onNewB:'Erstellen, Code teilen, losspielen.',onMk:'Lobby erstellen',onCode:'Hast du einen Code?',onJoin:'Beitreten',onErr:'Der Code hat 4 Zeichen.',onOff:'Du bist offline. Für Online-Spiele brauchst du Internet.',onInv:'Freunde hinzufügen',home:'Home',online:'Online',friends:'Freunde',search:'Suche',searchPh:'Spiele & Kategorien',cats:'Kategorien',results:'Ergebnisse',noRes:'Keine Spiele gefunden.',play:'Spielen',back:'Kategorien',
 c_new:'Neu',c_online:'Online spielen',c_two:'Zu zweit',c_group:'Gruppen',c_teams:'Teams',c_party:'Party-Modus',c_fav:'Favoriten',c_all:'Alle Spiele',openLobby:'Lobby öffnen',openLobbyB:'Jeder spielt am eigenen Handy',
 ebNew:'NEU BEI KÄNKS',ebParty:'MEHRERE SPIELE AM STÜCK',ebPick:'KÄNKS EMPFIEHLT',
 myFr:'Meine Freunde',join:'Beitreten',frGet:'Loslegen',frGetB:'Schau, was deine Freunde spielen, und lade sie mit einem Tipp in deine Lobby ein.',frAdd:'Freunde hinzufügen',frPlay:'Zusammen spielen',frLobby:'Lobby erstellen',frLobbyB:'Code teilen, jeder spielt am eigenen Handy',frRank:'Rangliste der Woche',frRankB:'Wer hat diese Woche die meisten Siege?',frCode:'Mein Freundescode',frCodeB:'Teilen oder Code eines Freundes eingeben',meSub:'Profil ansehen',
 gcFriends:'Freunde',gcAll:'Alle Freunde',gcAllB:'Liste, Status & Einladungen',gcAdd:'Freunde hinzufügen',gcRank:'Rangliste',gcOver:'Übersicht',gcGames:'Spiele',gcGamesB:'{n} gespielt',gcAch:'Abzeichen',gcAchB:'{n} von {m} erreicht',gcStreak:'Serie',gcStreakB:'{n} Tage in Folge',edit:'Profil bearbeiten',
 asView:'Foto ansehen',asFig:'Figur auswählen',asLib:'Foto auswählen',asCam:'Foto aufnehmen',asDel:'Foto entfernen',cancel:'Abbrechen',done:'Fertig',figT:'Figur auswählen',
 eName:'Name',eNamePh:'Dein Name',eUser:'Benutzername',eUserPh:'benutzername',eBirth:'Geburtsdatum',eLang:'Sprache',eNotif:'Neuigkeiten anzeigen',ePub:'Foto in Lobbys und Freunden zeigen',eNote:'Dein Profil wird auf diesem Gerät gespeichert. In der Lobby sehen die anderen deinen Namen und deine Figur, oder dein Foto, wenn du es erlaubst.',ePhoto:'Bild bearbeiten',
 errName:'Gib bitte deinen Namen ein.',errUser:'Benutzername: 3–20 Zeichen, nur Buchstaben, Zahlen, _ und .',errBirth:'Bitte gib ein gültiges Geburtsdatum ein.',saved:'Profil gespeichert ✓',photoErr:'Das Bild konnte nicht geladen werden.',profNew:'Profil erstellen'},
tr:{gM:'Günaydın',gD:'Merhaba',gE:'İyi akşamlar',dqT:'Günün sorusu',dqP:'Kim daha çok',ulS:'Çok yakında',ulL:'Bir kez öde. Abonelik yok. Reklam yok.',ul1:'Birçok oyun için büyük ek paketler',ul2:'Yeni paketler otomatik dahil',ul3:'Birinde varsa bütün lobi oynar',ul4:'Profilin için kurucu rozeti',ulF:'Şu an ücretsiz olan her şey ücretsiz kalır.',pkT:'Paketler',pkB:'Impostor ve “Ben kimim?” için kelimeler. Bu paketler ücretsiz.',pkN:'{n} kelime',onBk:'Lobine dön',onS:'Herkes kendi telefonunda oynar.',onNew:'Yeni lobi',onNewB:'Oluştur, kodu paylaş, oyna.',onMk:'Lobi oluştur',onCode:'Kodun var mı?',onJoin:'Katıl',onErr:'Kod 4 karakter.',onOff:'Çevrimdışısın. Online oyunlar için internet gerekir.',onInv:'Arkadaş ekle',home:'Ana Sayfa',online:'Online',friends:'Arkadaşlar',search:'Ara',searchPh:'Oyunlar ve kategoriler',cats:'Kategoriler',results:'Sonuçlar',noRes:'Oyun bulunamadı.',play:'Oyna',back:'Kategoriler',
 c_new:'Yeni',c_online:'Online oyna',c_two:'İki kişilik',c_group:'Gruplar',c_teams:'Takımlar',c_party:'Parti modu',c_fav:'Favoriler',c_all:'Tüm oyunlar',openLobby:'Lobi aç',openLobbyB:'Herkes kendi telefonunda oynar',
 ebNew:'KÄNKS’TE YENİ',ebParty:'ARKA ARKAYA OYUNLAR',ebPick:'KÄNKS ÖNERİYOR',
 myFr:'Arkadaşlarım',join:'Katıl',frGet:'Başla',frGetB:'Arkadaşlarının ne oynadığını gör ve tek dokunuşla lobine davet et.',frAdd:'Arkadaş ekle',frPlay:'Birlikte oyna',frLobby:'Lobi oluştur',frLobbyB:'Kodu paylaş, herkes kendi telefonunda oynar',frRank:'Haftanın sıralaması',frRankB:'Bu hafta en çok kim kazandı?',frCode:'Arkadaş kodum',frCodeB:'Paylaş ya da arkadaşının kodunu gir',meSub:'Profili gör',
 gcFriends:'Arkadaşlar',gcAll:'Tüm arkadaşlar',gcAllB:'Liste, durum ve davetler',gcAdd:'Arkadaş ekle',gcRank:'Sıralama',gcOver:'Genel bakış',gcGames:'Oyunlar',gcGamesB:'{n} oynandı',gcAch:'Rozetler',gcAchB:'{m} rozetten {n} tanesi',gcStreak:'Seri',gcStreakB:'Üst üste {n} gün',edit:'Profili düzenle',
 asView:'Fotoğrafı gör',asFig:'Figür seç',asLib:'Fotoğraf seç',asCam:'Fotoğraf çek',asDel:'Fotoğrafı kaldır',cancel:'Vazgeç',done:'Bitti',figT:'Figür seç',
 eName:'İsim',eNamePh:'Adın',eUser:'Kullanıcı adı',eUserPh:'kullaniciadi',eBirth:'Doğum tarihi',eLang:'Dil',eNotif:'Yenilikleri göster',ePub:'Fotoğrafı lobide ve arkadaşlara göster',eNote:'Profilin bu cihazda kaydedilir. Lobide diğerleri adını ve figürünü, izin verirsen fotoğrafını görür.',ePhoto:'Resmi düzenle',
 errName:'Lütfen adını yaz.',errUser:'Kullanıcı adı: 3–20 karakter, sadece harf, rakam, _ ve .',errBirth:'Lütfen geçerli bir doğum tarihi gir.',saved:'Profil kaydedildi ✓',photoErr:'Resim yüklenemedi.',profNew:'Profil oluştur'},
en:{gM:'Good morning',gD:'Hello',gE:'Good evening',dqT:'Question of the day',dqP:'Who would rather',ulS:'Coming soon',ulL:'Pay once. No subscription. No ads.',ul1:'Big extra packs for lots of games',ul2:'New packs included automatically',ul3:'One person has it, the whole lobby plays',ul4:'Founder badge for your profile',ulF:'Everything that’s free now stays free.',pkT:'Packs',pkB:'Words for Impostor and “Who am I?”. These packs are free.',pkN:'{n} words',onBk:'Back to your lobby',onS:'Everyone plays on their own phone.',onNew:'New lobby',onNewB:'Create it, share the code, play.',onMk:'Create lobby',onCode:'Got a code?',onJoin:'Join',onErr:'The code has 4 characters.',onOff:'You’re offline. Online games need an internet connection.',onInv:'Add friends',home:'Home',online:'Online',friends:'Friends',search:'Search',searchPh:'Games & categories',cats:'Categories',results:'Results',noRes:'No games found.',play:'Play',back:'Categories',
 c_new:'New',c_online:'Play online',c_two:'For two',c_group:'Groups',c_teams:'Teams',c_party:'Party mode',c_fav:'Favourites',c_all:'All games',openLobby:'Open a lobby',openLobbyB:'Everyone plays on their own phone',
 ebNew:'NEW ON KÄNKS',ebParty:'SEVERAL GAMES IN A ROW',ebPick:'KÄNKS PICK',
 myFr:'My friends',join:'Join',frGet:'Get started',frGetB:'See what your friends are playing and invite them to your lobby with one tap.',frAdd:'Add friends',frPlay:'Play together',frLobby:'Create a lobby',frLobbyB:'Share the code, everyone plays on their own phone',frRank:'Weekly leaderboard',frRankB:'Who has the most wins this week?',frCode:'My friend code',frCodeB:'Share it or enter a friend’s code',meSub:'View profile',
 gcFriends:'Friends',gcAll:'All friends',gcAllB:'List, status & invites',gcAdd:'Add friends',gcRank:'Leaderboard',gcOver:'Overview',gcGames:'Games',gcGamesB:'{n} played',gcAch:'Badges',gcAchB:'{n} of {m} earned',gcStreak:'Streak',gcStreakB:'{n} days in a row',edit:'Edit profile',
 asView:'View photo',asFig:'Choose a figure',asLib:'Choose photo',asCam:'Take photo',asDel:'Remove photo',cancel:'Cancel',done:'Done',figT:'Choose a figure',
 eName:'Name',eNamePh:'Your name',eUser:'Username',eUserPh:'username',eBirth:'Birthday',eLang:'Language',eNotif:'Show what’s new',ePub:'Show photo in lobbies and to friends',eNote:'Your profile is stored on this device. In the lobby, others see your name and figure, or your photo if you allow it.',ePhoto:'Edit picture',
 errName:'Please enter your name.',errUser:'Username: 3–20 characters, only letters, numbers, _ and .',errBirth:'Please enter a valid birthday.',saved:'Profile saved ✓',photoErr:'The picture could not be loaded.',profNew:'Create profile'}};
const t=(k,o)=>{let v=(T[KK.lang()]||T.de)[k]??T.de[k]??k;if(o)for(const x in o)v=String(v).split('{'+x+'}').join(o[x]);return v};
const vib=p=>{try{KK.vib()&&navigator.vibrate&&navigator.vibrate(p||10)}catch(e){}};

/* ---------- profile helpers (shared with onboarding) ---------- */
KK.photo=()=>KK.get('kk_photo','');
KK.setPhoto=d=>{try{if(d)localStorage.setItem('kk_photo',d);else localStorage.removeItem('kk_photo')}catch(e){throw e}};
KK.avatarHTML=pr=>{pr=pr||KK.profile()||{};const p=KK.photo();return p?`<img class="kav-img" src="${p}" alt="">`:(window.KK_AV?KK_AV(pr.av,pr.name):'')};
KK.ageOf=b=>{if(!b)return null;const d=new Date(b+'T12:00:00');if(isNaN(d))return null;const n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a};
KK.userOk=u=>/^[A-Za-z0-9_.]{3,20}$/.test(u||'');
KK.userFrom=n=>{let u=String(n||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss').replace(/ı/g,'i').replace(/[^A-Za-z0-9_.]+/g,'_').replace(/^_+|_+$/g,'').slice(0,16);if(u.length<3)u=(u+'_kaenks').slice(0,16);return u+'_'+(10+Math.floor(Math.random()*90))};
/* square-crop any picked image to a small jpeg */
KK.pickPhoto=(capture,cb)=>{const i=document.createElement('input');i.type='file';i.accept='image/*';if(capture)i.setAttribute('capture','user');i.style.cssText='position:fixed;left:-99px;opacity:0';document.body.appendChild(i);
  i.onchange=()=>{const f=i.files&&i.files[0];i.remove();if(!f)return;const r=new FileReader();r.onerror=()=>cb(null);r.onload=()=>{const im=new Image();im.onerror=()=>cb(null);
    im.onload=()=>{try{const s=Math.min(im.naturalWidth,im.naturalHeight),c=document.createElement('canvas');c.width=c.height=360;const g=c.getContext('2d');g.imageSmoothingQuality='high';
      g.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,360,360);cb(c.toDataURL('image/jpeg',.86))}catch(e){cb(null)}};im.src=r.result};r.readAsDataURL(f)};
  setTimeout(()=>i.click(),0)};

/* ---------- icons ---------- */
const IC={
star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.500l2.900 6.100 6.700.9-4.900 4.600 1.200 6.600-5.900-3.200-5.900 3.200 1.200-6.600L2.400 9.500l6.700-.9z"/></svg>',
home:'<svg viewBox="0 0 28 28"><path fill="currentColor" d="M14 3.6c.5 0 .9.2 1.3.5l9.2 7.6c.5.4.6 1.2.2 1.7-.4.5-1.1.6-1.6.2l-.6-.5v9.4c0 1.6-1.3 2.9-2.9 2.9h-3.3v-6.6c0-.6-.5-1.1-1.1-1.1h-2.4c-.6 0-1.1.5-1.1 1.1v6.6H8.4c-1.6 0-2.9-1.3-2.9-2.9v-9.4l-.6.5c-.5.4-1.2.3-1.6-.2-.4-.5-.3-1.3.2-1.7l9.2-7.6c.4-.3.8-.5 1.3-.5z"/></svg>',
online:'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="14" cy="14" r="10.5"/><path d="M3.5 14h21M14 3.5c2.9 3 4.3 6.5 4.3 10.5S16.9 21.5 14 24.5c-2.9-3-4.3-6.5-4.3-10.5S11.1 6.5 14 3.5z"/></svg>',
friends:'<svg viewBox="0 0 28 28"><circle cx="10.5" cy="9.3" r="4.6" fill="currentColor"/><path fill="currentColor" d="M1.8 22.3c0-4.6 3.9-7.6 8.7-7.6s8.7 3 8.7 7.6c0 .9-.7 1.4-1.6 1.4H3.4c-.9 0-1.6-.5-1.6-1.4z"/><circle cx="19.6" cy="10.4" r="3.8" fill="currentColor" opacity=".85"/><path fill="currentColor" opacity=".85" d="M20.4 15.6c3.5.3 6 2.6 6 5.9 0 .8-.6 1.3-1.4 1.3h-4.1c.3-.5.4-1 .4-1.6 0-2.2-1-4.1-2.6-5.4.5-.1 1.1-.2 1.7-.2z"/></svg>',
search:'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><circle cx="12.3" cy="12.3" r="7.6"/><path d="M18 18l6.2 6.2"/></svg>',
chev:'<svg class="chv" viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 2.5L9.5 10l-7 7.5"/></svg>',
ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
addP:'<svg viewBox="0 0 28 28"><circle cx="11" cy="9" r="4.6" fill="currentColor"/><path fill="currentColor" d="M2.6 22c0-4.5 3.8-7.4 8.4-7.4 1.5 0 2.9.3 4.1.9a7 7 0 0 0 1.5 8H4.2c-.9 0-1.6-.6-1.6-1.5z"/><circle cx="21" cy="20" r="5.6" fill="currentColor"/><path d="M21 17.2v5.6M18.2 20h5.6" stroke="#000" stroke-width="1.9" stroke-linecap="round"/></svg>',
trophy:'<svg viewBox="0 0 28 28"><path fill="currentColor" d="M8 3.5h12v6.8a6 6 0 0 1-12 0z"/><path d="M8 6.2H4.6a3.6 3.6 0 0 0 3.8 4.6M20 6.2h3.4a3.6 3.6 0 0 1-3.8 4.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path fill="currentColor" d="M12.4 16h3.2v4.4h-3.2zM8.6 21.4h10.8c.7 0 1.3.6 1.3 1.3v1.8H7.3v-1.8c0-.7.6-1.3 1.3-1.3z"/></svg>',
qr:'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="4" width="8" height="8" rx="2"/><rect x="16" y="4" width="8" height="8" rx="2"/><rect x="4" y="16" width="8" height="8" rx="2"/><path d="M16 16h3v3M24 16v8h-4M16 22v2" stroke-linecap="round"/></svg>',
cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h3l1.6-2.2h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.6"/></svg>',
lib:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 16l5-4.5 4 3.5 3-2.5 5 4"/><circle cx="15.5" cy="9.5" r="1.6" fill="currentColor"/></svg>',
eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/></svg>',
fig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="9" r="4.5"/><path d="M4.5 20.5c1.2-3.4 4-5.2 7.5-5.2s6.3 1.8 7.5 5.2"/></svg>',
trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/></svg>'};

/* ---------- styles for the shell (tab bar, pages, sheets) ---------- */
const CSS=`
:root{--sf:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display",Inter,system-ui,sans-serif;}
.ktab{position:fixed;left:0;right:0;bottom:0;z-index:38;display:flex;justify-content:flex-start;align-items:flex-end;gap:8px;max-width:468px;margin:0 auto;padding:0 14px calc(env(safe-area-inset-bottom) + 8px);pointer-events:none;transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .25s}
.ktab.kb{transform:translateY(140%);opacity:0}
.ktab-in{position:relative;pointer-events:auto;display:grid;grid-template-columns:repeat(3,1fr);flex:1 1 auto;min-width:0;height:64px;padding:4px;margin-right:auto;border-radius:999px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;
  background:rgba(44,44,50,.22);-webkit-backdrop-filter:blur(12px) saturate(200%) brightness(1.05);backdrop-filter:blur(12px) saturate(200%) brightness(1.05);
  box-shadow:inset 0 .8px 0 rgba(255,255,255,.5),inset 0 -.7px 0 rgba(255,255,255,.16),inset 0 0 0 .6px rgba(255,255,255,.14),0 8px 26px rgba(0,0,0,.35)}
.ktab-in::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;padding:.8px;background:linear-gradient(160deg,rgba(255,255,255,.5),rgba(255,255,255,.04) 35%,rgba(255,255,255,0) 60%,rgba(255,255,255,.22));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.klens{position:absolute;left:0;top:4px;height:56px;border-radius:999px;pointer-events:none;z-index:0;will-change:transform;transform-origin:center;
  background:rgba(255,255,255,.14);box-shadow:inset 0 .8px 0 rgba(255,255,255,.4),inset 0 0 0 .6px rgba(255,255,255,.12);transition:background .25s,box-shadow .25s}
.ktab-in.press .klens{background:rgba(255,255,255,.07);-webkit-backdrop-filter:blur(2px) saturate(210%) brightness(1.22) contrast(1.06);backdrop-filter:blur(2px) saturate(210%) brightness(1.22) contrast(1.06);
  box-shadow:inset 0 0 0 .7px rgba(255,255,255,.45),inset 1.6px 1.6px 1.5px -1px rgba(255,255,255,.9),inset -1.6px -1.6px 1.5px -1px rgba(255,255,255,.4),inset 0 0 14px rgba(255,255,255,.14),0 10px 26px rgba(0,0,0,.4)}
.ktab-in{overflow:visible}.ktab a{-webkit-user-select:none;user-select:none}
.ktab a{-webkit-user-drag:none;-webkit-touch-callout:none;position:relative;z-index:1;display:grid;place-items:center;align-content:center;gap:1px;border-radius:999px;color:#fff;text-decoration:none;font:600 10.5px/1.1 var(--sf);letter-spacing:.01em;-webkit-tap-highlight-color:transparent;transition:color .25s}
.ktab a svg{width:26px;height:26px;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.ktab a.on{color:var(--y)}
.ktab a:focus-visible,.ksearch:focus-visible,.kstar:focus-visible{outline:2px solid var(--y);outline-offset:2px}
.ktab .ksearch{pointer-events:auto;flex:none;width:64px;height:64px;border-radius:50%;background:rgba(44,44,50,.22);-webkit-backdrop-filter:blur(12px) saturate(200%) brightness(1.05);backdrop-filter:blur(12px) saturate(200%) brightness(1.05);
  box-shadow:inset 0 .8px 0 rgba(255,255,255,.5),inset 0 -.7px 0 rgba(255,255,255,.16),inset 0 0 0 .6px rgba(255,255,255,.14),0 8px 26px rgba(0,0,0,.35);transition:width .45s cubic-bezier(.32,.72,0,1),height .45s cubic-bezier(.32,.72,0,1),transform .3s,color .25s}
.ksearch:active{transform:scale(.92)}
/* iOS 26: the bar shrinks to a round button while scrolling down */
.ktab-in{transition:width .5s cubic-bezier(.3,1.15,.4,1),height .45s cubic-bezier(.32,.72,0,1)}
.ktab-in>a{transition:opacity .2s,transform .3s cubic-bezier(.32,.72,0,1),color .25s}
.kmini{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;opacity:0;transform:scale(.6);transition:opacity .22s ease .1s,transform .45s cubic-bezier(.3,1.500,.5,1) .05s;color:var(--y);z-index:2}
.kmini svg{width:25px;height:25px}
.ktab.kmin .ktab-in{height:54px}.ktab.kmin .ktab-in>a{opacity:0;transform:scale(.85);pointer-events:none}.ktab.kmin .klens{opacity:0!important}
.ktab.kmin .kmini{opacity:1;transform:none}.ktab.kmin .ksearch{width:54px;height:54px}
html.rm .ktab-in,html.rm .ksearch,html.rm .kmini,html.rm .ktab-in>a{transition:none}
@media (prefers-reduced-motion:reduce){.ktab-in,.ksearch,.kmini,.ktab-in>a{transition:none!important}}
.kstar{flex:none;width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:var(--y);background:rgba(255,255,255,.1);box-shadow:inset 0 .8px 0 rgba(255,255,255,.45),inset 0 0 0 .6px rgba(255,255,255,.16),0 6px 16px rgba(0,0,0,.3)}
.kstar svg{width:22px;height:22px}.kstar:active{transform:scale(.92)}
.ult{margin:6px 0 0;padding:18px;border-radius:26px;color:#1a1000;background:radial-gradient(120% 90% at 10% 0,#ffe98a,transparent 60%),linear-gradient(150deg,#ffd23d,#ff9f0a 70%,#ff7a1a);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 12px 34px rgba(255,170,20,.28);font-family:var(--sf)}
.ult .uh{display:flex;align-items:center;gap:13px}.ult .uh i{flex:none;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:#1a1000;color:#ffd84d}.ult .uh svg{width:26px;height:26px}.ult b{display:block;font:800 23px/1.1 var(--sf);letter-spacing:-.02em}.ult small{display:block;margin-top:3px;font:600 14px/1.3 var(--sf);opacity:.8}
.ult ul{list-style:none;margin:14px 0;padding:0;display:grid;gap:8px;font:600 15px/1.3 var(--sf)}.ult li{position:relative;padding-inline-start:28px}.ult li::before{content:"";position:absolute;inset-inline-start:4px;top:2px;width:7px;height:12px;border:solid #1a1000;border-width:0 2.6px 2.6px 0;transform:rotate(45deg)}
.ult .us{min-height:48px;border-radius:99px;display:grid;place-items:center;background:rgba(26,16,0,.14);font:700 17px var(--sf)}.ult p{margin:10px 0 0;text-align:center;font:500 13px/1.35 var(--sf);opacity:.8}
.pkr{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;padding:10px 14px;border:0;border-radius:22px;margin-top:10px;background:rgba(255,255,255,.08);color:#fff;text-align:start;font-family:var(--sf)}
.pkr i{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-style:normal;font-size:24px;background:var(--c)}
.pkr span{flex:1;min-width:0}.pkr b{display:block;font:600 17px/1.2 var(--sf)}.pkr small{display:block;margin-top:2px;font:400 14px var(--sf);color:rgba(235,235,245,.65)}.pkr .chv{width:9px;height:15px;opacity:.4}
.pkr:active{background:rgba(255,255,255,.14)}
.ktab a.hov svg{transform:scale(1.14)}
.ktab a .bd{position:absolute;top:7px;left:calc(50% + 8px);width:9px;height:9px;border-radius:50%;background:#30d158;box-shadow:0 0 0 2px rgba(38,38,42,.9);display:none}
.ktab a.live .bd{display:block}
.anav{position:fixed;left:0;right:0;top:0;z-index:36;display:flex;align-items:center;justify-content:center;height:calc(env(safe-area-inset-top) + 52px);padding:env(safe-area-inset-top) 16px 0;
  background:rgba(10,10,12,.55);-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);box-shadow:inset 0 -.5px 0 rgba(255,255,255,.12);
  opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .22s,transform .22s;font-family:var(--sf);color:#fff}
.anav.on{opacity:1;transform:none;pointer-events:auto}
.anav b{font:600 17px var(--sf)}
.anav .aav{position:absolute;right:16px;bottom:7px;width:36px;height:36px;min-height:36px}
.afr .fa{flex:none;width:44px;height:44px;border-radius:50%;overflow:hidden;display:grid;place-items:center;position:relative;background:radial-gradient(circle at 40% 30%,#4a4f66,#24262f)}
.afr .fa{overflow:visible}.afr .fa svg,.afr .fa img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}
.afr .fa i{position:absolute;right:1px;bottom:1px;width:12px;height:12px;border-radius:50%;background:#30d158;box-shadow:0 0 0 2px var(--sheet,#1c1c1e);display:none}
.afr.on .fa i{display:block}
.afr .jn{flex:none;min-height:32px;padding:0 14px;border-radius:999px;display:grid;place-items:center;font:700 15px var(--sf);color:#30d158;background:rgba(48,209,88,.16);text-decoration:none}
.afr.on .rt small{color:#30d158}
.aav{flex:none;width:44px;height:44px;min-height:44px;padding:0;border-radius:50%;overflow:hidden;display:grid;place-items:center;border:0;
  background:radial-gradient(circle at 35% 30%,#7d86e8,#3a3f9e);box-shadow:0 0 0 2px rgba(255,255,255,.22),0 6px 16px rgba(0,0,0,.35)}
.aav svg{width:100%;height:100%}.aav img,.kav-img{width:100%;height:100%;object-fit:cover;display:block}
.aav:active{transform:scale(.92)}
/* pages */
.apg{display:none;min-height:var(--H,100svh);padding:0 18px calc(env(safe-area-inset-bottom) + 110px);max-width:600px;margin:0 auto;color:#fff;font-family:var(--sf)}
body[data-tab=friends] #pgFr,body[data-tab=search] #pgSr,body[data-tab=online] #pgOn{display:block}
body[data-tab=online] .homeOnly,body[data-tab=friends] .homeOnly,body[data-tab=search] .homeOnly{display:none!important}
.atop{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top) + 18px) 2px 8px}
.atop h1,.ahtop h1{flex:1;margin:0;font:800 34px/1.1 var(--sf);letter-spacing:-.02em}
.ash{margin:28px 4px 12px;font:700 22px/1.2 var(--sf);letter-spacing:-.01em}
.asf{display:flex;align-items:center;gap:8px;height:48px;padding:0 14px;margin:10px 0 4px;border-radius:999px;background:var(--s1,#1c1c1e);color:rgba(235,235,245,.6)}
.asf svg{width:20px;height:20px;flex:none}
.asf input{flex:1;min-width:0;height:46px;border:0;outline:0;background:none;color:#fff;font:400 17px var(--sf)}
.asf input::placeholder{color:rgba(235,235,245,.5)}
.asf input::-webkit-search-cancel-button{display:none}
.asf button{width:22px;height:22px;min-height:22px;padding:0;border-radius:50%;display:none;place-items:center;background:rgba(235,235,245,.35);color:var(--sheet,#1c1c1e)}
.asf button svg{width:13px;height:13px}.asf.has button{display:grid}
.osb{margin:-4px 2px 0;font:400 17px/1.4 var(--sf);color:rgba(235,235,245,.6)}
.obk .ame{margin-top:16px;text-decoration:none;border-radius:26px;background:var(--s1,#1c1c1e);box-sizing:border-box}.okd{width:12px;height:12px;margin:0 6px;border-radius:50%;background:#30d158;box-shadow:0 0 0 5px rgba(48,209,88,.2)}
.olc{position:relative;overflow:hidden;margin-top:18px;padding:22px 20px 20px;border-radius:28px;background:linear-gradient(150deg,#ff375f,#bf5af2 58%,#5e5ce6)}
.olc>svg{position:absolute;right:-18px;top:-18px;width:130px;height:130px;opacity:.28;stroke-width:1.4}
.olc b{display:block;font:800 26px/1.15 var(--sf);letter-spacing:-.01em}.olc span{display:block;margin-top:5px;max-width:74%;font:500 15px/1.35 var(--sf);opacity:.92}
.olc button{width:100%;min-height:54px;margin-top:18px;border:0;border-radius:999px;background:#fff;color:#000;font:600 18px var(--sf)}
.ojc{margin:14px 0 0;padding:16px;border-radius:28px;background:var(--s1,#1c1c1e)}.ojc label{display:block;margin:0 4px 12px;font:600 17px var(--sf)}.ojc>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}
.ojc input{min-width:0;height:56px;border:0;outline:0;border-radius:18px;background:var(--s2,#2c2c2e);color:#fff;font:700 28px/1 var(--sf);letter-spacing:.34em;text-indent:.34em;text-align:center;text-transform:uppercase}.ojc input:focus{box-shadow:inset 0 0 0 2px var(--tint)}.ojc input::placeholder{color:rgba(235,235,245,.25)}
.ojc button{min-height:56px;padding:0 22px;border:0;border-radius:999px;background:var(--tint);color:#140a00;font:700 17px var(--sf)}
.oer{margin:10px 4px 0;color:#ff453a;font:500 15px var(--sf)}.oer:empty{display:none}
.olc button:active,.ojc button:active{transform:scale(.97)}
.ld{position:relative;color:transparent!important}.ld::after{content:"";position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;border:3px solid #999;border-top-color:transparent;animation:ldS .7s linear infinite}@keyframes ldS{to{transform:rotate(360deg)}}
.acats{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px}
.acat{position:relative;overflow:hidden;aspect-ratio:1.63;border-radius:22px;padding:14px 16px;display:flex;align-items:flex-end;color:#fff;text-decoration:none;text-align:start;border:0;
  font:700 19px/1.15 var(--sf);letter-spacing:-.01em;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.14),inset 0 1px 0 rgba(255,255,255,.18)}
.acat:active{transform:scale(.97)}
.acat .ic2{position:absolute;right:12px;top:10px;width:40%;height:62%}
.acat .ic2 svg{position:absolute;width:74%;height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.4))}
.acat .ic2 svg:first-child{left:0;top:0;transform:rotate(-6deg)}.acat .ic2 svg:last-child{right:-6%;bottom:-6%;transform:rotate(5deg)}
.acat .ic2.one svg{left:8%;top:4%;width:88%}
.acat span{position:relative;max-width:78%}
.ares .rhd{display:flex;align-items:center;gap:6px;margin:20px 2px 6px}
.ares .rhd h2{flex:1;margin:0;font:700 22px var(--sf)}
.ares .rbk{min-height:36px;padding:0 6px;color:var(--tint);font:500 17px var(--sf);background:none;border:0;display:flex;align-items:center;gap:4px}
.ares .rbk svg{width:10px;height:17px;transform:scaleX(-1)}
.alist{border-radius:22px;overflow:hidden;background:var(--s1,#1c1c1e)}
.arow{position:relative;display:flex;align-items:center;gap:14px;padding:10px 14px 10px 12px;color:#fff;text-decoration:none}
.arow+.arow::before{content:"";position:absolute;left:86px;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}
.arow .ai{flex:none;width:62px;height:62px;border-radius:15px;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--c) 45%,transparent),transparent 72%),var(--s2,#2c2c2e);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.12)}
.arow .ai svg{width:118%;height:118%}
.arow .at{flex:1;min-width:0}.arow .at b{display:block;font:600 17px/1.25 var(--sf);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.arow .at small{display:block;margin-top:2px;font:400 14px/1.3 var(--sf);color:rgba(235,235,245,.6);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.arow .ag{flex:none;min-width:74px;height:32px;padding:0 14px;border-radius:999px;display:grid;place-items:center;font:700 15px var(--sf);color:var(--tint);background:rgba(120,120,128,.24)}
.aempty{padding:34px 10px;text-align:center;color:rgba(235,235,245,.6);font:400 16px var(--sf)}
.acard{position:relative;border-radius:26px;background:var(--s1,#1c1c1e);overflow:hidden;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.08)}
.acard+.acard{margin-top:14px}
.ame{display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;color:#fff;text-align:start;border:0;background:none;font-family:var(--sf)}
.ame .aav{width:58px;height:58px}
.ame .mt{flex:1;min-width:0}.ame b{display:block;font:600 19px var(--sf);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ame small{display:block;font:400 14px var(--sf);color:rgba(235,235,245,.6);margin-top:2px}
.chv{width:9px;height:15px;flex:none;color:rgba(235,235,245,.32)}
.aorb{display:grid;justify-items:center;text-align:center;padding:26px 22px 24px;background:none}
.aorb svg.orb{width:min(78vw,330px);height:auto}
.aorb p{margin:6px 0 16px;font:500 16px/1.4 var(--sf);color:#fff;max-width:330px}
.apill{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 24px;border-radius:999px;border:0;background:#0b0b0c;color:#fff;font:600 18px var(--sf);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.1)}
.apill svg{width:18px;height:18px}.apill:active{transform:scale(.96)}
.arows .arw{position:relative;display:flex;align-items:center;gap:14px;width:100%;min-height:62px;padding:10px 16px;border:0;background:none;color:#fff;text-align:start;text-decoration:none;font-family:var(--sf)}
.arows .arw+.arw::before{content:"";position:absolute;left:62px;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}
.arw .ri{flex:none;width:32px;height:32px;display:grid;place-items:center;color:rgba(235,235,245,.85)}.arw .ri svg{width:28px;height:28px}
.arw .rt{flex:1;min-width:0}.arw .rt b{display:block;font:500 17px var(--sf)}.arw .rt small{display:block;font:400 14px var(--sf);color:rgba(235,235,245,.6);margin-top:1px}
.arw:active,.ame:active{background:rgba(255,255,255,.06)}
/* Game Center profile */
.gcov{position:fixed;inset:0;z-index:62;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45);animation:gcF .25s}
.gcov.hide{display:none}
@keyframes gcF{from{background:rgba(0,0,0,0)}}@keyframes gcU{from{transform:translateY(100%)}}
.gcsh{position:relative;width:100%;max-width:600px;height:calc(100svh - env(safe-area-inset-top) - 10px);overflow-y:auto;overscroll-behavior:contain;border-radius:38px 38px 0 0;color:#fff;font-family:var(--sf);
  background:linear-gradient(180deg,color-mix(in srgb,var(--w1) 78%,#1a1040) 0%,color-mix(in srgb,var(--w1) 52%,#1a1040) 18%,color-mix(in srgb,var(--w1) 26%,var(--sheet)) 34%,var(--sheet) 52%,var(--sheet,#1c1c1e) 62%,var(--sheet,#1c1c1e) 100%);animation:gcU .38s cubic-bezier(.2,.8,.2,1);padding:16px 18px calc(env(safe-area-inset-bottom) + 30px);touch-action:pan-y}
.gcx{position:sticky;top:0;z-index:3;width:46px;height:46px;min-height:46px;padding:0;border-radius:50%;display:grid;place-items:center;color:#fff;border:0;
  background:rgba(255,255,255,.18);-webkit-backdrop-filter:blur(16px) saturate(180%);backdrop-filter:blur(16px) saturate(180%);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.4),inset 1.2px 1.2px .8px -.6px rgba(255,255,255,.8),0 6px 18px rgba(0,0,0,.25)}
.gcx svg{width:20px;height:20px}.gcx:active{transform:scale(.9)}
.gchd{display:grid;justify-items:center;text-align:center;margin-top:-8px}
.gcav{width:132px;height:132px;min-height:132px;padding:0;border-radius:50%;overflow:hidden;display:grid;place-items:center;border:0;background:radial-gradient(circle at 40% 30%,#a9b2ff,#5b63d6 60%,#3a3f9e);box-shadow:0 14px 34px rgba(0,0,0,.35)}
.gcav svg{width:100%;height:100%}.gcav:active{transform:scale(.95)}
.gchd h1{margin:14px 0 0;font:800 34px/1.1 var(--sf);letter-spacing:-.02em;max-width:100%;overflow-wrap:anywhere}
.gchd p{margin:4px 0 0;font:500 15px var(--sf);color:rgba(235,235,245,.6)}
.gced{margin-top:14px;min-height:42px;padding:0 20px;border-radius:999px;border:0;color:#fff;font:600 16px var(--sf);background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.2)}
.gced:active{transform:scale(.96)}
.gcsh h2{margin:34px 4px 12px;font:800 26px/1.15 var(--sf);letter-spacing:-.01em}
.gcg{border-radius:26px;overflow:hidden;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.1)}
.gcg+.gcg{margin-top:14px}
.gcr{position:relative;display:flex;align-items:center;gap:16px;width:100%;min-height:76px;padding:12px 18px;border:0;background:none;color:#fff;text-align:start;font-family:var(--sf)}
.gcr+.gcr::before{content:"";position:absolute;left:66px;right:0;top:0;height:.5px;background:rgba(255,255,255,.14)}
.gcr:active{background:rgba(255,255,255,.06)}
.gcr .gix{flex:none;width:40px;height:40px;display:grid;place-items:center;color:rgba(235,235,245,.9)}.gcr .gix svg{width:34px;height:34px}
.gcr .gix.big{width:56px;height:56px;font-size:44px;line-height:1;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}
.gcr .gtx{flex:1;min-width:0}.gcr .gtx b{display:block;font:700 19px var(--sf)}.gcr .gtx small{display:block;font:500 16px var(--sf);color:rgba(235,235,245,.6);margin-top:2px}
.gcr.tall{min-height:110px}
.gstk{display:flex}.gstk span{width:44px;height:44px;border-radius:50%;overflow:hidden;display:grid;place-items:center;margin-left:-12px;box-shadow:0 0 0 2.5px #262759}
.gstk span:first-child{margin-left:0}.gstk svg{width:130%;height:130%;margin-top:16%}
/* action sheet */
.kas{position:fixed;inset:0;z-index:95;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:0 10px calc(env(safe-area-inset-bottom) + 10px);background:rgba(0,0,0,.4);animation:gcF .2s;font-family:var(--sf)}
.kas .g{border-radius:24px;overflow:hidden;background:rgba(44,44,46,.82);-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);animation:gcU .3s cubic-bezier(.2,.8,.2,1);max-width:560px;width:100%;margin:0 auto}
.kas button{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:58px;border:0;background:none;color:#0a84ff;font:400 19px var(--sf)}
.kas button+button::before{content:"";position:absolute;left:0;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}
.kas button svg{width:22px;height:22px}
.kas button.red{color:#ff453a}.kas .c button{font-weight:600}
.kas button:active{background:rgba(255,255,255,.08)}
.kview{position:fixed;inset:0;z-index:96;display:grid;place-items:center;background:#000;animation:gcF .2s}
.kview img{width:min(100vw,600px);height:auto;aspect-ratio:1;object-fit:cover}
.kview .gcx{position:absolute;top:calc(env(safe-area-inset-top) + 14px);left:16px;background:rgba(255,255,255,.16)}
/* sheets: figure picker + edit profile */
.ksh{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45);animation:gcF .25s;font-family:var(--sf)}
.ksh .p{width:100%;max-width:600px;max-height:calc(100svh - env(safe-area-inset-top) - 10px);overflow-y:auto;border-radius:38px 38px 0 0;background:var(--sheet,#1c1c1e);color:#fff;padding:0 18px calc(env(safe-area-inset-bottom) + 28px);animation:gcU .35s cubic-bezier(.2,.8,.2,1)}
.ksh .nb{position:sticky;top:0;z-index:4;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin:0 -18px;padding:16px 16px 10px;background:linear-gradient(180deg,var(--sheet,#1c1c1e) 80%,transparent)}
.ksh .nb b{font:600 17px var(--sf);text-align:center}
.ksh .nb button{justify-self:start;width:44px;height:44px;min-height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:0;color:#fff;background:rgba(120,120,128,.28);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.25),inset 1.2px 1.2px .8px -.6px rgba(255,255,255,.6)}
.ksh .nb button svg{width:20px;height:20px}
.ksh .nb button.ok{justify-self:end;background:var(--tint);color:#140a00}
.ksh .nb button:active{transform:scale(.9)}
.ksh .eav{display:grid;justify-items:center;gap:8px;margin:8px 0 6px}
.ksh .eav .gcav{width:112px;height:112px;min-height:112px}
.ksh .eav .lk{min-height:34px;padding:0 10px;border:0;background:none;color:var(--tint);font:500 16px var(--sf)}
.kgl{margin-top:22px;border-radius:24px;overflow:hidden;background:var(--s2,#2c2c2e)}
.kgl .r{position:relative;display:flex;align-items:center;gap:12px;min-height:52px;padding:6px 16px;font:400 17px var(--sf)}
.kgl .r+.r::before{content:"";position:absolute;left:16px;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}
.kgl .r>label{flex:none;width:128px;color:#fff}
.kgl .r .ln,.kgl label.r>span{flex:1;min-width:0}
.kgl .r input[type=text],.kgl .r input[type=date]{flex:1;min-width:0;height:40px;border:0;outline:0;background:none;color:#fff;font:400 17px var(--sf);text-align:end;padding:0;-webkit-appearance:none;appearance:none}
.kgl .r input[type=date]{color:var(--tint);color-scheme:dark}
.kgl .r input::placeholder{color:rgba(235,235,245,.3)}
.kgl .r .at{color:rgba(235,235,245,.45)}
.kgl button.r{width:100%;border:0;background:none;color:#fff;text-align:start}
.kgl button.r .ck{margin-left:auto;color:var(--tint);font-weight:700;font-size:18px}
.kgl .r .sw3{margin-left:auto}
.kgh{margin:22px 16px -14px;font:400 13px var(--sf);color:rgba(235,235,245,.6);text-transform:uppercase;letter-spacing:.02em}
.kgf{margin:8px 16px 0;font:400 13px/1.4 var(--sf);color:rgba(235,235,245,.6)}
.kerr{min-height:18px;margin:12px 16px 0;color:#ff453a;font:500 14px var(--sf)}
.sw3{appearance:none;-webkit-appearance:none;width:51px;height:31px;border-radius:999px;background:rgba(120,120,128,.32);position:relative;cursor:pointer;flex:none;margin:0;transition:background .25s}
.sw3::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.15);transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.sw3:checked{background:#30d158}.sw3:checked::after{transform:translateX(20px)}
.kfig{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:14px}
.kfig button{aspect-ratio:1;min-height:0;padding:0;border-radius:50%;overflow:hidden;display:grid;place-items:center;border:0;background:radial-gradient(circle at 40% 30%,#4a4f66,#24262f);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.12)}
.kfig button svg{width:130%;height:130%;margin-top:16%}
.kfig button.on{box-shadow:0 0 0 3px var(--tint)}
.ktoast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 92px);transform:translateX(-50%);z-index:99;padding:12px 18px;border-radius:999px;background:rgba(44,44,46,.9);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);color:#fff;font:600 15px var(--sf);box-shadow:0 10px 30px rgba(0,0,0,.4);animation:gcF .2s;white-space:nowrap}
`;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
const toast=m=>{document.querySelectorAll('.ktoast').forEach(x=>x.remove());const e=document.createElement('div');e.className='ktoast';e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)};

/* ---------- tab bar ---------- */
const INDEX=!!(window.KKI&&$('car'));
const TABS=[['home','index.html#home'],['online','index.html#online'],['friends','index.html#friends']];
let tabNav=null,tabGo=null;
function tabbar(active){tabNav=document.createElement('nav');tabNav.className='ktab';
  tabNav.innerHTML=`<div class="ktab-in"><i class="klens"></i><span class="kmini" aria-hidden="true"></span>${TABS.map(([k,h])=>`<a href="${h}" data-tab="${k}" draggable="false" class="${k===active?'on':''}">${IC[k]}<span data-tl="${k}">${esc(t(k))}</span>${k==='friends'?'<i class="bd"></i>':''}</a>`).join('')}</div><a class="ksearch" href="index.html#search" draggable="false" aria-label="${esc(t('search'))}">${IC.search}</a>`;
  document.body.appendChild(tabNav);
  const inn=tabNav.querySelector('.ktab-in'),lens=tabNav.querySelector('.klens'),items=[...tabNav.querySelectorAll('[data-tab]')];
  let cur=Math.max(0,TABS.findIndex(x=>x[0]===active)),x=0,vx=0,target=0,raf=null,press=false,drag=false,sx=0,lastX=0,lastT=0,pid=null,fromPtr=false;
  /* tab positions are measured once (and again when the screen size changes), not in every frame */
  let geo=null;const meas=()=>{geo={w:items[0].offsetWidth,p:items.map(a=>a.offsetLeft)}};addEventListener('resize',()=>{geo=null});
  const W=()=>(geo||(meas(),geo)).w,P=i=>(geo||(meas(),geo)).p[i],clamp=v=>Math.max(P(0),Math.min(P(items.length-1),v));
  const near=()=>{let b=0,d=1e9;items.forEach((a,i)=>{const e=Math.abs(P(i)-x);if(e<d){d=e;b=i}});return b};
  function draw(){lens.style.width=W()+'px';const st=Math.min(.3,Math.abs(vx)/2400),sc=press?1.2:1;
    lens.style.transform=`translateX(${x.toFixed(2)}px) scale(${(sc*(1+st)).toFixed(3)},${(sc*(1-st*.5)).toFixed(3)})`;
    const h=drag?near():-1;items.forEach((a,i)=>a.classList.toggle('hov',i===h))}
  function run(){if(raf)return;let last=performance.now();const step=now=>{const dt=Math.min(.034,(now-last)/1000);last=now;
      if(!drag){const a=380*(target-x)-26*vx;vx+=a*dt;x+=vx*dt}draw();
      if(drag||press||Math.abs(target-x)>.4||Math.abs(vx)>4)raf=requestAnimationFrame(step);else{x=target;vx=0;draw();raf=null}};raf=requestAnimationFrame(step)}
  const place=(i,inst)=>{if(mini)return;target=P(i);if(inst){x=target;vx=0;draw()}else run()};
  const sr=tabNav.querySelector('.ksearch'),km=tabNav.querySelector('.kmini');let mini=false,mt=null,onSr=active==='search';
  const calm=()=>document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paintOn=()=>{items.forEach((a,j)=>{const y=!onSr&&j===cur;a.classList.toggle('on',y);if(y)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});sr.classList.toggle('on',onSr);lens.style.opacity=onSr?0:1};
  function setMini(v){if(v===mini)return;clearTimeout(mt);
    if(v){inn.style.width=inn.offsetWidth+'px';inn.style.flex='0 0 auto';void inn.offsetWidth;km.innerHTML=IC[TABS[cur][0]];km.style.color=onSr?'#fff':'';mini=true;tabNav.classList.add('kmin');inn.style.width='54px'}
    else{mini=false;tabNav.classList.remove('kmin');const cs=getComputedStyle(tabNav);inn.style.width=(tabNav.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-72)+'px';
      mt=setTimeout(()=>{inn.style.width='';inn.style.flex='';geo=null;place(cur,true)},calm()?0:520)}}
  {let ly=scrollY;addEventListener('scroll',()=>{const y=scrollY,d=y-ly;ly=y;if(y<40||d<-8)setMini(false);else if(d>6&&y>110&&document.documentElement.scrollHeight>innerHeight+200&&y+innerHeight<document.documentElement.scrollHeight+2)setMini(true)},{passive:true})}
  sr.addEventListener('click',e=>{e.preventDefault();vib(8);if(INDEX)show('search');else location.href='index.html#search'});
  function select(i){const k=TABS[i][0];if(INDEX&&!onSr&&i===cur){place(i);scrollTo({top:0,behavior:calm()?'auto':'smooth'});return}cur=i;onSr=false;paintOn();place(i);vib(8);
    if(INDEX)show(k);else if(!(k==='online'&&/lobby\.html/.test(location.pathname)))setTimeout(()=>{location.href=TABS[i][1]},60)}
  tabGo=k=>{setMini(false);if(k==='search'){onSr=true;paintOn();return}const i=TABS.findIndex(x=>x[0]===k);if(i<0)return;onSr=false;cur=i;paintOn();place(i)};paintOn();
  /* 6.7.4 — iOS 26 style: one touch is enough. The glass drop grows at once, follows the finger only
     sideways and never leaves the bar; Safari's own link dragging is switched off. Mouse uses pointer events. */
  const idxAt=cx=>{const r=inn.getBoundingClientRect();return Math.min(items.length-1,Math.max(0,Math.floor((cx-r.left-4)/W())))};
  const begin=cx=>{if(mini){setMini(false);vib(6);return}lens.style.opacity=1;press=true;drag=false;sx=cx;lastX=cx;lastT=performance.now();inn.classList.add('press');target=P(idxAt(cx));vib(5);run()};
  const move=cx=>{if(!press)return;if(!drag&&Math.abs(cx-sx)>3)drag=true;if(!drag)return;
    const r=inn.getBoundingClientRect(),nx=clamp(cx-r.left-W()/2),now=performance.now(),dt=Math.max(8,now-lastT)/1000;vx=vx*.55+((nx-x)/dt)*.45;x=nx;lastX=cx;lastT=now;target=x;run()};
  const end=ok=>{if(!press)return;press=false;inn.classList.remove('press');fromPtr=true;setTimeout(()=>fromPtr=false,400);
    if(!ok){drag=false;paintOn();place(cur);return}const i=drag?near():idxAt(sx);drag=false;select(i)};
  let tid=null;
  inn.addEventListener('touchstart',e=>{if(tid!==null)return;const t=e.changedTouches[0];tid=t.identifier;e.preventDefault();begin(t.clientX)},{passive:false});
  inn.addEventListener('touchmove',e=>{const t=[...e.changedTouches].find(t=>t.identifier===tid);if(!t)return;e.preventDefault();move(t.clientX)},{passive:false});
  inn.addEventListener('touchend',e=>{const t=[...e.changedTouches].find(t=>t.identifier===tid);if(!t)return;e.preventDefault();tid=null;end(true)},{passive:false});
  inn.addEventListener('touchcancel',()=>{tid=null;end(false)});
  inn.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;pid=e.pointerId;try{inn.setPointerCapture(pid)}catch(x){}begin(e.clientX)});
  inn.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||e.pointerId!==pid)return;move(e.clientX)});
  inn.addEventListener('pointerup',e=>{if(e.pointerType==='touch'||e.pointerId!==pid)return;pid=null;end(true)});
  inn.addEventListener('pointercancel',e=>{if(e.pointerType==='touch')return;pid=null;end(false)});
  items.forEach(a=>{a.addEventListener('contextmenu',e=>e.preventDefault())});
  inn.addEventListener('dragstart',e=>e.preventDefault());
  tabNav.addEventListener('click',e=>{const a=e.target.closest('.ktab-in [data-tab]');if(!a)return;e.preventDefault();if(fromPtr||mini)return;select(items.indexOf(a))});
  requestAnimationFrame(()=>place(cur,true));addEventListener('resize',()=>{geo=null;place(cur,true)});
  /* the bar steps away while typing, like in iOS */
  const isField=el=>el&&(el.tagName==='TEXTAREA'||(el.tagName==='INPUT'&&!/^(checkbox|radio|button|submit|range|file)$/i.test(el.type)));
  document.addEventListener('focusin',e=>{if(isField(e.target))tabNav.classList.add('kb')});
  document.addEventListener('focusout',()=>setTimeout(()=>{if(!isField(document.activeElement))tabNav.classList.remove('kb')},80))}
function setTabOn(k){if(tabGo)tabGo(k)}

/* ---------- lobby page: tab bar only ---------- */
if(!INDEX){if(/lobby\.html/.test(location.pathname)){tabbar('online');const s2=document.createElement('style');s2.textContent='body{padding-bottom:calc(env(safe-area-inset-bottom) + 96px)}';document.head.appendChild(s2);
  /* inside a lobby room the tab bar steps aside (like a pushed view on iPhone) */
  const vr=$('vRoom');if(vr){const f=()=>{const inRoom=!vr.classList.contains('hide');tabNav.style.display=inRoom?'none':'';document.body.style.paddingBottom=inRoom?'0':''};new MutationObserver(f).observe(vr,{attributes:true,attributeFilter:['class']});f()}}return}

/* ================= index ================= */
const K=window.KKI;
document.body.classList.add('ap');
const ONLINE=['slf','tod','chain','imp','rather','lie','wave','pan','never','bomb','guess','emoji','hot','draw','wolf','take'];
/* hero (Arcade) */
const main=document.querySelector('main.wrap');
const hero=document.createElement('section');hero.className='ahero homeOnly';hero.id='ahero';
hero.innerHTML=`<div class="ahbg"></div><div class="ahtop"><div class="aht"><small id="ahGr"></small><h1>Känks</h1></div><button class="kstar" id="ahPk" type="button">${IC.star}</button><button class="aav" type="button" aria-label="Profile"></button></div>`;
const greet=()=>{const h=new Date().getHours(),n=(KK.profile()||{}).name;$('ahGr').textContent=t(h>=5&&h<11?'gM':h>=11&&h<18?'gD':'gE')+(n?', '+n:'');$('ahPk').setAttribute('aria-label',t('pkT'))};
main.before(hero);const car=document.querySelector('.hcar');hero.appendChild(car);main.classList.add('homeOnly');
const NEWIDS=new Set(K.GAMES.filter(g=>g.isNew).map(g=>g.href));
function decorateCar(){[...$('car').children].forEach(a=>{if(a.dataset.dec)return;a.dataset.dec='1';const href=a.getAttribute('href');
    const eb=document.createElement('small');eb.className='ceb';eb.textContent=href==='party.html'?t('ebParty'):NEWIDS.has(href)?t('ebNew'):t('ebPick');a.querySelector('b').before(eb);
    const ring=document.createElement('i');ring.className='cring';a.querySelector('.cart').prepend(ring);const em=a.querySelector('em');if(em)em.textContent=t('play')});colorHero()}
/* 6.7.1: the hero colour follows the finger — the two neighbouring colours are mixed live while swiping */
const hx=c=>{c=(c||'#3a3f9e').trim();if(c[0]!=='#')return [58,63,158];if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];const n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255]};
let hcCols=[],hcRaf=0,hcLast=-1;
function hcRead(){hcCols=[...$('car').children].map(a=>hx(a.style.getPropertyValue('--c')))}
function hcPaint(){hcRaf=0;const c=$('car'),w=c.clientWidth||1,n=hcCols.length;if(!n)return;const p=Math.max(0,Math.min(n-1,c.scrollLeft/w)),i=Math.floor(p),f=p-i,A=hcCols[i],B=hcCols[Math.min(n-1,i+1)];
  const m=A.map((v,k)=>Math.round(v+(B[k]-v)*f)),key=m.join(',');if(key!==hcLast){hcLast=key;hero.style.setProperty('--hc','rgb('+key+')');}
  const on=Math.round(p);[...c.children].forEach((a,k)=>{if(a.classList.contains('on')!==(k===on))a.classList.toggle('on',k===on)});const d=$('cdots');if(d)[...d.children].forEach((b,k)=>{if(b.classList.contains('on')!==(k===on))b.classList.toggle('on',k===on)})}
function colorHero(){hcRead();hcPaint()}
$('car').addEventListener('scroll',()=>{if(!hcRaf)hcRaf=requestAnimationFrame(hcPaint)},{passive:true});
try{new IntersectionObserver(es=>es.forEach(e=>document.body.classList.toggle('heroOff',!e.isIntersecting))).observe(hero)}catch(e){}
new MutationObserver(()=>decorateCar()).observe($('car'),{childList:true});
new MutationObserver(()=>colorHero()).observe($('car'),{childList:true});
decorateCar();window.KK_CAP&&KK_CAP('rgba(0,0,0,0)');

/* search + friends pages */
const pgSr=document.createElement('section');pgSr.className='apg';pgSr.id='pgSr';
pgSr.innerHTML=`<div class="atop"><h1 data-sl="search"></h1><button class="aav" type="button" aria-label="Profile"></button></div>
 <label class="asf" id="aSf">${IC.search}<input id="aQ" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false"><button type="button" id="aClr" aria-label="Clear">${IC.x}</button></label>
 <div id="aCatW"><div class="acats" id="aCats"></div></div>
 <div class="ares hide" id="aRes"><div class="rhd"><h2 id="aResT"></h2><button class="rbk hide" id="aBk" type="button">${IC.chev}<span data-sl="back"></span></button></div><div class="alist" id="aList"></div></div>`;
const pgFr=document.createElement('section');pgFr.className='apg';pgFr.id='pgFr';
document.body.insertBefore(pgSr,document.querySelector('nav.bbar'));document.body.insertBefore(pgFr,pgSr);
/* online start page: part of the app, so the tab opens at once; only a real lobby opens its own page */
const pgOn=document.createElement('section');pgOn.className='apg';pgOn.id='pgOn';document.body.insertBefore(pgOn,pgFr);
const onGo=q=>{const b=pgOn.querySelector(q.new?'#onMk':'#onJn');if(!(KK.profile()||{}).name){openEdit();return}if(navigator.onLine===false&&!(window.KO&&KO.mock)){onErr(t('onOff'));return}
  if(b){b.disabled=true;b.classList.add('ld')}const u=new URLSearchParams(q);if(window.KO&&KO.mock)u.set('mock','1');location.href='lobby.html?'+u};
const onErr=m=>{const e=pgOn.querySelector('.oer');if(e)e.textContent=m};
function onFriends(){const b=pgOn.querySelector('#onFr');if(b)b.innerHTML=friendsList()||`<div class="acard arows" style="margin-top:14px"><button class="arw" type="button" data-kf="1"><span class="ri">${IC.addP}</span><span class="rt"><b>${esc(t('onInv'))}</b></span>${IC.chev}</button></div>`}
function paintOnline(){pgOn.innerHTML=`<div class="atop"><h1>${esc(t('online'))}</h1><button class="aav" type="button" aria-label="Profile"></button></div><p class="osb">${esc(t('onS'))}</p><div class="obk"></div>
  <div class="olc">${IC.online}<b>${esc(t('onNew'))}</b><span>${esc(t('onNewB'))}</span><button type="button" id="onMk">${esc(t('onMk'))}</button></div>
  <form class="ojc" autocomplete="off"><label for="onCd">${esc(t('onCode'))}</label><div><input id="onCd" maxlength="4" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="····"><button type="submit" id="onJn">${esc(t('onJoin'))}</button></div><p class="oer" role="alert"></p></form><div id="onFr"></div>`;
  const i=pgOn.querySelector('#onCd'),go=()=>{const c=window.KO?KO.clean(i.value):i.value;if(c.length!==4){onErr(t('onErr'));return}i.blur();onGo({room:c})};
  i.oninput=()=>{const v=window.KO?KO.clean(i.value):i.value;if(v!==i.value)i.value=v;onErr('');if(v.length===4)go()};pgOn.querySelector('form').onsubmit=e=>{e.preventDefault();go()};
  pgOn.querySelector('#onMk').onclick=()=>onGo({new:'1'});onFriends();paintAv();
  if(window.KO&&KO.last&&KO.last())KO.lastOk().then(c=>{const b=pgOn.querySelector('.obk');if(c&&b)b.innerHTML=`<a class="acard ame" href="lobby.html?room=${encodeURIComponent(c)}${KO.mock?'&mock=1':''}"><span class="okd"></span><span class="mt"><b>${esc(t('onBk'))}</b><small>${esc(c)}</small></span>${IC.chev}</a>`})}
pgOn.addEventListener('click',e=>{if(e.target.closest('a.jn'))return;const pf=e.target.closest('[data-pf]');if(pf){KF.profile(pf.dataset.pf);return}const k=e.target.closest('[data-kf]');if(k)openFriends(k.dataset.kf)});
addEventListener('pageshow',e=>{if(e.persisted&&document.body.dataset.tab==='online')paintOnline()});
const AR=g=>window.KK_ART?KK_ART(g):'';
const CATS=[['new','#3b3fa8','#2a2580',g=>g.isNew],['online','#f08a5d','#e04a55',g=>ONLINE.includes(g.id)],['two','#3c9be2','#1f5c99',g=>g.p==='p_2'],['group','#3b4452','#151a22',g=>g.p==='p_3'||g.p==='p_4'],
  ['teams','#d8423c','#86201f',g=>g.p==='p_teams'||g.id==='tabu'],['party','#9aa1ab','#4d525b',null,'party.html'],['fav','#2f8f52','#185a32',g=>K.FAV().includes(g.id)],['all','#2d3542','#10151c',()=>true]];
let curCat=null;
function paintCats(){$('aCats').innerHTML=CATS.map(([k,c1,c2,f,href])=>{const gs=f?K.GAMES.filter(f):[];if(k==='new'&&!gs.length)return '';const arts=href?`<span class="ic2 one">${AR('cup')}</span>`:`<span class="ic2${gs.length<2?' one':''}">${gs.slice(0,2).map(g=>AR(g.id)).join('')||AR('cup')}</span>`;
  return `<${href?`a href="${href}"`:'button type="button"'} class="acat" data-cat="${k}" style="background:linear-gradient(180deg,${c1},${c2})">${arts}<span>${esc(t('c_'+k))}</span></${href?'a':'button'}>`}).join('')}
const gName=g=>K.t('g_'+g.id),gDesc=g=>K.t('g_'+g.id+'_d');
function rowHTML(g){return `<a class="arow" href="${g.href}" style="--c:${g.c}"><span class="ai">${AR(g.id)}</span><span class="at"><b>${esc(gName(g))}</b><small>${esc(gDesc(g))}</small></span><span class="ag">${esc(t('play'))}</span></a>`}
const norm=s=>String(s).toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/­/g,'');
function paintSearch(){const q=norm($('aQ').value.trim());$('aSf').classList.toggle('has',!!q);
  if(!q&&!curCat){$('aCatW').classList.remove('hide');$('aRes').classList.add('hide');return}
  $('aCatW').classList.add('hide');$('aRes').classList.remove('hide');$('aBk').classList.toggle('hide',!curCat||!!q);
  let list,title;if(q){list=K.GAMES.filter(g=>norm(gName(g)+' '+gDesc(g)+' '+g.id+' '+(KK.ALIAS[g.id]||'')).includes(q));title=t('results')}
  else{const c=CATS.find(x=>x[0]===curCat);list=K.GAMES.filter(c[3]);title=t('c_'+curCat)}
  $('aResT').textContent=title;
  let h=(!q&&curCat==='online')?`<a class="arow" href="#online" style="--c:#30d158"><span class="ai" style="font-size:30px">🌐</span><span class="at"><b>${esc(t('openLobby'))}</b><small>${esc(t('openLobbyB'))}</small></span><span class="ag">${esc(t('online'))}</span></a>`:'';
  if(q&&q.length>1){const ex=(k,w)=>norm(k+' '+w).includes(q);if(ex(t('openLobby')+' '+t('online'),'online lobby lobi freunde code qr'))h+=`<a class="arow" href="#online" style="--c:#30d158"><span class="ai" style="font-size:30px">🌐</span><span class="at"><b>${esc(t('openLobby'))}</b><small>${esc(t('openLobbyB'))}</small></span><span class="ag">${esc(t('online'))}</span></a>`;if(ex(t('c_party'),'party modus party mode parti modu turnier'))h+=`<a class="arow" href="party.html" style="--c:#ff4fd8"><span class="ai">${AR('cup')}</span><span class="at"><b>${esc(K.t('c_party'))}</b><small>${esc(K.t('c_partyD'))}</small></span><span class="ag">${esc(t('play'))}</span></a>`}
  h+=list.map(rowHTML).join('');$('aList').innerHTML=h||`<p class="aempty">${esc(t('noRes'))}</p>`}
$('aQ').addEventListener('input',paintSearch);$('aClr').onclick=()=>{$('aQ').value='';paintSearch();$('aQ').focus()};
$('aCats').onclick=e=>{const b=e.target.closest('button[data-cat]');if(!b)return;vib(8);curCat=b.dataset.cat;paintSearch();scrollTo(0,0)};
$('aBk').onclick=()=>{curCat=null;paintSearch()};
$('aQ').addEventListener('keydown',e=>{if(e.key==='Enter')$('aQ').blur()});

function orbSvg(){const figs=['who','imp','emoji'];return `<svg class="orb" viewBox="0 0 340 250" aria-hidden="true"><defs>
  <linearGradient id="orbG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a7a"/><stop offset=".5" stop-color="#ff2d55"/><stop offset="1" stop-color="#ffb3c2"/></linearGradient>
  <filter id="orbB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
  ${figs.map((f,i)=>`<clipPath id="oc${i}"><circle cx="0" cy="0" r="1"/></clipPath>`).join('')}</defs>
  <g transform="rotate(-18 170 135)">${[0,1,2,3,4].map(i=>`<ellipse cx="170" cy="135" rx="${150-i*7}" ry="${56-i*3}" fill="none" stroke="url(#orbG)" stroke-width="${i?1.6:3}" opacity="${1-i*.15}"/>`).join('')}
  <ellipse cx="170" cy="135" rx="150" ry="56" fill="none" stroke="#ff2d55" stroke-width="10" opacity=".45" filter="url(#orbB)"/></g>
  ${[[170,138,52,'#d9a6ff','#7a5cff'],[92,98,30,'#a9d4ff','#3a7bd5'],[258,62,32,'#ffb3c9','#ff6b9a']].map(([x,y,r,c1,c2],i)=>`<g><circle cx="${x}" cy="${y}" r="${r+3}" fill="#2a2a2d"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c1}"/><svg x="${x-r*1.25}" y="${y-r*1.05}" width="${r*2.5}" height="${r*2.5}" viewBox="0 0 200 200">${window.KK_ART_G?KK_ART_G(figs[i]):''}</svg></g>`).join('')}
 </svg>`}
function paintFriends(){const pr=KK.profile()||{};const nm=pr.name||t('profNew');const u=pr.user?'@'+pr.user:t('meSub');
  pgFr.innerHTML=`<div class="atop"><h1 data-sl="friends">${esc(t('friends'))}</h1><button class="aav" type="button" aria-label="Profile"></button></div>
  <div class="acard"><button class="ame" type="button" id="frMe"><span class="aav"></span><span class="mt"><b>${esc(nm)}</b><small>${esc(u)}</small></span>${IC.chev}</button></div>
  <div class="acard arows" style="margin-top:14px"><button class="arw" type="button" data-kf="add"><span class="ri">${IC.plus}</span><span class="rt"><b>${esc(t('frAdd'))}</b></span>${IC.chev}</button></div>
  ${friendsList()}
  <h2 class="ash">${esc(t('frPlay'))}</h2>
  <div class="acard arows"><a class="arw" href="#online"><span class="ri">${IC.online}</span><span class="rt"><b>${esc(t('frLobby'))}</b><small>${esc(t('frLobbyB'))}</small></span>${IC.chev}</a>
   <button class="arw" type="button" data-kf="r"><span class="ri">${IC.trophy}</span><span class="rt"><b>${esc(t('frRank'))}</b><small>${esc(t('frRankB'))}</small></span>${IC.chev}</button>
   <button class="arw" type="button" data-kf="c"><span class="ri">${IC.qr}</span><span class="rt"><b>${esc(t('frCode'))}</b><small>${esc(t('frCodeB'))}</small></span>${IC.chev}</button></div>`;
  paintAv()}
function friendsList(){const fl=window.KF&&KF.list?KF.list():[];if(!fl.length)return '';
  return `<h2 class="ash">${esc(t('myFr'))} · ${fl.length}</h2><div class="acard arows">${fl.map(f=>`<div class="arw afr${f.on?' on':''}" role="button" tabindex="0" data-pf="${esc(f.id)}"><span class="fa">${KF.avHTML(f)}<i></i></span><span class="rt"><b>${esc(f.n)}</b><small>${esc(f.status)}</small></span>${f.r?`<a class="jn" href="lobby.html?room=${encodeURIComponent(f.r)}">${esc(t('join'))}</a>`:IC.chev}</div>`).join('')}</div>`}
if(window.KF&&KF.sub)KF.sub(()=>{if(document.body.dataset.tab==='friends')paintFriends();if(document.body.dataset.tab==='online')onFriends()});
pgFr.addEventListener('click',e=>{if(e.target.closest('a.jn'))return;if(e.target.closest('#frMe')){openGC();return}const pf=e.target.closest('[data-pf]');if(pf){KF.profile(pf.dataset.pf);return}const k=e.target.closest('[data-kf]');if(k)openFriends(k.dataset.kf)});
function openFriends(go){const pr=KK.profile()||{};if(!pr.name){openEdit();return}if(window.KF)KF.open(null,go)}

/* word packs (star) */
const PKI={silvester:['🎆','#c98a00'],trend:['🔥','#ff2d87'],gaming:['🎮','#7b2cff'],football:['⚽','#1f9d55'],austria:['🏔️','#e0103a'],turkey:['🧿','#0a84ff']};
function openPacks(){vib(10);const P=window.KK_PACKS||{},li=['tr','de','en'].indexOf(KK.lang());const o=document.createElement('div');o.className='ksh';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="p"><div class="nb"><button type="button" aria-label="${esc(t('cancel'))}">${IC.x}</button><b>${esc(t('pkT'))}</b><span></span></div><div class="ult"><div class="uh"><i>${IC.star}</i><span><b>Känks Ultimate</b><small>${esc(t('ulL'))}</small></span></div><ul>${['ul1','ul2','ul3','ul4'].map(x=>`<li>${esc(t(x))}</li>`).join('')}</ul><div class="us">${esc(t('ulS'))}</div><p>${esc(t('ulF'))}</p></div><p class="osb" style="margin:18px 2px 8px">${esc(t('pkB'))}</p>${Object.keys(P).map(k=>`<button class="pkr" type="button" data-p="${k}" style="--c:${(PKI[k]||['','#7b2cff'])[1]}"><i>${(PKI[k]||['✨'])[0]}</i><span><b>${esc(P[k].n[li<0?1:li])}</b><small>${esc(t('pkN',{n:P[k].w.split(';').filter(Boolean).length}))}</small></span>${IC.chev}</button>`).join('')}</div>`;
  document.body.appendChild(o);const close=()=>o.remove();o.querySelector('.nb button').onclick=close;swipeClose(o.querySelector('.p'),close);
  o.addEventListener('click',e=>{if(e.target===o){close();return}const b=e.target.closest('[data-p]');if(!b)return;const c=KK.json('kk_imp',{});c.cats=['pk_'+b.dataset.p];KK.set('kk_imp',JSON.stringify(c));location.href='impostor.html'})}
$('ahPk').onclick=openPacks;

/* show a tab */
function show(k){if(!['home','online','friends','search'].includes(k))k='home';document.body.dataset.tab=k;setTabOn(k);
  if(k==='online')paintOnline();if(k==='friends')paintFriends();if(k==='search'){curCat=null;paintCats();paintSearch()}
  try{history.replaceState(null,'','#'+k)}catch(e){}scrollTo(0,0);if(typeof navUpd==='function')navUpd()}
document.addEventListener('click',e=>{if(e.target.closest('.aav')&&!e.target.closest('#frMe')){vib(8);K.openSets()}});

/* texts + avatars */
function paintAv(){const h=KK.avatarHTML();document.querySelectorAll('.aav').forEach(a=>a.innerHTML=uniq(h))}
/* every copy of the figure gets its own colour ids, otherwise a hidden page takes the colours away from the visible one */
let uqN=0;function uniq(h){const n='_u'+(++uqN);return h.replace(/\bid="([^"]+)"/g,(m,i)=>`id="${i+n}"`).replace(/url\((['"]?)#([^)'"]+)\1\)/g,(m,q,i)=>`url(#${i+n})`).replace(/href="#([^"]+)"/g,(m,i)=>`href="#${i+n}"`)}
/* question of the day: the same for everyone, opens "Who would rather" with exactly this question */
const dq=document.createElement('a');dq.className='dq7';{const q=document.querySelector('.hq');if(q)q.before(dq)}
function paintDaily(){const R=window.RATHER_CARDS;if(!R)return;const l=(R[KK.lang()]||R.de).f.trim().split('\n'),d=new Date(),i=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%l.length;
  dq.href='rather.html?dq='+i;dq.innerHTML=`<span class="qi">${IC.star}</span><span><small>${esc(t('dqT'))}</small><b>${esc(t('dqP')+' '+l[i].replace(/^…\s*/,''))}</b></span>${IC.chev}`}
addEventListener('pageshow',e=>{if(e.persisted)paintDaily()});
function paintTexts(){greet();paintDaily();document.querySelectorAll('[data-sl]').forEach(e=>e.textContent=t(e.dataset.sl));document.querySelectorAll('[data-tl]').forEach(e=>e.textContent=t(e.dataset.tl));
  try{navUpd()}catch(e){}$('aQ').placeholder=t('searchPh');[...$('car').children].forEach(a=>{delete a.dataset.dec;a.querySelectorAll('.ceb,.cring').forEach(x=>x.remove())});decorateCar()}
const _render=K.render;
new MutationObserver(()=>{paintTexts();paintAv()}).observe($('profB'),{childList:true});
tabbar('home');
const anav=document.createElement('div');anav.className='anav';anav.innerHTML='<b></b><button class="aav" type="button" aria-label="Profile"></button>';document.body.appendChild(anav);
/* runs at most once per frame and only touches the page when something changed */
let nuK='',nuR=0;function navUpd(){if(nuR)return;nuR=requestAnimationFrame(()=>{nuR=0;const k=document.body.dataset.tab||'home',on=scrollY>(k==='home'?64:48),s=k+(on?1:0)+KK.lang();if(s===nuK)return;nuK=s;anav.querySelector('b').textContent=k==='home'?'Känks':t(k);anav.classList.toggle('on',on)})}
addEventListener('scroll',navUpd,{passive:true});
paintTexts();paintAv();
/* friends online dot */
setInterval(()=>{const b=$('bFr');if(b&&tabNav){const a=tabNav.querySelector('[data-tab=friends]');if(a)a.classList.toggle('live',b.classList.contains('live'))}},3000);
show((location.hash||'').slice(1)||'home');
addEventListener('hashchange',()=>show((location.hash||'').slice(1)));

/* ================= settings → Apple Settings ================= */
const sets=$('sets');{const sb=document.querySelector('#sets .sbk');if(sb)sb.innerHTML=IC.x}
function patchSets(){const sAv=$('sAv');if(sAv)sAv.innerHTML=KK.avatarHTML();const pr=KK.profile()||{};const sub=document.querySelector('#sProf small');if(sub)sub.textContent=pr.user?'@'+pr.user+' · '+t('meSub'):t('meSub');
  const pc=$('sProf');if(pc&&!pc.parentElement.classList.contains('pgrp')){const g=document.createElement('div');g.className='glist pgrp';pc.before(g);g.appendChild(pc);const fr=$('sFrR');if(fr)g.appendChild(fr)}}
new MutationObserver(()=>{if(!sets.classList.contains('hide'))patchSets()}).observe(sets,{attributes:true,attributeFilter:['class']});
$('sProf').onclick=e=>{e.stopPropagation();openGC()};
$('sFrR').onclick=e=>{e.stopPropagation();openFriends()};
/* the old profile sheet is replaced by "Edit profile" */
const oldProf=$('prof');new MutationObserver(()=>{if(!oldProf.classList.contains('hide')){oldProf.classList.add('hide');delete oldProf.dataset.parent;openEdit()}}).observe(oldProf,{attributes:true,attributeFilter:['class']});

/* ================= Game Center profile ================= */
let gc=null;
function openGC(){if(gc)gc.remove();vib(10);gc=document.createElement('div');gc.className='gcov';gc.id='gcP';gc.setAttribute('role','dialog');gc.setAttribute('aria-modal','true');
  gc.innerHTML=`<div class="gcsh"><button class="gcx" type="button" aria-label="Close">${IC.x}</button><div class="gcb"></div></div>`;document.body.appendChild(gc);paintGC();
  gc.querySelector('.gcx').onclick=closeGC;gc.addEventListener('click',e=>{if(e.target===gc)closeGC()});swipeClose(gc.querySelector('.gcsh'),closeGC)}
function closeGC(){if(!gc)return;const s=gc.querySelector('.gcsh');s.style.transition='transform .25s';s.style.transform='translateY(105%)';const g=gc;gc=null;setTimeout(()=>g.remove(),240)}
function paintGC(){if(!gc)return;const pr=KK.profile()||{},s=KK.stats(),got=(KK.ACH||[]).filter(a=>(KK.achieved()||{})[a[0]]).length,stk=KK._streak?KK._streak(s.days||[]):0;
  const big=pr.user||pr.name||t('profNew'),small=pr.user&&pr.name?pr.name+(KK.ageOf(pr.birth)!=null?' · '+KK.ageOf(pr.birth):''):'';
  gc.querySelector('.gcb').innerHTML=`<div class="gchd"><button class="gcav" type="button" id="gcAv" aria-label="${esc(t('ePhoto'))}">${KK.avatarHTML(pr)}</button><h1>${esc(big)}</h1>${small?`<p>${esc(small)}</p>`:''}<button class="gced" type="button" id="gcEd">${esc(t('edit'))}</button></div>
   <h2>${esc(t('gcFriends'))}</h2>
   <div class="gcg"><button class="gcr" type="button" data-kf="1"><span class="gix">${IC.friends}</span><span class="gtx"><b>${esc(t('gcAll'))}</b><small>${esc(t('gcAllB'))}</small></span>${IC.chev}</button></div>
   <div class="gcg"><button class="gcr" type="button" data-kf="add"><span class="gix">${IC.addP}</span><span class="gtx"><b>${esc(t('gcAdd'))}</b></span>${IC.chev}</button><button class="gcr" type="button" data-kf="r"><span class="gix">${IC.trophy}</span><span class="gtx"><b>${esc(t('gcRank'))}</b></span>${IC.chev}</button></div>
   <h2>${esc(t('gcOver'))}</h2>
   <div class="gcg"><button class="gcr tall" type="button" data-st="1"><span class="gix big">🎲</span><span class="gtx"><b>${esc(t('gcGames'))}</b><small>${esc(t('gcGamesB',{n:s.total||0}))}</small></span>${IC.chev}</button></div>
   <div class="gcg"><button class="gcr tall" type="button" data-st="1"><span class="gix big">🏅</span><span class="gtx"><b>${esc(t('gcAch'))}</b><small>${esc(t('gcAchB',{n:got,m:(KK.ACH||[]).length}))}</small></span>${IC.chev}</button></div>
   ${stk>=2?`<div class="gcg"><button class="gcr tall" type="button" data-st="1"><span class="gix big">🔥</span><span class="gtx"><b>${esc(t('gcStreak'))}</b><small>${esc(t('gcStreakB',{n:stk}))}</small></span>${IC.chev}</button></div>`:''}`;
  gc.querySelector('#gcAv').onclick=avatarMenu;gc.querySelector('#gcEd').onclick=openEdit;
  gc.querySelectorAll('[data-kf]').forEach(b=>b.onclick=()=>{closeGC();openFriends(b.dataset.kf)});gc.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{closeGC();document.querySelectorAll('.sheet:not(.hide)').forEach(x=>x.classList.add('hide'));K.openStats()})}
function swipeClose(sh,close){let y0=null,dy=0,drag=false,t0=0;
  sh.addEventListener('touchstart',e=>{if(sh.scrollTop>2||e.target.closest('input')){y0=null;return}y0=e.touches[0].clientY;dy=0;drag=false;t0=Date.now()},{passive:true});
  sh.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0;if(!drag){if(d>8&&sh.scrollTop<=0)drag=true;else{if(d<-4)y0=null;return}}dy=Math.max(0,d);if(e.cancelable)e.preventDefault();sh.style.transition='none';sh.style.transform=`translateY(${dy}px)`},{passive:false});
  const end=()=>{if(!drag){y0=null;return}const v=dy/Math.max(1,Date.now()-t0);y0=null;drag=false;if(dy>120||(dy>45&&v>.55))close();else{sh.style.transition='transform .25s';sh.style.transform=''}};
  sh.addEventListener('touchend',end);sh.addEventListener('touchcancel',end)}

/* ================= avatar menu (action sheet) ================= */
function refreshAll(){paintAv();patchSets();paintGC();const e=document.querySelector('.ksh .eav .gcav');if(e)e.innerHTML=KK.avatarHTML(EP||undefined);try{_render()}catch(e){}paintAv();try{window.KF&&KF.saveMe()}catch(e){}}
function avatarMenu(){vib(10);const has=!!KK.photo();const o=document.createElement('div');o.className='kas';
  o.innerHTML=`<div class="g">${has?`<button type="button" data-a="view">${IC.eye}${esc(t('asView'))}</button>`:''}<button type="button" data-a="lib">${IC.lib}${esc(t('asLib'))}</button><button type="button" data-a="cam">${IC.cam}${esc(t('asCam'))}</button><button type="button" data-a="fig">${IC.fig}${esc(t('asFig'))}</button>${has?`<button type="button" class="red" data-a="del">${IC.trash}${esc(t('asDel'))}</button>`:''}</div><div class="g c"><button type="button" data-a="x">${esc(t('cancel'))}</button></div>`;
  document.body.appendChild(o);const close=()=>o.remove();o.addEventListener('click',e=>{if(e.target===o){close();return}const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;close();
    if(a==='view')viewPhoto();if(a==='lib'||a==='cam')KK.pickPhoto(a==='cam',d=>{if(!d){toast(t('photoErr'));return}try{KK.setPhoto(d);vib([20,30,20]);refreshAll()}catch(err){toast(t('photoErr'))}});
    if(a==='fig')figPicker();if(a==='del'){KK.setPhoto('');refreshAll()}})}
KK.avatarMenu=avatarMenu;
function viewPhoto(){const p=KK.photo();if(!p)return;const v=document.createElement('div');v.className='kview';v.innerHTML=`<img src="${p}" alt=""><button class="gcx" type="button" aria-label="Close">${IC.x}</button>`;document.body.appendChild(v);v.onclick=()=>v.remove()}
function figPicker(){const pr=KK.profile()||{};const cur=EP?EP.av:pr.av;KK_FACES.edit(KK.photo()?null:cur||'',c=>{const p=Object.assign({},KK.profile()||{},{av:c});KK.setProfile(p);if(EP)EP.av=c;KK.setPhoto('');vib([15,25,15]);refreshAll()},(EP&&EP.name)||pr.name)}

/* ================= edit profile ================= */
let EP=null,ed=null;
function openEdit(){if(ed)ed.remove();const pr=KK.profile()||{};EP={name:pr.name||'',user:pr.user||'',birth:pr.birth||'',av:pr.av||'',notif:pr.notif!==false,lang:KK.lang()};
  ed=document.createElement('div');ed.className='ksh';ed.style.zIndex=72;ed.setAttribute('role','dialog');ed.setAttribute('aria-modal','true');paintEdit();document.body.appendChild(ed);
  ed.addEventListener('click',e=>{if(e.target===ed)closeEdit()})}
function closeEdit(){if(!ed)return;const p=ed.querySelector('.p');p.style.transition='transform .25s';p.style.transform='translateY(105%)';const x=ed;ed=null;EP=null;setTimeout(()=>x.remove(),240)}
function paintEdit(){const today=new Date().toISOString().slice(0,10);
  ed.innerHTML=`<div class="p"><div class="nb"><button type="button" id="eCan" aria-label="${esc(t('cancel'))}">${IC.x}</button><b>${esc(t('edit'))}</b><button type="button" class="ok" id="eOk" aria-label="${esc(t('done'))}">${IC.ok}</button></div>
   <div class="eav"><button class="gcav" type="button" id="eAv">${KK.avatarHTML(EP)}</button><button class="lk" type="button" id="eAv2">${esc(t('ePhoto'))}</button></div>
   <div class="kgl"><div class="r"><label for="eName">${esc(t('eName'))}</label><input type="text" id="eName" maxlength="20" autocomplete="nickname" placeholder="${esc(t('eNamePh'))}" value="${esc(EP.name)}"></div>
    <div class="r"><label for="eUser">${esc(t('eUser'))}</label><span class="at">@</span><input type="text" id="eUser" maxlength="20" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="${esc(t('eUserPh'))}" value="${esc(EP.user)}" style="flex:0 1 auto;width:100%"></div></div>
   <div class="kgl"><div class="r"><label for="eBirth">${esc(t('eBirth'))}</label><input type="date" id="eBirth" min="1920-01-01" max="${today}" value="${esc(EP.birth)}"${(KK.profile()||{}).birth?' disabled style="opacity:.55"':''}></div></div><p style="margin:8px 16px 0;font-size:13px;line-height:1.35;color:rgba(235,235,245,.6)">${esc({de:(KK.profile()||{}).birth?'Das Geburtsdatum kann nicht mehr geändert werden.':'Das Geburtsdatum kann nur einmal eingetragen und danach nicht mehr geändert werden.',tr:(KK.profile()||{}).birth?'Doğum tarihi artık değiştirilemez.':'Doğum tarihi yalnızca bir kez girilir, sonra değiştirilemez.',en:(KK.profile()||{}).birth?'Your birthday can no longer be changed.':'You can enter your birthday once. It can’t be changed afterwards.'}[KK.lang()])}</p>
   <div class="kgh">${esc(t('eLang'))}</div>
   <div class="kgl" id="eLang">${[['de','🇩🇪 Deutsch'],['tr','🇹🇷 Türkçe'],['en','🇬🇧 English']].map(([k,n])=>`<button type="button" class="r" data-l="${k}"><span class="ln">${n}</span><span class="ck">${EP.lang===k?'✓':''}</span></button>`).join('')}</div>
   <div class="kgl"><label class="r" for="eNotif"><span>${esc(t('eNotif'))}</span><input type="checkbox" class="sw3" id="eNotif"${EP.notif?' checked':''}></label>${KK.photo()?`<label class="r" for="ePub"><span>${esc(t('ePub'))}</span><input type="checkbox" class="sw3" id="ePub"${KK.get('kk_pubpic','')==='1'?' checked':''} onchange="KK.set('kk_pubpic',this.checked?'1':'0');window.KF&&KF.saveMe()"></label>`:''}</div>
   <p class="kerr" id="eErr" role="alert"></p><p class="kgf">${esc(t('eNote'))}</p></div>`;
  const q=s=>ed.querySelector(s);q('#eCan').onclick=closeEdit;q('#eOk').onclick=saveEdit;q('#eAv').onclick=avatarMenu;q('#eAv2').onclick=avatarMenu;
  q('#eLang').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;grab();EP.lang=b.dataset.l;vib(8);if(K.setLang)K.setLang(EP.lang);paintTexts();paintEdit()};
  q('#eUser').oninput=e=>{const v=e.target.value.replace(/[^A-Za-z0-9_.]/g,'');if(v!==e.target.value)e.target.value=v};
  q('#eName').onkeydown=e=>{if(e.key==='Enter')q('#eUser').focus()};swipeClose(q('.p'),closeEdit)}
function grab(){if(!ed)return;const q=s=>ed.querySelector(s);EP.name=q('#eName').value.trim().slice(0,20);EP.user=q('#eUser').value.trim();EP.birth=q('#eBirth').value;EP.notif=q('#eNotif').checked}
function saveEdit(){grab();const err=ed.querySelector('#eErr');
  if(!EP.name){err.textContent=t('errName');ed.querySelector('#eName').focus();return}
  if(!EP.user)EP.user=KK.userFrom(EP.name);
  if(!KK.userOk(EP.user)){err.textContent=t('errUser');ed.querySelector('#eUser').focus();return}
  const age=KK.ageOf(EP.birth);if(EP.birth&&(age==null||age<4||age>110)){err.textContent=t('errBirth');return}
  const old=((KK.profile()||{}).name||'').toLowerCase(),p=Object.assign({},KK.profile()||{},{name:EP.name,user:EP.user,birth:EP.birth||null,age:age,notif:EP.notif});KK.setProfile(p);setTimeout(()=>{try{window.KF&&KF.saveMe()}catch(e){}},50);
  let pl=KK.players()||[];const nw=EP.name.toLowerCase();if(old&&old!==nw)pl=pl.some(n=>n.toLowerCase()===nw)?pl.filter(n=>n.toLowerCase()!==old):pl.map(n=>n.toLowerCase()===old?EP.name:n);if(!pl.some(n=>n.toLowerCase()===nw))pl.unshift(EP.name);KK.setPlayers(pl);
  KK.markAge();vib([20,30,20]);closeEdit();toast(t('saved'));refreshAll();if(document.body.dataset.tab==='friends')paintFriends()}
KK.openEdit=openEdit;KK.openGC=openGC;
/* people who set Känks up before 5.0 get the new setup once, so they can add a username, birthday and photo */
{const pr=KK.profile()||{};if(KK.get('kk_onb','')==='1'&&!pr.user&&window.KK_ONB&&!document.querySelector('.onb'))
  setTimeout(()=>KK_ONB.open({setLang:l=>K.setLang(l),applyLook:()=>K.applyLook(),done:()=>{try{_render()}catch(e){}paintAv();paintTexts()}}),400)}
})();
