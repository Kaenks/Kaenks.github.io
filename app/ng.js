/* Shared helpers for newer Känks games (players setup, i18n, sound, views) */
window.NG=function(cfg){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const T=cfg.T;for(const l in T)Object.assign(T[l],KK.MOODT[l],KK.DIFFT[l]);
  let S;try{S=Object.assign({},cfg.def,JSON.parse(localStorage.getItem(cfg.key)||'{}'))}catch(e){S=JSON.parse(JSON.stringify(cfg.def))}
  {const sp=KK.players();if(sp)S.players=sp.slice(0,16);}
  for(const k in cfg.def){const d=cfg.def[k];if(S[k]==null||Array.isArray(d)!==Array.isArray(S[k]))S[k]=d&&typeof d==='object'?JSON.parse(JSON.stringify(d)):d}
  if(!Array.isArray(S.players))S.players=[];S.players=S.players.filter(x=>typeof x==='string');
  let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
  const N={$,esc,S,get L(){return L},VIEW:'setup'};window.__NG=N;
  N.save=()=>{try{localStorage.setItem(cfg.key,JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
  N.t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
  N.shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  N.show=id=>{N.VIEW=id;if((id==='over'||id==='setup')&&KK.undoClear)KK.undoClear();cfg.views.forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)};
  N.applyLang=()=>{document.documentElement.lang=L;
    document.querySelectorAll('[data-i]').forEach(e=>e.textContent=N.t(e.dataset.i));
    document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',N.t(e.dataset.ia)));
    document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=N.t(e.dataset.ip));
    document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)))};
  N.renderSetup=()=>{N.applyLang();$('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');N.save()};
  $('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${N.t('dup')}`;else if(S.players.length<16)S.players.push(v)});$('pName').value='';$('err').textContent=msg;N.renderSetup();$('pName').focus()};
  $('pList').onclick=e=>{const b=e.target.closest('[data-del]');if(b){S.players.splice(+b.dataset.del,1);N.renderSetup()}};
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;N.renderSetup()});
  let ac=null;
  N.tone=(f,d,v,type,delay)=>{if(!KK.snd())return;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}};
  N.noise=(d,v,delay)=>{if(!KK.snd())return;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=900;s.buffer=b;s.connect(f);f.connect(g);g.connect(ac.destination);g.gain.value=v||.4;s.start(ac.currentTime+(delay||0))}catch(e){}};
  N.buzz=p=>{if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}};
  N.fanfare=()=>{[523,659,784,1047].forEach((f,i)=>N.tone(f,.25,.08,'sine',i*.13));N.buzz([60,40,60])};
  N.lines=(src,lang,k)=>src[lang][k].trim().split('\n').map(x=>x.trim()).filter(Boolean);
  /* draw an index that hasn't been used recently (remembered across games) */
  N.draw=(ukey,n)=>{let used=[];try{used=JSON.parse(localStorage.getItem(ukey)||'[]')}catch(e){}if(!Array.isArray(used))used=[];
    let pool=[...Array(n).keys()].filter(i=>!used.includes(i));if(!pool.length){/* everything seen: start again, but not with the cards of the last minutes */used=used.filter(i=>i<n).slice(-Math.floor(n/4));pool=[...Array(n).keys()].filter(i=>!used.includes(i))}
    const i=pool[Math.floor(Math.random()*pool.length)];used.push(i);try{localStorage.setItem(ukey,JSON.stringify(used))}catch(e){}return i};
  N.board=(sc,unit)=>Object.entries(sc).sort((a,b)=>b[1]-a[1]).map(([n,s],i,a)=>`<li><span class="r">${a.findIndex(x=>x[1]===s)+1}</span><span class="nm">${esc(n)}</span><b>${s}${unit||''}</b></li>`).join('');
  $('back').onclick=()=>{if(N.VIEW==='setup')location.href='index.html';else{N.renderSetup();N.show('setup')}};
  /* online: show all texts right away, before the server has answered */
  if(window.KO&&KO.code)N.applyLang();
  return N;
};
