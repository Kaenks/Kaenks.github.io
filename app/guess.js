(()=>{
const T={
de:{diffS:'Leicht: ihr seht einen Bereich. Schwer: Punkte gibt’s nur, wenn man höchstens 20 % daneben liegt.',rng:'Irgendwo zwischen {a} und {b}',near:'Punkt nur zwischen {a} und {b}',title:'Schätz mal!',tag:'Keiner weiß es genau – wer liegt am nächsten dran?',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',roundsT:'Anzahl Fragen',
howT:'So geht’s',howB:'Eine Frage erscheint, z. B. „Wie hoch ist der Mount Everest?“. Alle sagen ihre Schätzung laut. Dann wird aufgelöst – wer am nächsten dran war, bekommt einen Punkt. Goldene Karten zählen doppelt.',start:'Spiel starten',errP:'Füge mindestens 2 Spieler hinzu.',
no:'Frage {n} / {r}',qT:'Schätzfrage',gT:'Goldkarte · doppelte Punkte',fT:'Finale · doppelte Punkte',sayHint:'Jeder sagt laut seine Schätzung.',reveal:'Auflösen',nobody:'Keiner nah dran',end:'Spiel beenden',closest:'Wer war am nächsten dran?',
overE:'Spiel vorbei',won:'{n} hat das beste Gefühl!',tie:'Gleichstand!',settings:'Einstellungen',again:'Nochmal'},
tr:{diffS:'Kolay: bir aralık görürsünüz. Zor: en fazla %20 sapmayla puan alınır.',rng:'{a} ile {b} arasında bir yerde',near:'Puan sadece {a} ile {b} arasında',title:'Tahmin Et!',tag:'Kimse tam bilmiyor – en yakın kim?',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',roundsT:'Soru sayısı',
howT:'Nasıl oynanır?',howB:'Bir soru çıkar, mesela „Everest kaç metre?“. Herkes tahminini yüksek sesle söyler. Sonra cevap açılır – en yakın olan 1 puan alır. Altın kartlar çift puan verir.',start:'Oyunu başlat',errP:'En az 2 oyuncu ekle.',
no:'Soru {n} / {r}',qT:'Tahmin sorusu',gT:'Altın kart · çift puan',fT:'Final · çift puan',sayHint:'Herkes tahminini yüksek sesle söylesin.',reveal:'Cevabı göster',nobody:'Kimse yaklaşamadı',end:'Oyunu bitir',closest:'En yakın kimdi?',
overE:'Oyun bitti',won:'En iyi tahminci: {n}!',tie:'Berabere!',settings:'Ayarlar',again:'Tekrar oyna'},
en:{diffS:'Easy: you see a range. Hard: points only if you’re within 20%.',rng:'Somewhere between {a} and {b}',near:'Point only between {a} and {b}',title:'Guess it!',tag:'Nobody knows exactly – who gets closest?',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',roundsT:'Number of questions',
howT:'How to play',howB:'A question appears, like “How tall is Mount Everest?”. Everyone says their guess out loud. Then the answer is revealed – whoever was closest gets a point. Gold cards count double.',start:'Start game',errP:'Add at least 2 players.',
no:'Question {n} / {r}',qT:'Guessing question',gT:'Gold card · double points',fT:'Final · double points',sayHint:'Everyone says their guess out loud.',reveal:'Reveal',nobody:'Nobody was close',end:'End game',closest:'Who was closest?',
overE:'Game over',won:'{n} has the best instinct!',tie:'It’s a tie!',settings:'Settings',again:'Play again'}};
const N=NG({key:'kk_guess',T,def:{players:[],rounds:10,diff:'m'},views:['setup','play','over']});
const {$,esc,S}=N;let G=null;
const LOOK=GUESS_LOOK,gold=()=>LOOK.gold(G.q,G.n,S.rounds),calm=()=>document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
/* the light behind the card follows its colour */
const bgE=document.createElement('div');bgE.className='gkbg';bgE.setAttribute('aria-hidden','true');bgE.style.opacity=0;document.body.appendChild(bgE);
let lit='';const light=v=>{lit=v||lit;bgE.style.cssText=lit+';opacity:'+(v?1:0)};
const kind=(q,n,r)=>N.t(!LOOK.gold(q,n,r)?'qT':n>=r?'fT':'gT');
/* the answer rolls in digit by digit, the last one takes the longest */
let rollT=[];const stopRoll=()=>{rollT.forEach(clearTimeout);rollT=[]};
function roll(el,txt,done){stopRoll();el.setAttribute('aria-label',txt);const ds=[...txt].filter(c=>/\d/.test(c)).length;
  if(calm()||!ds){el.textContent=txt;done&&done();return}
  let k=0;const gap=Math.min(260,1000/ds);el.innerHTML='<span class="rl" aria-hidden="true">'+[...txt].map(c=>{if(!/\d/.test(c))return `<b style="font:inherit;color:inherit;white-space:pre">${esc(c)}</b>`;k++;const T=Math.round(550+gap*k+(k===ds?350:0)),len=10+k*4,a=[...Array(len).keys()].map(i=>(+c+len-i)%10).concat(+c);return `<i><u data-t="${T}" data-l="${len}">${a.map(x=>`<s>${x}</s>`).join('')}</u></i>`}).join('')+'</span>';
  void el.offsetWidth;const us=[...el.querySelectorAll('u')];us.forEach((u,i)=>{u.style.transition=`transform ${u.dataset.t}ms cubic-bezier(.12,.7,.2,1)`;u.style.transform=`translateY(${-u.dataset.l*1.12}em)`;
    rollT.push(setTimeout(()=>{N.tone(520+i*90,.09,.09,'triangle');N.buzz(12);if(i===us.length-1){el.textContent=txt;hit(el);done&&done()}},+u.dataset.t))});
  const end=+us[us.length-1].dataset.t;for(let x=0,d=45;x<end-120;x+=d,d*=1.09)rollT.push(setTimeout(()=>N.tone(300+Math.random()*60,.025,.035,'square'),x))}
function hit(el){el.classList.remove('gkhit');void el.offsetWidth;el.classList.add('gkhit');N.tone(784,.12,.09);N.tone(988,.12,.09,'sine',.08);N.tone(1319,.3,.11,'sine',.16);N.buzz([30,30,50]);
  const p=el.parentElement;if(calm())return;const c=LOOK.C;for(let i=0;i<14;i++){const s=document.createElement('span'),a=i/14*6.283,r=90+Math.random()*60;s.className='gksp';s.style.cssText=`background:${i%3?`rgb(${c[i%c.length][0]})`:'#ffd84d'};--x:${Math.round(Math.cos(a)*r)}px;--y:${Math.round(Math.sin(a)*r*.6)}px`;p.appendChild(s);setTimeout(()=>s.remove(),850)}}
const chime=()=>[659,831,988,1319].forEach((f,i)=>N.tone(f,.22,.08,'sine',i*.07));
const Q=GUESS.trim().split('\n').map(l=>{const a=l.split('|');return {v:+a[0],u:{de:a[1],tr:a[2],en:a[3]},q:{de:a[4],tr:a[5],en:a[6]}}});
const fmt=v=>v.toLocaleString(N.L==='tr'?'tr-TR':N.L==='en'?'en-GB':'de-AT',/^(Jahr|yıl|Yıl|year)$/.test($('aUnit').textContent)?{useGrouping:false}:{});
/* easy: a range around the answer (always the same one for a question); hard: 20 % off at most */
const year=u=>/^(jahr|yıl|year)$/i.test(u.de),nice=x=>{const p=Math.pow(10,Math.max(0,Math.floor(Math.log10(Math.max(1,x)))-1));return Math.round(x/p)*p};
const range=q=>{const r=k=>((q.v*7919+k*104729+q.q.de.length*31)%100)/100;if(year(q.u))return [q.v-10-Math.round(r(1)*40),Math.max(q.v+1,Math.min(new Date().getFullYear(),q.v+10+Math.round(r(2)*40)))];let a=nice(q.v*(.35+r(1)*.45)),b=nice(q.v*(1.25+r(2)*1.1));if(a>=q.v)a=Math.max(0,q.v-1);if(b<=q.v)b=q.v+2;return [a,b]};
const near=q=>year(q.u)?[q.v-10,q.v+10]:[Math.ceil(q.v*.8),Math.floor(q.v*1.2)];
function start(){if(S.players.length<2){$('err').textContent=N.t('errP');N.show('setup');return}$('err').textContent='';G={sc:Object.fromEntries(S.players.map(n=>[n,0])),n:0};next()}
function paint(){const q=Q[G.q];$('qNo').textContent=N.t('no',{n:G.n,r:S.rounds});if(!G.rev){const v=LOOK.vars(G.q,G.n,S.rounds);$('qc').style.cssText=v;$('qc').classList.toggle('gold',gold());$('qK').textContent=kind(G.q,G.n,S.rounds);light(v)}$('qTxt').textContent=q.q[N.L];$('aUnit').textContent=q.u[N.L];
  $('qGrid').innerHTML=Object.keys(G.sc).map(n=>`<button class="pt" data-p="${esc(n)}"><span class="n">${esc(n)}</span><small style="opacity:.7;font-weight:800">${G.sc[n]} ★</small></button>`).join('');
  {const p=f=>({a:fmt(f(q)[0]),b:fmt(f(q)[1])});$('qHint').textContent=G.rev?N.t('closest')+(S.diff==='h'?' '+N.t('near',p(near))+'.':''):S.diff==='e'?N.t('rng',p(range))+'. '+N.t('sayHint'):N.t('sayHint')}$('play').classList.toggle('many',Object.keys(G.sc).length>6);$('play').classList.toggle('rv',!!G.rev);$('qHint').classList.toggle('need',S.diff==='e'&&!G.rev||S.diff==='h'&&!!G.rev);if(G.rev)$('aNum').textContent=fmt(q.v)}
function next(){G.lk=0;stopRoll();document.querySelectorAll('.gkpl,.gksp').forEach(x=>x.remove());if(G.n>=S.rounds){over();return}G.n++;G.q=N.draw('kk_guess_used',Q.length);G.rev=false;
  ['ans','qGrid'].forEach(id=>$(id).classList.add('hide'));$('qReveal').classList.remove('hide');paint();N.show('play');
  const el=$('qc');el.style.animation='none';void el.offsetWidth;el.style.animation='';if(gold()){chime();N.buzz([20,40,20])}else N.tone(660,.12,.08)}
$('qReveal').onclick=()=>{if(G.rev)return;G.rev=true;const v=Q[G.q].v;$('qReveal').classList.add('hide');$('ans').classList.remove('hide');$('qGrid').classList.remove('hide');paint();
  roll($('aNum'),fmt(v))};
$('qGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||G.lk)return;G.lk=1;stopRoll();{const p=gold()?2:1;b.classList.add('sel');b.style.position='relative';G.sc[b.dataset.p]+=p;$('aNum').textContent=fmt(Q[G.q].v);b.insertAdjacentHTML('beforeend',`<span class="gkpl">+${p}</span>`);if(p>1)chime()}N.tone(988,.08);N.buzz(30);{const g=G;setTimeout(()=>{if(g===G&&N.VIEW==='play')next()},650)}};
$('qTie').onclick=()=>{if(G.lk)return;N.tone(400,.12,.08,'triangle');next()};
$('qEnd').onclick=over;
function over(){stopRoll();light('');const list=Object.entries(G.sc).sort((a,b)=>b[1]-a[1]),top=list.filter(x=>x[1]===list[0][1]);KK.record('guess',{players:Object.keys(G.sc),winners:top.map(x=>x[0])});
  $('oWin').textContent=top.length>1?N.t('tie'):N.t('won',{n:top[0][0]});$('sb').innerHTML=N.board(G.sc,' ★');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;{const sh=N.show;N.show=id=>{if(id!=='play')light('');sh(id)}}
$('toSetup').onclick=()=>{N.renderSetup();N.show('setup')};
$('hm').innerHTML=KK_ART('guess','','art hm');$('oArt').innerHTML=KK_ART('cup');
if(window.KO&&KO.code)KK_ON3('guess',{N,Q,fmt:(v,u)=>v.toLocaleString(N.L==='tr'?'tr-TR':N.L==='en'?'en-GB':'de-AT',/^(jahr|yıl|year)$/i.test(u)?{useGrouping:false}:{maximumFractionDigits:2}),range,near,LOOK,kind,roll,stopRoll,light,cfg:()=>({rounds:S.rounds,diff:S.diff}),setCfg:c=>{S.diff=c.diff||S.diff;S.rounds=+c.rounds||S.rounds}});else{N.renderSetup();N.show('setup');}
})();
