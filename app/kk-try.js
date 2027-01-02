/* Känks 6.0 – "Try it": three quick taps that show how a game feels, instead of reading rules.
   One line per step: kind~title~card~button(s)~what happens. Kinds: tap, pick (tap a name), hold (press and hold the card), two (either button). */
(()=>{
const gid=(Object.entries(KK.GAMES||{}).find(([,f])=>f===location.pathname.split('/').pop())||[])[0],L=KK.lang();
const D={
de:{
rev:`tap~Azra nimmt einen Satz auf~🎙️ „Ich hab Hunger“~Rückwärts abspielen~„regnuh bah hci“ … jetzt ist Emre dran!
tap~Emre spricht das Kauderwelsch nach~🎙️ „regnuh bah ssi“~Umdrehen~„Iss hab Hunger“. Fast! +1 ★`,
take:`two~Du stimmst geheim ab~„Ananas gehört auf Pizza.“~👍 Stimme zu|👎 Nope~Keiner sieht, was du gewählt hast.
tap~So gespalten ist die Gruppe~👍 75 % · 25 % 👎~Wer war dagegen?~Emre ist in der Minderheit und muss sich erklären!`,
slf:`tap~Ein Buchstabe, alle schreiben~B~Los~Stadt: Berlin · Tier: Bär · Essen: Brot
tap~Wer fertig ist, drückt als Erstes~Alles ausgefüllt?~STOPP!~Jetzt haben alle anderen nur noch kurz Zeit. Seltene Wörter geben mehr Punkte.`,
hot:`tap~Azra sitzt auf dem heißen Stuhl~Was war dein peinlichster Moment?~Beantwortet~+1 ehrliche Antwort für Azra
two~Zu peinlich?~Welches Geheimnis kennt hier keiner?~Beantwortet|Kneifen~Kneifen zählt gegen dich. Wer am wenigsten kneift, gewinnt.`,
wave:`hold~Nur du siehst das Ziel~Kalt ········🎯·· Heiß~Karte gedrückt halten~Das Ziel ist ziemlich heiß. Sag einen Hinweis, z. B. „Sauna“.
tap~Dein Team stellt den Zeiger~„Sauna“ … eher rechts!~Aufdecken~Fast genau getroffen: 3 Punkte`,
bolt:`tap~Thema und Buchstabe~Tiere · K~„Känguru!“ rufen~Wer zuerst ein passendes Wort ruft, bekommt den Punkt.`,
guess:`tap~Alle schätzen laut~Wie hoch ist der Eiffelturm?~Auflösen~330 Meter!
pick~Wer war am nächsten dran?~Azra: 300 · Emre: 500 · Lena: 150~Azra|Emre|Lena~Azra bekommt den Punkt.`,
emoji:`tap~Was ist das?~👑🦁~Lösung zeigen~Der König der Löwen
pick~Wer hat’s zuerst gerufen?~👑🦁~Azra|Emre|Lena~+1 ★. So einfach geht’s.`,
lie:`hold~Nur Azra sieht die Rolle~Lüg! 🤥~Karte gedrückt halten~Azra muss jetzt eine erfundene Geschichte erzählen.
two~Azra: „Ich hab mal einen Promi getroffen.“~Glaubst du ihr?~Wahr|Gelogen~Es war gelogen! Wer richtig lag, bekommt einen Punkt.`,
chain:`tap~Thema: Obst. Du bist dran!~Apfel …~Gesagt – weiter~Schnell! Jetzt ist Emre dran.
tap~Die Zeit läuft ab …~3 … 2 … 1~Oh nein~Wem die Zeit ausgeht oder wer etwas wiederholt, verliert ein Leben.`,
rather:`tap~Alle zeigen gleichzeitig~Wer würde eher im Kino einschlafen?~3, 2, 1 – Zeigen!~Alle Finger gehen auf …
pick~Auf wen zeigen die meisten?~👉👉👉~Azra|Emre|Lena~Punkt! Am Ende seht ihr, wer am öftesten dran war.`,
never:`pick~Ich hab noch nie …~… eine ganze Pizza allein gegessen.~Azra|Emre|Lena~Erwischt! Ein Leben weg. Wer am Ende übrig bleibt, gewinnt.`,
who:`tap~Handy an die Stirn~🐧 Pinguin~Die anderen erklären~„Ein Vogel, der nicht fliegen kann …“
two~Weißt du’s?~🐧~Erraten|Weiter~So viele Begriffe wie möglich, bevor die Zeit um ist.`,
bomb:`tap~Die Bombe tickt!~Ein Wort mit K~„Kaffee!“ – weitergeben~Schnell zur nächsten Person!
tap~Tick … tick … tick …~💣~Weitergeben~💥 Bei wem sie hochgeht, der verliert ein Leben.`,
imp:`hold~Nur du schaust hin~Das Wort: Pizza~Karte gedrückt halten~Alle kennen das Wort. Nur der Impostor sieht „Du bist der Impostor“.
tap~Jeder sagt ein Wort dazu~„Käse“ · „rund“ · „lecker“?~Abstimmen~„Lecker“ klingt verdächtig …
pick~Wer ist der Impostor?~Zeigt gleichzeitig~Azra|Emre|Lena~Erwischt! Oder habt ihr den Falschen?`,
pan:`hold~Nur du siehst das Wort~Känguru~Karte gedrückt halten~Spiel es vor, ohne zu reden!
tap~Dein Team ruft: „Känguru!“~🦘~Erraten ✓~+1 Punkt. Weiter, bis die Zeit um ist.`,
tabu:`tap~Erklär dieses Wort~PIZZA · verboten: Käse, Teig~„Rund, aus Italien …“~Dein Team ruft: Pizza! +1
two~Ups, du hast „Käse“ gesagt~PIZZA · verboten: Käse~Psst!|Weiter~Verbotenes Wort: ein Punkt weg.`,
tod:`tap~Die Flasche dreht sich~🍾~Drehen~Sie zeigt auf … dich!
two~Was nimmst du?~Wahrheit oder Pflicht?~Wahrheit|Pflicht~Mach es – oder nimm die Strafe.`,
draw:`hold~Nur du siehst das Wort~Haus 🏠~Karte gedrückt halten~Jetzt malst du es. Ohne Reden, ohne Buchstaben.
pick~Wer ruft zuerst „Haus“?~🏠~Azra|Emre|Lena~2 Punkte fürs Erraten, 1 Punkt fürs Malen.`,
wolf:`hold~Nur du siehst deine Rolle~🐺 Werwolf~Karte gedrückt halten~Das darf keiner wissen!
pick~Nachts wählst du heimlich ein Opfer~🌙 Wen holst du?~Azra|Emre|Lena~Am Morgen ist die Person raus.
pick~Am Tag stimmen alle ab~☀️ Wer ist der Werwolf?~Azra|Emre|Lena~Sind alle Werwölfe weg, gewinnt das Dorf.`,
five:`tap~5 Sekunden. Los!~Nenn 3 Tiere mit Streifen~„Zebra, Tiger, Biene!“~Geschafft! +1 ★
two~Zu langsam?~Nenn 3 Eissorten~Geschafft|Nicht geschafft~Wenn nicht, darf die nächste Person klauen.`},
tr:{
rev:`tap~Azra bir cümle kaydeder~🎙️ “Çok acıktım”~Tersten çal~“mıtkıca koç” … sıra Emre’de!
tap~Emre ters sesleri taklit eder~🎙️ “mıtkıca koş”~Çevir~“Şok acıktım”. Az kaldı! +1 ★`,
take:`two~Gizlice oy verirsin~“Ananas pizzaya yakışır.”~👍 Katılıyorum|👎 Hayır~Ne seçtiğini kimse görmez.
tap~Grup bu kadar bölündü~👍 %75 · %25 👎~Kim karşıydı?~Emre azınlıkta kaldı, kendini savunmalı!`,
slf:`tap~Bir harf, herkes yazar~B~Başla~Şehir: Bursa · Hayvan: Balık · Yemek: Börek
tap~İlk bitiren basar~Hepsi dolu mu?~DUR!~Diğerlerinin çok az zamanı kaldı. Nadir kelimeler daha çok puan.`,
hot:`tap~Azra sıcak koltukta~En utanç verici anın neydi?~Cevapladı~Azra’ya +1 dürüst cevap
two~Çok mu utanç verici?~Burada kimsenin bilmediği sırrın ne?~Cevapladı|Pas~Pas aleyhine sayılır. En az pas geçen kazanır.`,
wave:`hold~Hedefi sadece sen görürsün~Soğuk ········🎯·· Sıcak~Kartı basılı tut~Hedef oldukça sıcak. Bir ipucu söyle, mesela „sauna“.
tap~Takımın ibreyi ayarlar~„Sauna“ … sağa doğru!~Göster~Neredeyse tam isabet: 3 puan`,
bolt:`tap~Konu ve harf~Hayvanlar · K~„Kanguru!“ diye bağır~İlk uygun kelimeyi söyleyen puanı alır.`,
guess:`tap~Herkes tahminini söyler~Eyfel Kulesi kaç metre?~Cevabı göster~330 metre!
pick~En yakın kimdi?~Azra: 300 · Emre: 500 · Lena: 150~Azra|Emre|Lena~Puan Azra’nın.`,
emoji:`tap~Bu ne?~👑🦁~Cevabı göster~Aslan Kral
pick~İlk kim bağırdı?~👑🦁~Azra|Emre|Lena~+1 ★. Bu kadar kolay.`,
lie:`hold~Rolü sadece Azra görür~Yalan söyle! 🤥~Kartı basılı tut~Azra şimdi uydurma bir hikâye anlatmalı.
two~Azra: „Bir kere bir ünlüyle tanıştım.“~Ona inanıyor musun?~Doğru|Yalan~Yalandı! Doğru bilen 1 puan alır.`,
chain:`tap~Konu: Meyve. Sıra sende!~Elma …~Söyledim – devam~Çabuk! Sıra Emre’de.
tap~Süre bitiyor …~3 … 2 … 1~Eyvah~Süresi biten ya da tekrar eden bir can kaybeder.`,
rather:`tap~Herkes aynı anda gösterir~Kim sinemada uyuyakalır?~3, 2, 1 – Göster!~Bütün parmaklar şunu gösteriyor …
pick~En çok kim gösterildi?~👉👉👉~Azra|Emre|Lena~Puan! Sonunda en çok kimin seçildiğini görürsünüz.`,
never:`pick~Daha önce hiç …~… koca bir pizzayı tek başıma yemedim.~Azra|Emre|Lena~Yakalandı! Bir can gitti. Sona kalan kazanır.`,
who:`tap~Telefon alnına~🐧 Penguen~Diğerleri anlatır~„Uçamayan bir kuş …“
two~Bildin mi?~🐧~Bildim|Geç~Süre bitmeden olabildiğince çok bil.`,
bomb:`tap~Bomba tik tak!~K ile bir kelime~„Kahve!“ – ver~Çabuk, sıradaki kişiye!
tap~Tik … tak … tik …~💣~Ver~💥 Kimde patlarsa bir can kaybeder.`,
imp:`hold~Sadece sen bak~Kelime: Pizza~Kartı basılı tut~Herkes kelimeyi bilir. Sadece impostor „Sen impostorsun“ görür.
tap~Herkes bir kelime söyler~„Peynir“ · „yuvarlak“ · „lezzetli“?~Oyla~„Lezzetli“ şüpheli geldi …
pick~Impostor kim?~Aynı anda gösterin~Azra|Emre|Lena~Yakalandı! Yoksa yanlış kişi mi?`,
pan:`hold~Kelimeyi sadece sen görürsün~Kanguru~Kartı basılı tut~Konuşmadan canlandır!
tap~Takımın bağırır: „Kanguru!“~🦘~Bildiler ✓~+1 puan. Süre bitene kadar devam.`,
tabu:`tap~Bu kelimeyi anlat~PİZZA · yasak: peynir, hamur~„Yuvarlak, İtalya’dan …“~Takımın bağırır: Pizza! +1
two~Eyvah, „peynir“ dedin~PİZZA · yasak: peynir~Psst!|Geç~Yasak kelime: bir puan gider.`,
tod:`tap~Şişe dönüyor~🍾~Çevir~Seni gösteriyor!
two~Hangisi?~Doğruluk mu cesaret mi?~Doğruluk|Cesaret~Yap – ya da cezayı al.`,
draw:`hold~Kelimeyi sadece sen görürsün~Ev 🏠~Kartı basılı tut~Şimdi çiziyorsun. Konuşmak ve harf yok.
pick~İlk kim „ev“ dedi?~🏠~Azra|Emre|Lena~Bilene 2 puan, çizene 1 puan.`,
wolf:`hold~Rolünü sadece sen görürsün~🧛 Vampir~Kartı basılı tut~Bunu kimse bilmemeli!
pick~Gece gizlice bir kurban seçersin~🌙 Kimi ısırıyorsun?~Azra|Emre|Lena~Sabah o kişi oyundan çıkar.
pick~Gündüz herkes oylar~☀️ Vampir kim?~Azra|Emre|Lena~Tüm vampirler gidince köy kazanır.`,
five:`tap~5 saniye. Başla!~3 çizgili hayvan söyle~„Zebra, kaplan, arı!“~Başardın! +1 ★
two~Çok mu yavaş?~3 dondurma çeşidi söyle~Başardı|Başaramadı~Başaramazsa sıradaki kişi puanı çalabilir.`},
en:{
rev:`tap~Azra records a sentence~🎙️ “I’m so hungry”~Play backwards~“yrgnuh os mi” … now it’s Emre’s turn!
tap~Emre copies the gibberish~🎙️ “yrgnuh osh mi”~Flip it~“I’m sho hungry”. Almost! +1 ★`,
take:`two~You vote in secret~“Pineapple belongs on pizza.”~👍 Agree|👎 Nope~Nobody sees what you picked.
tap~That’s how split the group is~👍 75% · 25% 👎~Who disagreed?~Emre is outnumbered and has to explain!`,
slf:`tap~One letter, everyone writes~B~Go~City: Berlin · Animal: Bear · Food: Bread
tap~Whoever finishes first hits it~All filled in?~STOP!~Everyone else only has a moment left. Rare words score more.`,
hot:`tap~Azra is in the hot seat~What was your most embarrassing moment?~Answered~+1 honest answer for Azra
two~Too embarrassing?~Which secret does nobody here know?~Answered|Pass~Passing counts against you. Whoever passes least wins.`,
wave:`hold~Only you see the target~Cold ········🎯·· Hot~Press and hold the card~The target is pretty hot. Give a clue, like “sauna”.
tap~Your team moves the needle~“Sauna” … further right!~Reveal~Almost spot on: 3 points`,
bolt:`tap~Topic and letter~Animals · K~Shout “Kangaroo!”~The first one to shout a fitting word gets the point.`,
guess:`tap~Everyone guesses out loud~How tall is the Eiffel Tower?~Reveal~330 metres!
pick~Who was closest?~Azra: 300 · Emre: 500 · Lena: 150~Azra|Emre|Lena~Azra gets the point.`,
emoji:`tap~What is it?~👑🦁~Show answer~The Lion King
pick~Who shouted it first?~👑🦁~Azra|Emre|Lena~+1 ★. It’s that easy.`,
lie:`hold~Only Azra sees the role~Lie! 🤥~Press and hold the card~Azra now has to tell a made-up story.
two~Azra: “I once met a celebrity.”~Do you believe her?~True|Lie~It was a lie! Whoever was right gets a point.`,
chain:`tap~Topic: fruit. Your turn!~Apple …~Said it – next~Quick! It’s Emre’s turn.
tap~Time is running out …~3 … 2 … 1~Oh no~Run out of time or repeat something and you lose a life.`,
rather:`tap~Everyone points at once~Who’s most likely to fall asleep at the cinema?~3, 2, 1 – Point!~All fingers go to …
pick~Who got the most fingers?~👉👉👉~Azra|Emre|Lena~Point! At the end you’ll see who got picked most.`,
never:`pick~Never have I ever …~… eaten a whole pizza by myself.~Azra|Emre|Lena~Caught! One life gone. The last one left wins.`,
who:`tap~Phone on your forehead~🐧 Penguin~The others explain~“A bird that can’t fly …”
two~Do you know it?~🐧~Got it|Skip~Get as many as you can before time runs out.`,
bomb:`tap~The bomb is ticking!~A word starting with C~“Coffee!” – pass it on~Quick, to the next person!
tap~Tick … tick … tick …~💣~Pass it on~💥 Whoever holds it when it blows loses a life.`,
imp:`hold~Only you look~The word: Pizza~Press and hold the card~Everyone knows the word. Only the impostor sees “You are the impostor”.
tap~Everyone says one word about it~“Cheese” · “round” · “tasty”?~Vote~“Tasty” sounds suspicious …
pick~Who is the impostor?~Point at the same time~Azra|Emre|Lena~Caught! Or did you get the wrong one?`,
pan:`hold~Only you see the word~Kangaroo~Press and hold the card~Act it out without talking!
tap~Your team shouts: “Kangaroo!”~🦘~Got it ✓~+1 point. Keep going until time’s up.`,
tabu:`tap~Explain this word~PIZZA · forbidden: cheese, dough~“Round, from Italy …”~Your team shouts: Pizza! +1
two~Oops, you said “cheese”~PIZZA · forbidden: cheese~Psst!|Skip~Forbidden word: one point gone.`,
tod:`tap~The bottle spins~🍾~Spin~It points at … you!
two~Which one?~Truth or dare?~Truth|Dare~Do it – or take the forfeit.`,
draw:`hold~Only you see the word~House 🏠~Press and hold the card~Now you draw it. No talking, no letters.
pick~Who shouts “house” first?~🏠~Azra|Emre|Lena~2 points for guessing, 1 point for drawing.`,
wolf:`hold~Only you see your role~🐺 Werewolf~Press and hold the card~Nobody may know!
pick~At night you secretly pick a victim~🌙 Who do you take?~Azra|Emre|Lena~In the morning that person is out.
pick~By day everyone votes~☀️ Who is the werewolf?~Azra|Emre|Lena~When all werewolves are gone, the village wins.`,
five:`tap~5 seconds. Go!~Name 3 animals with stripes~“Zebra, tiger, bee!”~Done! +1 ★
two~Too slow?~Name 3 ice cream flavours~Done|Not done~If not, the next person can steal.`}}[L]||{};
const raw=D[gid];if(!raw)return;
const T={de:{b:'Ausprobieren',n:'Weiter',d:'Jetzt richtig spielen',s:'Alles klar!',sb:'So spielt ihr das. Viel Spaß!',x:'Schließen',e:'Probierrunde {a} von {b}'},tr:{b:'Dene',n:'Devam',d:'Şimdi gerçekten oyna',s:'Tamamdır!',sb:'Oyun böyle. İyi eğlenceler!',x:'Kapat',e:'Deneme {a} / {b}'},en:{b:'Try it',n:'Next',d:'Play for real',s:'All clear!',sb:'That’s how it works. Have fun!',x:'Close',e:'Practice {a} of {b}'}}[L];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S=raw.trim().split('\n').map(l=>{const a=l.split('~');return {k:a[0],t:a[1],c:a[2],b:a[3].split('|'),r:a[4]}});
const css=`.kt{position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top) + 10px) 18px calc(env(safe-area-inset-bottom) + 18px);background:#000;color:#fff;overflow-y:auto;animation:ksF .25s}
.kt::before{content:"";position:fixed;inset:0 0 auto;height:46svh;background:radial-gradient(90% 100% at 50% 0%,color-mix(in srgb,var(--acc) 42%,transparent),transparent 72%);pointer-events:none}.kt>*{position:relative;flex:none}
.kt .kx{align-self:flex-start;width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;background:rgba(120,120,128,.3);color:#fff;display:grid;place-items:center}.kt .kx svg{width:20px;height:20px}
.kt .ke{margin:14px 0 0;font:600 15px var(--sf);color:rgba(235,235,245,.6)}.kt h2{margin:10px 0 0;font:800 26px/1.18 var(--sf)!important;text-align:center;text-wrap:balance;max-width:400px}
.kt .kc{width:100%;max-width:440px;flex:1 1 auto;min-height:150px;max-height:400px;margin:22px 0 0;padding:22px;border:0;border-radius:32px;display:grid;place-content:center;gap:14px;text-align:center;color:#fff;background:linear-gradient(150deg,color-mix(in srgb,var(--acc) 62%,#000),color-mix(in srgb,var(--acc) 22%,#000));font:800 clamp(24px,7.4vw,32px)/1.2 var(--sf);text-wrap:balance;-webkit-user-select:none;user-select:none;touch-action:manipulation}
.kt .kc small{font:600 16px/1.35 var(--sf);opacity:.9}.kt .kc.hid{background:#1c1c1e}.kt .kc.hid .v{filter:blur(16px);opacity:.35}.kt .kc svg{width:130px;height:130px;margin:0 auto}
.kt .kr{min-height:48px;margin:16px 0 0;font:600 17px/1.35 var(--sf);text-align:center;max-width:400px;text-wrap:balance;color:#fff;opacity:0;transform:translateY(6px);transition:.25s}.kt .kr.on{opacity:1;transform:none}
.kt .kb{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:12px;width:100%;max-width:440px;margin:auto 0 0;padding-top:16px}.kt .kb button{min-height:56px;border:0;border-radius:999px;padding:6px 14px;font:600 17px/1.2 var(--sf);color:#fff;background:rgba(120,120,128,.32)}.kt .kb .pri{color:var(--accInk,#000);background:linear-gradient(90deg,var(--acc),var(--acc2,var(--acc)))}.kt .kb .ktpl{animation:ktP 1.5s ease-in-out infinite}.kt .kb .ok{background:color-mix(in srgb,var(--acc) 60%,#222)}
@keyframes ktP{50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--acc) 30%,transparent)}}
.ks-pills .ktb{color:var(--accInk,#000);background:linear-gradient(90deg,var(--acc),var(--acc2,var(--acc)))}.ks-pills .ktb.old{color:#fff;background:rgba(120,120,128,.28)}
@media (max-height:620px){.kt h2{font-size:22px!important}.kt .kc{margin-top:14px;min-height:120px}.kt .kr{margin-top:10px}}@media (prefers-reduced-motion:reduce){.kt .kb .ktpl{animation:none}}`;
function open(){const st=document.getElementById('ktCss')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'ktCss',textContent:css}));
  const o=document.createElement('div');o.className='kt';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);const ov=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
  const close=()=>{document.documentElement.style.overflow=ov;o.remove();KK.set('kk_try_'+gid,'1');mark()};let i=0;
  const head=e=>`<button class="kx" type="button" aria-label="${esc(T.x)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><p class="ke">${esc(e)}</p>`;
  const paint=()=>{const s=S[i];if(!s){o.innerHTML=head(' ')+`<h2>${esc(T.s)}</h2><div class="kc">${window.KK_ART?KK_ART(gid):''}<small>${esc(T.sb)}</small></div><div class="kb"><button class="pri" type="button">${esc(T.d)}</button></div>`;KK.sfx&&KK.sfx.win();o.querySelector('.pri').onclick=close;o.querySelector('.kx').onclick=close;return}
    o.innerHTML=head(T.e.replace('{a}',i+1).replace('{b}',S.length))+`<h2>${esc(s.t)}</h2><${s.k==='hold'?'button type="button"':'div'} class="kc${s.k==='hold'?' hid':''}"><span class="v">${esc(s.c)}</span>${s.k==='hold'?`<small>${esc(s.b[0])}</small>`:''}</${s.k==='hold'?'button':'div'}><p class="kr" role="status">${esc(s.r)}</p><div class="kb">${s.k==='hold'?'':s.b.map((b,k)=>`<button type="button" class="${s.b.length===1?'pri ktpl':''}">${esc(b)}</button>`).join('')}</div>`;
    o.querySelector('.kx').onclick=close;const bar=o.querySelector('.kb'),done=b=>{if(o.dataset.ok===String(i))return;o.dataset.ok=String(i);o.querySelector('.kr').classList.add('on');if(KK.vib()&&navigator.vibrate)try{navigator.vibrate(20)}catch(e){}KK.sfx&&KK.sfx.card();if(b){[...bar.children].forEach(x=>{x.disabled=true;x.style.opacity=x===b?1:.35});b.classList.remove('ktpl');b.classList.add('ok')}
      const nx=()=>{bar.innerHTML=`<button class="pri" type="button">${esc(T.n)}</button>`;bar.firstChild.onclick=e=>{e.stopPropagation();i++;paint()}};b?setTimeout(nx,900):nx()};
    if(s.k==='hold'){const c=o.querySelector('.kc');const on=e=>{e.preventDefault();c.classList.remove('hid')},off=()=>{if(!c.classList.contains('hid')){c.classList.add('hid');done()}};c.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(n=>c.addEventListener(n,off));c.oncontextmenu=e=>e.preventDefault();c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('hid');if(c.classList.contains('hid'))done()}}}
    else bar.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled&&o.dataset.ok!==String(i))done(b)}};
  o.dataset.ok='';paint()}
let btn=null;const played=()=>KK.get('kk_try_'+gid,'')==='1'||(KK.stats().games||{})[gid]>0,mark=()=>btn&&btn.classList.toggle('old',played());
KK.tryOpen=open;
/* the button sits next to "how to play"; it glows until you have tried or played the game once */
KK.tryBtn=ps=>{btn=document.createElement('button');btn.type='button';btn.className='ktb';btn.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13a1 1 0 0 0 1.500.86l10.500-6.500a1 1 0 0 0 0-1.720L9.500 4.640A1 1 0 0 0 8 5.500z"/></svg>'+esc(T.b);btn.onclick=open;mark();ps.prepend(btn)};
})();
