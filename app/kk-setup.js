/* Känks: simple Apple-style game setup (rows that open sheets) + "leave game?" dialog */
(()=>{
let END=null;
const L=KK.lang();
const T={de:{goal:'Ziel',how:'Anleitung',players:'Spieler',teams:'Teams',cats:'Kategorien',on:'An',off:'Aus',sel:'{n} ausgewählt',done:'Fertig',back:'Zurück',leaveT:'Spiel verlassen?',leaveB:'Euer Spielstand geht verloren, wenn ihr jetzt rausgeht.',stay:'Weiterspielen',leave:'Verlassen',opt:'Einstellungen',howS:'So geht’s',online:'Online',more:'Mehr Einstellungen',less:'Weniger anzeigen',edit:'Bearbeiten',add:'Neu',need:'Noch {n} nötig',own:'Eigene Fragen',endL:'Beenden',endT:'Spiel beenden?',endB:'Ihr seht dann gleich, wer gewonnen hat.'},
  tr:{goal:'Hedef',how:'Nasıl oynanır',players:'Oyuncular',teams:'Takımlar',cats:'Kategoriler',on:'Açık',off:'Kapalı',sel:'{n} seçili',done:'Tamam',back:'Geri',leaveT:'Oyundan çık?',leaveB:'Şimdi çıkarsanız oyun durumu kaybolur.',stay:'Oynamaya devam',leave:'Çık',opt:'Ayarlar',howS:'Nasıl oynanır',online:'Online',more:'Diğer ayarlar',less:'Daha az göster',edit:'Düzenle',add:'Ekle',need:'{n} kişi daha gerekli',own:'Kendi soruların',endL:'Bitir',endT:'Oyun bitsin mi?',endB:'Hemen kimin kazandığını görürsünüz.'},
  en:{goal:'Goal',how:'How to play',players:'Players',teams:'Teams',cats:'Categories',on:'On',off:'Off',sel:'{n} selected',done:'Done',back:'Back',leaveT:'Leave the game?',leaveB:'Your game progress will be lost if you leave now.',stay:'Keep playing',leave:'Leave',opt:'Settings',howS:'How to play',online:'Online',more:'More settings',less:'Show less',edit:'Edit',add:'Add',need:'{n} more needed',own:'Your own questions',endL:'End',endT:'End the game?',endB:'You’ll see right away who won.'}}[L]||{};

/* 5.5: one calm start screen for every game: figure, players, the one or two settings that matter, start button always at the thumb */
const GID=(Object.entries(KK.GAMES||{}).find(([,f])=>f===location.pathname.split('/').pop())||[])[0]||'';
const ONLINE=['slf','tod','chain','imp','rather','lie','wave','pan','never','bomb','guess','emoji','hot','draw','wolf','take'];
const MIN={rev:2,take:3,imp:3,lie:3,rather:3,tabu:4,wave:4,wolf:4};
/* settings that stay visible; everything else waits behind "more settings" */
const PIN={rev:['roundsT'],take:['moodT','roundsT'],who:['catsT'],imp:['impN','diffT','catsT'],tod:['moodT'],bomb:['livesT'],tabu:['teamsT','diffT'],never:['moodT'],rather:['moodT'],bolt:['goalT'],chain:['livesT'],hot:['moodT','timeT'],lie:['modeT'],emoji:['diffT','catsT'],slf:['catsT'],draw:['diffT','timeT'],wolf:['timeT','wolvesT'],five:['diffT','roundsT']};
const PAL=['#ff2d8f','#22d3ff','#c6ff3d','#ffb020','#8a7dff','#ff6b3d','#2ee6a6','#ff4d6d','#4da3ff','#f5d90a','#b45cff','#ff8fab','#00e0c6','#ffa94d','#7cf29a','#e879f9'];
const colOf=n=>{let h=0;for(const c of String(n))h=(h*31+c.codePointAt(0))>>>0;return PAL[h%PAL.length]};
/* Apple Settings look for every game setup (Känks 5) */
const TCOL=['#0a84ff','#ff9f0a','#30d158','#bf5af2','#ff375f','#5e5ce6','#64d2ff','#ff453a','#ffd60a','#32ade6'];
const APPLE=`
body:has(#setup:not(.hide)){background:#000}
body:has(#setup:not(.hide)) .bg{opacity:.45}
#setup .big{padding:4px 2px 0}
#setup .big h1{font:800 34px/1.1 var(--sf)!important;letter-spacing:-.022em}
#setup .big p{margin:6px 0 0;color:rgba(255,255,255,.92)!important;font:400 17px/1.4 var(--sf)!important}
.ks-list{margin:24px 0 10px;border-radius:26px;background:var(--s1,#1c1c1e)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}
.ks-row{min-height:52px;padding:0 14px 0 16px;gap:14px;font:400 17px var(--sf)!important}
.ks-row+.ks-row::before{left:62px;height:.5px;background:rgba(84,84,88,.65)}
.ks-row .e{width:32px;height:32px;border-radius:8px;display:grid;place-items:center;font-size:18px;background:linear-gradient(180deg,color-mix(in srgb,var(--tc) 80%,#fff),var(--tc));box-shadow:inset 0 0 0 .5px rgba(255,255,255,.2)}
.ks-row .v{font:400 17px var(--sf);color:rgba(235,235,245,.6);max-width:44%}
.ks-row .c{width:13px;height:13px;color:rgba(235,235,245,.3)}
.ks-row.prs{background:rgba(255,255,255,.06)}
#setup .dock .pri{min-height:56px;font:600 18px var(--sf)!important;border:0}
.ks-ov{background:rgba(0,0,0,.45);-webkit-backdrop-filter:none;backdrop-filter:none}
.ks-sh{background:var(--sheet,#1c1c1e)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-radius:38px 38px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.45)!important}
.ks-hd{background:linear-gradient(180deg,var(--sheet,#1c1c1e) 80%,transparent)!important}
.ks-hd h2{font:700 28px/1.15 var(--sf)!important;letter-spacing:-.01em}
.ks-bk{background:rgba(120,120,128,.24)!important}
.ks-done{font:600 17px var(--sf)!important}
.ks-sh .box,.ks-sh .glass.box{background:var(--s2,#2c2c2e)!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-radius:24px}
.ks-sh .box::before{display:none!important}
.ks-sh .gt{margin:22px 16px 8px;font:400 13px var(--sf)!important;letter-spacing:.01em;text-transform:uppercase;color:rgba(235,235,245,.6)}
.ks-sh .li{font:400 17px var(--sf)}.ks-sh .li .lab{font-weight:400}
.ks-sh .li+.li::before{left:16px;right:0;border-top:.5px solid rgba(84,84,88,.65)}
.ks-sh .sub{font:400 15px/1.4 var(--sf);color:rgba(235,235,245,.6)}
.ks-sh .seg{background:rgba(118,118,128,.24);border-radius:10px;padding:2px;gap:0}
.ks-sh .seg button{min-height:34px;border-radius:8px;font:500 14px var(--sf);color:#fff}
.ks-sh .seg button.on{background:#636366;box-shadow:0 3px 8px rgba(0,0,0,.12),0 3px 1px rgba(0,0,0,.04)}
.ks-sh .chip{background:#3a3a3c;font:500 16px var(--sf)}
.ks-sh .add input{background:#3a3a3c!important;border:0!important;box-shadow:none!important;font:400 17px var(--sf)}
.ks-sh input.sw{width:51px;height:31px;background:rgba(120,120,128,.32)}
.ks-sh input.sw::after{width:27px;height:27px;top:2px;left:2px;border-radius:50%}
.ks-sh input.sw:checked{background:#30d158}
.ks-sh input.sw:checked::after{transform:translateX(20px)}
.ks-card{background:rgba(44,44,46,.92)!important}
#setup.ks5:not(.hide){animation:none!important;display:flex;flex-direction:column;min-height:calc(var(--H,100svh) - env(safe-area-inset-top) - 56px)}
#setup.ks5::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(120% 60% at 50% 0%,color-mix(in srgb,var(--acc) 92%,#fff) 0%,transparent 60%),linear-gradient(180deg,var(--setTop) 0%,color-mix(in srgb,var(--acc) 62%,#000) 45%,color-mix(in srgb,var(--acc) 34%,#000) 100%)}
:root{--setTop:color-mix(in srgb,var(--acc) 86%,#000)}
/* 6.9.2: on the full-colour background the panels become dark tinted glass instead of grey boxes */
#setup.ks5 .ks-pl,#setup.ks5 .ks-list{background:rgba(0,0,0,.26)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.16)}
#setup.ks5 .ks-list *{border-color:rgba(255,255,255,.12)!important}
#setup.ks5 .ks-pills button{background:rgba(0,0,0,.22)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.18)}
#setup.ks5 .ed{color:#fff!important}
#setup.ks5 .dock{background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--acc) 34%,#000) 42%)!important}
#setup.ks5 #go{background:var(--y,#ffd84d)!important;color:#140a00!important;font-weight:800!important;filter:none!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 30px color-mix(in srgb,var(--y,#ffd84d) 50%,transparent)!important}
#setup.ks5 #go.hide{display:none!important}
#setup.ks5 #go::before{background:#140a00!important}
body:has(#setup.ks5:not(.hide)) .hdr .ib.glass{background:rgba(0,0,0,.2)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.22)!important;color:#fff}
#setup.ks5 .big{padding:0;display:grid;justify-items:center;text-align:center}
#setup.ks5 #hm{width:132px!important;height:132px!important;margin:-14px auto 8px!important;display:grid;place-items:center}
#setup.ks5 #hm>*{width:100%!important;height:100%!important;max-width:none!important;margin:0!important}
#setup.ks5 .big h1{position:relative;z-index:1;font-size:32px!important;text-wrap:balance}
#setup.ks5 .big p{max-width:320px;margin:6px auto 0;text-wrap:balance}
.ks-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:14px}
.ks-pills>*{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 13px;border:0;border-radius:999px;color:#fff;text-decoration:none;background:rgba(120,120,128,.28);font:600 15px var(--sf)}
.ks-pills>*:active{transform:scale(.96)}
@media (max-width:345px){.ks-pills{gap:6px;flex-wrap:nowrap!important}.ks-pills>*{flex:0 1 auto;min-width:0;padding:0 9px!important;gap:5px;font-size:13px!important}.ks-pills svg{width:14px;height:14px}}
@media (max-width:300px){.ks-pills svg{display:none}}
.ks-pills svg{width:17px;height:17px;flex:none}
.ks-pl{display:block;width:100%;margin:22px 0 0;padding:14px 12px 14px;border:0;border-radius:26px;background:var(--s1,#1c1c1e);color:#fff;cursor:pointer;min-height:0}
.ks-pl .h{display:flex;align-items:baseline;gap:8px;padding:0 6px;font:600 17px var(--sf)}
.ks-pl .h .n{color:rgba(235,235,245,.6);font-weight:400}
.ks-pl .h .n.low{color:#ff9f0a;font-weight:600;font-size:15px}
.ks-pl .h .ed{margin-left:auto;min-height:44px;margin-block:-12px;padding:0 2px;border:0;background:none;color:color-mix(in srgb,var(--acc) 70%,#fff);font:500 16px var(--sf)}
.ks-avs{display:grid;grid-template-columns:repeat(5,1fr);gap:12px 4px;margin-top:14px}
.ks-avs button{display:grid;justify-items:center;gap:6px;min-width:0;min-height:0;padding:0;border:0;border-radius:14px;background:none;color:#fff;font:500 13px/1.2 var(--sf)}
.ks-avs i{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;font:700 20px var(--sf);font-style:normal;color:#fff;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 78%,#fff),color-mix(in srgb,var(--c) 82%,#000));text-shadow:0 1px 3px rgba(0,0,0,.45);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.35)}
.ks-avs .add i,.ks-avs .rest i{background:rgba(120,120,128,.3);font-size:17px;text-shadow:none}
.ks-avs .add i svg{width:22px;height:22px}
.ks-avs .add span{color:rgba(235,235,245,.6)}
.ks-avs span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ks-list{margin:14px 0 10px}
.ks-more .e svg{width:20px;height:20px}
.ks-more .c{transform:rotate(90deg);transition:transform .25s}.ks-more.open .c{transform:rotate(-90deg)}
.ks-list:not(.all) .ks-x{display:none}
#setup.ks5 .dock{flex-direction:column;align-items:center;margin-top:auto;padding-top:22px!important;z-index:3}
#setup.ks5 .err{margin:0 0 10px;text-align:center;min-height:0;font:600 15px/1.35 var(--sf)}
#setup.ks5 .err:empty{display:none}
html.ko .ks-pl .ed,html.ko .ks-avs .add,html.ko #kkFav{display:none}
@media (max-width:360px){.ks-pills>*{padding:0 11px;font-size:14px}#setup.f1 .ks-pills{gap:5px}#setup.f1 .ks-pills>*{padding:0 9px!important;font-size:12.5px!important;gap:5px}#setup.f1 .ks-pills svg{width:14px;height:14px}}
@media (max-width:360px){#setup.ks5 .ks-row{gap:10px;padding:0 12px;font-size:15px}#setup.ks5 .ks-row .v{font-size:14.5px;max-width:52%}#setup.ks5 .ks-row+.ks-row::before{left:50px}}
/* 7.3: last steps for small phones and for opened settings */
#setup.f4{padding-top:0!important}#setup.f4 #hm{display:none!important}#setup.f4 .ks-avs{display:none}#setup.f4 .ks-pl{padding-bottom:8px}#setup.f6 .big>:not(.ks-pills,.p5){display:none}#setup.f6 .big .p5{margin-top:0}#setup.f6 .q7t{margin-top:4px;gap:6px}#setup.f6 .q7t .tr{min-height:40px!important;padding-block:2px!important}#setup.f6 .q7t .tr small{display:none}#setup.f6 .ks-row{min-height:32px!important;font-size:15px}#setup.f6 .dock{padding-block:4px!important}
/* 7.0: the start page of a game always fits on one screen – it tightens step by step on smaller phones */
#setup.f1 #hm{width:104px!important;height:104px!important;margin:-14px auto 4px!important}#setup.f1 .big h1{font-size:28px!important}#setup.f1 .big p{font-size:15px!important;margin-top:3px}
#setup.f1 .ks-pills{flex-wrap:nowrap;gap:6px;margin-top:10px}#setup.f1 .ks-pills>*{padding:0 11px;font-size:14px;white-space:nowrap}#setup.f1 .ks-pl{margin-top:12px;padding:10px 12px}#setup.f1 .ks-avs{margin-top:8px}#setup.f1 .ks-list{margin:10px 0 4px}#setup.f1 .dock{padding-top:10px!important}
#setup.f2 .big p{display:none}#setup.f2 #hm{width:84px!important;height:84px!important}#setup.f2 .ks-avs i{width:42px;height:42px;font-size:17px}#setup.f2 .ks-avs button{gap:3px;font-size:12px}#setup.f2 .ks-row{min-height:46px}
#setup.f3{padding-bottom:0!important}#setup.f3 #hm{width:60px!important;height:60px!important;margin:-22px auto 2px!important}#setup.f3 .big h1{font-size:24px!important}#setup.f3 .ks-pills{margin-top:6px}#setup.f3 .ks-pl{margin-top:8px;padding:8px 12px}#setup.f3 .ks-list{margin:8px 0 0}#setup.f3 .ks-row{min-height:44px}#setup.f3 .ks-row .e{width:28px;height:28px;font-size:16px}#setup.f3 .dock{padding-block:8px!important}#setup.f3 #go{min-height:50px!important}
#setup.f1 .b5 .l5{width:92px;height:92px}#setup.f1 .b5 .p5{margin-top:8px}#setup.f1 .q7t{margin-top:12px}
#setup.f2 .q7t{grid-template-columns:1fr 1fr}#setup.f2 .q7t .tcr{grid-column:1/-1;margin:0}#setup.f2 .q7t .tr{min-height:54px;gap:8px;padding:6px 10px 6px 8px}#setup.f2 .q7t .tr .a{width:36px;height:36px;font-size:19px}#setup.f2 .q7t .tr>svg{display:none}
#setup.f3 .b5 .l5{width:56px;height:56px}#setup.f3 .b5 h1{font-size:24px!important}
.ks-own,.ks-howg,.ks-body #kpCount{display:none!important}
.ks-body>.grp:first-child>.gt:first-child{display:none}
.ks-steps{list-style:none;margin:4px 0 0;padding:0;counter-reset:s;border-radius:24px;overflow:hidden;background:var(--s2,#2c2c2e)}
.ks-steps li{counter-increment:s;position:relative;display:flex;gap:14px;align-items:flex-start;padding:13px 16px;font:400 17px/1.35 var(--sf)}
.ks-steps li+li::before{content:"";position:absolute;left:56px;right:0;top:0;height:.5px;background:rgba(84,84,88,.65)}
.ks-steps li::after{content:counter(s);order:-1;flex:none;width:26px;height:26px;margin-top:-1px;border-radius:50%;display:grid;place-items:center;font:700 14px var(--sf);color:var(--accInk,#fff);background:var(--acc)}
.ks-steps span{flex:1;min-width:0}
`;

const t=(k,o)=>{let v=T[k]||k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
const EMO={namesT:'👀',pickT:'🍾',spiceT:'🌶️',livesT:'❤️',timeT:'⏱️',sndT:'🔊',impN:'🕵️',wolvesT:L==='tr'?'🧛':'🐺',r_seer:'🔮',r_guard:'🛡️',moodT:'🎭',hint:'💡',catsT:'🗂️',modeT:'🎭',roundsT:'🔁',goalT:'🏁',fuseT:'💣',tiltT:'📱',invT:'🔄',diffT:'🎚️',ty_cat:'🗂️',ty_start:'🔤',ty_sit:'🎬',teamsT:'👥',taskT:'🧩',callT:'↔️',skinT:'🎨',ty_syl:'🔡',gamesT:'🎲',playersT:'👥',howT:'📖',setT:'⚙️',optT:'⚙️'};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`.ks-list{margin:22px 0 10px;border-radius:26px;overflow:hidden;background:rgba(255,255,255,.055);-webkit-backdrop-filter:blur(16px) saturate(200%) brightness(1.1);backdrop-filter:blur(16px) saturate(200%) brightness(1.1);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.3),inset 1.2px 1.2px .8px -.6px rgba(255,255,255,.7),inset -1px -1px .8px -.6px rgba(255,255,255,.3),0 10px 30px rgba(0,0,0,.25)}
.ks-row{display:flex;align-items:center;gap:14px;width:100%;min-height:62px;padding:0 16px 0 18px;background:none;border:0;color:#fff;text-align:start;font:600 17px Inter,system-ui,sans-serif;position:relative;cursor:pointer}
.ks-row+.ks-row::before{content:"";position:absolute;left:62px;right:0;top:0;height:.5px;background:rgba(255,255,255,.16)}
.ks-row .e{width:30px;flex:none;font-size:25px;line-height:1;text-align:center}
.ks-row .l{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ks-row .v{color:rgba(235,235,245,.55);font-weight:500;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46%}
.ks-row .c{color:rgba(235,235,245,.4);flex:none}
.ks-row.prs{background:rgba(255,255,255,.07)}
.ks-row .sw{flex:none}
.ks-row.hide{display:none}
.ks-gone{display:none!important}.ks-body .ks-lab{display:none}
#setup .dock{position:sticky;bottom:0;display:flex;justify-content:center;padding:18px 0 calc(env(safe-area-inset-bottom) + 18px)}
#setup .dock .pri{width:auto;min-width:220px;padding:0 38px}
.ks-ov{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:ksF .25s}
.ks-ov.hide{display:none}@keyframes ksF{from{opacity:0}}@keyframes ksU{from{transform:translateY(100%)}}
.ks-sh{width:100%;max-width:560px;max-height:88svh;overflow-y:auto;border-radius:34px 34px 0 0;padding:16px 18px calc(env(safe-area-inset-bottom) + 22px);background:rgba(28,20,42,.72);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);box-shadow:inset 0 .6px 0 rgba(255,255,255,.35),0 -10px 40px rgba(0,0,0,.4);animation:ksU .35s cubic-bezier(.2,.8,.2,1);touch-action:pan-y;color:#fff}
.ks-hd{position:sticky;top:-16px;z-index:5;display:flex;align-items:center;gap:12px;margin:-16px -18px 10px;padding:16px 18px 10px;background:linear-gradient(180deg,rgba(28,20,42,.95) 70%,rgba(28,20,42,0))}
.ks-hd h2{margin:0;font:800 24px/1.15 Unbounded,"Arial Black",sans-serif}
.ks-bk{flex:none;width:40px;height:40px;min-height:40px;padding:0;border-radius:50%;display:grid;place-items:center;color:#fff;border:0;background:rgba(255,255,255,.06);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.32),inset 1.2px 1.2px .8px -.6px rgba(255,255,255,.75),0 6px 18px rgba(0,0,0,.3)}
.ks-body>.grp{margin-top:0}.ks-body .li{border:0}
.ks-done{display:block;margin:18px auto 0;min-height:52px;min-width:180px;padding:0 30px;border-radius:999px;border:0;font:800 16px Inter,system-ui,sans-serif;color:#000;background:#fff}
.ks-dlg{position:fixed;inset:0;z-index:9500;display:grid;place-items:center;padding:24px;background:rgba(0,0,0,.38);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:ksF .2s}
.ks-card{width:100%;max-width:400px;border-radius:34px;padding:24px 22px 20px;color:#fff;background:rgba(255,255,255,.1);-webkit-backdrop-filter:blur(28px) saturate(200%) brightness(1.05);backdrop-filter:blur(28px) saturate(200%) brightness(1.05);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.35),inset 1.4px 1.4px 1px -.6px rgba(255,255,255,.7),inset -1px -1px 1px -.6px rgba(255,255,255,.3),0 24px 60px rgba(0,0,0,.45);animation:ksP .32s cubic-bezier(.2,.9,.3,1.2)}
@keyframes ksP{from{opacity:0;transform:scale(.88)}}
.ks-card h3{margin:0 0 8px;font:800 22px/1.2 Inter,system-ui,sans-serif}.ks-card p{margin:0 0 20px;color:rgba(235,235,245,.75);font-size:16px;line-height:1.4}
.ks-card .b{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ks-card .b button{min-height:54px;border-radius:999px;border:0;font:800 16px Inter,system-ui,sans-serif;color:#fff;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.3)}
.ks-card .b .stay{background:color-mix(in srgb,var(--acc,#8f6bff) 70%,rgba(255,255,255,.15))}.ks-card .b .go{color:#ff8a9a;background:rgba(255,45,85,.18)}.ks-card .b .go.calm{color:#fff;background:rgba(255,255,255,.14)}.ks-sh .seg.mood{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;padding:0;background:none}.ks-sh .seg.mood button{min-height:56px;border-radius:16px;font-size:16px;background:rgba(118,118,128,.24)}.ks-sh .seg.mood button.on{background:color-mix(in srgb,var(--acc) 55%,#3a3a3c);box-shadow:inset 0 0 0 2px var(--acc)}.ks-sh .seg.mood button.hide{display:none}@media (max-width:360px){.ks-card .b button{font-size:14px;padding:0 6px}}.ks-card .b .stay{color:var(--accInk,#fff)}`;
function swipe(sh,close){let y0=null,dy=0,drag=false,t0=0,x0=0;
  sh.addEventListener('touchstart',e=>{if(sh.scrollTop>2||e.target.closest('input,textarea')){y0=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;drag=false;t0=Date.now()},{passive:true});
  sh.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);if(!drag){if(d>8&&dx<d)drag=true;else{if(d<-4||dx>12)y0=null;return}}dy=Math.max(0,d);if(e.cancelable)e.preventDefault();sh.style.transition='none';sh.style.transform='translateY('+dy+'px)'},{passive:false});
  const end=()=>{if(!drag){y0=null;return}const v=dy/Math.max(1,Date.now()-t0);y0=null;drag=false;if(dy>110||(dy>45&&v>.55))close();else{sh.style.transition='transform .25s';sh.style.transform=''}};
  sh.addEventListener('touchend',end);sh.addEventListener('touchcancel',end)}
function sheet(title,nodes){const ov=document.createElement('div');ov.className='ks-ov hide';ov.innerHTML=`<div class="ks-sh"><div class="ks-hd"><button class="ks-bk" type="button" aria-label="${esc(t('back'))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${esc(title)}</h2></div><div class="ks-body"></div><button class="ks-done" type="button">${esc(t('done'))}</button></div>`;
  document.body.appendChild(ov);const body=ov.querySelector('.ks-body'),sh=ov.querySelector('.ks-sh');nodes.forEach(n=>body.appendChild(n));
  const close=()=>{sh.style.transition='transform .22s';sh.style.transform='translateY(105%)';setTimeout(()=>{ov.classList.add('hide');sh.style.transition='';sh.style.transform='';refresh()},210)};
  ov.querySelector('.ks-bk').onclick=close;ov.querySelector('.ks-done').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close()});swipe(sh,close);
  return {close,open:()=>{ov.classList.remove('hide');try{KK.vib()&&navigator.vibrate&&navigator.vibrate(8)}catch(e){}},ov}}
const rows=[];let list=null,plBox=null,plSheet=null;
const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const plN=c=>{if(c.dataset.n)return c.dataset.n;const x=[...c.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());return (x?x.textContent:'').trim()};
const minP=()=>{if(GID==='wave'&&document.querySelector('.tcr button.on[data-c="0"]'))return 3;if(GID==='tabu'&&document.querySelector('[data-k=tc] button.on[data-v="0"]'))return 2;return /party\.html/.test(location.pathname)?3:(GID==='rather'&&document.querySelector('[data-k=mode] button.on[data-v=c]')?2:MIN[GID])||2};
function head(S,at,how,pl){const ps=document.createElement('div');ps.className='ks-pills';
  if(how){const s=sheet(t('howS'),[how]),src=how.querySelector('[data-i="howB"]'),ol=document.createElement('ol');ol.className='ks-steps';how.classList.add('ks-howg');how.after(ol);
    /* the rules as short numbered steps */
    const steps=()=>{const out=[];(src?src.textContent:'').replace(/([.!?…])\s+/g,'$1\n').split('\n').forEach(x=>{if(!x)return;const l=out.length-1;if(l>=0&&(out[l].length<16||/„[^“]*$|(^|[\s(])“[^”]*$/.test(out[l])||/(^|\s)\p{L}\.$/u.test(out[l])))out[l]+=' '+x;else out.push(x)});ol.innerHTML=out.map(x=>`<li><span>${esc(x)}</span></li>`).join('')};const b=document.createElement('button');b.type='button';b.className='ks-how';b.innerHTML=ic('<path d="M12 6.5C10 5 7 4.5 4 5v13.5c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V20"/>')+esc(t('howS'));b.onclick=()=>{steps();s.open()};ps.appendChild(b)}
  if(!window.KS_HEAD&&ONLINE.includes(GID)&&GID!=='slf'&&!(window.KO&&KO.code)){const a=document.createElement('a');a.href='lobby.html?g='+GID;a.innerHTML=ic('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M3 8v8M21 8v8"/>')+esc(t('online'));ps.appendChild(a)}
  if(KK.tryBtn)KK.tryBtn(ps);
  {const p5=at.querySelector&&at.querySelector('.p5');if(p5)p5.prepend(...ps.children);else if(at===list)list.before(ps);else at.appendChild(ps)}
  if(pl){plSheet=sheet(t('players'),[pl]);plBox=document.createElement('div');plBox.className='ks-pl';list.before(plBox);
    plBox.onclick=e=>{const add=e.target.closest('.add');if(document.documentElement.classList.contains('ko'))return;plSheet.open();if(add){const i=document.getElementById('pName');if(i)i.focus()}}}
  const er=document.getElementById('err'),dk=S.querySelector('.dock');if(er&&dk)dk.prepend(er);
  /* messages must be visible while the players window is open */
  if(er)new MutationObserver(()=>{const m=er.textContent.trim();if(m&&plSheet&&!plSheet.ov.classList.contains('hide'))KK.toast(m)}).observe(er,{childList:true,characterData:true,subtree:true});
  const af=document.getElementById('addF');if(af)af.addEventListener('submit',e=>{const i=document.getElementById('pName'),n=document.querySelectorAll('#pList .chip').length,k=i?i.value.split(',').filter(x=>x.trim()).length:0;if(k&&n+k>16){setTimeout(()=>KK.toast({de:'Maximal 16 Spieler',tr:'En fazla 16 oyuncu',en:'16 players at most'}[L]),60)}},true);
  /* not enough players: go straight to the place where you add them */
  const go=document.getElementById('go');if(go)go.addEventListener('click',()=>setTimeout(()=>{if(KK.openTeams&&!document.documentElement.classList.contains('ko')){if(er&&er.textContent&&er.dataset.pl&&!S.classList.contains('hide'))KK.openTeams();return}if(plSheet&&er&&er.textContent&&!S.classList.contains('hide')&&!document.documentElement.classList.contains('ko')&&document.querySelectorAll('#pList .chip').length<minP())plSheet.open()},60))}
let plKey='';
function paintPl(){if(!plBox)return;const g=document.getElementById('plG');plBox.classList.toggle('hide',!!(g&&g.classList.contains('hide')));const ns=[...document.querySelectorAll('#pList .chip')].map(plN).filter(Boolean),ko=document.documentElement.classList.contains('ko'),miss=Math.max(0,minP()-ns.length),k=ns.join('|')+miss+ko;if(k===plKey)return;plKey=k;
  const max=ko?10:9,cut=ns.length>max?max-1:ns.length;
  plBox.innerHTML=`<div class="h"><span>${esc(t('players'))}</span>${miss?`<span class="n low">${esc(t('need',{n:miss}))}</span>`:`<span class="n">${ns.length}</span>`}${ns.length?`<button class="ed" type="button">${esc(t('edit'))}</button>`:''}</div><div class="ks-avs">${ns.slice(0,cut).map(n=>`<button type="button" style="--c:${colOf(n)}"><i>${KK.face(n)}</i><span>${esc(n)}</span></button>`).join('')}${cut<ns.length?`<button type="button" class="rest"><i>+${ns.length-cut}</i><span>&nbsp;</span></button>`:''}<button type="button" class="add"><i>${ic('<path d="M12 5v14M5 12h14"/>')}</i><span>${esc(t('add'))}</span></button></div>`}
/* keep one or two settings in view, fold the rest away */
function fold(){const pin=(PIN[GID]||[]).concat('own');if(!PIN[GID])return;const rest=rows.filter(r=>!pin.includes(r.key));if(rest.length<2)return;
  rows.filter(r=>pin.includes(r.key)).reverse().forEach(r=>list.prepend(r.el));rest.forEach(r=>{r.el.classList.add('ks-x');list.appendChild(r.el)});
  [...list.children].forEach((e,i)=>{const x=e.querySelector('.e');if(x)x.style.setProperty('--tc',TCOL[i%TCOL.length])});
  const b=document.createElement('button');b.type='button';b.className='ks-row ks-more';b.setAttribute('aria-expanded','false');b.innerHTML=`<span class="e" style="--tc:#636366">${ic('<path d="M4 8h9M19 8h1M4 16h1M11 16h9"/><circle cx="16" cy="8" r="2.5"/><circle cx="8" cy="16" r="2.5"/>')}</span><span class="l"></span><svg class="c" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>`;
  const set=o=>{list.classList.toggle('all',o);b.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.querySelector('.l').textContent=t(o?'less':'more')};
  b.onclick=()=>set(!list.classList.contains('all'));set(false);list.appendChild(b)}
function keyOf(el){if(!el)return '';if(el.dataset&&el.dataset.i)return el.dataset.i;const d=el.querySelector('[data-i]');return d?d.dataset.i:''}
function value(r){if(r.src&&r.src.dataset&&r.src.dataset.val!=null)return r.src.dataset.val;if(r.kind==='players'){const n=document.querySelectorAll('#pList .chip, #pList > *').length;return String(n)}
  if(r.kind==='how')return '';
  const sc=r.src;let on=sc.querySelector('.seg button.on, .seg .on');if(on&&on.matches('[data-adult]')&&KK.under18())on=sc.querySelector('.seg [data-v=a],.seg [data-v=frech]')||on;if(on)return on.textContent.trim();
  const pills=sc.querySelectorAll('.pills [aria-pressed], .pills button');if(pills.length){const n=[...pills].filter(p=>p.getAttribute('aria-pressed')==='true'||p.classList.contains('on')).length;return t('sel',{n})}
  const sws=sc.querySelectorAll('input.sw');if(sws.length>1)return t('sel',{n:[...sws].filter(x=>x.checked).length});const tm=sc.querySelectorAll('.tm li, .team');if(tm.length)return '';return ''}
function refresh(){paintPl();rows.forEach(r=>{relabel(r);if(r.inline){r.el.classList.toggle('hide',!!r.src.closest('.hide:not(.ks-ov)'));return}if(r.act)return;const hid=r.src.classList.contains('hide')||r.src.closest('.hide:not(.ks-ov)');const h=!!hid&&r.kind!=='players'&&r.kind!=='how';if(r.el.classList.contains('hide')!==h)r.el.classList.toggle('hide',h);const v=r.el.querySelector('.v');if(v){const nv=value(r);if(v.textContent!==nv)v.textContent=nv}})}
/* "SPIELE WÄHLEN" → "Spiele wählen": lower case by the rules of the language (Turkish I/ı, İ/i), German nouns keep their capital */
const LOC=L==='tr'?'tr-TR':L==='en'?'en-GB':'de-AT';
const cap=s=>{s=String(s||'').trim().replace(/\s*\([^)]*\)$/,'');if(!s||s!==s.toLocaleUpperCase(LOC)||!/\p{Lu}/u.test(s))return s;const l=s.toLocaleLowerCase(LOC);const x=l.charAt(0).toLocaleUpperCase(LOC)+l.slice(1);return L==='de'?x.replace(/(eigene )(.)/i,(m,a,b)=>a+b.toUpperCase()):x};
/* names for the case that a game has not written its own text yet */
const FALL={catsT:t('cats'),teamsT:t('teams'),playersT:t('players'),goalT:t('goal'),howT:t('howS')};
/* the name always comes from the game itself and is read again on every change – online games get their texts late, and the language can change */
const name=r=>{let l=cap(String((r.lab?r.lab():r.label)||'').split(' · ')[0]);if(l.length>26&&r.emo==='🏁')l=t('goal');return l||FALL[r.key]||''};
const relabel=r=>{if(!r.lab)return;const n=name(r);if(n===r.label)return;r.label=n;const l=r.el.querySelector('.l');if(l)l.textContent=n;if(r.sheet)r.sheet.ov.querySelector('h2').textContent=n};
function addRow(r){r.label=name(r);const b=document.createElement(r.inline?'label':'button');b.className='ks-row';if(!r.inline)b.type='button';
  b.innerHTML=`<span class="e" style="--tc:${TCOL[rows.length%TCOL.length]}">${r.emo}</span><span class="l">${esc(r.label)}</span>${r.inline?'':'<span class="v"></span><svg class="c" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'}`;
  if(r.inline){b.appendChild(r.input);r.el=b}else if(r.act){r.el=b}else{const s=sheet(r.label,[r.src]);b.onclick=()=>s.open();r.el=b;r.sheet=s;
    /* a plain choice closes itself: tap, pick, done */
    if(r.kind==='li'&&r.src.querySelectorAll('.seg').length===1&&!r.src.querySelector('.seg[hidden],.seg.hide')&&!r.src.querySelector('.pills,input')){s.ov.querySelector('.ks-done').classList.add('hide');r.src.addEventListener('click',e=>{if(e.target.closest('.seg button')&&!e.target.closest('button').disabled)setTimeout(s.close,170)})}}
  b.dataset.k=r.key||'';if(r.act)b.onclick=r.act;list.appendChild(b);rows.push(r)}
function build(){const S=document.getElementById('setup');if(!S||S.dataset.ks||window.KS_OFF)return;const grps=[...S.querySelectorAll(':scope > .grp')];if(!grps.length||!document.getElementById('go'))return;S.dataset.ks='1';
  const st=document.createElement('style');st.textContent=css+APPLE;document.head.appendChild(st);
  list=document.createElement('div');list.className='ks-list';const big=S.querySelector('.big');(big||grps[0]).after?(big?big.after(list):grps[0].before(list)):0;
  const how=window.KS_HEAD?null:grps.find(g=>g.querySelector('[data-i="howT"]'));const pl=grps.find(g=>g.querySelector('#pList'));
  S.classList.add('ks5');head(S,big||list,how,pl);S.querySelectorAll('#q7t,.md7').forEach(x=>list.before(x));
  grps.forEach(g=>{if(g===how||g===pl)return;const gk=keyOf(g.querySelector(':scope > .gt'))||'';const lis=[...g.querySelectorAll('.li')].filter(li=>!li.closest('.teams'));
    const hasTeams=g.querySelector('.teams, #teams, .tm');const nSw=lis.filter(li=>li.querySelector('input.sw')&&!li.querySelector('.seg,.pills')).length;
    if(hasTeams||!lis.length||nSw>=3||g.dataset.one!=null){addRow({kind:'grp',key:gk,emo:g.dataset.one||EMO[gk]||(hasTeams?'👥':'⚙️'),lab:()=>(g.querySelector('.gt')||{}).textContent||'',src:g});return}
    lis.forEach(li=>{const lab=li.querySelector('.lab');const k=lab?keyOf(lab)||(lab.dataset&&lab.dataset.i)||'':gk;const sw=li.querySelector('input.sw,input[type=checkbox]');const seg=li.querySelector('.seg,.pills');
      const gt=g.querySelector('.gt'),txt=()=>{if(!lab)return gt?gt.textContent:'';const c=lab.cloneNode(true);c.querySelectorAll('.sub,small').forEach(x=>x.remove());return c.textContent.trim()||(gt&&gt.dataset.i!=='optT'?gt.textContent:'')};const lk=lab?keyOf(lab):k;
      if(sw&&!seg){const wrap=document.createElement('span');wrap.className='ks-sw';addRow({kind:'sw',key:lk,inline:true,emo:EMO[lk]||'⚙️',lab:txt,input:sw,src:li});li.classList.add('ks-gone');return}
      if(lab)lab.classList.add('ks-lab');addRow({kind:'li',key:lk||gk,emo:EMO[lk]||EMO[gk]||'⚙️',lab:txt,src:li})});
    if(![...g.querySelectorAll('.li')].some(li=>!li.classList.contains('ks-gone')&&li.closest('.grp')===g))g.classList.add('ks-gone')});
  const own=document.querySelector('.kp-row [data-k=own]');if(own){own.classList.add('ks-own');addRow({kind:'act',key:'own',emo:'✏️',label:t('own'),src:own,act:()=>own.click()})}
  fold();
  /* keep ".sub" hint rows of a group (e.g. wave solo hint) visible under the list */
  document.addEventListener('click',()=>setTimeout(refresh,30),true);document.addEventListener('change',()=>setTimeout(refresh,30),true);
  new MutationObserver(()=>refresh()).observe(S,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-pressed']});
  document.querySelectorAll('.ks-ov').forEach(o=>new MutationObserver(()=>refresh()).observe(o,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-pressed']}));
  /* tap feedback */
  list.addEventListener('touchstart',e=>{const r=e.target.closest('.ks-row');if(r){r.classList.add('prs');setTimeout(()=>r.classList.remove('prs'),180)}},{passive:true});
  refresh();}
/* ---------- 5.6: screens while playing – big card on top, buttons down at the thumb, "end game" out of the way ---------- */
/* a single second button gets the full width */
const one5=()=>document.querySelectorAll('.stage.s5 .acts').forEach(a=>{const g=[...a.querySelectorAll('button:not(.main):not(.end5)')];if(g.length===1)g[0].classList.add('one5')});
function playUi(){const ko=document.documentElement.classList.contains('ko'),hd=document.querySelector('.hdr .wrap');
  const sts=[...document.querySelectorAll('section.stage')].filter(s=>!['over','result','load'].includes(s.id)&&!s.querySelector('.s5x')&&!s.classList.contains('fx'));
  sts.forEach(s=>{const kids=[...s.children],act=kids.filter(k=>k.matches('.acts,.acts3,.btns,.lr,.row2,.picks')||k.matches('button.pri')).pop();if(!act)return;s.classList.add('s5');
    const card=kids.find(k=>k.matches('.qcard,.card3,.vault,.pcard'));if(card)card.classList.add('grow5');else{const f=kids.find(k=>!k.matches('.score'));if(f&&f!==act)f.classList.add('top5')}
    /* scores sit above the buttons, never below them */
    let x=act.nextElementSibling;while(x){const n=x.nextElementSibling;if(!x.matches('button,style,script'))act.before(x);x=n}
    const g=act.previousElementSibling;(g&&g.matches('.pgrid')?g:act).classList.add('low5')});
  if(ko||!hd){one5();return}
  const ends=[...document.querySelectorAll('.stage.s5 [data-i="end"],.stage.fx [data-i="end"],#play:not(.stage) [data-i="end"]')];if(!ends.length){one5();return}
  const st=b=>b.closest('section');ends.forEach(b=>b.classList.add('end5'));one5();
  /* 6.9.2: no extra "End" button in the header any more: the back button ends the game and shows who won */
  const cur=()=>ends.find(b=>!st(b).classList.contains('hide')&&!b.classList.contains('hide')&&!b.disabled);
  END=()=>{const b=cur();if(!b)return false;KK.confirmLeave(()=>{const c=cur();if(c){c.click();if(c.classList.contains('sure'))c.click()}},null,{t:t('endT'),b:t('endB'),go:t('endL')});return true}}
/* ---------- leave-game dialog ---------- */
let allow=false;
function inGame(){const S=document.getElementById('setup');if(!S)return false;const vis=e=>e&&!e.classList.contains('hide')&&getComputedStyle(e).display!=='none';
  if(vis(S))return false;if(['over','win','result'].some(id=>vis(document.getElementById(id))))return false;return true}
KK.confirmLeave=(onLeave,onStay,X)=>{X=X||{};const free=()=>KK.hold&&KK.hold('dlg',false);KK.hold&&KK.hold('dlg',true);const stay=()=>{d.remove();free();if(onStay)onStay()};const d=document.createElement('div');d.className='ks-dlg';d.innerHTML=`<div class="ks-card" role="alertdialog" aria-modal="true"><h3>${esc(X.t||t('leaveT'))}</h3><p>${esc(X.b||t('leaveB'))}</p><div class="b"><button class="stay" type="button">${esc(X.no||t('stay'))}</button><button class="go${X.calm?' calm':''}" type="button">${esc(X.go||t('leave'))}</button></div></div>`;
  if(!document.getElementById('ksCss2')){const st=document.createElement('style');st.id='ksCss2';st.textContent=css;document.head.prepend(st)}
  document.body.appendChild(d);try{KK.vib()&&navigator.vibrate&&navigator.vibrate(15)}catch(e){}
  d.querySelector('.stay').onclick=stay;d.addEventListener('click',e=>{if(e.target===d)stay()});d.querySelector('.go').onclick=()=>{d.remove();onLeave();free()}};
KK.leaveNow=()=>{const b=document.getElementById('back')||document.getElementById('cBack');if(!b){KK.home();return}allow=true;try{b.click()}finally{allow=false}};
document.addEventListener('click',e=>{const b=e.target.closest('#back,#cBack');if(!b||allow||window.KS_OFF||GID==='pan')return;if(!inGame())return;e.preventDefault();e.stopImmediatePropagation();
  if(END&&END())return;
  KK.confirmLeave(()=>{allow=true;b.click();allow=false})},true);
KK.setupSheet=sheet;
/* 7.0: use the loosest step in which the whole start page fits on the screen */
/* measured by its content, not by the scroll height: during the entrance and in the installed iPhone app that was a few pixels too much and everything shrank */
const lock=on=>document.documentElement.classList.toggle('kknos',on);
function fit(){const S=document.getElementById('setup');if(!S||!S.classList.contains('ks5')||S.classList.contains('hide')){lock(false);return}const F=['f1','f2','f3','f4','f5','f6'],st=S.style,H=Math.max(innerHeight,parseFloat(document.documentElement.style.getPropertyValue('--H'))||0)+3;
  S.classList.remove(...F);st.setProperty('min-height','0','important');const top=S.getBoundingClientRect().top+scrollY;for(const f of F){if(top+S.offsetHeight<=H)break;S.classList.add(f)}
  /* it fits: the page itself must not move, not even by the few pixels of tolerance */
  lock(top+S.offsetHeight<=H);st.removeProperty('min-height')}
let fitR=0;const fitQ=()=>{if(!fitR)fitR=requestAnimationFrame(()=>{fitR=0;fit()})};
addEventListener('resize',fitQ);
/* 7.2: the page stays hidden (see <head>) until design and size are final, so nothing jumps when a game opens */
{const show=()=>document.documentElement.classList.add('rdy'),built=new Promise(r=>{const t0=Date.now(),w=setInterval(()=>{const S=document.getElementById('setup');if((S&&S.classList.contains('ks5')&&!S.querySelector('#q7g'))||Date.now()-t0>900){clearInterval(w);r(S)}},8)});
  Promise.all([built,KK.cssReady]).then(([S])=>{if(!S){show();return}fit();show();let was=S.classList.contains('hide');
  new MutationObserver(m=>{const h=S.classList.contains('hide');if(m.some(x=>x.type==='childList')||was!==h)fitQ();was=h}).observe(S,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  S.addEventListener('click',e=>{if(e.target.closest('.ks-more'))setTimeout(fitQ,0)})}).catch(show)}
/* whoever gets the phone is shown with a face */
function faces(){const M={who:['rWho','rArt'],imp:['passName',null]}[GID];if(!M)return;const n=document.getElementById(M[0]);let a=M[1]&&document.getElementById(M[1]);if(!n)return;if(!a){a=document.createElement('div');n.before(a)}a.style.cssText='width:96px;margin:14px auto 12px';
  const f=()=>{const v=n.id==='passName'&&window.KO&&KO.code?(KO.room?KO.name(KO.room,KO.uid):KO.me().name):n.textContent.trim();if(v&&a.dataset.n!==v){a.dataset.n=v;a.innerHTML=KK.face(v)}else if(v&&!a.querySelector('.face'))a.innerHTML=KK.face(v)};new MutationObserver(f).observe(n,{childList:true,characterData:true,subtree:true});if(M[1])new MutationObserver(f).observe(a,{childList:true});f()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{build();if(GID!=='pan'){playUi();faces()}},0));else setTimeout(()=>{build();if(GID!=='pan'){playUi();faces()}},0);
})();
