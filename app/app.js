(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TXT=window.QC_TXT,WORDS=window.QC_WORDS,CN=window.QC_CATS,LANGS=['tr','de','en'];
const COL=['#ff3b30','#007aff','#34c759','#af52de','#ff9500','#ff2d8f','#22d3ff','#c6ff3d','#ffcc00','#5856d6','#00c7be','#ff6b3d','#b45cff','#30d158','#64d2ff','#ff375f'];
const AVS=['🦁','🐬','🐸','🦄','🐺','🦊','🐼','🐯','🦅','🐙','🐝','🔥','⚡','🚀','👑','🎬','⭐','🍕'];
const LOGO='<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b6dff"/><stop offset=".55" stop-color="#b44fd8"/><stop offset="1" stop-color="#19c9a8"/></linearGradient></defs><rect width="120" height="120" rx="27" fill="#07070c"/><rect width="120" height="120" rx="27" fill="url(#lg)" opacity=".55"/><circle cx="60" cy="60" r="37" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.6)" stroke-width="1.5"/><circle cx="60" cy="60" r="44" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="3"/><circle cx="60" cy="60" r="44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="276" stroke-dashoffset="75" transform="rotate(-90 60 60)"/><path d="M53 46v28l22-14z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>';
const MIC={mime:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M8.8 14.5c2 1.8 4.4 1.8 6.4 0"/></svg>',talk:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 5h16v10H10l-5 4v-4H4z"/></svg>',draw:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>'};
const STAR='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
const LOCK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
document.querySelectorAll('[data-logo]').forEach(e=>e.innerHTML=window.KK_ART?KK_ART('pan'):LOGO);

/* ---------- state ---------- */
const nav=(navigator.language||'de').slice(0,2);
const L0=LANGS.includes(nav)?nav:'en';
const DEF={lang:L0,sub:L0==='tr'?'de':L0==='de'?'tr':'none',players:[],teams:TXT[L0].defT.slice(),avs:['🦁','🐬','🐸','🦄'],tc:2,time:60,rounds:3,pass:0,cats:Object.keys(WORDS),mode:'mime',diff:'x',kids:false,blitz:false,joker:true,bonus:true,wish:false,snd:'beep',skin:'glass',fs:'n',ai:true,used:[],lists:[],le:0,stat:{games:0,words:0,modes:{}},pst:{},ach:{},hist:[]};
let S;
try{const v=localStorage.getItem('qc_v6');
  if(v)S=Object.assign({},DEF,JSON.parse(v));
  else{const o=JSON.parse(localStorage.getItem('ss_v5')||'{}');S=Object.assign({},DEF);
    ['players','teams','tc','time','rounds','pass','used','ai','lang'].forEach(k=>{if(o[k]!=null)S[k]=o[k]});
    if(o.sound===false)S.snd='off';
    if(Array.isArray(o.custom)&&o.custom.length)S.lists=[{n:TXT[S.lang].defList,w:o.custom,on:true}];
    S.sub=S.lang==='tr'?'de':S.lang==='de'?'tr':'none'}
}catch(e){S=JSON.parse(JSON.stringify(DEF))}
try{const kl=localStorage.getItem('kk_lang');if(LANGS.includes(kl)&&kl!==S.lang){if(S.sub===kl)S.sub=S.lang;S.teams=(S.teams||[]).map((n,i)=>LANGS.some(l=>TXT[l].defT[i]===n)?TXT[kl].defT[i]:n);S.lang=kl}}catch(e){}
if(!LANGS.includes(S.lang))S.lang='de';
S.cats=(S.cats||[]).filter(c=>WORDS[c]);if(!S.cats.length&&!S.lists.length)S.cats=Object.keys(WORDS);
while(S.teams.length<4)S.teams.push(TXT[S.lang].defT[S.teams.length]);
while(S.avs.length<4)S.avs.push(AVS[S.avs.length]);
['stat','pst','ach'].forEach(k=>{if(!S[k]||typeof S[k]!=='object')S[k]=JSON.parse(JSON.stringify(DEF[k]))});
if(!S.stat.modes)S.stat.modes={};if(!Array.isArray(S.hist))S.hist=[];if(!Array.isArray(S.lists))S.lists=[];
if(window.KK){const sp=KK.players();if(sp){const keep=S.players.filter(p=>sp.includes(p.n));sp.forEach(n=>{if(!keep.some(p=>p.n===n)){const c=Array(Math.max(1,S.tc)).fill(0);keep.forEach(p=>c[p.t%Math.max(1,S.tc)]++);keep.push({n,t:S.tc>0?c.indexOf(Math.min(...c)):0})}});keep.sort((x,y)=>sp.indexOf(x.n)-sp.indexOf(y.n));S.players=keep}}
const save=()=>{try{localStorage.setItem('qc_v6',JSON.stringify(S))}catch(e){}if(window.KK)KK.setPlayers(S.players.map(p=>p.n))};
const t=(k,o)=>{let s=TXT[S.lang][k];if(s==null)s=TXT.de[k];if(s==null)s=k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const cname=(c,w)=>c==='own'?((w&&w.ln)||t('ownCat')):(CN[c]?CN[c][LANGS.indexOf(S.lang)]:c);
const main=w=>w[S.lang]||w.tr||w.de||w.en||'';
const other=w=>{if(S.sub==='none')return'';const o=w[S.sub],m=main(w);return o&&o!==m?o:''};
const key=w=>(w.tr||w.de||w.en||'').toLowerCase();
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let G=null,timer=null,SAMPLE=null,VIEW='home';

/* ---------- look ---------- */
function applySkin(){
  const r=document.documentElement;
  if(S.skin==='glass')delete r.dataset.skin;else r.dataset.skin=S.skin;
  if(S.fs==='l')r.dataset.fs='l';else delete r.dataset.fs;
  const sn=$('snow');sn.classList.toggle('hide',S.skin!=='xmas');
  if(S.skin==='xmas'&&!sn.childElementCount)sn.innerHTML=Array.from({length:42},()=>{const s=2+Math.random()*5;return `<i style="left:${(Math.random()*100).toFixed(1)}%;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;opacity:${(.35+Math.random()*.55).toFixed(2)};animation-duration:${(7+Math.random()*9).toFixed(1)}s;animation-delay:-${(Math.random()*14).toFixed(1)}s"></i>`}).join('');
}
const gameName=()=>S.lang==='en'?'Charades':'Quiet Cinema';
function applyLang(){
  document.documentElement.lang=S.lang;document.title=gameName();
  document.querySelectorAll('[data-gn]').forEach(e=>e.textContent=gameName());
  document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===S.lang));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));
  document.querySelectorAll('[data-tc]').forEach(b=>b.textContent=b.dataset.tc==='0'?'👤 '+t('solo'):b.dataset.tc+' '+t('n'));
}

/* ---------- words ---------- */
let PARSED=null;
function parsed(){if(PARSED)return PARSED;PARSED={};for(const c in WORDS){PARSED[c]={};for(const l of['e','m','h'])PARSED[c][l]=(WORDS[c][l]||'').split(';').filter(Boolean).map(x=>{const[tr,de,en]=x.split('|');return{tr,de,en,c,l}})}return PARSED}
function activeCats(){return S.cats.filter(c=>!(S.kids&&c==='idiom'))}
function allWords(){
  const P=parsed(),lv=S.kids?['e']:S.diff==='x'?['e','m','h']:[S.diff];let out=[];
  activeCats().forEach(c=>lv.forEach(l=>out=out.concat(P[c][l])));
  S.lists.forEach(li=>{if(li.on)li.w.forEach(x=>{const[a,b,c]=x.split('=').map(y=>(y||'').trim());if(a)out.push({tr:a,de:b||'',en:c||'',c:'own',ln:li.n})})});
  return out;
}
function pool(){const all=allWords();let p=all.filter(x=>!S.used.includes(key(x)));if(!p.length){const ks=new Set(all.map(key));S.used=S.used.filter(u=>!ks.has(u));save();p=all.slice()}return shuffle(p)}

/* ---------- setup ---------- */
function segsOn(){document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)))}
function renderSetup(){
  applyLang();segsOn();
  document.querySelectorAll('[data-tc]').forEach(b=>b.classList.toggle('on',+b.dataset.tc===S.tc));
  document.querySelectorAll('input.sw[data-t]').forEach(i=>i.checked=!!S[i.dataset.t]);
  $('modeHint').textContent=t('mh_'+S.mode);
  if(S.tc>0)S.players.forEach(p=>{if(p.t>=S.tc)p.t=p.t%S.tc});else S.players.forEach(p=>p.t=0);
  if(S.tc===0){$('tList').innerHTML=`<div class="team" style="--c:#8a7dff"><div class="th"><div class="tn"><b style="font-size:16px">👤 ${esc(t('soloBox'))}</b></div><span class="cnt">${S.players.length} ${esc(t('players'))}</span></div><p class="sub" style="margin:6px 0 8px;font-size:13px;opacity:.8">${esc(t('soloH'))}</p>
    <div class="ps">${S.players.map((p,i)=>`<span class="pl"><button class="nm" type="button">${esc(p.n)}</button><button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('')||`<span class="cnt">${esc(t('none'))}</span>`}</div>
    <form class="add" data-add="0"><input placeholder="${esc(t('ph'))}" maxlength="60" autocomplete="off"><button class="plus" type="submit" aria-label="${esc(t('add'))}">+</button></form></div>`}
  else $('tList').innerHTML=Array.from({length:S.tc},(_,k)=>{const ps=S.players.map((p,i)=>[p,i]).filter(([p])=>p.t===k);
    return `<div class="team" style="--c:${COL[k]}"><div class="th"><div class="tn"><button type="button" class="av" data-av="${k}" aria-label="${esc(t('avTip'))}">${S.avs[k]}</button><input data-tn="${k}" value="${esc(S.teams[k])}" maxlength="18" placeholder="${esc(t('tnPh'))}" aria-label="${esc(t('tnPh'))} ${k+1}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></div><span class="cnt">${ps.length} ${esc(t('players'))}</span></div>
    <div class="ps">${ps.map(([p,i])=>`<span class="pl"><button class="nm" data-mv="${i}">${esc(p.n)}</button><button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('')||`<span class="cnt">${esc(t('none'))}</span>`}</div>
    <form class="add" data-add="${k}"><input placeholder="${esc(t('ph'))}" maxlength="60" autocomplete="off" aria-label="${esc(S.teams[k])}"><button class="plus" type="submit" aria-label="${esc(t('add'))}">+</button></form></div>`}).join('');
  $('cats').innerHTML=Object.keys(WORDS).map(c=>`<button class="pill" data-cat="${c}" aria-pressed="${S.cats.includes(c)}">${esc(cname(c))}</button>`).join('');
  if(S.le>=S.lists.length)S.le=Math.max(0,S.lists.length-1);
  $('lists').innerHTML=S.lists.map((l,i)=>`<button class="pill${i===S.le?' ed':''}" data-li="${i}" aria-pressed="${!!l.on}">${esc(l.n||'—')} · ${l.w.length}</button>`).join('')+`<button class="pill" id="newL">${esc(t('newList'))}</button>`;
  const L=S.lists[S.le];
  $('led').innerHTML=L?`<div class="row"><input id="lName" value="${esc(L.n)}" maxlength="24" placeholder="${esc(t('listName'))}" aria-label="${esc(t('listName'))}"><button class="del" id="lDel">${esc(t('delList'))}</button></div>
    <div class="row"><label for="lOn" style="flex:1;font-weight:600">${esc(t('listUse'))}</label><input type="checkbox" class="sw" id="lOn" ${L.on?'checked':''}></div>
    <form class="add" id="lAdd"><input id="lw" placeholder="${esc(t('listWordPh'))}" autocomplete="off" aria-label="${esc(t('listWordPh'))}"><button class="plus" type="submit" aria-label="${esc(t('add'))}">+</button></form>
    <div class="chips">${L.w.map((w,i)=>`<span class="chip">${esc(w)}<button class="x" data-lw="${i}" aria-label="×">×</button></span>`).join('')}</div>`:'';
  $('aiBox').classList.toggle('hide',!(window.claude&&claude.use));
  $('ai').checked=S.ai&&!!SAMPLE;$('ai').disabled=!SAMPLE;$('aiSub').textContent=SAMPLE?t('aiOn'):t('aiNA');
  $('sum').textContent=`${T()} ${t('secs')} · ${S.rounds} ${t('rnd')}`;
  paintTeams();renderHome();save();
}
/* start screen: one line per team, a tap opens the names */
let q7s=null;
function paintTeams(){const box=$('q7t');if(!box||!KK.setupSheet)return;if(!q7s){q7s=KK.setupSheet(t('players'),[$('q7g')]);box.onclick=e=>{const c=e.target.closest('[data-c]');if(c){S.tc=+c.dataset.c;renderSetup();return}if(e.target.closest('.tr'))q7s.open()}}
  const ch='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  const row=(c,a,n,ps,min)=>`<button type="button" class="tr" style="--c:${c}"><span class="a">${a}</span><span class="x"><b>${esc(n)}</b><small class="${ps.length<min?'low':''}">${ps.length?esc(ps.map(p=>p.n).join(', ')):esc(t('none'))}</small></span>${ch}</button>`;
  box.innerHTML=`<div class="seg tcr">${[0,2,3,4].map(n=>`<button type="button" data-c="${n}" class="${n===S.tc?'on':''}">${n?n+' Teams':'Solo'}</button>`).join('')}</div>`+(S.tc===0?row('#8a7dff','👥',t('players')+' · '+S.players.length,S.players,2):Array.from({length:S.tc},(_,k)=>row(COL[k],S.avs[k],S.teams[k],S.players.filter(p=>p.t===k),2)).join(''))}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b||b.dataset.lang===S.lang)return;const old=S.lang,nw=b.dataset.lang;
  S.teams=S.teams.map((n,i)=>LANGS.some(l=>TXT[l].defT[i]===n)?TXT[nw].defT[i]:n);if(S.sub===nw)S.sub=old;S.lang=nw;try{localStorage.setItem('kk_lang',nw)}catch(e){}renderSetup();rerenderView()};
$('tList').onsubmit=e=>{e.preventDefault();const f=e.target.closest('[data-add]');if(!f)return;const k=+f.dataset.add,inp=f.querySelector('input');
  const names=inp.value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean);if(!names.length)return;let msg='';
  for(const v of names){if(S.players.some(p=>p.n.toLowerCase()===v.toLowerCase())){msg=`"${v}" ${t('dup')}`;continue}if(S.players.length>=16){msg={de:'Maximal 16 Spieler',tr:'En fazla 16 oyuncu',en:'16 players at most'}[KK.lang()];break}S.players.push({n:v,t:k})}
  $('err').textContent=msg;renderSetup();const ni=document.querySelector(`[data-add="${k}"] input`);ni&&ni.focus()};
$('tList').onclick=e=>{const d=e.target.closest('[data-del]');if(d){S.players.splice(+d.dataset.del,1);renderSetup();return}
  const m=e.target.closest('[data-mv]');if(m&&S.tc>0){const p=S.players[+m.dataset.mv];p.t=(p.t+1)%S.tc;renderSetup();return}
  const a=e.target.closest('[data-av]');if(a){const k=+a.dataset.av;let j=AVS.indexOf(S.avs[k]);do{j=(j+1)%AVS.length}while(S.avs.slice(0,S.tc).some((v,q)=>q!==k&&v===AVS[j]));S.avs[k]=AVS[j];renderSetup()}};
$('tList').oninput=e=>{const i=e.target.dataset.tn;if(i!=null){S.teams[i]=e.target.value;save()}};
$('tCount').onclick=e=>{const b=e.target.closest('[data-tc]');if(!b)return;S.tc=+b.dataset.tc;renderSetup()};
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;if(['skin','fs'].includes(g.dataset.k))applySkin();renderSetup()});
document.querySelectorAll('input.sw[data-t]').forEach(i=>i.onchange=()=>{S[i.dataset.t]=i.checked;renderSetup()});
$('shuf').onclick=()=>{if(S.tc===0){S.players=shuffle(S.players.slice())}else shuffle([...S.players]).forEach((p,i)=>p.t=i%S.tc);renderSetup()};
$('clr').onclick=()=>{S.players=[];renderSetup()};
$('cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;const c=b.dataset.cat;S.cats=S.cats.includes(c)?S.cats.filter(x=>x!==c):[...S.cats,c];renderSetup()};
$('lists').onclick=e=>{if(e.target.closest('#newL')){S.lists.push({n:`${t('defList')} ${S.lists.length+1}`,w:[],on:true});S.le=S.lists.length-1;renderSetup();const n=$('lw');n&&n.focus();return}
  const b=e.target.closest('[data-li]');if(b){S.le=+b.dataset.li;renderSetup()}};
$('led').oninput=e=>{if(e.target.id==='lName'&&S.lists[S.le]){S.lists[S.le].n=e.target.value;save();const p=document.querySelector(`[data-li="${S.le}"]`);if(p)p.textContent=`${e.target.value||'—'} · ${S.lists[S.le].w.length}`}};
$('led').onchange=e=>{if(e.target.id==='lOn'&&S.lists[S.le]){S.lists[S.le].on=e.target.checked;renderSetup()}};
$('led').onclick=e=>{const L=S.lists[S.le];if(!L)return;if(e.target.closest('#lDel')){S.lists.splice(S.le,1);S.le=0;renderSetup();return}
  const x=e.target.closest('[data-lw]');if(x){L.w.splice(+x.dataset.lw,1);renderSetup()}};
$('led').onsubmit=e=>{e.preventDefault();const L=S.lists[S.le];if(!L)return;$('lw').value.split(',').map(s=>s.trim()).filter(Boolean).forEach(w=>{if(!L.w.includes(w))L.w.push(w)});renderSetup();const n=$('lw');n&&n.focus()};
$('ai').onchange=e=>{S.ai=e.target.checked;save()};

/* ---------- navigation ---------- */
const VIEWS=['home','setup','turn','load','play','end','over'];
/* the cover page only appears when there is a game to continue */
const start0=()=>loadG()?'home':'setup';
function show(id){VIEW=id;VIEWS.forEach(x=>$(x).classList.toggle('hide',x!==id));$('back').classList.remove('hide');if(id!=='over')$('conf').innerHTML='';if(id==='home')renderHome();window.scrollTo(0,0)}
const GK='qc_game';
function saveG(){try{if(G){const{w,fetching,...rest}=G;localStorage.setItem(GK,JSON.stringify(rest))}}catch(e){}}
function loadG(){try{const g=JSON.parse(localStorage.getItem(GK)||'null');return g&&Array.isArray(g.teams)&&Array.isArray(g.deck)?g:null}catch(e){return null}}
function clearG(){try{localStorage.removeItem(GK)}catch(e){}}
function renderHome(){const g=loadG();$('hCont').classList.toggle('hide',!g);if(g){const tm=g.sd?g.teams[g.sd.q[g.sd.i]]:g.teams[g.turn%g.teams.length];$('hContSub').textContent=tm?`${tm.av||''} ${tm.n} · ${t('round')} ${Math.min(g.rounds||S.rounds,Math.floor(g.turn/g.teams.length)+1)} / ${g.rounds||S.rounds}`:''}}
function openSheet(id){$(id).classList.remove('hide');const b=$(id).querySelector('button');b&&b.focus({preventScroll:true})}
function closeSheet(id){$(id).classList.add('hide')}
$('helpB').onclick=$('sHelp5').onclick=$('hHelp').onclick=()=>{if(VIEW==='play')pause();openSheet('help')};
$('helpOk').onclick=()=>closeSheet('help');
['help','quit','stats','shareS'].forEach(id=>$(id).addEventListener('click',e=>{if(e.target.id===id)closeSheet(id)}));
$('qNo').onclick=()=>closeSheet('quit');
$('qYes').onclick=()=>{closeSheet('quit');clearInterval(timer);$('cd').classList.add('hide');$('pz').classList.add('hide');G=null;clearG();wake(false);show(start0())};
document.addEventListener('keydown',e=>{if(e.key==='Escape')['help','quit','stats','shareS'].forEach(closeSheet)});
$('back').onclick=()=>{if(VIEW===start0()||VIEW==='home'){KK.home();return}if(['turn','play','end','load'].includes(VIEW)&&G){if(VIEW==='play')pause();openSheet('quit')}else{if(VIEW==='over')G=null;show(start0())}};
$('hNew').onclick=()=>{renderSetup();show('setup')};
$('hCont').onclick=()=>{const g=loadG();if(!g)return renderHome();G=Object.assign(g,{fetching:false,paused:false,cd:false});wake(true);if(Array.isArray(G.log)&&G.log.length&&G.atEnd){const tm=cur();$('eTeam').textContent=`${tm.av||''} ${tm.n}`;$('eTeam').style.color=tm.c;renderEnd();show('end');return}showTurn(false)};
$('sStats5').onclick=$('hStats').onclick=()=>{renderStats(STAB);openSheet('stats')};
$('statsOk').onclick=()=>closeSheet('stats');
$('shareOk').onclick=()=>closeSheet('shareS');

/* ---------- device ---------- */
let wl=null;async function wake(on){try{if(on&&!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}else if(!on&&wl){await wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else if(G)wake(true)});
function buzz(p){if((!window.KK||KK.vib())&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
let ac=null;
function actx(){if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}
function tone(f,d,type,v,delay){if(S.snd==='off'||(window.KK&&!KK.snd()))return;try{const a=actx(),o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(v||.12,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function thump(v,delay){if(S.snd==='off'||(window.KK&&!KK.snd()))return;try{const a=actx(),o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+(delay||0);o.frequency.setValueAtTime(150,t0);o.frequency.exponentialRampToValueAtTime(45,t0+.18);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+.25);o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+.3)}catch(e){}}
const SFX={start(){tone(880,.22)},count(){tone(520,.12)},ok(){tone(988,.08);tone(1319,.14,'sine',.1,.07)},pass(){tone(330,.1,'triangle',.08)},
  sec(s){if(S.snd==='beep'&&s<=5)tone(880,.08);else if(S.snd==='tick'&&s<=10)tone(s<=3?1600:1200,.03,'square',.05);else if(S.snd==='drum'&&s<=10)thump(s<=3?.7:.4)},
  end(){if(S.snd==='drum'){thump(.8);thump(.8,.15);thump(.9,.3)}else if(S.snd==='tick')tone(440,.6,'triangle',.15);else tone(220,.5)},
  win(){[660,880,1175,1568].forEach((f,i)=>tone(f,.25,'sine',.12,i*.13))},joker(){[700,1000,1400].forEach((f,i)=>tone(f,.1,'sine',.1,i*.06))}};
/* preview the countdown sound when choosing it */
{const sg=document.querySelector('.seg[data-k="snd"]');if(sg)sg.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;setTimeout(()=>{if(S.snd==='off')return;[3,2,1].forEach((x,k)=>setTimeout(()=>SFX.sec(x),k*450));setTimeout(()=>SFX.end(),1400)},30)})}

/* ---------- achievements ---------- */
const toastQ=[];let toasting=false;
function unlock(id){if(S.ach[id])return;S.ach[id]=Date.now();save();toastQ.push(id);if(!toasting)nextToast()}
function nextToast(){const id=toastQ.shift();if(!id){toasting=false;return}toasting=true;$('toastT').textContent=t('ach')[id][0];$('toast').classList.add('show');tone(1319,.12,'sine',.08);setTimeout(()=>{$('toast').classList.remove('show');setTimeout(nextToast,450)},2600)}
let STAB='a';
$('stTabs').onclick=e=>{const b=e.target.closest('[data-st]');if(b){STAB=b.dataset.st;renderStats(STAB)}};
function renderStats(tab){
  $('stTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.st===tab));
  const A=t('ach'),ids=Object.keys(A),loc=({tr:'tr-TR',de:'de-AT',en:'en-GB'})[S.lang];let h='';
  if(tab==='a'){const n=ids.filter(i=>S.ach[i]).length;h=`<p class="prog">${esc(t('achProg',{a:n,b:ids.length}))}</p><div class="achs">${ids.map(i=>`<div class="ach${S.ach[i]?' on':''}"><span class="ai">${S.ach[i]?STAR:LOCK}</span><b>${esc(A[i][0])}</b><small>${esc(A[i][1])}</small></div>`).join('')}</div>`}
  else if(tab==='p'){const ps=Object.entries(S.pst).sort((a,b)=>b[1].w-a[1].w||b[1].v-a[1].v);h=ps.length?`<ul class="plist">${ps.map(([n,p],i)=>`<li><span class="r">${i+1}</span><span><b>${esc(n)}</b><small>${esc(t('pStat',{g:p.g,w:p.w,m:p.m,v:p.v}))}</small></span></li>`).join('')}</ul>`:`<p class="empty">${esc(t('noData'))}</p>`}
  else{h=S.hist.length?`<ul class="hist">${S.hist.map(x=>{const d=new Date(x.d);return `<li><div class="d">${esc(d.toLocaleDateString(loc,{day:'numeric',month:'short',year:'numeric'}))} · ${esc(d.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit'}))}</div><div class="w">${esc(x.w?t('won',{n:x.w}):t('tie'))}</div><div class="sc">${x.t.map(y=>`${esc(y.av||'')} ${esc(y.n)} ${y.s}`).join(' · ')}</div></li>`}).join('')}</ul>`:`<p class="empty">${esc(t('noData'))}</p>`}
  $('stBody').innerHTML=h;
}

/* ---------- AI ---------- */
async function fetchAI(n){
  if(!SAMPLE||!S.ai||!activeCats().length)return[];
  const cats=activeCats().map(c=>`${c} (${CN[c][1]})`).join(', ');
  const lvl=S.kids?'sehr leicht, für Kinder':({e:'leicht',m:'mittelschwer',h:'schwer',x:'gemischt leicht bis schwer'})[S.diff];
  const prompt=`Du erstellst Begriffe für ein Partyspiel (Pantomime / Erklären / Zeichnen, türkisch "Sessiz Sinema"). Ein Spieler stellt den Begriff dar, sein Team rät.
Erzeuge ${n} NEUE, abwechslungsreiche Begriffe, gut darstellbar, familienfreundlich, Schwierigkeit: ${lvl}. Gemischt aus diesen Kategorien (id in Klammern davor): ${cats}.
Für jeden Begriff: "tr" = türkisch, "de" = natürliche deutsche Entsprechung, "en" = natürliche englische Entsprechung (bei Filmen jeweils der offizielle Titel), "c" = Kategorie-id (eine von: ${activeCats().join(', ')}).
Keine Wiederholungen. Vermeide diese schon benutzten Begriffe: ${S.used.slice(-200).join('; ')||'keine'}.
Antworte NUR mit einem JSON-Array: [{"tr":"...","de":"...","en":"...","c":"..."}]`;
  const v=await SAMPLE.json(prompt,{modelTier:'quick',cache:false});
  const arr=Array.isArray(v)?v:(v&&Array.isArray(v.words)?v.words:[]);const seen=new Set(S.used);
  return arr.filter(x=>x&&typeof x.tr==='string'&&typeof x.de==='string'&&x.tr.trim()&&x.de.trim())
    .map(x=>({tr:x.tr.trim().slice(0,60),de:x.de.trim().slice(0,80),en:typeof x.en==='string'?x.en.trim().slice(0,80):'',c:activeCats().includes(x.c)?x.c:activeCats()[0],ai:true}))
    .filter(x=>{const k=key(x);if(seen.has(k))return false;seen.add(k);return true});
}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r({code:'timeout'}),ms))]);
function refill(){if(!G||G.fetching||G.aiDead||!SAMPLE||!S.ai||G.deck.filter(w=>w.ai).length>6)return;
  G.fetching=true;fetchAI(25).then(w=>{if(!w.length)G.aiDead=true;G.deck.push(...w)}).catch(e=>{G.aiDead=true;if(e&&e.code==='not_granted')SAMPLE=null}).finally(()=>{if(G)G.fetching=false})}

/* ---------- game ---------- */
function T(){return G&&G.sd?30:(S.blitz?30:S.time)+(S.kids?30:0)}
const pen=()=>(S.kids||S.blitz)?0:S.pass;
const pts=()=>G.log.reduce((a,l)=>a+(l.ok?(l.b?2:1):-pen()),0);
const cur=()=>G.sd?G.teams[G.sd.q[G.sd.i]]:G.teams[G.turn%G.teams.length];
async function startGame(){
  if(S.tc===0){if(S.players.length<2){$('err').textContent=t('errSolo');renderSetup();show('setup');return}}
  else{const counts=Array(S.tc).fill(0);S.players.forEach(p=>counts[p.t]++);
  if(counts.some(c=>c<2)){$('err').textContent=t('errTeam');renderSetup();show('setup');return}}
  if(!allWords().length){$('err').textContent=S.cats.length?{de:'Für diese Schwierigkeit gibt es hier keine Begriffe – wähle „Mittel“ oder mehr Kategorien.',tr:'Bu zorlukta burada kelime yok – „Orta“ seç ya da kategori ekle.',en:'There are no words here at this difficulty – pick “Medium” or more categories.'}[KK.lang()]:t('errCat');renderSetup();show('setup');return}
  $('err').textContent='';
  const solo=S.tc===0;
  G={solo,teams:solo?KK.ordered(S.players.map(p=>p.n)).map((n,k)=>({i:k,n,c:COL[k%COL.length],av:AVS[k%AVS.length],ps:[n],a:0,s:0,jk:{t:S.joker?1:0,s:S.joker?1:0}})):Array.from({length:S.tc},(_,k)=>({i:k,n:(S.teams[k]||'').trim()||`${k+1}`,c:COL[k],av:S.avs[k],ps:KK.ordered(S.players.filter(p=>p.t===k).map(p=>p.n)),a:0,s:0,jk:{t:S.joker?1:0,s:S.joker?1:0}})),
     turn:0,rounds:S.rounds,deck:pool(),log:[],st:{},got:0,modes:{},prevRank:null,prevS:null,sd:null,lastBefore:null,fetching:false,aiDead:false};
  wake(true);
  if(SAMPLE&&S.ai&&activeCats().length){show('load');
    try{const w=await withTimeout(fetchAI(30),30000);G.deck.push(...shuffle(w));if(!w.length)G.aiDead=true}catch(e){G.aiDead=true;if(e&&e.code==='not_granted')SAMPLE=null}
    if(G.aiDead)$('err').textContent=t('aiFail')}
  showTurn(true);
}
function countUp(el,from,to){const t0=performance.now();const f=now=>{const p=Math.min(1,(now-t0)/700);el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function renderBoard(el,now,anim){
  const list=[...G.teams].sort((a,b)=>b.s-a.s||a.i-b.i),best=list[0].s;
  el.innerHTML=list.map((x,r)=>`<div class="bar glass${now&&x.i===now.i?' now':''}" data-ti="${x.i}" style="--c:${x.c}"><span class="rk">${esc(x.av||'')}<i>${r+1}</i></span><span class="nm">${esc(x.n)}${best>0&&x.s===best?`<small>${esc(t('lead'))}</small>`:''}</span><b>${x.s}</b></div>`).join('');
  if(anim&&G.prevRank){const rows=[...el.children],h=rows[0].offsetHeight+8;
    rows.forEach((row,ni)=>{const ti=+row.dataset.ti,old=G.prevRank.indexOf(ti);
      if(old>=0&&old!==ni){row.style.transition='none';row.style.transform=`translateY(${(old-ni)*h}px)`;requestAnimationFrame(()=>requestAnimationFrame(()=>{row.style.transition='transform .75s cubic-bezier(.2,1,.3,1)';row.style.transform=''}))}
      const from=G.prevS&&G.prevS[ti],to=G.teams[ti].s;if(from!=null&&from!==to)countUp(row.querySelector('b'),from,to)})}
  if(anim){G.prevRank=list.map(x=>x.i);G.prevS={};G.teams.forEach(x=>G.prevS[x.i]=x.s)}
}
function pickWish(){G.tc=null;G.wc=null;if(!S.wish||G.sd)return;const cs=shuffle(activeCats().slice());if(cs.length>=2)G.wc=cs.slice(0,2)}
function paintTurn(anim){
  const tm=cur(),r=Math.floor(G.turn/G.teams.length)+1,actor=tm.ps[tm.a%tm.ps.length];
  $('tRound').textContent=G.sd?t('sd'):`${t('round')} ${Math.min(r,G.rounds)} / ${G.rounds}`;
  $('tAv').textContent=tm.av||'';$('tAv').style.setProperty('--tc',tm.c);
  $('tTeam').textContent=tm.n;$('tTeam').style.color=tm.c;$('tActor').textContent=actor;$('give').textContent=t('give',{n:actor});
  $('wish').classList.toggle('hide',!G.wc);
  if(G.wc)$('wishBtns').innerHTML=G.wc.map(c=>`<button data-wc="${c}" class="${G.tc===c?'on':''}">${esc(cname(c))}</button>`).join('');
  $('turn').style.setProperty('--c',tm.c);renderBoard($('sbMini'),tm,anim);
}
function showTurn(pick){if(pick!==false)pickWish();paintTurn(true);show('turn');saveG()}
$('wishBtns').onclick=e=>{const b=e.target.closest('[data-wc]');if(b){G.tc=b.dataset.wc;paintTurn(false)}};
function paintWord(){
  const w=G.w;if(!w)return;
  {const e=$('word');e.textContent=main(w);e.style.fontSize='';e.style.overflowWrap='normal';e.style.hyphens='manual';let z=parseFloat(getComputedStyle(e).fontSize);while(z>14&&(e.scrollWidth>e.clientWidth+1||e.offsetHeight>z*3.4)){z-=1;e.style.fontSize=z+'px'}}$('wSub').textContent=other(w);$('wCat').textContent=(w.ai?'✦ ':'')+cname(w.c,w);
  $('bonus').classList.toggle('hide',!w.b);$('wc').classList.toggle('gold',!!w.b);
  $('mIc').innerHTML=MIC[w.md];$('mName').textContent=t('m_'+w.md);$('mHint').textContent=t('mh_'+w.md);
}
function draw(){
  if(!G.deck.length)G.deck=pool();
  let idx=-1;if(G.tc)for(let i=G.deck.length-1;i>=0;i--)if(G.deck[i].c===G.tc){idx=i;break}
  const w=Object.assign({},idx>=0?G.deck.splice(idx,1)[0]:G.deck.pop());
  w.md=S.mode==='mix'?['mime','talk','draw'][Math.floor(Math.random()*3)]:S.mode;w.b=!!(S.bonus&&!G.sd&&Math.random()<.12);G.w=w;
  const k=key(w);if(!S.used.includes(k)){S.used.push(k);if(S.used.length>2000)S.used=S.used.slice(-2000);save()}
  paintWord();refill();
}
function jokerBtns(){const tm=cur(),on=S.joker&&!G.sd;$('jkRow').classList.toggle('hide',!on);$('jT').disabled=!tm.jk||!tm.jk.t;$('jS').disabled=!tm.jk||!tm.jk.s}
function startPlay(){
  const tm=cur();G.paused=false;G.log=[];G.cd=true;
  $('pTeam').textContent=`${tm.av||''} ${tm.n} · ${tm.ps[tm.a%tm.ps.length]}`;$('pTeam').style.color=tm.c;$('rPts').textContent=0;
  $('pass').classList.toggle('hide',!!S.blitz&&!G.sd);$('actsP').classList.toggle('one',!!S.blitz&&!G.sd);jokerBtns();
  ['word','wSub','wCat','mName','mHint'].forEach(i=>$(i).textContent='');$('mIc').innerHTML='';$('bonus').classList.add('hide');$('wc').classList.remove('gold');
  $('secs').textContent=T();$('arc').setAttribute('stroke-dashoffset',0);$('arc').setAttribute('stroke','var(--acc)');
  show('play');$('cd').classList.remove('hide');let n=3;
  const step=()=>{if(!G||!G.cd)return;
    if(n===0){$('cd').classList.add('hide');G.cd=false;G.total=T()*1000;G.left=T();G.endAt=Date.now()+G.total;draw();tick();SFX.start();buzz(60);clearInterval(timer);timer=setInterval(tick,200);return}
    const sp=$('cdN');sp.textContent=n;sp.style.animation='none';void sp.offsetWidth;sp.style.animation='';SFX.count();buzz(20);n--;setTimeout(step,850)};
  step();
}
function tick(){
  const ms=Math.max(0,G.endAt-Date.now()),s=Math.ceil(ms/1000);
  $('secs').textContent=s;$('secs').classList.toggle('low',s<=10);
  $('arc').setAttribute('stroke-dashoffset',289*(1-ms/G.total));$('arc').setAttribute('stroke',s<=10?'var(--red)':'var(--acc)');
  if(s!==G.left){G.left=s;if(s>0)SFX.sec(s)}
  if(ms<=0)finishTurn();
}
let mkT=0;function mark(ok){if(!G||!G.w||G.paused||G.cd)return;const n_=performance.now();if(n_<mkT)return;mkT=n_+350;G.log.push({w:G.w,ok,b:!!G.w.b,md:G.w.md});$('rPts').textContent=pts();if(ok)SFX.ok();else SFX.pass();buzz(ok?35:15);draw()}
$('ok').onclick=()=>mark(true);$('pass').onclick=()=>mark(false);$('stop').onclick=()=>{if(G&&!G.cd)finishTurn()};
$('jT').onclick=()=>{const tm=cur();if(!tm.jk.t||G.cd||G.paused)return;tm.jk.t=0;G.endAt+=15000;G.total+=15000;SFX.joker();buzz(40);unlock('joker');jokerBtns();tick()};
$('jS').onclick=()=>{const tm=cur();if(!tm.jk.s||G.cd||G.paused)return;tm.jk.s=0;SFX.joker();buzz(40);unlock('joker');jokerBtns();draw()};
function pause(){if(!G||G.paused||G.cd||VIEW!=='play')return;G.paused=true;clearInterval(timer);G.remain=Math.max(0,G.endAt-Date.now());$('pzLeft').textContent=Math.ceil(G.remain/1000);$('pz').classList.remove('hide')}
function resume(){if(!G||!G.paused)return;G.paused=false;G.endAt=Date.now()+G.remain;$('pz').classList.add('hide');tick();timer=setInterval(tick,200)}
$('pause').onclick=pause;$('resume').onclick=resume;
function finishTurn(){clearInterval(timer);G.paused=false;$('pz').classList.add('hide');SFX.end();buzz([80,60,80]);G.w=null;const tm=cur();$('eTeam').textContent=`${tm.av||''} ${tm.n}`;$('eTeam').style.color=tm.c;renderEnd();show('end');G.atEnd=true;saveG()}
function renderEnd(){
  $('ePts').textContent=t('sum',{p:pts(),o:G.log.filter(l=>l.ok).length,x:G.log.filter(l=>!l.ok).length});
  $('eList').innerHTML=G.log.map((l,i)=>{const o=other(l.w);return `<li data-i="${i}"><span>${l.b?'<span class="badge" style="margin:0 0 2px">×2</span><br>':''}${esc(main(l.w))}${o?`<small>${esc(o)}</small>`:''}</span><span class="st" style="color:${l.ok?'var(--grn)':'var(--mut)'}">${esc(l.ok?t('gotS'):t('passS'))}</span></li>`}).join('')||`<li>${esc(t('noW'))}</li>`;
}
$('eList').onclick=e=>{const li=e.target.closest('li[data-i]');if(li){const l=G.log[+li.dataset.i];l.ok=!l.ok;renderEnd();saveG()}};
$('next').onclick=()=>{
  const tm=cur(),actor=tm.ps[tm.a%tm.ps.length],okN=G.log.filter(l=>l.ok).length,p=pts();
  if(okN>=5)unlock('five');if(okN>=10)unlock('tenT');if(okN>=6&&!G.log.some(l=>!l.ok))unlock('perfect');if(G.log.some(l=>l.ok&&l.b))unlock('gold');
  G.log.forEach(l=>{if(l.ok)G.modes[l.md]=1});
  G.st[actor]=(G.st[actor]||0)+okN;G.got+=okN;tm.a++;G.log=[];
  if(G.sd){G.sd.s[tm.i]=p;G.sd.i++;if(G.sd.i>=G.sd.q.length)return finishGame();return showTurn(true)}
  tm.s+=p;G.turn++;const n=G.teams.length;
  if(G.rounds>1&&G.turn===(G.rounds-1)*n){const mn=Math.min(...G.teams.map(x=>x.s));G.lastBefore=G.teams.filter(x=>x.s===mn).map(x=>x.i)}
  if(G.turn>=G.rounds*n){const mx=Math.max(...G.teams.map(x=>x.s)),top=G.teams.filter(x=>x.s===mx);
    if(top.length>1){G.sd={q:top.map(x=>x.i),i:0,s:{}};unlock('sd');return showTurn(true)}return finishGame()}
  showTurn(true);
};
function winnersOf(){const mx=Math.max(...G.teams.map(x=>x.s));let top=G.teams.filter(x=>x.s===mx);
  if(top.length>1&&G.sd&&G.sd.i>=G.sd.q.length){const m2=Math.max(...top.map(x=>G.sd.s[x.i]||0));top=top.filter(x=>(G.sd.s[x.i]||0)===m2)}return top}
function topActor(){const e=Object.entries(G.st||{}).sort((a,b)=>b[1]-a[1]);return e.length&&e[0][1]>0?e[0]:null}
function finishGame(){
  const win=winnersOf(),mvp=topActor();clearG();wake(false);
  S.stat.games++;S.stat.words+=G.got;Object.keys(G.modes).forEach(m=>S.stat.modes[m]=1);
  G.teams.forEach(tm=>tm.ps.forEach(n=>{const p=S.pst[n]||(S.pst[n]={g:0,w:0,m:0,v:0});p.g++;p.w+=G.st[n]||0;if(win.length===1&&win[0].i===tm.i)p.v++;if(mvp&&mvp[0]===n)p.m++}));
  S.hist.unshift({d:Date.now(),t:G.teams.map(x=>({n:x.n,s:x.s,c:x.c,av:x.av})),w:win.length===1?win[0].n:'',m:S.mode});S.hist=S.hist.slice(0,20);
  unlock('first');if(S.stat.games>=10)unlock('ten');if(S.stat.games>=50)unlock('fifty');if(S.stat.words>=100)unlock('hundred');
  if(['mime','talk','draw'].every(m=>S.stat.modes[m]))unlock('modes');if(S.kids)unlock('kids');if(S.skin==='xmas')unlock('xmas');
  if(win.length===1&&G.lastBefore&&G.lastBefore.length<G.teams.length&&G.lastBefore.includes(win[0].i))unlock('comeback');
  save();gameOver(true);
}
function gameOver(fx){
  const win=winnersOf(),one=win.length===1;KK.record('pan',{players:G.teams.flatMap(x=>x.ps||[]),winners:win.flatMap(x=>x.ps||[])});
  $('win').textContent=one?t('won',{n:win[0].n}):t('tie');$('win').style.color=one?win[0].c:'var(--ink)';
  $('over').style.setProperty('--c',one?win[0].c:'#7873f5');renderBoard($('final'),one?win[0]:null,false);
  const m=topActor();
  if(m){$('mvp').innerHTML=`<span class="star" style="color:#fff">${STAR}</span><span><small>${esc(t('mvp'))}</small><b>${esc(t('mvpS',{n:m[0],p:m[1]}).replace(/ 1 Begriffe$/,' 1 Begriff').replace(/ 1 words$/,' 1 word'))}</b></span>`;$('mvp').classList.remove('hide')}else $('mvp').classList.add('hide');
  $('tot').textContent=t('tot',{n:G.got||0});show('over');
  if(fx){SFX.win();buzz([60,40,60,40,120]);const cs=[one?win[0].c:'#7873f5','#ffd60a','#ffffff','#ff6ec4','#4adede'];
    $('conf').innerHTML=Array.from({length:80},(_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;background:${cs[i%5]};animation-delay:${(Math.random()*.9).toFixed(2)}s;animation-duration:${(2.6+Math.random()*1.8).toFixed(2)}s;width:${6+Math.round(Math.random()*6)}px"></i>`).join('')}
}
function rerenderView(){
  if(VIEW==='home')renderHome();
  if(G){if(VIEW==='turn')paintTurn(false);else if(VIEW==='play')paintWord();else if(VIEW==='end')renderEnd();else if(VIEW==='over')gameOver(false)}
  if(!$('stats').classList.contains('hide'))renderStats(STAB);
}
$('ready').onclick=startPlay;$('go').onclick=startGame;$('again').onclick=startGame;
$('toSetup').onclick=()=>{G=null;renderSetup();show('setup')};

/* ---------- share image ---------- */
const PAL={glass:['#0a0a12','#1f3d8a','#6a1f5c','#0f5a55'],cinema:['#120405','#7a0b12','#c2185b','#b8860b'],neon:['#04010d','#00a5c0','#b0158f','#3d1fb3'],xmas:['#04130d','#0f6b3a','#b3121b','#c99a2e']};
function rr(x,X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
function fitFont(x,txt,w,max,weight){let s=max;do{x.font=`${weight} ${s}px -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif`;s-=4}while(x.measureText(txt).width>w&&s>24)}
function shareImage(){
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const x=cv.getContext('2d'),P=PAL[S.skin]||PAL.glass;
  x.fillStyle=P[0];x.fillRect(0,0,1080,1350);
  [[200,260,P[1]],[900,360,P[2]],[620,1180,P[3]]].forEach(([cx,cy,c])=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,620);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,1080,1350)});
  x.textAlign='center';x.fillStyle='rgba(255,255,255,.75)';x.font='600 40px -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif';x.fillText(gameName(),540,130);
  const win=winnersOf(),one=win.length===1,title=one?t('won',{n:win[0].n}):t('tie');
  x.fillStyle='#fff';fitFont(x,title,960,96,800);x.fillText(title,540,250);
  const list=[...G.teams].sort((a,b)=>b.s-a.s);let y=340+(4-list.length)*88;
  list.forEach((tm,i)=>{const g=x.createLinearGradient(80,0,1000,0);g.addColorStop(0,tm.c+'dd');g.addColorStop(.55,tm.c+'44');g.addColorStop(1,'rgba(255,255,255,.06)');
    rr(x,80,y,920,150,48);x.fillStyle=g;x.fill();x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=2;x.stroke();
    x.textAlign='left';x.font='70px "Apple Color Emoji","Segoe UI Emoji",sans-serif';x.fillText(tm.av||'',118,y+100);
    x.fillStyle='#fff';fitFont(x,tm.n,560,58,700);x.fillText(tm.n,230,y+96);
    x.textAlign='right';x.font='800 84px -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif';x.fillText(String(tm.s),955,y+105);y+=176});
  const m=topActor();x.textAlign='center';
  if(m){x.fillStyle='#ffd60a';x.font='700 44px -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif';x.fillText(`★ ${t('mvp')}: ${m[0]} · ${m[1]}`,540,Math.min(y+70,1210))}
  x.fillStyle='rgba(255,255,255,.6)';x.font='500 32px -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif';
  x.fillText(new Date().toLocaleDateString(({tr:'tr-TR',de:'de-AT',en:'en-GB'})[S.lang],{day:'numeric',month:'long',year:'numeric'}),540,1290);
  return cv;
}
$('shareB').onclick=()=>{if(!G)return;const cv=shareImage();
  const fallback=()=>{$('shImg').src=cv.toDataURL('image/png');$('shImg').alt=t('share');openSheet('shareS')};
  try{cv.toBlob(async b=>{try{const f=new File([b],'quiet-cinema.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:gameName()});return}}catch(e){if(e&&e.name==='AbortError')return}fallback()},'image/png')}catch(e){fallback()}};

/* ---------- start ---------- */
applySkin();renderSetup();show(start0());{const t0=Date.now(),w=setInterval(()=>{const l=document.querySelector('.ks-list');if(!l&&Date.now()-t0<3000)return;clearInterval(w);paintTeams();document.querySelector('#q7g .seg').classList.add('hide');if(l)l.before($('q7t'))},8)}
setTimeout(()=>{$('splash').classList.add('out');setTimeout(()=>$('splash').classList.add('hide'),600)},matchMedia('(prefers-reduced-motion: reduce)').matches?50:1000);
if(window.claude&&claude.use)claude.use('sample').then(s=>{SAMPLE=s||null;renderSetup()}).catch(()=>{});
})();
