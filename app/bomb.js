(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CN=window.QC_CATS,LANGS=['tr','de','en'];
const CATS=['animal','food','object','place','job','sport','film','feeling','party','pop','winter'];
const LET={tr:'ABCDEGHKLMNOPRSTY',de:'ABDEFGHKLMNPRSTW',en:'ABCDEFGHLMNPRSTW'};
const SYL={tr:['ar','an','ler','lar','ka','ma','ta','ye','bi','ol','çi','ak'],de:['an','er','en','ei','sch','ch','ung','ter','st','el','au','ie'],en:['an','er','in','on','st','ing','ar','ou','ea','or','ch','ll']};
const T={
tr:{title:'Bomba',tag:'Kelimeni söyle, telefonu çabuk ver – patlamadan önce!',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',setT:'AYARLAR',livesT:'Can sayısı',fuseT:'Fitil',f_s:'Kısa',f_n:'Normal',f_l:'Uzun',taskT:'GÖREVLER',ty_cat:'Kategoriler',ty_catS:'Örn. „Bir hayvan söyle“',ty_start:'Baş harf',ty_startS:'Örn. „K ile başlayan kelime“',ty_sit:'Durumlar',ty_sitS:'Örn. „Kırmızı bir şey“',ty_syl:'Hece',ty_sylS:'Örn. „İçinde ‘ar’ olan kelime“',howT:'Nasıl oynanır?',howB:'Görev ekranda çıkar. Telefonu tutan uygun bir kelime söyler ve „Ver“e basıp yanındakine verir. Bomba gizli bir sürede patlar – o an telefonu tutan bir can kaybeder. Son kalan kazanır.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',errT:'En az bir görev türü seç.',dup:'zaten var.',
round:'Tur {r}',task:'Görev',light:'Fitili ateşle',starts:'{n} başlıyor',holds:'Bomba şurada:',pass:'VER →',nextR:'Sonraki tur',lostL:'{n} bir can kaybetti',out:'{n} elendi!',winE:'Kazanan',winB:'Bombadan son kurtulan.',settings:'Ayarlar',again:'Tekrar oyna',
pCat:'Bir şey söyle: {c}',pStart:'{l} ile başlayan bir kelime',pSyl:'İçinde „{s}“ olan bir kelime'},
de:{title:'Bombe',tag:'Wort sagen, Handy weitergeben – bevor’s knallt!',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',setT:'EINSTELLUNGEN',livesT:'Leben',fuseT:'Zündschnur',f_s:'Kurz',f_n:'Normal',f_l:'Lang',taskT:'AUFGABEN',ty_cat:'Kategorien',ty_catS:'Z. B. „Nenne ein Tier“',ty_start:'Anfangsbuchstabe',ty_startS:'Z. B. „Wort mit K am Anfang“',ty_sit:'Situationen',ty_sitS:'Z. B. „Etwas Rotes“',ty_syl:'Silbe',ty_sylS:'Z. B. „Wort mit ‚sch‘ darin“',howT:'So geht’s',howB:'Die Aufgabe steht oben. Wer das Handy hat, sagt ein passendes Wort, tippt auf „Weiter“ und gibt es dem Nächsten. Die Bombe explodiert zu einer geheimen Zeit – wer sie dann hält, verliert ein Leben. Wer übrig bleibt, gewinnt.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',errT:'Wähle mindestens eine Aufgabenart.',dup:'gibt es schon.',
round:'Runde {r}',task:'Aufgabe',light:'Zündschnur anzünden',starts:'{n} fängt an',holds:'Die Bombe hat:',pass:'WEITER →',nextR:'Nächste Runde',lostL:'{n} verliert ein Leben',out:'{n} ist raus!',winE:'Gewinner',winB:'Als Letzte(r) nicht in die Luft geflogen.',settings:'Einstellungen',again:'Nochmal',
pCat:'Nenne etwas aus: {c}',pStart:'Ein Wort mit {l} am Anfang',pSyl:'Ein Wort mit „{s}“ darin'},
en:{title:'Bomb',tag:'Say a word, pass the phone – before it blows!',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',setT:'SETTINGS',livesT:'Lives',fuseT:'Fuse',f_s:'Short',f_n:'Normal',f_l:'Long',taskT:'TASKS',ty_cat:'Categories',ty_catS:'E.g. “Name an animal”',ty_start:'First letter',ty_startS:'E.g. “A word starting with K”',ty_sit:'Situations',ty_sitS:'E.g. “Something red”',ty_syl:'Syllable',ty_sylS:'E.g. “A word containing ‘ing’”',howT:'How to play',howB:'The task is at the top. Whoever holds the phone says a fitting word, taps “Pass” and hands it on. The bomb goes off at a secret time – whoever holds it loses a life. Last one standing wins.',start:'Start game',errP:'Add at least 2 players.',errT:'Choose at least one task type.',dup:'already exists.',
round:'Round {r}',task:'Task',light:'Light the fuse',starts:'{n} starts',holds:'The bomb is with:',pass:'PASS →',nextR:'Next round',lostL:'{n} loses a life',out:'{n} is out!',winE:'Winner',winB:'Last one not blown up.',settings:'Settings',again:'Play again',
pCat:'Name something: {c}',pStart:'A word starting with {l}',pSyl:'A word containing “{s}”'}};
const SIT={"tr": ["Kırmızı bir şey", "Banyoda bulunan bir şey", "Bir ülke", "Bir şehir", "Uçabilen bir şey", "Bir içecek", "Buzdolabında olan bir şey", "Bir müzik aleti", "Bir vücut parçası", "Kışın lazım olan bir şey", "Bir renk", "Tekerlekli bir şey", "Eriyen bir şey", "Bir futbol takımı", "Bir uygulama", "Bir kıyafet", "Ses çıkaran bir şey", "Hediye edilebilecek bir şey", "Dört ayaklı bir hayvan", "Yuvarlak bir şey", "Bir hobi", "Okulda olan bir şey", "Mutfakta olan bir şey", "Tatlı bir şey"], "de": ["Etwas Rotes", "Etwas aus dem Badezimmer", "Ein Land", "Eine Stadt", "Etwas, das fliegen kann", "Ein Getränk", "Etwas im Kühlschrank", "Ein Musikinstrument", "Ein Körperteil", "Etwas, das man im Winter braucht", "Eine Farbe", "Etwas mit Rädern", "Etwas, das schmilzt", "Ein Fußballverein", "Eine App", "Ein Kleidungsstück", "Etwas, das Lärm macht", "Etwas, das man verschenken kann", "Ein Tier mit vier Beinen", "Etwas Rundes", "Ein Hobby", "Etwas aus der Schule", "Etwas aus der Küche", "Etwas Süßes"], "en": ["Something red", "Something in the bathroom", "A country", "A city", "Something that can fly", "A drink", "Something in the fridge", "A musical instrument", "A body part", "Something you need in winter", "A colour", "Something with wheels", "Something that melts", "A football club", "An app", "A piece of clothing", "Something that makes noise", "Something you can give as a gift", "An animal with four legs", "Something round", "A hobby", "Something from school", "Something from the kitchen", "Something sweet"]};
const FUSE={s:[10,22],n:[18,40],l:[30,65]};
const DEF={players:[],lives:3,fuse:'n',ty:{cat:true,start:true,syl:true,sit:true}};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('kk_bomb')||'{}'))}catch(e){S=JSON.parse(JSON.stringify(DEF))}
S.ty=Object.assign({cat:true,start:true,syl:true,sit:true},S.ty||{});
{const sp=KK.players();if(sp)S.players=sp.slice(0,12);}
if(!S.players.length){try{const q=JSON.parse(localStorage.getItem('kk_imp')||'{}');if(Array.isArray(q.players)&&q.players.length)S.players=q.players.slice(0,12);else{const p=JSON.parse(localStorage.getItem('qc_v6')||'{}');if(Array.isArray(p.players))S.players=p.players.map(x=>x.n).slice(0,12)}}catch(e){}}
let L='de';try{const k=localStorage.getItem('kk_lang');if(T[k])L=k;else{const n=(navigator.language||'de').slice(0,2);L=T[n]?n:'en'}}catch(e){}
const save=()=>{try{localStorage.setItem('kk_bomb',JSON.stringify(S))}catch(e){}KK.setPlayers(S.players)};
const t=(k,o)=>{let s=T[L][k]??k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const HEART=on=>`<svg viewBox="0 0 24 24" fill="${on?'#ff2d55':'rgba(255,255,255,.2)'}"><path d="M12 21s-7.5-4.6-9.6-9.2C1 8.5 3 5 6.5 5c2 0 3.6 1.1 5.5 3 1.9-1.9 3.5-3 5.5-3C21 5 23 8.5 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg>`;
let G=null,VIEW='setup',raf=null,tickT=null;

function show(id){VIEW=id;['setup','ready','tick','boom','win'].forEach(x=>$(x).classList.toggle('hide',x!==id));window.scrollTo(0,0)}
function applyLang(){document.documentElement.lang=L;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ia)));document.querySelectorAll('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip))}
function renderSetup(){
  applyLang();
  document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(S[g.dataset.k])===b.dataset.v)));
  document.querySelectorAll('input[data-ty]').forEach(i=>i.checked=!!S.ty[i.dataset.ty]);
  $('pList').innerHTML=S.players.map((n,i)=>`<span class="chip">${esc(n)}<button class="x" data-del="${i}" aria-label="×">×</button></span>`).join('');
  save();
}
if(document.querySelector('.lang'))document.querySelector('.lang').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b)return;L=b.dataset.lang;try{localStorage.setItem('kk_lang',L)}catch(e){}if(G&&G.pr)G.prompt=promptText(G.pr);renderSetup();rerender()};
$('addF').onsubmit=e=>{e.preventDefault();let msg='';$('pName').value.split(',').map(x=>x.trim().slice(0,20)).filter(Boolean).forEach(v=>{if(S.players.some(n=>n.toLowerCase()===v.toLowerCase()))msg=`"${v}" ${t('dup')}`;else if(S.players.length<12)S.players.push(v)});$('pName').value='';$('err').textContent=msg;renderSetup();$('pName').focus()};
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
  if(ty==='cat')return{ty,v:pick(CATS)};if(ty==='sit')return{ty,v:Math.floor(Math.random()*SIT.de.length)};if(ty==='start')return{ty,v:pick(LET[L].split(''))};return{ty,v:pick(SYL[L])}}
function promptText(p){if(p.ty==='sit')return SIT[L][p.v];return p.ty==='cat'?t('pCat',{c:CN[p.v][LANGS.indexOf(L)]}):p.ty==='start'?t('pStart',{l:p.v}):t('pSyl',{s:p.v})}

/* game */
const alive=()=>G.ps.filter(p=>p.l>0);
function nextAlive(i){const n=G.ps.length;for(let k=1;k<=n;k++){const j=(i+k)%n;if(G.ps[j].l>0)return j}return i}
function livesHTML(){return G.ps.map((p,i)=>`<span class="${p.l<=0?'out':''}${i===G.h&&VIEW!=='boom'?' now':''}">${esc(p.n)}<span class="hearts">${Array.from({length:S.lives},(_,k)=>HEART(k<p.l)).join('')}</span></span>`).join('')}
function start(){
  if(S.players.length<2){$('err').textContent=t('errP');show('setup');return}
  if(!Object.values(S.ty).some(Boolean)){$('err').textContent=t('errT');show('setup');return}
  $('err').textContent='';
  G={ps:S.players.map(n=>({n,l:S.lives})),h:Math.floor(Math.random()*S.players.length),r:1};
  readyRound();
}
function readyRound(){G.pr=newPrompt();G.prompt=promptText(G.pr);paintReady();show('ready')}
function paintReady(){$('rRound').textContent=t('round',{r:G.r});$('rPrompt').textContent=G.prompt;$('rWho').textContent=t('starts',{n:G.ps[G.h].n});$('rLives').innerHTML=livesHTML()}
$('light').onclick=()=>{
  const[a,b]=FUSE[S.fuse];G.total=(a+Math.random()*(b-a))*1000;G.left=G.total;G.last=performance.now();G.running=true;G.nextTick=0;
  paintTick();show('tick');buzz(30);tone(1400,.05,.06);loop();
};
function paintTick(){$('tPrompt').textContent=G.prompt;$('tWho').textContent=G.ps[G.h].n}
function loop(){cancelAnimationFrame(raf);const step=now=>{if(!G||!G.running)return;const dt=now-G.last;G.last=now;G.left-=dt;
    const frac=Math.max(0,G.left/G.total),period=150+frac*650;$('bombx').style.setProperty('--spd',(period*1.6/1000).toFixed(2)+'s');
    G.nextTick-=dt;if(G.nextTick<=0){tone(frac<.25?1500:1100,.035,.05);if(frac<.25)buzz(8);G.nextTick=period}
    if(G.left<=0)return explode();raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
function pass(){if(!G||!G.running)return;G.h=nextAlive(G.h);paintTick();buzz(15);tone(700,.06,.05,'triangle');
  const w=$('tWho');w.style.transition='none';w.style.transform='translateX(30px)';w.style.opacity='0';requestAnimationFrame(()=>requestAnimationFrame(()=>{w.style.transition='transform .25s,opacity .25s';w.style.transform='';w.style.opacity='1'}))}
$('pass').onclick=pass;$('bombx').onclick=pass;
function explode(){G.running=false;cancelAnimationFrame(raf);boomSnd();buzz([200,80,300]);
  const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');
  const p=G.ps[G.h];p.l--;G.loser=G.h;
  $('lost').textContent=p.l<=0?t('out',{n:p.n}):t('lostL',{n:p.n});$('lost').style.color=p.l<=0?'#ff2d55':'#fff';
  show('boom');$('bLives').innerHTML=livesHTML();const bx=$('boom');bx.classList.remove('shake');void bx.offsetWidth;bx.classList.add('shake');
  if(alive().length<=1)$('nextR').textContent=t('winE')+' →';else $('nextR').textContent=t('nextR');
}
$('nextR').onclick=()=>{if(alive().length<=1)return winner();G.r++;if(G.ps[G.loser].l<=0)G.h=nextAlive(G.loser);else G.h=G.loser;readyRound()};
function winner(){const w=alive()[0];KK.record('bomb',{players:G.ps.map(p=>p.n),winners:w?[w.n]:[]});$('wWho').textContent=w?w.n:'';show('win');[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.25,.08,'sine'),i*130));buzz([60,40,60])}
$('again').onclick=start;$('go').onclick=start;
$('toSetup').onclick=()=>{renderSetup();show('setup')};
$('back').onclick=()=>{if(G){G.running=false;cancelAnimationFrame(raf)}if(VIEW==='setup')location.href='index.html';else{renderSetup();show('setup')}};
document.addEventListener('visibilitychange',()=>{if(!G||VIEW!=='tick')return;if(document.hidden){G.running=false;cancelAnimationFrame(raf)}else{G.running=true;G.last=performance.now();loop()}});
function rerender(){if(!G)return;if(VIEW==='ready')paintReady();else if(VIEW==='tick')paintTick();else if(VIEW==='boom')$('bLives').innerHTML=livesHTML()}
$('hm').innerHTML=KK_ART('bomb','','art hm');$('rArt').innerHTML=KK_ART('bomb');$('bombx').innerHTML=KK_ART('bomb');$('burst').innerHTML=KK_ART('boom');$('wArt').innerHTML=KK_ART('cup');
renderSetup();show('setup');
})();
