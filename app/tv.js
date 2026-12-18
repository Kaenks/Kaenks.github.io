/* Känks TV: open kaenks.github.io/app/tv.html in the browser of the TV. It shows a code; a phone in a lobby sends that lobby here
   (through the same invitation path friends use, so no extra database rules). The TV only watches – all playing stays on the phones. */
(()=>{
const L=KK.lang(),T={
de:{tag:'Euer Spieleabend auf dem großen Bildschirm.',s1:'Öffne Känks am Handy und starte eine Online-Lobby.',s2:'Tippe in der Lobby auf „Fernseher“.',s3:'Gib diesen Code ein – oder scanne den QR-Code.',tvc:'TV-Code',wait:'Warte auf ein Handy …',lobby:'Lobby',join:'Mitspielen? Code am Handy eingeben',players:'{n} Spieler',pick:'Der Host wählt ein Spiel …',ended:'Die Lobby ist zu Ende.',draws:'{n} malt',picks:'{n} sucht ein Wort aus …',got:'{a} von {b} haben es',was:'Das war’s',night:'Nacht {n}',nightB:'Alle schauen auf ihr eigenes Handy.',morning:'Der Morgen',safe:'Alle leben noch!',gone:'{n} wurde geholt',vote:'Abstimmung',out:'{n} muss gehen',none:'Heute muss niemand gehen',over:'Spiel vorbei',won:'{n} gewinnt!',tie:'Gleichstand!',live:'Live',wolfW:'Die Werwölfe gewinnen!',wolfV:'Das Dorf gewinnt!',round:'Runde {n}'},
tr:{tag:'Oyun geceniz büyük ekranda.',s1:'Telefonda Känks’ı aç ve online bir lobi kur.',s2:'Lobide „Televizyon“a dokun.',s3:'Bu kodu gir – ya da QR kodu tara.',tvc:'TV kodu',wait:'Bir telefon bekleniyor …',lobby:'Lobi',join:'Katılmak için kodu telefona gir',players:'{n} oyuncu',pick:'Host bir oyun seçiyor …',ended:'Lobi kapandı.',draws:'{n} çiziyor',picks:'{n} kelime seçiyor …',got:'{b} kişiden {a} bildi',was:'Cevap buydu',night:'Gece {n}',nightB:'Herkes kendi telefonuna bakıyor.',morning:'Sabah',safe:'Herkes hayatta!',gone:'{n} gitti',vote:'Oylama',out:'{n} gidiyor',none:'Bugün kimse gitmiyor',over:'Oyun bitti',won:'{n} kazandı!',tie:'Berabere!',live:'Canlı',wolfW:'Vampirler kazandı!',wolfV:'Köy kazandı!',round:'Tur {n}'},
en:{tag:'Your game night on the big screen.',s1:'Open Känks on your phone and start an online lobby.',s2:'In the lobby, tap “TV”.',s3:'Enter this code – or scan the QR code.',tvc:'TV code',wait:'Waiting for a phone …',lobby:'Lobby',join:'Want to join? Enter the code on your phone',players:'{n} players',pick:'The host is picking a game …',ended:'The lobby has ended.',draws:'{n} is drawing',picks:'{n} is picking a word …',got:'{a} of {b} got it',was:'That was it',night:'Night {n}',nightB:'Everyone looks at their own phone.',morning:'Morning',safe:'Everyone is alive!',gone:'{n} was taken',vote:'Vote',out:'{n} has to leave',none:'Nobody leaves today',over:'Game over',won:'{n} wins!',tie:'It’s a tie!',live:'Live',wolfW:'The werewolves win!',wolfV:'The village wins!',round:'Round {n}'}}[L]||{};
if(L==='de')T.wolfW='Die Werwölfe gewinnen!';
const t=(k,o)=>{let v=T[k]||k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const app=document.getElementById('app');document.documentElement.lang=L;
const NAMES={draw:'Doodle King',wolf:L==='tr'?'Vampir Köylü':L==='en'?'Werewolf':'Werwolf'};
const gName=g=>{const k=Object.entries(KK.GAMES||{}).find(([id])=>id===g);return NAMES[g]||((KK.NAMES[L]||KK.NAMES.de||{})[g])||g||''};
const qr=(url,cls)=>{try{const q=qrcode(0,'M');q.addData(url);q.make();return `<div class="${cls||'qr'}">${q.createSvgTag({cellSize:8,margin:0,scalable:true})}</div>`}catch(e){return ''}};
let D=null,myCode='',roomC=null,R=null,unR=null,last='';
const top=right=>`<div class="top"><img src="icons/original.png" alt="">Känks TV<span class="sp"></span>${right||''}</div>`;
async function boot(){D=await KO.db();myCode=KK.get('kk_tvcode','');
  /* our own 6-character code, kept on this TV */
  const ok=myCode&&(await D.get('codes/'+myCode))===KO.uid;
  if(!ok){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';for(let k=0;k<12;k++){const c=[...crypto.getRandomValues(new Uint32Array(6))].map(x=>A[x%A.length]).join('');if(!(await D.get('codes/'+c))){await D.set('codes/'+c,KO.uid);myCode=c;KK.set('kk_tvcode',c);break}}}
  D.watch('inv/'+KO.uid,v=>{const l=Object.values(v||{}).filter(x=>x&&x.r).sort((a,b)=>(b.at||0)-(a.at||0));if(l[0]&&l[0].r!==roomC)link(l[0].r)});
  paint()}
function link(c){roomC=c;if(unR)unR();R=undefined;unR=D.watch('rooms/'+c,v=>{R=v;paint()})}
const pl=()=>KO.players(R),av=p=>`<i>${KK_AV(p.av,p.name)}</i>`,nm=id=>KO.name(R,id);
function pairView(msg){return top(`<span class="pill">${esc(msg||t('wait'))}</span>`)+`<div class="main pair fade"><div><h1>Känks<br>TV</h1><p class="lead">${esc(t('tag'))}</p><div class="steps"><div><b>1</b>${esc(t('s1'))}</div><div><b>2</b>${esc(t('s2'))}</div><div><b>3</b>${esc(t('s3'))}</div></div></div>
  <div class="card"><p class="small">${esc(t('tvc'))}</p><div class="code">${esc(myCode)}</div>${qr(new URL('lobby.html?tv='+myCode,location.href).href)}</div></div>`}
function lobbyView(){const ps=pl(),g=R.meta&&R.meta.game;return `<div class="main lob fade"><div><p class="eb">${esc(t('lobby'))}</p><h1 style="letter-spacing:.12em">${esc(roomC)}</h1>
  ${g?`<div class="gm"><span class="art">${KK_ART(g==='pan'?'pan':g)}</span><b>${esc(gName(g))}</b></div>`:`<p class="lead">${esc(t('pick'))}</p>`}
  <div class="ppl">${ps.map(p=>`<div class="pp${p.on?'':' off'}">${av(p)}<b>${esc(p.name)}</b></div>`).join('')}</div></div>
  <div class="card">${qr(KO.shareUrl(roomC))}<p class="small">${esc(t('join'))}</p></div></div>`}
const board=(st,hi,fmt)=>{const ps=pl().filter(p=>st.sc&&st.sc[p.id]!=null).sort((a,b)=>(st.sc[b.id]||0)-(st.sc[a.id]||0));return `<div class="sb">${ps.map(p=>`<div class="${p.id===hi?'now':''}">${av(p)}<span>${esc(p.name)}</span><b>${fmt?fmt(p):(st.sc[p.id]||0)+' ★'}</b></div>`).join('')}</div>`};
let cvKey='';
function drawView(st){const a=(st.order||[]).filter(i=>R.players[i]),art=a.length?a[st.i%a.length]:null,ok=Object.keys(st.ok||{}).length;let mid;
  if(st.phase==='p')mid=`<p class="eb">${esc(t('round',{n:Math.floor(st.i/Math.max(1,a.length))+1}))}</p><div class="pp" style="animation:none"><i style="width:calc(var(--u)*16);height:calc(var(--u)*16)">${KK_AV(R.players[art]&&R.players[art].av,nm(art))}</i></div><div class="big">${esc(t('picks',{n:nm(art)}))}</div>`;
  else mid=`<p class="eb">${esc(st.phase==='r'?t('was'):t('draws',{n:nm(art)}))}</p><div class="cv"><canvas id="cv"></canvas></div><div class="big" style="font-size:calc(var(--u)*3.6)">${st.phase==='r'&&window.QC_WORDS?esc(word(st.w)):esc(t('got',{a:ok,b:Math.max(0,a.length-1)}))}</div>`;
  return `<div class="main play"><div class="stage">${mid}</div>${board(st,art)}</div>`}
/* the same word list Doodle King builds on the phones */
let WL=null;const word=i=>{if(!WL){WL=[];['animal','object','food','place','sport','job','winter','action'].forEach(c=>['e','m','h'].forEach(l=>((QC_WORDS[c]||{})[l]||'').split(';').filter(Boolean).forEach(x=>{const a=x.split('|');WL.push({tr:a[0],de:a[1]||a[0],en:a[2]||a[1]||a[0]})})))}return (WL[i]||{})[L]||''};
function paintCanvas(st){const c=document.getElementById('cv');if(!c)return;const s=Object.entries(st.dr||{}).sort((a,b)=>a[0]-b[0]).map(e=>e[1]).filter(Array.isArray);const r=c.getBoundingClientRect();const img=new Image();img.onload=()=>{c.width=r.width*(devicePixelRatio||1);c.height=r.height*(devicePixelRatio||1);c.getContext('2d').drawImage(img,0,0,c.width,c.height)};img.src=KK_PAD.image(s,Math.min(900,Math.round(r.width*(devicePixelRatio||1))))}
function wolfView(st){const ps=pl(),dead=st.dead||{},alive=ps.filter(p=>!dead[p.id]);document.documentElement.classList.toggle('night',st.phase==='n');let mid='';
  if(st.phase==='n')mid=`<div class="huge">🌙</div><div class="big">${esc(t('night',{n:st.n}))}</div><p class="lead">${esc(t('nightB'))}</p>`;
  if(st.phase==='m')mid=st.kill?`<div class="huge">🪦</div><div class="big">${esc(t('gone',{n:nm(st.kill)}))}</div>`:`<div class="huge">🎉</div><div class="big">${esc(t('safe'))}</div>`;
  if(st.phase==='d'){const c={};Object.entries(st.v||{}).forEach(([u,x])=>{if(!dead[u]&&!dead[x])c[x]=(c[x]||0)+1});const mx=Math.max(1,...Object.values(c));mid=`<p class="eb">${esc(t('vote'))}</p><div class="bars">${alive.map(p=>`<div><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name)}</span><em style="width:${(c[p.id]||0)/mx*100}%"></em><b>${c[p.id]||0}</b></div>`).join('')}</div>`}
  if(st.phase==='o')mid=st.out?`<div class="huge">🗳️</div><div class="big">${esc(t('out',{n:nm(st.out)}))}</div>`:`<div class="huge">🤝</div><div class="big">${esc(t('none'))}</div>`;
  return `<div class="main play"><div class="stage">${mid}</div><div class="sb">${ps.map(p=>`<div class="${dead[p.id]?'':'now'}" style="${dead[p.id]?'opacity:.4':''}">${av(p)}<span${dead[p.id]?' style="text-decoration:line-through"':''}>${esc(p.name)}</span><b>${dead[p.id]?'✕':''}</b></div>`).join('')}</div></div>`}
function overView(st){const ps=pl();let title,list;
  if(st.g==='wolf'){const dead=st.dead||{},w=ps.some(p=>!dead[p.id]&&(st.r||{})[p.id]==='wolf');title=w?t('wolfW'):t('wolfV');list=ps.map(p=>`<div class="pp">${av(p)}<b>${esc(p.name)}</b><small>${{wolf:L==='tr'?'🧛':'🐺',seer:'🔮',guard:'🛡️',vil:'🧑‍🌾'}[(st.r||{})[p.id]]||''}</small></div>`).join('')}
  else{const sc=st.sc||{},top3=ps.slice().sort((a,b)=>(sc[b.id]||0)-(sc[a.id]||0)),best=top3.filter(p=>(sc[p.id]||0)===(sc[top3[0]&&top3[0].id]||0));title=best.length>1?t('tie'):t('won',{n:best[0]?best[0].name:''});list=top3.map(p=>`<div class="pp">${av(p)}<b>${esc(p.name)}</b><small>${sc[p.id]||0} ★</small></div>`).join('')}
  return `<div class="main" style="align-content:center;justify-items:center;text-align:center"><p class="eb">${esc(t('over'))}</p><div class="big fade" style="margin-top:calc(var(--u)*1.5)">🏆 ${esc(title)}</div><div class="ppl" style="width:100%">${list}</div></div>`}
function gameView(st){if(st.phase==='over')return overView(st);if(st.g==='draw')return drawView(st);if(st.g==='wolf')return wolfView(st);
  return `<div class="main play"><div class="stage"><span style="width:calc(var(--u)*22)">${KK_ART(st.g==='imp'?'imp':st.g)}</span><div class="big">${esc(gName(st.g))}</div>${st.n?`<p class="lead">${esc(t('round',{n:st.n}))}</p>`:''}</div>${st.sc?board(st):''}</div>`}
function paint(){let h,k;
  if(!roomC){h=pairView();k='pair'}
  else if(R===undefined){h=pairView('…');k='wait'}
  else if(!R||!R.players){h=pairView(t('ended'));k='end';roomC=null}
  else{const st=R.st,play=st&&R.meta&&R.meta.status!=='lobby';document.documentElement.classList.remove('night');
    h=top(`<span class="pill">● ${esc(t('live'))} · ${esc(roomC)} · ${esc(t('players',{n:pl().length}))}</span>`)+(play?gameView(st):lobbyView());k=play?st.g+st.phase+(st.i||0)+(st.n||0):'lobby'}
  /* the drawing updates in place, so the picture does not flicker */
  if(k===last&&R&&R.st&&R.st.g==='draw'&&R.st.phase!=='p'&&document.getElementById('cv')){const sb=document.querySelector('.sb'),n=document.createElement('div');n.innerHTML=h;const s2=n.querySelector('.sb'),b2=n.querySelector('.stage .big');if(sb&&s2)sb.replaceWith(s2);const bb=document.querySelector('.stage .big');if(bb&&b2)bb.replaceWith(b2);paintCanvas(R.st);return}
  last=k;app.innerHTML=h;if(R&&R.st&&R.st.g==='draw')paintCanvas(R.st)}
/* keep the TV awake */
async function awake(){try{await navigator.wakeLock.request('screen')}catch(e){}}document.addEventListener('visibilitychange',()=>{if(!document.hidden)awake()});awake();
app.innerHTML=pairView('…');boot().catch(e=>{app.innerHTML=pairView('Offline');setTimeout(()=>location.reload(),8000)});
})();
