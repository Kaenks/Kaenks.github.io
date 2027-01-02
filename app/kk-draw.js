/* Känks drawing pad: used by "Doodle King" on one phone and online. Strokes are kept as [colour, size, x,y,x,y …] in a 1000 × 1200 grid,
   so they look the same on every phone. */
window.KK_PAD=(()=>{
const COL=['#111114','#ff375f','#ff9f0a','#ffd60a','#30d158','#0a84ff','#bf5af2','#8b5a2b','#ffffff'],SZ=[9,20,44];
if(!document.getElementById('kdCss')){const st=document.createElement('style');st.id='kdCss';st.textContent=`
.dpad{display:flex;flex-direction:column;align-items:center;width:100%}
.dcv{margin-inline:auto;position:relative;width:min(100%,440px,calc((var(--H,100svh) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - var(--dh,306px) - var(--kb,0px))/1.2));aspect-ratio:5/6;min-width:150px;border-radius:26px;overflow:hidden;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.4)}
.dcv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}
.dtl{display:grid;grid-template-columns:repeat(9,1fr);gap:6px;width:100%;max-width:440px;margin:12px auto 0}
.dtl button{min-width:0;min-height:44px;padding:0;border:0;background:none;display:grid;place-items:center}
.dtl button i{width:30px;height:30px;border-radius:50%;background:var(--k);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);transition:transform .15s}.dtl button.on i{transform:scale(1.12);box-shadow:0 0 0 2.5px #000,0 0 0 5px #fff}.dtl .dpk i{background:var(--k)}
.dpal{position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center;animation:kdF .18s}.dpal.out{opacity:0;transition:opacity .18s}.dpi{width:100%;max-width:520px;background:#1c1c1e;border-radius:26px 26px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));display:grid;gap:14px;animation:kdU .26s cubic-bezier(.2,.9,.25,1)}.dpi b{font:600 17px var(--sf);color:#fff;text-align:center}.dpg{display:grid;grid-template-columns:repeat(12,1fr);gap:5px}.dpg button{aspect-ratio:1;min-width:0;min-height:0;border:0;border-radius:50%;padding:0;background:var(--k);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}.dpg button.on{box-shadow:0 0 0 2px #1c1c1e,0 0 0 4px #fff}.dpo{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border-radius:16px;background:rgba(120,120,128,.26);color:#fff;font:600 16px var(--sf);position:relative;overflow:hidden}.dpo input{position:absolute;inset:0;opacity:0;width:100%;height:100%}@keyframes kdF{from{opacity:0}}@keyframes kdU{from{transform:translateY(100%)}}
.dtb{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;width:100%;max-width:440px;margin:6px auto 0}
.dtb button{min-height:46px;border:0;border-radius:16px;background:rgba(120,120,128,.26);color:#fff;display:grid;place-items:center;padding:0}.dtb button.on{background:rgba(255,255,255,.9);color:#000}.dtb button i{display:block;border-radius:50%;background:currentColor}.dtb svg{width:22px;height:22px}.dtb button:disabled{opacity:.35}.dtb button.arm{background:#ff375f;color:#fff;animation:kdA .5s}@keyframes kdA{30%{transform:scale(1.08)}}
.dtop{display:flex;align-items:center;gap:12px;width:100%;max-width:440px;margin:4px auto 12px;min-height:48px}.dtop .dt{font:800 30px/1 var(--sf);font-variant-numeric:tabular-nums;min-width:54px;text-align:start}.dtop .dt.low{color:#ff375f}.dtop .dw{flex:1;min-width:0;min-height:48px;padding:0 16px;border:0;border-radius:16px;background:#1c1c1e;color:#fff;font:600 17px/1.2 var(--sf);display:flex;align-items:center;justify-content:center;text-align:center;-webkit-user-select:none;user-select:none;touch-action:none}
.dbt{display:grid;grid-template-columns:2fr 1fr;gap:12px;width:100%;max-width:440px;margin:16px auto 0}.dbt button{min-height:54px;border-radius:999px;border:0;font:600 17px var(--sf);color:#fff;background:rgba(120,120,128,.28)}.dbt .pri{color:var(--accInk);background:linear-gradient(90deg,var(--acc),var(--acc2))}
.dwords{display:grid;gap:12px;width:100%;max-width:440px;margin:auto auto 0}.dwords button{min-height:72px;border:0;border-radius:24px;background:#1c1c1e;color:#fff;font:700 22px/1.2 var(--sf);padding:10px 18px;overflow-wrap:anywhere}.dwords button:active{transform:scale(.97);background:color-mix(in srgb,var(--acc) 40%,#1c1c1e)}
.dsol{display:grid;justify-items:center;gap:14px;margin:12px auto 0}.dsol img{width:min(46vw,190px);aspect-ratio:5/6;border-radius:20px;background:#fff;box-shadow:0 14px 34px rgba(0,0,0,.45)}.dsol b{font:800 28px/1.1 var(--sf);color:var(--acc);overflow-wrap:anywhere;text-align:center}
.dgal{display:flex;gap:12px;overflow-x:auto;width:calc(100% + 36px);margin:18px -18px 0;padding:0 18px 4px;scrollbar-width:none}.dgal::-webkit-scrollbar{display:none}.dgal figure{flex:none;width:104px;margin:0;text-align:center}.dgal img{width:104px;aspect-ratio:5/6;border-radius:16px;background:#fff;display:block}.dgal figcaption{margin-top:6px;font:500 13px/1.25 var(--sf);color:rgba(235,235,245,.7);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-height:620px){.dwords button{min-height:58px;font-size:19px}.dtl button i{width:26px;height:26px}.dtop{margin-bottom:8px}.dbt{margin-top:10px}.dsol img{width:120px}}`;document.head.appendChild(st)}
const hexRGB=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255]};
const cOf=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:COL[v]||COL[0];
/* bucket: fill the area under the point; anti-aliased edges are soaked up, so no white seams stay */
const fill=(x,px,py,hex)=>{const c=x.canvas,w=c.width,h=c.height;px=Math.max(0,Math.min(w-1,Math.round(px)));py=Math.max(0,Math.min(h-1,Math.round(py)));
  const im=x.getImageData(0,0,w,h),d=im.data,at=i=>{const a=d[i+3]/255;return [d[i]*a+255*(1-a),d[i+1]*a+255*(1-a),d[i+2]*a+255*(1-a)]};
  const s0=at((py*w+px)*4),[fr,fg,fb]=hexRGB(hex),T=70;if(Math.abs(s0[0]-fr)+Math.abs(s0[1]-fg)+Math.abs(s0[2]-fb)<8)return;
  const seen=new Uint8Array(w*h),same=p=>{const q=at(p*4);return Math.abs(q[0]-s0[0])+Math.abs(q[1]-s0[1])+Math.abs(q[2]-s0[2])<T};
  const stack=[py*w+px];seen[py*w+px]=1;const hit=[];
  while(stack.length){const p=stack.pop();hit.push(p);const X=p%w,Y=(p-X)/w;
    for(const q of [X>0?p-1:-1,X<w-1?p+1:-1,Y>0?p-w:-1,Y<h-1?p+w:-1])if(q>=0&&!seen[q]){seen[q]=1;if(same(q))stack.push(q);else seen[q]=2}}
  const put=p=>{const i=p*4;d[i]=fr;d[i+1]=fg;d[i+2]=fb;d[i+3]=255};
  hit.forEach(put);/* grow 1 px into the soft edge */for(let p=0;p<w*h;p++)if(seen[p]===2){const i=p*4,a=d[i+3]/255,v=at(i),l=(v[0]+v[1]+v[2])/3;if(l>90)put(p)}
  x.putImageData(im,0,0)};
const paint=(x,w,s)=>{const k=w/1000,n=(s.length-2)/2;if(s[1]==='f'){fill(x,s[2]*k,s[3]*k,cOf(s[0]));return}
  x.strokeStyle=x.fillStyle=cOf(s[0]);x.lineWidth=SZ[s[1]]*k||4;x.lineCap=x.lineJoin='round';if(n<2){x.beginPath();x.arc(s[2]*k,s[3]*k,x.lineWidth/2,0,7);x.fill();return}
  x.beginPath();x.moveTo(s[2]*k,s[3]*k);for(let i=1;i<n-1;i++){const a=s[2+i*2],b=s[3+i*2],c=s[4+i*2],d=s[5+i*2];x.quadraticCurveTo(a*k,b*k,(a+c)/2*k,(b+d)/2*k)}x.lineTo(s[n*2]*k,s[n*2+1]*k);x.stroke()};
const image=(st,w)=>{const c=document.createElement('canvas');c.width=w||300;c.height=c.width*1.2;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);st.forEach(s=>paint(x,c.width,s));return c.toDataURL('image/jpeg',.82)};
/* every colour: hues across, light to dark down, plus a grey row */
const PAL=(()=>{const o=[],hx=(h,s,l)=>{s/=100;l/=100;const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l),v=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(v*255).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)};
  for(const l of [85,70,55,42,30])for(let h=0;h<360;h+=30)o.push(hx(h,l>80?80:90,l));for(let i=0;i<12;i++){const v=Math.round(255*i/11).toString(16).padStart(2,'0');o.push('#'+v+v+v)}
  ['#f5d0b5','#e0a882','#c68c5e','#8f5b31','#5b371f','#ffcf99'].forEach(c=>o.push(c));return o})();
const LB={de:['Rückgängig','Alles löschen','Füllen','Alle Farben','Eigene Farbe','Pinsel'],tr:['Geri al','Hepsini sil','Doldur','Tüm renkler','Özel renk','Fırça'],en:['Undo','Clear all','Fill','All colours','Custom colour','Brush']}[window.KK&&KK.lang?KK.lang():'de']||['Undo','Clear all','Fill','All colours','Custom colour','Brush'];
const QUICK=['#111114','#ffffff','#ff375f','#ff9f0a','#ffd60a','#30d158','#0a84ff','#bf5af2'];
const IB='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11.5L11.5 5l7 7-6.5 6.5a2 2 0 0 1-2.8 0L5 14.3a2 2 0 0 1 0-2.8z"/><path d="M5.5 12h12.5"/><path d="M8.5 7.5L6 5"/><path d="M20 15.5s1.8 2.2 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-1.2 1.8-3.4 1.8-3.4z" fill="currentColor"/></svg>';
const make=(box,o)=>{box.innerHTML=`<div class="dcv"><canvas></canvas></div>${o.draw?`<div class="dtl">${QUICK.map(c=>`<button type="button" data-c="${c}" style="--k:${c}" aria-label="${c}"><i></i></button>`).join('')}<button type="button" data-p="1" class="dpk" aria-label="${LB[3]}"><i></i></button></div><div class="dtb">${SZ.map((s,i)=>`<button type="button" data-s="${i}" aria-label="${LB[5]} ${i+1}"><i style="width:${[7,14,24][i]}px;height:${[7,14,24][i]}px"></i></button>`).join('')}<button type="button" data-f="1" aria-label="${LB[2]}">${IB}</button><button type="button" data-u="1" aria-label="${LB[0]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button><button type="button" data-x="1" aria-label="${LB[1]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6.5h17M9.5 6.5V4.2c0-.4.3-.7.7-.7h3.6c.4 0 .7.3.7.7v2.3M6 6.5l1 13.1c.1.8.7 1.4 1.5 1.4h7c.8 0 1.4-.6 1.5-1.4l1-13.1M10 11v6M14 11v6"/></svg></button></div>`:''}`;
  const cv=box.querySelector('canvas'),x=cv.getContext('2d',{willReadFrequently:true}),base=document.createElement('canvas'),bx=base.getContext('2d',{willReadFrequently:true});
  let st=[],cur=null,col='#111114',sz=1,W=0,tSend=0,tool='b',raf=0;
  const blit=()=>{x.clearRect(0,0,cv.width,cv.height);x.drawImage(base,0,0);if(cur)paint(x,W,cur)};
  const all=()=>{const r=cv.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(!r.width)return;W=r.width*d;if(cv.width!==Math.round(W)){cv.width=base.width=Math.round(W);cv.height=base.height=Math.round(W*1.2)}bx.clearRect(0,0,base.width,base.height);st.forEach(s=>{if(s!==cur)paint(bx,W,s)});blit()};
  const ui=()=>{box.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===col));const pk=box.querySelector('[data-p]');if(pk){const own=!QUICK.includes(col);pk.classList.toggle('on',own);pk.style.setProperty('--k',own?col:'conic-gradient(#ff375f,#ff9f0a,#ffd60a,#30d158,#0a84ff,#bf5af2,#ff375f)')}
    box.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',tool==='b'&&+b.dataset.s===sz));box.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',tool==='f'));box.querySelectorAll('[data-u],[data-x]').forEach(b=>b.disabled=!st.length)};
  new ResizeObserver(all).observe(cv);
  if(o.draw){const pt=e=>{const r=cv.getBoundingClientRect();return [Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.height*1200)].map((v,i)=>Math.max(0,Math.min(i?1200:1000,v)))};
    const send=f=>{const n=performance.now();if(f||n-tSend>220){tSend=n;o.on&&o.on(st.length-1,st[st.length-1].slice(),st)}};
    cv.addEventListener('pointerdown',e=>{if(cur||st.length>=900)return;e.preventDefault();
      if(tool==='f'){const s=[col,'f',...pt(e)];st.push(s);paint(bx,W,s);blit();send(true);ui();return}
      cv.setPointerCapture(e.pointerId);cur=[col,sz,...pt(e)];cur.id=e.pointerId;st.push(cur);blit();send(true);ui()});
    cv.addEventListener('pointermove',e=>{if(!cur||cur.id!==e.pointerId)return;(e.getCoalescedEvents?e.getCoalescedEvents():[e]).concat(e).forEach(v=>{const [a,b]=pt(v),n=cur.length;if(Math.hypot(a-cur[n-2],b-cur[n-1])<6)return;cur.push(a,b);
        /* long lines are cut into pieces, so drawing never just stops */
        if(cur.length>600){const id=cur.id,la=cur[cur.length-2],lb=cur[cur.length-1];send(true);paint(bx,W,cur);cur=[col,sz,la,lb];cur.id=id;st.push(cur)}});
      if(!raf)raf=requestAnimationFrame(()=>{raf=0;blit()});send()});
    const up=e=>{if(!cur||cur.id!==e.pointerId)return;const s=cur;cur=null;paint(bx,W,s);blit();send(true)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    /* a finger on the picture never scrolls the page or swipes back */
    cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
    const picker=()=>{if(box.querySelector('.dpal'))return;const p=document.createElement('div');p.className='dpal';p.innerHTML=`<div class="dpi"><b>${LB[3]}</b><div class="dpg">${PAL.map(c=>`<button type="button" data-q="${c}" style="--k:${c}" class="${c===col?'on':''}" aria-label="${c}"></button>`).join('')}</div><label class="dpo"><input type="color" value="${col}"><span>🎨 ${LB[4]}</span></label></div>`;
      document.body.appendChild(p);const close=()=>{p.classList.add('out');setTimeout(()=>p.remove(),180)};
      p.onclick=e=>{const q=e.target.closest('[data-q]');if(q){col=q.dataset.q;if(tool!=='f')tool='b';ui();close()}else if(e.target===p)close()};
      p.querySelector('input').oninput=e=>{col=e.target.value.toLowerCase();ui()};p.querySelector('input').onchange=()=>close()};
    box.onclick=e=>{const b=e.target.closest('[data-c],[data-s],[data-u],[data-x],[data-p],[data-f]');if(!b||b.disabled)return;
      if(b.dataset.c)col=b.dataset.c;else if(b.dataset.p)return picker();else if(b.dataset.f)tool=tool==='f'?'b':'f';else if(b.dataset.s){sz=+b.dataset.s;tool='b'}
      else if(b.dataset.u){st.pop();o.on&&o.on(st.length,null,st);all()}else{if(!b.classList.contains('arm')){b.classList.add('arm');clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove('arm'),2200);return}b.classList.remove('arm');st=[];o.on&&o.on(-1,null,st);all()}ui()};ui()}
  return {set(a){st=a||[];all()},get:()=>st,image:w=>image(st,w),all}};
return {make,image,paint}})();
