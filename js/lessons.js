/* Darslar. Misollar mashqlardagi gaplardan farq qiladi.
   i: kirish; s: [hikoya, tarjima]; d: so‘zlar|izoh|misol=tarjima~misol=tarjima
   p, pp, wp: UNITS dagi tartib bilan bir xil; w: qoida|izoh|misollar; e: xato|to‘g‘ri|sabab */
const LESSON={
3:{i:"Bu unitda sport, musiqa va bo‘sh vaqt haqida gapirishni o‘rganasiz: kim yutdi, kim gol urdi, nimaga qiziqasiz.",
s:["Last year Ali *took up* chess and joined a *club*. He was *keen on* the game, so his *coach* asked him to *take part in* a *competition*. In the final his *opponent* was the school *champion*, but Ali didn’t *give up*. He *beat* him, and the whole *team* celebrated.","O‘tgan yili Ali shaxmat bilan shug‘ullana boshladi va to‘garakka a’zo bo‘ldi. U o‘yinga juda qiziqar edi, shuning uchun murabbiyi undan musobaqada qatnashishni so‘radi. Finalda raqibi maktab chempioni edi, lekin Ali taslim bo‘lmadi. U raqibini yutdi va butun jamoa bayram qildi."],
d:`beat / win / score|*Beat* odam yoki jamoadan keyin keladi, *win* esa o‘yin yoki sovrindan keyin. *Score* gol yoki ochko urishni bildiradi.|We *beat* the other school.=Biz boshqa maktabni yutdik.~We *won* the match.=Biz o‘yinda g‘alaba qozondik.~She *scored* the last goal.=Oxirgi golni u urdi.
coach / referee / captain|*Coach* o‘rgatadi, *referee* qoidalarga amal qilinishini kuzatadi, *captain* esa o‘ynab turib jamoani boshqaradi.|The *coach* planned the training.=Murabbiy mashg‘ulotni rejalashtirdi.~The *referee* stopped the game.=Hakam o‘yinni to‘xtatdi.
team / group / club|*Team* birga musobaqalashadi, *group* birga musiqa chaladi yoki shunchaki to‘planadi, *club* esa a’zo bo‘linadigan tashkilot.|He plays for the school *team*.=U maktab jamoasida o‘ynaydi.~I’m a *member* of a photography *club*.=Men fotografiya to‘garagi a’zosiman.
train / organise|*Train* o‘zingiz mashq qilishingiz, *organise* esa tadbirni tashkil qilish.|They *train* twice a week.=Ular haftasiga ikki marta mashq qilishadi.~Who *organised* the concert?=Konsertni kim tashkil qildi?
opponent / member|*Opponent* sizga qarshi o‘ynaydi, *member* esa siz tomonda bo‘ladi.|My *opponent* was very strong.=Raqibim juda kuchli edi.`,
p:`She was hungry, but she *carried on* working.=Qorni och edi, lekin ishlashda davom etdi.
We *eat out* every Friday.=Har juma kafeda ovqatlanamiz.
You should *give up* eating sweets at night.=Kechasi shirinlik yeyishni tashlashingiz kerak.
They were singing, so I *joined in*.=Ular qo‘shiq aytishayotgan edi, men ham qo‘shildim.
Two players were *sent off* in the first half.=Birinchi bo‘limda ikki o‘yinchi maydondan chetlatildi.
My mum *took up* yoga last spring.=Onam o‘tgan bahorda yoga bilan shug‘ullana boshladi.
*Turn* the TV *down*, the baby is asleep.=Televizor ovozini pasaytir, chaqaloq uxlayapti.
I love this song! *Turn* it *up*!=Bu qo‘shiqni juda yaxshi ko‘raman! Ovozini balandlat!`,
pp:`I’ve known Sardor *for a long time*.=Sardorni uzoq vaqtdan beri bilaman.
We sing together just *for fun*.=Biz shunchaki zavq uchun birga kuylaymiz.
There’s a big tree *in the middle of* the garden.=Bog‘ning o‘rtasida katta daraxt bor.
We arrived *in time for* the first song.=Birinchi qo‘shiqqa ulgurib keldik.
Is this film *on DVD*?=Bu film DVD diskda bormi?
There were twenty dancers *on stage*.=Sahnada yigirma nafar raqqos bor edi.`,
wp:`The children got *bored with* the toys.
My cousin is *crazy about* football.
Are you *good at* singing?
I’ve always been *interested in* music.
Dad is *keen on* fishing.
This park is *popular with* families.
I *feel like* dancing!
*Listen to* the rhythm.
Did you *take part in* the show?
She wrote *a book about* chess.
I’m *a fan of* folk music.
Our first *game against* them was hard.`,
w:`-ion|Fe’ldan ot yasaydi: harakat yoki uning natijasi.|collect → collection, act → action
-or / -er / -ian|Shu ish bilan shug‘ullanadigan odam.|act → actor, sing → singer, music → musician
-ful / -ic / -al / -ive|Otdan yoki fe’ldan sifat yasaydi.|play → playful, hero → heroic, music → musical, act → active
in-|Sifatga inkor ma’no beradi.|active → inactive`,
e:`We won their team.|We beat their team.|Odam yoki jamoani *beat* qilamiz, o‘yinni esa *win*.
I am interested by music.|I am interested in music.|*Interested* doim *in* bilan keladi.
She is good in tennis.|She is good at tennis.|Mahorat haqida gapirganda *good at* ishlatiladi.
I listen music every day.|I listen to music every day.|*Listen* dan keyin *to* tushib qolmasligi kerak.`},
6:{i:"Bu unitda o‘qish, imtihon va ko‘nikmalar haqida gapirishni o‘rganasiz: darsni takrorlash, yiqilish, o‘tish va olg‘a siljish.",
s:["Madina wanted to *pass* her maths *exam*, but she couldn’t *concentrate* at home. She went to the library, *wrote down* the rules and learnt them *by heart*. When she didn’t know a word, she *looked* it *up*. She *made progress* every week and finally got the best *mark* in the class.","Madina matematika imtihonidan o‘tmoqchi edi, lekin uyda diqqatini jamlay olmasdi. U kutubxonaga borib, qoidalarni yozib oldi va yoddan o‘rgandi. Bilmagan so‘zini lug‘atdan qidirib topardi. U har hafta olg‘a siljidi va oxiri sinfdagi eng yaxshi bahoni oldi."],
d:`take / pass / fail an exam|*Take an exam* faqat topshirishni bildiradi, natijasi hali noma’lum. O‘tsangiz *pass*, yiqilsangiz *fail* bo‘ladi.|I’m *taking* the exam in June.=Imtihonni iyunda topshiraman.~I hope I’ll *pass*.=O‘taman deb umid qilaman.
degree / mark / qualification|*Mark* bitta ish uchun baho, *degree* universitet diplomi, *qualification* esa malakangizni tasdiqlaydigan har qanday hujjat.|What *mark* did you get?=Qanday baho olding?~He has a *degree* in physics.=Uning fizika bo‘yicha diplomi bor.
expert / experience|*Expert* odam, *experience* esa tajriba.|She is a computer *expert*.=U kompyuter bo‘yicha mutaxassis.~I have no *experience* of teaching.=Menda o‘qitish tajribasi yo‘q.
remind / revise|*Remind* kimgadir eslatish, *revise* imtihondan oldin darsni takrorlash.|*Remind* me to buy a pen.=Ruchka olishni eslatib qo‘y.~I *revised* all weekend.=Dam olish kunlari bo‘yi dars takrorladim.
course / term / subject|*Course* o‘quv kursi, *term* o‘quv yilining bir qismi, *subject* esa fan.|My favourite *subject* is history.=Sevimli fanim tarix.`,
p:`He *crossed out* two names on the list.=U ro‘yxatdagi ikki ismni o‘chirib tashladi.
I *looked up* the date on a website.=Sanani saytdan qidirib topdim.
She *pointed out* a problem in my plan.=U rejamdagi kamchilikni ko‘rsatib berdi.
Please *read out* your answer.=Iltimos, javobingizni ovoz chiqarib o‘qing.
Don’t *rip up* that paper, I need it.=U qog‘ozni yirtib tashlama, menga kerak.
I *rubbed out* the line and drew a new one.=Chiziqni o‘chirib, yangisini chizdim.
*Turn over* the page and read the text.=Varaqni ag‘daring va matnni o‘qing.
I *wrote down* her phone number.=Uning telefon raqamini yozib oldim.`,
pp:`Actors learn their words *by heart*.=Aktyorlar so‘zlarini yoddan o‘rganishadi.
I like sciences, *for instance* biology.=Menga aniq fanlar yoqadi, masalan, biologiya.
*In conclusion*, the course was very useful.=Xulosa qilib aytganda, kurs juda foydali bo‘ldi.
I thought he was a student. *In fact*, he’s a teacher.=Men uni talaba deb o‘ylagandim. Aslida u o‘qituvchi.
Are you *in favour of* school uniforms?=Siz maktab formasi tarafdorimisiz?
*In general*, the students were happy.=Umuman olganda, o‘quvchilar xursand edi.`,
wp:`She’s *capable of* winning a prize.
He’s *talented at* languages.
Never *cheat in* a test.
Don’t *confuse* “expert” *with* “experience”.
Please *continue with* your work.
Can you *cope with* two exams in a day?
Dad *helped* me *with* the project.
What do you *know about* Japan?
I’d like to *learn about* space.
We *succeeded in* finding the answer.
What’s your *opinion of* this course?
I have *a question about* the exam.`,
w:`-ion|Fe’ldan ot yasaydi. Ba’zan o‘zak ham o‘zgaradi: *divide* → *division*.|correct → correction, educate → education
-ise / -ify|Fe’l yasaydi: “shunday qilmoq”.|memory → memorise, simple → simplify
-ence / -ery / -ity|Sifatdan mavhum ot yasaydi.|silent → silence, brave → bravery, simple → simplicity
in-|Sifatga inkor ma’no beradi.|correct → incorrect`,
e:`I passed the exam yesterday, but I don’t know my mark yet.|I took the exam yesterday, but I don’t know my mark yet.|*Pass* imtihondan o‘tishni bildiradi. Topshirish esa *take*.
He succeeded to win.|He succeeded in winning.|*Succeed* dan keyin *in* + fe’lning *-ing* shakli keladi.
I learnt it by the heart.|I learnt it by heart.|Bu birikmada *the* bo‘lmaydi.
She made a big progress.|She made a lot of progress.|*Progress* sanalmaydigan ot, oldiga *a* qo‘yilmaydi.`},
9:{i:"Bu unitda sayohat, transport va yo‘lda uchraydigan vaziyatlar haqida gapirishni o‘rganasiz.",
s:["We *booked* a hotel by the sea and *packed* our bags. We *set off* early because we didn’t want to be *late for* our *flight*. There was a short *delay*, but the plane *took off* at ten. When we *arrived in* Antalya, we *got on* a bus and *reached* the *resort* before lunch.","Dengiz bo‘yidagi mehmonxonani band qildik va yuklarimizni joyladik. Reysga kechikmaslik uchun erta yo‘lga chiqdik. Parvoz biroz kechikdi, lekin samolyot soat o‘nda havoga ko‘tarildi. Antalyaga yetib kelgach, avtobusga chiqdik va tushlikkacha kurortga yetib bordik."],
d:`journey / trip / cruise / flight|*Journey* bir joydan ikkinchi joygacha bo‘lgan yo‘l, *trip* borib qaytiladigan qisqa safar, *cruise* kemada, *flight* esa samolyotda.|The *journey* took six hours.=Yo‘l olti soat davom etdi.~We went on a school *trip*.=Maktab bilan sayohatga bordik.
arrive / reach|*Reach* dan keyin predlog kelmaydi. *Arrive* esa *in* (shahar, davlat) yoki *at* (bino, bekat) bilan keladi.|We *reached* the village at noon.=Qishloqqa tushda yetib bordik.~We *arrived at* the station.=Bekatga yetib keldik.
abroad / foreign|*Abroad* ravish, undan oldin *to* qo‘yilmaydi. *Foreign* sifat, otdan oldin keladi.|She works *abroad*.=U chet elda ishlaydi.~He speaks two *foreign* languages.=U ikkita xorijiy tilda gapiradi.
get on / get in|Ichida tik yurish mumkin bo‘lgan transportga (avtobus, poyezd, samolyot) *get on*, mashina va taksiga *get in*.|*Get in* the taxi!=Taksiga o‘tir!
platform / harbour / resort|*Platform* poyezd uchun, *harbour* kemalar uchun, *resort* esa dam oluvchilar uchun.|The boats are in the *harbour*.=Qayiqlar bandargohda turibdi.`,
p:`She *got into* the car and closed the door.=U mashinaga o‘tirib, eshikni yopdi.
We *got off* the train in Navoi.=Navoiyda poyezddan tushdik.
Show your ticket when you *get on* the bus.=Avtobusga chiqayotganda chiptangizni ko‘rsating.
He *got out of* the taxi near the bank.=U bank yonida taksidan tushdi.
They *went away* for two weeks.=Ular ikki haftaga ketishdi.
I left my bag, so I *went back to* the hotel.=Sumkamni qoldiribman, shuning uchun mehmonxonaga qaytib bordim.
We’ll *set off* after breakfast.=Nonushtadan keyin yo‘lga chiqamiz.
Our plane *takes off* at midnight.=Samolyotimiz yarim tunda havoga ko‘tariladi.`,
pp:`I usually go to school *by bus*.=Maktabga odatda avtobusda boraman.
Everyone *on board* was safe.=Bortdagilarning hammasi omon edi.
It’s ten minutes *on foot*.=Piyoda o‘n daqiqalik yo‘l.
I read three books *on holiday*.=Ta’tilda uchta kitob o‘qidim.
The train left *on schedule*.=Poyezd jadval bo‘yicha jo‘nadi.
They have a small house *on the coast*.=Ularning dengiz bo‘yida kichkina uyi bor.`,
wp:`The station is *close to* my house.
Bukhara is *famous for* its old streets.
We live *far from* the sea.
Don’t be *late for* the train!
This road isn’t *suitable for* bikes.
We *arrived at* the hotel at six.
They *arrived in* Italy yesterday.
I *asked* him *about* his trip.
He *asked for* a map.
*Look at* that ship!
They are *preparing for* a long journey.
The hotel *provided* us *with* towels.
*Wait for* me!`,
w:`-ure / -ion|Fe’ldan ot yasaydi.|depart → departure, direct → direction, attract → attraction
-er / -or|Shu ishni qiladigan odam.|drive → driver, travel → traveller, visit → visitor
-able / -ive|Sifat yasaydi.|comfort → comfortable, attract → attractive
un-|Sifatga inkor ma’no beradi.|comfortable → uncomfortable
o‘zak o‘zgaradi|Bunday juftlarni birga yodlang.|choose → choice, fly → flight`,
e:`We arrived to London.|We arrived in London.|*Arrive to* bo‘lmaydi: shahar uchun *in*, bino uchun *at*.
I want to go to abroad.|I want to go abroad.|*Abroad* oldidan *to* qo‘yilmaydi.
We reached to the hotel.|We reached the hotel.|*Reach* predlogsiz ishlatiladi.
I go to work by foot.|I go to work on foot.|Transport bilan *by*, piyoda yurganda esa *on foot*.`},
12:{i:"Bu unitda do‘stlar, qarindoshlar va insonlar o‘rtasidagi munosabat haqida gapirishni o‘rganasiz.",
s:["Laylo and Nigora *grew up* in the same *neighbourhood* and had a lot *in common*. They *got on* well until Nigora forgot Laylo’s birthday. Laylo felt *let down* and they *fell out*. A week later Nigora *apologised for* her mistake. Laylo is *patient* and *kind*, so she *forgave* her.","Laylo va Nigora bir mahallada ulg‘aygan va ularning umumiy jihatlari ko‘p edi. Nigora Layloning tug‘ilgan kunini unutib qo‘yguncha ular yaxshi chiqishar edi. Layloning ko‘ngli qoldi va ular urishib qolishdi. Bir haftadan keyin Nigora xatosi uchun uzr so‘radi. Laylo sabrli va mehribon, shuning uchun uni kechirdi."],
d:`stranger / guest|*Stranger* siz tanimaydigan odam, *guest* esa mehmon.|A *stranger* asked me the way.=Notanish odam mendan yo‘l so‘radi.~Our *guests* stayed for dinner.=Mehmonlarimiz kechki ovqatga qolishdi.
single / divorced / married|*Single* turmush qurmagan, *married* oilali, *divorced* esa ajrashgan.|My cousin is still *single*.=Amakivachcham hali turmush qurmagan.
recognise / introduce|*Recognise* ko‘rib tanib olish, *introduce* odamlarni bir-biriga tanishtirish.|I *recognised* his voice.=Uning ovozini tanidim.~She *introduced* me to her parents.=U meni ota-onasi bilan tanishtirdi.
generous / grateful|*Generous* saxiy, ya’ni beradigan odam. *Grateful* minnatdor, ya’ni olgan odam.|It was *generous* of you to help.=Yordam berganingiz saxiylik bo‘ldi.~We are *grateful* for your help.=Yordamingiz uchun minnatdormiz.
relation / relationship|*Relation* (yoki *relative*) qarindosh, *relationship* esa munosabat.|She’s a distant *relation* of mine.=U uzoq qarindoshim.`,
p:`He was *brought up* in a small town.=U kichik shaharchada voyaga yetgan.
They *fell out* over a silly joke.=Ular arzimas hazil tufayli urishib qolishdi.
I *get on with* all my cousins.=Barcha amakivachchalarim bilan yaxshi chiqishaman.
Is Aziza *going out with* Bobur?=Aziza Bobur bilan uchrashib yuribdimi?
Children *grow up* so fast!=Bolalar juda tez ulg‘ayadi!
I trusted him, but he *let* me *down*.=Unga ishongandim, lekin u umidimni puchga chiqardi.
Who *looks after* your grandparents?=Bobo-buvingizga kim qaraydi?
The couple *split up* last year.=Juftlik o‘tgan yili ajralishdi.`,
pp:`I don’t like eating *by myself*.=Yolg‘iz ovqatlanishni yoqtirmayman.
We have one thing *in common*: we love music.=Bir umumiy jihatimiz bor: musiqani yaxshi ko‘ramiz.
Are you *in contact with* your cousins?=Amakivachchalaringiz bilan aloqada turasizmi?
They are *in love* and want to get married.=Ular sevishadi va turmush qurishmoqchi.
He stepped on my foot *on purpose*!=U ataylab oyog‘imni bosdi!
She lives *on her own* in a flat.=U kvartirada yolg‘iz yashaydi.`,
wp:`Grandad is *fond of* children.
Don’t be *jealous of* your sister.
She’s always *kind to* animals.
He’s *married to* my cousin.
I’m *proud of* my family.
I *admire* you *for* your courage.
She *apologised for* the noise.
We never *argue about* money.
Do you *care about* your friends?
They *chatted about* school.
We had *an argument about* a book.
My *relationship with* her is close.`,
w:`-ity / -ty|Mavhum ot yasaydi.|able → ability, honest → honesty, person → personality
-ness / -ence|Mavhum ot yasaydi.|forgive → forgiveness, confident → confidence
-ful / -less|Qarama-qarshi sifatlar: *-ful* “bor”, *-less* “yo‘q”.|careful ≠ careless
un- / dis-|Inkor old qo‘shimchalari.|able → unable, honest → dishonest`,
e:`She is married with a doctor.|She is married to a doctor.|O‘zbekchada “bilan” desak ham, inglizchada *to* bo‘ladi.
I am proud with my son.|I am proud of my son.|*Proud* doim *of* bilan keladi.
He is a very confidence boy.|He is a very confident boy.|Otdan oldin sifat kerak: *confident*. *Confidence* esa ot.
We have a lot of common.|We have a lot in common.|Birikma butun holda yodlanadi: *have … in common*.`},
15:{i:"Bu unitda do‘kon, narx, pul va xarid haqida gapirishni o‘rganasiz.",
s:["Kamron wanted a new phone, but he couldn’t *afford* it. He *saved up* for six months and didn’t *waste* any money. Then he saw an *advertisement for* a *sale*. The phone was half price, a real *bargain*! He *paid for* it *in cash* and kept the *receipt*.","Kamron yangi telefon olmoqchi edi, lekin qurbi yetmasdi. U olti oy pul yig‘di va hech narsaga pulini isrof qilmadi. Keyin chegirmali savdo haqidagi reklamani ko‘rib qoldi. Telefon yarim narxda, juda arzon edi! U naqd pul to‘ladi va chekni saqlab qo‘ydi."],
d:`borrow / lend / owe|*Borrow* qarzga olish, *lend* qarzga berish, *owe* esa qarzdor bo‘lib turish.|Can I *borrow* your pen?=Ruchkangni berib tura olasanmi?~I *lent* him my bike.=Unga velosipedimni berib turdim.
own / owe|Bir harf farq qiladi, ma’no esa boshqa: *own* egalik qilish, *owe* qarzdor bo‘lish.|They *own* two shops.=Ularning ikkita do‘koni bor.~I *owe* her ten dollars.=Undan o‘n dollar qarzman.
sale / bargain|*Sale* do‘kondagi chegirmalar davri, *bargain* esa arzonga tushgan aniq bir xarid.|There’s a *sale* at the shoe shop.=Poyabzal do‘konida chegirma bor.~This coat was a *bargain*.=Bu palto arzonga tushdi.
cost / pay / spend|Narsa *costs*, odam esa *pays* yoki *spends*.|It *cost* me a lot.=Bu menga qimmatga tushdi.~I *spent* all my money.=Hamma pulimni sarfladim.
fee / profit / debt / change|*Fee* xizmat haqi, *profit* foyda, *debt* qarz, *change* qaytim.|Here’s your *change*.=Mana qaytimingiz.`,
p:`*Add up* these numbers, please.=Iltimos, bu sonlarni qo‘shib hisoblang.
She *came back from* the shops at five.=U do‘kondan soat beshda qaytib keldi.
They’re *giving away* free pens at the door.=Eshik oldida tekinga ruchka tarqatishyapti.
We’d better *hurry up*!=Shoshilganimiz ma’qul!
He never *paid back* the money.=U pulni hech qachon qaytarmadi.
We’re *saving up for* a car.=Biz mashina uchun pul yig‘yapmiz.
I *took back* the broken lamp.=Buzuq chiroqni do‘konga qaytarib olib bordim.
*Take* that picture *down* from the wall.=Anavi rasmni devordan olib tushir.`,
pp:`She paid *by credit card*.=U karta bilan to‘ladi.
Is this house *for rent*?=Bu uy ijaraga beriladimi?
These paintings aren’t *for sale*.=Bu rasmlar sotilmaydi.
The taxi driver wants it *in cash*.=Taksi haydovchisi naqd pul so‘rayapti.
After the holiday we were *in debt*.=Ta’tildan keyin qarzga botib qoldik.
The camera is old and *in bad condition*.=Kamera eski va yomon holatda.`,
wp:`You’re *wrong about* the price.
There’s something *wrong with* this lamp.
That wallet *belongs to* me.
I *borrowed* a book *from* Lola.
We *buy* bread *from* the baker.
*Choose between* tea and coffee.
Don’t *compare* yourself *to* others.
We *decided on* the green sofa.
I *lent* my umbrella *to* him.
I’ll *pay for* lunch.
Don’t *spend* too much *on* games.
I saw *an advert for* a sports shop.`,
w:`-ion / -ison|Fe’ldan ot yasaydi. O‘zakdagi o‘zgarishga e’tibor bering.|add → addition, decide → decision, compare → comparison
-able|“Qilsa bo‘ladigan” ma’nosidagi sifat.|afford → affordable, value → valuable
-ful / -less|“Bor” va “yo‘q”.|useful ≠ useless
un- / in-|Inkor old qo‘shimchalari.|true → untrue, expensive → inexpensive`,
e:`Can you borrow me some money?|Can you lend me some money?|Beradigan odam *lend* qiladi, oladigan odam *borrow*.
I paid the tickets.|I paid for the tickets.|Sotib olingan narsadan oldin *for* kerak. *Pay the bill* bundan mustasno.
I spent money for clothes.|I spent money on clothes.|*Spend … on* birikmasini yodlang.
This bag belongs me.|This bag belongs to me.|*Belong* dan keyin *to* tushib qolmasligi kerak.`},
18:{i:"Bu unitda fan, texnika va kashfiyotlar haqida gapirishni o‘rganasiz.",
s:["A young *scientist* was doing an *experiment* in her *laboratory* when the *equipment* suddenly *broke down*. She tried to *find out* the *reason for* the problem and, *by chance*, *came across* a new material. *In the end* this *discovery* *resulted in* a cheaper kind of *plastic*.","Yosh olima laboratoriyada tajriba o‘tkazayotgan edi, birdan jihoz buzilib qoldi. U muammoning sababini aniqlamoqchi bo‘ldi va tasodifan yangi materialga duch keldi. Oxir-oqibat bu kashfiyot arzonroq plastmassa yaratilishiga olib keldi."],
d:`invent / discover|*Invent* ilgari bo‘lmagan narsani yaratish. *Discover* mavjud, lekin noma’lum narsani topish.|Bell *invented* the telephone.=Bell telefonni ixtiro qilgan.~They *discovered* an island.=Ular orol kashf qilishdi.
hardware / software|*Hardware* qo‘l bilan ushlasa bo‘ladigan qismlar, *software* esa dasturlar.|A keyboard is *hardware*.=Klaviatura qurilma hisoblanadi.
artificial / automatic|*Artificial* tabiiy emas, sun’iy. *Automatic* o‘zi ishlaydigan.|This is *artificial* light.=Bu sun’iy yorug‘lik.~We have an *automatic* washing machine.=Bizda avtomat kir yuvish mashinasi bor.
experiment / research|*Experiment* bitta tajriba, sanaladi. *Research* tadqiqot, sanalmaydi.|They did three *experiments*.=Ular uchta tajriba o‘tkazishdi.~She’s doing *research* on sleep.=U uyqu bo‘yicha tadqiqot olib boryapti.
exact / estimate|*Exact* aniq qiymat, *estimate* esa taxminiy hisoblash.|What’s the *exact* time?=Aniq vaqt necha bo‘ldi?`,
p:`The lift *broke down* again.=Lift yana buzilib qoldi.
I *came across* an interesting website.=Qiziqarli saytga duch kelib qoldim.
We *found out* who made the machine.=Mashinani kim yasaganini bilib oldik.
He *made up* a story about aliens.=U o‘zga sayyoraliklar haqida hikoya to‘qidi.
*Pull off* the old label.=Eski yorliqni tortib uzib oling.
Never *throw away* batteries with paper.=Batareyalarni hech qachon qog‘oz bilan birga tashlamang.
*Turn off* your phone during the film.=Film paytida telefoningizni o‘chiring.
Press here to *turn* it *on*.=Yoqish uchun shu yerni bosing.`,
pp:`*At last* I understand how it works!=Nihoyat uning qanday ishlashini tushundim!
Many things were invented *by chance*.=Ko‘p narsalar tasodifan ixtiro qilingan.
*In my opinion*, this gadget is useless.=Mening fikrimcha, bu moslama foydasiz.
It was difficult, but *in the end* we did it.=Qiyin edi, lekin oxir-oqibat uddaladik.
*In the future* cars may fly.=Kelajakda mashinalar uchishi mumkin.
The coffee machine is *out of order*.=Kofe apparati ishlamayapti.`,
wp:`Tablets are *different from* laptops.
This shelf is *full of* tools.
She *began* her talk *with* a question.
*Connect* the screen *to* the computer.
*Disconnect* the lamp *from* the battery.
He *filled* the glass *with* juice.
The error *resulted in* a crash.
There’s *a difference between* the two models.
I have *an idea about* the design.
*A number of* tests were done.
Nobody knows *the reason for* the noise.
It’s *a type of* robot.`,
w:`-ment / -ation|Fe’ldan ot yasaydi.|measure → measurement, examine → examination
-ist / -ian / -er|Shu soha odami.|science → scientist, history → historian, examine → examiner
-ing|Narsani ta’riflaydigan sifat.|fascinate → fascinating, boil → boiling
o‘zak o‘zgaradi|Yodlab oling.|long → length, conclude → conclusion`,
e:`Columbus invented America.|Columbus discovered America.|Amerika avval ham bor edi, shuning uchun *discover*.
They did many researches.|They did a lot of research.|*Research* ko‘plikda ishlatilmaydi.
At the end, we bought the cheap one.|In the end, we bought the cheap one.|“Oxir-oqibat” *in the end* bo‘ladi. *At the end of* esa “…ning oxirida”.
A number of student is here.|A number of students are here.|*A number of* dan keyin ot ham, fe’l ham ko‘plikda bo‘ladi.`},
21:{i:"Bu unitda xat, telefon, internet va ommaviy axborot vositalari orqali muloqot qilishni o‘rganasiz.",
s:["Diyora wanted a job at a radio station. She *logged on*, found the *website* and *filled in* a form *on the internet*. The next day someone *rang* her, but they were *cut off*. She *called back* at once and *talked about* her experience. Now you can hear her *on the radio* every morning.","Diyora radiostansiyada ishlamoqchi edi. U tizimga kirib, saytni topdi va internetda anketani to‘ldirdi. Ertasi kuni unga kimdir qo‘ng‘iroq qildi, lekin aloqa uzilib qoldi. U darhol qayta qo‘ng‘iroq qildi va tajribasi haqida gapirib berdi. Endi uni har kuni ertalab radioda eshitishingiz mumkin."],
d:`formal / informal|*Formal* til rasmiy xatlar uchun, *informal* esa do‘stlar uchun.|“Dear Sir” is *formal*.=“Dear Sir” rasmiy murojaat.~“Hi, Ali!” is *informal*.=“Hi, Ali!” norasmiy murojaat.
whisper / interrupt / swear|*Whisper* pichirlash, *interrupt* birovning gapini bo‘lish, *swear* so‘kinish.|They *whispered* in the library.=Ular kutubxonada pichirlab gaplashishdi.
publish / broadcast|Kitob va gazeta *published*, radio va teledastur esa *broadcast* bo‘ladi.|The match was *broadcast* live.=O‘yin jonli efirda ko‘rsatildi.~The magazine is *published* monthly.=Jurnal har oy nashr etiladi.
accent / pronounce|*Accent* odamning umumiy talaffuz ohangi, *pronounce* esa so‘zni talaffuz qilish.|She has a French *accent*.=Uning talaffuzida fransuz aksenti bor.
channel / signal / link|*Channel* telekanal, *signal* aloqa signali, *link* saytdagi havola.|I sent you a *link*.=Senga havola yubordim.`,
p:`She isn’t here. Please *call back* after six.=U hozir yo‘q. Soat oltidan keyin qayta qo‘ng‘iroq qiling.
The magazine *comes out* every month.=Jurnal har oy chiqadi.
We got *cut off* in the middle of the call.=Suhbat o‘rtasida aloqa uzilib qoldi.
I *filled in* the wrong date.=Men noto‘g‘ri sanani yozib qo‘yibman.
He *hung up* without saying goodbye.=U xayrlashmasdan go‘shakni qo‘ydi.
Don’t forget to *log off*.=Tizimdan chiqishni unutmang.
I can’t *log on*. My password is wrong.=Tizimga kira olmayapman. Parolim noto‘g‘ri.
I’ll *print out* the map.=Xaritani printerdan chiqaraman.`,
pp:`They told us the news *by letter*.=Ular yangilikni bizga xat orqali yetkazishdi.
I bought these shoes *on the internet*.=Bu poyabzalni internetda sotib oldim.
Our school was *on the news* last night!=Kecha maktabimiz yangiliklarda chiqdi!
She’s been *on the phone* for an hour.=U bir soatdan beri telefonda gaplashyapti.
There’s a good programme *on the radio*.=Radioda yaxshi dastur bor.
Is there a match *on TV*?=Televizorda o‘yin bormi?`,
wp:`Please *comment on* my photo.
We *communicate with* them online.
He *glanced at* the screen.
I *received* a parcel *from* Japan.
Did she *reply to* you?
*Send* the file *to* me.
Let’s *talk about* the film.
*Tell* us *about* your day.
*Translate* the text *into* English.
He *wrote to* me *about* his trip.
It’s *a letter about* the meeting.
I need *information about* trains.`,
w:`-ion / -ation|Fe’ldan ot yasaydi.|connect → connection, communicate → communication, inform → information
-ive / -able|Sifat yasaydi.|inform → informative, predict → predictable
un- / dis-|Inkor yoki teskari harakat.|predictable → unpredictable, connect → disconnect
-ly|Sifatdan ravish yasaydi.|secret → secretly, certain → certainly
o‘zak o‘zgaradi|Yodlab oling.|speak → speech`,
e:`I need some informations.|I need some information.|*Information* sanalmaydi va ko‘plik shakli yo‘q.
She replied me.|She replied to me.|*Reply* dan keyin *to* kerak.
I saw it in TV.|I saw it on TV.|Efir va tarmoq uchun *on*: *on TV, on the radio, on the internet*.
Translate this to Uzbek language.|Translate this into Uzbek.|*Translate into* + til nomi. *Language* so‘zi shart emas.`}
};
Object.assign(LESSON,{
24:{i:"Bu unitda jamiyat, qonun va kundalik hayot haqida gapirishni o‘rganasiz.",
s:["One night somebody *broke into* a shop in our *community* and *stole* some money. Most *residents* were asleep, but Mr Olimov *woke up* and called the police. They *arrested* a man *in his twenties*. At first he said nothing, but in *court* he *admitted* that he was *guilty of* the crime.","Bir kuni kechasi mahallamizdagi do‘konga kimdir bostirib kirib, pul o‘g‘irladi. Aholining ko‘pi uxlayotgan edi, lekin janob Olimov uyg‘onib, politsiyaga qo‘ng‘iroq qildi. Politsiya yigirma yoshlardagi bir erkakni hibsga oldi. Avvaliga u hech narsa demadi, lekin sudda jinoyatda aybdorligini tan oldi."],
d:`steal / rob|*Steal* dan keyin o‘g‘irlangan narsa, *rob* dan keyin esa jabrlangan odam yoki joy keladi.|They *stole* a car.=Ular mashina o‘g‘irlashdi.~They *robbed* a shop.=Ular do‘konni talashdi.
habit / tradition / routine|*Habit* bir odamning odati, *tradition* xalq yoki oila an’anasi, *routine* kundalik tartib.|Drinking tea late is my bad *habit*.=Kechqurun choy ichish mening yomon odatim.~Navruz is an old *tradition*.=Navro‘z qadimiy an’ana.
prison / court|*Court* da hukm chiqariladi, *prison* da jazo o‘taladi.|He told the *court* the truth.=U sudda haqiqatni aytdi.
population / community / society|*Population* aholi soni, *community* bir joyda yashaydigan odamlar, *society* esa butun jamiyat.|The *population* is growing.=Aholi soni ortib bormoqda.
familiar / typical|*Familiar* sizga tanish, *typical* esa kimgadir yoki nimagadir xos.|It was a *typical* winter day.=Odatdagi qish kuni edi.`,
p:`Someone *broke into* the school at night.=Kechasi kimdir maktabga bostirib kirdi.
Go on, I’ll *catch up with* you.=Boraver, senga yetib olaman.
You won’t *get away with* this!=Bu ishing jazosiz qolmaydi!
We *get up* late on Sundays.=Yakshanba kunlari kech turamiz.
A young family *moved in* yesterday.=Kecha yosh oila ko‘chib keldi.
*Put away* your books before dinner.=Kechki ovqatdan oldin kitoblaringni yig‘ishtirib qo‘y.
The noise made me *wake up*.=Shovqindan uyg‘onib ketdim.
It’s your turn to *wash up*.=Idish yuvish navbati senga keldi.`,
pp:`Stealing is *against the law*.=O‘g‘irlik qonunga zid.
He left home *at the age of* eighteen.=U o‘n sakkiz yoshida uydan ketgan.
They never argue *in public*.=Ular hech qachon omma oldida tortishmaydi.
*In response to* your letter, we are sending a form.=Xatingizga javoban anketa yuboryapmiz.
We’re still *in touch with* our old neighbours.=Eski qo‘shnilarimiz bilan hali ham bog‘lanib turamiz.
She became famous *in her teens*.=U o‘smirlik chog‘ida mashhur bo‘lgan.`,
wp:`People are *angry about* the prices.
He was *guilty of* stealing.
They *accused* her *of* cheating.
They *blamed* me *for* the noise.
She *blamed* the delay *on* the traffic.
He was *criticised for* his words.
I *forgot about* the meeting.
I *forgave* him *for* lying.
We *invited* them *to* dinner.
She was *punished for* being late.
*Share* the cake *with* your brother.
*Smile at* the camera!`,
w:`-ment / -ion|Fe’ldan ot yasaydi.|agree → agreement, elect → election
-ity|Sifatdan mavhum ot yasaydi.|equal → equality, national → nationality
-ous / -ful / -able|Sifat yasaydi.|courage → courageous, peace → peaceful, believe → believable
dis- / un-|*Dis-* fe’l oldiga, *un-* esa ko‘pincha sifat oldiga qo‘yiladi.|agree → disagree, equal → unequal
inter-|“Orasida, xalqaro” ma’nosini beradi.|national → international`,
e:`They robbed my phone.|They stole my phone.|Narsa *steal* qilinadi, odam yoki joy esa *rob*.
I am agree with you.|I agree with you.|*Agree* fe’l, oldiga *am* qo‘yilmaydi.
He was accused for the crime.|He was accused of the crime.|*Accuse* bilan *of*, *blame* bilan esa *for* keladi.
The police is coming.|The police are coming.|*Police* inglizchada ko‘plikdagi ot, fe’l ham ko‘plikda bo‘ladi.`},
27:{i:"Bu unitda ish topish, maosh va kasbiy hayot haqida gapirishni o‘rganasiz.",
s:["Jamshid had a big *ambition*: he wanted to *set up* his own *company*. First he *applied for* a job in a bank and *impressed* the *manager* at the *interview*. He *earned* a good *salary* and learnt a lot from his *colleagues*. Five years later he *took over* a small café. Today he is *responsible for* a *staff* of thirty.","Jamshidning katta orzusi bor edi: u o‘z kompaniyasini ochmoqchi edi. Avval bankka ishga ariza topshirdi va suhbatda menejerda yaxshi taassurot qoldirdi. U yaxshi maosh oldi va hamkasblaridan ko‘p narsa o‘rgandi. Besh yildan keyin kichik bir kafe boshqaruvini qo‘lga oldi. Bugun u o‘ttiz nafar xodimga javobgar."],
d:`salary / income / pension / tax|*Salary* oylik maosh, *income* barcha daromad, *pension* nafaqa, *tax* esa davlatga to‘lanadigan soliq.|Her *salary* went up.=Uning maoshi oshdi.~His *income* comes from two jobs.=Uning daromadi ikkita ishdan keladi.
career / profession / job|*Job* aniq ish joyi, *profession* o‘qib egallanadigan kasb, *career* esa butun ish hayotingiz.|Teaching is a noble *profession*.=O‘qituvchilik sharafli kasb.
employer / employee|*Employer* ishga oladi, *employee* ishlaydi.|The *employer* pays the *employees*.=Ish beruvchi xodimlarga maosh to‘laydi.
staff / colleague / boss|*Staff* barcha xodimlar birgalikda, *colleague* bitta hamkasb, *boss* esa boshliq.|The *staff* are friendly.=Xodimlar samimiy.~I had lunch with a *colleague*.=Hamkasbim bilan tushlik qildim.
earn / deserve|*Earn* pul ishlab topish, *deserve* biror narsaga loyiq bo‘lish.|You *deserve* a prize.=Sen sovringa loyiqsan.`,
p:`They *called off* the meeting.=Ular yig‘ilishni bekor qilishdi.
She *gave back* the keys on her last day.=Oxirgi ish kuni u kalitlarni qaytarib berdi.
The interview *went on* for an hour.=Suhbat bir soat davom etdi.
Don’t *put off* your work until tomorrow.=Ishingni ertaga qoldirma.
Two friends *set up* this company.=Bu kompaniyani ikki do‘st tashkil etgan.
We *stayed up* to finish the report.=Hisobotni tugatish uchun uxlamay o‘tirdik.
The waiter *took away* our plates.=Ofitsiant likopchalarimizni olib ketdi.
Her son will *take over* the business.=Biznesni o‘g‘li boshqara boshlaydi.`,
pp:`The boss is out *at the moment*.=Boshliq ayni paytda yo‘q.
She’s *in charge of* ten people.=U o‘n kishiga rahbar.
He often travels *on business*.=U tez-tez xizmat safariga chiqadi.
The teachers went *on strike*.=O‘qituvchilar ish tashlashdi.
My colleague is never *on time*.=Hamkasbim hech qachon o‘z vaqtida kelmaydi.
A doctor is always *on duty* here.=Bu yerda doim navbatchi shifokor bor.
I’m *off duty* after eight.=Soat sakkizdan keyin navbatda emasman.`,
wp:`Be *careful with* your money.
The job was *difficult for* him.
I’m *fed up with* this work.
We’re *ready for* the meeting.
She’s *responsible for* the shop.
He *applied for* a new job.
It *depends on* your experience.
They *informed* us *about* the strike.
He *referred to* his notes.
She *works as* a manager.
I *work for* my uncle.
It’s *a kind of* contract.`,
w:`-er / -ee|*-er* ishni bajaruvchi, *-ee* esa ish unga qaratilgan odam.|employer ≠ employee
-ment / -ance|Fe’ldan ot yasaydi.|employ → employment, retire → retirement, assist → assistance
-ful / -ous / -y|Sifat yasaydi.|success → successful, fame → famous, boss → bossy
un-|Inkor ma’no beradi.|employed → unemployed, official → unofficial
o‘zak o‘zgaradi|Yodlab oling.|succeed → success, safe → safety`,
e:`I work like a teacher.|I work as a teacher.|Haqiqiy kasb uchun *as*. *Like* “xuddi …dek” degani.
It depends from the weather.|It depends on the weather.|*Depend* doim *on* bilan keladi.
She is responsible of the money.|She is responsible for the money.|*Responsible for* birikmasini yodlang.
He was very success.|He was very successful.|*Be* dan keyin sifat kerak: *successful*.`},
30:{i:"Bu unitda ovqat, salomatlik va jismoniy faollik haqida gapirishni o‘rganasiz.",
s:["Rustam had *flu* and felt terrible. The doctor gave him some *pills* and told him to *lie down* and drink water. It took him ten days to *get over* it. After that he decided to live a *healthy* life. He *cut down on* *salty* food, started to *exercise* and soon was *in shape* again.","Rustam gripp bo‘lib, o‘zini juda yomon his qildi. Shifokor unga tabletka berib, yotib dam olish va suv ichishni buyurdi. Tuzalishi uchun o‘n kun ketdi. Shundan keyin u sog‘lom yashashga qaror qildi. Sho‘r ovqatni kamaytirdi, mashq qila boshladi va tez orada yana yaxshi formaga kirdi."],
d:`cure / treatment / recover|*Treatment* davolash jarayoni, *cure* to‘liq tuzatadigan davo, *recover* esa bemorning sog‘ayishi.|The *treatment* lasted a month.=Davolash bir oy davom etdi.~He *recovered* quickly.=U tez sog‘aydi.
injury / infection|*Injury* baxtsiz hodisa yoki sportdan olingan jarohat, *infection* mikrob keltirgan kasallik.|She has an ear *infection*.=Uning qulog‘ida infeksiya bor.
sour / salty / spicy|*Sour* nordon, *salty* sho‘r, *spicy* achchiq.|Yoghurt can be *sour*.=Yogurt nordon bo‘lishi mumkin.
chop / slice / stir|*Chop* mayda to‘g‘rash, *slice* yupqa tilimlash, *stir* qoshiqda aralashtirish.|*Slice* the bread.=Nonni tilimlab kesing.
affect / contain|*Affect* ta’sir qilish, *contain* tarkibida bo‘lish.|Stress *affects* your sleep.=Asabiylik uyquga ta’sir qiladi.`,
p:`You should *cut down on* coffee.=Kofeni kamaytirishingiz kerak.
She *fell down* on the ice.=U muzda yiqilib tushdi.
Have you *got over* the flu?=Grippdan tuzalib ketdingizmi?
The meat has *gone off*.=Go‘sht buzilib qolibdi.
I’m going to *lie down* for an hour.=Bir soat yotib dam olaman.
He has *put on* weight.=U vazn olibdi.
Come in and *sit down*.=Kiring, o‘tiring.
*Stand up* and breathe slowly.=O‘rningizdan turing va sekin nafas oling.`,
pp:`Don’t drink coffee *at night*.=Kechasi kofe ichmang.
People who don’t exercise are *at risk*.=Mashq qilmaydigan odamlar xavf ostida.
*In addition to* vitamins, you need sleep.=Vitaminlardan tashqari sizga uyqu ham kerak.
*In comparison with* chips, fruit is healthy.=Chipsga nisbatan meva foydali.
Swimming keeps her *in shape*.=Suzish uni yaxshi formada saqlaydi.
My uncle is *on a diet*.=Amakim parhezda.`,
wp:`He’s *addicted to* coffee.
Is she *allergic to* nuts?
His hands were *covered in* flour.
I’m *pleased with* the results.
*Combine* the eggs *with* sugar.
He *complained about* the soup.
Many people *died of* the infection.
Vitamins help us *fight against* flu.
He’s *recovering from* an injury.
The kitchen *smells of* onions.
There’s no *cure for* the flu.
This is *a recipe for* pancakes.`,
w:`-er / -ery|Diqqat: *cook* oshpaz, *cooker* esa plita! *-ery* joy yoki mashg‘ulotni bildiradi.|bake → baker, bakery; cook → cookery
-ful / -less|“Bor” va “yo‘q”.|painful ≠ painless
-ible / -itive|*Sensible* mulohazali, *sensitive* ta’sirchan. Ular ko‘p adashtiriladi.|sense → sensible, sensitive
-tion|Fe’ldan ot yasaydi.|reduce → reduction, intend → intention`,
e:`My mother is a good cooker.|My mother is a good cook.|*Cooker* odam emas, plita.
He is allergic from milk.|He is allergic to milk.|*Allergic to* va *addicted to* bir xil predlog oladi.
I do a diet.|I am on a diet.|Birikma: *be on a diet* yoki *go on a diet*.
The soup smells from garlic.|The soup smells of garlic.|Hid haqida gapirganda *smell of*.`},
33:{i:"Bu unitda kiyim, material, san’at va narsa yasash haqida gapirishni o‘rganasiz.",
s:["Sevara loves *design*. She found some old *silk* with a beautiful *pattern* and decided to *create* a dress. It was too *tight* at first, so she *cut off* the *sleeves* and *tried* it *on* again. Now it *suited* her perfectly. She *put* it *on* for the school *exhibition* and stood *in front of* everyone with a smile.","Sevara dizaynni yaxshi ko‘radi. U chiroyli naqshli eski ipak mato topib, undan ko‘ylak tikishga qaror qildi. Avvaliga ko‘ylak tor keldi, shuning uchun u yenglarini kesib tashlab, yana kiyib ko‘rdi. Endi u juda yarashdi. Sevara uni maktab ko‘rgazmasiga kiydi va hammaning oldida jilmayib turdi."],
d:`suit / match / fit|*Suit* odamga yarashish, *match* ikki narsaning bir-biriga mosligi. O‘lchami mos kelsa, *fit* deyiladi.|Green *suits* you.=Senga yashil rang yarashadi.~The curtains *match* the sofa.=Pardalar divanga mos.
put on / have on / try on|*Put on* kiyish harakati, *have on* egnida bo‘lish, *try on* esa kiyib ko‘rish.|He *has* a blue shirt *on*.=Uning egnida ko‘k ko‘ylak bor.
tight / loose|*Tight* tor, *loose* keng.|I prefer *loose* trousers.=Keng shim menga ko‘proq yoqadi.
smooth / rough|*Smooth* silliq, *rough* g‘adir-budur.|The stone feels *rough*.=Tosh g‘adir-budur ekan.
fix / maintain / tear|*Fix* buzilgan narsani tuzatish, *maintain* buzilmasligi uchun qarab turish, *tear* yirtish.|They *maintain* the old bridge.=Ular eski ko‘prikni soz holatda saqlashadi.`,
p:`She *cut off* the bottom of her jeans.=U jinsisining pastini kesib tashladi.
*Do up* your buttons.=Tugmalaringni qadab ol.
*Fill up* the bottle, please.=Iltimos, idishni to‘ldiring.
What did she *have on* yesterday?=Kecha uning egnida nima bor edi?
You *left out* the most important part.=Eng muhim qismini tushirib qoldiribsiz.
*Put on* your gloves.=Qo‘lqopingni kiy.
I *took off* my wet socks.=Ho‘l paypog‘imni yechdim.
*Try on* both sizes.=Ikkala o‘lchamni ham kiyib ko‘ring.`,
pp:`There’s a pocket *at the back of* the bag.=Sumkaning orqa qismida cho‘ntak bor.
Sign your name *at the end of* the letter.=Xatning oxiriga imzo qo‘ying.
Striped shirts are *in style* now.=Hozir yo‘l-yo‘l ko‘ylaklar urfda.
We met *in front of* the gallery.=Galereya oldida uchrashdik.
Put the chair *in the corner*.=Stulni burchakka qo‘ying.
My uncle’s suit is *out of fashion*.=Amakimning kostyumi urfdan qolgan.`,
wp:`I was *amazed by* the painting.
He was *disappointed with* his work.
I’m not *familiar with* this style.
Many artists were *involved in* it.
This pattern is *similar to* that one.
They *changed* the shed *into* a studio.
She *described* the dress *as* perfect.
*Explain* your idea *to* us.
You *remind* me *of* my aunt.
*Remove* the paint *from* your hands.
Nature has *an influence on* artists.
That’s *a picture of* my town.`,
w:`-ist / -er|Shu ish bilan shug‘ullanadigan odam.|art → artist, compose → composer
-ion / -ation|Fe’ldan ot yasaydi.|exhibit → exhibition, prepare → preparation, imagine → imagination
-dom / -ence|Sifatdan mavhum ot yasaydi.|free → freedom, intelligent → intelligence
-able|“Qilsa bo‘ladigan” ma’nosi. *Un-* qo‘shilsa, teskarisi.|break → breakable → unbreakable
im-|*P* va *m* harfidan oldin *in-* o‘rniga *im-* keladi.|perfect → imperfect`,
e:`Explain me this word.|Explain this word to me.|*Explain* dan keyin avval narsa, keyin *to* + odam keladi.
This dress suits to you.|This dress suits you.|*Suit* predlogsiz ishlatiladi.
This is similar with mine.|This is similar to mine.|*Similar to* birikmasini yodlang.
She was dressing on a red coat.|She had a red coat on.|Egnidagi kiyim uchun *have on* yoki *wear* ishlatiladi.`},
36:{i:"Bu unitda tabiat, ob-havo, hayvonlar va atrof-muhit haqida gapirishni o‘rganasiz.",
s:["Our class spent a day in the *countryside*. The *forecast* was bad, but the sky *cleared up*. We saw *wild* birds and *insects*, and *in the distance* there were snowy mountains. Then we found a lot of *litter* near the river. We were *worried about* the *wildlife*, so we picked it up and took it home to *recycle*.","Sinfimiz bir kunni tabiat qo‘ynida o‘tkazdi. Ob-havo ma’lumoti yomon edi, lekin havo ochilib ketdi. Yovvoyi qushlar va hasharotlarni ko‘rdik, uzoqda esa qorli tog‘lar ko‘rinib turardi. Keyin daryo bo‘yida ko‘p axlat topdik. Yovvoyi tabiatdan xavotir olib, axlatni terdik va qayta ishlashga topshirish uchun uyga olib ketdik."],
d:`climate / forecast|*Climate* joyning doimiy iqlimi, *forecast* esa yaqin kunlar uchun ob-havo ma’lumoti.|Egypt has a hot *climate*.=Misrning iqlimi issiq.~The *forecast* says snow.=Ob-havo ma’lumotiga ko‘ra, qor yog‘adi.
mammal / reptile / insect|*Mammal* bolasini sut bilan boqadi, *reptile* sudralib yuradi, *insect* esa olti oyoqli.|A bat is a *mammal*.=Ko‘rshapalak sutemizuvchi.~Lizards are *reptiles*.=Kaltakesaklar sudralib yuruvchilardir.
thunder / lightning|*Lightning* ni ko‘ramiz, *thunder* ni eshitamiz.|The *thunder* woke the baby.=Momaqaldiroq chaqaloqni uyg‘otib yubordi.
rescue / preserve / recycle|*Rescue* xavfdan qutqarish, *preserve* asrab qolish, *recycle* qayta ishlash.|We must *preserve* old forests.=Qadimiy o‘rmonlarni asrab qolishimiz kerak.
extinct / wild|*Extinct* butunlay qirilib ketgan, *wild* esa tabiatda erkin yashaydigan.|These *wild* horses live in the hills.=Bu yovvoyi otlar adirlarda yashaydi.`,
p:`Soldiers *blew up* the road.=Askarlar yo‘lni portlatishdi.
Dust is *building up* on the shelf.=Tokchada chang to‘planib boryapti.
The sky *cleared up* after lunch.=Tushdan keyin havo ochilib ketdi.
The fire *went out* during the night.=Olov tunda o‘chib qoldi.
This fence *keeps out* wild animals.=Bu to‘siq yovvoyi hayvonlarni kiritmaydi.
He *put down* the box and opened it.=U qutini yerga qo‘yib ochdi.
*Put out* your campfire before you leave.=Ketishdan oldin gulxanni o‘chiring.
They’re *putting up* a new building.=Ular yangi bino qurishyapti.`,
pp:`There were fifty people *at most*.=Ko‘pi bilan ellik kishi bor edi.
There’s snow *at the top of* the mountain.=Tog‘ning tepasida qor bor.
*In the beginning* there was only water.=Boshida faqat suv bo‘lgan.
I can hear thunder *in the distance*.=Uzoqdan momaqaldiroq ovozi eshitilyapti.
We planted ninety trees *in total*.=Hammasi bo‘lib to‘qsonta daraxt ekdik.
Put the stone *on top of* the others.=Toshni boshqalarining ustiga qo‘ying.`,
wp:`She’s *afraid of* spiders.
Are you *aware of* this problem?
He’s *enthusiastic about* nature.
Are you *serious about* recycling?
We’re *short of* time.
The bird *escaped from* its cage.
The fence *prevents* dogs *from* getting in.
They *saved* the seal *from* the ice.
*Think about* the planet.
I *worry about* the environment.
The storm did *damage to* our roof.
There’s *an increase in* pollution.`,
w:`-ion|Fe’ldan ot yasaydi. *Destroy* → *destruction* o‘zagiga e’tibor bering.|pollute → pollution, invade → invasion
-al / -ous / -y|Sifat yasaydi.|nature → natural, danger → dangerous, fog → foggy
-er / -ing|Odam va mashg‘ulot.|garden → gardener, gardening
-ly|Sifatdan ravish yasaydi.|natural → naturally, deep → deeply
o‘zak o‘zgaradi|Yodlab oling.|deep → depth`,
e:`I am afraid from dogs.|I am afraid of dogs.|“…dan qo‘rqmoq” desak ham, inglizchada *of* bo‘ladi.
Rain prevented us to go.|Rain prevented us from going.|*Prevent* + kim + *from* + *-ing*.
The nature is beautiful.|Nature is beautiful.|Umumiy ma’nodagi *nature* oldiga *the* qo‘yilmaydi.
The fire put out itself.|The fire went out.|O‘zi o‘chsa *go out*, kimdir o‘chirsa *put out*.`},
39:{i:"Bu unitda his-tuyg‘u, kayfiyat va odamlarning fe’l-atvori haqida gapirishni o‘rganasiz.",
s:["Bekzod was *nervous about* his first day at a new school. *At first* he was too *shy* to speak and nearly *in tears*. Then a girl told him *a joke about* a sleepy teacher. He *laughed* and *calmed down*. By the end of the day he felt *happy* and *glad* that he had come. A good *sense of humour* can really *cheer* you *up*!","Bekzod yangi maktabdagi birinchi kunidan asabiylashayotgan edi. Avvaliga u uyalib gapira olmadi, ko‘ziga yosh ham keldi. Shunda bir qiz unga uyqusiragan o‘qituvchi haqida latifa aytib berdi. U kulib, tinchlandi. Kun oxirida u baxtli edi va kelganidan xursand bo‘ldi. Yaxshi hazil tuyg‘usi kayfiyatingizni haqiqatan ko‘taradi!"],
d:`-ed / -ing sifatlari|*-ed* odam nima his qilayotganini, *-ing* esa shu hisni uyg‘otgan narsani bildiradi.|I’m *bored*.=Men zerikdim.~The film is *boring*.=Film zerikarli.
polite / rude / naughty|*Polite* odobli, *rude* qo‘pol, *naughty* esa gapga kirmaydigan bolaga nisbatan aytiladi.|It’s *polite* to say “please”.=“Please” deyish odobdan.
calm / shy / noisy|*Calm* xotirjam, *shy* uyatchan, *noisy* shovqinli.|Stay *calm* and think.=Xotirjam bo‘l va o‘yla.
annoy / upset / hurt|*Annoy* g‘ashga tegish, *upset* xafa qilish, *hurt* ranjitish yoki og‘ritish.|His words *hurt* me.=Uning gaplari meni ranjitdi.
react / behave|*React* biror voqeaga javob qaytarish, *behave* umuman o‘zini tutish.|The children *behaved* well.=Bolalar o‘zini yaxshi tutdi.`,
p:`Sit here until you *calm down*.=Tinchlanguningcha shu yerda o‘tir.
Her visit *cheered* me *up*.=Uning kelishi kayfiyatimni ko‘tardi.
*Come on*, you can do it!=Qani bo‘l, uddasidan chiqasan!
*Go on*, tell me the end!=Davom et, oxirini aytib ber!
*Hang on*, I’m nearly ready.=Bir daqiqa kut, deyarli tayyorman.
The dog barked and the cat *ran away*.=It vovulladi, mushuk esa qochib ketdi.
He told me to *shut up*, so I left.=U menga ovozingni o‘chir dedi, shuning uchun ketdim.
*Speak up*, please. The line is bad.=Balandroq gapiring, aloqa yomon.`,
pp:`*At first* the joke wasn’t funny.=Avvaliga latifa kulgili tuyulmadi.
She laughs *at least* ten times a day.=U kuniga kamida o‘n marta kuladi.
Everyone feels sad *at times*.=Har kim ba’zida g‘amgin bo‘ladi.
She was planning the party *in secret*.=U bazmni yashirincha rejalashtirayotgan edi.
*In spite of* his fear, he jumped.=Qo‘rqishiga qaramay, u sakradi.
The film left us *in tears*.=Film bizni yig‘latib yubordi.`,
wp:`He’s *ashamed of* his words.
I was *embarrassed about* my mistake.
She’s *frightened of* thunder.
We’re *happy about* the news.
Are you *nervous about* the test?
The cat is *scared of* dogs.
I’m *sorry about* yesterday.
I was *surprised at* his reaction.
We’re *tired of* waiting.
They *congratulated* him *on* his success.
Nobody *laughed at* the joke.
He knows *a joke about* a parrot.`,
w:`-ed / -ing|His qilgan odam *-ed*, his uyg‘otgan narsa *-ing*.|excited ≠ exciting, bored ≠ boring
-ness|Sifatdan ot yasaydi, *y* harfi *i* ga aylanadi.|happy → happiness, unhappy → unhappiness
-ment / -red|Ot yasaydi.|excite → excitement, hate → hatred
-al / -etic / -y|Sifat yasaydi.|emotion → emotional, energy → energetic, noise → noisy
-ian|Shu ish bilan shug‘ullanadigan odam.|comedy → comedian`,
e:`I am boring in this lesson.|I am bored in this lesson.|*I am boring* “men zerikarli odamman” degani.
In spite of it was raining, we went out.|In spite of the rain, we went out.|*In spite of* dan keyin ot yoki *-ing* keladi, gap emas.
Congratulations for your exam!|Congratulations on your exam!|*Congratulate* va *congratulations* bilan *on* keladi.
Don’t laugh on me.|Don’t laugh at me.|“…ustidan kulmoq” *laugh at* bo‘ladi.`},
42:{i:"Bu unitda muammo, maslahat va yechim haqida gapirishni o‘rganasiz.",
s:["Sherzod lost his friend’s camera *by accident* and didn’t know how to *deal with* it. He *pretended* that everything was fine, but he felt *under pressure*. His sister gave him some *advice*: “*Work out* the price and tell the truth.” He took her *advice*. His friend was *serious* at first, but they soon *sorted* it *out*.","Sherzod do‘stining kamerasini bilmasdan yo‘qotib qo‘ydi va nima qilishini bilmadi. U hammasi joyidadek ko‘rsatdi, lekin o‘zini bosim ostida his qildi. Opasi unga maslahat berdi: “Narxini hisoblab chiq va rostini ayt”. U opasining maslahatiga amal qildi. Do‘sti avvaliga jiddiy bo‘ldi, lekin ular tez orada masalani hal qilishdi."],
d:`advice / advise|*Advice* ot (maslahat) va sanalmaydi. *Advise* fe’l (maslahat bermoq).|Take my *advice*.=Maslahatimga amal qil.~I *advise* you to wait.=Kutishingni maslahat beraman.
deny / refuse|*Deny* “men qilmadim” deyish, *refuse* “qilmayman” deyish.|He *denied* taking the money.=U pulni olganini inkor etdi.~He *refused* to pay.=U to‘lashdan bosh tortdi.
praise / criticise / insult|*Praise* maqtash, *criticise* kamchiligini aytish, *insult* haqorat qilish.|She *criticised* my plan politely.=U rejamni odob bilan tanqid qildi.
rumour / theory / gossip|*Rumour* tasdiqlanmagan xabar, *theory* asosli taxmin, *gossip* odamlar haqidagi g‘iybat.|It’s only a *rumour*.=Bu shunchaki mish-mish.
convince / warn / encourage|*Convince* ishontirish, *warn* xavfdan ogohlantirish, *encourage* rag‘batlantirish.|They *warned* us about the ice.=Ular bizni muz haqida ogohlantirishdi.`,
p:`*Hang up* your jacket behind the door.=Kurtkangni eshik orqasiga ilib qo‘y.
He *picked up* a coin.=U tangani yerdan oldi.
*Put* the scissors *back* in the drawer.=Qaychini tortmaga qaytarib qo‘y.
The car has *run out of* petrol.=Mashinaning benzini tugab qoldi.
We *shared out* the work.=Ishni bo‘lib oldik.
It took a week to *sort out* the mistake.=Xatoni tuzatishga bir hafta ketdi.
*Watch out*! The floor is wet.=Ehtiyot bo‘l! Pol ho‘l.
I finally *worked out* the code.=Nihoyat kodning yechimini topdim.`,
pp:`I deleted the photo *by accident*.=Rasmni bilmasdan o‘chirib yubordim.
After the party the house was *in a mess*.=Bazmdan keyin uy ostin-ustun edi.
The climbers were *in danger*.=Alpinistlar xavf ostida edi.
*In my view*, this is the best answer.=Mening nazarimda, eng yaxshi javob shu.
Call me if you’re *in trouble*.=Muammoga duch kelsang, menga qo‘ng‘iroq qil.
She works well *under pressure*.=U bosim ostida ham yaxshi ishlaydi.`,
wp:`Are you *sure about* that?
They *advised against* the plan.
We *agree about* the main problem.
Mum doesn’t *approve of* gossip.
I *believe in* second chances.
How do you *deal with* stress?
Something strange *happened to* me.
He *hid* the letter *from* us.
She *insisted on* helping.
Can I *rely on* him?
It’s *an advantage of* this method.
Is there *a solution to* it?`,
w:`-ion / -ation|Fe’ldan ot yasaydi. *Solve* → *solution* o‘zagiga e’tibor bering.|suggest → suggestion, recommend → recommendation, confuse → confusion
-ful / -less|“Bor” va “yo‘q”. Diqqat: *helpless* “ojiz”, *unhelpful* esa “yordam bermaydigan”.|helpful, helpless
un- + -y / -ily|Avval ma’noni aniqlang: omadlimi yoki omadsiz?|luck → lucky → unlucky → unluckily
-al / -ence|Fe’ldan ot yasaydi.|refuse → refusal, prefer → preference`,
e:`She gave me a good advice.|She gave me some good advice.|*Advice* sanalmaydi. Bittasi *a piece of advice* deyiladi.
We discussed about the problem.|We discussed the problem.|*Discuss* dan keyin *about* kelmaydi. *A discussion about* esa to‘g‘ri.
He insisted to pay.|He insisted on paying.|*Insist on* + *-ing*.
What happened with you?|What happened to you?|Kimgadir biror narsa bo‘lsa, *happen to* deyiladi.`}
});
