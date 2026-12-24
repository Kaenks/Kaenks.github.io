/* Känks – selection animations (spinning bottle, name roulette) and the penalty wheel */
(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L='de';try{const k=localStorage.getItem('kk_lang');if(['de','tr','en'].includes(k))L=k}catch(e){}
const TX={
de:{quit:'Spiel verlassen',tmr:'⏱️ Timer starten · {s}',tmrStop:'Stopp',tmrUp:'⏰ Zeit um!',undo:'↩ Rückgängig',hand:'Gib das Handy an',handB:'Nur {n} schaut jetzt hin – die anderen nicht!',handGo:'Ich bin {n}',who:'Wer ist dran?',tap:'Tippe zum Drehen',spin:'Drehen',go:'Los geht’s',turn:'{n} ist dran!',close:'Schließen',
 pen:'STRAFE',penFor:'Strafe für {n}',penAny:'Strafe',h:'Harmlos',f:'Fies',b:'Brutal',spinPen:'Strafe drehen',again:'Nochmal drehen',done:'Erledigt 😈',loser:'Wer kassiert die Strafe?'},
tr:{quit:'Oyundan çık',tmr:'⏱️ Zamanlayıcıyı başlat · {s}',tmrStop:'Durdur',tmrUp:'⏰ Süre doldu!',undo:'↩ Geri al',hand:'Telefonu ver:',handB:'Şimdi sadece {n} baksın – diğerleri bakmasın!',handGo:'Ben {n}',who:'Sıra kimde?',tap:'Çevirmek için dokun',spin:'Çevir',go:'Başlayalım',turn:'Sıra {n} adlı oyuncuda!',close:'Kapat',
 pen:'CEZA',penFor:'{n} için ceza',penAny:'Ceza',h:'Zararsız',f:'Kötü',b:'Acımasız',spinPen:'Cezayı çevir',again:'Tekrar çevir',done:'Yaptım 😈',loser:'Cezayı kim alacak?'},
en:{quit:'Leave game',tmr:'⏱️ Start timer · {s}',tmrStop:'Stop',tmrUp:'⏰ Time’s up!',undo:'↩ Undo',hand:'Pass the phone to',handB:'Only {n} looks now – everyone else, look away!',handGo:'I’m {n}',who:'Who’s up?',tap:'Tap to spin',spin:'Spin',go:'Let’s go',turn:'{n} is up!',close:'Close',
 pen:'PENALTY',penFor:'Penalty for {n}',penAny:'Penalty',h:'Harmless',f:'Mean',b:'Brutal',spinPen:'Spin the penalty',again:'Spin again',done:'Done 😈',loser:'Who takes the penalty?'}}[L];
const t=(k,o)=>{let s=TX[k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const PAL=['#ff2d8f','#22d3ff','#c6ff3d','#ffb020','#8a7dff','#ff6b3d','#2ee6a6','#ff4d6d','#4da3ff','#f5d90a','#b45cff','#ff8fab','#00e0c6','#ffa94d','#7cf29a','#e879f9'];
const colOf=n=>{let h=0;for(const c of String(n))h=(h*31+c.codePointAt(0))>>>0;return PAL[h%PAL.length]};
const reduce=()=>document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- sound ---------- */
let ac=null;const A=()=>{if(!KK.snd||!KK.snd())return null;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}};
function tone(f,d,v,type,delay,slide){const a=A();if(!a)return;try{const o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+(delay||0);o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t0+d);o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.03)}catch(e){}}
function noise(d,v,freq,delay){const a=A();if(!a)return;try{const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();fl.type='lowpass';fl.frequency.value=freq||1200;s.buffer=b;s.connect(fl);fl.connect(g);g.connect(a.destination);g.gain.value=v||.3;s.start(a.currentTime+(delay||0))}catch(e){}}
const vib=p=>{try{KK.vib&&KK.vib()&&navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- styles ---------- */
const css=`
.pk-ov{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:calc(env(safe-area-inset-top) + 14px) 16px calc(env(safe-area-inset-bottom) + 14px);background:radial-gradient(80% 60% at 50% 40%,rgba(40,20,70,.82),rgba(4,2,10,.96));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);animation:pkIn .35s ease both;overflow:auto}
@keyframes pkIn{from{opacity:0}}
.pk-in{width:min(440px,100%);display:grid;gap:14px;justify-items:center;text-align:center;color:#fff}
.pk-t{margin:0;font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:clamp(22px,6.6vw,30px);letter-spacing:.01em;text-shadow:0 0 24px rgba(138,125,255,.6)}
.pk-x{position:absolute;top:calc(env(safe-area-inset-top) + 12px);right:14px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-size:20px;display:grid;place-items:center}
.pk-stage{position:relative;width:min(88vw,380px,calc(100vh - 262px));aspect-ratio:1;border-radius:50%;cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.pk-table{position:absolute;inset:6%;border-radius:50%;background:radial-gradient(circle at 50% 42%,#2b1d4a 0%,#170f2b 45%,#0a0614 75%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.06),inset 0 18px 40px rgba(255,255,255,.06),inset 0 -30px 60px rgba(0,0,0,.6),0 30px 60px rgba(0,0,0,.55)}
.pk-table::before{content:"";position:absolute;inset:-7%;border-radius:50%;padding:3px;background:conic-gradient(from 0deg,#ff2d8f,#8a7dff,#22d3ff,#c6ff3d,#ffb020,#ff2d8f);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;filter:blur(.4px) drop-shadow(0 0 10px rgba(138,125,255,.8));animation:pkRot 8s linear infinite}
.pk-table::after{content:"";position:absolute;inset:18%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.12),transparent 62%)}
@keyframes pkRot{to{transform:rotate(360deg)}}
.pk-bot{position:absolute;left:50%;top:50%;width:66%;transform-origin:50% 50%;will-change:transform;pointer-events:none}
.pk-bot img{display:block;width:100%;height:auto;filter:drop-shadow(0 14px 10px rgba(0,0,0,.55)) drop-shadow(0 0 18px rgba(80,255,150,.18))}
.pk-nm{position:absolute;width:0;height:0;display:grid;place-items:center;transition:opacity .4s}
.pk-nm i{position:absolute;width:clamp(42px,12vw,52px);height:clamp(42px,12vw,52px);border-radius:50%;display:grid;place-items:center;font-style:normal;font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:clamp(16px,4.8vw,20px);color:#fff;
 background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.55),transparent 38%),radial-gradient(circle at 50% 60%,var(--c),color-mix(in srgb,var(--c) 45%,#000) 100%);box-shadow:inset 0 -4px 8px rgba(0,0,0,.35),0 6px 14px rgba(0,0,0,.45),0 0 0 2px rgba(255,255,255,.25);transition:transform .25s,box-shadow .25s;text-shadow:0 1px 2px rgba(0,0,0,.4)}
.pk-nm b{position:absolute;top:calc(clamp(42px,12vw,52px)/2 + 4px);font-size:12px;font-weight:800;white-space:nowrap;max-width:84px;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 6px rgba(0,0,0,.9)}
.pk-nm.hit i{transform:scale(1.14)}
.pk-stage.done .pk-nm{opacity:.28}
.pk-stage.done .pk-nm.win{opacity:1}
.pk-nm.win i{transform:scale(1.32);box-shadow:0 0 0 3px #fff,0 0 30px var(--c),0 0 60px var(--c);animation:pkPulse 1s ease-in-out infinite}
@keyframes pkPulse{50%{box-shadow:0 0 0 3px #fff,0 0 18px var(--c),0 0 36px var(--c)}}
.pk-hint{font-size:13px;font-weight:700;color:rgba(255,255,255,.6);letter-spacing:.06em;text-transform:uppercase;min-height:18px}
.pk-res{min-height:44px;font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:clamp(22px,7vw,32px);line-height:1.15;text-wrap:balance}
.pk-res.show{animation:pkPop .55s cubic-bezier(.2,1.6,.4,1) both}
@keyframes pkPop{from{transform:scale(.4);opacity:0}}
.pk-btn{width:100%;height:58px;border-radius:20px;border:0;font-weight:900;font-size:17px;color:#120b22;background:linear-gradient(180deg,#fff,#d9d2ff);box-shadow:inset 0 1px 0 #fff,0 10px 26px rgba(138,125,255,.45)}
.pk-btn:disabled{opacity:.4}
.pk-btn.sec{color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);box-shadow:none;height:50px}
/* slot roulette */
.pk-slot{position:relative;width:min(86vw,360px);border-radius:28px;padding:14px;background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),0 30px 60px rgba(0,0,0,.5)}
.pk-win{position:relative;height:216px;overflow:hidden;border-radius:18px;background:linear-gradient(180deg,#07040e,#160d28 50%,#07040e)}
.pk-win::before,.pk-win::after{content:"";position:absolute;left:0;right:0;height:76px;z-index:2;pointer-events:none}
.pk-win::before{top:0;background:linear-gradient(#07040e,rgba(7,4,14,0))}.pk-win::after{bottom:0;background:linear-gradient(rgba(7,4,14,0),#07040e)}
.pk-line{position:absolute;left:8px;right:8px;top:72px;height:72px;border-radius:16px;z-index:1;border:2px solid rgba(255,255,255,.75);box-shadow:0 0 22px rgba(138,125,255,.8),inset 0 0 22px rgba(138,125,255,.35);pointer-events:none}
.pk-line::before,.pk-line::after{content:"";position:absolute;top:50%;width:0;height:0;border:9px solid transparent;transform:translateY(-50%)}
.pk-line::before{left:-12px;border-left-color:#fff}.pk-line::after{right:-12px;border-right-color:#fff}
.pk-reel{position:absolute;left:0;right:0;top:0;will-change:transform}
.pk-reel div{height:72px;display:flex;align-items:center;justify-content:center;gap:12px;font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:clamp(20px,6.4vw,26px);white-space:nowrap;padding:0 18px}
.pk-reel div span{overflow:hidden;text-overflow:ellipsis;max-width:220px}
.pk-reel em{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:15px;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.55),transparent 40%),var(--c);box-shadow:0 0 14px var(--c)}
.pk-reel div.on{color:#fff;text-shadow:0 0 18px var(--c),0 0 36px var(--c);animation:pkPop .5s cubic-bezier(.2,1.6,.4,1) both}
/* penalty wheel */
.pn-ov{background:radial-gradient(70% 55% at 50% 42%,rgba(110,0,14,.7),rgba(10,0,2,.97) 75%)}
.pn-ov::before{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(60% 50% at 50% 45%,transparent 55%,rgba(255,0,30,.22));animation:pnFl 3.2s ease-in-out infinite}
@keyframes pnFl{50%{opacity:.45}}
.pn-ov .pk-t{color:#ffe3e3;text-shadow:0 0 20px rgba(255,30,50,.9),0 2px 0 #4a0008}
.pn-tiers{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.pn-tiers button{min-height:38px;padding:0 14px;border-radius:999px;font-weight:800;font-size:14px;color:#ffd6d6;background:rgba(255,255,255,.06);border:1px solid rgba(255,80,90,.35)}
.pn-tiers button.on{color:#fff;background:linear-gradient(180deg,#e0162f,#7d0715);border-color:#ff4b5c;box-shadow:0 0 18px rgba(255,30,50,.6)}
.pn-wrap{position:relative;width:min(86vw,370px);aspect-ratio:1}
.pn-wrap canvas{width:100%;height:100%;display:block;border-radius:50%;filter:drop-shadow(0 24px 40px rgba(0,0,0,.7)) drop-shadow(0 0 30px rgba(255,20,40,.35))}
.pn-ptr{position:absolute;left:50%;top:-14px;width:44px;transform:translateX(-50%);z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6)) drop-shadow(0 0 10px rgba(255,30,50,.9))}
.pn-ptr.kick{animation:pnKick .12s ease}
@keyframes pnKick{50%{transform:translateX(-50%) rotate(-14deg)}}
.pn-card{position:relative;width:100%;border-radius:22px;padding:18px 16px 16px;background:linear-gradient(160deg,#2a0409,#120104);border:1px solid rgba(255,60,80,.45);box-shadow:0 0 30px rgba(255,20,40,.3),inset 0 1px 0 rgba(255,255,255,.08);animation:pkPop .55s cubic-bezier(.2,1.6,.4,1) both}
.pn-stamp{position:absolute;top:-14px;right:14px;transform:rotate(8deg);font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:13px;letter-spacing:.14em;color:#ff3346;border:2.5px solid #ff3346;border-radius:8px;padding:3px 9px;background:#1a0205;box-shadow:0 0 14px rgba(255,30,50,.6)}
.pn-card .e{font-size:48px;line-height:1}
.pn-card b{display:block;font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:clamp(20px,6vw,26px);margin:8px 0 4px;color:#fff}
.pn-card p{margin:0;color:#ffd0d0;font-family:Inter,system-ui,sans-serif;font-weight:600;font-size:16px;line-height:1.4}
.pk-shake{animation:pkShake .5s cubic-bezier(.36,.07,.19,.97)}
@keyframes pkShake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
.pn-flash{position:fixed;inset:0;pointer-events:none;z-index:9001;background:radial-gradient(circle,rgba(255,40,60,.55),rgba(120,0,10,.2));animation:pnFlash .7s ease-out forwards}
@keyframes pnFlash{from{opacity:1}to{opacity:0}}
.pn-ov .pk-btn{color:#fff;background:linear-gradient(180deg,#ff2d45,#a10a1c);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 10px 26px rgba(255,20,40,.45)}
.pn-ov .pk-btn.sec{background:rgba(255,255,255,.07);border:1px solid rgba(255,80,90,.35);box-shadow:none}
.pk-hand{background:radial-gradient(70% 50% at 50% 40%,rgba(60,30,110,.6),rgba(4,2,10,.97));-webkit-backdrop-filter:blur(28px);backdrop-filter:blur(28px)}
.pk-hand .av{width:120px;height:120px;border-radius:50%;display:grid;place-items:center;font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:52px;color:#fff;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.55),transparent 38%),radial-gradient(circle at 50% 60%,var(--c),color-mix(in srgb,var(--c) 40%,#000));box-shadow:0 0 0 4px rgba(255,255,255,.2),0 0 50px var(--c);animation:pkFloat 3s ease-in-out infinite}
@keyframes pkFloat{50%{transform:translateY(-8px)}}
.pk-hand small{font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.pk-hand h2{margin:0;font-family:Unbounded,"Arial Black",sans-serif;font-weight:900;font-size:clamp(30px,10vw,44px);line-height:1.1;text-shadow:0 0 30px var(--c);word-break:break-word}
.pk-hand p{margin:0;color:rgba(255,255,255,.7);font-size:15px;max-width:300px}
.pk-hand .pk-x{display:none}
.pk-quit{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:14px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.pk-quit:active{transform:scale(.92)}
.pk-undo{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 96px);transform:translateX(-50%);z-index:9500;min-height:46px;padding:0 20px;border-radius:999px;font-weight:800;font-size:15px;color:#fff;background:rgba(20,14,34,.92);border:1px solid rgba(255,255,255,.3);box-shadow:0 10px 30px rgba(0,0,0,.5);overflow:hidden;animation:pkUp .3s ease both;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.pk-tmr{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:440px;margin:12px auto 0;min-height:52px;border-radius:18px;padding:0 16px;font-weight:900;font-size:16px;color:#1a2200;background:linear-gradient(180deg,#e4ff8a,#c6ff3d);border:0;box-shadow:0 8px 22px rgba(198,255,61,.35),inset 0 1px 0 rgba(255,255,255,.7);overflow:hidden;font-family:Inter,system-ui,sans-serif}
.pk-tmr.run{color:#fff;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1.5px rgba(198,255,61,.7)}
.pk-tmr.run i{position:absolute;inset:0;background:linear-gradient(90deg,rgba(198,255,61,.45),rgba(198,255,61,.2));transform-origin:left;z-index:0}
.pk-tmr span,.pk-tmr b{position:relative;z-index:1}
.pk-tmr b{font-family:Unbounded,"Arial Black",sans-serif;font-size:24px;min-width:56px}
.pk-tmr.low i{background:linear-gradient(90deg,rgba(255,45,85,.6),rgba(255,45,85,.3))}.pk-tmr.low b{color:#ff8fa3;animation:tmrP .5s ease-in-out infinite alternate}
@keyframes tmrP{to{transform:scale(1.15)}}
.pk-tmr.up{color:#fff;background:linear-gradient(180deg,#ff4d6d,#c8102e);box-shadow:0 0 24px rgba(255,45,85,.6);animation:pkShake .5s}
.pk-tmr:active{transform:scale(.97)}
.pk-undo:active{transform:translateX(-50%) scale(.96)!important}
.pk-undo::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;background:#c6ff3d;transform-origin:left;animation:pkBar 3.5s linear forwards}
@keyframes pkUp{from{opacity:0;transform:translate(-50%,12px)}}@keyframes pkBar{to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.pk-hand .av,.pk-table::before,.pk-nm.win i,.pn-ov::before{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function overlay(html,cls){const o=document.createElement('div');o.className='pk-ov '+(cls||'');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.innerHTML=`<button class="pk-x" aria-label="${esc(t('close'))}">✕</button><div class="pk-in">${html}</div>`;document.body.appendChild(o);return o}
const easeOut=p=>1-Math.pow(1-p,4);

/* ---------- spinning bottle ---------- */
function bottle(names,title,O){O=O||{};return new Promise(res=>{
  const n=names.length,R=41;
  const nm=names.map((x,i)=>{const a=(-90+i*360/n)*Math.PI/180;return `<div class="pk-nm" data-i="${i}" style="left:${(50+R*Math.cos(a)).toFixed(2)}%;top:${(50+R*Math.sin(a)).toFixed(2)}%;--c:${colOf(x)}"><i>${esc(([...x][0]||'?').toUpperCase())}</i><b>${esc(x)}</b></div>`}).join('');
  const o=overlay(`<h3 class="pk-t">${esc(title||t('who'))}</h3><div class="pk-stage"><div class="pk-table"></div>${nm}<div class="pk-bot"><img src="img/bottle.webp" alt="" draggable="false"></div></div><div class="pk-hint">${esc(t('tap'))}</div><div class="pk-res" aria-live="polite"></div><button class="pk-btn">${esc(t('spin'))}</button>`);
  const stage=o.querySelector('.pk-stage'),bot=o.querySelector('.pk-bot'),btn=o.querySelector('.pk-btn'),resEl=o.querySelector('.pk-res'),hint=o.querySelector('.pk-hint'),nodes=[...o.querySelectorAll('.pk-nm')];
  let ang=-90+Math.random()*360,busy=false,picked=null,aim=null;
  const set=a=>{bot.style.transform=`translate(-50%,-50%) rotate(${a}deg)`};set(ang);
  const idxAt=a=>{const rel=((a+90)%360+360)%360;return Math.round(rel/(360/n))%n};
  const close=v=>{o.remove();res(v)};o.querySelector('.pk-x').onclick=()=>close(picked||aim);
  function spin(){if(busy)return;busy=true;btn.disabled=true;hint.textContent='';resEl.textContent='';resEl.classList.remove('show');stage.classList.remove('done');nodes.forEach(x=>x.classList.remove('win'));
    const target=O.target!=null?O.target%n:Math.floor(Math.random()*n),seg=360/n,jit=(Math.random()-.5)*seg*.5;aim=names[target];
    let end=-90+target*seg+jit;while(end<ang+360*(reduce()?1:5))end+=360;
    const a0=ang,d=reduce()?900:4600+Math.random()*700,t0=performance.now();let last=idxAt(a0);
    tone(220,.5,.06,'sine',0,520);noise(.25,.25,2400);vib(20);
    const step=now=>{if(!o.isConnected)return;const p=Math.min(1,(now-t0)/d);ang=a0+(end-a0)*easeOut(p);set(ang);const i=idxAt(ang);
      if(i!==last){last=i;const sp=1-p;tone(700+sp*900,.035,.05+sp*.04,'triangle');const nd=nodes[i];nd.classList.add('hit');setTimeout(()=>nd.classList.remove('hit'),120);if(p>.55)vib(8)}
      if(p<1)requestAnimationFrame(step);else{busy=false;picked=names[target];stage.classList.add('done');nodes[target].classList.add('win');
        resEl.textContent=t('turn',{n:picked});resEl.classList.add('show');resEl.style.color=colOf(picked);
        [523,659,784,1047].forEach((f,k)=>tone(f,.22,.08,'sine',k*.09));vib([40,40,90]);!O.pen&&KK.confetti&&KK.confetti(60);
        btn.disabled=false;btn.textContent=t('go');btn.onclick=()=>close(picked);if(O.auto)setTimeout(()=>{if(o.isConnected)close(picked)},1700)}};
    requestAnimationFrame(step)}
  if(O.auto){btn.style.visibility='hidden';hint.textContent='';setTimeout(spin,350)}else{btn.onclick=spin;stage.onclick=()=>{if(!picked)spin()}}
})}

/* ---------- name roulette (slot reel) ---------- */
function roulette(names,title,O){O=O||{};return new Promise(res=>{
  const n=names.length,H=72,loops=reduce()?2:9,target=O.target!=null?O.target%n:Math.floor(Math.random()*n),total=loops*n+target;
  const seq=[];for(let i=0;i<=total+2;i++)seq.push(names[i%n]);
  const o=overlay(`<h3 class="pk-t">${esc(title||t('who'))}</h3><div class="pk-slot"><div class="pk-win"><div class="pk-line"></div><div class="pk-reel">${seq.map(x=>`<div style="--c:${colOf(x)}"><em>${esc(([...x][0]||'?').toUpperCase())}</em><span>${esc(x)}</span></div>`).join('')}</div></div></div><div class="pk-res" aria-live="polite"></div><button class="pk-btn" disabled>${esc(t('go'))}</button>`);
  const reel=o.querySelector('.pk-reel'),btn=o.querySelector('.pk-btn'),resEl=o.querySelector('.pk-res'),rows=reel.children;
  const close=v=>{o.remove();res(v)};o.querySelector('.pk-x').onclick=()=>close(names[target]);
  const y=i=>-(i*H-H);reel.style.transform=`translateY(${y(0)}px)`;
  const d=reduce()?800:4200,t0=performance.now();let last=0,prevY=y(0);tone(300,.4,.05,'sine',0,900);
  const step=now=>{if(!o.isConnected)return;const p=Math.min(1,(now-t0)/d),f=easeOut(p)*total,cy=y(f);reel.style.transform=`translateY(${cy.toFixed(1)}px)`;
    const v=Math.abs(cy-prevY);prevY=cy;reel.style.filter=v>6?`blur(${Math.min(5,v/9).toFixed(1)}px)`:'none';
    const i=Math.round(f);if(i!==last){last=i;tone(500+(1-p)*900,.03,.05,'square');if(p>.6)vib(6)}
    if(p<1)requestAnimationFrame(step);else{reel.style.filter='none';const r=rows[total];r.classList.add('on');const nm=names[target];
      resEl.textContent=t('turn',{n:nm});resEl.style.color=colOf(nm);resEl.classList.add('show');
      [587,740,880,1175].forEach((f,k)=>tone(f,.2,.08,'sine',k*.08));vib([40,40,90]);!O.pen&&KK.confetti&&KK.confetti(50);btn.disabled=false;btn.onclick=()=>close(nm);if(O.auto){btn.style.visibility='hidden';setTimeout(()=>{if(o.isConnected)close(nm)},1700)}}};
  setTimeout(()=>requestAnimationFrame(step),250)})}

KK.pick=(names,opt)=>{opt=opt||{};names=(names||[]).filter(Boolean);if(!names.length)return Promise.resolve(null);if(names.length===1&&opt.target==null)return Promise.resolve(names[0]);
  const mode=opt.mode||KK.pickMode();return mode==='roulette'?roulette(names,opt.title,opt):bottle(names,opt.title,opt)};
KK.pickMode=()=>{try{return localStorage.getItem('kk_pickmode')||'bottle'}catch(e){return 'bottle'}};

/* ---------- timer for timed tasks ("20 Sekunden", "1 Minute", "10 saniye", "30 seconds") ---------- */
KK.secsIn=txt=>{txt=String(txt||'');const m=txt.match(/(\d+)\s*[-–]?\s*(sekunden|sekunde|sek\.?|s\b|saniye|sn\b|seconds?|secs?)/i);if(m)return Math.min(600,+m[1]);
  const n=txt.match(/(\d+|eine|einer|einen|bir|one|a)\s*[-–]?\s*(minuten?|dakika|minutes?)/i);if(n){const v=/^\d+$/.test(n[1])?+n[1]:1;return Math.min(600,v*60)}return 0};
KK.attachTimer=(host,txt,before)=>{if(!host)return;const old=host.querySelector('.pk-tmr');if(old){old._stop&&old._stop();old.remove()}const sec=KK.secsIn(txt);if(!sec)return;
  const lab=sec>=60&&sec%60===0?(sec/60)+' min':sec+' s';const b=document.createElement('button');b.type='button';b.className='pk-tmr';b.innerHTML=`<span>${esc(t('tmr',{s:lab}))}</span>`;
  let raf=0,run=false;const stop=()=>{cancelAnimationFrame(raf);run=false};b._stop=stop;
  b.onclick=e=>{e.stopPropagation();if(run){stop();b.className='pk-tmr';b.innerHTML=`<span>${esc(t('tmr',{s:lab}))}</span>`;return}
    run=true;b.className='pk-tmr run';b.innerHTML=`<i></i><b>${sec}</b><span>${esc(t('tmrStop'))}</span>`;const fill=b.querySelector('i'),num=b.querySelector('b'),t0=performance.now(),d=sec*1000;let last=sec;tone(660,.1,.08);vib(20);
    const f=now=>{if(!document.body.contains(b)){stop();return}const left=Math.max(0,d-(now-t0)),s2=Math.ceil(left/1000);fill.style.transform=`scaleX(${left/d})`;
      if(s2!==last){last=s2;num.textContent=s2;if(s2<=5&&s2>0){tone(1000,.05,.07,'square');b.classList.add('low')}}
      if(left<=0){run=false;b.className='pk-tmr up';b.innerHTML=`<span>${esc(t('tmrUp'))}</span>`;tone(880,.15,.12,'square');tone(660,.15,.12,'square',.18);tone(440,.35,.14,'square',.36);noise(.3,.3,1500,.1);vib([120,60,120]);return}
      raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  if(before)host.insertBefore(b,before);else host.appendChild(b)};

/* ---------- undo pill ---------- */
let undoEl=null,undoT=null;
KK.undo=(fn,label)=>{if(undoEl)undoEl.remove();clearTimeout(undoT);undoEl=document.createElement('button');undoEl.className='pk-undo';undoEl.textContent=label||t('undo');document.body.appendChild(undoEl);
  undoEl.onclick=()=>{undoEl.remove();undoEl=null;clearTimeout(undoT);tone(480,.08,.06,'triangle');vib(20);fn()};undoT=setTimeout(()=>{if(undoEl){undoEl.remove();undoEl=null}},3500)};
KK.undoClear=()=>{if(undoEl){undoEl.remove();undoEl=null}clearTimeout(undoT)};

/* ---------- pass the phone ---------- */
KK.handoff=(name,sub)=>new Promise(res=>{const c=colOf(name);const o=overlay(`<div class="av" style="--c:${c}">${KK.face?KK.face(name):esc(([...name][0]||'?').toUpperCase())}</div><small>${esc(t('hand'))}</small><h2 style="--c:${c}">${esc(name)}</h2><p>${esc(sub||t('handB',{n:name}))}</p><button class="pk-btn">${esc(t('handGo',{n:name}))}</button>`,'pk-hand');
  o.style.setProperty('--c',c);{const q=document.createElement('button');q.type='button';q.className='pk-quit';q.setAttribute('aria-label',t('quit'));q.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';o.appendChild(q);q.onclick=()=>{const go=()=>{o.remove();KK.leaveNow?KK.leaveNow():KK.home()};KK.confirmLeave?KK.confirmLeave(go):go()}}tone(392,.12,.06);tone(523,.16,.06,'sine',.1);o.querySelector('.pk-btn').onclick=()=>{vib(20);o.remove();res()}});

/* ---------- penalty wheel ---------- */
const TIERS=['h','f','b'];
function penPool(tier){const P=window.KK_PEN&&window.KK_PEN[L]||{};return (P[tier]||'').trim().split('\n').filter(Boolean).map(l=>{const [e,sh,lo]=l.split('|');return {e,sh,lo}})}
KK.penPick=tier=>{const n=penPool(tier).length,a=[...Array(n).keys()].sort(()=>Math.random()-.5).slice(0,8);return a};
KK.penTier=()=>{let tr;try{tr=localStorage.getItem('kk_pentier')||'f'}catch(e){tr='f'}return TIERS.includes(tr)?tr:'f'};
KK.penalty=(opt)=>{opt=opt||{};const SY=opt.sync||null;let tier=SY?SY.tier:KK.penTier();
  const icons={h:'😇',f:'😈',b:'💀'};
  const o=overlay(`<h3 class="pk-t">${esc(opt.who?t('penFor',{n:opt.who}):t('penAny'))}</h3><div class="pn-tiers">${TIERS.map(k=>`<button data-t="${k}" class="${k===tier?'on':''}">${icons[k]} ${esc(t(k))}</button>`).join('')}</div>
   <div class="pn-wrap"><svg class="pn-ptr" viewBox="0 0 44 64" aria-hidden="true"><defs><linearGradient id="pnB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a5f6b"/><stop offset=".45" stop-color="#f2f4f8"/><stop offset=".55" stop-color="#c4c8d0"/><stop offset="1" stop-color="#3a3e48"/></linearGradient><linearGradient id="pnR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4b5c"/><stop offset="1" stop-color="#7d0715"/></linearGradient></defs><path d="M22 62L6 18Q22 10 38 18Z" fill="url(#pnB)" stroke="#20232a" stroke-width="1.5"/><path d="M22 62L22 16" stroke="#fff" stroke-width="1" opacity=".6"/><circle cx="22" cy="14" r="12" fill="url(#pnR)" stroke="#2a0005" stroke-width="2"/><circle cx="18" cy="10" r="3.5" fill="#fff" opacity=".6"/></svg><canvas width="720" height="720"></canvas></div>
   <div class="pk-res" style="width:100%"></div><button class="pk-btn">${esc(t('spinPen'))}</button>`,'pn-ov');
  const cv=o.querySelector('canvas'),cx=cv.getContext('2d'),btn=o.querySelector('.pk-btn'),resEl=o.querySelector('.pk-res'),ptr=o.querySelector('.pn-ptr');
  let items=[],ang=0,busy=false;const S=720,C=360;
  const pick8=()=>{if(SY){const P=penPool(tier);items=(SY.idxs||[]).map(i=>P[i]).filter(Boolean);if(!items.length)items=P.slice(0,8);return}items=penPool(tier).sort(()=>Math.random()-.5).slice(0,8)};
  function draw(){const n=items.length,seg=Math.PI*2/n;cx.clearRect(0,0,S,S);
    /* steel bezel */
    let g=cx.createRadialGradient(C,C-60,40,C,C,C);g.addColorStop(0,'#3a3d46');g.addColorStop(.85,'#16171c');g.addColorStop(1,'#050506');cx.beginPath();cx.arc(C,C,C,0,Math.PI*2);cx.fillStyle=g;cx.fill();
    /* hazard ring */
    cx.save();cx.beginPath();cx.arc(C,C,346,0,Math.PI*2);cx.arc(C,C,326,0,Math.PI*2,true);cx.clip();cx.translate(C,C);
    for(let i=0;i<72;i++){cx.rotate(Math.PI*2/72);cx.beginPath();cx.moveTo(326,-10);cx.lineTo(346,-2);cx.lineTo(346,14);cx.lineTo(326,6);cx.closePath();cx.fillStyle=i%2?'#f5c400':'#111';cx.fill()}cx.restore();
    cx.beginPath();cx.arc(C,C,346,0,Math.PI*2);cx.strokeStyle='rgba(0,0,0,.7)';cx.lineWidth=3;cx.stroke();
    /* rivets */
    for(let i=0;i<24;i++){const a=i/24*Math.PI*2,x=C+355*Math.cos(a),y=C+355*Math.sin(a);const rg=cx.createRadialGradient(x-1.5,y-1.5,0,x,y,4.5);rg.addColorStop(0,'#fff');rg.addColorStop(.4,'#9aa0ab');rg.addColorStop(1,'#2a2d34');cx.beginPath();cx.arc(x,y,4,0,Math.PI*2);cx.fillStyle=rg;cx.fill()}
    /* segments */
    for(let i=0;i<n;i++){const a0=ang+i*seg-Math.PI/2,a1=a0+seg;cx.beginPath();cx.moveTo(C,C);cx.arc(C,C,322,a0,a1);cx.closePath();
      const sg=cx.createRadialGradient(C,C,40,C,C,322);if(i%2){sg.addColorStop(0,'#1a0204');sg.addColorStop(1,'#8f0d1d')}else{sg.addColorStop(0,'#050102');sg.addColorStop(1,'#2a0408')}cx.fillStyle=sg;cx.fill();
      cx.strokeStyle='rgba(255,60,80,.55)';cx.lineWidth=2.5;cx.stroke();
      const mid=a0+seg/2,norm=((mid%(Math.PI*2))+Math.PI*2)%(Math.PI*2),flip=norm>Math.PI/2&&norm<Math.PI*1.5;
      cx.save();cx.translate(C,C);cx.rotate(mid);if(flip)cx.rotate(Math.PI);cx.textBaseline='middle';
      cx.font='42px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';cx.textAlign='center';cx.fillText(items[i].e,flip?-286:286,0);
      cx.fillStyle='#f6e7dc';cx.shadowColor='rgba(0,0,0,.85)';cx.shadowBlur=6;let fs=24;cx.font=`800 ${fs}px Inter,system-ui,sans-serif`;const s=items[i].sh,maxW=158;
      while(cx.measureText(s).width>maxW&&fs>15){fs--;cx.font=`800 ${fs}px Inter,system-ui,sans-serif`}
      let s2=s;while(cx.measureText(s2).width>maxW&&s2.length>3)s2=s2.slice(0,-2)+'…';
      cx.textAlign=flip?'left':'right';cx.fillText(s2,flip?-252:252,2);cx.restore()}
    /* inner glow ring + hub */
    cx.beginPath();cx.arc(C,C,322,0,Math.PI*2);cx.strokeStyle='rgba(255,30,50,.8)';cx.lineWidth=3;cx.shadowColor='rgba(255,30,50,.9)';cx.shadowBlur=18;cx.stroke();cx.shadowBlur=0;
    g=cx.createRadialGradient(C-18,C-22,6,C,C,78);g.addColorStop(0,'#6b6f7a');g.addColorStop(.6,'#1f2127');g.addColorStop(1,'#08080a');cx.beginPath();cx.arc(C,C,76,0,Math.PI*2);cx.fillStyle=g;cx.fill();
    cx.beginPath();cx.arc(C,C,76,0,Math.PI*2);cx.strokeStyle='#ff2d45';cx.lineWidth=4;cx.shadowColor='#ff2d45';cx.shadowBlur=20;cx.stroke();cx.shadowBlur=0;
    cx.font='70px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('💀',C,C+4)}
  pick8();draw();
  o.querySelector('.pn-tiers').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||busy)return;if(SY){if(SY.ctrl&&SY.onTier&&!o._spun){try{localStorage.setItem('kk_pentier',b.dataset.t)}catch(x){}SY.onTier(b.dataset.t,KK.penPick(b.dataset.t))}return}tier=b.dataset.t;try{localStorage.setItem('kk_pentier',tier)}catch(x){}o.querySelectorAll('.pn-tiers button').forEach(x=>x.classList.toggle('on',x===b));pick8();resEl.innerHTML='';btn.textContent=t('spinPen');btn.onclick=()=>spin();draw();tone(tier==='b'?110:tier==='f'?160:300,.25,.1,'sawtooth')};
  const close=()=>o.remove();o.querySelector('.pk-x').onclick=close;
  function spin(forced){if(busy)return;busy=true;o._spun=1;btn.disabled=true;resEl.innerHTML='';const n=items.length,seg=Math.PI*2/n,target=forced!=null?forced%n:Math.floor(Math.random()*n);
    /* segment i centre sits under the pointer (top) when ang = -(i+.5)*seg (mod 2π) */
    const jit=(Math.random()-.5)*seg*.6;let end=-(target+.5)*seg+jit;while(end<ang+Math.PI*2*(reduce()?1:7))end+=Math.PI*2;
    const a0=ang,d=reduce()?1000:5600,t0=performance.now();let last=-1,beat=0;noise(.4,.35,600);tone(80,.6,.15,'sine',0,40);vib(30);
    const idx=a=>{const r=((-a)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);return Math.floor(r/seg)%n};
    const step=now=>{if(!o.isConnected)return;const p=Math.min(1,(now-t0)/d);ang=a0+(end-a0)*easeOut(p);draw();const i=idx(ang);
      if(i!==last){last=i;tone(140+(1-p)*120,.05,.09,'square');noise(.03,.15,3000);ptr.classList.remove('kick');void ptr.offsetWidth;ptr.classList.add('kick');if(p>.5)vib(10)}
      if(p>.72&&now-beat>620){beat=now;tone(58,.18,.35,'sine',0,40);tone(52,.16,.3,'sine',.16,36)}
      if(p<1)requestAnimationFrame(step);else{busy=false;ang=((ang%(Math.PI*2))+Math.PI*2)%(Math.PI*2);const it=items[target];window.__kpWheel={t:target,a:ang,n,i:idx(ang)};
        tone(70,.9,.4,'sawtooth',0,30);noise(.9,.5,500);vib([80,40,160]);
        const fl=document.createElement('div');fl.className='pn-flash';document.body.appendChild(fl);setTimeout(()=>fl.remove(),800);
        o.querySelector('.pk-in').classList.remove('pk-shake');void o.offsetWidth;o.querySelector('.pk-in').classList.add('pk-shake');
        try{KK.nightLog&&KK.nightLog('pen',{who:opt.who||'',e:it.e,sh:it.sh,tier})}catch(x){}resEl.innerHTML=`<div class="pn-card"><span class="pn-stamp">${esc(t('pen'))}</span><div class="e">${esc(it.e)}</div><b>${esc(it.sh)}</b><p>${esc(it.lo)}</p></div>`;KK.attachTimer(resEl.querySelector('.pn-card'),it.lo);
        if(SY){if(SY.ctrl){btn.disabled=false;btn.textContent=t('done');btn.onclick=()=>{SY.onDone&&SY.onDone()}}else btn.style.display='none';KK.flag&&KK.flag('wheel');return}
        btn.disabled=false;btn.textContent=t('done');btn.onclick=close;
        let ag=o.querySelector('.pk-again');if(!ag){ag=document.createElement('button');ag.className='pk-btn sec pk-again';ag.textContent=t('again');btn.after(ag);ag.onclick=()=>{pick8();draw();btn.textContent=t('spinPen');btn.onclick=spin;spin()}}
        KK.flag&&KK.flag('wheel')}};
    requestAnimationFrame(step)}
  if(SY){o.classList.add('pn-sync');if(!SY.ctrl){btn.style.display='none';o.querySelectorAll('.pn-tiers button').forEach(b=>b.disabled=true)}else btn.onclick=()=>{if(!busy&&!o._spun&&SY.onSpin)SY.onSpin(Math.floor(Math.random()*items.length))};
    let lastSid=null;o.sync=s=>{if(s.tier!==tier||JSON.stringify(s.idxs)!==JSON.stringify(SY.idxs)){if(!busy&&!o._spun){tier=s.tier;SY.idxs=s.idxs;o.querySelectorAll('.pn-tiers button').forEach(x=>x.classList.toggle('on',x.dataset.t===tier));pick8();draw();tone(tier==='b'?110:tier==='f'?160:300,.25,.1,'sawtooth')}}
      if(s.target!=null&&s.sid!==lastSid&&!o._spun){lastSid=s.sid;spin(s.target)}};if(SY.target!=null)o.sync(SY)}
  else btn.onclick=()=>spin();
  return o};
/* choose a loser first (roulette), then spin the penalty */
KK.penaltyFor=async losers=>{losers=(losers||[]).filter(Boolean);let who=losers.length===1?losers[0]:null;
  if(losers.length>1)who=await KK.pick(losers,{mode:'roulette',title:t('loser'),pen:true});KK.penalty({who})};
})();
