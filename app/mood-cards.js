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
…jemanden im Regen geküsst.|…yağmurda öpüşmedim.|…kissed in the rain.
…heimlich geweint, weil ich jemanden vermisst hab.|…birini özleyip gizlice ağlamadım.|…secretly cried because I missed someone.
…heimlich das Profilbild meines Schwarms gezoomt.|…hoşlandığım kişinin profil fotoğrafına gizlice zoom yapmadım.|…secretly zoomed in on my crush’s profile picture.
…eine Ausrede erfunden, um länger zu bleiben.|…daha uzun kalmak için bahane uydurmadım.|…made up an excuse to stay longer.
…mit Absicht spät geantwortet, um cool zu wirken.|…havalı görünmek için bilerek geç cevap vermedim.|…replied late on purpose to seem cool.
…beim Kochen für ein Date alles anbrennen lassen.|…buluşma için yemek yaparken her şeyi yakmadım.|…burnt everything while cooking for a date.
…meinen Partner mit dem falschen Namen angesprochen.|…sevgilimin adını yanlış söylemedim.|…said my partner’s name wrong.
…zusammen in einer Karaokebar gesungen.|…sevgilimle karaokede şarkı söylemedim.|…sung karaoke together with my partner.
…heimlich alte Chats von uns gelesen.|…eski mesajlarımızı gizlice okumadım.|…secretly read our old chats.
…mich vor den Eltern meines Partners blamiert.|…sevgilimin ailesinin önünde rezil olmadım.|…embarrassed myself in front of my partner’s parents.
…den letzten Bissen vom Partner geklaut.|…sevgilimin son lokmasını çalmadım.|…stolen my partner’s last bite.
…im selben Outfit wie mein Partner losgegangen.|…sevgilimle aynı kıyafetle dışarı çıkmadım.|…gone out in the same outfit as my partner.`,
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
…jemanden beim Rummachen erwischt.|…birini öpüşürken yakalamadım.|…caught someone making out.
…beim Flirten die falsche Person angeschrieben.|…flörtleşirken yanlış kişiye yazmadım.|…flirted by text with the wrong person.
…auf einer Hochzeit jemanden abgeschleppt.|…düğünde biriyle yakınlaşmadım.|…hooked up with someone at a wedding.
…einen Knutschfleck mit einem Schal versteckt.|…boynumdaki izi atkıyla saklamadım.|…hidden a hickey with a scarf.
…im Auto rumgemacht.|…arabada öpüşmedim.|…made out in a car.
…mit zwei Leuten am selben Abend geknutscht.|…aynı gecede iki kişiyle öpüşmedim.|…kissed two people on the same night.
…jemanden geghostet und dann zufällig getroffen.|…ghostladığım biriyle tesadüfen karşılaşmadım.|…ghosted someone and then bumped into them.
…einen Urlaubsflirt gehabt, den ich nie wiedergesehen hab.|…bir daha hiç görmediğim bir tatil aşkı yaşamadım.|…had a holiday fling I never saw again.
…mich nach einem Date direkt wieder beim Ex gemeldet.|…bir buluşmadan sonra hemen eski sevgilime yazmadım.|…texted my ex right after a date.
…jemandem gesagt, ich sei Single, obwohl das nicht stimmte.|…sevgilim varken bekârım demedim.|…said I was single when I wasn’t.
…beim Tanzen im Club jemanden Fremden geküsst.|…kulüpte dans ederken bir yabancıyı öpmedim.|…kissed a stranger while dancing in a club.`},
rather:{c:`…beim Kuscheln zuerst aufs Handy schauen?|…sarılırken ilk telefona bakar?|…check their phone first while cuddling?
…nach einem Streit zuerst schreiben?|…kavgadan sonra ilk mesajı atar?|…text first after a fight?
…die Decke klauen?|…gece yorganı çalar?|…steal the blanket?
…den Jahrestag vergessen?|…yıl dönümünü unutur?|…forget the anniversary?
…beim Navi-Ansagen die Nerven verlieren?|…yol tarif ederken sinirlenir?|…lose it while giving directions?
…das gemeinsame Ladekabel verstecken?|…ortak şarj kablosunu saklar?|…hide the charger you share?
…beim Kochen die Küche verwüsten?|…yemek yaparken mutfağı savaş alanına çevirir?|…wreck the kitchen while cooking?
…auf jedem Pärchenfoto die Augen zuhaben?|…birlikte çekilen her fotoğrafta gözü kapalı çıkar?|…have their eyes shut in every couple photo?
…eifersüchtig werden und es nicht zugeben?|…kıskanır ama itiraf etmez?|…get jealous and not admit it?
…eine spontane Reise buchen?|…bir anda tatil ayarlar?|…book a spontaneous trip?
…das Geschenk schon vor dem Geburtstag verraten?|…hediyeyi doğum gününden önce ağzından kaçırır?|…give away the present before the birthday?
…im Restaurant vom anderen Teller essen?|…restoranda diğerinin tabağından yer?|…eat off the other’s plate?
…mehr Zeit im Bad brauchen?|…banyoda daha çok kalır?|…take longer in the bathroom?
…den anderen im Spiel gewinnen lassen?|…diğerinin kazanmasına izin verir?|…let the other one win?
…den kitschigsten Heiratsantrag machen?|…en klişe evlilik teklifini yapar?|…make the cheesiest proposal?
…zuerst „Ich liebe dich“ sagen?|…önce „seni seviyorum“ der?|…say “I love you” first?
…beim Umarmen einschlafen?|…sarılırken uyuyakalır?|…fall asleep while cuddling?
…den Einkauf vergessen und nur Süßes mitbringen?|…alışverişi unutup sadece tatlı getirir?|…forget the shopping and only bring sweets?
…beim Möbelaufbau einen Streit anfangen?|…mobilya kurarken kavga çıkarır?|…start a fight while building furniture?
…ein Überraschungsdate planen?|…sürpriz bir buluşma planlar?|…plan a surprise date?
…den Wecker fünfmal wegdrücken?|…alarmı beş kez erteler?|…hit snooze five times?
…die Fernbedienung nicht hergeben?|…kumandayı vermez?|…refuse to hand over the remote?
…beim Abschied am längsten brauchen?|…vedalaşmayı en çok uzatır?|…take the longest to say goodbye?
…heimlich Fotos vom anderen beim Schlafen machen?|…diğeri uyurken gizlice fotoğrafını çeker?|…secretly take photos of the other one sleeping?
…im Urlaub alles bis auf die Minute planen?|…tatili dakikasına kadar planlar?|…plan a holiday down to the minute?`,
x:`…von der Party mit der falschen Jacke heimgehen?|…partiden yanlış montla eve döner?|…go home from the party in the wrong coat?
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
…die Nummer vom Flirt falsch abspeichern?|…flörtünün numarasını yanlış kaydeder?|…save a flirt’s number wrong?
…in der Umkleide rumknutschen?|…soyunma kabininde öpüşür?|…make out in a changing room?
…ein doppeltes Liebesleben führen?|…çifte aşk hayatı yaşar?|…lead a double love life?
…den schlechtesten Anmachspruch bringen?|…en kötü tavlama cümlesini kurar?|…use the worst chat-up line?
…auf der Tanzfläche jemanden abschleppen?|…dans pistinde birini tavlar?|…pull someone on the dance floor?
…heimlich mit dem Ex wieder etwas anfangen?|…eski sevgilisiyle gizlice yeniden başlar?|…secretly start something with their ex again?
…im Urlaub einen Flirt an jedem Strand haben?|…tatilde her plajda bir flört bulur?|…have a fling on every beach on holiday?
…den Knutschfleck am längsten leugnen?|…boynundaki izi en uzun süre inkâr eder?|…deny a hickey the longest?
…beim ersten Date schon über Nacht bleiben?|…ilk buluşmada geceyi orada geçirir?|…stay over on the first date?
…beim Flaschendrehen extra gut zielen?|…şişe çevirmecede özellikle nişan alır?|…aim extra carefully at spin the bottle?
…sich in den Chef oder die Chefin verlieben?|…patronuna âşık olur?|…fall for their boss?
…drei Dating-Apps gleichzeitig benutzen?|…aynı anda üç flört uygulaması kullanır?|…use three dating apps at once?
…im Club den peinlichsten Tanz abziehen?|…kulüpte en utanç verici dansı yapar?|…do the most embarrassing dance in the club?
…am Morgen danach den Namen nicht mehr wissen?|…ertesi sabah adını hatırlamaz?|…forget the name the morning after?`},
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
Wo siehst du uns in fünf Jahren?|Bizi beş yıl sonra nerede görüyorsun?|Where do you see us in five years?
Welche Nachricht von mir hast du am häufigsten gelesen?|En çok hangi mesajımı okudun?|Which of my messages have you read most often?
Was wusstest du über mich, bevor wir uns kannten?|Tanışmadan önce benim hakkımda ne biliyordun?|What did you know about me before we met?
Welches Outfit von mir magst du am liebsten?|En sevdiğin kıyafetim hangisi?|Which of my outfits do you like most?
Was würdest du an unserem ersten Date ändern?|İlk buluşmamızda neyi değiştirirdin?|What would you change about our first date?
Welche Macke von mir findest du süß?|Hangi tuhaf huyumu tatlı buluyorsun?|Which quirk of mine do you find cute?
Wann war ich dir das letzte Mal peinlich?|Seni en son ne zaman utandırdım?|When did I last embarrass you?
Welches Lied passt am besten zu uns?|Bize en çok hangi şarkı uyuyor?|Which song fits us best?
Was sollten wir unbedingt zusammen ausprobieren?|Birlikte mutlaka neyi denemeliyiz?|What should we definitely try together?
Worüber wolltest du mit mir schon lange reden?|Benimle uzun zamandır ne konuşmak istiyordun?|What have you wanted to talk to me about for a while?
Was hast du von mir gelernt?|Benden ne öğrendin?|What have you learnt from me?`,
x:`Was war dein peinlichster Moment beim Rummachen?|Öpüşürken yaşadığın en utanç verici an neydi?|What’s your most embarrassing make-out moment?
Wen aus dieser Runde würdest du küssen, wenn du müsstest?|Mecbur kalsan bu gruptan kimi öperdin?|Who in this group would you kiss if you had to?
Was findest du an einer Person sofort anziehend?|Bir insanda seni hemen ne çeker?|What do you instantly find attractive in someone?
Was war der verrückteste Ort, an dem du jemanden geküsst hast?|Birini öptüğün en çılgın yer neresiydi?|What’s the craziest place you’ve kissed someone?
Wann hast du das letzte Mal jemandem heimlich nachgeschaut?|En son ne zaman birine gizlice baktın?|When did you last secretly check someone out?
Was war deine schlimmste Nacht nach zu viel Alkohol?|İçkiyi kaçırdığın en kötü gece nasıldı?|What was your worst night after too many drinks?
Hast du schon mal jemandem falsche Hoffnungen gemacht?|Hiç birine boş umut verdin mi?|Have you ever led someone on?
Was ist dein absoluter Abturner?|Seni anında soğutan şey ne?|What’s your absolute turn-off?
Welche Nachricht auf deinem Handy dürfte hier keiner lesen?|Telefonundaki hangi mesajı burada kimse okumamalı?|Which message on your phone must nobody here read?
Mit wem hattest du mal etwas, wovon hier keiner weiß?|Kiminle, buradakilerin bilmediği bir şey yaşadın?|Who did you have a thing with that nobody here knows about?
Was ist der schlechteste Grund, aus dem du Schluss gemacht hast?|Birinden ayrılmanın en saçma sebebi neydi?|What’s the worst reason you’ve broken up with someone?
Würdest du mit deinem Ex nochmal etwas anfangen?|Eski sevgilinle yeniden bir şeyler yaşar mıydın?|Would you get back with your ex?
Was war dein peinlichster Moment auf einem Date?|Bir buluşmadaki en utanç verici anın neydi?|What was your most embarrassing moment on a date?
Welcher Anmachspruch hat bei dir wirklich funktioniert?|Hangi tavlama cümlesi sende gerçekten işe yaradı?|Which chat-up line actually worked on you?
Wen hier würdest du auf ein Date einladen?|Buradan kimi buluşmaya davet ederdin?|Who here would you ask out on a date?
Was schreibst du als Erstes, wenn dir jemand gefällt?|Birinden hoşlanınca ona ilk ne yazarsın?|What do you text first when you like someone?
Wie lange hast du es am längsten als Single ausgehalten?|En uzun ne kadar süre bekâr kaldın?|What’s the longest you’ve been single?
Hast du schon mal etwas mit dem Ex von einem Freund gehabt?|Hiç bir arkadaşının eski sevgilisiyle bir şey yaşadın mı?|Have you ever had something with a friend’s ex?
Was macht eine Person für dich sofort unattraktiv?|Bir insanı senin için anında itici yapan ne?|What makes a person instantly unattractive to you?
Welche Dating-App-Nachricht bereust du?|Flört uygulamasında hangi mesajından pişmansın?|Which dating app message do you regret?
Wann hast du das letzte Mal jemanden geküsst?|En son ne zaman birini öptün?|When did you last kiss someone?
Welche Ausrede hast du benutzt, um ein Date zu beenden?|Bir buluşmayı bitirmek için hangi bahaneyi uydurdun?|What excuse have you used to end a date?`},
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
Gib deinem Gegenüber einen Kuss auf die Stirn.|Karşındakini alnından öp.|Give the other person a kiss on the forehead.
Plant jetzt euer nächstes Date – du entscheidest, wo.|Bir sonraki buluşmanızı şimdi planlayın – yeri sen seç.|Plan your next date right now – you choose where.
Zeig deinem Gegenüber dein Lieblingsfoto von euch.|Karşındakine birlikte en sevdiğin fotoğrafınızı göster.|Show your partner your favourite photo of you two.
Erfinde in 20 Sekunden einen Kosenamen und erklär ihn.|20 saniyede bir lakap bul ve açıkla.|Invent a pet name in 20 seconds and explain it.
Halte die Hand deines Gegenübers bis zu deinem nächsten Zug.|Bir sonraki sırana kadar karşındakinin elini tut.|Hold your partner’s hand until your next turn.
Mach einen Heiratsantrag mit einem Gegenstand vom Tisch.|Masadaki bir eşyayla evlenme teklif et.|Propose with something from the table.
Spielt in 30 Sekunden euren letzten Streit in Zeitlupe nach.|Son kavganızı 30 saniyede ağır çekimde canlandırın.|Act out your last argument in slow motion for 30 seconds.
Nenn in 20 Sekunden fünf Dinge, die du an deinem Gegenüber magst.|20 saniyede karşındakinde sevdiğin beş şeyi say.|Name five things you like about your partner in 20 seconds.
Lass dein Gegenüber eine Frage stellen, die du ehrlich beantwortest.|Karşındaki bir soru sorsun, dürüstçe cevapla.|Let your partner ask one question and answer honestly.
Umarmt euch 20 Sekunden, ohne etwas zu sagen.|Hiç konuşmadan 20 saniye sarılın.|Hug for 20 seconds without saying anything.
Mal mit dem Finger ein Wort auf den Rücken deines Gegenübers – es muss raten.|Karşındakinin sırtına parmağınla bir kelime yaz, tahmin etsin.|Write a word on your partner’s back with your finger and let them guess.
Schick deinem Gegenüber jetzt ein Lied, das zu euch passt.|Karşındakine size uyan bir şarkı gönder.|Send your partner a song that fits you two.`,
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
Verrate, wen aus der Runde du zuerst daten würdest.|Bu gruptan ilk kiminle çıkmak isterdin?|Reveal who in the group you’d date first.
Mach der Person gegenüber 20 Sekunden lang schöne Augen.|Karşındaki kişiye 20 saniye göz süz.|Make eyes at the person opposite you for 20 seconds.
Lies ein Rezept oder eine Nachricht so sexy vor, wie du kannst.|Bir tarifi ya da mesajı olabildiğince çekici oku.|Read out a recipe or message as seductively as you can.
Stell dich der Runde vor wie in einem Dating-Profil.|Gruba kendini flört profili gibi tanıt.|Introduce yourself to the group like a dating profile.
Zeig deinen besten Flirtblick – die Runde gibt Punkte.|En iyi flört bakışını göster, grup puan versin.|Show your best flirty look – the group gives points.
Tanz 30 Sekunden mit jemandem, der einverstanden ist.|Kabul eden biriyle 30 saniye dans et.|Dance with someone who agrees for 30 seconds.
Erzähl in 30 Sekunden von deinem schlimmsten Date.|En kötü buluşmanı 30 saniyede anlat.|Tell us about your worst date in 30 seconds.
Lass die Runde deinen nächsten Anmachspruch schreiben und lies ihn vor.|Bir sonraki tavlama cümleni grup yazsın, sesli oku.|Let the group write your next chat-up line and read it out.
Sag jeder Person in der Runde, was an ihr anziehend ist.|Gruptaki herkese, onu çekici yapan bir özelliğini söyle.|Tell everyone in the group what’s attractive about them.
Trag bis zu deinem nächsten Zug ein Kleidungsstück von jemand anderem.|Bir sonraki sırana kadar başkasının bir kıyafetini giy.|Wear someone else’s item of clothing until your next turn.
Rate, wer aus der Runde am besten küsst – und begründe es.|Gruptan kimin en iyi öpüştüğünü tahmin et ve açıkla.|Guess who here is the best kisser – and explain why.`},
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
Was wolltest du mir schon lange sagen?|Bana uzun zamandır ne söylemek istiyorsun?|What have you been wanting to tell me?
Was war dein schönster Moment mit mir in diesem Jahr?|Bu yıl benimle en güzel anın neydi?|What was your best moment with me this year?
Welches Hobby von mir verstehst du überhaupt nicht?|Hangi hobimi hiç anlamıyorsun?|Which of my hobbies do you not get at all?
Wann hast du mich das letzte Mal angeschwindelt?|Bana en son ne zaman küçük bir yalan söyledin?|When did you last tell me a little lie?
Was würdest du mir gern öfter sagen?|Bana neyi daha sık söylemek isterdin?|What would you like to tell me more often?
Wie würdest du unsere Beziehung als Filmtitel nennen?|İlişkimiz bir film olsa adı ne olurdu?|What film title would our relationship have?
Was habe ich dir gekocht, das du nur aus Höflichkeit gegessen hast?|Hangi yemeğimi sadece nezaketen yedin?|Which of my dishes did you only eat to be polite?
Wohin sollten wir als Nächstes verreisen?|Bir sonraki tatilde nereye gitmeliyiz?|Where should we travel next?
Was hast du an mir zuerst bemerkt?|Bende ilk neyi fark ettin?|What did you notice about me first?
Wer von uns entschuldigt sich zu selten?|Hangimiz çok az özür diliyor?|Which of us doesn’t apologise enough?
Womit kann ich dich immer zum Lachen bringen?|Seni her zaman neyle güldürebilirim?|How can I always make you laugh?`,
x:`Was war dein schlechtestes Date aller Zeiten?|Hayatının en kötü buluşması nasıldı?|What was your worst date ever?
Wen aus der Runde findest du am attraktivsten?|Gruptan en çekici kimi buluyorsun?|Who here do you find most attractive?
Worauf stehst du, was keiner vermuten würde?|Kimsenin tahmin etmeyeceği neye düşkünsün?|What are you into that nobody would guess?
Wie viele Leute hast du schon geküsst?|Bugüne kadar kaç kişiyi öptün?|How many people have you kissed?
Was war das Peinlichste, was dir betrunken passiert ist?|Sarhoşken başına gelen en utanç verici şey neydi?|What’s the most embarrassing thing you’ve done drunk?
Hast du schon mal jemanden betrogen?|Hiç birini aldattın mı?|Have you ever cheated on someone?
Würdest du etwas mit einem Freund anfangen?|Bir arkadaşınla bir şeyler yaşar mıydın?|Would you get involved with a friend?
Welcher Promi dürfte alles?|Hangi ünlüye her şey serbest?|Which celebrity gets a free pass?
Was ist dein bester Trick beim Flirten?|Flört ederken en iyi numaran ne?|What’s your best flirting trick?
Wann warst du das letzte Mal so richtig verknallt?|En son ne zaman birine sırılsıklam âşık oldun?|When did you last have a massive crush?
Was findest du im Bett wichtiger: kuscheln oder schlafen?|Yatakta hangisi daha önemli: sarılmak mı uyumak mı?|What matters more in bed: cuddling or sleeping?
Hast du noch Fotos von deinem Ex?|Eski sevgilinin fotoğrafları hâlâ duruyor mu?|Do you still have photos of your ex?
Wie hast du jemandem am nettesten einen Korb gegeben?|Birini en kibar nasıl reddettin?|What’s the nicest way you’ve ever turned someone down?
Welche Dating-Lüge hast du schon erzählt?|Buluşmalarda hangi yalanı söyledin?|Which dating lie have you told?
Was darf deine Mutter nie über dich erfahren?|Annenin asla öğrenmemesi gereken şey ne?|What must your mum never find out about you?
Was war dein kürzester Flirt?|En kısa flörtün ne kadar sürdü?|What was your shortest fling?
Welche rote Flagge hast du bei jemandem ignoriert?|Birinde hangi kötü işareti görmezden geldin?|Which red flag did you ignore in someone?
Wem aus der Runde würdest du deinen Bruder oder deine Schwester niemals vorstellen?|Gruptan kimi kardeşinle asla tanıştırmazdın?|Who here would you never introduce to your sibling?
Was war deine peinlichste Nachricht um 3 Uhr früh?|Gece 3’te attığın en utanç verici mesaj neydi?|What was your most embarrassing 3 a.m. message?
Hast du schon mal so getan, als wärst du betrunkener, als du warst?|Hiç olduğundan daha sarhoş gibi davrandın mı?|Have you ever pretended to be drunker than you were?
Was ist der seltsamste Ort, an dem du je geflirtet hast?|Flört ettiğin en garip yer neresiydi?|What’s the strangest place you’ve ever flirted?
Wie viele Leute hast du auf Dating-Apps schon getroffen?|Flört uygulamalarından kaç kişiyle buluştun?|How many people have you met from dating apps?
Wer aus der Runde wäre dein perfekter Wingman?|Gruptan flörtte sana en iyi kim yardım ederdi?|Who here would be your perfect wingman?
Was findest du heißer: Stimme, Augen oder Hände?|Hangisi daha çekici: ses mi, gözler mi, eller mi?|What’s hotter: voice, eyes or hands?
Bei wem hast du es bereut, nichts gesagt zu haben?|Kime duygularını söylemediğine pişmansın?|Who do you regret not telling how you felt?`}};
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
