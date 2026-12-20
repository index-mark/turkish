// Extra detail for every lesson, shown before the main exercises.
// tf: statement|T or F|why      so: basket A|basket B|item=A;item=B
// er: wrong|right|why|optional context      dg: Turkish|English
window.PLUS = {
'a1-1':{tf:`Turkish letters always sound the same.|T|One letter, one sound.
The letter c sounds like the c in “cat”.|F|c is the j in “jam”. The k sound is written k.
The plural of göz is gözlar.|F|ö is a front vowel, so it is gözler.`,
so:`-lar|-ler|kitap=A;ev=B;kuş=A;gün=B;oda=A;şehir=B`,
er:`kedilar|kediler|After e or i the plural is -ler.
parkda|parkta|After the hard k, d becomes t.
Istanbul|İstanbul|Capital i keeps its dot.`,
dg:`– Bu ne?|What is this?
– Bu çay.|This is tea.
– Kediler nerede?|Where are the cats?
– Parkta.|In the park.`},
'a1-2':{tf:`“Doktorum” can mean “I am a doctor”.|T|The ending -um is “I am”. It can also mean “my doctor”.
Değil goes before the word it cancels.|F|It goes after: yorgun değilim.
The question word mı is written together with the word before it.|F|It is written separately: Yorgun musun?`,
so:`sen|siz|a child=A;a patient=B;your cat=A;a shopkeeper=B;a close friend=A;your manager=B`,
er:`Ben yorgun.|Ben yorgunum.|“I am” needs the ending -um.
Yorgunmusun?|Yorgun musun?|The question word stands alone.
Ben değil yorgunum.|Ben yorgun değilim.|değil follows the adjective and takes the ending.`,
dg:`– Merhaba, nasılsınız?|Hello, how are you?
– İyiyim, teşekkürler. Siz nasılsınız?|I’m fine, thanks. How are you?
– Biraz yorgunum.|I’m a little tired.
– Doktor musunuz?|Are you a doctor?
– Evet, doktorum.|Yes, I am.`},
'a1-3':{tf:`After a number the noun takes -ler.|F|It stays singular: üç kedi.
The opposite of var is değil.|F|The opposite of var is yok.
Adjectives never change in Turkish.|T|No plural, no gender: büyük ev, büyük evler.`,
so:`var|yok|There is tea.=A;There’s no milk.=B;I have a cat.=A;There isn’t time.=B;Is there a pharmacy?=A;No problem.=B`,
er:`beş kediler|beş kedi|No plural after a number.
Süt değil.|Süt yok.|“There isn’t” is yok.
bir küçük kedi|küçük bir kedi|bir goes between the adjective and the noun.`,
dg:`– Affedersiniz, burada eczane var mı?|Excuse me, is there a pharmacy here?
– Evet, şu köşede bir eczane var.|Yes, there’s a pharmacy on that corner.
– Açık mı?|Is it open?
– Bilmiyorum, belki kapalı.|I don’t know, maybe it’s closed.`},
'a1-4':{tf:`100 is “bir yüz”.|F|Just yüz. The same goes for bin (1,000).
“Üç buçuk” is half past three.|T|buçuk = and a half.
“Saat kaçta?” asks what time it is now.|F|It asks “at what time?”. “Saat kaç?” asks the time now.`,
so:`geçiyor (past)|var (to)|3:10=A;2:50=B;7:20=A;8:45=B;5:05=A;11:55=B`,
er:`bir bin lira|bin lira|No bir before bin.
kırk ve yedi|kırk yedi|No “and” inside numbers.
Otuz yaşım.|Otuz yaşındayım.|Age is said with yaşındayım.`,
dg:`– Bu simit kaç lira?|How much is this simit?
– Yirmi beş lira.|Twenty-five lira.
– Vapur saat kaçta?|What time is the ferry?
– Dokuz buçukta.|At half past nine.`},
'a1-5':{tf:`-yor changes with vowel harmony.|F|Only the vowel before it changes. -yor is always -yor.
“Gitmek” becomes “gidiyor”.|T|The t softens to d.
“Geliyor musun?” is a question.|T|mu comes after -yor and carries the person.`,
so:`positive|negative|geliyorum=A;gelmiyorum=B;biliyor=A;anlamıyorum=B;içiyoruz=A;çalışmıyor=B`,
er:`bekleyorum|bekliyorum|The final e turns into i.
Gitiyorum.|Gidiyorum.|git- softens to gid-.
Geliyorsun mu?|Geliyor musun?|The person ending goes on mu.`,
dg:`– Ne yapıyorsun?|What are you doing?
– Kitap okuyorum. Sen?|I’m reading a book. You?
– Kediyi arıyorum. Görüyor musun?|I’m looking for the cat. Can you see her?
– Evet, masanın altında uyuyor.|Yes, she’s sleeping under the table.`},
'a1-6':{tf:`“Evde” means “to the house”.|F|Evde = in the house. To the house = eve.
Names take an apostrophe before endings.|T|İstanbul’da, Ayşe’ye.
“Sağda” means “on the right”.|T|sağa = to the right, sağda = on the right.`,
so:`-de (at)|-e (to)|I’m at home.=A;I’m going home.=B;The cat is in the box.=A;Turn left.=B;We live in Ankara.=A;Come to Istanbul.=B`,
er:`Okulda gidiyorum.|Okula gidiyorum.|Going to a place needs -e / -a.
Parkda oturuyoruz.|Parkta oturuyoruz.|After k the ending is -ta.
İstanbulda yaşıyorum.|İstanbul’da yaşıyorum.|Names need an apostrophe.`,
dg:`– Affedersiniz, hastane nerede?|Excuse me, where is the hospital?
– Düz gidin, sonra sola dönün.|Go straight on, then turn left.
– Uzak mı?|Is it far?
– Hayır, yürüyerek beş dakika.|No, five minutes on foot.`},
'a1-7':{tf:`Turkish has a verb “to have”.|F|It says “my cat exists”: kedim var.
“Kitap” + “my” is “kitabım”.|T|p softens to b before a vowel.
In “Ayşe’nin kedisi” only one word has an ending.|F|Both do: Ayşe’nin kedi-si.`,
so:`my|your|evim=A;evin=B;kedim=A;annen=B;arabam=A;adın=B`,
er:`Ben bir kedi var.|Benim bir kedim var.|“I have” = my + thing + var.
Ayşe kedisi|Ayşe’nin kedisi|The owner needs -nin.
çocukum|çocuğum|k softens to ğ.`,
dg:`– Kardeşin var mı?|Do you have any siblings?
– Evet, bir ablam var.|Yes, I have an older sister.
– Adı ne?|What’s her name?
– Adı Elif. Onun üç kedisi var!|Her name is Elif. She has three cats!`},
'a1-8':{tf:`Turkish has a word for “the”.|F|A specific object takes the ending -i instead.
“Bana” means “to me”.|T|ben → bana, sen → sana.
“Gelin” is a polite command.|T|-in is for anyone you call siz.`,
so:`specific (-i)|any (no ending)|the book=A;a book=B;this cat=A;tea=B;Ayşe=A;coffee=B`,
er:`Bu kitap okuyorum.|Bu kitabı okuyorum.|“This book” is specific, so it takes -ı.
Bene su ver.|Bana su ver.|“To me” is bana.
Ayşe seviyorum.|Ayşe’yi seviyorum.|A name as object takes -i.`,
dg:`– Buyurun, ne istiyorsunuz?|Yes please, what would you like?
– Bir çay ve bir su, lütfen.|A tea and a water, please.
– Şeker istiyor musunuz?|Do you want sugar?
– Hayır, teşekkürler. Hesabı alabilir miyim?|No, thanks. Can I have the bill?`},
'a1-9':{tf:`With a question word you also add mı.|F|One or the other: “Kim geliyor?”
“Vapurla” means “by ferry”.|T|-la / -le = with, by.
“Benle” is the standard form of “with me”.|F|The standard form is benimle.`,
so:`person|place or time|kim=A;nerede=B;kimin=A;ne zaman=B;kiminle=A;nereye=B`,
er:`Kim geliyor mu?|Kim geliyor?|No mu after a question word.
kediyla|kediyle|After e or i the ending is -le.
Sabahda kalkıyorum.|Sabah kalkıyorum.|Parts of the day take no ending.`,
dg:`– Hafta sonu ne yapıyorsun?|What are you doing at the weekend?
– Arkadaşımla adaya gidiyorum.|I’m going to the island with my friend.
– Neyle gidiyorsunuz?|How are you getting there?
– Vapurla. Sen de gel!|By ferry. You come too!`},
'a2-1':{tf:`“We came” is “geldiz”.|F|In the past, “we” is -k: geldik.
In the past the question word comes after the person ending.|T|Geldin mi?
“Hastaydım” means “I was ill”.|T|hasta + y + dı + m.`,
so:`ending starts with d|ending starts with t|gel-=A;git-=B;al-=A;yap-=B;gör-=A;iç-=B`,
er:`Dün gidiyorum.|Dün gittim.|Yesterday needs the past.
Gördün mü kedi?|Kediyi gördün mü?|Object first, verb and mü last.
Geldi mi sen?|Geldin mi?|The person is in the ending.`,
dg:`– Dün ne yaptın?|What did you do yesterday?
– Kadıköy’e gittim, balık yedim.|I went to Kadıköy and ate fish.
– Güzel miydi?|Was it good?
– Çok güzeldi ama pahalıydı.|It was very good but expensive.`},
'a2-2':{tf:`“Gelir” is regular like “içer”.|F|gel- is one of thirteen short verbs that take -ir.
“Yemem” means “I don’t eat”.|T|The negative for ben is -mem.
“Çay içer misiniz?” is an offer.|T|The -r tense makes polite offers.`,
so:`habit (-r)|right now (-iyor)|every morning=A;at the moment=B;usually=A;look!=B;never=A;now=B`,
er:`Et yemezim.|Et yemem.|I don’t = -mem.
O gelmer.|O gelmez.|He doesn’t = -mez.
Kapıyı kapatıyor musunuz?|Kapıyı kapatır mısınız?|A polite request uses -r.|Asking someone to close the door`,
dg:`– Çay içer misiniz?|Would you like some tea?
– İçerim, teşekkürler.|I would, thank you.
– Şeker alır mısınız?|Do you take sugar?
– Hayır, şeker kullanmam.|No, I don’t use sugar.`},
'a2-3':{tf:`“Geleceğim” is often said as “gelicem”.|T|Write the long form, expect the short one.
The k of -ecek softens before every person ending.|F|Only before a vowel: geleceğim, geleceğiz. But geleceksin.
“Yemek” becomes “yiyecek”.|T|e turns into i.`,
so:`future|past|yarın=A;dün=B;gelecek hafta=A;geçen yıl=B;birazdan=A;iki gün önce=B`,
er:`gelecekim|geleceğim|k softens to ğ.
Yarın geldim.|Yarın geleceğim.|Tomorrow needs the future.
Geleceksin mi?|Gelecek misin?|The person goes on mi.`,
dg:`– Yarın ne yapacaksın?|What are you doing tomorrow?
– Hiçbir şey yapmayacağım, dinleneceğim.|I won’t do anything, I’ll rest.
– Akşam bize gelecek misin?|Will you come to ours in the evening?
– Tamam, saat sekizde orada olacağım.|OK, I’ll be there at eight.`},
'a2-4':{tf:`“Kedi maması” means the food of one particular cat.|F|It is a type: cat food. That cat’s food is “kedinin maması”.
“Şekersiz” means “without sugar”.|T|-siz = without.
“Türk kahvesini” contains an extra n.|T|kahve-si-n-i: n comes after -si.`,
so:`with (-li)|without (-siz)|sütlü=A;şekersiz=B;tuzlu=A;evsiz=B;bulutlu=A;susuz=B`,
er:`diş fırça|diş fırçası|The second noun takes -sı.
Galata Kule|Galata Kulesi|Place names follow the same rule.
Ayşe’nin evide|Ayşe’nin evinde|n comes before the case ending.`,
dg:`– Türk kahvesi içer misin?|Would you like a Turkish coffee?
– Evet ama şekersiz olsun.|Yes, but without sugar.
– Otobüs durağı nerede?|Where is the bus stop?
– Eczanenin önünde.|In front of the pharmacy.`},
'a2-5':{tf:`“Gelemem” contains the syllable “bil”.|F|The negative drops it: gel-eme-m.
“Gitmem lazım” means “I have to go”.|T|My-going is necessary.
“-meli” expresses your own view that something should be done.|T|Doktora gitmelisin.`,
so:`can|must|yapabilirim=A;yapmalıyım=B;gelebilir misin?=A;gitmem lazım=B;yüzebilirim=A;beklemeniz gerek=B`,
er:`Gelebilmem.|Gelemem.|can’t = -eme.
Ben gitmek lazım.|Gitmem lazım.|The person goes on the verb: git-me-m.
Sigara içmelisiniz değil.|Sigara içmemelisiniz.|The negative goes inside: iç-me-meli.`,
dg:`– Bana yardım edebilir misin?|Can you help me?
– Şimdi edemem, çıkmam lazım.|I can’t now, I have to leave.
– Peki, yarın gelebilir misin?|OK, can you come tomorrow?
– Gelebilirim. Ne getirmeliyim?|I can. What should I bring?`},
'a2-6':{tf:`“Daha” means “most”.|F|daha = more, en = most.
The thing you compare with takes -den.|T|Kedi köpekten daha akıllı.
“Benim gibi” means “like me”.|T|Pronouns take the owner form before gibi.`,
so:`daha (more)|en (most)|bigger=A;the biggest=B;cheaper=A;the best=B;colder=A;the most beautiful=B`,
er:`Kedi köpek daha akıllı.|Kedi köpekten daha akıllı.|“Than” is -den.
en daha iyi|en iyi|Use en alone for “the best”.
Sen gibi|Senin gibi|Pronouns take the owner form.`,
dg:`– Hangisi daha ucuz?|Which one is cheaper?
– Bu daha ucuz ama şu daha güzel.|This one is cheaper, but that one is nicer.
– En iyisi hangisi?|Which is the best?
– Bence en iyisi bu.|I think this one is the best.`},
'a2-7':{tf:`A verb with -ip has its own tense and person.|F|It borrows both from the last verb.
“Çünkü” means “so”.|F|çünkü = because. So = bu yüzden.
“Yemeden önce” means “before eating”.|T|-meden önce.`,
so:`reason|time|çünkü=A;-meden önce=B;bu yüzden=A;-dikten sonra=B;için=A;-rken=B`,
er:`Gelmedim bu yüzden hastaydım.|Gelmedim çünkü hastaydım.|The reason follows çünkü.
Öğrenmek çünkü buradayım.|Öğrenmek için buradayım.|In order to = -mek için.
Yedikten önce|Yemeden önce|Before = -meden önce.`,
dg:`– Neden geç kaldın?|Why were you late?
– Çünkü vapuru kaçırdım.|Because I missed the ferry.
– Yemekten sonra ne yapalım?|What shall we do after the meal?
– Çay içip sahilde yürüyelim.|Let’s have tea and walk along the shore.`},
'a2-8':{tf:`“Gidelim” means “let me go”.|F|gidelim = let’s go. Let me go = gideyim.
“Geçmiş olsun” is built with the -sin form.|T|ol-sun: may it be.
“Açayım mı?” means “Shall I open it?”|T|-ayım + mı.`,
so:`I (-eyim)|we (-elim)|gideyim=A;gidelim=B;bakayım=A;oturalım=B;yardım edeyim=A;başlayalım=B`,
er:`Hadi gideyim!|Hadi gidelim!|Let’s = -elim.|Come on, let’s go!
Açalım mıyım?|Açayım mı?|Shall I = -ayım mı.
Ali gelelim.|Ali gelsin.|For a third person use -sin.`,
dg:`– Ne yapalım?|What shall we do?
– Sinemaya gidelim mi?|Shall we go to the cinema?
– Olur. Biletleri ben alayım.|OK. Let me get the tickets.
– Tamam, Elif de gelsin.|Fine, and let Elif come too.`},
'b1-1':{tf:`With -miş you saw it happen yourself.|F|-miş is for what you heard, worked out or just noticed.
Fairy tales are told in -miş.|T|Bir varmış, bir yokmuş.
“Uyumuşum” can mean “I must have fallen asleep”.|T|You only realise it afterwards.`,
so:`-di (I saw it)|-miş (I heard it)|I watched him leave.=A;They say he left.=B;I ate it myself.=A;The plate is empty.=B;I was there.=A;According to the news.=B`,
er:`Gazetede okudum: yarın kar yağdı.|Gazetede okudum: yarın kar yağacakmış.|Hearsay about the future is -ecekmiş.
Bir vardı, bir yoktu.|Bir varmış, bir yokmuş.|The fairy-tale opening is fixed.
Ali hastadıymış.|Ali hastaymış.|-(y)miş goes straight onto the adjective.`,
dg:`– Duydun mu? Ayşe taşınmış.|Have you heard? Ayşe has moved, apparently.
– Öyle mi? Nereye gitmiş?|Really? Where has she gone?
– İzmir’e. Yeni bir iş bulmuş.|To Izmir. She’s found a new job, I hear.
– Kedisini de götürmüş mü?|Has she taken her cat too?`},
'b1-2':{tf:`“Eğer” is required in every if-sentence.|F|It is optional. The ending -se does the work.
“Gelmezsen” means “if you don’t come”.|T|gel-mez-se-n.
“Ne istersen” means “whatever you want”.|T|Question word + -se.`,
so:`if (-se)|when (-ince)|gelirsen=A;gelince=B;yağmur yağarsa=A;eve varınca=B;vaktin varsa=A;görünce=B`,
er:`Eğer yağmur yağar, evde kalırız.|Yağmur yağarsa evde kalırız.|The verb needs -sa.
Hastasan dinlen.|Hastaysan dinlen.|After a vowel, y comes before -sa.
Gelirsen değil üzülürüm.|Gelmezsen üzülürüm.|The negative goes inside the verb.`,
dg:`– Yarın hava güzel olursa ne yapalım?|What shall we do if the weather is nice tomorrow?
– İstersen adaya gidelim.|If you like, let’s go to the island.
– Ya yağmur yağarsa?|What if it rains?
– O zaman evde kalır, film izleriz.|Then we’ll stay in and watch a film.`},
'b1-3':{tf:`The -en clause comes after the noun.|F|It comes before: uyuyan kedi.
“Gelen” can stand alone as “the one who comes”.|T|Gelenler kim?
-en changes for person.|F|It never changes: gelen is the same for everyone.`,
so:`-en|-an|gel-=A;bak-=B;bil-=A;oku-=B;gör-=A;çalış-=B`,
er:`kedi uyuyan|uyuyan kedi|The describing part goes first.
bekleyor adam|bekleyen adam|Use -en, not a tense.
et yemezen insanlar|et yemeyen insanlar|Negative: -me + y + en.`,
dg:`– Kapıda bekleyen kadın kim?|Who is the woman waiting at the door?
– Yeni gelen doktor.|The doctor who has just arrived.
– Türkçe bilen biri mi?|Is she someone who speaks Turkish?
– Evet, hem de çok iyi konuşan biri.|Yes, and someone who speaks it very well.`},
'b1-4':{tf:`In “okuduğum kitap” the book does the reading.|F|I do the reading. The ending -um tells you who.
The k of -dik softens to ğ before a vowel.|T|oku-duk-um → okuduğum.
For the future you use -ecek instead of -dik.|T|yapacağım iş = the work I’ll do.`,
so:`-en (it does it)|-dik (someone does it to it)|the cat that sleeps=A;the fish the cat ate=B;the man who called=A;the man I called=B;the bus that goes=A;the bus we took=B`,
er:`ben okuyan kitap|okuduğum kitap|I am the reader, so use -duğum.
Ali yaptığı yemek|Ali’nin yaptığı yemek|The doer takes -nin.
Nereye gitti bilmiyorum.|Nereye gittiğini bilmiyorum.|A question inside a sentence becomes -diğini.`,
dg:`– Dün izlediğin film nasıldı?|How was the film you watched yesterday?
– Güzeldi ama anlamadığım yerler oldu.|Good, but there were parts I didn’t understand.
– Oynadığı filmlerin hepsini sever misin?|Do you like all the films he’s in?
– Evet, en sevdiğim oyuncu o.|Yes, he’s my favourite actor.`},
'b1-5':{tf:`“Gelmek istiyorum” and “Gelmeni istiyorum” mean the same.|F|The first is “I want to come”, the second “I want you to come”.
“Korkmak” takes -den.|T|Uçmaktan korkuyorum.
-mek loses its k before most case endings.|T|yüzmeyi, konuşmaya.`,
so:`takes -i|takes -e|sevmek=A;başlamak=B;istemek=A;çalışmak (try)=B;bilmek=A;devam etmek=B`,
er:`Sen gelmek istiyorum.|Gelmeni istiyorum.|Another person: -me + n + i.
Uçmayı korkuyorum.|Uçmaktan korkuyorum.|korkmak wants -den.
Anlamak çalışıyorum.|Anlamaya çalışıyorum.|çalışmak wants -e.`,
dg:`– Türkçe öğrenmek zor mu?|Is learning Turkish hard?
– Konuşmaya başlamak zor, ama seviyorum.|Starting to speak is hard, but I love it.
– Benim ne yapmamı istersin?|What would you like me to do?
– Benimle Türkçe konuşmanı istiyorum.|I want you to speak Turkish with me.`},
'b1-6':{tf:`“Gelince” takes a person ending.|F|-ince never changes.
“Çocukken” means “when I was a child”.|T|noun + ken.
“Gelene kadar” means “since he came”.|F|It means “until he comes”. Since = geldiğinden beri.`,
so:`first one, then the other|at the same time|gelince=A;gülerek=B;yedikten sonra=A;yürürken=B;uyanınca=A;koşarak=B`,
er:`Bir şey demeyerek çıktı.|Bir şey demeden çıktı.|Without = -meden.
Eve gelincem ararım.|Eve gelince ararım.|-ince has no person ending.
Sen gelince kadar beklerim.|Sen gelene kadar beklerim.|Until = -ene kadar.`,
dg:`– Eve varınca beni ara.|Call me when you get home.
– Tamam. Sen gelene kadar uyumam.|OK. I won’t sleep until you come.
– Türkçeyi nasıl öğrendin?|How did you learn Turkish?
– Dizi izleyerek ve hata yapmaktan korkmadan konuşarak.|By watching series, and by speaking without being afraid of mistakes.`},
'b1-7':{tf:`“Geliyordum” means “I had come”.|F|It means “I was coming”. I had come = gelmiştim.
“Gelirdik” describes a repeated habit in the past.|T|We used to come.
“Arayacaktım” means the call happened.|F|It was planned but did not happen.`,
so:`background (-iyordu)|event (-di)|It was raining.=A;The phone rang.=B;I was sleeping.=A;He came in.=B;We were waiting.=A;The bus arrived.=B`,
er:`Sen aradığında uyudum.|Sen aradığında uyuyordum.|The background action takes -iyordu.
Eskiden kahve içmedim.|Eskiden kahve içmezdim.|“Didn’t use to” = -mezdi.
Geldiğimizde film başlıyor.|Geldiğimizde film başlamıştı.|It had already started: -mıştı.`,
dg:`– Dün seni aradım, açmadın.|I called you yesterday, you didn’t pick up.
– Uyuyordum, çok yorulmuştum.|I was sleeping, I’d got very tired.
– Eskiden hiç erken yatmazdın.|You never used to go to bed early.
– Evet. Ben de seni arayacaktım ama unuttum.|True. I was going to call you too, but I forgot.`},
'b1-8':{tf:`“Kimse geldi” is correct.|F|kimse needs a negative verb: Kimse gelmedi.
“Her” is followed by a singular noun.|T|her kedi, her gün.
After “ne … ne” the verb is positive.|T|Ne et ne balık yiyor.`,
so:`positive verb|negative verb|herkes=A;kimse=B;her şey=A;hiçbir şey=B;biri=A;hiçbiri=B`,
er:`Hiçbir şey gördüm.|Hiçbir şey görmedim.|Negative word, negative verb.
her kediler|her kedi|her takes the singular.
Hepimiz buradalar.|Hepimiz buradayız.|hepimiz = we, so -yız.`,
dg:`– Toplantıya kimse gelmedi mi?|Did no one come to the meeting?
– Herkes geldi, sadece sen yoktun.|Everyone came, only you weren’t there.
– Bir şey kaçırdım mı?|Did I miss anything?
– Hiçbir şey. Hem uzundu hem sıkıcıydı.|Nothing. It was both long and boring.`},
'b2-1':{tf:`After a root ending in l the passive is -in.|T|al- → alın-, bil- → bilin-.
“Tarafından” is common in everyday speech.|F|It belongs to formal writing. Speech uses the active.
“Burada sigara içilmez” names the person who smokes.|F|The passive hides the doer.`,
so:`-il|-in / -n|yap-=A;al-=B;gör-=A;oku-=B;aç-=A;bil-=B`,
er:`Kapı açtı.|Kapı açıldı.|The door doesn’t open things. It is opened.
Kitap okuldu.|Kitap okundu.|After a vowel the passive is -n.
Hasta tedavi etildi.|Hasta tedavi edildi.|etmek → edilmek.`,
dg:`– Bu köprü ne zaman yapıldı?|When was this bridge built?
– 1973’te açıldı.|It was opened in 1973.
– Buradan karşıya nasıl geçilir?|How does one cross to the other side from here?
– Vapurla geçilir, biletler şurada satılıyor.|By ferry. Tickets are sold over there.`},
'b2-2':{tf:`“Saçımı kestim” means a hairdresser cut it.|F|It means I cut it myself. The hairdresser version is “kestirdim”.
“Öğretmek” is the causative of “öğrenmek”.|T|To make someone learn = to teach.
When the verb already has an object, the person made to act takes -e.|T|Çocuğa ilacı içirdim.`,
so:`I do it myself|someone does it for me|yaptım=A;yaptırdım=B;kestim=A;kestirdim=B;boyadım=A;boyattım=B`,
er:`Arabayı tamirciyi yaptırdım.|Arabayı tamirciye yaptırdım.|The person who does the work takes -e.
Beni gülttün.|Beni güldürdün.|gül- takes -dür.
Bebeği uyudum.|Bebeği uyuttum.|To put to sleep = uyut-.`,
dg:`– Saçını mı kestirdin?|Did you have your hair cut?
– Evet, biraz da boyattım.|Yes, and I had it dyed a little.
– Çok yakışmış. Arabayı da yıkattın mı?|It really suits you. Did you get the car washed too?
– Hayır, onu kardeşime yıkatacağım.|No, I’ll get my brother to wash it.`},
'b2-3':{tf:`“Geldiğini söyledi” and “gelmesini söyledi” mean the same.|F|The first reports a fact, the second an order.
“Whether” is expressed with -ip -mediğini.|T|Gelip gelmediğini sordum.
“Diye” can close a direct quotation.|T|“Geliyorum” diye bağırdı.`,
so:`said that (-diğini)|told to (-mesini)|He said he was ill.=A;He told me to wait.=B;She said she knew.=A;She asked us to come.=B;They said it was closed.=A;The doctor told him to rest.=B`,
er:`Hasta olmasını söyledi.|Hasta olduğunu söyledi.|A statement takes -diğini.|He said he was ill.
Gelip gelmesini sordum.|Gelip gelmediğini sordum.|Whether = -ip -mediğini.
Bana beklemek söyledi.|Bana beklememi söyledi.|An order to me: bekle-me-m-i.`,
dg:`– Doktor ne dedi?|What did the doctor say?
– Ciddi bir şey olmadığını söyledi.|He said it was nothing serious.
– İlaç verdi mi?|Did he give you any medicine?
– Hayır, sadece dinlenmemi ve bol su içmemi söyledi.|No, he just told me to rest and drink plenty of water.`},
'b2-4':{tf:`Turkish has separate forms for “if I were” and “if I had been”.|F|Both are -seydi. Context decides.
“Keşke gelse” is a wish about now or the future.|T|A regret about the past is “keşke gelseydi”.
“Yağmur yağsa da giderim” means I will not go if it rains.|F|It means “even if it rains, I’ll go”.`,
so:`real (-rse)|unreal (-seydi)|if it rains tomorrow=A;if I were you=B;if you have time=A;if I had known=B;if he comes=A;if we had left earlier=B`,
er:`Zamanım olsaydı gelirim.|Zamanım olsaydı gelirdim.|An unreal result takes -rdi.
Keşke söylemedim.|Keşke söylemeseydim.|A regret needs -seydi.
Hiçbir şey olmadı gibi davrandı.|Hiçbir şey olmamış gibi davrandı.|As if = -miş gibi.`,
dg:`– Keşke dün gelseydin.|I wish you had come yesterday.
– Bilseydim gelirdim. Ne oldu?|If I had known, I would have. What happened?
– Hiç. Sadece seni özledik.|Nothing. We just missed you.
– Haber verseydiniz her şeyi bırakıp gelirdim.|If you had told me, I’d have dropped everything and come.`},
'b2-5':{tf:`“Sayesinde” is used for bad results.|F|It is for good results. For bad ones use “yüzünden”.
“Rağmen” needs -e / -a before it.|T|yağmura rağmen, olmasına rağmen.
“Göre” means “according to”.|T|Doktora göre.`,
so:`reason|contrast|nedeniyle=A;rağmen=B;-diği için=A;-diği hâlde=B;yüzünden=A;oysa=B`,
er:`Yağmur rağmen yürüdük.|Yağmura rağmen yürüdük.|rağmen wants -a.
Senin yüzünden sınavı geçtim.|Senin sayende sınavı geçtim.|A good result takes sayesinde.
Doktor göre ciddi değil.|Doktora göre ciddi değil.|göre wants -a.`,
dg:`– Trafik yüzünden geç kaldım, kusura bakmayın.|I’m late because of the traffic, sorry.
– Önemli değil. Yağmura rağmen geldiğiniz için teşekkürler.|It doesn’t matter. Thank you for coming despite the rain.
– Toplantı ertelendi mi?|Has the meeting been postponed?
– Hayır, müdüre göre bugün yapılması gerekiyor.|No, according to the manager it has to be held today.`},
'b2-6':{tf:`“Kendim yaptım” means “I did it myself”.|T|kendi + m.
“Görüşmek” means “to see oneself”.|F|-ş means each other: to meet, to talk.
“-iver” makes an action sound quick and easy.|T|Kapıyı açıver.`,
so:`oneself (-n)|each other (-ş)|yıkanmak=A;buluşmak=B;giyinmek=A;anlaşmak=B;saklanmak=A;tanışmak=B`,
er:`Kendi iyi bak.|Kendine iyi bak.|bakmak wants -e: kendi-n-e.
Birbiri anlıyoruz.|Birbirimizi anlıyoruz.|each other + us + object.
Sabah yıkadım ve giydim.|Sabah yıkandım ve giyindim.|Washing and dressing oneself take -n.`,
dg:`– Yarın saat kaçta buluşalım?|What time shall we meet tomorrow?
– Altıda. Ama önce eve gidip giyinmem lazım.|At six. But first I need to go home and get dressed.
– Tamam. Elif’le tanıştın mı?|OK. Have you met Elif?
– Henüz tanışmadık ama birbirimizi görmüştük.|We haven’t met yet, but we had seen each other.`},
'b2-7':{tf:`“-mektedir” is common in casual conversation.|F|It belongs to reports, news and forms.
“Dört ayak üstüne düşmek” is about good luck after trouble.|T|To land on your feet.
“Kediyle köpek gibi” describes two people who get on well.|F|It describes two people who always fight.`,
so:`everyday|formal|yaşıyor=A;yaşamaktadır=B;yapacağız=A;yapılacaktır=B;ücretsiz=A;ücretsizdir=B`,
er:`Sana yardım etmekteyim.|Sana yardım ediyorum.|-mekte is too formal for a friend.|To a friend
Kedi gibi yedi canlı|Kedi gibi dokuz canlı|Turkish cats have nine lives.
Formu doldurmak rica ederim.|Formu doldurmanızı rica ederim.|rica etmek takes -me + person + i.`,
dg:`– Yeni iş nasıl gidiyor?|How is the new job going?
– İlk hafta zordu ama dört ayak üstüne düştüm.|The first week was hard, but I landed on my feet.
– Eski müdürünle hâlâ kediyle köpek gibi misiniz?|Are you and your old manager still like cat and dog?
– Hayır, artık görüşmüyoruz.|No, we don’t see each other any more.`},
'b2-8':{tf:`“Evde olmalı” means “he may be at home”.|F|It means “he must be at home”. May be = olabilir.
“-miş olamaz” means “can’t have”.|T|Bunu kedi yapmış olamaz.
In speech, “uyuyordur” expresses a confident guess.|T|He’ll be asleep, I bet.`,
so:`sure|not sure|kesinlikle=A;belki=B;mutlaka=A;galiba=B;olmalı=A;olabilir=B`,
er:`Anahtarı unutmuş olmalım.|Anahtarı unutmuş olmalıyım.|olmalı + y + ım.
Gelecek sanmıyorum.|Geleceğini sanmıyorum.|sanmak takes -eceğini.
Belki kesinlikle gelir.|Belki gelir.|Choose one: maybe or definitely.`,
dg:`– Elif nerede? Telefonu açmıyor.|Where’s Elif? She isn’t answering her phone.
– Toplantıda olmalı. Ya da telefonu evde unutmuş olabilir.|She must be in a meeting. Or she may have left her phone at home.
– Unutmuş olamaz, sabah onunla konuştum.|She can’t have forgotten it. I spoke to her this morning.
– O zaman şarjı bitmiştir.|Then her battery must have died.`}
};

// Dr. Pati's guide
window.CLINIC = [
{h:'How to address patients', p:'Getting this right matters more than perfect grammar.', tb:`Who|Say|Note
any adult you don’t know|siz|Always the polite “you”. Sen is for children.
a man|Ahmet Bey|First name + Bey. Surnames are rarely used in speech.
a woman|Ayşe Hanım|First name + Hanım.
an older man or woman|amca / teyze|“Uncle” and “aunt”. Warm and common, though some hospitals prefer Bey and Hanım.
a child|canım, tatlım|“My dear”, “sweetie”. Use sen.
you, the doctor|doktor bey / doktor hanım, hocam|Patients will call you this. Hocam (“my teacher”) is a respectful address for doctors.`},
{h:'Small courtesies that matter', tb:`Moment|Say|Meaning
greeting any patient|Geçmiş olsun.|“May it be past.” Expected from everyone, the doctor included.
before you touch|İzninizle.|“With your permission.”
when a patient thanks you|Rica ederim, görevimiz.|“You’re welcome, it’s our duty.”
a patient says “Allah razı olsun”|Sağ olun.|It is a heartfelt thank-you. Answer with “thank you”.
after a death|Başınız sağ olsun.|“May your head be healthy.” Never “geçmiş olsun”.
a new baby|Gözünüz aydın.|“May your eye be bright.” Congratulations.`},
{h:'Words that don’t mean what you think', p:'Patients describe illness with everyday expressions. Always ask a follow-up question to be sure.', tb:`Patient says|Literally|Usually means
Tansiyonum var.|I have blood pressure.|I have high blood pressure.
Şekerim var.|I have sugar.|I have diabetes.
Şekerim düştü.|My sugar fell.|Low blood sugar, or simply feeling faint.
Kalbim sıkışıyor.|My heart is being squeezed.|Chest tightness, sometimes anxiety.
Üşüttüm.|I got chilled.|A cold, or stomach or urinary symptoms blamed on the cold.
Fenalaştım.|I became bad.|I felt faint or suddenly unwell.
Midem ekşiyor.|My stomach is going sour.|Acid reflux.
Belim tutuldu.|My back got held.|Sudden low back pain.
Sinirlerim bozuk.|My nerves are broken.|I am stressed or on edge. Not a neurological complaint.
Kriz geçirdim.|I passed a crisis.|A heart attack, a seizure or a panic attack. Ask which.
İğne oldum.|I became a needle.|I had an injection.
Serum taktılar.|They attached serum.|I was given an IV drip.
Romatizmam var.|I have rheumatism.|Long-standing joint pain of any kind.`},
{h:'Asking about pain, step by step', tb:`Step|Ask
where|Neresi ağrıyor? Parmağınızla gösterir misiniz?
since when|Ne zamandır ağrıyor?
what kind|Nasıl bir ağrı? Batıcı mı, yanıcı mı, sıkıştırıcı mı?
how strong|Birden ona kadar kaç verirsiniz?
spreading|Başka bir yere yayılıyor mu?
better or worse|Ne iyi geliyor? Ne artırıyor?
anything else|Başka bir şikâyetiniz var mı?`},
{h:'Dosing language', tb:`You want to say|Turkish
once a day|günde bir kez
every twelve hours|on iki saatte bir
for seven days|yedi gün boyunca
half a tablet|yarım tablet
one measure of syrup|bir ölçek şurup
before meals, after meals|yemeklerden önce, yemeklerden sonra
if needed, if you have pain|gerekirse, ağrınız olursa
no more than four tablets a day|günde dört tabletten fazla almayın`},
{h:'Checking that you were understood', p:'A patient who nods has not always understood. Ask them to say it back.', tb:`Turkish|English
Anlattıklarımı kendi cümlelerinizle tekrar eder misiniz?|Could you repeat what I explained in your own words?
İlacı nasıl kullanacaksınız, bana anlatır mısınız?|Could you tell me how you will take the medicine?
Anlamadığınız bir şey var mı?|Is there anything you didn’t understand?
Yazmamı ister misiniz?|Would you like me to write it down?
Bir yakınınıza da anlatayım mı?|Shall I explain it to a relative of yours as well?`},
{h:'How health care works in Türkiye', tb:`Thing|Turkish|What it is
emergency number|112 (yüz on iki)|One number for ambulance, police and fire.
family doctor|aile hekimi|The first point of contact. Residents are registered with one.
appointments|MHRS, Alo 182|The central hospital appointment system: app, website or phone.
health records|e-Nabız|The national patient portal for results, prescriptions and imaging.
pharmacy on duty|nöbetçi eczane|In each district one pharmacy stays open at night and on holidays.
sick note|istirahat raporu|Written by the doctor. Patients often just ask for “rapor”.
companion|refakatçi|A relative who stays with an inpatient, often overnight. Very common.`}
];
