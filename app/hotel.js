/* Känks Escape Room #2 – „Zimmer 313“: 3D-rendered hotel room, sound design, haptics */
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=KK.lang();
const TX={
de:{title:'Zimmer 313',sub:'Escape Room · Solo',story:'Du wachst in Zimmer 313 des Hotel Bellmont auf. Du weißt nicht, wie du hergekommen bist. Die Tür ist von außen verriegelt, das Bett neben dir ist noch warm. Gleich ist es 03:13. Du hast 12 Minuten.',
  scareL:'Schreckmomente',bestL:'Deine Bestzeit',sndL:'Ton',snd:'🎧 Mit Kopfhörern im Dunkeln spielen. Enthält Jumpscares.',go:'Aufwachen',hint:'💡 Tipp ({n})',
  turn:'Umdrehen',backS:'Zurück ins Zimmer',start:'Tippe auf Dinge, um sie zu untersuchen.',close:'Schließen',take:'Mitnehmen',got:'{i} eingesteckt.',
  menu:'Speisekarte',screw:'Schraubenzieher',card:'Schlüsselkarte',
  phoneT:'TELEFON',phoneP:'Ein altes Telefon mit Wählscheibe. Das Kabel ist durchgeschnitten.',ringP:'Das Telefon klingelt. Obwohl das Kabel durchgeschnitten ist.',pick:'Abheben',
  callT:'…',callP:'Rauschen. Dann eine heisere Stimme: „Zimmerservice … Ihre Bestellung, Zimmer 313 … Sie steht im Spiegel.“ Dann nur noch Atmen.',
  drawT:'NACHTTISCH',drawP:'In der Schublade: eine Bibel, ein Stift – und die Zimmerservice-Karte. Jemand hat darauf gekritzelt.',drawE:'Nur noch die Bibel. Ein Lesezeichen liegt bei Psalm 31:3.',
  mT:'HOTEL BELLMONT · ZIMMERSERVICE',mNote:'„Er bestellt jede Nacht dasselbe. In der richtigen Reihenfolge.“',
  items:[['Tomatensuppe','🍅'],['Forelle','🐟'],['Clubsandwich','🥪'],['Steak','🥩'],['Spiegelei','🍳'],['Apfelstrudel','🥧'],['Rotwein','🍷'],['Brezel','🥨'],['Tee','🍵']],
  paintT:'GEMÄLDE',paintP:'Ein dunkles Ölbild vom Hotel Bellmont. Nur ein Fenster ist erleuchtet – drittes Stockwerk, drittes von links. Das Bild ist mit vier Schrauben an die Wand geschraubt.',paintS:'Abschrauben',
  paintGot:'Hinter dem Bild ist ein Loch in der Wand. Darin: eine Schlüsselkarte und ein Zettel – „Zimmer 313 gibt es nicht. Lauf.“',paintE:'Nur noch das Loch in der Wand.',
  bedT:'BETT',bedP:'Die zweite Hälfte des Betts ist zerwühlt. Das Kissen ist noch warm. Du hast allein eingecheckt.',lampT:'LAMPE',lampP:'Die Glühbirne surrt. Für einen Moment wird es dunkel.',
  doorT:'ZIMMERTÜR',doorP:'Die Tür ist von außen verriegelt. Neben der Tür: ein Kartenleser mit rotem Licht.',readerT:'KARTENLESER',readerP:'Ein rotes Lämpchen. Ohne Karte passiert nichts.',useCard:'Karte davorhalten',
  peepT:'TÜRSPION',peepP:'Der Flur ist dunkel. Jemand steht direkt vor deiner Tür. Er bewegt sich nicht.',peepE:'Der Flur ist leer. Jetzt.',
  wardT:'KLEIDERSCHRANK',wardP:'Der Schrank knarrt beim Öffnen. Darin: leere Bügel und ein kleiner Safe mit Zahlenfeld.',safeT:'SAFE',safeP:'Vierstelliger Code.',safeOpen:'Klick. Der Safe geht auf. Darin liegt ein Schraubenzieher.',safeE:'Der Safe ist leer.',wrong:'Falscher Code.',
  bathT:'BAD',mirT:'SPIEGEL',mirP:'Dein Spiegelbild sieht müde aus. Für eine Sekunde hat es nicht geblinzelt, als du geblinzelt hast.',mirF:'Der Spiegel ist beschlagen. Jemand hat mit dem Finger Bilder hineingemalt.',
  tapT:'WASCHBECKEN',tapP:'Heißes Wasser. Dampf steigt auf.',tapOn:'Heiß aufdrehen',tapE:'Das Wasser läuft noch. Es riecht nach Eisen.',
  tubT:'BADEWANNE',tubP:'Die Wanne ist voll mit trübem Wasser. Darin treiben lange schwarze Haare.',
  hints:['Schau in die Schublade vom Nachttisch.','Geh ins Bad und dreh das heiße Wasser auf.','Die Bilder am Spiegel sind eine Bestellung. Ihre Nummern auf der Speisekarte sind der Code für den Safe im Schrank.','Mit dem Schraubenzieher bekommst du das Bild über dem Bett ab.','Halte die Schlüsselkarte an den Leser neben der Tür.'],
  noHint:'Keine Tipps mehr.',winH:'Ausgecheckt!',winP:'Die Tür springt auf. Du rennst den Flur entlang, die Treppe hinunter, raus in den Regen. Als du dich umdrehst, hat das Hotel kein drittes Stockwerk.',
  loseH:'Check-out verpasst.',loseP:'03:25. Das Licht geht aus. Das Telefon klingelt ein letztes Mal. Es ist für dich.',best:'Bestzeit: {t}',newBest:'Neue Bestzeit! 🔥',share:'Teilen',again:'Nochmal',home:'Startseite',
  shareT:'Ich bin in {t} aus Zimmer 313 entkommen 🏨👁️ Schaffst du das? Känks Escape Room'},
tr:{title:'Oda 313',sub:'Kaçış Odası · Tek kişilik',story:'Bellmont Oteli’nin 313 numaralı odasında uyanıyorsun. Buraya nasıl geldiğini bilmiyorsun. Kapı dışarıdan kilitli, yanındaki yatak hâlâ sıcak. Saat birazdan 03:13. 12 dakikan var.',
  scareL:'Korku anları',bestL:'En iyi süren',sndL:'Ses',snd:'🎧 Karanlıkta kulaklıkla oyna. Jumpscare içerir.',go:'Uyan',hint:'💡 İpucu ({n})',
  turn:'Arkanı dön',backS:'Odaya dön',start:'İncelemek için nesnelere dokun.',close:'Kapat',take:'Al',got:'{i} alındı.',
  menu:'Menü',screw:'Tornavida',card:'Kart anahtar',
  phoneT:'TELEFON',phoneP:'Çevirmeli eski bir telefon. Kablosu kesilmiş.',ringP:'Telefon çalıyor. Kablosu kesik olduğu halde.',pick:'Aç',
  callT:'…',callP:'Cızırtı. Sonra boğuk bir ses: „Oda servisi … Siparişiniz, oda 313 … Aynada yazıyor.“ Sonra sadece nefes sesi.',
  drawT:'KOMODİN',drawP:'Çekmecede: bir İncil, bir kalem – ve oda servisi menüsü. Biri üstüne bir şeyler karalamış.',drawE:'Sadece İncil kaldı. Ayraç Mezmur 31:3’te.',
  mT:'BELLMONT OTELİ · ODA SERVİSİ',mNote:'„Her gece aynı şeyi sipariş ediyor. Doğru sırayla.“',
  items:[['Domates çorbası','🍅'],['Alabalık','🐟'],['Kulüp sandviç','🥪'],['Biftek','🥩'],['Sahanda yumurta','🍳'],['Elmalı strudel','🥧'],['Kırmızı şarap','🍷'],['Simit','🥨'],['Çay','🍵']],
  paintT:'TABLO',paintP:'Bellmont Oteli’nin karanlık bir yağlı boya tablosu. Sadece bir pencere yanıyor – üçüncü kat, soldan üçüncü. Tablo duvara dört vidayla vidalanmış.',paintS:'Vidaları sök',
  paintGot:'Tablonun arkasında duvarda bir delik var. İçinde: bir kart anahtar ve bir not – „Oda 313 diye bir oda yok. Kaç.“',paintE:'Sadece duvardaki delik kaldı.',
  bedT:'YATAK',bedP:'Yatağın diğer yarısı dağınık. Yastık hâlâ sıcak. Otele yalnız giriş yaptın.',lampT:'LAMBA',lampP:'Ampul vızıldıyor. Bir an her yer kararıyor.',
  doorT:'ODA KAPISI',doorP:'Kapı dışarıdan kilitli. Kapının yanında kırmızı ışıklı bir kart okuyucu var.',readerT:'KART OKUYUCU',readerP:'Kırmızı bir ışık. Kart olmadan hiçbir şey olmuyor.',useCard:'Kartı okut',
  peepT:'KAPI DELİĞİ',peepP:'Koridor karanlık. Biri tam kapının önünde duruyor. Hiç kıpırdamıyor.',peepE:'Koridor boş. Şimdilik.',
  wardT:'GARDIROP',wardP:'Gardırop açılırken gıcırdıyor. İçinde: boş askılar ve tuş takımlı küçük bir kasa.',safeT:'KASA',safeP:'Dört haneli şifre.',safeOpen:'Klik. Kasa açıldı. İçinde bir tornavida var.',safeE:'Kasa boş.',wrong:'Yanlış şifre.',
  bathT:'BANYO',mirT:'AYNA',mirP:'Yansıman yorgun görünüyor. Bir saniyeliğine sen göz kırptığında o kırpmadı.',mirF:'Ayna buğulanmış. Biri parmağıyla resimler çizmiş.',
  tapT:'LAVABO',tapP:'Sıcak su. Buhar yükseliyor.',tapOn:'Sıcak suyu aç',tapE:'Su hâlâ akıyor. Pas kokuyor.',
  tubT:'KÜVET',tubP:'Küvet bulanık suyla dolu. İçinde uzun siyah saçlar yüzüyor.',
  hints:['Komodinin çekmecesine bak.','Banyoya git ve sıcak suyu aç.','Aynadaki resimler bir sipariş. Menüdeki numaraları gardıroptaki kasanın şifresi.','Tornavidayla yatağın üstündeki tabloyu sökebilirsin.','Kart anahtarı kapının yanındaki okuyucuya tut.'],
  noHint:'İpucu kalmadı.',winH:'Çıkış yapıldı!',winP:'Kapı açılıyor. Koridor boyunca koşuyorsun, merdivenlerden aşağı, yağmura. Arkana döndüğünde otelin üçüncü katı yok.',
  loseH:'Çıkışı kaçırdın.',loseP:'03:25. Işıklar sönüyor. Telefon son bir kez çalıyor. Seni arıyorlar.',best:'En iyi süre: {t}',newBest:'Yeni rekor! 🔥',share:'Paylaş',again:'Tekrar',home:'Ana sayfa',
  shareT:'Oda 313’ten {t} içinde kaçtım 🏨👁️ Sen yapabilir misin? Känks Kaçış Odası'},
en:{title:'Room 313',sub:'Escape Room · Solo',story:'You wake up in room 313 of the Hotel Bellmont. You don’t know how you got here. The door is locked from the outside, the bed next to you is still warm. It’s almost 03:13. You have 12 minutes.',
  scareL:'Jumpscares',bestL:'Your best time',sndL:'Sound',snd:'🎧 Play in the dark with headphones. Contains jumpscares.',go:'Wake up',hint:'💡 Hint ({n})',
  turn:'Turn around',backS:'Back to the room',start:'Tap things to examine them.',close:'Close',take:'Take',got:'{i} taken.',
  menu:'Menu',screw:'Screwdriver',card:'Key card',
  phoneT:'TELEPHONE',phoneP:'An old rotary phone. The cord has been cut.',ringP:'The phone is ringing. Even though the cord is cut.',pick:'Pick up',
  callT:'…',callP:'Static. Then a hoarse voice: “Room service … your order, room 313 … it’s in the mirror.” Then only breathing.',
  drawT:'NIGHTSTAND',drawP:'In the drawer: a Bible, a pen – and the room service menu. Someone has scribbled on it.',drawE:'Only the Bible is left. The bookmark is at Psalm 31:3.',
  mT:'HOTEL BELLMONT · ROOM SERVICE',mNote:'“He orders the same thing every night. In the right order.”',
  items:[['Tomato soup','🍅'],['Trout','🐟'],['Club sandwich','🥪'],['Steak','🥩'],['Fried egg','🍳'],['Apple strudel','🥧'],['Red wine','🍷'],['Pretzel','🥨'],['Tea','🍵']],
  paintT:'PAINTING',paintP:'A dark oil painting of the Hotel Bellmont. Only one window is lit – third floor, third from the left. It’s screwed to the wall with four screws.',paintS:'Unscrew',
  paintGot:'Behind the painting is a hole in the wall. Inside: a key card and a note – “There is no room 313. Run.”',paintE:'Only the hole in the wall.',
  bedT:'BED',bedP:'The other half of the bed is messed up. The pillow is still warm. You checked in alone.',lampT:'LAMP',lampP:'The bulb hums. For a moment everything goes dark.',
  doorT:'ROOM DOOR',doorP:'The door is locked from the outside. Next to it: a card reader with a red light.',readerT:'CARD READER',readerP:'A red light. Nothing happens without a card.',useCard:'Tap the card',
  peepT:'PEEPHOLE',peepP:'The corridor is dark. Someone is standing right outside your door. They don’t move.',peepE:'The corridor is empty. For now.',
  wardT:'WARDROBE',wardP:'The wardrobe creaks open. Inside: empty hangers and a small safe with a keypad.',safeT:'SAFE',safeP:'Four-digit code.',safeOpen:'Click. The safe opens. Inside is a screwdriver.',safeE:'The safe is empty.',wrong:'Wrong code.',
  bathT:'BATHROOM',mirT:'MIRROR',mirP:'Your reflection looks tired. For a second it didn’t blink when you did.',mirF:'The mirror has fogged up. Someone has drawn pictures in it with a finger.',
  tapT:'SINK',tapP:'Hot water. Steam rises.',tapOn:'Turn on hot water',tapE:'The water is still running. It smells of iron.',
  tubT:'BATHTUB',tubP:'The tub is full of murky water. Long black hair floats in it.',
  hints:['Look in the nightstand drawer.','Go to the bathroom and turn on the hot water.','The pictures on the mirror are an order. Their numbers on the menu are the code for the safe in the wardrobe.','With the screwdriver you can take down the painting above the bed.','Hold the key card to the reader next to the door.'],
  noHint:'No hints left.',winH:'Checked out!',winP:'The door clicks open. You run down the corridor, down the stairs, out into the rain. When you turn around, the hotel has no third floor.',
  loseH:'Missed check-out.',loseP:'03:25. The lights go out. The phone rings one last time. It’s for you.',best:'Best time: {t}',newBest:'New best time! 🔥',share:'Share',again:'Again',home:'Home',
  shareT:'I escaped room 313 in {t} 🏨👁️ Can you? Känks Escape Room'}};
const t=(k,o)=>{let s=(TX[L]||TX.de)[k];if(s==null)s=TX.de[k];if(o&&typeof s==='string')for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
document.documentElement.lang=L;document.title=t('title')+' – Känks';

/* ---------- puzzle: mirror shows tea, fish, wine, fried egg → menu numbers 9 2 7 5 ---------- */
const CODE='9275',TIME=12*60*1000;
const ICON={menu:'🧾',screw:'🪛',card:'💳'};
const HOT={"room":{"paint":[38.1,28.5,21.0,15.6],"bed":[25,55,50,12],"drawer":[4,61,21,9],"phone":[7.2,53.6,15,8],"lamp":[73.8,47.0,16,10]},"door":{"door":[32.9,35.2,25.5,31.2],"reader":[25.7,46.0,10,8],"peep":[39.9,40.4,11,8],"ward":[71.7,31.3,28.3,40.5],"bath":[7.1,35.7,22.0,33.0]},"bath":{"mirror":[42.8,36.3,27.2,18.6],"tap":[45.9,56.4,18,8],"tub":[86,55,14,40]}};
const VIEWHS={room:['paint','bed','drawer','phone','lamp'],door:['door','reader','peep','ward','bath'],bath:['mirror','tap','tub']};

/* ---------- settings ---------- */
let scares=KK.get('kk_esc_scare','1')!=='0',sndOn=KK.get('kk_esc_snd','1')!=='0';
const best=()=>+KK.get('kk_h313_best','0')||0;
const fmt=ms=>{const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
let ringSrc=null;
/* ---------- audio: decoded files through Web Audio + ambient as media element (plays through the iPhone mute switch) ---------- */
const SN=['knock','scare','clunk','pickup','beep','wrong','tick','whisper','flicker','steps','heart','whoosh','escape','lose','ring','water'];
let ac=null,master=null,amb=null,heartSrc=null;const BUF={};
function initAudio(){if(!sndOn)return;
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(!master||master.context!==KK.audio.ctx()){master=ac.createGain();master.gain.value=.75;const comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination)}
    if(ac.state!=='running')ac.resume();const b=ac.createBuffer(1,1,22050),s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(0)}catch(e){}
  if(!amb){amb=new Audio('esc/snd/hotel_amb.m4a');amb.loop=true;amb.preload='auto';amb.setAttribute('playsinline','')}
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
function newGame(){G={t0:Date.now(),view:'room',inv:[],menu:false,call:false,ringing:false,fog:false,ward:false,safe:false,paint:false,code:'',hints:3,over:false,fresh:null,seen:{},events:0,scared:{}}}
function stage(){if(!G.menu)return 0;if(!G.fog)return 1;if(!G.safe)return 2;if(!G.paint)return 3;return 4}
function imgFor(){return G.view==='room'?`esc/h/room_p${G.paint?1:0}.webp`:G.view==='door'?`esc/h/door_w${G.safe?2:G.ward?1:0}.webp`:`esc/h/bath_f${G.fog?1:0}.webp`}
['room_p0','room_p1','door_w0','door_w1','door_w2','bath_f0','bath_f1','mirror','painting'].forEach(n=>{const i=new Image();i.src='esc/h/'+n+'.webp'});const fi=new Image();fi.src='esc/face.jpg';

/* ---------- grain texture ---------- */
(()=>{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d'),d=x.createImageData(180,180);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);$('grain').style.backgroundImage=`url(${c.toDataURL()})`})();

/* ---------- render ---------- */
let curImg='';
function render(){const src=imgFor();if(src!==curImg){const a=$('bgA'),b=$('bgB');const front=a.style.opacity==='0'?a:b,back=front===a?b:a;
    if(!curImg){a.src=src;a.style.opacity='1';b.style.opacity='0'}else{back.onload=()=>{back.style.opacity='1';front.style.opacity='0'};back.src=src}curImg=src}
  const hs=VIEWHS[G.view].filter(h=>HOT[G.view][h]);
  $('hots').innerHTML=hs.map(h=>{const r=HOT[G.view][h];return `<button class="hs${G.seen[G.view+h]?' seen':''}${h==='phone'&&G.ringing?' ring':''}" data-h="${h}" aria-label="${esc(h)}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></button>`}).join('');
  $('turn').innerHTML=G.view==='bath'?'↩ '+esc(t('backS')):'↻ '+esc(t('turn'));
  $('inv').innerHTML=['menu','screw','card'].map(k=>`<div class="slot lg ${G.inv.includes(k)?'':'empty'}${G.fresh===k?' new':''}" data-i="${k}" aria-label="${esc(t(k))}">${G.inv.includes(k)?ICON[k]:''}</div>`).join('');G.fresh=null;
  $('hint').textContent=t('hint',{n:G.hints});$('hint').disabled=G.hints<=0}
function say(m,ms){const el=$('msg');el.textContent=m;el.classList.add('on');clearTimeout(msgT);msgT=setTimeout(()=>el.classList.remove('on'),ms||2800)}
function give(k){if(G.inv.includes(k))return;G.inv.push(k);G.fresh=k;play('pickup',.8);hap(HAP.pick);say(t('got',{i:t(k)}))}
$('turn').onclick=()=>{if(!G||G.over)return;play('whoosh',.8);tap();G.view=G.view==='room'?'door':G.view==='door'?'room':'door';render()};

/* ---------- zoom sheet ---------- */
let zEl=null;
function zoom(title,html,onMount){closeZ();const z=document.createElement('div');z.className='zoom';z.innerHTML=`<div class="card lg"><button class="x lg" aria-label="${esc(t('close'))}">✕</button><h3>${esc(title)}</h3>${html}</div>`;
  z.onclick=e=>{if(e.target===z||e.target.closest('.x')){play('tick',.5);closeZ()}};document.body.appendChild(z);zEl=z;onMount&&onMount(z.querySelector('.card'))}
function closeZ(){if(zEl){zEl.remove();zEl=null}}
function dim(ms,level){const d=$('dim');d.style.opacity=level==null?.82:level;setTimeout(()=>{d.style.opacity='0'},ms||600)}
function flicker(){play('flicker',.7);const d=$('dim');let k=0;const iv=setInterval(()=>{d.style.opacity=k%2?'0':String(.5+Math.random()*.4);if(++k>7){clearInterval(iv);d.style.opacity='0'}},70)}
function scare(force){if(!scares&&!force)return;closeZ();const s=document.createElement('div');s.className='scare';s.innerHTML=`<div class="bgr"></div><div class="f"><img class="m" src="esc/face.jpg" alt=""><img class="r" src="esc/face.jpg" alt=""><img class="b" src="esc/face.jpg" alt=""></div><div class="lines"></div>`;document.body.appendChild(s);
  play('scare',1.2);hap(HAP.scare);$('game').classList.remove('shake');void $('game').offsetWidth;$('game').classList.add('shake');setTimeout(()=>$('game').classList.remove('shake'),600);setTimeout(()=>s.remove(),1100)}
function peek(){if(G.view!=='door'||!HOT.door.bath)return;const p=$('peek'),r=HOT.door.bath;p.style.cssText=`left:${r[0]+r[2]*.2}%;top:${r[1]+r[3]*.12}%;width:${r[2]*.6}%;height:${r[3]*.5}%`;p.innerHTML=KK_ART('imp','','');p.classList.add('on');play('whisper',.6);setTimeout(()=>p.classList.remove('on'),380)}

/* ---------- the menu (also opens from the inventory) ---------- */
function menuCard(){play('tick',.5);zoom(t('menu'),`<div class="paper menu"><div class="mast">${esc(t('mT'))}</div><ol>${t('items').map((it,i)=>`<li><b>${i+1}</b><span>${esc(it[0])}</span><i>${it[1]}</i></li>`).join('')}</ol><p class="scrawl">${esc(t('mNote'))}</p></div>`)}
function ringStop(){G.ringing=false;if(ringSrc){try{ringSrc.stop()}catch(e){}ringSrc=null}render()}
let ringT=0;function ring(){clearTimeout(ringT);if(!G||G.over||G.call||G.ringing)return;G.ringing=true;ringSrc=play('ring',.9,1,true);hap(HAP.knock);render();say(t('ringP'),3200);ringT=setTimeout(()=>{if(G&&G.ringing&&!G.over){ringStop();ringT=setTimeout(ring,22000)}},16000)}

/* ---------- hotspots ---------- */
const H={
  phone(){if(G.ringing){zoom(t('phoneT'),`<p>${esc(t('ringP'))}</p><div style="font-size:72px;text-align:center;margin-top:8px">☎️</div><button class="act">${esc(t('pick'))}</button>`,c=>c.querySelector('.act').onclick=()=>{ringStop();G.call=true;play('whisper',1);hap(HAP.door);
      zoom(t('callT'),`<p class="call">${esc(t('callP'))}</p>`);setTimeout(()=>{play('clunk',.5,1.5)},5200)});return}
    play('tick',.5);zoom(t('phoneT'),`<p>${esc(G.call?t('phoneP'):t('phoneP'))}</p>`)},
  drawer(){if(G.menu){play('tick',.5);return say(t('drawE'),3600)}play('clunk',.4,1.6);tap();zoom(t('drawT'),`<p>${esc(t('drawP'))}</p><div style="font-size:72px;text-align:center;margin-top:8px">🧾</div><button class="act">${esc(t('take'))}</button>`,c=>c.querySelector('.act').onclick=()=>{G.menu=true;give('menu');closeZ();render();setTimeout(menuCard,500)})},
  paint(){const card=()=>zoom(t('paintT'),`<p>${esc(t('paintGot'))}</p><div style="font-size:66px;text-align:center;margin-top:8px">💳</div><button class="act">${esc(t('take'))}</button>`,c2=>c2.querySelector('.act').onclick=()=>{give('card');closeZ();render();setTimeout(()=>{play('knock',1,.8);hap(HAP.knock)},1200)});if(G.paint)return G.inv.includes('card')?say(t('paintE')):card();if(!G.inv.includes('screw')){play('tick',.5);return zoom(t('paintT'),`<img class="crop" src="esc/h/painting.webp" alt=""><p>${esc(t('paintP'))}</p>`)}
    zoom(t('paintT'),`<p>${esc(t('paintP'))}</p><button class="act">🪛 ${esc(t('paintS'))}</button>`,c=>c.querySelector('.act').onclick=()=>{play('tick',1,.7);tap();setTimeout(()=>{play('tick',1,.8);tap()},300);setTimeout(()=>{play('tick',1,.9);tap()},600);
      setTimeout(()=>{G.paint=true;play('clunk',1);hap(HAP.box);closeZ();render();setTimeout(card,500)},950)})},
  bed(){play('whisper',.45);zoom(t('bedT'),`<p>${esc(t('bedP'))}</p>`)},
  lamp(){say(t('lampP'),4200);setTimeout(()=>{flicker();if(!G.scared.lamp&&Math.random()<.5){G.scared.lamp=1;setTimeout(peekRoom,500)}},700)},
  door(){play('clunk',.35,1.4);tap();zoom(t('doorT'),`<p>${esc(t('doorP'))}</p>`)},
  reader(){if(!G.inv.includes('card')){play('wrong',.6);tap();return zoom(t('readerT'),`<p>${esc(t('readerP'))}</p>`)}
    zoom(t('readerT'),`<p>${esc(t('readerP'))}</p><button class="act">💳 ${esc(t('useCard'))}</button>`,c=>c.querySelector('.act').onclick=()=>{closeZ();play('beep',1);tap();setTimeout(escapeWin,600)})},
  peep(){const first=!G.scared.peep;play('tick',.5);zoom(t('peepT'),`<div class="peephole"><div class="fig">${first?KK_ART('imp','',''):''}</div></div><p>${esc(first?t('peepP'):t('peepE'))}</p>`);
    if(first){G.scared.peep=1;setTimeout(()=>{play('knock',1);hap(HAP.knock);if(scares&&stage()>=2)setTimeout(()=>scare(),400)},1800)}},
  ward(){if(!G.ward){G.ward=true;play('clunk',.7,.7);hap(HAP.door);render();return say(t('wardP'),3600)}H.safe()},
  safe(){if(G.safe)return say(t('safeE'));zoom(t('safeT'),`<p>${esc(t('safeP'))}</p><div class="disp" id="disp"></div><div class="pad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`,c=>{
    const d=c.querySelector('#disp'),paint=()=>{d.classList.remove('bad');d.textContent=(G.code+'____').slice(0,4).split('').join(' ')};paint();
    c.querySelector('.pad').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;play('beep',.7);tap();
      if(k==='⌫'){G.code=G.code.slice(0,-1);paint();return}
      if(k==='✓'){if(G.code===CODE){G.safe=true;G.code='';play('clunk',1);hap(HAP.box);closeZ();render();say(t('safeOpen'),3200);setTimeout(()=>give('screw'),700);setTimeout(()=>{render();if(!G.scared.safe){G.scared.safe=1;flicker()}},1200)}
        else{d.textContent=t('wrong');d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad');play('wrong',.9);hap(HAP.wrong);G.code='';setTimeout(paint,1000)}return}
      if(G.code.length<4){G.code+=k;paint()}}})},
  bath(){G.view='bath';play('steps',.6);render()},
  mirror(){play('tick',.5);if(G.fog){zoom(t('mirT'),`<img class="crop" src="esc/h/mirror.webp" alt=""><p>${esc(t('mirF'))}</p>`);return}
    zoom(t('mirT'),`<p>${esc(t('mirP'))}</p>`);if(!G.scared.mir1){G.scared.mir1=1;setTimeout(()=>{play('whisper',.8)},1200)}},
  tap(){if(G.fog)return say(t('tapE'),3000);zoom(t('tapT'),`<p>${esc(t('tapP'))}</p><button class="act">🔥 ${esc(t('tapOn'))}</button>`,c=>c.querySelector('.act').onclick=()=>{closeZ();play('water',1);hap(HAP.box);dim(1400,.55);
      setTimeout(()=>{G.fog=true;render();play('water',.7,.9);setTimeout(()=>{if(scares&&!G.scared.fog){G.scared.fog=1;flicker();setTimeout(()=>scare(),500)}else say(t('mirF'),3600)},1300)},1200)})},
  tub(){play('water',.4,.6);zoom(t('tubT'),`<p>${esc(t('tubP'))}</p>`);setTimeout(()=>{play('steps',.8);hap([0,550,1100])},1500)}};
function peekRoom(){if(!scares)return;flicker()}
$('hots').addEventListener('click',e=>{const h=e.target.closest('.hs');if(!h||!G||G.over)return;const n=h.dataset.h;G.seen[G.view+n]=1;h.classList.add('seen');const f=H[n];if(f)f()});
$('inv').addEventListener('click',e=>{const s=e.target.closest('[data-i]');if(!s||!G||!G.inv.includes(s.dataset.i))return;if(s.dataset.i==='menu')menuCard();else say(t(s.dataset.i))});
$('hint').onclick=()=>{if(!G||G.hints<=0)return say(t('noHint'));G.hints--;play('pickup',.5,1.3);tap();render();say(t('hints')[stage()],5600)};

/* ---------- flow ---------- */
function tick(){if(!G||G.over)return;const left=TIME-(Date.now()-G.t0);$('tm').textContent=fmt(left);$('tm').classList.toggle('low',left<60000);
  if(left<60000&&!heartSrc&&sndOn){heartSrc=play('heart',.9,1,true)}if(left<=0)lose()}
function ambient(){clearTimeout(ambT);ambT=setTimeout(()=>{if(!G||G.over)return;G.events++;const r=Math.random();
  if(r<.3){play('knock',.9,.9+Math.random()*.2);hap(HAP.knock)}else if(r<.55){flicker()}else if(r<.75){play('steps',.8);hap([0,550,1100])}else if(r<.9){peek()}else play('whisper',.6);
  if(scares&&!G.scared.rand&&Date.now()-G.t0>200000&&Math.random()<.45){G.scared.rand=1;flicker();setTimeout(()=>scare(),600)}ambient()},18000+Math.random()*17000)}
function start(){initAudio();clearTimeout(ringT);if(ringSrc){try{ringSrc.stop()}catch(e){}ringSrc=null}newGame();curImg='';$('intro').classList.add('hide');$('end').classList.add('hide');$('game').classList.remove('hide');render();say(t('start'),3600);tap();
  clearInterval(timer);timer=setInterval(tick,250);tick();ambient();setTimeout(ring,9000)}
function finish(){G.over=true;clearInterval(timer);clearTimeout(ambT);closeZ();if(heartSrc){try{heartSrc.stop()}catch(e){}heartSrc=null}if(ringSrc){try{ringSrc.stop()}catch(e){}ringSrc=null}}
function escapeWin(){if(!G||G.over)return;const ms=Date.now()-G.t0;finish();play('clunk',1);dim(1600,.9);
  const show=()=>{try{amb&&amb.pause()}catch(e){}play('escape',1);hap(HAP.win);const b=best(),nb=!b||ms<b;if(nb)KK.set('kk_h313_best',String(ms));const me=(KK.profile()||{}).name||'Du';try{KK.record('hotel',{players:[me],winners:[me]})}catch(e){}
    endScreen(true,ms,nb?t('newBest'):t('best',{t:fmt(b)}))};
  if(scares){setTimeout(()=>scare(true),600);setTimeout(show,1800)}else setTimeout(show,900)}
function lose(){finish();try{amb&&amb.pause()}catch(e){}play('lose',1);dim(2400,.97);if(scares)setTimeout(()=>scare(true),900);setTimeout(()=>endScreen(false,TIME,best()?t('best',{t:fmt(best())}):''),2100)}
function endScreen(won,ms,sub){const e=$('end');e.classList.toggle('lost',!won);$('eArt').innerHTML=KK_ART(won?'cup':'imp');$('eT').textContent=won?t('winH'):t('loseH');$('eP').textContent=won?t('winP'):t('loseP');
  $('eTime').textContent=fmt(ms);$('eBest').textContent=sub||'';$('eHome').textContent='⌂ '+t('home');$('eShare').textContent=t('share');$('eShare').classList.toggle('hide',!won);$('eAgain').textContent=t('again');
  $('eHome').style.gridColumn=won?'':'1/-1';$('game').classList.add('hide');e.classList.remove('hide');e._ms=ms}
$('eShare').onclick=async()=>{tap();const txt=t('shareT',{t:fmt($('end')._ms||0)}),url=new URL('hotel.html',location.href).href;try{if(navigator.share){await navigator.share({title:t('title'),text:txt,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt+' '+url)}catch(e){prompt('',txt+' '+url)}};
$('eAgain').onclick=()=>{tap();start()};
const home=()=>{const go=()=>{if(G&&!G.over)finish();stopAll();location.href='index.html'};if(!G||G.over)return go();const T={de:['Spiel verlassen?','Dein Fortschritt geht verloren.','Weiterspielen','Verlassen'],tr:['Oyundan çıkılsın mı?','İlerlemen kaybolur.','Devam et','Çık'],en:['Leave the game?','Your progress will be lost.','Keep playing','Leave']}[KK.lang()];zoom(T[0],`<p>${T[1]}</p><button class="act">${T[3]}</button>`,c=>c.querySelector('.act').onclick=go)};
$('eHome').onclick=home;$('iBack').onclick=home;$('gBack').onclick=home;

/* ---------- intro ---------- */
$('iArt').innerHTML=KK_ART('hotel')||KK_ART('imp');$('iTitle').textContent=t('title');$('iSub').textContent=t('sub');$('iStory').textContent=t('story');
$('iSndL').textContent=t('sndL');$('iScareL').textContent=t('scareL');$('iBestL').textContent=t('bestL');$('iBest').textContent=best()?fmt(best()):'–';$('iWarn').textContent=t('snd');$('iGo').textContent=t('go');
const sw=$('iScare');sw.classList.toggle('on',scares);sw.onclick=()=>{scares=!scares;KK.set('kk_esc_scare',scares?'1':'0');sw.classList.toggle('on',scares);tap()};
const ss=$('iSnd');ss.classList.toggle('on',sndOn);ss.onclick=()=>{sndOn=!sndOn;KK.set('kk_esc_snd',sndOn?'1':'0');ss.classList.toggle('on',sndOn);tap()};
$('iGo').onclick=start;
if(/[?&]test=1/.test(location.search))window.__h313={scare:()=>scare(true)};
})();
