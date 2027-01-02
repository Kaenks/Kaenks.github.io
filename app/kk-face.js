/* Känks 7.2 – profile pictures: your photo, a game figure you picked, or simply your first letter. No drawn people any more. */
(()=>{
const ART=['touch','rev','imp','pan','who','bomb','tabu','tod','chain','emoji','wave','lie','hot','guess','wolf','draw','slf','five','never','rather','bolt','take','esc','hotel','ward','dolls'];
const isArt=a=>ART.includes(a);let U=0;
const hash=s=>{let h=0;for(const c of String(s||''))h=(h*31+c.codePointAt(0))>>>0;return h};
const BG=[['#3a2f6b','#6d5bd0'],['#1f4d6b','#3d9bd6'],['#6b2f4d','#d0507f'],['#2f5b3f','#4fb37a'],['#6b4a1f','#e09a3d'],['#2d2d36','#5a5a6e']];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st=document.createElement('style');st.textContent=`.kini{display:grid;place-items:center;width:100%;height:100%;border-radius:inherit;container-type:size;color:#fff;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 76%,#fff),color-mix(in srgb,var(--c) 84%,#000));text-shadow:0 1px 3px rgba(0,0,0,.4)}
.kini b{all:unset;font:800 20px/1 -apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif;font-size:46cqmin;color:#fff}
.kfp{position:fixed;inset:0;z-index:120;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.5);animation:kfpF .2s}
.kfp>div{width:100%;max-width:560px;max-height:88svh;overflow-y:auto;box-sizing:border-box;border-radius:38px 38px 0 0;padding:16px 18px calc(env(safe-area-inset-bottom) + 24px);color:#fff;font-family:-apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif;background:radial-gradient(90% 240px at 15% 0,color-mix(in srgb,var(--w1,#7b2cff) 34%,transparent),transparent),var(--sheet,#17142a);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 -14px 50px rgba(0,0,0,.5);animation:kfpU .35s cubic-bezier(.2,.8,.2,1)}
.kfp header{all:unset;display:grid;grid-template-columns:44px 1fr 44px;align-items:center;margin-bottom:16px}.kfp header b{text-align:center;font-size:17px;font-weight:600}
.kfp header button{width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.13)}.kfp header svg{width:20px;height:20px}
.kfp section{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.kfp section button{aspect-ratio:1;min-height:0;padding:0;border:0;border-radius:50%;overflow:hidden;background:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);transition:transform .25s cubic-bezier(.34,1.5,.64,1)}.kfp section button:active{transform:scale(.92)}
.kfp section button.on{outline:3px solid var(--y,#ffd84d);outline-offset:3px}.kfp section svg{display:block;width:100%;height:100%}
@keyframes kfpF{from{opacity:0}}@keyframes kfpU{from{transform:translateY(100%)}}@media (prefers-reduced-motion:reduce){.kfp,.kfp>div{animation:none}}`;document.head.appendChild(st);
const artFace=(a,o)=>{o=o||{};const g='ab'+(++U).toString(36),[c0,c1]=BG[hash(a)%BG.length];return `<svg viewBox="0 0 200 200" ${o.cls?`class="${o.cls}"`:''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><radialGradient id="${g}" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c0}"/></radialGradient></defs>${o.flat?'':`<rect width="200" height="200" fill="url(#${g})"/>`}<g transform="translate(20 21) scale(.8)">${window.KK_ART_G?KK_ART_G(a):''}</g></svg>`};
const letter=n=>`<span class="kini" style="--c:${KK.faceCol(n||'?')}"><b>${esc(([...String(n||'?').trim()][0]||'?').toUpperCase())}</b></span>`;
window.KK_AV=(av,name,o)=>isArt(av)?artFace(av,o):letter(name);
window.KK_FACE=a=>isArt(a)?artFace(a):letter(a);
window.KK_FACES={ART,PRE:ART,isArt,isF:()=>false,of:av=>isArt(av)?av:'',
  /* pick a figure or go back to the first letter */
  edit(cur,done,name){const T={de:['Figur auswählen','Schließen','Anfangsbuchstabe'],tr:['Figür seç','Kapat','Baş harf'],en:['Choose a figure','Close','First letter']}[KK.lang()];const w=document.createElement('div');w.className='kfp';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.innerHTML=`<div><header><button type="button" data-x="1" aria-label="${T[1]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b>${T[0]}</b><i></i></header><section>${['',...ART].map(a=>`<button type="button" data-a="${a}" class="${a===(isArt(cur)?cur:'')?'on':''}" aria-label="${a||T[2]}">${KK_AV(a,name)}</button>`).join('')}</section></div>`;
    w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]')){w.remove();return}const b=e.target.closest('[data-a]');if(b){w.remove();done&&done(b.dataset.a)}};document.body.appendChild(w)}};
/* once: the old drawn faces and the old standard picture (hooded figure) become the first letter */
try{if(KK.get('kk_av72','')!=='1'){const p=KK.profile();if(p&&(!isArt(p.av)||p.av==='imp')){p.av='';KK.setProfile(p)}KK.set('kk_av72','1')}}catch(e){}
})();
