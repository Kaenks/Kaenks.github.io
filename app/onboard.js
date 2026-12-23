/* Känks first start in Apple setup-assistant style:
   hello → language → name & username → birthday → profile picture → how you found us → design → done */
(()=>{
const T={
de:{hello:'Hallo',helloB:'Partyspiele für dich und deine Freunde – ohne Werbung, ohne Abo.',start:'Los geht’s',
 langT:'Sprache',langB:'Du kannst sie später jederzeit in den Einstellungen ändern.',
 nameT:'Wie heißt du?',nameB:'So sehen dich deine Freunde in der Lobby.',name:'Name',namePh:'Dein Name',user:'Benutzername',userPh:'benutzername',userF:'Mit deinem Benutzernamen finden dich deine Freunde. 3–20 Zeichen: Buchstaben, Zahlen, _ und .',
 birthT:'Wann hast du Geburtstag?',birthB:'Damit passen wir Fragen und Aufgaben an dein Alter an. Dein Geburtsdatum sieht niemand, außer du erlaubst es.',birth:'Geburtsdatum',
 picT:'Dein Profilbild',picB:'Nimm ein Foto oder eine Figur. Ohne Bild steht dort dein Anfangsbuchstabe.',cam:'Foto aufnehmen',lib:'Foto auswählen',orFig:'ODER EINE FIGUR',
 srcT:'Wie hast du von Känks erfahren?',srcB:'Ein Tipp, dann geht’s los. 🙏',skip:'Überspringen',youT:'Wer bist du?',youB:'Deinen Geburtstag sieht niemand, außer du erlaubst es.',src:{tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',friends:'Freunde & Familie',appstore:'App Store',google:'Google-Suche',other:'Sonstiges'},otherPh:'Wo denn? (optional)',
 thT:'Wähle dein Design',thB:'Tippe auf eine Farbe – du siehst sie sofort. Später findest du sie unter „Darstellung“.',th:{neon:'Neon',gold:'Gold Night',ice:'Ice Blue',sunset:'Sunset',forest:'Forest',mono:'Mono'},
 doneT:'Alles bereit, {n}!',doneB:'Viel Spaß mit Känks. Lad deine Freunde ein und leg los.',go:'Los geht’s',next:'Weiter',back:'Zurück',
 errName:'Gib bitte deinen Namen ein.',errUser:'Benutzername: 3–20 Zeichen, nur Buchstaben, Zahlen, _ und .',errBirth:'Bitte gib dein Geburtsdatum ein.',errBirth2:'Das Datum stimmt nicht ganz.',errSrc:'Wähle eine Antwort aus.',photoErr:'Das Bild konnte nicht geladen werden.'},
tr:{hello:'Merhaba',helloB:'Sen ve arkadaşların için parti oyunları – reklamsız, aboneliksiz.',start:'Başlayalım',
 langT:'Dil',langB:'Daha sonra Ayarlar’dan istediğin zaman değiştirebilirsin.',
 nameT:'Adın ne?',nameB:'Arkadaşların seni lobide böyle görür.',name:'İsim',namePh:'Adın',user:'Kullanıcı adı',userPh:'kullaniciadi',userF:'Arkadaşların seni kullanıcı adınla bulur. 3–20 karakter: harf, rakam, _ ve .',
 birthT:'Doğum günün ne zaman?',birthB:'Soruları ve görevleri yaşına göre ayarlarız. Sen izin vermedikçe doğum tarihini kimse görmez.',birth:'Doğum tarihi',
 picT:'Profil resmin',picB:'Fotoğraf ya da figür seç. Resim yoksa adının baş harfi görünür.',cam:'Fotoğraf çek',lib:'Fotoğraf seç',orFig:'YA DA BİR FİGÜR',
 srcT:'Känks’i nereden duydun?',srcB:'Tek dokunuş, sonra başlıyoruz. 🙏',skip:'Atla',youT:'Sen kimsin?',youB:'Sen izin vermedikçe doğum gününü kimse görmez.',src:{tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',friends:'Arkadaşlar & aile',appstore:'App Store',google:'Google araması',other:'Diğer'},otherPh:'Nereden? (isteğe bağlı)',
 thT:'Tasarımını seç',thB:'Bir renge dokun – hemen görürsün. Sonra „Görünüm“ altında bulursun.',th:{neon:'Neon',gold:'Altın Gece',ice:'Buz Mavisi',sunset:'Gün Batımı',forest:'Orman',mono:'Mono'},
 doneT:'Her şey hazır, {n}!',doneB:'Känks’in tadını çıkar. Arkadaşlarını davet et ve başla.',go:'Başlayalım',next:'Devam',back:'Geri',
 errName:'Lütfen adını yaz.',errUser:'Kullanıcı adı: 3–20 karakter, sadece harf, rakam, _ ve .',errBirth:'Lütfen doğum tarihini gir.',errBirth2:'Bu tarih pek doğru değil.',errSrc:'Bir cevap seç.',photoErr:'Resim yüklenemedi.'},
en:{hello:'Hello',helloB:'Party games for you and your friends – no ads, no subscription.',start:'Get started',
 langT:'Language',langB:'You can change it any time in Settings.',
 nameT:'What’s your name?',nameB:'This is how your friends see you in the lobby.',name:'Name',namePh:'Your name',user:'Username',userPh:'username',userF:'Friends find you by your username. 3–20 characters: letters, numbers, _ and .',
 birthT:'When’s your birthday?',birthB:'We use it to fit questions and dares to your age. Nobody sees your birthday unless you allow it.',birth:'Birthday',
 picT:'Your profile picture',picB:'Pick a photo or a figure. Without one, your first letter is shown.',cam:'Take photo',lib:'Choose photo',orFig:'OR A FIGURE',
 srcT:'How did you hear about Känks?',srcB:'One tap and you’re in. 🙏',skip:'Skip',youT:'Who are you?',youB:'Nobody sees your birthday unless you allow it.',src:{tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',friends:'Friends & family',appstore:'App Store',google:'Google search',other:'Other'},otherPh:'Where? (optional)',
 thT:'Choose your look',thB:'Tap a colour – you’ll see it right away. Later you’ll find it under “Appearance”.',th:{neon:'Neon',gold:'Gold Night',ice:'Ice Blue',sunset:'Sunset',forest:'Forest',mono:'Mono'},
 doneT:'All set, {n}!',doneB:'Have fun with Känks. Invite your friends and start playing.',go:'Let’s go',next:'Continue',back:'Back',
 errName:'Please enter your name.',errUser:'Username: 3–20 characters, only letters, numbers, _ and .',errBirth:'Please enter your birthday.',errBirth2:'That date doesn’t look right.',errSrc:'Choose an answer.',photoErr:'The picture could not be loaded.'}};
const SRC=[['tiktok','🎵'],['instagram','📸'],['youtube','▶️'],['friends','👯'],['appstore','🍎'],['google','🔎'],['other','✨']];
const AVS=['imp','pan','who','bomb','tabu','tod','chain','emoji','wave','lie','hot','guess'];
const THEMES=[['neon','#8f6bff','#ff2d55'],['gold','#ffb020','#ff6a00'],['ice','#22d3ff','#5a7dff'],['sunset','#ff2d55','#ffb020'],['forest','#00e08a','#22d3ff'],['mono','#888','#eee']];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SF='-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display",Inter,system-ui,sans-serif';
const css=`.onb{position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;color:#fff;font-family:${SF};background:radial-gradient(75% 42% at 8% 4%,color-mix(in srgb,var(--w1) 46%,transparent),transparent),radial-gradient(70% 40% at 104% 62%,color-mix(in srgb,var(--w2) 32%,transparent),transparent),radial-gradient(60% 36% at -6% 94%,rgba(0,194,255,.2),transparent),#0a0a12;--o:var(--y)}
.onb *{box-sizing:border-box}
.onb .otop{display:flex;align-items:center;padding:calc(env(safe-area-inset-top) + 10px) 16px 0;min-height:56px}
.onb .obk{width:44px;height:44px;min-height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:0;color:#fff;background:rgba(120,120,128,.28);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.25),inset 1.2px 1.2px .8px -.6px rgba(255,255,255,.6);transition:opacity .2s}
.onb .obk svg{width:20px;height:20px}.onb .obk.off{opacity:0;pointer-events:none}
.onb .obody{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:6px 22px 24px}
.onb .ostep{max-width:520px;margin:0 auto;animation:oin .4s cubic-bezier(.2,.8,.2,1)}
@keyframes oin{from{opacity:0;transform:translateX(26px)}}
.onb .ostep.bk{animation-name:oinb}@keyframes oinb{from{opacity:0;transform:translateX(-26px)}}
.onb .ohero{display:grid;place-items:center;margin:10px auto 18px;font-size:64px;line-height:1}
.onb h1{margin:0;text-align:center;font:800 32px/1.12 ${SF};letter-spacing:-.02em}
.onb .osub{margin:10px auto 0;max-width:400px;text-align:center;font:400 17px/1.4 ${SF};color:rgba(235,235,245,.6)}
.onb .ogl{margin-top:26px;border-radius:24px;overflow:hidden;background:var(--s1,#1c1c1e)}
.onb .orw{position:relative;display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:6px 16px;border:0;background:none;color:#fff;text-align:start;font:400 17px ${SF}}
.onb .orw+.orw::before{content:"";position:absolute;left:16px;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}
.onb button.orw:active{background:rgba(255,255,255,.06)}
.onb .orw .e{font-size:22px;width:30px;text-align:center}
.onb .orw .n{flex:1;min-width:0}
.onb .orw .ck{color:var(--o);font-weight:700;font-size:19px}
.onb .orw label{flex:none;width:130px}
.onb .orw .at{color:rgba(235,235,245,.45)}
.onb .orw input{flex:1;min-width:0;height:44px;border:0;outline:0;background:none;color:#fff;font:400 17px ${SF};padding:0;text-align:end}
.onb .orw input::placeholder{color:rgba(235,235,245,.3)}
.onb .orw input[type=date]{color:var(--o);color-scheme:dark;-webkit-appearance:none;appearance:none;font-weight:500}
.onb .ofn{margin:8px 16px 0;font:400 13px/1.4 ${SF};color:rgba(235,235,245,.6)}
.onb .ogh{margin:26px 16px 8px;font:400 13px ${SF};color:rgba(235,235,245,.6);letter-spacing:.02em}
.onb .oicon{width:118px;height:118px;border-radius:27px;box-shadow:0 18px 50px color-mix(in srgb,var(--o) 45%,transparent),0 0 0 .5px rgba(255,255,255,.15);animation:obob 3s ease-in-out infinite alternate}
@keyframes obob{to{transform:translateY(-6px)}}
.onb .ohello{font:800 clamp(52px,17vw,80px)/1 ${SF};letter-spacing:-.03em;background:linear-gradient(90deg,#ff2d95,#ff9f0a,#30d158,#0a84ff,#bf5af2,#ff2d95);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ohl 6s linear infinite;margin-top:28px;text-align:center}
@keyframes ohl{to{background-position:300% 0}}
.onb .oav{width:150px;height:150px;border-radius:50%;overflow:hidden;display:grid;place-items:center;border:0;padding:0;background:radial-gradient(circle at 40% 30%,#a9b2ff,#5b63d6 60%,#3a3f9e);box-shadow:0 16px 40px rgba(0,0,0,.45)}
.onb .oav svg{width:100%;height:100%}.onb .oav img{width:100%;height:100%;object-fit:cover}
.onb .ofig{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:4px}
.onb .ofig button{aspect-ratio:1;min-height:0;padding:0;border-radius:50%;overflow:hidden;display:grid;place-items:center;border:0;background:var(--s2,#2c2c2e)}
.onb .ofig button svg{width:100%;height:100%}.onb .ofig .omk{font:300 30px/1 var(--sf);color:#fff;background:rgba(120,120,128,.3)}
.onb .ofig button.on{box-shadow:0 0 0 3px var(--o)}
.onb .orw svg.i{width:22px;height:22px;color:var(--o)}
.onb .oth{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}
.onb .oth button{position:relative;padding:0;border-radius:22px;overflow:hidden;border:0;background:var(--s1,#1c1c1e);text-align:start;color:#fff;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.1)}
.onb .oth .osw{display:block;height:86px}
.onb .oth span.n{display:block;padding:10px 14px 12px;font:600 16px ${SF}}
.onb .oth button.on{box-shadow:0 0 0 3px #fff}
.onb .oth button.on::after{content:"✓";position:absolute;right:10px;top:10px;width:26px;height:26px;border-radius:50%;background:#fff;color:#000;display:grid;place-items:center;font-weight:900}
.onb .odone{display:grid;place-items:center;width:120px;height:120px;margin:40px auto 22px;border-radius:50%;background:#30d158;box-shadow:0 0 60px rgba(48,209,88,.45);animation:opop .6s cubic-bezier(.3,1.7,.45,1) both}
.onb .odone svg{width:62px;height:62px;stroke-dasharray:40;stroke-dashoffset:40;animation:odraw .45s .35s ease-out forwards}
@keyframes opop{from{transform:scale(.3);opacity:0}}@keyframes odraw{to{stroke-dashoffset:0}}
.onb .oerr{min-height:20px;margin:14px 16px 0;color:#ff453a;font:500 15px ${SF};text-align:center}
.onb .ofoot{padding:10px 22px calc(env(safe-area-inset-bottom) + 16px)}
.onb .olg{display:flex;justify-content:center;gap:8px;margin-top:28px}.onb .olg button{min-height:44px;padding:0 18px;border:0;border-radius:999px;background:rgba(120,120,128,.28);color:#fff;font:600 15px ${SF}}.onb .olg button.on{background:#fff;color:#000}
.onb .ogo{display:block;width:100%;max-width:520px;margin:0 auto;min-height:56px;border-radius:999px;border:0;font:800 18px ${SF};color:#140a00;background:var(--o);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.3),inset 1.2px 1.2px .8px -.6px rgba(255,255,255,.7),0 10px 30px color-mix(in srgb,var(--o) 35%,transparent)}
.onb .ogo:active{transform:scale(.97)}
.onb.out{animation:oout .45s ease forwards}@keyframes oout{to{opacity:0;transform:scale(1.04)}}
@media (max-width:360px){.onb .orw label{width:104px!important;font-size:15px}.onb .orw input{font-size:16px}}`;
const STEPS=['hello','name','pic','src']; /* 5.7: four short steps instead of eight; colours live in Settings */
let el=null,step=0,D=null,H=null,dir=1,userTouched=false;
const t=(k,o)=>{let v=(T[D.lang]||T.de)[k];if(o)for(const x in o)v=String(v).split('{'+x+'}').join(o[x]);return v};
const art=a=>window.KK_AV?KK_AV(a,D&&D.name):'';
const vib=p=>{try{KK.vib()&&navigator.vibrate&&navigator.vibrate(p||12)}catch(e){}};
const back='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const userFrom=n=>KK.userFrom?KK.userFrom(n):String(n||'').replace(/[^A-Za-z0-9_.]+/g,'_').slice(0,16)+'_'+(10+Math.floor(Math.random()*90));
const userOk=u=>/^[A-Za-z0-9_.]{3,20}$/.test(u||'');
const ageOf=b=>KK.ageOf?KK.ageOf(b):null;
function setTint(){document.documentElement.dataset.th=D.theme||'neon'}/* the accent comes from the colour theme */
function open(hooks){H=hooks||{};if(el)return;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const pr=KK.profile()||{};let src=null;try{src=JSON.parse(KK.get('kk_src','null'))}catch(e){}
  D={lang:KK.lang(),name:pr.name||'',user:pr.user||'',birth:pr.birth||'',av:pr.av||'',src:src&&src.s||'',srcTxt:src&&src.txt||'',theme:KK.get('kk_theme','neon')};userTouched=!!pr.user;
  try{const d=JSON.parse(sessionStorage.getItem('kk_onbd')||'null');if(d&&d.D){for(const k of['name','user','av'])if(d.D[k])D[k]=d.D[k];if(!pr.birth&&d.D.birth)D.birth=d.D.birth;userTouched=userTouched||!!d.D.user}}catch(e){}
  el=document.createElement('div');el.className='onb';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
  el.innerHTML=`<div class="otop"><button class="obk off" type="button">${back}</button></div><div class="obody"></div><div class="ofoot"><button class="ogo" type="button"></button></div>`;
  document.body.appendChild(el);el.addEventListener('input',()=>{try{save()}catch(e){}});el.querySelector('.obk').onclick=()=>{if(step>0){save();step--;dir=-1;paint()}};el.querySelector('.ogo').onclick=next;step=0;setTint();paint()}
function avHTML(){const p=KK.photo?KK.photo():'';return p?`<img src="${p}" alt="">`:art(D.av)}
function paint(){const b=el.querySelector('.obody'),S=STEPS[step];
  el.querySelector('.obk').classList.toggle('off',step===0||S==='done');el.querySelector('.obk').setAttribute('aria-label',t('back'));
  el.querySelector('.ogo').textContent=S==='hello'?t('start'):S==='src'&&!D.src?t('skip'):S==='src'?t('go'):t('next');let h='';
  if(S==='hello')h=`<div class="ohero" style="margin-top:9vh"><img class="oicon" src="icon.png" alt=""></div><div class="ohello">${esc(t('hello'))}</div><p class="osub">${esc(t('helloB'))}</p><div class="olg" role="group">${[['de','Deutsch'],['tr','Türkçe'],['en','English']].map(([k,n])=>`<button type="button" data-l="${k}" class="${D.lang===k?'on':''}">${n}</button>`).join('')}</div>`;
  if(S==='name'){const today=new Date().toISOString().slice(0,10);h=`<h1 style="margin-top:8px">${esc(t('youT'))}</h1><p class="osub">${esc(t('youB'))}</p>
    <div class="ogl"><div class="orw"><label for="oName">${esc(t('name'))}</label><input id="oName" maxlength="20" autocomplete="nickname" placeholder="${esc(t('namePh'))}" value="${esc(D.name)}" enterkeyhint="next"></div>
    <div class="orw"><label for="oUser">${esc(t('user'))}</label><span class="at">@</span><input id="oUser" maxlength="20" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="${esc(t('userPh'))}" value="${esc(D.user)}" enterkeyhint="done"></div>
    <div class="orw"><label for="oBirth">${esc(t('birth'))}</label><input id="oBirth" type="date" min="1920-01-01" max="${today}" value="${esc(D.birth)}"${(KK.profile()||{}).birth?' disabled':''}></div></div><p class="osub" style="font-size:14px;margin-top:12px">${esc({de:'Bitte gib dein richtiges Geburtsdatum ein. Es kann später nicht mehr geändert werden.',tr:'Lütfen gerçek doğum tarihini gir. Sonra değiştirilemez.',en:'Please enter your real birthday. It can’t be changed later.'}[D.lang]||'')}</p>`}
  if(S==='birth'){const today=new Date().toISOString().slice(0,10);h=`<div class="ohero">🎂</div><h1>${esc(t('birthT'))}</h1><p class="osub">${esc(t('birthB'))}</p>
    <div class="ogl"><div class="orw"><label for="oBirth">${esc(t('birth'))}</label><input id="oBirth" type="date" min="1920-01-01" max="${today}" value="${esc(D.birth)}"></div></div>`}
  if(S==='pic')h=`<div class="ohero"><button class="oav" type="button" id="oAv">${avHTML()}</button></div><h1>${esc(t('picT'))}</h1><p class="osub">${esc(t('picB'))}</p>
    <div class="ogl"><button class="orw" type="button" data-p="cam"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h3l1.6-2.2h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.6"/></svg><span class="n">${esc(t('cam'))}</span></button>
     <button class="orw" type="button" data-p="lib"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 16l5-4.5 4 3.5 3-2.5 5 4"/><circle cx="15.5" cy="9.5" r="1.6" fill="currentColor"/></svg><span class="n">${esc(t('lib'))}</span></button></div>
    <div class="ogh">${esc(t('orFig'))}</div><div class="ofig">${['',...KK_FACES.ART.slice(0,11)].map(a=>`<button type="button" data-av="${a}" class="${a===D.av&&!(KK.photo&&KK.photo())?'on':''}" aria-label="${a}">${art(a)}</button>`).join('')}</div>`;
  if(S==='src')h=`<div class="ohero">💬</div><h1>${esc(t('srcT'))}</h1><p class="osub">${esc(t('srcB'))}</p><div class="ogl">${SRC.map(([k,e])=>`<button class="orw" data-s="${k}" type="button"><span class="e">${e}</span><span class="n">${esc(t('src')[k])}</span><span class="ck">${D.src===k?'✓':''}</span></button>`).join('')}</div>
    <div class="ogl" id="oSrcW" style="${D.src==='other'?'':'display:none'}"><div class="orw"><input id="oSrcTxt" maxlength="60" style="text-align:start" placeholder="${esc(t('otherPh'))}" value="${esc(D.srcTxt)}"></div></div>`;
  if(S==='theme')h=`<div class="ohero">🎨</div><h1>${esc(t('thT'))}</h1><p class="osub">${esc(t('thB'))}</p><div class="oth">${THEMES.map(([k,c1,c2])=>`<button type="button" data-th="${k}" class="${D.theme===k?'on':''}"><span class="osw" style="background:radial-gradient(120% 90% at 0% 0%,${c1},transparent 70%),radial-gradient(120% 90% at 100% 100%,${c2},transparent 70%),#1c1c1e"></span><span class="n">${esc(t('th')[k])}</span></button>`).join('')}</div>`;
  if(S==='done')h=`<div class="odone"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h1>${esc(t('doneT',{n:D.name}))}</h1><p class="osub">${esc(t('doneB'))}</p>`;
  b.innerHTML=`<div class="ostep${dir<0?' bk':''}">${h}</div><p class="oerr" role="alert"></p>`;b.scrollTop=0;dir=1;
  const q=s=>b.querySelector(s),err=m=>{q('.oerr').textContent=m||''};
  b.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{D.lang=x.dataset.l;KK.set('kk_lang',D.lang);if(H.setLang)H.setLang(D.lang);vib();paint()});
  b.querySelectorAll('[data-av]').forEach(x=>x.onclick=()=>{D.av=x.dataset.av;if(KK.setPhoto)KK.setPhoto('');vib();paint()});
  b.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{if(!KK.pickPhoto)return;KK.pickPhoto(x.dataset.p==='cam',d=>{if(!d){err(t('photoErr'));return}try{KK.setPhoto(d);vib([20,30,20]);paint()}catch(e){err(t('photoErr'))}})});
  if(q('#oAv'))q('#oAv').onclick=()=>{const l=b.querySelector('[data-p=lib]');if(l)l.click()};
  b.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{D.src=x.dataset.s;vib();el.querySelector('.ogo').textContent=t('go');if(D.src!=='other')setTimeout(()=>{if(el&&STEPS[step]==='src')next()},260);b.querySelectorAll('[data-s]').forEach(y=>y.querySelector('.ck').textContent=y===x?'✓':'');q('#oSrcW').style.display=D.src==='other'?'':'none';if(D.src==='other')q('#oSrcTxt').focus();err()});
  b.querySelectorAll('[data-th]').forEach(x=>x.onclick=()=>{D.theme=x.dataset.th;KK.set('kk_theme',D.theme);if(H.applyLook)H.applyLook();setTint();vib();b.querySelectorAll('[data-th]').forEach(y=>y.classList.toggle('on',y===x))});
  const nm=q('#oName'),us=q('#oUser');
  if(nm){nm.oninput=()=>{if(!userTouched)us.value=nm.value.trim()?userFrom(nm.value.trim()):''};nm.onkeydown=e=>{if(e.key==='Enter')us.focus()};if(!D.name)setTimeout(()=>nm.focus(),350)}
  if(us){us.oninput=()=>{userTouched=true;const v=us.value.replace(/[^A-Za-z0-9_.]/g,'');if(v!==us.value)us.value=v};us.onkeydown=e=>{if(e.key==='Enter'){us.blur();const bd=q('#oBirth');if(bd&&!bd.value)bd.focus();else next()}}}}
function save(){const q=s=>el.querySelector(s);if(q('#oName'))D.name=q('#oName').value.trim().slice(0,20);if(q('#oUser'))D.user=q('#oUser').value.trim();if(q('#oBirth'))D.birth=q('#oBirth').value;if(q('#oSrcTxt'))D.srcTxt=q('#oSrcTxt').value.trim().slice(0,60);try{sessionStorage.setItem('kk_onbd',JSON.stringify({D}))}catch(e){}}
function next(){save();const S=STEPS[step],e=el.querySelector('.oerr');
  if(S==='name'){if(!D.name){e.textContent=t('errName');el.querySelector('#oName').focus();return}if(!D.user)D.user=userFrom(D.name);if(!userOk(D.user)){e.textContent=t('errUser');el.querySelector('#oUser').focus();return}}
  if(S==='name'){if(!D.birth){e.textContent=t('errBirth');return}const a=ageOf(D.birth);if(a!=null&&(a<4||a>110)){e.textContent=t('errBirth2');return}}
  if(S==='src'){finish();return}
  step++;vib();paint();if(STEPS[step]==='done'){try{KK.vib()&&navigator.vibrate&&navigator.vibrate([30,40,60])}catch(x){}}}
function finish(){if(!el||el.classList.contains('out'))return;const age=ageOf(D.birth);const pr=Object.assign({},KK.profile()||{},{name:D.name,user:D.user,birth:D.birth||null,av:D.av,age:age});if(pr.notif===undefined)pr.notif=true;KK.setProfile(pr);KK.markAge();try{sessionStorage.removeItem('kk_onbd')}catch(e){}
  const pl=KK.players()||[];if(D.name&&!pl.some(n=>n.toLowerCase()===D.name.toLowerCase())){pl.unshift(D.name);KK.setPlayers(pl)}
  KK.set('kk_src',JSON.stringify({s:D.src,txt:D.srcTxt||'',at:Date.now(),lang:D.lang,v:KK.VERSION}));KK.set('kk_lang',D.lang);KK.set('kk_theme',D.theme);KK.set('kk_onb','1');KK.set('kk_intro','1');
  KK.confetti&&KK.confetti(120);el.classList.add('out');setTimeout(()=>{el.remove();el=null;if(H.done)H.done()},450)}
window.KK_ONB={open};
})();
