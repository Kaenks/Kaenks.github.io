/* Känks shared: version, global settings, shared players, stats, achievements, party mode */
window.KK={
  VERSION:'7.12.1',
  /* Känks social accounts – change here when the real handles exist */
  SOCIAL:{tiktok:'https://www.tiktok.com/@kaenks.app',instagram:'https://www.instagram.com/kaenks.app',tiktokH:'@kaenks.app',instagramH:'@kaenks.app'},
  profile(){try{return JSON.parse(localStorage.getItem('kk_profile')||'null')}catch(e){return null}},
  setProfile(p){/* the birthday can be set once and stays */const o=KK.profile();if(o&&o.birth&&p){p.birth=o.birth;p.age=KK.ageOf?KK.ageOf(o.birth):o.age}KK.set('kk_profile',JSON.stringify(p))},
  get(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,v)}catch(e){}},
  json(k,d){try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}},
  lang(){const l=KK.get('kk_lang','');return ['de','tr','en'].includes(l)?l:((navigator.language||'de').slice(0,2)==='tr'?'tr':(navigator.language||'de').slice(0,2)==='de'?'de':'en')},
  snd(){return KK.get('kk_sound','1')!=='0'},
  vib(){return KK.get('kk_vib','1')!=='0'},
  players(){try{const p=JSON.parse(localStorage.getItem('kk_players')||'null');return Array.isArray(p)?p.filter(x=>typeof x==='string'&&x.trim()).slice(0,16):null}catch(e){return null}},
  setPlayers(a){KK.set('kk_players',JSON.stringify((a||[]).slice(0,16)))},

  /* ---------- all games (id → page) ---------- */
  GAMES:{touch:'touch.html',rev:'rev.html',take:'take.html',draw:'draw.html',wolf:'wolf.html',five:'five.html',esc:'escape.html',hotel:'hotel.html',ward:'ward.html',dolls:'dolls.html',slf:'slf.html',hot:'hot.html',wave:'wave.html',bolt:'blitz.html',guess:'guess.html',emoji:'emoji.html',lie:'lie.html',chain:'chain.html',rather:'rather.html',never:'never.html',who:'who.html',bomb:'bomb.html',imp:'impostor.html',pan:'pantomime.html',tabu:'psst.html',tod:'tod.html'},

  /* ---------- custom words (used by Impostor & Wer bin ich?) ---------- */
  custom(){const a=KK.json('kk_custom',[]);return Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.trim()).slice(0,200):[]},
  setCustom(a){KK.set('kk_custom',JSON.stringify((a||[]).slice(0,200)))},

  /* ---------- stats ---------- */
  stats(){return Object.assign({total:0,games:{},players:{},days:[],maxP:0,parties:0},KK.json('kk_stats',{}))},
  _last:{},
  record(game,o){
    o=o||{};const now=Date.now();
    if(KK._last[game]&&now-KK._last[game]<4000)return;   // ignore re-renders of the same result
    KK._last[game]=now;KK._lastRec={game,players:(o.players||[]).slice(),winners:((o.winners||[]).length>=(o.players||[]).length&&(o.players||[]).length>1)?[]:(o.winners||[]).slice()};
    const s=KK.stats(),ps=(o.players||[]).filter(Boolean);let ws=(o.winners||[]).filter(Boolean);if(ps.length>1&&ws.length>=ps.length)ws=[]; /* everyone level = nobody wins */
    s.total++;s.games[game]=(s.games[game]||0)+1;s.maxP=Math.max(s.maxP||0,ps.length);
    const d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(!s.days.includes(day))s.days=s.days.concat(day).slice(-60);
    if(d.getHours()<5)s.night=1;
    ps.forEach(n=>{const p=s.players[n]||(s.players[n]={g:0,w:0});p.g++});
    ws.forEach(n=>{const p=s.players[n]||(s.players[n]={g:0,w:0});p.w++});
    KK.set('kk_stats',JSON.stringify(s));
    KK.partyStep(game,ps,ws);KK.dailyWeekly(game);
    KK.anQueue(game);
    try{KK.nightLog('g',{g:game,p:ps,w:ws});const me=(KK.profile()||{}).name;if(me&&ps.includes(me)){const wk=KK._week();let m=KK.json('kk_mywk',{});if(m.w!==wk)m={w:wk,g:0,win:0,gm:{}};m.g++;if(ws.includes(me))m.win++;m.gm[game]=(m.gm[game]||0)+1;KK.set('kk_mywk',JSON.stringify(m))}}catch(e){}
    KK.checkAch();
  },
  /* ---------- achievements ---------- */
  ACH:[
    ['first','🎉',s=>s.total>=1],['ten','🔟',s=>s.total>=10],['fifty','🔥',s=>s.total>=50],['hundred','💯',s=>s.total>=100],
    ['five','🎲',s=>Object.keys(s.games).length>=5],['all','🏆',s=>Object.keys(KK.GAMES).every(g=>s.games[g])],
    ['crowd','👥',s=>s.maxP>=8],['night','🦉',s=>!!s.night],['streak','📅',s=>KK._streak(s.days)>=3],
    ['champ','👑',s=>Object.values(s.players).some(p=>p.w>=10)],['party','🪩',s=>s.parties>=1],['custom','✍️',()=>KK.custom().length>=5],
    ['daily','📆',s=>!!s.daily],['weekly','🗓️',s=>!!s.weekly],['shared','📤',s=>!!s.shared],['wheel','🎡',s=>!!s.wheel],['marathon','⏱️',s=>(s.time||0)>=3600],['hot','🔥',s=>(s.games.hot||0)>=1]
  ],
  ACHT:{
    de:{first:['Los geht’s','Dein erstes Spiel'],ten:['Warm gespielt','10 Spiele'],fifty:['Party-Profi','50 Spiele'],hundred:['Legende','100 Spiele'],five:['Abwechslung','5 verschiedene Spiele'],all:['Alles probiert','Jedes Känks-Spiel gespielt'],crowd:['Große Runde','Ein Spiel mit 8+ Leuten'],night:['Nachteule','Nach Mitternacht gespielt'],streak:['Dranbleiben','3 Tage hintereinander'],champ:['Champion','Ein Spieler mit 10 Siegen'],party:['Party-Abend','Einen Party-Modus beendet'],custom:['Wortschmied','5 eigene Wörter angelegt'],daily:['Tagesform','Das Spiel des Tages gespielt'],weekly:['Challenger','Eine Wochen-Challenge geschafft'],shared:['Angeber','Eine Siegerkarte geteilt'],wheel:['Mutprobe','Das Strafen-Rad gedreht'],marathon:['Marathon','1 Stunde gespielt'],hot:['Heiße Sache','Heißer Stuhl gespielt'],unlocked:'Abzeichen freigeschaltet'},
    tr:{first:['Başlıyoruz','İlk oyunun'],ten:['Isındık','10 oyun'],fifty:['Parti ustası','50 oyun'],hundred:['Efsane','100 oyun'],five:['Çeşitlilik','5 farklı oyun'],all:['Hepsini denedin','Her Känks oyununu oynadın'],crowd:['Kalabalık masa','8+ kişiyle bir oyun'],night:['Gece kuşu','Gece yarısından sonra oynadın'],streak:['Seri','Arka arkaya 3 gün'],champ:['Şampiyon','10 galibiyetli bir oyuncu'],party:['Parti gecesi','Bir parti modunu bitirdin'],custom:['Kelime ustası','5 kendi kelimeni ekledin'],daily:['Günün formu','Günün oyununu oynadın'],weekly:['Meydan okuyan','Bir haftalık görevi tamamladın'],shared:['Gösterişçi','Bir zafer kartı paylaştın'],wheel:['Cesaret','Ceza çarkını çevirdin'],marathon:['Maraton','1 saat oynadın'],hot:['Sıcak koltuk','Sıcak Koltuk oynadın'],unlocked:'Rozet açıldı'},
    en:{first:['Let’s go','Your first game'],ten:['Warmed up','10 games'],fifty:['Party pro','50 games'],hundred:['Legend','100 games'],five:['Variety','5 different games'],all:['Tried it all','Played every Känks game'],crowd:['Big crowd','A game with 8+ people'],night:['Night owl','Played after midnight'],streak:['Keep it up','3 days in a row'],champ:['Champion','A player with 10 wins'],party:['Party night','Finished a party mode'],custom:['Wordsmith','Added 5 custom words'],daily:['Daily form','Played the game of the day'],weekly:['Challenger','Completed a weekly challenge'],shared:['Show-off','Shared a winner card'],wheel:['Daredevil','Spun the forfeit wheel'],marathon:['Marathon','Played for 1 hour'],hot:['Hot stuff','Played Hot Seat'],unlocked:'Badge unlocked'}
  },
  flag(f){const s=KK.stats();if(!s[f]){s[f]=1;KK.set('kk_stats',JSON.stringify(s));KK.checkAch()}},
  _dayKey(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},
  _week(d){d=d||new Date();const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-W'+Math.ceil(((t-y)/864e5+1)/7)},
  _hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h},
  daily(){const ids=Object.keys(KK.GAMES);return ids[KK._hash(KK._dayKey())%ids.length]},
  weekly(){const ids=Object.keys(KK.GAMES),w=KK._week();const g=ids[KK._hash(w+'x')%ids.length];const goal=2+KK._hash(w)%2;const st=KK.json('kk_wk',{});return {w,g,goal,n:st.w===w?st.n:0}},
  dailyWeekly(game){const s=KK.stats();if(game===KK.daily()&&!s.daily){s.daily=1;KK.set('kk_stats',JSON.stringify(s))}
    const wk=KK.weekly();if(game===wk.g){const n=wk.n+1;KK.set('kk_wk',JSON.stringify({w:wk.w,n}));if(n>=wk.goal){const s2=KK.stats();if(!s2.weekly){s2.weekly=1;KK.set('kk_stats',JSON.stringify(s2))}}}},
  _streak(days){const set=new Set(days||[]);let best=0;(days||[]).forEach(dd=>{const [y,m,d]=dd.split('-').map(Number);let n=0,t=new Date(y,m-1,d);while(set.has(t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate())){n++;t.setDate(t.getDate()-1)}best=Math.max(best,n)});return best},
  achieved(){return KK.json('kk_ach',{})},
  checkAch(){const s=KK.stats(),have=KK.achieved(),L=KK.lang();let fresh=[];
    KK.ACH.forEach(([id,ic,fn])=>{if(!have[id]&&fn(s)){have[id]=Date.now();fresh.push([id,ic])}});
    if(fresh.length){KK.set('kk_ach',JSON.stringify(have));fresh.forEach(([id,ic],i)=>{const go=n=>n>0&&document.querySelector('.pk-ov,.pn-ov,.toast.show')?setTimeout(go,900,n-1):KK.toast(`${ic}  ${KK.ACHT[L].unlocked}: ${KK.ACHT[L][id][0]}`);setTimeout(go,900+i*3100,40)})}
    return fresh},

  /* ---------- toast ---------- */
  toast(msg,ms=2800){let el=document.getElementById('kkToast');
    if(!el){el=document.createElement('div');el.id='kkToast';el.style.cssText='position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translate(var(--tx,-50%),-180%);z-index:9700;max-width:92vw;padding:12px 18px;border-radius:999px;color:#fff;font:700 14px/1.3 Inter,system-ui,sans-serif;background:linear-gradient(180deg,rgba(60,44,90,.85),rgba(26,18,40,.9));border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 14px 34px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);transition:transform .45s cubic-bezier(.2,1.3,.4,1);text-align:center;pointer-events:none';document.body.appendChild(el)}
    el.textContent=msg;requestAnimationFrame(()=>{el.style.transform='translate(var(--tx,-50%),0)'});clearTimeout(KK._tt);KK._tt=setTimeout(()=>{el.style.transform='translate(var(--tx,-50%),-180%)'},ms)},

  /* ---------- party mode ---------- */
  own(g){return KK.json('kk_own_'+g,{})},
  injectOwn(g,data,keys){try{const o=KK.own(g);keys.forEach(key=>{const ls=(o[key]||[]).map(x=>String(x).trim()).filter(Boolean);if(!ls.length)return;['de','tr','en'].forEach(l=>{if(!data[l])return;if(key==='_'){data[l]=String(data[l]).trimEnd()+'\n'+ls.join('\n')}else if(data[l][key]!=null){data[l][key]=String(data[l][key]).trimEnd()+'\n'+ls.join('\n')}})})}catch(e){}},
  orderMode(){try{return localStorage.getItem('kk_ordmode')||'fix'}catch(e){return 'fix'}},
  ordered(a){a=(a||[]).slice();if(KK.orderMode()==='fix')return a;for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  party(){const p=KK.json('kk_party',null);if(p&&Array.isArray(p.list)&&p.list.some(id=>!KK.GAMES[id])){const cur=p.list[p.i];p.list=p.list.filter(id=>KK.GAMES[id]);p.i=Math.max(0,p.list.indexOf(cur)>=0?p.list.indexOf(cur):Math.min(p.i,p.list.length));try{localStorage.setItem('kk_party',JSON.stringify(p))}catch(e){}}return p&&Array.isArray(p.list)&&p.list.length&&p.i<p.list.length?p:null},
  partyStep(game,ps,ws){const p=KK.party();if(!p||p.list[p.i]!==game)return;
    const pts=p.pts||{};p.players.forEach(n=>{pts[n]=pts[n]||0});
    if(ws.length)ws.forEach(n=>{if(n in pts)pts[n]+=3});
    p.pts=pts;p.done=(p.done||[]).concat({g:game,w:ws});p.i++;KK.set('kk_party',JSON.stringify(p));
    KK.partyBar(p)},
  partyBar(p){const L=KK.lang(),T={de:['PARTY-MODUS','Spiel {a} von {b} geschafft','Weiter','Zur Siegerehrung'],tr:['PARTİ MODU','{a}/{b} oyun bitti','Devam','Sonuçlara git'],en:['PARTY MODE','Game {a} of {b} done','Next','To the results']}[L];
    let el=document.getElementById('kkParty');if(el)el.remove();el=document.createElement('a');el.id='kkParty';el.href='party.html';
    el.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:998;display:flex;align-items:center;gap:12px;padding:12px 12px 12px 18px;border-radius:24px;color:#fff;text-decoration:none;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,rgba(143,107,255,.9),rgba(255,45,85,.9));border:1px solid rgba(255,255,255,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 16px 40px rgba(255,45,85,.35);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);max-width:560px;margin:0 auto;animation:kkUp .5s cubic-bezier(.2,1.3,.4,1)';
    const last=p.i>=p.list.length;
    el.innerHTML=`<span style="flex:1;min-width:0"><small style="display:block;font-size:11px;font-weight:900;letter-spacing:.12em;opacity:.85">🪩 ${T[0]}</small><b style="font-size:15px">${T[1].replace('{a}',p.i).replace('{b}',p.list.length)}</b></span><span style="flex:none;padding:12px 18px;border-radius:999px;background:#c6ff3d;color:#000;font-weight:800;font-size:15px">${last?T[3]:T[2]} →</span>`;
    if(!document.getElementById('kkUpKf')){const st=document.createElement('style');st.id='kkUpKf';st.textContent='@keyframes kkUp{from{transform:translateY(140%)}}';document.head.appendChild(st)}
    document.body.appendChild(el);
    /* only on the result screen; it needs its own room there and must never lie over a running game */
    const end=()=>['over','win','result'].map(i=>document.getElementById(i)).find(e=>e&&!e.classList.contains('hide')),upd=()=>{const e=end();el.style.display=e?'flex':'none';document.querySelectorAll('.kkPp').forEach(x=>x!==e&&x.classList.remove('kkPp'));e&&e.classList.add('kkPp')};
    if(!document.getElementById('kkPpS')){const st=document.createElement('style');st.id='kkPpS';st.textContent='.kkPp .row2{margin-bottom:96px!important}';document.head.appendChild(st)}
    if(KK._pbO)KK._pbO.disconnect();KK._pbO=new MutationObserver(()=>setTimeout(upd,0));['over','win','result'].forEach(i=>{const e=document.getElementById(i);if(e)KK._pbO.observe(e,{attributes:true,attributeFilter:['class']})});setTimeout(upd,0)}
};

/* ---------- 7.3: games on one phone – no accidental double taps, and the clock waits while a question is open or the app is in the background ---------- */
(()=>{const pg=(location.pathname.split('/').pop()||'').replace('.html','');if(!pg||/^(index|lobby|tv|admin|creator|impressum|datenschutz)$/.test(pg))return;
  const at=new WeakMap(),hid=s=>/(^|\s)hide(\s|$)/.test(s||'');
  new MutationObserver(l=>{const f=new Map();l.forEach(r=>{if(!f.has(r.target))f.set(r.target,r.oldValue)});f.forEach((o,e)=>{if(hid(o)&&!e.classList.contains('hide'))at.set(e,performance.now())})}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
  /* a screen or button that has only just appeared ignores taps for a moment */
  addEventListener('click',e=>{if(!e.isTrusted)return;const n=performance.now();for(let x=e.target;x&&x.nodeType===1;x=x.parentElement){const a=at.get(x);if(a!=null&&n-a<380&&!x.matches('.ks-ov')){e.preventDefault();e.stopImmediatePropagation();return}}},true);
  if(/[?&]room=/.test(location.search))return;
  const P=performance.now.bind(performance),D=Date.now.bind(Date),R=window.requestAnimationFrame.bind(window),C=window.cancelAnimationFrame.bind(window),I=window.setInterval.bind(window),why=new Set(),q=new Map();let skew=0,p0=0;
  const held=()=>why.size>0,sk=()=>skew+(held()?P()-p0:0);
  performance.now=()=>P()-sk();Date.now=()=>Math.round(D()-sk());
  window.requestAnimationFrame=cb=>{const id=R(ts=>{if(held())q.set(id,cb);else cb(ts-skew)});return id};
  window.cancelAnimationFrame=id=>{q.delete(id);C(id)};
  window.setInterval=(f,ms,...a)=>I(typeof f==='function'?(...x)=>{if(!held())f(...x)}:f,ms,...a);
  KK.hold=(k,on)=>{if(on){if(!held())p0=P();why.add(k);return}if(!why.delete(k)||held())return;skew+=P()-p0;const l=[...q];q.clear();l.forEach(([,cb])=>cb(performance.now()))};
  document.addEventListener('visibilitychange',()=>KK.hold('bg',document.hidden));
})();
/* ---------- app feel: no text selection, no grey flashes while scrolling ---------- */
(()=>{const th=KK.get('kk_theme','neon');document.documentElement.dataset.th=th;const st=document.createElement('style');st.textContent=
  /* 7.1: one look for all windows – deep night colour for sheets, see-through cards, yellow accent (follows the colour theme) */
  ':root{--sheet:#17142a;--s1:rgba(255,255,255,.085);--s2:rgba(255,255,255,.085);--rim:inset 0 .8px 0 rgba(255,255,255,.26),inset 0 0 0 .6px rgba(255,255,255,.12);--y:#ffd84d;--w1:#7b2cff;--w2:#ff2d87;--tint:var(--y)}'+
  ':root[data-th=gold]{--y:#ffb020;--w1:#ff6a00;--w2:#ffb020;--sheet:#21160f}:root[data-th=ice]{--y:#22d3ff;--w1:#5a7dff;--w2:#22d3ff;--sheet:#101a2c}:root[data-th=sunset]{--y:#ff7a92;--w1:#ff2d55;--w2:#ffb020;--sheet:#24121c}:root[data-th=forest]{--y:#00e08a;--w1:#00e08a;--w2:#22d3ff;--sheet:#0e1f1b}:root[data-th=mono]{--y:#eee;--w1:#888;--w2:#bbb;--sheet:#18181a}:root.hc{--sheet:#0c0b14;--s1:#1b1a28;--s2:#232133;--rim:inset 0 0 0 1.5px rgba(255,255,255,.6)}'+
  ':root[data-th=gold]{--lime:#ffd400}:root[data-th=ice]{--lime:#7df9ff}:root[data-th=sunset]{--lime:#ffb020}:root[data-th=forest]{--lime:#7dffb8}:root[data-th=mono]{--lime:#fff}'+
  'html[data-th=sunset] .bg,html[data-th=sunset] .obg,html[data-th=sunset] .spg{filter:hue-rotate(28deg)}html[data-th=gold] .bg,html[data-th=gold] .obg,html[data-th=gold] .spg{filter:hue-rotate(52deg) saturate(1.1)}html[data-th=ice] .bg,html[data-th=ice] .obg,html[data-th=ice] .spg{filter:hue-rotate(-95deg)}html[data-th=forest] .bg,html[data-th=forest] .obg,html[data-th=forest] .spg{filter:hue-rotate(-150deg)}html[data-th=mono] .bg,html[data-th=mono] .obg,html[data-th=mono] .spg{filter:grayscale(1)}'+
  '.glass,.ib.glass,.kf-bk,.spb,.lbk,.onb .obk,#koBadge,#koRx>button,.pk-x{background:rgba(255,255,255,.055)!important;border:0!important;-webkit-backdrop-filter:blur(16px) saturate(200%) brightness(1.12)!important;backdrop-filter:blur(16px) saturate(200%) brightness(1.12)!important;box-shadow:inset 0 0 0 .6px rgba(255,255,255,.32),inset 1.2px 1.2px .8px -.6px rgba(255,255,255,.75),inset -1px -1px .8px -.6px rgba(255,255,255,.35),0 8px 28px rgba(0,0,0,.28)!important}';(document.head||document.documentElement).appendChild(st)})();
(()=>{const st=document.createElement('style');st.textContent=':root{color-scheme:dark}html{-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}input,textarea,[contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}img,svg{-webkit-user-drag:none}';(document.head||document.documentElement).appendChild(st)})();
/* ---------- anonymous usage statistics (queued here, sent by kk-stats.js) ---------- */
KK.day=(d)=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
KK.statsOk=()=>{if(KK.get('kk_anon','1')==='0')return false;const a=+((KK.profile()||{}).age||0);return !(a&&a<14)};
/* errors: the phone keeps the last few (what went wrong, which page, which version – no names) and sends them with the anonymous statistics */
(()=>{const skip=/ResizeObserver|Script error|ransition|AbortError|NotAllowedError|Load failed|Failed to fetch|NetworkError|permission_denied/i;
  const log=(m,w)=>{try{if(!KK.statsOk())return;m=String(m||'?').replace(/https?:\/\/\S+\//g,'').slice(0,160);if(skip.test(m))return;const p=(location.pathname.split('/').pop()||'index.html').slice(0,30)+(/[?&]room=/.test(location.search)?' (online)':'');w=String(w||'').replace(/https?:\/\/\S+\//g,'').replace(/\?v=[\d.]+/g,'').slice(0,80);
    const q=KK.json('kk_errq',[]),o=q.find(e=>e.m===m&&e.p===p);if(o){o.n=(o.n||1)+1;o.at=Date.now()}else q.push({m,p,w,v:KK.VERSION,at:Date.now(),n:1});KK.set('kk_errq',JSON.stringify(q.slice(-8)))}catch(e){}};
  addEventListener('error',e=>{if(e&&e.message)log(e.message,(e.filename||'').split('/').pop()+':'+(e.lineno||0)+':'+(e.colno||0))});
  addEventListener('unhandledrejection',e=>{const r=e&&e.reason;log(r&&(r.message||r.name)||r,r&&r.stack?String(r.stack).split('\n')[1]:'')});KK.logErr=log})();
/* 6.0 mood: f = family, a = friends, c = couple, x = 18+. The small decks are mixed with the normal ones, so nothing repeats quickly */
KK.MOODT={de:{moodT:'Stimmung',mo_f:'👨‍👩‍👧 Familie',mo_a:'🎉 Freunde',mo_c:'❤️ Pärchen',mo_x:'🔞 Ab 18',xT:'Nur ab 18',xB:'Diese Karten sind frech. Sind alle in der Runde mindestens 18?',xY:'Ja, alle 18+',xN:'Nein',xO:'Bist du mindestens 18? Beim Start wird jeder am eigenen Handy gefragt.',xOY:'Ja, ich bin 18+',xW:'Der Host möchte mit den Karten ab 18 spielen. Bist du mindestens 18?',xWt:'Warte auf {n} …',xNA:'Ohne „Ab 18“: Ihr spielt mit „Freunde“',xIn:'Hier läuft gerade eine Runde ab 18.',xOut:'Lobby verlassen',xC:'Abbrechen',xNo:'Diese Karten gibt es erst ab 18. Es zählt das Geburtsdatum in deinem Profil.'},
 tr:{moodT:'Ortam',mo_f:'👨‍👩‍👧 Aile',mo_a:'🎉 Arkadaşlar',mo_c:'❤️ Çiftler',mo_x:'🔞 18+',xT:'Sadece 18+',xB:'Bu kartlar cüretkâr. Herkes en az 18 yaşında mı?',xY:'Evet, herkes 18+',xN:'Hayır',xO:'En az 18 yaşında mısın? Başlarken herkese kendi telefonunda sorulur.',xOY:'Evet, 18+',xW:'Host 18+ kartlarla oynamak istiyor. En az 18 yaşında mısın?',xWt:'{n} bekleniyor …',xNA:'18+ yok: „Arkadaşlar“ ile oynuyorsunuz',xIn:'Burada şu an 18+ bir tur oynanıyor.',xOut:'Lobiden çık',xC:'Vazgeç',xNo:'Bu kartlar 18 yaşından itibaren. Profilindeki doğum tarihi geçerlidir.'},
 en:{moodT:'Mood',mo_f:'👨‍👩‍👧 Family',mo_a:'🎉 Friends',mo_c:'❤️ Couple',mo_x:'🔞 18+',xT:'18+ only',xB:'These cards are cheeky. Is everyone in the group at least 18?',xY:'Yes, everyone’s 18+',xN:'No',xO:'Are you at least 18? At the start everyone is asked on their own phone.',xOY:'Yes, I’m 18+',xW:'The host wants to play with the 18+ cards. Are you at least 18?',xWt:'Waiting for {n} …',xNA:'No 18+: you’re playing with “Friends”',xIn:'An 18+ round is running here.',xOut:'Leave lobby',xC:'Cancel',xNo:'These cards are for 18 and over. The birthday in your profile counts.'}};
/* names: no invisible characters, never cut an emoji in half, 20 characters at most */
KK.cleanName=s=>{s=String(s==null?'':s).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180e\u200b\u200c\u200e\u200f\u2028-\u202e\u2060-\u206f\u2800\u3164\ufeff\uffa0\ufff9-\uffff]/g,'').replace(/\s+/g,' ').trim();
  if(!s.replace(/[\u200d\ufe00-\ufe0f\s]/g,''))return '';if(s.length<=20)return s;
  let p;try{p=[...new Intl.Segmenter().segment(s.slice(0,200))].map(x=>x.segment)}catch(e){p=Array.from(s)}let o='';for(const c of p){if((o+c).length>20)break;o+=c}return o.trim()};
KK.moodDeck=m=>{const r=Math.random();if(/^pk_/.test(m))return r<.8?m:'f';return m==='f'?'f':m==='p'?'p':m==='c'?(r<.6?'c':r<.85?'f':'p'):m==='x'?(r<.7?'x':'p'):r<.5?'f':'p'};
/* pick one that did not come up recently (remembers about three quarters of the list) */
KK.fresh=(key,a)=>{let u=KK.json(key,[]);if(!Array.isArray(u))u=[];let p=a.filter(x=>!u.includes(x));if(!p.length){u=u.filter(x=>a.includes(x)).slice(-Math.floor(a.length/4));p=a.filter(x=>!u.includes(x));if(!p.length)p=a}const x=p[Math.floor(Math.random()*p.length)];u.push(x);KK.set(key,JSON.stringify(u.slice(-500)));return x};
KK.DIFFT={de:{diffT:'Schwierigkeit',dif_e:'Leicht',dif_m:'Mittel',dif_h:'Schwer'},tr:{diffT:'Zorluk',dif_e:'Kolay',dif_m:'Orta',dif_h:'Zor'},en:{diffT:'Difficulty',dif_e:'Easy',dif_m:'Medium',dif_h:'Hard'}};
KK.adultOk=()=>{try{return sessionStorage.getItem('kk_adult')==='1'}catch(e){return false}};
KK.b18=b=>{const d=new Date(String(b||'')+'T12:00:00');return isNaN(d)?null:new Date(d.getFullYear()+18,d.getMonth(),d.getDate())};
/* without a birthday nobody counts as an adult; after "reset all data" a phone set up by a minor keeps only the day they turn 18 */
KK.under18=()=>{const n=new Date(),lk=+KK.get('kk_u18','0')||0;if(lk>+n)return true;const a=KK.b18((KK.profile()||{}).birth);return !a||n<a};
KK.markAge=()=>{const u=KK.under18();document.documentElement.classList.toggle('u18',u);return u};
{const st=document.createElement('style');st.textContent='.u18 [data-adult]{display:none!important}';(document.head||document.documentElement).appendChild(st);KK.markAge()}
/* saved 18+ choice only counts after the question was answered in this visit; in online lobbies every phone is asked itself (see kk-online.js) */
KK.moodFix=(m,d)=>/^pk_/.test(m)?(window.KK_PK&&KK_PK.ok(m)?m:d):m==='x'&&(!KK.adultOk()||KK.under18())?d:m;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-adult]');if(!b||(KK.adultOk()&&!KK.under18()))return;e.preventDefault();e.stopImmediatePropagation();
  const T=KK.MOODT[KK.lang()],on=/[?&]room=/.test(location.search);if(KK.under18()){KK.toast('🔞 '+T.xNo);return}
  KK.confirmLeave(()=>{try{sessionStorage.setItem('kk_adult','1')}catch(x){}b.click()},null,{t:T.xT,b:on?T.xO:T.xB,go:on?T.xOY:T.xY,no:T.xN,calm:1})},true);
/* other words people search for */
KK.ALIAS={touch:'finger touch tippen reaktion bildschirm auslosen parmak dokun refleks kura tap reflex chooser pick',rev:'rückwärts reverse stimme mikrofon aufnahme nachsprechen ters geri ses kayıt taklit voice backwards record mic',take:'hot take meinung these diskussion fikir iddia tartışma opinion debate',wolf:'werwolf werwölfe mafia vampir köylü kurt adam werewolf dorf gece village',draw:'doodle king malen zeichnen kritzeln montagsmaler çizim çizmek resim drawing draw paint',five:'5 sekunden 5 saniye 5 seconds drei 3'};
/* game names in every language */
KK.NAMES={de:{touch:'Last Touch',rev:'Rückwärts',take:'Hot Takes',draw:'Doodle King',wolf:'Werwolf',five:'Schnell, 3!',slf:'Stopp!',hot:'Heißer Stuhl',guess:'Schätz mal!',emoji:'Emoji-Rätsel',lie:'Lügendetektor',chain:'Kategorien-Kette',wave:'Gedankenwelle',bolt:'Wortblitz',rather:'Wer würde eher…?',never:'Ich hab noch nie…',imp:'Impostor',bomb:'Bombe',who:'Wer bin ich?',pan:'Quiet Cinema',tabu:'Psst!',tod:'Wahrheit oder Pflicht'},tr:{touch:'Last Touch',rev:'Tersten',take:'Hot Takes',draw:'Doodle King',wolf:'Vampir Köylü',five:'Çabuk, 3 tane!',slf:'Dur!',hot:'Sıcak Koltuk',guess:'Tahmin et!',emoji:'Emoji Bilmecesi',lie:'Yalan Makinesi',chain:'Kategori Zinciri',wave:'Aynı Dalga',bolt:'Kelime Şimşeği',rather:'Hangimiz…?',never:'Daha önce hiç…',imp:'Impostor',bomb:'Bomba',who:'Ben kimim?',pan:'Quiet Cinema',tabu:'Psst!',tod:'Doğruluk mu cesaret mi'},en:{touch:'Last Touch',rev:'Backwards',take:'Hot Takes',draw:'Doodle King',wolf:'Werewolf',five:'Quick, 3!',slf:'Stop!',hot:'Hot Seat',guess:'Guess it!',emoji:'Emoji Riddles',lie:'Lie Detector',chain:'Category Chain',wave:'Same Wave',bolt:'Word Blitz',rather:'Who’s most likely to…?',never:'Never have I ever',imp:'Impostor',bomb:'Bomb',who:'Who am I?',pan:'Charades',tabu:'Psst!',tod:'Truth or dare'}};
(()=>{const g=Object.keys(KK.GAMES).find(k=>location.pathname.endsWith('/'+KK.GAMES[k])),n=g&&(KK.NAMES[KK.lang()]||{})[g];if(n&&g!=='esc'&&g!=='hotel'&&g!=='ward'&&g!=='dolls')document.title=n})();
KK.anQueue=(game)=>{try{if(!KK.statsOk())return;const q=KK.json('kk_anq',{}),d=KK.day();q[d]=q[d]||{};q[d][game]=(q[d][game]||0)+1;KK.set('kk_anq',JSON.stringify(q))}catch(e){}};
/* ---------- tonight's highlights (games, wins, dares, penalties) ---------- */
KK.night=()=>{const n=KK.json('kk_night',null);if(!n||!Array.isArray(n.ev)||Date.now()-(n.last||0)>8*3600e3)return {start:Date.now(),last:Date.now(),ev:[]};return n};
KK.nightLog=(type,d)=>{const n=KK.night();n.ev.push(Object.assign({t:type,at:Date.now()},d||{}));n.ev=n.ev.slice(-400);n.last=Date.now();KK.set('kk_night',JSON.stringify(n))};
KK.nightStats=()=>{const n=KK.night(),ev=n.ev,cnt=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]);const wins={},games={},dares={},truths={},pl=new Set();let pens=[];
  ev.forEach(e=>{if(e.t==='g'){games[e.g]=(games[e.g]||0)+1;(e.p||[]).forEach(x=>pl.add(x));(e.w||[]).forEach(x=>{wins[x]=(wins[x]||0)+1})}if(e.t==='dare'&&e.who)dares[e.who]=(dares[e.who]||0)+1;if(e.t==='truth'&&e.who)truths[e.who]=(truths[e.who]||0)+1;if(e.t==='pen')pens.push(e)});
  const pen=pens.filter(p=>p.tier==='b').pop()||pens.filter(p=>p.tier==='f').pop()||pens.pop()||null;
  return {g:ev.filter(e=>e.t==='g').length,mvp:cnt(wins)[0]||null,fav:cnt(games)[0]||null,dare:cnt(dares)[0]||null,truth:cnt(truths)[0]||null,pen,pens:pens.length,players:pl.size,start:ev.length?ev[0].at:n.start,end:n.last}};
/* QR code on the card: always the short start address, it opens the newest version */
KK.START='https://kaenks.github.io/start';
KK.qrLoad=()=>window.qrcode?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='qrcode.js?v='+KK.VERSION;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
KK.HOSTT={de:{h:['Nächste Party?','Du bist Host.'],s:'Scannen und losspielen',txt:'Unser Abend mit Känks 🌙 Nächste Party? Du bist Host:',hide:'Namen ausblenden',show:'Namen zeigen'},tr:{h:['Sıradaki parti?','Ev sahibi sensin.'],s:'Tara ve oynamaya başla',txt:'Känks ile gecemiz 🌙 Sıradaki parti? Ev sahibi sensin:',hide:'İsimleri gizle',show:'İsimleri göster'},en:{h:['Next party?','You’re the host.'],s:'Scan and start playing',txt:'Our night with Känks 🌙 Next party? You’re the host:',hide:'Hide names',show:'Show names'}};
KK._nightDraw=async(TH,noNames)=>{const L=KK.lang(),s=KK.nightStats(),H=KK.HOSTT[L]||KK.HOSTT.de;await KK.qrLoad().catch(()=>{});const T={de:{t:'HIGHLIGHT DES ABENDS',g:'Spiele gespielt',p:'Spieler',mvp:'MVP des Abends',w:'{n} Siege',fav:'Lieblingsspiel',dare:'Pflicht-Held',d:'{n}× Pflicht',pen:'Strafe des Abends',for:'für {n}',none:'Noch keine Highlights – spielt erst ein paar Runden!',foot:'Gespielt mit Känks · kaenks.github.io'},
    tr:{t:'GECENİN ÖZETİ',g:'Oynanan oyun',p:'Oyuncu',mvp:'Gecenin MVP’si',w:'{n} galibiyet',fav:'Favori oyun',dare:'Cesaret kahramanı',d:'{n}× cesaret',pen:'Gecenin cezası',for:'{n} için',none:'Henüz özet yok – önce birkaç tur oynayın!',foot:'Känks ile oynandı · kaenks.github.io'},
    en:{t:'HIGHLIGHT OF THE NIGHT',g:'Games played',p:'Players',mvp:'MVP of the night',w:'{n} wins',fav:'Favourite game',dare:'Dare hero',d:'{n}× dare',pen:'Forfeit of the night',for:'for {n}',none:'No highlights yet – play a few rounds first!',foot:'Played with Känks · kaenks.github.io'}}[L]||{};
  const f=(k,o)=>{let v=T[k]||k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
  const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
  let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,TH.bg[0]);g.addColorStop(.55,TH.bg[1]);g.addColorStop(1,TH.bg[2]);x.fillStyle=g;x.fillRect(0,0,1080,1920);
  [[TH.glow[0],160,260,620],[TH.glow[1],960,520,600],[TH.glow[2],220,1300,640],[TH.glow[3],900,1700,520]].forEach(([col,px,py,r])=>{const rg=x.createRadialGradient(px,py,0,px,py,r);rg.addColorStop(0,col+'66');rg.addColorStop(1,col+'00');x.fillStyle=rg;x.fillRect(0,0,1080,1920)});
  for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${(Math.random()*.5).toFixed(2)})`;x.beginPath();x.arc(Math.random()*1080,Math.random()*1920,Math.random()*2.4,0,7);x.fill()}
  x.textAlign='center';const grad=(y0,y1)=>{const q=x.createLinearGradient(140,0,940,0);q.addColorStop(0,TH.acc[0]);q.addColorStop(.5,TH.acc[1]);q.addColorStop(1,TH.acc[2]);return q};
  x.font='900 84px Unbounded, Arial Black, sans-serif';x.fillStyle=grad();x.fillText('KÄNKS',540,190);
  x.fillStyle='#fff';x.font='900 52px Unbounded, Arial Black, sans-serif';x.fillText('🌙 '+T.t,540,290);
  const d=new Date(s.start);x.fillStyle='rgba(235,235,245,.7)';x.font='600 34px Inter, Arial, sans-serif';x.fillText(d.toLocaleDateString(L==='tr'?'tr-TR':L==='en'?'en-GB':'de-AT',{weekday:'long',day:'numeric',month:'long'}),540,350);
  const box=(y,h,col)=>{x.save();x.beginPath();x.roundRect(90,y,900,h,46);x.fillStyle='rgba(255,255,255,.07)';x.fill();x.lineWidth=3;x.strokeStyle=col+'aa';x.stroke();x.restore()};
  /* numbers */
  box(410,200,'#22d3ff');x.font='900 92px Unbounded, Arial Black, sans-serif';x.fillStyle='#22d3ff';x.fillText(String(s.g),330,520);x.fillStyle='#c6ff3d';x.fillText(String(s.players||'–'),750,520);
  x.font='700 32px Inter, Arial, sans-serif';x.fillStyle='rgba(235,235,245,.8)';x.fillText(T.g,330,572);x.fillText(T.p,750,572);
  let y=650;const card=(label,big,small,col,emo)=>{box(y,250,col);x.font='800 30px Inter, Arial, sans-serif';x.fillStyle=col;x.fillText(label.toUpperCase(),540,y+62);
    x.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.fillText(emo,180,y+170);
    x.fillStyle='#fff';let fs=64;x.font=`900 ${fs}px Unbounded, Arial Black, sans-serif`;let b=String(big);while(x.measureText(b).width>640&&fs>30){fs-=2;x.font=`900 ${fs}px Unbounded, Arial Black, sans-serif`}x.fillText(b,570,y+150);
    x.font='600 34px Inter, Arial, sans-serif';x.fillStyle='rgba(235,235,245,.75)';let sm=String(small||'');while(x.measureText(sm).width>760&&sm.length>4)sm=sm.slice(0,-2)+'…';x.fillText(sm,570,y+206);y+=285};
  const cs=[];
  if(s.mvp)cs.push(noNames?[T.mvp,f('w',{n:s.mvp[1]}),'','#ffd400','🏆']:[T.mvp,'👑 '+s.mvp[0],f('w',{n:s.mvp[1]}),'#ffd400','🏆']);
  if(s.fav&&!(s.mvp&&s.dare&&s.pen)){const names=KK.NAMES[L]||{};cs.push([T.fav,names[s.fav[0]]||s.fav[0],s.fav[1]+'×','#ff4fd8','🎮'])}
  if(s.dare)cs.push(noNames?[T.dare,f('d',{n:s.dare[1]}),'','#ff7a00','🔥']:[T.dare,s.dare[0],f('d',{n:s.dare[1]}),'#ff7a00','🔥']);
  if(s.pen)cs.push([T.pen,(s.pen.e||'💀')+' '+(s.pen.sh||''),s.pen.who&&!noNames?f('for',{n:s.pen.who}):'','#ff2d55','💀']);
  /* few cards: centre them between the numbers and the QR code */
  y+=Math.max(0,(3-cs.length)*285/2);cs.slice(0,3).forEach(k=>card(...k));
  /* invitation with QR code (black on white, quiet zone of 4 modules) */
  x.save();x.beginPath();x.roundRect(90,1510,900,320,46);x.fillStyle='#fff';x.fill();x.restore();let tx=140;
  if(window.qrcode){const q=qrcode(0,'M');q.addData(KK.START);q.make();const n=q.getModuleCount(),z=Math.floor(300/(n+8)),o=z*n,qx=90+z*4+8,qy=1510+Math.round((320-o)/2);x.fillStyle='#000';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect(qx+j*z,qy+i*z,z,z);tx=qx+o+z*4+4}
  x.textAlign='left';x.fillStyle='#000';let hs=52;const hf=()=>{x.font=`900 ${hs}px Unbounded, Arial Black, sans-serif`};hf();while(Math.max(...H.h.map(h=>x.measureText(h).width))>955-tx&&hs>24){hs-=2;hf()}
  x.fillText(H.h[0],tx,1622);x.fillText(H.h[1],tx,1622+hs*1.25);x.font='600 32px Inter, Arial, sans-serif';x.fillStyle='#55555c';x.fillText(H.s,tx,1622+hs*1.25+58);
  x.textAlign='center';x.font='700 34px Inter, Arial, sans-serif';x.fillStyle='rgba(235,235,245,.65)';x.fillText(T.foot+'/start',540,1885);
  return c};
KK.nightCard=()=>{if(!KK.nightStats().g){KK.toast({de:'Noch keine Highlights – spielt erst ein paar Runden!',tr:'Henüz özet yok – önce birkaç tur oynayın!',en:'No highlights yet – play a few rounds first!'}[KK.lang()]);return}const H=KK.HOSTT[KK.lang()]||KK.HOSTT.de;KK.sharePicker(KK._nightDraw,'kaenks-abend',{text:H.txt+' '+KK.START,hide:H.hide,show:H.show})};
/* once per evening, after the third game: offer the card in full size */
KK.nightOffer=()=>{const n=KK.night();if(KK.nightStats().g<3||KK.get('kk_nightoff','')===String(n.start))return false;KK.set('kk_nightoff',String(n.start));KK.nightCard();return true};
/* ---------- share picker: big swipeable previews in several designs ---------- */
KK.SHT={neon:{n:'Neon',bg:['#1d0b36','#0b0618','#050309'],glow:['#ff2d8f','#8f6bff','#22d3ff','#c6ff3d'],acc:['#ff4fd8','#ffb020','#c6ff3d']},
  sunset:{n:'Sunset',bg:['#3a0d1e','#1a0710','#090306'],glow:['#ff7a00','#ff2d55','#ffd400','#ff4fd8'],acc:['#ffd400','#ff7a00','#ff2d55']},
  ocean:{n:'Ocean',bg:['#04203a','#06101f','#02060c'],glow:['#22d3ff','#5a7dff','#00e08a','#9ffbff'],acc:['#9ffbff','#22d3ff','#5a7dff']},
  gold:{n:'Gold',bg:['#241b06','#110d04','#060402'],glow:['#ffd400','#ffb020','#fff1a8','#ff9500'],acc:['#fff1a8','#ffd400','#ff9500']}};
KK.sharePicker=async(draw,fname,opt)=>{opt=opt||{};let noN=false;const L=KK.lang(),T={de:{t:'Wähle dein Design',s:'Wische nach links oder rechts',share:'Teilen',load:'Bilder werden erstellt …'},tr:{t:'Tasarımını seç',s:'Sola veya sağa kaydır',share:'Paylaş',load:'Görseller hazırlanıyor …'},en:{t:'Pick your design',s:'Swipe left or right',share:'Share',load:'Creating images …'}}[L]||{};
  if(!document.getElementById('spkCss')){const st=document.createElement('style');st.id='spkCss';st.textContent=`.spk{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:rgba(6,4,12,.94);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);color:#fff;font-family:Inter,system-ui,sans-serif;animation:spkIn .3s ease}
@keyframes spkIn{from{opacity:0}}.spk .spt{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top) + 14px) 18px 4px}
.spk .spb{width:42px;height:42px;min-height:42px;padding:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.spk h2{margin:0;font:900 22px/1.15 Unbounded,"Arial Black",sans-serif}.spk .sps{color:rgba(235,235,245,.65);font-size:13px;font-weight:600;margin-top:2px}
.spk .spr{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:center;padding:10px 0}.spk .spr::-webkit-scrollbar{display:none}
.spk .spi{flex:0 0 78%;scroll-snap-align:center;display:grid;justify-items:center;gap:10px;padding:0 3%;transition:transform .3s,opacity .3s;opacity:.55;transform:scale(.92)}.spk .spi:first-child{margin-left:11%}.spk .spi:last-child{margin-right:11%}
.spk .spi.on{opacity:1;transform:none}.spk .spi img{max-width:100%;max-height:calc(100svh - 250px);border-radius:22px;box-shadow:0 24px 60px rgba(0,0,0,.6);display:block}
.spk .spi span{font-weight:800;font-size:14px}.spk .spd{display:flex;justify-content:center;gap:6px;margin-bottom:12px}.spk .spd i{width:7px;height:7px;border-radius:9px;background:rgba(255,255,255,.3);transition:width .3s}.spk .spd i.on{width:22px;background:#fff}
.spk .spf{padding:0 22px calc(env(safe-area-inset-bottom) + 18px)}.spk .spg{width:100%;min-height:58px;border-radius:999px;border:0;font:800 17px Inter,system-ui,sans-serif;color:#000;background:#c6ff3d;box-shadow:0 0 30px rgba(198,255,61,.35)}
.spk .spn{display:block;margin:0 auto 12px;min-height:44px;padding:0 20px;border-radius:999px;border:0;font:600 15px Inter,system-ui,sans-serif;color:#fff;background:rgba(120,120,128,.32)}
.spk .spl{flex:1;display:grid;place-items:center;color:rgba(235,235,245,.7);font-weight:700}`;document.head.appendChild(st)}
  const o=document.createElement('div');o.className='spk';o.innerHTML=`<div class="spt"><button class="spb" type="button" aria-label="Back"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div><h2>${T.t}</h2><div class="sps">${T.s}</div></div></div><div class="spl">${T.load}</div><div class="spf">${opt.hide?`<button class="spn" type="button" aria-pressed="false" disabled>${opt.hide}</button>`:''}<button class="spg" type="button" disabled>📤 ${T.share}</button></div>`;
  document.body.appendChild(o);const close=()=>{o.remove()};o.querySelector('.spb').onclick=close;
  try{await Promise.all(['900 60px Unbounded','800 40px Inter','600 30px Inter'].map(f=>document.fonts.load(f)));await document.fonts.ready}catch(e){}
  const keys=Object.keys(KK.SHT),items=[];
  for(const k of keys){try{const c=await draw(KK.SHT[k],noN);if(!c)continue;const blob=await new Promise(r=>c.toBlob(r,'image/png'));items.push({k,url:URL.createObjectURL(blob),file:new File([blob],(fname||'kaenks')+'-'+k+'.png',{type:'image/png'}),blob})}catch(e){console.warn(e)}}
  if(!o.isConnected)return;if(!items.length){close();return}
  const row=document.createElement('div');row.className='spr';row.innerHTML=items.map((it,i)=>`<div class="spi${i?'':' on'}"><img src="${it.url}" alt=""><span>${KK.SHT[it.k].n}</span></div>`).join('');o.querySelector('.spl').replaceWith(row);
  const dots=document.createElement('div');dots.className='spd';dots.innerHTML=items.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('');row.after(dots);
  let idx=0;row.addEventListener('scroll',()=>{const cs=[...row.children];const mid=row.scrollLeft+row.clientWidth/2;let best=0,bd=1e9;cs.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=i}});if(best!==idx){idx=best;cs.forEach((c,i)=>c.classList.toggle('on',i===idx));[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===idx));try{KK.vib()&&navigator.vibrate&&navigator.vibrate(8)}catch(e){}}},{passive:true});
  const nb=o.querySelector('.spn');if(nb){nb.disabled=false;nb.onclick=async()=>{nb.disabled=btn.disabled=true;noN=!noN;
    for(let i=0;i<items.length;i++){const it=items[i];try{const c=await draw(KK.SHT[it.k],noN),b=await new Promise(r=>c.toBlob(r,'image/png'));URL.revokeObjectURL(it.url);it.url=URL.createObjectURL(b);it.file=new File([b],it.file.name,{type:'image/png'});row.children[i].querySelector('img').src=it.url}catch(e){console.warn(e);close();return}}
    nb.textContent=noN?opt.show:opt.hide;nb.setAttribute('aria-pressed',noN);nb.disabled=btn.disabled=false}}
  const btn=o.querySelector('.spg');btn.disabled=false;btn.onclick=async()=>{const it=items[idx];try{const d={files:[it.file],title:'Känks'},dt=Object.assign({},d,opt.text?{text:opt.text}:{});if(navigator.canShare&&navigator.canShare(d)){await navigator.share(navigator.canShare(dt)?dt:d);KK.flag&&KK.flag('shared');return}}catch(e){if(e&&e.name==='AbortError')return}
    const a=document.createElement('a');a.href=it.url;a.download=it.file.name;document.body.appendChild(a);a.click();a.remove();KK.flag&&KK.flag('shared')}};
/* ---------- vibration everywhere: Android = Vibration API, iPhone (iOS 18+) = system haptic via a hidden switch ---------- */
(()=>{const orig=typeof navigator.vibrate==='function'?navigator.vibrate.bind(navigator):null;let lab=null;
  const tap=()=>{try{if(!lab){const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.id='kkHap';i.tabIndex=-1;i.setAttribute('aria-hidden','true');
      i.style.cssText='position:fixed;left:-200px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';lab=document.createElement('label');lab.htmlFor='kkHap';lab.setAttribute('aria-hidden','true');
      lab.style.cssText='position:fixed;left:-200px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';(document.body||document.documentElement).append(i,lab)}lab.click()}catch(e){}};
  KK.vibLevel=()=>{const v=+KK.get('kk_vibs','2');return v>=1&&v<=3?v:2};
  const fn=p=>{const a=(Array.isArray(p)?p:[p]).map(x=>Math.max(0,+x||0));if(!a.some(Boolean))return orig?orig(0):true;const lv=KK.vibLevel();
    if(orig)return orig(a.map((x,i)=>i%2?x:Math.max(8,Math.round(x*[0,.45,1,1.9][lv]))));
    let t=0;a.forEach((d,i)=>{if(i%2===0&&d>0){const at=t;if(at===0)tap();else setTimeout(tap,at);if(lv===3||(lv===2&&d>=90))setTimeout(tap,at+55)}t+=d;if(lv===1)t=1e9});return true};
  try{Object.defineProperty(navigator,'vibrate',{value:fn,configurable:true,writable:true})}catch(e){try{navigator.vibrate=fn}catch(x){}}
  KK.buzz=p=>{if(KK.vib())navigator.vibrate(p)};
})();
/* ---------- chosen app icon for the Home Screen (web) ---------- */
KK.applyIcon=()=>{const k=KK.get('kk_icon','original');if(!['original','lime','ocean','sunset','mono'].includes(k))return;const href=k==='original'?'apple-touch-icon.png':'icons/'+k+'.png';
  document.querySelectorAll('link[rel="apple-touch-icon"]').forEach(l=>l.href=href);const m=document.querySelector('link[rel="manifest"]');if(m)m.href=k==='original'?'manifest.webmanifest':'manifest-'+k+'.webmanifest'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',KK.applyIcon);else KK.applyIcon();
/* ---------- always up to date: service worker + version check ---------- */
(()=>{if(location.protocol!=='https:'&&location.hostname!=='127.0.0.1')return;
  if('serviceWorker' in navigator)new Promise(r=>document.readyState==='complete'?r():addEventListener('load',()=>r(),{once:true})).then(()=>navigator.serviceWorker.register('sw.js')).then(()=>navigator.serviceWorker.ready).then(async r=>{
    /* storage cleared by the phone? fill it again */
    const n=(await (await caches.open('kaenks-'+KK.VERSION)).keys()).length;if(n<100&&r.active)setTimeout(()=>r.active.postMessage('fill'),4000)}).catch(()=>{});
  const newer=(a,b)=>{a=String(a).split('.').map(Number);b=String(b).split('.').map(Number);for(let i=0;i<3;i++){if((a[i]||0)!==(b[i]||0))return (a[i]||0)>(b[i]||0)}return false};
  KK.hardReload=async()=>{let ok=false;
    try{const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
      if(r){const done=new Promise(res=>navigator.serviceWorker.addEventListener('controllerchange',()=>res(true),{once:true}));const was=navigator.serviceWorker.controller;await r.update();
        ok=(!r.installing&&!r.waiting&&navigator.serviceWorker.controller!==was)||(!!(r.installing||r.waiting)&&await Promise.race([done,new Promise(x=>setTimeout(()=>x(false),20000))]))}}catch(e){}
    if(!ok&&!navigator.serviceWorker)try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}
    const u=new URL(location.href);u.searchParams.set('u',Date.now());location.replace(u.href)};
  /* 6.9.1: calm update screen, like an app launch: icon, thin progress line, one quiet word */
  KK.updScreen=()=>{if(document.getElementById('kkUpd'))return;const L=KK.lang();
    const ic=(document.querySelector('link[rel="apple-touch-icon"]')||{}).href||'apple-touch-icon.png';
    const st=document.createElement('style');st.textContent=`#kkUpd{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;opacity:0;animation:kuIn .35s ease forwards;font:500 13px/1.2 -apple-system,system-ui,"Inter",sans-serif;letter-spacing:.01em;color:rgba(255,255,255,.5)}
#kkUpd img{width:84px;height:84px;border-radius:19px;box-shadow:0 10px 40px rgba(0,0,0,.6),0 0 0 .5px rgba(255,255,255,.12)}
#kkUpd i{display:block;width:112px;height:3px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;position:relative}
#kkUpd i::after{content:"";position:absolute;top:0;bottom:0;left:-40%;width:40%;border-radius:3px;background:#fff;animation:kuBar 1.1s cubic-bezier(.45,0,.25,1) infinite}
@keyframes kuIn{to{opacity:1}}@keyframes kuBar{to{left:100%}}`;
    const d=document.createElement('div');d.id='kkUpd';d.setAttribute('role','status');
    d.innerHTML=`<img src="${ic}" alt=""><i></i><span>${{de:'Wird aktualisiert',tr:'Güncelleniyor',en:'Updating'}[L]||'Updating'}</span>`;
    document.head.appendChild(st);document.body.appendChild(d)};
  let touched=false,waiting=false,ready='';['pointerdown','keydown'].forEach(x=>addEventListener(x,()=>touched=true,{once:true,capture:true}));
  const check=()=>fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{if(!j||!newer(j.v,KK.VERSION))return;
    /* never interrupt a running game: only the home screen reloads, everywhere else the new version is just prepared */
    if(!/(^|\/)(index\.html)?$/.test(location.pathname)||(document.querySelector('.onb')&&touched)){navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});return}
    const go=()=>{let tries=0;try{const d=(sessionStorage.getItem('kk_upd')||'').split('|');if(d[0]===j.v)tries=+d[1]||0}catch(e){}if(tries>=3)return;try{sessionStorage.setItem('kk_upd',j.v+'|'+(tries+1))}catch(e){}KK.updScreen();setTimeout(KK.hardReload,900)},sw=navigator.serviceWorker;
    if(!sw||!sw.controller)return go();
    /* the new version is complete and the phone comes back to the home screen: now is a good moment */
    if(ready===j.v)return go();
    if(waiting)return;waiting=true;const over=()=>{waiting=false;ready=j.v;if(!touched)go()};sw.addEventListener('controllerchange',over,{once:true});
    /* download failed or nothing to download: try again the next time */
    const fail=()=>{waiting=false;sw.removeEventListener('controllerchange',over)};
    sw.getRegistration().then(r=>r?r.update().then(()=>{const w=r.installing||r.waiting;if(w)w.addEventListener('statechange',()=>{if(w.state==='redundant')fail()});else if(ready!==j.v)fail()}):go()).catch(fail)}).catch(()=>{});
  check();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
})();
/* Känks 5: Apple look for every game page (loaded after the page's own styles) */
(()=>{const p=location.pathname;if(/(^|\/)(index\.html)?$/.test(p)||/(lobby|creator|admin|impressum|datenschutz|tv)\.html/.test(p))return;
  const g=(p.match(/([a-z]+)\.html$/)||[])[1];if(g)document.documentElement.dataset.game=g;
  const l=document.createElement('link');l.rel='stylesheet';l.href='apple-games.css?v='+KK.VERSION;KK.cssReady=new Promise(r=>{l.onload=l.onerror=()=>r()});const add=()=>document.head.appendChild(l);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add()})();

/* a face for every player: your own photo or figure, a coloured initial for everyone else */
KK.faceCol=n=>{const P=['#ff2d8f','#22d3ff','#7bd32d','#ffb020','#8a7dff','#ff6b3d','#2ee6a6','#ff4d6d','#4da3ff','#e0b400','#b45cff','#ff8fab','#00cdb4','#ffa94d','#4fcf72','#e879f9'];let h=0;for(const c of String(n))h=(h*31+c.codePointAt(0))>>>0;return P[h%P.length]};
KK.face=n=>{const p=KK.profile()||{},me=p.name&&String(n).toLowerCase()===String(p.name).toLowerCase();let ph='';try{ph=localStorage.getItem('kk_photo')||''}catch(e){}
  const e=String([...String(n||'?')][0]||'?').toUpperCase().replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
  return `<span class="face" style="--c:${KK.faceCol(n)}">${me&&ph?`<img src="${ph}" alt="">`:me&&window.KK_FACES&&KK_FACES.isArt(p.av)?KK_AV(p.av,p.name):!me&&window.KO&&KO.code&&KO.faceOf&&KO.faceOf(n)||e}</span>`};

/* 5.7 sound: one instrument per game – start, buttons, next card, win. Everything is made on the phone, no files. */
KK.sfx=(()=>{const V={touch:['sine',[0,4,7,12],392],rev:['triangle',[12,7,4,0],262],who:['triangle',[0,4,7,12],392],imp:['sawtooth',[0,3,6,12],196],tod:['sine',[0,4,9,14],440],bomb:['square',[0,3,7,10],165],pan:['triangle',[0,5,9,12],349],wave:['sine',[0,7,12,16],330],tabu:['triangle',[0,2,7,9],415],never:['sine',[0,3,7,12],370],rather:['triangle',[0,4,7,11],440],bolt:['square',[0,7,12,19],294],guess:['sine',[0,4,7,12],494],chain:['triangle',[0,5,7,12],330],hot:['sawtooth',[0,3,7,10],220],lie:['sine',[0,1,6,12],262],emoji:['triangle',[0,4,9,12],523],slf:['square',[0,4,7,12],262],draw:['triangle',[0,4,7,9],392],wolf:['sine',[0,3,7,8],196],five:['triangle',[0,7,12,14],349],take:['sawtooth',[0,4,7,12],233]};
  const gid=(Object.entries(KK.GAMES||{}).find(([,v])=>v===location.pathname.split('/').pop())||[])[0],menu=!gid&&/(^|\/)(index|lobby)?(\.html)?$/.test(location.pathname),P=V[gid]||(menu?['sine',[0,4,7,12],466]:null);let ac=null,bus=null;
  const A=()=>{if(!KK.snd())return null;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
      if(!bus||bus.context!==KK.audio.ctx()){bus=ac.createGain();bus.gain.value=.9;const n=Math.floor(ac.sampleRate*1.1),b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}const v=ac.createConvolver();v.buffer=b;const w=ac.createGain();w.gain.value=.22;bus.connect(ac.destination);bus.connect(v);v.connect(w);w.connect(ac.destination)}return ac}catch(e){return null}};
  const note=(f,at,len,vol,type)=>{const a=A();if(!a)return;try{const t=a.currentTime+at,o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*7),t);lp.frequency.exponentialRampToValueAtTime(Math.max(300,f*1.6),t+len);
      o.type=type;o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.003;const g2=a.createGain();g2.gain.value=.28;o.connect(lp);o2.connect(g2);g2.connect(lp);lp.connect(g);g.connect(bus);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.start(t);o2.start(t);o.stop(t+len+.02);o2.stop(t+len+.02)}catch(e){}};
  const hz=i=>P[2]*Math.pow(2,P[1][i]/12),loud={sine:.16,triangle:.15,square:.07,sawtooth:.11};
  const S={start(){if(P)P[1].forEach((_,i)=>note(hz(i),i*.085,.55,loud[P[0]],P[0]))},tap(){if(P)note(hz(0)*2,0,.09,loud[P[0]]*.45,P[0])},card(){if(P){note(hz(1),0,.16,loud[P[0]]*.6,P[0]);note(hz(2),.06,.24,loud[P[0]]*.6,P[0])}},
    win(){if(P){[0,1,2,3,2,3].forEach((k,i)=>note(hz(k)*(i>3?2:1),i*.11,.6,loud[P[0]],P[0]));[0,1,2].forEach(k=>note(hz(k),.72,1.5,loud[P[0]]*.8,P[0]))}}};
  if(P)document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b||b.disabled||b.id==='sSndT')return;if(menu)S.tap();else if(b.id==='go'||b.id==='again')S.start();else if(b.matches('.main,.done,.pri')&&!b.closest('.ks-ov,.sheet'))S.card();else S.tap()},true);
  return S})();

/* 5.5: heart on the start screen of every game (favourites show up on the home screen) */
(()=>{const f=location.pathname.split('/').pop(),id=(Object.entries(KK.GAMES||{}).find(([,v])=>v===f)||[])[0];if(!id)return;
  const run=()=>{const sc=document.getElementById('setup'),hd=document.querySelector('.hdr .wrap');if(!sc||!hd||document.getElementById('kkFav'))return;
    const b=document.createElement('button');b.type='button';b.id='kkFav';b.className='ib glass';const N={de:'Favorit',tr:'Favori',en:'Favourite'}[KK.lang()]||'Favourite';b.setAttribute('aria-label',N);
    const has=()=>KK.json('kk_fav',[]).includes(id);
    const paint=()=>{const on=has();b.setAttribute('aria-pressed',on);b.innerHTML=`<svg width="20" height="20" viewBox="0 0 24 24" fill="${on?'#ff375f':'none'}" stroke="${on?'#ff375f':'currentColor'}" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.3S3.5 15.2 3.5 9.300C3.5 6.6 5.5 4.6 8 4.600c1.7 0 3.1.9 4 2.2.9-1.3 2.3-2.2 4-2.2 2.5 0 4.5 2 4.5 4.7 0 5.9-8.5 11-8.5 11z"/></svg>`};
    b.onclick=()=>{const l=KK.json('kk_fav',[]);KK.set('kk_fav',JSON.stringify(has()?l.filter(x=>x!==id):[...l,id]));paint();try{KK.vib()&&navigator.vibrate&&navigator.vibrate(15)}catch(e){}};
    paint();hd.appendChild(b);
    const vis=()=>{b.classList.toggle('hide',sc.classList.contains('hide'))};vis();setTimeout(vis,400);setTimeout(vis,1500);new MutationObserver(vis).observe(sc,{attributes:true,attributeFilter:['class']})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();

/* 5.7: score chips in one tidy line – the player whose turn it is scrolls into view */
(()=>{const run=()=>document.querySelectorAll('.chipsb,.lv,.chips2').forEach(c=>{const f=()=>{const n=c.querySelector('.now,.on');c.classList.toggle('fits',c.scrollWidth<=c.clientWidth+1);if(n)c.scrollTo({left:n.offsetLeft-c.offsetLeft-(c.clientWidth-n.offsetWidth)/2,behavior:'smooth'})};
  new MutationObserver(f).observe(c,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();

/* 5.9: in the installed iPhone app 100svh is too short by the height of the status bar – use the real screen height */
(()=>{if(!/iPhone/.test(navigator.userAgent))return;const f=()=>{const st=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,H=Math.max(screen.width,screen.height),d=H-innerHeight,r=document.documentElement.style;
  if(st&&innerHeight>innerWidth&&d>=0&&d<90)r.setProperty('--H',H+'px');else r.removeProperty('--H')};f();addEventListener('resize',f);addEventListener('pageshow',f)})();

/* Känks sound (5.9): one audio output per page for everything that makes a sound.
   Games get a stand-in object instead of the real AudioContext: if the iPhone leaves the real one hanging (after a call, Siri,
   Bluetooth, switching apps), the next tap builds a new one and nobody has to notice. Everything runs through one louder output.
   Never keep nodes of your own longer than one sound without checking node.context===KK.audio.ctx(). */
(()=>{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const page=location.pathname.split('/').pop().replace('.html','')||'index',isGame=!/^(index|lobby|creator|datenschutz|escape)$/.test(page);
  let ctx=null,out=null,keep=null,force=isGame||page==='escape',seen=null,rebuilt=-9e9;
  /* games: heard even when the iPhone is on silent. Menus: quiet clicks that leave the music of other apps alone */
  let mic=false;const loud=()=>{try{const w=mic?'play-and-record':force?'playback':'ambient',s=navigator.audioSession;if(s&&s.type!==w)s.type=w}catch(e){}};
  const get=()=>{if(!ctx||ctx.state==='closed'){loud();ctx=new AC();seen=null;
      out=ctx.createGain();out.gain.value=2.6;const c=ctx.createDynamicsCompressor();c.threshold.value=-9;c.knee.value=6;c.ratio.value=14;c.attack.value=.002;c.release.value=.12;const e=ctx.createGain();e.gain.value=.82;out.connect(c);c.connect(e);e.connect(ctx.destination)}return ctx};
  const stand=new Proxy({},{get(_,k){const c=get();if(k==='destination')return out;const v=c[k];return typeof v==='function'?v.bind(c):v},set(_,k,v){get()[k]=v;return true}});
  window.AudioContext=window.webkitAudioContext=function(){get();return stand};
  const resume=()=>{if(ctx&&ctx.state!=='running'&&ctx.state!=='closed'){try{const p=ctx.resume();p&&p.catch&&p.catch(()=>{})}catch(e){}}};
  /* a short wav made on the phone: silence (keeps the media channel open) or the second half of the sound test */
  const wav=(sec,f)=>{const R=22050,n=Math.floor(R*sec),b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
    w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
    if(f)for(let i=0;i<n;i++)v.setInt16(44+i*2,f(i/R)*32000,true);
    const a=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));a.setAttribute('playsinline','');return a};
  /* the silent clip also makes the volume buttons change the game volume instead of the ringer */
  const hold=()=>{if(!IOS||!force)return;if(!keep){keep=wav(1);keep.loop=true}if(keep.paused){const p=keep.play();p&&p.catch&&p.catch(()=>{})}};
  const kick=()=>{const s=ctx.createBufferSource();s.buffer=ctx.createBuffer(1,1,22050);s.connect(ctx.destination);s.start(0)};
  const wake=()=>{
    if(mic)return;/* a tap must not switch the iPhone away from recording */
    if(!KK.snd()&&page!=='escape'){try{keep&&keep.pause()}catch(e){}return}
    if(page==='creator'||page==='datenschutz'||(page==='escape'&&!ctx))return;
    try{loud();get();
      const now=performance.now();
      if(!seen){seen={t:now,ct:ctx.currentTime};kick()}
      else if(now-seen.t>700){
        /* asked to run at the last tap and still standing still: start over with a fresh one */
        if((ctx.state!=='running'||ctx.currentTime-seen.ct<.05)&&now-rebuilt>2500){rebuilt=now;const old=ctx;ctx=null;try{old.close().catch(()=>{})}catch(e){}get();kick()}
        seen={t:now,ct:ctx.currentTime}}
      resume();hold()}catch(e){}};
  ['touchend','pointerup','click','keydown'].forEach(n=>window.addEventListener(n,wake,{capture:true,passive:true}));
  const pause=()=>{seen=null;try{keep&&keep.pause()}catch(e){}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else{resume();if(KK.snd()&&keep)hold()}});
  window.addEventListener('pagehide',pause);window.addEventListener('pageshow',resume);
  KK.audio={ctx:get,
    /* recording (Rückwärts): switches the iPhone to microphone and back */
    mic(on){mic=!!on;try{if(on&&keep)keep.pause()}catch(e){}loud();if(!on){resume();if(KK.snd()&&keep)hold()}},
    /* the output does not start: build a new one */
    fresh(){const old=ctx;ctx=null;try{old&&old.close().catch(()=>{})}catch(e){}get();resume();try{kick()}catch(e){}return ctx},
    /* settings > test sound: first the way the games use, then a normal sound file. Tells what the phone says about it. */
    test(){force=true;loud();get();resume();kick();const t0=ctx.currentTime,a=stand;
      [523,659,784,1047].forEach((f,i)=>{const t=t0+.05+i*.16,o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.start(t);o.stop(t+.32)});
      let file='?';const N=[1047,784,659,523],c=wav(2,x=>{x-=1.1;if(x<0)return 0;const i=Math.min(3,Math.floor(x/.18)),u=x-i*.18;return Math.sin(6.2832*N[i]*x)*Math.exp(-u*9)*Math.min(1,u*200)*.6});
      try{const p=c.play();p&&p.then&&p.then(()=>file='ok',e=>file=e&&e.name||'err')}catch(e){file='err'}
      return new Promise(r=>setTimeout(()=>r({state:ctx.state,runs:ctx.currentTime-t0>.3,file,type:navigator.audioSession?navigator.audioSession.type:'-'}),2300))}};
})();

/* Games are protected against the edge swipe / back gesture: a swipe from the screen edge does nothing,
   and a real "back" asks first instead of throwing everyone out of the game. */
(()=>{const P=location.pathname;if(/(\/|index\.html|tv\.html|admin\.html|creator\.html)$/.test(P))return;
  const T={de:['Spiel verlassen?','Der aktuelle Stand geht verloren.','Weiterspielen','Verlassen'],tr:['Oyundan çıkılsın mı?','Mevcut durum kaybolur.','Oynamaya devam','Çık'],en:['Leave the game?','The current game will be lost.','Keep playing','Leave']};
  const L=()=>T[(window.KK&&KK.lang&&KK.lang())||'de']||T.de;let leaving=false,open=false;
  try{document.documentElement.style.overscrollBehavior='none'}catch(e){}
  document.addEventListener('touchstart',e=>{const t=e.touches&&e.touches[0];if(!t||e.touches.length>1)return;
    if((t.clientX<24||t.clientX>innerWidth-24)&&!(e.target.closest&&e.target.closest('button,a,input,select,textarea,label,[role=button],[contenteditable]')))e.preventDefault()},{passive:false,capture:true});
  const guard=()=>{try{if(!(history.state&&history.state.kkg))history.pushState({kkg:1},'')}catch(e){}};
  const leave=()=>{leaving=true;KK.home()};addEventListener('pageshow',e=>{if(e.persisted)leaving=false});
  const ask=()=>{if(open)return;open=true;const t=L(),w=document.createElement('div');w.className='kgx';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.innerHTML=`<style>.kgx{position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:24px;animation:kgxF .18s}.kgx>div{width:100%;max-width:340px;background:#1c1c1e;border-radius:26px;padding:22px 18px 16px;color:#fff;text-align:center;font-family:var(--sf,system-ui);box-shadow:0 20px 50px rgba(0,0,0,.5)}.kgx b{display:block;font:700 20px/1.25 var(--sf,system-ui)}.kgx p{margin:8px 0 18px;color:rgba(235,235,245,.7);font:400 15px/1.4 var(--sf,system-ui)}.kgx button{display:block;width:100%;min-height:50px;border:0;border-radius:16px;font:600 17px var(--sf,system-ui);margin-top:8px}.kgx .s{background:#fff;color:#000}.kgx .l{background:rgba(120,120,128,.26);color:#ff453a}@keyframes kgxF{from{opacity:0}}</style><div><b>${t[0]}</b><p>${t[1]}</p><button type="button" class="s">${t[2]}</button><button type="button" class="l">${t[3]}</button></div>`;
    document.body.appendChild(w);const done=()=>{w.remove();open=false};w.querySelector('.s').onclick=done;w.querySelector('.l').onclick=()=>{done();leave()};w.onclick=e=>{if(e.target===w)done()}};
  addEventListener('popstate',()=>{if(leaving)return;guard();ask()});
  if(document.readyState==='complete')guard();else addEventListener('load',guard);
})();


/* 6.8 — iOS 26 blurs whatever sits under the status bar. A calm cap in the page's own colour sits there instead,
   so the blur has nothing to smear. The home screen tints it to match the carousel while the hero is visible. */
(()=>{const P=location.pathname;if(/tv\.html$/.test(P))return;
  const mk=()=>{if(document.getElementById('kkCap'))return;const c=document.createElement('div');c.id='kkCap';c.setAttribute('aria-hidden','true');
    c.style.cssText='position:fixed;left:0;right:0;top:0;height:calc(env(safe-area-inset-top) + 30px);z-index:5;pointer-events:none;transition:background-color .3s;'+
      'background:linear-gradient(180deg,var(--capC,var(--base,#07050d)) 0,var(--capC,var(--base,#07050d)) calc(env(safe-area-inset-top) + 2px),rgba(0,0,0,0) 100%)';
    document.body.appendChild(c)};
  let heroC=null;window.KK_CAP=col=>{heroC=col;upd()};
  const upd=()=>{const h=document.getElementById('ahero'),r=document.documentElement;
    if(heroC&&h&&h.offsetParent!==null&&window.scrollY<Math.max(40,h.offsetHeight*.35))r.style.setProperty('--capC',heroC);else if(heroC)r.style.setProperty('--capC','#0b0914');else{const s=document.getElementById('setup');if(s&&s.classList.contains('ks5')&&!s.classList.contains('hide'))r.style.setProperty('--capC','var(--setTop)');else r.style.removeProperty('--capC')}};
  addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});addEventListener('hashchange',()=>setTimeout(upd,50));setInterval(upd,700);
  if(document.body)mk();else addEventListener('DOMContentLoaded',mk)})();

/* 7.4.2 — changing pages.
   KK.go starts one page change and ignores further calls: setting location.href again restarts a running change, which made slow phones hang.
   KK.home goes back to the home screen the player came from. The browser keeps it in memory, so it is there at once, at the same scroll position.
   Without a home screen right before this page (direct link, next game, app restart) it is loaded normally. */
(()=>{let busy=0;
  KK.go=u=>{if(Date.now()-busy<8000)return false;busy=Date.now();location.href=u;return true};
  const steps=()=>{try{const r=new URL(document.referrer),h=new URL('index.html',location.href);if(r.origin!==h.origin||r.pathname!==h.pathname&&r.pathname+'index.html'!==h.pathname||history.length<2)return 0;return history.state&&history.state.kkg?2:1}catch(e){return 0}};
  KK.home=()=>{if(Date.now()-busy<8000)return;const n=steps();if(!n){KK.go('index.html');return}
    busy=Date.now();const t=setTimeout(()=>{location.href='index.html'},1500);addEventListener('pagehide',()=>clearTimeout(t),{once:true});history.go(-n)};
  addEventListener('pageshow',e=>{if(e.persisted)busy=0})})();

/* 7.6 — no scroll bars anywhere; .kknos = this screen fits completely, so it stands still */
(()=>{const c=document.createElement('style');c.textContent='*{scrollbar-width:none!important;-ms-overflow-style:none}*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}html.kknos,html.kknos body{overflow:hidden!important;overscroll-behavior:none;height:100%}';document.head.appendChild(c)})();

/* 7.6 — every screen of a game fits on the phone without scrolling (the start page does this itself in kk-setup.js).
   1. compact (.kkc: smaller picture, score list in two columns), 2. shrink the rest of the way, 3. stand still.
   7.10.2: a screen that would need more than that keeps its normal size and scrolls, so the text stays readable. */
(()=>{if(/(^|\/)(index|lobby|tv|creator|escape|hotel|ward|dolls|touch|impressum|datenschutz)?(\.html)?$/.test(location.pathname.split('/').pop()?'/'+location.pathname.split('/').pop():'/index.html'))return;
  const st=document.createElement('style');st.textContent=`
.kkc .sb,.kkc .board{display:grid!important;grid-template-columns:1fr 1fr;column-gap:0}.kkc .sb li{min-height:42px!important;padding:4px 8px!important;font-size:15px!important;min-width:0;gap:5px!important}
.kkc .sb li .nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px!important;letter-spacing:-.02em}.kkc .sb li .nm small{display:block;font-size:11px;line-height:1.15;overflow:hidden;text-overflow:ellipsis}
.kkc .sb li .r{width:21px!important;height:21px!important;font-size:12px!important}.kkc .sb li b{font-size:14px!important;flex:none}.kkc .sb li .plus{margin:0!important;font-size:12px!important}
.sb li:first-child .r{background:linear-gradient(180deg,#ffd60a,#ff9f0a)!important;color:#000!important}
.kkc .votes:not(:has(.opts)){grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:8px!important}.kkc .votes:not(:has(.opts)) .vr{min-width:0;min-height:40px;padding:4px 10px 4px 8px!important;gap:6px}.kkc .votes:not(:has(.opts)) .nm{font-size:14px!important}
.kkc .res.glass{padding:12px 18px!important;margin-top:6px!important}.kkc .res.glass #rM{width:84px!important;margin-top:-4px!important}.kkc .res.glass .big2{font-size:32px!important}.kkc .res.glass p{margin-top:4px!important;font-size:15px!important}.kkc .res.glass .w{margin-top:10px!important;padding:8px!important}.kkc .res.glass .w b{font-size:20px!important}
@media (max-width:340px){.kkc .sb li .r{display:none!important}}
.kkz .kp-main{position:static!important;background:none!important;padding-bottom:0!important}
.kkz .nx8{margin-bottom:14px}.kkc .nextc{padding-block:12px!important}.kkc #nArt svg,.kkc #nArt img{width:96px!important;height:96px!important}
.kkc .steps{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;justify-content:center;gap:6px!important}.kkc .steps li{width:auto!important;min-height:36px!important;padding:2px 10px!important;font-size:13px!important}
.kkc [id$=Art]:not(#nArt){max-width:112px!important}`;document.head.appendChild(st);
  const R=document.documentElement,seen=e=>e.offsetWidth>0&&!e.classList.contains('hide'),MIN=.6;let cur=null,t=0,last=0;
  const clear=e=>{if(!e)return;e.classList.remove('kkc','kkz');e.style.removeProperty('scale');e.style.removeProperty('transform-origin');e.style.removeProperty('margin-bottom')};
  const fit=()=>{t=0;last=performance.now();const S=document.getElementById('setup');if(S&&seen(S)){clear(cur);cur=null;return}
    if(document.activeElement&&/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))return; /* the keyboard is open */
    const e=[...document.querySelectorAll('main,section')].filter(x=>x!==S&&seen(x)&&getComputedStyle(x).position!=='fixed'&&!(x.parentElement.closest('main,section')&&seen(x.parentElement.closest('main,section'))))[0];
    clear(cur);cur=e;if(!e){R.classList.remove('kknos');return}
    const y=scrollY;R.classList.remove('kknos');const H=innerHeight,top=()=>e.getBoundingClientRect().top+scrollY,over=()=>document.scrollingElement.scrollHeight-H;
    let o=over();if(o>8){e.classList.add('kkc');o=over()}
    let ok=o<=8;
    if(!ok){/* real end of the content: the minimum height of a screen is no reason to shrink it */
      e.style.setProperty('min-height','0','important');const T=top(),h=e.offsetHeight,z=(H-T-4)/h;e.style.removeProperty('min-height');
      if(z>=1)ok=true;else if(z>=(e.querySelector('.vr')?.85:e.querySelector('.awc,.steps li')?.8:MIN)){const k=z;ok=true;e.classList.add('kkz');e.style.transformOrigin='50% 0';e.style.scale=k.toFixed(3);e.style.marginBottom=-Math.ceil(e.offsetHeight*(1-k))+'px'}}
    R.classList.toggle('kknos',ok);if(!ok&&y)scrollTo(0,y)};
  /* right away when the screen changes, otherwise at most five times a second */
  const later=()=>{if(!t)t=setTimeout(fit,Math.max(0,200-(performance.now()-last)))};
  const start=()=>{new MutationObserver(m=>{if(m.some(x=>x.type==='attributes'&&/^(MAIN|SECTION)$/.test(x.target.tagName)&&(x.oldValue||'').split(' ').includes('hide')!==x.target.classList.contains('hide'))){clearTimeout(t);fit()}else if(m.some(x=>x.type==='childList'))later()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
    addEventListener('resize',later);document.addEventListener('focusout',()=>setTimeout(later,250));fit()};
  if(document.body&&document.readyState!=='loading')start();else addEventListener('DOMContentLoaded',start)})();
