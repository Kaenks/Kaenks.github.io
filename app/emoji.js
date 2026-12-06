(()=>{
const T={
de:{catsT:'Kategorien',timeT:'Zeitlimit',tOff:'Aus',timeUp:'Zeit um! ⏰',c_s:'🎵 Songs',c_f:'🎬 Filme & Serien',c_w:'💡 Begriffe',k_s:'Welcher Song?',k_f:'Welcher Film / welche Serie?',k_w:'Welcher Begriff?',hintS:'Von {a}',hintF:'{a} · beginnt mit „{b}“',errC:'Wähle mindestens eine Kategorie.',title:'Emoji-Rätsel',tag:'Was steckt hinter den Emojis? Wer’s zuerst ruft, punktet.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',roundsT:'Anzahl Rätsel',
howT:'So geht’s',howB:'Ein paar Emojis erscheinen – zusammen ergeben sie einen bekannten Song, einen Film oder ein Wort, z. B. 👁️🐯 = Eye of the Tiger. Wer die Lösung zuerst ruft, tippt auf seinen Namen und bekommt einen Punkt.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
no:'RÄTSEL {n} / {r}',eT:'Was ist das?',shout:'Wer’s weiß, ruft laut!',showSol:'Lösung zeigen',hintB:'Tipp 💡',hint:'Beginnt mit „{a}“ · {n} Buchstaben',nobody:'Keiner wusste es',end:'Spiel beenden',who:'Wer hat’s zuerst gerufen?',
overE:'Spiel vorbei',won:'{n} spricht fließend Emoji!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{catsT:'Kategoriler',timeT:'Süre sınırı',tOff:'Kapalı',timeUp:'Süre doldu! ⏰',c_s:'🎵 Şarkılar',c_f:'🎬 Film ve diziler',c_w:'💡 Kavramlar',k_s:'Hangi şarkı?',k_f:'Hangi film / dizi?',k_w:'Hangi kavram?',hintS:'{a} şarkısı',hintF:'{a} · „{b}“ ile başlar',errC:'En az bir kategori seç.',title:'Emoji Bilmecesi',tag:'Emojilerin arkasında ne var? İlk bağıran kazanır.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',roundsT:'Bilmece sayısı',
howT:'Nasıl oynanır?',howB:'Birkaç emoji çıkar – birlikte ünlü bir şarkı, film ya da kelime oluştururlar, mesela 👁️🐯 = Eye of the Tiger. Cevabı ilk bağıran adına dokunur ve 1 puan alır.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
no:'BİLMECE {n} / {r}',eT:'Bu ne?',shout:'Bilen yüksek sesle söylesin!',showSol:'Cevabı göster',hintB:'İpucu 💡',hint:'„{a}“ ile başlar · {n} harf',nobody:'Kimse bilemedi',end:'Oyunu bitir',who:'İlk kim söyledi?',
overE:'Oyun bitti',won:'{n} akıcı emoji konuşuyor!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{catsT:'Categories',timeT:'Time limit',tOff:'Off',timeUp:'Time’s up! ⏰',c_s:'🎵 Songs',c_f:'🎬 Films & series',c_w:'💡 Words',k_s:'Which song?',k_f:'Which film / series?',k_w:'Which word?',hintS:'By {a}',hintF:'{a} · starts with “{b}”',errC:'Pick at least one category.',title:'Emoji Riddles',tag:'What’s behind the emojis? First to shout it scores.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',roundsT:'Number of riddles',
howT:'How to play',howB:'A few emojis appear – together they make a famous song, a film or a word, like 👁️🐯 = Eye of the Tiger. Whoever shouts the answer first taps their name and gets a point.',start:'Start game',errP:'Add at least 2 players.',
no:'RIDDLE {n} / {r}',eT:'What is it?',shout:'If you know it, shout it!',showSol:'Show answer',hintB:'Hint 💡',hint:'Starts with “{a}” · {n} letters',nobody:'Nobody got it',end:'End game',who:'Who shouted it first?',
overE:'Game over',won:'{n} speaks fluent emoji!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_emoji',T,def:{players:[],rounds:10,cats:['s','f','w'],tl:0},views:['setup','play','over']});
const {$,esc,S}=N;let G=null;
const ALL=EMOJI.trim().split('\n').map(l=>{const a=l.split('|');return {c:a[0],e:a[1],a:{de:a[2],tr:a[3],en:a[4]},h:a[5]||''}});let E=ALL;
function paintCats(){$('cats').innerHTML=['s','f','w'].map(c=>`<button class="pill" data-cat="${c}" aria-pressed="${S.cats.includes(c)}">${esc(N.t('c_'+c))}</button>`).join('')}
const rs0=N.renderSetup;N.renderSetup=()=>{rs0();paintCats()};
$('cats').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;const c=b.dataset.cat;S.cats=S.cats.includes(c)?S.cats.filter(x=>x!==c):[...S.cats,c];N.renderSetup()};
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}if(!S.cats.length){$('err').textContent=N.t('errC');N.show('setup');return}E=ALL.filter(x=>S.cats.includes(x.c));$('err').textContent='';G={sc:Object.fromEntries(S.players.map(n=>[n,0])),n:0};next()}
function paint(){const q=E[G.q];$('eNo').textContent=N.t('no',{n:G.n,r:S.rounds});$('eEm').textContent=q.e;$('eCat').textContent=N.t('k_'+q.c);$('eAns').textContent=q.a[N.L];$('eHint').textContent=G.rev?N.t('who'):N.t('shout');
  $('eGrid').innerHTML=Object.keys(G.sc).map(n=>`<button class="pt" data-p="${esc(n)}"><span class="n">${esc(n)}</span><small style="opacity:.7;font-weight:800">${G.sc[n]} ★</small></button>`).join('')}
function next(){if(G.n>=S.rounds){over();return}G.n++;G.q=(()=>{let u=KK.json('kk_emoji_u2',[]);const order=['s','f','w'].filter(c=>E.some(x=>x.c===c)),want=order[(G.n-1)%order.length];let pool=E.filter(x=>!u.includes(x.e)&&x.c===want);if(!pool.length)pool=E.filter(x=>!u.includes(x.e));if(!pool.length){u=u.filter(x=>!E.some(y=>y.e===x));pool=E.filter(x=>x.c===want);if(!pool.length)pool=E}const it=pool[Math.floor(Math.random()*pool.length)];u.push(it.e);KK.set('kk_emoji_u2',JSON.stringify(u.slice(-300)));return E.indexOf(it)})();G.rev=false;
  ['eSol','eGrid'].forEach(id=>$(id).classList.add('hide'));$('eShow').classList.remove('hide');paint();N.show('play');startT();
  const el=$('ec');el.style.animation='none';void el.offsetWidth;el.style.animation='';N.tone(700,.1,.08);N.tone(1050,.12,.06,'sine',.08)}
let tRaf=0;function stopT(){cancelAnimationFrame(tRaf);$('eTb').classList.add('hide')}
function startT(){stopT();if(!S.tl)return;const bar=$('eTb'),fill=bar.firstElementChild,t0=performance.now(),d=S.tl*1000;let lastS=-1;bar.classList.remove('hide','low');
  const f=now=>{if(N.VIEW!=='play'){stopT();return}const left=Math.max(0,d-(now-t0)),p=left/d;fill.style.transform=`scaleX(${p})`;const sec=Math.ceil(left/1000);bar.classList.toggle('low',sec<=5);if(sec!==lastS&&sec<=5&&sec>0){lastS=sec;N.tone(1100,.04,.06,'square')}
    if(left<=0){N.noise(.4,.4);N.tone(140,.4,.2,'sawtooth');N.buzz([80,40,120]);$('eHint').textContent=N.t('timeUp');$('eShow').click();return}tRaf=requestAnimationFrame(f)};tRaf=requestAnimationFrame(f)}
$('eShow').onclick=()=>{stopT();G.rev=true;$('eShow').classList.add('hide');$('eSol').classList.remove('hide');$('eGrid').classList.remove('hide');paint();N.tone(988,.1,.1);N.buzz(25)};
$('eGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||G.lockG)return;G.lockG=true;const p=b.dataset.p,snap={n:G.n,q:G.q,rev:G.rev};b.classList.add('sel');G.sc[p]++;N.tone(988,.08);N.tone(1319,.14,.1,'sine',.07);N.buzz(30);
  setTimeout(()=>{G.lockG=false;next();if(KK.undo&&N.VIEW==='play')KK.undo(()=>{stopT();G.sc[p]--;Object.assign(G,snap);['eSol','eGrid'].forEach(id=>$(id).classList.remove('hide'));$('eShow').classList.add('hide');paint();N.show('play')})},420)};
$('eHintB').onclick=()=>{const q=E[G.q],a=q.a[N.L];$('eHint').textContent=q.c==='s'?N.t('hintS',{a:q.h}):q.c==='f'?N.t('hintF',{a:q.h,b:a[0]}):N.t('hint',{a:a[0],n:a.replace(/[^\p{L}]/gu,'').length});N.tone(600,.08,.06)};
$('eNone').onclick=()=>{N.tone(400,.12,.08,'triangle');next()};
$('eEnd').onclick=over;
function over(){stopT();const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('emoji',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
{const ob=$('back').onclick;$('back').onclick=()=>{stopT();ob()}}
$('hm').innerHTML=KK_ART('emoji','','art hm');$('oArt').innerHTML=KK_ART('cup');
N.renderSetup();N.show('setup');
})();
