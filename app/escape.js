/* Känks Escape Room #1 – „Letzter Zug“ v2: rendered scenes, real sound design, haptics */
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=KK.lang();
const TX={
de:{title:'Letzter Zug',sub:'Escape Room · Solo',story:'Du wachst in der letzten U-Bahn auf. Der Zug steht mitten im Tunnel. Die Türen sind zu, das Licht flackert – und irgendwer klopft an die Scheibe. Du hast 12 Minuten.',
  scareL:'Schreckmomente',bestL:'Deine Bestzeit',warn:'🎧 Mit Kopfhörern im Dunkeln spielen. Enthält Jumpscares.',go:'Einsteigen',hint:'💡 Tipp ({n})',
  turn:'Umdrehen',start:'Tippe auf Dinge, um sie zu untersuchen.',close:'Schließen',
  bag:'Unter dem Sitz liegt eine Tasche.',bagT:'TASCHE',bagP:'Jemand hat sie hier vergessen. Darin: eine alte Taschenlampe. Sie funktioniert noch.',take:'Mitnehmen',got:'{i} eingesteckt.',bagE:'Die Tasche ist leer.',
  paperT:'ZEITUNG',paperM:'Stadtanzeiger',paperD:'13. November 1998',paperH:'Linie 13: Letzter Zug spurlos verschwunden',paperP:'Der Zug verließ um 03:13 Uhr die Station Altmarkt und kam nie an. Ein Fahrgast rief noch seine Mutter an: „Er geht von Wagen zu Wagen. Er zählt die Lichter.“ Seitdem fehlt jede Spur.',
  winT:'FENSTER',winP:'Draußen nur Schwärze. Auf dem beschlagenen Glas: ein Handabdruck – von außen.',
  darkT:'ENDE DES WAGENS',darkP:'Zu dunkel. Du siehst nicht einmal deine Hand. Du brauchst Licht.',darkP2:'Im Lichtkegel: Kratzer in der Wand. Jemand hat das mit den Fingernägeln geschrieben.',wall1:'FOLGE DEN',wall2:'ROTEN PUNKTEN',
  mapT:'LINIENPLAN · LINIE 13',mapP:'Neun Stationen. Bei manchen klebt ein roter Punkt.',
  clockT:'UHR',clockP:'Die Uhr ist stehen geblieben. 03:13.',
  boxT:'NOTHAMMER',boxP:'Ein roter Kasten mit Symbolschloss. Tippe auf die Räder.',boxOpen:'Klick. Der Kasten springt auf.',boxE:'Der Kasten ist leer.',hammer:'Nothammer',torch:'Taschenlampe',key:'Schlüssel',
  posT:'WERBUNG',posAd:'KOMM NIE WIEDER ZU SPÄT.',posP:'Hinter dem dicken Glas klebt ein Umschlag. Mit bloßen Händen kommst du nicht ran.',posP2:'Hinter dem Glas klebt ein Umschlag.',smash:'Glas einschlagen',posGot:'Im Umschlag: ein kleiner Schlüssel und ein Zettel – „Für die Kabine. Er darf ihn nicht finden.“',posE:'Nur noch Scherben.',
  doorT:'FÜHRERSTAND',doorP:'Die Tür zur Fahrerkabine ist abgeschlossen.',doorKey:'Aufschließen',doorOpen:'Die Tür ist offen.',enter:'Hineingehen',
  cabT:'STEUERPULT',cabP:'Ein Tastenfeld leuchtet: TÜREN ENTRIEGELN – CODE EINGEBEN',back:'Zurück in den Wagen',wrong:'Falscher Code.',
  hints:['Schau unter die Sitze.','Am dunklen Ende des Wagens stand etwas an der Wand – aber du brauchst Licht.','Die Symbole von der Wand sind die Reihenfolge für das Schloss am roten Kasten.','Mit dem Hammer kannst du dickes Glas einschlagen.','Der Schlüssel passt zur Tür der Fahrerkabine.','Folge den roten Punkten auf dem Linienplan – von links nach rechts. Ihre Nummern sind der Code.'],
  noHint:'Keine Tipps mehr.',winH:'Entkommen!',winP:'Die Türen gleiten auf. Du rennst durch den Tunnel ins Licht. Hinter dir fährt der Zug los – ohne Licht, ohne Fahrer.',
  loseH:'Endstation.',loseP:'Das Licht geht aus. Der Zug fährt los. Jemand setzt sich neben dich.',best:'Bestzeit: {t}',newBest:'Neue Bestzeit! 🔥',share:'Teilen',again:'Nochmal',
  shareT:'Ich bin in {t} aus dem „Letzten Zug“ entkommen 🚇👁️ Schaffst du das? Känks Escape Room'},
tr:{title:'Son Tren',sub:'Kaçış Odası · Tek kişilik',story:'Son metroda uyanıyorsun. Tren tünelin ortasında durmuş. Kapılar kapalı, ışıklar titriyor – ve biri cama vuruyor. 12 dakikan var.',
  scareL:'Korku anları',bestL:'En iyi süren',warn:'🎧 Karanlıkta kulaklıkla oyna. Ani korkutmalar içerir.',go:'Bin',hint:'💡 İpucu ({n})',
  turn:'Arkana dön',start:'İncelemek için nesnelere dokun.',close:'Kapat',
  bag:'Koltuğun altında bir çanta var.',bagT:'ÇANTA',bagP:'Biri burada unutmuş. İçinde eski bir el feneri var. Hâlâ çalışıyor.',take:'Al',got:'{i} alındı.',bagE:'Çanta boş.',
  paperT:'GAZETE',paperM:'Şehir Postası',paperD:'13 Kasım 1998',paperH:'Hat 13: Son tren iz bırakmadan kayboldu',paperP:'Tren saat 03:13’te Altmarkt istasyonundan çıktı ve hiç varmadı. Bir yolcu annesini aradı: „Vagon vagon geziyor. Işıkları sayıyor.“ O günden beri hiçbir iz yok.',
  winT:'PENCERE',winP:'Dışarıda sadece karanlık. Buğulu camda bir el izi – dışarıdan.',
  darkT:'VAGONUN SONU',darkP:'Çok karanlık. Elini bile göremiyorsun. Işığa ihtiyacın var.',darkP2:'Işıkta duvarda çizikler var. Biri bunu tırnaklarıyla yazmış.',wall1:'KIRMIZI',wall2:'NOKTALARI İZLE',
  mapT:'HAT HARİTASI · HAT 13',mapP:'Dokuz istasyon. Bazılarının üstünde kırmızı bir nokta var.',
  clockT:'SAAT',clockP:'Saat durmuş. 03:13.',
  boxT:'ACİL ÇEKİÇ',boxP:'Sembol kilitli kırmızı bir kutu. Çarklara dokun.',boxOpen:'Klik. Kutu açıldı.',boxE:'Kutu boş.',hammer:'Acil çekiç',torch:'El feneri',key:'Anahtar',
  posT:'REKLAM',posAd:'BİR DAHA ASLA GEÇ KALMA.',posP:'Kalın camın arkasında bir zarf var. Çıplak elle ulaşamıyorsun.',posP2:'Camın arkasında bir zarf var.',smash:'Camı kır',posGot:'Zarfın içinde küçük bir anahtar ve bir not: „Kabin için. Onu bulmamalı.“',posE:'Sadece cam kırıkları kaldı.',
  doorT:'SÜRÜCÜ KABİNİ',doorP:'Sürücü kabininin kapısı kilitli.',doorKey:'Kilidi aç',doorOpen:'Kapı açık.',enter:'İçeri gir',
  cabT:'KONTROL PANELİ',cabP:'Bir tuş takımı yanıyor: KAPILARI AÇ – KODU GİR',back:'Vagona dön',wrong:'Yanlış kod.',
  hints:['Koltukların altına bak.','Vagonun karanlık ucunda duvarda bir şey yazıyordu – ama ışığa ihtiyacın var.','Duvardaki semboller kırmızı kutunun kilidinin sırası.','Çekiçle kalın camı kırabilirsin.','Anahtar sürücü kabininin kapısına uyuyor.','Hat haritasındaki kırmızı noktaları soldan sağa izle. Numaraları kod.'],
  noHint:'İpucu kalmadı.',winH:'Kaçtın!',winP:'Kapılar açılıyor. Tünelden ışığa doğru koşuyorsun. Arkanda tren hareket ediyor – ışıksız, sürücüsüz.',
  loseH:'Son durak.',loseP:'Işıklar sönüyor. Tren hareket ediyor. Biri yanına oturuyor.',best:'En iyi süre: {t}',newBest:'Yeni rekor! 🔥',share:'Paylaş',again:'Tekrar',
  shareT:'„Son Tren“den {t} içinde kaçtım 🚇👁️ Sen yapabilir misin? Känks Kaçış Odası'},
en:{title:'Last Train',sub:'Escape Room · Solo',story:'You wake up on the last underground train. It has stopped in the middle of the tunnel. The doors are shut, the lights flicker – and someone is knocking on the window. You have 12 minutes.',
  scareL:'Jumpscares',bestL:'Your best time',warn:'🎧 Play with headphones in the dark. Contains jumpscares.',go:'Get on',hint:'💡 Hint ({n})',
  turn:'Turn around',start:'Tap things to examine them.',close:'Close',
  bag:'There’s a bag under the seat.',bagT:'BAG',bagP:'Someone left it here. Inside: an old torch. It still works.',take:'Take it',got:'{i} picked up.',bagE:'The bag is empty.',
  paperT:'NEWSPAPER',paperM:'City Gazette',paperD:'13 November 1998',paperH:'Line 13: Last train vanishes without a trace',paperP:'The train left Altmarkt station at 03:13 and never arrived. One passenger called his mother: “He goes from car to car. He counts the lights.” There has been no trace since.',
  winT:'WINDOW',winP:'Nothing but blackness outside. On the fogged glass: a handprint – from the outside.',
  darkT:'END OF THE CAR',darkP:'Too dark. You can’t even see your hand. You need light.',darkP2:'In the beam: scratches in the wall. Someone wrote this with their fingernails.',wall1:'FOLLOW THE',wall2:'RED DOTS',
  mapT:'LINE MAP · LINE 13',mapP:'Nine stations. Some have a red dot stuck on them.',
  clockT:'CLOCK',clockP:'The clock has stopped. 03:13.',
  boxT:'EMERGENCY HAMMER',boxP:'A red box with a symbol lock. Tap the wheels.',boxOpen:'Click. The box springs open.',boxE:'The box is empty.',hammer:'Emergency hammer',torch:'Torch',key:'Key',
  posT:'ADVERT',posAd:'NEVER BE LATE AGAIN.',posP:'An envelope is stuck behind the thick glass. You can’t reach it with bare hands.',posP2:'An envelope is stuck behind the glass.',smash:'Smash the glass',posGot:'In the envelope: a small key and a note – “For the cab. He must not find it.”',posE:'Only shards left.',
  doorT:'DRIVER’S CAB',doorP:'The door to the driver’s cab is locked.',doorKey:'Unlock',doorOpen:'The door is open.',enter:'Go in',
  cabT:'CONTROL PANEL',cabP:'A keypad lights up: UNLOCK DOORS – ENTER CODE',back:'Back to the car',wrong:'Wrong code.',
  hints:['Look under the seats.','Something was written on the wall at the dark end of the car – but you need light.','The symbols on the wall are the order for the lock on the red box.','With the hammer you can smash thick glass.','The key fits the door of the driver’s cab.','Follow the red dots on the line map from left to right. Their numbers are the code.'],
  noHint:'No hints left.',winH:'Escaped!',winP:'The doors slide open. You run through the tunnel towards the light. Behind you the train starts moving – no lights, no driver.',
  loseH:'Last stop.',loseP:'The lights go out. The train starts moving. Someone sits down next to you.',best:'Best time: {t}',newBest:'New best time! 🔥',share:'Share',again:'Play again',
  shareT:'I escaped the “Last Train” in {t} 🚇👁️ Can you? Känks Escape Room'}};
const TX2={de:{home:'Startseite',sndL:'Ton',snd:'🔊 Lautstärke hoch – am besten mit Kopfhörern im Dunkeln. Enthält Schreckmomente.',back:'Zurück in den Wagen',backS:'Wagen',wndP:'Draußen nur Schwärze. Auf dem beschlagenen Glas: ein Handabdruck – von außen.'},
  tr:{home:'Ana sayfa',sndL:'Ses',snd:'🔊 Sesi aç – en iyisi karanlıkta kulaklıkla. Korku anları içerir.',back:'Vagona dön',backS:'Vagon',wndP:'Dışarıda sadece karanlık. Buğulu camda bir el izi – dışarıdan.'},
  en:{home:'Home',sndL:'Sound',snd:'🔊 Turn the volume up – best with headphones in the dark. Contains jumpscares.',back:'Back to the car',backS:'Car',wndP:'Nothing but blackness outside. On the fogged glass: a handprint – from the outside.'}};
for(const l in TX2)Object.assign(TX[l],TX2[l]);
const t=(k,o)=>{let s=(TX[L]||TX.de)[k];if(s==null)s=TX.de[k];if(o&&typeof s==='string')for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
document.documentElement.lang=L;document.title=t('title')+' – Känks';

/* ---------- puzzle ---------- */
const SYM=['△','○','✕','□'],SOL=[2,0,1],CODE='3816',TIME=12*60*1000;
const STATIONS=[['Nordpark',5,0],['Altmarkt',3,1],['Kirchgasse',9,0],['Hafen',8,1],['Uhrturm',2,0],['Friedhof',1,1],['Mühlweg',7,0],['Totenweg',6,1],['Endstation',4,0]];
const ICON={torch:'🔦',hammer:'🔨',key:'🗝️'};
const HOT={"dark":[44,40,12,13],"paper":[74,59,21,11],"bag":[12,58,30,17],"win":[12,40,15,16],"door":[36.25,36,27.49,38.88],"clock":[38,28.5,24,4.6],"map":[12,33.2,76,5],"box":[10,42,17,15],"poster":[71,39,20,20],"pad":[33.89,58.11,32.22,24.89]};
const VIEWHS={car:['dark','paper','bag','win'],wall:['door','clock','map','box','poster'],cab:['pad']};

/* ---------- settings ---------- */
let scares=KK.get('kk_esc_scare','1')!=='0',sndOn=KK.get('kk_esc_snd','1')!=='0';
const best=()=>+KK.get('kk_esc_best','0')||0;
const fmt=ms=>{const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};

/* ---------- audio: decoded files through Web Audio + ambient as media element (plays through the iPhone mute switch) ---------- */
const SN=['knock','scare','smash','clunk','pickup','beep','wrong','tick','whisper','flicker','steps','heart','whoosh','escape','lose'];
let ac=null,master=null,amb=null,heartSrc=null;const BUF={};
function initAudio(){if(!sndOn)return;
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(!master||master.context!==KK.audio.ctx()){master=ac.createGain();master.gain.value=.75;const comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination)}
    if(ac.state!=='running')ac.resume();const b=ac.createBuffer(1,1,22050),s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(0)}catch(e){}
  if(!amb){amb=new Audio('esc/snd/ambient.m4a');amb.loop=true;amb.preload='auto';amb.setAttribute('playsinline','')}
  amb.volume=.85;amb.currentTime=0;const p=amb.play();if(p&&p.catch)p.catch(()=>{});
  SN.forEach(n=>{if(BUF[n])return;BUF[n]='loading';fetch('esc/snd/'+n+'.m4a').then(r=>r.arrayBuffer()).then(a=>new Promise((res,rej)=>ac.decodeAudioData(a,res,rej))).then(b=>{BUF[n]=b}).catch(()=>{BUF[n]=null})})}
function play(n,vol,rate,loop){if(!sndOn)return null;if(master&&master.context!==KK.audio.ctx()){master=ac.createGain();master.gain.value=.75;master.connect(ac.destination)}const b=BUF[n];
  if(ac&&b&&typeof b==='object'){try{if(ac.state!=='running')ac.resume();const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate||1;s.loop=!!loop;g.gain.value=vol==null?1:vol;s.connect(g);g.connect(master);s.start();return s}catch(e){}}
  try{const a=new Audio('esc/snd/'+n+'.m4a');a.volume=Math.min(1,vol==null?1:vol);a.play().catch(()=>{})}catch(e){}return null}
function stopAll(){try{amb&&amb.pause()}catch(e){}if(heartSrc){try{heartSrc.stop()}catch(e){}heartSrc=null}}
document.addEventListener('visibilitychange',()=>{if(!G||G.over)return;if(document.hidden){try{amb&&amb.pause()}catch(e){}}else if(sndOn){try{amb&&amb.play().catch(()=>{})}catch(e){};ac&&ac.resume&&ac.resume()}});

/* ---------- haptics: Android vibrate, iPhone (iOS 18+) via the switch-input haptic ---------- */
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const hl=document.createElement('label');hl.setAttribute('aria-hidden','true');hl.style.cssText='position:fixed;left:-200px;top:0;opacity:0;pointer-events:none';hl.innerHTML='<input type="checkbox" switch>';document.body.appendChild(hl);
function tap(ms){if(!KK.vib())return;if(!IOS&&navigator.vibrate){try{navigator.vibrate(ms||15)}catch(e){}return}try{hl.click()}catch(e){}}
function hap(seq){(seq||[0]).forEach(d=>setTimeout(()=>tap(30),d))}
const HAP={light:[0],pick:[0,90],knock:[0,280,560],box:[0,60,120],smash:[0,40,80,140,220],scare:[0,50,100,150,200,260,330,420,520],door:[0,180],wrong:[0,120,240],win:[0,120,240,480]};

/* ---------- state ---------- */
let G=null,timer=null,ambT=null,msgT=null;
function newGame(){G={t0:Date.now(),view:'car',inv:[],torch:false,wall:false,box:false,hammer:false,glass:false,key:false,door:false,wheel:[0,0,0],code:'',hints:3,over:false,fresh:null,seen:{},hand:false,events:0,scared:{}}}
function stage(){if(!G.torch)return 0;if(!G.wall)return 1;if(!G.hammer)return 2;if(!G.key)return 3;if(!G.door)return 4;return 5}
const SG={de:{line:'LINIE 13'},tr:{line:'HAT 13',ham:'ÇEKİÇ',cab:'SÜRÜCÜ KABİNİ',no:'GİRİLMEZ',p:['BİR DAHA','GEÇ','KALMA.'],n:['IŞIKLARI','SAYIYOR']},en:{line:'LINE 13',ham:'HAMMER',cab:'DRIVER’S CAB',no:'NO ENTRY',p:['NEVER BE','LATE','AGAIN.'],n:['HE COUNTS','THE LIGHTS']}}[KK.lang()];
function signs(){const e=document.getElementById('signs');if(!e||!SG.ham)return;const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`,t=(x,y,s,c,v,f)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-weight="800" font-family="${f||'Inter,system-ui,sans-serif'}">${v}</text>`;
  e.innerHTML=G.view==='wall'?r(172,627,80,18,'#cf1328')+t(211,642,16,'#f3e9e6',SG.line)+r(124,786,160,32,'#c51127')+t(204,811,24,'#f6efec',SG.ham)+r(803,876,150,84,'#15195c')+SG.p.map((v,i)=>t(878,898+i*28,22,'#d9f6ff',v)).join('')+(G.door?'':r(406,874,266,82,'#5a656d')+t(539,906,28,'#2c2329',SG.cab)+t(539,944,22,'#a51524',SG.no)):
    G.view==='car'?r(500,779,84,20,'#0e1a20')+t(541,795,15,'#d0202f',SG.line):`<g transform="rotate(-4 268 1468)">${r(181,1432,176,84,'#d3d3c4')}${t(268,1466,24,'#8d1220',SG.n[0],'Georgia,serif')}${t(268,1502,24,'#8d1220',SG.n[1],'Georgia,serif')}</g>`}
function imgFor(){signs();return G.view==='car'?`esc/car_b${G.torch?0:1}_h${G.hand?1:0}.webp`:G.view==='wall'?`esc/wall_b${G.box?1:0}_g${G.glass?1:0}_d${G.door?1:0}.webp`:'esc/cab.webp'}
['face','car_b1_h0','car_b0_h0','car_b0_h1','car_b1_h1','wall_b0_g0_d0','wall_b1_g0_d0','wall_b1_g1_d0','wall_b1_g1_d1','cab'].forEach(n=>{const i=new Image();i.src='esc/'+n+(n==='face'?'.jpg':'.webp')});

/* ---------- grain texture ---------- */
(()=>{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d'),d=x.createImageData(180,180);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);$('grain').style.backgroundImage=`url(${c.toDataURL()})`})();

/* ---------- render ---------- */
let curImg='';
function render(){const src=imgFor();if(src!==curImg){const a=$('bgA'),b=$('bgB');const front=a.style.opacity==='0'?a:b,back=front===a?b:a;
    if(!curImg){a.src=src;a.style.opacity='1';b.style.opacity='0'}else{back.onload=()=>{back.style.opacity='1';front.style.opacity='0'};back.src=src}curImg=src}
  $('hots').innerHTML=VIEWHS[G.view].map(h=>{const r=HOT[h];return `<button class="hs${G.seen[h]?' seen':''}" data-h="${h}" aria-label="${h}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></button>`}).join('');
  $('turn').innerHTML=G.view==='cab'?'↩ '+esc(t('backS')):'↻ '+esc(t('turn'));
  $('inv').innerHTML=['torch','hammer','key'].map(k=>`<div class="slot lg ${G.inv.includes(k)?'':'empty'}${G.fresh===k?' new':''}" aria-label="${esc(t(k))}">${G.inv.includes(k)?ICON[k]:''}</div>`).join('');G.fresh=null;
  $('hint').textContent=t('hint',{n:G.hints});$('hint').disabled=G.hints<=0}
function say(m,ms){const el=$('msg');el.textContent=m;el.classList.add('on');clearTimeout(msgT);msgT=setTimeout(()=>el.classList.remove('on'),ms||2800)}
function give(k){if(G.inv.includes(k))return;G.inv.push(k);G.fresh=k;play('pickup',.8);hap(HAP.pick);say(t('got',{i:t(k)}))}
$('turn').onclick=()=>{if(!G||G.over)return;play('whoosh',.8);tap();G.view=G.view==='car'?'wall':G.view==='wall'?'car':'wall';render()};

/* ---------- zoom sheet ---------- */
let zEl=null;
function zoom(title,html,onMount){closeZ();const z=document.createElement('div');z.className='zoom';z.innerHTML=`<div class="card lg"><button class="x lg" aria-label="${esc(t('close'))}">✕</button><h3>${esc(title)}</h3>${html}</div>`;
  z.onclick=e=>{if(e.target===z||e.target.closest('.x')){play('tick',.5);closeZ()}};document.body.appendChild(z);zEl=z;onMount&&onMount(z.querySelector('.card'))}
function closeZ(){if(zEl){zEl.remove();zEl=null}}
function dim(ms,level){const d=$('dim');d.style.opacity=level==null?.82:level;setTimeout(()=>{d.style.opacity='0'},ms||600)}
function flicker(){play('flicker',.7);const d=$('dim');let k=0;const iv=setInterval(()=>{d.style.opacity=k%2?'0':String(.5+Math.random()*.4);if(++k>7){clearInterval(iv);d.style.opacity='0'}},70)}
function scare(force){if(!scares&&!force)return;closeZ();const s=document.createElement('div');s.className='scare';s.innerHTML=`<div class="bgr"></div><div class="f"><img class="m" src="esc/face.jpg" alt=""><img class="r" src="esc/face.jpg" alt=""><img class="b" src="esc/face.jpg" alt=""></div><div class="lines"></div>`;document.body.appendChild(s);
  play('scare',1.2);hap(HAP.scare);$('game').classList.remove('shake');void $('game').offsetWidth;$('game').classList.add('shake');setTimeout(()=>$('game').classList.remove('shake'),600);setTimeout(()=>s.remove(),1100)}
function peek(){if(!scares||G.view!=='car')return;const p=$('peek'),r=HOT.dark;p.style.cssText=`left:${r[0]+3}%;top:${r[1]+1}%;width:${r[2]-6}%;height:${r[3]}%`;p.innerHTML=KK_ART('imp','','');p.classList.add('on');play('whisper',.6);setTimeout(()=>p.classList.remove('on'),380)}

/* ---------- hotspots ---------- */
const H={
  bag(){if(G.torch)return say(t('bagE'));zoom(t('bagT'),`<p>${esc(t('bagP'))}</p><div style="font-size:72px;text-align:center;margin-top:8px">🔦</div><button class="act">${esc(t('take'))}</button>`,c=>c.querySelector('.act').onclick=()=>{G.torch=true;give('torch');closeZ();render()})},
  paper(){play('tick',.5);zoom(t('paperT'),`<div class="paper"><div class="mast">${esc(t('paperM'))}</div><div class="date">${esc(t('paperD'))}</div><h4>${esc(t('paperH'))}</h4><p>${esc(t('paperP'))}</p></div>`)},
  win(){zoom(t('winT'),`<div class="shot" style="background-image:url(${imgFor()});background-size:560%;background-position:14% 48%"></div><p>${esc(t('wndP'))}</p>`);if(!G.hand){G.hand=true;setTimeout(()=>{play('knock',1);hap(HAP.knock);render()},900)}},
  dark(){if(!G.torch){play('whisper',.5);return zoom(t('darkT'),`<p>${esc(t('darkP'))}</p>`)}const first=!G.wall;G.wall=true;play('tick',.6);tap();
    zoom(t('darkT'),`<svg viewBox="0 0 300 250"><defs><radialGradient id="beam" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8" stop-opacity=".95"/><stop offset=".7" stop-color="#d9c79a" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <rect width="300" height="250" fill="#000"/><circle cx="150" cy="125" r="124" fill="url(#beam)"/>
      <g font-family="'Marker Felt','Comic Sans MS',cursive" fill="none" stroke="#3a2a22" stroke-width="1.3" font-size="19" font-weight="700" text-anchor="middle"><text x="150" y="84">${esc(t('wall1'))}</text><text x="150" y="112">${esc(t('wall2'))}</text></g>
      <g font-size="38" fill="#5a1418" text-anchor="middle"><text x="100" y="180">${SYM[SOL[0]]}</text><text x="150" y="180">${SYM[SOL[1]]}</text><text x="200" y="180">${SYM[SOL[2]]}</text></g></svg><p>${esc(t('darkP2'))}</p>`);
    if(first){setTimeout(()=>{play('steps',.9);hap([0,550,1100,1650])},1400)}},
  clock(){play('tick',.5);zoom(t('clockT'),`<div class="shot" style="background-image:url(${imgFor()});background-size:420%;background-position:50% 30.5%;aspect-ratio:3/1"></div><p>${esc(t('clockP'))}</p>`)},
  map(){play('tick',.5);const sx=i=>18+i*30;zoom(t('mapT'),`<svg viewBox="0 0 300 190"><rect width="300" height="190" rx="14" fill="#ece9df"/><rect width="300" height="26" rx="12" fill="#e0102e"/><text x="14" y="18" font-size="13" font-weight="900" fill="#fff" font-family="Inter,system-ui">${esc(SG.line)}</text>
      <line x1="${sx(0)}" y1="104" x2="${sx(8)}" y2="104" stroke="#e0102e" stroke-width="6" stroke-linecap="round"/>
      ${STATIONS.map((s,i)=>`<circle cx="${sx(i)}" cy="104" r="9" fill="#fff" stroke="#1c1c1e" stroke-width="2.5"/><text x="${sx(i)}" y="107.5" text-anchor="middle" font-size="10" font-weight="900" fill="#1c1c1e" font-family="Inter,system-ui">${s[1]}</text>
      ${s[2]?`<circle cx="${sx(i)}" cy="80" r="6" fill="#e0102e"/><circle cx="${sx(i)-2}" cy="78" r="1.6" fill="#fff" opacity=".6"/>`:''}
      <text transform="translate(${sx(i)+2} 124) rotate(60)" font-size="9" font-weight="600" fill="#1c1c1e" font-family="Inter,system-ui">${s[0]}</text>`).join('')}</svg><p>${esc(t('mapP'))}</p>`)},
  box(){if(G.box)return say(t('boxE'));zoom(t('boxT'),`<p>${esc(t('boxP'))}</p><div class="wheels">${G.wheel.map((w,i)=>`<button class="wheel" data-w="${i}">${SYM[w]}</button>`).join('')}</div>`,c=>{
    c.querySelector('.wheels').onclick=e=>{const b=e.target.closest('[data-w]');if(!b||G.box)return;const i=+b.dataset.w;G.wheel[i]=(G.wheel[i]+1)%SYM.length;b.textContent=SYM[G.wheel[i]];play('tick',.8,1+i*.12);tap();
      if(G.wheel.every((w,k)=>w===SOL[k])){G.box=true;G.hammer=true;setTimeout(()=>{play('clunk',1);hap(HAP.box);closeZ();say(t('boxOpen'));give('hammer');render();
        setTimeout(()=>{if(!G.scared.box){G.scared.box=1;flicker();setTimeout(()=>scare(),520)}},900)},300)}}})},
  poster(){if(G.glass)return say(t('posE'));if(!G.hammer){play('tick',.5);return zoom(t('posT'),`<div class="shot" style="background-image:url(${imgFor()});background-size:440%;background-position:94% 49%"></div><p>${esc(t('posP'))}</p>`)}
    zoom(t('posT'),`<p>${esc(t('posP2'))}</p><button class="act red">🔨 ${esc(t('smash'))}</button>`,c=>c.querySelector('.act').onclick=()=>{G.glass=true;G.key=true;play('smash',1);hap(HAP.smash);closeZ();render();
      setTimeout(()=>zoom(t('posT'),`<p>${esc(t('posGot'))}</p><div style="font-size:66px;text-align:center;margin-top:8px">🗝️</div><button class="act">${esc(t('take'))}</button>`,c2=>c2.querySelector('.act').onclick=()=>{give('key');closeZ();render()}),500)})},
  door(){if(G.door){G.view='cab';play('whoosh',.8);render();return}if(!G.key){play('clunk',.35,1.4);tap();return zoom(t('doorT'),`<p>${esc(t('doorP'))}</p>`)}
    zoom(t('doorT'),`<p>${esc(t('doorP'))}</p><button class="act">🗝️ ${esc(t('doorKey'))}</button>`,c=>c.querySelector('.act').onclick=()=>{G.door=true;play('clunk',1);hap(HAP.door);closeZ();render();setTimeout(()=>{G.view='cab';play('whoosh',.8);render();setTimeout(()=>{play('knock',1,.85);hap(HAP.knock);say('…')},1200)},900)})},
  pad(){zoom(t('cabT'),`<p>${esc(t('cabP'))}</p><div class="disp" id="disp"></div><div class="pad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`,c=>{
    const d=c.querySelector('#disp'),paint=()=>{d.classList.remove('bad');d.textContent=(G.code+'____').slice(0,4).split('').join(' ')};paint();
    c.querySelector('.pad').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;play('beep',.7);tap();
      if(k==='⌫'){G.code=G.code.slice(0,-1);paint();return}
      if(k==='✓'){if(G.code===CODE){closeZ();escapeWin()}else{d.textContent=t('wrong');d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad');play('wrong',.9);hap(HAP.wrong);G.code='';setTimeout(paint,1000)}return}
      if(G.code.length<4){G.code+=k;paint()}}})}};
$('hots').addEventListener('click',e=>{const h=e.target.closest('.hs');if(!h||!G||G.over)return;const n=h.dataset.h;G.seen[n]=1;h.classList.add('seen');const f=H[n];if(f)f()});
$('hint').onclick=()=>{if(!G||G.hints<=0)return say(t('noHint'));G.hints--;play('pickup',.5,1.3);tap();render();say(t('hints')[stage()],5600)};

/* ---------- flow ---------- */
function tick(){if(!G||G.over)return;const left=TIME-(Date.now()-G.t0);$('tm').textContent=fmt(left);$('tm').classList.toggle('low',left<60000);
  if(left<60000&&!heartSrc&&sndOn){heartSrc=play('heart',.9,1,true)}if(left<=0)lose()}
function ambient(){clearTimeout(ambT);ambT=setTimeout(()=>{if(!G||G.over)return;G.events++;const r=Math.random();
  if(r<.3){play('knock',.9,.9+Math.random()*.2);hap(HAP.knock)}else if(r<.55){flicker()}else if(r<.75){play('steps',.8);hap([0,550,1100])}else if(r<.9){peek()}else play('whisper',.6);
  if(scares&&!G.scared.rand&&Date.now()-G.t0>170000&&Math.random()<.45){G.scared.rand=1;flicker();setTimeout(()=>scare(),600)}ambient()},18000+Math.random()*17000)}
function start(){initAudio();newGame();curImg='';$('intro').classList.add('hide');$('end').classList.add('hide');$('game').classList.remove('hide');render();say(t('start'),3600);tap();
  clearInterval(timer);timer=setInterval(tick,250);tick();ambient();setTimeout(()=>{if(G&&!G.over){play('knock',1);hap(HAP.knock)}},5000)}
function finish(){G.over=true;clearInterval(timer);clearTimeout(ambT);closeZ();if(heartSrc){try{heartSrc.stop()}catch(e){}heartSrc=null}}
function escapeWin(){const ms=Date.now()-G.t0;finish();play('clunk',1);dim(1600,.9);
  const show=()=>{try{amb&&amb.pause()}catch(e){}play('escape',1);hap(HAP.win);const b=best(),nb=!b||ms<b;if(nb)KK.set('kk_esc_best',String(ms));const me=(KK.profile()||{}).name||'Du';try{KK.record('esc',{players:[me],winners:[me]})}catch(e){}
    endScreen(true,ms,nb?t('newBest'):t('best',{t:fmt(b)}))};
  if(scares){setTimeout(()=>scare(true),600);setTimeout(show,1800)}else setTimeout(show,900)}
function lose(){finish();try{amb&&amb.pause()}catch(e){}play('lose',1);dim(2400,.97);if(scares)setTimeout(()=>scare(true),900);setTimeout(()=>endScreen(false,TIME,best()?t('best',{t:fmt(best())}):''),2100)}
function endScreen(won,ms,sub){const e=$('end');e.classList.toggle('lost',!won);$('eArt').innerHTML=KK_ART(won?'cup':'imp');$('eT').textContent=won?t('winH'):t('loseH');$('eP').textContent=won?t('winP'):t('loseP');
  $('eTime').textContent=fmt(ms);$('eBest').textContent=sub||'';$('eHome').textContent='⌂ '+t('home');$('eShare').textContent=t('share');$('eShare').classList.toggle('hide',!won);$('eAgain').textContent=t('again');
  $('eHome').style.gridColumn=won?'':'1/-1';$('game').classList.add('hide');e.classList.remove('hide');e._ms=ms}
$('eShare').onclick=async()=>{tap();const txt=t('shareT',{t:fmt($('end')._ms||0)}),url=new URL('escape.html',location.href).href;try{if(navigator.share){await navigator.share({title:t('title'),text:txt,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt+' '+url)}catch(e){prompt('',txt+' '+url)}};
$('eAgain').onclick=()=>{tap();start()};
const home=()=>{const go=()=>{if(G&&!G.over)finish();stopAll();location.href='index.html'};if(!G||G.over)return go();const T={de:['Spiel verlassen?','Dein Fortschritt geht verloren.','Weiterspielen','Verlassen'],tr:['Oyundan çıkılsın mı?','İlerlemen kaybolur.','Devam et','Çık'],en:['Leave the game?','Your progress will be lost.','Keep playing','Leave']}[KK.lang()];zoom(T[0],`<p>${T[1]}</p><button class="act">${T[3]}</button>`,c=>c.querySelector('.act').onclick=go)};
$('eHome').onclick=home;$('iBack').onclick=home;$('gBack').onclick=home;

/* ---------- intro ---------- */
$('iArt').innerHTML=KK_ART('esc')||KK_ART('imp');$('iTitle').textContent=t('title');$('iSub').textContent=t('sub');$('iStory').textContent=t('story');
$('iSndL').textContent=t('sndL');$('iScareL').textContent=t('scareL');$('iBestL').textContent=t('bestL');$('iBest').textContent=best()?fmt(best()):'–';$('iWarn').textContent=t('snd');$('iGo').textContent=t('go');
const sw=$('iScare');sw.classList.toggle('on',scares);sw.onclick=()=>{scares=!scares;KK.set('kk_esc_scare',scares?'1':'0');sw.classList.toggle('on',scares);tap()};
const ss=$('iSnd');ss.classList.toggle('on',sndOn);ss.onclick=()=>{sndOn=!sndOn;KK.set('kk_esc_snd',sndOn?'1':'0');ss.classList.toggle('on',sndOn);tap()};
$('iGo').onclick=start;
if(/[?&]test=1/.test(location.search))window.__esc={scare:()=>scare(true)};
})();
