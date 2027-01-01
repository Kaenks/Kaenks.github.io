/* Känks Plus — features shared by every page (loaded after kk.js) */
(()=>{
const L=KK.lang(),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const P={
de:{night:'🌙 Highlight des Abends',share:'Siegerkarte teilen',wheel:'Strafe drehen',wheelT:'Strafen-Rad',spin:'Drehen!',close:'Schließen',starter:'Wer fängt an?',rulesT:'So geht’s in 15 Sekunden',rulesGo:'Verstanden – los!',rate:'Wie war’s?',thanks:'Danke fürs Bewerten!',own:'Eigene Karten',ownT:'Eigene Karten',ownSave:'Speichern',ownHint:'Eine Karte pro Zeile. Sie werden zu den normalen Karten gemischt.',ownSaved:'Gespeichert',oT:'Wahrheit-Fragen',oP:'Pflicht-Aufgaben',oStory:'Fragen (Schnell-Modus)',oList:'Themen „Nenne 3“',oHot:'Fragen',oNf:'Ich hab noch nie … (Familie)',oNp:'Ich hab noch nie … (Party)',oRf:'Wer würde eher … (Familie)',oRp:'Wer würde eher … (Party)',ordFix:'Feste Reihenfolge',ordRnd:'Zufällige Reihenfolge',ordHint:'Gedrückt halten und ziehen zum Sortieren',starterT:'Wer fängt an?',starts:'{n} fängt an!',read:'Vorlesen',
 groups:'Gruppen',save:'Gruppe speichern',shuffle:'Mischen',clear:'Alle entfernen',count:'{n} Spieler',groupName:'Name der Gruppe?',saved:'Gruppe „{n}“ gespeichert',noGroups:'Noch keine Gruppen gespeichert',load:'Laden',del:'Löschen',
 copied:'Bild gespeichert',won:'Ergebnis · {g}',made:'gespielt mit Känks · ohne Werbung',
 pen:`🐸|Tiergeräusch|Mach 10 Sekunden dein bestes Tiergeräusch.
🤖|Roboter|Sprich 1 Minute lang wie ein Roboter.
💃|Solo-Tanz|Tanz 15 Sekunden ohne Musik.
🦵|Flamingo|Steh 30 Sekunden auf einem Bein.
🏋️|Kniebeugen|Mach 10 Kniebeugen.
🤸|Hampelmann|Mach 10 Hampelmänner.
😂|Flachwitz|Erzähl einen richtig schlechten Witz.
🙊|Flüstern|Sprich bis zur nächsten Runde nur flüsternd.
🎤|Ständchen|Sing laut „Alles Gute zum Geburtstag“ für dich selbst.
🥰|Komplimente|Mach jedem in der Runde ein Kompliment.
🤳|Grimasse|Mach ein Selfie mit deiner besten Grimasse.
🎭|Nachmachen|Imitiere jemanden aus der Runde, bis es jemand errät.
🔤|ABC rückwärts|Sag das Alphabet rückwärts von Z bis M.
🦆|Entengang|Geh einmal im Entengang durch den Raum.
👑|Königlich|Sprich die nächste Runde wie ein König oder eine Königin.
🧊|Pokerface|Bleib 1 Minute ernst, während alle versuchen, dich zum Lachen zu bringen.
🌀|Drehwurm|Dreh dich 5-mal im Kreis und geh dann geradeaus.
🗣️|Akzent|Sprich bis zur nächsten Runde mit einem lustigen Akzent.
📢|Werbespot|Mach 20 Sekunden Werbung für einen Gegenstand im Raum.
🧘|Statue|Erstarre 30 Sekunden wie eine Statue.
😁|Dauergrinsen|Grins bis zur nächsten Runde ununterbrochen.
🎙️|Reporter|Kommentiere 30 Sekunden lang, was im Raum passiert.
👋|High Five|Gib jedem eine besonders kreative High Five.
🐔|Huhn|Gackere wie ein Huhn, wenn jemand deinen Namen sagt – eine Runde lang.
🎬|Oscar-Rede|Halte eine 30-Sekunden-Dankesrede für deinen „Preis als Verlierer“.
🍋|Sauer|Mach das sauerste Gesicht, das du kannst – 10 Sekunden.
🖐️|Ohne Hände|Spiel die nächste Runde, ohne deine Hände zu benutzen (so gut es geht).
🙃|Rückwärts|Sag deinen vollen Namen rückwärts.`},
tr:{night:'🌙 Gecenin özeti',share:'Zafer kartını paylaş',wheel:'Ceza çarkı',wheelT:'Ceza Çarkı',spin:'Çevir!',close:'Kapat',starter:'Kim başlıyor?',rulesT:'15 saniyede nasıl oynanır',rulesGo:'Anladım – başla!',rate:'Nasıldı?',thanks:'Puan verdiğin için teşekkürler!',own:'Kendi kartların',ownT:'Kendi kartların',ownSave:'Kaydet',ownHint:'Her satıra bir kart. Normal kartlarla karıştırılır.',ownSaved:'Kaydedildi',oT:'Doğruluk soruları',oP:'Cesaret görevleri',oStory:'Sorular (Hızlı mod)',oList:'„3 tane söyle“ konuları',oHot:'Sorular',oNf:'Ben daha önce hiç … (Aile)',oNp:'Ben daha önce hiç … (Parti)',oRf:'Hangimiz … (Aile)',oRp:'Hangimiz … (Parti)',ordFix:'Sabit sıra',ordRnd:'Rastgele sıra',ordHint:'Sıralamak için basılı tut ve sürükle',starterT:'Kim başlıyor?',starts:'{n} başlıyor!',read:'Sesli oku',
 groups:'Gruplar',save:'Grubu kaydet',shuffle:'Karıştır',clear:'Hepsini sil',count:'{n} oyuncu',groupName:'Grubun adı?',saved:'„{n}“ grubu kaydedildi',noGroups:'Henüz kayıtlı grup yok',load:'Yükle',del:'Sil',
 copied:'Resim kaydedildi',won:'Sonuç · {g}',made:'Känks ile oynandı · reklamsız',
 pen:`🐸|Hayvan sesi|10 saniye en iyi hayvan sesini çıkar.
🤖|Robot|1 dakika robot gibi konuş.
💃|Solo dans|Müziksiz 15 saniye dans et.
🦵|Flamingo|30 saniye tek ayak üstünde dur.
🏋️|Squat|10 squat yap.
🤸|Zıplama|10 kez zıpla.
😂|Kötü fıkra|Çok kötü bir fıkra anlat.
🙊|Fısıltı|Sonraki tura kadar sadece fısılda.
🎤|Şarkı|Kendin için yüksek sesle „İyi ki doğdun“ söyle.
🥰|İltifat|Masadaki herkese bir iltifat et.
🤳|Komik surat|En komik suratınla selfie çek.
🎭|Taklit|Biri tahmin edene kadar masadan birini taklit et.
🔤|Ters alfabe|Alfabeyi Z’den M’ye tersten say.
🦆|Ördek yürüyüşü|Odada ördek gibi yürü.
👑|Kraliyet|Sonraki tur bir kral ya da kraliçe gibi konuş.
🧊|Poker yüzü|Herkes seni güldürmeye çalışırken 1 dakika ciddi kal.
🌀|Baş dönmesi|5 kez kendi etrafında dön, sonra düz yürü.
🗣️|Aksan|Sonraki tura kadar komik bir aksanla konuş.
📢|Reklam|Odadaki bir eşya için 20 saniye reklam yap.
🧘|Heykel|30 saniye heykel gibi donup kal.
😁|Sürekli gülümse|Sonraki tura kadar hiç durmadan gülümse.
🎙️|Spiker|30 saniye boyunca odada olanları anlat.
👋|Çak bir beşlik|Herkese çok yaratıcı bir beşlik çak.
🐔|Tavuk|Bir tur boyunca biri adını söyleyince tavuk gibi gıdakla.
🎬|Ödül konuşması|Kazandığın „en iyi kaybeden“ ödülü için 30 saniyelik teşekkür konuşması yap.
🍋|Ekşi surat|10 saniye boyunca en ekşi suratını yap.
🖐️|Elsiz|Sonraki turu elini kullanmadan oyna (elinden geldiğince).
🙃|Tersten|Tam adını tersten söyle.`},
en:{night:'🌙 Highlight of the night',share:'Share winner card',wheel:'Spin a forfeit',wheelT:'Forfeit wheel',spin:'Spin!',close:'Close',starter:'Who starts?',rulesT:'How it works in 15 seconds',rulesGo:'Got it – let’s go!',rate:'How was it?',thanks:'Thanks for rating!',own:'Own cards',ownT:'Your own cards',ownSave:'Save',ownHint:'One card per line. They get shuffled in with the normal cards.',ownSaved:'Saved',oT:'Truth questions',oP:'Dares',oStory:'Questions (quick mode)',oList:'“Name 3” topics',oHot:'Questions',oNf:'Never have I ever … (family)',oNp:'Never have I ever … (party)',oRf:'Who’s most likely to … (family)',oRp:'Who’s most likely to … (party)',ordFix:'Fixed order',ordRnd:'Random order',ordHint:'Press and hold, then drag to reorder',starterT:'Who starts?',starts:'{n} starts!',read:'Read aloud',
 groups:'Groups',save:'Save group',shuffle:'Shuffle',clear:'Remove all',count:'{n} players',groupName:'Group name?',saved:'Group “{n}” saved',noGroups:'No saved groups yet',load:'Load',del:'Delete',
 copied:'Image saved',won:'Result · {g}',made:'played with Känks · no ads',
 pen:`🐸|Animal sound|Do your best animal sound for 10 seconds.
🤖|Robot|Talk like a robot for 1 minute.
💃|Solo dance|Dance for 15 seconds without music.
🦵|Flamingo|Stand on one leg for 30 seconds.
🏋️|Squats|Do 10 squats.
🤸|Jumping jacks|Do 10 jumping jacks.
😂|Bad joke|Tell a really bad joke.
🙊|Whisper|Only whisper until the next round.
🎤|Serenade|Sing “Happy Birthday” out loud to yourself.
🥰|Compliments|Give everyone here a compliment.
🤳|Silly face|Take a selfie with your silliest face.
🎭|Impression|Impersonate someone here until someone guesses who.
🔤|ABC backwards|Say the alphabet backwards from Z to M.
🦆|Duck walk|Duck-walk once across the room.
👑|Royal|Talk like a king or queen for the next round.
🧊|Poker face|Stay serious for 1 minute while everyone tries to make you laugh.
🌀|Dizzy|Spin around 5 times, then walk in a straight line.
🗣️|Accent|Speak with a funny accent until the next round.
📢|Commercial|Do a 20-second ad for something in the room.
🧘|Statue|Freeze like a statue for 30 seconds.
😁|Non-stop smile|Keep smiling non-stop until the next round.
🎙️|Reporter|Commentate what’s happening in the room for 30 seconds.
👋|High five|Give everyone a really creative high five.
🐔|Chicken|Cluck like a chicken whenever someone says your name – for one round.
🎬|Acceptance speech|Give a 30-second speech for your “loser award”.
🍋|Sour face|Make the sourest face you can for 10 seconds.
🖐️|No hands|Play the next round without using your hands (as best you can).
🙃|Backwards|Say your full name backwards.`}}[L];
const t=(k,o)=>{let s=P[k]??k;if(o)for(const x in o)s=String(s).split('{'+x+'}').join(o[x]);return s};
const page=(location.pathname.split('/').pop()||'index.html');
const GID=Object.entries(KK.GAMES).find(([,f])=>f===page);const gameId=GID?GID[0]:null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- appearance: theme, text size, contrast, motion ---------- */
const root=document.documentElement;
root.dataset.th=KK.get('kk_theme','neon');root.dataset.fs=KK.get('kk_fs','0');
root.classList.toggle('hc',KK.get('kk_hc','0')==='1');root.classList.toggle('rm',KK.get('kk_rm','0')==='1');
{const ap=document.createElement('style');ap.textContent=`
html[data-th=gold] .bg{filter:blur(10px) hue-rotate(35deg) saturate(1.2)!important}
html[data-th=ice] .bg{filter:blur(10px) hue-rotate(160deg) saturate(1.1)!important}
html[data-th=sunset] .bg{filter:blur(10px) hue-rotate(-40deg) saturate(1.3)!important}
html[data-th=forest] .bg{filter:blur(10px) hue-rotate(95deg) saturate(1.1)!important}
html[data-th=mono] .bg{filter:blur(10px) grayscale(1) brightness(1.1)!important}
html[data-fs="1"] :is(.qt,.ctx){font-size:clamp(22px,7vw,31px)!important}
html[data-fs="1"] :is(.sub,.hint,.isub,.big p,.card span,.rl,.nlist p,.lrow,.f p,label.lab,.lab){font-size:16.5px!important}
html[data-fs="2"] :is(.qt,.ctx){font-size:clamp(24px,7.8vw,34px)!important}
html[data-fs="2"] :is(.sub,.hint,.isub,.big p,.card span,.rl,.nlist p,.lrow,.f p,label.lab,.lab){font-size:18px!important}
html[data-fs="1"] :is(.arow b,.ks-row .l,.ks-row .v,#setup.ks5 .big p){font-size:18px!important}html[data-fs="2"] :is(.arow b,.ks-row .l,.ks-row .v,#setup.ks5 .big p){font-size:19.5px!important}html[data-fs="1"] .arow small{font-size:15px!important}html[data-fs="2"] .arow small{font-size:16.5px!important}
html.hc{--mut:rgba(255,255,255,.9)!important}
html.hc :is(.glass,.glist,.box,.card,.pt,.chip){border-color:rgba(255,255,255,.45)!important}
html.hc .bg{opacity:.45!important}
html.rm *,html.rm *::before,html.rm *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
`;document.head.appendChild(ap)}

/* ---------- haptics strength (0 off, 1 normal, 2 strong) ---------- */
if(navigator.vibrate){const orig=navigator.vibrate.bind(navigator);navigator.vibrate=p=>{const h='1';if(h==='2'){p=Array.isArray(p)?p.map((x,i)=>i%2?x:Math.round(x*1.8)):Math.round(p*1.8)}return orig(p)}}

if(!gameId&&page!=='party.html')return; // the rest is for game pages
['pen-data.js','kk-pick.js'].forEach(f=>{if(document.querySelector(`script[src^="${f}"]`))return;const sc=document.createElement('script');sc.src=f+'?v='+KK.VERSION;sc.async=false;document.head.appendChild(sc)});

/* ---------- recently played + play time ---------- */
if(gameId){const r=KK.json('kk_recent',[]).filter(x=>x!==gameId);r.unshift(gameId);KK.set('kk_recent',JSON.stringify(r.slice(0,6)));
  const t0=Date.now();const flush=()=>{const d=Math.min(3*3600,Math.round((Date.now()-t0)/1000));if(d<5)return;const s=KK.stats();s.time=(s.time||0)+d;KK.set('kk_stats',JSON.stringify(s))};
  let done=false;window.addEventListener('pagehide',()=>{if(!done){done=true;flush()}})}

/* ---------- keep the screen on while playing ---------- */
let wl=null;const lock=async()=>{try{if('wakeLock' in navigator&&document.visibilityState==='visible')wl=await navigator.wakeLock.request('screen')}catch(e){}};
document.addEventListener('pointerdown',()=>{if(!wl)lock()},{once:true});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&wl)lock()});

/* ---------- styles ---------- */
const st=document.createElement('style');st.textContent=`
.kp-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center}
.kp-row button{min-height:36px;padding:0 13px;border-radius:999px;font-size:13px;font-weight:700;color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
.kp-row small{margin-left:auto;color:var(--mut,#aaa);font-weight:700;font-size:12px}
.kp-av.num{background:linear-gradient(180deg,#fff,#cfd2ff)!important;color:#140c28!important;font-family:Unbounded,"Arial Black",sans-serif}
#pList .chip{touch-action:manipulation;transition:transform .15s,box-shadow .15s}
#pList .chip.kp-drag{position:relative;z-index:20;transition:none;box-shadow:0 12px 26px rgba(0,0,0,.5),0 0 0 2px #fff;cursor:grabbing}
.kp-own{display:grid;gap:6px;margin:0 0 12px;text-align:left}.kp-own b{font-size:13px}.kp-own textarea{width:100%;box-sizing:border-box;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font:15px/1.4 Inter,system-ui,sans-serif;padding:10px 12px;resize:vertical}
.kp-rate{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:14px;color:var(--mut,#aaa)}
.kp-acts .kp-rate button{width:46px;min-width:46px;height:40px;min-height:40px;padding:0;border-radius:14px;font-size:20px}
.kp-acts .kp-rate button.on{background:rgba(198,255,61,.2)!important;border-color:#c6ff3d!important;transform:scale(1.08)}
.kp-acts .kp-rate button:disabled:not(.on){opacity:.35}
.kp-rules h3{margin:0 0 12px}.kp-steps{display:grid;gap:10px;text-align:left;margin-bottom:14px}
.kp-step{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);opacity:.18;transform:translateY(6px);transition:opacity .45s,transform .45s,border-color .45s}
.kp-step.on{opacity:1;transform:none;border-color:rgba(198,255,61,.6)}
.kp-step b{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-family:Unbounded,"Arial Black",sans-serif;font-size:14px;background:#c6ff3d;color:#1a2200}
.kp-step span{font-size:15px;line-height:1.4}
.kp-prog{height:4px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin-bottom:14px}.kp-prog i{display:block;height:100%;width:0;background:#c6ff3d;transition:width .3s linear}
.kp-ohint{font-size:11.5px;color:var(--mut,#aaa);margin-top:8px;font-weight:600;opacity:.8}
.kp-acts button.kp-pen{color:#fff;background:linear-gradient(180deg,#e0162f,#7d0715)!important;border-color:#ff4b5c!important;box-shadow:0 0 18px rgba(255,30,50,.45)!important}
.kp-av{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;font-size:11px;font-weight:900;color:#fff;margin-right:6px;flex:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
.kp-acts button.kp-night{color:#fff;background:linear-gradient(135deg,#3a1d7a,#c2187a)!important;border-color:rgba(255,79,216,.6)!important}
.kp-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:16px auto 0;max-width:440px}
.kp-acts button{flex:1;min-width:140px;min-height:50px;border-radius:999px;font-weight:800;font-size:14px;color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
.kp-say{position:absolute;top:12px;right:12px;width:36px;height:36px;min-height:36px;padding:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.25);z-index:2}
.kp-ov{position:fixed;inset:0;z-index:900;display:grid;place-items:center;background:rgba(6,3,12,.72);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);padding:20px;animation:kpf .25s}
@keyframes kpf{from{opacity:0}}
.kp-box{width:100%;max-width:400px;text-align:center;color:#fff;font-family:Inter,system-ui,sans-serif}
.kp-box h3{font-family:Unbounded,"Arial Black",sans-serif;font-size:24px;margin:0 0 14px}
.kp-wheel{position:relative;width:min(78vw,320px);aspect-ratio:1;margin:0 auto}
.kp-wheel canvas{width:100%;height:100%;border-radius:50%;box-shadow:0 20px 60px rgba(0,0,0,.5),0 0 0 6px rgba(255,255,255,.12)}
.kp-wheel::after{content:"";position:absolute;top:-8px;left:50%;transform:translateX(-50%);border:14px solid transparent;border-top:24px solid #c6ff3d;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5))}
.kp-res{min-height:64px;margin:16px 0 6px;font-weight:800;font-size:19px;line-height:1.3;display:grid;place-items:center}
.kp-box .kp-b{display:block;width:100%;min-height:54px;border-radius:999px;font-weight:800;font-size:16px;margin-top:10px;border:0}
.kp-b.pri{background:#c6ff3d;color:#000}.kp-b.sec{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.2)!important}
.kp-list{display:grid;gap:8px;margin:6px 0 10px;text-align:start;max-height:50vh;overflow:auto}
.kp-list div{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)}
.kp-list b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-list small{color:rgba(235,235,245,.6);display:block;font-weight:600}
.kp-list button{min-height:34px;padding:0 12px;border-radius:999px;font-weight:700;font-size:13px;color:#fff;background:rgba(255,255,255,.14)}
#kpConf{position:fixed;inset:0;width:100%;height:100%;z-index:800;pointer-events:none}
`;document.head.appendChild(st);

/* ---------- helpers ---------- */
const COL=['#ff2d55','#ff7a00','#ffb020','#00e08a','#22d3ff','#5a7dff','#8f6bff','#ff4fd8'];
const colOf=n=>{let h=0;for(const c of String(n))h=(h*31+c.charCodeAt(0))>>>0;return COL[h%COL.length]};
const overlay=html=>{const o=document.createElement('div');o.className='kp-ov';o.innerHTML=`<div class="kp-box">${html}</div>`;document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o)o.remove()});return o};
const vis=el=>el&&!el.classList.contains('hide')&&el.offsetParent!==null;

/* ---------- spinning wheel (used for start player + forfeits) ---------- */
function wheel(title,items,fmt,lab){lab=lab||(x=>String(x));const o=overlay(`<h3>${esc(title)}</h3><div class="kp-wheel"><canvas width="640" height="640"></canvas></div><div class="kp-res" id="kpRes"></div><button class="kp-b pri" id="kpSpin">${esc(t('spin'))}</button><button class="kp-b sec" id="kpClose">${esc(t('close'))}</button>`);
  const cv=o.querySelector('canvas'),cx=cv.getContext('2d'),n=items.length,seg=Math.PI*2/n;let ang=0,spinning=false;
  const draw=()=>{cx.clearRect(0,0,640,640);for(let i=0;i<n;i++){cx.beginPath();cx.moveTo(320,320);cx.arc(320,320,316,ang+i*seg,ang+(i+1)*seg);cx.closePath();cx.fillStyle=COL[i%COL.length];cx.fill();cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=3;cx.stroke();
      cx.save();cx.translate(320,320);cx.rotate(ang+(i+.5)*seg);cx.textAlign='right';cx.fillStyle='#fff';cx.font=`800 ${n>10?22:28}px Inter,system-ui,sans-serif`;let s=lab(items[i]);if(s.length>18)s=s.slice(0,17)+'…';cx.fillText(s,296,10);cx.restore()}
    const g=cx.createRadialGradient(300,300,10,320,320,60);g.addColorStop(0,'#fff');g.addColorStop(1,'#bbb');cx.beginPath();cx.arc(320,320,46,0,Math.PI*2);cx.fillStyle=g;cx.fill()};
  draw();o.querySelector('#kpClose').onclick=()=>o.remove();
  o.querySelector('#kpSpin').onclick=()=>{if(spinning)return;spinning=true;const target=Math.floor(Math.random()*n);const base=-Math.PI/2-(target+.5)*seg;let end=base;while(end<ang+Math.PI*2*6)end+=Math.PI*2;const start=ang,t0=performance.now(),d=3600;let lastI=-1;
    const step=now=>{const p=Math.min(1,(now-t0)/d),e=1-Math.pow(1-p,4);ang=start+(end-start)*e;draw();const i=Math.floor((((-Math.PI/2-ang)%(Math.PI*2))+Math.PI*4)%(Math.PI*2)/seg);if(i!==lastI){lastI=i;if(KK.snd())tick()}
      if(p<1)requestAnimationFrame(step);else{spinning=false;o.querySelector('#kpRes').innerHTML=fmt(items[target]);ang=ang%(Math.PI*2);window.__kpWheel={t:target,a:ang,n};burst(60);try{navigator.vibrate&&navigator.vibrate([40,30,80])}catch(e){}}};requestAnimationFrame(step)}}
let ac=null;function tick(){try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=900;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.04,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.03);o.start();o.stop(ac.currentTime+.04)}catch(e){}}

/* ---------- confetti ---------- */
function burst(n){if(root.classList.contains('rm'))return;let cv=$('#kpConf');if(!cv){cv=document.createElement('canvas');cv.id='kpConf';document.body.appendChild(cv)}
  const W=cv.width=innerWidth*2,H=cv.height=innerHeight*2,cx=cv.getContext('2d');const ps=Array.from({length:n||140},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*28,vy:-Math.random()*34-10,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.4,s:10+Math.random()*14,c:COL[Math.floor(Math.random()*COL.length)]}));
  const t0=performance.now();const step=now=>{cx.clearRect(0,0,W,H);ps.forEach(p=>{p.vy+=1.1;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});
    if(now-t0<3200)requestAnimationFrame(step);else cx.clearRect(0,0,W,H)};requestAnimationFrame(step)}
KK.confetti=burst;

/* ---------- share card ---------- */
function shareCard(){KK.sharePicker(drawWin,'kaenks-sieg')}
/* story format (9:16) for Instagram and TikTok: game, winner, podium */
async function drawWin(TH){const el=$('.kp-end:not(.hide)')||document,win=(el.querySelector('#oWin,#wWho,#win .winn,#rTitle')||{}).textContent||'';const W=1080,H=1920;
  const rows=[...el.querySelectorAll('#sb li')].slice(0,3).map(l=>({n:(l.querySelector('.nm')||{}).textContent||'',s:(l.querySelector('b')||{}).textContent||''})).filter(r=>r.n);
  const name=((document.querySelector('#setup .big h1')||{}).textContent||document.title).replace(/­/g,'').trim();
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),SF='-apple-system,"SF Pro Display",Inter,Arial,sans-serif';
  x.fillStyle=TH.bg[2];x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,TH.bg[0]);g.addColorStop(1,TH.bg[2]);x.fillStyle=g;x.fillRect(0,0,W,H);
  [[TH.glow[1],120,380,760],[TH.glow[0],980,620,760],[TH.glow[2],540,1820,700]].forEach(([col,px,py,r0])=>{const r=x.createRadialGradient(px,py,0,px,py,r0);r.addColorStop(0,col+'77');r.addColorStop(1,col+'00');x.fillStyle=r;x.fillRect(0,0,W,H)});
  x.textAlign='center';x.fillStyle='#fff';x.font='800 54px '+SF;x.fillText('Känks',540,250);
  if(gameId&&window.KK_ART_G){const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="560" height="560">${KK_ART_G(gameId)}</svg>`;
    await new Promise(r=>{const im=new Image();im.onload=()=>{x.drawImage(im,270,300,540,540);r()};im.onerror=r;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
  x.fillStyle='rgba(255,255,255,.72)';x.font='600 44px '+SF;x.fillText(name,540,930);
  const fit=(txt,max,size,min,wt)=>{let f=size;do{x.font=`${wt} ${f}px ${SF}`;f-=4}while(x.measureText(txt).width>max&&f>min);return f};
  x.fillStyle='#fff';const ws=win.split(' ');let l1=win,l2='';x.font='800 92px '+SF;if(x.measureText(win).width>920&&ws.length>1){let k=1;while(k<ws.length&&x.measureText(ws.slice(0,k+1).join(' ')).width<=920)k++;l1=ws.slice(0,k).join(' ');l2=ws.slice(k).join(' ')}
  fit(l1.length>l2.length?l1:l2||l1,920,92,48,800);x.fillText(l1,540,l2?1030:1060);if(l2)x.fillText(l2,540,1134);
  let y=1210;const MED=['#ffd60a','#d1d1d6','#d08b4c'];
  rows.forEach((r,i)=>{x.fillStyle='rgba(255,255,255,.11)';x.beginPath();x.roundRect(110,y,860,122,40);x.fill();x.fillStyle=MED[i];x.beginPath();x.arc(186,y+61,36,0,7);x.fill();x.fillStyle='#000';x.font='800 40px '+SF;x.textAlign='center';x.fillText(String(i+1),186,y+75);
    x.textAlign='left';x.fillStyle='#fff';let n=r.n;fit(n,500,46,30,600);x.fillText(n,252,y+77);x.textAlign='right';x.font='700 44px '+SF;x.fillText(r.s,930,y+77);y+=142});
  x.textAlign='center';x.fillStyle='rgba(255,255,255,.65)';x.font='600 38px '+SF;x.fillText('kaenks.github.io',540,1760);
  return c}

/* ---------- end-of-game extras: confetti + share + forfeit wheel ---------- */
const ends=['#over','#win','#result'].map(s=>$(s)).filter(e=>e&&e.tagName==='SECTION');
ends.forEach(el=>{let was=false;const chk=()=>{const v=vis(el)||!el.classList.contains('hide')&&getComputedStyle(el).display!=='none';if(v&&!was){burst(160);addActs(el);setTimeout(()=>{if(KK.nightOffer&&el.getClientRects().length&&!document.querySelector('.pk-ov,.kp-ov,.spk'))KK.nightOffer()},2600);if(!['never','rather','guess','hot','lie','emoji','chain','bolt','wave','slf','draw','wolf','five','take','rev'].includes(gameId))KK.sfx&&KK.sfx.win()}was=v};new MutationObserver(chk).observe(el,{attributes:true,attributeFilter:['class','style']});chk()});
const EI={pen:'<circle cx="9" cy="11" r="1.5" fill="currentColor"/><circle cx="15" cy="11" r="1.5" fill="currentColor"/><path d="M12 3a8 8 0 0 0-5 14.2V20.5h10v-3.3A8 8 0 0 0 12 3zM10.4 20.5v-2.2M13.6 20.5v-2.2"/>',share:'<path d="M12 15V4M8 7.5l4-4 4 4M7 11.5H5v9h14v-9h-2"/>',night:'<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',set:'<path d="M4 8h9M19 8h1M4 16h1M11 16h9"/><circle cx="16" cy="8" r="2.5"/><circle cx="8" cy="16" r="2.5"/>'};
const ETX={de:{pen:'Strafe',share:'Teilen',night:'Highlights',set:'Anpassen',other:'Anderes Spiel',nx:'Nächstes Spiel'},tr:{pen:'Ceza',share:'Paylaş',night:'Öne çıkanlar',set:'Ayarla',other:'Başka oyun',nx:'Sıradaki oyun'},en:{pen:'Penalty',share:'Share',night:'Highlights',set:'Adjust',other:'Another game',nx:'Next game'}}[L]||{};
/* tiles for the extras, one big button for the next round, a quiet one for another game */
function addActs(el){if(el.querySelector('.kp-acts'))return;el.classList.add('kp-end','e57');const ko=root.classList.contains('ko');
  const tile=(k,i)=>`<button type="button" data-k="${k}"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EI[i]}</svg></i><span>${esc(ETX[i])}</span></button>`;
  const d=document.createElement('div');d.className='kp-acts';const set=el.querySelector('#toSetup'),own=el.querySelector('#shareB');if(own)own.style.display='none';
  d.innerHTML=tile('wheel','pen')+tile(own?'own':'share','share')+(KK.nightStats&&KK.nightStats().g>=1?tile('night','night'):'')+(set&&!ko?tile('set','set'):'');
  const row=el.querySelector('.row2,.wrow,.acts');if(row)row.classList.add('kp-main');el.insertBefore(d,row||null);
  if(row&&set&&!ko){set.classList.add('e57h');const o=document.createElement('button');o.type='button';o.className='glass e57o';o.textContent=ETX.other;o.onclick=()=>{KK.home()};row.appendChild(o)}
  /* online: the host picks the next game right here, everyone comes along */
  if(ko&&window.KO&&KO.PAGES){const n=document.createElement('div');n.className='nx8';n.innerHTML=`<b>${esc(ETX.nx)}</b><div>${Object.keys(KO.PAGES).filter(g=>KO.PAGES[g]!==page).map(g=>`<button type="button" data-g="${g}">${window.KK_ART?KK_ART(g):''}</button>`).join('')}</div>`;
    n.onclick=e=>{const b=e.target.closest('[data-g]');if(!b||n.dataset.b)return;n.dataset.b=1;b.classList.add('on');KO.next(b.dataset.g).catch(()=>{delete n.dataset.b;b.classList.remove('on')})};d.after(n)}
  const fb=document.createElement('div');fb.className='kp-rate';fb.innerHTML=`<span>${esc(t('rate'))}</span><button data-r="u" aria-label="👍">👍</button><button data-r="d" aria-label="👎">👎</button>`;(el.querySelector('.nx8')||d).after(fb);
  fb.onclick=e=>d.onclick(e);
  d.onclick=e=>{const r=e.target.closest('[data-r]');if(r&&gameId){const R=KK.json('kk_rate',{}),x=R[gameId]||(R[gameId]={u:0,d:0});x[r.dataset.r]++;KK.set('kk_rate',JSON.stringify(R));r.parentNode.querySelectorAll('button').forEach(q=>{q.disabled=true;q.classList.toggle('on',q===r)});KK.toast(t('thanks'));try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}return}const b=e.target.closest('[data-k]');if(!b)return;if(b.dataset.k==='night'){KK.nightCard();return}if(b.dataset.k==='set'){set.click();return}if(b.dataset.k==='own'){own.click();return}if(b.dataset.k==='share')shareCard();else{const r=KK._lastRec;const losers=r&&r.players?r.players.filter(p=>!(r.winners||[]).includes(p)):[];if(KK.penaltyFor)KK.penaltyFor(losers.length&&losers.length<(r.players||[]).length?losers:[]);KK.flag('wheel')}}}

/* ---------- rules in 15 seconds (first visit of a game) ---------- */
if(gameId&&KK.get('kk_seen_'+gameId,'0')!=='1'&&(!navigator.webdriver||KK.get('kk_rules_test','0')==='1'))setTimeout(()=>{const hb=document.querySelector('[data-i="howB"]');const txt=hb&&hb.textContent.trim();if(!txt||document.querySelector('.pk-ov,.kp-ov'))return;
  const sents=txt.split(/(?<=[.!?…])\s+(?=[A-ZÄÖÜÇĞİŞ„“"0-9])/).filter(Boolean);const n=Math.min(4,sents.length),per=Math.ceil(sents.length/n),steps=[];for(let i=0;i<sents.length;i+=per)steps.push(sents.slice(i,i+per).join(' '));
  KK.set('kk_seen_'+gameId,'1');const o=overlay(`<div class="kp-rules"><h3>⏱️ ${esc(t('rulesT'))}</h3><div class="kp-prog"><i></i></div><div class="kp-steps">${steps.map((s,i)=>`<div class="kp-step"><b>${i+1}</b><span>${esc(s)}</span></div>`).join('')}</div><button class="kp-b pri" id="kpRulesGo">${esc(t('rulesGo'))}</button></div>`);
  const els=[...o.querySelectorAll('.kp-step')],bar=o.querySelector('.kp-prog i'),dur=15000,step=dur/els.length,t0=performance.now();let k=-1;
  const tick=now=>{if(!document.body.contains(o))return;const p=Math.min(1,(now-t0)/dur);bar.style.width=(p*100)+'%';const i=Math.min(els.length-1,Math.floor((now-t0)/step));if(i!==k){k=i;els.forEach((e,j)=>e.classList.toggle('on',j<=i))}if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
  o.querySelector('#kpRulesGo').onclick=()=>o.remove()},900);
const OWN={tod:[['t','oT'],['p','oP']],lie:[['story','oStory'],['list','oList']],hot:[['_','oHot']],never:[['f','oNf'],['p','oNp']],rather:[['f','oRf'],['p','oRp']]};
/* ---------- setup helpers: avatars, groups, shuffle, clear, start wheel ---------- */
const pl=$('#pList');
if(pl&&$('#addF')){
  const deco=()=>{const fix=KK.orderMode()==='fix';pl.querySelectorAll('.chip').forEach((ch,i)=>{let s=ch.querySelector('.kp-av');if(!ch.dataset.n){const tn=[...ch.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());ch.dataset.n=(tn&&tn.textContent||'').trim()}const n=ch.dataset.n;if(!s){s=document.createElement('span');s.className='kp-av';s.style.background=colOf(n);ch.prepend(s)}s.textContent=fix?String(i+1):(n[0]||'?').toUpperCase();s.classList.toggle('num',fix)});
    const c=$('#kpCount');if(c)c.textContent=t('count',{n:pl.querySelectorAll('.chip').length})};
  new MutationObserver(deco).observe(pl,{childList:true});
  const row=document.createElement('div');row.className='kp-row';row.innerHTML=`<button data-k="start">🍾 ${esc(t('starter'))}</button><button data-k="ord" id="kpOrd"></button>${OWN[gameId]?`<button data-k="own">✏️ ${esc(t('own'))}</button>`:''}<button data-k="groups">👥 ${esc(t('groups'))}</button><button data-k="shuffle">🔀 ${esc(t('shuffle'))}</button><button data-k="clear">🗑️ ${esc(t('clear'))}</button><small id="kpCount"></small>`;
  $('#addF').after(row);
  const paintOrd=()=>{const b=$('#kpOrd');if(b)b.textContent=KK.orderMode()==='fix'?'🔢 '+t('ordFix'):'🎲 '+t('ordRnd')};paintOrd();
  const hint=document.createElement('div');hint.className='kp-ohint';hint.textContent='↕ '+t('ordHint');row.after(hint);
  function applyOrder(arr){if(window.__NG){window.__NG.S.players.splice(0,window.__NG.S.players.length,...arr);window.__NG.renderSetup()}else if(window.__KKSetup){window.__KKSetup(arr)}else{KK.setPlayers(arr);location.reload()}}
  /* press-and-hold drag to reorder player chips */
  let drag=null;
  pl.addEventListener('pointerdown',e=>{const ch=e.target.closest('.chip');if(!ch||e.target.closest('.x'))return;const sx=e.clientX,sy=e.clientY;
    const tm=setTimeout(()=>{drag={ch,sx,sy};ch.classList.add('kp-drag');try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}},220);
    const cancel=()=>{clearTimeout(tm);document.removeEventListener('pointerup',cancel)};document.addEventListener('pointerup',cancel);
    ch._tm=tm;ch._sx=sx;ch._sy=sy});
  pl.addEventListener('pointermove',e=>{const ch=e.target.closest('.chip');if(!drag){if(ch&&ch._tm&&Math.hypot(e.clientX-ch._sx,e.clientY-ch._sy)>10){clearTimeout(ch._tm);ch._tm=null}return}
    e.preventDefault();const d=drag.ch;d.style.transform=`translate(${e.clientX-drag.sx}px,${e.clientY-drag.sy}px) scale(1.08)`;
    const others=[...pl.querySelectorAll('.chip')].filter(x=>x!==d);const over=others.find(x=>{const r=x.getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom});
    if(over){const r=over.getBoundingClientRect(),after=e.clientX>r.left+r.width/2;const before=d.getBoundingClientRect();pl.insertBefore(d,after?over.nextSibling:over);const now=d.getBoundingClientRect();drag.sx+=now.left-before.left;drag.sy+=now.top-before.top;d.style.transform=`translate(${e.clientX-drag.sx}px,${e.clientY-drag.sy}px) scale(1.08)`;deco(true)}},{passive:false});
  const endDrag=()=>{if(!drag)return;const d=drag.ch;drag=null;d.classList.remove('kp-drag');d.style.transform='';
    const arr=[...pl.querySelectorAll('.chip')].map(c=>c.dataset.n||'').filter(Boolean);if(arr.length)applyOrder(arr)};
  pl.addEventListener('pointerup',endDrag);pl.addEventListener('pointercancel',endDrag);
  pl.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
  deco();
  const names=()=>KK.players()||[];
  const setAndReload=a=>{KK.setPlayers(a);applyOrder(a.slice())};
  row.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,ns=names();
    if(k==='start'){if(ns.length<2||!KK.pick)return;KK.pick(ns,{title:t('starterT')}).then(w=>{if(!w)return;const i=ns.indexOf(w);if(i>0)applyOrder(ns.slice(i).concat(ns.slice(0,i)));if(KK.orderMode()!=='fix'){KK.set('kk_ordmode','fix');paintOrd()}})}
    else if(k==='ord'){KK.set('kk_ordmode',KK.orderMode()==='fix'?'rnd':'fix');paintOrd();deco(true)}
    else if(k==='shuffle'){setAndReload(ns.slice().sort(()=>Math.random()-.5))}
    else if(k==='clear'){const T={de:['Alle Spieler entfernen?','Die Namen werden aus der Liste gelöscht.','Entfernen','Abbrechen'],tr:['Tüm oyuncular silinsin mi?','İsimler listeden silinir.','Sil','Vazgeç'],en:['Remove all players?','The names will be deleted from the list.','Remove','Cancel']}[KK.lang()];KK.confirmLeave(()=>setAndReload([]),null,{t:T[0],b:T[1],go:T[2],no:T[3]})}
    else if(k==='groups')groups()
    else if(k==='own')ownEd()};
  function ownEd(){const keys=OWN[gameId],cur=KK.own(gameId);const o=overlay(`<h3>✏️ ${esc(t('ownT'))}</h3><p style="margin:0 0 10px;opacity:.75;font-size:14px">${esc(t('ownHint'))}</p>${keys.map(([k,lab])=>`<label class="kp-own"><b>${esc(t(lab))}</b><textarea data-ok="${k}" rows="4">${esc((cur[k]||[]).join('\n'))}</textarea></label>`).join('')}<button class="kp-b pri" id="kpOwnS">${esc(t('ownSave'))}</button><button class="kp-b sec" id="kpClose">${esc(t('close'))}</button>`);
    o.querySelector('#kpClose').onclick=()=>o.remove();o.querySelector('#kpOwnS').onclick=()=>{const d={};o.querySelectorAll('[data-ok]').forEach(x=>{d[x.dataset.ok]=x.value.split('\n').map(s=>s.trim().slice(0,200)).filter(Boolean).slice(0,200)});KK.set('kk_own_'+gameId,JSON.stringify(d));KK.toast('✓ '+t('ownSaved'));setTimeout(()=>location.reload(),500)}}
  function groups(){const G=KK.json('kk_groups',[]);const o=overlay(`<h3>👥 ${esc(t('groups'))}</h3><div class="kp-list">${G.length?G.map((g,i)=>`<div><b>${esc(g.n)}<small>${esc(g.p.join(', '))}</small></b><button data-l="${i}">${esc(t('load'))}</button><button data-d="${i}">✕</button></div>`).join(''):`<p>${esc(t('noGroups'))}</p>`}</div><button class="kp-b pri" id="kpSave">${esc(t('save'))}</button><button class="kp-b sec" id="kpClose">${esc(t('close'))}</button>`);
    o.querySelector('#kpClose').onclick=()=>o.remove();
    o.querySelector('#kpSave').onclick=()=>{const ns=names();if(ns.length<2)return;const n=(prompt(t('groupName'),ns.slice(0,2).join(' & '))||'').trim().slice(0,30);if(!n)return;const G2=KK.json('kk_groups',[]).filter(g=>g.n!==n);G2.unshift({n,p:ns});KK.set('kk_groups',JSON.stringify(G2.slice(0,12)));o.remove();KK.toast('✓ '+t('saved',{n}))};
    o.querySelector('.kp-list').onclick=e=>{const l=e.target.closest('[data-l]'),d=e.target.closest('[data-d]');const G2=KK.json('kk_groups',[]);
      if(l){setAndReload(G2[+l.dataset.l].p);o.remove()}if(d){G2.splice(+d.dataset.d,1);KK.set('kk_groups',JSON.stringify(G2));o.remove();groups()}}}
}

/* ---------- read aloud on question cards ---------- */
if('speechSynthesis' in window){const LC={de:'de-DE',tr:'tr-TR',en:'en-GB'}[L];
  const add=()=>$$('.qcard,.card3,.item').forEach(c=>{if(c.querySelector('.kp-say'))return;if(getComputedStyle(c).position==='static')c.style.position='relative';const b=document.createElement('button');b.className='kp-say';b.setAttribute('aria-label',t('read'));b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
    b.onclick=e=>{e.stopPropagation();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(c.innerText.replace(/\s+/g,' ').trim());u.lang=LC;speechSynthesis.speak(u)};c.appendChild(b)});
  add();new MutationObserver(add).observe(document.body,{childList:true,subtree:true})}

/* ---------- keyboard: Enter / Space press the main button ---------- */
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key!=='Enter'&&e.key!==' ')return;
  const sec=[...document.querySelectorAll('main,section')].find(s=>!s.classList.contains('hide')&&s.offsetParent!==null);if(!sec)return;
  const b=sec.querySelector('.limeb:not([disabled]):not(.hide),.pri:not([disabled]):not(.hide),.tapz');if(b){e.preventDefault();b.click()}});
})();
