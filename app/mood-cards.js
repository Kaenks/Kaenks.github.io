/* Känks 6.0 – extra cards per mood: c = couples, x = 18+. Each line: de|tr|en (cheeky, never explicit).
   Merged into the normal decks of "never", "rather", "tod" and "hot". Family decks stay free of dating questions. */
(()=>{
const M={
never:{c:`…heimlich das Handy meines Partners angeschaut.|…sevgilimin telefonuna gizlice bakmadım.|…secretly looked at my partner’s phone.
…beim ersten Date gelogen.|…ilk buluşmada yalan söylemedim.|…lied on a first date.
…„Ich liebe dich“ zuerst gesagt.|…„seni seviyorum“u ilk ben söylemedim.|…been the first to say “I love you”.
…einen Jahrestag vergessen.|…yıl dönümünü unutmadım.|…forgotten an anniversary.
…so getan, als würde mir ein Geschenk gefallen.|…bir hediyeyi beğenmiş gibi yapmadım.|…pretended to like a present.
…wegen Essen gestritten.|…yemek yüzünden kavga etmedim.|…had a fight about food.
…den Pulli meines Partners behalten.|…sevgilimin kazağına el koymadım.|…kept my partner’s jumper.
…eine Nachricht fünfmal umgeschrieben, bevor ich sie geschickt hab.|…bir mesajı göndermeden önce beş kez yeniden yazmadım.|…rewritten a message five times before sending it.
…im Streit auf dem Sofa geschlafen.|…kavga edip koltukta uyumadım.|…slept on the sofa after a fight.
…eine Serienfolge ohne meinen Partner weitergeschaut.|…dizinin yeni bölümünü sevgilimden önce izlemedim.|…watched an episode without my partner.
…den Ex meines Partners gegoogelt.|…sevgilimin eski sevgilisini internette aramadım.|…looked up my partner’s ex online.
…so getan, als würde ich schon schlafen.|…uyuyormuş gibi yapmadım.|…pretended to be asleep.
…einen Liebesbrief geschrieben.|…aşk mektubu yazmadım.|…written a love letter.
…im Regen geküsst.|…yağmurda öpüşmedim.|…kissed in the rain.
…heimlich geweint, weil ich jemanden vermisst hab.|…birini özleyip gizlice ağlamadım.|…secretly cried because I missed someone.`,
x:`…einen One-Night-Stand gehabt.|…tek gecelik bir ilişki yaşamadım.|…had a one-night stand.
…jemanden geküsst, dessen Namen ich nicht wusste.|…adını bilmediğim birini öpmedim.|…kissed someone whose name I didn’t know.
…betrunken meinem Ex geschrieben.|…sarhoşken eski sevgilime yazmadım.|…texted my ex while drunk.
…zwei Dates an einem Tag gehabt.|…aynı gün iki kişiyle buluşmadım.|…had two dates on the same day.
…nackt im Meer oder See gebadet.|…denizde ya da gölde çıplak yüzmedim.|…gone skinny dipping.
…ein Foto geschickt, das niemand anderes sehen darf.|…kimsenin görmemesi gereken bir fotoğraf göndermedim.|…sent a photo nobody else should see.
…mit jemandem aus dieser Runde geflirtet.|…bu gruptan biriyle flört etmedim.|…flirted with someone in this group.
…morgens nicht gewusst, wie ich heimgekommen bin.|…sabah eve nasıl geldiğimi hatırlamadığım olmadı.|…woken up not knowing how I got home.
…mich aus einer fremden Wohnung geschlichen.|…birinin evinden gizlice kaçmadım.|…sneaked out of someone’s flat.
…etwas mit einem Arbeitskollegen gehabt.|…bir iş arkadaşımla yakınlaşmadım.|…had a thing with a colleague.
…an einem Ort rumgemacht, an dem man das nicht sollte.|…olmayacak bir yerde öpüşmedim.|…made out somewhere you really shouldn’t.
…beim Flaschendrehen geschummelt, um jemanden zu küssen.|…birini öpmek için şişe çevirmecede hile yapmadım.|…cheated at spin the bottle to kiss someone.
…mich in den Partner von jemand anderem verguckt.|…başkasının sevgilisinden hoşlanmadım.|…had a crush on someone else’s partner.
…eine Dating-App nur fürs Ego benutzt.|…bir flört uygulamasını sırf egom için kullanmadım.|…used a dating app just for my ego.
…jemanden beim Rummachen erwischt.|…birini öpüşürken yakalamadım.|…caught someone making out.`},
rather:{c:`…beim Filmabend als Erstes einschlafen?|…film gecesinde önce uyuyakalır?|…fall asleep first on movie night?
…nach einem Streit zuerst schreiben?|…kavgadan sonra ilk mesajı atar?|…text first after a fight?
…die Decke klauen?|…gece yorganı çalar?|…steal the blanket?
…den Jahrestag vergessen?|…yıl dönümünü unutur?|…forget the anniversary?
…beim Navi-Ansagen die Nerven verlieren?|…yol tarif ederken sinirlenir?|…lose it while giving directions?
…ein Haustier mit nach Hause bringen?|…eve habersiz bir hayvan getirir?|…bring home a pet unannounced?
…beim Kochen die Küche verwüsten?|…yemek yaparken mutfağı savaş alanına çevirir?|…wreck the kitchen while cooking?
…bei einem kitschigen Film weinen?|…romantik filmde ağlar?|…cry at a cheesy film?
…eifersüchtig werden und es nicht zugeben?|…kıskanır ama itiraf etmez?|…get jealous and not admit it?
…eine spontane Reise buchen?|…bir anda tatil ayarlar?|…book a spontaneous trip?
…ein Geheimnis aus Versehen ausplaudern?|…yanlışlıkla sır verir?|…blurt out a secret?
…im Restaurant vom anderen Teller essen?|…restoranda diğerinin tabağından yer?|…eat off the other’s plate?
…mehr Zeit im Bad brauchen?|…banyoda daha çok kalır?|…take longer in the bathroom?
…den anderen im Spiel gewinnen lassen?|…diğerinin kazanmasına izin verir?|…let the other one win?
…den kitschigsten Heiratsantrag machen?|…en klişe evlilik teklifini yapar?|…make the cheesiest proposal?`,
x:`…dem Ex um 3 Uhr früh schreiben?|…gece üçte eski sevgilisine yazar?|…text their ex at 3 am?
…heute Abend noch jemanden küssen?|…bu akşam birini öper?|…kiss someone tonight?
…auf einer Party rumknutschen?|…partide biriyle öpüşür?|…make out at a party?
…nackt baden gehen?|…çıplak yüzmeye gider?|…go skinny dipping?
…mit dem Barkeeper flirten, um gratis zu trinken?|…bedava içki için barmenle flört eder?|…flirt with the bartender for free drinks?
…drei Dates in einer Woche haben?|…bir haftada üç kişiyle buluşur?|…have three dates in a week?
…in Las Vegas spontan heiraten?|…Las Vegas’ta bir anda evlenir?|…get married in Vegas on a whim?
…ein peinliches Foto an die falsche Person schicken?|…utanç verici bir fotoğrafı yanlış kişiye gönderir?|…send an awkward photo to the wrong person?
…morgens heimlich verschwinden?|…sabah gizlice ortadan kaybolur?|…sneak out in the morning?
…als Erstes betrunken sein?|…ilk sarhoş olan olur?|…be the first one drunk?
…beim Strip-Poker freiwillig mitmachen?|…strip pokere gönüllü katılır?|…volunteer for strip poker?
…sich in den besten Freund verlieben?|…en yakın arkadaşına âşık olur?|…fall for their best friend?
…in der Umkleide rumknutschen?|…soyunma kabininde öpüşür?|…make out in a changing room?
…ein doppeltes Liebesleben führen?|…çifte aşk hayatı yaşar?|…lead a double love life?
…den schlechtesten Anmachspruch bringen?|…en kötü tavlama cümlesini kurar?|…use the worst chat-up line?`},
todt:{c:`Was hast du beim ersten Treffen über mich gedacht?|İlk tanıştığımızda hakkımda ne düşündün?|What did you think of me when we first met?
Wann hast du gemerkt, dass du mich magst?|Benden hoşlandığını ne zaman anladın?|When did you realise you liked me?
Welche kleine Angewohnheit von mir nervt dich?|Hangi küçük alışkanlığım seni sinir ediyor?|Which little habit of mine annoys you?
Was machst du nur, wenn ich nicht da bin?|Sadece ben yokken ne yapıyorsun?|What do you only do when I’m not around?
Welcher Moment mit mir war bis jetzt der schönste?|Benimle yaşadığın en güzel an hangisiydi?|What’s been your favourite moment with me so far?
Wann warst du das letzte Mal eifersüchtig?|En son ne zaman kıskandın?|When were you last jealous?
Was würdest du gern öfter mit mir machen?|Benimle neyi daha sık yapmak isterdin?|What would you like to do with me more often?
Welches Geschenk von mir hat dir nicht so gefallen?|Hangi hediyemi pek beğenmedin?|Which present from me didn’t you really like?
Wie sieht unser perfekter Tag aus?|Birlikte geçireceğimiz mükemmel gün nasıl olur?|What does our perfect day look like?
Was erzählst du deinen Freunden über mich?|Arkadaşlarına benden nasıl bahsediyorsun?|What do you tell your friends about me?
Wobei soll ich dich mehr unterstützen?|Sana hangi konuda daha çok destek olayım?|Where could I support you more?
Wo siehst du uns in fünf Jahren?|Bizi beş yıl sonra nerede görüyorsun?|Where do you see us in five years?`,
x:`Was war dein peinlichster Moment beim Rummachen?|Öpüşürken yaşadığın en utanç verici an neydi?|What’s your most embarrassing make-out moment?
Wen aus dieser Runde würdest du küssen, wenn du müsstest?|Mecbur kalsan bu gruptan kimi öperdin?|Who in this group would you kiss if you had to?
Was findest du an einer Person sofort anziehend?|Bir insanda seni hemen ne çeker?|What do you instantly find attractive in someone?
Was war der verrückteste Ort, an dem du jemanden geküsst hast?|Birini öptüğün en çılgın yer neresiydi?|What’s the craziest place you’ve kissed someone?
Wann hast du das letzte Mal jemandem heimlich nachgeschaut?|En son ne zaman birine gizlice baktın?|When did you last secretly check someone out?
Was war deine schlimmste Nacht nach zu viel Alkohol?|İçkiyi kaçırdığın en kötü gece nasıldı?|What was your worst night after too many drinks?
Hast du schon mal jemandem falsche Hoffnungen gemacht?|Hiç birine boş umut verdin mi?|Have you ever led someone on?
Was ist dein absoluter Abturner?|Seni anında soğutan şey ne?|What’s your absolute turn-off?
Welche Nachricht auf deinem Handy dürfte hier keiner lesen?|Telefonundaki hangi mesajı burada kimse okumamalı?|Which message on your phone must nobody here read?
Mit wem hattest du mal etwas, wovon hier keiner weiß?|Buradakilerin bilmediği kiminle bir şeyler yaşadın?|Who did you have a thing with that nobody here knows about?
Was ist der schlechteste Grund, aus dem du Schluss gemacht hast?|Birinden ayrılmanın en saçma sebebi neydi?|What’s the worst reason you’ve broken up with someone?
Würdest du mit deinem Ex nochmal etwas anfangen?|Eski sevgilinle yeniden bir şeyler yaşar mıydın?|Would you get back with your ex?`},
todp:{c:`Mach deinem Gegenüber drei ehrliche Komplimente.|Karşındakine üç içten iltifat et.|Give the other person three honest compliments.
Schaut euch 30 Sekunden in die Augen, ohne zu lachen.|30 saniye gülmeden göz göze bakın.|Look into each other’s eyes for 30 seconds without laughing.
Mach ein Selfie mit deinem Gegenüber – mit dem lustigsten Gesicht.|Karşındakiyle en komik suratla selfie çek.|Take a selfie together with your silliest faces.
Tanzt eine Minute lang langsam – auch ohne Musik.|Bir dakika yavaş dans edin – müzik olmasa da.|Slow dance for a minute – even without music.
Massier deinem Gegenüber eine Minute die Schultern.|Karşındakinin omuzlarına bir dakika masaj yap.|Massage the other person’s shoulders for a minute.
Beschreib euer erstes Treffen wie ein Filmsprecher.|İlk buluşmanızı film seslendirmeni gibi anlat.|Describe your first meeting like a movie trailer voice.
Füttere dein Gegenüber mit verbundenen Augen mit einem Snack.|Gözlerin kapalıyken karşındakine bir şey yedir.|Feed the other person a snack with your eyes closed.
Schreib deinem Gegenüber jetzt eine Liebesnachricht mit nur 5 Emojis.|Karşındakine sadece 5 emojiyle aşk mesajı yaz.|Send the other person a love message using only 5 emojis.
Mach dein Gegenüber 30 Sekunden lang nach.|Karşındakini 30 saniye taklit et.|Imitate the other person for 30 seconds.
Sing die erste Zeile eines Liebeslieds.|Bir aşk şarkısının ilk cümlesini söyle.|Sing the first line of a love song.
Gib deinem Gegenüber einen Kuss auf die Stirn.|Karşındakinin alnından öp.|Give the other person a kiss on the forehead.
Plant jetzt euer nächstes Date – du entscheidest, wo.|Bir sonraki buluşmanızı şimdi planlayın – yeri sen seç.|Plan your next date right now – you choose where.`,
x:`Bring deinen besten Anmachspruch bei jemandem aus der Runde.|Gruptan birine en iyi tavlama cümleni söyle.|Use your best chat-up line on someone in the group.
Tanz 20 Sekunden so verführerisch, wie du kannst.|20 saniye olabildiğince baştan çıkarıcı dans et.|Dance as seductively as you can for 20 seconds.
Lies deine letzte Nachricht an deinen Schwarm vor.|Hoşlandığın kişiye attığın son mesajı oku.|Read out the last message you sent to a crush.
Setz dich bis zur nächsten Runde neben die Person, die du am heißesten findest.|Bir sonraki tura kadar en çekici bulduğun kişinin yanına otur.|Sit next to the person you find hottest until your next turn.
Flüster jemandem aus der Runde etwas Freches ins Ohr.|Gruptan birinin kulağına cüretkâr bir şey fısılda.|Whisper something cheeky in someone’s ear.
Zieh ein Kleidungsstück aus – Socken zählen.|Bir kıyafetini çıkar – çorap da olur.|Take off one item of clothing – socks count.
Zeig das letzte Selfie in deiner Galerie.|Galerindeki son selfie’yi göster.|Show the last selfie in your gallery.
Mach der Person links von dir ein Kompliment zu ihrem Körper – nett!|Solundaki kişinin görünüşüne güzel bir iltifat et.|Compliment the person on your left on their looks – nicely!
Beschreib dein Traumdate in genau drei Wörtern.|Hayalindeki buluşmayı tam üç kelimeyle anlat.|Describe your dream date in exactly three words.
Lass die Runde entscheiden, wem du jetzt „Ich vermiss dich“ schreibst.|Kime „seni özledim“ yazacağına grup karar versin.|Let the group decide who you text “I miss you”.
Gib jemandem, der einverstanden ist, einen Kuss auf die Wange.|İsteyen birini yanağından öp.|Give someone who’s up for it a kiss on the cheek.
Verrate, wen aus der Runde du zuerst daten würdest.|Gruptan önce kiminle çıkacağını söyle.|Reveal who in the group you’d date first.`},
hot:{c:`Was war dein erster Gedanke, als du mich gesehen hast?|Beni ilk gördüğünde ne düşündün?|What was your first thought when you saw me?
Was liebst du an uns am meisten?|İlişkimizde en çok neyi seviyorsun?|What do you love most about us?
Worüber haben wir am dümmsten gestritten?|En saçma kavgamız ne hakkındaydı?|What was our silliest fight about?
Was soll ich nie wieder kochen?|Bir daha asla ne pişirmeyeyim?|What should I never cook again?
Wie hast du deinen Freunden das erste Mal von mir erzählt?|Arkadaşlarına benden ilk nasıl bahsettin?|How did you first tell your friends about me?
Was war das schönste Date, das wir je hatten?|En güzel buluşmamız hangisiydi?|What’s the best date we’ve ever had?
Welches Lied erinnert dich an mich?|Hangi şarkı sana beni hatırlatıyor?|Which song reminds you of me?
Was kann ich besser als du?|Neyi senden daha iyi yapıyorum?|What am I better at than you?
Wann hast du mich das letzte Mal vermisst?|Beni en son ne zaman özledin?|When did you last miss me?
Wovon träumst du, wenn du an unsere Zukunft denkst?|Geleceğimizi düşününce ne hayal ediyorsun?|What do you dream of when you think of our future?
Welcher Kosename geht gar nicht?|Hangi sevgi sözcüğü hiç olmaz?|Which pet name is a no-go?
Wann fühlst du dich mir am nächsten?|Kendini bana en yakın ne zaman hissediyorsun?|When do you feel closest to me?
Was würdest du mit mir auf eine einsame Insel mitnehmen?|Benimle ıssız adaya ne götürürdün?|What would you take to a desert island with me?
Wofür willst du dich noch bei mir entschuldigen?|Benden hâlâ ne için özür dilemek istersin?|What do you still want to apologise to me for?
Was wolltest du mir schon lange sagen?|Bana uzun zamandır ne söylemek istiyorsun?|What have you been wanting to tell me?`,
x:`Was war dein schlechtestes Date aller Zeiten?|Hayatının en kötü buluşması nasıldı?|What was your worst date ever?
Wen aus der Runde findest du am attraktivsten?|Gruptan en çekici kimi buluyorsun?|Who here do you find most attractive?
Worauf stehst du, was keiner vermuten würde?|Kimsenin tahmin etmeyeceği neye düşkünsün?|What are you into that nobody would guess?
Wie viele Leute hast du schon geküsst?|Bugüne kadar kaç kişiyi öptün?|How many people have you kissed?
Was war das Peinlichste, das dir betrunken passiert ist?|Sarhoşken başına gelen en utanç verici şey neydi?|What’s the most embarrassing thing you’ve done drunk?
Hast du schon mal jemanden betrogen?|Hiç birini aldattın mı?|Have you ever cheated on someone?
Würdest du etwas mit einem Freund anfangen?|Bir arkadaşınla bir şeyler yaşar mıydın?|Would you get involved with a friend?
Welcher Promi dürfte alles?|Hangi ünlüye her şey serbest?|Which celebrity gets a free pass?
Was ist dein bester Trick beim Flirten?|Flört ederken en iyi numaran ne?|What’s your best flirting trick?
Wann warst du das letzte Mal so richtig verknallt?|En son ne zaman fena hâlde tutuldun?|When did you last have a massive crush?
Was findest du im Bett wichtiger: kuscheln oder schlafen?|Yatakta hangisi daha önemli: sarılmak mı uyumak mı?|What matters more in bed: cuddling or sleeping?
Hast du noch Fotos von deinem Ex?|Eski sevgilinin fotoğrafları hâlâ duruyor mu?|Do you still have photos of your ex?
Was war dein schlimmster Korb?|En kötü nasıl reddedildin?|What’s the worst rejection you’ve had?
Welche Dating-Lüge hast du schon erzählt?|Buluşmalarda hangi yalanı söyledin?|Which dating lie have you told?
Was darf deine Mutter nie über dich erfahren?|Annenin asla öğrenmemesi gereken şey ne?|What must your mum never find out about you?`}};
const L=['de','tr','en'],col=(s,i)=>s.trim().split('\n').map(l=>l.split('|')[i]).join('\n');
L.forEach((l,i)=>{
  const n=window.NEVER_CARDS,r=window.RATHER_CARDS,t=window.TOD_CARDS,h=window.HOT;
  if(n&&n[l]){n[l].c=col(M.never.c,i);n[l].x=col(M.never.x,i)}
  if(r&&r[l]){r[l].c=col(M.rather.c,i);r[l].x=col(M.rather.x,i)}
  if(t&&t[l]){/* dating questions move out of the family deck */const a=t[l].t.trim().split('\n'),mv=[4,12];t[l].tw=mv.map(k=>a[k]).concat(t[l].tw.trim().split('\n')).join('\n');t[l].t=a.filter((_,k)=>!mv.includes(k)).join('\n');
    t[l].tc=col(M.todt.c,i);t[l].tx=col(M.todt.x,i);t[l].pc=col(M.todp.c,i);t[l].px=col(M.todp.x,i)}
  if(h&&h[l]){window.HOT_M=window.HOT_M||{};window.HOT_M[l]={c:col(M.hot.c,i),x:col(M.hot.x,i)}}
});
})();
