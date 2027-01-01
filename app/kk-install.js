/* Känks: guide for adding the app to the home screen (iPhone, Android).
   Shown automatically on the home page when Känks is opened in the browser (not as app),
   right away when the link has ?install=1, and as a small banner in the lobby. */
(()=>{
const STAND=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
if(STAND)return;
const UA=navigator.userAgent;
const IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const ANDROID=/Android/i.test(UA);
if(!IOS&&!ANDROID)return;                      /* desktop: nothing to do */
const IOS_OTHER=IOS&&/CriOS|FxiOS|EdgiOS|OPiOS/.test(UA);
const INAPP=/Instagram|FBAN|FBAV|WhatsApp|Snapchat|TikTok|musical_ly|Bytedance|trill_|Line\//i.test(UA);
const L=(window.KK&&KK.lang&&KK.lang())||((navigator.language||'de').slice(0,2)==='tr'?'tr':(navigator.language||'').slice(0,2)==='en'?'en':'de');
const T={
de:{h:'Hol dir Känks als App',b:'So startet Känks wie eine echte App – im Vollbild und direkt vom Home-Bildschirm.',
  i1:'Tippe auf <b>Teilen</b> {s}. Nicht zu sehen? Zuerst auf das <b>Menü-Symbol</b> in der Adressleiste',i1o:'Tippe auf <b>Teilen</b> {s} (oben rechts oder unten)',i2:'Scroll runter und wähle <b>„Zum Home-Bildschirm“</b> {p}',i3:'„Als Web-App öffnen“ anlassen und auf <b>„Hinzufügen“</b> tippen – fertig!',
  inapp:'Du bist gerade in einer anderen App (z. B. WhatsApp oder Instagram). Öffne den Link zuerst in <b>Safari</b> bzw. <b>Chrome</b>: Tippe auf ••• oder ⋮ und wähle „Im Browser öffnen“.',
  a1:'Tippe oben rechts auf <b>⋮</b>',a2:'Wähle <b>„App installieren“</b> oder <b>„Zum Startbildschirm hinzufügen“</b>',a3:'Bestätige mit <b>„Installieren“</b> – fertig!',
  inst:'Jetzt installieren',later:'Später',never:'Nicht mehr anzeigen',banner:'Känks als App auf den Home-Bildschirm',show:'Anleitung'},
tr:{h:'Känks’i uygulama olarak ekle',b:'Böylece Känks gerçek bir uygulama gibi açılır – tam ekran ve doğrudan ana ekrandan.',
  i1:'<b>Paylaş</b> {s} simgesine dokun. Görünmüyor mu? Önce adres çubuğundaki <b>menü simgesine</b> dokun',i1o:'<b>Paylaş</b> {s} simgesine dokun (sağ üstte ya da altta)',i2:'Aşağı kaydır ve <b>„Ana Ekrana Ekle“</b> {p} seç',i3:'Web uygulaması seçeneğini açık bırak, <b>„Ekle“</b>ye dokun – bitti!',
  inapp:'Şu an başka bir uygulamanın içindesin (ör. WhatsApp veya Instagram). Linki önce <b>Safari</b> ya da <b>Chrome</b>’da aç: ••• veya ⋮ simgesine dokunup „Tarayıcıda aç“ı seç.',
  a1:'Sağ üstte <b>⋮</b> simgesine dokun',a2:'<b>„Uygulamayı yükle“</b> veya <b>„Ana ekrana ekle“</b>yi seç',a3:'<b>„Yükle“</b> ile onayla – bitti!',
  inst:'Şimdi yükle',later:'Sonra',never:'Bir daha gösterme',banner:'Känks’i ana ekrana uygulama olarak ekle',show:'Nasıl?'},
en:{h:'Get Känks as an app',b:'Känks then starts like a real app – full screen, straight from your home screen.',
  i1:'Tap <b>Share</b> {s}. Can’t see it? Tap the <b>menu icon</b> in the address bar first',i1o:'Tap <b>Share</b> {s} (top right or bottom)',i2:'Scroll down and choose <b>“Add to Home Screen”</b> {p}',i3:'Leave “Open as Web App” on and tap <b>“Add”</b> – done!',
  inapp:'You’re inside another app right now (e.g. WhatsApp or Instagram). Open the link in <b>Safari</b> or <b>Chrome</b> first: tap ••• or ⋮ and choose “Open in browser”.',
  a1:'Tap <b>⋮</b> in the top right',a2:'Choose <b>“Install app”</b> or <b>“Add to Home screen”</b>',a3:'Confirm with <b>“Install”</b> – done!',
  inst:'Install now',later:'Later',never:'Don’t show again',banner:'Add Känks to your home screen as an app',show:'How?'}}[L]||{};
const SHARE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a84ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
const PLUS='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" style="vertical-align:-3px"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>';
let deferred=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const css=document.createElement('style');css.textContent=`
.kis .c{max-height:calc(100dvh - 24px - env(safe-area-inset-top))!important;overflow-y:auto!important}@media (max-height:620px){.kis .c{zoom:.82}}
.kis{position:fixed;inset:0;z-index:200;display:flex;align-items:flex-end;justify-content:center;padding:10px 10px calc(10px + env(safe-area-inset-bottom));background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:kisF .25s;font-family:-apple-system,"SF Pro Text",Inter,system-ui,sans-serif;color:#fff}
.kis .c{width:100%;max-width:440px;border-radius:34px;padding:22px 20px 16px;background:rgba(40,40,46,.86);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 30px 70px rgba(0,0,0,.55);-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);animation:kisU .4s cubic-bezier(.2,1.1,.3,1)}
.kis .hd{display:flex;align-items:center;gap:14px}.kis .hd img{flex:none;width:58px;height:58px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.4)}
.kis h3{margin:0;font-size:20px;font-weight:700;line-height:1.2}.kis .b{margin:4px 0 0;font-size:14px;line-height:1.35;color:rgba(235,235,245,.65)}
.kis ol{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:10px;counter-reset:s}
.kis li{counter-increment:s;display:flex;align-items:center;gap:12px;min-height:50px;padding:10px 14px;border-radius:18px;background:rgba(255,255,255,.07);font-size:15.5px;line-height:1.35}
.kis li::before{content:counter(s);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:14px;color:#00161a;background:linear-gradient(180deg,#e6ff9a,#c6ff3d)}
.kis .warn{margin:16px 0 0;padding:12px 14px;border-radius:16px;font-size:14.5px;line-height:1.4;background:rgba(255,159,10,.16);color:#ffd28a}
.kis .bt{display:grid;gap:8px;margin-top:16px}.kis .bt button{min-height:52px;border:0;border-radius:999px;font:600 17px inherit;font-family:inherit;color:#fff;background:rgba(120,120,128,.3)}
.kis .bt .p{color:#0d1300;font-weight:700;background:linear-gradient(180deg,#e6ff9a,#c6ff3d)}.kis .bt .n{background:none;color:rgba(235,235,245,.55);min-height:40px;font-size:15px}
.kis .arrow{position:fixed;left:50%;bottom:calc(4px + env(safe-area-inset-bottom));transform:translateX(-50%);font-size:30px;animation:kisB 1s ease-in-out infinite;pointer-events:none;filter:drop-shadow(0 0 10px rgba(10,132,255,.8))}
.kib{position:fixed;left:12px;right:12px;top:calc(10px + env(safe-area-inset-top));z-index:80;display:flex;align-items:center;gap:10px;max-width:440px;margin:0 auto;padding:10px 10px 10px 14px;border-radius:22px;background:rgba(40,40,46,.86);border:1px solid rgba(255,255,255,.18);box-shadow:0 14px 34px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);font:500 14px/1.3 -apple-system,system-ui,sans-serif;color:#fff;animation:kisU .4s cubic-bezier(.2,1.1,.3,1)}
.kib img{width:34px;height:34px;border-radius:9px}.kib span{flex:1}.kib button{border:0;border-radius:999px;min-height:36px;padding:0 14px;font:600 14px -apple-system,system-ui,sans-serif;color:#0d1300;background:#c6ff3d}.kib .x{background:none;color:rgba(235,235,245,.6);padding:0 6px;font-size:18px}
@keyframes kisF{from{opacity:0}}@keyframes kisU{from{transform:translateY(40px);opacity:0}}@keyframes kisB{50%{transform:translate(-50%,8px)}}`;
document.head.appendChild(css);
const fill=s=>s.replace('{s}',SHARE).replace('{p}',PLUS);
function sheet(){if(document.querySelector('.kis'))return;const o=document.createElement('div');o.className='kis';
  let steps='',warn='';
  if(INAPP)warn=`<div class="warn">${T.inapp}</div>`;
  if(INAPP)steps='';
  else if(IOS)steps=`<ol><li><span>${fill(IOS_OTHER?T.i1o:T.i1)}</span></li><li><span>${fill(T.i2)}</span></li><li><span>${T.i3}</span></li></ol>`;
  else if(!deferred)steps=`<ol><li><span>${T.a1}</span></li><li><span>${T.a2}</span></li><li><span>${T.a3}</span></li></ol>`;
  if(IOS&&!IOS_OTHER&&!INAPP)o.style.paddingBottom='calc(46px + env(safe-area-inset-bottom))';
  o.innerHTML=`<div class="c"><div class="hd"><img src="apple-touch-icon.png" alt=""><div><h3>${T.h}</h3><p class="b">${T.b}</p></div></div>${warn}${steps}
    <div class="bt">${ANDROID&&deferred?`<button class="p" data-a="i">${T.inst}</button>`:''}<button data-a="l">${T.later}</button><button class="n" data-a="n">${T.never}</button></div></div>${IOS&&!IOS_OTHER&&!INAPP?'<div class="arrow">⬇︎</div>':''}`;
  o.onclick=async e=>{const b=e.target.closest('[data-a]');if(!b&&e.target!==o)return;const a=b?b.dataset.a:'l';
    if(a==='i'&&deferred){try{deferred.prompt();await deferred.userChoice}catch(_){}deferred=null}
    if(a==='n')set('kk_inst_never','1');set('kk_inst_seen',String(Date.now()));o.remove();const bn=document.querySelector('.kib');if(bn&&a==='n')bn.remove()};
  document.body.appendChild(o)}
function banner(){if(document.querySelector('.kib')||get('kk_inst_never'))return;const b=document.createElement('div');b.className='kib';
  b.innerHTML=`<img src="apple-touch-icon.png" alt=""><span>${T.banner}</span><button type="button" data-a="s">${T.show}</button><button class="x" type="button" data-a="x" aria-label="×">✕</button>`;
  b.onclick=e=>{const x=e.target.closest('[data-a]');if(!x)return;if(x.dataset.a==='s')sheet();b.remove();set('kk_inst_banner',String(Date.now()))};document.body.appendChild(b)}
window.KKInstall={show:sheet};
const force=/[?&]install=1/.test(location.search);
const page=(location.pathname.split('/').pop()||'index.html');
const recently=k=>{const v=+get(k)||0;return Date.now()-v<1000*60*60*20};
const free=fn=>{if(document.querySelector('.onb'))setTimeout(()=>free(fn),1500);else fn()};
const whenFree=fn=>setTimeout(()=>free(fn),1500);
function run(){
  const home=page==='index.html'||page==='';
  if(force&&home){setTimeout(sheet,600);return}
  if(get('kk_inst_never'))return;
  if(home){if(!recently('kk_inst_seen'))whenFree(()=>setTimeout(sheet,1600))}
  else if(page==='lobby.html'){if(!recently('kk_inst_banner'))setTimeout(banner,4000)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
