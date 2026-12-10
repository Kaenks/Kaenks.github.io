/* Känks: simple Apple-style game setup (rows that open sheets) + "leave game?" dialog */
(()=>{
const L=KK.lang();
const T={de:{goal:'Ziel',how:'Anleitung',players:'Spieler',teams:'Teams',cats:'Kategorien',on:'An',off:'Aus',sel:'{n} ausgewählt',done:'Fertig',back:'Zurück',leaveT:'Spiel verlassen?',leaveB:'Euer Spielstand geht verloren, wenn ihr jetzt rausgeht.',stay:'Weiterspielen',leave:'Verlassen',opt:'Einstellungen'},
  tr:{goal:'Hedef',how:'Nasıl oynanır',players:'Oyuncular',teams:'Takımlar',cats:'Kategoriler',on:'Açık',off:'Kapalı',sel:'{n} seçili',done:'Tamam',back:'Geri',leaveT:'Oyundan çık?',leaveB:'Şimdi çıkarsanız oyun durumu kaybolur.',stay:'Oynamaya devam',leave:'Çık',opt:'Ayarlar'},
  en:{goal:'Goal',how:'How to play',players:'Players',teams:'Teams',cats:'Categories',on:'On',off:'Off',sel:'{n} selected',done:'Done',back:'Back',leaveT:'Leave the game?',leaveB:'Your game progress will be lost if you leave now.',stay:'Keep playing',leave:'Leave',opt:'Settings'}}[L]||{};
const t=(k,o)=>{let v=T[k]||k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
const EMO={pickT:'🍾',spiceT:'🌶️',livesT:'❤️',timeT:'⏱️',sndT:'🔊',impN:'🕵️',hint:'💡',catsT:'🗂️',modeT:'🎭',roundsT:'🔁',goalT:'🏁',fuseT:'💣',tiltT:'📱',invT:'🔄',diffT:'🎚️',ty_cat:'🗂️',ty_start:'🔤',ty_sit:'🎬',teamsT:'👥',taskT:'🧩',ty_syl:'🔡',gamesT:'🎲',playersT:'👥',howT:'📖',setT:'⚙️',optT:'⚙️'};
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
.ks-card .b .stay{background:color-mix(in srgb,var(--acc,#8f6bff) 70%,rgba(255,255,255,.15))}.ks-card .b .go{color:#ff8a9a;background:rgba(255,45,85,.18)}`;
function swipe(sh,close){let y0=null,dy=0,drag=false,t0=0,x0=0;
  sh.addEventListener('touchstart',e=>{if(sh.scrollTop>2||e.target.closest('input,textarea')){y0=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;drag=false;t0=Date.now()},{passive:true});
  sh.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);if(!drag){if(d>8&&dx<d)drag=true;else{if(d<-4||dx>12)y0=null;return}}dy=Math.max(0,d);if(e.cancelable)e.preventDefault();sh.style.transition='none';sh.style.transform='translateY('+dy+'px)'},{passive:false});
  const end=()=>{if(!drag){y0=null;return}const v=dy/Math.max(1,Date.now()-t0);y0=null;drag=false;if(dy>110||(dy>45&&v>.55))close();else{sh.style.transition='transform .25s';sh.style.transform=''}};
  sh.addEventListener('touchend',end);sh.addEventListener('touchcancel',end)}
function sheet(title,nodes){const ov=document.createElement('div');ov.className='ks-ov hide';ov.innerHTML=`<div class="ks-sh"><div class="ks-hd"><button class="ks-bk" type="button" aria-label="${esc(t('back'))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${esc(title)}</h2></div><div class="ks-body"></div><button class="ks-done" type="button">${esc(t('done'))}</button></div>`;
  document.body.appendChild(ov);const body=ov.querySelector('.ks-body'),sh=ov.querySelector('.ks-sh');nodes.forEach(n=>body.appendChild(n));
  const close=()=>{sh.style.transition='transform .22s';sh.style.transform='translateY(105%)';setTimeout(()=>{ov.classList.add('hide');sh.style.transition='';sh.style.transform='';refresh()},210)};
  ov.querySelector('.ks-bk').onclick=close;ov.querySelector('.ks-done').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close()});swipe(sh,close);
  return {open:()=>{ov.classList.remove('hide');try{KK.vib()&&navigator.vibrate&&navigator.vibrate(8)}catch(e){}},ov}}
const rows=[];let list=null;
function keyOf(el){if(!el)return '';if(el.dataset&&el.dataset.i)return el.dataset.i;const d=el.querySelector('[data-i]');return d?d.dataset.i:''}
function value(r){if(r.kind==='players'){const n=document.querySelectorAll('#pList .chip, #pList > *').length;return String(n)}
  if(r.kind==='how')return '';
  const sc=r.src;const on=sc.querySelector('.seg button.on, .seg .on');if(on)return on.textContent.trim();
  const pills=sc.querySelectorAll('.pills [aria-pressed], .pills button');if(pills.length){const n=[...pills].filter(p=>p.getAttribute('aria-pressed')==='true'||p.classList.contains('on')).length;return t('sel',{n})}
  const sws=sc.querySelectorAll('input.sw');if(sws.length>1)return t('sel',{n:[...sws].filter(x=>x.checked).length});const tm=sc.querySelectorAll('.tm li, .team');if(tm.length)return '';return ''}
function refresh(){rows.forEach(r=>{if(r.inline)return;const hid=r.src.classList.contains('hide')||r.src.closest('.hide:not(.ks-ov)');const h=!!hid&&r.kind!=='players'&&r.kind!=='how';if(r.el.classList.contains('hide')!==h)r.el.classList.toggle('hide',h);const v=r.el.querySelector('.v');if(v){const nv=value(r);if(v.textContent!==nv)v.textContent=nv}})}
const cap=s=>{s=String(s||'').trim();return s&&s===s.toUpperCase()&&/[A-ZÄÖÜ]/.test(s)?s.charAt(0)+s.slice(1).toLowerCase():s};
function addRow(r){r.label=cap(r.label);if(r.label.length>26&&r.emo==='🏁')r.label=t('goal');const b=document.createElement(r.inline?'label':'button');b.className='ks-row';if(!r.inline)b.type='button';
  b.innerHTML=`<span class="e">${r.emo}</span><span class="l">${esc(r.label)}</span>${r.inline?'':'<span class="v"></span><svg class="c" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'}`;
  if(r.inline){b.appendChild(r.input);r.el=b}else{const s=sheet(r.label,[r.src]);b.onclick=()=>s.open();r.el=b;r.sheet=s}
  list.appendChild(b);rows.push(r)}
function build(){const S=document.getElementById('setup');if(!S||S.dataset.ks||window.KS_OFF)return;const grps=[...S.querySelectorAll(':scope > .grp')];if(!grps.length||!document.getElementById('go'))return;S.dataset.ks='1';
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  list=document.createElement('div');list.className='ks-list';const big=S.querySelector('.big');(big||grps[0]).after?(big?big.after(list):grps[0].before(list)):0;
  const how=grps.find(g=>g.querySelector('[data-i="howT"]'));const pl=grps.find(g=>g.querySelector('#pList'));
  if(how)addRow({kind:'how',emo:'📖',label:t('how'),src:how});
  if(pl)addRow({kind:'players',emo:'👥',label:t('players'),src:pl});
  grps.forEach(g=>{if(g===how||g===pl)return;const gk=keyOf(g.querySelector(':scope > .gt'))||'';const lis=[...g.querySelectorAll('.li')].filter(li=>!li.closest('.teams'));
    const hasTeams=g.querySelector('.teams, #teams, .tm');const nSw=lis.filter(li=>li.querySelector('input.sw')&&!li.querySelector('.seg,.pills')).length;
    if(hasTeams||!lis.length||nSw>=3){addRow({kind:'grp',emo:EMO[gk]||(hasTeams?'👥':'⚙️'),label:(g.querySelector('.gt')||{}).textContent||t('opt'),src:g});return}
    lis.forEach(li=>{const lab=li.querySelector('.lab');const k=lab?keyOf(lab)||(lab.dataset&&lab.dataset.i)||'':gk;const sw=li.querySelector('input.sw,input[type=checkbox]');const seg=li.querySelector('.seg,.pills');
      const label=(lab?(()=>{const c=lab.cloneNode(true);c.querySelectorAll('.sub,small').forEach(x=>x.remove());return c.textContent})():'')||(g.querySelector('.gt')||{}).textContent||t('opt');const lk=lab?keyOf(lab):k;
      if(sw&&!seg){const wrap=document.createElement('span');wrap.className='ks-sw';addRow({kind:'sw',inline:true,emo:EMO[lk]||'⚙️',label:label.trim(),input:sw,src:li});li.classList.add('ks-gone');return}
      if(lab)lab.classList.add('ks-lab');addRow({kind:'li',emo:EMO[lk]||EMO[gk]||'⚙️',label:label.trim(),src:li})});
    if(![...g.querySelectorAll('.li')].some(li=>!li.classList.contains('ks-gone')&&li.closest('.grp')===g))g.classList.add('ks-gone')});
  [how,pl].forEach(g=>{});
  /* keep ".sub" hint rows of a group (e.g. wave solo hint) visible under the list */
  document.addEventListener('click',()=>setTimeout(refresh,30),true);document.addEventListener('change',()=>setTimeout(refresh,30),true);
  new MutationObserver(()=>refresh()).observe(S,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-pressed']});
  document.querySelectorAll('.ks-ov').forEach(o=>new MutationObserver(()=>refresh()).observe(o,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-pressed']}));
  /* tap feedback */
  list.addEventListener('touchstart',e=>{const r=e.target.closest('.ks-row');if(r){r.classList.add('prs');setTimeout(()=>r.classList.remove('prs'),180)}},{passive:true});
  refresh();}
/* ---------- leave-game dialog ---------- */
let allow=false;
function inGame(){const S=document.getElementById('setup');if(!S)return false;const vis=e=>e&&!e.classList.contains('hide')&&getComputedStyle(e).display!=='none';
  if(vis(S))return false;if(['over','win','result'].some(id=>vis(document.getElementById(id))))return false;return true}
KK.confirmLeave=(onLeave,onStay)=>{const stay=()=>{d.remove();if(onStay)onStay()};const d=document.createElement('div');d.className='ks-dlg';d.innerHTML=`<div class="ks-card" role="alertdialog" aria-modal="true"><h3>${esc(t('leaveT'))}</h3><p>${esc(t('leaveB'))}</p><div class="b"><button class="stay" type="button">${esc(t('stay'))}</button><button class="go" type="button">${esc(t('leave'))}</button></div></div>`;
  if(!document.getElementById('ksCss2')){const st=document.createElement('style');st.id='ksCss2';st.textContent=css;document.head.appendChild(st)}
  document.body.appendChild(d);try{KK.vib()&&navigator.vibrate&&navigator.vibrate(15)}catch(e){}
  d.querySelector('.stay').onclick=stay;d.addEventListener('click',e=>{if(e.target===d)stay()});d.querySelector('.go').onclick=()=>{d.remove();onLeave()}};
KK.leaveNow=()=>{const b=document.getElementById('back')||document.getElementById('cBack');if(!b){location.href='index.html';return}allow=true;try{b.click()}finally{allow=false}};
document.addEventListener('click',e=>{const b=e.target.closest('#back,#cBack');if(!b||allow||window.KS_OFF)return;if(!inGame())return;e.preventDefault();e.stopImmediatePropagation();
  KK.confirmLeave(()=>{allow=true;b.click();allow=false})},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(build,0));else setTimeout(build,0);
})();
