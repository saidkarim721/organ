/* O‘yin rejimi: ekranda bitta savol, javob darhol tekshiriladi. Kim nimani ochishini baza hal qiladi (supabase/5-premium.sql). */
const PLAY=(()=>{
const need=ACC.need,say=ACC.say,DOING="organ-quest-v1";
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const CHK='<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 13l5 5L20 6"/></svg>';
const EAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';
const norm=t=>t.toLowerCase().replace(/[‘’ʻʼ`“”–—]/g,c=>"‘’ʻʼ`".includes(c)?"'":"“”".includes(c)?'"':"-").replace(/\s+/g," ").replace(/[\s.,!?;:]+$/,"").trim();
const premiumOn=()=>{const m=ACC.me();return !!m&&(m.role!=="student"||live(st.until)||live(st.plus_until))};
const live=d=>!!d&&new Date(d)>new Date(),plusOn=()=>{const m=ACC.me();return !!m&&(m.role!=="student"||live(st.plus_until))};

/* ---------- kunlik topshiriq va o‘yinlar (bosh sahifa) ---------- */
const quest=()=>{const q=get(DOING);return q&&q.d===day()?q:{d:day()}};
function did(k){const q=quest();if(q[k])return;q[k]=1;put(DOING,q);prize()}
const QS=()=>{const q=quest(),n=Math.min(10,S.days[day()]||0);return[["10 ta to‘g‘ri javob",n>=10,`${n} / 10`],["5 ta ketma-ket to‘g‘ri",!!q.combo,q.combo?"1 / 1":"0 / 1"],["Bitta mashqni 70% bilan tugatish",!!q.lesson,q.lesson?"1 / 1":"0 / 1"]]};
function prize(){const q=quest();if(q.won||!QS().every(x=>x[1]))return;q.won=1;put(DOING,q);setTimeout(()=>{toast("Bugungi 3 ta topshiriq bajarildi!")},900)}
const WD=["Ya","Du","Se","Ch","Pa","Ju","Sh"];
function week(){const t=new Date();return Array.from({length:7},(_,i)=>{const d=new Date(t);d.setDate(t.getDate()-6+i);const n=S.days[day(d)]||0;return`<span class="${n?"hit":""} ${i===6?"now":""}" style="--i:${i}"><i>${n?CHK:""}</i><small>${WD[d.getDay()]}</small></span>`}).join("")}
function homeBox(){const l=QS(),n=l.filter(x=>x[1]).length,s=streak();
  return`<section class="daily"><div class="dtop"><h2>Bugungi topshiriq</h2><p>${n===3?"Hammasi bajarildi. Ertaga yangisi beriladi.":s?`${s} kunlik seriya. Uzmang!`:`${n} / 3 bajarildi`}</p></div>
    <ul class="qlst">${l.map(([t,ok,c])=>`<li class="${ok?"ok":""}"><span aria-hidden="true">${ok?CHK:""}</span><b>${t}</b><small>${c}</small></li>`).join("")}</ul>
    <div class="wkdays" role="img" aria-label="Oxirgi 7 kun: ${s} kunlik seriya">${week()}</div></section>`}
const homeGames=()=>`<div class="uhd"><h2 class="h">Tez o‘yinlar</h2></div><section class="games">
  <button data-a="quick" data-m="match">${SCENE.cards()}<b>Juftlash</b><small>${S.best.m?`Rekord: ${S.best.m} soniya`:"Vaqtga qarshi"}</small></button>
  <button data-pl="lucky">${SCENE.dice()}<b>Omadli mashq</b><small>Tasodifiy mavzu</small></button>
  <a href="#unit-all/test">${SCENE.target()}<b>So‘z ovi</b><small>Tarjimasini toping</small></a>
  <a href="#unit-all/write">${SCENE.keycap()}<b>Kim xatosiz?</b><small>Inglizchasini yozing</small></a></section>`;
async function homePremium(){const el=$("hprem");if(!el||!ACC.me())return;await status();if($("hprem")!==el||!st.ok||premiumOn())return;
  const q=kunlik();el.innerHTML=`<a class="hcard goldc u" style="--h:44" href="#premium"><span><b>Premium</b><small>${q?q.left?`Bugun yana ${q.left} ta premium mashq tekin`:"Bugungi tekin mashqlar tugadi":"Har mavzuda to‘liq mashq va test"}</small></span>${q?pips(q):""}<span class="arr" aria-hidden="true">›</span></a>`}
function lucky(){const us=cat0().filter(u=>u.ready);if(!ACC.me()||!us.length)return go("#unit-"+pickOne(ALL)+"/ex");go("#dars-"+pickOne(us).id)}
const pickOne=l=>l[Math.floor(Math.random()*l.length)],cat0=()=>LIB.units();

/* ---------- premium holati ---------- */
let st={ok:false},who="",at=0,perDay=null;/* st.q: {limit,left}. 6-limit.sql hali ishlatilmagan bo‘lsa yo‘q */
const quotaOf=async sb=>{const r=await sb.rpc("premium_left",{});return r.error?null:r.data};
const kunlik=()=>!premiumOn()&&st.q&&st.q.limit?st.q:null;
const pips=q=>`<span class="pips" role="img" aria-label="Bugun qoldi: ${q.left} / ${q.limit}">${Array.from({length:q.limit},(_,i)=>`<i ${i<q.left?"":'class="off"'}></i>`).join("")}</span>`;
/* 7-ai.sql hali ishlatilmagan bo‘lsa, eski ustunlar bilan */
const rowOf=async(sb,id)=>{const r=await sb.from("premium").select("until,asked_at,plus_until,asked_plan").eq("user_id",id).maybeSingle();return r.error?need(await sb.from("premium").select("until,asked_at").eq("user_id",id).maybeSingle()):r.data};
async function status(force){const m=ACC.me();if(!m){st={ok:false};who="";return st}if(!force&&who===m.id&&Date.now()-at<60000)return st;
  try{const sb=await ACC.lib(),[r,q]=await Promise.all([rowOf(sb,m.id),quotaOf(sb)]);if(ACC.me()!==m&&(ACC.me()||{}).id!==m.id)return st;st={ok:true,...(r||{}),q};who=m.id;at=Date.now()}catch(e){if(who!==m.id)st={ok:false}}return st}
const dmy=x=>new Date(x).toLocaleDateString("ru-RU");
const PL=[[1,"1 oy"],[3,"3 oy"],[12,"1 yil"]],OFFER=[29000,69000,199000],OFFER2=[5000,15000,60000],SALE=false/* oddiy Premium sotuvda emas; qaytarish uchun true */,NAME={premium:"Premium",plus:"Premium Plus"};let aiOn=false,plan=1,tier="",pinfo="",redraw=null;
const som=n=>String(n).replace(/\B(?=(\d{3})+$)/g,"\u00a0"),TG=/^[A-Za-z]\w{3,31}$/;
const three=p=>Array.isArray(p)&&p.length===3&&p.every(n=>Number.isInteger(n)&&n>0);
const offer=v=>{try{const o=JSON.parse(v);if(o&&three(o.p))return{p:o.p,p2:three(o.p2)?o.p2:OFFER2,tg:TG.test(o.tg)?o.tg:"",card:/^\d{16}$/.test(o.card)?o.card:"",own:String(o.own||""),note:String(o.note||"")}}catch(e){}const t=String(v||"").trim().replace(/^@/,"");return TG.test(t)?{p:OFFER,p2:OFFER2,tg:t,card:"",own:"",note:""}:null};
const card4=c=>c.replace(/(\d{4})(?=\d)/g,"$1 ");
const INSIDE=[["4000 Essential Words 1–6","har unitda so‘zlarni topish, eshitib yozish, yodlash va hikoya so‘zlari"],["Destination B2 va C1&C2","har unitda so‘zlar, phrasal verbs, so‘z yasalishi, qoida qadamlari va yakuniy test: 4 400 dan ortiq savol"],["Reading Challenge 1–3","har matnga yakuniy test va so‘zlarni yozish: 2 700 dan ortiq savol"],["Listening Strategies","28 ta qo‘shimcha audio mashq"],["Cambridge IELTS","Reading to‘liq savollari, Listening, 42 ta Writing va 28 ta Speaking topshirig‘i. IELTS matnlari testlar orasida takrorlanadi"]];
/* premiumi tugayotgan odamga o‘z tarifini uzaytirish taklif qilinadi, qimmatrog‘i emas */
const tier0=()=>!SALE||plusOn()||premiumOn()&&new Date(st.until)-Date.now()>=7*864e5?"plus":"premium";
async function page(){
  const hash=location.hash,draw=()=>{const m=ACC.me(),on=premiumOn(),staff=m&&m.role!=="student",plus=on&&!staff&&plusOn(),end=plus?st.plus_until:st.until,soon=on&&!staff&&new Date(end)-Date.now()<7*864e5,o=offer(pinfo),two=!!(o&&o.p2),asked=st.asked_at,T=two?asked&&SALE?st.asked_plan||"premium":tier||tier0():"premium",buy=!staff&&(!on||soon||two&&!plus),P=o&&(T==="plus"?o.p2:o.p);
    const till=on&&!staff?`<p><b>${NAME[plus?"plus":"premium"]} yoqilgan:</b> ${dmy(end)} gacha</p>`:"",name=PL[plan][1],sum=o?som(P[plan])+" so‘m":"",pick=buy&&two&&!asked?`<div class="seg two" role="group" aria-label="Tarif">${["premium","plus"].map(k=>`<button type="button" data-pl="tier" data-v="${k}" aria-pressed="${k===T}" ${k==="premium"&&!SALE?"disabled":""}>${NAME[k]}${k==="premium"&&!SALE?"<small>Sotuvda yo‘q</small>":""}</button>`).join("")}</div><p>${T==="plus"?`Hamma mashq va cheksiz AI suhbat${aiOn?"":" (suhbat tez orada ochiladi)"}.`:"Hamma mashq va kuniga 5 daqiqa AI suhbat."}</p>`:"";
    const tiles=buy&&o?`<div class="plans" role="group" aria-label="Muddatni tanlang">${PL.map(([n,t],i)=>`<button type="button" data-pl="plan" data-i="${i}" aria-pressed="${i===plan}"><b>${t}</b><span>${som(P[i])} so‘m</span><small>${n>1?`oyiga ${som(Math.round(P[i]/n/100)*100)}`:"sinab ko‘rish"}</small></button>`).join("")}</div>`:"";
    const pay=buy&&m&&asked&&o?`<ol class="paysteps"><li><b>${sum}</b> to‘lang (${two?NAME[T]+", ":""}${name}).${o.card?` <span class="pcard"><b>${card4(o.card)}</b>${o.own?` <small>${esc(o.own)}</small>`:""} <button type="button" class="btn" data-pl="card">Nusxa olish</button></span>`:o.tg?" Karta raqamini Telegramda so‘rang.":""}</li><li>${o.tg?"Chekni Telegramda yuboring. Nikingiz xabarga o‘zi yoziladi.":"Chekni ustozingizga ko‘rsating."}</li><li>Admin tekshirib, premiumni ochadi.</li></ol>`:"";
    const act=!m?'<a class="btn signal" href="#royxat">Bepul hisob ochish</a><p class="hint">Avval hisob oching, keyin premium so‘raysiz.</p>':staff?'<p class="hint">Ustoz va adminga hamma mashq ochiq.</p>':!buy?'<a class="btn signal" href="#kutubxona">Mashqlarga o‘tish</a>':asked?`<p><b>So‘rovingiz yuborilgan.</b>${o?"":" Admin tasdiqlagach, hamma mashq ochiladi."}</p>${pay}${o&&o.tg?`<a class="btn signal" target="_blank" rel="noopener" href="https://t.me/${o.tg}?text=${encodeURIComponent(`Salom! O‘rgan ${two?NAME[T]:"premium"}: ${name}, ${sum}. Nikim: ${m.nick}`)}">Telegramda yozish</a>`:""}`:`<button class="btn signal" data-pl="ask">${on&&(T==="plus")===plus?"Uzaytirish":(two?NAME[T]:"Premium")+" so‘rash"}</button>${o?'<p class="hint">Pul o‘zi yechilmaydi. To‘lov yo‘li keyingi qadamda chiqadi.</p>':""}`;
    app.innerHTML=LIB.top("Premium","Har mavzuning to‘liq mashqi",["#home","Bosh sahifa"],232)+`<main class="in"><section class="panel pop goldp"><h2>${on?"Sizga hammasi ochiq":"To‘liq mashqlarni oching"}</h2>${till}${pick}${tiles}${act}
      ${buy&&pinfo&&(!o||o.note)?`<div class="pinfo">${LIB.fmt(o?o.note:pinfo)}</div>`:""}${buy?'<p class="hint">Yoshingiz 18 dan kichik bo‘lsa, to‘lovni ota-onangiz bilan qiling.</p>':""}
      <div class="cmp"><div><b>Tekin</b><ul><li>Destination B1 to‘liq</li><li>Har mavzuda boshlang‘ich mashq</li>${perDay?`<li>Kuniga ${perDay} ta premium mashq</li>`:""}<li>Guruh, vazifa va reyting</li></ul></div><div class="gold"><b>Premium${SALE?"":" · sotuvda yo‘q"}</b><ul>${perDay?"<li>Hamma mashq cheklovsiz</li>":""}<li>25 000 dan ortiq qo‘shimcha savol</li><li>Yakuniy test va eshitib yozish</li><li>IELTS Listening, Writing, Speaking</li>${two?"<li>AI suhbat: kuniga 5, oyiga 60 daqiqa</li>":""}</ul></div>${two?"<div class=\"gold plusc\"><b>Premium Plus</b><ul><li>Premiumdagi hamma narsa</li><li>AI bilan cheksiz suhbat"+(aiOn?"":" (tez orada)")+"</li></ul></div>":""}</div>
      <details class="xfold"><summary>Premiumda aynan nima bor?</summary><div class="xin"><ul class="pin">${INSIDE.map(([a,b])=>`<li><b>${a}</b>: ${b}</li>`).join("")}</ul><p class="hint">Mashqlarni O‘rgan tuzgan, ular kitob matni emas.</p></div></details></section></main>`};
  redraw=()=>{if(location.hash===hash)draw()};draw();await status(true);redraw();try{const sb=await ACC.lib(),r=need(await sb.from("settings").select("value").eq("key","premium_info").maybeSingle());pinfo=r?r.value:"";const d=await sb.rpc("premium_limit",{});perDay=d.error?null:d.data;const a=ACC.me()?await sb.rpc("ai_left",{}):{};aiOn=!!(a.data&&a.data.on)}catch(e){}if(location.hash===hash)draw()}
const payForm=(v,has)=>{const o=offer(v)||{p:OFFER,tg:"",card:"",own:"",note:v||""},p2=o.p2||OFFER2;
  return `<details class="xfold" ${v?"":"open"}><summary>Narx va to‘lov${v?"":" (hali saqlanmagan)"}</summary><form class="xin" id="payf"><b>Premium${SALE?"":" (sotuvda yo‘q)"}</b><div class="plans">${PL.map(([n,t],i)=>`<label class="field"><span>${t}, so‘m</span><input id="pp${i}" inputmode="numeric" maxlength="11" required value="${som(o.p[i])}"></label>`).join("")}</div>
    ${has?`<b>Premium Plus (cheksiz AI)</b><div class="plans">${PL.map(([n,t],i)=>`<label class="field"><span>${t}, so‘m</span><input id="pq${i}" inputmode="numeric" maxlength="11" value="${som(p2[i])}" placeholder="${som(p2[i])}"></label>`).join("")}</div><p class="hint">Bo‘sh qoldirsangiz, boshlang‘ich narx turadi: ${OFFER2.map(som).join(" / ")} so‘m.</p>`:'<p class="hint">Premium Plus uchun avval supabase/7-ai.sql faylini ishga tushiring.</p>'}
    <label class="field"><span>Telegram nikingiz</span><input id="ptg" required maxlength="50" autocapitalize="off" spellcheck="false" placeholder="@nik" value="${o.tg?"@"+o.tg:""}"><small>O‘quvchi chekni shu yerga yuboradi</small></label>
    <label class="field"><span>Karta raqami (ixtiyoriy)</span><input id="pcard" inputmode="numeric" maxlength="19" autocomplete="off" value="${card4(o.card)}"><small>Yozmasangiz, o‘quvchi uni Telegramda so‘raydi</small></label>
    <label class="field"><span>Karta egasining ismi (ixtiyoriy)</span><input id="pown" maxlength="60" autocomplete="off" value="${esc(o.own)}"></label>
    <label class="field"><span>Qo‘shimcha izoh (ixtiyoriy)</span><textarea id="pnote" rows="2" maxlength="400">${esc(o.note)}</textarea></label>
    <p class="hint">Bular premium sahifasida hammaga ko‘rinadi.</p><button class="btn">Saqlash</button></form></details>`};
async function savePay(f){const p=[0,1,2].map(i=>+$("pp"+i).value.replace(/\D/g,"")),tg=$("ptg").value.trim().replace(/^(https?:\/\/)?(t\.me\/)?@?/i,""),card=$("pcard").value.replace(/\D/g,"");
  const q=[0,1,2].map(i=>+($("pq"+i)||{value:""}).value.replace(/\D/g,"")),p2=q.some(Boolean)?q:null;if(p.concat(p2||[]).some(n=>n<1000||n>1e7))return toast("Narx 1 000 dan 10 000 000 so‘mgacha bo‘lsin");if(!TG.test(tg))return toast("Telegram nikini tekshiring");if(card&&card.length!==16)return toast("Karta raqami 16 ta raqam bo‘ladi");
  const b=f.querySelector("button");b.disabled=true;try{const sb=await ACC.lib();need(await sb.rpc("admin_premium_info",{info:JSON.stringify({p,...(p2?{p2}:{}),tg,card,own:$("pown").value.trim(),note:$("pnote").value.trim()})}));toast("Saqlandi")}catch(x){toast(say(x))}b.disabled=false}
async function ask(b){b.disabled=true;try{const sb=await ACC.lib();const o=offer(pinfo);let r=await sb.rpc("request_premium",o?{plan:tier||tier0()}:{});if(r.error&&r.error.code==="PGRST202")r=await sb.rpc("request_premium",{});need(r);toast("So‘rov yuborildi");await status(true);page()}catch(e){toast(say(e));b.disabled=false}}
/* yopiq dars o‘rnida */
const what=l=>l.n?`Bu premium mashq: ${l.n} ta savol.`:"Bu premium topshiriq.";
const locked=(l,free)=>{const q=kunlik();if(!q)return shutBox(l,free);
  return q.left?`<div class="panel pop goldp"><h2>${esc(l.title)}</h2><p>${what(l)}</p><p class="quota">${pips(q)}<b>Bugun yana ${q.left} ta mashq ochsangiz bo‘ladi</b></p><button class="btn signal" data-pl="unlock" data-id="${l.id}">Mashqni ochish</button><p class="hint">Ochilgan mashq kun oxirigacha sizniki. Premiumda hammasi cheklovsiz.</p></div>`
    :`<div class="panel pop goldp"><h2>Bugungi ${q.limit} ta mashq tugadi</h2><p class="quota">${pips(q)}<b>Ertaga yana ${q.limit} ta ochiladi</b></p><p>Hisob har kuni soat 00:00 da (Toshkent vaqti) yangilanadi.</p>${free?`<a class="btn signal" href="${free}">Tekin mashq</a><a class="btn" href="#premium">Cheklovsiz ochish</a>`:'<a class="btn signal" href="#premium">Cheklovsiz ochish</a>'}</div>`};
async function unlock(b){b.disabled=true;const id=b.dataset.id;try{const sb=await ACC.lib(),q=need(await sb.rpc("unlock_lesson",{target:id}));st.q=q;LIB.opened(id)}
  catch(e){if(/daily_limit/.test(e.message)&&st.q){st.q.left=0;navigate();return}toast(say(e));b.disabled=false}}
const left=l=>{const q=l.access==="premium"&&kunlik();return q?`<p class="quota small">${pips(q)}<span>${q.left?`Bu mashq bugun ochiq. Yana ${q.left} ta ochishingiz mumkin`:"Bu mashq bugun ochiq. Bugungi boshqa mashqlar tugadi"}</span></p>`:""};
const shutBox=(l,free)=>`<div class="panel pop goldp"><h2>${esc(l.title)}</h2><p>${what(l)} Shu mavzuning boshlang‘ich mashqi tekin.</p><a class="btn signal" href="#premium">Premium haqida</a>${free?`<a class="btn" href="${free}">Tekin mashq</a>`:""}</div>`;

/* ---------- dars sahifasidagi kirish oynasi ---------- */
const script=l=>{const m=(l.body||"").match(/^([\s\S]*?)\n?\[\[audio\]\]\n([\s\S]*)$/);return m?{tip:m[1],text:m[2]}:null};
const intro=(n,best)=>`<div class="panel pop startp"><h2>${n} ta savol</h2><p class="hint">${best?`Eng yaxshi natijangiz: ${best.best} / ${best.total}`:"Har javobdan keyin to‘g‘risini ko‘rasiz"}</p><button class="btn signal" data-pl="start">${best?best.best===best.total?"Yana o‘ynash":"Natijani oshirish":"Boshlash"}</button></div>`;
/* Writing va Speaking uchun yozish maydoni va taymer */
const NOTE="organ-pad-v1";
const extra=l=>l.kind==="writing"?`<div class="wpad"><label class="field" for="pad"><span>Javobingiz</span><textarea id="pad" rows="10" spellcheck="false" placeholder="Shu yerga yozing. Matn shu qurilmada saqlanadi.">${esc((get(NOTE)||{})[l.id]||"")}</textarea></label><div class="padf"><span id="padn"></span><button class="btn small" data-pl="copy">Nusxa olish</button></div></div>`
  :l.kind==="speaking"?'<div class="panel spk"><div class="clock" id="spkc" role="timer">1:00</div><p id="spkt">1 daqiqa tayyorlaning, keyin 2 daqiqa gapiring</p><button class="btn signal" data-pl="talk">Taymerni boshlash</button></div>':"";
function bind(l){const p=$("pad");if(p){const c=()=>{const n=(p.value.trim().match(/\S+/g)||[]).length;$("padn").textContent=n+" ta so‘z"};c();p.oninput=()=>{c();const d=get(NOTE)||{};d[l.id]=p.value;const k=Object.keys(d);if(k.length>30)delete d[k[0]];put(NOTE,d)}}}
let tick=null;
function talk(b){if(tick){clearInterval(tick);tick=null;b.textContent="Taymerni boshlash";$("spkc").textContent="1:00";return}
  let end=Date.now()+60000,prep=true;b.textContent="To‘xtatish";const f=()=>{const c=$("spkc");if(!c){clearInterval(tick);tick=null;return}const s=Math.max(0,Math.ceil((end-Date.now())/1000));c.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0");c.classList.toggle("live",!prep);
    $("spkt").textContent=prep?"Tayyorlaning: 3–4 ta so‘z yozib oling":"Gapiring!";if(s)return;FX.sfx.right();if(prep){prep=false;end=Date.now()+120000}else{clearInterval(tick);tick=null;FX.sfx.win();$("spkt").textContent="Zo‘r! Ovozingizni yozib, ustozingizga ham yuborishingiz mumkin.";b.textContent="Yana bir marta"}};f();tick=setInterval(f,250)}

/* ---------- o‘yin ---------- */
let G=null;
function parseQ(q){const m=q.prompt.match(/\n?\[\[(say:)?([\s\S]*?)\]\]\s*$/),text=m?q.prompt.slice(0,m.index):q.prompt;return{text,say:m&&m[1]?m[2]:"",tiles:m&&!m[1]?m[2].split("|"):null,opts:q.options.length?q.options:null}}
/* ovozli o‘qish: gaplar navbat bilan, ikki kishining ovozi farq qiladi */
function voice(text,slow){if(!canSpeak)return toast("Bu brauzerda ovozli o‘qish ishlamaydi. Chrome yoki Safari da oching");speechSynthesis.cancel();
  const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),gb=vs.find(v=>/GB/i.test(v.lang))||vs[0],two=vs.find(v=>v!==gb&&v.lang===(gb||{}).lang)||gb;
  text.split(/ - /).forEach((turn,t)=>(turn.match(/[^.?!]+[.?!]*(\s|$)|\S+$/g)||[turn]).forEach(s=>{if(!s.trim())return;const u=new SpeechSynthesisUtterance(s.trim());u.lang="en-GB";const v=t%2?two:gb;if(v)u.voice=v;u.pitch=t%2?1.25:.95;u.rate=slow?.7:.92;speechSynthesis.speak(u)}))}
const hush=()=>{if(canSpeak)speechSynthesis.cancel()};
async function start(x,b){/* {les,qs,hue,best,next,done} */
  if(b)b.disabled=true;try{const sb=await ACC.lib();need(await sb.rpc("play_start",{target:x.les.id}))}catch(e){toast(say(e));if(b)b.disabled=false;return}
  if(b){if(!b.isConnected)return;b.disabled=false}
  close();combo=0;const s=script(x.les),txt=s?"":x.les.kind==="reading"?x.les.body:"";
  G={...x,s,txt,list:x.qs.map(q=>({...q,v:parseQ(q)})),i:0,right:0,miss:[],keys:{},again:false,state:"ask",val:"",picked:[],from:document.activeElement,show:!!txt};
  const el=document.createElement("div");el.className="game u";el.id="game";el.style.setProperty("--h",x.hue);el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",x.les.title);document.body.append(el);document.body.classList.add("playing");
  el.addEventListener("click",click);el.addEventListener("keydown",keys);frame()}
function close(){const el=$("game");if(!el)return;hush();el.remove();document.body.classList.remove("playing");const g=G;G=null;if(g&&g.from&&g.from.isConnected)g.from.focus()}
function frame(){const el=$("game");
  el.innerHTML=`<header class="gtop"><button class="btn icon" data-g="quit" aria-label="O‘yindan chiqish">✕</button><div class="gway" role="progressbar" aria-label="Savollar" aria-valuemin="0" aria-valuemax="${G.list.length}"><i></i></div><b class="gfire" id="gfire" hidden></b></header>
    <main class="gmain ${G.txt?"withtext":""}">${G.txt?`<section class="gtext" id="gtext"><button class="btn small" data-g="text" aria-expanded="true">Matnni yashirish</button><div class="ltext">${LIB.fmt(G.txt)}</div></section>`:""}<section class="gq" id="gq"></section></main><footer class="gfoot" id="gfoot"></footer>`;
  draw()}
const Q=()=>G.list[G.i];
function draw(){
  const q=Q(),v=q.v,n=G.list.length;G.state="ask";G.val="";G.picked=[];$("game").classList.remove("yes","nope");
  const way=$("game").querySelector(".gway");way.style.setProperty("--p",G.i/n);way.setAttribute("aria-valuenow",G.i);fire();
  const parts=v.text.split("___"),gap='<span class="blank" id="gap">&nbsp;</span>',ask=parts.map(x=>esc(x)).join(gap).replace(/\n/g,"<br>");
  const word=v.say?`<button class="ear" data-g="say" aria-label="So‘zni eshitish">${EAR}</button>`:"",aud=G.s?`<div class="gaud"><button class="ear" data-g="hear" aria-label="Yozuvni eshitish">${EAR}</button><button class="btn small" data-g="slow">Sekinroq</button></div>`:"";
  const field=v.opts?`<div class="gopts" role="group" aria-label="Javoblar">${v.opts.map((o,i)=>`<button data-g="opt" data-i="${i}" style="--i:${i}"><kbd>${i+1}</kbd><span>${esc(o)}</span></button>`).join("")}</div>`
    :v.tiles?'<div class="wline" id="gline" aria-label="Siz tuzgan gap"></div><div class="gbank" id="gbank"></div>'
    :'<input class="lin ginp" id="ginp" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Javobingiz" placeholder="Javobingiz">';
  $("gq").innerHTML=`<div class="gcard">${aud}<p class="gno">${G.again?"Xatolar ustida":`${G.i+1}-savol`}${v.tiles?" · Gapni tuzing":""}</p><h2 class="gask" tabindex="-1" lang="${v.tiles?"uz":"en"}">${ask}</h2>${word}${field}</div>`;
  if(v.tiles)tiles();foot();
  const inp=$("ginp");if(inp){inp.oninput=()=>{G.val=inp.value;foot()};if(matchMedia("(hover: hover)").matches||G.i)inp.focus({preventScroll:true})}else $("gq").querySelector(".gask").focus({preventScroll:true});
  $("game").querySelector(".gmain").scrollTop=0;if(v.say)setTimeout(()=>{if(G&&Q()===q)voice(v.say)},250);else if(G.s&&!G.i&&!G.again)voice(G.s.text)}
function fire(){const f=$("gfire");f.hidden=combo<2;f.textContent=combo+" ketma-ket"}
function tiles(){const t=Q().v.tiles;$("gline").innerHTML=G.picked.map(i=>`<button data-g="un" data-i="${i}">${esc(t[i])}</button>`).join("")||'<span class="hint">So‘zlarni tartib bilan bosing</span>';
  $("gbank").innerHTML=t.map((w,i)=>`<button data-g="add" data-i="${i}" ${G.picked.includes(i)?"disabled":""}>${esc(w)}</button>`).join("");G.val=G.picked.length===t.length?G.picked.map(i=>t[i]).join(" "):""}
function foot(r){const el=$("gfoot");
  if(G.state==="ask")el.innerHTML=Q().v.opts?"":`<button class="btn signal wide" data-g="check" ${G.val.trim()?"":"disabled"}>Tekshirish</button>`;
  else if(G.state==="wait")el.innerHTML='<button class="btn signal wide" disabled>Tekshirilmoqda…</button>';
  else el.innerHTML=`<div class="gfb ${r.ok?"ok":"no"}" role="status">${r.ok?CHK:""}<b>${r.ok?pickOne(["To‘g‘ri!","Zo‘r!","Ajoyib!","Barakalla!"]):"To‘g‘ri javob:"}</b>${r.ok?"":`<span>${r.answers.slice(0,2).map(esc).join(" yoki ")}</span>`}</div><button class="btn signal wide" data-g="next">Davom etish</button>`}
async function answer(val){
  if(G.state!=="ask"||!val.trim())return;const g=G,q=Q();G.state="wait";$("gq").classList.add("lock");foot();let r;
  if(G.again){const a=G.keys[q.id];r={ok:a.some(x=>norm(x)===norm(val)),answers:a}}
  else try{const sb=await ACC.lib();r=need(await sb.rpc("play_answer",{target:G.les.id,ex:q.id,given:val.trim().slice(0,500)}))}
  catch(e){if(G!==g)return;$("gq").classList.remove("lock");G.state="ask";foot();if(e.message==="no_run"){toast("O‘yin boshqa oynada tugagan. Qaytadan boshlang");close();return}toast(say(e));return}
  if(G!==g)return;G.state="done";G.keys[q.id]=r.answers;
  const right=r.answers.map(norm),box=$("gq").querySelector(".gcard");
  $("gq").querySelectorAll('[data-g="opt"]').forEach((b,i)=>{b.disabled=true;const o=norm(q.v.opts[i]);if(right.includes(o))b.classList.add("right");else if(o===norm(val))b.classList.add("wrong")});
  const gap=$("gap");if(gap){gap.textContent=r.ok?val.trim():r.answers[0];gap.classList.add(r.ok?"ok":"no")}const inp=$("ginp");if(inp){inp.disabled=true;inp.classList.add(r.ok?"right":"wrong")}
  hit($("gq").querySelector(".right")||box,r.ok);if(!r.ok){box.classList.add("shake")}fire();$("game").classList.add(r.ok?"yes":"nope");
  if(r.ok){if(!G.again){G.right++;S.days[day()]=(S.days[day()]||0)+1;save()}prize()}else G.miss.push(q);
  if(r.total!==undefined){G.res=r;if(r.right/r.total>=.7)did("lesson");G.done(r)}
  foot(r);const b=$("gfoot").querySelector('[data-g="next"]');b.focus({preventScroll:true});
  $("game").querySelector(".gway").style.setProperty("--p",(G.i+1)/G.list.length)}
function next(){if(G.state!=="done")return;hush();if(G.i<G.list.length-1){G.i++;const c=$("gq");c.classList.remove("lock");c.classList.remove("in2");void c.offsetWidth;c.classList.add("in2");return draw()}finish()}
function finish(){const r=G.res,p=r.right/r.total,m=G.miss,el=$("game");
  if(G.again){if(m.length){G.list=shuffle(m);G.miss=[];G.i=0;return frame()}toast("Hamma xato tuzatildi!")}
  const left=G.again?[]:m;el.classList.remove("yes","nope");el.innerHTML=`<header class="gtop"><button class="btn icon" data-g="quit" aria-label="Yopish">✕</button></header><main class="gmain gend"><div class="outcome"><div class="score">${ring(100*p,`${r.right}/${r.total}`,p>=.8?"great":"")}</div>${gradeMark(100*p)}</div><h2 tabindex="-1">${p===1?"Mukammal!":p>=.7?"Yaxshi natija!":"Yana bir urinib ko‘ring"}</h2>
    <p class="hint">Eng yaxshi natijangiz: ${r.best} / ${r.total}</p>
    ${G.s?`<details class="xfold"><summary>Yozuv matni</summary><div class="xin"><p>${esc(G.s.text).replace(/ - /g,"<br>– ")}</p></div></details>`:""}</main>
    <footer class="gfoot">${left.length?`<button class="btn signal wide" data-g="again">Xatolarni tuzatish (${left.length})</button><button class="btn wide" data-g="go">${esc(G.next.t)}</button>`:`<button class="btn signal wide" data-g="go">${esc(G.next.t)}</button><button class="btn wide" data-g="redo">Yana o‘ynash</button>`}</footer>`;
  el.querySelector("h2").focus();if(!G.again){p>=.7?FX.sfx.win():FX.sfx.flip()}}
function click(e){const b=e.target.closest("[data-g]");if(!b||b.disabled||!G)return;const a=b.dataset.g,i=+b.dataset.i;
  if(a==="quit"){if(G.state==="ask"&&G.i&&!G.res&&!ACC.twice(b,"Chiqish?"))return;close()}
  else if(a==="opt"){b.classList.add("pick");answer(Q().v.opts[i])}
  else if(a==="add"&&G.state==="ask"){G.picked.push(i);FX.sfx.tap();tiles();foot()}
  else if(a==="un"&&G.state==="ask"){G.picked=G.picked.filter(x=>x!==i);FX.sfx.tap();tiles();foot()}
  else if(a==="check")answer(G.val);else if(a==="next")next();
  else if(a==="say")voice(Q().v.say);else if(a==="hear")voice(G.s.text);else if(a==="slow")voice(G.s.text,true);
  else if(a==="text"){const t=$("gtext"),h=t.classList.toggle("off");b.textContent=h?"Matnni ko‘rsatish":"Matnni yashirish";b.setAttribute("aria-expanded",!h)}
  else if(a==="again"){G.list=shuffle(G.miss);G.miss=[];G.i=0;G.again=true;combo=0;frame()}
  else if(a==="redo"){const x=G;start(x)}
  else if(a==="go"){const h=G.next.h;close();location.hash===h?navigate():go(h)}}
function keys(e){if(!G)return;if(e.key==="Escape"){e.preventDefault();close();return}
  if(e.key==="Tab"){const f=[...$("game").querySelectorAll("button:not(:disabled),input:not(:disabled),summary")].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}return}
  if(e.key==="Enter"&&e.target.id==="ginp"){e.preventDefault();answer(G.val);return}
  if(G.state==="ask"&&!G.res&&Q().v.opts&&/^[1-9]$/.test(e.key)){const b=$("gq").querySelector(`[data-i="${e.key-1}"]`);if(b)b.click()}}

/* ---------- admin: so‘rovlar, narx, muddat ---------- */
const asks=async sb=>{const q=c=>sb.from("premium").select(c).not("asked_at","is",null).order("asked_at").limit(50),r=await q("user_id,asked_at,asked_plan,profiles(nick,name)");return r.error?{old:true,r:need(await q("user_id,asked_at,profiles(nick,name)"))}:{r:r.data}};
async function adminBox(){const el=$("prem");if(!el)return;try{const sb=await ACC.lib(),[{r,old},i]=await Promise.all([asks(sb),sb.from("settings").select("value").eq("key","premium_info").maybeSingle().then(need)]);if($("prem")!==el)return;
  el.innerHTML=`<h2>Premium so‘rovlari</h2><div class="alist">${r.map(x=>`<div class="arow" data-id="${x.user_id}" data-plan="${old?"premium":SALE?x.asked_plan||"premium":"plus"}"><div>${x.asked_plan==="plus"||!SALE?"<b>Plus</b> ":""}<a href="#user-${x.user_id}"><b>${esc(x.profiles.name)}</b> <small>@${esc(x.profiles.nick)}</small></a></div><div class="row-btns"><button class="btn" data-pl="grant" data-m="1">1 oy</button><button class="btn" data-pl="grant" data-m="3">3 oy</button><button class="btn" data-pl="grant" data-m="12">1 yil</button><button class="btn" data-pl="grant" data-m="-1" data-ask="Rad etilsinmi?">Rad etish</button></div></div>`).join("")||'<p class="hint">Yangi so‘rov yo‘q.</p>'}</div>
    ${payForm(i?i.value:"",!old)}`}
  catch(e){if($("prem")===el)el.innerHTML=`<h2>Premium</h2><p class="hint">${say(e)}</p>`}}
async function userBox(uid,role){const el=$("uprem");if(!el||role!=="student"){if(el)el.remove();return}try{const sb=await ACC.lib(),r=await rowOf(sb,uid);if($("uprem")!==el)return;const has=r&&"plus_until" in r||!r,line=(k,d)=>{const on=live(d),b=(m,t)=>`<button class="btn" data-pl="grant" data-m="${m}">${t}</button>`;return`<p><b>${NAME[k]}:</b> ${on?`${dmy(d)} gacha ochiq`:"yoqilmagan"}${r&&r.asked_at&&(r.asked_plan||"premium")===k?" · so‘rov yuborgan":""}</p><div class="row-btns left" data-id="${uid}" data-plan="${k}">${b(1,"+1 oy")}${b(3,"+3 oy")}${b(12,"+1 yil")}${on?'<button class="btn danger" data-pl="grant" data-m="0" data-ask="Bekor qilinsinmi?">Bekor qilish</button>':""}</div>`};
  el.innerHTML=`<h2>Premium</h2>${line("premium",r&&r.until)}${has?line("plus",r&&r.plus_until):""}`}catch(e){if($("uprem")===el)el.innerHTML=`<h2>Premium</h2><p class="hint">${say(e)}</p>`}}
async function grant(b){if(b.dataset.ask&&!ACC.twice(b,b.dataset.ask))return;const {id,plan:pl}=b.closest("[data-id]").dataset,m=+b.dataset.m,row=b.parentNode;row.querySelectorAll("button").forEach(x=>{x.disabled=true});
  try{const sb=await ACC.lib(),d=need(await sb.rpc("admin_set_premium",{target:id,months:m,...(pl==="plus"&&m>=0?{plan:"plus"}:{})}));toast(m>0?`${NAME[pl]||"Premium"} ${dmy(d)} gacha ochildi`:m?"So‘rov yopildi":(NAME[pl]||"Premium")+" bekor qilindi");if($("prem"))adminBox();else userBox(id,"student")}catch(e){toast(say(e));row.querySelectorAll("button").forEach(x=>{x.disabled=false})}}

document.getElementById("app").addEventListener("click",async e=>{const b=e.target.closest("[data-pl]");if(!b||b.disabled)return;const a=b.dataset.pl;
  if(a==="start")LIB.play(b);else if(a==="lucky")lucky();else if(a==="ask")ask(b);else if(a==="unlock")unlock(b);else if(a==="talk")talk(b);else if(a==="grant")grant(b);
  else if(a==="copy"){try{await navigator.clipboard.writeText($("pad").value);toast("Nusxa olindi")}catch(x){$("pad").select();toast("Matn belgilandi, nusxa oling")}}
  else if(a==="plan"){plan=+b.dataset.i;redraw();const n=document.querySelector(`[data-pl="plan"][data-i="${plan}"]`);if(n)n.focus()}
  else if(a==="tier"){tier=b.dataset.v;redraw();const n=document.querySelector(`[data-pl="tier"][data-v="${tier}"]`);if(n)n.focus()}
  else if(a==="card"){const c=offer(pinfo).card;try{await navigator.clipboard.writeText(c);toast("Karta raqami nusxalandi")}catch(x){toast(card4(c))}}});
document.getElementById("app").addEventListener("submit",e=>{if(e.target.id==="payf"){e.preventDefault();savePay(e.target)}});
return{page:h=>h==="#premium"?"premium":null,owns:p=>p==="premium",render:page,leave(){close();hush();if(tick){clearInterval(tick);tick=null}},forget(){st={ok:false};who="";tier="";plan=1;try{localStorage.removeItem(DOING);localStorage.removeItem(NOTE)}catch(e){}},
  start,intro,script,locked,left,extra,bind,did,homeBox,homeGames,homePremium,status,premiumOn,adminBox,userBox}})();
