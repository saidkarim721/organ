/* Kutubxona: kitob → qism → unit → dars. Ro‘yxat bazadan keladi (js/catalog.js uning boshlang‘ich nusxasi).
   Dars matni, audio va javoblar yopiq: kim ko‘rishini baza hal qiladi (supabase/2-kutubxona.sql). */
const LIB=(()=>{
const KIND={lesson:"Dars",words:"So‘zlar",reading:"Reading",listening:"Listening",writing:"Writing",speaking:"Speaking"};
const LEVELS=["A2","B1","B2","C1","C2","IELTS"],ALLLV=["A1",...LEVELS];
const I={home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',lib:'<path d="M5 4h4v16H5zM9 6h4v14H9zM14 6.5l3.8-1 3.7 13.6-3.8 1z"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  play:'<path d="M8 5l11 7-11 7z"/>',pause:'<path d="M8 5v14M16 5v14"/>',lock:'<path d="M6 11h12v9H6zM9 11V8a3 3 0 016 0v3"/>',pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',plus:'<path d="M12 5v14M5 12h14"/>',task:'<path d="M6 4h12v17H6zM9 4V2.5h6V4M9 13l2.2 2.2L15.5 11"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},write=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const CKEY="organ-catalog-v1",DRAFT="organ-lesson-drafts-v1",EDIT="organ-edit-v1";
const {need,say,twice}=ACC,isAdmin=()=>!!(ACC.me()&&ACC.me().role==="admin");
const sortBy=l=>l.slice().sort((a,b)=>a.sort-b.sort||(a.id<b.id?-1:1));

/* ---------- ro‘yxat ---------- */
const OLD={"Eng kerakli 4000 so‘z, har unitda matn bilan":"Mavzuli so‘zlar: yodlash, gapda ishlatish, eshitib yozish","1 dan 21 gacha to‘liq imtihon testlari":"IELTS uslubidagi qisqa mashqlar, to‘rt ko‘nikma bo‘yicha"};
const honest=c=>{c.books.forEach(b=>{if(OLD[b.about])b.about=OLD[b.about]});return c};
let cat=honest(read(CKEY)||CATALOG),loadedAt=0,loading=null,results={},resFor="",level="",query="",grp={};
async function table(name,cols){let all=[];for(let from=0;;from+=1000){
  const r=await fetch(`${CLOUD.url}/rest/v1/${name}?select=${cols}&order=sort,id&offset=${from}&limit=1000`,{headers:{apikey:CLOUD.key}});
  if(!r.ok)throw new Error("fetch "+r.status);const x=await r.json();all=all.concat(x);if(x.length<1000)return all}}
function load(force){
  if(!CLOUD.key||!force&&Date.now()-loadedAt<60000)return Promise.resolve(false);
  return loading||(loading=(async()=>{try{
    const [books,parts,units]=await Promise.all([table("books","id,title,about,levels,hue,sort"),table("parts","id,book_id,title,grp,levels,sections,note,sort"),table("units","id,part_id,title,sort,ready")]);
    if(!books.length)return false;const next=honest({books,parts,units}),changed=JSON.stringify(next)!==JSON.stringify(cat);
    cat=next;loadedAt=Date.now();write(CKEY,cat);return changed}catch(e){return false}finally{loading=null}})())}
/* yangi ro‘yxat kelsa, ochiq sahifa o‘zi yangilanadi (qidiruv maydoni buzilmaydi) */
const refresh=draw=>{const h=location.hash;load().then(ch=>{if(ch&&location.hash===h)draw()})};
async function loadResults(){const me=ACC.me();if(!me)return results={};if(resFor===me.id)return results;
  try{const sb=await ACC.lib(),r=need(await sb.from("lesson_results").select("lesson_id,best,total"));results=Object.fromEntries(r.map(x=>[x.lesson_id,x]));resFor=me.id;const w=await sb.from("lesson_results").select("lesson_id,lessons(unit_id)");if(!w.error)COURSE_UI.link(w.data)}catch(e){}return results}
const book=id=>cat.books.find(b=>b.id===id),part=id=>cat.parts.find(p=>p.id===id),unitOf=id=>cat.units.find(u=>u.id===id);
const partsOf=b=>sortBy(cat.parts.filter(p=>p.book_id===b)),unitsOf=p=>sortBy(cat.units.filter(u=>u.part_id===p));
const B1="destination-b1",isApp=p=>p.id===B1;
const full=p=>{const b=book(p.book_id);return !b||b.title===p.title?p.title:b.title+" "+p.title+(p.grp?" "+p.grp:"")};
const ready=p=>isApp(p)||cat.units.some(u=>u.part_id===p.id&&u.ready);
const hueOf=p=>COVERS.hue(p.id)??(book(p.book_id)||{hue:214}).hue;

/* ---------- umumiy bo‘laklar ---------- */
const top=(title,desc,back,hue=262,extra="",pic="")=>`<header class="uhead u ${pic?"pic":""}" style="--h:${hue}"><div class="in"><div class="nav"><a class="btn" href="${back[0]}">← ${back[1]}</a><div>${extra}${soundBtn()}</div></div><div class="title">${pic}<div><h1 class="${title.length>22?"long":""}">${esc(title)}</h1><p>${esc(desc)}</p></div>${pic?"":SCENE.prop(page)}</div></div></header>`;
const soon='<span class="soon">Tez orada</span>';
const tools=html=>isAdmin()?`<div class="admin-tools">${html}</div>`:"";
const box=(html)=>`<div class="panel pop">${html}</div>`;
function nav(){
  let el=$("tabbar");const at=page==="home"||page==="rating"||page==="talk"?"home":["library","part","stats","weak","premium"].includes(page)?"lib":page==="tasks"||page==="group"?"task":["login","signup","profile","admin","user"].includes(page)?"me":"";
  document.body.classList.toggle("hastab",!!at);
  if(!el){el=document.createElement("nav");el.id="tabbar";el.setAttribute("aria-label","Asosiy menyu");
    el.innerHTML=[["home","#home","Bosh sahifa"],["lib","#kutubxona","Kutubxona"],["task","#vazifalar","Vazifalar"],["me","#profil","Profil"]].map(([k,h,n])=>`<a href="${h}" data-t="${k}">${svg(k)}<span>${n}</span></a>`).join("");document.body.append(el)}
  el.hidden=!at;el.querySelectorAll("a").forEach(a=>a.dataset.t===at?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));dot(CLS.tally())}
function dot(n){const t=$("htodo"),m=ACC.me();if(t&&m)t.textContent=todoText(n,m.role!=="student");
  const a=document.querySelector('#tabbar [data-t="task"]');if(!a)return;let i=a.querySelector("i");if(!n){if(i)i.remove();return}if(!i){i=document.createElement("i");a.append(i)}i.textContent=n>99?"99+":n;a.setAttribute("aria-label",`Vazifalar: ${n} ta ish kutyapti`)}
/* vazifaga dars biriktirish uchun */
const parts=()=>sortBy(cat.books).flatMap(b=>partsOf(b.id)).filter(ready).map(p=>({id:p.id,name:full(p)}));
const unitsFor=id=>id===B1?ALL.map(u=>({href:"#unit-"+u,title:unitName(u)})):unitsOf(id).filter(u=>u.ready).map(u=>({href:"#dars-"+u.id,title:nameU(u)}));
const partOf=l=>{if(l.startsWith("#unit-"))return B1;const u=unitOf(l.slice(6));return u?u.part_id:""};
/* bitta nom qoidasi: “Unit 1 · Present time”, Cambridge’da “Test 1”. Bazadagi nom va id o‘zgarmaydi */
let ix=new Map(),ixOf=null;
const noOf=u=>{if(ixOf!==cat.units){ix=new Map();ixOf=cat.units;const c={};sortBy(cat.units).forEach(x=>ix.set(x.id,c[x.part_id]=(c[x.part_id]||0)+1))}const m=u.title.match(/^(?:unit|test)\s+(\d+)(?=\s*(?:[·:.(]|$))/i);return m?+m[1]:ix.get(u.id)||u.sort};
const isTest=p=>!!p&&(p.sections||[]).length>0,shortU=u=>(isTest(part(u.part_id))?"Test ":"Unit ")+noOf(u);
const restU=u=>{const r=u.title.trim().replace(/^(?:unit\s+\d+|test\s+(?:\d+|[a-z]))\s*(?:[·:.]\s*|(?=\()|$)/i,"").replace(/^\((.+)\)$/,"$1");return r&&r[0].toUpperCase()+r.slice(1)};
const nameU=u=>{const r=restU(u);return shortU(u)+(r?" · "+r:"")};
const listOf=p=>isTest(p)?"Testlar":"Unitlar";
const linkName=l=>{const n=+l.slice(6);if(l.startsWith("#unit-"))return ALL.includes(n)?`Destination B1: ${unitName(n)}`:"Darsni ochish";const u=unitOf(l.slice(6));return u?`${full(part(u.part_id))}: ${nameU(u)}`:"Darsni ochish"};

/* ---------- kutubxona ---------- */
function library(){
  app.innerHTML=top("Kutubxona","Kitobni tanlang, qismini bosing va boshlang",["#home","Bosh sahifa"])+`<main class="in">
    <input class="search" type="search" id="lq" value="${esc(query)}" placeholder="Kitob yoki mavzuni qidiring…" aria-label="Kutubxonadan qidirish">
    <div class="chips lv" role="group" aria-label="Daraja">${["",...LEVELS].map(l=>`<button data-l="level" data-v="${l}" aria-pressed="${l===level}">${l||"Hammasi"}</button>`).join("")}</div>
    ${tools(`<button class="btn" data-l="book">${svg("plus")}Kitob qo‘shish</button>`)}
    <div id="shelf"></div></main>`;
  $("lq").oninput=e=>{query=e.target.value;shelf()};
  const want=location.hash.split("/")[1];if(want){level=query="";$("lq").value="";app.querySelectorAll('[data-l="level"]').forEach(x=>x.setAttribute("aria-pressed",!x.dataset.v))}
  shelf();refresh(shelf);if(want)setTimeout(()=>{const b=$("book-"+want);if(b){b.scrollIntoView({behavior:FX.reduce?"auto":"smooth",block:"start"});b.classList.add("hot")}},80)}
/* bosh sahifadagi javon: hamma kitob teng */
const pile=b=>COVERS.front(b.id,partsOf(b.id).map(p=>p.id)),bookHref=b=>{const ps=partsOf(b.id);return ps.length===1?"#qism-"+ps[0].id:"#kutubxona/"+b.id};
/* bosh sahna: har to‘plam bitta 3D kitob, oxirgi o‘qilgani o‘rtada */
const covers=last=>{const l=sortBy(cat.books),lp=last?part(partOf(last)):null,at=lp?l.findIndex(b=>b.id===lp.book_id):Math.min(1,l.length-1);
  return `<div class="scene"><div class="orbit" id="ring">${l.map((b,i)=>{const n=partsOf(b.id).length,id=i===at&&lp?lp.id:pile(b)[0]||"";return `<a class="hbook" ${i===at?"data-on":""} href="${bookHref(b)}" aria-label="${esc(b.title)}" data-h="${COVERS.hue(id)??b.hue}" data-t="${esc(b.title)}" data-s="${n>1?n+" ta qism · ":""}${esc(b.levels.join(", "))}">${SCENE.book(id,esc(b.title))}</a>`}).join("")}</div>
  <div class="rnav"><button data-turn="-1" aria-label="Oldingi kitob">‹</button><a id="rcap" href="#kutubxona"><b></b><small></small></a><button data-turn="1" aria-label="Keyingi kitob">›</button></div></div>`};
const coverOf=l=>{const id=partOf(l),p=part(id);return p?COVERS.img(id,esc(full(p))):""};
const flat=s=>s.toLowerCase().replace(/['`’‘ʻ]/g,"").replace(/\s+/g," ").trim();
function shelf(){const el=$("shelf");if(!el)return;const q=flat(query);
  el.innerHTML=(q.length>1?found(q):"")||(q.length>1?`<p class="hint">Hech narsa topilmadi. Boshqacha yozib ko‘ring.</p>`:sortBy(cat.books).map(card).filter(Boolean).join("")||'<p class="hint">Bu darajada kitob yo‘q.</p>');SCENE.shelves(el)}
const hits=l=>!level||l.includes(level);
function card(b,i){
  const all=partsOf(b.id),ps=all.filter(p=>hits(p.levels.length?p.levels:b.levels));if(level&&!ps.length&&(all.length||!hits(b.levels)))return"";
  const gs=[...new Set(ps.map(p=>p.grp))],g=gs.includes(grp[b.id])?grp[b.id]:gs[0]||"",list=ps.filter(p=>p.grp===g),n=list.filter(ready).length;
  return `<article class="book u" id="book-${b.id}" style="--h:${b.hue};--i:${i}">
    <div class="binfo"><h2>${esc(b.title)}</h2><p>${esc(b.about)}</p><div class="tags">${b.levels.map(l=>`<span>${esc(l)}</span>`).join("")}</div>
    ${gs.length>1?`<div class="seg two" role="group" aria-label="Turi">${gs.map(x=>`<button data-l="grp" data-b="${b.id}" data-v="${esc(x)}" aria-pressed="${x===g}">${esc(x||"Asosiy")}</button>`).join("")}</div>`:""}
    <div class="pchips">${list.map((p,k)=>{const one=p.title===b.title;return `<a href="#qism-${p.id}" class="${ready(p)?"on":""}" style="--k:${k}" aria-label="${esc(full(p))}${ready(p)?"":", tez orada"}">${SCENE.book(p.id,esc(full(p)))}<span>${one?"Ochish":/^\d+$/.test(p.title)?p.title+"-kitob":esc(p.title)}</span></a>`}).join("")||soon}</div>
    ${list.length?`<small class="hint">${n===list.length?"Hammasi ochiq":n?`${n} ta qismi ochiq, qolgani tez orada`:"Tez orada"}</small>`:""}
    ${tools(`<button class="btn" data-l="book" data-id="${b.id}">${svg("pen")}Kitob</button><button class="btn" data-l="part" data-b="${b.id}">${svg("plus")}Qism</button>`)}</div></article>`}
function found(q){
  const ok=p=>{const b=book(p.book_id);return b&&hits(p.levels.length?p.levels:b.levels)};
  const ps=sortBy(cat.parts).filter(p=>ok(p)&&flat(full(p)).includes(q)).slice(0,24);
  const us=cat.units.filter(u=>{const p=part(u.part_id);return p&&ok(p)&&flat(nameU(u)).includes(q)}).slice(0,30);
  const b1=part(B1)&&ok(part(B1))?ALL.filter(u=>flat(unitName(u)+" "+uzOf(u)).includes(q)).slice(0,10):[];
  return (ps.length?`<h2 class="h">Kitoblar</h2><div class="rows">${ps.map((p,i)=>row(`#qism-${p.id}`,p.title.length>3?"":p.title,full(p),p.levels.join(", "),ready(p)?"":soon,hueOf(p),i)).join("")}</div>`:"")+
    (b1.length?`<h2 class="h">Destination B1</h2><div class="flat">${b1.map(u=>unitRow(u)).join("")}</div>`:"")+
    (us.length?`<h2 class="h">Mavzular</h2><div class="rows">${us.map((u,i)=>{const p=part(u.part_id);return row(`#dars-${u.id}`,noOf(u),nameU(u),full(p),u.ready?"":soon,hueOf(p),i)}).join("")}</div>`:"")}
const row=(href,n,title,sub,end,hue,i,off)=>`<a class="prow u ${end===soon?"dim":""}" href="${href}" style="--h:${hue};--i:${Math.min(i,14)}"><span class="num">${n===""?svg("lib"):esc(n)}</span><span class="tx"><b>${esc(title)}</b>${sub?`<small>${esc(sub)}</small>`:""}</span>${end||'<span class="arr" aria-hidden="true">›</span>'}</a>`;

/* ---------- qism ---------- */
/* mashqlar kimniki ekani ochiq aytiladi: kitobning o‘zi yuklanmaguncha ular O‘rganniki */
const OWN={destination:"Unit nomlari kitobdagidek, mashqlarni O‘rgan tuzgan.",words4000:"Unitlar kitob tartibida. Tarjima va mashqlarni O‘rgan tuzgan.","reading-challenge":"Mavzular kitobdagidek, matn va savollarni O‘rgan yozgan.","listening-strategies":"Mashqlarni O‘rgan tuzgan, ular kitob matni emas.","cambridge-ielts":"IELTS uslubidagi qisqa mashqlar. Asl Cambridge testlari emas."};
const partId=()=>location.hash.slice(6);
function partPage(){
  const p=part(partId());
  if(!p){app.innerHTML=top("Topilmadi","Bu qism yo‘q yoki o‘chirilgan",["#kutubxona","Kutubxona"])+`<main class="in">${box('<p>Kutubxonadan boshqa kitob tanlang.</p><a class="btn signal" href="#kutubxona">Kutubxona</a>')}</main>`;refresh(partPage);return}
  if(isApp(p))return renderCourse(false,tools(`<button class="btn" data-l="part" data-id="${p.id}">${svg("pen")}Qism</button>`));
  const hash=location.hash,draw=()=>COURSE_UI.page({p,title:full(p),h:hueOf(p),us:unitsOf(p.id),res:results,own:OWN[p.book_id]||"",tools:tools(`<button class="btn" data-l="units" data-p="${p.id}">${svg("plus")}Unitlar qo‘shish</button>`+`<button class="btn" data-l="part" data-id="${p.id}">${svg("pen")}Qism</button>`)});
  draw();refresh(partPage);if(ACC.me()&&resFor!==ACC.me().id)loadResults().then(()=>{if(location.hash===hash&&Object.keys(results).length)draw()})}


/* ---------- dars ---------- */
/* yangi SQL hali ishlatilmagan bo‘lsa, eski yo‘l bilan */
async function lessonsOf(sb,uid){const r=await sb.rpc("unit_lessons",{uid});if(!r.error)return r.data;if(r.error.code!=="PGRST202")throw r.error;return need(await sb.from("lessons").select("id,kind,title,sort,published").eq("unit_id",uid).order("sort"))}
let L=null;/* ochiq dars: {unit,list,at,les,ex,val,res,keys,tab} */
const lessonAt=()=>{const m=location.hash.match(/^#dars-([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);return m||[]};
async function lessonPage(){
  stopAudio();const [,uid,want]=lessonAt(),hash=location.hash;let u=unitOf(uid);if(!u){await load(true);if(location.hash!==hash)return;u=unitOf(uid)}
  if(!u){app.innerHTML=top("Topilmadi","Bu dars yo‘q yoki o‘chirilgan",["#kutubxona","Kutubxona"])+`<main class="in">${box('<a class="btn signal" href="#kutubxona">Kutubxona</a>')}</main>`;return}
  const p=part(u.part_id),hue=hueOf(p),us=unitsOf(p.id),i=us.indexOf(u),pr=us[i-1],nx=us[i+1];
  const shell=(tabs,body)=>{app.innerHTML=top(nameU(u),full(p),["#qism-"+p.id,listOf(p)],hue,(pr?`<a class="btn" href="#dars-${pr.id}" aria-label="Oldingi: ${esc(nameU(pr))}">‹</a>`:"")+(nx?`<a class="btn" href="#dars-${nx.id}" aria-label="Keyingi: ${esc(nameU(nx))}">›</a>`:""),COVERS.img(p.id,esc(full(p))))+`<main class="in u lesson" style="--h:${hue}">${tabs}${tools(`<button class="btn" data-l="new" data-u="${u.id}">${svg("plus")}Dars qo‘shish</button><button class="btn" data-l="unit" data-id="${u.id}">${svg("pen")}Unit</button>`)}<section id="lview">${body}</section></main>`;const t=app.querySelector('.ltabs [aria-current]');if(t)t.parentNode.scrollLeft=t.offsetLeft-(t.parentNode.clientWidth-t.offsetWidth)/2};
  const ph=(p.sections||[]).length?tabsOf([],p.sections,"",u.id):"";
  const none=box(`<h2>Tez orada</h2><p>Bu bo‘lim darslari tayyorlanmoqda.</p><a class="btn signal" href="#qism-${B1}">Hozircha Destination B1 ni o‘qish</a>`);
  if(!u.ready&&!isAdmin()){shell(ph,none);load(true).then(()=>{const v=unitOf(uid);if(v&&v.ready&&location.hash===hash)lessonPage()});return}
  if(!ACC.me()){shell("",box(`<span class="big">${svg("lock")}</span><h2>Avval kiring</h2><p>Bu darsni ochish uchun hisobingizga kiring.</p><a class="btn signal" href="#kirish">Kirish</a>`));return}
  if(!L||L.unit!==uid||L.stale){shell(ph,'<div class="skel" aria-label="Yuklanmoqda"><i></i><i></i><i></i></div>')}
  try{
    const sb=await ACC.lib();if(!L||L.unit!==uid||L.stale||L.who!==ACC.me().id){const list=await lessonsOf(sb,uid);if(location.hash!==hash)return;L={unit:uid,list,who:ACC.me().id};COURSE_UI.learn(uid,list.filter(l=>l.published!==false).map(l=>l.id))}
    if(!L.list.length){shell(ph,isAdmin()?box("<h2>Hali dars yo‘q</h2><p>Birinchi darsni qo‘shing. “Saytda ko‘rinsin” belgilangach, hammaga ochiladi.</p>"):box(`<span class="big">${svg("lock")}</span><h2>Guruh a’zolari uchun</h2><p>Ustozingiz bergan kod bilan guruhga qo‘shiling, darslar ochiladi. Destination B1 esa hammaga ochiq.</p><a class="btn signal" href="#vazifalar">Guruhga qo‘shilish</a><a class="btn" href="#qism-${B1}">Destination B1</a>`));return}
    const ordered=isTest(p)?p.sections.flatMap(k=>L.list.filter(l=>l.kind===k)).concat(L.list.filter(l=>!p.sections.includes(l.kind))):GK3.flatMap(k=>L.list.filter(l=>stepOf(l)===k));
    if(want&&(p.sections||[]).includes(want)&&!L.list.some(l=>l.kind===want)){shell(tabsOf(ordered,p.sections,want,uid),none);return}
    const pick=ordered.find(l=>l.id===want||l.kind===want)||ordered[0];
    const k=ordered.indexOf(pick),after=ordered[k+1],nextUp=after?{h:"#dars-"+uid+"/"+after.id,t:"Keyingisi: "+(!isTest(p)&&stepOf(after)==="test"?"Yakuniy test":after.title)}:nx?{h:"#dars-"+nx.id,t:"Keyingisi: "+shortU(nx)}:{h:"#qism-"+p.id,t:listOf(p)+" ro‘yxati"};
    if(ACC.me().role==="student"&&pick.access==="premium"){await PLAY.status();if(location.hash!==hash)return}
    if(pick.open===false){visit("#dars-"+uid,nameU(u),full(p));const fr=ordered.find(l=>l.open);shell(tabsOf(ordered,p.sections||[],pick.id,uid),PLAY.locked(pick,fr?"#dars-"+uid+"/"+fr.id:""));return}
    const [les,ex]=await Promise.all([sb.from("lessons").select("*").eq("id",pick.id).single().then(need),sb.from("exercises").select("id,note,prompt,options,sort").eq("lesson_id",pick.id).order("sort").then(need)]).catch(e=>{if(pick.access==="premium"&&(e.code==="PGRST116"||/0 rows/.test(e.message)))return[];throw e});
    if(!les){if(location.hash!==hash)return;pick.open=false;await PLAY.status(true);if(location.hash===hash)lessonPage();return}await loadResults();
    if(location.hash!==hash)return;visit("#dars-"+uid,nameU(u),full(p));
    const qs=ex.filter(e=>!e.note),dr=(read(DRAFT)||{})[pick.id]||{};
    Object.assign(L,{les,ex,qs,val:Object.fromEntries(qs.map(q=>[q.id,dr[q.id]||""])),res:null,keys:null,tab:"text",hue,next:nx,nextUp,sure:false});
    shell(tabsOf(ordered,p.sections||[],les.id,uid),body());bindLesson()
  }catch(e){if(location.hash===hash)shell(ph,box(`<h2>Ochilmadi</h2><p>${say(e)}</p><button class="btn signal" data-l="again">Qayta urinish</button>`))}}
/* unit ichidagi tartib hamma kitobda bitta: Dars, Mashq, Yakuniy test. Turi dars nomidan aniqlanadi */
const GK3=["dars","mashq","test"];
const stepOf=l=>{const t=flat(l.title);return /yakuniy|toliq test/.test(t)?"test":/mashq|yozish|yodlash|topish|hikoyadagi|\btest/.test(t)||l.kind==="writing"||l.kind==="speaking"?"mashq":"dars"};
function tabsOf(list,sections,at,uid){
  if(!sections.length)return COURSE_UI.steps(GK3.map(k=>({k,items:list.filter(l=>stepOf(l)===k).map(l=>({href:`#dars-${uid}/${l.id}`,m:l.id,n:l.title,off:!l.published,shut:l.open===false,win:!!results[l.id]&&results[l.id].best===results[l.id].total}))})),at);
  const items=list.map(l=>({href:l.id,n:l.title,k:l.kind,off:!l.published,shut:l.open===false,win:results[l.id]&&results[l.id].best===results[l.id].total})).concat(sections.filter(k=>!list.some(l=>l.kind===k)).map(k=>({href:k,n:KIND[k],k,soon:1})));
  return items.length<2?"":`<nav class="ltabs" aria-label="Darslar">${items.map(t=>`<a href="#dars-${uid}/${t.href}" ${t.href===at?'aria-current="page"':""} class="${t.soon?"dim":""}"><span>${t.shut?`<i role="img" aria-label="Premium">${svg("lock")}</i>`:t.win?'<i aria-label="Bajarilgan">✓</i> ':""}${esc(t.n)}</span>${t.soon?"<small>Tez orada</small>":t.off?"<small>Qoralama</small>":""}</a>`).join("")}</nav>`}
/* oddiy matn: # sarlavha, - ro‘yxat, **qalin** */
function fmt(t){const line=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
  return t.replace(/\r/g,"").split(/\n{2,}/).filter(x=>x.trim()).map(b=>{const ls=b.split("\n").filter(x=>x.trim());
    if(ls.every(x=>/^\s*[-•] /.test(x)))return`<ul>${ls.map(x=>`<li>${line(x.replace(/^\s*[-•] /,""))}</li>`).join("")}</ul>`;
    let out="",buf=[];const put=()=>{if(buf.length)out+=`<p>${buf.map(line).join("<br>")}</p>`;buf=[]};
    ls.forEach(x=>{if(/^#+ /.test(x)){put();out+=`<h3>${line(x.replace(/^#+ /,""))}</h3>`}else buf.push(x)});put();return out}).join("")}
const wordsOf=t=>t.split("\n").map(x=>x.match(/^\s*(.+?)\s*(?:=|\s[-–—]\s)\s*(.+?)\s*$/)).filter(Boolean).map(m=>[m[1],m[2]]);
/* tayyor mashqlar savolma-savol o‘ynaladi, ustoz yuklagan darslar esa ro‘yxat ko‘rinishida qoladi */
const isPlay=()=>!!L.les.access&&L.les.access!=="group";
function playBody(edit){const {les,qs}=L,s=PLAY.script(les),t=les.kind==="words"&&les.body?wordCards():s?`<div class="ltext">${fmt(s.tip)}</div>`:les.body?`<div class="ltext">${fmt(les.body)}</div>`:"";
  return edit+PLAY.left(les)+`<div class="single">${t}${qs.length?PLAY.intro(qs.length,results[les.id]):PLAY.extra(les)}</div>`+(qs.length?"":`<div class="row-btns"><a class="btn" href="${L.nextUp.h}">${esc(L.nextUp.t)}</a></div>`)+'<p class="hint own">Bu mashqni O‘rgan tuzgan, u kitob matni emas.</p>'}
function play(b){const x=L;PLAY.start({les:x.les,qs:x.qs,hue:x.hue,next:x.nextUp,done:r=>{results[x.les.id]={best:r.best,total:r.total};if(L===x&&$("lview")){$("lview").innerHTML=body();bindLesson()}}},b)}
const mark=q=>L.res?L.res.ok[q.id]?"ok":"no":"";
function body(){
  const {les,qs}=L,best=results[les.id],draft=tools(`<button class="btn" data-l="edit">${svg("pen")}Darsni tahrirlash</button>`)+(les.published?"":'<p class="card">Bu qoralama: uni faqat admin ko‘radi.</p>');
  if(isPlay())return playBody(draft);
  const text=(les.image?'<figure class="limg"><img id="limg" alt="Darsga oid rasm"></figure>':"")+(les.kind==="words"?wordCards():les.body?`<div class="ltext">${fmt(les.body)}</div>`:"");
  const quiz=qs.length?`<div class="qlist">${best&&!L.res?`<p class="hint">Eng yaxshi natijangiz: ${best.best} / ${best.total}</p>`:""}${questions()}</div>`:"";
  const split=text&&quiz&&les.kind==="reading",say2=les.kind==="writing"||les.kind==="speaking";
  return draft+(les.audio?player():"")+(split?`<div class="stabs seg two" role="group" aria-label="Ko‘rinish"><button data-l="side" data-v="text" aria-pressed="true">Matn</button><button data-l="side" data-v="quiz" aria-pressed="false">Savollar (${qs.length})</button></div><div class="split" data-side="text"><div class="pane">${text}</div><div class="pane">${quiz}</div></div>`:`<div class="single">${text}${quiz}</div>`)+
    (say2&&!qs.length?'<p class="hint">Javobingizni ustozga <a href="#vazifalar"><b>Vazifalar</b></a> bo‘limidan yuborasiz: matn, rasm yoki ovoz.</p>':"")+
    (qs.length?bar2():`<div class="row-btns">${nextBtn("signal")}</div>`)}
const nextBtn=c=>L.next?`<a class="btn ${c}" href="#dars-${L.next.id}">Keyingisi: ${esc(shortU(L.next))}</a>`:`<a class="btn ${c}" href="#qism-${unitOf(L.unit).part_id}">${listOf(part(unitOf(L.unit).part_id))} ro‘yxati</a>`;
function questions(){let n=0;return L.ex.map(q=>{
  if(q.note)return`<div class="qnote">${fmt(q.prompt)}</div>`;n++;const v=L.val[q.id],m=mark(q),off=L.res?"disabled":"",key=L.keys&&L.keys[q.id];
  const field=q.options.length?`<div class="opts" role="group" aria-label="${n}-savol javoblari">${q.options.map((o,i)=>`<button data-l="opt" data-q="${q.id}" data-i="${i}" aria-pressed="${v===o}" ${off}>${esc(o)}</button>`).join("")}</div>`
    :`<input class="lin" data-q="${q.id}" value="${esc(v)}" ${off} autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="${n}-savol javobi" placeholder="Javobingiz">`;
  return`<div class="qcard ${m}" id="q-${q.id}"><span class="qn">${m==="ok"?"✓":m==="no"?"✕":n}</span><div><div class="qp">${fmt(q.prompt)}</div>${field}${m==="no"&&key?`<p class="qkey">To‘g‘ri javob: <b>${key.map(esc).join("</b> yoki <b>")}</b></p>`:""}</div></div>`}).join("")}
const filled=()=>L.qs.filter(q=>L.val[q.id].trim()).length;
function bar2(){const n=L.qs.length,r=L.res;
  if(!r)return`<div class="lbar" id="lbar"><span><b id="lc">${filled()}</b> / ${n}</span><span class="meter"><i id="lm" style="width:${100*filled()/n}%"></i></span><button class="btn signal" data-l="check">Tekshirish</button></div>`;
  const all=r.right===n;
  return`<div class="panel pop" id="lres"><div class="score">${ring(100*r.right/n,`${r.right}/${n}`,r.right/n>=.8?"great":"")}</div><h2>${all?"Zo‘r, hammasi to‘g‘ri!":r.right/n>=.7?"Yaxshi natija!":"Yana bir urinib ko‘ring"}</h2><p class="hint">Eng yaxshi natijangiz: ${r.best} / ${n}</p>
    <div class="row-btns">${all?nextBtn("signal"):`<button class="btn signal" data-l="retry">Xatolarni tuzatish</button>${L.keys?nextBtn(""):`<button class="btn" data-l="reveal" data-ask="Ko‘rsangiz, natija boshqa oshmaydi. Ko‘rsatilsinmi?">Javoblarni ko‘rish</button>`}`}</div></div>`}
function wordCards(){const w=wordsOf(L.les.body);L.words=w;L.wi=0;if(!w.length)return`<div class="ltext">${fmt(L.les.body)}</div>`;
  return`<div class="wc" id="wc">${wordCard()}</div><details class="xfold"><summary>Hamma so‘zlar (${w.length})</summary><div class="list">${w.map(([a,b])=>`<div class="row"><span class="en">${esc(a)}</span><span>${esc(b)}</span><span></span></div>`).join("")}</div></details>`}
const wordCard=(dir="")=>{const [a,b]=L.words[L.wi];return`<button class="wcard ${dir}" data-l="flip" aria-label="Kartochkani aylantirish"><span class="wf">${esc(a)}<small>Tarjimasi uchun bosing</small></span><span class="wb">${esc(b)}</span></button><div class="wctl"><button class="btn" data-l="wprev" ${L.wi?"":"disabled"}>‹ Oldingi</button><span>${L.wi+1} / ${L.words.length}</span><button class="btn" data-l="wnext" ${L.wi<L.words.length-1?"":"disabled"}>Keyingi ›</button></div>`};
function paint(jump){$("lview").innerHTML=body();bindLesson(true);if(jump){const e=$("lres");if(L.res){side("quiz");e.scrollIntoView({behavior:FX.reduce?"auto":"smooth",block:"center"})}else window.scrollTo(0,0)}}
function side(v){L.tab=v;const s=app.querySelector(".split");if(!s)return;s.dataset.side=v;app.querySelectorAll('.stabs [data-l="side"]').forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v))}
const keep=()=>{const d=read(DRAFT)||{};if(filled())d[L.les.id]=L.val;else delete d[L.les.id];const k=Object.keys(d);if(k.length>40)delete d[k[0]];write(DRAFT,d)};
function count(){L.sure=false;const n=filled();if($("lc")){$("lc").textContent=n;$("lm").style.width=100*n/L.qs.length+"%"}keep()}
const FILE=6*3600;
async function signed(path){const sb=await ACC.lib();return need(await sb.storage.from("materials").createSignedUrl(path,FILE)).signedUrl}
function bindLesson(again){
  const les=L.les,img=$("limg");if(img)signed(les.image).then(u=>{img.src=u}).catch(()=>{img.alt="Rasm yuklanmadi"});
  app.querySelectorAll(".lin").forEach(i=>{i.oninput=()=>{L.val[i.dataset.q]=i.value;count()};i.onkeydown=e=>{if(e.key!=="Enter")return;e.preventDefault();const all=[...app.querySelectorAll(".lin")],n=all[all.indexOf(i)+1];n?n.focus():i.blur()}});
  if(isPlay())PLAY.bind(les);
  if(les.audio)bindPlayer(les);if(L.tab==="quiz")side("quiz")}
async function check(b){
  const left=L.qs.length-filled();if(left&&!L.sure){L.sure=true;toast(left===L.qs.length?"Avval javob yozing":`${left} ta savol bo‘sh. Baribir tekshirish uchun yana bosing`);if(left===L.qs.length)L.sure=false;
    const q=L.qs.find(q=>!L.val[q.id].trim());side("quiz");$("q-"+q.id).scrollIntoView({behavior:FX.reduce?"auto":"smooth",block:"center"});return}
  b.disabled=true;b.textContent="Tekshirilmoqda…";const id=L.les.id;
  try{const sb=await ACC.lib(),r=need(await sb.rpc("check_lesson",{target:id,given:L.val}));if(!L||L.les.id!==id||!$("lbar"))return;
    const more=Math.max(0,r.best-(results[id]?results[id].best:0));L.res=r;results[id]={best:r.best,total:r.total};const d=read(DRAFT)||{};delete d[id];write(DRAFT,d);if(more){const d0=day();S.days[d0]=(S.days[d0]||0)+more;save()}
    paint(true);if(r.right===r.total){FX.sfx.win()}else r.right/r.total>=.5?FX.sfx.right():FX.sfx.wrong()}
  catch(e){toast(say(e));b.disabled=false;b.textContent="Tekshirish"}}

/* ---------- audio pleyer ---------- */
let A=null,Akey="";
function stopAudio(){if(A){A.pause();A=null;Akey=""}}
const mmss=s=>isFinite(s)?Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"0:00";
const player=()=>`<div class="player" id="pl"><button class="pbtn" data-l="play" aria-label="Eshitish">${svg("play")}</button><button class="btn mini2" data-l="seek" data-v="-10" aria-label="10 soniya orqaga">−10</button><div class="ptrack"><input type="range" id="pr" min="0" max="1000" value="0" aria-label="Audio joyi"><span id="pt">0:00</span></div><button class="btn mini2" data-l="seek" data-v="10" aria-label="10 soniya oldinga">+10</button><button class="btn mini2" data-l="rate" aria-label="Tezlik">1×</button></div>`;
function bindPlayer(les){
  if(!A||Akey!==les.audio){stopAudio();A=new Audio();A.preload="metadata";Akey=les.audio;const a=A;signed(les.audio).then(u=>{if(A===a)a.src=u}).catch(()=>{if($("pt"))$("pt").textContent="Audio yuklanmadi"});
    let tries=0;a.onerror=()=>{if(A!==a||tries++>1)return $("pt")&&($("pt").textContent="Audio ochilmadi");const t=a.currentTime,on=!a.paused;signed(les.audio).then(u=>{a.src=u;a.currentTime=t;if(on)a.play()}).catch(()=>{})}}
  const a=A,ui=()=>{if(A!==a||!$("pl"))return;const p=a.duration?1000*a.currentTime/a.duration:0;if(document.activeElement!==$("pr")||!$("pr").matches(":active"))$("pr").value=p;$("pr").style.setProperty("--p",p/10+"%");$("pt").textContent=mmss(a.currentTime)+" / "+mmss(a.duration);
    const b=$("pl").querySelector(".pbtn");b.innerHTML=svg(a.paused?"play":"pause");b.setAttribute("aria-label",a.paused?"Eshitish":"To‘xtatib turish");$("pl").classList.toggle("on",!a.paused);$("pl").querySelector('[data-l="rate"]').textContent=a.playbackRate+"×"};
  a.ontimeupdate=a.onplay=a.onpause=a.onloadedmetadata=a.onratechange=a.onended=ui;$("pr").oninput=e=>{if(a.duration)a.currentTime=e.target.value/1000*a.duration};ui()}

/* ---------- admin: oynachalar ---------- */
const slug=s=>s.toLowerCase().normalize("NFKD").replace(/['`’‘ʻ]/g,"").replace(/&/g," ").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,50).replace(/-+$/,"")||"kitob";
const free=(base,list)=>{let id=base,n=2;while(list.some(x=>x.id===id))id=base+"-"+n++;return id};
const checks=(name,all,on,label=x=>x)=>`<fieldset class="field"><legend>${name[1]}</legend><div class="chk">${all.map(x=>`<label><input type="checkbox" name="${name[0]}" value="${x}" ${on.includes(x)?"checked":""}><span>${label(x)}</span></label>`).join("")}</div></fieldset>`;
const val=(f,n)=>[...f.querySelectorAll(`[name="${n}"]:checked`)].map(x=>x.value);
function dialog(title,inner,submit,remove){
  let d=$("ldlg");if(!d){d=document.createElement("dialog");d.id="ldlg";d.className="ldlg";document.body.append(d);d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-x=close]"))d.close()})}
  d.innerHTML=`<div class="gbox"><h2>${title}</h2>${ACC.form("fd",inner,"Saqlash",`<div class="row-btns">${remove?'<button class="btn danger" type="button" id="fdel">O‘chirish</button>':""}<button class="btn" type="button" data-x="close">Bekor qilish</button></div>`)}</div>`;
  const done=async()=>{await load(true);d.close();navigate()};
  ACC.bind("fd",async fail=>{const sb=await ACC.lib();if(await submit(sb,$("fd"),fail)===false)return;toast("Saqlandi");await done()});
  if(remove)$("fdel").onclick=async e=>{const b=e.currentTarget;if(!twice(b,"Rostdan o‘chirilsinmi?"))return;b.disabled=true;
    try{const sb=await ACC.lib(),go2=await remove(sb);toast("O‘chirildi");await load(true);d.close();location.hash===go2?navigate():go(go2)}catch(x){const er=$("fd").querySelector(".ferr");er.textContent=x.code==="23503"?"Avval ichidagilarni o‘chiring: bu yerda bo‘lim yoki darslar bor.":say(x);er.hidden=false;b.disabled=false}};
  d.showModal()}
const txt=(id,label,v,hint,max=120)=>ACC.field(id,label,`type="text" maxlength="${max}" value="${esc(v)}"`,hint);
const numIn=(id,label,v,hint)=>ACC.field(id,label,`type="number" min="1" max="9999" value="${v}"`,hint);
function bookForm(id){const b=id?book(id):null,sort=b?b.sort:1+Math.max(0,...cat.books.map(x=>x.sort));
  dialog(b?"Kitobni tahrirlash":"Yangi kitob",txt("b1","Kitob nomi",b?b.title:"")+txt("b2","Qisqa tavsif",b?b.about:"","Bir gap yetadi.",300)+checks(["lv","Darajalar"],ALLLV,b?b.levels:[])+ACC.field("b3","Rang",`type="range" min="0" max="360" value="${b?b.hue:Math.floor(Math.random()*360)}" class="hue"`)+numIn("b4","Tartib raqami",sort)+(b?"":'<p class="hint">Kitobdan keyin unga qism (masalan, 1, 2 yoki B1) qo‘shasiz.</p>'),
    async(sb,f,fail)=>{const title=$("b1").value.trim();if(!title){fail("Kitob nomini yozing.",$("b1"));return false}const v={title,about:$("b2").value.trim(),levels:val(f,"lv"),hue:+$("b3").value,sort:+$("b4").value||sort};
      if(b)need(await sb.from("books").update(v).eq("id",id).select("id").single());else need(await sb.from("books").insert({id:free(slug(title),cat.books),...v}).select("id").single())},
    b&&(async sb=>{need(await sb.from("books").delete().eq("id",id));return"#kutubxona"}))}
function partForm(bid,id){const p=id?part(id):null,b=book(p?p.book_id:bid),sib=partsOf(b.id),last=sib[sib.length-1],sort=p?p.sort:last?last.sort+1:1;
  dialog(p?"Qismni tahrirlash":esc(b.title)+": yangi qism",txt("p1","Qism nomi",p?p.title:"","Qisqa yozing: 1, 2, B1. Kitob bitta bo‘lsa, kitob nomini yozing.")+txt("p2","Guruhi",p?p.grp:last?last.grp:"","Faqat kerak bo‘lsa, masalan: Academic.",40)+checks(["lv","Darajalar"],ALLLV,p?p.levels:last?last.levels:b.levels)+checks(["sc","Har unitda bo‘ladigan bo‘limlar"],Object.keys(KIND),p?p.sections:last?last.sections:[],k=>KIND[k])+txt("p3","Izoh",p?p.note:"","O‘quvchi qism tepasida ko‘radi.",300)+numIn("p4","Tartib raqami",sort),
    async(sb,f,fail)=>{const title=$("p1").value.trim();if(!title){fail("Qism nomini yozing.",$("p1"));return false}const v={title,grp:$("p2").value.trim(),levels:val(f,"lv"),sections:val(f,"sc"),note:$("p3").value.trim(),sort:+$("p4").value||sort};
      if(p)need(await sb.from("parts").update(v).eq("id",id).select("id").single());else need(await sb.from("parts").insert({id:free(slug(b.id+"-"+(v.grp?v.grp+"-":"")+title),cat.parts),book_id:b.id,...v}).select("id").single())},
    p&&!isApp(p)&&(async sb=>{need(await sb.from("parts").delete().eq("id",id));return"#kutubxona"}))}
const area=(id,label,v,rows,hint="",ph="")=>`<label class="field" for="${id}"><span>${label}</span><textarea id="${id}" rows="${rows}" placeholder="${esc(ph)}">${esc(v)}</textarea>${hint?`<small>${hint}</small>`:""}</label>`;
function unitsForm(pid){dialog("Unitlar qo‘shish",area("u1","Har qatorga bitta nom","",8,"Kitob mundarijasidan nusxalab qo‘ysangiz ham bo‘ladi.","Unit 1\nUnit 2"),
  async(sb,f,fail)=>{const names=$("u1").value.split("\n").map(x=>x.trim().slice(0,160)).filter(Boolean);if(!names.length){fail("Kamida bitta nom yozing.",$("u1"));return false}if(names.length>200){fail("Bir martada 200 tagacha qo‘shing.");return false}
    const us=unitsOf(pid);let n=Math.max(0,...us.map(u=>+(u.id.match(/-(\d+)$/)||[0,0])[1])),s=Math.max(0,...us.map(u=>u.sort));need(await sb.from("units").insert(names.map(title=>({id:pid+"-"+ ++n,part_id:pid,title,sort:++s}))).select("id"))})}
function unitForm(id){const u=unitOf(id);dialog("Unitni tahrirlash",txt("u1","Nomi",u.title,"",160)+numIn("u2","Tartib raqami",u.sort),
  async(sb,f,fail)=>{const title=$("u1").value.trim();if(!title){fail("Nomini yozing.",$("u1"));return false}need(await sb.from("units").update({title,sort:+$("u2").value||u.sort}).eq("id",id).select("id").single())},
  async sb=>{need(await sb.from("units").delete().eq("id",id));return"#qism-"+u.part_id})}

/* ---------- admin: dars muharriri ---------- */
let E=null;/* {id,unit_id,kind,title,body,audio,image,published,questions} */
const blank=(o={})=>({note:false,prompt:"",options:[],answers:[],...o});
async function editor(){
  const m=location.hash.match(/^#tahrir-([a-z0-9-]+)\/([a-z0-9-]+)$/),hash=location.hash,u=m&&unitOf(m[1]);
  if(!isAdmin()||!u){history.replaceState(null,"",ACC.me()?"#kutubxona":"#kirish");return route()}
  const key=m[1]+"/"+m[2],isNew=m[2]==="yangi",p=part(u.part_id),back="#dars-"+u.id+(isNew?"":"/"+m[2]);
  app.innerHTML=top(isNew?"Yangi dars":"Darsni tahrirlash",full(p)+" · "+u.title,[back,"Bekor qilish"],hueOf(p))+'<main class="in"><div class="skel"><i></i><i></i></div></main>';
  const saved=(read(EDIT)||{})[key];
  try{if(saved)E=saved;else if(isNew)E={id:null,unit_id:u.id,kind:(p.sections||[])[0]||"lesson",title:(p.sections||[]).length?KIND[p.sections[0]]:"",body:"",audio:null,image:null,published:true,access:"group",questions:[]};
    else{const sb=await ACC.lib(),[l,ex,keys]=await Promise.all([sb.from("lessons").select("*").eq("id",m[2]).single().then(need),sb.from("exercises").select("*").eq("lesson_id",m[2]).order("sort").then(need),sb.from("answer_keys").select("exercise_id,answers,exercises!inner(lesson_id)").eq("exercises.lesson_id",m[2]).then(need)]);
      const k=Object.fromEntries(keys.map(x=>[x.exercise_id,x.answers]));E={id:l.id,unit_id:u.id,kind:l.kind,title:l.title,body:l.body,audio:l.audio,image:l.image,published:l.published,access:l.access||"group",questions:ex.map(x=>blank({note:x.note,prompt:x.prompt,options:x.options,answers:k[x.id]||[]}))}}
  }catch(e){if(location.hash===hash)app.querySelector("main").innerHTML=box(`<p>${say(e)}</p><button class="btn signal" data-l="again">Qayta urinish</button>`);return}
  if(location.hash!==hash)return;E.key=key;E.was={audio:E.was?E.was.audio:E.audio,image:E.was?E.was.image:E.image};drawEditor(!!saved)}
const keepE=()=>{const d=read(EDIT)||{};d[E.key]=E;write(EDIT,d)},dropE=()=>{const d=read(EDIT)||{};delete d[E.key];write(EDIT,Object.keys(d).length?d:null)};
const fileRow=(k,label,accept,hint)=>`<div class="field"><span>${label}</span><div class="file">${E[k]?`<span class="fok">✓ ${esc(E[k].split("/").pop().replace(/^[0-9a-z]+-/,""))}</span><button class="btn" type="button" data-l="unfile" data-k="${k}">Olib tashlash</button>`:`<label class="btn">Fayl tanlash<input type="file" accept="${accept}" data-file="${k}" hidden></label><small>${hint}</small>`}</div></div>`;
function drawEditor(restored){
  const main=app.querySelector("main");main.innerHTML=`<form class="card ed" id="fe" novalidate>${restored?'<p class="hint">Saqlanmagan o‘zgarishlaringiz tiklandi. <button class="link" type="button" data-l="drop">Ularni o‘chirish</button></p>':""}
    <fieldset class="field"><legend>Dars turi</legend><div class="chk">${Object.entries(KIND).map(([k,n])=>`<label><input type="radio" name="kind" value="${k}" ${E.kind===k?"checked":""}><span>${n}</span></label>`).join("")}</div></fieldset>
    ${ACC.field("e1","Sarlavha",`type="text" maxlength="160" value="${esc(E.title)}"`)}
    ${area("e2",E.kind==="words"?"So‘zlar":"Matn",E.body,E.kind==="words"?10:12,E.kind==="words"?"Har qatorda bitta so‘z: <b>apple = olma</b>":"Bo‘sh qator yangi xatboshi ochadi. Sarlavha uchun qator boshiga <b># </b>, ro‘yxat uchun <b>- </b> qo‘ying. Qalin so‘z: <b>**so‘z**</b>.",E.kind==="words"?"apple = olma\nbook = kitob":"")}
    ${fileRow("audio","Audio","audio/*,.mp3,.m4a","MP3 yoki M4A, 50 MB gacha.")}${fileRow("image","Rasm","image/jpeg,image/png,image/webp,image/gif","JPG yoki PNG. Faqat kerak bo‘lsa.")}
    <h2>Savollar <small id="qc"></small></h2><div id="eq" class="eq"></div>
    <div class="row-btns left"><button class="btn" type="button" data-l="addq" data-v="opts">${svg("plus")}Variantli savol</button><button class="btn" type="button" data-l="addq" data-v="text">${svg("plus")}Yozma savol</button><button class="btn" type="button" data-l="addq" data-v="note">${svg("plus")}Ko‘rsatma</button></div>
    <details class="xfold"><summary>Ko‘p savolni birdan qo‘shish</summary><div class="bulk">${area("e3","Har qatorga bitta savol","",7,"Yozma: <b>savol | javob</b>. Bir nechta to‘g‘ri javob: <b>savol | javob / javob2</b>.<br>Variantli: <b>savol | *to‘g‘ri | xato | xato</b>. Ko‘rsatma: qator boshiga <b># </b>.<br>Javob TRUE, FALSE, NOT GIVEN, YES yoki NO bo‘lsa, variantlari o‘zi chiqadi.","# Savollar 1–3\nShe ___ to school. | goes\n2 + 2 = ? | 3 | *4 | 5\nParis is in Italy. | FALSE")}<button class="btn" type="button" data-l="bulk">Ro‘yxatga qo‘shish</button></div></details>
    <fieldset class="field"><legend>Kimga ochiq</legend><div class="chk">${[["group","Guruh a’zolari"],["free","Hammaga tekin"],["premium","Premium"]].map(([k,n])=>`<label><input type="radio" name="access" value="${k}" ${(E.access||"group")===k?"checked":""}><span>${n}</span></label>`).join("")}</div><small>Tekin va premium darslar savolma-savol o‘yin bo‘lib ochiladi.</small></fieldset>
    <label class="sw"><input type="checkbox" id="e4" ${E.published?"checked":""}><span>Saytda ko‘rinsin<small>O‘chirilsa, qoralama bo‘lib qoladi va uni faqat admin ko‘radi.</small></span></label>
    <p class="ferr" role="alert" hidden></p><button class="btn signal wide" type="submit">Saqlash</button>${E.id?'<button class="btn danger" type="button" data-l="dellesson">Darsni o‘chirish</button>':""}</form>`;
  drawQ();const f=$("fe");
  f.oninput=e=>{if(!E)return;const t=e.target,q=t.closest("[data-n]");if(q){const x=E.questions[+q.dataset.n];if(t.dataset.f==="prompt")x.prompt=t.value;else if(t.dataset.f==="ans")x.answers=t.value.split("/").map(s=>s.trim()).filter(Boolean);else if(t.dataset.f==="opt"){const i=+t.dataset.i,was=x.options[i];if(x.answers[0]===was&&x.right===i)x.answers=[t.value];x.options[i]=t.value}}
    else if(t.name==="kind"){const old=E.kind;E.kind=t.value;if(!E.title||E.title===KIND[old])E.title=KIND[E.kind];drawEditor()}else if(t.name==="access")E.access=t.value;else if(t.id==="e1")E.title=t.value;else if(t.id==="e2")E.body=t.value;else if(t.id==="e4")E.published=t.checked;else return;keepE()};
  f.onchange=e=>{if(!E)return;const t=e.target;if(t.dataset.f==="right"){const q=E.questions[+t.closest("[data-n]").dataset.n];q.right=+t.dataset.i;q.answers=[q.options[q.right]];keepE()}else if(t.dataset.file)upload(t)};
  f.onsubmit=e=>{e.preventDefault();saveLesson()}}
function drawQ(){let n=0;E.questions.forEach(q=>{if(q.options.length&&q.right===undefined)q.right=q.options.indexOf(q.answers[0])});
  $("eq").innerHTML=E.questions.map((q,i)=>`<div class="eqc" data-n="${i}"><div class="eqh"><b>${q.note?"Ko‘rsatma":++n+"-savol"}</b><span><button class="btn icon" type="button" data-l="upq" aria-label="Yuqoriga" ${i?"":"disabled"}>↑</button><button class="btn icon" type="button" data-l="delq" aria-label="O‘chirish">✕</button></span></div>
    <textarea data-f="prompt" rows="2" aria-label="${q.note?"Ko‘rsatma matni":"Savol matni"}" placeholder="${q.note?"Masalan: Questions 1–5. Choose the correct letter.":"Savol matni. Bo‘sh joy uchun ___ yozing"}">${esc(q.prompt)}</textarea>
    ${q.note?"":q.options.length?`<div class="eqo">${q.options.map((o,k)=>`<div><input type="radio" name="r${i}" data-f="right" data-i="${k}" ${q.right===k?"checked":""} aria-label="${k+1}-variant to‘g‘ri"><input type="text" data-f="opt" data-i="${k}" value="${esc(o)}" placeholder="${k+1}-variant" aria-label="${k+1}-variant"></div>`).join("")}</div><button class="link" type="button" data-l="addo">+ variant</button><small class="hint">To‘g‘ri variantning doirasini belgilang.</small>`:`<input type="text" data-f="ans" value="${esc(q.answers.join(" / "))}" placeholder="To‘g‘ri javob. Bir nechta bo‘lsa: javob / javob2" aria-label="To‘g‘ri javob">`}</div>`).join("");
  $("qc").textContent=n?`${n} ta`:""}
const AUTO=[["TRUE","FALSE","NOT GIVEN"],["YES","NO","NOT GIVEN"]];
function parseBulk(t){const out=[],bad=[];t.split("\n").forEach((line,i)=>{const s=line.trim();if(!s)return;if(/^#+ /.test(s))return out.push(blank({note:true,prompt:s.replace(/^#+ /,"")}));
  const a=s.split("|").map(x=>x.trim()),q=a.shift(),b=a.filter(Boolean);if(!q||!b.length)return bad.push(i+1);
  if(b.length>1){const right=b.findIndex(x=>x[0]==="*"),o=b.map(x=>x.replace(/^\*\s*/,""));if(right<0||b.filter(x=>x[0]==="*").length>1||o.length>12)return bad.push(i+1);return out.push(blank({prompt:q,options:o,right,answers:[o[right]]}))}
  const x=b[0].replace(/^\*\s*/,""),auto=AUTO.find(l=>l.includes(x.toUpperCase()));
  if(auto)out.push(blank({prompt:q,options:x.toUpperCase()==="NOT GIVEN"?(out.slice().reverse().find(y=>y.options.length===3&&y.options[2]==="NOT GIVEN")||{options:auto}).options.slice():auto.slice(),answers:[x.toUpperCase()],right:undefined}));
  else out.push(blank({prompt:q,answers:x.split("/").map(y=>y.trim()).filter(Boolean)}))});return{out,bad}}
async function upload(inp){const file=inp.files[0],k=inp.dataset.file;if(!file)return;if(file.size>50*1024*1024)return toast("Fayl 50 MB dan katta. Kichraytirib, qayta urinib ko‘ring");
  const lab=inp.closest("label"),me=E;lab.classList.add("busy");lab.firstChild.textContent="Yuklanmoqda…";inp.disabled=true;
  try{const sb=await ACC.lib(),ext=(file.name.match(/\.([a-z0-9]{2,5})$/i)||[0,"bin"])[1].toLowerCase(),name=slug(file.name.replace(/\.[^.]+$/,"")).slice(0,40),path=`${E.unit_id}/${Date.now().toString(36)}-${name}.${ext}`;
    need(await sb.storage.from("materials").upload(path,file,{contentType:file.type||(k==="audio"?"audio/mpeg":"image/jpeg")}));me[k]=path;if(E===me&&$("fe")){keepE();drawEditor()}toast("Fayl yuklandi")}
  catch(e){toast(/mime|type/i.test(e.message||"")?"Bu turdagi fayl mos emas":say(e));if(E===me&&$("fe"))drawEditor()}}
async function saveLesson(){
  const f=$("fe"),er=f.querySelector(".ferr"),b=f.querySelector("[type=submit]"),fail=(t,el)=>{er.textContent=t;er.hidden=false;(el||er).scrollIntoView({block:"center"});if(el)el.focus()};er.hidden=true;
  if(f.querySelector(".busy"))return fail("Fayl yuklanyapti. Tugashini kuting.");
  if(!E.title.trim())return fail("Sarlavhani yozing.",$("e1"));
  if(!E.body.trim()&&!E.audio&&!E.image&&!E.questions.length)return fail("Dars bo‘sh. Matn, audio, rasm yoki savol qo‘shing.");
  if(E.kind==="words"&&!wordsOf(E.body).length)return fail("So‘zlarni “apple = olma” ko‘rinishida yozing.",$("e2"));
  const qs=[];for(let i=0;i<E.questions.length;i++){const q=E.questions[i],el=()=>$("eq").children[i].querySelector("textarea");if(!q.prompt.trim())return fail(`${i+1}-qatordagi matn bo‘sh. To‘ldiring yoki o‘chiring.`,el());
    if(q.note){qs.push({note:true,prompt:q.prompt});continue}
    if(q.options.length){const right=(q.options[q.right]||"").trim(),o=q.options.map(x=>x.trim()).filter(Boolean);if(o.length<2)return fail("Kamida 2 ta variant yozing.",el());if(new Set(o).size!==o.length)return fail("Bir xil variantlar bor.",el());if(!right)return fail("To‘g‘ri variantni belgilang.",el());qs.push({prompt:q.prompt,options:o,answers:[right]})}
    else{if(!q.answers.length)return fail("To‘g‘ri javobni yozing.",el());qs.push({prompt:q.prompt,answers:q.answers})}}
  if(qs.length>200)return fail("Bitta darsda 200 tagacha savol bo‘ladi.");
  b.disabled=true;b.textContent="Saqlanmoqda…";
  try{const sb=await ACC.lib(),id=need(await sb.rpc("save_lesson",{p:{id:E.id,unit_id:E.unit_id,kind:E.kind,title:E.title,body:E.body,audio:E.audio,image:E.image,published:E.published,access:E.access||"group",questions:qs}}));
    const old=[E.was.audio!==E.audio&&E.was.audio,E.was.image!==E.image&&E.was.image].filter(Boolean);if(old.length)sb.storage.from("materials").remove(old);
    dropE();const u=E.unit_id;E=null;L=null;await load(true);toast("Dars saqlandi");go("#dars-"+u+"/"+id)}
  catch(e){fail(e.message==="bad_question"?"Savollardan birida to‘g‘ri javob yo‘q.":say(e));b.disabled=false;b.textContent="Saqlash"}}
async function deleteLesson(b){if(!twice(b,"Dars va savollari o‘chirilsinmi?"))return;b.disabled=true;
  try{const sb=await ACC.lib();need(await sb.from("lessons").delete().eq("id",E.id));const fs=[E.was.audio,E.was.image,E.audio,E.image].filter((x,i,a)=>x&&a.indexOf(x)===i);if(fs.length)sb.storage.from("materials").remove(fs);
    dropE();const u=E.unit_id;E=null;L=null;await load(true);toast("Dars o‘chirildi");go("#dars-"+u)}catch(e){toast(say(e));b.disabled=false}}

/* ---------- bosishlar ---------- */
document.getElementById("app").addEventListener("click",async e=>{
  const b=e.target.closest("[data-l]");if(!b||b.disabled)return;const a=b.dataset.l,v=b.dataset.v,qn=b.closest("[data-n]"),n=qn?+qn.dataset.n:0;if(COURSE_UI.act(a,b))return;
  if(a==="level"){level=v;app.querySelectorAll('[data-l="level"]').forEach(x=>x.setAttribute("aria-pressed",x===b));shelf()}
  else if(a==="grp"){grp[b.dataset.b]=v;shelf();app.querySelectorAll(".book").forEach(x=>x.classList.add("still"))}
  else if(a==="book")bookForm(b.dataset.id);else if(a==="part")partForm(b.dataset.b,b.dataset.id);else if(a==="units")unitsForm(b.dataset.p);else if(a==="unit")unitForm(b.dataset.id);
  else if(a==="new")go("#tahrir-"+b.dataset.u+"/yangi")
  else if(a==="edit")go("#tahrir-"+L.unit+"/"+L.les.id);
  else if(a==="again")navigate();
  else if(a==="side")side(v);
  else if(a==="opt"){const q=L.qs.find(x=>x.id===b.dataset.q);L.val[q.id]=L.val[q.id]===q.options[+b.dataset.i]?"":q.options[+b.dataset.i];b.parentNode.querySelectorAll("button").forEach((x,i)=>x.setAttribute("aria-pressed",L.val[q.id]===q.options[i]));FX.sfx.tap();count()}
  else if(a==="check")check(b);
  else if(a==="retry"){const ok=L.res.ok;L.qs.forEach(q=>{if(!ok[q.id])L.val[q.id]=""});L.res=null;L.keys=null;L.tab="quiz";paint();const q=L.qs.find(q=>!L.val[q.id]);if(q)$("q-"+q.id).scrollIntoView({block:"center"})}
  else if(a==="reveal"){if(!twice(b,b.dataset.ask))return;b.disabled=true;try{const sb=await ACC.lib();L.keys=need(await sb.rpc("reveal_lesson",{target:L.les.id}));paint();$("lres").scrollIntoView({block:"center"})}catch(x){toast(say(x));b.disabled=false}}
  else if(a==="flip"){b.classList.toggle("back");FX.sfx.tap()}
  else if(a==="wprev"||a==="wnext"){const d=a==="wnext"?1:-1;L.wi+=d;$("wc").innerHTML=wordCard(d>0?"fromright":"fromleft")}
  else if(a==="play"){if(!A)return;A.paused?A.play().catch(()=>toast("Audio hali yuklanmadi. Birozdan keyin bosing")):A.pause()}
  else if(a==="seek"){if(A&&A.duration)A.currentTime=Math.min(A.duration,Math.max(0,A.currentTime+ +v))}
  else if(a==="rate"){if(A)A.playbackRate={1:1.25,1.25:.75,.75:1}[A.playbackRate]||1}
  else if(a==="addq"){E.questions.push(blank(v==="note"?{note:true}:v==="opts"?{options:["","",""],right:-1}:{}));keepE();drawQ();$("eq").lastElementChild.querySelector("textarea").focus()}
  else if(a==="delq"){E.questions.splice(n,1);keepE();drawQ()}
  else if(a==="upq"){E.questions.splice(n-1,0,E.questions.splice(n,1)[0]);keepE();drawQ()}
  else if(a==="addo"){const q=E.questions[n];if(q.options.length<12){q.options.push("");keepE();drawQ()}}
  else if(a==="bulk"){const {out,bad}=parseBulk($("e3").value);E.questions.push(...out);keepE();drawQ();$("e3").value=$("e3").value.split("\n").filter((x,i)=>bad.includes(i+1)).join("\n");toast(bad.length?`${out.length} ta qo‘shildi. ${bad.length} ta qator tushunarsiz, o‘sha yerda qoldi`:`${out.length} ta qator qo‘shildi`)}
  else if(a==="unfile"){E[b.dataset.k]=null;keepE();drawEditor()}
  else if(a==="drop"){dropE();E=null;navigate()}
  else if(a==="dellesson")deleteLesson(b)});

const PG={library,part:partPage,lesson:lessonPage,edit:editor};
return{coverOf,opened(id){const l=L&&L.list.find(x=>x.id===id);if(l)l.open=true;navigate()},page:h=>h==="#kutubxona"||h.startsWith("#kutubxona/")?"library":h.startsWith("#qism-")?"part":h.startsWith("#dars-")?"lesson":h.startsWith("#tahrir-")?"edit":null,render:p=>PG[p](),owns:p=>p in PG,
  nav,leave(){stopAudio();const d=$("ldlg");if(d&&d.open)d.close()},forget(){L=null;results={};COURSE_UI.reset();resFor=""},top,box,row,svg,dot,load,play,units:()=>cat.units,name:nameU,brief:shortU,nameAt:h=>{const u=unitOf(h.slice(6).split("/")[0]);return u?nameU(u):""},covers,parts,unitsFor,partOf,linkName,parseBulk,fmt,wordsOf}})();
