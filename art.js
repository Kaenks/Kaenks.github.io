/* Känks game logos: ready-made 3D pictures in app/art/ (480 px, transparent).
   To change one, replace its file. New logo: add the file here, in IDS and in FILES of app/sw.js. */
(()=>{
const IDS=['touch', 'rev', 'imp', 'pan', 'who', 'bomb', 'esc', 'hotel', 'ward', 'dolls', 'tabu', 'tod', 'rather', 'never', 'bolt', 'bid', 'slf', 'wave', 'guess', 'emoji', 'lie', 'chain', 'hot', 'boom', 'draw', 'wolf', 'five', 'vamp', 'cup','party', 'take'],DIR='app/art/';
/* special poses; everything else always uses the normal picture */
const POSE={'imp:caught':'imp-caught','slf:win':'cup'};
/* in Turkish the werewolf game is known as Vampir Köylü */
const tr=()=>(window.KK&&KK.lang?KK.lang():document.documentElement.lang)==='tr';
const src=(id,mood)=>{if(id==='wolf'&&tr())id='vamp';return IDS.includes(id)?DIR+(POSE[id+':'+mood]||id)+'.webp':''};
window.KK_ART_IDS=IDS.filter(i=>i!=='take'&&i!=='party');
/* inside another <svg viewBox="0 0 200 200"> */
window.KK_ART_G=(id,mood)=>{const s=src(id,mood);return s?`<image href="${s}" width="200" height="200"/>`:''};
window.KK_ART=(id,mood,cls)=>`<svg class="${cls||'art'}" viewBox="0 0 200 200" aria-hidden="true">${KK_ART_G(id,mood)}</svg>`;
/* as <img>: for long lists */
window.KK_ARTI=(id,cls)=>{const s=src(id);return s?`<img class="${cls||'art kai'}" src="${s}" alt="" decoding="async" draggable="false">`:''};
})();
