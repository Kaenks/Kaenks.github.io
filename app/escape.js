/* Känks Escape Room #1 – „Letzter Zug“: solo, 12 minutes, drawn entirely in SVG */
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
const t=(k,o)=>{let s=(TX[L]||TX.de)[k];if(s==null)s=TX.de[k];if(o&&typeof s==='string')for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
document.documentElement.lang=L;document.title=t('title')+' – Känks';

/* ---------- puzzle data ---------- */
const SYM=['△','○','✕','□'];const SOL=[2,0,1];              /* ✕ △ ○ */
const CODE='3816';
const STATIONS=[['Nordpark',5,0],['Altmarkt',3,1],['Kirchgasse',9,0],['Hafen',8,1],['Uhrturm',2,0],['Friedhof',1,1],['Mühlweg',7,0],['Totenweg',6,1],['Endstation',4,0]];
const TIME=12*60*1000;
const ICON={torch:'🔦',hammer:'🔨',key:'🗝️'};

/* ---------- settings / best ---------- */
let scares=KK.get('kk_esc_scare','1')!=='0';
const best=()=>+KK.get('kk_esc_best','0')||0;
const fmt=ms=>{const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};

/* ---------- sound (all synthesized) ---------- */
let ac=null,drone=null;
const A=()=>{if(!KK.snd())return null;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}};
function noise(d,v,type,freq,delay){const a=A();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type=type||'lowpass';f.frequency.value=freq||800;s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);g.gain.value=v||.4;s.start(a.currentTime+(delay||0))}
function tone(f,d,v,type,delay,f2){const a=A();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+(delay||0);o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
  o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(v||.1,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.05)}
const knock=()=>{[0,.28,.56].forEach(d=>{tone(90,.18,.5,'sine',d,45);noise(.08,.35,'lowpass',500,d)});buzz([40,240,40,240,40])};
const screech=()=>{noise(1.1,.9,'highpass',1200);tone(1400,1,.35,'sawtooth',0,180);tone(90,1.1,.6,'square',0,40);buzz([250,80,350])};
const smashS=()=>{noise(.6,.8,'highpass',2500);noise(.3,.6,'lowpass',400);[2600,3100,1900].forEach((f,i)=>tone(f,.25,.05,'triangle',.05+i*.06))};
const clunk=()=>{tone(120,.2,.4,'square',0,60);noise(.15,.4,'lowpass',600)};
const beep=()=>tone(1320,.06,.06,'square');
function startDrone(){const a=A();if(!a||drone)return;const g=a.createGain();g.gain.value=0;g.connect(a.destination);g.gain.linearRampToValueAtTime(.16,a.currentTime+3);
  const o1=a.createOscillator(),o2=a.createOscillator(),lf=a.createOscillator(),lg=a.createGain();o1.frequency.value=48;o2.frequency.value=48.7;o1.type='sawtooth';o2.type='sine';
  const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=180;o1.connect(f);o2.connect(f);f.connect(g);lf.frequency.value=.15;lg.gain.value=60;lf.connect(lg);lg.connect(f.frequency);[o1,o2,lf].forEach(o=>o.start());drone={g,os:[o1,o2,lf]}}
function stopDrone(){if(!drone||!ac)return;try{drone.g.gain.linearRampToValueAtTime(0,ac.currentTime+.6);const d=drone;setTimeout(()=>d.os.forEach(o=>{try{o.stop()}catch(e){}}),800)}catch(e){}drone=null}
function buzz(p){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}

/* ---------- state ---------- */
let G=null,timer=null,ambT=null,msgT=null;
function newGame(){G={t0:Date.now(),view:'car',inv:[],torch:false,wall:false,box:false,hammer:false,glass:false,key:false,door:false,wheel:[0,0,0],code:'',hints:3,over:false,fresh:null,scared:{}}}
function stage(){if(!G.torch)return 0;if(!G.wall)return 1;if(!G.hammer)return 2;if(!G.key)return 3;if(!G.door)return 4;return 5}

/* ---------- scenes ---------- */
const lampL='<line class="lamp flick" x1="62" y1="0" x2="150" y2="190" stroke="#bff9ff" stroke-width="7" stroke-linecap="round" filter="url(#glow)"/>';
const lampR='<line class="lamp flick2" x1="298" y1="0" x2="210" y2="190" stroke="#bff9ff" stroke-width="7" stroke-linecap="round" filter="url(#glow)"/>';
const DEFS=`<defs>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
<linearGradient id="ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2228"/><stop offset="1" stop-color="#0c1014"/></linearGradient>
<linearGradient id="floor" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#22262c"/><stop offset="1" stop-color="#0a0c0f"/></linearGradient>
<linearGradient id="wallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a3138"/><stop offset="1" stop-color="#11161a"/></linearGradient>
<linearGradient id="wallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#2a3138"/><stop offset="1" stop-color="#11161a"/></linearGradient>
<linearGradient id="seat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6f7a"/><stop offset="1" stop-color="#0d3640"/></linearGradient>
<linearGradient id="glassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1418"/><stop offset=".5" stop-color="#020507"/><stop offset="1" stop-color="#0b1418"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a424a"/><stop offset=".5" stop-color="#58626c"/><stop offset="1" stop-color="#2c333a"/></linearGradient>
<radialGradient id="redglow" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ff2d4b" stop-opacity=".9"/><stop offset="1" stop-color="#ff2d4b" stop-opacity="0"/></radialGradient>
</defs>`;
function win(x1,x2,mirror){const top=x=>60+x/130*155,bot=x=>330-x/130*60;const P=[[x1,top(x1)],[x2,top(x2)],[x2,bot(x2)],[x1,bot(x1)]].map(([x,y])=>[mirror?360-x:x,y]);return P.map(p=>p.join(',')).join(' ')}
function carSVG(){return `<svg class="v" viewBox="0 0 360 600" preserveAspectRatio="xMidYMid slice">${DEFS}
<rect width="360" height="600" fill="#030405"/>
<polygon points="0,0 360,0 230,190 130,190" fill="url(#ceil)"/>
<polygon points="0,600 360,600 230,330 130,330" fill="url(#floor)"/>
<g stroke="#2b3036" stroke-width="1" opacity=".6">${[0,1,2,3,4,5].map(i=>{const y=330+i*i*9.5;const k=(y-330)/270;return `<line x1="${130-130*k}" y1="${y}" x2="${230+130*k}" y2="${y}"/>`}).join('')}</g>
<polygon points="0,0 130,190 130,330 0,600" fill="url(#wallL)"/>
<polygon points="360,0 230,190 230,330 360,600" fill="url(#wallR)"/>
<rect x="130" y="190" width="100" height="140" fill="#0d1115"/>
<g class="hs" data-h="dark"><rect x="152" y="204" width="56" height="126" fill="#000"/><rect x="152" y="204" width="56" height="126" fill="none" stroke="#333b42" stroke-width="2"/>${G.torch?'<circle cx="180" cy="262" r="10" fill="#fff" opacity=".04"/>':''}</g>
<g class="hs" data-h="win"><polygon points="${win(18,70)}" fill="url(#glassG)" stroke="#4a545e" stroke-width="3"/><polygon points="${win(85,118)}" fill="url(#glassG)" stroke="#4a545e" stroke-width="2"/>
 ${G.scared.hand?`<g opacity=".35" fill="#9fb3bd"><ellipse cx="44" cy="190" rx="11" ry="14"/><rect x="34" y="166" width="4" height="16" rx="2"/><rect x="40" y="162" width="4" height="18" rx="2"/><rect x="46" y="163" width="4" height="17" rx="2"/><rect x="52" y="168" width="4" height="14" rx="2"/></g>`:''}</g>
<g><polygon points="${win(18,70,1)}" fill="url(#glassG)" stroke="#4a545e" stroke-width="3"/><polygon points="${win(85,118,1)}" fill="url(#glassG)" stroke="#4a545e" stroke-width="2"/></g>
<polygon points="0,372 104,318 104,340 0,404" fill="url(#seat)"/><polygon points="0,404 104,340 104,360 0,436" fill="#082027"/>
<polygon points="360,372 256,318 256,340 360,404" fill="url(#seat)"/><polygon points="360,404 256,340 256,360 360,436" fill="#082027"/>
<g class="hs" data-h="bag">${G.torch?'<path d="M14 480q4-22 30-22t30 22z" fill="#1a1614" opacity=".8"/>':`<path d="M10 486q0-30 36-30t36 30v14H10z" fill="#3b2a20"/><path d="M28 458q18-20 36 0" stroke="#5a4232" stroke-width="5" fill="none"/><line x1="16" y1="472" x2="76" y2="472" stroke="#8a7a60" stroke-width="2" stroke-dasharray="3 2"/>`}<rect x="0" y="440" width="100" height="70" fill="transparent"/></g>
<g class="hs" data-h="paper"><polygon points="282,350 330,332 344,348 296,368" fill="#d9d2bf"/><g stroke="#6a6458" stroke-width="1.4"><line x1="292" y1="352" x2="326" y2="340"/><line x1="296" y1="357" x2="332" y2="344"/><line x1="300" y1="362" x2="330" y2="351"/></g><rect x="270" y="320" width="90" height="60" fill="transparent"/></g>
<g stroke="#e0b93a" stroke-width="5" stroke-linecap="round"><line x1="104" y1="150" x2="104" y2="440"/><line x1="256" y1="150" x2="256" y2="440"/></g>
<g stroke="#fff" stroke-width="1.4" opacity=".35"><line x1="102" y1="150" x2="102" y2="440"/><line x1="254" y1="150" x2="254" y2="440"/></g>
${lampL}${lampR}
<text x="180" y="185" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="9" fill="#ff2d4b" class="flick">LINIE 13</text>
</svg>`}
function wallSVG(){const sx=i=>58+i*30.5;return `<svg class="v" viewBox="0 0 360 600" preserveAspectRatio="xMidYMid slice">${DEFS}
<rect width="360" height="600" fill="#11161a"/><rect width="360" height="600" fill="url(#wallL)" opacity=".5"/>
<polygon points="0,520 360,520 360,600 0,600" fill="url(#floor)"/>
<rect x="0" y="0" width="360" height="22" fill="#0a0d10"/><line class="lamp flick" x1="20" y1="20" x2="340" y2="20" stroke="#bff9ff" stroke-width="5" filter="url(#glow)"/>
<g class="hs" data-h="clock"><rect x="138" y="34" width="84" height="30" rx="5" fill="#0a0303" stroke="#3a1a1a"/><text x="180" y="56" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="20" font-weight="800" fill="#ff2d4b" filter="url(#glow)">03:13</text></g>
<g class="hs" data-h="map"><rect x="30" y="78" width="300" height="70" rx="6" fill="#e9e6dc"/><rect x="30" y="78" width="300" height="16" rx="6" fill="#ff2d4b"/><text x="40" y="90" font-size="10" font-weight="800" fill="#fff" font-family="Inter,system-ui">13</text>
 <line x1="${sx(0)}" y1="122" x2="${sx(8)}" y2="122" stroke="#ff2d4b" stroke-width="4"/>${STATIONS.map((s,i)=>`<circle cx="${sx(i)}" cy="122" r="5" fill="#fff" stroke="#222" stroke-width="2"/>${s[2]?`<circle cx="${sx(i)}" cy="108" r="3.4" fill="#e0102e"/>`:''}`).join('')}</g>
<g class="hs" data-h="door"><rect x="118" y="168" width="124" height="352" rx="6" fill="url(#metal)"/><rect x="118" y="168" width="124" height="352" rx="6" fill="none" stroke="#1a1f24" stroke-width="3"/>
 <rect x="148" y="196" width="64" height="62" rx="6" fill="#120306"/><rect x="148" y="196" width="64" height="62" rx="6" fill="url(#redglow)" class="flick2"/>
 <text x="180" y="290" text-anchor="middle" font-size="8.5" font-weight="800" fill="#11161a" font-family="Inter,system-ui">${esc(t('doorT'))}</text>
 <rect x="214" y="330" width="14" height="44" rx="4" fill="#1f252b"/><circle cx="221" cy="390" r="5" fill="#0b0e11"/><rect x="219.5" y="388" width="3" height="8" fill="#000"/>
 ${G.door?'<rect x="118" y="168" width="124" height="352" fill="#000" opacity=".75"/><text x="180" y="350" text-anchor="middle" font-size="40">🚪</text>':''}</g>
<g class="hs" data-h="box"><rect x="26" y="250" width="72" height="112" rx="6" fill="#b3101f"/><rect x="34" y="276" width="56" height="64" rx="4" fill="${G.box?'#2a0508':'#3a0a10'}" stroke="#ff5a6e" stroke-width="1.5" opacity=".9"/>
 <text x="62" y="268" text-anchor="middle" font-size="8" font-weight="900" fill="#fff" font-family="Inter,system-ui">${L==='tr'?'ACİL':L==='en'?'EMERGENCY':'NOTHAMMER'}</text>${G.box?'':'<text x="62" y="318" text-anchor="middle" font-size="22">🔨</text>'}<rect x="44" y="346" width="36" height="10" rx="3" fill="#2a0508"/></g>
<g class="hs" data-h="poster"><rect x="262" y="214" width="78" height="168" rx="6" fill="#0b0f12" stroke="#58626c" stroke-width="3"/>
 <rect x="268" y="220" width="66" height="156" fill="#1a0f2e"/><circle cx="301" cy="270" r="22" fill="#29f0ff" opacity=".85"/><text x="301" y="278" text-anchor="middle" font-size="22">⏰</text>
 <text x="301" y="318" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="Inter,system-ui">${esc(t('posAd').split(' ').slice(0,2).join(' '))}</text><text x="301" y="330" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="Inter,system-ui">${esc(t('posAd').split(' ').slice(2).join(' '))}</text>
 ${G.glass?'<g stroke="#cfe" stroke-width="1" opacity=".7"><path d="M280 240l22 30-12 24 30 18M300 270l24-20M290 294l-14 30"/></g>':'<polygon points="270,222 290,222 270,260" fill="#fff" opacity=".12"/><rect x="284" y="344" width="34" height="22" fill="#d9d2bf" opacity=".85"/>'}</g>
</svg>`}
function cabSVG(){return `<svg class="v" viewBox="0 0 360 600" preserveAspectRatio="xMidYMid slice">${DEFS}
<rect width="360" height="600" fill="#05070a"/>
<polygon points="10,40 350,40 330,300 30,300" fill="#020304" stroke="#2c333a" stroke-width="6"/>
<g stroke="#3a3f44" stroke-width="3"><line x1="150" y1="300" x2="176" y2="150"/><line x1="210" y1="300" x2="184" y2="150"/></g>
<g stroke="#1c2024" stroke-width="2">${[0,1,2,3,4].map(i=>{const y=300-i*i*6-i*10;return `<line x1="${150+i*5.2}" y1="${y}" x2="${210-i*5.2}" y2="${y}"/>`}).join('')}</g>
<circle cx="180" cy="148" r="3" fill="#fff" opacity=".5" filter="url(#glow)"/>
<polygon points="0,300 360,300 360,600 0,600" fill="#14191e"/><polygon points="0,300 360,300 340,340 20,340" fill="#232a31"/>
<g><circle cx="80" cy="390" r="30" fill="#0a0d10" stroke="#3a424a" stroke-width="3"/><line x1="80" y1="390" x2="62" y2="372" stroke="#ff2d4b" stroke-width="3"/><circle cx="280" cy="390" r="30" fill="#0a0d10" stroke="#3a424a" stroke-width="3"/><line x1="280" y1="390" x2="300" y2="378" stroke="#29f0ff" stroke-width="3"/></g>
<g class="hs" data-h="pad"><rect x="130" y="360" width="100" height="130" rx="10" fill="#0a0d10" stroke="#29f0ff" stroke-width="2" filter="url(#glow)"/>
 ${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${144+(i%3)*26}" y="${392+Math.floor(i/3)*26}" width="20" height="20" rx="4" fill="#16323a"/>`).join('')}<rect x="142" y="370" width="76" height="16" rx="3" fill="#021014"/><text x="180" y="382" text-anchor="middle" font-size="9" fill="#29f0ff" font-family="ui-monospace,Menlo,monospace" class="flick">CODE ____</text></g>
<rect x="250" y="440" width="18" height="70" rx="6" fill="#3a424a"/><circle cx="259" cy="436" r="12" fill="#b3101f"/>
</svg>`}

/* ---------- render ---------- */
function render(){const sc=$('scene');sc.innerHTML=G.view==='car'?carSVG():G.view==='wall'?wallSVG():cabSVG();
  const b=document.createElement('button');b.className='turn lg';b.innerHTML=G.view==='cab'?'↩ '+esc(t('back')):'↻ '+esc(t('turn'));b.onclick=()=>{tone(220,.12,.08,'triangle');G.view=G.view==='car'?'wall':'car';render()};sc.appendChild(b);
  $('inv').innerHTML=['torch','hammer','key'].map(k=>`<div class="slot lg ${G.inv.includes(k)?'':'empty'}${G.fresh===k?' new':''}" title="${esc(t(k))}">${G.inv.includes(k)?ICON[k]:''}</div>`).join('');G.fresh=null;
  $('hint').textContent=t('hint',{n:G.hints});$('hint').disabled=G.hints<=0}
function say(m,ms){const el=$('msg');el.textContent=m;el.classList.add('on');clearTimeout(msgT);msgT=setTimeout(()=>el.classList.remove('on'),ms||2600)}
function give(k){if(G.inv.includes(k))return;G.inv.push(k);G.fresh=k;tone(988,.08,.08);tone(1319,.14,.1,'sine',.07);buzz(30);say(t('got',{i:t(k)}))}

/* ---------- zoom sheet ---------- */
let zEl=null;
function zoom(title,html,onMount){closeZ();const z=document.createElement('div');z.className='zoom';z.innerHTML=`<div class="card lg"><button class="x lg" aria-label="${esc(t('close'))}">✕</button><h3>${esc(title)}</h3>${html}</div>`;
  z.onclick=e=>{if(e.target===z||e.target.closest('.x'))closeZ()};document.body.appendChild(z);zEl=z;onMount&&onMount(z.querySelector('.card'))}
function closeZ(){if(zEl){zEl.remove();zEl=null}}
function scare(force){if(!scares&&!force)return;const s=document.createElement('div');s.className='scare';s.innerHTML=`<div class="f">${KK_ART('imp','','')}</div>`;document.body.appendChild(s);
  const rf=$('rf');rf.classList.remove('go');void rf.offsetWidth;rf.classList.add('go');document.body.classList.remove('shake');void document.body.offsetWidth;document.body.classList.add('shake');screech();setTimeout(()=>s.remove(),900)}
function flicker(ms){const sc=$('scene');sc.classList.add('dark');noise(.3,.25,'bandpass',3000);setTimeout(()=>sc.classList.remove('dark'),ms||700)}

/* ---------- hotspots ---------- */
const H={
  bag(){if(G.torch)return say(t('bagE'));zoom(t('bagT'),`<p>${esc(t('bagP'))}</p><div style="font-size:70px;text-align:center;margin-top:10px">🔦</div><button class="act">${esc(t('take'))}</button>`,c=>c.querySelector('.act').onclick=()=>{G.torch=true;give('torch');closeZ();render()})},
  paper(){zoom(t('paperT'),`<div class="paper"><div class="mast">${esc(t('paperM'))}</div><div class="date">${esc(t('paperD'))}</div><h4>${esc(t('paperH'))}</h4><p>${esc(t('paperP'))}</p></div>`)},
  win(){if(!G.scared.hand){G.scared.hand=1;knock();render()}zoom(t('winT'),`<p>${esc(t('winP'))}</p>`)},
  dark(){if(!G.torch)return zoom(t('darkT'),`<p>${esc(t('darkP'))}</p>`);const first=!G.wall;G.wall=true;tone(200,.3,.05,'sine');
    zoom(t('darkT'),`<svg viewBox="0 0 300 260"><defs><radialGradient id="beam" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8" stop-opacity=".95"/><stop offset=".7" stop-color="#d9c79a" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <rect width="300" height="260" fill="#000"/><circle cx="150" cy="130" r="128" fill="url(#beam)"/>
      <g font-family="'Comic Sans MS','Marker Felt',cursive" fill="none" stroke="#3a2a22" stroke-width="1.3" font-size="19" font-weight="700" text-anchor="middle"><text x="150" y="88">${esc(t('wall1'))}</text><text x="150" y="122">${esc(t('wall2'))}</text></g>
      <g font-size="38" fill="#5a1418" text-anchor="middle" opacity=".9"><text x="100" y="190">${SYM[SOL[0]]}</text><text x="150" y="190">${SYM[SOL[1]]}</text><text x="200" y="190">${SYM[SOL[2]]}</text></g>
      <path d="M40 210q60 14 220 0" stroke="#5a1418" stroke-width="2" fill="none" opacity=".5"/></svg><p>${esc(t('darkP2'))}</p>`);
    if(first&&!G.scared.whisper){G.scared.whisper=1;setTimeout(()=>{noise(1.4,.18,'bandpass',1800);tone(180,1.2,.05,'sine',0,120)},900)}},
  clock(){zoom(t('clockT'),`<p>${esc(t('clockP'))}</p>`)},
  map(){const sx=i=>18+i*30;zoom(t('mapT'),`<svg viewBox="0 0 300 190"><rect width="300" height="190" rx="12" fill="#ece9df"/><rect width="300" height="26" rx="12" fill="#e0102e"/><text x="14" y="18" font-size="13" font-weight="900" fill="#fff" font-family="Inter,system-ui">LINIE 13</text>
      <line x1="${sx(0)}" y1="104" x2="${sx(8)}" y2="104" stroke="#e0102e" stroke-width="6" stroke-linecap="round"/>
      ${STATIONS.map((s,i)=>`<circle cx="${sx(i)}" cy="104" r="9" fill="#fff" stroke="#1c1c1e" stroke-width="2.5"/><text x="${sx(i)}" y="107.5" text-anchor="middle" font-size="10" font-weight="900" fill="#1c1c1e" font-family="Inter,system-ui">${s[1]}</text>
      ${s[2]?`<circle cx="${sx(i)}" cy="80" r="6" fill="#e0102e"/><circle cx="${sx(i)-2}" cy="78" r="1.6" fill="#fff" opacity=".6"/>`:''}
      <text transform="translate(${sx(i)+2} 124) rotate(60)" font-size="9" font-weight="600" fill="#1c1c1e" font-family="Inter,system-ui">${s[0]}</text>`).join('')}</svg><p>${esc(t('mapP'))}</p>`)},
  box(){if(G.box)return say(t('boxE'));zoom(t('boxT'),`<p>${esc(t('boxP'))}</p><div class="wheels">${G.wheel.map((w,i)=>`<button class="wheel" data-w="${i}">${SYM[w]}</button>`).join('')}</div>`,c=>{
    c.querySelector('.wheels').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const i=+b.dataset.w;G.wheel[i]=(G.wheel[i]+1)%SYM.length;b.textContent=SYM[G.wheel[i]];tone(520+i*80,.05,.06,'square');buzz(10);
      if(G.wheel.every((w,k)=>w===SOL[k])){G.box=true;G.hammer=true;setTimeout(()=>{clunk();closeZ();say(t('boxOpen'));give('hammer');render();setTimeout(()=>{if(!G.scared.box){G.scared.box=1;flicker(900);setTimeout(()=>scare(),350)}},700)},350)}}})},
  poster(){if(G.glass)return say(t('posE'));if(!G.hammer)return zoom(t('posT'),`<p>${esc(t('posP'))}</p>`);
    zoom(t('posT'),`<p>${esc(t('posP2'))}</p><button class="act red">🔨 ${esc(t('smash'))}</button>`,c=>c.querySelector('.act').onclick=()=>{G.glass=true;smashS();buzz([60,30,120]);G.key=true;closeZ();render();
      zoom(t('posT'),`<p>${esc(t('posGot'))}</p><div style="font-size:64px;text-align:center;margin-top:10px">🗝️</div><button class="act">${esc(t('take'))}</button>`,c2=>c2.querySelector('.act').onclick=()=>{give('key');closeZ();render()})})},
  door(){if(G.door){G.view='cab';tone(160,.3,.2,'sine');render();return}if(!G.key)return zoom(t('doorT'),`<p>${esc(t('doorP'))}</p>`);
    zoom(t('doorT'),`<p>${esc(t('doorP'))}</p><button class="act">🗝️ ${esc(t('doorKey'))}</button>`,c=>c.querySelector('.act').onclick=()=>{G.door=true;clunk();closeZ();G.view='cab';render();knock()})},
  pad(){zoom(t('cabT'),`<p>${esc(t('cabP'))}</p><div class="disp" id="disp"></div><div class="pad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`,c=>{
    const d=c.querySelector('#disp'),paint=()=>{d.classList.remove('bad');d.textContent=(G.code+'____').slice(0,4).split('').join(' ')};paint();
    c.querySelector('.pad').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;beep();
      if(k==='⌫'){G.code=G.code.slice(0,-1);paint();return}
      if(k==='✓'){if(G.code===CODE){closeZ();escapeWin()}else{d.textContent=t('wrong');d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad');tone(160,.35,.15,'square');buzz([80,40,80]);G.code='';setTimeout(paint,900)}return}
      if(G.code.length<4){G.code+=k;paint()}}})}};
$('scene').addEventListener('click',e=>{const h=e.target.closest('.hs');if(!h||!G||G.over)return;const f=H[h.dataset.h];if(f)f()});
$('hint').onclick=()=>{if(!G||G.hints<=0)return say(t('noHint'));G.hints--;render();say(t('hints')[stage()],5200)};

/* ---------- flow ---------- */
function tick(){if(!G||G.over)return;const left=TIME-(Date.now()-G.t0);$('tm').textContent=fmt(left);$('tm').classList.toggle('low',left<60000);if(left<=0)lose()}
function ambient(){clearTimeout(ambT);ambT=setTimeout(()=>{if(!G||G.over)return;const r=Math.random();if(r<.45)knock();else if(r<.8)flicker(500+Math.random()*700);else{noise(1.6,.2,'bandpass',1400)}
  if(scares&&!G.scared.rand&&Date.now()-G.t0>150000&&Math.random()<.5){G.scared.rand=1;flicker(1000);setTimeout(()=>scare(),400)}ambient()},22000+Math.random()*20000)}
function start(){A();newGame();$('intro').classList.add('hide');$('end').classList.add('hide');$('game').classList.remove('hide');render();say(t('start'),3600);
  clearInterval(timer);timer=setInterval(tick,250);tick();startDrone();ambient();setTimeout(()=>{if(G&&!G.over)knock()},6000)}
function finish(){G.over=true;clearInterval(timer);clearTimeout(ambT);stopDrone();closeZ()}
function escapeWin(){const ms=Date.now()-G.t0;finish();clunk();noise(1.2,.5,'lowpass',400);
  const show=()=>{const b=best(),nb=!b||ms<b;if(nb)KK.set('kk_esc_best',String(ms));const me=(KK.profile()||{}).name||'Du';try{KK.record('esc',{players:[me],winners:[me]})}catch(e){}
    endScreen(true,ms,nb?t('newBest'):t('best',{t:fmt(b)}));[523,659,784,1047].forEach((f,i)=>tone(f,.3,.09,'sine',i*.13));buzz([60,40,60])};
  if(scares){setTimeout(()=>scare(true),500);setTimeout(show,1500)}else setTimeout(show,600)}
function lose(){finish();$('scene').classList.add('dark');noise(2,.4,'lowpass',300);setTimeout(()=>scare(true),700);setTimeout(()=>{$('scene').classList.remove('dark');endScreen(false,TIME,best()?t('best',{t:fmt(best())}):'')},1700)}
function endScreen(won,ms,sub){const e=$('end');e.classList.toggle('lost',!won);$('eArt').innerHTML=KK_ART(won?'cup':'imp');$('eT').textContent=won?t('winH'):t('loseH');$('eP').textContent=won?t('winP'):t('loseP');
  $('eTime').textContent=fmt(ms);$('eBest').textContent=sub||'';$('eShare').textContent=t('share');$('eShare').classList.toggle('hide',!won);$('eAgain').textContent=t('again');$('game').classList.add('hide');e.classList.remove('hide');e._ms=ms}
$('eShare').onclick=async()=>{const txt=t('shareT',{t:fmt($('end')._ms||0)}),url=new URL('escape.html',location.href).href;try{if(navigator.share){await navigator.share({title:t('title'),text:txt,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt+' '+url);say('✓')}catch(e){prompt('',txt+' '+url)}};
$('eAgain').onclick=start;
$('back').onclick=()=>{if(G&&!G.over&&!$('game').classList.contains('hide')){if(!confirmLeave())return;finish()}location.href='index.html'};
function confirmLeave(){return true}

/* ---------- intro ---------- */
$('iArt').innerHTML=KK_ART('esc')||KK_ART('imp');$('iTitle').textContent=t('title');$('iSub').textContent=t('sub');$('iStory').textContent=t('story');
$('iScareL').textContent=t('scareL');$('iBestL').textContent=t('bestL');$('iBest').textContent=best()?fmt(best()):'–';$('iWarn').textContent=t('warn');$('iGo').textContent=t('go');
const sw=$('iScare');sw.classList.toggle('on',scares);sw.onclick=()=>{scares=!scares;KK.set('kk_esc_scare',scares?'1':'0');sw.classList.toggle('on',scares)};
$('iGo').onclick=start;
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend&&ac.suspend();else ac.resume&&ac.resume()});
})();
