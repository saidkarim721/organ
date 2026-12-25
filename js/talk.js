/* AI bilan suhbat: gapirasiz, AI ovoz bilan javob beradi. Kalitlar va hisob serverda (supabase/functions/ai, supabase/7-ai.sql).
   Suhbat faqat shu sahifa ochiqligida xotirada turadi, hech qayerda saqlanmaydi. */
const TALK=(()=>{
const KEEP="organ-talk-v1",MAX=120;
const MODES={talk:["Erkin suhbat","Do‘stona gap, xato darhol tuzatiladi"],p1:["IELTS 1-qism","O‘zingiz haqingizda qisqa savollar"],p2:["IELTS 2-qism","1 daqiqa tayyorlanib, 2 daqiqa gapirasiz"],p3:["IELTS 3-qism","Fikr va muhokama savollari"]};
const CARDS=[["skill","O‘rganmoqchi bo‘lgan ko‘nikma"],["place","Sokin joy"],["help","Yordam berganingiz"],["object","Har kungi buyum"],["meal","Esda qolgan ovqat"],["journey","Rejadagidek chiqmagan safar"]];
const CARDS3=[["skill","Yangi narsa o‘rganish"],["place","Shahar va shovqin"],["help","Odamlarga yordam"],["object","Buyum va chiqindi"],["meal","Ovqatlanish va salomatlik"],["journey","Transport va sayohat"]];
const TOPICS={talk:[["free","O‘zim tanlayman"],["day","Kundalik hayot"],["travel","Sayohat"],["food","Ovqat"],["sport","Sport"],["film","Kino va musiqa"],["tech","Texnologiya"],["dream","Orzular"]],p1:[["home","Uy va shahar"],["study","O‘qish yoki ish"],["free_time","Bo‘sh vaqt"],["weather","Ob-havo"],["shop","Xarid va kiyim"],["food","Ovqat"]],p2:CARDS,p3:CARDS3};
const ERR={ai_limit:"AI vaqtingiz tugadi.",ai_busy:"Bu oygi umumiy AI vaqti tugadi. Keyingi oy yana ochiladi.",ai_off:"AI suhbat hozircha yopiq.",ai_session:"Suhbat tugagan yoki boshqa qurilmada ochilgan. Yangidan boshlang.",ai_sql:"Admin 7-ai.sql faylini hali ishga tushirmagan.",ai_bad:"Yozuv tushunilmadi. Qayta gapirib ko‘ring.",ai_wait:"AI hozir band. Yarim daqiqadan keyin qayta urining.",login:"Hisobingizga qayta kiring.",azure_key:"Azure kaliti yoki hududi noto‘g‘ri.",azure_voice:"Azure ovoz bera olmadi.",azure_text:"Nutqni matnga aylantirib bo‘lmadi. Qayta urinib ko‘ring.",claude_key:"Claude kaliti noto‘g‘ri.",claude_money:"Claude hisobida mablag‘ yetmayapti.",ai_down:"AI javob bermadi. Birozdan keyin qayta urinib ko‘ring.",no_ai:"AI hali ulanmagan."};
const tell=e=>ERR[e.message]||ACC.say(e);
const MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4"/></svg>',SEND='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6"/></svg>',SKIP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h10v12H7z"/></svg>';
let set={mode:"talk",topic:"free",accent:"gb",level:"B1"},C=null,left=null;/* C: ochiq suhbat */
try{const k=JSON.parse(localStorage.getItem(KEEP));if(k&&TOPICS[k.mode]&&TOPICS[k.mode].some(t=>t[0]===k.topic)&&["gb","us"].includes(k.accent)&&["A2","B1","B2"].includes(k.level))set=k}catch(e){}
const mins=s=>s>=60?`${Math.floor(s/60)} daqiqa${s%60?` ${s%60} soniya`:""}`:s+" soniya";

/* ---------- server ---------- */
async function call(d,wav){const sb=await ACC.lib(),s=(await sb.auth.getSession()).data.session;if(!s)throw new Error("login");
  const h={apikey:CLOUD.key,Authorization:"Bearer "+s.access_token};let body;if(wav){body=new FormData();body.append("audio",wav,"a.wav");body.append("data",JSON.stringify(d))}else{h["Content-Type"]="application/json";body=JSON.stringify(d)}
  const r=await fetch(CLOUD.url+"/functions/v1/ai",{method:"POST",headers:h,body}),j=await r.json().catch(()=>({}));if(r.status===404)throw new Error("no_ai");if(!r.ok||j.error)throw new Error(j.error||"ai_down");return j}
async function load(){const sb=await ACC.lib(),r=await sb.rpc("ai_left",{});if(r.error)throw r.error;return left=r.data}

/* ---------- ovoz ---------- */
let out=null,url="";
const wavOf=pcm=>{const b=new ArrayBuffer(44+pcm.length*2),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  w(0,"RIFF");v.setUint32(4,36+pcm.length*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,pcm.length*2,true);
  for(let i=0;i<pcm.length;i++){const x=Math.max(-1,Math.min(1,pcm[i]));v.setInt16(44+i*2,x<0?x*32768:x*32767,true)}return new Blob([b],{type:"audio/wav"})};
/* iPhone ovozni faqat bosishdan keyin chiqaradi: “Boshlash” bosilganda bo‘sh ovoz bilan ochib olinadi */
function wake(){out=out||new Audio();if(!out.src){out.src=URL.createObjectURL(wavOf(new Float32Array(800)));out.play().catch(()=>{})}}
function hush(){if(out){out.onended=out.onerror=null;out.pause()}if(url){URL.revokeObjectURL(url);url=""}}
function voice(b64,then){hush();if(!b64)return then();const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);url=URL.createObjectURL(new Blob([u],{type:"audio/mpeg"}));out=out||new Audio();out.src=url;out.onended=out.onerror=then;out.play().catch(then)}
/* har qanday telefon yozuvini 16 kHz WAV ga aylantiradi */
async function pcm16(blob){const A=window.AudioContext||window.webkitAudioContext,ac=new A();try{const buf=await new Promise(async(ok,no)=>{const p=ac.decodeAudioData(await blob.arrayBuffer(),ok,no);if(p&&p.then)p.then(ok,no)}),n=Math.min(Math.ceil(buf.duration*16000),(MAX+4)*16000),of=new OfflineAudioContext(1,n,16000),src=of.createBufferSource();src.buffer=buf;src.connect(of.destination);src.start();return wavOf((await of.startRendering()).getChannelData(0))}finally{ac.close().catch(()=>{})}}
async function rec(){const c=C;hush();if(!window.MediaRecorder||!navigator.mediaDevices){c.type=true;paint();return toast("Bu brauzer ovoz yozmaydi. Yozib javob bering")}
  c.st="wait";bar();let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){if(C===c){c.st="idle";bar()}return toast(e.name==="NotFoundError"?"Mikrofon topilmadi":"Mikrofonga ruxsat berilmadi. Brauzer sozlamasidan yoqing")}
  if(C!==c||c.st!=="wait"){stream.getTracks().forEach(t=>t.stop());return}
  const type=["audio/webm;codecs=opus","audio/mp4","audio/ogg"].find(t=>MediaRecorder.isTypeSupported(t))||"",r=new MediaRecorder(stream,type?{mimeType:type}:{}),bits=[];c.rec=r;c.t0=Date.now();
  r.ondataavailable=e=>{if(e.data.size)bits.push(e.data)};r.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(c.tick);if(C!==c||c.drop){c.drop=false;return}c.rec=null;
    if(Date.now()-c.t0<700){c.st="idle";bar();return toast("Juda qisqa. Bosib, gapiring, tugatgach yana bosing")}
    c.st="think";bar();pcm16(new Blob(bits,{type:r.mimeType})).then(w=>answer(null,w)).catch(()=>{if(C===c){c.st="idle";bar();toast(ERR.ai_bad)}})};
  /* “Gapiring” yozuvi mikrofon haqiqatan yoza boshlagandan keyin chiqadi, birinchi so‘z yo‘qolmaydi */
  r.onstart=()=>{if(C!==c)return;c.t0=Date.now();c.st="rec";bar();c.tick=setInterval(()=>{const s=Math.floor((Date.now()-c.t0)/1000),el=$("tsec");if(el)el.textContent=clockOf(s);if(s>=MAX&&r.state==="recording")r.stop()},250)};r.start()}
const clockOf=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
function quit(c){if(!c)return;clearInterval(c.tick);clearInterval(c.prep);if(c.rec&&c.rec.state!=="inactive"){c.drop=true;c.rec.stop()}}

/* ---------- suhbat ---------- */
const opt=()=>({mode:C.o.mode,topic:C.o.topic,accent:C.o.accent,level:C.o.level});
async function begin(b){b.disabled=true;b.textContent="Ulanmoqda…";wake();const o={...set},hash=location.hash;try{const r=await call({act:"start",...o});if(location.hash!==hash)return;left=r.left;C={o,id:r.session,log:[{w:"ai",t:r.reply}],card:r.card,st:"say",type:!window.MediaRecorder};paint();say1(r.audio)}
  catch(e){if(location.hash!==hash)return;toast(tell(e));if(/ai_limit|ai_off|ai_busy/.test(e.message))page();else{b.disabled=false;b.textContent="Suhbatni boshlash"}}}
function say1(audio){const c=C;c.st="say";bar();voice(audio,()=>{if(C!==c||c.st!=="say")return;if(c.card&&!c.ready)return prep();c.st="idle";bar();if(c.done)end()})}
/* IELTS 2-qism: 1 daqiqa tayyorgarlik */
function prep(){const c=C;c.ready=true;c.st="prep";c.n=60;bar();c.prep=setInterval(()=>{if(--c.n<=0)go2();else{const e=$("tsec");if(e)e.textContent=clockOf(c.n)}},1000)}
function go2(){clearInterval(C.prep);C.st="idle";bar();toast("Endi gapiring: 1–2 daqiqa")}
async function answer(text,wav){const c=C;c.st="think";bar();try{const r=await call({act:"turn",...opt(),session:c.id,history:c.log.map(x=>({w:x.w,t:x.t})),...(text?{text}:{})},wav);if(C!==c)return;left=r.left;
    if(!r.heard){c.st="idle";bar();return toast("Ovoz eshitilmadi. Telefonga yaqinroq gapiring")}
    c.log.push({w:"me",t:r.heard,fix:r.fix},{w:"ai",t:r.reply});c.done=r.done;c.out=left.left!==null&&left.left<=0;if(c.out)c.done=true;const i=$("tin");if(i)i.value="";logs();say1(r.audio)}
  catch(e){if(C!==c)return;c.st="idle";if(e.message==="ai_limit"){c.done=c.out=true;bar();return end()}bar();toast(tell(e))}}
const said=c=>c.log.filter(x=>x.w==="me").length;
async function end(){const c=C;if(!c||c.ending)return;quit(c);hush();if(said(c)<2){C=null;return page()}c.ending=true;c.st="review";app.querySelector("main").innerHTML=`<div class="panel pop"><h2>Suhbat tahlil qilinmoqda</h2><p>Bu yarim daqiqacha davom etadi.</p><div class="skel"><i></i><i></i></div></div>`;
  try{const r=await call({act:"finish",...opt(),session:c.id,history:c.log.map(x=>({w:x.w,t:x.t}))});if(C!==c)return;report(r)}catch(e){if(C!==c)return;const m=app.querySelector("main");m.innerHTML=`<div class="panel pop"><h2>Tahlil chiqmadi</h2><p>${esc(tell(e))}</p><button class="btn signal" data-tk="new">Yangi suhbat</button></div>`}}
const li=l=>Array.isArray(l)?l:[],num=n=>typeof n==="number"&&n>=0&&n<=9?n.toFixed(1):"–";
function report(r){const b=r.band,c=C;app.querySelector("main").innerHTML=`<section class="panel pop"><h2>${b?"Taxminiy ball: "+num(b.overall):"Yaxshi suhbat bo‘ldi"}</h2>
    ${b?`<div class="bands">${[["Ravonlik",b.fluency],["So‘z boyligi",b.vocabulary],["Grammatika",b.grammar]].map(([n,v])=>`<div><b>${num(v)}</b><small>${n}</small></div>`).join("")}</div><p class="hint">Bu AI bahosi, rasmiy IELTS natijasi emas. Talaffuz hali baholanmaydi.</p>`:""}
    <p>${esc(r.summary||"")}</p>${r.good?`<p><b>Yaxshi tomoni:</b> ${esc(r.good)}</p>`:""}</section>
    ${li(r.errors).length?`<h2 class="h">Xatolar</h2>${li(r.errors).map(x=>`<div class="card tfix"><p><s lang="en">${esc(x.said)}</s></p><p lang="en"><b>${esc(x.better)}</b></p><small>${esc(x.why)}</small></div>`).join("")}`:""}
    ${li(r.words).length?`<h2 class="h">Foydali so‘zlar</h2><div class="list">${li(r.words).map(x=>`<div class="row"><span class="en" lang="en">${esc(x.en)}</span><span>${esc(x.uz)}</span></div>`).join("")}</div>`:""}
    ${r.next?`<p class="card"><b>Keyingi qadam:</b> ${esc(r.next)}</p>`:""}
    ${c.out?`<p class="card">AI vaqtingiz tugadi. <a href="#premium"><b>Premium tariflari</b></a></p>`:""}
    <div class="row-btns"><button class="btn signal" data-tk="new">Yangi suhbat</button></div>`;window.scrollTo(0,0)}

/* ---------- ko‘rinish ---------- */
const bubble=x=>`<div class="tb ${x.w}"><p lang="en">${esc(x.t)}</p>${x.fix?`<div class="tfix"><b lang="en">${esc(x.fix.better)}</b><small>${esc(x.fix.why)}</small></div>`:""}</div>`;
function logs(){const el=$("tlog");if(!el)return;el.innerHTML=C.log.map(bubble).join("");const z=el.lastElementChild;if(z)z.scrollIntoView({block:"center",behavior:FX.reduce?"auto":"smooth"})}
const STATE={say:["AI gapirmoqda",SKIP,"To‘xtatish"],idle:["Bosing va gapiring",MIC,"Gapirish"],wait:["Mikrofon ochilmoqda",MIC,"Kuting"],rec:["Gapiring. Tugatgach yana bosing",SEND,"Yuborish"],think:["AI o‘ylamoqda",MIC,"Kuting"],prep:["Tayyorlaning. Tayyor bo‘lsangiz bosing",MIC,"Gapirishni boshlash"]};
function bar(){const el=$("tbar");if(!el||!C)return;const s=STATE[C.st]||STATE.idle,busy=C.st==="think"||C.st==="wait",clk=C.st==="rec"?"0:00":C.st==="prep"?clockOf(C.n):"";
  if(!C.type||C.st==="say"||C.st==="prep")el.innerHTML=`<button class="mic ${C.st}" data-tk="mic" aria-label="${s[2]}" ${busy?"disabled":""}>${s[1]}</button><div class="tst" role="status"><b>${s[0]}</b><span id="tsec">${clk}</span>${C.st==="idle"?'<button class="link" data-tk="type">Yozib javob berish</button>':""}</div>`;
  else el.innerHTML=`<form id="tform"><input id="tin" lang="en" maxlength="600" autocomplete="off" placeholder="Inglizcha yozing" aria-label="Javobingiz" ${busy?"disabled":""}><button class="btn signal" ${busy?"disabled":""}>${busy?"Kuting":"Yuborish"}</button></form>${window.MediaRecorder?'<button class="link" data-tk="type">Gapirib javob berish</button>':""}`;
  const q=$("tleft");if(q)q.textContent=quota()}
const quota=()=>!left?"":left.left===null?"Cheksiz suhbat":left.left>0?`Qoldi: ${mins(left.left)}`:"Vaqt tugadi";
function paint(){const o=C.o;app.innerHTML=LIB.top(MODES[o.mode][0],`${o.accent==="gb"?"Britan":"Amerikan"} ovozi · ${TOPICS[o.mode].find(t=>t[0]===o.topic)[1]}`,["#home","Bosh sahifa"],262)+`<main class="in talk">
    <div class="thd"><span id="tleft">${quota()}</span><button class="btn" data-tk="end">Tugatish</button></div>
    ${C.card?`<section class="card tcard" lang="en"><h2>${esc(C.card.title)}</h2><p>You should say:</p><ul>${C.card.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul><p>and explain ${esc(C.card.last)}.</p></section>`:""}
    <div id="tlog" aria-live="polite">${C.log.map(bubble).join("")}</div><div id="tbar"></div></main>`;bar();SCENE.after()}
const seg=(k,l)=>`<div class="seg" style="grid-template-columns:repeat(${l.length},minmax(0,1fr))" role="group">${l.map(([v,n])=>`<button data-tk="set" data-k="${k}" data-v="${v}" aria-pressed="${set[k]===v}">${n}</button>`).join("")}</div>`;
const shell=html=>{app.innerHTML=LIB.top("AI bilan suhbat","Ingliz tilida gapiring, xatolaringizni bilib oling",["#home","Bosh sahifa"],262)+`<main class="in">${html}</main>`;SCENE.after()};
function setup(){const l=left,none=l.left!==null&&l.left<5,plan=l.plan==="premium"?`Bugun ${mins(l.left)} suhbat qoldi. Bu oy yana ${mins(l.month_left)}.`:`Sinab ko‘rish uchun ${mins(l.left)} bor.`;
  if(none)return shell(`<section class="panel pop goldp"><h2>${l.plan==="free"?"Sinov vaqti tugadi":l.month_left<5?"Bu oygi suhbat vaqti tugadi":"Bugungi suhbat vaqti tugadi"}</h2><p>${l.plan==="free"?`Premium: kuniga ${mins(l.day)}. Premium Plus: cheksiz suhbat.`:`${l.month_left<5?"Keyingi oy":"Ertaga"} yana ochiladi. Premium Plus’da suhbat cheksiz.`}</p><a class="btn signal" href="#premium">Tariflarni ko‘rish</a></section>`);
  shell(`<div class="tmodes" role="group" aria-label="Suhbat turi">${Object.entries(MODES).map(([k,[n,d]])=>`<button class="excard" data-tk="set" data-k="mode" data-v="${k}" aria-pressed="${set.mode===k}"><span class="what"><b>${n}</b><small>${d}</small></span></button>`).join("")}</div>
    <h2 class="h">Mavzu</h2><div class="chips wrap">${TOPICS[set.mode].map(([v,n])=>`<button data-tk="set" data-k="topic" data-v="${v}" aria-pressed="${set.topic===v}">${n}</button>`).join("")}</div>
    <h2 class="h">Ovoz</h2>${seg("accent",[["gb","Britan"],["us","Amerikan"]])}<h2 class="h">Darajangiz</h2>${seg("level",[["A2","A2"],["B1","B1"],["B2","B2 va yuqori"]])}
    <button class="btn signal center" data-tk="go">Suhbatni boshlash</button>
    ${l.left===null?"":`<p class="hint">${plan}</p>`}<p class="hint">Siz odam bilan emas, sun’iy intellekt bilan gaplashasiz, u xato qilishi mumkin. Ovozingiz javob olish uchun Azure va Claude xizmatlariga yuboriladi, O‘rgan uni saqlamaydi. Manzil, telefon va parolingizni aytmang. 18 yoshdan kichik bo‘lsangiz, avval ota-onangizdan ruxsat so‘rang.</p>`)}
async function page(){const hash=location.hash;quit(C);C=null;hush();if(!ACC.me())return shell(LIB.box('<h2>Avval kiring</h2><p>AI bilan gaplashish uchun hisobingizga kiring.</p><a class="btn signal" href="#kirish">Kirish</a>'));
  shell('<div class="skel" aria-label="Yuklanmoqda"><i></i><i></i></div>');try{await load();if(location.hash!==hash||C)return;if(!left.on&&ACC.me().role!=="admin")return shell(LIB.box("<h2>Tez orada</h2><p>AI suhbat hali ochilmagan.</p>"));setup()}
  catch(e){if(location.hash===hash)shell(LIB.box(`<h2>Hali ochilmagan</h2><p>${esc(ACC.say(e))}</p>`))}}
/* bosh sahifadagi karta: AI yoqilgandan keyingina chiqadi */
async function home(){const el=$("htalk");if(!el||!ACC.me())return;try{await load()}catch(e){return}if($("htalk")!==el||!left.on)return;
  el.innerHTML=`<a class="hcard u" style="--h:262" href="#suhbat"><span><b>AI bilan suhbat</b><small>${left.left===null?"Cheksiz gapirish mashqi":left.left>=5?`${mins(left.left)} bor`:"Vaqt tugadi"}</small></span><span class="arr" aria-hidden="true">›</span></a>`}

/* ---------- admin: tekshirish va yoqish ---------- */
async function admin(){const el=$("aibox");if(!el)return;try{const sb=await ACC.lib(),r=ACC.need(await sb.rpc("admin_ai",{turn_on:null}));if($("aibox")!==el)return;
    el.innerHTML=`<h2>AI suhbat</h2><p>${r.on?"Yoqilgan":"O‘chiq"}. Bu oy ${r.users} kishi ${mins(r.secs)} gaplashdi${r.secs>=600?`, taxminan $${(r.secs/3600).toFixed(1)}`:""}.</p><p class="hint">Aniq xarajat Azure va Claude hisoblarida. Tekin va oddiy Premium uchun umumiy chegara: oyiga ${Math.round(r.cap/3600)} soat. Premium Plus unga kirmaydi.</p><div id="aires"></div><div class="row-btns left"><button class="btn" data-tk="check">Ulanishni tekshirish</button><button class="btn" data-tk="${r.on?"off":"on"}">${r.on?"O‘chirish":"Hammaga yoqish"}</button></div>`}
  catch(e){if($("aibox")===el)el.innerHTML=`<h2>AI suhbat</h2><p class="hint">${esc(ACC.say(e))}</p>`}}
async function check(b){b.disabled=true;const el=$("aires");el.innerHTML='<p class="hint">Tekshirilmoqda, 10–20 soniya…</p>';try{const r=await call({act:"check"}),N={gb:"Britan ovozi va nutqni tushunish",us:"Amerikan ovozi",talk:"Suhbatdosh (Claude)",grade:"Baholovchi (Claude)"};
    el.innerHTML=r.miss?`<p>Secrets bo‘limida yetishmayapti: <b>${r.miss.map(esc).join(", ")}</b></p>`:`<ul class="pin">${Object.entries(N).map(([k,n])=>`<li>${n}: <b>${r.out[k]==="ok"?"ishlayapti":esc(ERR[r.out[k]]||"xato")}</b></li>`).join("")}</ul>${r.ok?"<p>Hammasi tayyor. Endi “Hammaga yoqish”ni bosing.</p>":""}`}
  catch(e){el.innerHTML=`<p>${esc(e.message==="no_ai"||e instanceof TypeError?"“ai” funksiyasi topilmadi. Supabase’da nomi aynan ai ekanini va Verify JWT o‘chiqligini tekshiring.":tell(e))}</p>`}b.disabled=false}
async function power(on,b){b.disabled=true;try{const sb=await ACC.lib();ACC.need(await sb.rpc("admin_ai",{turn_on:on}));toast(on?"AI suhbat yoqildi":"AI suhbat o‘chirildi");admin()}catch(e){toast(ACC.say(e));b.disabled=false}}

document.getElementById("app").addEventListener("click",e=>{const b=e.target.closest("[data-tk]");if(!b||b.disabled)return;const a=b.dataset.tk;
  if(a==="set"){const {k,v}=b.dataset;set[k]=v;if(k==="mode")set.topic=TOPICS[v][0][0];try{localStorage.setItem(KEEP,JSON.stringify(set))}catch(x){}const y=scrollY;setup();window.scrollTo(0,y);const n=app.querySelector(`[data-k="${k}"][data-v="${v}"]`);if(n)n.focus({preventScroll:true})}
  else if(a==="go")begin(b);else if(a==="new")page();else if(a==="check")check(b);else if(a==="on"||a==="off")power(a==="on",b);
  else if(!C)return;else if(a==="end")end();else if(a==="type"){C.type=!C.type;bar();const i=$("tin");if(i)i.focus()}
  else if(a==="mic"){if(C.st==="say"){hush();if(C.card&&!C.ready)return prep();C.st="idle";bar();if(C.done)end()}else if(C.st==="prep")go2(),C.type||rec();else if(C.st==="idle")rec();else if(C.st==="rec"&&C.rec&&C.rec.state==="recording")C.rec.stop()}});
document.getElementById("app").addEventListener("submit",e=>{if(e.target.id!=="tform")return;e.preventDefault();const t=$("tin").value.trim();if(!C||C.st!=="idle"||!t)return;answer(t)});
return{page:h=>h==="#suhbat"?"talk":null,owns:p=>p==="talk",render:page,home,admin,leave(){quit(C);C=null;hush()},forget(){left=null}}})();
