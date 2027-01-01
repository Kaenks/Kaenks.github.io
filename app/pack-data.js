/* Känks collectable packs (star page). Line order: de|tr|en. Works in old TV browsers too (no ?. or ??).
   t = tier, a = logo in art/, w = words for Impostor and "Wer bin ich?" (de|tr|en), r = rather, n = never, k = Hot Takes, tt/tp = truth/dare.
   Every card is suitable from 12: no alcohol, nothing sexual, nothing dangerous, no brands or real people. */
(function(){
var P=[
{id:'road',t:'std',a:'esc',nm:'Roadtrip|Yol Gezisi|Road trip',
r:`…im Auto als Erstes einschlafen?|…arabada ilk uyuyakalır?|…fall asleep in the car first?
…nach fünf Minuten nach einer Pause fragen?|…beş dakika sonra mola ister?|…ask for a break after five minutes?
…die falsche Ausfahrt nehmen?|…yanlış çıkıştan çıkar?|…take the wrong exit?
…alle Snacks schon vor der Abfahrt essen?|…bütün atıştırmalıkları yola çıkmadan bitirir?|…eat all the snacks before you set off?
…bei jedem Lied laut mitsingen?|…her şarkıya bağıra bağıra eşlik eder?|…sing along loudly to every song?
…die Musik nie aus der Hand geben?|…müziği kimseye bırakmaz?|…never let anyone else pick the music?
…den Koffer erst fünf Minuten vor der Abfahrt packen?|…bavulunu yola çıkmaya beş dakika kala hazırlar?|…pack five minutes before leaving?
…im Urlaub das Ladekabel vergessen?|…tatilde şarj kablosunu unutur?|…forget the charging cable on holiday?
…unterwegs neue Freunde an der Raststätte finden?|…dinlenme tesisinde yeni arkadaşlar edinir?|…make new friends at a service station?
…für ein perfektes Foto alle anhalten lassen?|…mükemmel bir fotoğraf için herkesi durdurur?|…make everyone stop for the perfect photo?`,
n:`…einen Zug oder Bus um Sekunden verpasst.|…bir treni ya da otobüsü saniyelerle kaçırmadım.|…missed a train or bus by seconds.
…im Auto gesungen, als würde mich niemand hören.|…arabada kimse duymuyormuş gibi şarkı söylemedim.|…sung in the car as if nobody could hear me.
…etwas Wichtiges im Hotel liegen lassen.|…otelde önemli bir şey unutmadım.|…left something important in a hotel.
…so getan, als würde ich den Weg kennen.|…yolu biliyormuş gibi yapmadım.|…pretended to know the way.
…im Urlaub zu viel eingepackt und nur die Hälfte getragen.|…tatile yarısını bile giymediğim kadar çok eşya götürmedim.|…packed too much and only worn half of it.
…an der falschen Haltestelle ausgestiegen.|…yanlış durakta inmedim.|…got off at the wrong stop.
…eine Nacht im Zug oder Bus verbracht.|…trende ya da otobüste gece geçirmedim.|…spent a night on a train or bus.
…am Fenster geschlafen und einen Abdruck im Gesicht gehabt.|…camda uyuyakalıp yüzümde izle uyanmadım.|…slept against a window and woken up with a mark on my face.
…spontan irgendwohin gefahren, ohne Plan.|…plansız, aniden bir yere gitmedim.|…gone somewhere on the spot without a plan.
…an der Raststätte mehr ausgegeben als geplant.|…dinlenme tesisinde planladığımdan fazla para harcamadım.|…spent more than planned at a service station.`},

{id:'school',t:'std',a:'slf',nm:'Schulzeit|Okul Yılları|School days',
r:`…die Hausaufgaben im Bus machen?|…ödevini otobüste yapar?|…do their homework on the bus?
…beim Abschreiben auch den fremden Namen mit abschreiben?|…kopya çekerken arkadaşının adını da yazar?|…copy the other person’s name too when cheating?
…als Lehrer die coolsten Stunden machen?|…öğretmen olsa en havalı dersleri yapar?|…give the coolest lessons as a teacher?
…im Unterricht mit offenen Augen schlafen?|…derste gözü açık uyur?|…sleep in class with their eyes open?
…den ganzen Klassenchat vollschreiben?|…sınıf grubunu mesaja boğar?|…flood the class chat?
…am ersten Tag schon zu spät kommen?|…daha ilk gün geç kalır?|…be late on the very first day?
…die beste Ausrede der Welt erfinden?|…dünyanın en iyi bahanesini uydurur?|…come up with the best excuse in the world?
…für den Sportunterricht den Turnbeutel vergessen?|…beden dersinde eşofmanını unutur?|…forget their PE kit?
…eine Präsentation halten, ohne sie vorbereitet zu haben?|…hazırlanmadan sunum yapar?|…give a presentation without preparing it?
…in der Pause den Schulkiosk leer kaufen?|…teneffüste kantini boşaltır?|…buy up the whole school shop at break?`,
n:`…einen Spickzettel geschrieben.|…kopya kâğıdı hazırlamadım.|…written a cheat sheet.
…den Lehrer aus Versehen „Mama“ oder „Papa“ genannt.|…öğretmene yanlışlıkla „anne“ ya da „baba“ demedim.|…accidentally called a teacher “mum” or “dad”.
…so getan, als wäre ich krank.|…hasta numarası yapmadım.|…pretended to be ill.
…erst am Abend vorher gelernt.|…sınava sadece bir gece önceden çalışmadım.|…only studied the night before.
…im Unterricht so gelacht, dass ich raus musste.|…derste dışarı çıkarılacak kadar gülmedim.|…laughed so hard in class that I had to leave.
…meine Schultasche komplett zu Hause vergessen.|…okul çantamı tamamen evde unutmadım.|…left my whole school bag at home.
…eine Gruppenarbeit allein gemacht.|…grup ödevini tek başıma yapmadım.|…done a group project on my own.
…ein altes Klassenfoto versteckt.|…eski bir sınıf fotoğrafını saklamadım.|…hidden an old class photo.
…im falschen Klassenzimmer gesessen.|…yanlış sınıfta oturmadım.|…sat in the wrong classroom.
…eine Note zu Hause verschwiegen.|…evde bir notu gizlemedim.|…kept a grade secret at home.`},

{id:'film',t:'std',a:'pan',nm:'Filmabend|Film Gecesi|Movie night',
w:`Popcorn|Patlamış mısır|Popcorn;Fernbedienung|Kumanda|Remote control;Kuscheldecke|Battaniye|Blanket;Untertitel|Altyazı|Subtitles;Abspann|Jenerik|End credits;Regisseur|Yönetmen|Director;Stuntman|Dublör|Stunt double;Happy End|Mutlu son|Happy ending;Bösewicht|Kötü adam|Villain;Superheld|Süper kahraman|Superhero;Spoiler|Spoiler|Spoiler;Trailer|Fragman|Trailer;Fortsetzung|Devam filmi|Sequel;Leinwand|Beyaz perde|Cinema screen;Roter Teppich|Kırmızı halı|Red carpet;Drehbuch|Senaryo|Screenplay;Kinosessel|Sinema koltuğu|Cinema seat;3D-Brille|3D gözlük|3D glasses;Zeitlupe|Ağır çekim|Slow motion;Verfolgungsjagd|Kovalamaca|Car chase;Nachos|Nachos|Nachos;Hauptrolle|Başrol|Lead role;Filmmusik|Film müziği|Film score;Zeitreise|Zamanda yolculuk|Time travel`},

{id:'food',t:'std',a:'emoji',nm:'Foodies|Lezzet Avcıları|Foodies',
w:`Lasagne|Lazanya|Lasagne;Sushi|Suşi|Sushi;Döner|Döner|Doner kebab;Pfannkuchen|Pankek|Pancake;Knoblauchsoße|Sarımsak sosu|Garlic sauce;Mikrowelle|Mikrodalga|Microwave;Essstäbchen|Yemek çubukları|Chopsticks;Wassermelone|Karpuz|Watermelon;Kühlschrank|Buzdolabı|Fridge;Grillfest|Mangal|Barbecue;Zimtschnecke|Tarçınlı çörek|Cinnamon roll;Avocado|Avokado|Avocado;Chili|Acı biber|Chilli;Eiswaffel|Dondurma külahı|Ice cream cone;Bubble Tea|Bubble tea|Bubble tea;Pommes|Patates kızartması|Fries;Burger|Hamburger|Burger;Rechnung|Hesap|Bill;Trinkgeld|Bahşiş|Tip;Buffet|Açık büfe|Buffet;Ramen|Ramen|Ramen;Croissant|Kruvasan|Croissant;Ketchup|Ketçap|Ketchup;Lieferdienst|Paket servis|Food delivery`,
k:`Ein Sandwich schmeckt besser, wenn man es schräg durchschneidet.|Sandviç çapraz kesilince daha lezzetli olur.|A sandwich tastes better cut diagonally.
Scharf ist kein Geschmack, sondern Schmerz.|Acı bir tat değil, acının ta kendisidir.|Spicy isn’t a flavour, it’s pain.
Wer nichts bestellt, darf auch nicht mitessen.|Sipariş vermeyen başkasınınkinden yiyemez.|If you didn’t order, you don’t get a bite.
Das Beste am Brot ist die Kruste.|Ekmeğin en güzel yeri kabuğudur.|The crust is the best part of bread.
Nudeln darf man kleinschneiden.|Makarna kesilerek yenebilir.|Cutting up spaghetti is allowed.
Das Leckerste hebt man sich immer bis zum Schluss auf.|En lezzetli lokma hep sona saklanır.|You always save the best bite for last.
Selbst gekocht schmeckt immer besser als bestellt.|Ev yemeği her zaman siparişten lezzetlidir.|Home-cooked always beats takeaway.
Man darf jeden Tag das Gleiche essen.|Her gün aynı şeyi yemek normaldir.|Eating the same thing every day is fine.
Foto zuerst, Essen danach.|Önce fotoğraf, sonra yemek.|Photo first, food second.
Suppe zählt nicht als richtiges Essen.|Çorba tek başına yemek sayılmaz.|Soup doesn’t count as a proper meal.`},

{id:'fest',t:'rare',a:'party',nm:'Festival|Festival|Festival',
r:`…die Gruppe schon am Eingang verlieren?|…grubu daha girişte kaybeder?|…lose the group right at the entrance?
…in der ersten Reihe jeden Text mitsingen?|…en önde her şarkının sözlerini söyler?|…sing every lyric in the front row?
…das eigene Zelt nicht mehr finden?|…kendi çadırını bulamaz?|…not find their own tent again?
…mit völlig Fremden eine Polonaise starten?|…hiç tanımadığı insanlarla tren yapıp dans eder?|…start a conga line with total strangers?
…trotz Regen als Letztes nach Hause gehen?|…yağmura rağmen eve en son döner?|…be the last to go home despite the rain?
…das verrückteste Outfit tragen?|…en çılgın kıyafeti giyer?|…wear the craziest outfit?
…auf die Bühne geholt werden?|…sahneye çağrılır?|…get pulled up on stage?
…nach zwei Liedern schon die Schuhe ausziehen?|…iki şarkı sonra ayakkabılarını çıkarır?|…take their shoes off after two songs?
…das ganze Konzert nur durchs Handy sehen?|…bütün konseri telefon ekranından izler?|…watch the whole gig through their phone?
…am nächsten Tag keine Stimme mehr haben?|…ertesi gün sesi kısılır?|…have no voice left the next day?`,
n:`…auf dem Heimweg das ganze Konzert noch einmal nachgesungen.|…eve dönerken bütün konseri baştan söylemedim.|…sung the whole concert again on the way home.
…ein Autogramm bekommen.|…birinden imza almadım.|…got an autograph.
…bei einem Konzert Gänsehaut bekommen.|…bir konserde tüylerim diken diken olmadı.|…got goosebumps at a concert.
…so getan, als würde ich den Songtext kennen.|…şarkının sözlerini biliyormuş gibi yapmadım.|…pretended to know the lyrics.
…in einer Menschenmenge meine Freunde verloren.|…kalabalıkta arkadaşlarımı kaybetmedim.|…lost my friends in a crowd.
…für ein Ticket viel zu viel bezahlt.|…bir bilete gereğinden fazla para vermedim.|…paid far too much for a ticket.
…eine Band erst durch Zufall live entdeckt.|…bir grubu tesadüfen canlı dinleyip keşfetmedim.|…discovered a band live by accident.
…die ganze Nacht durchgemacht.|…bütün gece ayakta kalmadım.|…stayed up all night.
…mein Festivalbändchen wochenlang getragen.|…festival bilekliğimi haftalarca takmadım.|…worn a festival wristband for weeks.
…jemanden auf die Schultern genommen, damit er oder sie besser sieht.|…daha iyi görsün diye birini omzuma almadım.|…lifted someone onto my shoulders so they could see.`},

{id:'net',t:'rare',a:'bolt',nm:'Online|Çevrimiçi|Online',
k:`Sprachnachrichten über eine Minute sind unhöflich.|Bir dakikadan uzun sesli mesaj kabalıktır.|Voice messages over a minute are rude.
„Gesehen“ und nicht antworten ist völlig okay.|„Görüldü“ atıp cevap vermemek gayet normaldir.|Leaving someone on “seen” is totally fine.
Anrufen ohne Vorwarnung ist ein Angriff.|Haber vermeden aramak saldırıdır.|Calling without warning is an attack.
Ein Punkt am Satzende wirkt sauer.|Cümle sonuna nokta koymak kızgın gösterir.|A full stop at the end sounds angry.
Gruppenchats sollten nach einer Woche gelöscht werden.|Grup sohbetleri bir hafta sonra silinmeli.|Group chats should be deleted after a week.
Ein Tag ohne Handy ist besser als ein Tag Urlaub.|Telefonsuz bir gün, bir günlük tatilden iyidir.|A day without your phone beats a day off.
Wer seinen Akku unter 10 % lässt, hat sein Leben nicht im Griff.|Şarjı %10’un altına düşen hayatını toparlayamamıştır.|If your battery is under 10%, your life is a mess.
Filter gehören verboten.|Filtreler yasaklanmalı.|Filters should be banned.
Ein gutes Meme sagt mehr als ein langes Gespräch.|İyi bir meme uzun bir sohbetten fazlasını anlatır.|A good meme says more than a long talk.
Man darf die eigenen Posts liken.|İnsan kendi gönderisini beğenebilir.|Liking your own posts is fine.`,
r:`…aus Versehen ein uraltes Foto liken?|…yanlışlıkla çok eski bir fotoğrafı beğenir?|…accidentally like a really old photo?
…eine Nachricht in den falschen Chat schicken?|…mesajı yanlış gruba atar?|…send a message to the wrong chat?
…über Nacht viral gehen?|…bir gecede viral olur?|…go viral overnight?
…drei Stunden scrollen und es fünf Minuten nennen?|…üç saat kaydırıp beş dakika der?|…scroll for three hours and call it five minutes?
…für jedes Konto das gleiche Passwort nehmen?|…her hesapta aynı şifreyi kullanır?|…use the same password for everything?
…bei jeder Umfrage im Chat vergessen abzustimmen?|…gruptaki her ankete cevap vermeyi unutur?|…forget to answer every poll in the chat?
…einen ganzen Streit nur mit Emojis führen?|…bütün bir tartışmayı sadece emojiyle yapar?|…have a whole argument in emojis?
…im Videocall vergessen, dass das Mikro an ist?|…görüntülü aramada mikrofonun açık olduğunu unutur?|…forget their mic is on in a video call?
…27 Selfies machen und keins posten?|…27 selfie çekip hiçbirini paylaşmaz?|…take 27 selfies and post none?
…ohne Internet nach zehn Minuten nervös werden?|…internetsiz on dakikada huzursuz olur?|…get nervous after ten minutes offline?`},

{id:'wg',t:'rare',a:'never',nm:'WG-Leben|Ev Arkadaşları|Flatmates',
r:`…das Geschirr stehen lassen, bis es lebt?|…bulaşıkları canlanana kadar bekletir?|…leave the dishes until they come alive?
…den Joghurt der anderen essen?|…başkasının yoğurdunu yer?|…eat someone else’s yoghurt?
…um Mitternacht anfangen zu saugen?|…gece yarısı süpürge açar?|…start hoovering at midnight?
…den Putzplan schreiben und selbst nicht einhalten?|…temizlik planını yazıp kendisi uymaz?|…write the cleaning rota and ignore it?
…das Bad eine Stunde blockieren?|…banyoyu bir saat işgal eder?|…block the bathroom for an hour?
…sich dreimal im Monat aussperren?|…ayda üç kez kapıda kalır?|…lock themselves out three times a month?
…die Pflanzen aller Mitbewohner sterben lassen?|…herkesin çiçeklerini kurutur?|…let everyone’s plants die?
…für alle kochen, einfach so?|…durup dururken herkese yemek yapar?|…cook for everyone just because?
…die leere Milchpackung zurück in den Kühlschrank stellen?|…boş süt kutusunu dolaba geri koyar?|…put the empty milk carton back in the fridge?
…die Heizung heimlich höher drehen?|…kaloriferi gizlice açar?|…secretly turn up the heating?`,
n:`…fremdes Essen aus dem Kühlschrank genommen.|…dolaptan başkasının yemeğini almadım.|…taken someone else’s food from the fridge.
…so getan, als hätte ich die Klingel nicht gehört.|…zili duymamış gibi yapmadım.|…pretended not to hear the doorbell.
…mein Zimmer aufgeräumt, indem ich alles in den Schrank gestopft hab.|…her şeyi dolaba tıkarak odamı toplamadım.|…tidied my room by stuffing everything in the wardrobe.
…mich ausgesperrt.|…kapıda kalmadım.|…locked myself out.
…etwas kaputt gemacht und nichts gesagt.|…bir şeyi kırıp sessiz kalmadım.|…broken something and said nothing.
…in der Dusche Konzerte gegeben.|…duşta konser vermedim.|…given concerts in the shower.
…drei Tage lang dasselbe gegessen.|…üç gün boyunca aynı şeyi yemedim.|…eaten the same thing three days running.
…weiße Wäsche rosa gewaschen.|…beyaz çamaşırları pembe yapmadım.|…turned white washing pink.
…einen Zettel mit einer Beschwerde geschrieben.|…şikâyet notu yazmadım.|…left a complaint on a note.
…Besuch gehabt und vorher in fünf Minuten geputzt.|…misafir gelmeden beş dakikada evi temizlemedim.|…cleaned the place in five minutes before guests came.`,
k:`Putzpläne funktionieren nie.|Temizlik planları asla işe yaramaz.|Cleaning rotas never work.
Barfuß in der Wohnung ist besser als Hausschuhe.|Evde yalın ayak gezmek terlikten iyidir.|Barefoot at home beats slippers.
Wer kocht, muss nicht abwaschen.|Yemeği yapan bulaşık yıkamaz.|Whoever cooks doesn’t wash up.
Beste Freunde sollten nie zusammenziehen.|En iyi arkadaşlar asla aynı evde yaşamamalı.|Best friends should never move in together.
Ein Stuhl voller Klamotten ist ein normales Möbelstück.|Üstü giysi dolu sandalye normal bir mobilyadır.|A chair full of clothes is a normal piece of furniture.
Besuch muss sich immer ankündigen.|Misafir her zaman haber vermeli.|Guests should always announce themselves.
Das Bett muss man nicht jeden Tag machen.|Yatağı her gün toplamaya gerek yok.|You don’t have to make your bed every day.
Allein wohnen ist besser als mit anderen.|Yalnız yaşamak başkalarıyla yaşamaktan iyidir.|Living alone beats living with others.
Laute Musik am Sonntagmorgen ist erlaubt.|Pazar sabahı yüksek sesle müzik serbesttir.|Loud music on Sunday morning is allowed.
Socken müssen nicht zusammenpassen.|Çorapların eş olması gerekmez.|Socks don’t have to match.`},

{id:'win',t:'rare',a:'cup',nm:'Sieger-Abend|Şampiyonlar|Champions',
w:`Siegerehrung|Ödül töreni|Award ceremony;Goldmedaille|Altın madalya|Gold medal;Pokal|Kupa|Trophy;Verlängerung|Uzatma|Extra time;Startschuss|Start sesi|Starting gun;Podium|Podyum|Podium;Weltrekord|Dünya rekoru|World record;Marathon|Maraton|Marathon;Trillerpfeife|Düdük|Whistle;Maskottchen|Maskot|Mascot;Muskelkater|Kas ağrısı|Sore muscles;Aufwärmen|Isınma|Warm-up;Boxring|Boks ringi|Boxing ring;Tischtennis|Masa tenisi|Table tennis;Bowling|Bowling|Bowling;Trampolin|Trambolin|Trampoline;Schiedsrichter|Hakem|Referee;Comeback|Geri dönüş|Comeback;Außenseiter|Sürpriz takım|Underdog;Revanche|Rövanş|Rematch;Stadionwelle|Meksika dalgası|Mexican wave;Ersatzbank|Yedek kulübesi|Substitutes’ bench;Hürdenlauf|Engelli koşu|Hurdles;Ehrenrunde|Şeref turu|Lap of honour`},

{id:'red',t:'epic',a:'guess',nm:'Red Flags|Red Flags|Red Flags',
k:`„Bin in 5 Minuten da“ ist eine Red Flag.|„5 dakikaya oradayım“ red flag’dir.|“I’ll be there in 5 minutes” is a red flag.
Wer unhöflich zum Kellner ist, ist sofort raus.|Garsona kaba davranan anında elenir.|Rude to the waiter means you’re out.
Wer nie zugibt, dass er falsch liegt, ist anstrengender als jeder Lügner.|Hatasını hiç kabul etmeyen, yalancıdan daha yorucudur.|Someone who never admits a mistake is worse than a liar.
Wer keine Musik hört, ist verdächtig.|Hiç müzik dinlemeyen şüphelidir.|People who don’t listen to music are suspicious.
Zu nett ist auch eine Red Flag.|Fazla iyi olmak da red flag’dir.|Too nice is a red flag too.
Wer sein Handy immer umdreht, hat was zu verbergen.|Telefonunu hep ters koyan bir şey saklıyordur.|If your phone is always face down, you’re hiding something.
„Ich bin halt ehrlich“ sagen meistens nur gemeine Leute.|„Ben dobrayım“ diyenler genelde kırıcıdır.|“I’m just being honest” is mostly said by mean people.
Man merkt in fünf Minuten, ob man jemanden mag.|Birini sevip sevmediğin beş dakikada belli olur.|You know within five minutes if you like someone.
Wer Pläne kurz vorher absagt, macht es immer wieder.|Son anda iptal eden hep iptal eder.|Someone who cancels last minute will always do it.
Horoskope lesen ist eine Red Flag.|Burç yorumu okumak red flag’dir.|Reading horoscopes is a red flag.`,
n:`…eine Warnung von Freunden ignoriert.|…arkadaşlarımın uyarısını görmezden gelmedim.|…ignored a warning from friends.
…eine Ausrede benutzt, um früher zu gehen.|…erken gitmek için bahane uydurmadım.|…used an excuse to leave early.
…jemandem nur aus Höflichkeit zugestimmt.|…birine sırf nezaketen hak vermedim.|…agreed with someone just to be polite.
…stundenlang nicht geantwortet, obwohl ich online war.|…çevrimiçiyken birini saatlerce cevapsız bırakmadım.|…not replied for hours although I was online.
…jemanden im Internet gesucht, bevor wir uns getroffen haben.|…biriyle tanışmadan önce onu internette aratmadım.|…looked someone up online before meeting them.
…„Ist okay“ gesagt, obwohl es nicht okay war.|…sorun varken „sorun yok“ demedim.|…said “it’s fine” when it wasn’t.
…einen Geburtstag vergessen und die Schuld aufs Handy geschoben.|…bir doğum gününü unutup suçu telefona atmadım.|…forgotten a birthday and blamed my phone.
…nach einem Streit extra lange geschwiegen.|…tartışmadan sonra inadına uzun süre susmadım.|…kept quiet extra long after an argument.
…über einen Witz gelacht, den ich nicht verstanden hab.|…anlamadığım bir espriye gülmedim.|…laughed at a joke I didn’t get.
…ein Geheimnis weitererzählt.|…bir sırrı başkasına anlatmadım.|…passed on a secret.`,
r:`…jede Red Flag sehen und trotzdem weitermachen?|…bütün red flag’leri görüp yine de devam eder?|…see every red flag and carry on anyway?
…„5 Minuten“ sagen und eine Stunde brauchen?|…„5 dakika“ deyip bir saat bekletir?|…say “5 minutes” and take an hour?
…für einen Streit eine Präsentation vorbereiten?|…tartışma için sunum hazırlar?|…prepare slides for an argument?
…jeden Beef in der Gruppe als Erstes wissen?|…gruptaki her olayı ilk duyar?|…hear about every bit of drama first?
…niemals zugeben, dass er oder sie falsch liegt?|…yanıldığını asla kabul etmez?|…never admit they’re wrong?
…die besten Ratschläge geben und selbst keinen befolgen?|…en iyi tavsiyeyi verip kendisi uymaz?|…give the best advice and follow none of it?
…eine Freundschaft wegen eines Brettspiels riskieren?|…bir kutu oyunu yüzünden arkadaşlığı riske atar?|…risk a friendship over a board game?
…Screenshots als Beweis aufheben?|…kanıt diye ekran görüntüsü saklar?|…keep screenshots as evidence?
…sich am schnellsten in ein Drama reinsteigern?|…bir dramaya en hızlı kapılır?|…get worked up over drama the fastest?
…nach „Wir müssen reden“ das Land verlassen?|…„konuşmamız lazım“ mesajından sonra ülkeyi terk eder?|…leave the country after “we need to talk”?`},

{id:'seat',t:'epic',a:'hot',nm:'Heißer Stuhl|Sıcak Koltuk|Hot seat',
tt:`Was glauben hier alle über dich, obwohl es gar nicht stimmt?|Buradaki herkesin senin hakkında yanlış bildiği şey ne?|What does everyone here believe about you that isn’t true?
Wer aus der Runde kennt dich am besten und warum?|Gruptan seni en iyi kim tanıyor, neden?|Who here knows you best, and why?
Welche Meinung von dir hast du komplett geändert?|Hangi konuda fikrini tamamen değiştirdin?|Which opinion of yours have you completely changed?
Worauf bist du stolz, erzählst es aber nie?|Gurur duyup hiç anlatmadığın şey ne?|What are you proud of but never mention?
Was war das Unangenehmste, was dir diesen Monat passiert ist?|Bu ay başına gelen en utandırıcı şey neydi?|What’s the most awkward thing that happened to you this month?
Welchen Rat hättest du besser befolgt?|Keşke hangi tavsiyeyi dinleseydin?|Which advice should you have followed?
Bei wem aus der Runde würdest du dich zuerst melden, wenn du Mist gebaut hast?|Başın derde girse gruptan ilk kimi ararsın?|Who here would you call first if you messed up?
Was kannst du richtig schlecht, tust aber so, als könntest du es?|Yapamadığın halde yapabiliyormuş gibi davrandığın şey ne?|What are you terrible at but pretend you can do?`,
tp:`Lass die Runde drei Ja-Nein-Fragen stellen und antworte sofort.|Grup sana üç evet-hayır sorusu sorsun, hemen cevapla.|Let the group ask three yes-or-no questions and answer right away.
Halte 30 Sekunden Augenkontakt mit der Person gegenüber, ohne zu lachen.|Karşındakiyle 30 saniye gülmeden göz teması kur.|Hold eye contact with the person opposite for 30 seconds without laughing.
Verkaufe der Runde deinen linken Schuh wie in einer Werbung.|Sol ayakkabını gruba reklamdaymış gibi sat.|Sell your left shoe to the group like in an advert.
Mach jemanden aus der Runde nach, bis erraten wird, wer es ist.|Gruptan birini, kim olduğu bilinene kadar taklit et.|Imitate someone here until the others guess who it is.
Erzähl zwei Wahrheiten und eine Lüge. Die Runde rät.|İki doğru, bir yalan söyle. Grup tahmin etsin.|Tell two truths and a lie. The group guesses.
Beantworte die nächsten zwei Fragen nur mit Gegenfragen.|Sonraki iki soruya sadece soruyla cevap ver.|Answer the next two questions only with questions.
Sag jedem in der Runde ein ehrliches Kompliment.|Gruptaki herkese içten bir iltifat et.|Give everyone here an honest compliment.
Sprich bis zu deinem nächsten Zug wie ein Nachrichtensprecher.|Bir sonraki sırana kadar haber spikeri gibi konuş.|Talk like a newsreader until your next turn.`,
r:`…auf dem heißen Stuhl keine Minute durchhalten?|…sıcak koltukta bir dakika bile dayanamaz?|…not last a minute in the hot seat?
…jede Frage mit einer Gegenfrage beantworten?|…her soruya soruyla cevap verir?|…answer every question with a question?
…beim Lügen sofort rot werden?|…yalan söylerken hemen kızarır?|…blush the moment they lie?
…ein Geheimnis nach fünf Minuten verraten?|…bir sırrı beş dakikada ağzından kaçırır?|…spill a secret within five minutes?
…im Verhör den Polizisten zum Lachen bringen?|…sorguda polisi güldürür?|…make the detective laugh during questioning?
…für die Gruppe die Schuld auf sich nehmen?|…grup için suçu üstlenir?|…take the blame for the group?
…die peinlichste Frage des Abends stellen?|…gecenin en utandırıcı sorusunu sorar?|…ask the most awkward question of the night?
…immer genau wissen, wann jemand lügt?|…birinin yalan söylediğini hep anlar?|…always know when someone’s lying?
…sich aus jeder Situation rausreden?|…her durumdan konuşarak sıyrılır?|…talk their way out of anything?
…am meisten überrascht sein, was die Gruppe über sie oder ihn denkt?|…grubun onun hakkında düşündüklerine en çok şaşırır?|…be most surprised by what the group thinks of them?`},

{id:'horror',t:'epic',a:'vamp',nm:'Horror-Nacht|Korku Gecesi|Horror night',
w:`Vampir|Vampir|Vampire;Geisterhaus|Perili ev|Haunted house;Zombie|Zombi|Zombie;Keller|Bodrum|Basement;Taschenlampe|El feneri|Torch;Spinnennetz|Örümcek ağı|Spider web;Friedhof|Mezarlık|Graveyard;Kettensäge|Motorlu testere|Chainsaw;Schatten|Gölge|Shadow;Schrei|Çığlık|Scream;Mumie|Mumya|Mummy;Fledermaus|Yarasa|Bat;Stromausfall|Elektrik kesintisi|Power cut;Puppe|Oyuncak bebek|Doll;Nebel|Sis|Fog;Gänsehaut|Tüylerin diken diken olması|Goosebumps;Fluch|Lanet|Curse;Verlassenes Hotel|Terk edilmiş otel|Abandoned hotel;Albtraum|Kâbus|Nightmare;Sarg|Tabut|Coffin;Falltür|Gizli kapak|Trapdoor;Hexe|Cadı|Witch;Knarrende Tür|Gıcırdayan kapı|Creaking door;Clownmaske|Palyaço maskesi|Clown mask`,
tt:`Was war dein schlimmster Albtraum?|En kötü kâbusun neydi?|What was your worst nightmare?
Vor welchem harmlosen Tier hast du Angst?|Hangi zararsız hayvandan korkuyorsun?|Which harmless animal are you scared of?
Hast du schon mal etwas erlebt, das du dir nicht erklären kannst?|Açıklayamadığın bir şey yaşadın mı?|Has anything ever happened to you that you can’t explain?
Welcher Film war dir zu gruselig?|Hangi film sana fazla korkunç geldi?|Which film was too scary for you?
Wer aus der Runde würde im Horrorfilm als Erstes fliehen?|Korku filminde gruptan ilk kim kaçardı?|Who here would run first in a horror film?
Schaust du unters Bett oder in den Schrank, bevor du schläfst?|Uyumadan önce yatağın altına ya da dolaba bakar mısın?|Do you check under the bed or in the wardrobe before sleeping?
Welches Geräusch macht dir nachts Angst?|Gece hangi ses seni korkutur?|Which sound scares you at night?
Würdest du allein in einem verlassenen Hotel übernachten?|Terk edilmiş bir otelde tek başına kalır mıydın?|Would you spend a night alone in an abandoned hotel?`,
tp:`Erzähl in 60 Sekunden eine Gruselgeschichte, die in diesem Raum spielt.|60 saniyede bu odada geçen bir korku hikâyesi anlat.|Tell a scary story set in this room in 60 seconds.
Lach 15 Sekunden lang wie ein Filmbösewicht.|15 saniye boyunca film kötüsü gibi gül.|Laugh like a film villain for 15 seconds.
Lauf wie ein Zombie einmal durch den Raum.|Zombi gibi odada bir tur at.|Walk across the room like a zombie.
Flüstere bis zu deinem nächsten Zug nur noch.|Bir sonraki sırana kadar sadece fısılda.|Only whisper until your next turn.
Mach ein Gruselgeräusch, bis jemand sagt, dass es wirkt.|Biri „işe yaradı“ diyene kadar korkunç bir ses çıkar.|Make a creepy noise until someone says it works.
Starr 30 Sekunden bewegungslos eine Person an wie eine Puppe.|30 saniye oyuncak bebek gibi kıpırdamadan birine bak.|Stare at someone like a doll for 30 seconds without moving.
Spiel nach, wie du auf ein Geräusch im Keller reagierst.|Bodrumdan gelen bir sese nasıl tepki vereceğini canlandır.|Act out how you’d react to a noise in the basement.
Beschreib deinen Tag so, als wäre er ein Horrorfilm-Trailer.|Gününü korku filmi fragmanı gibi anlat.|Describe your day like a horror film trailer.`},

{id:'moon',t:'leg',a:'wolf',nm:'Vollmond|Dolunay|Full moon',
w:`Werwolf|Kurt adam|Werewolf;Vollmond|Dolunay|Full moon;Mitternacht|Gece yarısı|Midnight;Lagerfeuer|Kamp ateşi|Campfire;Sternschnuppe|Kayan yıldız|Shooting star;Eule|Baykuş|Owl;Nachtwanderung|Gece yürüyüşü|Night hike;Glühwürmchen|Ateş böceği|Firefly;Schlafwandler|Uyurgezer|Sleepwalker;Teleskop|Teleskop|Telescope;Rudel|Sürü|Pack of wolves;Geheimnis|Sır|Secret;Maske|Maske|Mask;Verrat|İhanet|Betrayal;Kerze|Mum|Candle;Wald|Orman|Forest;Mondlandung|Aya iniş|Moon landing;Ebbe und Flut|Gelgit|Tides;Kristallkugel|Kristal küre|Crystal ball;Verwandlung|Dönüşüm|Transformation;Nachtschicht|Gece vardiyası|Night shift;Astronaut|Astronot|Astronaut;Traumfänger|Düş kapanı|Dreamcatcher;Schlaflosigkeit|Uykusuzluk|Insomnia`,
tt:`Was machst du nachts, wenn du nicht schlafen kannst?|Gece uyuyamayınca ne yaparsın?|What do you do at night when you can’t sleep?
Welches Geheimnis würdest du nur am Lagerfeuer erzählen?|Hangi sırrını sadece kamp ateşinde anlatırdın?|Which secret would you only tell around a campfire?
Wem aus der Runde würdest du bei Werwolf nie vertrauen?|Vampir Köylü oynarken gruptan kime asla güvenmezsin?|Who here would you never trust in a game of Werewolf?
Was war der verrückteste Traum, an den du dich erinnerst?|Hatırladığın en çılgın rüya neydi?|What’s the craziest dream you remember?
Was würdest du tun, wenn die Nacht 24 Stunden dauern würde?|Gece 24 saat sürse ne yapardın?|What would you do if night lasted 24 hours?
Was war deine beste Nacht mit Freunden?|Arkadaşlarınla en güzel gecen hangisiydi?|What was your best night with friends?
Welche Seite von dir kennt hier niemand?|Buradaki kimsenin bilmediği yanın ne?|Which side of you does nobody here know?
Worüber denkst du nach, wenn du aus dem Fenster schaust?|Pencereden bakarken ne düşünürsün?|What do you think about when you look out of the window?`,
tp:`Heul den Mond an, so überzeugend du kannst.|Aya doğru olabildiğince inandırıcı ulu.|Howl at the moon as convincingly as you can.
Verwandle dich in Zeitlupe in einen Werwolf.|Ağır çekimde kurt adama dönüş.|Turn into a werewolf in slow motion.
Sag jeder Person mit verstellter Stimme die Zukunft voraus.|Sesini değiştirip herkesin geleceğini söyle.|Tell everyone’s fortune in a disguised voice.
Überzeuge die Runde 30 Sekunden lang, dass du kein Werwolf bist.|Grubu 30 saniyede kurt adam olmadığına ikna et.|Convince the group for 30 seconds that you’re not a werewolf.
Schließ die Augen und errate, wer dir auf die Schulter tippt.|Gözlerini kapat, omzuna kimin dokunduğunu tahmin et.|Close your eyes and guess who taps your shoulder.
Erfinde ein Sternbild und erzähl seine Geschichte.|Bir takımyıldızı uydur ve hikâyesini anlat.|Invent a constellation and tell its story.
Spiel 30 Sekunden lang einen Schlafwandler.|30 saniye boyunca uyurgezer rolü yap.|Act like a sleepwalker for 30 seconds.
Erfindet zusammen einen geheimen Handschlag. Du führst an.|Birlikte gizli bir el sıkışma uydurun. Lider sensin.|Invent a secret handshake together. You lead.`,
r:`…heimlich ein Werwolf sein?|…gizlice kurt adam olur?|…secretly be a werewolf?
…die Gruppe für den eigenen Sieg verraten?|…kazanmak için grubu satar?|…betray the group to win?
…um drei Uhr nachts die besten Ideen haben?|…en iyi fikirleri gece üçte bulur?|…have their best ideas at 3 a.m.?
…im Schlaf reden und alles ausplaudern?|…uykusunda konuşup her şeyi anlatır?|…talk in their sleep and give everything away?
…bei der Nachtwanderung vorausgehen?|…gece yürüyüşünde en önde gider?|…lead the way on a night hike?
…mit einer Taschenlampe schlafen?|…el feneriyle uyur?|…sleep with a torch?
…bei Vollmond komplett durchdrehen?|…dolunayda tamamen çıldırır?|…go completely wild at full moon?
…drei Nächte hintereinander nicht vor vier schlafen?|…üç gece üst üste dörtten önce uyumaz?|…stay up past four three nights running?
…nachts heimlich den Kühlschrank plündern?|…gece gizlice buzdolabını yağmalar?|…secretly raid the fridge at night?
…allein in einer Hütte im Wald wohnen?|…ormandaki kulübede tek başına yaşar?|…live alone in a cabin in the woods?`},

{id:'esk',t:'leg',a:'boom',nm:'Eskalation|Kontrolden Çıktı|Out of control',
tt:`Was war die verrückteste spontane Idee, die du durchgezogen hast?|Yaptığın en çılgın ani plan neydi?|What’s the craziest spur-of-the-moment idea you went through with?
Bei welcher Aktion warst du froh, dass niemand gefilmt hat?|Hangi olayda „iyi ki kimse çekmemiş“ dedin?|When were you glad nobody was filming?
Wer aus der Runde bringt dich am meisten in Schwierigkeiten?|Gruptan başını en çok kim derde sokar?|Who here gets you into the most trouble?
Was war dein lautester Lachanfall und warum?|En büyük gülme krizin neydi, neden?|What was your loudest laughing fit about?
Welche Regel brichst du regelmäßig?|Hangi kuralı düzenli olarak çiğniyorsun?|Which rule do you break regularly?
Was steht auf deiner Liste, das du dich noch nicht getraut hast?|Listende olup hâlâ cesaret edemediğin şey ne?|What’s on your list that you haven’t dared to do yet?
Was war die peinlichste Panne vor vielen Leuten?|Kalabalık önünde yaşadığın en büyük rezillik neydi?|What was your worst mishap in front of a crowd?
Welchen Abend würdest du sofort noch mal erleben?|Hangi geceyi hemen tekrar yaşardın?|Which night would you relive right away?`,
tp:`Tanz 30 Sekunden ohne Musik, als wärst du auf einer riesigen Bühne.|Dev bir sahnedeymiş gibi 30 saniye müziksiz dans et.|Dance for 30 seconds without music as if on a huge stage.
Die Runde wählt ein Wort. Bau es in deine nächsten drei Sätze ein.|Grup bir kelime seçsin. Sonraki üç cümlende kullan.|The group picks a word. Use it in your next three sentences.
Kommentiere eine Minute lang alles im Raum wie ein Sportreporter.|Bir dakika boyunca odadaki her şeyi spor spikeri gibi anlat.|Commentate on everything in the room like a sports reporter for a minute.
Tausch mit jemandem den Platz und spiel eine Runde lang diese Person.|Biriyle yer değiştir ve bir tur boyunca onu oyna.|Swap seats with someone and be that person for a round.
Halte eine Dankesrede für einen Preis, den die Runde erfindet.|Grubun uydurduğu bir ödül için teşekkür konuşması yap.|Give an acceptance speech for an award the group makes up.
Sing den Refrain deines Lieblingslieds nur mit „La“.|En sevdiğin şarkının nakaratını sadece „la“ diyerek söyle.|Sing the chorus of your favourite song using only “la”.
Führe eine Polonaise durch den Raum an.|Herkesi arkana al ve odada trencilik yapın.|Lead a conga line through the room.
Rede eine Minute lang ohne das Wort „ich“.|Bir dakika „ben“ demeden konuş.|Talk for a minute without saying “I”.`,
n:`…eine Party als Letztes verlassen.|…bir partiden en son ayrılan olmadım.|…been the last to leave a party.
…so laut gelacht, dass sich alle umgedreht haben.|…herkes dönüp bakacak kadar yüksek gülmedim.|…laughed so loudly that everyone turned round.
…auf einem Tisch oder Stuhl getanzt.|…masanın ya da sandalyenin üstünde dans etmedim.|…danced on a table or chair.
…eine Wette verloren und musste sie einlösen.|…iddia kaybedip cezasını çekmedim.|…lost a bet and done the forfeit.
…mitten in der Nacht Hunger gehabt und gekocht.|…gecenin ortasında acıkıp yemek yapmadım.|…cooked in the middle of the night.
…vor Fremden Karaoke gesungen.|…yabancıların önünde karaoke yapmadım.|…sung karaoke in front of strangers.
…eine Überraschungsparty verraten.|…sürpriz partiyi ağzımdan kaçırmadım.|…given away a surprise party.
…„nur kurz“ gesagt und bin fünf Stunden geblieben.|…„beş dakika“ deyip beş saat kalmadım.|…said “just for a bit” and stayed five hours.
…ein Kostüm getragen, obwohl es keine Mottoparty war.|…kostüm partisi olmayan bir partiye kostümle gitmedim.|…worn a costume to a party that wasn’t fancy dress.
…in der Öffentlichkeit eine Wasserschlacht angefangen.|…dışarıda su savaşı başlatmadım.|…started a water fight in public.`,
r:`…aus einem ruhigen Abend eine Legende machen?|…sakin bir geceyi efsaneye çevirir?|…turn a quiet night into a legend?
…„Nur kurz“ sagen und als Letztes gehen?|…„çok kalmam“ deyip en son gider?|…say “just for a bit” and leave last?
…den DJ um das gleiche Lied dreimal bitten?|…DJ’den aynı şarkıyı üç kez ister?|…ask the DJ for the same song three times?
…spontan in ein anderes Land fahren?|…bir anda başka ülkeye gider?|…spontaneously travel to another country?
…bei einer Wette niemals Nein sagen?|…hiçbir iddiaya hayır demez?|…never say no to a bet?
…den Nachbarn persönlich zur Party holen?|…komşuyu bizzat partiye çağırır?|…go next door and bring the neighbour to the party?
…als Erstes auf der Tanzfläche stehen?|…piste ilk çıkan olur?|…be first on the dance floor?
…die ganze Gruppe zu einer dummen Idee überreden?|…bütün grubu saçma bir fikre ikna eder?|…talk the whole group into a silly idea?
…am nächsten Tag alle Geschichten übertreiben?|…ertesi gün her hikâyeyi abartır?|…exaggerate every story the next day?
…im Kostüm zur Arbeit oder Schule gehen?|…işe ya da okula kostümle gider?|…go to work or school in a costume?`},

{id:'truth',t:'leg',a:'lie',nm:'Nur die Wahrheit|Sadece Gerçekler|Nothing but the truth',
tt:`Wann hast du heute zuletzt geschwindelt?|Bugün en son ne zaman ufak bir yalan söyledin?|When did you last fib today?
Welche Notlüge benutzt du am häufigsten?|En sık hangi beyaz yalanı söylersin?|Which white lie do you use most?
Was wolltest du jemandem hier schon lange sagen?|Buradaki birine uzun zamandır söylemek istediğin şey ne?|What have you wanted to tell someone here for ages?
Wofür müsstest du dich eigentlich noch entschuldigen?|Aslında hâlâ ne için özür dilemen gerekiyor?|What do you still owe someone an apology for?
Welches Kompliment hat dich am meisten berührt?|Seni en çok etkileyen iltifat hangisiydi?|Which compliment touched you the most?
Was würdest du ändern, wenn du gestern noch mal erleben könntest?|Dünü tekrar yaşasan neyi değiştirirdin?|What would you change if you could relive yesterday?
Worüber hast du deine Eltern lange im Dunkeln gelassen?|Ailenden uzun süre sakladığın şey neydi?|What did you keep from your parents for a long time?
Was denkst du über den Spitznamen, den man dir gegeben hat?|Sana takılan lakap hakkında ne düşünüyorsun?|What do you think of the nickname people gave you?`,
tp:`Erzähl eine erfundene Geschichte so, dass alle sie glauben.|Uydurma bir hikâyeyi herkesin inanacağı şekilde anlat.|Tell a made-up story so that everyone believes it.
Sag der Person links von dir, was du an ihr bewunderst.|Solundaki kişiye onda neyi takdir ettiğini söyle.|Tell the person on your left what you admire about them.
Beantworte fünf schnelle Fragen, ohne zu zögern.|Beş hızlı soruya duraksamadan cevap ver.|Answer five quick questions without hesitating.
Halte 30 Sekunden ein Pokerface, während die Runde dich zum Lachen bringen will.|Grup seni 30 saniye güldürmeye çalışırken ifadeni bozma.|Keep a poker face while the group tries to make you laugh for 30 seconds.
Behaupte etwas über dich. Die Runde stimmt ab: wahr oder gelogen?|Kendin hakkında bir şey iddia et. Grup oylasın: doğru mu, yalan mı?|Claim something about yourself. The group votes: true or false?
Entschuldige dich feierlich bei einem Gegenstand im Raum.|Odadaki bir eşyadan resmî bir şekilde özür dile.|Formally apologise to an object in the room.
Beschreib dich in drei ehrlichen Wörtern.|Kendini üç dürüst kelimeyle anlat.|Describe yourself in three honest words.
Lies aus dem Gesicht einer Person, was sie gerade denkt.|Birinin yüzünden şu an ne düşündüğünü oku.|Read from someone’s face what they’re thinking right now.`,
k:`Notlügen sind völlig okay.|Beyaz yalanlar gayet normaldir.|White lies are totally fine.
Beste Freunde sollten sich wirklich alles sagen.|En iyi arkadaşlar birbirine gerçekten her şeyi söylemeli.|Best friends should tell each other absolutely everything.
Eine schlechte Ausrede ist schlimmer als gar keine.|Kötü bahane, hiç bahane olmamasından beterdir.|A bad excuse is worse than none.
Ehrlich sein ist wichtiger als nett sein.|Dürüst olmak nazik olmaktan önemlidir.|Being honest matters more than being nice.
Jeder redet über andere. Wer das leugnet, lügt.|Herkes başkaları hakkında konuşur. İnkâr eden yalan söylüyordur.|Everyone talks about others. Anyone who denies it is lying.
Ein schlechtes Geschenk darf man umtauschen, ohne es zu sagen.|Beğenilmeyen hediye söylenmeden değiştirilebilir.|You can swap a bad present without saying so.
Man merkt immer, wenn jemand lügt.|Birinin yalan söylediği her zaman anlaşılır.|You can always tell when someone is lying.
Versprechen gelten auch nach zehn Jahren.|Sözler on yıl sonra bile geçerlidir.|Promises still count after ten years.
Schweigen ist auch eine Lüge.|Susmak da bir yalandır.|Silence is a lie too.
Wer zu spät sagt, dass er sauer ist, ist selbst schuld.|Kızdığını geç söyleyen kendisi suçludur.|If you say too late that you’re angry, it’s your own fault.`,
n:`…geschwindelt, um jemanden nicht zu verletzen.|…birini kırmamak için yalan söylemedim.|…fibbed to spare someone’s feelings.
…eine Ausrede gebraucht, die sofort aufgeflogen ist.|…anında ortaya çıkan bir bahane uydurmadım.|…used an excuse that was exposed right away.
…jemanden gedeckt.|…birini korumak için susmadım.|…covered for someone.
…etwas gestanden, das niemand gemerkt hätte.|…kimsenin fark etmeyeceği bir şeyi itiraf etmedim.|…confessed something nobody would have noticed.
…gesagt, ich sei schon unterwegs, obwohl ich noch im Bett lag.|…yataktayken „yoldayım“ demedim.|…said I was on my way while still in bed.
…„Hab ich gelesen“ gesagt, ohne es gelesen zu haben.|…okumadan „okudum“ demedim.|…said “I’ve read it” without reading it.
…so getan, als könnte ich mich an jemanden erinnern.|…birini hatırlıyormuş gibi yapmadım.|…pretended to remember someone.
…die Wahrheit gesagt und es bereut.|…doğruyu söyleyip pişman olmadım.|…told the truth and regretted it.
…jemandem die Schuld gegeben, obwohl ich es war.|…suç bendeyken başkasını suçlamadım.|…blamed someone else when it was me.
…ein Geschenk gelobt und danach nie benutzt.|…hiç kullanmadığım bir hediyeyi övmedim.|…praised a present and never used it.`}
];
var GM={imp:'w',who:'w',rather:'r',never:'n',take:'k',tod:'tt'},LG=['de','tr','en'];
var col=function(s,i){return s.split('\n').map(function(l){return l.split('|')[i]}).join('\n')};
P.forEach(function(p){
  p.nm=p.nm.split('|');p.g=Object.keys(GM).filter(function(g){return p[GM[g]]});
  p.words=p.w?p.w.split(';').length:0;p.cards=['r','n','k','tt','tp'].reduce(function(a,k){return a+(p[k]?p[k].split('\n').length:0)},0);
  LG.forEach(function(l,i){var k='pk_'+p.id;
    [['RATHER_CARDS','r',''],['NEVER_CARDS','n',''],['TAKES','k',''],['TOD_CARDS','tt','t'],['TOD_CARDS','tp','p']].forEach(function(x){var C=window[x[0]];if(C&&C[l]&&p[x[1]])C[l][x[2]+k]=col(p[x[1]],i)})})});
var KEY='kk_packs',WEEK=6048e5;
var get=function(){try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');return {own:(Array.isArray(s.own)?s.own:[]).filter(function(i){return P.some(function(p){return p.id===i})}),at:+s.at||0}}catch(e){return {own:[],at:0}}};
window.KK_PK={list:P,week:WEEK,get:get,
  by:function(id){return P.filter(function(p){return p.id===id})[0]},
  has:function(id){return get().own.indexOf(id)>=0},
  /* time until the next free pack; 0 = ready */
  wait:function(){var s=get(),n=Date.now();if(s.at>n+6e4){/* the clock was ahead when the pack was opened: the week starts now */s.at=n;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}return s.at?Math.max(0,s.at+WEEK-n):0},
  add:function(id,free){var s=get();if(s.own.indexOf(id)<0)s.own.push(id);if(free)s.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}},
  /* "pk_red" as mood of a game: only if it belongs to this phone */
  ok:function(m){return this.has(String(m).slice(3))}};
/* game pages: owned packs appear as extra moods */
if(document.querySelector){var g=(location.pathname.split('/').pop()||'').replace('.html',''),seg=document.querySelector('.seg.mood'),K={rather:'r',never:'n',take:'k',tod:'tt'}[g];
  if(seg&&K){var l='de';try{l=window.KK&&KK.lang?KK.lang():'de'}catch(e){}var li=Math.max(0,LG.indexOf(l)),own=get().own;
    P.forEach(function(p){if(!p[K])return;var b=document.createElement('button');b.type='button';b.setAttribute('data-v','pk_'+p.id);b.textContent='✨ '+p.nm[li];if(own.indexOf(p.id)<0)b.className='hide';seg.appendChild(b)})}}
})();
