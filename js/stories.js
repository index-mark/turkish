// Stories. One sentence per line: word|meaning  *word|meaning|lesson-id (highlighted grammar) // translation
// _ in a meaning is a space. A blank line starts a new paragraph.
window.STORIES = [
{id:'s1',lv:'A1',t:'Boncuk nerede?',en:'Where is Boncuk?',place:'Kadıköy market',g:'-iyor, var / yok, -de / -e / -den',
x:`Kadıköy’de|in_Kadıköy küçük|small bir|a balıkçı|fishmonger *var.|there_is|a1-3 // There is a small fishmonger’s in Kadıköy.
Balıkçının|of_the_fishmonger *adı|his_name|a1-7 Hasan.|Hasan_(name) // The fishmonger’s name is Hasan.
Hasan|Hasan Bey’in|Mr,_of bir|a *kedisi|his_cat|a1-7 var.|there_is // Hasan Bey has a cat.
Kedinin|of_the_cat adı|its_name Boncuk.|Boncuk,_“bead” // The cat’s name is Boncuk.
Boncuk|Boncuk turuncu,|orange tembel|lazy ve|and çok|very mutlu.|happy // Boncuk is orange, lazy and very happy.

Bugün|today salı.|Tuesday // Today is Tuesday.
Saat|clock,_time dokuz.|nine // It is nine o’clock.
Hasan|Hasan Bey|Mr dükkânı|the_shop_(object) *açıyor,|is_opening|a1-5 ama|but Boncuk|Boncuk *yok.|there_isn’t|a1-3 // Hasan Bey is opening the shop, but Boncuk isn’t there.
Hasan|Hasan Bey|Mr masanın|of_the_table *altına|to_its_underside|a1-6 bakıyor.|is_looking // Hasan Bey looks under the table.
Boncuk|Boncuk orada|there *değil.|is_not|a1-2 // Boncuk is not there.
Kapının|of_the_door *arkasına|to_its_back|a1-6 bakıyor.|is_looking // He looks behind the door.
Orada|there da|also yok.|there_isn’t // He isn’t there either.

Hasan|Hasan Bey|Mr sokağa|to_the_street *çıkıyor.|is_going_out|a1-5 // Hasan Bey goes out into the street.
–|— Affedersiniz,|excuse_me Ayşe|Ayşe_(name) Hanım,|Mrs *kedimi|my_cat_(object)|a1-8 *görüyor|see|a1-5 musunuz?|do_you // “Excuse me, Ayşe Hanım, can you see my cat?”
–|— Hayır,|no Hasan|Hasan Bey,|Mr burada|here üç|three kedi|cat *var|there_are|a1-3 ama|but Boncuk|Boncuk yok.|there_isn’t // “No, Hasan Bey, there are three cats here, but Boncuk isn’t among them.”
–|— Teşekkür|thanks ederim.|I_do // “Thank you.”

Hasan|Hasan Bey|Mr düz|straight gidiyor,|is_going sonra|then *sağa|to_the_right|a1-6 dönüyor.|is_turning // Hasan Bey goes straight on, then turns right.
Köşede|on_the_corner bir|a fırın|bakery *var.|there_is|a1-3 // There is a bakery on the corner.
Fırının|of_the_bakery *önünde|in_front_of_it|a1-6 çocuklar|children duruyor|are_standing ve|and gülüyor.|are_laughing // Children are standing in front of the bakery and laughing.
–|— Çocuklar,|children *neye|at_what|a1-6 gülüyorsunuz?|are_you_laughing // “Children, what are you laughing at?”
–|— Amca,|uncle_(any_older_man) *bak!|look|a1-8 // “Uncle, look!”
Boncuk|Boncuk fırının|of_the_bakery penceresinde|in_its_window *uyuyor.|is_sleeping|a1-5 // Boncuk is sleeping in the bakery window.
Ekmekler|the_loaves *sıcak,|hot|a1-2 Boncuk|Boncuk da|also sıcak.|warm // The loaves are warm, and so is Boncuk.

–|— Boncuk!|Boncuk *Sen|you|a1-2 balıkçı|fishmonger kedisisin,|you_are_the_cat_of fırıncı|baker kedisi|cat_of *değilsin!|you_are_not|a1-2 // “Boncuk! You are a fishmonger’s cat, not a baker’s cat!”
Boncuk|Boncuk bir|one gözünü|its_eye_(object) *açıyor,|is_opening|a1-5 “miyav”|meow diyor|is_saying ve|and yine|again uyuyor.|is_sleeping // Boncuk opens one eye, says “meow” and goes back to sleep.`,
q:`Who is Boncuk?|The fishmonger’s cat|The fishmonger’s cat;The baker’s son;A customer;Ayşe Hanım’s cat
Where does Hasan Bey look first?|Under the table|Under the table;Behind the mosque;In the bakery;On the roof
How many cats are near Ayşe Hanım?|Three|One;Two;Three;Five
Fırın nerede?|Köşede|Köşede;Denizde;Okulda;Evin içinde
Boncuk ne yapıyor?|Pencerede uyuyor|Balık yiyor;Pencerede uyuyor;Eve gidiyor;Süt içiyor`},

{id:'s2',lv:'A1',t:'İki çay, bir simit, bir kedi',en:'Two teas, one simit, one cat',place:'A tea garden by the sea',g:'istiyorum, -i, numbers, possessives',
x:`Elif|Elif_(name) *İstanbul’da|in_Istanbul|a1-6 oturuyor.|lives // Elif lives in Istanbul.
Arkadaşı|her_friend Tom|Tom İngiltere’den|from_England *geliyor.|is_coming|a1-5 // Her friend Tom is coming from England.
Tom|Tom biraz|a_little Türkçe|Turkish *biliyor.|knows|a1-5 // Tom knows a little Turkish.
Bugün|today hava|weather *güzel.|nice|a1-2 // The weather is nice today.
Elif|Elif ve|and Tom|Tom deniz|sea *kenarında|at_its_edge|a1-6 bir|a çay|tea bahçesinde|in_the_garden oturuyor.|are_sitting // Elif and Tom are sitting in a tea garden by the sea.

Garson|waiter geliyor.|is_coming // The waiter comes.
–|— Hoş|well geldiniz!|you_came Ne|what *istiyorsunuz?|do_you_want|a1-8 // “Welcome! What would you like?”
–|— *İki|two|a1-4 çay,|tea lütfen,|please diyor|says Elif.|Elif // “Two teas, please,” says Elif.
–|— Ve|and bir|one simit|sesame_ring *istiyorum,|I_want|a1-8 diyor|says Tom.|Tom // “And I want a simit,” says Tom.
–|— Simit|simit *kaç|how_many|a1-4 lira?|lira // “How many lira is the simit?”
–|— Yirmi|twenty *beş|five|a1-4 lira.|lira // “Twenty-five lira.”

Çaylar|the_teas küçük|small *bardaklarda|in_glasses|a1-6 geliyor.|are_coming // The teas come in small glasses.
Masanın|of_the_table *altında|under_it|a1-6 beyaz|white bir|a kedi|cat var.|there_is // There is a white cat under the table.
Kedinin|of_the_cat bir|one *gözü|its_eye|a1-7 mavi,|blue bir|one gözü|its_eye yeşil.|green // One of the cat’s eyes is blue, one is green.
–|— Çok|very *güzelsin!|you_are_beautiful|a1-2 diyor|says Tom.|Tom // “You’re so beautiful!” says Tom.
Kedi|cat Tom’a|at_Tom *bakmıyor.|is_not_looking|a1-5 // The cat doesn’t look at Tom.
Kedi|cat *simide|at_the_simit|a1-6 bakıyor.|is_looking // The cat is looking at the simit.

–|— Elif,|Elif bu|this kedi|cat *aç|hungry|a1-2 mı?|question_word // “Elif, is this cat hungry?”
–|— Bu|this kedi|cat her|every gün|day aç!|hungry // “This cat is hungry every day!”
Tom|Tom *kediye|to_the_cat|a1-6 küçük|small bir|a parça|piece simit|simit veriyor.|is_giving // Tom gives the cat a small piece of simit.
Kedi|cat *simidi|the_simit_(object)|a1-8 yiyor.|is_eating // The cat eats the simit.
Sonra|then masaya|onto_the_table *zıplıyor|is_jumping|a1-5 ve|and büyük|big parçayı|the_piece_(object) alıyor!|is_taking // Then it jumps onto the table and takes the big piece!
–|— Simidim!|my_simit *Simidim|my_simit|a1-7 nerede?|where // “My simit! Where is my simit?”
Garson|waiter gülüyor.|is_laughing // The waiter laughs.
–|— *Paşa’nın|Paşa’s|a1-7 simidi,|his_simit efendim.|sir // “It’s Paşa’s simit, sir.”
–|— O|he bizim|our *müdürümüz.|our_manager|a1-7 // “He is our manager.”`,
q:`Where is Tom from?|England|England;Istanbul;Ankara;Ireland
How much is the simit?|25 lira|20 lira;25 lira;52 lira;5 lira
What is special about the cat’s eyes?|One is blue, one is green|They are both blue;One is blue, one is green;One is closed;They are yellow
Kedi neye bakıyor?|Simide|Tom’a;Denize;Simide;Çaya
What does the waiter call the cat?|Our manager|Our manager;Our customer;A thief;My friend`},

{id:'s3',lv:'A2',t:'Vapurdaki yolcu',en:'The passenger on the ferry',place:'Between Karaköy and Kadıköy',g:'-di, -ip, çünkü, comparison',
x:`Geçen|last kış|winter her|every sabah|morning saat|at sekizde|eight *vapura|the_ferry_(dative)|a1-6 bindim.|I_got_on // Last winter I got on the ferry at eight every morning.
İşim|my_job Karaköy’deydi,|was_in_Karaköy evim|my_house *Kadıköy’deydi.|was_in_Kadıköy|a2-1 // My job was in Karaköy, my house was in Kadıköy.
Bir|one pazartesi|Monday hava|weather çok|very *soğuktu.|was_cold|a2-1 // One Monday the weather was very cold.
İçeri|inside girip|going_in_and *pencerenin|of_the_window|a1-7 yanına|to_its_side oturdum.|I_sat_down // I went inside and sat down by the window.
Yanımda|next_to_me siyah|black beyaz|white bir|a kedi|cat *vardı.|there_was|a2-1 // There was a black and white cat next to me.
Kedi|cat çok|very sakindi|was_calm *çünkü|because|a2-7 yolu|the_way_(object) biliyordu.|he_knew // The cat was very calm because he knew the way.

Yaşlı|old bir|a adam|man bana|at_me bakıp|looking_and *güldü.|smiled|a2-1 // An old man looked at me and smiled.
–|— Bu|this Kaptan,|Captain dedi.|he_said // “This is Kaptan,” he said.
–|— Her|every sabah|morning Kadıköy’den|from_Kadıköy *biner,|gets_on|a2-2 Karaköy’de|in_Karaköy iner.|gets_off // “Every morning he gets on at Kadıköy and gets off at Karaköy.”
–|— Orada|there balıkçılar|fishermen ona|to_him balık|fish *verir.|give|a2-2 // “The fishermen there give him fish.”
–|— Akşam|evening yine|again vapura|the_ferry *binip|getting_on_and|a2-7 eve|home döner.|returns // “In the evening he gets on the ferry again and goes home.”
–|— Bilet|ticket *alır|does_he_buy|a2-2 mı?|question_word diye|saying sordum.|I_asked // “Does he buy a ticket?” I asked.
–|— Hayır|no ama|but hepimizden|than_all_of_us *daha|more|a2-6 dakik,|punctual dedi.|he_said // “No, but he’s more punctual than all of us,” he said.

O|that günden|day_(from) sonra|after Kaptan|Kaptan ile|with arkadaş|friend *olduk.|we_became|a2-1 // After that day Kaptan and I became friends.
Her|every sabah|morning ona|to_him bir|a parça|piece peynir|cheese *verdim.|I_gave|a2-1 // Every morning I gave him a piece of cheese.
Kaptan|Kaptan peyniri|the_cheese_(object) yedi,|ate sonra|then *kucağımda|on_my_lap|a1-7 uyudu.|slept // Kaptan ate the cheese, then slept on my lap.
Ama|but bir|one gün|day Kaptan|Kaptan *gelmedi.|didn’t_come|a2-1 // But one day Kaptan didn’t come.
Ertesi|the_next gün|day de|also yoktu.|was_not_there // He wasn’t there the next day either.
Çok|very merak|curiosity *ettim.|I_did|a2-1 // I was very worried.

Üçüncü|third gün|day Karaköy’deki|in_Karaköy balıkçılara|to_the_fishermen *gidip|going_and|a2-7 sordum.|I_asked // On the third day I went to the fishermen in Karaköy and asked.
–|— Kaptan|Kaptan *nerede,|where|a1-6 biliyor|know musunuz?|do_you // “Do you know where Kaptan is?”
Genç|young bir|a balıkçı|fisherman kutuyu|the_box_(object) *gösterdi.|showed|a2-1 // A young fisherman pointed to a box.
Kutunun|of_the_box içinde|inside Kaptan|Kaptan ve|and dört|four yavru|baby kedi|cat vardı!|there_were // In the box were Kaptan and four kittens!
–|— Kaptan|Kaptan erkek|male *değilmiş,|is_not,_it_turns_out|b1-1 dedi|said balıkçı.|the_fisherman // “It turns out Kaptan isn’t a male,” said the fisherman.
–|— Artık|from_now_on vapurda|on_the_ferry beş|five yolcu|passengers *olacak.|there_will_be|a2-3 // “From now on there’ll be five passengers on the ferry.”`,
q:`Why was the cat so calm?|He knew the way|He knew the way;He was ill;He was asleep;He had a ticket
What do the fishermen give Kaptan?|Fish|Cheese;Fish;Milk;Simit
How is Kaptan different from the other passengers?|He is more punctual|He is louder;He is more punctual;He pays more;He gets seasick
Anlatıcı üçüncü gün ne yaptı?|Balıkçılara gidip sordu|Eve döndü;Balıkçılara gidip sordu;Yeni bir kedi aldı;İşe gitmedi
What was in the box?|Kaptan and four kittens|Four fish;Kaptan and four kittens;A ticket;Nothing`},

{id:'s4',lv:'A2',t:'Fırıncının yeni çalışanı',en:'The baker’s new employee',place:'A bakery near Galata Tower',g:'future, -ebil, lazım, noun pairs',
x:`Galata|Galata *Kulesi’nin|of_the_Tower|a2-4 yanında|next_to eski|old bir|a fırın|bakery var.|there_is // There is an old bakery next to Galata Tower.
Fırıncı|baker Nuri|Nuri_(name) Usta|Master her|every sabah|morning saat|at dörtte|four *kalkar.|gets_up|a2-2 // The baker, Nuri Usta, gets up at four every morning.
Simitleri|simits_(object) İstanbul’un|of_Istanbul *en|most|a2-6 iyi|good simitleridir.|are_the_simits // His simits are the best simits in Istanbul.
Ama|but geçen|last ay|month büyük|big bir|a sorunu|his_problem *vardı:|there_was|a2-1 fareler!|mice // But last month he had a big problem: mice!

Kızı|his_daughter Derya|Derya_(name) ona|to_him dedi|said ki:|that // His daughter Derya said to him:
–|— Baba,|dad bir|a kedi|cat *almamız|our_getting|a2-5 lazım.|is_necessary // “Dad, we need to get a cat.”
–|— Olmaz,|no_way dedi|said Nuri|Nuri Usta.|Master // “No way,” said Nuri Usta.
–|— Fırında|in_the_bakery kedi|cat *olamaz.|can’t_be|a2-5 // “There can’t be a cat in a bakery.”
–|— O|that zaman|time_(then) fareler|mice bütün|all unu|the_flour_(object) *yiyecek!|will_eat|a2-3 // “Then the mice will eat all the flour!”
Nuri|Nuri Usta|Master biraz|a_little *düşündü.|thought|a2-1 // Nuri Usta thought for a bit.
–|— Tamam|OK ama|but kedi|cat dışarıda|outside *kalacak,|will_stay|a2-3 dedi.|he_said // “OK, but the cat will stay outside,” he said.

Ertesi|the_next sabah|morning Derya|Derya sokaktan|from_the_street gri|grey bir|a kedi|cat *getirdi.|brought|a2-1 // The next morning Derya brought a grey cat in from the street.
Kedi|cat çok|very zayıftı|was_thin ama|but *gözleri|its_eyes|a1-7 parlaktı.|were_bright // The cat was very thin, but its eyes were bright.
Adını|its_name_(object) Şimşek|Lightning *koydular.|they_put|a2-1 // They named him Şimşek.
Şimşek|Şimşek ilk|first gün|day hiçbir|no,_not_any şey|thing *yapmadı.|didn’t_do|a2-1 // On the first day Şimşek did nothing at all.
Kapının|of_the_door önünde|in_front *yatıp|lying_and|a2-7 uyudu.|slept // He lay in front of the door and slept.
–|— Bu|this kedi|cat benden|than_me *daha|more|a2-6 tembel,|lazy dedi|said Nuri|Nuri Usta.|Master // “This cat is lazier than me,” said Nuri Usta.

Ama|but gece|night Nuri|Nuri Usta|Master unu|the_flour_(object) *hazırlarken|while_preparing|a2-7 bir|a ses|sound duydu.|heard // But at night, while Nuri Usta was preparing the flour, he heard a sound.
Şimşek|Şimşek kapıyı|the_door_(object) kendisi|himself *açıp|opening_and|a2-7 içeri|inside girdi.|entered // Şimşek opened the door himself and came in.
Bir|one dakika|minute sonra|later fırında|in_the_bakery fare|mouse *yoktu.|there_was_not|a2-1 // One minute later there were no mice in the bakery.
Nuri|Nuri Usta|Master çok|very *şaşırdı.|was_surprised|a2-1 // Nuri Usta was very surprised.
–|— Sen|you kapı|door *açabiliyor|can_open|a2-5 musun?|can_you diye|saying sordu.|he_asked // “You can open doors?” he asked.

Şimdi|now fırının|of_the_bakery *kapısında|on_its_door|a2-4 küçük|small bir|a yazı|notice var:|there_is // Now there is a small notice on the bakery door:
“Gece|night *müdürümüz|our_manager|a1-7 gündüz|daytime uyur.|sleeps // “Our night manager sleeps during the day.
Lütfen|please sessiz|quiet *olun.”|be|a1-8 // Please be quiet.”`,
q:`What was Nuri Usta’s problem?|Mice in the bakery|Mice in the bakery;Burnt simits;No customers;A broken oven
What was his first condition about the cat?|It would stay outside|It would stay outside;It would be white;It would work at noon;It would sleep upstairs
Şimşek ilk gün ne yaptı?|Uyudu|Fare yakaladı;Uyudu;Simit yedi;Kaçtı
What surprised Nuri Usta most?|The cat could open doors|The cat could open doors;The cat could cook;The cat ate flour;The cat was a female
What does the notice ask people to do?|Be quiet|Be quiet;Feed the cat;Close the door;Pay in cash`},

{id:'s5',lv:'B1',t:'Nöbet gecesi',en:'The night shift',place:'A hospital in Balat',g:'-miş, -en, -dik, -ince, -iyordu',
x:`Doktor|doctor Defne|Defne_(name) o|that gece|night hastanede|at_the_hospital ilk|first nöbetini|her_shift_(object) *tutuyordu.|was_keeping|b1-7 // That night Doctor Defne was doing her first shift at the hospital.
Dışarıda|outside yağmur|rain *yağıyor,|was_falling|b1-7 koridorda|in_the_corridor saat|clock tıkırdıyordu.|was_ticking // Outside it was raining, and in the corridor a clock was ticking.
Gece|night yarısına|half_(midnight) doğru|towards kapıda|at_the_door *bekleyen|waiting|b1-3 hemşire|nurse içeri|inside girdi.|entered // Towards midnight the nurse who had been waiting at the door came in.
–|— Doktor|doctor Hanım,|Ms bahçede|in_the_garden biri|someone *ağlıyormuş,|is_crying,_they_say|b1-1 dedi.|she_said // “Doctor, they say someone is crying in the garden,” she said.
–|— Güvenlik|security *duymuş|has_heard,_it_seems|b1-1 ama|but kimseyi|anyone bulamamış.|couldn’t_find,_it_seems // “Security heard it but couldn’t find anybody, apparently.”

Defne|Defne şemsiyesini|her_umbrella_(object) *alıp|taking_and|a2-7 bahçeye|to_the_garden çıktı.|went_out // Defne took her umbrella and went out into the garden.
Ses,|the_sound ambulansların|of_the_ambulances *durduğu|where_they_stop|b1-4 yerden|from_the_place geliyordu.|was_coming // The sound was coming from the place where the ambulances stop.
*Yaklaşınca|when_she_got_close|b1-6 sesin|of_the_sound bir|a insandan|from_a_person gelmediğini|that_it_didn’t_come anladı.|she_understood // When she got closer, she realised that the sound wasn’t coming from a person.
Arabanın|of_the_vehicle altında|under *titreyen|shivering|b1-3 bir|a kedi|cat vardı.|there_was // Under the vehicle there was a shivering cat.
Ön|front ayağını|its_foot_(object) yere|to_the_ground *basamıyordu.|couldn’t_press|b1-7 // It couldn’t put its front paw on the ground.
–|— Geçmiş|past olsun,|may_it_be dedi|said Defne|Defne *gülerek.|smiling|b1-6 // “Get well soon,” said Defne with a smile.
–|— Ağrınız|your_pain birden|from_one ona|to_ten kadar|up_to kaç?|how_many // “How would you rate your pain from one to ten?”

Kedi|cat *korktuğu|that_it_feared|b2-5 için|because önce|first kaçmak|to_run_away istedi.|wanted // Because it was afraid, the cat wanted to run away at first.
Ama|but Defne|Defne yere|on_the_ground *oturunca|when_she_sat|b1-6 yavaş|slow yavaş|slowly yaklaştı.|it_approached // But when Defne sat down on the ground, it slowly came closer.
Defne’nin|Defne’s *öğrenciyken|when_she_was_a_student|b1-6 çalıştığı|where_she_worked veteriner|vet kliniği|clinic hastaneye|to_the_hospital yakındı.|was_near // The vet’s clinic where Defne had worked as a student was close to the hospital.
Nöbetçi|on-duty veterineri|the_vet_(object) *arayarak|by_calling|b1-6 ne|what yapması|her_doing gerektiğini|that_it_was_necessary sordu.|she_asked // She called the vet on duty and asked what she should do.
–|— Yarayı|the_wound_(object) temizle,|clean sıcak|warm tut,|keep sabah|morning *olursa|if_it_becomes|b1-2 bana|to_me getir,|bring dedi|said veteriner.|the_vet // “Clean the wound, keep it warm and bring it to me when it’s morning,” said the vet.

Kedi|cat o|that geceyi|night_(object) depodaki|in_the_storeroom bir|a kutuda|in_a_box *uyuyarak|sleeping|b1-6 geçirdi.|spent // The cat spent that night sleeping in a box in the storeroom.
Defne|Defne her|every fırsat|opportunity *buldukça|whenever_she_found|b1-6 ona|at_it baktı.|looked // Defne looked in on it whenever she had the chance.
Sabah|morning *olduğunda|when_it_became|b1-6 kutu|box boştu.|was_empty // When morning came, the box was empty.
Defne|Defne çok|very üzüldü.|was_sad *Kaçmış|it_has_run_away|b1-1 olmalı,|it_must diye|saying düşündü.|she_thought // Defne was very sad. “It must have run away,” she thought.

Tam|just o|that sırada|moment çocuk|children servisinden|from_the_ward *gelen|coming|b1-3 kahkahaları|the_laughter_(object) duydu.|she_heard // Just then she heard laughter coming from the children’s ward.
Haftalardır|for_weeks kimseyle|with_anyone *konuşmayan|not_speaking|b1-3 küçük|little Mert,|Mert_(name) yatağında|in_his_bed oturuyordu.|was_sitting // Little Mert, who hadn’t spoken to anyone for weeks, was sitting in his bed.
Kucağında|on_his_lap dün|yesterday gece|night Defne’nin|Defne’s *bulduğu|that_she_found|b1-4 kedi|cat vardı.|there_was // On his lap was the cat that Defne had found the night before.
–|— Doktor|doctor abla,|big_sister bak,|look o|it da|too *hastaymış!|is_ill,_it_seems|b1-1 dedi|said Mert.|Mert // “Doctor, look, it’s ill too!” said Mert.
–|— Ama|but *iyileşince|when_it_gets_better|b1-6 eve|home gidecek.|it_will_go // “But it’ll go home when it gets better.”
Defne|Defne gözlerini|her_eyes_(object) silip|wiping_and başını|her_head_(object) *salladı.|nodded|a2-7 // Defne wiped her eyes and nodded.
–|— Evet|yes Mert.|Mert İkiniz|the_two_of_you de|both *iyileşince|when_you_get_better|b1-6 eve|home gideceksiniz.|you_will_go // “Yes, Mert. You’ll both go home when you’re better.”`,
q:`Who first heard the crying?|Security|Security;The vet;Mert;Defne
Why did Defne call the clinic?|To ask what she should do|To ask what she should do;To give the cat away;To order medicine for Mert;To complain about the noise
Where was the cat in the morning?|On Mert’s lap|In the box;On Mert’s lap;Under the ambulance;At the vet’s
“Güvenlik duymuş” tells you that the nurse …|is passing on what she was told|heard the sound herself;is passing on what she was told;does not believe it;is telling a fairy tale
Mert neden özel bir hasta?|Haftalardır konuşmuyordu|Haftalardır konuşmuyordu;Kedilerden korkuyordu;Yarın ameliyat olacaktı;Defne’nin kardeşiydi`},

{id:'s6',lv:'B1',t:'Hırsız kim?',en:'Who is the thief?',place:'A fish restaurant in Balat',g:'-diği, if, -meden, verbal nouns',
x:`Balat’ın|of_Balat en|most eski|old *restoranında|in_its_restaurant|a2-4 garip|strange bir|a şey|thing oluyordu.|was_happening // Something strange was happening in the oldest restaurant in Balat.
Her|every akşam|evening tam|exactly saat|at dokuzda,|nine mutfakta|in_the_kitchen *hazırlanan|being_prepared|b1-3 balıklardan|of_the_fish biri|one kayboluyordu.|was_disappearing // Every evening at exactly nine o’clock, one of the fish being prepared in the kitchen went missing.
Sahibi|its_owner Leyla|Leyla_(name) Hanım,|Ms aşçının|of_the_cook *çaldığını|that_he_stole|b1-4 düşünüyordu.|was_thinking // The owner, Leyla Hanım, thought the cook was stealing them.
Aşçı|cook ise|on_the_other_hand garsondan|of_the_waiter *şüpheleniyordu.|was_suspecting|b1-7 // The cook, for his part, suspected the waiter.
Garsona|to_the_waiter göre|according suçlu,|culprit her|every akşam|evening köşede|in_the_corner *oturan|sitting|b1-3 adamdı.|was_the_man // According to the waiter, the culprit was the man who sat in the corner every evening.

–|— Böyle|like_this devam|continuation *ederse|if_it_does|b1-2 dükkânı|the_place_(object) kapatırım,|I’ll_close dedi|said Leyla|Leyla Hanım.|Ms // “If it goes on like this, I’ll close the place,” said Leyla Hanım.
Çırak|apprentice Can,|Can_(name) kimseye|to_anyone bir|a şey|thing *söylemeden|without_saying|b1-6 bir|a plan|plan yaptı.|made // The apprentice, Can, made a plan without telling anyone.
Balıkların|of_the_fish yanına|to_their_side biraz|a_little un|flour *döküp|sprinkling_and|a2-7 dolabın|of_the_cupboard arkasına|to_its_back saklandı.|he_hid // He sprinkled a little flour next to the fish and hid behind the cupboard.
Saat|clock dokuz|nine *olunca|when_it_became|b1-6 ışıklar|the_lights bir|one an|moment titredi.|flickered // When it struck nine, the lights flickered for a moment.
Can|Can nefesini|his_breath_(object) *tutarak|holding|b1-6 bekledi.|waited // Can waited, holding his breath.
Pencereden|through_the_window sessizce|silently *giren|entering|b1-3 bir|a gölge|shadow tezgâha|onto_the_counter atladı.|jumped // A shadow that had come in silently through the window jumped onto the counter.

Ertesi|the_next sabah|morning Leyla|Leyla Hanım|Ms yerdeki|on_the_floor izleri|the_tracks_(object) *görünce|when_she_saw|b1-6 bağırdı:|shouted // The next morning, when Leyla Hanım saw the tracks on the floor, she shouted:
–|— Bunlar|these pati|paw *izi!|prints|a2-4 // “These are paw prints!”
*Unlu|floury|a2-4 izler|tracks mutfaktan|from_the_kitchen bahçeye,|to_the_garden oradan|from_there da|and eski|old bir|an kayığa|to_a_rowing_boat gidiyordu.|were_going // The floury tracks went from the kitchen to the garden, and from there to an old rowing boat.
Hepsi|all_of_them birlikte|together izleri|the_tracks_(object) takip|following *etmeye|to_do|b1-5 başladılar.|they_started // They all started to follow the tracks together.
Kayığın|of_the_boat içinde|inside kahverengi|brown bir|a tekir,|tabby *çaldığı|that_it_stole|b1-4 balıkları|the_fish_(object) üç|three yaşlı|old kediye|to_cats dağıtıyordu.|was_handing_out // In the boat a brown tabby was sharing out the fish it had stolen among three old cats.
Yaşlı|old kedilerden|of_the_cats birinin|of_one gözleri|its_eyes görmüyor,|were_not_seeing biri|one de|and zor|with_difficulty yürüyordu.|was_walking // One of the old cats was blind, and one could hardly walk.

Kimse|nobody ne|what *diyeceğini|that_he_would_say|b1-4 bilemedi.|could_know // Nobody knew what to say.
Sonunda|finally Leyla|Leyla Hanım|Ms derin|deep bir|a nefes|breath *aldı.|took|a2-1 // Finally Leyla Hanım took a deep breath.
–|— Demek|so *çalmıyormuş,|he_was_not_stealing,_it_turns_out|b1-1 servis|service yapıyormuş,|he_was_doing,_it_turns_out dedi.|she_said // “So he wasn’t stealing after all, he was serving,” she said.
Sonra|then aşçıya|to_the_cook *dönüp|turning_and|a2-7 özür|apology diledi.|wished // Then she turned to the cook and apologised.

O|that günden|day_(from) *beri|since|b1-6 restoranın|of_the_restaurant menüsünde|on_its_menu küçük|small bir|a satır|line var:|there_is // Since that day there has been a small line on the restaurant’s menu:
“Akşam|evening dokuzda|at_nine *verilen|given|b2-1 balıklar|fish mahallemizin|of_our_neighbourhood yaşlılarına|to_its_elderly aittir.”|belong // “The fish served at nine in the evening belong to the elders of our neighbourhood.”
Altında|under_it da|and bir|a pati|paw *izi|print|a2-4 var.|there_is // And under it there is a paw print.`,
q:`Who did the cook suspect?|The waiter|Leyla Hanım;The waiter;Can;The cat
Why did Can use flour?|To see the thief’s tracks|To see the thief’s tracks;To bake bread;To hide the smell;To clean the floor
Where did the tracks lead?|To an old rowing boat|To an old rowing boat;To the cook’s house;To the roof;To the mosque
Tekir balıkları ne yapıyordu?|Yaşlı kedilere dağıtıyordu|Hepsini yiyordu;Saklıyordu;Yaşlı kedilere dağıtıyordu;Satıyordu
What did Leyla Hanım do at the end?|She apologised to the cook|She closed the restaurant;She apologised to the cook;She fired Can;She bought a dog`},

{id:'s7',lv:'B2',t:'Kız Kulesi’nin bekçisi',en:'The keeper of the Maiden’s Tower',place:'Off the shore of Üsküdar',g:'reported speech, passive, rağmen, unreal if',
x:`Üsküdar|Üsküdar sahilinde|on_the_shore çay|tea *satan|selling|b1-3 İsmail|İsmail_(name) Dede,|Grandpa Kız|maiden Kulesi’nin|of_the_Tower asıl|real bekçisinin|of_its_keeper bir|a kedi|cat olduğunu|that_it_was söylerdi.|used_to_say // İsmail Dede, who sold tea on the Üsküdar shore, used to say that the real keeper of the Maiden’s Tower was a cat.
Kimse|nobody ona|him *inanmadığı|not_believing|b2-5 hâlde|although hikâyesini|his_story_(object) anlatmaktan|from_telling vazgeçmezdi.|wouldn’t_give_up // Although nobody believed him, he wouldn’t stop telling his story.
Anlattığına|to_what_he_told göre|according beyaz|white kedi,|cat yıllar|years önce|ago fırtınalı|stormy bir|a gecede|on_a_night kuleye|to_the_tower *sığınmıştı.|had_taken_shelter|b1-7 // According to him, the white cat had taken shelter in the tower one stormy night years ago.
O|that geceden|night_(from) sonra|after da|and ne|neither zaman|time sis|fog çökse|if_it_falls kulenin|of_the_tower ışığı|its_light *yakılmış,|was_lit|b2-1 tek|single bir|one gemi|ship bile|even kayalara|onto_the_rocks çarpmamıştı.|had_not_hit // And ever since, whenever fog came down, the tower’s light had been lit, and not a single ship had hit the rocks.

Gazeteci|journalist Selin|Selin_(name) bu|this hikâyeyi|story_(object) duyunca|when_she_heard yaşlı|old adama|to_the_man ışığın|of_the_light kim|who *tarafından|by|b2-1 yakıldığını|that_it_was_lit sordu.|asked // When the journalist Selin heard this story, she asked the old man who it was that lit the light.
–|— Kimse|nobody *bilmiyor,|knows|a1-5 dedi|said İsmail|İsmail Dede.|Grandpa // “Nobody knows,” said İsmail Dede.
–|— Sana|to_you kedi|cat yakıyor|lights *desem|if_I_said|b2-4 bana|at_me gülersin.|you’d_laugh // “If I told you the cat does it, you’d laugh at me.”
Selin|Selin gülmedi|didn’t_laugh ama|but *inanmadığını|that_she_didn’t_believe|b2-3 da|also saklamadı.|didn’t_hide // Selin didn’t laugh, but she didn’t hide the fact that she didn’t believe it either.
Yine|still de|even gazetesinden|from_her_newspaper izin|permission *alıp|taking_and|a2-7 bir|one gece|night kulede|in_the_tower kalmaya|to_stay karar|decision verdi.|gave // Even so, she got permission from her newspaper and decided to spend a night in the tower.

Hava|weather raporlarında|in_the_reports açık|clear bir|a gece|night *bekleniyordu.|was_expected|b2-1 // The weather reports expected a clear night.
Oysa|yet gece|night yarısına|half_(midnight) doğru|towards Boğaz|the_Bosphorus öyle|such bir|a sisle|with_fog *kaplandı|was_covered|b2-1 ki|that Selin|Selin kendi|own ellerini|her_hands_(object) bile|even göremiyordu.|couldn’t_see // Yet towards midnight the Bosphorus was covered by such a fog that Selin couldn’t even see her own hands.
Uzaktan|from_afar bir|a geminin|of_a_ship düdüğü|its_horn *duyuldu.|was_heard|b2-1 // A ship’s horn was heard from far away.
Selin|Selin merdivenlerden|up_the_stairs *koşarak|running|b1-6 çıktı|went_up ama|but lambanın|of_the_lamp nasıl|how yakıldığını|that_it_is_lit bilmiyordu.|didn’t_know // Selin ran up the stairs, but she didn’t know how the lamp was lit.
–|— Keşke|if_only İsmail|İsmail Dede’ye|to_Grandpa *sorsaydım!|I_had_asked|b2-4 diye|saying düşündü.|she_thought // “If only I’d asked İsmail Dede!” she thought.

Tam|just o|that anda|moment ayaklarının|of_her_feet arasından|from_between beyaz|white bir|a kedi|cat *geçiverdi.|slipped_past|b2-6 // Just then a white cat slipped past between her feet.
Hiç|not_at_all acele|hurry *etmeden|without_doing|b1-6 eski|old dolabın|of_the_cupboard üstüne|onto_its_top zıplayıp|jumping_and paslı|rusty bir|a kolu|lever_(object) patisiyle|with_its_paw aşağı|down itti.|pushed // Without hurrying at all, it jumped onto the old cupboard and pushed a rusty lever down with its paw.
Bütün|whole kule|tower *aydınlandı.|lit_up|b2-6 // The whole tower lit up.
Gemi,|the_ship kayalara|to_the_rocks birkaç|a_few metre|metres kala|when_remaining yönünü|its_direction_(object) değiştirdi.|changed // The ship changed course a few metres from the rocks.
Kedi|cat ise|as_for sanki|as_if hiçbir|no şey|thing *olmamış|had_happened|b2-4 gibi|like pencerenin|of_the_window kenarına|to_its_edge oturup|sitting_and patisini|its_paw_(object) yalamaya|to_lick başladı.|started // As for the cat, it sat down by the window as if nothing had happened and began to lick its paw.

Ertesi|the_next gün|day Selin’in|Selin’s yazısı|her_article *yayımlanmadı.|was_not_published|b2-1 // The next day Selin’s article was not published.
Müdürü|her_editor, “Kanıt|evidence *olmadan|without_there_being|b1-6 bunu|this_(object) basamayız,”|we_can’t_print dedi.|said // “We can’t print this without evidence,” said her editor.
Selin|Selin itiraz|objection *etmek|to_do|b2-5 yerine|instead_of gülümsedi.|smiled // Instead of objecting, Selin smiled.
Çünkü|because İsmail|İsmail Dede|Grandpa ona|her bazı|some hikâyelerin|of_stories gazetede|in_the_newspaper değil,|not çay|tea bardağının|of_the_glass başında|by_its_side *anlatılması|their_being_told|b2-3 gerektiğini|that_it_is_necessary söylemişti.|had_told // Because İsmail Dede had told her that some stories should be told not in a newspaper but over a glass of tea.
O|that günden|day_(from) beri|since sahilde|on_the_shore iki|two çay|tea sandalyesi|chair dolu:|occupied biri|one hikâyeyi|the_story_(object) *anlatan|telling|b1-3 Selin’in,|Selin’s biri|one de|and dinleyen|listening beyaz|white kedinin.|the_cat’s // Since that day two tea chairs on the shore have been taken: one by Selin, who tells the story, and one by a white cat, who listens.`,
q:`What did people think of İsmail Dede’s story?|They didn’t believe it|They didn’t believe it;They published it;They were afraid of it;They had never heard it
What had the weather reports predicted?|A clear night|Heavy fog;A clear night;A storm;Snow
Işığı kim yaktı?|Beyaz kedi|Selin;İsmail Dede;Beyaz kedi;Geminin kaptanı
“Keşke sorsaydım” shows that Selin …|didn’t ask|asked;didn’t ask;will ask;was asked
Why wasn’t the article published?|There was no evidence|It was too long;There was no evidence;Selin refused;The tower was closed`},

{id:'s8',lv:'B2',t:'Mahalle toplantısı',en:'The neighbourhood meeting',place:'A square in Üsküdar',g:'-diğini söyledi, passive, formal style',
x:`Duvara|on_the_wall asılan|hung kâğıtta|on_the_paper, “Parktaki|in_the_park kedi|cat evleri|houses pazartesi|Monday günü|day *kaldırılacaktır,”|will_be_removed|b2-1 yazıyordu.|was_written // The paper hung on the wall said: “The cat houses in the park will be removed on Monday.”
Kâğıdın|of_the_paper kim|who tarafından|by *asıldığı|that_it_was_hung|b2-1 ise|as_for belli|clear değildi.|was_not // As for who had hung it there, that was not clear.
Haber|news bir|one saat|hour içinde|within bütün|whole mahalleye|to_the_neighbourhood *yayıldı.|spread|b2-1 // Within an hour the news had spread through the whole neighbourhood.
Akşam|evening olunca|when_it_became meydanda|in_the_square bir|a toplantı|meeting *yapıldı.|was_held|b2-1 // When evening came, a meeting was held in the square.

İlk|first sözü|the_word_(object) emekli|retired öğretmen|teacher Nermin|Nermin_(name) Hanım|Ms *aldı.|took|a2-1 // Nermin Hanım, a retired teacher, spoke first.
Kedilerin|of_the_cats bu|this mahallede|in_the_neighbourhood insanlardan|than_people daha|more uzun|long süredir|for_a_time *yaşadığını|that_they_have_lived|b2-3 söyledi.|she_said // She said that the cats had lived in this neighbourhood longer than the people had.
Apartman|building yöneticisi|its_manager Faruk|Faruk_(name) Bey|Mr ise|on_the_other_hand kedilere|to_the_cats karşı|against *olmadığını,|that_he_was_not|b2-3 ancak|however kokudan|about_the_smell şikâyet|complaint edildiğini|that_it_was_made belirtti.|stated // Faruk Bey, the building manager, stated that he was not against the cats, but that there had been complaints about the smell.
–|— Temizlik|cleaning düzenli|regularly *yapılsaydı|if_it_had_been_done|b2-4 kimse|nobody şikâyet|complaint etmezdi,|wouldn’t_make dedi.|he_said // “If the cleaning had been done regularly, nobody would have complained,” he said.
Nermin|Nermin Hanım|Ms ona,|to_him temizliği|the_cleaning_(object) kimin|whose *üstleneceğini|that_he_would_take_on|b2-3 sordu.|asked // Nermin Hanım asked him who would take on the cleaning.
Meydanda|in_the_square uzun|long bir|a sessizlik|silence oldu.|there_was // There was a long silence in the square.
Herkes|everyone süt|milk dökmüş|having_spilt kedi|cat *gibi|like|b2-7 yere|at_the_ground bakıyordu.|was_looking // Everyone was looking at the ground like a cat that has spilt milk.

O|that sırada|moment kalabalığın|of_the_crowd arasından|from_among *yürüyen|walking|b1-3 siyah|black bir|a kedi|cat kürsünün|of_the_podium üstüne|onto_its_top çıktı|climbed ve|and mikrofona|at_the_microphone miyavladı.|meowed // At that moment a black cat that had walked through the crowd climbed onto the podium and meowed into the microphone.
Herkes|everyone *gülünce|when_they_laughed|b1-6 hava|atmosphere yumuşadı.|softened // When everyone laughed, the atmosphere softened.
Öğrenciler|the_students hafta|week sonları|ends gönüllü|voluntarily *çalışabileceklerini|that_they_could_work|b2-3 söylediler.|said // The students said that they could work as volunteers at weekends.
Eczacı,|the_pharmacist ilaç|medicine masraflarının|of_the_costs bir|one kısmını|part_of_it *karşılamayı|to_cover|b1-5 önerdi.|suggested // The pharmacist offered to cover part of the cost of medicine.
Veteriner|the_vet de|and bütün|all kedilerin|of_the_cats *kısırlaştırılmasının|of_their_being_neutered|b2-2 şart|essential olduğunu|that_it_was vurguladı.|emphasised // And the vet emphasised that it was essential for all the cats to be neutered.
Faruk|Faruk Bey|Mr bile,|even yağmur|rain *yağsa|even_if_it_rained|b2-4 da|even her|every sabah|morning mama|food kaplarını|the_bowls_(object) dolduracağına|that_he_would_fill söz|word verdi.|gave // Even Faruk Bey promised that he would fill the food bowls every morning, even if it rained.

Geriye|remaining tek|single bir|one soru|question *kalmıştı:|had_remained|b1-7 Kâğıdı|the_paper_(object) kim|who asmıştı?|had_hung // Only one question was left: who had put up the paper?
Toplantının|of_the_meeting sonunda|at_the_end Nermin|Nermin Hanım|Ms ayağa|to_her_feet *kalkıp|getting_up_and|a2-7 hafifçe|slightly öksürdü.|coughed // At the end of the meeting Nermin Hanım stood up and gave a little cough.
–|— Kâğıdı|the_paper_(object) ben|I *astım,|hung|a2-1 dedi.|she_said // “I put the paper up,” she said.
–|— On|ten yıldır|for_years sizi|you_(object) bir|one araya|to_one_place *getirmeye|to_bring|b1-5 çalışıyorum,|I_have_been_trying kimse|nobody gelmiyordu.|was_coming // “I’ve been trying to bring you together for ten years, and nobody ever came.”
–|— Kediler|the_cats *sayesinde|thanks_to|b2-5 hepiniz|all_of_you buradasınız.|you_are_here // “Thanks to the cats, you’re all here.”

Pazartesi|Monday günü|day kedi|cat evleri|houses kaldırılmadı;|were_not_removed *boyandı.|they_were_painted|b2-1 // On Monday the cat houses were not removed. They were painted.
Üstlerine|on_them de|and şu|the_following yazıldı:|was_written “Burada|here *yaşanmaktadır.”|living_takes_place|b2-7 // And on them was written: “Here, life is being lived.”`,
q:`What did the paper say?|The cat houses would be removed|The cat houses would be removed;A cat was missing;The park would be painted;The meeting was cancelled
What was Faruk Bey’s complaint about?|The smell|The noise;The smell;The cost;The students
Why does the text say “süt dökmüş kedi gibi”?|Everyone looked guilty and silent|Someone spilt milk;Everyone looked guilty and silent;The cats were drinking;It was very cold
Kâğıdı kim asmıştı?|Nermin Hanım|Faruk Bey;Eczacı;Nermin Hanım;Öğrenciler
Why did she do it?|To bring the neighbours together|To get rid of the cats;To bring the neighbours together;To sell paint;To become building manager`}
];
