/* Känks TV 2: open kaenks.github.io/app/tv.html in the browser of the TV. It shows a code; a phone in a lobby sends that lobby here
   (through the same invitation path friends use, so no extra database rules). The TV only watches – all playing stays on the phones.
   Rules for this file: it must run in Chromium 76 (no ?. ?? replaceAll …) and must never show a secret (impostor, word to act out, target, bomb timer). */
(()=>{
const L=KK.lang(),X3=(de,tr,en)=>L==='de'?de:L==='tr'?tr:en;
const T={
tag:['Euer Spieleabend auf dem großen Bildschirm.','Oyun geceniz büyük ekranda.','Your game night on the big screen.'],s1:['Starte am Handy eine Online-Lobby.','Telefonda online bir lobi kur.','Start an online lobby on your phone.'],s2:['Tippe dort auf „Auf Fernseher zeigen“.','Orada „Televizyonda göster“e dokun.','Tap “Show on TV” there.'],s3:['Gib diesen Code ein oder scanne den QR-Code.','Bu kodu gir ya da QR kodu tara.','Enter this code or scan the QR code.'],
full:['Tipp: OK auf der Fernbedienung öffnet das Vollbild.','İpucu: Kumandadaki OK tam ekran açar.','Tip: OK on the remote opens full screen.'],tvc:['TV-Code','TV kodu','TV code'],wait:['Warte auf ein Handy …','Bir telefon bekleniyor …','Waiting for a phone …'],lobby:['Lobby-Code','Lobi kodu','Lobby code'],join:['Mitspielen? Scannen oder Code am Handy eingeben.','Katılmak için tara ya da kodu telefona gir.','Want to join? Scan or enter the code on your phone.'],players:['{n} Spieler','{n} oyuncu','{n} players'],one:['1 Spieler','1 oyuncu','1 player'],
pick:['Der Host wählt ein Spiel','Kurucu bir oyun seçiyor','The host is picking a game'],next:['Nächstes Spiel','Sıradaki oyun','Next game'],soon:['Gleich geht’s los','Birazdan başlıyor','Starting soon'],ended:['Die Lobby ist zu Ende','Lobi kapandı','The lobby has ended'],net:['Verbindung weg. Wir verbinden neu …','Bağlantı koptu. Yeniden bağlanıyoruz …','Connection lost. Reconnecting …'],
board:['Punkte','Puanlar','Score'],lives:['Leben','Canlar','Lives'],plist:['Spieler','Oyuncular','Players'],round:['Runde {n}','Tur {n}','Round {n}'],rr:['Runde {n} von {r}','Tur {n} / {r}','Round {n} of {r}'],qq:['Frage {n} von {r}','Soru {n} / {r}','Question {n} of {r}'],
over:['Spiel vorbei','Oyun bitti','Game over'],won:['{n} gewinnt!','{n} kazandı!','{n} wins!'],tie:['Gleichstand!','Berabere!','It’s a tie!'],voted:['{a} von {b} haben abgestimmt','{b} kişiden {a} oy verdi','{a} of {b} have voted'],sent:['{a} von {b} haben abgegeben','{b} kişiden {a} gönderdi','{a} of {b} have submitted'],reads:['{n} liest vor','{n} okuyor','{n} reads it out'],phones:['Alle schauen auf ihr eigenes Handy.','Herkes kendi telefonuna bakıyor.','Everyone looks at their own phone.'],nobody:['Keiner wusste es','Kimse bilemedi','Nobody got it'],
a18:['Ab 18: Bitte am Handy bestätigen','18+: Lütfen telefonda onaylayın','18+: please confirm on your phone'],
rolW:['Rollen werden verteilt','Roller dağıtılıyor','Roles are being dealt'],rolB:['{a} von {b} haben ihre Karte gesehen','{b} kişiden {a} kartını gördü','{a} of {b} have seen their card'],talk:['Diskutiert!','Tartışın!','Discuss!'],starts:['{n} fängt an','{n} başlıyor','{n} starts'],whoI:['Wer ist der Impostor?','Impostor kim?','Who is the impostor?'],caught:['Impostor erwischt!','Impostor yakalandı!','Impostor caught!'],fooled:['Impostor gewinnt!','Impostor kazandı!','The impostor wins!'],noImp:['Es gab keinen Impostor!','Impostor yoktu!','There was no impostor!'],wordW:['Das Wort war','Kelime','The word was'],
acts:['{n} spielt vor','{n} canlandırıyor','{n} is acting'],ready:['{n}, mach dich bereit!','{n}, hazırlan!','{n}, get ready!'],guessIt:['Ratet laut mit!','Yüksek sesle tahmin edin!','Shout out your guesses!'],hits:['{n} erraten','{n} bilindi','{n} guessed'],timeUp:['Zeit um!','Süre doldu!','Time’s up!'],teamA:['Team Neon','Takım Neon','Team Neon'],teamB:['Team Lime','Takım Lime','Team Lime'],
solved:['{a} von {b} haben es','{b} kişiden {a} bildi','{a} of {b} got it'],first:['{n} war am schnellsten','En hızlısı {n}','{n} was fastest'],near:['Am nächsten dran: {n}','En yakın: {n}','Closest: {n}'],dbl:['doppelte Punkte','çift puan','double points'],noGuess:['Keiner hat geschätzt','Kimse tahmin etmedi','Nobody guessed'],
seat:['{n} sitzt auf dem heißen Stuhl','{n} sıcak koltukta','{n} is in the hot seat'],seatA:['{a} beantwortet, {k} gekniffen','{a} cevap, {k} pas','{a} answered, {k} passed'],neverP:['Ich hab noch nie …','Daha önce hiç …','Never have I ever …'],did:['{n} hat’s schon gemacht','{n} yapmış','{n} has done it'],didN:['{a} haben’s schon gemacht','{a} kişi yapmış','{a} have done it'],ratherP:['Wer würde eher …','Hangimiz …','Who’s most likely to …'],got:['Die Mehrheit sagt: {n}','Çoğunluk diyor ki: {n}','Most of you say: {n}'],
tells:['{n} erzählt','{n} anlatıyor','{n} is telling'],prep:['{n} denkt sich etwas aus …','{n} düşünüyor …','{n} is making something up …'],lieC:['Welche Aussage ist gelogen?','Hangisi yalan?','Which one is the lie?'],lieQ:['Wahrheit oder gelogen?','Doğru mu, yalan mı?','Truth or lie?'],wasT:['Das war die Wahrheit!','Doğruydu!','That was the truth!'],wasL:['Das war gelogen!','Yalandı!','That was a lie!'],right:['Richtig getippt: {n}','Doğru bilen: {n}','Guessed right: {n}'],noRight:['Alle reingelegt!','Herkes kandı!','Everyone was fooled!'],stm:['Aussage {n}','İfade {n}','Statement {n}'],
clue:['{n} überlegt sich einen Hinweis …','{n} bir ipucu düşünüyor …','{n} is thinking of a clue …'],sets:['{t} stellt den Zeiger ein','{t} ibreyi ayarlıyor','{t} is setting the needle'],setsS:['Alle stellen den Zeiger ein','Herkes ibreyi ayarlıyor','Everyone is setting the needle'],side:['{t}: Liegt das Ziel links oder rechts?','{t}: Hedef solda mı, sağda mı?','{t}: is the target left or right?'],pts:['{t}: +{p}','{t}: +{p}','{t}: +{p}'],unit:['Antwort in: {u}','Cevap: {u}','Answer in: {u}'],expl1:['{n}, erklär dich!','{n}, kendini savun!','{n}, explain yourself!'],wA:['Team Pink','Pembe Takım','Team Pink'],wB:['Team Cyan','Mavi Takım','Team Cyan'],
turn:['{n} ist dran','Sıradaki: {n}','It’s {n}’s turn'],truth:['Wahrheit','Doğruluk','Truth'],dare:['Pflicht','Cesaret','Dare'],tod:['Wahrheit oder Pflicht?','Doğruluk mu, cesaret mi?','Truth or dare?'],spin:['Wer ist dran?','Sıra kimde?','Whose turn is it?'],pen:['Strafe für {n}','{n} için ceza','Penalty for {n}'],penS:['Das Rad entscheidet …','Çark karar veriyor …','The wheel decides …'],
yes:['Stimme zu','Katılıyorum','Agree'],no:['Nope','Hayır','Nope'],allOne:['Alle einer Meinung!','Herkes aynı fikirde!','Everyone agrees!'],split:['Perfekt gespalten. Diskutiert!','Tam ortadan bölündünüz. Tartışın!','Perfectly split. Discuss!'],expl:['Erklärt euch: {n}','Savunun: {n}','Explain yourselves: {n}'],minor:['Die Minderheit erklärt sich.','Azınlık kendini savunsun.','The minority explains itself.'],
cat:['Thema','Konu','Topic'],then:['Danach: {n}','Sonra: {n}','Next: {n}'],lost:['{n} verliert ein Leben!','{n} bir can kaybetti!','{n} loses a life!'],outL:['{n} ist raus!','{n} elendi!','{n} is out!'],
stop:['{n} stoppt gleich den Buchstaben','{n} harfi durduruyor','{n} is about to stop the letter'],stopT:['{n} ruft Stopp!','{n} dur dedi!','{n} called stop!'],write:['Schreibt am Handy!','Telefonda yazın!','Write on your phones!'],letter:['Buchstabe','Harf','Letter'],rev:['{n}: Zählt das?','{n}: Geçerli mi?','{n}: does it count?'],collect:['Antworten werden eingesammelt …','Cevaplar toplanıyor …','Collecting the answers …'],
draws:['{n} malt','{n} çiziyor','{n} is drawing'],picks:['{n} sucht ein Wort aus …','{n} kelime seçiyor …','{n} is picking a word …'],was:['Das war','Cevap','It was'],night:['Nacht {n}','Gece {n}','Night {n}'],safe:['Alle leben noch!','Herkes hayatta!','Everyone is alive!'],gone:['{n} wurde geholt','{n} gitti','{n} was taken'],vote:['Wer ist verdächtig?','Kim şüpheli?','Who is suspicious?'],out:['{n} muss gehen','{n} gidiyor','{n} has to leave'],none:['Heute muss niemand gehen','Bugün kimse gitmiyor','Nobody leaves today'],wolfW:['Die Werwölfe gewinnen!','Vampirler kazandı!','The werewolves win!'],wolfV:['Das Dorf gewinnt!','Köy kazandı!','The village wins!'],
lit:['{n} zündet die Bombe','Bombayı {n} yakıyor','{n} lights the bomb'],has:['{n} hat die Bombe!','Bombayı tutan: {n}','{n} has the bomb!'],bCat:['Nenne etwas aus: {c}','Bir şey söyle: {c}','Name something: {c}'],bStart:['Ein Wort mit {c} am Anfang','{c} ile başlayan bir kelime','A word starting with {c}'],bSyl:['Ein Wort mit „{c}“ darin','İçinde „{c}“ olan bir kelime','A word containing “{c}”']};
const li=L==='de'?0:L==='tr'?1:2;
const t=(k,o)=>{let v=T[k]?T[k][li]:k;for(const x in o||{})v=v.split('{'+x+'}').join(o[x]);return v};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const app=document.getElementById('app'),bg=document.getElementById('bg');document.documentElement.lang=L;
const TINT={imp:'255,45,85',pan:'138,92,255',emoji:'255,159,10',guess:'255,36,132',hot:'255,95,40',never:'255,45,143',rather:'10,120,255',lie:'20,185,225',wave:'125,100,255',tod:'191,90,242',take:'255,140,0',chain:'20,180,215',slf:'255,59,48',draw:'255,165,30',wolf:'70,85,220',bomb:'255,140,20'};
const gName=g=>(KK.NAMES[L]||KK.NAMES.de)[g]||KK.NAMES.de[g]||'',art=g=>`art/${g==='wolf'&&L==='tr'?'vamp':g}.webp`;
/* one scale for every TV resolution */
const fit=()=>{const s=Math.min(innerWidth/1920,innerHeight/1080);app.style.transform=`translate(${Math.round((innerWidth-1920*s)/2)}px,${Math.round((innerHeight-1080*s)/2)}px) scale(${s})`};fit();addEventListener('resize',fit);
let D=null,myCode='',roomC=null,R=null,unR=null,st=null;

/* ---------- update only what changed: no flicker, no reloading of photos, little work for the TV ---------- */
function attrs(a,b,live){for(const x of [...b.attributes])if((!live||/^data-/.test(x.name))&&a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);if(!live)for(const x of [...a.attributes])if(!b.hasAttribute(x.name))a.removeAttribute(x.name)}
function morph(a,b){let i=a.firstChild;
  for(const n of [...b.childNodes]){const k=n.nodeType===1?n.getAttribute('data-k'):null;let m=null;
    if(k){for(let c=i;c;c=c.nextSibling)if(c.nodeType===1&&c.nodeName===n.nodeName&&c.getAttribute('data-k')===k){m=c;break}}
    else if(i&&i.nodeType===n.nodeType&&i.nodeName===n.nodeName&&!(i.nodeType===1&&i.getAttribute('data-k')))m=i;
    if(!m){a.insertBefore(n,i);continue}
    if(m===i)i=i.nextSibling;else a.insertBefore(m,i);
    if(m.nodeType!==1){if(m.nodeValue!==n.nodeValue)m.nodeValue=n.nodeValue;continue}
    const live=m.hasAttribute('data-live');attrs(m,n,live);if(!live)morph(m,n)}
  while(i){const x=i.nextSibling;a.removeChild(i);i=x}}
const tpl=document.createElement('div');let lastH='';
const draw=h=>{if(h===lastH)return;lastH=h;tpl.innerHTML=emo(h);morph(app,tpl);tpl.innerHTML='';tick()};

/* ---------- emojis as pictures: many TVs only have black-and-white ones (one file, cut up on demand; made from Noto Color Emoji, OFL) ---------- */
let eB=null,eI=null;const eU={},RE=/[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0020}-\u{E007F}]+|[0-9#*]\uFE0F?\u20E3|(?:[\u{1F000}-\u{1FAFF}\u203C-\u2BFF\u3030-\u3299]\uFE0F?[\u{1F3FB}-\u{1F3FF}]?)(?:\u200D(?:[\u{1F000}-\u{1FAFF}\u203C-\u2BFF\u3030-\u3299]\uFE0F?[\u{1F3FB}-\u{1F3FF}]?))*/gu;
const eImg=k=>{const r=eI[k];if(!r)return '';if(!eU[k])eU[k]=URL.createObjectURL(new Blob([new Uint8Array(eB,r[0],r[1])],{type:'image/webp'}));return `<img class="emo" src="${eU[k]}" alt="">`};
const emo=h=>eI?h.replace(RE,m=>{const k=m.replace(/\uFE0F/g,'');return eImg(k)||eImg(k.replace(/[\u{1F3FB}-\u{1F3FF}]/gu,''))||k.split('\u200D').map(x=>eImg(x)||x).join('')}):h;
fetch('art/tv-emoji.bin?v='+KK.VERSION).then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(!b)return;const n=new DataView(b).getUint32(0,true);eI=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));for(const k in eI)eI[k][0]+=4+n;eB=b;lastH='';paint()}).catch(()=>{});

/* ---------- building blocks ---------- */
/* team names in Gedankenwelle: own name, otherwise the colour (same order as KK.TEAM.COL in kk-teams.js) */
const WCO=[['Rot','Kırmızı','Red'],['Blau','Mavi','Blue'],['Grün','Yeşil','Green'],['Lila','Mor','Purple'],['Orange','Turuncu','Orange'],['Pink','Pembe','Pink'],['Türkis','Turkuaz','Cyan'],['Gold','Altın','Gold']],
  wTn=i=>{const q=(st.tn||[{c:5},{c:6}])[i]||{c:5},n=String(q.n||'').trim();if(n)return n;const w=(WCO[q.c]||WCO[0])[li];return L==='tr'?w+' Takım':'Team '+w},wNx=x=>(x.team+1)%((x.tm||[]).length||2);
const has=i=>!!(R&&R.players&&R.players[i]),nm=i=>KO.name(R,i),on=i=>KO.online(R,i);
const ids=()=>{const o=Array.isArray(st.order)?st.order:KO.players(R).map(p=>p.id);return o.filter(has)};
const av=(i,s)=>{const p=(R.players||{})[i]||{},pic=KO.pic(R,i),a=KK_FACES.isArt(p.av)?p.av:'',n=p.name||'?';
  return `<span class="av${!pic&&a?' f':''}" style="width:${s}px;height:${s}px;line-height:${s}px;font-size:${Math.round(s*.46)}px;background:${pic?'#222':a?'#3b3166':KK.faceCol(n)}">${pic?`<img src="${pic}" alt="">`:a?`<img src="${art(a)}" alt="">`:esc(([...n.trim()][0]||'?').toUpperCase())}</span>`};
const size=(s,a,b,c,d)=>{const n=[...String(s)].length;return n<18?a:n<45?b:n<90?c:d};
const big=(s,a)=>{a=a||110;return `<div class="big" style="font-size:${size(s,a,Math.round(a*.76),Math.round(a*.58),Math.round(a*.46))}px">${esc(s)}</div>`};
const eb=s=>s?`<p class="eb">${esc(s)}</p>`:'',sub=(s,c)=>s?`<p class="sub ${c||''}">${esc(s)}</p>`:'';
const hero=(g,c)=>`<img class="hero ${c||''}" src="${art(g)}" alt="">`;
const who=(i,s)=>`<div class="who" data-k="w${i}"><div class="pop">${av(i,s||230)}</div></div>`;
const card=(e,s,extra)=>`<div class="card in" style="background:rgba(${TINT[st.g]||'138,92,255'},.38)">${eb(e)}${big(s,96)}${extra||''}</div>`;
const timer=(end,dur,from)=>`<div class="tm" data-live data-k="tm" data-end="${Math.round(end)}" data-dur="${Math.round(dur)}" data-from="${Math.round(from||0)}"><b></b><span><u></u></span></div>`;
const dots=(l,done)=>`<div class="dots">${l.map(i=>`<div class="d${done(i)?' on':''}" data-k="${i}">${av(i,l.length>10?66:88)}<em>✓</em></div>`).join('')}</div>`;
const bars=l=>{const mx=Math.max(1,...l.map(x=>x[1]));return `<div class="bars">${l.slice(0,8).map(([i,v,win,txt])=>`<div class="b${win?' w':''}" data-k="${i}">${av(i,58)}<span class="bn">${esc(nm(i))}</span><span class="bt"><u style="transform:scaleX(${(v/mx).toFixed(3)})"></u></span><span class="bv">${esc(txt==null?v:txt)}</span></div>`).join('')}</div>`};
/* scoreboard: rows slide to their new place when somebody overtakes */
function side(title,l,o){o=o||{};l=l.filter(x=>x);const n=Math.min(l.length,14);if(!n)return '';const H=Math.min(92,Math.floor(770/n)),s=Math.min(62,H-14),f=H<64?24:29;
  const rk=l.slice().sort((a,b)=>o.keep?0:(b.v||0)-(a.v||0)).slice(0,n);let r=0,lv=null;const pos={};rk.forEach((x,i)=>{if(x.v!==lv){r=i+1;lv=x.v}pos[x.k]=[i,r]});
  return `<div class="side" data-k="side"><h3>${esc(title)}</h3><div class="rows" style="height:${n*H-6}px">${l.filter(x=>pos[x.k]).map(x=>`<div class="row${x.now?' now':''}${x.out?' out':''}" data-k="r${esc(x.k)}" style="height:${H-6}px;transform:translateY(${pos[x.k][0]*H}px)">${o.keep||o.hearts?'':`<span class="rk">${pos[x.k][1]}</span>`}${x.av||''}<span class="n" style="font-size:${f}px">${esc(x.n)}</span>${x.g?`<span class="g" data-k="g${esc(x.g)}">+${esc(x.g)}</span>`:''}${o.hearts?`<span class="hs">${'❤️'.repeat(Math.max(0,x.v))}<u>${'❤️'.repeat(Math.max(0,Math.min(5,o.hearts)-x.v))}</u></span>`:`<span class="p" style="font-size:${f+3}px">${esc(x.t==null?x.v:x.t)}</span>`}</div>`).join('')}</div></div>`}
const board=(sc,o)=>{o=o||{};const n=ids().length,s=Math.min(62,Math.min(92,Math.floor(770/Math.max(1,Math.min(14,n))))-14);return side(o.t||t('board'),ids().map(i=>({k:i,n:nm(i),v:(sc||{})[i]||0,av:av(i,s),now:o.now===i,g:o.gain&&o.gain[i],out:!on(i)})))};
const hearts=(lv,mx,now)=>{const n=ids().length,s=Math.min(62,Math.min(92,Math.floor(770/Math.max(1,Math.min(14,n))))-14);return mx>5?side(t('lives'),ids().map(i=>({k:i,n:nm(i),v:(lv||{})[i]||0,t:'❤️ '+((lv||{})[i]||0),av:av(i,s),now:now===i,out:!((lv||{})[i]>0)}))):side(t('lives'),ids().map(i=>({k:i,n:nm(i),v:(lv||{})[i]||0,av:av(i,s),now:now===i,out:!((lv||{})[i]>0)})),{hearts:mx})};
const cnt=(o,l)=>l.filter(i=>(o||{})[i]!=null&&(o||{})[i]!==false).length;
const lines=(src,k)=>{const s=src&&(src[L]||src.de);return s&&s[k]?s[k].trim().split('\n').map(x=>x.trim()).filter(Boolean):[]};
const card0=s=>String(s||'').replace(/^…\s*/,'… ');
const names=l=>l.map(nm).join(', ');
const secs=k=>({q:st.q&&typeof st.q==='object'?st.q.m+st.q.i:st.q,k});

/* ---------- content that the phones only store as a number ---------- */
let WC=null;const W0=()=>{if(!WC){WC=[];['animal','object','food','place','sport','job','winter','action'].forEach(c=>['e','m','h'].forEach(l=>((QC_WORDS[c]||{})[l]||'').split(';').filter(Boolean).forEach(x=>{const a=x.split('|');WC.push([a[1]||a[0],a[0],a[2]||a[1]||a[0]][li])})))}return WC};
const panWord=k=>{const [c,l,i]=String(k).split('|'),x=(((QC_WORDS[c]||{})[l]||'').split(';').filter(Boolean)[+i]||'').split('|');return [x[1]||x[0],x[0],x[2]||x[1]||x[0]][li]||''};
let EC=null;const EM=()=>EC||(EC=[window.EMOJI_NEW2,window.EMOJI_NEW,window.EMOJI].reduce((o,x)=>o.concat((x||'').trim().split('\n').filter(Boolean).map(l=>l.split('|'))),[]));
let GC=null;const GQ=()=>GC||(GC=GUESS.trim().split('\n').map(l=>l.split('|')));
const EK={s:['Welcher Song?','Hangi şarkı?','Which song?'],f:['Welcher Film, welche Serie?','Hangi film ya da dizi?','Which film or series?'],w:['Welcher Begriff?','Hangi kelime?','Which word?'],t:['Welche türkische Serie?','Hangi Türk dizisi?','Which Turkish series?'],g:['Welches Spiel?','Hangi oyun?','Which game?'],a:['Welcher Anime?','Hangi anime?','Which anime?'],p:['Wer ist das?','Bu kim?','Who is it?'],c:['Welche Figur?','Hangi karakter?','Which character?'],l:['Welcher Ort?','Neresi?','Which place?'],m:['Welche Marke oder App?','Hangi marka ya da uygulama?','Which brand or app?'],e:['Was isst oder trinkt man da?','Ne yiyip içiyoruz?','What food or drink?'],b:['Welcher Beruf?','Hangi meslek?','Which job?']};
const hotQ=()=>{const b=HOT[L].trim().split('\n'),x=(window.HOT_M||{})[L]||{},m=st.mood;return m==='f'?b.filter((_,i)=>i!==21):(m==='c'||m==='x')&&x[m]?x[m].split('\n').concat(b.filter((_,i)=>i>52||i%5===0)):b};
const todQ=(k,sp)=>((TOD_CARDS[L]||TOD_CARDS.de)[k+sp]&&/^pk_/.test(sp)?[k+sp]:{mild:[k],frech:[k,k+'w'],c:[k+'c',k],x:[k+'x',k+'w']}[sp]||[k]).reduce((o,d)=>o.concat(((TOD_CARDS[L]||TOD_CARDS.de)[d]||'').trim().split('\n')),[]).map(x=>x.trim()).filter(Boolean);
const bombT=p=>!p?'':p.ty==='sit'?(TV_SIT[L]||TV_SIT.de)[p.v]:p.ty==='cat'?t('bCat',{c:QC_CATS[p.v]?QC_CATS[p.v][[1,0,2][li]]:p.v}):t(p.ty==='start'?'bStart':'bSyl',{c:p.v});
const slfC=id=>TV_CAT.find(c=>c[0]===id)||[id,'•',id,id,id];
const pretty=v=>v.toLocaleString(X3('de-AT','tr-TR','en-GB'),{maximumFractionDigits:2});

/* ---------- one view per game: k = key of the scene (a new key animates in), rd = text for the pill, s = stage, b = side ---------- */
const G={
imp(){const l=ids(),nd=l.filter(on);
  if(st.phase==='role')return {k:'role',s:hero('imp')+big(t('rolW'))+sub(t('phones'))+dots(l,i=>(st.seen||{})[i]),b:board(st.sc)};
  if(st.phase==='talk')return {k:'talk',s:`<div class="hd">${av(st.starter,170)}</div><div style="height:26px"></div>`+big(t('talk'),130)+sub(t('starts',{n:nm(st.starter)}),'y')+(st.time?timer(st.t0+st.time*1000,st.time*1000):''),b:board(st.sc,{now:st.starter})};
  if(st.phase==='vote')return {k:'vote',s:hero('imp')+big(t('whoI'))+sub(t('voted',{a:cnt(st.votes,nd),b:nd.length}))+dots(l,i=>(st.votes||{})[i]),b:board(st.sc)};
  const r=st.res||{},im=(st.imps||[]).filter(has),w=st.w||{};
  return {k:'res',s:(im.length?`<div class="hd pop">${im.map(i=>av(i,200)).join('')}</div><div style="height:28px"></div>`:hero('imp'))+big(t(r.caught?'caught':'fooled'),100)+sub(im.length?names(im):t('noImp'),'y')+`<div class="list"><span>${esc(t('wordW'))}: ${esc(w[L]||w.de||w.tr||'')}</span></div>`,b:board(st.sc,{gain:st.gain})}},
pan(){const tm=st.mode==='t',a=st.actor,tn=i=>tm?t(i?'teamB':'teamA'):nm((st.teams[i]||[])[0]);
  const b=side(t('board'),(st.teams||[]).map((x,i)=>({k:'t'+i,n:tn(i),v:(st.sc||[])[i]||0,av:tm?'':av(x[0],56),now:i===st.ti})));const rd=t('rr',{n:Math.floor(st.turn/st.teams.length)+1,r:Math.round(st.total/st.teams.length)});
  if(st.phase==='ready')return {k:'ready'+st.turn,rd,s:who(a,280)+big(t('ready',{n:nm(a)}))+(tm?sub(tn(st.ti),'y'):''),b};
  if(st.phase==='play')return {k:'play'+st.turn,rd,s:who(a,210)+big(t('acts',{n:nm(a)}),92)+sub(t('guessIt'))+timer(st.end,st.dur,st.cdAt+2400)+`<div class="list"><span class="ok" data-k="h${(st.log||[]).length}">${esc(t('hits',{n:(st.log||[]).filter(x=>x.ok).length}))}</span></div>`,b};
  return {k:'end'+st.turn,rd,s:eb(tm?tn(st.ti)+' · '+nm(a):nm(a))+big(t('timeUp'))+sub(t('hits',{n:(st.log||[]).filter(x=>x.ok).length}),'gr')+`<div class="list">${(st.log||[]).slice(-16).map(x=>`<span class="${x.ok?'ok':'no'}">${esc(panWord(x.k))}</span>`).join('')}</div>`,b}},
emoji(){const q=EM()[st.q]||[],ok=st.ok||{},l=Object.keys(ok).filter(has).sort((a,b)=>ok[a]-ok[b]),nd=ids().filter(on),rd=t('rr',{n:st.n,r:st.rounds}),n=[...String(q[1]||'').replace(/[\uFE0F\u200D]/g,'')].length;
  const c=a=>`<div class="card" style="background:rgba(${['255,159,10','138,92,255','255,55,95','30,144,255','0,184,148','214,58,249'][st.pal||0]},.42)">${eb((EK[q[0]]||[])[li])}<div class="em" style="font-size:${n<4?210:n<6?160:120}px">${esc(q[1])}</div>${a||''}</div>`;
  if(st.phase==='q')return {k:'q'+st.n,rd,s:c()+dots(ids(),i=>ok[i])+sub(t('solved',{a:l.length,b:nd.length})),b:board(st.sc)};
  const g={};l.forEach((i,k)=>g[i]=[3,2][k]||1);return {k:'r'+st.n,rd,s:c(`<div style="height:20px"></div>`+big(q[2+li],96))+sub(l.length?t('first',{n:nm(l[0])}):t('nobody'),l.length?'gr':''),b:board(st.sc,{gain:g})}},
guess(){const q=GQ()[st.q]||[],u=q[1+li]||'',yr=/^(jahr|yıl|year)$/i.test(u),f=v=>yr?String(v):pretty(v),rd=t('qq',{n:st.n,r:st.rounds}),nd=ids().filter(on),a=st.a||{},LK=GUESS_LOOK,gd=LK.gold(st.q,st.n,st.rounds),pt=gd?2:1;
  if(st.phase==='q')return {k:'q'+st.n,rd,s:card(t('unit',{u})+(gd?' · '+t('dbl'):''),q[4+li]).replace(/background:rgba\([^)]*\)/,'background:linear-gradient(155deg,rgb('+LK.col(st.q,st.n,st.rounds).join('),rgb(')+'))'+(gd?';color:#2b1400':'')).replace('class="eb"',gd?'class="eb" style="color:#2b1400"':'class="eb"')+dots(ids(),i=>a[i]!=null)+sub(t('sent',{a:cnt(a,nd),b:nd.length})),b:board(st.sc)};
  const w=st.win||[],g={};w.forEach(i=>g[i]=pt);const l=ids().filter(i=>a[i]!=null).sort((x,y)=>Math.abs(a[x]-q[0])-Math.abs(a[y]-q[0]));
  return {k:'r'+st.n,rd,s:`<p class="eb" style="max-width:1100px">${esc(q[4+li])}</p><div class="pop" style="font-size:150px;font-weight:800;line-height:1.15;color:#ffd84d">${esc(f(+q[0]))} <span style="font-size:60px;color:#fff">${esc(yr?'':u)}</span></div>`+sub(w.length?t('near',{n:names(w)}):l.length?'':t('noGuess'),'gr')+`<div class="list">${l.slice(0,10).map(i=>`<span class="${w.includes(i)?'ok':''}">${esc(nm(i))}: ${esc(f(a[i]))}</span>`).join('')}</div>`,b:board(st.sc,{gain:g})}},
hot(){const h=ids(),s=st.order[st.i%st.order.length],rd=t('rr',{n:Math.floor(st.i/st.order.length)+1,r:st.rounds}),b=side(t('board'),h.map(i=>({k:i,n:nm(i),v:(st.a||{})[i]||0,av:av(i,Math.min(62,Math.floor(770/Math.max(9,h.length))-14)),now:i===s})));
  if(st.phase==='w')return {k:'w'+st.i,rd,s:who(s,290)+big(t('seat',{n:nm(s)}),92),b};
  return {k:'q'+st.i,rd,s:`<div class="hd">${av(s,120)}<p class="eb">${esc(t('seat',{n:nm(s)}))}</p></div><div style="height:26px"></div><div data-k="c${st.q}">${card('',hotQ()[st.q]||'')}</div>`+timer(st.end,st.time*1000)+sub(t('seatA',{a:(st.a||{})[s]||0,k:(st.k||{})[s]||0})),b}},
never(){const h=ids().filter(i=>(st.hit||{})[i]);return {k:'q'+st.n+secs().q,rd:t('round',{n:st.n}),s:card(t('neverP'),card0(lines(NEVER_CARDS,st.q.m)[st.q.i]))+(h.length?`<div class="dots">${h.map(i=>`<div class="d on pop" data-k="${i}" style="transform:none">${av(i,100)}</div>`).join('')}</div>`+sub(h.length>1?t('didN',{a:h.length}):t('did',{n:nm(h[0])}),'y'):sub(t('reads',{n:nm(st.reader)}))),b:hearts(st.lv,st.lives||5,st.reader)}},
rather(){const q=card0(lines(RATHER_CARDS,st.q.m)[st.q.i]),rd=t('rr',{n:st.n,r:st.rounds}),nd=ids().filter(on);
  if(st.phase==='q')return {k:'q'+st.n+secs().q,rd,s:card(t('ratherP'),q)+sub(t('reads',{n:nm(st.reader)})),b:board(st.sc,{now:st.reader})};
  if(st.phase==='vote')return {k:'v'+st.n,rd,s:card(t('ratherP'),q)+dots(ids(),i=>(st.votes||{})[i])+sub(t('voted',{a:cnt(st.votes,nd),b:nd.length})),b:board(st.sc)};
  const r=st.res||{},top=(r.top||[]).filter(has),g={};top.forEach(i=>g[i]=1);const l=ids().filter(i=>(r.c||{})[i]).sort((a,b)=>r.c[b]-r.c[a]).map(i=>[i,r.c[i],top.includes(i)]);
  return {k:'r'+st.n,rd,s:`<p class="eb" style="max-width:1100px">${esc(t('ratherP')+' '+q.replace(/^… /,''))}</p><div style="height:16px"></div>`+big(top.length===1?t('got',{n:nm(top[0])}):t('tie'),84)+bars(l),b:board(st.sc,{gain:g})}},
lie(){const q=st.mode==='quick',w=st.teller,o=(st.order||[]).length||1,rd=t('rr',{n:Math.floor(st.i/o)+1,r:st.rounds}),tp=lines(LIE,q?'story':'list')[st.tp]||'',vs=ids().filter(i=>i!==w),nd=vs.filter(on);
  if(st.phase==='prep')return {k:'p'+st.i,rd,s:who(w,220)+`<p class="eb">${esc(t('prep',{n:nm(w)}))}</p><div style="height:20px"></div><div data-k="t${st.tp}">${big(tp,84)}</div>`,b:board(st.sc,{now:w})};
  const done=st.phase==='res',ans=q?'':`<div class="st3">${(st.ans||['','','']).map((a,i)=>`<div class="${done?(i===st.lie?'no':'ok'):''}"><b>${i+1}</b><span>${esc(a||t('stm',{n:i+1}))}</span></div>`).join('')}</div>`,head=`<div class="hd">${av(w,110)}<p class="eb" style="max-width:860px;text-align:left">${esc(t('tells',{n:nm(w)}))}: ${esc(tp)}</p></div>`;
  if(!done)return {k:'v'+st.i,rd,s:head+`<div style="height:22px"></div>`+big(t(q?'lieQ':'lieC'),88)+ans+dots(vs,i=>(st.votes||{})[i]!=null)+sub(t('voted',{a:cnt(st.votes,nd),b:nd.length})),b:board(st.sc,{now:w})};
  const r=st.res||{},ri=(r.right||[]).filter(has),g={};ri.forEach(i=>g[i]=1);if(r.fooled)g[w]=r.fooled;
  return {k:'r'+st.i,rd,s:head+`<div style="height:22px"></div>`+(q?`<div class="pop">${big(t(st.truth?'wasT':'wasL'),110)}</div>`:ans)+sub(ri.length?t('right',{n:names(ri)}):t('noRight'),'gr'),b:board(st.sc,{gain:g,now:w})}},
wave(){const c=((WAVE[L]||WAVE.de).trim().split('\n')[st.card]||'|').split('|'),tn=wTn,x=st,p=x.psy;
  const b=x.solo?side(t('board'),(x.order||[]).filter(has).map(i=>({k:i,n:nm(i),v:(x.ps2||{})[i]||0,av:av(i,54),now:i===p}))):side(t('board'),(x.tm||[0,1]).map((_,i)=>({k:'t'+i,n:tn(i),v:(x.sc||[])[i]||0,now:i===x.team})));
  if(x.phase==='secret')return {k:'s'+x.seq,s:who(p,270)+big(t('clue',{n:nm(p)}),92)+(x.solo?'':sub(tn(x.team),'y')),b};
  const pt=(v,r)=>{const a=Math.PI*(1-v);return (500+r*Math.cos(a)).toFixed(1)+' '+(520-r*Math.sin(a)).toFixed(1)},wedge=(a,z,col)=>`<path d="M500 520L${pt(Math.max(0,a),450)}A450 450 0 0 1 ${pt(Math.min(1,z),450)}Z" fill="${col}"/>`,rv=x.phase==='reveal',tg=x.target;
  const dial=`<svg data-k="dial" width="1000" height="570" viewBox="0 0 1000 570"><path d="M30 520A470 470 0 0 1 970 520Z" fill="#241c46" stroke="rgba(255,255,255,.35)" stroke-width="8"/>${rv?wedge(tg-.13,tg+.13,'#ffb020')+wedge(tg-.08,tg+.08,'#ff2d8f')+wedge(tg-.03,tg+.03,'#c6ff3d'):''}<g style="transform:rotate(${((x.needle-.5)*180).toFixed(2)}deg);transform-origin:500px 520px;transition:transform .16s linear"><path d="M500 520L500 92" stroke="#ff5a5a" stroke-width="13" stroke-linecap="round"/><circle cx="500" cy="96" r="19" fill="#ff5a5a" stroke="#fff" stroke-width="6"/></g><circle cx="500" cy="520" r="42" fill="#fff"/></svg><div class="two" style="margin-top:6px"><div style="font-size:46px;font-weight:800">${esc(c[0])}</div><div style="font-size:46px;font-weight:800">${esc(c[1])}</div></div>`;
  const r=x.res||{};const say=x.phase==='guess'?(x.solo?t('setsS'):t('sets',{t:tn(x.team)})):x.phase==='side'?t('side',{t:tn(wNx(x))}):t('pts',{p:r.p||0,t:x.solo?nm(p):tn(x.team)})+(r.sp?' · '+t('pts',{p:1,t:tn(wNx(x))}):'');
  return {k:'d'+x.card,s:dial+`<p class="sub${rv?' gr':' y'}" style="font-size:42px">${esc(say)}</p>`,b}},
tod(){const c=st.cur,sp=st.spin,b=board(st.sc,{now:c});
  if(st.phase==='choose'){if(sp&&spinLeft(sp)>0)return {k:'sp'+sp.id,s:eb(t('spin'))+`<div class="reel" data-live data-k="reel${sp.id}" style="margin-top:40px"></div>`,b:board(st.sc)};
    return {k:'c'+(st.i||0)+c,s:who(c,290)+big(nm(c),130)+sub(t('tod'),'y'),b}}
  const tr=st.k==='t',txt=todQ(tr?'t':'p',st.spice)[st.ci]||'';
  if(st.phase==='pen'&&st.pen)return pen(st.pen,st.pen.target,c,b);
  return {k:'k'+st.k+st.ci,s:`<div class="hd">${av(c,120)}<div class="big" style="font-size:64px">${esc(nm(c))}</div></div><div style="height:30px"></div>`+card(t(tr?'truth':'dare'),txt),b}},
take(){const q=lines(TAKES,st.q.m)[st.q.i]||'',rd=t('rr',{n:st.n,r:st.rounds}),nd=ids().filter(on),V=st.votes||{};
  if(st.phase==='q')return {k:'q'+st.n+secs().q,rd,s:card('',q)+dots(ids(),i=>V[i]!=null)+sub(t('voted',{a:cnt(V,nd),b:nd.length})),b:board(st.sc)};
  const l=ids().filter(i=>V[i]!=null),y=l.filter(i=>V[i]===1),n=l.filter(i=>V[i]!==1),p=l.length?Math.round(y.length/l.length*100):0,eq=y.length===n.length,mj=y.length>n.length?y:n,mi=y.length>n.length?n:y,g={};if(!eq)mj.forEach(i=>g[i]=1);const nmS=st.names!==false;
  return {k:'r'+st.n,rd,s:big(q,84)+`<div class="tk"><u style="transform:scaleX(${p/100})"></u><b>👍 ${p}%</b><b>${100-p}% 👎</b></div>`+(nmS?`<div class="two"><div>${esc(names(y))}</div><div>${esc(names(n))}</div></div>`:'')+sub(eq?t('split'):!mi.length?t('allOne'):nmS?t(mi.length>1?'expl':'expl1',{n:names(mi)}):t('minor'),'y'),b:board(st.sc,{gain:nmS?g:null})}},
chain(){const c=(BLITZ.cats[L]||BLITZ.cats.de).trim().split('\n')[st.c]||'',al=ids().filter(i=>(st.lv||{})[i]>0),n=al[(al.indexOf(st.cur)+1)%Math.max(1,al.length)],b=hearts(st.lv,st.lives,st.cur);
  if(st.dead)return {k:'x'+st.seq,s:`<div class="pop" style="font-size:220px;line-height:1.1">💥</div>`+big(t((st.lv||{})[st.cur]>0?'lost':'outL',{n:nm(st.cur)}),104),b};
  return {k:'c'+st.c,s:eb(t('cat'))+big(c,120)+`<div style="height:44px"></div>`+who(st.cur,200)+big(t('turn',{n:nm(st.cur)}),80)+timer(st.t0+st.dur,st.dur)+(al.length>1?sub(t('then',{n:nm(n)})):''),b}},
slf(){const x=st,l=ids(),rd=t('rr',{n:(x.ri||0)+1,r:x.rounds}),b=board(x.tot),wd=(u,c)=>String((((x.ans||{})[u]||{}).w||[])[c]||'').trim();
  if(x.phase==='roll')return {k:'roll'+x.ri,rd,s:`<div class="let beat">?</div>`+big(t('stop',{n:nm(x.picker)}),80),b:board(x.tot,{now:x.picker})};
  if(x.phase==='write'){const dn=now()>x.end;return {k:'w'+x.ri,rd,s:`<p class="eb">${esc(t('letter'))}</p><div class="let pop">${esc(x.letter)}</div>`+big(dn?t('collect'):x.stopBy?t('stopT',{n:nm(x.stopBy)}):t('write'),76)+`<div class="list">${(x.cats||[]).map(c=>`<span>${slfC(c)[1]} ${esc(slfC(c)[2+li])}</span>`).join('')}</div>`+(dn?'':x.stopBy?`<div data-k="st">${timer(x.end,10000)}</div>`:timer(x.end,x.time*1000,x.t0+3000)),b}}
  if(x.phase==='review'){const u=x.rv.o[x.rv.i];return {k:'v'+x.ri+u,rd,s:`<div class="hd">${av(u,110)}<div class="big" style="font-size:64px">${esc(t('rev',{n:nm(u)}))}</div></div><div class="st3">${(x.cats||[]).map((c,ci)=>{const w=wd(u,ci),v=((((x.votes||{})[u])||{})[ci])||{};let up=0,no=0;for(const k in v){if(v[k]>0)up++;else if(v[k]<0)no++}return `<div style="min-height:80px;margin-bottom:12px;font-size:32px${w?'':';opacity:.45'}"><b style="background:rgba(255,255,255,.16)">${slfC(c)[1]}</b><span><small style="font-size:22px;opacity:.65;display:block">${esc(slfC(c)[2+li])}</small>${esc(w||'–')}</span>${w?`<span style="flex:none">👍 ${up}  👎 ${no}</span>`:''}</div>`}).join('')}</div>`,b:board(x.tot,{now:u})}}
  const rp=x.rp||{},sm=u=>[0,1,2,3,4,5].reduce((s,c)=>s+(+(rp[u]||[])[c]||0),0),g={};l.forEach(i=>{const s=sm(i);if(s)g[i]=s});
  return {k:'s'+x.ri,rd,s:eb(t('letter')+' '+x.letter)+`<div style="height:22px"></div><div class="tb">${l.slice().sort((a,z)=>sm(z)-sm(a)).slice(0,8).map(u=>`<div class="r"><b>${esc(nm(u))}</b>${(x.cats||[]).map((c,ci)=>{const p=+(rp[u]||[])[ci]||0;return `<span class="c${p?'':' z'}"><em>${esc(wd(u,ci)||'–')}</em><small>${p}</small></span>`}).join('')}<span class="s">+${sm(u)}</span></div>`).join('')}</div>`,b:board(x.tot,{gain:g})}},
draw(){const l=ids(),a=st.order[st.i%st.order.length],ok=st.ok||{},w=Object.keys(ok).filter(has).sort((x,y)=>ok[x]-ok[y]),rd=t('rr',{n:Math.floor(st.i/st.order.length)+1,r:st.rounds}),o=l.filter(i=>i!==a);
  if(st.phase==='p')return {k:'p'+st.i,rd,s:who(a,270)+big(t('picks',{n:nm(a)}),92),b:board(st.sc,{now:a})};
  const r=st.phase==='r',g={};if(r){w.forEach((i,k)=>g[i]=[3,2][k]||1);if(w.length)g[a]=Math.min(3,w.length)}
  return {k:'d'+st.i,rd,s:`<div class="drw"><div class="cv" data-live data-k="cv"><canvas id="cv" width="640" height="768"></canvas></div><div class="inf">${r?`${eb(t('was'))}<div data-k="w" class="pop" style="margin-top:14px">${big(W0()[st.w]||'',92)}</div>${sub(w.length?t('first',{n:nm(w[0])}):t('nobody'),w.length?'gr':'')}`:`${av(a,130)}<div style="height:22px"></div>${big(t('draws',{n:nm(a)}),72)}${timer(st.end,st.time*1000)}${dots(o,i=>ok[i])}${sub(t('solved',{a:w.length,b:o.filter(on).length}))}`}</div></div>`,b:board(st.sc,{gain:g,now:a})}},
wolf(){const d=st.dead||{},l=ids(),al=l.filter(i=>!d[i]),n=l.length,b=side(t('plist'),l.map(i=>({k:i,n:nm(i),v:0,t:d[i]?'✕':'',av:av(i,Math.min(62,Math.min(92,Math.floor(770/Math.max(1,n)))-14)),out:!!d[i]})),{keep:1}),rd=t('night',{n:st.n});
  if(st.phase==='n')return {k:'n'+st.n,rd,s:hero('wolf')+big(t('night',{n:st.n}),130)+sub(t('phones')),b};
  if(st.phase==='m')return {k:'m'+st.n,rd,s:st.kill?who(st.kill,250)+big(t('gone',{n:nm(st.kill)})):`<div style="font-size:220px;line-height:1.2">🎉</div>`+big(t('safe')),b};
  if(st.phase==='d'){const c={};Object.keys(st.v||{}).forEach(u=>{const x=st.v[u];if(al.includes(u)&&al.includes(x))c[x]=(c[x]||0)+1});const vl=al.filter(i=>c[i]).sort((x,y)=>c[y]-c[x]).map(i=>[i,c[i]]),nd=al.filter(on);
    return {k:'d'+st.n,rd,s:big(t('vote'),100)+(vl.length?bars(vl):sub(t('talk'),'y'))+sub(t('voted',{a:cnt(st.v,nd),b:nd.length}))+(st.end?timer(st.end,st.time*1000):''),b}}
  return {k:'o'+st.n,rd,s:st.out?who(st.out,250)+big(t('out',{n:nm(st.out)})):`<div style="font-size:220px;line-height:1.2">🤝</div>`+big(t('none')),b}},
bomb(){const p=bombT(st.pr),b=hearts(st.lv,st.lives,st.h),rd=t('round',{n:st.r});
  if(st.phase==='ready'||(st.phase==='tick'&&now()<st.litAt))return {k:'r'+st.r,rd,s:hero('bomb')+big(p,92)+sub(t('lit',{n:nm(st.h)}),'y'),b};
  if(st.phase==='tick')return {k:'t'+st.r,rd,s:`<div class="hd">${hero('bomb','beat')}<div style="width:300px">${who(st.h,230)}</div></div>`+big(t('has',{n:nm(st.h)}),96)+sub(p),b};
  return {k:'b'+st.r,rd,s:`<div class="pop" style="font-size:230px;line-height:1.15">💥</div>`+big(t((st.lv||{})[st.loser]>0?'lost':'outL',{n:nm(st.loser)}),104),b}}
};
/* the penalty wheel (Truth or Dare, and after any game) */
function pen(p,target,id,b){const row=target!=null&&p.idxs&&((((KK_PEN[L]||KK_PEN.de)[p.tier]||'').trim().split('\n'))[p.idxs[target]]||'').split('|');
  const wait=target!=null&&penLeft(p.sid)>0;return {k:'pen'+(row&&row[2]&&!wait?1:0),s:who(id,190)+eb(t('pen',{n:nm(id)}))+`<div style="height:26px"></div>`+(row&&row[2]&&!wait?`<div class="pop"><div style="font-size:130px;line-height:1.2">${esc(row[0])}</div>${big(row[1],84)}</div>`+sub(row[2]):big(t('penS'),84)),b:b||''}}
let penSid=null,penAt=0;const penLeft=s=>{if(penSid!==s){penSid=s;penAt=Date.now()+5200;setTimeout(paint,5250)}return penAt-Date.now()};
/* the phones show a wheel or bottle first: the TV shuffles the names meanwhile and does not give the result away */
let spinId=null,spinAt=0;const spinLeft=sp=>{if(spinId!==sp.id){spinAt=spinId===null&&!seen?0:Date.now()+4200;spinId=sp.id;if(spinAt)setTimeout(paint,4250)}return spinAt-Date.now()};
let seen=false;

/* ---------- result ---------- */
function result(){const g=st.g;let l=[],title='',f=v=>v+' ★';
  if(g==='wolf'){const d=st.dead||{},w=ids().some(i=>!d[i]&&(st.r||{})[i]==='wolf');title=t(w?'wolfW':'wolfV');const ic={wolf:L==='tr'?'🧛':'🐺',seer:'🔮',guard:'🛡️',vil:'🧑‍🌾'};
    return {title,grid:ids().map(i=>`<div class="pp" style="width:200px;margin:0 14px 30px">${av(i,140)}<b style="font-size:29px">${esc(nm(i))}</b><span style="font-size:58px;line-height:1.3">${ic[(st.r||{})[i]]||ic.vil}</span></div>`).join('')}}
  if(g==='pan')l=st.teams.map((x,i)=>({n:st.mode==='t'?t(i?'teamB':'teamA'):nm(x[0]),v:(st.sc||[])[i]||0,av:x.filter(has).slice(0,3)}));
  else if(g==='wave'&&!st.solo)l=(st.tm||[]).map((m,i)=>({n:wTn(i),v:(st.sc||[])[i]||0,av:(m||[]).filter(has).slice(0,3)}));
  else{const sc=g==='wave'?st.ps2:g==='slf'?st.tot:g==='never'||g==='chain'||g==='bomb'?st.lv:g==='hot'?st.a:st.sc;if(g==='never'||g==='chain'||g==='bomb')f=v=>'❤️ '+v;l=ids().map(i=>({n:nm(i),v:(sc||{})[i]||0,av:[i]}))}
  l.sort((a,b)=>b.v-a.v);const top=l.filter(x=>x.v===(l[0]||{}).v);title=top.length>1||!l.length?t('tie'):t('won',{n:top[0].n});let r=0,lv=null;l.forEach((x,i)=>{if(x.v!==lv){r=i+1;lv=x.v}x.r=r});return {title,l,f}}
function overV(){const o=result(),l=o.l||[],pod=l.length>1?[l[1],l[0],l[2]].filter(Boolean):l,H={1:210,2:170,3:140};
  const col=['#ffd84d','#ff2d87','#22d3ff','#7b2cff','#30d158'];let cf='';for(let i=0;i<26;i++)cf+=`<i class="cf" style="left:${(i*73)%1880}px;background:${col[i%5]};animation-delay:${((i*37)%22)/10}s"></i>`;
  return `<div class="main over in" data-k="over${st.g}${st.seq}"><p class="eb">${esc(t('over'))} · ${esc(gName(st.g))}</p><div style="height:14px"></div>${big('🏆 '+o.title,92)}${o.grid?`<div class="ppl" style="justify-content:center;max-width:1700px">${o.grid}</div>`:
   `<div class="pod">${pod.map(x=>`<div class="c${x.r===1?' w':''}"><div style="display:flex">${x.av.map((i,k)=>`<div style="margin-left:${k?-34:0}px">${av(i,Math.round((x.r===1?180:140)*(x.av.length>1?.72:1)))}</div>`).join('')}</div><div class="n">${esc(x.n)}</div><div class="s" style="height:${H[x.r]||140}px">${x.r}<small>${esc(o.f(x.v))}</small></div></div>`).join('')}</div>${l.length>3?`<div class="list" style="max-width:1700px;margin-top:30px">${l.slice(3,15).map(x=>`<span>${x.r}. ${esc(x.n)}  ${esc(o.f(x.v))}</span>`).join('')}</div>`:''}`}</div><div data-k="cf${st.g}${st.seq}">${cf}</div>`}

/* ---------- frame, pairing, lobby ---------- */
const now=()=>KO.now();
const top=(g,rd)=>`<div class="top"><img class="ic" src="${g?art(g):'icons/original.png'}" alt=""><span>${esc(g?gName(g):'Känks TV')}</span><span class="sp"></span>${rd?`<span class="pill">${esc(rd)}</span>`:''}${roomC?`<span class="pill"><i></i>${esc(KO.players(R).filter(p=>p.on).length===1?t('one'):t('players',{n:KO.players(R).filter(p=>p.on).length}))}</span><span class="pill y">${esc(roomC)}</span>`:''}</div>`;
/* the QR code as a real picture with its own white border: some TVs invert drawn codes in their dark mode */
const qrC={};const qr=u=>{if(qrC[u])return qrC[u];try{const q=qrcode(0,'M');q.addData(u);q.make();const n=q.getModuleCount(),z=Math.max(4,Math.floor(400/(n+6))),c=document.createElement('canvas');c.width=c.height=(n+6)*z;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#000';for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(q.isDark(a,b))x.fillRect((b+3)*z,(a+3)*z,z,z);return qrC[u]=c.toDataURL('image/png')}catch(e){return ''}};
function pairV(msg){return `<div class="top"><img class="ic" src="icons/original.png" alt=""><span>Känks TV</span><span class="sp"></span><span class="pill">${esc(msg||t('wait'))}</span></div><div class="main pair" data-k="pair"><div class="l"><h1>${esc(X3('Spielt groß.','Büyük oynayın.','Play big.'))}</h1><p class="lead">${esc(t('tag'))}</p><div class="steps"><div><b>1</b><span>${esc(t('s1'))}</span></div><div><b>2</b><span>${esc(t('s2'))}</span></div><div><b>3</b><span>${esc(t('s3'))}</span></div></div>${document.fullscreenElement||!document.documentElement.requestFullscreen?'':`<p class="lead" style="font-size:28px">${esc(t('full'))}</p>`}</div>
  <div class="box"><p>${esc(t('tvc'))}</p><div class="code">${esc(myCode||'······')}</div>${myCode?`<img class="qr" src="${qr(new URL('lobby.html?tv='+myCode,location.href).href)}" alt="">`:'<div class="qr"></div>'}</div></div>`}
function lobbyV(){const ps=KO.players(R),g=R.meta&&R.meta.game,go=R.meta&&R.meta.status!=='lobby',n=ps.length,s=n<=5?150:n<=10?112:84,w=n<=5?210:n<=10?190:146;
  return top('')+`<div class="main lob" data-k="lob"><div class="l"><p class="eb">${esc(t('lobby'))}</p><div class="code">${esc(roomC)}</div>${g&&TINT[g]?`<div class="gm in" data-k="g${g}"><img src="${art(g)}" alt=""><b><small>${esc(t(go?'soon':'next'))}</small>${esc(gName(g))}</b></div>`:`<div class="gm" data-k="g0"><b>${esc(t('pick'))}</b></div>`}<div class="ppl">${ps.slice(0,21).map(p=>`<div class="pp pop${p.on?'':' off'}" data-k="${p.id}" style="width:${w}px;margin:0 0 26px">${av(p.id,s)}<b style="font-size:${n<=10?30:24}px">${esc(p.name)}</b></div>`).join('')}</div></div><div class="box"><img class="qr" src="${qr(KO.shareUrl(roomC))}" alt=""><p style="margin-top:28px">${esc(t('join'))}</p></div></div>`}
let bgK='';const setBg=g=>{if(bgK===g)return;bgK=g;const c=TINT[g]||'123,44,255',d=TINT[g]?'123,44,255':'255,45,135';bg.style.background=`radial-gradient(60% 75% at 12% 8%,rgba(${c},.5),rgba(${c},0) 72%),radial-gradient(55% 65% at 95% 100%,rgba(${d},.3),rgba(${d},0) 72%),#0a0a12`};

let endT=0,q=0;function paint(){if(q)return;q=requestAnimationFrame(()=>{q=0;try{paint2()}catch(e){console.error(e);try{draw(lobbyV())}catch(x){}}})}
function paint2(){let h;
  if(!roomC||!R){setBg('');h=pairV(R===undefined&&roomC?'…':endT>Date.now()?t('ended'):'');draw(h);return}
  st=R.st;const play=st&&st.g&&R.meta&&R.meta.status!=='lobby',p=R.meta&&R.meta.pen;
  if(play&&st.g==='a18'){setBg('');draw(top('')+`<div class="main" data-k="a18"><div class="stage"><div style="font-size:200px;line-height:1.2">🔞</div>${big(t('a18'),92)}${dots((st.ids||[]).filter(has),i=>(st.ok||{})[i])}</div></div>`);return}
  if(!play||!G[st.g]){st=st||{};setBg((R.meta&&R.meta.game)||'');draw(lobbyV());seen=true;return}
  setBg(st.g);
  if(p&&p.pool&&p.pool[p.target]&&has(p.pool[p.target])){const v=pen(p,p.wt,p.pool[p.target]);draw(top(st.g)+`<div class="main" data-k="m"><div class="stage" data-k="${v.k}${p.id}">${v.s}</div></div>`);return}
  if(st.phase==='over'||st.phase==='win'||(st.g==='chain'&&st.fin&&st.dead&&finLeft(st.seq)<=0)){draw(top(st.g)+overV());seen=true;return}
  const v=G[st.g]();draw(top(st.g,v.rd)+`<div class="main" data-k="m"><div class="stage in" data-k="${esc(v.k)}">${v.s}</div>${v.b||''}</div>`);seen=true;
  if(st.g==='draw'&&st.phase!=='p')pic()}
let finK=null,finAt=0;const finLeft=k=>{if(finK!==k){finK=k;finAt=Date.now()+2200;setTimeout(paint,2250)}return finAt-Date.now()};

/* ---------- drawing: only the newest line is painted, finished lines are kept ---------- */
let pK='',pN=0,pB=null;function pic(){const c=document.getElementById('cv');if(!c)return;const W=640,k=st.i+':'+st.w+':'+(c._id||(c._id=Math.random()));
  const s=Object.keys(st.dr||{}).sort((a,b)=>a-b).map(x=>st.dr[x]).filter(Array.isArray),x=c.getContext('2d');
  if(!pB){pB=document.createElement('canvas');pB.width=W;pB.height=768}const b=pB.getContext('2d');
  if(pK!==k||s.length-1<pN){pK=k;pN=0;b.fillStyle='#fff';b.fillRect(0,0,W,768)}
  while(pN<s.length-1)KK_PAD.paint(b,W,s[pN++]);
  x.drawImage(pB,0,0);if(s.length)KK_PAD.paint(x,W,s[s.length-1])}

/* ---------- clocks: the bar is one single GPU animation, only the number changes ---------- */
function tick(){const n=now();
  document.querySelectorAll('.tm').forEach(e=>{const end=+e.dataset.end,dur=+e.dataset.dur||1,from=+e.dataset.from||0,k=end+':'+dur,b=e.firstChild,u=e.lastChild.firstChild,wait=from&&n<from,left=Math.max(0,Math.min(dur,end-n));
    const s=wait?String(Math.min(3,Math.ceil((from-n)/800))):left>=60000?Math.floor(Math.ceil(left/1000)/60)+':'+('0'+Math.ceil(left/1000)%60).slice(-2):String(Math.ceil(left/1000));if(b.textContent!==s)b.textContent=s;
    const low=!wait&&left<=10000&&dur>10000;if(e._l!==low){e._l=low;e.classList.toggle('low',low)}
    if(!wait&&e._k!==k){e._k=k;u.style.transition='none';u.style.transform=`scaleX(${left/dur})`;u.getBoundingClientRect();u.style.transition=`transform ${left}ms linear`;u.style.transform='scaleX(0)'}});
  const r=document.querySelector('.reel');if(r&&st&&st.spin){const pl=(st.spin.pool||[]).filter(has);if(pl.length){r._i=((r._i||0)+1)%pl.length;const i=pl[r._i];r.innerHTML=emo(`<div class="who">${av(i,280)}${big(nm(i),120)}</div>`)}}
  /* moments that pass without a message from a phone */
  if(st&&R&&((st.g==='slf'&&st.phase==='write'&&n>st.end&&e1!==st.end)||(st.g==='bomb'&&st.phase==='tick'&&n>=st.litAt&&e1!==st.litAt))){e1=st.g==='slf'?st.end:st.litAt;lastH='';paint()}}
let e1=0;setInterval(tick,200);

/* ---------- reactions from the phones ---------- */
let rx=null;const RXOK=['😂','🔥','😱','👏','😈','💀','❤️','🤯'];
function react(){const o=(R&&R.rx)||{};if(!rx){rx={};for(const k in o)rx[k]=o[k]&&o[k].at;return}
  for(const k in o){const r=o[k];if(!r||!r.e||rx[k]===r.at)continue;rx[k]=r.at;if(!RXOK.includes(r.e)||now()-r.at>8000||!has(k)||document.querySelectorAll('.fly').length>7)continue;
    const f=document.createElement('div');f.className='fly';f.style.left=(80+Math.random()*1200)+'px';f.innerHTML=emo(`${r.e}<small>${esc(nm(k))}</small>`);fl.appendChild(f);setTimeout(()=>f.remove(),3050)}}
const fl=document.createElement('div');document.body.appendChild(fl);fl.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;pointer-events:none;overflow:hidden';
const fitF=()=>{fl.style.transform=app.style.transform};fitF();addEventListener('resize',fitF);

/* ---------- connection ---------- */
async function boot(){D=await KO.db();myCode=KK.get('kk_tvcode','');
  /* our own 6-character code, kept on this TV */
  const ok=myCode&&(await D.get('codes/'+myCode))===KO.uid;
  if(!ok){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';for(let k=0;k<12;k++){const c=[...crypto.getRandomValues(new Uint32Array(6))].map(x=>A[x%A.length]).join('');if(!(await D.get('codes/'+c))){await D.set('codes/'+c,KO.uid);myCode=c;KK.set('kk_tvcode',c);break}}}
  let lastInv=0;D.watch('inv/'+KO.uid,v=>{const l=Object.keys(v||{}).map(k=>v[k]).filter(x=>x&&x.r&&now()-(x.at||0)<432e5).sort((a,b)=>(b.at||0)-(a.at||0));if(l[0]&&(l[0].at||0)!==lastInv){lastInv=l[0].at||0;if(l[0].r!==roomC)link(l[0].r)}});
  const n=document.createElement('div');n.className='net hide';n.textContent=t('net');fl.appendChild(n);let nt=0;D.onConn(c=>{clearTimeout(nt);if(c)n.classList.add('hide');else nt=setTimeout(()=>n.classList.remove('hide'),4000)});
  paint()}
function link(c){if(unR)unR();roomC=c;R=undefined;rx=null;seen=false;spinId=null;paint();
  unR=D.watch('rooms/'+c,v=>{if(c!==roomC)return;if(!v||!v.players||!v.meta){if(unR){unR();unR=null}roomC=null;R=null;endT=Date.now()+15000;setTimeout(paint,15100);paint();return}R=v;react();paint()})}
/* OK on the remote or a click: full screen */
const full=()=>{const e=document.documentElement;if(!document.fullscreenElement&&e.requestFullscreen){const p=e.requestFullscreen();if(p&&p.catch)p.catch(()=>{})}};addEventListener('click',full);addEventListener('keydown',e=>{if(e.key==='Enter')full()});document.addEventListener('fullscreenchange',()=>{lastH='';fit();fitF();paint()});
/* keep the TV awake where the browser allows it */
async function awake(){try{await navigator.wakeLock.request('screen')}catch(e){}}document.addEventListener('visibilitychange',()=>{if(!document.hidden)awake()});awake();
paint();const go=()=>boot().catch(e=>{console.error(e);R=null;roomC=null;draw(pairV('Offline'));setTimeout(()=>location.reload(),8000)});go();
})();
