/* Rückwärts: one player records a normal sentence, the phone plays it backwards, the next player copies the gibberish, turned around it should sound normal again.
   Recordings only live in memory: they are never saved or sent and are gone after the round. */
(()=>{
const T={
de:{title:'Rückwärts',tag:'Sprich nach, was rückwärts läuft. Umgedreht muss es wieder normal klingen.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',roundsT:'Runden',
howT:'So geht’s',howB:'Der Erste nimmt einen kurzen Satz auf, ganz normal gesprochen. Känks spielt ihn rückwärts ab. Der Nächste hört gut hin und nimmt auf, wie er das Rückwärts-Kauderwelsch nachspricht. Dann dreht Känks diese Aufnahme um. Klingt sie wie der normale Satz, gibt es Punkte. Danach nimmt der Nächste einen Satz auf.',
start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',end:'Spiel beenden',round:'Runde {n} / {r}',rec1:'{n} nimmt auf',turn:'{n} spricht nach',res:'Und? Getroffen?',
tOwn:'Sag einen kurzen Satz, ganz normal.',tRecO:'Aufnahme läuft. Sprich deinen Satz.',tListen:'Handy an {n}. So klingt der Satz rückwärts:',tListen2:'Hör so oft du willst. Dann sprich es genau so nach.',tRec:'Jetzt! Sprich das Rückwärts-Kauderwelsch nach.',tReady:'Jetzt umdrehen. Klingt es wieder normal?',tJudge:'Klingt {n} wie das Original?',
bRec:'Satz aufnehmen',bIdea:'Idee',bPlay:'Rückwärts abspielen',bAgain:'Nochmal',bSlow:'Langsam',bCopy:'Nachsprechen',bDone:'Fertig',bRedo:'Neue Aufnahme',bTurn:'Umdrehen',bHear:'Meine Aufnahme',bOrig:'▶ Original',bTry:'▶ Versuch',j2:'Perfekt',j1:'Fast',j0:'Daneben',
dBack:'rückwärts',dFwd:'vorwärts',dRec:'noch {s} s',dIdle:'bereit',quiet:'Ich hab nichts gehört. Sprich etwas lauter.',micN:'Känks braucht dein Mikrofon. Erlaube es in den Einstellungen deines Browsers.',micX:'Hier geht das Mikrofon nicht. Öffne Känks in Safari oder Chrome.',micB:'Das Mikrofon ist gerade belegt. Schließ andere Apps und versuch es nochmal.',micI:'In dieser App geht das Mikrofon oft nicht. Tippe auf ••• und öffne Känks im Browser.',
overE:'Spiel vorbei',won:'{n} gewinnt!',tie:'Gleichstand an der Spitze!',settings:'Einstellungen',again:'Nochmal'},
tr:{title:'Tersten',tag:'Tersten duyduğunu tekrarla. Çevrilince yine normal çıkmalı.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',roundsT:'Tur sayısı',
howT:'Nasıl oynanır?',howB:'İlk kişi kısa bir cümleyi normal şekilde söyleyip kaydeder. Känks bunu tersten çalar. Sıradaki kişi iyice dinler ve duyduğu ters sesleri taklit edip kaydeder. Sonra Känks bu kaydı ters çevirir. Normal cümleye benziyorsa puan gelir. Ardından cümleyi sıradaki kişi kaydeder.',
start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',end:'Oyunu bitir',round:'Tur {n} / {r}',rec1:'Kaydeden: {n}',turn:'Taklit eden: {n}',res:'Nasıl, oldu mu?',
tOwn:'Kısa bir cümleyi normal şekilde söyle.',tRecO:'Kayıt sürüyor. Cümleni söyle.',tListen:'Telefonu alacak kişi: {n}. Cümle tersten böyle:',tListen2:'İstediğin kadar dinle. Sonra aynen taklit et.',tRec:'Şimdi! Ters sesleri taklit et.',tReady:'Şimdi çevir. Yine normal çıkacak mı?',tJudge:'Orijinaline benziyor mu?',
bRec:'Cümleyi kaydet',bIdea:'Fikir ver',bPlay:'Tersten çal',bAgain:'Tekrar',bSlow:'Yavaş',bCopy:'Taklit et',bDone:'Bitti',bRedo:'Yeni kayıt',bTurn:'Çevir',bHear:'Benim kaydım',bOrig:'▶ Orijinal',bTry:'▶ Deneme',j2:'Tam isabet',j1:'Az kaldı',j0:'Olmadı',
dBack:'tersten',dFwd:'düz',dRec:'{s} sn kaldı',dIdle:'hazır',quiet:'Bir şey duymadım. Biraz daha yüksek sesle söyle.',micN:'Känks mikrofonuna ihtiyaç duyuyor. Tarayıcı ayarlarından izin ver.',micX:'Mikrofon burada çalışmıyor. Känks’i Safari ya da Chrome’da aç.',micB:'Mikrofon şu an meşgul. Diğer uygulamaları kapatıp tekrar dene.',micI:'Mikrofon bu uygulamada çoğu zaman çalışmaz. ••• simgesine dokunup Känks’i tarayıcıda aç.',
overE:'Oyun bitti',won:'Kazanan: {n}!',tie:'Zirvede beraberlik!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{title:'Backwards',tag:'Copy what you hear in reverse. Flipped, it should sound normal again.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',roundsT:'Rounds',
howT:'How to play',howB:'The first player records a short sentence, spoken normally. Känks plays it backwards. The next player listens closely and records themselves copying the backwards gibberish. Then Känks flips that recording. If it sounds like the normal sentence, you score. After that, the next player records a sentence.',
start:'Start game',errP:'Add at least 2 players.',end:'End game',round:'Round {n} / {r}',rec1:'{n} is recording',turn:'{n} copies it',res:'So? Nailed it?',
tOwn:'Say a short sentence in your normal voice.',tRecO:'Recording. Say your sentence.',tListen:'Phone to {n}. This is the sentence backwards:',tListen2:'Listen as often as you like. Then copy it exactly.',tRec:'Now! Copy the backwards gibberish.',tReady:'Now flip it. Does it sound normal again?',tJudge:'Does {n} sound like the original?',
bRec:'Record sentence',bIdea:'Idea',bPlay:'Play backwards',bAgain:'Again',bSlow:'Slowly',bCopy:'Copy it',bDone:'Done',bRedo:'New recording',bTurn:'Flip it',bHear:'My recording',bOrig:'▶ Original',bTry:'▶ Attempt',j2:'Perfect',j1:'Almost',j0:'Way off',
dBack:'backwards',dFwd:'forwards',dRec:'{s} s left',dIdle:'ready',quiet:'I didn’t hear anything. Speak a little louder.',micN:'Känks needs your microphone. Allow it in your browser settings.',micX:'The microphone doesn’t work here. Open Känks in Safari or Chrome.',micB:'The microphone is busy. Close other apps and try again.',micI:'The microphone often doesn’t work inside this app. Tap ••• and open Känks in your browser.',
overE:'Game over',won:'{n} wins!',tie:'Tie at the top!',settings:'Settings',again:'Play again'}};
/* only suggestions for players who can't think of a sentence */
const IDEAS={de:'Wo ist mein Handy?|Ich hab Hunger.|Der Akku ist leer.|Bin in fünf Minuten da.|Wer hat hier gepupst?|Nur noch eine Folge.|Du hast da was im Zahn.|Kalte Pizza zum Frühstück.|Die Katze war es.|Das war nicht ich.|Gib mir deine Pommes.|Nie wieder Sport.|Da ist eine Spinne.|Wer zahlt die Pizza?|Ups, falscher Chat.|Du schuldest mir ein Eis.|Ich schlafe gar nicht.|Mama ruft schon wieder an.',
tr:'Telefonum nerede?|Çok acıktım.|Şarjım bitti.|Beş dakikaya oradayım.|Bunu kim yaptı?|Son bir bölüm daha.|Kahvaltıda soğuk pizza.|Kedi yaptı.|Ben yapmadım.|Patateslerini bana ver.|Orada örümcek var.|Pizzayı kim ödüyor?|Yanlış gruba yazdım.|Bana dondurma borçlusun.|Ben uyumuyorum ki.|Annem yine arıyor.',
en:'Where is my phone?|I’m so hungry.|My battery is dead.|Be there in five minutes.|Who did that?|Just one more episode.|Cold pizza for breakfast.|The cat did it.|It wasn’t me.|Give me your fries.|There’s a spider.|Who’s paying for the pizza?|Oops, wrong chat.|You owe me an ice cream.|I’m not asleep.|Mum is calling again.'};
const N=NG({key:'kk_rev',T,def:{players:[],rounds:1},views:['setup','play','over']});
const {$,S}=N,MAX=6;let G=null,tok=0,ac=null,src=null,raf=0,rec=null,busy=false;
const IC={b:'<svg viewBox="0 0 24 24"><path d="M11 5v14L2 12zM21 5v14l-9-7z"/></svg>',f:'<svg viewBox="0 0 24 24"><path d="M13 5v14l9-7zM3 5v14l9-7z"/></svg>'};

/* ---------- sound ---------- */
const actx=()=>{if(!ac||ac.state==='closed')ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
const mic=on=>{try{KK.audio.mic(on)}catch(e){}};
const decode=b=>new Promise((ok,no)=>{const p=actx().decodeAudioData(b,ok,no);if(p&&p.catch)p.catch(no)});
const buf=(d,sr)=>{const b=actx().createBuffer(1,d.length,sr);b.getChannelData(0).set(d);return b};
const reverse=b=>buf(Float32Array.from(b.getChannelData(0)).reverse(),b.sampleRate);
/* cut silence, soften the edges, bring every voice to the same loudness; null = nothing was said */
function clean(b){const n=b.length,sr=b.sampleRate,d=new Float32Array(n);for(let c=0;c<b.numberOfChannels;c++){const x=b.getChannelData(c);for(let i=0;i<n;i++)d[i]+=x[i]/b.numberOfChannels}
  const w=Math.round(sr*.02),e=[];for(let i=0;i+w<=n;i+=w){let s=0;for(let j=i;j<i+w;j++)s+=d[j]*d[j];e.push(Math.sqrt(s/w))}
  /* floor = how loud the room is; a room without a voice is not a sentence */
  const top=Math.max(0,...e),floor=[...e].sort((p,q)=>p-q)[Math.floor(e.length*.1)]||0;if(top<.006||top<.02&&top<floor*3)return null;const th=Math.max(.004,top*.07,Math.min(floor*1.8,top*.25));let a=e.findIndex(x=>x>th),z=e.length-1;while(z>a&&e[z]<=th)z--;
  /* a short knock next to a pause is the finger on the glass, not the voice */
  for(const [at,dir] of [[a,1],[z,-1]]){let i=at,k=0,q=0;while(k<6&&e[i]>th){i+=dir;k++}if(k>=6||(z-a)<25)continue;while(e[i]<=th&&q<30){i+=dir;q++}if(q>=8&&e[i]>th){if(dir>0)a=i;else z=i}}
  if((z-a+1)*.02<.12)return null;
  a=Math.max(0,a*w-Math.round(sr*.06));z=Math.min(n,(z+1)*w+Math.round(sr*.1));const o=d.slice(a,z);let pk=0,sq=0;for(const x of o){pk=Math.max(pk,Math.abs(x));sq+=x*x}const g=Math.min(.95/pk,.12/Math.sqrt(sq/o.length)),f=Math.round(sr*.012);
  for(let i=0;i<o.length;i++)o[i]*=g*Math.min(1,i/f,(o.length-1-i)/f);return buf(o,sr)}
/* rewind zip */
function zip(){if(!KK.snd())return;try{const c=actx(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type='sawtooth';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(1500,t+.42);const l=c.createOscillator(),lg=c.createGain();l.frequency.value=34;lg.gain.value=90;l.connect(lg);lg.connect(o.frequency);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1300;o.connect(f);f.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.06);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.start(t);l.start(t);o.stop(t+.52);l.stop(t+.52)}catch(e){}N.buzz([15,30,15,30,40])}

/* ---------- picture of the sound ---------- */
const NB=44;let bars=new Array(NB).fill(.06),head=-1;
const shape=b=>{const d=b.getChannelData(0),o=[],k=d.length/NB;for(let i=0;i<NB;i++){let m=0;for(let j=Math.floor(i*k);j<(i+1)*k;j+=4)m=Math.max(m,Math.abs(d[j]||0));o.push(m)}const t=Math.max(...o,.01);return o.map(x=>Math.max(.06,x/t))};
function draw(){const c=$('cv'),r=Math.min(3,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);const s=w/NB,bw=s*.6;
  bars.forEach((v,i)=>{const H=Math.max(bw,v*h*.94);x.fillStyle=head<0||i<=head*NB?'#fff':'rgba(255,255,255,.34)';x.beginPath();if(x.roundRect)x.roundRect(i*s+(s-bw)/2,(h-H)/2,bw,H,bw/2);else x.rect(i*s+(s-bw)/2,(h-H)/2,bw,H);x.fill()})}
addEventListener('resize',draw);
const dir=(k,html)=>{$('tape').className='tape '+(k||'');$('dir').innerHTML=html||''};
function stop(){tok++;cancelAnimationFrame(raf);if(src){src.onended=null;try{src.stop()}catch(e){}src=null}head=-1}
function play(b,back,rate=1){return new Promise(ok=>{stop();mic(false);const c=actx(),me=++tok,go=()=>{if(me!==tok||!G||rec)return ok();bars=shape(b);dir(back?'':'fwd',(back?IC.b:'')+N.t(back?'dBack':'dFwd')+(back?'':IC.f));src=c.createBufferSource();src.buffer=b;src.playbackRate.value=rate;src.connect(c.destination);const t=c.currentTime,D=b.duration/rate;
    const tick=()=>{head=Math.min(1,(c.currentTime-t)/D);draw();if(head<1&&src)raf=requestAnimationFrame(tick)};src.onended=()=>{src=null;cancelAnimationFrame(raf);head=-1;draw();ok()};src.start();tick()};
  if(c.state==='running')go();else Promise.race([c.resume().catch(()=>{}),new Promise(r=>setTimeout(r,500))]).then(()=>{if(c.state!=='running'&&KK.audio&&KK.audio.fresh)KK.audio.fresh();go()})})}

/* ---------- microphone ---------- */
/* the browsers inside Instagram, TikTok & co. often block the microphone and have no setting for it */
const INAPP=/Instagram|FBAN|FBAV|WhatsApp|Snapchat|TikTok|musical_ly|Bytedance|trill_|Line\//i.test(navigator.userAgent);
const micErr=e=>{const k={NotFoundError:'micX',NotReadableError:'micB',AbortError:'micB'}[e&&e.name]||'micN';INAPP&&k!=='micB'?KK.toast(N.t('micI'),6000):KK.toast(N.t(k))};
const open=()=>{if(!navigator.mediaDevices||!window.MediaRecorder)return Promise.reject({name:'NotFoundError'});mic(true);return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}})};
async function record(done){if(busy)return;busy=true;stop();N.buzz(20);const mine=G,turn=G.n;let st;try{actx();st=await open()}catch(e){busy=false;mic(false);if(G===mine&&G){micErr(e);step()}return}
  /* let the tap sound fade before the recording starts; whoever left the game meanwhile must not be recorded */
  stop();await new Promise(r=>setTimeout(r,160));busy=false;if(G!==mine||!G||G.n!==turn||document.hidden){st.getTracks().forEach(t=>t.stop());mic(false);if(G===mine&&G)step();return}
  let m;const type=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t)),ch=[];try{m=new MediaRecorder(st,type?{mimeType:type}:{})}catch(e){st.getTracks().forEach(t=>t.stop());mic(false);micErr(e);step();return}
  const c=actx(),an=c.createAnalyser(),ms=c.createMediaStreamSource(st),d=new Uint8Array(an.fftSize=1024);ms.connect(an);bars=new Array(NB).fill(.06);head=-1;const t0=performance.now();let last=0;
  const off=()=>{cancelAnimationFrame(raf);st.getTracks().forEach(t=>t.stop());try{ms.disconnect()}catch(e){}rec=null;head=-1;mic(false)};
  m.ondataavailable=e=>e.data&&e.data.size&&ch.push(e.data);
  m.onstop=async()=>{off();if(G!==mine||!G)return;let b=null;try{b=clean(await decode(await new Blob(ch,{type:m.mimeType}).arrayBuffer()))}catch(e){}if(G!==mine)return;if(!b){KK.toast(N.t('quiet'));step();return}done(b)};
  rec={stop:()=>{if(m.state!=='inactive')m.stop()},drop:()=>{m.onstop=null;try{m.stop()}catch(e){}off()}};m.start();step();
  const tick=()=>{const s=(performance.now()-t0)/1000;an.getByteTimeDomainData(d);let p=0;for(const v of d)p=Math.max(p,Math.abs(v-128)/128);const k=Math.floor(s/MAX*NB);if(k<NB){for(;last<k;last++)bars[last]=Math.max(bars[last],.06);bars[k]=Math.max(bars[k],Math.min(1,p*1.6))}head=s/MAX;draw();dir('live',N.t('dRec',{s:Math.max(0,Math.ceil(MAX-s))}));if(s>=MAX){rec&&rec.stop();return}raf=requestAnimationFrame(tick)};tick()}

/* ---------- game ---------- */
/* st: own → listen → ready → judge. G.w = the normal sentence, G.b = it backwards, G.c = the copy, G.f = the copy turned around */
let starting=false,micOk=false;
async function start(){if(starting)return;if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';actx();
  /* ask for the microphone before the first turn, not in the middle of it */
  if(!micOk){starting=true;try{(await open()).getTracks().forEach(t=>t.stop());micOk=true}catch(e){micErr(e)}mic(false);starting=false}
  const o=KK.ordered(S.players.slice());G={o,n:-1,sc:Object.fromEntries(o.map(x=>[x,0]))};next()}
function next(){stop();if(rec)rec.drop();if(++G.n>=G.o.length*S.rounds){over();return}const L=G.o.length;G.from=G.o[G.n%L];G.who=G.o[(G.n+1)%L];G.w=G.b=G.c=G.f=null;G.heard=0;G.idea='';bars=new Array(NB).fill(.06);G.st='own';step();N.tone(660,.12,.08)}
const idea=()=>{const l=(IDEAS[N.L]||IDEAS.en).split('|');G.idea=l[N.draw('kk_rev_idea',l.length)]||l[0];step()};
function btn(k,cls,fn,o,to){const b=document.createElement('button');b.type='button';b.className=cls||'';b.textContent=N.t(k,o);b.onclick=fn;$(to||'bt').append(b)}
const hear=async(back,b,r)=>{const g=G,n=G.n;await play(b,back,r);if(G===g&&G.n===n&&!rec&&!src)idle()};
const idle=()=>dir(G.st==='judge'?'fwd':'',N.t('dIdle'));
const listen=r=>{const first=!G.heard;G.heard=1;hear(true,G.b,r);if(first)step(1)};
const own=()=>record(b=>{G.w=b;G.b=reverse(b);G.heard=0;G.st='listen';bars=shape(b);step();N.tone(660,.12,.08)});
function step(keep){if(!G)return;const s=G.st,L=G.o.length;$('rNo').textContent=N.t('round',{n:Math.floor(G.n/L)+1,r:S.rounds});$('who').textContent=s==='judge'?N.t('res'):N.t(s==='own'?'rec1':'turn',{n:s==='own'?G.from:G.who});
  $('bt').textContent=$('jd').textContent='';$('jd').classList.add('hide');$('idea').textContent=s==='own'&&G.idea?(N.L==='de'?'„'+G.idea+'“':'“'+G.idea+'”'):'';const task=(k,o)=>$('task').textContent=N.t(k,o);N.show('play');
  if(rec){task(s==='own'?'tRecO':'tRec');btn('bDone','m r',()=>rec&&rec.stop());return}
  if(s==='own'){task('tOwn');btn('bRec','m',own);btn('bIdea','w',idea)}
  else if(s==='listen'){task(G.heard?'tListen2':'tListen',{n:G.who});if(!G.heard){btn('bPlay','m',()=>listen());btn('bRedo','w',()=>{G.st='own';own()})}else{btn('bCopy','m',copy);btn('bAgain','',()=>listen());btn('bSlow','',()=>listen(.65))}}
  else if(s==='ready'){task('tReady');btn('bTurn','m',flip);btn('bHear','',()=>hear(true,G.c));btn('bRedo','',copy)}
  else{task('tJudge',{n:G.who});btn('bOrig','',()=>hear(false,G.w));btn('bTry','',()=>hear(false,G.f));$('jd').classList.remove('hide');[2,1,0].forEach(p=>btn('j'+p,'j p'+p,()=>{G.sc[G.who]+=p;if(p){N.tone(880,.2,.1);N.buzz(30)}next()},null,'jd'))}
  if(!keep&&!src)idle();draw()}
const copy=()=>record(b=>{G.c=b;G.f=reverse(b);G.st='ready';bars=shape(b);step();N.tone(660,.12,.08)});
/* the big moment: the wave turns around, then it plays the right way */
async function flip(){if(busy)return;busy=true;stop();const g=G;$('bt').querySelectorAll('button').forEach(b=>b.disabled=true);bars=shape(G.c);draw();zip();dir('turn',IC.b);await new Promise(r=>setTimeout(r,600));busy=false;if(G!==g)return;$('cv').style.transition='none';bars=shape(G.f);dir('fwd','');draw();void $('cv').offsetWidth;$('cv').style.transition='';G.st='judge';step(1);hear(false,G.f)}
function over(){stop();if(rec)rec.drop();const l=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=l.filter(x=>x[1]===l[0][1]);KK.record('rev',{players:l.map(x=>x[0]),winners:top.map(x=>x[0])});$('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');G=null;N.show('over');N.fanfare()}
const leave=()=>{stop();if(rec)rec.drop();G=null;N.renderSetup();N.show('setup')};
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=leave;$('rEnd').onclick=()=>{if(G)over()};
$('back').onclick=()=>{if(N.VIEW==='setup')KK.home();else leave()};
addEventListener('pagehide',()=>{stop();if(rec)rec.drop()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&rec)rec.stop()});
$('hm').innerHTML=KK_ART('rev','','art hm');$('oArt').innerHTML=KK_ART('cup');N.renderSetup();N.show('setup');
})();
