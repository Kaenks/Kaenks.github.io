/* Känks: build your own teams – one editor for every team game (Quiet Cinema, Gedankenwelle).
   KK.teams(api) draws the rows on the start page (#q7t) and the sheet behind them. The game keeps the data:
   api = {tc(),setTc(n),team(k)→{n,e,c},setTeam(k,{n,e,c}),list()→[{id,n,t}],move(id,t),shuffle(), and if players can be edited here: add(names,t)→message, del(id), clear()} */
(()=>{
const L=KK.lang(),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={de:{t:'Eure Teams',s:'Eure Spieler',ph:'Name eingeben …',add:'Hinzufügen',mv:'Tippe auf einen Namen, dann wechselt er ins nächste Team.',none:'Noch niemand',mix:'🔀 Mischen',clr:'Alle löschen',ed:'Name, Farbe und Symbol',solo:'Solo',n:'{n} Teams',pl:'Spieler',tap:'Spieler hinzufügen',of:'braucht noch {n}',nm:'Teamname',sy:'Symbol',co:'Farbe'},
 tr:{t:'Takımlarınız',s:'Oyuncularınız',ph:'İsim yaz …',add:'Ekle',mv:'Bir isme dokun, sıradaki takıma geçer.',none:'Henüz kimse yok',mix:'🔀 Karıştır',clr:'Hepsini sil',ed:'İsim, renk ve simge',solo:'Solo',n:'{n} takım',pl:'Oyuncular',tap:'Oyuncu ekle',of:'{n} kişi daha gerekli',nm:'Takım adı',sy:'Simge',co:'Renk'},
 en:{t:'Your teams',s:'Your players',ph:'Enter a name …',add:'Add',mv:'Tap a name to move it to the next team.',none:'No one yet',mix:'🔀 Shuffle',clr:'Remove all',ed:'Name, colour and icon',solo:'Solo',n:'{n} teams',pl:'Players',tap:'Add players',of:'needs {n} more',nm:'Team name',sy:'Icon',co:'Colour'}}[L]||{};
const t=(k,o)=>{let v=T[k]||k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
const COL=[['#ff453a','Rot','Kırmızı','Red'],['#2f8bff','Blau','Mavi','Blue'],['#30d158','Grün','Yeşil','Green'],['#b45cff','Lila','Mor','Purple'],['#ff9500','Orange','Turuncu','Orange'],['#ff2d8f','Pink','Pembe','Pink'],['#22d3ff','Türkis','Turkuaz','Cyan'],['#ffcc00','Gold','Altın','Gold']];
const EMO=['🦁','🐬','🐸','🦄','🐺','🦊','🐼','🐯','🦅','🐙','🐝','🔥','⚡','🚀','👑','🎬','⭐','🍕','💀','👻','🤖','🍀','🎧','⚽'];
const col=c=>(COL[c]||COL[0])[0];
/* a team without a name of its own is called after its colour */
const name=x=>{const n=String(x&&x.n||'').trim();if(n)return n;const c=COL[x&&x.c]||COL[0],w=c[L==='tr'?2:L==='en'?3:1];return L==='tr'?w+' Takım':'Team '+w};
KK.TEAM={COL,EMO,col,name};
KK.teams=api=>{const box=document.getElementById('q7t');let sh=null,open=-1;
  const wrap=document.createElement('div');wrap.className='te';
  const fixed=!api.add,min=api.min||2;
  const ch='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  const row=(c,a,n,ps,need)=>{const miss=Math.max(0,need-ps.length);return `<button type="button" class="tr" style="--c:${c}"><span class="a">${a}</span><span class="x"><b>${esc(n)}</b><small class="${miss?'low':''}">${ps.length?esc(ps.map(p=>p.n).join(', ')):esc(t(fixed?'none':'tap'))}${miss&&ps.length?' · '+esc(t('of',{n:miss})):''}</small></span>${ch}</button>`};
  const rows=()=>{const n=api.tc(),l=api.list();
    box.innerHTML=`<div class="seg tcr">${[0,2,3,4].map(k=>`<button type="button" data-c="${k}" class="${k===n?'on':''}">${esc(k?t('n',{n:k}):t('solo'))}</button>`).join('')}</div><div class="trs${n>2?' two':''}">`+
      (n?Array.from({length:n},(_,k)=>{const x=api.team(k);return row(col(x.c),x.e,name(x),l.filter(p=>p.t===k),2)}).join(''):row('#8a7dff','👥',t('pl')+' · '+l.length,l,min))+'</div>'};
  const chip=p=>`<span class="tp"><button type="button" class="nm" data-mv="${esc(p.id)}">${esc(p.n)}</button>${fixed?'':`<button type="button" class="x" data-del="${esc(p.id)}" aria-label="×">×</button>`}</span>`;
  const body=()=>{const n=api.tc(),l=api.list(),no=`<span class="no">${esc(t('none'))}</span>`;
    const inp=fixed?'':`<form class="add"><input maxlength="200" autocomplete="off" enterkeyhint="done" placeholder="${esc(t('ph'))}" aria-label="${esc(t('ph'))}"><button class="plus" type="submit" aria-label="${esc(t('add'))}">+</button></form><p class="tm" role="alert"></p>`;
    wrap.innerHTML=inp+(n?`<p class="th1">${esc(t('mv'))}</p>`+Array.from({length:n},(_,k)=>{const x=api.team(k),ps=l.filter(p=>p.t===k),o=open===k;
      return `<div class="tc" style="--c:${col(x.c)}"><div class="tt"><button type="button" class="a" data-ed="${k}" aria-expanded="${o}" aria-label="${esc(t('ed'))}">${x.e}</button><input data-nm="${k}" value="${esc(x.n)}" maxlength="18" autocomplete="off" placeholder="${esc(name({c:x.c}))}" aria-label="${esc(t('nm'))} ${k+1}"><button type="button" class="pe${o?' on':''}" data-ed="${k}" aria-label="${esc(t('ed'))}">🎨</button></div>`+
        (o?`<div class="pal"><small>${esc(t('co'))}</small><div class="cs">${COL.map((c,i)=>`<button type="button" data-co="${i}" class="${i===x.c?'on':''}" style="--c:${c[0]}" aria-label="${esc(c[L==='tr'?2:L==='en'?3:1])}"></button>`).join('')}</div><small>${esc(t('sy'))}</small><div class="es">${EMO.map(e=>`<button type="button" data-em="${e}" class="${e===x.e?'on':''}">${e}</button>`).join('')}</div></div>`:'')+
        `<div class="ps">${ps.map(chip).join('')||no}</div></div>`}).join(''):`<div class="tc" style="--c:#8a7dff"><div class="ps">${l.map(chip).join('')||no}</div></div>`)+
      `<div class="tb"><button type="button" data-a="mix">${esc(t('mix'))}</button>${fixed?'':`<button type="button" data-a="clr">${esc(t('clr'))}</button>`}</div>`;
    if(sh)sh.ov.querySelector('h2').textContent=t(n?'t':'s')};
  const draw=()=>{rows();body()};
  const show=()=>{if(!sh)sh=KK.setupSheet(t('t'),[wrap]);body();sh.open()};
  box.onclick=e=>{const c=e.target.closest('[data-c]');if(c){api.setTc(+c.dataset.c);open=-1;draw();return}if(e.target.closest('.tr'))show()};
  wrap.onsubmit=e=>{e.preventDefault();const i=wrap.querySelector('form input'),v=i.value.split(',').map(x=>KK.cleanName(x)).filter(Boolean);if(!v.length)return;const m=api.add(v);draw();wrap.querySelector('.tm').textContent=m||'';wrap.querySelector('form input').focus()};
  wrap.oninput=e=>{const k=e.target.dataset.nm;if(k!=null){api.setTeam(+k,{n:e.target.value});rows()}};
  wrap.onclick=e=>{const q=s=>e.target.closest(s);let b;
    if(b=q('[data-del]'))api.del(b.dataset.del);
    else if(b=q('[data-mv]')){const n=api.tc();if(!n)return;const p=api.list().find(x=>String(x.id)===b.dataset.mv);if(p)api.move(p.id,(p.t+1)%n)}
    else if(b=q('[data-ed]'))open=open===+b.dataset.ed?-1:+b.dataset.ed;
    /* a colour or icon that another team has is swapped with it, so every team stays recognisable */
    else if(b=q('[data-co]')){const c=+b.dataset.co;for(let k=0;k<4;k++)if(k!==open&&api.team(k).c===c)api.setTeam(k,{c:api.team(open).c});api.setTeam(open,{c})}
    else if(b=q('[data-em]')){const m=b.dataset.em;for(let k=0;k<4;k++)if(k!==open&&api.team(k).e===m)api.setTeam(k,{e:api.team(open).e});api.setTeam(open,{e:m})}
    else if(b=q('[data-a]')){if(b.dataset.a==='mix')api.shuffle();else api.clear()}
    else return;
    const y=sh?sh.ov.querySelector('.ks-sh').scrollTop:0;draw();if(sh)sh.ov.querySelector('.ks-sh').scrollTop=y};
  KK.openTeams=show;draw();return {draw}};
/* the team of someone new: always the smallest one */
KK.smallest=(list,n)=>{const c=Array(Math.max(1,n)).fill(0);list.forEach(p=>{if(c[p.t]!=null)c[p.t]++});return c.indexOf(Math.min(...c))};
})();
