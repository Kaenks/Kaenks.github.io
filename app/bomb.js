(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CN=window.QC_CATS,LANGS=['tr','de','en'];
const CATS=['animal','food','object','place','job','sport','film','feeling','party','pop','winter'];
const LET={tr:'ABCDEGHKLMNOPRSTY',de:'ABDEFGHKLMNPRSTW',en:'ABCDEFGHLMNPRSTW'};
const SYL={tr:['ar','an','ler','lar','ka','ma','ta','ye','bi','ol','çi','ak'],de:['an','er','en','ei','sch','ch','ung','ter','st','el','au','ie'],en:['an','er','in','on','st','ing','ar','ou','ea','or','ch','ll']};
const T={
tr:{title:'Bomba',tag:'Kelimeni söyle, telefonu çabuk ver – patlamadan önce!',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',setT:'AYARLAR',livesT:'Can sayısı',fuseT:'Fitil',f_s:'Kısa',f_n:'Normal',f_l:'Uzun',taskT:'GÖREVLER',ty_cat:'Kategoriler',ty_catS:'Örn. „Bir hayvan söyle“',ty_start:'Baş harf',ty_startS:'Örn. „K ile başlayan kelime“',ty_sit:'Durumlar',ty_sitS:'Örn. „Kırmızı bir şey“',ty_syl:'Hece',ty_sylS:'Örn. „İçinde ‘ar’ olan kelime“',howT:'Nasıl oynanır?',howB:'Görev ekranda çıkar. Telefonu tutan uygun bir kelime söyler ve „Ver“e basıp yanındakine verir. Bomba gizli bir sürede patlar – o an telefonu tutan bir can kaybeder. Son kalan kazanır.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',errT:'En az bir görev türü seç.',dup:'zaten var.',
round:'Tur {r}',task:'Görev',light:'Fitili yakmak için kaydır',firstT:'Başlayan',lostS:'Bomba elinde patladı.',starts:'{n}',holds:'Bomba şurada:',pass:'Ver',nextR:'Sonraki tur',lostL:'{n} bir can kaybetti',out:'{n} elendi!',winE:'Kazanan',winB:'Bombadan son kurtulan.',settings:'Ayarlar',again:'Tekrar oyna',
pCat:'Bir şey söyle: {c}',pStart:'{l} ile başlayan bir kelime',pSyl:'İçinde „{s}“ olan bir kelime'},
de:{title:'Bombe',tag:'Wort sagen, Handy weitergeben – bevor’s knallt!',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',setT:'EINSTELLUNGEN',livesT:'Leben',fuseT:'Zündschnur',f_s:'Kurz',f_n:'Normal',f_l:'Lang',taskT:'AUFGABEN',ty_cat:'Kategorien',ty_catS:'Z. B. „Nenne ein Tier“',ty_start:'Anfangsbuchstabe',ty_startS:'Z. B. „Wort mit K am Anfang“',ty_sit:'Situationen',ty_sitS:'Z. B. „Etwas Rotes“',ty_syl:'Silbe',ty_sylS:'Z. B. „Wort mit ‚sch‘ darin“',howT:'So geht’s',howB:'Die Aufgabe steht oben. Wer das Handy hat, sagt ein passendes Wort, tippt auf „Weiter“ und gibt es dem Nächsten. Die Bombe explodiert zu einer geheimen Zeit – wer sie dann hält, verliert ein Leben. Wer übrig bleibt, gewinnt.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',errT:'Wähle mindestens eine Aufgabenart.',dup:'gibt es schon.',
round:'Runde {r}',task:'Aufgabe',light:'Zum Zünden schieben',firstT:'Es fängt an',lostS:'Die Bombe ist in der Hand explodiert.',starts:'{n}',holds:'Die Bombe hat:',pass:'Weiter',nextR:'Nächste Runde',lostL:'{n} verliert ein Leben',out:'{n} ist raus!',winE:'Gewinner',winB:'Als Letzte(r) nicht in die Luft geflogen.',settings:'Einstellungen',again:'Nochmal',
pCat:'Nenne etwas aus: {c}',pStart:'Ein Wort mit {l} am Anfang',pSyl:'Ein Wort mit „{s}“ darin'},
en:{title:'Bomb',tag:'Say a word, pass the phone – before it blows!',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',setT:'SETTINGS',livesT:'Lives',fuseT:'Fuse',f_s:'Short',f_n:'Normal',f_l:'Long',taskT:'TASKS',ty_cat:'Categories',ty_catS:'E.g. “Name an animal”',ty_start:'First letter',ty_startS:'E.g. “A word starting with K”',ty_sit:'Situations',ty_sitS:'E.g. “Something red”',ty_syl:'Syllable',ty_sylS:'E.g. “A word containing ‘ing’”',howT:'How to play',howB:'The task is at the top. Whoever holds the phone says a fitting word, taps “Pass” and hands it on. The bomb goes off at a secret time – whoever holds it loses a life. Last one standing wins.',start:'Start game',errP:'Add at least 2 players.',errT:'Choose at least one task type.',dup:'already exists.',
round:'Round {r}',task:'Task',light:'Slide to light the fuse',firstT:'Starting',lostS:'The bomb went off in their hands.',starts:'{n}',holds:'The bomb is with:',pass:'Pass',nextR:'Next round',lostL:'{n} loses a life',out:'{n} is out!',winE:'Winner',winB:'Last one not blown up.',settings:'Settings',again:'Play again',
pCat:'Name something: {c}',pStart:'A word starting with {l}',pSyl:'A word containing “{s}”'}};
const SIT={"tr": ["Kırmızı bir şey", "Banyoda bulunan bir şey", "Bir ülke", "Bir şehir", "Uçabilen bir şey", "Bir içecek", "Buzdolabında olan bir şey", "Bir müzik aleti", "Bir vücut parçası", "Kışın lazım olan bir şey", "Bir renk", "Tekerlekli bir şey", "Eriyen bir şey", "Bir futbol takımı", "Bir uygulama", "Bir kıyafet", "Ses çıkaran bir şey", "Hediye edilebilecek bir şey", "Dört ayaklı bir hayvan", "Yuvarlak bir şey", "Bir hobi", "Okulda olan bir şey", "Mutfakta olan bir şey", "Tatlı bir şey"], "de": ["Etwas Rotes", "Etwas aus dem Badezimmer", "Ein Land", "Eine Stadt", "Etwas, das fliegen kann", "Ein Getränk", "Etwas im Kühlschrank", "Ein Musikinstrument", "Ein Körperteil", "Etwas, das man im Winter braucht", "Eine Farbe", "Etwas mit Rädern", "Etwas, das schmilzt", "Ein Fußballverein", "Eine App", "Ein Kleidungsstück", "Etwas, das Lärm macht", "Etwas, das man verschenken kann", "Ein Tier mit vier Beinen", "Etwas Rundes", "Ein Hobby", "Etwas aus der Schule", "Etwas aus der Küche", "Etwas Süßes"], "en": ["Something red", "Something in the bathroom", "A country", "A city", "Something that can fly", "A drink", "Something in the fridge", "A musical instrument", "A body part", "Something you need in winter", "A colour", "Something with wheels", "Something that melts", "A football club", "An app", "A piece of clothing", "Something that makes noise", "Something you can give as a gift", "An animal with four legs", "Something round", "A hobby", "Something from school", "Something from the kitchen", "Something sweet"]};
const FUSE={s:[10,22],n:[18,40],l:[30,65]};
const DEF={players:[],lives:3,fuse:'n',ty:{cat:true,start:true,syl:true,sit:true}};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_bomb')||'{}'))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
S.ty=Object.assign({cat:true,start:true,syl:true,sit:true},S.ty||{});
{const sp=KK.players();if(sp)S.players=sp.slice(0,16);}
if(!S.players.length){try{const q=JSON.parse(localStorage.getItem('kk_imp')||'{}');if(Array.isArray(q.players)&&q.players.length)S.players=q.players.slice(0,16);else{const p=JSON.parse(localStorage.getItem('qc_v6')||'{}');if(Array.isArray(p.players))S.players=p.players.map(x=>x.n).slice(0,16)}}catch(e){}}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_bomb',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const HEART=on=>`<svg viewBox="0 0 24 24" fill="${on?'#ff375f':'rgba(235,235,245,.22)'}"><path d="M12 21s-7.5-4.6-9.6-9.2C1 8.5 3 5 6.5 5c2 0 3.6 1.1 5.5 3 1.9-1.9 3.5-3 5.5-3C21 5 23 8.5 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg>`;
let G=null,VIEW='setup',raf=null,tickT=null;

function show(id){VIEW=id;['setup','ready','tick','boom','win'].forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)}
function applyLang(){document.documentElement.lang=L;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip))}
window.__KKSetup=a=>{S.players=a.slice();renderSetup()};
function renderSetup(){
  applyLang();
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)));
  document.querySelectorAll('input[data-ty]').forEach(i=>i.checked=!!S.ty[i.dataset.ty]);
  $('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');
  save();
}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;L=b.dataset.lang;try{localStorage.setItem('kk_lang',L)}catch(e){}if(G&&G.pr)G.prompt=promptText(G.pr);renderSetup();rerender()};
$('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${t('dup')}`;else if(S.players.length<16)S.players.push(v)});$('pName').value='';$('err').textContent=msg;renderSetup();$('pName').focus()};
$('pList').onclick=e=>{const b=e.target.closest('[data-del]');if(b){S.players.splice(+b.dataset.del,1);renderSetup()}};
document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;renderSetup()});
document.querySelectorAll('input[data-ty]').forEach(i=>i.onchange=()=>{S.ty[i.dataset.ty]=i.checked;save()});

/* sound */
let ac=null;
function actx(){if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}
function tone(f,d,v,type){if(!KK.snd())return;try{const a=actx(),o=a.createOscillator(),g=a.createGain(),t0=a.currentTime;o.type=type||'square';o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(v||.05,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function boomSnd(){if(!KK.snd())return;try{const a=actx(),len=a.sampleRate*1.2,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(1800,a.currentTime);f.frequency.exponentialRampToValueAtTime(120,a.currentTime+1);g.gain.value=.9;s.connect(f);f.connect(g);g.connect(a.destination);s.start();
  const o=a.createOscillator(),og=a.createGain();o.frequency.setValueAtTime(110,a.currentTime);o.frequency.exponentialRampToValueAtTime(30,a.currentTime+.8);og.gain.setValueAtTime(.7,a.currentTime);og.gain.exponentialRampToValueAtTime(.001,a.currentTime+.9);o.connect(og);og.connect(a.destination);o.start();o.stop(a.currentTime+1)}catch(e){}}
function buzz(p){if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}

/* prompts */
function newPrompt(){const types=Object.keys(S.ty).filter(k=>S.ty[k]);const ty=pick(types);
  if(ty==='cat')return{ty,v:KK.fresh('kk_bomb_c',CATS)};if(ty==='sit')return{ty,v:KK.fresh('kk_bomb_s',[...SIT.de.keys()])};if(ty==='start')return{ty,v:KK.fresh('kk_bomb_l_'+L,LET[L].split(''))};return{ty,v:KK.fresh('kk_bomb_y_'+L,SYL[L])}}
function promptText(p){if(p.ty==='sit')return SIT[L][p.v];return p.ty==='cat'?t('pCat',{c:CN[p.v][LANGS.indexOf(L)]}):p.ty==='start'?t('pStart',{l:p.v}):t('pSyl',{s:p.v})}

/* bomb art: glossy sphere + curling fuse that burns without showing the time */
const FUSE_D='M206 92C224 70 252 84 258 60S232 28 250 10S286 -8 276 -26';
function bombSVG(id){return `<svg viewBox="0 -40 300 340" aria-hidden="true"><defs>
<radialGradient id="${id}b" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#7a7590"/><stop offset=".32" stop-color="#2c2a36"/><stop offset=".85" stop-color="#0b0a10"/><stop offset="1" stop-color="#050408"/></radialGradient>
<radialGradient id="${id}r" cx=".75" cy=".2" r=".9"><stop offset="0" stop-color="#ff9f0a" stop-opacity=".55"/><stop offset=".5" stop-color="#ff9f0a" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5668"/><stop offset="1" stop-color="#1c1b22"/></linearGradient>
<radialGradient id="${id}k" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffd35c"/><stop offset=".65" stop-color="#ff7a00" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>
<filter id="${id}f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>
<ellipse cx="150" cy="292" rx="88" ry="10" fill="#000" opacity=".6" filter="url(#${id}f)"/>
<g class="bsph"><circle cx="150" cy="185" r="100" fill="url(#${id}b)"/>
<circle class="glowr" cx="150" cy="185" r="100" fill="url(#${id}r)" opacity="0"/>
<circle cx="150" cy="185" r="99.5" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1"/>
<ellipse cx="108" cy="132" rx="34" ry="18" fill="#fff" opacity=".22" transform="rotate(-38 108 132)"/>
<ellipse cx="100" cy="126" rx="12" ry="5" fill="#fff" opacity=".8" transform="rotate(-38 100 126)"/>
<g transform="rotate(38 200 98)"><rect x="176" y="80" width="48" height="34" rx="9" fill="url(#${id}c)"/><rect x="176" y="80" width="48" height="8" rx="4" fill="#7a7590" opacity=".7"/></g>
<path class="fz0" d="${FUSE_D}" fill="none" stroke="#2a2018" stroke-width="7" stroke-linecap="round"/>
<path class="fz1" d="${FUSE_D}" fill="none" stroke="#c9a36a" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="5 4"/>
<g class="spark" opacity="0"><circle r="30" fill="url(#${id}k)"/><circle r="6" fill="#fff"/></g></g></svg><div class="spk"></div>`}
function Bomb(el,id){el.innerHTML=bombSVG(id);const svg=el.querySelector('svg'),f0=el.querySelector('.fz0'),f1=el.querySelector('.fz1'),sp=el.querySelector('.spark'),gl=el.querySelector('.glowr'),pk=el.querySelector('.spk'),L=f0.getTotalLength();
  let rem=L,lit=false,t0=0,rf=null,pt=0;
  const set=r=>{rem=r;f0.setAttribute('stroke-dasharray',`${r.toFixed(1)} ${L+20}`);f1.setAttribute('stroke-dasharray',dash(r));f1.style.display=r<4?'none':'';
    const P=f0.getPointAtLength(r);sp.setAttribute('transform',`translate(${P.x.toFixed(1)} ${P.y.toFixed(1)})`)};
  const dash=r=>{let a=[],n=0;while(n+9<r){a.push(5,4);n+=9}a.push(Math.max(0,Math.min(5,r-n)).toFixed(1),L+20);return a.join(' ')};
  function emit(){const b=el.getBoundingClientRect(),P=f0.getPointAtLength(rem),m=svg.getScreenCTM();if(!m)return;const x=P.x*m.a+m.e-b.left,y=P.y*m.d+m.f-b.top;
    pk.style.left=x+'px';pk.style.top=y+'px';for(let k=0;k<2;k++){const i=document.createElement('i'),a=Math.random()*Math.PI*2,d=14+Math.random()*30;i.style.setProperty('--x',Math.cos(a)*d+'px');i.style.setProperty('--y',(Math.sin(a)*d-8)+'px');pk.appendChild(i);setTimeout(()=>i.remove(),560)}}
  function frame(now){if(!lit)return;const e=(now-t0)/1000;
    /* asymptotic burn: always looks the same, says nothing about when it blows */
    set(L*(1-.88*(1-Math.exp(-e/22))));const fl=.75+Math.random()*.5;sp.setAttribute('opacity',fl.toFixed(2));sp.firstElementChild.setAttribute('r',(24+Math.random()*12).toFixed(1));gl.setAttribute('opacity',(.5+Math.random()*.4).toFixed(2));
    if(now-pt>45){pt=now;emit()}rf=requestAnimationFrame(frame)}
  set(L);
  return{light(){if(lit)return;lit=true;t0=performance.now();sp.setAttribute('opacity',1);rf=requestAnimationFrame(frame)},
    stop(){lit=false;cancelAnimationFrame(rf)},resume(){if(!lit){lit=true;t0=performance.now()-((-Math.log(1-(1-rem/L)/.88))*22000||0);rf=requestAnimationFrame(frame)}},
    reset(){this.stop();set(L);sp.setAttribute('opacity',0);gl.setAttribute('opacity',0)},
    hit(){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}}}
let RB=null,TB=null;

/* game */
const alive=()=>G.ps.filter(p=>p.l>0);
function nextAlive(i){const n=G.ps.length;for(let k=1;k<=n;k++){const j=(i+k)%n;if(G.ps[j].l>0)return j}return i}
function livesHTML(){return G.ps.map((p,i)=>`<span class="lg${p.l<=0?' out':''}${i===G.h&&VIEW!=='boom'?' now':''}"><b>${esc(p.n)}</b><span class="hearts">${Array.from({length:S.lives},(_,k)=>HEART(k<p.l)).join('')}</span></span>`).join('')}
function start(){
  if(S.players.length<2){$('err').textContent=t('errP');show('setup');return}
  if(!Object.values(S.ty).some(Boolean)){$('err').textContent=t('errT');show('setup');return}
  $('err').textContent='';
  G={ps:KK.ordered(S.players).map(n=>({n,l:S.lives})),h:0,r:1};
  readyRound();
}
function readyRound(){G.pr=newPrompt();G.prompt=promptText(G.pr);paintReady();show('ready')}
function paintReady(){$('rRound').textContent=t('round',{r:G.r})+' · '+t('task');$('rPrompt').textContent=G.prompt;$('rWho').textContent=G.ps[G.h].n;$('rLives').innerHTML=livesHTML();
  if(!RB)RB=Bomb($('rBomb'),'rb');RB.reset();resetSlide()}
function fizz(){if(!KK.snd())return;try{const a=actx(),len=a.sampleRate*.5,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,1.5);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;f.type='highpass';f.frequency.value=2500;g.gain.value=.25;s.connect(f);f.connect(g);g.connect(a.destination);s.start()}catch(e){}}
function ignite(){if(!G||G.running)return;
  const[a,b]=FUSE[S.fuse];G.total=(a+Math.random()*(b-a))*1000;G.left=G.total;G.last=performance.now();G.nextTick=0;
  RB.light();fizz();buzz(40);$('slide').classList.add('done');
  setTimeout(()=>{if(!G)return;RB.stop();G.running=true;G.last=performance.now();paintTick();if(!TB)TB=Bomb($('bombx'),'tb');TB.reset();TB.light();show('tick');loop()},650)}
/* slide to ignite */
let sx=null,sMax=0,sCur=0;
function resetSlide(){const sl=$('slide');sl.classList.remove('done');sl.classList.add('back');sCur=0;$('sThumb').style.transform='';$('sFill').style.width='68px';setTimeout(()=>sl.classList.remove('back'),460)}
$('sThumb').addEventListener('pointerdown',e=>{if($('slide').classList.contains('done'))return;sx=e.clientX-sCur;sMax=$('slide').clientWidth-68;$('sThumb').setPointerCapture(e.pointerId);$('slide').classList.remove('back');actx()});
$('sThumb').addEventListener('pointermove',e=>{if(sx==null)return;sCur=Math.max(0,Math.min(sMax,e.clientX-sx));$('sThumb').style.transform=`translateX(${sCur}px)`;$('sFill').style.width=(68+sCur)+'px';$('slide').querySelector('.lbl').style.opacity=1-sCur/sMax*1.4});
const sEnd=()=>{if(sx==null)return;sx=null;$('slide').querySelector('.lbl').style.opacity='';if(sCur>=sMax*.9){sCur=sMax;$('sThumb').style.transform=`translateX(${sMax}px)`;ignite()}else resetSlide()};
$('sThumb').addEventListener('pointerup',sEnd);$('sThumb').addEventListener('pointercancel',sEnd);
$('rBomb').onclick=()=>{RB&&RB.hit()};
function paintTick(){$('tPrompt').textContent=G.prompt;$('tWho').textContent=G.ps[G.h].n}
function loop(){cancelAnimationFrame(raf);const step=now=>{if(!G||!G.running)return;const dt=now-G.last;G.last=now;G.left-=dt;
    /* steady tick with a little random jitter – never speeds up, so nobody can tell when it blows */
    G.nextTick-=dt;if(G.nextTick<=0){tone(1150+Math.random()*120,.035,.05);G.nextTick=430+Math.random()*140}
    if(G.left<=0)return explode();raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
function pass(){if(!G||!G.running)return;G.h=nextAlive(G.h);paintTick();buzz(15);tone(700,.06,.05,'triangle');TB&&TB.hit();
  const w=$('tWho');w.style.transition='none';w.style.transform='translateX(30px)';w.style.opacity='0';requestAnimationFrame(()=>requestAnimationFrame(()=>{w.style.transition='transform .25s,opacity .25s';w.style.transform='';w.style.opacity='1'}))}
$('pass').onclick=pass;$('bombx').onclick=pass;
function explode(){G.running=false;cancelAnimationFrame(raf);TB&&TB.stop();boomSnd();buzz([200,80,300]);
  const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');
  const p=G.ps[G.h];p.l--;G.loser=G.h;
  $('lost').textContent=p.l<=0?t('out',{n:p.n}):t('lostL',{n:p.n});$('lost').style.color=p.l<=0?'#ff453a':'#fff';$('lostS').textContent=t('lostS');
  show('boom');$('bLives').innerHTML=livesHTML();const bx=$('boom');bx.classList.remove('shake');void bx.offsetWidth;bx.classList.add('shake');
  if(alive().length<=1)$('nextR').textContent=t('winE');else $('nextR').textContent=t('nextR');
}
$('nextR').onclick=()=>{if(alive().length<=1)return winner();G.r++;if(G.ps[G.loser].l<=0)G.h=nextAlive(G.loser);else G.h=G.loser;readyRound()};
function winner(){const w=alive()[0];KK.record('bomb',{players:G.ps.map(p=>p.n),winners:w?[w.n]:[]});$('wWho').textContent=w?w.n:'';show('win');[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.25,.08,'sine'),i*130));buzz([60,40,60])}
$('again').onclick=start;$('go').onclick=start;
$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{if(G){G.running=false;cancelAnimationFrame(raf);TB&&TB.stop()}if(VIEW==='setup')location.href='index.html';else{renderSetup();show('setup')}};
document.addEventListener('visibilitychange',()=>{if(!G||VIEW!=='tick')return;if(document.hidden){G.running=false;cancelAnimationFrame(raf);TB&&TB.stop()}else{G.running=true;G.last=performance.now();TB&&TB.resume();loop()}});
function rerender(){if(!G)return;if(VIEW==='ready')paintReady();else if(VIEW==='tick')paintTick();else if(VIEW==='boom')$('bLives').innerHTML=livesHTML()}
$('hm').innerHTML=KK_ART('bomb','','art hm');$('burst').innerHTML=KK_ART('boom');$('wArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code){applyLang();online()}else{renderSetup();show('setup')}

/* ================= online: the bomb jumps from phone to phone ================= */
function online(){
  const OT={de:{you:'Du hast die Bombe!',lightW:'{n} zündet die Bombe …',has:'{n} hat die Bombe',passTo:'Weiter an {n}'},
    tr:{you:'Bomba sende!',lightW:'{n} fitili yakıyor …',has:'Bomba {n}’de',passTo:'{n}’e ver'},
    en:{you:'You have the bomb!',lightW:'{n} is lighting the fuse …',has:'{n} has the bomb',passTo:'Pass to {n}'}};
  const o=(k,x)=>{let v=(OT[L]||OT.de)[k]||k;if(x)for(const y in x)v=v.split('{'+y+'}').join(x[y]);return v};
  const C=KO.code;let room=null,st=null,lastSeq=null,recK=null,boomK=null,litK=null,tk=null,nt=0;
  const nm=id=>KO.name(room,id),on=id=>KO.online(room,id),host=()=>KO.isHost(room);
  $('go').classList.add('hide');/* shown once the lobby state has loaded */
  const wS=KO.mk('div','kowait',$('go')),wR=KO.mk('div','kowait',$('slide')),wB=KO.mk('div','kowait',$('nextR')),wW=KO.mk('div','kowait',document.querySelector('#win .wrow'));
  $('toSetup').removeAttribute('data-i');
  const act=fn=>KO.act(C,x=>{if(!x||x.g!=='bomb')return;return fn(x)});
  const lobby=KO.boot('bomb',r=>{room=r;sync()});$('back').onclick=lobby;
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!host())return;const v=b.dataset.v;S[g.dataset.k]=isNaN(+v)?v:+v;save();KO.setMeta(C,{cfg:{lives:S.lives,fuse:S.fuse,ty:S.ty}});renderSetup();paintSetup()});
  document.querySelectorAll('input[data-ty]').forEach(i=>i.onchange=()=>{if(!host()){i.checked=!!S.ty[i.dataset.ty];return}S.ty[i.dataset.ty]=i.checked;save();KO.setMeta(C,{cfg:{lives:S.lives,fuse:S.fuse,ty:S.ty}})});
  const ids=x=>x.order.filter(id=>room.players[id]);
  const aliveIds=x=>ids(x).filter(id=>(x.lv[id]||0)>0);
  const nextOf=(x,id)=>{const a=ids(x);let i=a.indexOf(id);for(let k=0;k<a.length;k++){i=(i+1)%a.length;if((x.lv[a[i]]||0)>0&&on(a[i]))return a[i]}for(let k=0;k<a.length;k++){i=(i+1)%a.length;if((x.lv[a[i]]||0)>0)return a[i]}return id};
  function newGame(){const ps=KO.players(room).filter(p=>p.on).map(p=>p.id);if(ps.length<2){$('err').textContent=t('errP');return}if(!Object.values(S.ty).some(Boolean)){$('err').textContent=t('errT');return}$('err').textContent='';
    const x={g:'bomb',seq:1,order:KK.ordered(ps),lv:{},lives:S.lives,fuse:S.fuse,r:1,phase:'ready',pr:newPrompt()};ps.forEach(id=>x.lv[id]=S.lives);x.h=x.order[Math.floor(Math.random()*x.order.length)];KO.setSt(C,x)}
  $('go').onclick=()=>{if(host())newGame()};$('again').onclick=()=>{if(host())newGame()};
  $('toSetup').onclick=async()=>{if(!host()){lobby();return}await KO.setSt(C,null);await KO.setMeta(C,{status:'lobby'})};
  const mine=()=>st&&st.h===KO.uid;
  const ctrl=()=>st&&(mine()||(host()&&!on(st.h)));
  /* ignite: the holder slides; the explode time is fixed when it is lit */
  const igniteOn=()=>{if(!ctrl()){resetSlide();return}fizz();buzz(40);$('slide').classList.add('done');RB&&RB.light();
    act(x=>{if(x.phase!=='ready')return;const[a,b]=FUSE[x.fuse||'n'];x.litAt=KO.now()+650;x.boomAt=x.litAt+(a+Math.random()*(b-a))*1000;x.phase='tick';x.seq++;return x})};
  /* replace the offline ignite with the online one */
  const sl=$('sThumb');const nsl=sl.cloneNode(true);sl.replaceWith(nsl);let ox=null,oMax=0,oCur=0;
  nsl.addEventListener('pointerdown',e=>{if($('slide').classList.contains('done')||!ctrl())return;ox=e.clientX-oCur;oMax=$('slide').clientWidth-68;nsl.setPointerCapture(e.pointerId);$('slide').classList.remove('back');actx()});
  nsl.addEventListener('pointermove',e=>{if(ox==null)return;oCur=Math.max(0,Math.min(oMax,e.clientX-ox));nsl.style.transform=`translateX(${oCur}px)`;$('sFill').style.width=(68+oCur)+'px'});
  const oEnd=()=>{if(ox==null)return;ox=null;if(oCur>=oMax*.9){oCur=0;igniteOn()}else{oCur=0;nsl.style.transform='';$('sFill').style.width='68px'}};
  nsl.addEventListener('pointerup',oEnd);nsl.addEventListener('pointercancel',oEnd);
  const doPass=()=>{if(!st||st.phase!=='tick'||!mine()||KO.now()<st.litAt)return;buzz(15);tone(700,.06,.05,'triangle');TB&&TB.hit();
    act(x=>{if(x.phase!=='tick'||x.h!==KO.uid)return;if(KO.now()>=x.boomAt)return boom(x);x.h=nextOf(x,x.h);x.seq++;return x})};
  $('pass').onclick=doPass;$('bombx').onclick=doPass;
  function boom(x){x.lv[x.h]=Math.max(0,(x.lv[x.h]||0)-1);x.loser=x.h;x.phase=aliveIds(x).length<=1?'boomEnd':'boom';x.seq++;return x}
  function checkBoom(){if(!st||st.phase!=='tick'||KO.now()<st.boomAt)return;if(boomK===st.boomAt)return;if(mine()||host()||!on(st.h)){boomK=st.boomAt;act(x=>{if(x.phase!=='tick'||KO.now()<x.boomAt)return;return boom(x)})}}
  $('nextR').onclick=()=>{if(!st)return;if(!(host()||st.loser===KO.uid))return;
    act(x=>{if(x.phase==='boomEnd'){x.phase='win';x.seq++;return x}if(x.phase!=='boom')return;x.r++;x.h=(x.lv[x.loser]||0)>0&&room.players[x.loser]?x.loser:nextOf(x,x.loser);x.pr=newPrompt();x.phase='ready';x.seq++;return x})};
  function lives(x,showNow){return ids(x).map(id=>`<span class="lg${(x.lv[id]||0)<=0?' out':''}${showNow&&id===x.h?' now':''}${on(id)?'':' koff'}"><b>${esc(nm(id))}</b><span class="hearts">${Array.from({length:x.lives},(_,k)=>HEART(k<(x.lv[id]||0))).join('')}</span></span>`).join('')}
  function paintSetup(){const h=host(),c=room.meta.cfg;KO.cfg1(room,{lives:S.lives,fuse:S.fuse,ty:S.ty});if(!h&&c){S.lives=+c.lives||S.lives;S.fuse=c.fuse||S.fuse;if(c.ty)S.ty=Object.assign({},S.ty,c.ty)}renderSetup();
    $('pList').innerHTML=KO.players(room).map(p=>`<span class="chip${p.on?'':' koff'}" style="padding-right:14px;min-height:36px">${esc(p.name)}</span>`).join('');
    document.querySelectorAll('#setup .seg button,#setup input[data-ty]').forEach(b=>b.disabled=!h);$('go').classList.toggle('hide',!h);wS.textContent=h?'':KO.t('wait',{n:nm(room.meta.host)});show('setup')}
  function paintReady(){$('rRound').textContent=t('round',{r:st.r})+' · '+t('task');$('rPrompt').textContent=promptText(st.pr);$('rWho').textContent=mine()?o('you'):nm(st.h);$('rLives').innerHTML=lives(st,true);
    if(!RB)RB=Bomb($('rBomb'),'rb');if(lastSeq!==st.seq){RB.reset();resetSlide()}$('slide').classList.toggle('hide',!ctrl());wR.textContent=ctrl()?'':o('lightW',{n:nm(st.h)});KO.turnPing(mine());show('ready')}
  function paintTick(){clearInterval(tk);if(KO.now()<st.litAt){show('ready');setTimeout(()=>{if(st&&st.phase==='tick')paintTick()},Math.max(50,st.litAt-KO.now()));return}
    $('tPrompt').textContent=promptText(st.pr);$('tWho').textContent=mine()?o('you'):nm(st.h);
    $('pass').classList.toggle('hide',!mine());const sp=$('pass').querySelector('span');if(sp)sp.textContent=mine()?o('passTo',{n:nm(nextOf(st,st.h))}):t('pass');
    if(!TB)TB=Bomb($('bombx'),'tb');if(litK!==st.litAt){litK=st.litAt;TB.reset();TB.light()}else TB.hit();
    if(lastSeq!==st.seq)KO.turnPing(mine());show('tick');
    tk=setInterval(()=>{if(!st||st.phase!=='tick'){clearInterval(tk);return}nt-=120;if(nt<=0){tone(1150+Math.random()*120,.035,.05);nt=430+Math.random()*140}checkBoom()},120)}
  function paintBoom(){clearInterval(tk);TB&&TB.stop();if(recK!=='b'+st.seq){recK='b'+st.seq;boomSnd();buzz([200,80,300]);const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');const bx=$('boom');bx.classList.remove('shake');void bx.offsetWidth;bx.classList.add('shake')}
    const l=st.lv[st.loser]||0,n=nm(st.loser);$('lost').textContent=l<=0?t('out',{n}):t('lostL',{n});$('lost').style.color=l<=0?'#ff453a':'#fff';$('lostS').textContent=t('lostS');$('bLives').innerHTML=lives(st,false);
    $('nextR').textContent=st.phase==='boomEnd'?t('winE'):t('nextR');const can=host()||st.loser===KO.uid;$('nextR').classList.toggle('hide',!can);wB.textContent=can?'':KO.t('wait',{n:nm(st.loser)});show('boom')}
  function paintWin(){const w=aliveIds(st)[0];if(recK!=='w'+st.seq){recK='w'+st.seq;KK.record('bomb',{players:ids(st).map(nm),winners:w?[nm(w)]:[]});[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.25,.08,'sine'),i*130));buzz([60,40,60])}
    $('wWho').textContent=w?nm(w):'';$('toSetup').textContent=KO.t('lobby');document.querySelector('#win .wrow').classList.toggle('hide',!host());wW.textContent=host()?'':KO.t('wait',{n:nm(room.meta.host)});show('win')}
  function render(){if(!st)return;if(st.phase==='ready')paintReady();else if(st.phase==='tick')paintTick();else if(st.phase==='boom'||st.phase==='boomEnd')paintBoom();else if(st.phase==='win')paintWin();lastSeq=st.seq}
  function sync(){st=room.st&&room.st.g==='bomb'?room.st:null;if(!st){clearInterval(tk);TB&&TB.stop();paintSetup();return}render()}
}
})();
