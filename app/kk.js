/* Känks shared: version, global settings, shared players, stats, achievements, party mode */
window.KK={
  VERSION:'3.5.1',
  /* Känks social accounts – change here when the real handles exist */
  SOCIAL:{tiktok:'https://www.tiktok.com/@kaenks.app',instagram:'https://www.instagram.com/kaenks.app',tiktokH:'@kaenks.app',instagramH:'@kaenks.app'},
  profile(){try{return JSON.parse(localStorage.getItem('kk_profile')||'null')}catch(e){return null}},
  setProfile(p){KK.set('kk_profile',JSON.stringify(p))},
  get(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,v)}catch(e){}},
  json(k,d){try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}},
  lang(){const l=KK.get('kk_lang','');return ['de','tr','en'].includes(l)?l:((navigator.language||'de').slice(0,2)==='tr'?'tr':(navigator.language||'de').slice(0,2)==='en'?'en':'de')},
  snd(){return KK.get('kk_sound','1')!=='0'},
  vib(){return KK.get('kk_vib','1')!=='0'},
  players(){try{const p=JSON.parse(localStorage.getItem('kk_players')||'null');return Array.isArray(p)?p.filter(x=>typeof x==='string'&&x.trim()).slice(0,16):null}catch(e){return null}},
  setPlayers(a){KK.set('kk_players',JSON.stringify((a||[]).slice(0,16)))},

  /* ---------- all games (id → page) ---------- */
  GAMES:{hot:'hot.html',wave:'wave.html',bolt:'blitz.html',guess:'guess.html',emoji:'emoji.html',lie:'lie.html',chain:'chain.html',rather:'rather.html',never:'never.html',who:'who.html',bomb:'bomb.html',imp:'impostor.html',pan:'pantomime.html',tabu:'psst.html',tod:'tod.html'},

  /* ---------- custom words (used by Impostor & Wer bin ich?) ---------- */
  custom(){const a=KK.json('kk_custom',[]);return Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.trim()).slice(0,200):[]},
  setCustom(a){KK.set('kk_custom',JSON.stringify((a||[]).slice(0,200)))},

  /* ---------- stats ---------- */
  stats(){return Object.assign({total:0,games:{},players:{},days:[],maxP:0,parties:0},KK.json('kk_stats',{}))},
  _last:{},
  record(game,o){
    o=o||{};const now=Date.now();
    if(KK._last[game]&&now-KK._last[game]<4000)return;   // ignore re-renders of the same result
    KK._last[game]=now;KK._lastRec={game,players:(o.players||[]).slice(),winners:(o.winners||[]).slice()};
    const s=KK.stats(),ps=(o.players||[]).filter(Boolean),ws=(o.winners||[]).filter(Boolean);
    s.total++;s.games[game]=(s.games[game]||0)+1;s.maxP=Math.max(s.maxP||0,ps.length);
    const d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(!s.days.includes(day))s.days=s.days.concat(day).slice(-60);
    if(d.getHours()<5)s.night=1;
    ps.forEach(n=>{const p=s.players[n]||(s.players[n]={g:0,w:0});p.g++});
    ws.forEach(n=>{const p=s.players[n]||(s.players[n]={g:0,w:0});p.w++});
    KK.set('kk_stats',JSON.stringify(s));
    KK.partyStep(game,ps,ws);KK.dailyWeekly(game);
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
    if(fresh.length){KK.set('kk_ach',JSON.stringify(have));fresh.forEach(([id,ic],i)=>setTimeout(()=>KK.toast(`${ic}  ${KK.ACHT[L].unlocked}: ${KK.ACHT[L][id][0]}`),900+i*3100))}
    return fresh},

  /* ---------- toast ---------- */
  toast(msg){let el=document.getElementById('kkToast');
    if(!el){el=document.createElement('div');el.id='kkToast';el.style.cssText='position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translate(-50%,-140%);z-index:999;max-width:92vw;padding:12px 18px;border-radius:999px;color:#fff;font:700 14px/1.3 Inter,system-ui,sans-serif;background:linear-gradient(180deg,rgba(60,44,90,.85),rgba(26,18,40,.9));border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 14px 34px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);transition:transform .45s cubic-bezier(.2,1.3,.4,1);text-align:center;pointer-events:none';document.body.appendChild(el)}
    el.textContent=msg;requestAnimationFrame(()=>{el.style.transform='translate(-50%,0)'});clearTimeout(KK._tt);KK._tt=setTimeout(()=>{el.style.transform='translate(-50%,-140%)'},2800)},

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
    document.body.appendChild(el)}
};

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
(()=>{if(location.protocol!=='https:')return;
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  const newer=(a,b)=>{a=String(a).split('.').map(Number);b=String(b).split('.').map(Number);for(let i=0;i<3;i++){if((a[i]||0)!==(b[i]||0))return (a[i]||0)>(b[i]||0)}return false};
  KK.hardReload=async()=>{try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}
    try{const rs=navigator.serviceWorker?await navigator.serviceWorker.getRegistrations():[];await Promise.all(rs.map(r=>r.update().catch(()=>{})))}catch(e){}
    const u=new URL(location.href);u.searchParams.set('u',Date.now());location.replace(u.href)};
  const check=()=>fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{if(!j||!newer(j.v,KK.VERSION))return;
    let done='';try{done=sessionStorage.getItem('kk_upd')||''}catch(e){}if(done===j.v)return;try{sessionStorage.setItem('kk_upd',j.v)}catch(e){}
    const L=KK.lang();KK.toast({de:'⚡ Update auf '+j.v+' wird geladen …',tr:'⚡ '+j.v+' güncellemesi yükleniyor …',en:'⚡ Loading update '+j.v+' …'}[L]);setTimeout(KK.hardReload,900)}).catch(()=>{});
  check();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
})();
