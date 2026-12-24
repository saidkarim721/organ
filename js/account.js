/* Hisob: kirish, ro‘yxatdan o‘tish, profil, admin. Ruxsatlarni baza tekshiradi (supabase/1-login.sql), bu yerda faqat ko‘rinish.
   key ga faqat “publishable” (anon) kalit yoziladi. secret va service_role kalit bu yerga hech qachon yozilmaydi. */
const CLOUD={url:"https://jxclnvvjmyuxvcwscvai.supabase.co",key:"sb_publishable_YMky2TGQFUqw7Aps6alplg_jZn_rzbD"};
const ACC=(()=>{
const MAIL="@organ.saidkarim721.github.io",OWNER="organ-owner",ME="organ-me",AUTH="organ-auth";
const PAGES={"#kirish":"login","#royxat":"signup","#profil":"profile","#admin":"admin"};
const ROLE={student:"O‘quvchi",teacher:"Ustoz",admin:"Admin"};
const on=!!CLOUD.key;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let sb=null,me=null,loading=null,busy=false,arm=null;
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
  signup_disabled:"Ro‘yxatdan o‘tish hozircha yopiq.",not_admin:"Bu amal faqat admin uchun.",not_allowed:"Bu amalga ruxsat yo‘q.",self:"O‘z hisobingizda buni qilib bo‘lmaydi.",not_found:"Topilmadi. Sahifani yangilang."};
function say(e){
  if(!navigator.onLine||e.name==="AuthRetryableFetchError"||/fetch|network/i.test(e.message||""))return"Internetga ulanib bo‘lmadi. Aloqani tekshirib, qayta urinib ko‘ring.";
  return TEXT[e.code]||TEXT[e.message]||(e.code==="42P01"||e.code==="PGRST205"||e.code==="PGRST202"?"Baza hali tayyor emas. Admin 2-kutubxona.sql ni ishga tushirishi kerak.":"")||(/Database error saving/i.test(e.message||"")?"Bu login band yoki ruxsat etilmagan. Boshqasini tanlang.":"Bajarilmadi. Birozdan keyin qayta urinib ko‘ring.")}
const need=r=>{if(r.error)throw r.error;return r.data};

/* natijani bazada saqlash */
const store=uid=>{let ver=null;return{
  async load(){const r=need(await sb.from("progress").select("data,ver").eq("user_id",uid).maybeSingle());ver=r?r.ver:null;return r?r.data:null},
  /* false: boshqa qurilma oldinroq yozgan, avval birlashtirish kerak */
  async save(data){
    if(ver===null){const r=await sb.from("progress").insert({user_id:uid,data}).select("ver").single();if(r.error&&r.error.code==="23505")return false;ver=need(r).ver;return true}
    const r=need(await sb.from("progress").update({data}).eq("user_id",uid).eq("ver",ver).select("ver"));if(!r.length)return false;ver=r[0].ver;return true}}};
function wipe(){Object.assign(S,EMPTY());local();SEEN={};put(SKEY,null);put(DKEY,null)}
/* qurilmadagi natija boshqa odamniki bo‘lsa, aralashmaydi; egasiz bo‘lsa, shu hisobga qo‘shiladi */
async function enter(uid){
  const p=need(await sb.from("profiles").select("id,nick,name,role").eq("id",uid).single()),owner=get(OWNER);
  if(owner&&owner!==uid)wipe();
  remember(p);await sync.attach(store(uid),!owner,()=>put(OWNER,uid));return p}
let starting=false;
async function start(){
  if(!on||starting||busy||sync.live()||!get(AUTH))return;starting=true;
  try{await lib();const {data}=await sb.auth.getSession();if(!data.session){if(navigator.onLine){sync.detach();remember(null);repaint()}return}
    const before=JSON.stringify(me);await enter(data.session.user.id);if(JSON.stringify(me)!==before)repaint()}
  catch(e){sync.fail()}finally{starting=false}}
/* aloqa qaytsa, hisobga qayta ulanadi */
window.addEventListener("online",start);document.addEventListener("visibilitychange",()=>{if(!document.hidden)start()});
const repaint=()=>{if(unit===null&&page==="home")renderHome(true);else if(PAGES[location.hash])navigate()};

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

function login(){
  app.innerHTML=sub("Kirish","Natijangiz hamma qurilmada saqlanadi")+`<main class="in">${form("fl",field("nick","Login",LOGIN)+field("pw","Parol",PASS("current-password")),"Kirish",`<p class="hint">Hisobingiz yo‘qmi? <a href="#royxat">Ro‘yxatdan o‘tish</a></p><p class="hint">Parolni unutdingizmi? Ustozingiz yoki admin yangisini beradi.</p>`)}</main>`;
  bind("fl",async fail=>{const n=nickOf($("nick")),p=$("pw").value;if(!n)return fail("Loginni yozing.",$("nick"));if(!p)return fail("Parolni yozing.",$("pw"));
    await lib();const d=need(await sb.auth.signInWithPassword({email:n+MAIL,password:p}));await enter(d.user.id);toast("Xush kelibsiz, "+me.name);go("#home")})}
function signup(){
  app.innerHTML=sub("Ro‘yxatdan o‘tish","Email ham, telefon ham kerak emas")+`<main class="in">${form("fs",
    field("nick","Login",LOGIN,"3–20 ta belgi: lotin harfi, raqam yoki _. Harfdan boshlansin.")+field("pw","Parol",PASS("new-password"),"Kamida 8 ta belgi. Yozib qo‘ying: esdan chiqsa, uni faqat ustoz yoki admin yangilay oladi."),"Hisob ochish",
    `<p class="hint">Shu qurilmadagi natijangiz hisobingizga o‘tadi.</p><p class="hint">Hisobingiz bormi? <a href="#kirish">Kirish</a></p>`)}</main>`;
  bind("fs",async fail=>{const n=nickOf($("nick")),p=$("pw").value;
    if(!/^[a-z][a-z0-9_]{2,19}$/.test(n))return fail("Login 3–20 ta belgi bo‘lsin: lotin harfi, raqam yoki _. Harfdan boshlansin.",$("nick"));
    if(p.length<8)return fail("Parol kamida 8 ta belgi bo‘lsin.",$("pw"));if(p.toLowerCase()===n)return fail("Parol logindan boshqacha bo‘lsin.",$("pw"));
    await lib();const d=need(await sb.auth.signUp({email:n+MAIL,password:p}));if(!d.session)throw{code:"over_email_send_rate_limit"};
    await enter(d.user.id);FX.confetti();toast("Hisob ochildi");go("#home")})}

function profile(){
  if(!me){history.replaceState(null,"","#kirish");return login()}
  const done=ALL.filter(u=>prog(u)>=100).length,words=WORDS.filter(learned).length;
  app.innerHTML=sub(esc(me.name),`@${esc(me.nick)} · ${ROLE[me.role]}`)+`<main class="in">
    <section class="stats"><div class="stat"><div><b>${streak()}</b><small>kunlik seriya</small></div></div><div class="stat"><div><b>${done}</b><small>tugatilgan unit</small></div></div><div class="stat"><div><b>${words}</b><small>yodlangan so‘z</small></div></div></section>
    ${me.role==="admin"?`<div class="row-btns"><a class="btn signal" href="#admin">Admin panel</a><a class="btn" href="#kutubxona">Kutubxonani boshqarish</a></div>`:""}
    <div id="treq"></div>
    <details class="xfold"><summary>Ismni o‘zgartirish</summary>${form("fn",field("name","Ism yoki taxallus",`type="text" maxlength="30" required value="${esc(me.name)}"`,"Reytingda shu ko‘rinadi. Familiya yozish shart emas."),"Saqlash")}</details>
    <details class="xfold"><summary>Parolni o‘zgartirish</summary>${form("fp",field("pw","Yangi parol",PASS("new-password"),"Kamida 8 ta belgi."),"Yangilash")}</details>
    <div class="foot"><span id="sync">${sync.text()}</span><button class="btn" id="out">Hisobdan chiqish</button></div></main>`;
  bind("fn",async fail=>{const v=$("name").value.trim();if(v.length<2||/[<>]/.test(v))return fail("Ism 2–30 ta belgi bo‘lsin.",$("name"));
    await lib();need(await sb.from("profiles").update({name:v}).eq("id",me.id).select("id").single());remember({...me,name:v});toast("Saqlandi");profile()});
  bind("fp",async fail=>{const p=$("pw").value;if(p.length<8)return fail("Parol kamida 8 ta belgi bo‘lsin.",$("pw"));
    await lib();need(await sb.auth.updateUser({password:p}));$("pw").value="";toast("Parol yangilandi")});
  $("out").onclick=async e=>{const b=e.currentTarget,force=b.dataset.force;b.disabled=true;
    if(!await sync.flush()&&!force){b.disabled=false;b.dataset.force=1;b.textContent="Baribir chiqish";toast("Oxirgi natija hisobga saqlanmadi. Chiqsangiz, u yo‘qoladi");return}
    busy=true;try{await lib();await sb.auth.signOut({scope:"local"})}catch(x){}put(AUTH,null);busy=false;sync.detach();remember(null);LIB.forget();put(OWNER,null);wipe();go("#home")};
  if(me.role==="student")teacherBox()}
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
  app.innerHTML=sub("Admin panel","Ustozlar va foydalanuvchilar")+`<main class="in"><section class="card"><h2>Ustoz so‘rovlari</h2><div id="reqs" class="alist"><p class="hint">Yuklanmoqda…</p></div></section>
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
  requests();users()}
async function requests(){
  try{await lib();const r=need(await sb.from("teacher_requests").select("user_id,note,created_at,profiles(nick,name)").eq("status","pending").order("created_at").limit(50)),el=$("reqs");if(!el)return;
    el.innerHTML=r.length?r.map(q=>`<div class="arow" data-id="${q.user_id}"><div><b>${esc(q.profiles.name)}</b> <small>@${esc(q.profiles.nick)}</small><p>${esc(q.note)}</p></div><div class="row-btns"><button class="btn signal" data-x="yes">Tasdiqlash</button><button class="btn" data-x="no" data-ask="Rad etilsinmi?">Rad etish</button></div></div>`).join(""):'<p class="hint">Yangi so‘rov yo‘q.</p>'}
  catch(e){const el=$("reqs");if(el)el.innerHTML=`<p class="ferr">${say(e)}</p>`}}
let turn=0;
async function users(){
  const n=++turn,box=$("uq");if(!box)return;const q=box.value.trim().replace(/[^\p{L}\p{N}_ ‘’']/gu,"");
  try{await lib();let s=sb.from("profiles").select("id,nick,name,role,blocked").order("created_at",{ascending:false}).limit(30);if(q)s=s.or(`nick.ilike."%${q}%",name.ilike."%${q}%"`);
    const r=need(await s),el=$("users");if(!el||n!==turn)return;
    el.innerHTML=(r.length?r.map(u=>{const mine=u.id===me.id;return `<div class="arow" data-id="${u.id}"><div><b>${esc(u.name)}</b> <small>@${esc(u.nick)}${u.blocked?" · bloklangan":""}</small></div>${mine?'<small class="hint">Bu siz</small>':`<div class="row-btns"><select aria-label="Rol: ${esc(u.nick)}" data-was="${u.role}">${Object.entries(ROLE).map(([k,v])=>`<option value="${k}" ${k===u.role?"selected":""}>${v}</option>`).join("")}</select>${u.role==="admin"?"":'<button class="btn" data-x="pw" data-ask="Parol yangilansinmi?">Yangi parol</button>'}<button class="btn" data-x="${u.blocked?"open":"block"}" ${u.blocked?"":'data-ask="Bloklansinmi?"'}>${u.blocked?"Blokdan chiqarish":"Bloklash"}</button></div>`}<p class="out" aria-live="polite"></p></div>`}).join(""):'<p class="hint">Hech kim topilmadi.</p>')+(r.length===30?'<p class="hint">Oxirgi 30 ta hisob. Qolganini qidiruvdan toping.</p>':"")}
  catch(e){const el=$("users");if(el&&n===turn)el.innerHTML=`<p class="ferr">${say(e)}</p>`}}

const VIEW={login:()=>me?profile():login(),signup:()=>me?profile():signup(),profile,admin};
return{start,badge,me:()=>me,lib,need,say,form,field,bind,twice,page:h=>on&&PAGES[h]||null,render:p=>VIEW[p]()}})();
