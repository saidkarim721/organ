/* Grammatika unitlari. Misol va mashqlar original, kitobdan ko‘chirilmagan. Unit tartibi kitob mundarijasidek.
   g: belgi; v: tl (vaqt chizig‘i: nom|d nuqtalar, b chiziq|misol) yoki tf (oldin|keyin|izoh)
   r: qoida|formulalar (~)|tushuntirish|misollar (~)|tez savollar (~, to‘g‘risi birinchi, > bilan)
   e: xato|to‘g‘ri|sabab
   a: gap|to‘g‘ri|noto‘g‘ri/noto‘g‘ri|qoida raqami
   b: gap|javob/javob|asos|qoida raqami
   c: gap // boshqa to‘g‘ri tartib=tarjima|qoida raqami
   d: birinchi gap|ikkinchi gap|javob/javob|KALIT|qoida raqami */
const GRAM={
1:{name:"Present simple, present continuous, stative verbs",uz:"Hozirgi zamon: odat va ayni payt",g:"do",
i:"Bitta savol hammasini hal qiladi: bu odatmi yoki hozir bo‘lyaptimi?",
v:["tl",`Odat|d8,22,36,50,64,78,92|I *drink* tea every day.=Har kuni choy ichaman.
Hozir|b52-78|I’*m drinking* tea now.=Hozir choy ichyapman.`],
r:`Present simple|+: I / you / we / they + *work*~+: he / she / it + *works*~-: he / she / it + doesn’t + *work*~?: Does + he / she / it + *work*|Odat, jadval va doimiy haqiqat. He, she, it bilan fe’lga -s qo‘shiladi, does yoki doesn’t kelsa, -s tushadi.|My sister *works* in a bank.=Opam bankda ishlaydi.~The bus *leaves* at eight.=Avtobus sakkizda ketadi.~*Does* he *live* here?=U shu yerda yashaydimi?|My brother _ football on Sundays.>plays>play>playing~She _ meat.>doesn’t eat>doesn’t eats>don’t eat
Present continuous|+: am / is / are + *working*~-: am / is / are + not + *working*~?: Is + she + *working*|Ayni paytda yoki shu kunlarda bo‘layotgan ish.|Be quiet! The baby *is sleeping*.=Jim! Chaqaloq uxlayapti.~I’*m reading* a great book this week.=Shu hafta ajoyib kitob o‘qiyapman.|Look! It _.>is snowing>snows>snow~What _ now?>are you doing>do you do>you doing
Stative verbs|know / want / like / need / believe + *oddiy shakl*|Holat va his fe’llari ish-harakat emas, shuning uchun hozir haqida ham -ing olmaydi.|I *know* the answer now.=Hozir javobni bilaman.~She *wants* some water.=U suv xohlayapti.|I _ what you mean.>understand>am understanding>understanding~This bag _ to me.>belongs>is belonging>belong
Ikki ma’noli fe’llar|think = fikrda bo‘lmoq~am thinking = o‘ylab ko‘ryapman|Think va have ma’nosiga qarab o‘zgaradi: have = “ega bo‘lmoq” bo‘lsa, -ing yo‘q; have lunch, have fun kabi ish bo‘lsa, -ing bor.|I *think* it’s a good idea.=Menimcha, bu yaxshi fikr.~I’*m thinking* about the trip.=Sayohat haqida o‘ylayapman.~We’*re having* lunch.=Tushlik qilyapmiz.|They _ a big house.>have>are having>has~Call later. We _ dinner.>are having>have>has`,
e:`She go to school by bus.|She *goes* to school by bus.|*She* bilan fe’lga -s yoki -es qo‘shiladi.
I am wanting a new phone.|I *want* a new phone.|*Want* holat fe’li, -ing olmaydi.
He doesn’t likes fish.|He doesn’t *like* fish.|*Doesn’t* bor joyda -s takrorlanmaydi.`,
a:`Water _ at 100 degrees.|boils|is boiling/boil|1
Please turn the TV down. I _ to work.|am trying|try/tries|2
My parents usually _ up at six.|get|are getting/gets|1
I _ this song! Turn it up.|love|am loving/loves|3
Where’s Kamola? She _ her hair at the moment.|is washing|washes/wash|2
What _ about our plan? Is it good?|do you think|are you thinking/you think|4
Our teacher _ us homework on Fridays.|doesn’t give|isn’t giving/doesn’t gives|1
Look! We _ a great time on the beach right now.|are having|have/has|4`,
b:`My grandmother _ us every Saturday.|visits|visit|1
Listen! Someone _ at the door.|is knocking|knock|2
How often _ your teeth?|do you brush|you / brush|1
Aziz can’t come out because he _ for a test right now.|is studying|study|2
This soup _ more salt.|needs|need|3
The shop _ on Mondays, so go on Tuesday.|doesn’t open/does not open|not / open|1
I _ about buying a bike, but I haven’t decided.|am thinking|think|4
Why _? Are you sad?|are you crying|you / cry|2`,
c:`She usually goes to bed early.=U odatda erta yotadi.|1
What are you looking for?=Nimani qidiryapsan?|2
Does your father speak English?=Otangiz inglizcha gapiradimi?|1
I don’t believe his story.=Men uning hikoyasiga ishonmayman.|3
They are not listening to me.=Ular menga quloq solishmayapti.|2`,
d:`It is his habit to walk to work.|He _ to work every day.|walks||1
This is my book.|This book _ me.|belongs to|BELONG|3
Madina is a teacher in our school.|Madina _ in our school.|teaches/works as a teacher|TEACH|1
We are in the middle of our lunch.|We _ lunch.|are having|HAVE|4
My brother hates cheese.|My brother _ cheese at all.|doesn’t like/does not like|LIKE|3`},
2:{name:"Past simple, past continuous, used to",uz:"O‘tgan zamon: tugagan ish, fon va eski odat",g:"did",
i:"O‘tmishda uch narsa bor: tugagan ish, davom etib turgan fon va endi yo‘q odat.",
v:["tl",`Fon|b14-44|I *was sleeping*…=Uxlayotgan edim…
Voqea|d30|…when the phone *rang*.=…telefon jiringlab qoldi.`],
r:`Past simple|+: I / she / they + *worked / went*~-: didn’t + *go*~?: Did + she + *go*|O‘tmishda tugagan ish. Did yoki didn’t kelsa, fe’l birinchi shaklga qaytadi.|We *went* to Samarkand last year.=O‘tgan yili Samarqandga bordik.~I *didn’t see* him.=Men uni ko‘rmadim.|She _ her keys yesterday.>lost>loses>was lose~Did you _ the film?>enjoy>enjoyed>enjoying
Past continuous|+: was / were + *working*~-: wasn’t / weren’t + *working*~?: Were + you + *working*|O‘tmishdagi aniq paytda davom etib turgan ish.|At nine I *was watching* a film.=Soat to‘qqizda film ko‘rayotgan edim.~They *were waiting* outside.=Ular tashqarida kutib turishgan edi.|At 7 p.m. we _ dinner.>were cooking>was cooking>cook~What _ at midnight?>were you doing>did you doing>you were do
When va while|while + *was / were -ing*~when + *past simple*|Uzun ish past continuous, uni bo‘lgan qisqa voqea esa past simple. While odatda uzun ish oldida keladi.|I fell *while* I *was running*.=Yugurayotganimda yiqilib tushdim.~We were talking *when* he *came in*.=U kirganda gaplashib turgan edik.|While I _, someone stole my bag.>was shopping>shopped>am shopping~He was driving when the accident _.>happened>was happening>happens
Used to|+: used to + *live*~-: didn’t + use to + *live*~?: Did + you + use to + *live*|Ilgari doimiy bo‘lgan, endi esa yo‘q odat yoki holat. Didn’t va did bilan use to yoziladi (-d siz).|I *used to* have long hair.=Ilgari sochim uzun edi.~Did you *use to* play here?=Ilgari shu yerda o‘ynarmidingiz?|He _ smoke, but he stopped.>used to>use to>was used~We didn’t _ like fish.>use to>used to>using to`,
e:`Did you went to the party?|Did you *go* to the party?|*Did* o‘zi o‘tgan zamonni bildiradi, fe’l birinchi shaklda qoladi.
I was having a shower when the phone was ringing.|I was having a shower when the phone *rang*.|Bo‘lib o‘tgan qisqa voqea past simple bo‘ladi.
She use to live in Bukhara.|She *used to* live in Bukhara.|Bo‘lishli gapda *used to*.`,
a:`We _ the museum on our first day in Khiva.|visited|were visiting/visit|1
It _ when we left the house, so we took umbrellas.|was raining|rained/rains|2
I _ my leg while I was skiing.|broke|was breaking/break|3
My dad _ a motorbike when he was young.|used to ride|use to ride/used to riding|4
_ you finish your homework last night?|Did|Were/Do|1
While Mum _, we tidied the kitchen.|was sleeping|slept/were sleeping|3
This time yesterday they _ over the ocean.|were flying|flew/was flying|2
I didn’t _ enjoy reading, but now I love it.|use to|used to/using to|4`,
b:`She _ a new laptop two days ago.|bought|buy|1
I saw Sardor in the park. He _ his dog.|was walking|walk|2
The lights went out while we _ TV.|were watching|watch|3
We _ at home last night because we were tired.|ate|eat|1
What time _ this morning?|did you wake up|you / wake up|1
At ten o’clock the children _ in the garden.|were playing|play|2
I was doing my homework when my friend _.|called|call|3
They _ to the meeting yesterday. They were ill.|didn’t come/did not come|not / come|1`,
c:`I was reading when you called.=Sen qo‘ng‘iroq qilganingda kitob o‘qiyotgan edim.|3
Where did you buy that jacket?=U kurtkani qayerdan olding?|1
We used to live near the sea.=Ilgari dengiz yaqinida yashardik.|4
What were you doing at midnight?=Yarim tunda nima qilayotgan eding?|2
She did not answer my question.=U savolimga javob bermadi.|1`,
d:`I lived in Fergana, but now I live in Tashkent.|I _ in Fergana.|used to live|USED|4
During my walk, I met an old friend.|I met an old friend while I _.|was walking|WALK|3
Dilnoza was a dancer, but she isn’t now.|Dilnoza _ a dancer.|used to be|USED|4
He had a car in the past, but not now.|He _ a car.|used to have|USED|4
The phone rang in the middle of our dinner.|We were having dinner when the phone _.|rang|RING|3`},
4:{name:"Present perfect simple, present perfect continuous",uz:"O‘tmishdan hozirga ko‘prik",g:"have",
i:"Ish o‘tmishda boshlangan yoki bo‘lgan, lekin hozirga aloqasi bor.",
v:["tl",`Natija|d42|I *have lost* my key.=Kalitimni yo‘qotib qo‘ydim (hozir yo‘q).
Davomi|b22-65|I *have been waiting* for an hour.=Bir soatdan beri kutyapman.`],
r:`Present perfect simple|+: have / has + *V3*~-: haven’t / hasn’t + *V3*~?: Have + you + *V3*|Vaqti aytilmagan tajriba yoki hozir natijasi ko‘rinib turgan ish.|She *has broken* her arm.=U qo‘lini sindirib olgan.~*Have* you ever *eaten* sushi?=Hech sushi yeganmisiz?|I _ my homework, so I can go out.>have finished>has finished>have finish~She has never _ snow.>seen>saw>see
For va since|for + *qancha vaqt*~since + *qachondan*|For davomiylikni (for two years), since boshlangan nuqtani (since 2020) ko‘rsatadi.|I’ve known him *for* ten years.=Men uni o‘n yildan beri bilaman.~She has worked here *since* May.=U maydan beri shu yerda ishlaydi.|We’ve lived here _ 2015.>since>for>from~He’s been ill _ a week.>for>since>during
Just, already, yet|have + *just / already* + V3~haven’t + V3 + … + *yet*|Just: hozirgina. Already: allaqachon. Yet: inkor va savolda, gap oxirida.|I’ve *just* made some tea.=Hozirgina choy damladim.~He hasn’t called *yet*.=U hali qo‘ng‘iroq qilmadi.|Have you done it _?>yet>just>since~I’ve _ seen this film, so let’s watch another.>already>yet>ever
Present perfect continuous|have / has + *been* + *V-ing*|Diqqat jarayonda: ish qancha davom etyapti yoki nega hozir shunday holatdasiz.|I’*ve been learning* English for three years.=Uch yildan beri ingliz tili o‘rganyapman.~You’re wet! *Have* you *been swimming*?=Hammayog‘ing ho‘l! Suzdingmi?|She has been _ all morning.>studying>studied>study~My eyes hurt. I _ on the computer.>have been working>am work>has been working
Past simple bilan farqi|have + V3 = *vaqti aytilmaydi*~V2 = *aniq vaqt bor*|Yesterday, last week, ago, in 2020 bo‘lsa, faqat past simple.|I’*ve been* to London.=Londonda bo‘lganman.~I *went* to London in 2022.=2022-yilda Londonga borganman.|I _ him last week.>saw>have seen>have saw~When _ your car?>did you buy>have you bought>you bought`,
e:`I have seen him yesterday.|I *saw* him yesterday.|*Yesterday* aniq vaqt, shuning uchun past simple.
She has lived here since five years.|She has lived here *for* five years.|*Five years* davomiylik, demak *for*.
I know her since 2019.|I *have known* her since 2019.|O‘tmishdan hozirgacha davom etgan holat present perfect bo‘ladi.`,
a:`I can’t get in. I _ my key.|have lost|lost ago/am losing|1
They _ married in 2018.|got|have got/have been|5
Have you _ been to Khiva?|ever|yet/since|1
Mum has been cooking _ two o’clock.|since|for/from|2
The film hasn’t started _.|yet|already/just|3
You look tired. _ hard?|Have you been working|Did you worked/Are you work|4
We have had this cat _ ages.|for|since/from|2
Don’t wash the cups. I’ve _ done them.|already|yet/ever|3`,
b:`I _ to him since Monday.|haven’t spoken/have not spoken|not / speak|1
She _ three books by this author so far.|has read|read|1
We _ this house in 2010.|bought|buy|5
It _ all day and the streets are wet.|has been raining/has rained|rain|4
_ your lunch yet?|Have you eaten/Have you had|you / eat|3
I’m sorry I’m late. How long _?|have you been waiting/have you waited|you / wait|4
My cousins _ in three different countries so far.|have lived|live|1
My uncle _ to Canada two years ago.|moved|move|5`,
c:`I have never been to Paris.=Men hech qachon Parijda bo‘lmaganman.|1
How long have you lived here?=Bu yerda qachondan beri yashaysiz?|2
The train has already left. // The train has left already.=Poyezd allaqachon ketdi.|3
We have been walking for hours.=Biz soatlab yuryapmiz.|4
When did you meet your friend?=Do‘stingiz bilan qachon tanishgansiz?|5`,
d:`I started learning Spanish in 2021.|I _ Spanish since 2021.|have been learning|LEARNING|4
This is my first visit to Rome.|I _ to Rome before.|have never been/have not been/haven’t been|BEEN|1
He came to this school three years ago and he is still here.|He has been at this school _ three years.|for||2
She went out a minute ago.|She has _ out.|just gone|JUST|3
I last ate meat in May.|I _ meat since May.|haven’t eaten/have not eaten|EATEN|2`},
5:{name:"Past perfect simple, past perfect continuous",uz:"O‘tmishdagi undan ham oldingi ish",g:"had",
i:"O‘tmishda ikkita ish bo‘lsa, birinchi bo‘lgani had bilan aytiladi.",
v:["tl",`Avval|d18|The film *had started*…=Film boshlanib bo‘lgan edi…
Keyin|d44|…when we *arrived*.=…biz yetib kelganimizda.`],
r:`Past perfect simple|+: had + *V3*~-: hadn’t + *V3*~?: Had + they + *V3*|O‘tmishdagi bir ishdan oldin tugagan ish. Had hamma shaxs uchun bir xil.|The bus *had left* before I got there.=Men yetib borgunimcha avtobus ketib bo‘lgan edi.~I *hadn’t eaten*, so I was hungry.=Ovqat yemagan edim, shuning uchun och edim.|When I got home, they _ dinner.>had finished>have finished>finishing~She was sad because she _ her ring.>had lost>has lost>lose
After, before, by the time|after + *had V3*, past simple~by the time + past simple, *had V3*|After dan keyin avvalgi ish keladi. By the time “…gunga qadar” degani.|*After* he *had read* the letter, he smiled.=Xatni o‘qib bo‘lgach, u jilmaydi.~*By the time* we arrived, the shop *had closed*.=Biz yetib borgunimizcha do‘kon yopilgan edi.|After she _ the email, she went to bed.>had sent>has sent>sends~By the time I woke up, Dad _.>had left>has left>leaves
Past perfect continuous|had + *been* + *V-ing*|O‘tmishdagi paytgacha davom etib kelgan ish. Ko‘pincha for yoki since bilan.|I *had been waiting* for an hour when he came.=U kelganda bir soatdan beri kutayotgan edim.~Her eyes were red. She *had been crying*.=Ko‘zlari qizargan edi. U yig‘lagan ekan.|We were tired. We _ all day.>had been walking>have been walking>had be walking~He had been _ for hours before he stopped.>driving>driven>drive`,
e:`When we arrived, the train already left.|When we arrived, the train *had already left*.|Poyezd biz kelishimizdan oldin ketgan.
She had went home.|She had *gone* home.|*Had* dan keyin uchinchi shakl keladi.
He had been work all day.|He had been *working* all day.|*Been* dan keyin fe’l *-ing* oladi.`,
a:`I didn’t watch the film because I _ it before.|had seen|have seen/see|1
By the time the police came, the thief _.|had escaped|has escaped/escapes|2
Her hands were dirty because she _ in the garden.|had been working|has been working/works|3
After they _ the match, they had a party.|had won|have won/win|2
He _ never flown before that trip.|had|has/was|1
We had been waiting _ two hours when the doctor called us.|for|since/from|3
I realised that I _ my wallet at home.|had left|have left/leave|1
The ground was white. It _ all night.|had been snowing|has been snowing/is snowing|3`,
b:`The room was clean because Lola _ it.|had tidied|tidy|1
I was nervous because I _ a speech before.|had never given|never / give|1
By the time we got to the station, the train _.|had gone|go|2
They _ for an hour when it started to rain.|had been playing|play|3
After I _ my homework, I went out.|had done/did|do|2
He failed because he _ enough.|hadn’t studied/had not studied/hadn’t been studying/had not been studying|not / study|1
How long _ before the taxi came?|had you been waiting|you / wait|3
She told me that she _ her phone.|had broken|break|1`,
c:`The lesson had already started. // The lesson had started already.=Dars allaqachon boshlangan edi.|1
We had never seen snow before.=Biz ilgari hech qor ko‘rmagan edik.|1
She had been cooking for hours.=U soatlab ovqat pishirgan edi.|3
Had you met him before the party?=Bazmdan oldin u bilan tanishganmidingiz?|1
They had left by the time I called.=Men qo‘ng‘iroq qilgunimcha ular ketib bo‘lgan edi.|2`,
d:`We arrived after the start of the concert.|When we arrived, the concert _.|had started/had already started/had begun/had already begun|HAD|1
First he locked the door. Then he left.|He left after he _ the door.|had locked|HAD|2
It was my first time on a plane.|I _ on a plane before.|had never been/had not been/hadn’t been|BEEN|1
She started painting at noon and stopped at four.|When she stopped, she _ for four hours.|had been painting|BEEN|3
Everyone went home and then I arrived.|By the time I arrived, everyone _ home.|had gone|GONE|2`},
7:{name:"Future time",uz:"Kelasi zamon: reja, qaror va jadval",g:"will",
i:"Ingliz tilida kelajak uchun bitta emas, to‘rtta shakl bor. Tanlov qaror qachon qilinganiga bog‘liq.",
v:["tl",`Hozir qaror|d65,80|I’*ll help* you.=Yordam berib yuboraman.
Avvaldan reja|b30-88|I’*m going to help* him.=Unga yordam bermoqchiman.`],
r:`Will|+: will + *help*~-: won’t + *help*~?: Will + you + *help*|Shu zahoti qabul qilingan qaror, va’da, taklif yoki shunchaki fikr (I think, probably).|It’s heavy. I’*ll carry* it.=Og‘ir ekan. Men ko‘tarib beraman.~I think she *will win*.=Menimcha, u yutadi.|The phone’s ringing. I _ it.>will answer>am answer>answer~I promise I _ tell anyone.>won’t>don’t>am not
Be going to|am / is / are + *going to* + *help*|Oldindan o‘ylab qo‘yilgan niyat yoki hozirgi belgiga qarab qilingan taxmin.|I’*m going to learn* to drive.=Mashina haydashni o‘rganmoqchiman.~Look at the clouds! It’*s going to rain*.=Bulutlarga qara! Yomg‘ir yog‘adi.|Look out! You _ fall!>are going to>will to>going to~We’ve decided. We _ move.>are going to>will to>going
Present continuous|am / is / are + *meeting* + (tomorrow)|Vaqti va joyi kelishilgan aniq reja.|I’*m meeting* Nodira at six.=Soat oltida Nodira bilan uchrashaman.~We’*re flying* on Friday.=Juma kuni uchamiz.|I can’t come. I _ the dentist at 3.>am seeing>see>will to see~What _ tonight?>are you doing>you do>did you do
Jadval va when, if|jadval: *present simple*~when / before / after / as soon as + *present simple*|Poyezd, dars, film jadvali present simple bo‘ladi. When, before, until, as soon as dan keyin will qo‘yilmaydi.|The train *leaves* at 7.15.=Poyezd 7:15 da ketadi.~I’ll call you when I *get* home.=Uyga yetganimda qo‘ng‘iroq qilaman.|I’ll tell her when I _ her.>see>will see>am see~The film _ at eight tonight.>starts>is start>start`,
e:`I will call you when I will arrive.|I will call you when I *arrive*.|*When* dan keyin will kelmaydi.
I go to the dentist tomorrow at ten.|I’*m going* to the dentist tomorrow at ten.|Kelishilgan uchrashuv present continuous bo‘ladi.
I will to help you.|I will *help* you.|*Will* dan keyin *to* qo‘yilmaydi.`,
a:`I’m cold. – Wait, I _ the window.|will close|close/am closing|1
Look at that boy on the wall! He _!|is going to fall|falls/will to fall|2
Our plane _ at 6.40 tomorrow, so don’t be late.|takes off|will to take off/take off|4
We _ Aziz’s parents on Saturday. It’s all arranged.|are meeting|meet/will to meet|3
I’ll make tea as soon as the water _.|boils|will boil/is going to boil|4
I’m sure you _ the exam. Don’t worry!|will pass|pass/are passing|1
She has bought paint. She _ her room.|is going to paint|paints/will to paint|2
Don’t go out until it _ raining.|stops|will stop/stopped|4`,
b:`I promise I _ you tomorrow.|will help|help|1
I’ll give him the message when he _.|comes/arrives|come|4
Oh no! That car isn’t stopping. It _ the tree!|is going to hit/will hit|hit|2
Wait here until I _ back.|come/get|come|4
What time _ tomorrow? Let me check the timetable.|does the train leave|the train / leave|4
I think people _ on Mars one day.|will live|live|1
Before you _, turn off the lights.|leave/go|leave|4
Thank you! I _ your kindness.|will never forget|never / forget|1`,
c:`What are you doing this weekend?=Shu dam olish kuni nima qilasan?|3
I am going to study medicine.=Men tibbiyot o‘qimoqchiman.|2
The bus leaves in ten minutes.=Avtobus o‘n daqiqadan keyin ketadi.|4
I will call you when I arrive.=Yetib borganimda senga qo‘ng‘iroq qilaman.|4
They will probably be late. // They probably will be late.=Ular ehtimol kechikishadi.|1`,
d:`I plan to buy a camera.|I _ buy a camera.|am going to|GOING|2
We have arranged to play tennis on Sunday.|We _ tennis on Sunday.|are playing/are going to play|PLAYING|3
First finish your homework. Then you can go out.|You can go out when you _ your homework.|finish/have finished|FINISH|4
The start of the lesson is at nine.|The lesson _ at nine.|starts/begins|START|4
I promise to write every week.|I _ every week, I promise.|will write|WRITE|1`},
8:{name:"Prepositions of time and place",uz:"Vaqt va joy predloglari: in, on, at",g:"in",
i:"Katta joydan kichik nuqtaga: in, keyin on, keyin at. Vaqt ham, joy ham shu tartibda.",
v:["tf",`*in* May, *on* Monday, *at* 6.30|*in* the city, *on* the street, *at* the door|Kattadan kichikka: oy → kun → soat, shahar → ko‘cha → nuqta`],
r:`Vaqt|in + *oy, yil, fasl, morning*~on + *kun, sana*~at + *soat, night, the weekend*|Katta vaqt in, kun on, aniq nuqta at.|I was born *in* 2008.=2008-yilda tug‘ilganman.~The party is *on* 5th May.=Bazm 5-may kuni.~See you *at* noon.=Tushda ko‘rishamiz.|We met _ Monday.>on>in>at~It’s hot here _ summer.>in>on>at
Joy|in + *ichida: room, city, country*~on + *ustida: table, wall, floor*~at + *nuqta: door, bus stop, school*|Ichida bo‘lsa in, yuzasida bo‘lsa on, uchrashuv nuqtasi yoki muassasa bo‘lsa at.|The keys are *in* my bag.=Kalitlar sumkamda.~There’s a map *on* the wall.=Devorda xarita bor.~She’s waiting *at* the bus stop.=U bekatda kutyapti.|He lives _ Bukhara.>in>on>at~The cat is _ the roof.>on>in>at
Harakat|to + *school / London*~into + *the room*~arrive + *in shahar / at bino*|To yo‘nalishni, into ichkariga kirishni bildiradi. Home oldidan to qo‘yilmaydi. Arrive to deyilmaydi.|We walked *to* the park.=Parkka piyoda bordik.~We arrived *in* Tashkent.=Toshkentga yetib keldik.~I went *home*.=Uyga ketdim.|She ran _ the room.>into>at>on~We arrived _ the airport early.>at>to>in
Predlogsiz va o‘xshashlar|*next / last / this / every* + Friday~by + *muddatgacha*~until + *davom etib*|Next, last, this, every oldidan predlog yo‘q. By “…gacha tugatib”, until “…gacha davom etib”.|I saw her *last* night.=Uni kecha kechqurun ko‘rdim.~Finish it *by* Friday.=Juma kunigacha tugat.~Stay here *until* six.=Oltigacha shu yerda tur.|We’re leaving _ Friday.>next>on next>in next~I slept _ ten o’clock.>until>by>in`,
e:`See you in Monday.|See you *on* Monday.|Hafta kunlari bilan *on*.
We arrived to London at night.|We arrived *in* London at night.|Shahar bilan *arrive in*, bino bilan *arrive at*.
I’m going to home.|I’m going *home*.|*Home* oldidan *to* kelmaydi.`,
a:`The shop opens _ nine o’clock.|at|in/on|1
My birthday is _ 12th March.|on|in/at|1
There’s someone _ the door. Can you open it?|at|in/on|2
She put the milk _ the fridge.|in|on/at|2
They arrived _ Italy two days ago.|in|to/at|3
We must finish the project _ Friday at the latest.|by|until/in|4
What did you do _ weekend?|last|on last/in last|4
He jumped _ the water with his clothes on.|into|at/on|3`,
b:`It often snows here _ January.|in||1
I never drink coffee _ night.|at||1
There’s a lovely picture _ the wall above the sofa.|on||2
Let’s meet _ the bus stop outside the bank.|at||2
We always visit our grandparents _ New Year’s Day.|on||1
My cousin has lived _ Germany for two years.|in||2
What time did you arrive _ the station?|at||3
I can’t go out now. I have to work _ six o’clock and then I’m free.|until/till||4`,
c:`The meeting is on Tuesday morning.=Yig‘ilish seshanba kuni ertalab.|1
Your glasses are on the table.=Ko‘zoynagingiz stol ustida.|2
We arrived at the hotel late. // We arrived late at the hotel.=Mehmonxonaga kech yetib keldik.|3
She goes swimming every Sunday.=U har yakshanba suzishga boradi.|4
I will be at home until noon.=Tushgacha uyda bo‘laman.|4`,
d:`His birthday is in the fifth month of the year.|His birthday is _ May.|in||1
We reached Paris at midnight.|We _ Paris at midnight.|arrived in|ARRIVE|3
The latest day to pay is Monday.|You must pay _ Monday.|by||4
The lesson ends at ten.|The lesson continues _ ten.|until/till||4
Your phone is inside my bag.|Your phone is _ my bag.|in||2`},
10:{name:"The passive 1",uz:"Majhul nisbat: hozirgi va o‘tgan zamon",g:"is done",
i:"Kim qilgani emas, nima bo‘lgani muhim bo‘lsa, majhul nisbat ishlatiladi.",
v:["tf",`People *speak* English here.|English *is spoken* here.|To‘ldiruvchi oldinga chiqadi, fe’l be + V3 bo‘ladi`],
r:`Hozirgi zamon|+: am / is / are + *made*~-: isn’t / aren’t + *made*~?: Is + it + *made*|Doimiy yoki takrorlanadigan ish. Be egaga moslashadi, fe’l uchinchi shaklda.|This cheese *is made* in Italy.=Bu pishloq Italiyada tayyorlanadi.~The rooms *are cleaned* daily.=Xonalar har kuni tozalanadi.|Rice _ in Asia.>is grown>is grew>grows~These cars _ in Korea.>are made>is made>are make
O‘tgan zamon|+: was / were + *built*~-: wasn’t / weren’t + *built*~?: Was + it + *built*|Zamon faqat be da o‘zgaradi: is → was, are → were.|The bridge *was built* in 1990.=Ko‘prik 1990-yilda qurilgan.~*Were* you *invited*?=Sizni taklif qilishdimi?|My bike _ last night.>was stolen>is stolen>was stole~The letters _ yesterday.>were sent>was sent>were send
By: kim tomonidan|… + V3 + *by* + *kim*|Bajaruvchi muhim bo‘lsagina by bilan aytiladi. By people, by someone keraksiz.|The song was written *by* a student.=Qo‘shiq bir talaba tomonidan yozilgan.~My phone was stolen.=Telefonim o‘g‘irlandi.|The film was made _ a famous director.>by>from>with~The window was broken _ my brother.>by>of>from`,
e:`The house built in 1950.|The house *was built* in 1950.|Majhul nisbatda *be* tushib qolmaydi.
English is speak here.|English is *spoken* here.|*Be* dan keyin uchinchi shakl keladi.
The book was written from Oybek.|The book was written *by* Oybek.|Bajaruvchi *by* bilan aytiladi.`,
a:`Coffee _ in Brazil.|is grown|grows by/is growing|1
The museum _ in 1970.|was opened|is opened/were opened|2
These photos _ by my uncle.|were taken|was taken/were took|2
Breakfast _ from seven to ten every day.|is served|serves/are served|1
The first telephone was invented _ Bell.|by|from/with|3
How _ this word pronounced?|is|does/are|1
The tickets _ sold yesterday.|weren’t|didn’t/wasn’t|2
Nobody was _ in the accident.|hurt|hurting/hurts|2`,
b:`A lot of paper _ every day in offices.|is used|use|1
The city _ by an earthquake in 1966.|was destroyed|destroy|2
Our school _ in 2005.|was built|build|2
These shoes _ by hand, so they are expensive.|are made|make|1
We _ about the change yesterday, so we were surprised.|weren’t told/were not told|not / tell|2
Milk _ in the fridge.|is kept|keep|1
Two men _ by the police last night.|were caught|catch|2
Where _? The label says Turkey.|was this shirt made/is this shirt made|this shirt / make|1`,
c:`This bread is made with milk.=Bu non sut bilan tayyorlanadi.|1
The thief was caught by a policeman.=O‘g‘rini bir politsiyachi ushladi.|3
When was this castle built?=Bu qal’a qachon qurilgan?|2
The windows are not cleaned every day.=Derazalar har kuni tozalanmaydi.|1
We were invited to the wedding.=Bizni to‘yga taklif qilishdi.|2`,
d:`They sell fresh fish here.|Fresh fish _ here.|is sold|SOLD|1
Someone stole my camera.|My camera _.|was stolen|STOLEN|2
Shakespeare wrote this play.|This play _ Shakespeare.|was written by|WRITTEN|3
They don’t allow dogs in the park.|Dogs _ in the park.|aren’t allowed/are not allowed|ALLOWED|1
Did they repair your car?|_ repaired?|was your car|CAR|2`},
11:{name:"The passive 2",uz:"Majhul nisbat: davomiy, perfect va modallar",g:"been",
i:"Formula o‘sha: be + V3. Faqat be ning shakli zamonga qarab o‘zgaradi.",
v:["tf",`They *are repairing* the road.|The road *is being repaired*.|is repairing → is being repaired`],
r:`Davomiy zamonlar|hozir: am / is / are + *being* + V3~o‘tgan: was / were + *being* + V3|Ish ayni paytda yoki o‘sha paytda bajarilayotgan bo‘lsa, being qo‘shiladi.|My car *is being washed*.=Mashinam yuvilyapti.~The room *was being painted*.=Xona bo‘yalayotgan edi.|The house is _ now.>being cleaned>been cleaned>cleaning~The road _ repaired when we passed.>was being>was been>is being
Perfect zamonlar|have / has + *been* + V3~had + *been* + V3|Natija muhim bo‘lsa, been qo‘shiladi.|The match *has been cancelled*.=O‘yin bekor qilindi.~The food *had been eaten*.=Ovqat yeb bo‘lingan edi.|All the tickets have _ sold.>been>being>be~My bag _ found!>has been>has being>have been
Will va modallar|will / can / must / should + *be* + V3|Modaldan keyin be o‘zgarmaydi.|You *will be told* tomorrow.=Sizga ertaga aytishadi.~This *must be done* today.=Buni bugun qilish kerak.|The results _ tomorrow.>will be announced>will announced>will been announced~It can _ easily.>be fixed>been fixed>is fixed
By va with|by + *kim*~with + *nima bilan*|By bajaruvchini, with esa asbob yoki materialni bildiradi.|It was cut *with* a knife.=U pichoq bilan kesilgan.~It was cut *by* my dad.=Uni dadam kesgan.|The room was filled _ smoke.>with>by>from~The cake was made _ Zuhra.>by>with>from`,
e:`The road is been repaired now.|The road is *being* repaired now.|Hozir davom etayotgan ish: *is being* + V3.
The work must finished today.|The work must *be finished* today.|Modaldan keyin *be* kerak.
The letter has being sent.|The letter has *been* sent.|*Has* dan keyin *been* keladi.`,
a:`You can’t use the lift. It _ repaired.|is being|has being/is been|1
Our homework _ checked yet.|hasn’t been|isn’t being/hasn’t being|2
Phones must _ switched off during the exam.|be|been/being|3
The door was opened _ a key.|with|by/from|4
A new hospital _ built here next year.|will be|will been/is been|3
When I arrived, dinner _ cooked.|was being|was been/has being|1
Three new players _ chosen for the team.|have been|has been/have being|2
This medicine should _ in a cool place.|be kept|keep/been kept|3`,
b:`Quiet, please! The students _ at the moment.|are being tested|test|1
My passport _! I can’t find it anywhere.|has been stolen|steal|2
The winner will _ on Sunday.|be chosen|choose|3
The old cinema _ when I saw it yesterday. There were workers everywhere.|was being painted|paint|1
Your car can _ by five o’clock.|be repaired|repair|3
Several houses _ since the storm.|have been rebuilt|rebuild|2
The boxes were tied _ string.|with||4
Animals must not _.|be fed|feed|3`,
c:`The house is being painted now.=Uy hozir bo‘yalyapti.|1
All the cakes have been eaten.=Hamma pirojniylar yeb bo‘lindi.|2
The letter will be sent tomorrow.=Xat ertaga jo‘natiladi.|3
This door must be kept closed.=Bu eshik yopiq turishi shart.|3
The bread was cut with a knife.=Non pichoq bilan kesildi.|4`,
d:`They are building a new school.|A new school _.|is being built|BUILT|1
Someone has broken the window.|The window _.|has been broken|BROKEN|2
You must wear a helmet.|A helmet _.|must be worn|WORN|3
They will deliver the pizza at seven.|The pizza _ at seven.|will be delivered|DELIVERED|3
They were cleaning the pool yesterday morning.|The pool _ yesterday morning.|was being cleaned|CLEANED|1`},
13:{name:"Countable and uncountable nouns",uz:"Sanaladigan va sanalmaydigan otlar",g:"many",
i:"Bitta savol bering: oldiga “bir, ikki, uch” qo‘ysa bo‘ladimi?",
v:["tf",`an *apple*, two *apples*, many *apples*|some *water*, a glass of *water*, much *water*|Sanaladi → many. Sanalmaydi → much`],
r:`Sanalmaydigan otlar|*information / advice / news / money / furniture* + is|Ko‘plik -s ham, a / an ham olmaydi, fe’l birlikda keladi.|The *news is* good.=Yangilik yaxshi.~I need some *advice*.=Menga maslahat kerak.|The furniture _ old.>is>are>were~Can you give me some _?>information>informations>an information
Much, many, a lot of|many + *books*~much + *time*~a lot of + *books / time*|Many sanaladigan, much sanalmaydigan ot bilan, asosan inkor va savolda. A lot of ikkalasiga ham mos.|How *many* eggs do we need?=Nechta tuxum kerak?~There isn’t *much* milk.=Sut ko‘p emas.|How _ money have you got?>much>many>few~There aren’t _ people here.>many>much>little
A few, a little|a few + *friends*~a little + *sugar*~few / little = *deyarli yo‘q*|A few va a little “ozgina bor”. A siz few va little “juda kam, yetmaydi”.|I have *a few* friends here.=Bu yerda bir nechta do‘stim bor.~There’s *little* hope.=Umid juda kam.|Add _ salt.>a little>a few>many~I know _ words in French.>a few>a little>much
Some, any va o‘lchovlar|some + *bo‘lishli*~any + *inkor, savol*~a piece of / a bottle of / a slice of|Sanalmaydigan narsani sanash uchun idish yoki bo‘lak aytiladi. Taklif va iltimosda some ishlatiladi.|Would you like *some* tea?=Choy ichasizmi?~We haven’t got *any* bread.=Nonimiz yo‘q.~a *piece of* advice=bitta maslahat|There isn’t _ juice.>any>some>a~I ate two _ of bread.>slices>slice>breads`,
e:`I need some informations.|I need some *information*.|*Information* sanalmaydi, -s olmaydi.
How much apples do you want?|How *many* apples do you want?|Olma sanaladi, demak *many*.
The news are bad.|The news *is* bad.|*News* oxirida -s bo‘lsa ham, birlikda keladi.`,
a:`There isn’t _ sugar in my tea.|much|many/few|2
Could you give me _ advice?|some|an/many|1
Your luggage _ very heavy.|is|are/were|1
I’ve got _ minutes, so we can talk.|a few|a little/much|3
Have you got _ brothers or sisters?|any|much/a|4
She bought two _ of bread.|loaves|loaf/breads|4
There was so _ traffic that we were late.|much|many/few|2
Only _ students passed. The test was very hard.|a few|a little/little|3`,
b:`How _ people came to the party? (nechta)|many||2
How _ time do we have? (qancha)|much||2
There isn’t _ milk left, so I’ll go to the shop.|any/much||4
Money _ not everything.|is|be|1
I’d like a _ of water, please. I’m thirsty. (stakan)|glass||4
We need a _ more chairs. Two or three will be enough.|few||3
He speaks a _ English, only simple words.|little||3
My hair _ too long. I need a haircut.|is|be|1`,
c:`How much money do you need?=Senga qancha pul kerak?|2
There are not many cars today.=Bugun mashinalar ko‘p emas.|2
Can I have some more tea?=Yana choy olsam bo‘ladimi?|4
The information was very useful.=Ma’lumot juda foydali edi.|1
I only have a few minutes. // I have only a few minutes.=Atigi bir necha daqiqam bor.|3`,
d:`We have no eggs.|We haven’t got _ eggs.|any||4
There are a lot of tourists here. Is that true?|Are there _ tourists here?|many|MANY|2
He gave me some useful tips.|He gave me some useful _.|advice|ADVICE|1
What is the price of these shoes?|How _ these shoes?|much are|MUCH|2
Not much milk is left, but it’s enough.|There is only _ milk left.|a little|LITTLE|3`},
14:{name:"Articles",uz:"Artikllar: a, an, the yoki hech narsa",g:"the",
i:"Birinchi marta aytilsa a, ikkinchi marta yoki hammaga ma’lum bo‘lsa the.",
v:["tf",`I saw *a* dog in the park.|*The* dog was very friendly.|Birinchi marta: a. Endi qaysi it ekani ma’lum: the`],
r:`A va an|a + *undosh tovush: a book, a university*~an + *unli tovush: an egg, an hour*|Bittadan biri yoki birinchi marta aytilgan narsa, shuningdek kasb. Harfga emas, tovushga qarang.|She’s *an* engineer.=U muhandis.~I waited for *an* hour.=Bir soat kutdim.|He’s _ honest man.>an>a>the~My aunt is _ doctor.>a>the>–
The|the + *ma’lum, yagona narsa*~the + *best / first / same*|Qaysi biri ekani ma’lum yoki dunyoda bitta: the sun, the moon. Orttirma daraja va tartib son bilan ham the.|Close *the* door, please.=Eshikni yoping.~*The* sun is hot today.=Bugun quyosh issiq.|It’s _ best film ever.>the>a>an~Look at _ moon!>the>a>–
Artiklsiz|– + *umuman: Dogs are clever*~– + *ovqatlanish, sport, til, fan*|Umuman olingan narsalar, nonushta-tushlik, sport va tillar artikl olmaydi.|*Children* like games.=Bolalar o‘yinni yaxshi ko‘radi.~We have *lunch* at one.=Soat birda tushlik qilamiz.|I love _ music.>–>the>a~She plays _ tennis.>–>the>a
Joy nomlari|– *Uzbekistan, Paris, Lake Sevan*~the *UK, the USA*~the + *daryo, okean, tog‘ tizmasi*|Davlat, shahar, ko‘cha va ko‘l artiklsiz. Daryo, dengiz, tog‘ tizmasi va ko‘plikdagi davlat the oladi.|*The* Nile is in *Africa*.=Nil Afrikada.~He lives in *the* USA.=U AQShda yashaydi.|_ Pacific is an ocean.>The>A>–~We flew to _ France.>–>the>a
Go to school, play the piano|go to + *school / bed / work*~play + *the piano*|O‘z vazifasi uchun borsangiz, artikl yo‘q: go to school (o‘qigani). Cholg‘u asbobi the oladi.|I go to *school* by bus.=Maktabga avtobusda boraman.~She plays *the guitar*.=U gitara chaladi.|He went to _ bed at ten.>–>the>a~Can you play _ violin?>the>a>–`,
e:`He is doctor.|He is *a* doctor.|Kasb oldidan *a* yoki *an* kerak.
I like the football.|I like *football*.|Sport turi artikl olmaydi.
She is a best student.|She is *the* best student.|Orttirma daraja *the* bilan keladi.`,
a:`She wants to be _ actress.|an|a/the|1
There’s _ university near my house.|a|an/–|1
Who was _ first person in space?|the|a/–|2
I have _ breakfast at half past seven.|–|the/a|3
We sailed down _ Danube.|the|a/–|4
My little brother goes to _ school on foot.|–|the/a|5
I read a book and saw a film. _ book was better.|The|A/An|2
In general, _ cats sleep a lot.|–|The/A|3`,
b:`It takes _ hour to get there.|an||1
Can you play _ piano?|the||5
_ Earth goes round the sun.|the||2
He works as _ waiter in a small cafe.|a||1
This is _ most interesting book I’ve ever read.|the||2
We spent our holiday in _ USA.|the||4
I’ve got _ idea! Let’s go to the zoo.|an||1
There’s a man at the door. _ man wants to see you.|the||2`,
c:`She is the best player here.=U bu yerdagi eng yaxshi o‘yinchi.|2
My mother is an English teacher.=Onam ingliz tili o‘qituvchisi.|1
We usually have dinner at seven.=Odatda soat yettida kechki ovqat yeymiz.|3
The Amazon is a very long river.=Amazonka juda uzun daryo.|4
He is learning to play the guitar.=U gitara chalishni o‘rganyapti.|5`,
d:`My uncle’s job is to fly planes.|My uncle is _.|a pilot|PILOT|1
No river in Africa is longer than the Nile.|The Nile is _ river in Africa.|the longest|LONG|2
Her job is to design buildings.|She is _.|an architect|ARCHITECT|1
She is a pianist.|She _.|plays the piano/can play the piano|PIANO|5
No student in our class is as tall as Aziz.|Aziz is _ student in our class.|the tallest|TALL|2`},
16:{name:"Pronouns and possessive determiners",uz:"Olmoshlar: I, me, my, mine, myself",g:"my",
i:"Joyiga qarab shakl o‘zgaradi: ega, to‘ldiruvchi yoki egalik.",
v:["tf",`This is *my* book.|This book is *mine*.|Ot bor: my. Ot yo‘q: mine`],
r:`Ega va to‘ldiruvchi|*I / he / she / we / they* + fe’l~fe’l yoki predlog + *me / him / her / us / them*|Fe’ldan oldin I, he, she. Fe’l yoki predlogdan keyin me, him, her.|*She* helped *me*.=U menga yordam berdi.~Come with *us*.=Biz bilan yur.|I saw _ yesterday.>him>he>his~_ are my friends.>They>Them>Their
Egalik|*my / your / her / our / their* + ot~*mine / yours / hers / ours / theirs* (otsiz)|Ot oldidan my, your, her. Ot aytilmasa mine, yours, hers. Bularda apostrof yo‘q.|That’s *our* car.=Bu bizning mashina.~That car is *ours*.=U mashina bizniki.|Is this pen _?>yours>your>you~_ bag is red.>Her>Hers>She
Its va it’s|its + *ot* = uning~it’s = *it is / it has*|Its egalikni bildiradi, it’s esa qisqartma.|The dog hurt *its* leg.=It oyog‘ini og‘ritib oldi.~*It’s* cold today.=Bugun sovuq.|The cat drank _ milk.>its>it’s>it~_ a lovely day.>It’s>Its>It
O‘zlik olmoshlari|I – *myself*, you – *yourself / yourselves*~he – *himself*, she – *herself*~we – *ourselves*, they – *themselves*|Ish egasining o‘ziga qaytsa yoki “o‘zi, yordamsiz” degan ma’noda. By myself = yolg‘iz o‘zim.|I cut *myself*.=O‘zimni kesib oldim.~She made it *by herself*.=Buni u o‘zi qildi.|He taught _ to cook.>himself>hisself>him~We enjoyed _ at the party.>ourselves>us>ourself`,
e:`Me and Ali went home.|Ali and *I* went home.|Ega bo‘lib kelsa, *I* ishlatiladi.
This book is my.|This book is *mine*.|Ot aytilmasa, *mine*.
The dog is eating it’s food.|The dog is eating *its* food.|Egalikda apostrof yo‘q.`,
a:`Lola and _ are going to the cinema.|I|me/my|1
Is this umbrella _ or Dilnoza’s?|yours|your/you|2
The company changed _ name last year.|its|it’s/it|3
Be careful with that knife or you’ll cut _.|yourself|you/yourselves|4
Our house is smaller than _.|theirs|their/them|2
Can you give this to _, please?|her|she/hers|1
The children dressed _ this morning.|themselves|theirselves/them|4
_ been a long day.|It’s|Its/It|3`,
b:`I bought this for my brother. Do you think _ will like it?|he||1
Those aren’t my shoes. _ are black. (meniki)|mine||2
She looked at _ in the mirror.|herself||4
We painted the house by _. Nobody helped us.|ourselves||4
My parents love _ new flat. (ularning)|their||2
I called Ali, but I couldn’t hear _ well.|him||1
Every country has _ own flag.|its||3
I hurt _ when I fell off my bike.|myself||4`,
c:`This bag is not mine.=Bu sumka meniki emas.|2
She lives by herself.=U yolg‘iz o‘zi yashaydi.|4
Their garden is bigger than ours.=Ularning bog‘i biznikidan katta.|2
He taught himself to swim.=U suzishni o‘zi o‘rganib oldi.|4
They invited us to their party.=Ular bizni bazmiga taklif qilishdi.|1`,
d:`This is my jacket.|This jacket _.|is mine|MINE|2
He was alone when he built the boat.|He built the boat by _.|himself||4
Does this car belong to you?|Is this car _?|yours||2
We had a great time at the party.|We enjoyed _ at the party.|ourselves||4
That dog belongs to them.|That dog _.|is theirs|THEIRS|2`},
17:{name:"Relative clauses",uz:"Aniqlovchi gaplar: who, which, that",g:"who",
i:"Ikki qisqa gapni bittaga ulaymiz va kim yoki nima haqida gapirayotganimizni aniqlaymiz.",
v:["tf",`I know a girl. *She* sings.|I know a girl *who* sings.|She o‘rniga who keladi, takror bo‘lmaydi`],
r:`Who, which, that|odam + *who / that*~narsa + *which / that*|Odam uchun who, narsa va hayvon uchun which. That ikkalasiga ham mos.|The man *who* called was my uncle.=Qo‘ng‘iroq qilgan kishi tog‘am edi.~This is the bag *that* I bought.=Bu men olgan sumka.|The boy _ won is my friend.>who>which>whose~I like films _ make me laugh.>which>who>where
Whose, where, when|odam + *whose* + ot~joy + *where* + ega~vaqt + *when* + ega|Whose “…ning” degani, where joy, when vaqt uchun.|That’s the girl *whose* dad is a pilot.=Bu dadasi uchuvchi bo‘lgan qiz.~This is the house *where* I was born.=Bu men tug‘ilgan uy.|I know a boy _ mum is a singer.>whose>who>who’s~That’s the cafe _ we met.>where>which>who
Tushib qolishi mumkin|bag + (that) + *I bought*~man + who + *called* (tushmaydi)|Keyin yangi ega (I, she, they) kelsa, who, which, that tushib qolishi mumkin. Darhol fe’l kelsa, tushmaydi.|The film (that) *we saw* was great.=Biz ko‘rgan film ajoyib edi.~The girl *who lives* here is nice.=Bu yerda yashaydigan qiz yaxshi.|The book _ was good.>I read>I read it>which read~The man _ here is kind.>who works>works>he works
Vergulli gaplar|ism, + *who / which* …, + davomi|Shunchaki qo‘shimcha ma’lumot vergul bilan ajratiladi. Bu yerda that ishlatilmaydi.|My aunt, *who* lives in Khiva, is a doctor.=Xolam, u Xivada yashaydi, shifokor.~Our car, *which* is old, still works.=Mashinamiz eski bo‘lsa ham, hali yuradi.|Tashkent, _ is the capital, is big.>which>that>who~My dad, _ loves tea, is a cook.>who>that>which`,
e:`The man which lives here is a doctor.|The man *who* lives here is a doctor.|Odam uchun *who*.
This is the book that I bought it.|This is the book that I bought.|*That* kitobni bildiryapti, *it* takror bo‘ladi.
The house where is old is ours.|The house *which* is old is ours.|Keyin fe’l kelsa, *which*. *Where* dan keyin ega keladi.`,
a:`The woman _ teaches us is from London.|who|which/whose|1
This is the shop _ I bought my shoes.|where|which/who|2
Do you know anyone _ car is red?|whose|who/who’s|2
My brother, _ is ten, plays chess very well.|who|that/which|4
The phone _ I bought is already broken.|which|who/where|1
The cake _ was delicious.|you made|you made it/who you made|3
Do you remember the day _ we first met?|when|which/where|2
The Nile, _ is in Africa, is very long.|which|that/who|4`,
b:`The people _ live next door are very noisy.|who/that||1
Is this the key _ opens the front door?|which/that||1
That’s the park _ we used to play.|where||2
I have a friend _ father is an astronaut.|whose||2
Mr Karimov, _ teaches maths, is leaving.|who||4
Summer is the time _ we travel most.|when/that||2
Our cat, _ is twelve, sleeps all day.|which/who||4
A baker is someone _ makes bread.|who/that||1`,
c:`The girl who sits here is Lola.=Bu yerda o‘tiradigan qiz Lola.|1
This is the town where I was born.=Bu men tug‘ilgan shahar.|2
The film we watched was boring.=Biz ko‘rgan film zerikarli edi.|3
I met a man whose son is famous.=O‘g‘li mashhur bo‘lgan bir kishini uchratdim.|2
The bus that goes there is late.=U yerga boradigan avtobus kechikyapti.|1`,
d:`I met a boy. His sister is an actress.|I met a boy _ is an actress.|whose sister|WHOSE|2
We stayed in a hotel. It was cheap.|The hotel _ was cheap.|where we stayed/we stayed in/that we stayed in/which we stayed in/we stayed at/that we stayed at/which we stayed at|STAYED|3
A man phoned you. He is waiting outside.|The man _ you is waiting outside.|who phoned/that phoned|PHONED|1
She wrote a letter. It was very long.|The letter _ was very long.|she wrote/that she wrote/which she wrote|WROTE|3
That is the school. My mother works there.|That is the school _ works.|where my mother|WHERE|2`},
19:{name:"Modals 1: ability, permission, advice",uz:"Modal fe’llar: qobiliyat, ruxsat, maslahat",g:"can",
i:"Modal fe’ldan keyin har doim oddiy fe’l: to ham, -s ham yo‘q.",
v:["tf",`She *swims* well.|She *can swim* well.|Modaldan keyin -s tushadi`],
r:`Qobiliyat|hozir: can / can’t + *swim*~o‘tgan: could / couldn’t + *swim*~kelasi: will be able to + *swim*|Can “qila olaman”, could “ilgari qila olardim”. Bir martalik muvaffaqiyat uchun was able to.|I *can* swim.=Men suza olaman.~She *could* read at four.=U to‘rt yoshida o‘qiy olardi.~We *were able to* escape.=Qochib qutula oldik.|He _ speak three languages.>can>cans>can to~I _ ride a bike when I was five.>could>can>am able to
Ruxsat|Can / Could / May + I + *go*~You + can / can’t + *go*|Ruxsat so‘rashda can oddiy, could muloyim, may rasmiy.|*May* I come in?=Kirsam maylimi?~You *can’t* park here.=Bu yerga mashina qo‘yish mumkin emas.|_ I use your phone, please?>Could>Should>Will to~You _ smoke in here. It’s forbidden.>can’t>couldn’t>may
Maslahat|should / shouldn’t + *go*~ought + *to* + go~had better + *go*|Should va ought to “…gan ma’qul”. Had better kuchliroq: aks holda yomon bo‘ladi.|You *should* see a doctor.=Shifokorga ko‘rinishingiz kerak.~You *ought to* rest.=Dam olganing ma’qul.~We’*d better* hurry.=Shoshilganimiz ma’qul.|You _ eat so many sweets.>shouldn’t>shouldn’t to>don’t should~You ought _ more.>to sleep>sleep>sleeping`,
e:`She can to drive.|She can *drive*.|Modaldan keyin *to* qo‘yilmaydi.
You should to rest.|You should *rest*.|Faqat *ought* dan keyin *to* keladi.
He cans swim.|He *can* swim.|Modal fe’l -s olmaydi.`,
a:`_ you play the guitar when you were ten?|Could|Can/May|1
You look ill. You _ go to bed.|should|can to/ought|3
Excuse me, _ I open the window?|may|should to/am|2
I’m sorry, I _ come tomorrow. I’m busy.|can’t|couldn’t/shouldn’t to|1
We _ better leave now or we’ll miss the bus.|had|have/should|3
One day people will _ live on the moon.|be able to|can/could|1
You _ to apologise to her.|ought|should/had better|3
You _ use your phone during the exam. It’s against the rules.|can’t|couldn’t/may|2`,
b:`My sister _ read when she was only three. (qila olardi)|could/was able to||1
You _ drive so fast. It’s dangerous. (maslahat, inkor)|shouldn’t/should not||3
I hope I’ll be _ to visit you next summer.|able||1
You ought _ your teeth twice a day.|to brush|brush|3
It’s cold. You’d better _ a coat.|wear|wear|3
Dad says I _ borrow his car tonight. I’m so happy! (ruxsat)|can/may||2
He _ find his keys, so he waited outside. (qila olmadi)|couldn’t/could not/wasn’t able to/was not able to||1
What do you think I should _?|do|do|3`,
c:`You should drink more water.=Ko‘proq suv ichishing kerak.|3
Could I borrow your pen?=Ruchkangizni olib tursam bo‘ladimi?|2
I could not sleep last night.=Kecha uxlay olmadim.|1
We had better go home now.=Endi uyga ketganimiz ma’qul.|3
She will be able to walk soon.=U yaqinda yura oladi.|1`,
d:`I advise you to see a dentist.|You _ see a dentist.|should/ought to/had better|SHOULD|3
It is possible for me to help you tomorrow.|I _ help you tomorrow.|will be able to/am able to|ABLE|1
Is it OK if I sit here?|_ here?|can I sit/may I sit/could I sit|SIT|2
It’s a bad idea to eat late.|You _ eat late.|shouldn’t/should not|SHOULD|3
He didn’t know how to swim.|He _ swim.|couldn’t/could not|COULD|1`},
20:{name:"Modals 2: obligation, probability, possibility",uz:"Modal fe’llar: majburiyat va taxmin",g:"must",
i:"Must ikki xil: “shart” va “aniq shunday bo‘lsa kerak”. Gapning mazmuni farqlab beradi.",
v:["tf",`You *mustn’t* go. (taqiq)|You *don’t have to* go. (ixtiyoriy)|Eng ko‘p adashtiriladigan juftlik`],
r:`Majburiyat|must + *go*~have to / has to + *go*~o‘tgan: had to + *go*|Must o‘zimiz his qilgan burch, have to tashqi qoida. O‘tgan zamonda faqat had to.|I *must* call Mum.=Onamga qo‘ng‘iroq qilishim kerak.~He *has to* wear a uniform.=U forma kiyishi shart.~We *had to* wait.=Kutishimizga to‘g‘ri keldi.|She _ get up early for work.>has to>have to>must to~Yesterday I _ stay at home.>had to>must>have to
Taqiq va zarur emas|mustn’t + *go* = mumkin emas~don’t have to / needn’t + *go* = shart emas|Mustn’t taqiqlaydi. Don’t have to esa “xohlasang qil, majbur emassan”.|You *mustn’t* touch it. It’s hot.=Unga tegma. Issiq.~You *don’t have to* pay. It’s free.=To‘lash shart emas. Bepul.|It’s Sunday. I _ get up early.>don’t have to>mustn’t>haven’t to~You _ tell anyone! It’s a secret.>mustn’t>don’t have to>needn’t
Ishonchli taxmin|must + *be* = aniq shunday~can’t + *be* = bo‘lishi mumkin emas|Dalilga qarab xulosa qilamiz. Buning inkori mustn’t emas, can’t.|He’s yawning. He *must be* tired.=U esnayapti. Charchagan bo‘lsa kerak.~That *can’t be* true!=Bu rost bo‘lishi mumkin emas!|The lights are on. They _ be at home.>must>can’t>mustn’t~She’s only ten. She _ be a doctor!>can’t>must>might
Ehtimol|may / might / could + *be*|Aniq bilmasak: “balki, ehtimol”. Inkori may not yoki might not.|It *might* rain later.=Keyinroq yomg‘ir yog‘ishi mumkin.~She *may* be at school.=U maktabda bo‘lishi mumkin.|I’m not sure, but I _ come.>might>must>can’t~Take a coat. It _ be cold.>could>can’t>mustn’t`,
e:`I must go to the doctor yesterday.|I *had to* go to the doctor yesterday.|*Must* ning o‘tgan zamoni *had to*.
She have to work today.|She *has to* work today.|*She* bilan *has to*.
You mustn’t come if you’re busy.|You *don’t have to* come if you’re busy.|Taqiq emas, majbur emaslik.`,
a:`You _ wear a seat belt in the car. It’s the law.|have to|has to/must to|1
There’s no school tomorrow, so we _ do homework tonight.|don’t have to|mustn’t/haven’t to|2
You _ swim here. There are sharks!|mustn’t|don’t have to/needn’t|2
He has three houses. He _ be rich.|must|can’t/mustn’t|3
I _ go to the party, but I’m not sure yet.|might|must/can’t|4
We _ walk home last night because there was no bus.|had to|must/have to|1
That _ be Sardor. He’s in Paris this week.|can’t|mustn’t/must|3
_ you have to wear a uniform at your school?|Do|Must/Are|1`,
b:`My father _ to work last Saturday.|had|have|1
You _ make noise in the library. It’s not allowed. (taqiq)|mustn’t/must not/can’t/cannot||2
She _ to bring anything. We have enough food.|doesn’t have/does not have|not / have|2
Nobody is answering. They _ be out. I’m sure.|must||3
Take an umbrella. It _ rain, but I’m not certain.|might/may/could||4
You’ve just eaten! You _ be hungry again!|can’t/cannot/can not||3
Kamola _ to look after her brother every evening.|has|have|1
Did you _ to wait long?|have|have|1`,
c:`You must not touch that wire.=U simga tegishing mumkin emas.|2
She has to get up early.=U erta turishi kerak.|1
He must be at home now.=U hozir uyda bo‘lsa kerak.|3
We did not have to pay.=To‘lashimiz shart bo‘lmadi.|2
It might snow this evening.=Bugun kechqurun qor yog‘ishi mumkin.|4`,
d:`It isn’t necessary to book a table.|You _ to book a table.|don’t have/do not have/don’t need/do not need|HAVE|2
I’m sure she is tired.|She _ tired.|must be|MUST|3
It is possible that he is ill.|He _ ill.|might be/may be/could be|MIGHT|4
It was necessary for us to leave early.|We _ leave early.|had to|HAD|1
I’m sure this isn’t the right road.|This _ the right road.|can’t be/cannot be/can not be|CAN’T|3`},
22:{name:"Modals 3: the modal perfect",uz:"O‘tmish haqida taxmin va afsus",g:"have V3",
i:"Modal + have + V3. O‘tgan ish haqida taxmin qilamiz yoki afsuslanamiz.",
v:["tf",`He *must be* tired. (hozir)|He *must have been* tired. (o‘tgan)|be → have been`],
r:`Aniq xulosa|must + have + *V3* = aniq shunday bo‘lgan~can’t / couldn’t + have + *V3* = bo‘lishi mumkin emas|Dalilga qarab o‘tmish haqida ishonch bilan xulosa qilamiz.|The road is wet. It *must have rained*.=Yo‘l ho‘l. Yomg‘ir yog‘gan bo‘lsa kerak.~She *can’t have seen* us.=U bizni ko‘rgan bo‘lishi mumkin emas.|I can’t find my key. I _ it.>must have lost>must lose>must lost~He was with me. He can’t _ it.>have stolen>stole>has stolen
Ehtimol|might / may / could + have + *V3*|Balki shunday bo‘lgandir, aniq bilmaymiz.|He *might have missed* the bus.=Avtobusga kechikkan bo‘lishi mumkin.~They *could have got* lost.=Ular adashib qolgan bo‘lishi mumkin.|She’s late. She may _ the time.>have forgotten>forgotten>has forgotten~I’m not sure. He _ have gone home.>might>can’t>should
Afsus va tanqid|should + have + *V3* = kerak edi~shouldn’t + have + *V3* = kerak emas edi|To‘g‘ri ish qilinmagan. Ought to have ham xuddi shu ma’noda.|I *should have studied* more.=Ko‘proq o‘qishim kerak edi.~You *shouldn’t have told* her.=Unga aytmasliging kerak edi.|I feel sick. I _ so much cake.>shouldn’t have eaten>shouldn’t eat>must have eaten~You _ me! I was worried.>should have called>should called>should has called
Imkon bor edi|could + have + *V3*|Imkoniyat bor edi, lekin foydalanilmadi.|We *could have won*, but we were lazy.=Yutishimiz mumkin edi, lekin dangasalik qildik.~I *could have helped* you!=Senga yordam bera olardim-ku!|You _ me. I was free.>could have asked>can ask>could asked~He could have _ a doctor.>become>became>becoming`,
e:`You should have went.|You should have *gone*.|*Have* dan keyin uchinchi shakl.
He must has left.|He must *have* left.|Modaldan keyin har doim *have*, *has* emas.
I should of called.|I should *have* called.|Eshitilishi o‘xshash, lekin *of* emas, *have*.`,
a:`Nobody answered. They _ out.|must have gone|must go/must have went|1
I’m so tired today. I _ to bed earlier.|should have gone|should go/must have gone|3
He _ the exam. He didn’t answer any questions!|can’t have passed|must have passed/should have passed|1
Where’s Aziz? – I don’t know. He _ the bus.|might have missed|should have missed/can’t miss|2
You _ me about the party! Now it’s too late.|should have told|must have told/should told|3
We _ a taxi, but we decided to walk.|could have taken|can’t have taken/could took|4
You _ shouted at him. He was only trying to help.|shouldn’t have|mustn’t have/shouldn’t|3
The ground is white. It must have _ in the night.|snowed|snow/snowing|1`,
b:`I can’t find my phone. I must _ it on the bus.|have left|leave|1
You were rude. You shouldn’t _ that.|have said|say|3
She could _ a singer, but she chose to be a teacher.|have been/have become|be|4
They aren’t here yet. They might _ lost.|have got/have gotten|get|2
It can’t _ Lola you saw. She’s in Rome.|have been|be|1
I should _ a coat. I’m freezing!|have brought|bring|3
He knows everything! Someone must _ him.|have told|tell|1
Don’t worry. They may _ the train and be on the way.|have caught|catch|2`,
c:`You should have told me earlier.=Menga ertaroq aytishing kerak edi.|3
She must have forgotten the meeting.=U yig‘ilishni unutgan bo‘lsa kerak.|1
He might have gone home already. // He might have already gone home. // He might already have gone home.=U allaqachon uyga ketgan bo‘lishi mumkin.|2
We could have stayed longer.=Uzoqroq qolishimiz mumkin edi.|4
They cannot have seen us there.=Ular bizni u yerda ko‘rgan bo‘lishi mumkin emas.|1`,
d:`I’m sure he took the wrong bus.|He _ the wrong bus.|must have taken|TAKEN|1
It was a mistake to buy this car.|I _ this car.|shouldn’t have bought/should not have bought|BOUGHT|3
Perhaps she left early.|She _ early.|might have left/may have left/could have left|LEFT|2
I’m sure they didn’t win.|They _.|can’t have won/cannot have won/couldn’t have won/could not have won|WON|1
I’m sorry I didn’t listen to you.|I _ to you.|should have listened/ought to have listened|LISTENED|3`},
23:{name:"Questions, question tags, indirect questions",uz:"Savollar, “shunday emasmi?” va muloyim savol",g:"?",
i:"To‘g‘ri savolda yordamchi fe’l oldinga chiqadi, muloyim savolda esa joyiga qaytadi.",
v:["tf",`Where *is the bank*?|Could you tell me where *the bank is*?|Muloyim savolda tartib oddiy gapdek`],
r:`Savol tuzish|so‘roq so‘z + *yordamchi* + *ega* + fe’l|Do, does, did, is, have, can egadan oldin turadi. How long, how often, how much ham shu tartibda.|What *do you* want?=Nima xohlaysan?~Where *has she* gone?=U qayerga ketdi?|Where _?>do you live>you live>do live you~When _ the film start?>does>is>do
Ega haqidagi savol|Who / What + *fe’l*~(do, does, did yo‘q)|Javob gapning egasi bo‘lsa, do yoki did kerak emas.|*Who called* you?=Senga kim qo‘ng‘iroq qildi?~Who *did you call*?=Sen kimga qo‘ng‘iroq qilding?|Who _ this cake?>made>did make>did made~What _ here last night?>happened>did happen>was happen
Question tags|gap (+), + *inkor tag?*~gap (–), + *bo‘lishli tag?*|“Shunday emasmi?” Gap bo‘lishli bo‘lsa, tag inkor; gap inkor bo‘lsa, tag bo‘lishli.|You like tea, *don’t you*?=Choyni yoqtirasan, shunday emasmi?~She isn’t here, *is she*?=U bu yerda emas, to‘g‘rimi?|It’s cold, _?>isn’t it>is it>doesn’t it~You can’t swim, _?>can you>can’t you>do you
Maxsus taglar|I’m …, + *aren’t I?*~Let’s …, + *shall we?*~Open …, + *will you?*|Uchta istisno. Nobody, never, nothing bo‘lsa, gap inkor hisoblanadi.|I’m late, *aren’t I*?=Kechikdim, shundaymi?~Let’s go, *shall we*?=Ketdik, xo‘pmi?|Let’s eat, _?>shall we>will we>don’t we~He never listens, _?>does he>doesn’t he>is he
Muloyim savollar|Could you tell me + *so‘roq so‘z* + *ega* + *fe’l*~Do you know + *if* + *ega* + *fe’l*|Do, does, did tushadi. So‘roq so‘z bo‘lmasa, if yoki whether qo‘yiladi.|Do you know where *he lives*?=U qayerda yashashini bilasizmi?~Could you tell me *if* it’s open?=Ochiqmi, ayta olasizmi?|Do you know what time _?>it is>is it>it~Can you tell me _ he is coming?>if>do>that if`,
e:`Where you are going?|Where *are you* going?|Savolda yordamchi fe’l egadan oldin turadi.
Can you tell me where is the station?|Can you tell me where the station *is*?|Muloyim savol ichida oddiy tartib.
You are ready, are you?|You are ready, *aren’t you*?|Gap bo‘lishli, tag inkor bo‘ladi.`,
a:`What time _ get up?|do you|you/are you|1
Who _ the window yesterday?|broke|did break/did broke|2
You haven’t seen my keys, _?|have you|haven’t you/did you|3
Let’s watch a film, _?|shall we|don’t we/will you|4
Could you tell me where _?|the toilet is|is the toilet/does the toilet|5
Do you know _ this bus goes to the airport?|if|does/do|5
She lives in Navoi, _?|doesn’t she|isn’t she/does she|3
How long _ here?|have you been|you have been/you are|1`,
b:`They won the match, _ they?|didn’t||3
How often _ your dentist?|do you visit/do you see|you / visit|1
You aren’t angry, _ you?|are||3
Who _ you that ring? It’s beautiful!|gave|give|2
I’m your best friend, _ I?|aren’t/am not||4
Do you know what time the shop _?|closes|close|5
Where _ they go last weekend?|did|do|1
Nobody called, _ they?|did||4`,
c:`What did you do last night?=Kecha kechqurun nima qilding?|1
Who told you about the party?=Bazm haqida senga kim aytdi?|2
Could you tell me what this means?=Bu nimani anglatishini ayta olasizmi?|5
Do you know if she is married?=U turmush qurganmi, bilasizmi?|5
How many books have you read?=Nechta kitob o‘qigansiz?|1`,
d:`Where does she work?|Do you know where _?|she works|WORKS|5
Is he at home?|Could you tell me _ at home?|if he is/whether he is|IF|5
I think you are from Bukhara. Am I right?|You are from Bukhara, _?|aren’t you|AREN’T|3
Someone wrote this song. Do you know the name?|Who _ this song?|wrote|WROTE|2
How much does it cost?|Can you tell me how much _?|it costs|COSTS|5`},
25:{name:"So and such, too and enough",uz:"Shunchalik, haddan tashqari, yetarli",g:"so",
i:"To‘rt so‘z, to‘rt joy. Keyin nima kelishiga qarang.",
v:["tf",`The film was *so good*.|It was *such a good film*.|Ot bor bo‘lsa, so emas, such`],
r:`So va such|so + *sifat / ravish*~such + (a / an) + *sifat* + *ot*~so + *many / much* + ot|So yolg‘iz sifat bilan, such sifat + ot bilan.|You’re *so* kind!=Siz shunday mehribonsiz!~It was *such a* nice day.=Shunday yaxshi kun edi.|She’s _ clever.>so>such>such a~They are _ nice people.>such>so>such a
So … that, such … that|so + *sifat* + that + *natija*~such + *a … ot* + that + *natija*|Sabab va natija: “shunchalik …ki”.|I was *so* tired *that* I fell asleep.=Shunchalik charchagan edimki, uxlab qoldim.~It was *such* a cold day *that* we stayed in.=Kun shunchalik sovuq ediki, uyda qoldik.|It was so hot _ we went swimming.>that>than>too~It was _ a good book that I read it twice.>such>so>too
Too|too + *sifat* + (for me) + *to V*~too + *much / many* + ot|Keragidan ortiq, natijasi salbiy. Very bilan adashtirmang.|The tea is *too* hot to drink.=Choy ichib bo‘lmaydigan darajada issiq.~There are *too many* cars.=Mashinalar haddan ortiq ko‘p.|He’s _ young to drive.>too>so>enough~I ate _ sweets.>too many>too much>too
Enough|*sifat* + enough + to V~enough + *ot*|Sifatdan keyin, otdan esa oldin turadi.|She’s *old enough* to vote.=U ovoz berishga yetarlicha katta.~We have *enough time*.=Vaqtimiz yetarli.|He isn’t _ to be a model.>tall enough>enough tall>too tall enough~Have we got _?>enough chairs>chairs enough of>too chairs`,
e:`It was so a good film.|It was *such* a good film.|*A* + sifat + ot bo‘lsa, *such*.
I’m not enough old.|I’m not *old enough*.|*Enough* sifatdan keyin keladi.
This box is too heavy that I can’t lift it.|This box is *so* heavy that I can’t lift it.|*That* bilan *so* keladi. Yoki: *too heavy to lift*.`,
a:`It was _ a boring lesson!|such|so/too|1
The music was _ loud that we couldn’t talk.|so|such/too|2
I’m _ tired to go out tonight.|too|so/enough|3
Is the water _ to swim in?|warm enough|enough warm/too warm enough|4
There are _ mistakes in your essay. Write it again.|too many|too much/too|3
They are _ lovely children.|such|so/such a|1
We haven’t got _ money for a taxi.|enough|too/so|4
It was such a long queue _ we went home.|that|than/so|2`,
b:`The box was _ heavy for me to carry.|too||3
It was _ an interesting story that I couldn’t stop reading.|such||2
She spoke _ quietly that nobody heard her.|so||2
You aren’t old _ to drive.|enough||4
There’s too _ salt in this soup.|much||3
I’ve never met _ nice people before.|such||1
This coffee is too hot _.|to drink|drink|3
Why are you _ angry with me?|so||1`,
c:`It was such a beautiful song.=Bu shunday chiroyli qo‘shiq edi.|1
He is too short to play basketball.=Basketbol o‘ynash uchun uning bo‘yi juda past.|3
She is not strong enough to win.=U yutish uchun yetarlicha kuchli emas.|4
I was so happy that I cried.=Shunchalik xursand edimki, yig‘lab yubordim.|2
There are too many people here.=Bu yerda odam haddan tashqari ko‘p.|3`,
d:`The film was so sad that I cried.|It was _ sad film that I cried.|such a|SUCH|2
He is too young to vote.|He isn’t _ to vote.|old enough|ENOUGH|4
The bag isn’t cheap enough for me to buy.|The bag is _ for me to buy.|too expensive|EXPENSIVE|3
It was such a good meal that we ate everything.|The meal was _ we ate everything.|so good that/so good|SO|2
The tea is so hot that I can’t drink it.|The tea is _ to drink.|too hot|TOO|3`},
26:{name:"Comparatives and superlatives",uz:"Qiyoslash: kattaroq, eng katta",g:"-er",
i:"Qisqa so‘zga -er va -est, uzun so‘zga more va most.",
v:["tf",`*tall* → *taller* → the *tallest*|*useful* → *more useful* → the *most useful*|Qisqa so‘z: qo‘shimcha. Uzun so‘z: more / most`],
r:`Qiyosiy daraja|qisqa: *taller* + than~-y: *happier* + than~uzun: more + *expensive* + than|“…dan ko‘ra …roq”. Bir unli va bir undosh bilan tugasa, undosh ikkilanadi: big → bigger.|She’s *taller than* me.=U mendan baland.~This is *more useful than* that.=Bu undan foydaliroq.|Today is _ than yesterday.>hotter>more hot>hoter~Gold is _ than silver.>more expensive>expensiver>most expensive
Orttirma daraja|the + *tallest*~the + most + *expensive*|“Eng …”. The shart. Guruh va joy uchun in yoki of keladi.|It’s *the biggest* city *in* the country.=Bu mamlakatdagi eng katta shahar.~He’s *the most famous* of all.=U hammasidan mashhur.|She’s the _ girl in the class.>funniest>funnier>most funny~It’s the _ film I’ve seen.>most exciting>excitingest>more exciting
Istisnolar|good – *better* – the best~bad – *worse* – the worst~far – *further* – the furthest~much – *more* – the most, little – *less* – the least|Bularni yodlash kerak. More better deyilmaydi.|My English is *better* now.=Ingliz tilim hozir yaxshiroq.~That was the *worst* day.=O‘sha kun eng yomoni edi.|Your idea is _ than mine.>better>gooder>more good~It’s the _ hotel in town.>worst>baddest>worse
As … as|as + *tall* + as = teng~not as + *tall* + as = unchalik emas~much / a bit + *taller*|As … as orasida oddiy daraja turadi. Farqni kuchaytirish uchun much, ozgina uchun a bit.|He’s *as tall as* his dad.=Uning bo‘yi dadasi bilan teng.~It’s *not as cold as* yesterday.=Bugun kechagidek sovuq emas.~She’s *much* older.=U ancha katta.|I’m not as _ as you.>fast>faster>fastest~This is _ cheaper.>much>very>more
Ravishlar|more + *carefully* + than~*harder / faster / earlier* + than|-ly bilan tugagan ravish more oladi. Hard, fast, early, late esa -er oladi. Well → better.|Drive *more slowly*!=Sekinroq hayda!~She works *harder than* me.=U mendan ko‘proq ishlaydi.|Please speak _.>more clearly>clearlier>more clear~He ran _ than the others.>faster>more fast>fastlier`,
e:`He is more taller than me.|He is *taller* than me.|*More* va *-er* birga kelmaydi.
She is the most tall girl.|She is the *tallest* girl.|Qisqa sifat *-est* oladi.
My car is as faster as yours.|My car is as *fast* as yours.|*As … as* orasida oddiy daraja.`,
a:`My bag is _ than yours.|heavier|more heavy/heavyer|1
This is the _ lesson in the book.|easiest|most easy/easier|2
The weather is getting _. It rained all week.|worse|badder/worst|3
Silver isn’t as _ as gold.|expensive|more expensive/most expensive|4
She sings _ than her sister.|more beautifully|more beautiful/beautifuller|5
A plane is _ faster than a train.|much|very/more|4
What’s the _ mountain in the world?|highest|higher/most high|2
He plays chess _ than I do.|better|gooder/more well|3`,
b:`Our new flat is _ than the old one.|bigger|big|1
It was the _ day of my life!|happiest|happy|2
This exercise is _ than the last one.|more difficult|difficult|1
I live _ from school than you do.|further/farther|far|3
Yesterday was the _ day of the year. It was minus twenty.|coldest|cold|2
You should drive _ in the rain.|more carefully|carefully|5
This is the _ film I’ve ever seen. I hated it!|worst|bad|3
I got up _ than usual today.|earlier|early|5`,
c:`He is as tall as his father.=Uning bo‘yi otasi bilan teng.|4
This is the oldest house here.=Bu yerdagi eng eski uy shu.|2
My phone is better than yours.=Mening telefonim senikidan yaxshiroq.|3
It is not as easy as it looks.=Bu ko‘ringanidek oson emas.|4
She is more patient than me.=U mendan sabrliroq.|1`,
d:`Ali is taller than Aziz.|Aziz isn’t _ Ali.|as tall as|AS|4
No city in the country is bigger than Tashkent.|Tashkent is _ city in the country.|the biggest|BIGGEST|2
The bus is cheaper than the train.|The train is _ the bus.|more expensive than|EXPENSIVE|1
I’ve never read a better book.|This is _ book I’ve ever read.|the best|BEST|3
Lola and Nodira are the same age.|Lola is _ Nodira.|as old as|OLD|4`},
28:{name:"Conditionals 1: zero, first, second",uz:"Shart gaplar: agar … bo‘lsa",g:"if",
i:"Uch daraja: har doim shunday, bo‘lishi mumkin, shunchaki xayol.",
v:["tf",`If I *have* time, I *will help*. (mumkin)|If I *had* time, I *would help*. (xayol)|Bir zamon orqaga: have → had, will → would`],
r:`Zero: har doim|if + *present simple*, + *present simple*|Tabiat qonuni yoki doimiy haqiqat. If o‘rniga when ham bo‘ladi.|If you *heat* ice, it *melts*.=Muzni qizdirsangiz, eriydi.~If I *drink* coffee, I *don’t sleep*.=Qahva ichsam, uxlamayman.|If you mix red and blue, you _ purple.>get>would get>got~Plants die if they _ water.>don’t get>won’t get>didn’t get
First: bo‘lishi mumkin|if + *present simple*, + will / can / may + *V*|Kelajakda chindan bo‘lishi mumkin. If dan keyin will yo‘q.|If it *rains*, we *will stay* at home.=Yomg‘ir yog‘sa, uyda qolamiz.~I’*ll call* you if I *need* help.=Yordam kerak bo‘lsa, qo‘ng‘iroq qilaman.|If you hurry, you _ the bus.>will catch>would catch>caught~If she _ late, we’ll start.>is>will be>would be
Second: xayol|if + *past simple*, + would / could + *V*~If I *were* you, + I would …|Hozir yoki kelajakda real bo‘lmagan holat. O‘tgan zamon shakli, lekin ma’no hozir haqida.|If I *had* wings, I *would fly*.=Qanotim bo‘lsa, uchar edim.~If I *were* you, I’*d* apologise.=O‘rningda bo‘lsam, uzr so‘rardim.|If I won a million, I _ a house.>would buy>will buy>bought~If I _ you, I’d take it.>were>am>will be
Unless|unless + *bo‘lishli fe’l* = if + *not*|“…masa”. Unless o‘zi inkor, shuning uchun not qo‘shilmaydi.|You’ll fail *unless* you *study*.=O‘qimasang, yiqilasan.~*Unless* it *rains*, we’ll go.=Yomg‘ir yog‘masa, boramiz.|We’ll be late _ we run.>unless>if>when~Unless you _, she won’t know.>tell her>don’t tell her>won’t tell her`,
e:`If it will rain, I will stay at home.|If it *rains*, I will stay at home.|*If* dan keyin *will* kelmaydi.
If I would have money, I would travel.|If I *had* money, I would travel.|*If* qismida *would* emas, past simple.
Unless you don’t study, you’ll fail.|Unless you *study*, you’ll fail.|*Unless* o‘zi inkor.`,
a:`If you _ water to 100 degrees, it boils.|heat|will heat/heated|1
If we don’t leave now, we _ the train.|will miss|would miss/missed|2
If I _ rich, I would travel all the time.|were|am/would be|3
I won’t go to the party _ you come too.|unless|without/except|4
What would you do if you _ a wallet in the street?|found|find/would find|3
If you _ hungry later, there’s some soup.|get|will get/would get|2
If she knew the answer, she _ us.|would tell|will tell/told|3
Ice _ if you leave it in the sun.|melts|would melt/melted|1`,
b:`If I see Aziz tomorrow, I _ him the news.|will tell|tell|2
If I _ you, I would see a doctor.|were/was|be|3
If people don’t eat, they _.|die|die|1
We’ll have a picnic if the weather _ nice.|is|be|2
If he lived nearer, we _ him more often.|would see/could see|see|3
You won’t pass unless you _ harder.|work/study|work|4
If I _ his number, I’d call him. But I don’t know it.|knew/had|know|3
If you _ me your address, I’ll send you a card.|give|give|2`,
c:`If I were you, I would wait.=O‘rningda bo‘lsam, kutardim.|3
I will help you if I can.=Qo‘limdan kelsa, yordam beraman.|2
You will be late unless you run.=Yugurmasang, kechikasan.|4
What would you do without phones?=Telefonlarsiz nima qilar edingiz?|3
If you heat ice, it melts.=Muzni qizdirsang, eriydi.|1`,
d:`I don’t have a car, so I walk to work.|If I _ a car, I wouldn’t walk to work.|had|HAD|3
You should tell the truth.|If I were you, I _ the truth.|would tell|TELL|3
If you don’t hurry, you’ll miss the bus.|You’ll miss the bus _ hurry.|unless you|UNLESS|4
Give me your bag and I’ll carry it.|If you give me your bag, I _ it.|will carry|CARRY|2
She can’t come because she is ill.|If she _ ill, she could come.|weren’t/wasn’t/were not/was not|WEREN’T|3`},
29:{name:"Conditionals 2: third",uz:"O‘tmishni o‘zgartirib bo‘lmaydi: agar o‘shanda …",g:"if had",
i:"Bo‘lib o‘tgan ish haqida: boshqacha bo‘lganida nima bo‘lardi?",
v:["tf",`I *didn’t study*. I *failed*.|If I *had studied*, I *would have passed*.|Haqiqatning teskarisi aytiladi`],
r:`Third conditional|if + *had V3*, + would have + *V3*|O‘tmishda bo‘lmagan holat va uning xayoliy natijasi.|If you *had called*, I *would have come*.=Qo‘ng‘iroq qilganingda, kelgan bo‘lardim.~If it *had rained*, we *would have stayed* in.=Yomg‘ir yoqqanida, uyda qolgan bo‘lardik.|If I had known, I _ you.>would have told>would tell>had told~If she _ earlier, she’d have caught the bus.>had left>has left>would have left
Inkor shakl|if + *hadn’t V3*, + wouldn’t have + *V3*|Haqiqatda bo‘lgan ish inkor bilan aytiladi, bo‘lmagan ish esa bo‘lishli.|If he *hadn’t helped*, we *wouldn’t have finished*.=U yordam bermaganida, tugatmagan bo‘lardik.|If we hadn’t got lost, we _ late.>wouldn’t have been>wouldn’t be>hadn’t been~I wouldn’t have fallen if I _ careful.>had been>was>would be
Could have, might have|if + had V3, + could / might have + *V3*|Aniq emas, imkoniyat yoki ehtimol bo‘lsa, would o‘rniga could yoki might.|If I had had time, I *could have helped*.=Vaqtim bo‘lganida, yordam bera olardim.~If he’d trained, he *might have won*.=Mashq qilganida, balki yutgan bo‘lardi.|If we’d run, we might _ the train.>have caught>caught>catch~If I’d had money, I _ it.>could have bought>can buy>could bought`,
e:`If I would have known, I would have come.|If I *had known*, I would have come.|*If* qismida *would* bo‘lmaydi.
If she had asked, I would helped.|If she had asked, I would *have helped*.|*Would have* + V3.
If I had saw him, I would have said hello.|If I had *seen* him, I would have said hello.|*Had* dan keyin uchinchi shakl.`,
a:`If you _ me, I would have helped you.|had asked|asked/would have asked|1
We wouldn’t have missed the plane if we _ earlier.|had left|left/would leave|2
If I had seen the car, I _ the road.|wouldn’t have crossed|wouldn’t cross/hadn’t crossed|2
She might have won if she _ harder.|had trained|trained/has trained|3
If they had invited me, I _ there.|would have gone|would go/had gone|1
If he hadn’t worn a seat belt, he _ badly hurt.|could have been|can be/could be been|3
What _ if you had lost your passport?|would you have done|would you do/had you done|1
If the alarm hadn’t rung, I _ up.|wouldn’t have woken|wouldn’t wake/hadn’t woken|2`,
b:`If we had taken a map, we _ lost.|wouldn’t have got/would not have got/wouldn’t have gotten/would not have gotten|not / get|2
If I _ about the test, I would have studied.|had known|know|1
She would have come if you _ her.|had invited/had asked|invite|1
If it _ so cold, we would have gone swimming.|hadn’t been/had not been|not / be|2
If he had driven slowly, the accident _.|wouldn’t have happened/would not have happened|not / happen|2
I _ you a card if I had remembered your birthday.|would have sent/could have sent/might have sent|send|1
If you had listened, you _ what to do.|would have known/might have known|know|1
We could have won if our best player _ injured.|hadn’t been/had not been/hadn’t got/had not got|not / be|3`,
c:`I would have called if I had known.=Bilganimda qo‘ng‘iroq qilgan bo‘lardim.|1
If you had asked, I would have helped.=So‘raganingda yordam bergan bo‘lardim.|1
We would not have won without you.=Sensiz yutmagan bo‘lardik.|2
She could have died in that accident.=U o‘sha avariyada halok bo‘lishi mumkin edi.|3
What would you have said to him?=Sen unga nima degan bo‘larding?|1`,
d:`I didn’t know it was your birthday, so I didn’t buy a present.|If I _ it was your birthday, I would have bought a present.|had known|KNOWN|1
She failed because she didn’t study.|If she had studied, she _.|wouldn’t have failed/would not have failed|FAILED|2
We got wet because we didn’t have an umbrella.|If we had had an umbrella, we _ wet.|wouldn’t have got/would not have got/wouldn’t have gotten/would not have gotten/wouldn’t have been/would not have been|HAVE|2
You didn’t tell me, so I didn’t come.|I would have come if _ me.|you had told|TOLD|1
He was late because he missed the bus.|If he _ the bus, he wouldn’t have been late.|hadn’t missed/had not missed/had caught|MISSED|2`},
31:{name:"Reported speech",uz:"O‘zlashtirma gap: u … dedi",g:"said",
i:"Birovning gapini o‘z so‘zimiz bilan yetkazamiz: zamon bir qadam orqaga ketadi.",
v:["tf",`“I *am* tired,” she said.|She said (that) *she was* tired.|I → she, am → was`],
r:`Zamon orqaga|am / is → *was*~do → *did*~did, have done → *had done*~will → *would*, can → *could*, must → *had to*|Said yoki told o‘tgan zamonda bo‘lsa, ichki fe’l ham bir qadam orqaga suriladi.|“I *like* it.” → He said he *liked* it.=U yoqishini aytdi.~“I’*ll* call.” → She said she *would* call.=U qo‘ng‘iroq qilishini aytdi.|“I’m ill.” He said he _ ill.>was>is>has been~“I can swim.” She said she _ swim.>could>can>will
Say va tell|say + (that) …~tell + *kimga* + (that) …|Tell dan keyin albatta odam keladi, say dan keyin esa darhol odam kelmaydi (say to sb mumkin).|He *said* he was busy.=U bandligini aytdi.~He *told me* he was busy.=U menga bandligini aytdi.|She _ me she was hungry.>told>said>spoke~He _ that he was sorry.>said>told>talked
Olmosh va egalik|I → *he / she*~my → *his / her*~you → *I / me*, we → *they*|Kim kimga gapirayotganiga qarab olmosh o‘zgaradi.|“*I* love *my* job.” → She said *she* loved *her* job.=U ishini yaxshi ko‘rishini aytdi.|“I lost my key.” Ali said he had lost _ key.>his>my>her~“We’re ready.” They said _ were ready.>they>we>you
Vaqt va joy so‘zlari|today → *that day*, yesterday → *the day before*~tomorrow → *the next day*, now → *then*~here → *there*, this → *that*, ago → *before*|Gap boshqa kuni va boshqa joyda yetkazilsa, bu so‘zlar ham o‘zgaradi.|“I’ll come *tomorrow*.” → He said he would come *the next day*.=U ertasi kuni kelishini aytdi.|“I’m busy today.” She said she was busy _.>that day>the day before>then day~“I live here.” He said he lived _.>there>here>then`,
e:`She said me she was tired.|She *told* me she was tired.|Odam aytilsa, *tell*.
He said that he will come.|He said that he *would* come.|*Will* orqaga surilib *would* bo‘ladi.
Ali said I was hungry. (Ali och)|Ali said *he* was hungry.|Olmosh ham o‘zgaradi.`,
a:`“I live in Khiva.” He said he _ in Khiva.|lived|live/has live|1
Madina _ me that she was leaving.|told|said/spoke|2
“I have finished.” She said she _.|had finished|has finish/finishes|1
“We’ll win.” They said they _ win.|would|will be/had|1
“I saw him yesterday.” She said she had seen him _.|the day before|tomorrow/the next day|4
He _ that the film was boring.|said|told/told to|2
“My dog is ill.” Aziz said that _ dog was ill.|his|my/her|3
“I must go.” He said he _ go.|had to|must to/has|1`,
b:`“I am happy.” → She said she _ happy.|was|be|1
“I don’t like fish.” → He told me he _ fish.|didn’t like/did not like|not / like|1
“I’ll help you.” → Lola said she _ me.|would help|help|1
“I’m reading.” → He said he _.|was reading|read|1
“I can’t come.” → She told us she _.|couldn’t come/could not come|not / come|1
“We bought a car.” → They said they _ a car.|had bought/bought|buy|1
“I’ll call you tomorrow.” → He said he would call me the _ day.|next/following||4
“I’ve lost my bag.” → She said she had lost _ bag.|her||3`,
c:`She told me that she was tired.=U menga charchaganini aytdi.|2
He said he would call me later.=U keyinroq qo‘ng‘iroq qilishini aytdi.|1
They said they had already eaten. // They said they had eaten already.=Ular allaqachon ovqatlanganini aytishdi.|1
Ali said that he could drive.=Ali mashina hayday olishini aytdi.|1
She told us not to worry.=U bizga xavotir olmang dedi.|2`,
d:`“I am going home,” said Aziz.|Aziz said that he _ home.|was going|GOING|1
“I will be late,” she said to me.|She told me she _ late.|would be|BE|1
“I have never been to Rome,” he said.|He said he _ to Rome.|had never been|NEVER|1
“I need your help,” she said to me.|She said she needed _.|my help|HELP|3
“We are leaving tomorrow,” they said.|They said they were leaving _.|the next day/the following day/the day after|DAY|4`},
32:{name:"Reported questions, orders, requests",uz:"Savol, buyruq va iltimosni yetkazish",g:"asked",
i:"Savol yetkazilganda savol bo‘lmay qoladi: tartib oddiy gapdek, so‘roq belgisi yo‘q.",
v:["tf",`“Where *do you live*?”|He asked me where *I lived*.|do tushadi, tartib: ega + fe’l`],
r:`Wh- savollar|asked + (me) + *where / what / when* + *ega* + *fe’l*|Do, does, did tushadi va zamon bir qadam orqaga ketadi.|“What *do you want*?” → She asked me what *I wanted*.=U nima xohlashimni so‘radi.|He asked me where I _.>worked>did work>do work~She asked what time _.>it was>was it>is it
Ha / yo‘q savollari|asked + (me) + *if / whether* + *ega* + *fe’l*|So‘roq so‘z bo‘lmasa, if yoki whether qo‘yiladi.|“*Are you* OK?” → He asked *if I was* OK.=U yaxshimisan deb so‘radi.|She asked me _ I liked tea.>if>that>do~He asked if I _ swim.>could>can to>did could
Buyruq|told + *kimga* + *to V*~told + *kimga* + *not to V*|Tell bilan. Inkorda not to dan oldin keladi.|“*Sit* down!” → She told us *to sit* down.=U bizga o‘tiring dedi.~“*Don’t* shout!” → He told me *not to shout*.=U menga baqirma dedi.|Mum told me _ my room.>to tidy>tidy>tidying~He told us _ late.>not to be>to not being>don’t be
Iltimos|asked + *kimga* + *to V*~asked + *kimga* + *not to V*|Please, can you, could you bo‘lsa, ask + kimga + to.|“Can you *help* me?” → She asked me *to help* her.=U mendan yordam so‘radi.|He asked me _ the door.>to close>close>if close~She asked us _ noise.>not to make>don’t make>to not making`,
e:`He asked me where did I live.|He asked me where I *lived*.|*Did* tushadi, tartib oddiy.
She asked me that I was ready.|She asked me *if* I was ready.|Ha / yo‘q savoli *if* bilan yetkaziladi.
He told me don’t run.|He told me *not to run*.|Inkor buyruq: *not to* + fe’l.`,
a:`She asked me what my name _.|was|is it/did|1
He asked _ I had seen the film.|if|that/did|2
The teacher told us _ our books.|to open|open/opening|3
Dad told me _ the stove.|not to touch|don’t touch/to not touching|3
She asked me where _ from.|I was|was I/did I|1
I asked him _ me a hand.|to give|give/if give|4
They wanted to know _ we were coming or not.|whether|that/what|2
He asked me when the shop _.|opened|did open/open|1`,
b:`“Where do you live?” → He asked me where I _.|lived|live|1
“Close the window!” → She told me _ the window.|to close|close|3
“Are you married?” → He asked her _ she was married.|if/whether||2
“Don’t be late!” → Mum told us _ late.|not to be|not / be|3
“What are you doing?” → She asked me what I _.|was doing|do|1
“Can you help me, please?” → He asked me _ him.|to help|help|4
“Did you enjoy the film?” → She asked if I _ the film.|had enjoyed/enjoyed|enjoy|2
“Will you come?” → They asked if I _.|would come|come|2`,
c:`She asked me where I worked.=U qayerda ishlashimni so‘radi.|1
He asked if I was hungry.=U ochmisan deb so‘radi.|2
The doctor told me to rest.=Shifokor menga dam oling dedi.|3
They asked us not to smoke.=Ular bizdan chekmaslikni so‘rashdi.|4
I asked him what time it was.=Men undan soat necha bo‘lganini so‘radim.|1`,
d:`“Do you speak English?” he asked me.|He asked me _ English.|if I spoke/whether I spoke|SPOKE|2
“Stop talking!” said the teacher.|The teacher told us _ talking.|to stop|STOP|3
“Please don’t tell anyone,” she said to me.|She asked me _ anyone.|not to tell|TELL|4
“How old are you?” she asked me.|She asked me how old _.|I was|WAS|1
“Can you wait outside, please?” he asked us.|He asked us _ outside.|to wait|WAIT|4`},
34:{name:"Direct and indirect objects",uz:"Kimga nimani: ikki to‘ldiruvchi",g:"to / for",
i:"“Menga kitob berdi” gapini ikki xil tartibda aytish mumkin.",
v:["tf",`She gave *a book* *to me*.|She gave *me* *a book*.|Odam oldinga chiqsa, to tushadi`],
r:`Ikki tartib|fe’l + *kimga* + *nimani*~fe’l + *nimani* + to / for + *kimga*|Odam oldinda bo‘lsa, predlog yo‘q. Narsa oldinda bo‘lsa, to yoki for kerak.|He sent *me* a letter.=U menga xat yubordi.~He sent a letter *to me*.=U menga xat yubordi.|Give _ the keys.>me>to me>for me~She showed the photo _ us.>to>for>at
To bilan|give / send / show / tell / lend / offer / teach / write + *nimani* + *to* + kimga|Narsa birovga yetib borsa, to.|I lent my bike *to* Sardor.=Velosipedimni Sardorga berib turdim.~She teaches English *to* children.=U bolalarga ingliz tili o‘rgatadi.|I sent an email _ my boss.>to>for>at~He offered his seat _ her.>to>for>with
For bilan|buy / make / cook / find / get / save + *nimani* + *for* + kimga|Ish birov uchun, uning foydasiga qilinsa, for.|I bought a present *for* Mum.=Onamga sovg‘a oldim.~He made tea *for* us.=U bizga choy damlab berdi.|She cooked dinner _ me.>for>to>at~Can you find a chair _ him?>for>to>with
Majhul nisbatda|kim + was given + *nima*~nima + was given + *to kim*|Ikkala to‘ldiruvchi ham ega bo‘la oladi, ko‘pincha odam.|I *was given* a prize.=Menga sovrin berishdi.~The prize *was given to* me.=Sovrin menga berildi.|She _ a job.>was offered>offered to>was offer~The letter was sent _ me.>to>for>by`,
e:`He gave to me a book.|He gave *me* a book.|Odam oldinda bo‘lsa, *to* qo‘yilmaydi.
She bought a gift to her son.|She bought a gift *for* her son.|*Buy* bilan *for*.
Explain me the rule.|Explain the rule *to me*.|*Explain* va *say* faqat *to* bilan: *explain something to somebody*.`,
a:`Could you pass _ the salt?|me|to me/for me|1
I’ll make a sandwich _ you.|for|to/at|3
My uncle taught chess _ me.|to|for/with|2
We were _ free tickets.|given|gave/giving|4
Show _ your new phone!|us|to us/for us|1
Lola told a funny story _ the children.|to|for/at|2
Can you explain this word _ me?|to|for/–|2
Mum bought _ a new coat.|me|to me/for me|1`,
b:`I wrote a long letter _ my cousin.|to||2
He cooked a delicious meal _ his family.|for||3
Please lend your dictionary _ me.|to||2
She got a glass of water _ the old man.|for||3
I _ a watch for my birthday last year. (menga berishdi)|was given|give|4
Can you save a seat _ me?|for||3
The money was given _ a hospital.|to||4
He showed his passport _ the officer.|to||2`,
c:`She sent me a postcard.=U menga otkritka yubordi.|1
He bought flowers for his wife.=U xotiniga gul oldi.|3
Can you lend me some money?=Menga biroz pul berib tura olasizmi?|1
I gave the keys to my brother.=Kalitlarni akamga berdim.|2
We were shown the new house.=Bizga yangi uyni ko‘rsatishdi.|4`,
d:`He gave me his address.|He gave his address _.|to me|TO|2
She made me a cake.|She made a cake _.|for me|FOR|3
I sent a message to him.|I _ a message.|sent him|HIM|1
They offered her a better job.|She _ a better job.|was offered|OFFERED|4
Dad bought a bike for us.|Dad _ a bike.|bought us|US|1`},
35:{name:"wish",uz:"Koshki: orzu va afsus",g:"wish",
i:"Real hayot boshqacha, biz esa boshqasini xohlaymiz. Shuning uchun zamon orqaga suriladi.",
v:["tf",`I *don’t have* a car.|I wish I *had* a car.|Haqiqatning teskarisi va bir zamon orqaga`],
r:`Hozir haqida|wish + *past simple*~wish + *were / could*|Hozirgi holatdan norozi bo‘lsak. Be uchun were ko‘proq mos.|I wish I *knew* the answer.=Koshki javobni bilsam.~I wish I *were* taller.=Koshki bo‘yim balandroq bo‘lsa.~I wish I *could* fly.=Koshki ucha olsam.|I wish I _ a brother.>had>have>will have~I wish I _ drive.>could>can>will
O‘tmish haqida|wish + *had V3*|Bo‘lib o‘tgan ishdan afsuslansak.|I wish I *had studied* harder.=Koshki ko‘proq o‘qigan bo‘lsam.~I wish I *hadn’t said* that.=Koshki buni aytmagan bo‘lsam.|I wish I _ my phone yesterday.>hadn’t lost>didn’t lose>haven’t lost~She wishes she _ to the party last week.>had gone>went>has gone
Birovdan norozilik|wish + *boshqa odam / narsa* + *would V*|Boshqa birovning odati jahlimizni chiqarsa. O‘zimiz haqimizda would ishlatilmaydi.|I wish you *would listen*!=Koshki quloq solsang!~I wish it *would stop* raining.=Koshki yomg‘ir to‘xtasa.|I wish he _ shouting.>would stop>stops>will stop~I wish you _ so much noise.>wouldn’t make>won’t make>don’t make
If only|if only + *wish bilan bir xil zamon*|I wish ning kuchliroq shakli.|*If only* I *had* more time!=Qaniydi vaqtim ko‘proq bo‘lsa!~*If only* I *had listened*!=Qaniydi quloq solgan bo‘lsam!|If only I _ rich!>were>am>will be~If only we _ earlier yesterday!>had left>leave>have left`,
e:`I wish I have a dog.|I wish I *had* a dog.|*Wish* dan keyin zamon orqaga suriladi.
I wish I can swim.|I wish I *could* swim.|*Can* → *could*.
I wish I didn’t eat so much last night.|I wish I *hadn’t eaten* so much last night.|O‘tmish haqida *had* + V3.`,
a:`I wish I _ in a big city. My village is boring.|lived|live/will live|1
I wish I _ that expensive jacket last week.|hadn’t bought|didn’t buy/don’t buy|2
I wish you _ interrupt me all the time!|wouldn’t|won’t/don’t|3
If only I _ speak French!|could|can/will|4
She wishes she _ taller.|were|is/will be|1
I wish it _ raining. I want to go out.|would stop|stops/had stop|3
He wishes he _ the truth yesterday.|had told|told/has told|2
If only we _ our umbrellas this morning!|had taken|take/have taken|4`,
b:`I haven’t got a computer. I wish I _ one.|had|have|1
I failed the test. I wish I _ more.|had studied|study|2
I wish I _ where my keys are.|knew|know|1
You’re always late! I wish you _ on time.|would come/came/would be|come|3
It’s so hot. If only it _ cooler.|were/was|be|4
I wish we _ the film last night. It was terrible!|hadn’t watched/had not watched/hadn’t seen/had not seen|not / watch|2
She can’t sing. She wishes she _.|could/could sing|can|1
I wish my brother _ my clothes without asking.|wouldn’t borrow/would not borrow/didn’t borrow/did not borrow|not / borrow|3`,
c:`I wish I had more free time.=Koshki bo‘sh vaqtim ko‘proq bo‘lsa.|1
I wish you would help me.=Koshki menga yordam bersang.|3
She wishes she had stayed at home.=U uyda qolmaganidan afsusda.|2
If only I could sing well!=Qaniydi yaxshi kuylay olsam!|4
I wish I had not told him.=Koshki unga aytmagan bo‘lsam.|2`,
d:`I’m sorry I don’t speak Spanish.|I wish I _ Spanish.|spoke/could speak|SPOKE|1
I regret selling my bike.|I wish I _ my bike.|hadn’t sold/had not sold|SOLD|2
Please stop singing! It’s annoying.|I wish you _ singing.|would stop|STOP|3
It’s a pity you aren’t here.|I wish you _ here.|were/was|WERE|1
I regret not learning to swim as a child.|If only I _ to swim as a child!|had learnt/had learned|HAD|4`},
37:{name:"-ing and infinitive",uz:"Fe’ldan keyin: to do yoki doing",g:"to do",
i:"Qaysi shakl kelishini birinchi fe’l hal qiladi. Uchta guruhni ajrating.",
v:["tf",`I *want* *to swim*.|I *enjoy* *swimming*.|Birinchi fe’l tanlaydi`],
r:`To bilan|want / decide / hope / plan / agree / offer / promise / learn / refuse / manage + *to V*|Ko‘pincha reja, niyat, qaror. Sifatdan keyin ham to: easy to learn.|We *decided to stay*.=Qolishga qaror qildik.~It’s *hard to say*.=Aytish qiyin.|I hope _ you soon.>to see>seeing>see~She refused _ me.>to help>helping>help
-ing bilan|enjoy / finish / avoid / mind / suggest / practise / keep / can’t stand + *V-ing*~predlog + *V-ing*|Bu fe’llardan va har qanday predlogdan keyin -ing.|I *enjoy cooking*.=Ovqat pishirishni yoqtiraman.~Thanks *for coming*.=Kelganingiz uchun rahmat.|Do you mind _?>waiting>to wait>wait~She’s good at _.>drawing>draw>to draw
To siz|make / let + *kimni* + *V*~can / must / should + *V*|Make “majbur qilmoq”, let “ruxsat bermoq”. Keyin oddiy fe’l.|My parents *let me stay* up late.=Ota-onam kech yotishimga ruxsat berishadi.~He *made us laugh*.=U bizni kuldirdi.|Dad let me _ his car.>drive>to drive>driving~She made him _.>apologise>to apologise>apologising
Ma’nosi o‘zgaradi|stop + *V-ing* = tashlamoq; stop + *to V* = …ish uchun to‘xtamoq~remember + *to V* = esdan chiqarmaslik; remember + *V-ing* = eslamoq|Remember, forget, stop, try: to bilan oldindagi ish, -ing bilan bo‘lib o‘tgan ish.|*Remember to lock* the door.=Eshikni qulflash esingdan chiqmasin.~I *remember meeting* her.=U bilan tanishganimni eslayman.|He stopped _ years ago. He’s healthy now.>smoking>to smoke>smoke~Don’t forget _ me tonight!>to call>calling>call`,
e:`I enjoy to read.|I enjoy *reading*.|*Enjoy* dan keyin *-ing*.
She made me to cry.|She made me *cry*.|*Make* dan keyin *to* yo‘q.
I’m interested in learn Chinese.|I’m interested in *learning* Chinese.|Predlogdan keyin *-ing*.`,
a:`We decided _ by train.|to travel|travelling/travel|1
I can’t stand _ in queues.|waiting|to waiting/wait|2
My mum doesn’t let me _ out late.|stay|to stay/staying|3
Remember _ the lights when you leave.|to turn off|turning off/turn off|4
He left without _ goodbye.|saying|to say/say|2
Would you like _ a film?|to watch|watching/watch|1
That song always makes me _.|smile|to smile/smiling|3
Have you finished _ your room?|tidying|to tidy/tidy|2`,
b:`She agreed _ us with the project.|to help|help|1
I really enjoy _ to music.|listening|listen|2
My parents made me _ to my aunt.|apologise/apologize|apologise|3
Thank you for _ me.|inviting|invite|2
It’s dangerous _ alone at night.|to walk|walk|1
Dilnoza suggested _ to the museum.|going|go|2
I’ll never forget _ the sea for the first time. It was magical.|seeing|see|4
We hope _ a bigger house next year.|to buy|buy|1`,
c:`She promised to write to me.=U menga yozishga va’da berdi.|1
Would you mind closing the door?=Eshikni yopib yubora olasizmi?|2
They let us use their pool.=Ular basseynidan foydalanishimizga ruxsat berishdi.|3
He is good at telling jokes.=U hazil aytishga usta.|2
Do not forget to call me.=Menga qo‘ng‘iroq qilishni unutma.|4`,
d:`“Let’s go to the cinema,” said Ali.|Ali suggested _ to the cinema.|going|GOING|2
I wasn’t allowed to go out.|My parents didn’t let _ out.|me go|LET|3
I love swimming.|I really enjoy _.|swimming||2
They forced him to tell the truth.|They made _ the truth.|him tell|MADE|3
“I won’t help you,” she said.|She refused _ me.|to help|HELP|1`},
38:{name:"Both, either, neither, so, nor",uz:"Ikkalasi ham, hech qaysi; men ham",g:"both",
i:"Ikki narsa haqida gapirish va qisqa “men ham” deyish.",
v:["tf",`“I *like* tea.” – “*So do I*.”|“I *don’t like* tea.” – “*Neither do I*.”|Bo‘lishli: so. Inkor: neither yoki nor`],
r:`Both|both + *ot (ko‘plik)*~both + *A* + and + *B*~both of + *us / them / the*|“Ikkalasi ham”. Fe’l ko‘plikda.|*Both* films *were* good.=Ikkala film ham yaxshi edi.~*Both* Ali *and* Aziz play chess.=Ali ham, Aziz ham shaxmat o‘ynaydi.|_ my parents are teachers.>Both>Either>Neither~She speaks both English _ French.>and>or>nor
Either va neither|either + *ot (birlik)* = ikkalasidan biri~neither + *ot (birlik)* = hech qaysi|Neither o‘zi inkor, shuning uchun yana not qo‘yilmaydi.|You can take *either* bus.=Ikkala avtobusning biriga chiqsang bo‘ladi.~*Neither* answer is right.=Ikkala javob ham noto‘g‘ri.|_ team won. It was 1–1.>Neither>Both>Either~I don’t like _ of them.>either>neither>both of
Either … or, neither … nor|either + *A* + *or* + *B*~neither + *A* + *nor* + *B*|“Yo A, yo B” va “na A, na B”.|We can *either* walk *or* take a bus.=Yo piyoda yuramiz, yo avtobusga chiqamiz.~He *neither* smokes *nor* drinks.=U na chekadi, na ichadi.|She’s either at home _ at work.>or>nor>and~Neither Ali _ Aziz came.>nor>or>and
Men ham|So + *yordamchi* + *I*~Neither / Nor + *yordamchi* + *I*|Yordamchi fe’l birinchi gapdagiga mos: am, do, did, have, can. Neither bilan nor bir xil.|“I’*m* tired.” – “So *am* I.”=Men charchadim. – Men ham.~“I *can’t* swim.” – “Nor *can* I.”=Suza olmayman. – Men ham.|“I went home.” – “So _ I.”>did>do>went~“I haven’t eaten.” – “Neither _ I.”>have>haven’t>do`,
e:`Neither of them didn’t come.|Neither of them *came*.|*Neither* o‘zi inkor.
“I like it.” “So I do.”|“I like it.” “So *do I*.”|Yordamchi fe’l egadan oldin.
Both of film were good.|*Both films* were good.|*Both* + ko‘plik ot.`,
a:`_ my sisters are married.|Both|Either/Neither|1
Neither my dad _ my mum can drive.|nor|or/and|3
“I don’t eat meat.” – “_ do I.”|Neither|So/Either|4
There are two hotels. _ of them has a pool, so let’s look for another.|Neither|Both/Either|2
You can have _ tea or coffee.|either|neither/both|3
“I’ve seen this film.” – “So _ I.”|have|do/did|4
I couldn’t choose, so I bought _ shirts.|both|either/neither|1
“Which day is better?” – “I don’t mind. _ day is fine.”|Either|Both/Neither|2`,
b:`Both Lola _ Nodira are good at maths.|and||1
“I was late.” – “So _ I.”|was||4
You must either pay _ leave.|or||3
“I can’t cook.” – “Neither _ I.”|can||4
I tried two shops, but _ of them was open.|neither||2
“I love this song!” – “_ do I!”|so||4
He’s ill, so he can _ eat nor sleep.|neither||3
“She didn’t call.” – “_ did he.”|neither/nor||4`,
c:`Both of them live in Samarkand.=Ularning ikkalasi ham Samarqandda yashaydi.|1
Neither of us knew the answer.=Ikkalamiz ham javobni bilmasdik.|2
We can either walk or drive. // We can either drive or walk.=Yo piyoda, yo mashinada borishimiz mumkin.|3
He is neither tall nor short. // He is neither short nor tall.=U na baland, na past.|3
So does my best friend.=Eng yaqin do‘stim ham shunday.|4`,
d:`Ali likes chess and Aziz likes chess too.|_ Aziz like chess.|both Ali and|BOTH|1
Lola didn’t come. Madina didn’t come.|Neither Lola _ came.|nor Madina|NOR|3
I’m hungry and she’s hungry too.|I’m hungry and so _.|is she|SHE|4
I don’t smoke and my brother doesn’t smoke.|I don’t smoke and neither _ brother.|does my|DOES|4
The two books weren’t interesting.|_ books was interesting.|neither of the/neither of these/neither of those|NEITHER|2`},
40:{name:"Connectives",uz:"Bog‘lovchilar: lekin, chunki, shuning uchun",g:"but",
i:"Bog‘lovchidan keyin to‘liq gap keladimi yoki ot? Tanlovni shu hal qiladi.",
v:["tf",`*Although* it was cold, we went out.|*In spite of* the cold, we went out.|Although + gap. In spite of + ot`],
r:`Qarama-qarshilik|although / even though + *ega* + *fe’l*~in spite of / despite + *ot / V-ing*~gap. However, + *gap*|“Garchi, …ga qaramay, biroq”. Although bilan but birga kelmaydi.|*Although* he’s rich, he isn’t happy.=Boy bo‘lsa ham, baxtli emas.~*Despite* the rain, we played.=Yomg‘irga qaramay, o‘ynadik.|_ it was late, she kept working.>Although>Despite>However~We enjoyed it _ the noise.>in spite of>although>because
Sabab|because + *ega* + *fe’l*~because of + *ot*~as / since + *ega* + *fe’l*|Because dan keyin gap, because of dan keyin ot.|I stayed in *because* I was ill.=Kasal bo‘lganim uchun uyda qoldim.~I stayed in *because of* my cold.=Shamollaganim sababli uyda qoldim.|We were late _ the traffic.>because of>because>so~He’s happy _ he won.>because>because of>despite
Natija|sabab, + so + *natija*~sabab. Therefore, / As a result, + *natija*|“Shuning uchun”. Therefore rasmiyroq, yangi gap boshida keladi.|It was hot, *so* we swam.=Issiq edi, shuning uchun suzdik.~He was ill. *Therefore*, he left.=U kasal edi. Shu sababli ketdi.|I was tired, _ I went to bed.>so>because>although~It snowed. _, the school closed.>As a result>Because>Although
Maqsad|to / in order to + *V*~so that + *ega* + can / could / will + *V*|“…ish uchun”. For + fe’l bu yerda xato.|I went out *to buy* bread.=Non olish uchun chiqdim.~I wrote it down *so that* I wouldn’t forget.=Unutmaslik uchun yozib qo‘ydim.|She studies hard _ a doctor.>to become>for become>for to become~Speak up _ I can hear you.>so that>in order to>because of`,
e:`Although it was raining, but we went out.|Although it was raining, *we* went out.|*Although* bor joyda *but* kerak emas.
Despite he was tired, he worked.|*Although* he was tired, he worked.|*Despite* dan keyin gap emas, ot yoki *-ing*.
I went to the shop for buy milk.|I went to the shop *to buy* milk.|Maqsad: *to* + fe’l.`,
a:`_ she was tired, she finished her homework.|Although|Despite/Because of|1
The match was cancelled _ the snow.|because of|because/although|2
I left early _ catch the first bus.|in order to|so that/for|4
He didn’t study, _ he failed.|so|because/although|3
_ being ill, he went to work.|In spite of|Although/Because|1
The hotel was cheap. _, it was very clean.|However|Although/Despite|1
Write it down _ you don’t forget.|so that|in order to/because of|4
_ it’s your birthday, you can choose the film.|Since|Despite/So|2`,
b:`I couldn’t sleep because _ the noise.|of||2
In spite _ the bad weather, we had fun.|of||1
She went to London _ English. (maqsad)|to learn/in order to learn|learn|4
Even _ he is only six, he can read well.|though||1
It was late, _ we went home. (shuning uchun)|so||3
Despite _ hard, he didn’t pass.|working|work|1
I’ll give you my number so _ you can call me.|that||4
The road was icy. As a _, there were many accidents.|result||3`,
c:`Although he is old, he runs fast.=Keksa bo‘lsa ham, tez yuguradi.|1
We stayed home because of the rain.=Yomg‘ir sababli uyda qoldik.|2
She called to say thank you.=U rahmat aytish uchun qo‘ng‘iroq qildi.|4
It was cold so I wore a coat.=Sovuq edi, shuning uchun palto kiydim.|3
He won despite his injury.=Jarohatiga qaramay, u yutdi.|1`,
d:`It was raining, but we played football.|_ raining, we played football.|although it was/though it was/even though it was|ALTHOUGH|1
We were late because the traffic was bad.|We were late _ the bad traffic.|because of|OF|2
I bought a bike because I wanted to get fit.|I bought a bike _ fit.|to get/in order to get/so as to get|GET|4
Although he was ill, he came.|_ being ill, he came.|despite/in spite of|DESPITE|1
I was hungry, so I made a sandwich.|I made a sandwich _ hungry.|because I was/as I was/since I was|BECAUSE|2`},
41:{name:"The causative",uz:"Birovga qildirish: have something done",g:"have it done",
i:"Ishni o‘zimiz qilmaymiz, ustaga yoki boshqa odamga qildiramiz.",
v:["tf",`I *cut* my hair. (o‘zim)|I *had* my hair *cut*. (sartarosh)|have + narsa + V3`],
r:`Have something done|have + *narsa* + *V3*|Ishni birov biz uchun bajaradi. Tartib muhim: avval narsa, keyin V3.|I *have* my car *washed* every week.=Mashinamni har hafta yuvdiraman.~She *had* her photo *taken*.=U rasmga tushdi (birov oldi).|I had my hair _.>cut>cutting>to cut~She has _ every month.>her nails done>done her nails>her nails do
Zamonlar|am having + *it* + V3~had + *it* + V3~will have / going to have + *it* + V3~have had + *it* + V3|Faqat have o‘zgaradi, V3 joyida qoladi. Savol va inkorda do, does, did keladi.|We’*re having* the house *painted*.=Uyimizni bo‘yatyapmiz.~*Did* you *have* it *repaired*?=Uni ta’mirlatdingmi?|They _ their roof repaired now.>are having>are have>have being~Where _ your hair cut?>do you have>have you>are you have
Get something done|get + *narsa* + *V3*|Have bilan bir xil ma’no, og‘zaki nutqda ko‘proq.|I must *get* my eyes *tested*.=Ko‘zimni tekshirtirishim kerak.~He *got* his phone *fixed*.=U telefonini tuzattirdi.|You should get your car _.>checked>check>checking~I need to _ my watch repaired.>get>make>do
Yoqimsiz voqea|had + *narsa* + *stolen / broken*|Biz xohlamagan, lekin boshimizga tushgan hodisa uchun ham shu qolip ishlatiladi.|She *had* her bag *stolen*.=Uning sumkasini o‘g‘irlab ketishdi.|He had his phone _.>stolen>stole>steal~We _ our windows broken in the storm.>had>were>did`,
e:`I had cut my hair at the salon.|I had *my hair cut* at the salon.|Avval narsa, keyin V3.
She had her car to repair.|She had her car *repaired*.|Oxirida uchinchi shakl.
Have you your hair cut every month?|*Do you have* your hair cut every month?|Savol *do* bilan tuziladi.`,
a:`We had our kitchen _ last summer.|painted|paint/painting|1
I’m going to _ my computer repaired.|have|make/be|2
Dilnoza had _ by a professional.|her photo taken|taken her photo/her photo took|1
You should get your teeth _ twice a year.|checked|check/to check|3
He had his passport _ on holiday.|stolen|stole/steal|4
How often do you _ your car serviced?|have|had/having|2
They _ a swimming pool built at the moment.|are having|have/are have|2
I must _ this dress cleaned before the wedding.|get|do/be|3`,
b:`I had my bike _ yesterday.|repaired/fixed|repair|1
She has her hair _ every six weeks.|cut|cut|1
We are having a new door _ this week.|made|make|2
Did you _ your eyes tested last month?|have/get|have|2
He got his jacket _ at the cleaner’s.|cleaned|clean|3
My aunt had her car _ from outside her house.|stolen|steal|4
I will _ the letter translated tomorrow.|have/get|have|2
They have the newspaper _ every morning.|delivered|deliver|1`,
c:`I had my hair cut yesterday.=Kecha sochimni oldirdim.|1
We are having the roof repaired.=Tomni ta’mirlatyapmiz.|2
Where do you have your car washed?=Mashinangizni qayerda yuvdirasiz?|2
She got her ears pierced.=U qulog‘ini teshtirdi.|3
He had his wallet stolen.=Uning hamyonini o‘g‘irlashdi.|4`,
d:`A man painted our house for us.|We _ painted.|had our house|HAD|1
Someone is fixing her laptop for her.|She is _ fixed.|having her laptop/getting her laptop|HAVING|2
The dentist will check my teeth tomorrow.|I _ checked tomorrow.|will have my teeth/am having my teeth/am going to have my teeth|TEETH|2
Someone stole his bike.|He _ stolen.|had his bike|HAD|4
A tailor makes his suits.|He _ made by a tailor.|has his suits/gets his suits|HAS|1`}
};
