// A1 lessons. Drill lines: type|prompt|answer|options|why
// c = choose, f = fill the gap, o = put words in order, m = match pairs
window.LESSONS = window.LESSONS || [];
LESSONS.push(
{ id:'a1-1', lv:'A1', t:'Sounds and vowel harmony', tr:'Sesler ve ünlü uyumu', cat:['Boncuk','ginger','Sleeps on the fishmonger’s scales and has never once been weighed.'],
secs:[
{h:'Eight letters to learn', p:'Turkish is written the way it sounds: one letter, one sound, every time. Most letters work as in English. These are the ones that don’t.',
tb:`Letter|Sounds like|Example
c|j in “jam”|cam (glass)
ç|ch in “chair”|çay (tea)
ş|sh in “shop”|şeker (sugar)
ğ|no sound of its own; it stretches the vowel before it|dağ (mountain)
ı|the second vowel in “cousin”|kapı (door)
i|ee in “see”, but shorter|kedi (cat)
ö|the vowel in “bird” with rounded lips|göz (eye)
ü|“ee” with rounded lips|süt (milk)`,
tip:'<b>ı</b> and <b>i</b> are two different letters, and they stay different as capitals: <b>I</b> and <b>İ</b>. That is why it is <b>İstanbul</b>, with a dot.'},
{h:'Endings copy the last vowel', p:'Turkish adds endings to words instead of using small words like “in”, “to” or “my”. The vowel in the ending changes to match the <b>last vowel</b> of the word. This is vowel harmony, and you will use it in every sentence. There are only two patterns.',
tb:`Last vowel of the word|Two-way ending (a / e)|Four-way ending (ı / i / u / ü)
a, ı|a → kapılar|ı → kapım
e, i|e → kediler|i → kedim
o, u|a → kuşlar|u → kuşum
ö, ü|e → gözler|ü → gözüm`,
ex:`kedi → kediler|cat → cats
kuş → kuşlar|bird → birds
göz → gözüm|eye → my eye
kapı → kapım|door → my door`},
{h:'d becomes t after a hard consonant', p:'If a word ends in <b>f, s, t, k, ç, ş, h, p</b>, an ending that starts with <b>d</b> starts with <b>t</b> instead. Turkish children remember these letters with the nonsense name <b>FıSTıKÇı ŞaHaP</b> (Şahap the pistachio seller).',
ex:`evde|in the house
parkta|in the park
sokakta|in the street`}],
d:`c|Which word starts with the sound “ch”?|çay|çay;cam;şeker;kapı|ç = ch, c = j, ş = sh.
c|What does ğ do in “dağ”?|It lengthens the a|It lengthens the a;It sounds like g;It sounds like h;It sounds like y|ğ has no sound of its own. “Dağ” sounds like “daa”.
c|Choose the plural of kedi (cat).|kediler|kediler;kedilar;kedilır;kedilür|Last vowel i → the ending takes e.
c|Choose the plural of kuş (bird).|kuşlar|kuşler;kuşlar;kuşlur;kuşlir|Last vowel u → the ending takes a.
f|Make it plural: göz___ (eyes)|ler||Last vowel ö → -ler.
f|Make it plural: balık___ (fish, more than one)|lar||Last vowel ı → -lar.
c|“my door” = kapı + m. Which vowel group does ı belong to for four-way endings?|a, ı → ı|a, ı → ı;e, i → i;o, u → u;ö, ü → ü|After a or ı, the four-way ending takes ı.
c|park + “in”|parkta|parkda;parkta;parkte;parkde|k is a hard consonant, so d → t. Last vowel a → a.
c|ev (house) + “in”|evde|evda;evte;evde;evta|v is not a hard consonant, so d stays. Last vowel e → e.
f|sokak (street) + “in”: sokak___|ta||Ends in k → t. Last vowel a → a.
c|How do you write the city’s name?|İstanbul|Istanbul;İstanbul;ıstanbul;Ístanbul|The capital of i keeps its dot: İ.
m|Match the word and its meaning|kedi=cat;süt=milk;göz=eye;çay=tea;kapı=door;dağ=mountain`},

{ id:'a1-2', lv:'A1', t:'I am, you are, he is', tr:'Ben, sen, o', cat:['Duman','grey','Guards a Kadıköy bookshop. Opinions on poetry: many.'],
secs:[
{h:'“To be” is an ending', p:'There is no separate word for “am / are / is”. You add a personal ending to the noun or adjective. The third person (<b>o</b> = he, she, it) usually has no ending at all.',
tb:`Person|Ending|iyi (good)|doktor (doctor)
ben|-(y)ım|iyiyim|doktorum
sen|-sın|iyisin|doktorsun
o|none|iyi|doktor
biz|-(y)ız|iyiyiz|doktoruz
siz|-sınız|iyisiniz|doktorsunuz
onlar|none or -lar|iyiler|doktorlar`,
tip:'The <b>y</b> appears only to keep two vowels apart: iyi + im → iyi<b>y</b>im. The vowel follows four-way harmony.'},
{h:'Not: değil', p:'To say “not”, put <b>değil</b> after the word and move the ending onto it.',
ex:`Yorgun değilim.|I am not tired.
Kedi küçük değil.|The cat is not small.
Biz Türk değiliz.|We are not Turkish.`},
{h:'Questions: mı, mi, mu, mü', p:'Put the little word <b>mı / mi / mu / mü</b> after the thing you are asking about. It is written separately, follows harmony, and carries the personal ending.',
ex:`Yorgun musun?|Are you tired?
Bu kedi mi?|Is this a cat?
Siz doktor musunuz?|Are you a doctor? (polite)
Evet, doktorum.|Yes, I am a doctor.`,
tip:'<b>Sen</b> is for friends, children and cats. <b>Siz</b> is for strangers, patients, elders and groups.'}],
d:`f|Ben doktor___. (I am a doctor.)|um||Last vowel o → u.
f|Sen çok iyi___. (You are very good.)|sin||Last vowel i → i.
c|“We are tired.” = Biz …|yorgunuz|yorgunuz;yorgunsunuz;yorgunum;yorgunsun|biz → -uz after u.
c|“I am a student.” (öğrenci)|Öğrenciyim.|Öğrencim.;Öğrenciyim.;Öğrencisin.;Öğrenciyiz.|Vowel + vowel needs y: öğrenci-y-im. “Öğrencim” means “my student”.
c|“The cat is not small.”|Kedi küçük değil.|Kedi değil küçük.;Kedi küçük değil.;Değil kedi küçük.;Kedi küçük değilim.|değil comes after the word it cancels.
f|Ben hasta değil___. (I am not ill.)|im||değil ends in i → -im.
c|Sen yorgun ___? (Are you tired?)|musun|musun;misin;mısın;müsün|yorgun → u → musun.
c|Bu kedi ___? (Is this a cat?)|mi|mi;mı;mu;mü|kedi → i → mi.
c|Siz doktor ___? (Are you a doctor?)|musunuz|musunuz;misiniz;mısınız;müsünüz|doktor → o → musunuz.
c|Which one do you use with a patient you have just met?|siz|siz;sen;o;biz|Siz is polite. Sen can sound too familiar.
o|I am not tired.|Ben yorgun değilim / Yorgun değilim||The ending sits on değil.
m|Match the pronouns|ben=I;sen=you (friend);o=he / she / it;biz=we;siz=you (polite or plural);onlar=they`},

{ id:'a1-3', lv:'A1', t:'This, that, there is', tr:'Bu, şu, o; var, yok', cat:['Zeytin','black','Appears only after sunset. Pays in stares.'],
secs:[
{h:'Bu, şu, o', p:'<b>Bu</b> is something near you. <b>Şu</b> is something you are pointing at. <b>O</b> is further away or already mentioned. In front of a noun they never change.',
ex:`Bu ne?|What is this?
Bu bir simit.|This is a simit.
Şu kedi çok güzel.|That cat (there, look) is very beautiful.
O adam kim?|Who is that man?`},
{h:'Var and yok', p:'<b>Var</b> means “there is / there are”. <b>Yok</b> means “there isn’t / there aren’t”. Both go at the end.',
ex:`Sokakta üç kedi var.|There are three cats in the street.
Süt yok.|There is no milk.
Burada eczane var mı?|Is there a pharmacy here?`,
tip:'After a number the noun stays <b>singular</b>: <b>üç kedi</b>, never “üç kediler”.'},
{h:'Adjectives never change', p:'The adjective goes before the noun and has no endings. <b>Bir</b> (a / one) goes between them.',
ex:`küçük bir kedi|a small cat
büyük evler|big houses
Bu temiz bir oda.|This is a clean room.`}],
d:`c|You are holding a glass of tea. “This is tea.”|Bu çay.|Bu çay.;Şu çay.;O çay.;Çay bu var.|Near you → bu.
c|“There are five cats.”|Beş kedi var.|Beş kediler var.;Beş kedi var.;Beş kedi yok.;Var beş kediler.|No plural after a number.
f|Süt ___. (There is no milk.)|yok||yok = there isn’t.
c|“Is there a pharmacy here?” Burada eczane …|var mı?|var mı?;var mi?;mı var?;yok mu?|var → a → mı. It goes after var.
c|“a small cat”|küçük bir kedi|bir kedi küçük;küçük bir kedi;kedi küçük bir;küçük kedi bir|adjective + bir + noun.
c|“big houses”|büyük evler|büyükler evler;büyük evler;büyükler ev;evler büyük|The adjective never takes the plural.
f|Bu ___? (What is this?)|ne||ne = what.
f|O adam ___? (Who is that man?)|kim||kim = who.
o|There are three cats in the street.|Sokakta üç kedi var / Üç kedi var sokakta||Place first, var last.
o|This is a clean room.|Bu temiz bir oda||bu + adjective + bir + noun.
c|“Süt var mı?” – No, there isn’t.|Hayır, yok.|Hayır, yok.;Hayır, değil.;Evet, yok.;Hayır, var.|The opposite of var is yok, not değil.
m|Match|var=there is;yok=there isn’t;bu=this;burada=here;ne=what;kim=who`},

{ id:'a1-4', lv:'A1', t:'Numbers, prices and time', tr:'Sayılar, fiyatlar, saat', cat:['Simit','calico','Knows exactly when the bakery throws out the broken ones.'],
secs:[
{h:'Count to a million', p:'Learn these and you can build every number. Just say the parts in order, with nothing in between: 47 = <b>kırk yedi</b>, 358 = <b>üç yüz elli sekiz</b>.',
tb:`1–5|6–10|Tens|Big ones
bir 1|altı 6|yirmi 20, otuz 30|yüz 100
iki 2|yedi 7|kırk 40, elli 50|iki yüz 200
üç 3|sekiz 8|altmış 60, yetmiş 70|bin 1,000
dört 4|dokuz 9|seksen 80, doksan 90|on bin 10,000
beş 5|on 10|on bir 11, on iki 12|bir milyon 1,000,000`,
tip:'100 is <b>yüz</b> and 1,000 is <b>bin</b>, without “bir” in front.'},
{h:'Prices and age', ex:`Bu kaç lira?|How many lira is this?
Yirmi beş lira.|Twenty-five lira.
Kaç yaşındasın?|How old are you?
Otuz iki yaşındayım.|I am thirty-two years old.`, p:'<b>Kaç</b> means “how many”. <b>Ne kadar</b> means “how much”.'},
{h:'Telling the time', p:'Full and half hours are easy: <b>saat üç</b> (three o’clock), <b>üç buçuk</b> (half past three). For minutes past, the hour takes -(y)ı and you add <b>geçiyor</b>. For minutes to, the hour takes -(y)e and you add <b>var</b>.',
tb:`Time|Turkish|Word for word
3:00|Saat üç.|clock three
3:30|Saat üç buçuk.|three and a half
3:10|Saat üçü on geçiyor.|ten is passing three
3:15|Saat üçü çeyrek geçiyor.|a quarter is passing three
2:50|Saat üçe on var.|there are ten to three`,
ex:`Saat kaç?|What time is it?
Saat kaçta?|At what time?
Saat dokuzda.|At nine o’clock.`},
{h:'Days', p:'<b>pazartesi</b> Monday, <b>salı</b> Tuesday, <b>çarşamba</b> Wednesday, <b>perşembe</b> Thursday, <b>cuma</b> Friday, <b>cumartesi</b> Saturday, <b>pazar</b> Sunday. For “on Monday”, just add <b>günü</b> or nothing at all.',
ex:`Pazartesi günü çalışıyorum.|I work on Monday.`}],
d:`c|47|kırk yedi|kırk yedi;yetmiş dört;dört yedi;kırk ve yedi|kırk = 40, yedi = 7. No “and”.
c|358|üç yüz elli sekiz|üç yüz elli sekiz;üç yüz seksen beş;otuz beş sekiz;üç elli sekiz|300 + 50 + 8.
c|1,000|bin|bin;bir bin;yüz;on yüz|bin stands alone.
f|70 = ___ (write it in words)|yetmiş||yedi = 7, yetmiş = 70.
f|19 = ___ (write it in words)|on dokuz||on + dokuz.
c|“Saat üç buçuk.”|3:30|3:30;2:30;3:15;3:45|buçuk = and a half.
c|“Saat dokuza çeyrek var.”|8:45|8:45;9:15;9:45;9:30|A quarter to nine.
c|“Saat yediyi yirmi geçiyor.”|7:20|7:20;6:40;7:40;20:07|Twenty past seven.
c|“Kaç yaşındasın?” asks for your …|age|age;name;address;phone number|yaş = age.
f|Saat beş___ on var. (It is ten to five.)|e||“to” → -(y)e: beşe.
o|What time is it?|Saat kaç||saat = clock, hour.
m|Match the days|pazartesi=Monday;salı=Tuesday;çarşamba=Wednesday;perşembe=Thursday;cuma=Friday;pazar=Sunday`},

{ id:'a1-5', lv:'A1', t:'What is happening now', tr:'Şimdiki zaman: -iyor', cat:['Fındık','tabby','Is always, always on the way to somewhere.'],
secs:[
{h:'Verb + iyor + person', p:'This is the most useful tense in Turkish. It covers “I am going” and very often “I go” as well. Take the verb without -mek / -mak, add <b>-iyor</b>, then the person. The first vowel follows harmony (ı, i, u, ü), but <b>-yor</b> never changes.',
tb:`Person|gelmek (come)|yapmak (do)|içmek (drink)
ben|geliyorum|yapıyorum|içiyorum
sen|geliyorsun|yapıyorsun|içiyorsun
o|geliyor|yapıyor|içiyor
biz|geliyoruz|yapıyoruz|içiyoruz
siz|geliyorsunuz|yapıyorsunuz|içiyorsunuz
onlar|geliyorlar|yapıyorlar|içiyorlar`},
{h:'Verbs that end in a vowel', p:'A final <b>a</b> or <b>e</b> is squeezed out and replaced: bekle- → bekl<b>i</b>yor, anla- → anl<b>ı</b>yor, oyna- → oyn<b>u</b>yor, söyle- → söyl<b>ü</b>yor. Two common verbs soften their t: git- → gi<b>d</b>iyor, et- → e<b>d</b>iyor.',
ex:`Kedi balık yiyor.|The cat is eating fish.
Seni bekliyorum.|I am waiting for you.
Nereye gidiyorsun?|Where are you going?`},
{h:'Not and questions', p:'Negative: put <b>-m</b> before -iyor: gelmiyorum. Question: <b>mu</b> comes after -yor and carries the person.',
ex:`Çay içmiyorum.|I am not drinking tea. / I don’t drink tea.
Türkçe biliyor musun?|Do you know Turkish?
Kedi uyuyor mu?|Is the cat sleeping?
Anlamıyorum.|I don’t understand.`,
tip:'Only “they” breaks the question pattern: <b>Geliyorlar mı?</b>'}],
d:`f|Ben çay iç___. (I am drinking tea.)|iyorum||iç → i: içiyorum.
f|Kedi uyu___. (The cat is sleeping.)|yor||uyu already ends in u, so just -yor.
c|beklemek → “I am waiting”|bekliyorum|bekleyorum;bekliyorum;bekleiyorum;beklüyorum|The final e turns into i.
c|gitmek → “she is going”|gidiyor|gitiyor;gidiyor;giyor;gidiyorsun|git- softens to gid-.
c|“I don’t understand.”|Anlamıyorum.|Anlamıyorum.;Anlıyorum değil.;Anlamayorum.;Anlıyormum.|Negative -mı + yor.
c|“Do you know Turkish?” Türkçe …|biliyor musun?|biliyor musun?;biliyorsun mu?;bilmiyor musun?;bilir mu?|mu comes before the person ending.
c|“We are not working.” (çalışmak)|Çalışmıyoruz.|Çalışmıyoruz.;Çalışıyoruz değil.;Çalışmıyorsunuz.;Çalışmayoruz.|çalış-mı-yor-uz.
f|Siz ne yap___? (What are you doing? polite)|ıyorsunuz||yap → ı: yapıyorsunuz.
c|söylemek → “he is saying”|söylüyor|söylüyor;söyleyor;söyliyor;söyluyor|After ö the squeezed vowel is ü.
o|Where are you going?|Nereye gidiyorsun / Sen nereye gidiyorsun||nereye = to where.
o|The cat is eating fish.|Kedi balık yiyor||Subject, object, verb last.
m|Match verb and meaning|gelmek=to come;gitmek=to go;içmek=to drink;yemek=to eat;uyumak=to sleep;beklemek=to wait`},

{ id:'a1-6', lv:'A1', t:'In, to, from and directions', tr:'-de, -e, -den ve yol tarifi', cat:['Kaptan','tux','Commutes across the Bosphorus daily. Has never bought a ticket.'],
secs:[
{h:'Three endings for place', p:'Where English uses a small word before the noun, Turkish adds an ending after it. Ask yourself: is it <b>at</b> a place, going <b>to</b> it, or coming <b>from</b> it?',
tb:`Question|Ending|ev (house)|okul (school)|park
nerede? at, in, on|-de / -da / -te / -ta|evde|okulda|parkta
nereye? to|-(y)e / -(y)a|eve|okula|parka
nereden? from|-den / -dan / -ten / -tan|evden|okuldan|parktan`,
ex:`Kedi çatıda.|The cat is on the roof.
Kadıköy’e gidiyorum.|I am going to Kadıköy.
Hastaneden geliyorum.|I am coming from the hospital.`,
tip:'Put an apostrophe before endings on names: <b>İstanbul’da</b>, <b>Ayşe’ye</b>.'},
{h:'Giving directions', ex:`Affedersiniz, eczane nerede?|Excuse me, where is the pharmacy?
Düz gidin.|Go straight on.
Sağa dönün.|Turn right.
Soldan ikinci sokak.|The second street on the left.
Köşede, bankanın yanında.|On the corner, next to the bank.
Yürüyerek beş dakika.|Five minutes on foot.`, p:'<b>Sağ</b> is right, <b>sol</b> is left. “To the right” is <b>sağa</b>, “on the right” is <b>sağda</b>.'},
{h:'Inside, under, next to', p:'For exact positions Turkish says “the table’s top”: the first noun takes -(n)ın, the place word takes -(s)ı plus -nda.',
tb:`Place word|Example|Meaning
üst|masanın üstünde|on the table
alt|arabanın altında|under the car
iç|kutunun içinde|inside the box
yan|evin yanında|next to the house
ön|kapının önünde|in front of the door
arka|caminin arkasında|behind the mosque`}],
d:`f|Kedi park___. (The cat is in the park.)|ta||k is hard → t; a → a.
f|Ben okul___ gidiyorum. (I am going to school.)|a||Going to → -a.
c|“I am coming from the house.” Ben … geliyorum.|evden|evden;eve;evde;evdan|From → -den.
c|“to the mosque” (cami)|camiye|camie;camiye;camide;camiya|Vowel + vowel needs y.
c|İstanbul___ yaşıyorum. (I live in Istanbul.)|’da|’da;’de;’ta;’a|Last vowel u → a; l is soft → d.
c|“Turn right.”|Sağa dönün.|Sağda dönün.;Sağa dönün.;Sola dönün.;Sağdan düz.|Turning to the right → sağa.
c|“Where is the pharmacy?”|Eczane nerede?|Eczane nereye?;Eczane nerede?;Eczane nereden?;Nerede gidiyor eczane?|nerede = where at.
c|“under the car”|arabanın altında|arabanın altında;araba altta;arabanın üstünde;altında arabanın|car’s + under-its + at.
f|Kutunun için___ bir kedi var. (There is a cat inside the box.)|de||içi + n + de → içinde.
o|Excuse me, where is the pharmacy?|Affedersiniz eczane nerede / Affedersiniz nerede eczane||Affedersiniz opens any question to a stranger.
o|I am coming from the hospital.|Hastaneden geliyorum / Ben hastaneden geliyorum||hastane + den.
m|Match|sağ=right;sol=left;düz=straight;köşe=corner;yan=side;ön=front`},

{ id:'a1-7', lv:'A1', t:'My cat, your cat', tr:'İyelik ekleri', cat:['Paşa','white','One blue eye, one green eye, zero patience.'],
secs:[
{h:'The owner is in the ending', p:'“My”, “your” and “his” are endings on the thing that is owned. The pronoun (<b>benim</b>, <b>senin</b>…) is optional and adds emphasis.',
tb:`Owner|After a consonant: ev|After a vowel: kedi
benim (my)|evim|kedim
senin (your)|evin|kedin
onun (his, her)|evi|kedisi
bizim (our)|evimiz|kedimiz
sizin (your)|eviniz|kediniz
onların (their)|evleri|kedileri`},
{h:'“I have” = “my … exists”', p:'There is no verb “to have”. Say <b>my cat exists</b>: Kedim var.',
ex:`Bir kedim var.|I have a cat.
Arabam yok.|I don’t have a car.
Çocuğunuz var mı?|Do you have children?
Ayşe’nin iki kardeşi var.|Ayşe has two siblings.`,
tip:'A final <b>k</b> often softens to <b>ğ</b> before a vowel: çocuk → çocu<b>ğ</b>um. Also p → b (kitap → kita<b>b</b>ım) and ç → c (ağaç → ağa<b>c</b>ı).'},
{h:'Ayşe’s cat', p:'The owner takes <b>-(n)ın</b> and the thing owned takes <b>-(s)ı</b>. Both need an ending.',
ex:`Ayşe’nin kedisi|Ayşe’s cat
evin kapısı|the door of the house
doktorun odası|the doctor’s room
Annemin adı Zeynep.|My mother’s name is Zeynep.`}],
d:`f|Benim kedi___ çok tembel. (My cat is very lazy.)|m||After a vowel just -m.
f|Senin ev___ nerede? (Where is your house?)|in||After a consonant: -in.
c|“her cat”|onun kedisi|onun kedi;onun kedisi;onun kedii;onun kedim|After a vowel: -si.
c|“I have a cat.”|Bir kedim var.|Bir kedi varım.;Bir kedim var.;Ben bir kedi var.;Bir kedim.|My-cat exists.
c|“I don’t have a car.”|Arabam yok.|Arabam yok.;Arabam değil.;Araba yokum.;Arabam var değil.|The opposite of var is yok.
c|kitap → “my book”|kitabım|kitapım;kitabım;kitabim;kitapm|p softens to b.
c|çocuk → “your child” (polite)|çocuğunuz|çocukunuz;çocuğunuz;çocuğun;çocukuz|k softens to ğ.
c|“Ayşe’s cat”|Ayşe’nin kedisi|Ayşe kedisi;Ayşe’nin kedi;Ayşe’nin kedisi;Ayşe’in kedisi|Both words carry an ending.
f|Doktor___ odası nerede? (Where is the doctor’s room?)|un||Owner takes -un after o.
o|Do you have children? (polite)|Çocuğunuz var mı / Sizin çocuğunuz var mı||Your-child exists?
o|My mother’s name is Zeynep.|Annemin adı Zeynep / Benim annemin adı Zeynep||anne-m-in ad-ı.
m|Match the family|anne=mother;baba=father;kardeş=sibling;çocuk=child;eş=husband or wife;dede=grandfather`},

{ id:'a1-8', lv:'A1', t:'The, and asking for things', tr:'-i hâli ve rica', cat:['Lokum','calico','Sweet, dusted white, gone in one bite.'],
secs:[
{h:'Is it a specific thing?', p:'Turkish has no word for “the”. When the object of a verb is a <b>specific</b> one, it takes <b>-(y)ı / -(y)i / -(y)u / -(y)ü</b>. When it is any old one, it takes nothing.',
ex:`Kitap okuyorum.|I am reading a book. / I read books.
Kitabı okuyorum.|I am reading the book.
Kediyi görüyorum.|I see the cat.
Ayşe’yi seviyorum.|I love Ayşe.`,
tip:'Names, and words with <b>bu / şu / o</b> or “my / your”, are always specific: <b>Bu kedi<u>yi</u> seviyorum. Kedim<u>i</u> seviyorum.</b>'},
{h:'Me, you, him', tb:`I|me|to me
ben|beni|bana
sen|seni|sana
o|onu|ona
biz|bizi|bize
siz|sizi|size
onlar|onları|onlara`, p:'<b>Bana</b> and <b>sana</b> are irregular, so learn them as they are.',
ex:`Beni duyuyor musunuz?|Can you hear me?
Bana su ver.|Give me water.`},
{h:'Commands and polite requests', p:'The bare verb is a command to a friend: <b>Gel!</b> Add <b>-(y)ın</b> for anyone you call siz: <b>Gelin.</b> Add <b>-me / -ma</b> for “don’t”: <b>Gelme! Gelmeyin.</b> For ordering, <b>… istiyorum</b> and <b>… alabilir miyim?</b> both work, and the second is softer.',
ex:`Bir çay, lütfen.|One tea, please.
Bir kahve istiyorum.|I want a coffee.
Hesabı alabilir miyim?|Can I have the bill?
Oturun, lütfen.|Please sit down.
Korkma!|Don’t be afraid!`}],
d:`c|“I see the cat.”|Kediyi görüyorum.|Kedi görüyorum.;Kediyi görüyorum.;Kediye görüyorum.;Kedide görüyorum.|A specific object takes -yi.
c|“I am drinking tea.” (no tea in particular)|Çay içiyorum.|Çay içiyorum.;Çayı içiyorum.;Çaya içiyorum.;Çayda içiyorum.|Not specific → no ending.
f|Bu kitap → Bu kitab___ okuyorum. (I am reading this book.)|ı||bu makes it specific.
f|Ayşe’___ seviyorum. (I love Ayşe.)|yi||Names are specific; y separates the vowels.
c|“Give me water.” … su ver.|Bana|Beni;Bana;Ben;Benim|to me = bana.
c|“Can you hear me?” … duyuyor musunuz?|Beni|Beni;Bana;Benim;Bende|me (object) = beni.
c|Ask a patient to sit down.|Oturun, lütfen.|Otur!;Oturun, lütfen.;Oturma.;Oturuyor.|-un makes it polite.
c|“Don’t be afraid!” (to a child)|Korkma!|Korkma!;Kork değil!;Korkmayın!;Korkmuyor!|-ma is “don’t”; korkmayın would be the polite form.
c|At a restaurant: “Can I have the bill?”|Hesabı alabilir miyim?|Hesabı alabilir miyim?;Hesap alıyor mu?;Hesabı al!;Hesap var değil mi?|hesap → hesabı.
o|I want a coffee.|Bir kahve istiyorum / Ben bir kahve istiyorum||istemek = to want.
o|One tea, please.|Bir çay lütfen / Lütfen bir çay||The shortest polite order.
m|Match|bana=to me;sana=to you;onu=him / her (object);bize=to us;beni=me (object);size=to you (polite)`}
);
