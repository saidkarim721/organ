/* Hisob: kirish, ro‘yxatdan o‘tish, profil, admin. Ruxsatlarni baza tekshiradi (supabase/1-login.sql), bu yerda faqat ko‘rinish.
   key ga faqat “publishable” (anon) kalit yoziladi. secret va service_role kalit bu yerga hech qachon yozilmaydi. */
const CLOUD={url:"https://jxclnvvjmyuxvcwscvai.supabase.co",key:"sb_publishable_YMky2TGQFUqw7Aps6alplg_jZn_rzbD"};
const ACC=(()=>{
const MAIL="@organ.saidkarim721.github.io",OWNER="organ-owner",ME="organ-me",AUTH="organ-auth";
/* boshqa sayt bu sahifani o‘z ichiga yashirib, tugmalarni bostira olmaydi */
if(window.top!==window.self){document.body.innerHTML='<p style="padding:24px"><a href="https://saidkarim721.github.io/organ/" target="_blank" rel="noopener">O‘rgan saytini ochish</a></p>';throw new Error("frame")}
const PAGES={"#kirish":"login","#royxat":"signup","#profil":"profile","#admin":"admin","#admin-xabar":"admin","#admin-jurnal":"admin"};
const pageOf=h=>PAGES[h]||(/^#user-[0-9a-f-]{36}$/.test(h)?"user":null);
const ROLE={student:"O‘quvchi",teacher:"Ustoz",admin:"Admin"};
const on=!!CLOUD.key;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let sb=null,me=null,loading=null,busy=false,arm=null,half=false;/* half: parol to‘g‘ri, telefondagi kod hali kiritilmagan */
try{me=on&&get(AUTH)&&JSON.parse(get(ME))||null}catch(e){}
const remember=p=>{me=p;put(ME,p?JSON.stringify(p):null)};

/* kutubxona faqat kerak bo‘lganda yuklanadi */
function lib(){
  if(sb)return Promise.resolve(sb);
  return loading||(loading=new Promise((ok,no)=>{
    const make=()=>{sb=window.supabase.createClient(CLOUD.url,CLOUD.key,{auth:{storageKey:AUTH,detectSessionInUrl:false}});
      sb.auth.onAuthStateChange(ev=>{if(ev==="SIGNED_OUT"&&me&&!busy)setTimeout(()=>{sync.detach();remember(null);toast("Hisobdan chiqdingiz. Qayta kiring");navigate()})});ok(sb)};
    if(window.supabase)return make();
    const s=document.createElement("script");s.src="js/vendor/supabase.js";s.onload=make;s.onerror=()=>{loading=null;s.remove();no(Object.assign(new Error("fetch"),{name:"TypeError"}))};document.head.append(s)}))}

/* xatolar oddiy tilda */
const TEXT={invalid_credentials:"Login yoki parol noto‘g‘ri.",user_already_exists:"Bu login band. Boshqasini tanlang.",email_exists:"Bu login band. Boshqasini tanlang.",
  weak_password:"Parol juda oddiy. Uzunroq yoki murakkabroq parol yozing.",same_password:"Yangi parol eskisidan boshqacha bo‘lsin.",user_banned:"Hisobingiz bloklangan. Ustoz yoki adminga murojaat qiling.",
  over_request_rate_limit:"Juda ko‘p urinish bo‘ldi. Birozdan keyin qayta urinib ko‘ring.",over_email_send_rate_limit:"Hozir ro‘yxatdan o‘tib bo‘lmayapti. Adminga ayting: “Confirm email” o‘chirilmagan.",
  signup_disabled:"Ro‘yxatdan o‘tish hozircha yopiq.",not_admin:"Bu amal faqat admin uchun.",not_allowed:"Bu amalga ruxsat yo‘q.",daily_limit:"Bugungi premium mashqlar tugadi. Ertaga yana ochiladi.",self:"O‘z hisobingizda buni qilib bo‘lmaydi.",not_found:"Topilmadi. Sahifani yangilang.",
  too_many:"Juda ko‘p urinish bo‘ldi. Keyinroq (15 daqiqadan so‘ng) qayta urinib ko‘ring.",group_full:"Guruh to‘lgan: 200 ta o‘quvchi bor.",bad_due:"Muddat noto‘g‘ri. Kelajakdagi kunni tanlang.",has_work:"Topshirilgan ishlar bor, o‘chirib bo‘lmaydi.",too_many_files:"5 tagacha fayl qo‘shiladi.",
  empty_work:"Ish bo‘sh. Matn yozing yoki fayl qo‘shing.",graded:"Bu ish baholangan, uni endi o‘zgartirib bo‘lmaydi.",file_missing:"Fayl topilmadi. Uni qayta qo‘shing.",bad_score:"0 dan 100 gacha butun son yozing.",name_reserved:"Bu ism band. Boshqasini tanlang.",
  mfa_verification_failed:"Kod noto‘g‘ri yoki eskirgan. Ilovadagi yangi kodni yozing.",mfa_challenge_expired:"Kod eskirgan. Yangisini yozing.",insufficient_aal:"Avval telefoningizdagi kod bilan kiring."};
function say(e){
  if(!navigator.onLine||e.name==="AuthRetryableFetchError"||/fetch|network/i.test(e.message||""))return"Internetga ulanib bo‘lmadi. Aloqani tekshirib, qayta urinib ko‘ring.";
  return TEXT[e.code]||TEXT[e.message]||(e.code==="42P01"||e.code==="PGRST205"||e.code==="PGRST202"?"Bu bo‘lim hali ochilmagan. Admin supabase papkasidagi oxirgi SQL faylni ishga tushirishi kerak.":"")||(/Database error saving/i.test(e.message||"")?"Bu login band yoki ruxsat etilmagan. Boshqasini tanlang.":"Bajarilmadi. Birozdan keyin qayta urinib ko‘ring.")}
const need=r=>{if(r.error)throw r.error;return r.data};

/* natijani bazada saqlash */
const store=uid=>{let ver=null;return{
  async load(){const r=need(await sb.from("progress").select("data,ver").eq("user_id",uid).maybeSingle());ver=r?r.ver:null;return r?r.data:null},
  /* false: boshqa qurilma oldinroq yozgan, avval birlashtirish kerak */
  async save(data){
    if(ver===null){const r=await sb.from("progress").insert({user_id:uid,data}).select("ver").single();if(r.error&&r.error.code==="23505")return false;ver=need(r).ver;return true}
    const r=need(await sb.from("progress").update({data}).eq("user_id",uid).eq("ver",ver).select("ver"));if(!r.length)return false;ver=r[0].ver;return true}}};
function wipe(){Object.assign(S,EMPTY());local();SEEN={};put("organ-last-v1",null);RANK.forget();PLAY.forget();TALK.forget();put(SKEY,null);put(DKEY,null)}
/* qurilmadagi natija boshqa odamniki bo‘lsa, aralashmaydi; egasiz bo‘lsa, shu hisobga qo‘shiladi */
async function enter(uid){
  const p=need(await sb.from("profiles").select("id,nick,name,role").eq("id",uid).single()),owner=get(OWNER);
  if(owner&&owner!==uid){wipe();CLS.forget();LIB.forget()}
  remember(p);await sync.attach(store(uid),!owner,()=>put(OWNER,uid));return p}
const needCode=async()=>{const {data}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();return !!data&&data.nextLevel==="aal2"&&data.currentLevel!=="aal2"};
let starting=false;
async function start(){
  if(!on||starting||busy||sync.live()||!get(AUTH))return;starting=true;
  try{await lib();const {data}=await sb.auth.getSession();if(!data.session){if(navigator.onLine){sync.detach();remember(null);repaint()}return}
    if(await needCode()){if(!half){half=true;remember(null);go("#kirish")}return}
    const before=JSON.stringify(me);await enter(data.session.user.id);if(JSON.stringify(me)!==before)repaint()}
  catch(e){sync.fail()}finally{starting=false}}
/* aloqa qaytsa, hisobga qayta ulanadi */
window.addEventListener("online",start);document.addEventListener("visibilitychange",()=>{if(!document.hidden)start()});
const repaint=()=>{if(!redraw()&&(pageOf(location.hash)||CLS.owns(page)||RANK.owns(page)))navigate()};

/* ---------- ekranlar ---------- */
const badge=()=>!on?"":me?`<a class="btn icon avatar" href="#profil" aria-label="Profil: ${esc(me.name)}">${esc(me.name[0].toUpperCase())}</a>`:`<a class="btn ghost small" href="#kirish">Kirish</a>`;
const field=(id,label,attrs,hint="")=>`<label class="field" for="${id}"><span>${label}</span><input id="${id}" ${attrs}>${hint?`<small>${hint}</small>`:""}</label>`;
const LOGIN='type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20" required';
const PASS=ac=>`type="password" autocomplete="${ac}" minlength="8" maxlength="72" required`;
const form=(id,body,btn,tail="")=>`<form class="card acc" id="${id}" novalidate>${body}<p class="ferr" role="alert" hidden></p><button class="btn signal wide" type="submit">${btn}</button>${tail}</form>`;
/* bitta yuborish qoidasi: tugma kutadi, xato shu formada chiqadi */
function bind(id,fn){const f=$(id);if(!f)return;const err=f.querySelector(".ferr"),btn=f.querySelector("[type=submit]"),name=btn.textContent;
  const fail=(t,el)=>{err.textContent=t;err.hidden=false;if(el)el.focus()};
  f.onsubmit=async e=>{e.preventDefault();if(btn.disabled)return;err.hidden=true;btn.disabled=true;btn.textContent="Kuting…";busy=true;
    try{await fn(fail)}catch(x){fail(say(x))}finally{busy=false;btn.disabled=false;btn.textContent=name}}}
const nickOf=el=>el.value.trim().toLowerCase();
/* oson topiladigan parollar qabul qilinmaydi */
function weak(p,nick){const s=p.toLowerCase();if(p.length<8)return"Parol kamida 8 ta belgi bo‘lsin.";if(/^[\d\s.+-]+$/.test(s))return"Faqat raqamli parolni topish oson. Harf ham qo‘shing.";
  if(s.includes(nick))return"Parolda loginingiz bo‘lmasin.";if(new Set(s).size<5||/^(password|passw0rd|parol|qwerty|qwertyuiop|asdfghjkl|iloveyou|uzbekistan|toshkent|salom|admin|organ|ingliz|english|student|teacher|ustoz)+[\d\W_]*$/.test(s))return"Bu parol juda oson. Boshqasini o‘ylab toping.";return""}
const CODE='type="text" class="codein" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="7" required placeholder="000 000"';
const codeOf=()=>$("code").value.replace(/\D/g,"");
/* parol to‘g‘ri, endi telefondagi ilova kodi */
function codePage(){
  app.innerHTML=sub("Tasdiqlash","Hisobingiz ikki bosqich bilan himoyalangan")+`<main class="in">${form("fc2",field("code","Ilovadagi 6 xonali kod",CODE,"Telefoningizdagi Google Authenticator (yoki shunga o‘xshash) ilovani oching."),"Tasdiqlash",'<button class="btn" type="button" id="other">Boshqa hisob bilan kirish</button>')}</main>`;
  $("code").focus();
  bind("fc2",async fail=>{const c=codeOf();if(c.length!==6)return fail("6 ta raqam yozing.",$("code"));await lib();const f=need(await sb.auth.mfa.listFactors()).totp[0];need(await sb.auth.mfa.challengeAndVerify({factorId:f.id,code:c}));
    const {data}=await sb.auth.getSession();half=false;await enter(data.session.user.id);toast("Xush kelibsiz, "+me.name);go(CLS.next())});
  $("other").onclick=async()=>{busy=true;try{await lib();await sb.auth.signOut({scope:"local"})}catch(e){}busy=false;put(AUTH,null);half=false;login()}}

function login(){
  if(half)return codePage();
  app.innerHTML=sub("Kirish","Natijangiz hamma qurilmada saqlanadi")+`<main class="in">${form("fl",field("nick","Login",LOGIN)+field("pw","Parol",PASS("current-password")),"Kirish",`<p class="hint">Hisobingiz yo‘qmi? <a href="#royxat">Ro‘yxatdan o‘tish</a></p><p class="hint">Parolni unutdingizmi? Ustozingiz yoki admin yangisini beradi.</p>`)}</main>`;
  bind("fl",async fail=>{const n=nickOf($("nick")),p=$("pw").value;if(!n)return fail("Loginni yozing.",$("nick"));if(!p)return fail("Parolni yozing.",$("pw"));
    await lib();const d=need(await sb.auth.signInWithPassword({email:n+MAIL,password:p}));if(await needCode()){half=true;return codePage()}await enter(d.user.id);toast("Xush kelibsiz, "+me.name);go(CLS.next())})}
function signup(){
  app.innerHTML=sub("Ro‘yxatdan o‘tish","Email ham, telefon ham kerak emas")+`<main class="in">${form("fs",
    field("nick","Login",LOGIN,"3–20 ta belgi: lotin harfi, raqam yoki _. Harfdan boshlansin.")+field("pw","Parol",PASS("new-password"),"Kamida 8 ta belgi. Yozib qo‘ying: esdan chiqsa, uni faqat ustoz yoki admin yangilay oladi."),"Hisob ochish",
    `<p class="hint">Shu qurilmadagi natijangiz hisobingizga o‘tadi. Topshirgan ish va izohlaringizni ustozingiz ko‘radi; xavfsizlik uchun admin ham tekshira oladi.</p><p class="hint">Hisobingiz bormi? <a href="#kirish">Kirish</a></p>`)}</main>`;
  bind("fs",async fail=>{const n=nickOf($("nick")),p=$("pw").value;
    if(!/^[a-z][a-z0-9_]{2,19}$/.test(n))return fail("Login 3–20 ta belgi bo‘lsin: lotin harfi, raqam yoki _. Harfdan boshlansin.",$("nick"));
    const w=weak(p,n);if(w)return fail(w,$("pw"));
    await lib();const d=need(await sb.auth.signUp({email:n+MAIL,password:p}));if(!d.session)throw{code:"over_email_send_rate_limit"};
    await enter(d.user.id);toast("Hisob ochildi");go(CLS.next())})}

function profile(){
  if(!me){history.replaceState(null,"","#kirish");return login()}
  const done=ALL.filter(u=>prog(u)>=100).length,words=WORDS.filter(learned).length;
  app.innerHTML=sub(esc(me.name),`@${esc(me.nick)} · ${ROLE[me.role]}`)+`<main class="in">
    <div id="lvl"></div>
    <section class="stats four"><div class="stat"><div><b>${streak()}</b><small>kunlik seriya</small></div></div><div class="stat"><div><b id="pun">${done}</b><small>tugatilgan unit</small></div></div><div class="stat"><div><b id="pavg">–</b><small>o‘rtacha baho</small></div></div><div class="stat"><div><b>${words}</b><small>yodlangan so‘z</small></div></div></section>
    <a class="btn center" href="#reyting">Guruh reytingi</a>
    ${me.role==="admin"?`<div class="row-btns"><a class="btn signal" href="#admin">Admin panel</a><a class="btn" href="#kutubxona">Kutubxonani boshqarish</a></div>`:""}
    <div id="hprem"></div><div id="treq"></div>
    <details class="xfold"><summary>Ismni o‘zgartirish</summary>${form("fn",field("name","Ism yoki taxallus",`type="text" maxlength="30" required value="${esc(me.name)}"`,"Guruh reytingida shu ko‘rinadi. Familiya yozish shart emas."),"Saqlash")}</details>
    <details class="xfold"><summary>Parolni o‘zgartirish</summary>${form("fp",field("pw","Yangi parol",PASS("new-password"),"Kamida 8 ta belgi. Boshqa qurilmalardagi hisobingiz yopiladi."),"Yangilash")}</details>
    <div id="mfa"></div>
    <details class="xfold"><summary>Ma’lumotlarimni kim ko‘radi?</summary><div class="xin"><p>Ism va loginingizni guruhingiz ustozi ko‘radi. Topshirgan ish, baho va izohlarni siz va ustozingiz ko‘rasiz.</p><p>Guruhdoshlaringiz reytingda faqat ismingiz va ballingizni ko‘radi.</p><p>Tartib va xavfsizlik uchun admin hisobingiz, ishlaringiz va izohlaringizni tekshira oladi. Har bir tekshiruv jurnalga yoziladi. Parolingizni hech kim, admin ham ko‘ra olmaydi.</p></div></details>
    <div class="foot"><span id="sync">${sync.text()}</span><button class="btn" id="out">Hisobdan chiqish</button></div></main>`;
  bind("fn",async fail=>{const v=$("name").value.trim();if(v.length<2||/[<>]/.test(v))return fail("Ism 2–30 ta belgi bo‘lsin.",$("name"));
    await lib();need(await sb.from("profiles").update({name:v}).eq("id",me.id).select("id").single());remember({...me,name:v});toast("Saqlandi");profile()});
  bind("fp",async fail=>{const p=$("pw").value,w=weak(p,me.nick);if(w)return fail(w,$("pw"));
    await lib();need(await sb.auth.updateUser({password:p}));$("pw").value="";try{await sb.auth.signOut({scope:"others"})}catch(e){}toast("Parol yangilandi")});
  $("out").onclick=async e=>{const b=e.currentTarget,force=b.dataset.force;b.disabled=true;
    if(!await sync.flush()&&!force){b.disabled=false;b.dataset.force=1;b.textContent="Baribir chiqish";toast("Oxirgi natija hisobga saqlanmadi. Chiqsangiz, u yo‘qoladi");return}
    busy=true;try{await lib();await sb.auth.signOut({scope:"local"})}catch(x){}put(AUTH,null);busy=false;sync.detach();remember(null);LIB.forget();CLS.forget();put(OWNER,null);wipe();go("#home")};
  if(me.role==="student")teacherBox();mfaBox();RANK.profile();PLAY.homePremium()}
/* ikki bosqichli himoya: parolni bilgan odam ham telefonsiz kira olmaydi */
async function mfaBox(){
  try{await lib();const fs=need(await sb.auth.mfa.listFactors()),ok=fs.totp[0],el=$("mfa");if(!el||!ok&&me.role==="student")return;
    if(ok){el.innerHTML='<details class="xfold"><summary>✓ Ikki bosqichli himoya yoqilgan</summary><div class="xin"><p>Kirishda paroldan keyin telefoningizdagi ilova kodi so‘raladi.</p><button class="btn danger" id="moff">O‘chirish</button></div></details>';
      $("moff").onclick=async e=>{const b=e.currentTarget;if(!twice(b,"Himoya o‘chirilsinmi?"))return;b.disabled=true;try{need(await sb.auth.mfa.unenroll({factorId:ok.id}));await sb.auth.refreshSession();toast("Himoya o‘chirildi");mfaBox()}catch(x){toast(say(x));b.disabled=false}};return}
    el.innerHTML='<details class="xfold" id="mbox"><summary>Ikki bosqichli himoyani yoqish</summary><div class="xin"><p>Parolingizni kimdir bilib qolsa ham, telefoningizsiz kira olmaydi. Avval telefonga <b>Google Authenticator</b> ilovasini o‘rnating.</p><button class="btn" id="mon">Ilova tayyor, boshlash</button></div></details>';
    $("mon").onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{for(const f of fs.all.filter(f=>f.status!=="verified"))await sb.auth.mfa.unenroll({factorId:f.id});
      const d=need(await sb.auth.mfa.enroll({factorType:"totp",issuer:"Organ",friendlyName:"Telefon "+Date.now().toString(36)})),box=$("mbox");if(!box)return;
      box.querySelector(".xin").innerHTML=`<p><b>1.</b> Ilovada <b>+</b> ni bosib, shu rasmni skanerlang.</p><img class="qr" id="qr" alt="QR kod" width="200" height="200"><p>Sayt shu telefonda ochiqmi? <a class="btn small" id="otp">Ilovada ochish</a></p><p class="hint">Bo‘lmasa, kalitni qo‘lda yozing: <b class="code">${esc(d.totp.secret)}</b></p>`+form("fm",field("code","<b>2.</b> Ilovada chiqqan 6 xonali kod",CODE),"Himoyani yoqish");
      const ap=app.querySelector('main a.signal');if(ap)ap.classList.remove("signal");$("qr").src=d.totp.qr_code;$("otp").href=d.totp.uri;
      bind("fm",async fail=>{const c=codeOf();if(c.length!==6)return fail("6 ta raqam yozing.",$("code"));need(await sb.auth.mfa.challengeAndVerify({factorId:d.id,code:c}));toast("Himoya yoqildi");mfaBox()})}catch(x){toast(say(x));b.disabled=false}}}catch(e){}}
async function teacherBox(){
  const ask=(t="")=>{const el=$("treq");if(!el)return;el.innerHTML=`<details class="xfold"><summary>Men ustozman</summary>${form("ft",t+field("note","Ismingiz va qayerda dars berasiz",'type="text" maxlength="200" required',"Buni faqat admin ko‘radi."),"So‘rov yuborish")}</details>`;
    bind("ft",async fail=>{const v=$("note").value.trim();if(v.length<3)return fail("Bir-ikki so‘z yozing.",$("note"));await lib();need(await sb.rpc("request_teacher",{note:v}));toast("So‘rov yuborildi");teacherBox()})};
  try{await lib();const r=need(await sb.from("teacher_requests").select("status").eq("user_id",me.id).maybeSingle()),el=$("treq");if(!el)return;
    if(!r)ask();else if(r.status==="pending")el.innerHTML=`<p class="card">Ustozlik so‘rovingiz yuborilgan. Admin tasdiqlashini kuting.</p>`;
    else if(r.status==="rejected")ask('<p class="hint">Oldingi so‘rovingiz rad etilgan. Qayta yuborishingiz mumkin.</p>');else ask()}catch(e){}}

/* xavfli tugma: ikkinchi bosishda bajariladi */
function twice(b,ask){if(arm&&arm.b===b){clearTimeout(arm.t);arm=null;return true}
  if(arm){clearTimeout(arm.t);arm.b.textContent=arm.old}
  const old=b.textContent;b.textContent=ask;arm={b,old,t:setTimeout(()=>{b.textContent=old;arm=null},4000)};return false}
function admin(){
  if(!me||me.role!=="admin"){history.replaceState(null,"",me?"#profil":"#kirish");return me?profile():login()}
  const h=location.hash,tabs=`<nav class="ltabs" aria-label="Admin bo‘limlari">${[["#admin","Foydalanuvchilar"],["#admin-xabar","Xabarlar"],["#admin-jurnal","Jurnal"]].map(([l,n])=>`<a href="${l}" ${l===h?'aria-current="page"':""}>${n}</a>`).join("")}</nav>`,head=d=>LIB.top("Admin panel",d,["#profil","Profil"]);
  if(h==="#admin-xabar"){app.innerHTML=head("Vazifalar ostidagi izohlar")+`<main class="in">${tabs}<input class="search" type="search" id="mq" placeholder="Xabardagi so‘z yoki login" aria-label="Xabar qidirish"><p class="hint">Bu ro‘yxatni ochganingiz jurnalga yoziladi.</p><div id="mlist" class="msgs"></div><button class="btn center" id="mmore" hidden>Yana ko‘rsatish</button></main>`;
    let t=0;$("mq").oninput=()=>{clearTimeout(t);t=setTimeout(()=>messages(),500)};$("mmore").onclick=()=>messages(true);delMsg($("mlist"));return messages()}
  if(h==="#admin-jurnal"){app.innerHTML=head("Admin amallari tarixi")+`<main class="in">${tabs}<section class="card"><h2>Oxirgi amallar</h2><div id="alog" class="alist"><p class="hint">Yuklanmoqda…</p></div></section></main>`;return journal()}
  app.innerHTML=head("Ustozlar va foydalanuvchilar")+`<main class="in">${tabs}<div id="mfaw"></div><section class="card" id="prem"><h2>Premium so‘rovlari</h2><p class="hint">Yuklanmoqda…</p></section><section class="card" id="aibox"></section><section class="card"><h2>Ustoz so‘rovlari</h2><div id="reqs" class="alist"><p class="hint">Yuklanmoqda…</p></div></section>
    <section class="card"><h2>Foydalanuvchilar</h2><input class="search" type="search" id="uq" placeholder="Login yoki ism" aria-label="Foydalanuvchi qidirish"><div id="users" class="alist"></div></section></main>`;
  let t=0;$("uq").oninput=()=>{clearTimeout(t);t=setTimeout(users,300)};
  const act=(box,fn)=>{$(box).onclick=async e=>{const b=e.target.closest("button[data-x]");if(!b||b.disabled)return;const row=b.closest("[data-id]");
    if(b.dataset.ask&&!twice(b,b.dataset.ask))return;b.disabled=true;try{await fn(b.dataset.x,row.dataset.id,row)}catch(x){toast(say(x))}b.disabled=false}};
  act("reqs",async(x,id)=>{need(await sb.rpc("admin_decide_teacher",{target:id,ok:x==="yes"}));toast(x==="yes"?"Ustoz tasdiqlandi":"So‘rov rad etildi");requests();users()});
  act("users",async(x,id,row)=>{
    if(x==="pw"){const p=need(await sb.rpc("admin_reset_password",{target:id}));row.querySelector(".out").innerHTML=`Vaqtinchalik parol: <b class="code">${esc(p)}</b><br>Egasiga ayting, u profilida almashtirsin. Sahifadan chiqsangiz, qayta ko‘rinmaydi.`}
    else if(x==="block"||x==="open"){need(await sb.rpc("admin_set_blocked",{target:id,block:x==="block"}));toast(x==="block"?"Bloklandi":"Blokdan chiqarildi");users()}});
  $("users").onchange=async e=>{const s=e.target.closest("select");if(!s)return;s.disabled=true;
    try{need(await sb.rpc("admin_set_role",{target:s.closest("[data-id]").dataset.id,new_role:s.value}));s.dataset.was=s.value;toast("Rol o‘zgardi: "+ROLE[s.value])}catch(x){s.value=s.dataset.was;toast(say(x))}s.disabled=false};
  requests();users();PLAY.adminBox();TALK.admin();
  lib().then(()=>sb.auth.mfa.listFactors()).then(r=>{const el=$("mfaw");if(el&&r.data&&!r.data.totp.length)el.innerHTML='<a class="card warnbox" href="#profil"><b>Admin hisobini himoyalang</b><span>Profilda “Ikki bosqichli himoya”ni yoqing. Shunda parolni bilgan odam ham kira olmaydi.</span></a>'}).catch(()=>{})}
/* ---------- admin: xabarlar, jurnal, bitta foydalanuvchi ---------- */
let mlast=null,mturn=0;
const msgRow=(m,who)=>`<div class="card msgrow" data-id="${m.id}"><small>${who?`<a href="#user-${m.author}"><b>${esc(m.name||"O‘chirilgan hisob")}</b>${m.nick?" @"+esc(m.nick):""}</a> · `:""}${esc(m.title)}${m.group?" · "+esc(m.group):""} · ${CLS.when(m.at)}</small><p>${esc(m.body)}</p><button class="btn small danger" data-x="del" data-ask="O‘chirilsinmi?">O‘chirish</button></div>`;
function delMsg(box){box.addEventListener("click",async e=>{const b=e.target.closest("[data-x=del]");if(!b||b.disabled||!twice(b,b.dataset.ask))return;b.disabled=true;const r=b.closest("[data-id]");
  try{await lib();need(await sb.rpc("admin_delete_comment",{target:r.dataset.id}));toast("Xabar o‘chirildi");r.remove()}catch(x){toast(say(x));b.disabled=false}})}
async function messages(more){const n=++mturn,el=$("mlist"),btn=$("mmore");if(!more){mlast=null;el.innerHTML='<p class="hint">Yuklanmoqda…</p>'}btn.disabled=true;
  try{await lib();const l=need(await sb.rpc("admin_messages",{search:$("mq").value.trim(),before:mlast}));if(n!==mturn||!$("mlist"))return;const html=l.map(m=>msgRow(m,true)).join("");
    if(more)el.insertAdjacentHTML("beforeend",html);else el.innerHTML=html||'<p class="hint">Xabar topilmadi.</p>';if(l.length)mlast=l[l.length-1].at;btn.hidden=l.length<30}catch(e){if(n===mturn&&$("mlist"))el.innerHTML=`<p class="ferr">${say(e)}</p>`}btn.disabled=false}
const ACT={view_user:"hisobini ko‘rdi",view_messages:"Xabarlarni ko‘rdi",delete_comment:"xabarini o‘chirdi",approve_teacher:"ustoz qilib tasdiqladi",reject_teacher:"ustozlik so‘rovini rad etdi",set_role:"rolini o‘zgartirdi",block:"blokladi",unblock:"blokdan chiqardi",reset_password:"parolini yangiladi",premium_on:"uchun premium ochdi",premium_off:"premiumini bekor qildi",premium_no:"premium so‘rovini yopdi",plus_on:"uchun Premium Plus ochdi",plus_off:"Premium Plus’ini bekor qildi",ai_on:"AI suhbatni yoqdi",ai_off:"AI suhbatni o‘chirdi",premium_info:"Premium narxi matnini o‘zgartirdi"};
async function journal(){try{await lib();const l=need(await sb.from("admin_log").select("id,admin_nick,action,target_nick,detail,at").order("id",{ascending:false}).limit(100)),el=$("alog");if(!el)return;
  el.innerHTML=l.length?l.map(r=>`<div class="arow"><div>${r.target_nick?`<b>@${esc(r.target_nick)}</b> `:""}${ACT[r.action]||esc(r.action)}${r.detail?` <small>(${esc(r.action==="set_role"&&ROLE[r.detail]||r.detail)})</small>`:""}<br><small>Admin @${esc(r.admin_nick||"?")} · ${CLS.when(r.at)}</small></div></div>`).join(""):'<p class="hint">Hali amal yo‘q.</p>'}catch(e){const el=$("alog");if(el)el.innerHTML=`<p class="ferr">${say(e)}</p>`}}
async function user(){
  if(!me||me.role!=="admin"){history.replaceState(null,"",me?"#profil":"#kirish");return me?profile():login()}
  const h=location.hash,back=["#admin","Admin panel"];app.innerHTML=LIB.top("Foydalanuvchi","",back)+'<main class="in"><div class="skel"><i></i><i></i><i></i></div></main>';
  try{await lib();const u=need(await sb.rpc("admin_user",{target:h.slice(6)}));if(location.hash!==h)return;
    const days=Object.entries(u.days||{}),week=new Date(Date.now()-7*864e5).toISOString().slice(0,10),sum=l=>l.reduce((s,[,n])=>s+(+n||0),0),w=x=>x?CLS.when(x):"hali yo‘q",ST={sent:"Tekshirilmagan",returned:"Qaytarilgan",graded:"Baholangan"};
    app.innerHTML=LIB.top(u.name,`@${u.nick} · ${ROLE[u.role]}`,back)+`<main class="in u" style="--h:214">
      <section class="stats"><div class="stat"><div><b>${sum(days.filter(([d])=>d>=week))}</b><small>7 kunda javob</small></div></div><div class="stat"><div><b>${days.length}</b><small>faol kun</small></div></div><div class="stat"><div><b>${u.works.length}</b><small>topshirgan ish</small></div></div></section>
      <section class="card"><h2>Hisob</h2><dl class="facts"><dt>Holati</dt><dd>${u.blocked?CLS.chip("Bloklangan","bad"):CLS.chip("Faol","good")}</dd><dt>Ochilgan</dt><dd>${w(u.created_at)}</dd><dt>Oxirgi kirish</dt><dd>${w(u.last_sign_in_at)}</dd><dt>Oxirgi natija</dt><dd>${w(u.synced_at)}</dd><dt>Kutubxona darslari</dt><dd>${u.lessons} ta</dd><dt>Ikki bosqichli himoya</dt><dd>${u.mfa?"yoqilgan":"yoqilmagan"}</dd>
        ${u.teaches.length?`<dt>Guruhlari</dt><dd>${u.teaches.map(g=>`${esc(g.name)} (${g.members} ta o‘quvchi${g.archived?", arxiv":""})`).join("<br>")}</dd>`:""}${u.member.length?`<dt>O‘qiydigan guruhi</dt><dd>${u.member.map(g=>`${esc(g.name)}, ustoz: ${esc(g.teacher)}`).join("<br>")}</dd>`:""}</dl></section>
      <section class="card" id="uprem"></section>
      <h2 class="h">Topshirgan ishlari <small>${u.works.length||""}</small></h2>${u.works.map(x=>`<details class="xfold"><summary>${esc(x.title)} <small>${ST[x.status]}${x.score==null?"":`: ${x.score}`}</small></summary><div class="xin"><p class="hint">${esc(x.group)} · ${w(x.sent_at)}${x.late?" · kechikkan":""}</p>${x.body.trim()?`<div class="wtext">${esc(x.body)}</div>`:""}${CLS.filesHtml(x.files)}${x.note?`<p><b>Ustoz izohi:</b> ${esc(x.note)}</p>`:""}</div></details>`).join("")||'<p class="hint">Hali ish topshirmagan.</p>'}
      <h2 class="h">Xabarlari <small>${u.comments.length||""}</small></h2><div class="msgs" id="umsg">${u.comments.map(m=>msgRow(m)).join("")||'<p class="hint">Hali xabar yozmagan.</p>'}</div>
      <p class="hint">Bu sahifani ochganingiz jurnalga yozildi. Parolni hech kim ko‘ra olmaydi, faqat yangilash mumkin.</p></main>`;
    PLAY.userBox(u.id,u.role);delMsg($("umsg"));app.querySelectorAll(".xfold").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)CLS.hydrate(d)}))}
  catch(e){if(location.hash===h)app.querySelector("main").innerHTML=`<p class="ferr">${say(e)}</p>`}}
async function requests(){
  try{await lib();const r=need(await sb.from("teacher_requests").select("user_id,note,created_at,profiles(nick,name)").eq("status","pending").order("created_at").limit(50)),el=$("reqs");if(!el)return;
    el.innerHTML=r.length?r.map(q=>`<div class="arow" data-id="${q.user_id}"><div><b>${esc(q.profiles.name)}</b> <small>@${esc(q.profiles.nick)}</small><p>${esc(q.note)}</p></div><div class="row-btns"><button class="btn signal" data-x="yes">Tasdiqlash</button><button class="btn" data-x="no" data-ask="Rad etilsinmi?">Rad etish</button></div></div>`).join(""):'<p class="hint">Yangi so‘rov yo‘q.</p>'}
  catch(e){const el=$("reqs");if(el)el.innerHTML=`<p class="ferr">${say(e)}</p>`}}
let turn=0;
async function users(){
  const n=++turn,box=$("uq");if(!box)return;const q=box.value.trim().replace(/[^\p{L}\p{N}_ ‘’']/gu,"");
  try{await lib();let s=sb.from("profiles").select("id,nick,name,role,blocked").order("created_at",{ascending:false}).limit(30);if(q)s=s.or(`nick.ilike."%${q}%",name.ilike."%${q}%"`);
    const r=need(await s),el=$("users");if(!el||n!==turn)return;
    el.innerHTML=(r.length?r.map(u=>{const mine=u.id===me.id;return `<div class="arow" data-id="${u.id}"><a class="ulink" href="#user-${u.id}"><span><b>${esc(u.name)}</b> <small>@${esc(u.nick)}${u.blocked?" · bloklangan":""}</small></span><span aria-hidden="true">Ko‘rish ›</span></a>${mine?'<small class="hint">Bu siz</small>':`<div class="row-btns"><select aria-label="Rol: ${esc(u.nick)}" data-was="${u.role}">${Object.entries(ROLE).map(([k,v])=>`<option value="${k}" ${k===u.role?"selected":""}>${v}</option>`).join("")}</select>${u.role==="admin"?"":'<button class="btn" data-x="pw" data-ask="Parol yangilansinmi?">Yangi parol</button>'}<button class="btn" data-x="${u.blocked?"open":"block"}" ${u.blocked?"":'data-ask="Bloklansinmi?"'}>${u.blocked?"Blokdan chiqarish":"Bloklash"}</button></div>`}<p class="out" aria-live="polite"></p></div>`}).join(""):'<p class="hint">Hech kim topilmadi.</p>')+(r.length===30?'<p class="hint">Oxirgi 30 ta hisob. Qolganini qidiruvdan toping.</p>':"")}
  catch(e){const el=$("users");if(el&&n===turn)el.innerHTML=`<p class="ferr">${say(e)}</p>`}}

const VIEW={login:()=>me?profile():login(),signup:()=>me?profile():signup(),profile,admin,user};
return{start,badge,me:()=>me,lib,need,say,form,field,bind,twice,page:h=>on&&pageOf(h)||null,render:p=>VIEW[p]()}})();
