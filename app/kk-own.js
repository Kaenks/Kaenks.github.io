/* Känks 5.7 – home only: "own questions" in one place (write, share as a link, take over from friends)
   and friend links (index.html#add=CODE). Runs before kk-shell.js, which cleans up the address. */
(()=>{
const $=id=>document.getElementById(id),L=KK.lang();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={de:{title:'Eigene Fragen',sub:'Schreib eigene Karten. Sie werden zu den normalen gemischt.',ph:'Neue Karte schreiben …',add:'Hinzufügen',empty:'Noch keine eigenen Karten.',share:'Mit Freunden teilen',shareT:'Meine eigenen Fragen für Känks',imp:'{n} Karten von einem Freund',impB:'Sie werden zu deinen eigenen Karten hinzugefügt.',take:'Übernehmen',no:'Nicht jetzt',done:'{n} Karten übernommen ✓',copied:'Link kopiert ✓',bad:'Der Link ist unvollständig.',big:'Zu viele Karten für einen Link – es werden die ersten {n} geteilt.',
  fT:'Freund hinzufügen?',fB:'Freundescode {c}',fA:'Hinzufügen',fOk:'{n} ist jetzt dein Freund ✓',fName:'Leg zuerst dein Profil an.',more:'Hilfe, Daten & Rechtliches',
  k:{tod:{t:'Wahrheit',p:'Pflicht'},never:{f:'Familie',p:'Party'},rather:{f:'Familie',p:'Party'},hot:{_:'Fragen'},lie:{story:'Fragen',list:'Nenne 3'}}},
tr:{title:'Kendi soruların',sub:'Kendi kartlarını yaz. Normal kartlarla karıştırılır.',ph:'Yeni kart yaz …',add:'Ekle',empty:'Henüz kendi kartın yok.',share:'Arkadaşlarla paylaş',shareT:'Känks için kendi sorularım',imp:'Arkadaşından {n} kart',impB:'Kendi kartlarına eklenecek.',take:'Al',no:'Şimdi değil',done:'{n} kart eklendi ✓',copied:'Bağlantı kopyalandı ✓',bad:'Bağlantı eksik.',big:'Tek bağlantı için çok fazla kart – ilk {n} kart paylaşılıyor.',
  fT:'Arkadaş eklensin mi?',fB:'Arkadaş kodu {c}',fA:'Ekle',fOk:'{n} artık arkadaşın ✓',fName:'Önce profilini oluştur.',more:'Yardım, veri ve yasal',
  k:{tod:{t:'Doğruluk',p:'Cesaret'},never:{f:'Aile',p:'Parti'},rather:{f:'Aile',p:'Parti'},hot:{_:'Sorular'},lie:{story:'Sorular',list:'3 tane söyle'}}},
en:{title:'Own questions',sub:'Write your own cards. They get shuffled in with the normal ones.',ph:'Write a new card …',add:'Add',empty:'No cards of your own yet.',share:'Share with friends',shareT:'My own questions for Känks',imp:'{n} cards from a friend',impB:'They will be added to your own cards.',take:'Add them',no:'Not now',done:'{n} cards added ✓',copied:'Link copied ✓',bad:'The link is incomplete.',big:'Too many cards for one link – sharing the first {n}.',
  fT:'Add friend?',fB:'Friend code {c}',fA:'Add',fOk:'{n} is now your friend ✓',fName:'Create your profile first.',more:'Help, data & legal',
  k:{tod:{t:'Truth',p:'Dare'},never:{f:'Family',p:'Party'},rather:{f:'Family',p:'Party'},hot:{_:'Questions'},lie:{story:'Questions',list:'Name 3'}}}}[L];
const t=(k,o)=>{let v=T[k]??k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
const K=T.k,GS=Object.keys(K),get=g=>KK.own(g),count=()=>GS.reduce((a,g)=>a+Object.values(get(g)).reduce((b,l)=>b+(Array.isArray(l)?l.length:0),0),0);
const setL=(g,k,l)=>{const d=get(g);d[k]=l.slice(0,200);KK.set('kk_own_'+g,JSON.stringify(d))};
const toast=m=>window.KKI?KKI.toast(m):0;
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
let G='tod',Q='t';
const st=document.createElement('style');st.textContent=`.owg{display:flex;gap:8px;overflow-x:auto;margin:0 -18px 14px;padding:2px 18px;scrollbar-width:none}.owg::-webkit-scrollbar{display:none}
.owg button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:rgba(120,120,128,.24);color:#fff;font:600 15px var(--sf)}.owg button.on{background:#fff;color:#000}
.ows{display:flex;padding:3px;margin-bottom:14px;border-radius:999px;background:rgba(118,118,128,.24)}.ows button{flex:1;min-height:40px;border:0;border-radius:999px;background:none;color:#fff;font:600 15px var(--sf)}.ows button.on{background:rgba(255,255,255,.22)}
.owa{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.owa input{min-height:52px;padding:0 16px;border:0;outline:0;border-radius:18px;background:var(--s2,#2c2c2e);color:#fff;font:400 17px var(--sf)}.owa button{width:52px;min-height:52px;border:0;border-radius:50%;background:var(--tint);color:#140a00;font:400 28px/1 var(--sf)}
.owl{margin-top:14px;border-radius:24px;overflow:hidden;background:var(--s2,#2c2c2e)}.owl div{position:relative;display:flex;align-items:center;gap:8px;min-height:52px;padding:8px 6px 8px 16px;font:400 16px/1.35 var(--sf)}.owl div+div::before{content:"";position:absolute;left:16px;right:0;top:0;height:.5px;background:rgba(84,84,88,.6)}.owl span{flex:1;min-width:0;overflow-wrap:anywhere}.owl button{flex:none;width:44px;height:44px;border:0;background:none;color:rgba(235,235,245,.5);font-size:20px}
.owl p{margin:0;padding:22px;text-align:center;color:rgba(235,235,245,.6);font:400 16px var(--sf)}
.owb{display:block;width:100%;min-height:54px;margin-top:16px;border:0;border-radius:999px;background:#fff;color:#000;font:600 17px var(--sf)}.owb:disabled{opacity:.4}
.owd{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:24px;background:rgba(0,0,0,.55);font-family:var(--sf)}.owd>div{width:100%;max-width:340px;padding:24px 20px 18px;border-radius:34px;background:var(--sheet,#17142a);box-shadow:var(--rim),0 24px 60px rgba(0,0,0,.5);color:#fff;text-align:center}.owd b{display:block;font:700 21px/1.2 var(--sf)}.owd p{margin:8px 0 18px;font:400 16px/1.4 var(--sf);color:rgba(235,235,245,.7)}.owd button{width:100%;min-height:50px;border:0;border-radius:999px;font:600 17px var(--sf);color:#fff;background:rgba(120,120,128,.28)}.owd .y{margin-bottom:10px;background:#fff;color:#000}`;document.head.appendChild(st);
const sh=$('ownS');
function paint(){if(!K[G][Q])Q=Object.keys(K[G])[0];const l=get(G)[Q]||[],gn=g=>window.KKI?KKI.t('g_'+g):g;
  $('ownB').innerHTML=`<div class="owg">${GS.map(g=>`<button type="button" data-g="${g}" class="${g===G?'on':''}">${esc(gn(g))}</button>`).join('')}</div>
  ${Object.keys(K[G]).length>1?`<div class="ows">${Object.entries(K[G]).map(([k,n])=>`<button type="button" data-q="${k}" class="${k===Q?'on':''}">${esc(n)}</button>`).join('')}</div>`:''}
  <form class="owa"><input maxlength="200" autocomplete="off" placeholder="${esc(t('ph'))}" aria-label="${esc(t('ph'))}" enterkeyhint="done"><button type="submit" aria-label="${esc(t('add'))}">+</button></form>
  <div class="owl">${l.length?l.map((x,i)=>`<div><span>${esc(x)}</span><button type="button" data-d="${i}" aria-label="✕">✕</button></div>`).join(''):`<p>${esc(t('empty'))}</p>`}</div>
  <button class="owb" type="button" data-s="1" ${count()?'':'disabled'}>${esc(t('share'))}</button>`;
  $('ownB').querySelector('form').onsubmit=e=>{e.preventDefault();const i=e.target.querySelector('input'),v=i.value.trim();if(!v)return;const l=get(G)[Q]||[];if(!l.some(x=>x.toLowerCase()===v.toLowerCase()))l.unshift(v);setL(G,Q,l);paint();$('ownB').querySelector('input').focus()};val()}
async function share(){const o={};let n=0;GS.forEach(g=>Object.keys(K[g]).forEach(k=>{const l=(get(g)[k]||[]).slice(0,Math.max(0,60-n));if(l.length){(o[g]=o[g]||{})[k]=l;n+=l.length}}));if(!n)return;if(count()>n)toast(t('big',{n}));
  const u=new URL('index.html',location.href);u.search='';u.hash='own='+enc(o);const d={title:'Känks',text:t('shareT'),url:u.href};
  if(navigator.share){try{await navigator.share(d);return}catch(e){if(e&&e.name==='AbortError')return}}try{await navigator.clipboard.writeText(u.href);toast(t('copied'))}catch(e){prompt('',u.href)}}
$('ownB').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g){G=b.dataset.g;paint()}else if(b.dataset.q){Q=b.dataset.q;paint()}else if(b.dataset.d!=null){const l=get(G)[Q]||[];l.splice(+b.dataset.d,1);setL(G,Q,l);paint()}else if(b.dataset.s)share()};
const val=()=>{const v=$('sOwnV');if(v)v.textContent=count()||''};
$('ownT').textContent=t('title');$('ownP').textContent=t('sub');$('sOwnL').textContent=t('title');$('moreT').textContent=$('sMoreL').textContent=t('more');
$('sOwnR').onclick=()=>{$('sets').classList.add('hide');sh.dataset.parent='sets';paint();sh.classList.remove('hide')};
$('sMoreR').onclick=()=>{$('sets').classList.add('hide');$('moreS').dataset.parent='sets';$('moreS').classList.remove('hide')};
/* pages opened from "more" come back to it */
$('moreS').addEventListener('click',e=>{if(!e.target.closest('#sHelpR,#sDataR,#sAboutR'))return;delete $('moreS').dataset.parent;$('moreS').classList.add('hide');setTimeout(()=>{document.querySelectorAll('.sheet:not(.hide)').forEach(s=>{if(s.id!=='moreS')s.dataset.parent='moreS'});$('moreS').dataset.parent='sets'},0)},true);
val();
function ask(b,p,y,fn){const o=document.createElement('div');o.className='owd';o.innerHTML=`<div role="alertdialog" aria-modal="true"><b>${esc(b)}</b><p>${esc(p)}</p><button class="y" type="button">${esc(y)}</button><button type="button">${esc(t('no'))}</button></div>`;document.body.appendChild(o);const c=o.querySelectorAll('button');c[0].onclick=()=>{o.remove();fn()};c[1].onclick=()=>o.remove()}
const free=f=>{if(document.querySelector('.onb'))setTimeout(()=>free(f),1200);else f()};
/* links: #own=… (questions) and #add=… (friend) */
const h=location.hash;
if(h.startsWith('#own=')){let o=null,n=0;const clean={};try{o=dec(h.slice(5));GS.forEach(g=>Object.keys(K[g]).forEach(k=>{const l=o[g]&&o[g][k];if(!Array.isArray(l))return;const c=l.filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim().slice(0,200)).slice(0,60);if(c.length){(clean[g]=clean[g]||{})[k]=c;n+=c.length}}))}catch(e){}
  setTimeout(()=>free(()=>{if(!n){toast(t('bad'));return}ask(t('imp',{n}),t('impB'),t('take'),()=>{let a=0;for(const g in clean)for(const k in clean[g]){const l=get(g)[k]||[];clean[g][k].forEach(x=>{if(!l.some(y=>y.toLowerCase()===x.toLowerCase())){l.push(x);a++}});setL(g,k,l)}val();toast(t('done',{n:a}))})}),900)}
if(/^#add=[A-Z0-9]{6}$/i.test(h)){const c=h.slice(5).toUpperCase();setTimeout(()=>free(()=>ask(t('fT'),t('fB',{c}),t('fA'),async()=>{if(!(KK.profile()||{}).name){toast(t('fName'));return}try{const n=await KF.addByCode(c);toast(t('fOk',{n}));KF.open()}catch(e){toast(String(e&&e.message||e).slice(0,80))}})),900)}
})();
