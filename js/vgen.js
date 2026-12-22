/* Lug‘at iboralari uchun ko‘p variantli gaplar. Tartib UNITS dagi p, pp, wp ro‘yxati bilan bir xil.
   Qator: javob|gap. {S} ega, {s} gap ichida, {n} he/she, {B} ism, {p} his/her/their, {o} him/her/them, {w} was/were, {a/b/c} variantlar */
const VGEN={
3:{p:`on|{S} {w} tired, but {n} carried _ {working/running/reading/walking}.
out|{S} didn’t want to cook, so {n} ate _ {at a cafe/at a pizza place/in town/with friends}.
up|{S} gave _ {smoking/eating sweets/drinking coffee/fast food} to be healthier.
in|We were {singing/playing/dancing/laughing} and {s} joined _.
off|The referee sent {s} _ for {a bad tackle/fighting/shouting at him/breaking the rules}.
up|{S} took _ {tennis/yoga/chess/photography} as a new hobby {last year/last month/in May}.
down|It was too loud, so {s} turned _ the {music/radio/TV} a little.
up|{S} couldn’t hear the {music/radio/TV/news}, so {n} turned it _.`,
pp:`for|{S} lived in {Paris/Khiva/London/Rome} _ a long time.
for|{S} {painted/danced/sang/played chess} just _ fun, not for money.
in|The phone rang _ the middle of the {match/film/concert/lesson}.
in|{S} arrived just _ time for the {match/film/concert/party}, before it began.
on|{S} watched the {film/concert/cartoon/match} _ DVD at home.
on|{S} felt nervous _ stage in front of {a hundred/two hundred/a thousand/fifty} people.`,
wp:`with|{S} got bored _ the {game/film/book/lesson} after ten minutes.
about|{S} {w} crazy _ {football/chess/jazz/horses} and talked of nothing else.
at|{S} {w} very good _ {tennis/drawing/singing/swimming}.
in|{S} {w} really interested _ {history/music/sport/old cars}.
on|{S} {w} very keen _ {basketball/dancing/classical music/board games}.
with|This {game/song/club/sport} is very popular _ {teenagers/children/students/tourists}.
like|{S} didn’t feel _ {dancing/going out/playing/talking} last night.
to|{S} listened _ {the radio/a song/the band/a concert} in the car.
in|{S} took part _ the {race/competition/concert/match} last week.
by|{S} read a book _ {Agatha Christie/Jules Verne/Jack London/Mark Twain}, {p} favourite writer.
of|{S} {w} a big fan _ {this team/that singer/folk music/the club}.
against|{S} watched a game _ {a strong team/another school/the champions/our rivals}.`,
wf:`ACT|active|{S} {w} very _ and {went running/played tennis/went swimming/danced} every day.
ACT|actor|{B} is a famous _ and has been in {ten/many/three/twenty} films.
ATHLETE|athletic|{S} {w} strong and _, so {n} won the {race/match/cup}.
CHILD|childhood|{S} spent {p} _ in {Paris/Khiva/a small village/London}.
CHILD|children|There were {two/five/ten/twenty} _ in the {park/pool/garden/room}.
COLLECT|collection|{S} had a large _ of {stamps/old coins/toy cars/dolls}.
ENTERTAIN|entertainment|The {hotel/ship/club/town} offers _ like {films and concerts/games and music/dancing and shows}.
HERO|heroic|{S} got a medal for {p} _ {act/fight/rescue}.
MUSIC|musician|{B} is a talented _ who plays the {piano/violin/guitar/drums}.
MUSIC|musical|A {guitar/violin/piano/flute} is a _ instrument.
PLAY|players|There are {eleven/five/six} _ in our {football/basketball/volleyball} team.
SAIL|sailor|{B} worked as a _ on a {big ship/fishing boat/ferry} for {ten/five/six} years.
SING|singer|{B} is a pop _ with a {beautiful/strong/deep/lovely} voice.
SING|song|{S} wrote a new _ about {love/the sea/friendship/home}.`},
6:{p:`out|{S} made a mistake and crossed _ the wrong {word/answer/number/name}.
up|{S} didn’t know the word, so {n} looked it _ in {a dictionary/a big dictionary/an online dictionary}.
out|{S} pointed _ {a mistake/two mistakes/an error/a problem} in my {essay/report/homework/letter}.
out|{S} read _ the {poem/letter/answers/names} so that everybody could hear.
up|{S} got angry and ripped _ the {letter/photo/paper/notes} into small pieces.
out|{S} used a rubber and rubbed _ the {word/answer/picture/number}.
over|{S} turned _ the {page/paper/card/sheet} to see the other side.
down|{S} wrote _ my {address/number/name/email} in {p} notebook.`,
pp:`by|{S} learnt the {poem/song/rules/speech} _ heart and said it without the book.
for|You can visit many cities, _ instance {Khiva/Paris/Rome/London}.
in|_ conclusion, {this method/the plan/the course/the idea} is a good one.
in|{S} said {n} {w} ill. _ fact, {n} {w} at {a party/the cinema/a concert/the beach}.
in|{S} {w} _ favour of {the plan/longer holidays/the new rule/less homework}.
in|_ general, {students/children/teachers/young people} like {games/short lessons/music/films}.`,
wp:`of|{S} {w} capable _ {passing the exam/winning/doing better/learning fast}.
at|{S} {w} very talented _ {drawing/music/languages/maths}.
at/in|The teacher saw {s} cheating _ the {exam/test/quiz}.
with|{S} always confuses {this word/my name/Austria/the first rule} _ {that one/yours/Australia/the second}.
with|After the break, {s} continued _ {p} {work/studies/lesson/story}.
with|{S} couldn’t cope _ so much {homework/work/stress/noise}.
with|{S} helped me _ my {homework/essay/project/maths}.
about|{S} knew a lot _ {history/birds/computers/the stars}.
about|We learnt _ {the planets/ancient Rome/wild animals/healthy food} at school.
in|{S} finally succeeded _ {passing the exam/finding a job/solving the puzzle/learning to drive}.
about/of/on|{S} gave {p} opinion _ the {book/film/plan/course}.
about|{S} asked a question _ the {homework/exam/story/rules}.`,
wf:`BEGIN|beginners|This {English/swimming/dance/chess} class is for _, not for advanced students.
BEGIN|beginning|{S} missed the _ of the {film/lesson/story/exam} because {n} {w} late.
BRAVE|bravery|{S} got a medal for {p} _ in the {fire/war/storm/flood}.
CORRECT|corrections|The teacher made {three/five/many/ten} _ to my {essay/homework/letter/report}.
CORRECT|incorrect|{Two/Three/Five/Six} answers were right and the others were _.
DIVIDE|division|{S} learnt multiplication and _ in {maths/year three/primary school}.
EDUCATE|education|{S} got a good _ at a {famous/small/private/local} school.
INSTRUCT|instructor|{B} is a {driving/ski/swimming/yoga} _ and teaches {ten/five/six} people a day.
INSTRUCT|instructions|{S} read the _ on the {box/exam paper/packet/screen} carefully.
MEMORY|memorise|{S} tried to _ the {poem/new words/phone number/rules} before the test.
REFER|reference|A {dictionary/grammar guide/world atlas} is a useful _ book for {students/teachers/writers}.
SILENT|silence|There was complete _ in the {room/library/hall/class}. Nobody spoke.
SILENT|silently|{S} sat _ in the {corner/library/car/room} and didn’t say a word.
SIMPLE|simplify|The {text/task/exercise/story} is too hard, so we must _ it.`},
9:{p:`in/into|The taxi stopped and {s} got _ {quickly/with two bags/and closed the door/without a word}.
off|{S} got _ the {bus/train/tram/plane} at the {last/next/second/wrong} stop.
on/onto|{S} got _ the {bus/train/tram/plane} just before it left.
out|{S} got _ of the {car/taxi/lift} and walked away.
away|{S} went _ for {a week/the weekend/ten days/a month} and came home on Sunday.
back|{S} forgot {p} {passport/phone/ticket/bag} and went _ home to get it.
off|{S} set _ early {to miss the traffic/because the road was long/before sunrise/to catch the ferry}.
off|The plane took _ at {noon/six o’clock/midnight/nine o’clock} and flew to {Rome/Tokyo/Berlin/Paris}.`,
pp:`by|{S} travelled to {Rome/Khiva/Berlin/Madrid} _ {air/train/bus/car}.
on|There were {two hundred/fifty/ninety/three hundred} passengers _ board the {ship/plane/ferry}.
on|{S} didn’t take the bus. {N} went to {school/work/the market/the station} _ foot.
on|{S} went to {Italy/Turkey/Spain/Japan} _ holiday {last summer/in July/last year}.
on|The {train/bus/plane/ferry} arrived _ schedule, not a minute late.
on|{S} stayed in a {village/hotel/small town/house} _ the coast, near the sea.`,
wp:`to|The {hotel/station/airport/museum} is close _ the {centre/beach/park/river}.
for|{This city/The town/The island/The village} is famous _ its {food/old buildings/beaches/market}.
from|{S} lived far _ the {centre/airport/sea/station}.
for|{S} {w} late _ the {train/meeting/flight/lesson} again.
for|This {road/hotel/trip/boat} isn’t suitable _ {small children/old people/beginners/big families}.
at|{S} arrived _ the {station/airport/hotel/museum} at noon.
in|{S} arrived _ {London/Italy/Tashkent/Spain} two days ago.
about|{S} asked me _ my {trip/journey/holiday/flight}.
for|{S} asked the waiter _ {a menu/some water/the bill/a map}.
at|{S} looked _ the {map/photo/sky/clock} for a minute.
for|{S} prepared _ the {trip/journey/exam/interview} all week.
with|The hotel provided {s} _ {a map/a towel/breakfast/a guide}.
for|{S} waited _ the {bus/train/taxi/plane} for an hour.`,
wf:`ATTRACT|attractive|It’s a very _ {town/beach/village/island} with {lovely/beautiful/old} houses.
ATTRACT|attraction|The {castle/museum/old tower/zoo} is the most popular tourist _ in {the city/the area/town}.
BACK|backwards|{S} took a step _ and {fell/hit the wall/dropped the bag}.
CHOOSE|choice|{S} had a _ between {the train and the bus/tea and coffee/Rome and Paris}.
CHOOSE|chose|Yesterday {s} _ {a hotel near the sea/the red car/the cheaper ticket/a window seat}.
COMFORT|comfortable|The {bed/sofa/seat/chair} was so _ that {s} fell asleep.
COMFORT|uncomfortable|The {seat/bed/chair} was hard and _, so {s} {couldn’t sleep/had a bad back/didn’t relax}.
DEPART|departure|The _ of the {flight/train/ferry} was delayed by {two hours/an hour/ten minutes}.
DIRECT|direction|{S} went in the wrong _ and got lost in the {forest/city/old town/mountains}.
DRIVE|driver|The {bus/taxi/lorry/tram} _ stopped and {s} got in.
FLY|flight|{P} _ to {Rome/Tokyo/Berlin/London} took {three/five/six/nine} hours.
TRAVEL|travellers|Many _ sleep in this {hotel/station/airport/hostel} on their way to {Rome/Khiva/India}.
VISIT|visitors|The {museum/castle/zoo/park} gets {thousands/hundreds} of _ every {day/week/summer}.`},
12:{p:`up|{S} {w} brought _ by {p} {aunt/grandparents/uncle} in {a village/a small town/London}.
out|{S} fell _ with {p} best friend {over money/last week/after a silly joke} and they don’t talk now.
on|{S} got _ well with {p} {classmates/neighbours/cousins/new boss}.
out|{S} went _ with {a doctor/a singer/a student/a dancer} for a year before they got married.
up|{S} grew _ in {a village/Khiva/London/a big family} and moved away at eighteen.
down|{S} promised to help but let me _ {again/badly/at the last minute}.
after|{S} looked _ {the baby/my cat/a sick friend/the children} while I was at work.
up|{S} and {p} partner split _ {last year/after a big argument/in May} and now they live apart.`,
pp:`by|Don’t {travel/eat/walk home/go to the party} _ yourself. Come with {us/me/my friends/the group}!
in|{S} and I have a lot _ common: we both like {chess/old films/animals/jazz}.
in|{S} stayed _ contact with {p} {teacher/old friends/cousins/neighbours} by email.
in|{S} {w} _ love with {a dancer/a doctor/an actor/a neighbour}.
on|It wasn’t an accident. {S} broke the {window/cup/lamp/phone} _ purpose.
on|You can’t {live/travel/work/move that} _ your own. You need a friend.`,
wp:`of|{S} {w} very fond _ {p} {grandparents/cousin/dog/neighbours}.
of|{S} {w} jealous _ {p} {friend’s success/brother/cousin’s new car/sister}.
to|{S} {w} always kind _ {animals/old people/children/new students}.
to|{S} {h} been married _ {a doctor/a teacher/an artist/a pilot} for years.
of|{S} {w} proud _ {p} {son/daughter/team/work}.
for|I admire {s} _ {p} {courage/honesty/patience/hard work}.
for|{S} apologised _ {being late/the noise/the mistake/losing my book}.
about/over|{S} argued with me _ {money/the bill/politics/the car} all evening.
about|{S} really cared _ {p} {family/friends/health/pets}.
about|We chatted _ {old times/our holidays/school/the party} for hours.
about/over|They had an argument _ {money/the housework/the car/the noise}.
with|{S} had a good relationship _ {p} {parents/boss/teacher/brother}.`,
wf:`ABLE|ability|{S} had the _ to {learn languages fast/make friends easily/stay calm/run very fast}.
ABLE|unable|{S} {w} ill and _ to {come/work/walk/travel}.
ADMIRE|admiration|{S} looked at the {dancer/painting/teacher/singer} with great _.
CARE|careful|Be _! The {plate/road/knife/water} is {very hot/really dangerous}.
CARE|careless|{S} made some _ mistakes because {n} didn’t check the {essay/test/letter/answers}.
CONFIDENT|confidence|{S} {w} shy and needed more _ to {speak in class/sing on stage/make friends}.
FORGIVE|forgave|{S} said sorry, so I _ {o} {at once/in the end/last week}.
HONEST|dishonest|It’s _ to {lie to your friends/cheat in exams/steal/keep someone’s wallet}.
HONEST|honesty|I admire {s} for {p} _. {N} never lied {to me/to anyone/about money}.
INTRODUCE|introduction|{S} wrote a short _ to the {book/essay/talk/report}.
LIE|liar|Don’t believe {o}! {N} {w} always a _ {at school/about money/as a child}.
PERSON|personality|{S} had a {friendly/strong/warm/cheerful} _ and everyone liked {o}.
RELATE|relatives|{S} had {ten/many/some/five} _ in {Canada/London/Turkey/Samarkand}: uncles, aunts and cousins.
RELATE|relationship|{S} had a {good/close/difficult/warm} _ with {p} {father/sister/mother/brother}.`},
15:{p:`up|{S} added _ the {prices/numbers/bills/costs} and got the total.
back|{S} went shopping and came _ with {three bags/a new coat/nothing/some shoes}.
away|{S} gave _ {p} old {clothes/books/toys/shoes} for free.
up|Hurry _! The {shop closes/sale ends/bus leaves/bank closes} in {five/ten/two} minutes.
back|{S} borrowed money and paid it _ {a week later/last month/the next day}.
up|{S} saved _ for {a bike/a new phone/a car/a laptop} for a year.
back|The {coat/dress/jacket/shirt} was too small, so {s} took it _ to the shop.
down|{S} took _ the {poster/picture/curtains/old sign} from the wall.`,
pp:`by|{S} paid for the {coat/meal/tickets/shoes} _ credit card.
for|There’s a {flat/house/room/boat} _ rent. It costs {200/300/400} dollars a month.
for|The {house/car/farm/boat} is _ sale. {S} wanted to buy it.
in|The shop doesn’t take cards, so {s} paid _ cash for the {bread/book/hat/gloves}.
in|{S} spent too much and {w} _ debt for {a year/two years/months}.
in|{S} bought an old {car/bike/watch/camera}, but it was _ good condition.`,
wp:`about|{S} {w} wrong _ the {price/date/size/address}. It was not what {n} said.
with|There’s something wrong _ this {phone/watch/radio/lamp}. It doesn’t work.
to|This {wallet/bag/coat/umbrella} belongs _ {s}.
from|{S} borrowed {ten dollars/a pen/a book/a jacket} _ {a friend/a classmate/the neighbours}.
from|{S} bought {a lamp/some fruit/a rug/old coins} _ {a market seller/a small shop/an old man}.
between|{S} had to choose _ {two shirts/the red coat and the blue one/tea and coffee/two cars}.
to/with|{S} compared the {price/size/quality} of this {phone/bag/car} _ that one.
on|After {an hour/ten minutes/a long time}, {s} decided _ the {blue dress/cheaper phone/leather bag/small car}.
to|{S} lent {some money/a bike/an umbrella/a camera} _ {a friend/a cousin/the neighbours}.
for|{S} paid _ the {meal/tickets/shoes/taxi} with a new card.
on|{S} spent {fifty dollars/a lot of money/all the money} _ {clothes/books/presents/games}.
for|{S} saw an advert _ {a new phone/cheap flights/a car/running shoes} on TV.`,
wf:`ADD|addition|In _ to the {coat/shoes/phone/bag}, {s} bought {a hat/two books/a scarf/some socks}.
AFFORD|affordable|The {flat/hotel/phone/restaurant} was cheap and _, so {s} {w} happy.
COMPARE|comparison|{S} made a _ between the prices of two {phones/cars/flats/laptops}.
DECIDE|decision|{S} made the _ to {sell the car/buy a flat/save money/return the coat}.
EXPENSE|expensive|The {watch/dress/car/laptop} was too _, so {s} didn’t buy it.
SERVE|service|The {food/coffee/soup} was good but the _ in the {cafe/restaurant/hotel} was slow.
TRUE|truth|{S} told the _ about the {money/price/accident/broken window}.
TRUE|untrue|The story about the {shop/money/actor/robbery} was _. Somebody invented it.
USE|useful|This {tool/bag/website/book} is very _. {S} used it every day.
USE|useless|The {umbrella/torch/phone/map} was broken and completely _, so {s} threw it away.
VALUE|valuable|The {painting/ring/coin/vase} is very _. It costs a {million/fortune/hundred thousand dollars}.
JUDGE|judgement|{S} made a quick _ about the {quality/new shop/seller/price}.`},
18:{p:`down|{P} {car/computer/washing machine/bus} broke _ and {s} had to call for help.
across|{S} came _ {an old photo/a gold coin/a strange letter/a rare book} by chance in the {attic/garden/library}.
out|{S} found _ {the truth/the answer/who did it/how it worked} at last.
up|{S} made _ {a story/an excuse/a funny name/a new game}. It wasn’t true.
off|{S} pulled the {lid/handle/sticker/button} _ and couldn’t put it back.
away/out|{S} threw _ the {broken lamp/old papers/empty box/old battery}, not into the recycling.
off|{S} turned _ the {light/computer/machine/engine} to save energy.
on|It was dark, so {s} turned _ the {light/lamp/torch}.`,
pp:`at|After {years/months/ten tests/weeks} of work, the {robot/machine/engine/rocket} worked _ last!
by|The {scientist/doctor/chemist/student} discovered it _ chance, without looking for it.
in|_ my opinion, {robots/computers/electric cars/phones} are {useful/great/too expensive/amazing}.
in|{S} tried many times and _ the end {n} {found the answer/fixed the robot/made it work}.
in|_ the future, {people may live on Mars/cars will fly/robots will cook for us/we will use less oil}.
out|The {lift/printer/coffee machine/phone} is _ of order, so we can’t use it.`,
wp:`from/to|This {machine/model/phone/robot} is very different _ the old one.
of|The {box/lab/room/drawer} was full _ {old tools/wires/batteries/books}.
with|{S} began the {talk/lesson/experiment/show} _ {a question/a joke/a short film/a test}.
to/with|{S} connected the {printer/camera/speaker/keyboard} _ the computer.
from|{S} disconnected the {printer/camera/cable/battery} _ the computer.
with|{S} filled the {bottle/tank/jar/bucket} _ {water/oil/sand/hot tea}.
in|The {mistake/experiment/new design/accident} resulted _ {a big fire/better phones/a new law/many problems}.
between|{S} explained the difference _ {a star and a planet/the two machines/oil and gas/the old and the new model}.
about/for|{S} had a great idea _ {a new app/the robot/saving water/the experiment}.
of|{S} tried a number _ {tests/designs/ideas/machines}.
for|There was a good reason _ the {delay/mistake/change/experiment}.
of|A {tablet/robot/laptop/drone} is a type _ machine.`,
wf:`BOIL|boiling|Be careful! The {water/soup/milk/oil} is _.
CHEMIST|chemistry|{S} studied _ and {physics/biology/maths} at university.
CHEMIST|chemicals|The {factory/lab/company} uses dangerous _ to make {paint/plastic/soap/glue}.
CONCLUDE|conclusion|After {the test/long research/an hour/two experiments}, {s} came to an important _.
EXAMINE|examiner|The _ asked {s} {two/three/ten/five} questions and gave {o} a mark.
FASCINATE|fascinating|The {film/lecture/book/talk} about {space/robots/the brain/whales} was _.
HISTORY|historian|{B} is a _ who writes books about {ancient Rome/the war/old kings/Egypt}.
HISTORY|historic|{S} visited a _ {castle/palace/building/town} {last week/in May/last summer}.
IDENTICAL|identically|The {twins/two sisters/two brothers/dancers} were dressed _ and nobody knew who was who.
LONG|length|{S} measured the _ and width of the {table/room/garden/wall}.
MEASURE|measurements|{S} took all the _ of the {room/window/machine/box} with a ruler.
SCIENCE|scientist|{B} is a _ who studies {stars/viruses/plants/the climate} in a lab.`},
21:{p:`back|{S} {w} busy, so {n} called me _ {later/an hour later/in the evening/after lunch}.
out|The {magazine/newspaper/new book} comes _ every {Friday/month/week}.
off|We were talking on the phone when we were suddenly cut _ {by the storm/in the tunnel/after a minute}.
in/out|{S} filled _ the {form/application/questionnaire} with a {black/blue} pen.
up|{S} said goodbye and hung _ the phone {angrily/quickly/without waiting}.
off/out|{S} finished {p} work, logged _ and shut down the {computer/laptop}.
on/onto/in|{S} typed {p} password and logged _ to the {site/system/computer}.
out|{S} printed _ {the email/two copies/the photos/the tickets} on paper.`,
pp:`by|{S} sent me the {news/answer/photos/address} _ email.
on|{S} found the {recipe/map/song/answer} _ the internet.
on|{S} saw the {fire/storm/president/accident} _ the news last night.
on|{S} {w} _ the phone for {an hour/ages/twenty minutes}, talking to a friend.
on|{S} heard the {song/interview/weather/match} _ the radio.
on|{S} watched the {match/film/show/concert} _ TV.`,
wp:`on|{S} commented _ {my photo/the article/the video/my new blog}.
with|{S} communicated _ {the pilot/foreign friends/the team/deaf people} {by email/in English/every day}.
at|{S} glanced _ {the clock/the headline/the letter/the screen} for a second.
from|{S} received a {letter/parcel/message/postcard} _ {the bank/a friend/the school/an old friend}.
to|{S} didn’t reply _ {my email/my message/the letter/the invitation}.
to|{S} sent {a card/an email/some photos/a parcel} _ {the teacher/a friend/the bank}.
about|{S} talked _ {the news/the weather/the film/politics} for an hour.
about/of|{S} told me _ {the accident/the party/the article/a new website}.
into|{S} translated the {letter/article/poem/email} from English _ {Uzbek/French/Russian/German}.
about|{S} wrote to me _ {the trip/the problem/the wedding/the new job}.
about|{S} got a letter _ {the exam/the bill/the job/the meeting} from the {bank/school/office}.
about/on|We need more information _ the {course/flight/show/job}.`,
wf:`CERTAIN|certainly|{The internet/Email/The phone/Television} has _ changed {our lives/the world}. Everyone agrees.
COMMUNICATE|communication|{Email/The phone/The internet} is a fast means of _.
CONNECT|connection|{S} couldn’t {send the email/open the site/watch the film} because the internet _ was slow.
CONNECT|disconnect|You should _ the {printer/computer/TV/machine} before you {clean/repair/move} it.
DELIVER|delivery|The _ of the {parcel/letter/pizza/newspaper} took {two hours/three days/a week}.
EXPRESS|expression|{S} had a {sad/strange/funny/happy} _ on {p} face.
INFORM|information|{S} found some useful _ about the {course/hotel/job/city} online.
INFORM|informative|The {programme/article/website/book} was very _ and {s} learnt a lot.
PREDICT|prediction|{S} made a _ about the {weather/match/election/future}, but it was wrong.
PREDICT|unpredictable|The weather in {spring/the mountains/England/March} is _. Nobody knows what will come next.
SECRET|secretly|{S} _ {read my letter/took the photo/listened to us/met the reporter} and nobody knew.
SPEAK|speech|{S} gave a _ at the {wedding/meeting/party/conference}.
TRANSLATE|translation|{S} did a _ of the {poem/letter/article/book} from {French/Russian/English/Turkish}.
TRANSLATE|translator|{B} works as a _ and knows {three/four/five/six} languages.`},
24:{p:`in/into|A thief broke _ {last night/through the window/while we were asleep/at midnight} and took the {money/TV/laptop}.
up|{S} ran fast to catch _ with {the group/the other runners/the others}.
away|{S} cheated but got _ with it. Nobody {noticed/found out/said anything}.
up|{S} got _ at {six/seven/five} and had breakfast.
in|{S} bought the {flat/house} and moved _ {last week/on Monday/with two cats}.
away|{S} put the {clothes/toys/plates/books} _ in the cupboard.
up|{S} woke _ suddenly {in the night/because of the noise/at five/after a bad dream}.
up|After {dinner/lunch/the meal/breakfast} {s} washed _ all the dishes.`,
pp:`against|It’s _ the law to {steal/drive without a licence/break into a house/drive too fast}.
at|{S} got married _ the age of {twenty/thirty/twenty-five/forty}.
in|{S} doesn’t like {singing/speaking/dancing/eating} _ public, with everyone watching.
in|{S} wrote _ response to {my letter/the advert/your email/the article}.
in|{S} kept _ touch with {old friends/the neighbours/a former teacher/two classmates}.
in|I was still _ my {teens/twenties/thirties} when I {met my husband/moved here/got my first job}.`,
wp:`about|{S} {w} angry _ {the noise/the mess/the broken window/the decision}.
of|The {man/woman/driver/boss} was guilty _ {stealing/murder/a serious crime/lying to the police}.
of|They accused {s} _ {stealing/lying/cheating/breaking the window}.
for|They blamed {s} _ the {accident/mess/mistake/fire}.
on|{S} blamed the {accident/mistake/problem} _ {the weather/the driver/bad luck/a friend}.
for|People criticised {s} _ {being rude/arriving late/lying/the decision}.
about|{S} forgot _ {the meeting/my birthday/the party/the appointment}.
for|I forgave {s} _ {lying/being late/the mistake/losing my phone}.
to|{S} invited me _ {a party/a wedding/dinner/a barbecue}.
for|The teacher punished {s} _ {cheating/fighting/being late/lying}.
with|{S} shared a {flat/room/pizza/desk} _ {a friend/two students/a cousin}.
at|{S} smiled _ {me/the baby/the old lady/the camera}.`,
wf:`AGREE|agreement|After {two hours/a long meeting/many arguments}, the two {countries/sides/companies/groups} reached an _.
AGREE|disagreed|{S} _ with {me/the teacher/the plan}, so we had a long argument {last night/yesterday}.
BELIEVE|unbelievable|The {story/news/result/prize} was _! Nobody could imagine it.
COURAGE|courageous|The _ {police officer/firefighter/woman/soldier} saved {two/three/five/six} children.
ELECT|election|{B} won the _ and became {president/mayor/leader}.
EQUAL|equality|People were fighting for _ between {men and women/rich and poor/all people}.
LIVE|alive|{S} {w} still _ after the {accident/storm/earthquake/fire}, thank God.
LIVE|life|{S} had a {happy/hard/quiet/long} _ in {the village/London/Khiva}.
NATION|nationality|“What _ is {B}?” “{Italian/Turkish/French/Spanish}.”
NATION|international|It was an _ {meeting/competition/festival} with people from {fifty/twenty/ninety} countries.
PEACE|peaceful|The {village/park/lake/island} was quiet and _, so {s} relaxed.
PRISON|prisoner|A _ escaped from jail {last night/yesterday/on Monday} and the police are looking for {him/her}.`},
27:{p:`off|They called _ the {meeting/strike/interview/party}, so nobody went.
back|{S} gave _ the {uniform/keys/laptop/money} on the last day of the job.
on|What’s going _? Why is everyone {shouting/leaving/running/standing outside}?
off|They put _ the {meeting/interview/trip} until {Friday/next week/May}.
up|{S} set _ {a small company/a cafe/an online shop/a business} two years ago.
up|{S} stayed _ until {midnight/two/three} to finish the report.
away|The {waiter/man/cleaner} took _ the {empty plates/old chairs/broken printer/dirty cups}.
over|A bigger {company/bank/firm} took _ the {small shop/factory/family business} last year.`,
pp:`at|{S} can’t {come/talk/help you/play}. {N} is {working/busy/in a meeting} _ the moment.
in|{S} {w} _ charge of the {team/office/whole project/new shop}.
on|{S} flew to {Berlin/Tokyo/London/Seoul} _ business, not for a holiday.
on|The {drivers/workers/teachers/nurses} are _ strike. They want {more money/shorter hours/better conditions}.
on|{S} always arrived {at work/at the office/at meetings} _ time, never late.
on|The {nurse/police officer/guard/doctor} is _ duty now and works until {six/midnight/morning}.
off|The {nurse/police officer/guard/doctor} is _ duty today, so {he/she} is resting at home.`,
wp:`with|{S} {w} very careful _ {money/the glasses/the old documents/the new machine}.
for|The {job/work/test/interview} was difficult _ {s}.
with|{S} {w} fed up _ {the job/working late/the boss/low pay}.
for|{S} {w} ready _ the {interview/meeting/new job/first day}.
for|{S} {w} responsible _ {the keys/ten workers/the money/the website}.
for|{S} applied _ {a job/a new position/the job in the bank/a part-time job}.
on|Your {pay/salary/success/holiday} depends _ {your experience/hard work/the company/your boss}.
about|{S} informed us _ {the meeting/the changes/the new rules/the delay}.
to|In the {report/letter/talk/email}, {s} referred _ {the new rules/last year’s results/our plan}.
as|{S} worked _ {a waiter/an engineer/a nurse/a driver} for five years.
for/at/in|{S} worked _ {a big company/a bank/a newspaper/an airline}.
of|A {plumber/manager/builder/chef} is a kind _ worker, and it’s a hard job.`,
wf:`ASSIST|assistant|{B} works as a shop _ in a {shoe/clothes/toy/book} shop.
ASSIST|assistance|{S} needed some _ with the {heavy boxes/computer/report/forms}.
BOSS|bossy|{S} {w} too _ and always told {everyone/the team/us} what to do.
EMPLOY|employees|The {company/factory/bank} has {fifty/two hundred/ninety} _ who work {day and night/in two offices}.
EMPLOY|unemployed|{S} lost {p} job and {w} _ for {a year/six months/two months}.
FAME|famous|{B} is a _ {actor/writer/singer/chef}. People know the name everywhere.
OCCUPY|occupation|Please write your name, age and _ {on the form/here/on this page}, for example “{teacher/nurse/driver/cook}”.
OFFICE|officer|A police _ stopped {s} {in the street/near the bank/last night/at the airport}.
RETIRE|retirement|After {p} _ at {sixty/sixty-five/sixty-three}, {s} {travelled a lot/moved to a village/started painting}.
SAFE|safety|Wear a {helmet/mask/special coat} for your own _ in the {factory/lab/kitchen}.
SAFE|unsafe|The {building/bridge/machine/ladder} is old and _, so nobody uses it.
SUCCEED|successful|The {company/shop/cafe/film} was very _ and made a lot of money.
SUCCEED|success|The {party/meeting/project/show} was a great _. Everyone was pleased.`},
30:{p:`down|{S} cut _ on {sugar/salt/coffee/sweets} to be healthier.
down|{S} fell _ {on the ice/on the stairs/in the street} and hurt {p} {knee/arm/back}.
over|It took {s} {a week/ten days/a month} to get _ the {flu/cold/illness}.
off|This {milk/meat/fish/cheese} smells bad. It’s gone _.
down|{S} felt {ill/dizzy/tired/sick} and lay _ on the {bed/sofa/grass}.
on|{S} put _ {three kilos/weight/five kilos/a lot of weight} on holiday because {n} ate too much.
down|{S} {w} tired and sat _ on {a chair/a bench/the sofa/the floor}.
up|{S} stood _ and {left the room/walked to the door/said hello}.`,
pp:`at|{S} can’t sleep well _ night because of {the noise/stress/a bad back/the heat}.
at|People who {smoke/never exercise/eat badly/sleep too little} are _ risk of illness.
in|_ addition to {swimming/running/yoga/cycling}, {s} {played tennis/ate more fruit/slept more}.
in|_ comparison to {last year/the past/my brother/other people}, I’m quite {fit/healthy/slim}.
in|{S} {runs/swims/exercises/cycles} a lot, so {n} stayed _ shape.
on|{S} can’t have {cake/chips/chocolate/ice cream}. {N} went _ a diet {last week/on Monday}.`,
wp:`to|{S} {w} addicted _ {chocolate/coffee/computer games/cigarettes}.
to|{S} {w} allergic _ {nuts/cats/milk/fish}.
in/with|{P} {hands/clothes/shoes/legs} were covered _ {mud/dust/paint/flour}.
with/about|{S} {w} pleased _ the {results/new diet/doctor/meal}.
with|{S} combined {exercise/running/yoga} _ {a healthy diet/good sleep/swimming}.
about|{S} complained _ {the food/a headache/the noise/the pain}.
from/of|Many people died _ {hunger/the disease/cold/the illness} that winter.
against|Doctors are fighting _ {the disease/the virus/cancer}.
from|{S} recovered _ {the flu/the operation/a long illness/the accident}.
of|The {kitchen/room/house/car} smelt _ {onions/fresh bread/fish/smoke}.
for|There’s no cure _ {the common cold/this illness/that disease}.
for|{S} gave me a recipe _ {onion soup/apple cake/fresh pasta/healthy bread}.`,
wf:`BAKE|bakery|{S} bought {fresh bread/a cake/some rolls/two pies} at the _.
BAKE|baker|{B} is a _ and makes {fresh bread/cakes/pies/rolls} every morning.
COOK|cooker|{S} put the {soup/pan/pot/kettle} on the _ and turned it on.
COOK|cookery|{S} bought a _ book with {fifty/a hundred/ninety} {Italian/Indian/Turkish} recipes.
INTEND|intention|{S} had no _ of {giving up/going on a diet/seeing a doctor/eating meat}.
JOG|jogging|{S} went _ in the {park/morning/evening} to keep fit.
MEDICINE|medical|{S} needed _ help after the {accident/fall/match/fight}.
PAIN|painful|{S} hurt {p} {knee/back/arm/foot} and it was very _.
PAIN|painless|Don’t worry! The {injection/operation/treatment/test} is quick and _.
REDUCE|reduction|There was a _ in the {number of smokers/price of fruit/amount of sugar}.
SENSE|sensible|It’s _ to {eat fruit/sleep eight hours/drink water/see a doctor} when you feel weak.
SENSE|sensitive|{S} had _ {skin/teeth/eyes}, so {n} used a special {cream/product}.
WEIGH|weight|{S} went on a diet and lost a lot of _ in {two months/a year/ten weeks}.`},
33:{p:`off|{S} couldn’t pay the bill, so they cut _ the {electricity/water/gas/phone}.
up|{S} did _ {p} {coat/shirt/jacket/buttons} because it was cold.
up|{S} filled _ the {tank/bottle/bucket/glass} with {water/oil/petrol} to the top.
on|{S} had _ a {red/black/green/blue} {coat/hat/dress/scarf} at the party.
out|{S} made a list but left _ {my name/one important thing/the glue/two colours}.
on|{S} put _ {a coat/gloves/a warm hat/boots} and went out.
off|It was hot, so {s} took _ {p} {coat/jacket/gloves/jumper}.
on|{S} tried _ {five dresses/two jackets/the boots/a suit} in the shop, but nothing fitted.`,
pp:`at/in|{S} sat _ the back of the {room/class/theatre/bus}.
at|There’s a {cafe/shop/big house/bridge} _ the end of the {street/road/path}.
in|{Long coats/Big hats/Bright colours/Leather boots} are _ fashion this year. Everyone wears them.
in|{S} stood _ front of the {building/gallery/statue/school} and took a photo.
in|There’s a {lamp/chair/plant/statue} _ the corner of the {room/office/studio}.
out|Nobody wears {those hats/such shoes/these jackets/those trousers} now. They’re _ of {fashion/style}.`,
wp:`at/by|{S} {w} amazed _ the {size/colours/beauty} of the {building/painting/bridge}.
with/by/about|{S} {w} disappointed _ the {result/painting/design/new flat}.
with|{S} {w} familiar _ {this artist/the design/the old town/that style}.
in|{S} {w} involved _ {building the bridge/the project/designing the park/the exhibition}.
to|This {dress/house/painting/design} is similar _ {mine/the old one/that one/yours}.
into|They changed the old {factory/church/station/school} _ a {gallery/hotel/theatre/museum}.
as|{S} described the {building/dress/painting/room} _ {ugly/a work of art/beautiful/very modern}.
to|{S} explained the {plan/design/idea/problem} _ {me/the workers/the team/the class}.
of|This {picture/song/house/smell} reminds me _ {my childhood/my grandmother/Paris/my old school}.
from/off|{S} removed the {paint/stain/old paper/glue} _ the {wall/table/door/floor}.
on|{Picasso/This teacher/Nature/Italian art} had a big influence _ {s}.
of|{S} drew a picture _ {a horse/the sea/an old castle/my house}.`,
wf:`ART|artist|{B} is a famous _ who paints {horses/the sea/old towns/flowers}.
ART|artistic|{S} {w} very _ and could {draw/paint/design clothes} well.
BREAK|broken|{S} couldn’t {use/sell/repair} the {lamp/vase/clock/chair} because it was _.
BREAK|unbreakable|These {plates/glasses/cups/bottles} are _. You can drop them and nothing happens.
COMPOSE|composer|{Mozart/Bach/Beethoven/Chopin} was a great _ who wrote wonderful music.
EXHIBIT|exhibition|{S} went to an _ of {modern art/old photos/paintings/sculpture}.
FREE|freedom|{Artists/Students/Writers/Children} need the _ to {choose/say what they think/create}.
HAND|handful|Only a _ of people came to the {concert/show/gallery/meeting}, maybe {five/six/seven}.
IMAGINE|imagination|{S} used {p} _ to {write a story/draw a dragon/design a house/invent a game}.
IMAGINE|imaginative|{S} {w} very _ and wrote {strange/wonderful/funny} {stories/poems/songs}.
INTELLIGENT|intelligence|{S} got top marks because of {p} _ and hard work in {maths/art/physics/every subject}.
PERFECT|imperfect|The {copy/vase/drawing/diamond} is _. It has {a small mistake/two scratches/a little hole}.
PREPARE|preparations|{S} made all the _ for the {show/wedding/party/exhibition}.`},
36:{p:`up|The {bomb/gas station/old car/factory} blew _ with a loud noise, and {s} called the police.
up|{Dust/Snow/Rubbish/Dirt} slowly built _ {near the door/on the road/by the river/in the yard}.
up|After the {picnic/party/storm/barbecue} {s} cleared _ the mess.
out|{The fire/The lights/The candle/My torch} went _ and we were in the dark.
out|The sign says “Keep _!” so we didn’t {enter/go into} the {field/cave/factory/building}.
down|{S} put _ the {bag/box/basket/binoculars} on the {ground/grass/table}.
out|The firefighters put _ the {fire/flames/forest fire} in {an hour/two hours/ten minutes}.
up|{S} put _ the {tent/fence/umbrella/sign} before it got dark.`,
pp:`at|The walk takes two hours _ most, {maybe less/not more/and often only one}.
at|There’s snow _ the top of the {mountain/hill/volcano}.
in|_ the beginning, {the river was clean/the island was empty/it was sunny}, but later everything changed.
in|{S} could see {mountains/a ship/smoke/the city lights} _ the distance, very far away.
in|{S} counted the {birds/trees/stars/animals}. There were {fifty/ninety/two hundred} _ total.
on|There was a {bird/cat/nest/flag} _ top of the {roof/tree/tower/rock}.`,
wp:`of|{S} {w} afraid _ {snakes/thunder/spiders/the dark}.
of|{S} {w} aware _ the {danger/problem/risk/pollution}.
about|{S} {w} enthusiastic _ {recycling/planting trees/the nature club/saving energy}.
about|{S} {w} serious _ {helping animals/saving water/the environment/the plan}.
of|The village was short _ {water/food/fuel/trees}.
from|A {lion/snake/bear/monkey} escaped _ the zoo {last night/yesterday/last week}.
from|The {fence/wall/rain/snow} prevented {s} _ {going further/reaching the river/seeing the lake}.
from|{S} saved the {dog/bird/cat/horse} _ the {fire/flood/river}.
about/of|{S} thought _ {the planet/the future/the trip/the animals} a lot.
about|Many people worry _ {pollution/climate change/the future/the weather}.
to|The {storm/fire/flood/earthquake} did a lot of damage _ the {village/forest/roofs/crops}.
in|There was an increase _ {temperature/pollution/rainfall/the number of tourists}.`,
wf:`CENTRE|central|{S} lived in _ {London/Paris/Tashkent/Rome}, near the main square.
CIRCLE|circular|The {table/lake/window/pool} is _, not square.
DANGER|dangerous|It’s _ to {swim in this river/go near the volcano/touch that snake/walk on the ice}.
DEEP|depth|The _ of the {lake/river/sea/hole} here is {fifty/ninety/thirty} metres.
DESTROY|destruction|The {fire/storm/earthquake/flood} caused the _ of the {village/forest/bridge/city}.
DESTROY|destructive|It was the most _ {fire/storm/earthquake/flood} in {fifty/ninety/thirty} years.
FOG|foggy|It was so _ that {s} couldn’t see the {road/bridge/mountain/house}.
GARDEN|gardener|{B} works as a _ and grows {roses/trees/vegetables/tulips} in the park.
INVADE|invasion|The _ of the {country/island/city} began in {spring/May/winter/June}.
NATURE|natural|{S} loved the _ beauty of the {lake/forest/mountains/island}.
NATURE|naturally|These {flowers/plants/trees} grow _ in the {forest/mountains/desert}. Nobody plants them.
POLLUTE|pollution|{Cars/Factories/Planes/Lorries} cause a lot of air _ in {the city/big towns/our country}.
POLLUTE|polluted|The {river/lake/sea/beach} is so _ that nobody can swim there.`},
39:{p:`down|{S} {w} angry, but {n} took a deep breath and calmed _ {slowly/after a while/in the end}.
up|{S} {w} sad, so I told {o} {a joke/a funny story} to cheer {o} _.
on|Come _! {You can do it/Don’t be shy/We’ll be late/It’s not so bad}!
on|{S} stopped for a moment, then went _ {talking/laughing/reading/singing}.
on|Hang _ a minute! {I’m not ready/I need my coat/Someone is calling me/I’ve lost my keys}.
away|The {dog/thief/little boy/cat} was scared and ran _ from {s}.
up|{S} got angry and told {the boys/us/everyone/the children} to shut _ and be quiet.
up|I can’t hear you. Speak _, please! {It’s noisy here/The music is loud/The line is bad}.`,
pp:`at|_ first {s} {w} {shy/nervous/afraid/quiet}, but later {n} relaxed.
at|{S} slept for _ least {eight/ten/nine/seven} hours, maybe more.
at|I love my {job/brother/dog/school}, but _ times it makes me {angry/tired/sad}.
in|{S} {met/planned it/wrote letters/left} _ secret, and nobody knew.
in|{S} smiled _ spite of {the pain/the bad news/the rain/losing}.
in|{S} {w} _ tears after the {film/phone call/argument/sad news}.`,
wp:`of|{S} {w} ashamed _ {lying/p behaviour/the mistake/stealing}.
about|{S} {w} embarrassed _ {the mistake/falling over/the old photo/forgetting my name}.
of|{S} {w} frightened _ {dogs/spiders/ghosts/the dark}.
about/with|{S} {w} happy _ the {news/result/present/idea}.
about|{S} {w} nervous _ the {exam/interview/speech/flight}.
of|{S} {w} scared _ {heights/snakes/flying/big dogs}.
about/for|{S} {w} sorry _ {being late/the noise/the mistake/shouting}.
at/by|{S} {w} surprised _ {the news/my answer/the price/the result}.
of|{S} {w} tired _ {waiting/listening to him/the noise/the same jokes}.
on|We congratulated {s} _ {passing the exam/winning/the new job/the good news}.
at|Everyone laughed _ {the joke/my hat/the clown/the funny photo}.
about|{S} told us a joke _ {a parrot/two doctors/a teacher/an elephant}.`,
wf:`BORE|boring|The {film/lesson/book/speech} was so _ that {s} fell asleep.
BORE|bored|{S} {w} _ because there was nothing to do {at home/in the village/on Sunday/on the train}.
COMEDY|comedian|{B} is a _ who tells {funny/great/silly} jokes on {TV/stage/the radio}.
EMOTION|emotional|{S} cried because the {film/wedding/song/letter} was very _.
ENERGY|energetic|{S} {w} very _ and could {run/dance/work/play} for hours.
EXCITE|excitement|{S} jumped with _ when {n} heard the {news/results/music}.
EXCITE|exciting|The {match/trip/story/race} was really _. {S} loved every minute.
FEEL|feelings|{S} {w} shy and never talked about {p} _ to {me/friends/anyone}.
HAPPY|unhappy|{S} {w} sad and _ after {losing the job/the argument/the bad news/failing the test}.
HAPPY|happiness|Money can’t buy _ or {love/friends/health}.
HATE|hatred|{S} looked at the {thief/enemy/killer} with _ in {p} eyes.
NOISE|noisy|The {street/class/cafe/party} was so _ that {s} couldn’t hear me.
SYMPATHY|sympathetic|{S} {w} kind and _ when I {lost my job/was ill/failed the exam/broke my leg}.`},
42:{p:`up|{S} hung _ {p} {coat/jacket/hat/shirt} in the wardrobe.
up|{S} picked _ the {coin/pen/papers/toy} from the floor.
back|{S} read the {book/magazine/letter/map} and put it _ on the shelf.
out|{S} ran _ of {milk/money/petrol/time} and had a problem.
out|{S} shared _ the {cake/sweets/work/money} equally between {us/the children/the team}.
out|{S} sorted _ the {problem/mess/bills/papers} in the end.
out|Watch _! There’s a {car/bike/hole/snake} in front of you!
out|{S} worked _ {the answer/the solution/how to open it/the total} in five minutes.`,
pp:`by|{S} {deleted the file/broke the cup/took my bag/called you} _ mistake, not on purpose.
in|The {room/kitchen/office/garage} was _ a mess, so {s} cleaned it.
in|The {animals/climbers/sailors/old houses} were _ danger, and {s} went to help.
in|_ my view, {we should wait/the plan won’t work/this is the best solution/he is right}.
in|{S} {w} _ trouble with {the police/the boss/the teacher/p parents}.
under|{S} works badly _ pressure, when there’s {too much to do/no time/a deadline}.`,
wp:`about/of|{S} {w} sure _ {the answer/the date/the facts/the address}.
against|The doctor advised {s} _ {smoking/travelling/going back to work/eating meat}.
about|We agreed _ {the price/the plan/most things/the solution}.
of|{P} parents didn’t approve _ {the plan/p friends/the idea/the marriage}.
in|{S} believed _ {ghosts/luck/magic/hard work}.
with|{S} dealt _ the {problem/angry customer/emergency/complaints} quickly.
to|Something strange happened _ {s} {yesterday/last night/on the way home}.
from|{S} hid the {truth/letter/present/bad news} _ {me/the police/the family}.
on|{S} insisted _ {paying/helping/coming with us/seeing the manager}.
on|You can always rely _ {s} {for help/in an emergency/when things go wrong}.
of|One advantage _ {this plan/living here/the new system/working at home} is the {price/time you save}.
to/for|{S} found a solution _ the {problem/puzzle/water problem/traffic problem}.`,
wf:`ADVISE|advice|{S} gave me some good _ about {money/my job/the problem/school}.
CONFUSE|confused|{S} {w} _ because of the {strange map/difficult question/new rules/long instructions}.
CONFUSE|confusion|There was a lot of _ about the {time/date/place/price} of the meeting.
EXCEPT|exception|Everyone {passed/agreed/came on time/helped}, with the _ of {one boy/one girl/one student}.
HELP|helpful|{S} {w} very _ and {carried my bags/showed me the way/fixed my computer/answered my questions}.
HELP|helpless|A {baby/newborn kitten/baby bird} is completely _ without its mother.
LUCK|unlucky|{S} {w} _: {n} lost {p} {wallet/phone/keys/bag} and missed the {bus/train/flight}.
LUCK|luckily|{S} fell off the {bike/horse/ladder/wall}, but _ {n} {w} not hurt.
PREFER|preference|{S} had a _ for {tea/quiet places/small hotels/old films}.
RECOMMEND|recommendation|{S} read the {book/article/report} on the _ of {a friend/a teacher/a doctor}.
REFUSE|refusal|{P} _ to {help/pay/answer/talk} made everyone angry.
SOLVE|solution|{S} found a _ to the {problem/traffic problem/puzzle/water problem}.
SUGGEST|suggestion|{S} made a {good/clever/useful/strange} _ about the {party/trip/project/plan}.`}
};
