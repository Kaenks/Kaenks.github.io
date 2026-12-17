/* Werwolf – werewolves without a narrator: the phone goes round once per night, everybody taps something, so nobody stands out */
(()=>{
const T={
de:{title:'Werwolf',tag:'Nachts holen die Werwölfe jemanden. Findet sie, bevor es zu spät ist.',playersT:'SPIELER',ph:'Name eingeben…',add:'Hinzufügen',dup:'gibt es schon.',optT:'EINSTELLUNGEN',timeT:'Zeit zum Reden',wolvesT:'Werwölfe',auto:'Auto',
howT:'So geht’s',howB:'Jede Nacht geht das Handy einmal im Kreis. Die Werwölfe wählen heimlich ihr Opfer. Die Seherin prüft eine Person. Der Beschützer rettet jemanden. Dorfbewohner tippen ihren Verdacht, damit niemand auffällt. Am Morgen seht ihr, wen es erwischt hat. Dann redet ihr und stimmt ab, wer das Dorf verlassen muss. Das Dorf gewinnt, wenn alle Werwölfe weg sind.',start:'Spiel starten',errP:'Ihr braucht mindestens 4 Spieler.',errW:'Zu viele Werwölfe für eure Runde.',
r_wolf:'Werwolf',r_seer:'Seherin',r_guard:'Beschützer',r_vil:'Dorfbewohner',s_wolf:'Du gewinnst, wenn die Werwölfe in der Überzahl sind. Lass dir nichts anmerken!',s_seer:'Sieht jede Nacht, ob jemand ein Werwolf ist.',s_guard:'Rettet jede Nacht eine Person.',s_vil:'Finde heraus, wer ein Werwolf ist.',
nightN:'Nacht {n}',alone:'Nur du darfst jetzt auf das Handy schauen.',iam:'Ich bin {n}',q_wolf:'Wen holt ihr heute Nacht?',q_seer:'Wen willst du prüfen?',q_guard:'Wen beschützt du heute Nacht?',q_vil:'Wen hast du im Verdacht?',pack:'Dein Rudel: {n}',want:'{a} will {b} holen.',isW:'{n} ist ein Werwolf! 🐺',notW:'{n} ist kein Werwolf.',twice:'Nicht zweimal hintereinander dieselbe Person.',hide:'Fertig – verdecken',
dawn:'Die Sonne geht auf …',wake:'Alle wach?',wakeB:'Legt das Handy in die Mitte. Wer hat die Nacht überlebt?',show:'Zeigen',died:'{n} wurde geholt',was:'{n} war: {r}',safe:'Alle leben noch!',safeB:'Der Beschützer war schneller – oder die Werwölfe haben daneben gegriffen.',sus:'Die meisten verdächtigen gerade {n}.',next:'Weiter',
talkE:'Redet und stimmt ab',talkB:'Wer ist ein Werwolf? Tippt auf die Person, die gehen muss.',vote:'{n} muss gehen',choose:'Person auswählen',nobody:'Heute niemand',out:'{n} verlässt das Dorf',
overE:'Spiel vorbei',wV:'Das Dorf gewinnt!',wW:'Die Werwölfe gewinnen!',settings:'Einstellungen',again:'Nochmal',dead:'raus'},
tr:{title:'Vampir Köylü',tag:'Geceleri vampirler birini ısırır. Çok geç olmadan onları bulun.',playersT:'OYUNCULAR',ph:'İsim yaz…',add:'Ekle',dup:'zaten var.',optT:'AYARLAR',timeT:'Konuşma süresi',wolvesT:'Vampirler',auto:'Otomatik',
howT:'Nasıl oynanır?',howB:'Her gece telefon bir tur döner. Vampirler gizlice kurbanını seçer. Kâhin bir kişiyi kontrol eder. Koruyucu birini kurtarır. Köylüler şüphelendikleri kişiye dokunur, böylece kimse belli olmaz. Sabah kimin gittiğini görürsünüz. Sonra konuşup köyden kimin ayrılacağını oylarsınız. Tüm vampirler gidince köy kazanır.',start:'Oyunu başlat',errP:'En az 4 oyuncu gerekli.',errW:'Grubunuz için çok fazla vampir.',
r_wolf:'Vampir',r_seer:'Kâhin',r_guard:'Koruyucu',r_vil:'Köylü',s_wolf:'Vampirler çoğunluk olunca kazanırsın. Belli etme!',s_seer:'Her gece birinin vampir olup olmadığını görür.',s_guard:'Her gece bir kişiyi kurtarır.',s_vil:'Vampirlerin kim olduğunu bul.',
nightN:'Gece {n}',alone:'Şimdi telefona sadece sen bakabilirsin.',iam:'Ben {n}',q_wolf:'Bu gece kimi ısırıyorsunuz?',q_seer:'Kimi kontrol etmek istiyorsun?',q_guard:'Bu gece kimi koruyorsun?',q_vil:'Kimden şüpheleniyorsun?',pack:'Diğer vampir: {n}',want:'{a}, {b} kişisini ısırmak istiyor.',isW:'{n} bir vampir! 🧛',notW:'{n} vampir değil.',twice:'Aynı kişi iki gece üst üste olmaz.',hide:'Tamam – gizle',
dawn:'Güneş doğuyor …',wake:'Herkes uyandı mı?',wakeB:'Telefonu ortaya koyun. Geceyi kim atlattı?',show:'Göster',died:'{n} ısırıldı',was:'{n}: {r}',safe:'Herkes hayatta!',safeB:'Koruyucu daha hızlıydı – ya da vampirler ıskaladı.',sus:'Şu an en çok {n} şüpheli.',next:'Devam',
talkE:'Konuşun ve oylayın',talkB:'Vampir kim? Gitmesi gereken kişiye dokunun.',vote:'{n} gidiyor',choose:'Bir kişi seçin',nobody:'Bugün kimse',out:'{n} köyden ayrılıyor',
overE:'Oyun bitti',wV:'Köy kazandı!',wW:'Vampirler kazandı!',settings:'Ayarlar',again:'Tekrar oyna',dead:'elendi'},
en:{title:'Werewolf',tag:'At night the werewolves take someone. Find them before it’s too late.',playersT:'PLAYERS',ph:'Enter a name…',add:'Add',dup:'already exists.',optT:'SETTINGS',timeT:'Time to talk',wolvesT:'Werewolves',auto:'Auto',
howT:'How to play',howB:'Every night the phone goes round once. The werewolves secretly pick a victim. The seer checks one person. The guardian saves someone. Villagers tap who they suspect, so nobody stands out. In the morning you see who was taken. Then you talk and vote on who has to leave the village. The village wins when all werewolves are gone.',start:'Start game',errP:'You need at least 4 players.',errW:'Too many werewolves for your group.',
r_wolf:'Werewolf',r_seer:'Seer',r_guard:'Guardian',r_vil:'Villager',s_wolf:'You win when the werewolves outnumber the rest. Don’t give yourself away!',s_seer:'Sees each night whether someone is a werewolf.',s_guard:'Saves one person each night.',s_vil:'Find out who the werewolves are.',
nightN:'Night {n}',alone:'Only you may look at the phone now.',iam:'I am {n}',q_wolf:'Who do you take tonight?',q_seer:'Who do you want to check?',q_guard:'Who do you protect tonight?',q_vil:'Who do you suspect?',pack:'Your pack: {n}',want:'{a} wants to take {b}.',isW:'{n} is a werewolf! 🐺',notW:'{n} is not a werewolf.',twice:'Not the same person twice in a row.',hide:'Done – hide',
dawn:'The sun is rising …',wake:'Everyone awake?',wakeB:'Put the phone in the middle. Who survived the night?',show:'Show',died:'{n} was taken',was:'{n} was: {r}',safe:'Everyone is alive!',safeB:'The guardian was faster – or the werewolves missed.',sus:'Most people suspect {n} right now.',next:'Next',
talkE:'Talk and vote',talkB:'Who is a werewolf? Tap the person who has to leave.',vote:'{n} has to leave',choose:'Choose a person',nobody:'Nobody today',out:'{n} leaves the village',
overE:'Game over',wV:'The village wins!',wW:'The werewolves win!',settings:'Settings',again:'Play again',dead:'out'}};
const N=NG({key:'kk_wolf',T,def:{players:[],time:180,wolves:0,seer:true,guard:true},views:['setup','pass','act','news','talk','over']});
const {$,esc,S}=N,IC={wolf:N.L==='tr'?'🧛':'🐺',seer:'🔮',guard:'🛡️',vil:'🧑‍🌾'};let G=null,tm=0;
['seer','guard'].forEach(k=>{$(k).checked=S[k]!==false;$(k).onchange=e=>{S[k]=e.target.checked;N.save()}});
const alive=()=>G.o.filter(n=>!G.dead[n]),role=n=>G.r[n],wolves=()=>alive().filter(n=>role(n)==='wolf'),rn=r=>IC[r]+' '+N.t('r_'+r);
const grid=(l,sel,off)=>l.map(n=>`<button class="pt${sel===n?' sel':''}" data-p="${esc(n)}"${off===n?' disabled style="opacity:.4"':''}><span class="n">${esc(n)}</span></button>`).join('');
function start(){const P=S.players.slice(),n=P.length;if(n<4){$('err').textContent=N.t('errP');N.show('setup');return}const w=S.wolves||(n<7?1:n<12?2:3);if(w*2>=n-1&&w>1){$('err').textContent=N.t('errW');N.show('setup');return}$('err').textContent='';
  const d=[...Array(w).fill('wolf')];if(S.seer!==false)d.push('seer');if(S.guard!==false)d.push('guard');while(d.length<n)d.push('vil');N.shuffle(d);const o=KK.ordered(P),r={};o.forEach((p,i)=>r[p]=d[i]);
  G={o,r,dead:{},n:0,last:null};night()}
function night(){G.n++;G.i=0;G.act={sus:{}};document.body.classList.remove('day');N.tone(196,.9,.08,'sine');N.tone(147,1.2,.08,'sine',.35);pass()}
function pass(){const a=alive();if(G.i>=a.length){wake();return}const n=a[G.i];$('pNo').textContent='🌙 '+N.t('nightN',{n:G.n});$('pWho').textContent=n;$('pArt').innerHTML=KK.face(n);$('pGo').textContent=N.t('iam',{n});N.show('pass')}
$('pGo').onclick=()=>{const me=alive()[G.i],r=role(me);G.sel=null;N.tone(520,.08,.05);
  $('aRole').innerHTML=`<i>${IC[r]}</i><b>${esc(N.t('r_'+r))}</b><small>${esc(N.t('s_'+r))}</small>`;
  let ask=N.t('q_'+r);if(r==='wolf'){const o=wolves().filter(x=>x!==me);if(o.length)ask=N.t('pack',{n:o.join(', ')})+'\n'+(G.act.kill&&G.act.by!==me?N.t('want',{a:G.act.by,b:G.act.kill})+' ':'')+ask}if(r==='guard'&&G.last)ask+='\n'+N.t('twice');$('aAsk').textContent=ask;$('aAsk').style.whiteSpace='pre-line';
  const l=alive().filter(x=>r==='wolf'?role(x)!=='wolf':r==='guard'?true:x!==me);$('aGrid').innerHTML=grid(l,null,r==='guard'?G.last:null);$('aGrid').classList.remove('hide');$('aRes').classList.add('hide');$('aOk').disabled=true;N.show('act')};
$('aGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled)return;const me=alive()[G.i],r=role(me),p=b.dataset.p;if(r==='seer'&&G.sel)return;G.sel=p;[...$('aGrid').children].forEach(x=>x.classList.toggle('sel',x===b));N.buzz(15);$('aOk').disabled=false;
  /* the same quiet sound for every role – listening does not help */
  N.tone(440,.06,.04);if(r==='seer'){$('aGrid').classList.add('hide');const x=$('aRes');x.textContent=N.t(role(p)==='wolf'?'isW':'notW',{n:p});x.classList.remove('hide')}};
$('aOk').onclick=()=>{if(!G.sel)return;const me=alive()[G.i],r=role(me);if(r==='wolf'){G.act.kill=G.sel;G.act.by=me}else if(r==='guard')G.act.save=G.sel;else if(r==='vil')G.act.sus[G.sel]=(G.act.sus[G.sel]||0)+1;
  G.sel=null;$('aRole').innerHTML='';$('aGrid').innerHTML='';$('aRes').textContent='';G.i++;pass()};
const news=(e,i,t,b,label,fn)=>{$('nE').textContent=e;$('nIc').textContent=i;$('nT').textContent=t;$('nB').textContent=b;$('nGo').textContent=label;G.go=fn;N.show('news')};
$('nGo').onclick=()=>{const f=G.go;G.go=null;f&&f()};
function wake(){G.last=G.act.save||null;document.body.classList.add('day');N.tone(523,.5,.07);N.tone(659,.5,.07,'sine',.2);N.tone(784,.8,.07,'sine',.4);
  news(N.t('dawn'),'🌅',N.t('wake'),N.t('wakeB'),N.t('show'),()=>{const v=G.act.kill;const s=Object.entries(G.act.sus).sort((a,b)=>b[1]-a[1]).filter(x=>x[0]!==v||v===G.act.save),sus=s.length&&s[0][1]>1?' '+N.t('sus',{n:s[0][0]}):'';
    if(v&&v!==G.act.save){G.dead[v]=1;N.tone(130,.9,.2,'sawtooth');N.noise(.5,.3);N.buzz([100,60,200]);news(N.t('nightN',{n:G.n}),'🪦',N.t('died',{n:v}),N.t('was',{n:v,r:rn(role(v))})+'.'+sus,N.t('next'),()=>{if(!won())talk()})}
    else{N.tone(784,.2,.09);N.tone(1047,.4,.09,'sine',.14);N.buzz(40);news(N.t('nightN',{n:G.n}),'🎉',N.t('safe'),N.t('safeB')+sus,N.t('next'),()=>talk())}})}
function talk(){G.v=null;paintTalk();N.show('talk');clearInterval(tm);const f=$('tT');if(!S.time){f.textContent='💬';return}const end=Date.now()+S.time*1000;let l0=-1;const tk=()=>{if(N.VIEW!=='talk'){clearInterval(tm);return}const l=Math.max(0,Math.ceil((end-Date.now())/1000));f.textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0');if(l!==l0){l0=l;if(l<=5&&l>0)N.tone(900,.07,.08)}if(!l){clearInterval(tm);N.tone(300,.5,.15);N.buzz([80,60,80])}};tk();tm=setInterval(tk,250)}
function paintTalk(){$('tGrid').innerHTML=grid(alive(),G.v);$('tOk').textContent=G.v?N.t('vote',{n:G.v}):N.t('choose');$('tOk').disabled=!G.v}
$('tGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;G.v=G.v===b.dataset.p?null:b.dataset.p;N.buzz(15);N.tone(600,.06,.06);paintTalk()};
$('tOk').onclick=()=>{const v=G.v;if(!v)return;clearInterval(tm);G.dead[v]=1;const w=role(v)==='wolf';if(w){N.tone(784,.2,.1);N.tone(1047,.4,.1,'sine',.14)}else N.tone(180,.7,.16,'sawtooth');N.buzz([50,40,90]);
  news(N.t('out',{n:v}),IC[role(v)],v,N.t('was',{n:v,r:rn(role(v))}),N.t('next'),()=>{if(!won())night()})};
$('tNone').onclick=()=>{clearInterval(tm);night()};
function won(){const w=wolves().length,a=alive().length;if(w&&w*2<a)return false;over(w?'wolf':'vil');return true}
function over(side){clearInterval(tm);document.body.classList.toggle('day',side!=='wolf');const win=G.o.filter(n=>(role(n)==='wolf')===(side==='wolf'));KK.record('wolf',{players:G.o.slice(),winners:win});
  $('oArt').innerHTML=side==='wolf'?KK_ART('wolf'):KK_ART('cup');$('oWin').textContent=N.t(side==='wolf'?'wW':'wV');
  $('sb').innerHTML=G.o.slice().sort((a,b)=>win.includes(b)-win.includes(a)||!!G.dead[a]-!!G.dead[b]).map(n=>`<li><span class="r">${IC[role(n)]}</span><span class="nm${G.dead[n]?' wdead':''}">${esc(n)}</span><b style="font-size:15px">${esc(N.t('r_'+role(n)))}</b></li>`).join('');N.show('over');N.fanfare()}
$('go').onclick=start;$('again').onclick=start;$('toSetup').onclick=()=>{document.body.classList.remove('day');N.renderSetup();N.show('setup')};
{const ob=$('back').onclick;$('back').onclick=()=>{clearInterval(tm);document.body.classList.remove('day');ob()}}
document.title=N.t('title');$('hm').innerHTML=KK_ART('wolf','','art hm');N.renderSetup();N.show('setup');
})();
