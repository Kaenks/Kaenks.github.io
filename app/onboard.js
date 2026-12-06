/* Känks first start: language → profile → how you found us → design */
(()=>{
const T={
de:{s1:'Willkommen bei Känks 👋',s1b:'Wähle deine Sprache.',s1n:'Du kannst die Sprache jederzeit in den Einstellungen ändern.',
  s2:'Dein Profil',s2b:'So sehen dich deine Freunde in der Lobby.',name:'Name',namePh:'Dein Name',age:'Alter',agePh:'z. B. 21',av:'Avatar',s2n:'Bald kannst du dich auch mit Apple oder Google anmelden.',errName:'Gib bitte deinen Namen ein.',errAge:'Gib ein Alter zwischen 6 und 99 ein.',
  s3:'Wie hast du von Känks erfahren?',s3b:'Das hilft uns sehr, danke! 🙏',src:{tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',friends:'Freunde & Familie',appstore:'App Store',google:'Google-Suche',other:'Sonstiges'},otherPh:'Wo denn? (optional)',errSrc:'Wähle eine Antwort aus.',
  s4:'Wähle dein Design',s4b:'Tippe auf eine Farbe – du siehst sie sofort.',s4n:'Das Design kannst du später in den Einstellungen unter „Aussehen“ ändern.',
  next:'Weiter',go:'Los geht’s 🎉',back:'Zurück',th:{neon:'Neon',gold:'Gold Night',ice:'Ice Blue',sunset:'Sunset',forest:'Forest',mono:'Mono'}},
tr:{s1:'Känks’e hoş geldin 👋',s1b:'Dilini seç.',s1n:'Dili istediğin zaman Ayarlar’dan değiştirebilirsin.',
  s2:'Profilin',s2b:'Arkadaşların seni lobide böyle görür.',name:'İsim',namePh:'Adın',age:'Yaş',agePh:'örn. 21',av:'Avatar',s2n:'Yakında Apple veya Google ile de giriş yapabileceksin.',errName:'Lütfen adını yaz.',errAge:'6 ile 99 arasında bir yaş gir.',
  s3:'Känks’i nereden duydun?',s3b:'Bu bize çok yardımcı oluyor, teşekkürler! 🙏',src:{tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',friends:'Arkadaşlar & aile',appstore:'App Store',google:'Google araması',other:'Diğer'},otherPh:'Nereden? (isteğe bağlı)',errSrc:'Bir cevap seç.',
  s4:'Tasarımını seç',s4b:'Bir renge dokun – hemen görürsün.',s4n:'Tasarımı daha sonra Ayarlar’da „Görünüm“ altında değiştirebilirsin.',
  next:'Devam',go:'Başlayalım 🎉',back:'Geri',th:{neon:'Neon',gold:'Altın Gece',ice:'Buz Mavisi',sunset:'Gün Batımı',forest:'Orman',mono:'Mono'}},
en:{s1:'Welcome to Känks 👋',s1b:'Choose your language.',s1n:'You can change the language any time in Settings.',
  s2:'Your profile',s2b:'This is how your friends see you in the lobby.',name:'Name',namePh:'Your name',age:'Age',agePh:'e.g. 21',av:'Avatar',s2n:'Soon you’ll also be able to sign in with Apple or Google.',errName:'Please enter your name.',errAge:'Enter an age between 6 and 99.',
  s3:'How did you hear about Känks?',s3b:'This helps us a lot, thank you! 🙏',src:{tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',friends:'Friends & family',appstore:'App Store',google:'Google search',other:'Other'},otherPh:'Where? (optional)',errSrc:'Pick an answer.',
  s4:'Choose your design',s4b:'Tap a colour – you’ll see it right away.',s4n:'You can change the design later in Settings under “Appearance”.',
  next:'Next',go:'Let’s go 🎉',back:'Back',th:{neon:'Neon',gold:'Gold Night',ice:'Ice Blue',sunset:'Sunset',forest:'Forest',mono:'Mono'}}};
const SRC=[['tiktok','🎵'],['instagram','📸'],['youtube','▶️'],['friends','👯'],['appstore','🍎'],['google','🔎'],['other','✨']];
const AVS=['imp','pan','who','bomb','tabu','tod','chain','emoji','wave','lie','hot','guess'];
const THEMES=[['neon','#8f6bff','#ff2d55'],['gold','#ffb020','#ff6a00'],['ice','#22d3ff','#5a7dff'],['sunset','#ff2d55','#ffb020'],['forest','#00e08a','#22d3ff'],['mono','#888','#eee']];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`.onb{position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;color:#fff;font-family:Inter,system-ui,sans-serif;background:#07040d;overflow:hidden;overflow:clip}
.onb .obg{position:absolute;inset:-10%;background:radial-gradient(40% 30% at 20% 12%,rgba(255,45,149,.42),transparent 70%),radial-gradient(40% 30% at 85% 35%,rgba(124,77,255,.48),transparent 70%),radial-gradient(45% 32% at 50% 95%,rgba(34,211,255,.3),transparent 70%);filter:blur(10px);animation:obg 14s ease-in-out infinite alternate;pointer-events:none}
@keyframes obg{to{transform:translate(3%,-2%) scale(1.06)}}
.onb .otop{position:relative;display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top) + 16px) 20px 6px}
.onb .obk{width:42px;height:42px;min-height:42px;padding:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 6px 18px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
.onb .obk.off{visibility:hidden}.onb .obk svg{width:18px;height:18px}
.onb .odots{flex:1;display:flex;gap:6px;justify-content:center;padding-right:54px}.onb .odots i{width:8px;height:8px;border-radius:9px;background:rgba(255,255,255,.22);transition:all .3s}.onb .odots i.on{width:26px;background:linear-gradient(90deg,var(--o1,#8f6bff),var(--o2,#ff2d55))}
.onb .obody{position:relative;flex:1;overflow-y:auto;padding:14px 22px 20px;-webkit-overflow-scrolling:touch}
.onb .ostep{animation:oin .4s cubic-bezier(.2,.8,.2,1)}@keyframes oin{from{opacity:0;transform:translateX(26px)}}
.onb h1{margin:10px 0 6px;font:900 clamp(28px,8.4vw,38px)/1.08 Unbounded,"Arial Black",sans-serif;letter-spacing:-.02em}
.onb .osub{margin:0 0 18px;color:rgba(235,235,245,.7);font-weight:600;font-size:16px;line-height:1.4}
.onb .onote{display:flex;gap:10px;align-items:flex-start;margin-top:16px;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:rgba(235,235,245,.75);font-size:14px;font-weight:600;line-height:1.4}
.onb .olist{display:grid;gap:10px}
.onb .ol{display:flex;align-items:center;gap:14px;min-height:68px;padding:0 18px;border-radius:22px;font:800 19px Inter,system-ui,sans-serif;color:#fff;text-align:start;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.04));border:1.5px solid rgba(255,255,255,.14);transition:transform .15s}
.onb .ol:active{transform:scale(.97)}.onb .ol .fl{font-size:30px}.onb .ol .ck{margin-left:auto;width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.3);display:grid;place-items:center;font-size:15px}
.onb .ol.on{border-color:var(--o1,#8f6bff);background:linear-gradient(135deg,color-mix(in srgb,var(--o1,#8f6bff) 26%,transparent),color-mix(in srgb,var(--o2,#ff2d55) 16%,transparent));box-shadow:0 0 24px color-mix(in srgb,var(--o1,#8f6bff) 40%,transparent)}
.onb .ol.on .ck{background:#fff;color:#000;border-color:#fff}
.onb .opav{width:112px;height:112px;margin:0 auto 14px;border-radius:34px;display:grid;place-items:center;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);box-shadow:0 14px 40px rgba(0,0,0,.4)}.onb .opav svg{width:104px;height:104px}
.onb .olb{display:block;margin:14px 4px 7px;font-size:12px;font-weight:800;letter-spacing:.12em;color:rgba(235,235,245,.6);text-transform:uppercase}
.onb input.oin{width:100%;min-height:56px;padding:0 18px;border-radius:18px;font:700 18px Inter,system-ui,sans-serif;color:#fff;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.16);outline:0;box-sizing:border-box}
.onb input.oin:focus{border-color:var(--o1,#8f6bff);box-shadow:0 0 18px color-mix(in srgb,var(--o1,#8f6bff) 40%,transparent)}
.onb .orow{display:grid;grid-template-columns:1fr 110px;gap:10px}
.onb .oavs{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.onb .oavs button{aspect-ratio:1;padding:0;border-radius:16px;background:rgba(255,255,255,.06);border:2px solid transparent;display:grid;place-items:center}.onb .oavs button svg{width:88%;height:88%}
.onb .oavs button.on{border-color:var(--o1,#8f6bff);background:rgba(255,255,255,.14);box-shadow:0 0 16px color-mix(in srgb,var(--o1,#8f6bff) 45%,transparent)}
.onb .ogrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.onb .ogrid .ol{min-height:64px;font-size:16px;padding:0 14px;gap:10px}.onb .ogrid .ol .fl{font-size:24px}
.onb .oth{display:grid;grid-template-columns:1fr 1fr;gap:12px}.onb .oth button{position:relative;padding:0;border-radius:24px;overflow:hidden;border:2px solid rgba(255,255,255,.14);background:#120c1e;text-align:start;color:#fff}
.onb .oth .sw{display:block;height:92px;position:relative}.onb .oth .sw i{position:absolute;left:12px;right:12px;bottom:12px;height:22px;border-radius:999px;background:rgba(255,255,255,.25)}.onb .oth .sw b{position:absolute;left:12px;top:12px;width:34px;height:34px;border-radius:12px;background:rgba(255,255,255,.3)}
.onb .oth span.n{display:block;padding:10px 14px 12px;font-weight:800;font-size:15px}.onb .oth button.on{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.25),0 10px 30px rgba(0,0,0,.4);transform:translateY(-2px)}
.onb .oth button.on::after{content:"✓";position:absolute;right:10px;top:10px;width:26px;height:26px;border-radius:50%;background:#fff;color:#000;display:grid;place-items:center;font-weight:900}
.onb .oerr{min-height:20px;margin:10px 4px 0;color:#ff5a6e;font-weight:700;font-size:14px}
.onb .ofoot{position:relative;padding:10px 22px calc(env(safe-area-inset-bottom) + 18px)}
.onb .ogo{width:100%;min-height:60px;border-radius:999px;font:800 18px Inter,system-ui,sans-serif;color:#fff;border:0;background:linear-gradient(90deg,var(--o1,#8f6bff),var(--o2,#ff2d55));box-shadow:0 12px 34px color-mix(in srgb,var(--o2,#ff2d55) 40%,transparent),inset 0 1px 0 rgba(255,255,255,.4)}
.onb .ogo:active{transform:scale(.97)}
.onb.out{animation:oout .45s ease forwards}@keyframes oout{to{opacity:0;transform:scale(1.04)}}`;
let el=null,step=0,D=null,H=null;
const L=()=>D.lang,t=k=>(T[L()]||T.de)[k];
function setVars(){const th=THEMES.find(x=>x[0]===D.theme)||THEMES[0];el.style.setProperty('--o1',th[1]);el.style.setProperty('--o2',th[2])}
function open(hooks){H=hooks||{};if(el)return;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const pr=KK.profile()||{};let src=null;try{src=JSON.parse(KK.get('kk_src','null'))}catch(e){}
  D={lang:KK.lang(),name:pr.name||'',age:pr.age||'',av:pr.av||'imp',src:src&&src.s||'',srcTxt:src&&src.txt||'',theme:KK.get('kk_theme','neon')};
  el=document.createElement('div');el.className='onb';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
  el.innerHTML=`<div class="obg"></div><div class="otop"><button class="obk off" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div class="odots">${'<i></i>'.repeat(4)}</div></div><div class="obody"></div><div class="ofoot"><button class="ogo" type="button"></button></div>`;
  document.body.appendChild(el);el.querySelector('.obk').onclick=()=>{if(step>0){save();step--;paint()}};el.querySelector('.ogo').onclick=next;step=0;setVars();paint()}
const art=a=>window.KK_ART?KK_ART(a):'';
function paint(){const b=el.querySelector('.obody');el.querySelectorAll('.odots i').forEach((d,i)=>d.classList.toggle('on',i===step));el.querySelector('.obk').classList.toggle('off',step===0);
  el.querySelector('.obk').setAttribute('aria-label',t('back'));el.querySelector('.ogo').textContent=step===3?t('go'):t('next');let h='';
  if(step===0)h=`<h1>${esc(t('s1'))}</h1><p class="osub">${esc(t('s1b'))}</p><div class="olist">${[['de','🇩🇪','Deutsch'],['tr','🇹🇷','Türkçe'],['en','🇬🇧','English']].map(([k,f,n])=>`<button class="ol${D.lang===k?' on':''}" data-l="${k}" type="button"><span class="fl">${f}</span>${n}<span class="ck">${D.lang===k?'✓':''}</span></button>`).join('')}</div><div class="onote">⚙️ <span>${esc(t('s1n'))}</span></div>`;
  if(step===1)h=`<h1>${esc(t('s2'))}</h1><p class="osub">${esc(t('s2b'))}</p><div class="opav">${art(D.av)}</div>
    <div class="orow"><div><label class="olb" for="oName">${esc(t('name'))}</label><input class="oin" id="oName" maxlength="20" autocomplete="nickname" placeholder="${esc(t('namePh'))}" value="${esc(D.name)}"></div>
    <div><label class="olb" for="oAge">${esc(t('age'))}</label><input class="oin" id="oAge" type="number" inputmode="numeric" min="6" max="99" placeholder="${esc(t('agePh'))}" value="${esc(D.age)}"></div></div>
    <span class="olb">${esc(t('av'))}</span><div class="oavs">${AVS.map(a=>`<button type="button" data-av="${a}" class="${a===D.av?'on':''}" aria-label="${a}">${art(a)}</button>`).join('')}</div>
    <div class="onote"> <span>${esc(t('s2n'))}</span></div>`;
  if(step===2)h=`<h1>${esc(t('s3'))}</h1><p class="osub">${esc(t('s3b'))}</p><div class="ogrid">${SRC.map(([k,e])=>`<button class="ol${D.src===k?' on':''}" data-s="${k}" type="button"><span class="fl">${e}</span>${esc(t('src')[k])}</button>`).join('')}</div>
    <input class="oin" id="oSrcTxt" maxlength="60" style="margin-top:12px;${D.src==='other'?'':'display:none'}" placeholder="${esc(t('otherPh'))}" value="${esc(D.srcTxt)}">`;
  if(step===3)h=`<h1>${esc(t('s4'))}</h1><p class="osub">${esc(t('s4b'))}</p><div class="oth">${THEMES.map(([k,c1,c2])=>`<button type="button" data-th="${k}" class="${D.theme===k?'on':''}"><span class="sw" style="background:radial-gradient(120% 90% at 0% 0%,${c1},transparent 70%),radial-gradient(120% 90% at 100% 100%,${c2},transparent 70%),#140d22"><b></b><i></i></span><span class="n">${esc(t('th')[k])}</span></button>`).join('')}</div><div class="onote">🎨 <span>${esc(t('s4n'))}</span></div>`;
  b.innerHTML=`<div class="ostep">${h}</div><p class="oerr" role="alert"></p>`;b.scrollTop=0;
  b.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{D.lang=x.dataset.l;KK.set('kk_lang',D.lang);if(H.setLang)H.setLang(D.lang);vib();paint()});
  b.querySelectorAll('[data-av]').forEach(x=>x.onclick=()=>{save();D.av=x.dataset.av;vib();paint()});
  b.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{D.src=x.dataset.s;vib();b.querySelectorAll('[data-s]').forEach(y=>y.classList.toggle('on',y===x));const o=b.querySelector('#oSrcTxt');o.style.display=D.src==='other'?'':'none';if(D.src==='other')o.focus();b.querySelector('.oerr').textContent=''});
  b.querySelectorAll('[data-th]').forEach(x=>x.onclick=()=>{D.theme=x.dataset.th;KK.set('kk_theme',D.theme);if(H.applyLook)H.applyLook();setVars();vib();b.querySelectorAll('[data-th]').forEach(y=>y.classList.toggle('on',y===x))});
  const nm=b.querySelector('#oName');if(nm)nm.onkeydown=e=>{if(e.key==='Enter')b.querySelector('#oAge').focus()}}
const vib=()=>{try{KK.vib()&&navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
function save(){const n=el.querySelector('#oName'),a=el.querySelector('#oAge'),s=el.querySelector('#oSrcTxt');if(n)D.name=n.value.trim().slice(0,20);if(a)D.age=a.value.trim();if(s)D.srcTxt=s.value.trim().slice(0,60)}
function next(){save();const err=el.querySelector('.oerr');
  if(step===1){if(!D.name){err.textContent=t('errName');el.querySelector('#oName').focus();return}if(D.age!==''&&(isNaN(+D.age)||+D.age<6||+D.age>99)){err.textContent=t('errAge');el.querySelector('#oAge').focus();return}}
  if(step===2&&!D.src){err.textContent=t('errSrc');return}
  if(step<3){step++;vib();paint();return}finish()}
function finish(){const pr=Object.assign({},KK.profile()||{},{name:D.name,av:D.av,age:D.age===''?null:+D.age});if(pr.notif===undefined)pr.notif=true;KK.setProfile(pr);
  const pl=KK.players()||[];if(D.name&&!pl.some(n=>n.toLowerCase()===D.name.toLowerCase())){pl.unshift(D.name);KK.setPlayers(pl)}
  KK.set('kk_src',JSON.stringify({s:D.src,txt:D.srcTxt||'',at:Date.now(),lang:D.lang,v:KK.VERSION}));KK.set('kk_lang',D.lang);KK.set('kk_theme',D.theme);KK.set('kk_onb','1');KK.set('kk_intro','1');
  try{KK.vib()&&navigator.vibrate&&navigator.vibrate([40,30,60])}catch(e){}KK.confetti&&KK.confetti(120);
  el.classList.add('out');setTimeout(()=>{el.remove();el=null;if(H.done)H.done()},450)}
window.KK_ONB={open};
})();
