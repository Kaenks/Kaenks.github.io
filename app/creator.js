(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SRC={tiktok:'🎵 TikTok',instagram:'📸 Instagram',youtube:'▶️ YouTube',friends:'👯 Freunde & Familie',appstore:'🍎 App Store',google:'🔎 Google-Suche',other:'✨ Sonstiges','':'– keine Angabe'};
const GAME={touch:'Last Touch',rev:'Rückwärts',esc:'Letzter Zug',hotel:'Zimmer 313',ward:'Station 9',dolls:'Das Puppenhaus',take:'Hot Takes',draw:'Doodle King',wolf:'Werwolf',five:'Schnell, 3!',slf:'Stopp!',hot:'Heißer Stuhl',guess:'Schätz mal!',emoji:'Emoji-Rätsel',lie:'Lügendetektor',chain:'Kategorien-Kette',wave:'Gedankenwelle',bolt:'Wortblitz',rather:'Wer würde eher…?',never:'Ich hab noch nie…',imp:'Impostor',bomb:'Bombe',who:'Wer bin ich?',pan:'Quiet Cinema',tabu:'Psst!',tod:'Wahrheit oder Pflicht',party:'Party-Modus'};
const LANG={de:'🇩🇪 Deutsch',tr:'🇹🇷 Türkçe',en:'🇬🇧 English'};
const PLAT={ios:' iPhone/iPad',android:'🤖 Android',mac:'💻 Mac',windows:'🖥️ Windows',other:'❓ Andere'};
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim();
let A=null,range=30;
const fmt=n=>new Intl.NumberFormat('de-AT').format(n);
const dayKey=d=>KK.day(d);
function days(n){const out=[],now=new Date();for(let i=n-1;i>=0;i--){const d=new Date(now);d.setDate(now.getDate()-i);out.push(dayKey(d))}return out}
const short=k=>{const [y,m,d]=k.split('-');return +d+'.'+ +m+'.'};
/* ---------- tooltip ---------- */
const tip=$('tip');
function showTip(e,html){tip.innerHTML=html;tip.classList.remove('hide');const w=tip.offsetWidth,h=tip.offsetHeight;let x=e.clientX+14,y=e.clientY-h-12;if(x+w>innerWidth-8)x=e.clientX-w-14;if(y<8)y=e.clientY+16;tip.style.left=x+'px';tip.style.top=y+'px'}
const hideTip=()=>tip.classList.add('hide');
/* ---------- charts ---------- */
function niceMax(v){const r=Math.max(1,v)/4,p=Math.pow(10,Math.floor(Math.log10(r))),f=r/p,st=(f<=1?1:f<=2?2:f<=5?5:10)*p;return Math.max(1,Math.ceil(st))*4}
function lineChart(el,labels,series){const W=Math.max(300,el.clientWidth||900),H=Math.round(Math.min(300,Math.max(200,W*.42))),P={l:36,r:56,t:12,b:28},iw=W-P.l-P.r,ih=H-P.t-P.b,n=labels.length;
  const max=niceMax(Math.max(1,...series.flatMap(s=>s.v))),x=i=>P.l+(n<=1?iw/2:i*iw/(n-1)),y=v=>P.t+ih-v/max*ih;
  let g='';for(let k=0;k<=4;k++){const v=max*k/4,yy=y(v);g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${yy}" y2="${yy}" stroke="var(--grid)"/><text class="ax" x="${P.l-8}" y="${yy+4}" text-anchor="end">${fmt(Math.round(v))}</text>`}
  const step=Math.max(1,Math.ceil(n/Math.max(3,Math.floor(W/90))));labels.forEach((l,i)=>{if(i%step===0||i===n-1)g+=`<text class="ax" x="${x(i)}" y="${H-8}" text-anchor="middle">${short(l)}</text>`});
  series.forEach(s=>{const pts=s.v.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');g+=`<polyline points="${pts}" fill="none" stroke="${s.c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
    const li=n-1;g+=`<circle cx="${x(li)}" cy="${y(s.v[li])}" r="4" fill="${s.c}" stroke="var(--surface-1)" stroke-width="2"/><text class="lbl" x="${x(li)+8}" y="${y(s.v[li])+4}">${fmt(s.v[li])}</text>`});
  g+=`<line id="xh" x1="0" x2="0" y1="${P.t}" y2="${P.t+ih}" stroke="rgba(255,255,255,.35)" stroke-width="1" visibility="hidden"/><rect x="${P.l}" y="${P.t}" width="${iw}" height="${ih}" fill="transparent" id="hit"/>`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.map(s=>s.n).join(' und '))} pro Tag">${g}</svg>`;
  const svg=el.querySelector('svg'),hit=svg.querySelector('#hit'),xh=svg.querySelector('#xh');
  const move=e=>{const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*W;const i=Math.max(0,Math.min(n-1,Math.round((px-P.l)/(n<=1?1:iw/(n-1)))));xh.setAttribute('x1',x(i));xh.setAttribute('x2',x(i));xh.setAttribute('visibility','visible');
    showTip(e,`<b>${short(labels[i])}</b>`+series.map(s=>`<div class="row"><span><i style="background:${s.c}"></i>${esc(s.n)}</span><span>${fmt(s.v[i])}</span></div>`).join(''))};
  hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',()=>{xh.setAttribute('visibility','hidden');hideTip()})}
function barChart(el,labels,vals,color,name){const W=Math.max(280,el.clientWidth||900),H=Math.round(Math.min(240,Math.max(170,W*.36))),P={l:36,r:10,t:16,b:28},iw=W-P.l-P.r,ih=H-P.t-P.b,n=labels.length,max=niceMax(Math.max(1,...vals)),bw=iw/n,gap=Math.min(6,bw*.25);
  const y=v=>P.t+ih-v/max*ih;let g='';for(let k=0;k<=4;k++){const v=max*k/4,yy=y(v);g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${yy}" y2="${yy}" stroke="var(--grid)"/><text class="ax" x="${P.l-8}" y="${yy+4}" text-anchor="end">${fmt(Math.round(v))}</text>`}
  const step=labels[0]&&labels[0].includes('-')&&/^\d/.test(labels[0])?Math.max(1,Math.ceil(n/Math.max(3,Math.floor(W/70)))):1;
  vals.forEach((v,i)=>{const x0=P.l+i*bw+gap/2,w=Math.max(1,bw-gap),h=v/max*ih,top=P.t+ih-h,r=Math.min(4,w/2,h);
    if(v>0)g+=`<path d="M${x0},${P.t+ih}V${top+r}Q${x0},${top} ${x0+r},${top}H${x0+w-r}Q${x0+w},${top} ${x0+w},${top+r}V${P.t+ih}Z" fill="${color}"/>`;
    g+=`<rect x="${P.l+i*bw}" y="${P.t}" width="${bw}" height="${ih}" fill="transparent" data-i="${i}"/>`;if(i%step===0||i===n-1)g+=`<text class="ax" x="${x0+w/2}" y="${H-8}" text-anchor="middle">${esc(labels[i].includes('-')?short(labels[i]):labels[i])}</text>`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(name)}">${g}</svg>`;
  el.querySelectorAll('rect[data-i]').forEach(r=>{const i=+r.dataset.i;const f=e=>showTip(e,`<b>${esc(labels[i].includes('-')?short(labels[i]):labels[i])}</b><div class="row"><span><i style="background:${color}"></i>${esc(name)}</span><span>${fmt(vals[i])}</span></div>`);r.addEventListener('pointermove',f);r.addEventListener('pointerdown',f);r.addEventListener('pointerleave',hideTip)})}
function hbars(el,rows,color,total){if(!rows.length){el.innerHTML='<div class="empty">Noch keine Daten im Zeitraum.</div>';return}const max=Math.max(...rows.map(r=>r[1]));
  el.innerHTML=`<div class="hb">${rows.map(([n,v])=>`<div class="r" data-t="${esc(n)}" data-v="${v}"><span class="n">${esc(n)}</span><span class="tr"><i style="width:${(v/max*100).toFixed(1)}%;background:${color}"></i></span><span class="v">${fmt(v)} <small>${total?Math.round(v/total*100)+' %':''}</small></span></div>`).join('')}</div>`;
  el.querySelectorAll('.r').forEach(r=>{const f=e=>showTip(e,`<b>${r.dataset.t}</b><div class="row"><span>Anzahl</span><span>${fmt(+r.dataset.v)}${total?' · '+Math.round(r.dataset.v/total*100)+' %':''}</span></div>`);r.addEventListener('pointermove',f);r.addEventListener('pointerleave',hideTip)})}
/* ---------- render ---------- */
function render(){const an=A||{},U=an.u||{},D=an.d||{},G=an.g||{},Lb=an.l||{},today=dayKey(new Date());
  let N=range;if(range>365){const firsts=Object.values(U).map(u=>u.first||Date.now());const f=Math.min(Date.now(),...firsts);N=Math.max(7,Math.ceil((Date.now()-f)/864e5)+1)}
  const ds=days(N),start=new Date(ds[0]+'T00:00:00').getTime(),inR=k=>k>=ds[0]&&k<=today;
  const users=Object.values(U),newU=users.filter(u=>(u.first||0)>=start),act=users.filter(u=>(u.last||0)>=start);
  const newPer=ds.map(k=>users.filter(u=>u.first&&dayKey(new Date(u.first))===k).length),actPer=ds.map(k=>Object.keys(D[k]||{}).length);
  const games={};Object.entries(G).forEach(([k,o])=>{if(inR(k))for(const g in o)games[g]=(games[g]||0)+(+o[g]||0)});
  const lob=ds.map(k=>+Lb[k]||0),ages=newU.map(u=>+u.age).filter(a=>a>0);
  const kp=[['Nutzer gesamt',fmt(users.length),''],['Neue Nutzer',fmt(newU.length),'im Zeitraum'],['Aktiv heute',fmt(Object.keys(D[today]||{}).length),'haben Känks geöffnet'],
    ['Ø aktiv pro Tag',fmt(Math.round(actPer.reduce((a,b)=>a+b,0)/ds.length*10)/10),'im Zeitraum'],['Gespielte Runden',fmt(Object.values(games).reduce((a,b)=>a+b,0)),'im Zeitraum'],
    ['Online-Lobbys',fmt(lob.reduce((a,b)=>a+b,0)),'im Zeitraum'],['Ø Alter',ages.length?(Math.round(ages.reduce((a,b)=>a+b,0)/ages.length*10)/10).toString().replace('.',','):'–',ages.length?`aus ${ages.length} Angaben`:'keine Angaben'],
    ['Am Home-Bildschirm',act.length?Math.round(act.filter(u=>u.pwa).length/act.length*100)+' %':'–','der aktiven Nutzer']];
  $('kpis').innerHTML=kp.map(([a,b,c])=>`<div class="kpi"><small>${esc(a)}</small><b>${esc(b)}</b><span>${esc(c)}</span></div>`).join('');
  const c1=css('--series-1'),c2=css('--series-2');
  $('lg1').innerHTML=`<span><i style="background:${c1}"></i>Neue Nutzer</span><span><i style="background:${c2}"></i>Aktive Nutzer</span>`;
  lineChart($('c1'),ds,[{n:'Neue Nutzer',v:newPer,c:c1},{n:'Aktive Nutzer',v:actPer,c:c2}]);
  $('t1').innerHTML=`<table><tr><th>Tag</th><th>Neu</th><th>Aktiv</th><th>Lobbys</th></tr>${ds.slice().reverse().map((k,i)=>{const j=ds.length-1-i;return `<tr><td>${short(k)}</td><td class="num">${newPer[j]}</td><td class="num">${actPer[j]}</td><td class="num">${lob[j]}</td></tr>`}).join('')}</table>`;
  const base=range>365?users:newU;
  const src={};base.forEach(u=>{const k=SRC[u.src]?u.src:'';src[k]=(src[k]||0)+1});hbars($('c2'),Object.entries(src).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[SRC[k],v]),c1,base.length);
  const tx=base.filter(u=>u.src==='other'&&u.txt).map(u=>u.txt);$('txt').innerHTML=tx.length?`<p class="cs" style="margin-bottom:6px">„Sonstiges“-Antworten:</p><div class="txts">${tx.slice(-30).map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:'';
  const B=[['unter 14',0,13],['14–17',14,17],['18–24',18,24],['25–34',25,34],['35+',35,200]],agesB=base.map(u=>+u.age).filter(a=>a>0);
  if(agesB.length)barChart($('c3'),B.map(b=>b[0]),B.map(([,a,z])=>agesB.filter(x=>x>=a&&x<=z).length),css('--series-3'),'Nutzer');else $('c3').innerHTML='<div class="empty">Noch keine Altersangaben.</div>';
  hbars($('c4'),Object.entries(games).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[GAME[k]||k,v]),css('--series-7'),Object.values(games).reduce((a,b)=>a+b,0));
  const pool=range>365?users:act,lg={},pl={};pool.forEach(u=>{lg[u.lang]=(lg[u.lang]||0)+1;pl[u.plat]=(pl[u.plat]||0)+1});
  const c5=$('c5');c5.innerHTML='<div id="c5a"></div><div id="c5b" style="margin-top:14px"></div>';
  hbars($('c5a'),Object.entries(lg).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[LANG[k]||k,v]),css('--series-1'),pool.length);
  hbars($('c5b'),Object.entries(pl).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[PLAT[k]||k,v]),css('--series-1'),pool.length);
  barChart($('c6'),ds,lob,css('--series-1'),'Lobbys');
  $('upd').textContent='Stand: '+new Date().toLocaleString('de-AT',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})+' · anonym, ohne Namen'}
let rz=null;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(A)render()},200)});
$('range').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;range=+b.dataset.d;$('range').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));render()};
async function load(){$('ref').disabled=true;try{const d=await KO.db();
    let ok=false;try{ok=!!(await d.get('admins/'+KO.uid))}catch(e){ok=false}
    if(!ok){gate();return}
    A=await d.get('an');$('gate').classList.add('hide');$('dash').classList.remove('hide');render()}
  catch(e){$('upd').innerHTML='Keine Verbindung. <button type="button" id="reTry" style="min-height:40px;padding:0 16px;border:0;border-radius:999px;font-weight:700">Erneut versuchen</button>';$('reTry').onclick=()=>location.reload()}$('ref').disabled=false}
function gate(){$('dash').classList.add('hide');const g=$('gate');g.classList.remove('hide');$('upd').textContent='Nur für den Creator';
  g.innerHTML=`<h2>🔒 Freischalten</h2><p>Das Dashboard sieht nur, wer in Firebase als Admin eingetragen ist. Das ist die Kennung von diesem Handy:</p><code id="gid">${esc(KO.uid)}</code><button id="gcp">Kennung kopieren</button>
  <ol><li>Öffne in Firebase <b>Realtime Database → Daten</b>.</li><li>Tippe beim obersten Eintrag auf <b>+</b> und lege an: Schlüssel <b>admins</b>.</li><li>Darunter wieder <b>+</b>: Schlüssel = die Kennung oben, Wert = <b>true</b>.</li><li>Komm zurück und lade diese Seite neu.</li></ol>`;
  $('gcp').onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(KO.uid):Promise.reject()).then(()=>$('gcp').textContent='Kopiert ✓').catch(()=>prompt('',KO.uid))}}
$('ref').onclick=load;
if(!KO.ok()){$('upd').textContent='Online-Modus ist nicht eingerichtet.'}else load();
})();
