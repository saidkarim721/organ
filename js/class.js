/* Vazifalar: guruh, uy vazifasi, topshirish, baho va izohlar.
   Kim nimani ko‘rishi va yozishini baza hal qiladi (supabase/3-vazifalar.sql), bu yerda faqat ko‘rinish. */
const CLS=(()=>{
const {need,say,twice,form,field,bind}=ACC,{top,box,row,svg}=LIB;
const DRAFT="organ-work-drafts-v1",SEEN="organ-seen-v1",INVITE="organ-invite",MAX=5,HUE=214;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const me=()=>ACC.me(),staff=()=>!!me()&&me().role!=="student";

/* ---------- baza bilan ishlash ---------- */
const q=async(t,cols,f=x=>x)=>{const sb=await ACC.lib();return need(await f(sb.from(t).select(cols)))};
const call=async(name,args)=>{const sb=await ACC.lib();return need(await sb.rpc(name,args))};
/* uzun ro‘yxat bo‘laklab so‘raladi, aks holda manzil juda uzayib ketadi */
async function many(t,cols,col,ids){const l=[...new Set(ids)].filter(Boolean),jobs=[];for(let i=0;i<l.length;i+=80)jobs.push(q(t,cols,x=>x.in(col,l.slice(i,i+80))));return(await Promise.all(jobs)).flat()}
let NM={};
const names=async ids=>{(await many("profiles","id,nick,name","id",ids.filter(i=>!NM[i]))).forEach(p=>NM[p.id]=p)};
const nm=i=>NM[i]?NM[i].name:"Sobiq o‘quvchi";

/* ---------- vaqt ---------- */
const MON="yan fev mar apr may iyn iyl avg sen okt noy dek".split(" "),p2=n=>String(n).padStart(2,"0");
const dayNo=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
function when(t){const d=new Date(t),n=new Date(),k=dayNo(d)-dayNo(n);
  return(k===0?"bugun":k===1?"ertaga":k===-1?"kecha":`${d.getDate()}-${MON[d.getMonth()]}`+(d.getFullYear()!==n.getFullYear()?" "+d.getFullYear():""))+` ${p2(d.getHours())}:${p2(d.getMinutes())}`}
function left(t){const h=(new Date(t)-Date.now())/36e5;return h<0?"muddati o‘tgan":h<1?"1 soatdan kam qoldi":h<24?`${Math.floor(h)} soat qoldi`:`${Math.floor(h/24)} kun qoldi`}
const localValue=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;

/* ---------- sahifa qolipi ---------- */
const chip=(t,c="")=>`<span class="st ${c}">${t}</span>`;
const sec=(title,html,n)=>`<section class="csec"><h2 class="h">${title}${n?` <small>${n}</small>`:""}</h2>${html}</section>`;
const rows=l=>`<div class="rows">${l.join("")}</div>`;
const area=(id,label,v,n,hint="",ph="",max=5000)=>`<label class="field" for="${id}"><span>${label}</span><textarea id="${id}" rows="${n}" maxlength="${max}" placeholder="${esc(ph)}">${esc(v)}</textarea>${hint?`<small>${hint}</small>`:""}</label>`;
const guest=()=>box(`<span class="big">${svg("lock")}</span><h2>Avval kiring</h2><p>Vazifalarni ko‘rish va topshirish uchun hisob kerak. Email so‘ralmaydi.</p><a class="btn signal" href="#kirish">Kirish</a><a class="btn" href="#royxat">Ro‘yxatdan o‘tish</a>`);
const HOME=["#vazifalar","Vazifalar"];
/* make() → {title,desc,back,html,bind}. quiet: sahifa joyida yangilanadi, yuklanish belgisi chiqmaydi */
async function view(title,desc,back,make,quiet){
  const hash=location.hash,put=(t,d,b,h)=>{app.innerHTML=top(t,d,b,HUE)+`<main class="in u cls" style="--h:${HUE}">${h}</main>`};
  if(!me())return put(title,desc,back,guest());
  if(!quiet)put(title,desc,back,'<div class="skel" aria-label="Yuklanmoqda"><i></i><i></i><i></i></div>');
  try{const r=await make();if(location.hash!==hash||!me())return;const y=scrollY;put(r.title||title,r.desc||desc,r.back||back,r.html);if(r.bind)r.bind();if(quiet)window.scrollTo(0,y)}
  catch(e){if(location.hash!==hash)return;if(quiet)toast(say(e));else put(title,desc,back,box(`<h2>Ochilmadi</h2><p>${say(e)}</p><button class="btn signal" data-c="again">Qayta urinish</button>`))}}
const lost=back=>({title:"Topilmadi",desc:"O‘chirilgan yoki sizga ochiq emas",html:box(`<p>Vazifalar ro‘yxatidan qidirib ko‘ring.</p><a class="btn signal" href="#vazifalar">Vazifalar</a>`),back});

/* ---------- vazifalar ro‘yxati ---------- */
let todo=0,counted=0,countedFor="";
const setTodo=n=>{todo=n;countedFor=me()?me().id:"";counted=Date.now();LIB.dot(n)};
async function gather(){
  const my=me().id,[mem,own]=await Promise.all([q("group_members","group_id",x=>x.eq("user_id",my)),staff()?q("groups","id,name,archived,created_at",x=>x.eq("teacher_id",my).order("created_at",{ascending:false})):[]]),gids=mem.map(m=>m.group_id);
  const [joined,asg,subs,grades,wait,crowd,talk]=await Promise.all([many("groups","id,name,teacher_id,archived","id",gids),
    gids.length?q("assignments","id,group_id,title,due_at",x=>x.in("group_id",gids).order("due_at",{ascending:false}).limit(500)):[],
    q("submissions","id,assignment_id,status,late,sent_at",x=>x.eq("user_id",my).order("sent_at",{ascending:false}).limit(1000)),
    q("grades","submission_id,score,graded_at",x=>x.order("graded_at",{ascending:false}).limit(1000)),
    own.length?q("submissions","id,assignment_id,user_id,sent_at,late",x=>x.eq("status","sent").neq("user_id",my).order("sent_at").limit(500)):[],
    many("group_members","group_id,user_id","group_id",own.map(g=>g.id)),
    q("comments","submission_id,author_id,created_at",x=>x.neq("author_id",my).order("created_at",{ascending:false}).limit(100))]);
  const live=new Set(joined.filter(g=>!g.archived).map(g=>g.id)),subOf=Object.fromEntries(subs.map(s=>[s.assignment_id,s])),score=Object.fromEntries(grades.map(g=>[g.submission_id,g.score]));
  const open=asg.filter(a=>live.has(a.group_id)&&(!subOf[a.id]||subOf[a.id].status==="returned")).sort((a,b)=>a.due_at<b.due_at?-1:1);
  /* boshqa odam yozgan, shu qurilmada hali ochilmagan izohlar */
  const seen=read(SEEN),from=new Date(Date.now()-14*864e5).toISOString(),news=[];talk.forEach(c=>{if(Date.parse(c.created_at)>Date.parse(seen[c.submission_id]||from)&&!news.some(n=>n.submission_id===c.submission_id))news.push(c)});
  return{own,joined,asg,subs,subOf,score,open,wait,crowd,news}}
function tasks(quiet){return view("Vazifalar",staff()?"Guruhlar va topshirilgan ishlar":"Ustozingiz bergan uy vazifalari",["#home","Bosh sahifa"],async()=>{
  const d=await gather();setTodo(d.open.length+d.wait.length);
  const mineSub=Object.fromEntries(d.subs.map(s=>[s.id,s]));
  const other=await many("submissions","id,assignment_id,user_id","id",d.news.map(n=>n.submission_id).filter(i=>!mineSub[i]));
  const info=await many("assignments","id,title,group_id","id",[...d.wait.map(w=>w.assignment_id),...other.map(o=>o.assignment_id)]);
  await names([...d.joined.map(g=>g.teacher_id),...d.wait.map(w=>w.user_id),...d.news.map(n=>n.author_id)]);
  const A=Object.fromEntries([...d.asg,...info].map(a=>[a.id,a])),G=Object.fromEntries([...d.own,...d.joined].map(g=>[g.id,g])),gname=a=>a&&G[a.group_id]?G[a.group_id].name:"";
  const news=d.news.map(n=>{const s=mineSub[n.submission_id]||other.find(o=>o.id===n.submission_id),a=s&&A[s.assignment_id];return a?row(mineSub[n.submission_id]?"#vazifa-"+a.id:"#ish-"+s.id,"💬",a.title,`${nm(n.author_id)} · ${when(n.created_at)}`,chip("Yangi","new"),44,0):""}).filter(Boolean);
  let html="",main=false;
  const S2=[];
  if(staff()){
    if(d.wait.length){main=true;html+=`<a class="btn signal center" href="#ish-${d.wait[0].id}">Tekshirishni boshlash (${d.wait.length})</a>`}
    if(!d.own.length){main=true;S2.push(`<div class="panel pop"><span class="big">👥</span><h2>Birinchi guruhingizni oching</h2><p>Guruh kodini o‘quvchilarga berasiz, ular o‘zi qo‘shiladi.</p>${form("fg",field("gn","Guruh nomi",'type="text" maxlength="60" required placeholder="Masalan: B1 kechki"'),"Guruh ochish")}</div>`)}
    if(news.length)S2.push(sec("Yangi izohlar",rows(news)));
    if(d.wait.length)S2.push(sec("Tekshirish kerak",rows(d.wait.slice(0,20).map((w,i)=>row("#ish-"+w.id,nm(w.user_id)[0].toUpperCase(),nm(w.user_id),`${A[w.assignment_id]?A[w.assignment_id].title:""} · ${when(w.sent_at)}`,w.late?chip("Kechikkan","bad"):"",HUE,i))),d.wait.length));
    const act=d.own.filter(g=>!g.archived),old=d.own.filter(g=>g.archived),gr=(g,i)=>{const n=d.crowd.filter(c=>c.group_id===g.id).length,w=d.wait.filter(x=>A[x.assignment_id]&&A[x.assignment_id].group_id===g.id).length;return row("#guruh-"+g.id,"👥",g.name,n?`${n} ta o‘quvchi`:"Hali o‘quvchi yo‘q",w?chip(`${w} ta ish`,"new"):"",262,i)};
    if(act.length)S2.push(sec("Guruhlarim",rows(act.map(gr))));
    if(d.own.length)S2.push(`<details class="xfold"><summary>Yangi guruh ochish</summary>${form("fg",field("gn","Guruh nomi",'type="text" maxlength="60" required'),"Guruh ochish")}</details>`);
    if(old.length)S2.push(`<details class="xfold"><summary>Arxivdagi guruhlar (${old.length})</summary><div class="xin">${rows(old.map(gr))}</div></details>`)}
  else if(news.length)S2.push(sec("Yangi izohlar",rows(news)));
  if(!staff()||d.joined.length){
    const next=d.open.find(a=>new Date(a.due_at)>Date.now())||d.open[0];
    if(next&&!main){main=true;html+=`<a class="btn signal center" href="#vazifa-${next.id}">Bajarish: ${esc(next.title)}</a>`}
    if(d.open.length)S2.push(sec("Bajarish kerak",rows(d.open.map((a,i)=>{const back=d.subOf[a.id],late=new Date(a.due_at)<Date.now();return row("#vazifa-"+a.id,back?"↩":"✎",a.title,`${gname(a)} · ${when(a.due_at)}`,back?chip("Qayta ishlash","warn"):chip(left(a.due_at),late?"bad":(new Date(a.due_at)-Date.now()<864e5?"warn":"")),late?12:HUE,i)})),d.open.length));
    const sent=d.asg.filter(a=>d.subOf[a.id]&&d.subOf[a.id].status==="sent"),done=d.asg.filter(a=>d.subOf[a.id]&&d.subOf[a.id].status==="graded");
    if(sent.length)S2.push(sec("Ustoz tekshiryapti",rows(sent.map((a,i)=>row("#vazifa-"+a.id,"⏳",a.title,`${gname(a)} · ${when(d.subOf[a.id].sent_at)} yuborilgan`,"",44,i)))));
    if(done.length)S2.push(sec("Baholangan",rows(done.slice(0,40).map((a,i)=>row("#vazifa-"+a.id,"✓",a.title,gname(a),`<b class="mscore">${d.score[d.subOf[a.id].id]??""}</b>`,150,i)))));
    if(d.joined.length&&!d.open.length&&!staff())S2.unshift(box(`<span class="big">🎉</span><h2>Hammasi topshirilgan</h2><p>Yangi vazifa berilsa, shu yerda chiqadi.</p>`));
    if(d.joined.length)S2.push(sec("Qo‘shilgan guruhlarim",rows(d.joined.map((g,i)=>row("#guruh-"+g.id,"👥",g.name,`Ustoz: ${NM[g.teacher_id]?nm(g.teacher_id):""}`,g.archived?chip("Yopilgan"):"",262,i)))))}
  const jf=form("fj",field("jc","Guruh kodi",'type="text" class="codein" maxlength="12" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" required placeholder="ABCD-EFGH"',"8 ta belgi. Kodni ustozingiz beradi."),"Qo‘shilish");
  S2.push(!staff()&&!d.joined.length?`<div class="panel pop"><span class="big">🔑</span><h2>Guruhga qo‘shiling</h2><p>Ustozingiz bergan kodni yozing. Vazifalar va darslar shundan keyin ochiladi.</p>${jf}</div>`:`<details class="xfold"><summary>${staff()?"Boshqa ustoz guruhiga qo‘shilish":"Yana guruhga qo‘shilish"}</summary>${jf}</details>`);
  return{html:html+S2.join(""),bind(){
    bind("fg",async fail=>{const v=$("gn").value.trim();if(v.length<2)return fail("Guruh nomini yozing.",$("gn"));const id=await call("create_group",{title:v});FX.confetti();toast("Guruh ochildi");go("#guruh-"+id)});
    bind("fj",async fail=>join($("jc").value,fail,$("jc")))}}},quiet)}
async function join(code,fail,el){
  if(code.replace(/[^a-z0-9]/gi,"").length!==8)return fail("Kod 8 ta belgidan iborat.",el);
  const id=await call("join_group",{given:code});if(!id)return fail("Bunday kod topilmadi. Ustozingizdan qayta so‘rang.",el);
  LIB.forget();FX.confetti();FX.sfx.win();toast("Guruhga qo‘shildingiz");go("#guruh-"+id)}

/* ---------- taklif havolasi ---------- */
const store=(v)=>{try{v?sessionStorage.setItem(INVITE,v):sessionStorage.removeItem(INVITE)}catch(e){}};
const next=()=>{try{const c=sessionStorage.getItem(INVITE);return c?"#taklif-"+c:"#home"}catch(e){return"#home"}};
function invite(){
  const code=location.hash.slice(8).toUpperCase(),head=top("Guruhga taklif","Ustozingiz sizni guruhga chaqirdi",["#home","Bosh sahifa"],HUE);
  if(!me()){store(code);app.innerHTML=head+`<main class="in u cls" style="--h:${HUE}">${box(`<span class="big">👋</span><h2>Avval hisob oching</h2><p>Login va parol yetadi. Keyin shu guruhga qo‘shilasiz.</p><a class="btn signal" href="#royxat">Ro‘yxatdan o‘tish</a><a class="btn" href="#kirish">Hisobim bor</a>`)}</main>`;return}
  store(null);app.innerHTML=head+`<main class="in u cls" style="--h:${HUE}"><div class="panel pop"><span class="big">🔑</span><b class="gcode">${code.slice(0,4)}-${code.slice(4)}</b>${form("fj",'<p class="hint">Qo‘shilsangiz, ustoz ismingiz va topshirgan ishlaringizni ko‘radi.</p>',"Guruhga qo‘shilish")}</div></main>`;
  bind("fj",async fail=>join(code,fail))}

/* ---------- guruh ---------- */
const hid=()=>location.hash.match(/-([0-9a-f-]{36})/)[1];
function group(quiet){return view("Guruh","",HOME,async()=>{
  const id=hid(),my=me().id,g=(await q("groups","id,name,teacher_id,archived",x=>x.eq("id",id)))[0];if(!g)return lost(HOME);
  const asg=await q("assignments","id,title,due_at",x=>x.eq("group_id",id).order("due_at",{ascending:false}).limit(300));
  if(g.teacher_id!==my){
    const [mem,subs]=await Promise.all([q("group_members","user_id",x=>x.eq("group_id",id).eq("user_id",my)),q("submissions","id,assignment_id,status",x=>x.eq("user_id",my)),names([g.teacher_id])]),by=Object.fromEntries(subs.map(s=>[s.assignment_id,s.status]));
    if(!mem.length)return lost(HOME);
    return{title:g.name,desc:NM[g.teacher_id]?"Ustoz: "+nm(g.teacher_id):"",html:(g.archived?'<p class="card">Bu guruh yopilgan.</p>':"")+
      (asg.length?sec("Vazifalar",rows(asg.map((a,i)=>row("#vazifa-"+a.id,{sent:"⏳",graded:"✓",returned:"↩"}[by[a.id]]||"✎",a.title,when(a.due_at),by[a.id]==="graded"?chip("Baholangan","good"):by[a.id]==="sent"?chip("Topshirilgan"):by[a.id]?chip("Qayta ishlash","warn"):chip(left(a.due_at)),HUE,i)))):box(`<span class="big">🌱</span><h2>Hali vazifa yo‘q</h2><p>Ustoz vazifa bersa, shu yerda chiqadi. Darslar esa kutubxonada ochiq.</p><a class="btn signal" href="#kutubxona">Kutubxona</a>`))+
      (g.archived?"":`<a class="btn center" href="#reyting-${id}">🏆 Guruh reytingi</a>`)+`<button class="btn danger center" data-c="leave" data-id="${id}" data-ask="Rostdan chiqasizmi?">Guruhdan chiqish</button>`}}
  const [code,mem]=await Promise.all([q("group_codes","code",x=>x.eq("group_id",id)),q("group_members","user_id,joined_at",x=>x.eq("group_id",id).order("joined_at"))]);
  const [subs]=await Promise.all([many("submissions","id,assignment_id,status","assignment_id",asg.map(a=>a.id)),names(mem.map(m=>m.user_id))]),c=code[0]?code[0].code:"";
  return{title:g.name,desc:`${mem.length} ta o‘quvchi`+(g.archived?" · arxivda":""),html:
    (g.archived?'<p class="card">Guruh arxivda: o‘quvchilar vazifa topshira olmaydi. Pastdagi sozlamadan qaytarasiz.</p>':`<section class="card invite"><h2>Guruh kodi</h2><b class="gcode">${c.slice(0,4)}-${c.slice(4)}</b><p class="hint">O‘quvchi saytga kirib, “Vazifalar” bo‘limida shu kodni yozadi yoki havolani ochadi.</p><div class="row-btns"><button class="btn" data-c="share" data-code="${c}">Taklif havolasi</button><button class="btn" data-c="renew" data-id="${id}" data-ask="Eski kod ishlamay qoladi. Yangilansinmi?">Kodni yangilash</button></div></section>
    <a class="btn signal center" href="#yangi-vazifa-${id}">Vazifa berish</a>`)+
    sec("Vazifalar",asg.length?rows(asg.map((a,i)=>{const s=subs.filter(x=>x.assignment_id===a.id),w=s.filter(x=>x.status==="sent").length;return row("#vazifa-"+a.id,"✎",a.title,`${when(a.due_at)} gacha · ${s.length} / ${Math.max(mem.length,s.length)} topshirdi`,w?chip(`${w} ta yangi`,"new"):"",HUE,i)})):'<p class="hint">Hali vazifa bermagansiz.</p>',asg.length)+
    sec("O‘quvchilar",mem.length?`<div class="card people">${mem.map(m=>`<div class="arow2"><span><b>${esc(nm(m.user_id))}</b>${NM[m.user_id]?` <small>@${esc(NM[m.user_id].nick)}</small>`:""}</span><button class="btn small" data-c="kick" data-id="${id}" data-u="${m.user_id}" data-ask="Chiqarilsinmi?">Chiqarish</button></div>`).join("")}</div>`:'<p class="hint">Kodni yuboring: o‘quvchilar qo‘shilgach, shu yerda ko‘rinadi.</p>',mem.length)+
    `<a class="btn center" href="#reyting-${id}">🏆 Guruh reytingi</a><details class="xfold"><summary>Guruh sozlamalari</summary>${form("fe",field("gn","Guruh nomi",`type="text" maxlength="60" required value="${esc(g.name)}"`)+`<label class="sw"><input type="checkbox" id="ga" ${g.archived?"checked":""}><span>Arxivga olish<small>Kurs tugaganda. Ishlar va baholar saqlanib qoladi.</small></span></label>`,"Saqlash")}</details>`,
    bind(){bind("fe",async fail=>{const v=$("gn").value.trim();if(v.length<2)return fail("Guruh nomini yozing.",$("gn"));await call("edit_group",{gid:id,title:v,archive:$("ga").checked});toast("Saqlandi");group(true)})}}},quiet)}

/* ---------- vazifa berish ---------- */
function editTask(){const m=location.hash.match(/^#yangi-vazifa-([0-9a-f-]{36})(?:\/([0-9a-f-]{36}))?$/),gid=m[1],aid=m[2];
  return view(aid?"Vazifani tahrirlash":"Vazifa berish","",["#guruh-"+gid,"Guruh"],async()=>{
    const [gs,as]=await Promise.all([q("groups","id,name,teacher_id",x=>x.eq("id",gid)),aid?q("assignments","*",x=>x.eq("id",aid)):[],LIB.load()]),g=gs[0],a=as[0];
    if(!g||g.teacher_id!==me().id||aid&&!a)return lost(HOME);
    const due=a?new Date(a.due_at):(()=>{const d=new Date();d.setDate(d.getDate()+2);d.setHours(20,0,0,0);return d})(),parts=LIB.parts(),cur=a&&a.link?LIB.partOf(a.link):"";
    const keep=a&&a.link&&!parts.some(p=>p.id===cur);/* eski dars endi ro‘yxatda bo‘lmasa ham, havola yo‘qolmaydi */
    return{desc:g.name,html:form("fa",field("a1","Vazifa nomi",`type="text" maxlength="120" required value="${esc(a?a.title:"")}" placeholder="Masalan: Unit 3 mashqlari"`)+
      area("a2","Nima qilish kerak?",a?a.body:"",5,"Bo‘sh qoldirsangiz ham bo‘ladi.","Mashqni bajaring va javoblaringizni yozib yuboring.")+
      `<div class="field"><label for="a3">Darsni biriktirish</label><select id="a3"><option value="">Dars kerak emas</option>${keep?`<option value="${esc(a.link)}" data-keep="1" selected>Hozirgi dars</option>`:""}${parts.map(p=>`<option value="${p.id}" ${p.id===cur?"selected":""}>${esc(p.name)}</option>`).join("")}</select><select id="a4" aria-label="Bo‘lim" hidden></select><small>O‘quvchi bir bosishda shu darsga o‘tadi.</small></div>
      <div class="field"><label for="a5">Muddati</label><div class="chk">${[[1,"Ertaga"],[3,"3 kun"],[7,"1 hafta"]].map(([n,t])=>`<button class="btn small" type="button" data-c="due" data-n="${n}">${t}</button>`).join("")}</div><input type="datetime-local" id="a5" required value="${localValue(due)}"></div>`,a?"Saqlash":"Vazifani yuborish",
      a?`<button class="btn danger" type="button" data-c="deltask" data-id="${aid}" data-g="${gid}" data-ask="Vazifa o‘chirilsinmi?">O‘chirish</button>`:""),
    bind(){const s3=$("a3"),s4=$("a4"),fill=()=>{const o=s3.selectedOptions[0],us=!s3.value||o.dataset.keep?[]:LIB.unitsFor(s3.value);s4.hidden=!us.length;s4.innerHTML=us.map(u=>`<option value="${u.href}" ${a&&a.link===u.href?"selected":""}>${esc(u.title)}</option>`).join("")};
      s3.onchange=fill;fill();
      bind("fa",async fail=>{const t=$("a1").value.trim(),d=new Date($("a5").value);if(t.length<2)return fail("Vazifa nomini yozing.",$("a1"));if(isNaN(d))return fail("Muddatni tanlang.",$("a5"));if(!a&&d<=Date.now())return fail("Muddat kelajakda bo‘lsin.",$("a5"));
        const o=s3.selectedOptions[0],id=await call("save_assignment",{p:{id:aid||null,group_id:gid,title:t,body:$("a2").value.trim(),link:o.dataset.keep?s3.value:s3.value?s4.value:null,due_at:d.toISOString()}});
        toast(a?"Saqlandi":"Vazifa yuborildi");if(!a)FX.sfx.win();go(a?"#vazifa-"+id:"#guruh-"+gid)})}}})}

/* ---------- topshirilgan ish: matn, fayllar, izohlar ---------- */
const kindOf=m=>m.startsWith("image/")&&!/hei[cf]/.test(m)?"img":m.startsWith("audio/")?"audio":"doc";
const fileHtml=f=>{const k=kindOf(f.mime),p=esc(f.path),n=esc(f.name);return k==="img"?`<a class="wimg" data-path="${p}" target="_blank" rel="noopener"><img alt="${n}"></a>`:k==="audio"?`<div class="waud"><small>🎙 ${n}</small><audio controls preload="none" data-path="${p}"></audio></div>`:`<a class="wdoc" data-path="${p}" target="_blank" rel="noopener">📄 ${n}</a>`};
const filesHtml=l=>l.length?`<div class="wfiles">${l.map(fileHtml).join("")}</div>`:"";
/* fayllar yopiq: 1 soatlik havola bilan ochiladi */
async function hydrate(root=app){const els=[...root.querySelectorAll("[data-path]")].filter(e=>!e.dataset.on);if(!els.length)return;
  try{const sb=await ACC.lib(),r=need(await sb.storage.from("homework").createSignedUrls([...new Set(els.map(e=>e.dataset.path))],3600)),by=Object.fromEntries(r.map(x=>[x.path,x.signedUrl]));
    els.forEach(e=>{const u=by[e.dataset.path];if(!u){e.classList.add("nofile");return}e.dataset.on=1;if(e.tagName==="AUDIO")e.src=u;else{e.href=u;const i=e.querySelector("img");if(i)i.src=u}})}catch(e){toast("Fayllar ochilmadi. Sahifani yangilang")}}
const workHtml=(s,files)=>`<section class="card work"><h2>${s.user_id===me().id?"Sizning ishingiz":"Topshirilgan ish"}</h2><p class="hint">${when(s.sent_at)}${s.late?" · "+chip("Kechikkan","bad"):""}</p>${s.body.trim()?`<div class="wtext">${esc(s.body)}</div>`:""}${filesHtml(files)}</section>`;
const talkHtml=l=>l.map((c,i)=>`<div class="msg ${c.author_id===me().id?"mine":""}" style="--i:${Math.min(i,8)}"><small>${c.author_id===me().id?"Siz":esc(c.author_id?nm(c.author_id):"O‘chirilgan hisob")} · ${when(c.created_at)}</small><p>${esc(c.body)}</p></div>`).join("");
const talkBox=(l,main)=>`<section class="card talk"><h2>Izohlar</h2><div id="talk" class="msgs">${talkHtml(l)||'<p class="hint">Savolingiz bo‘lsa, shu yerga yozing.</p>'}</div><form id="fc" class="sayf" novalidate><textarea id="ct" rows="1" maxlength="2000" placeholder="Izoh yozing…" aria-label="Izoh"></textarea><button class="btn icon" type="submit" aria-label="Yuborish">➤</button></form><p class="hint">Ish va izohlarni ustoz ko‘radi. Tartib buzilsa, admin ham tekshira oladi.</p></section>`;
const comments=sid=>q("comments","id,author_id,body,created_at",x=>x.eq("submission_id",sid).order("created_at").limit(500));
const markSeen=(sid,l)=>{const d=read(SEEN);d[sid]=l.length?l[l.length-1].created_at:new Date().toISOString();const k=Object.keys(d);if(k.length>300)delete d[k[0]];write(SEEN,d)};
function bindTalk(sid){const f=$("fc"),t=$("ct"),b=f.querySelector("button");t.oninput=()=>{t.style.height="auto";t.style.height=Math.min(t.scrollHeight+2,180)+"px"};
  f.onsubmit=async e=>{e.preventDefault();const v=t.value.trim();if(!v||b.disabled)return;b.disabled=true;
    try{await call("add_comment",{target:sid,content:v});t.value="";t.oninput();const l=await comments(sid);markSeen(sid,l);if($("talk")){$("talk").innerHTML=talkHtml(l);$("talk").lastElementChild.classList.add("fresh")}FX.sfx.tap()}catch(x){toast(say(x))}b.disabled=false}}

/* ---------- vazifa ---------- */
let W=null,editing="";/* W: topshirilayotgan ish {aid,text,files,up,had} */
const keepW=w=>{const d=read(DRAFT);if(w.text.trim()||w.files.length)d[w.aid]={text:w.text,files:w.files};else delete d[w.aid];const k=Object.keys(d);if(k.length>30)delete d[k[0]];write(DRAFT,d)},dropW=aid=>{const d=read(DRAFT);delete d[aid];write(DRAFT,d)};
function task(quiet){return view("Vazifa","",HOME,async()=>{
  const id=hid(),my=me().id,a=(await q("assignments","*",x=>x.eq("id",id)))[0];if(!a)return lost(HOME);
  const g=(await q("groups","id,name,teacher_id,archived",x=>x.eq("id",a.group_id)))[0],over=new Date(a.due_at)<Date.now();
  const about=`<section class="card about"><div class="due ${over?"over":""}"><span>⏰</span><div><b>${when(a.due_at)} gacha</b><small>${left(a.due_at)}</small></div></div>${a.body.trim()?`<div class="wtext">${esc(a.body)}</div>`:""}${a.link?`<a class="btn" href="${esc(a.link)}">📖 ${esc(LIB.linkName(a.link))}</a>`:""}</section>`;
  if(g.teacher_id===my)return teacherTask(a,g,about);
  const s=(await q("submissions","*",x=>x.eq("assignment_id",id).eq("user_id",my)))[0];let files=[],grade=null,talk=[];
  if(s){[files,[grade],talk]=await Promise.all([q("submission_files","path,name,mime,size",x=>x.eq("submission_id",s.id)),q("grades","score,note,graded_at",x=>x.eq("submission_id",s.id)),comments(s.id),names([g.teacher_id])]);markSeen(s.id,talk)}
  const canSend=!g.archived&&(!s||s.status==="returned"||s.status==="sent"&&editing===id);
  if(canSend){const dr=read(DRAFT)[id];if(!W||W.aid!==id)W={aid:id,text:dr?dr.text:s?s.body:"",files:dr?dr.files:files.slice(),up:0,had:files.map(f=>f.path)};W.was=s?s.status:""}
  const head=!s?"":s.status==="graded"&&grade?`<section class="panel pop gradebox"><div class="score">${ring(grade.score,grade.score,grade.score>=80?"great":"")}</div><h2>${grade.score>=90?"Ajoyib ish!":grade.score>=70?"Yaxshi ish!":"Ish baholandi"}</h2>${grade.note?`<div class="wtext">${esc(grade.note)}</div>`:""}</section>`
    :s.status==="returned"?'<section class="card fixc"><h2>↩ Ustoz qayta ishlashni so‘radi</h2><p>Pastdagi izohni o‘qing, ishingizni tuzatib, yana yuboring.</p></section>'
    :`<section class="card waitc"><h2>⏳ Ustoz tekshiryapti</h2><p class="hint">Baholangach, natija shu yerda chiqadi.</p>${canSend||g.archived?"":'<button class="btn" data-c="edit">Ishni o‘zgartirish</button>'}</section>`;
  return{title:a.title,desc:g.name,html:head+(s&&s.status==="graded"?"":about)+(canSend?`<section class="card" id="wf"></section>`:g.archived&&!s?'<p class="card">Guruh yopilgan, ish qabul qilinmaydi.</p>':"")+(s&&!canSend?workHtml(s,files):"")+(s&&s.status==="graded"?`<details class="xfold"><summary>Vazifa sharti</summary><div class="xin">${about}</div></details>`:"")+(s?talkBox(talk):""),
    bind(){if(canSend)drawW();if(s)bindTalk(s.id);hydrate()}}},quiet)}
async function teacherTask(a,g,about){
  const [mem,subs]=await Promise.all([q("group_members","user_id",x=>x.eq("group_id",g.id)),q("submissions","id,user_id,status,late,sent_at",x=>x.eq("assignment_id",a.id).order("sent_at"))]);
  const [gr]=await Promise.all([many("grades","submission_id,score","submission_id",subs.map(s=>s.id)),names([...mem.map(m=>m.user_id),...subs.map(s=>s.user_id)])]),score=Object.fromEntries(gr.map(x=>[x.submission_id,x.score]));
  const wait=subs.filter(s=>s.status==="sent"),none=mem.filter(m=>!subs.some(s=>s.user_id===m.user_id));
  const one=(s,i)=>row("#ish-"+s.id,nm(s.user_id)[0].toUpperCase(),nm(s.user_id),when(s.sent_at)+(s.late?" · kechikkan":""),s.status==="graded"?`<b class="mscore">${score[s.id]??""}</b>`:s.status==="returned"?chip("Qaytarilgan","warn"):chip("Yangi","new"),s.status==="graded"?150:HUE,i);
  return{title:a.title,desc:g.name,back:["#guruh-"+g.id,"Guruh"],html:about+(wait.length?`<a class="btn signal center" href="#ish-${wait[0].id}">Tekshirish (${wait.length})</a>`:"")+
    sec("Topshirganlar",subs.length?rows([...wait,...subs.filter(s=>s.status!=="sent")].map(one)):'<p class="hint">Hali hech kim topshirmagan.</p>',subs.length)+
    (none.length?sec("Topshirmaganlar",`<div class="card people">${none.map(m=>`<div class="arow2"><b>${esc(nm(m.user_id))}</b></div>`).join("")}</div>`,none.length):"")+
    `<a class="btn center" href="#yangi-vazifa-${g.id}/${a.id}">Vazifani tahrirlash</a>`}}

/* ---------- ish topshirish ---------- */
const MIME={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",heic:"image/heic",heif:"image/heif",mp3:"audio/mpeg",m4a:"audio/mp4",aac:"audio/aac",ogg:"audio/ogg",oga:"audio/ogg",opus:"audio/ogg",webm:"audio/webm",wav:"audio/wav",pdf:"application/pdf",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",txt:"text/plain"};
let R=null;/* ovoz yozish: {rec,stream,chunks,t0,tick,ok} */
function drawW(){const el=$("wf"),w=W;if(!el||!w)return;const full=w.files.length+w.up>=MAX;
  el.innerHTML=`<h2>${w.was==="returned"?"Tuzatilgan ish":"Ishingiz"}</h2>${area("wt","Javob matni",w.text,6,"","Javobingizni shu yerga yozing…",20000)}
    ${w.files.length||w.up?`<ul class="wlist">${w.files.map((f,i)=>`<li><span>${{img:"🖼",audio:"🎙",doc:"📄"}[kindOf(f.mime)]} ${esc(f.name)}</span><button class="btn icon" type="button" data-c="unfile" data-i="${i}" aria-label="Olib tashlash: ${esc(f.name)}">✕</button></li>`).join("")}${'<li class="load">Yuklanmoqda…</li>'.repeat(w.up)}</ul>`:""}
    <div id="rec">${recHtml(full)}</div><p class="hint">Rasm, audio, PDF, Word yoki TXT. ${MAX} tagacha, har biri 20 MB gacha.</p>
    <p class="ferr" id="we" role="alert" hidden></p><button class="btn signal wide" data-c="send" ${w.up||R?"disabled":""}>${w.up?"Fayl yuklanyapti…":w.was?"Qayta yuborish":"Topshirish"}</button>`;
  $("wt").oninput=e=>{w.text=e.target.value;keepW(w)};
  const inp=$("wfile");if(inp)inp.onchange=()=>{[...inp.files].slice(0,MAX).forEach(f=>add(f,w));inp.value=""}}
const recHtml=full=>R?`<div class="recbar"><i></i><b id="rt">0:00</b><button class="btn" type="button" data-c="recstop">Tugatish</button><button class="btn" type="button" data-c="reccancel">Bekor</button></div>`
  :`<div class="row-btns left"><label class="btn ${full?"off":""}">📎 Rasm yoki fayl<input type="file" id="wfile" multiple accept="image/*,audio/*,.pdf,.docx,.txt,.m4a,.mp3" hidden ${full?"disabled":""}></label>${window.MediaRecorder&&navigator.mediaDevices?`<button class="btn" type="button" data-c="rec" ${full?"disabled":""}>🎙 Ovoz yozish</button>`:""}</div>`;
/* rasm 1600 px gacha kichrayadi; surat olingan joy (GPS) ma’lumoti ham o‘chadi */
async function shrink(file){try{const b=await createImageBitmap(file,{imageOrientation:"from-image"}),k=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(b.width*k));c.height=Math.max(1,Math.round(b.height*k));
  const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,"image/jpeg",.82))}catch(e){return null}}
async function add(file,w){
  if(w.files.length+w.up>=MAX)return toast(`${MAX} tagacha fayl qo‘shiladi`);
  let ext=((file.name||"").match(/\.([a-z0-9]{2,5})$/i)||[0,""])[1].toLowerCase(),data=file;if(!MIME[ext])ext=Object.keys(MIME).find(k=>MIME[k]===file.type)||"";
  if(!ext)return toast("Bu turdagi fayl mos emas. Rasm, audio, PDF, Word (docx) yoki TXT tanlang");
  const redraw=()=>{if(W===w&&$("wf"))drawW()};w.up++;redraw();
  try{if(MIME[ext].startsWith("image/")){const s=await shrink(file);if(s){data=s;ext="jpg"}}
    if(data.size>20*1024*1024)throw{message:"too_big"};
    const sb=await ACC.lib(),store=sb.storage.from("homework"),dir=me().id+"/"+w.aid,path=`${dir}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}.${ext}`,send=()=>store.upload(path,data,{contentType:MIME[ext]});
    let r=await send();if(r.error&&/security|403|unauthor/i.test((r.error.message||"")+(r.error.statusCode||""))){await sweep(w);r=await send()}need(r);
    w.files.push({path,name:(file.name||"fayl").slice(0,120),mime:MIME[ext],size:data.size});keepW(w)}
  catch(e){toast(e.message==="too_big"?"Fayl 20 MB dan katta":say(e))}finally{w.up--;redraw()}}
/* ishga biriktirilmay qolgan eski fayllarni o‘chiradi */
async function sweep(w){try{const sb=await ACC.lib(),s=sb.storage.from("homework"),dir=me().id+"/"+w.aid,l=need(await s.list(dir,{limit:100})),keep=[...w.had,...w.files.map(f=>f.path)],old=l.map(x=>dir+"/"+x.name).filter(p=>!keep.includes(p));if(old.length)await s.remove(old)}catch(e){}}
async function send(b){const w=W,er=$("we");er.hidden=true;const fail=t=>{er.textContent=t;er.hidden=false;er.scrollIntoView({block:"center",behavior:FX.reduce?"auto":"smooth"})};
  if(!w.text.trim()&&!w.files.length)return fail("Ish bo‘sh. Matn yozing yoki fayl qo‘shing.");
  b.disabled=true;b.textContent="Yuborilmoqda…";
  try{await call("submit_work",{target:w.aid,content:w.text.trim(),files:w.files.map(f=>({path:f.path,name:f.name}))});w.had=[];sweep(w);dropW(w.aid);W=null;editing="";counted=0;FX.confetti();FX.sfx.win();toast("Ishingiz ustozga yuborildi");await task(true);window.scrollTo({top:0,behavior:FX.reduce?"auto":"smooth"})}
  catch(e){if(e.message==="file_missing"){w.files=[];keepW(w);drawW();return toast("Fayllar topilmadi. Ularni qayta qo‘shing")}fail(say(e));b.disabled=false;b.textContent=w.was?"Qayta yuborish":"Topshirish"}}
async function record(){const w=W;let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return toast(e.name==="NotFoundError"?"Mikrofon topilmadi":"Mikrofonga ruxsat berilmadi. Brauzer sozlamasidan yoqing")}
  if(W!==w||!$("wf")||R){stream.getTracks().forEach(t=>t.stop());return}
  const type=["audio/mp4;codecs=mp4a.40.2","audio/webm;codecs=opus","audio/mp4","audio/ogg"].find(t=>MediaRecorder.isTypeSupported(t))||"",rec=new MediaRecorder(stream,{...(type?{mimeType:type}:{}),audioBitsPerSecond:64000}),r=R={rec,stream,chunks:[],t0:Date.now(),ok:false};
  rec.ondataavailable=e=>{if(e.data.size)r.chunks.push(e.data)};
  rec.onstop=()=>{clearInterval(r.tick);stream.getTracks().forEach(t=>t.stop());if(R===r)R=null;if(r.ok&&r.chunks.length){const t=(rec.mimeType||type||"audio/webm").split(";")[0],ext=/mp4/.test(t)?"m4a":/ogg/.test(t)?"ogg":"webm";add(new File([new Blob(r.chunks,{type:t})],`Ovozli javob ${p2(new Date().getHours())}-${p2(new Date().getMinutes())}.${ext}`,{type:t}),w)}else{if(r.ok)toast("Ovoz yozilmadi. Mikrofonni tekshirib, qayta urinib ko‘ring");if(W===w)drawW()}};
  rec.start(1000);r.tick=setInterval(()=>{const s=Math.floor((Date.now()-r.t0)/1000);if($("rt"))$("rt").textContent=Math.floor(s/60)+":"+p2(s%60)+" / 10:00";if(s>=600)stopRec(true)},500);drawW()}
const stopRec=ok=>{if(!R)return;R.ok=ok;if(R.rec.state!=="inactive")R.rec.stop()};

/* ---------- ishni tekshirish ---------- */
function check(quiet){return view("Ishni tekshirish","",HOME,async()=>{
  const id=hid(),s=(await q("submissions","*",x=>x.eq("id",id)))[0];if(!s)return lost(HOME);
  if(s.user_id===me().id){history.replaceState(null,"","#vazifa-"+s.assignment_id);setTimeout(route);return lost(HOME)}
  const [a,files,gr,talk]=await Promise.all([q("assignments","id,title,body,group_id,due_at",x=>x.eq("id",s.assignment_id)),q("submission_files","path,name,mime,size",x=>x.eq("submission_id",id)),q("grades","score,note",x=>x.eq("submission_id",id)),comments(id),names([s.user_id])]),g=gr[0];markSeen(id,talk);
  const v=g?g.score:"";
  return{title:nm(s.user_id),desc:a[0].title,back:["#vazifa-"+a[0].id,"Vazifa"],html:(s.status==="returned"?'<p class="card">↩ Qayta ishlashga qaytarilgan. O‘quvchi yana yuborsa, bu yerda yangilanadi.</p>':"")+(a[0].body.trim()?`<details class="xfold"><summary>Vazifa sharti</summary><div class="xin wtext">${esc(a[0].body)}</div></details>`:"")+workHtml(s,files)+
    `<section class="card gradeform"><h2>Baho</h2><div class="gline"><input type="range" id="gs" min="0" max="100" step="1" value="${v===""?0:v}" style="--p:${v||0}%" aria-label="Baho, 0 dan 100 gacha"><input type="number" id="gv" min="0" max="100" inputmode="numeric" value="${v}" placeholder="0–100" aria-label="Baho"></div>${area("gt","Ustoz izohi",g?g.note:"",3,"","Nimasi yaxshi, nimani tuzatish kerak?",3000)}<p class="ferr" id="ge" role="alert" hidden></p><button class="btn signal wide" data-c="grade" data-id="${id}" data-a="${a[0].id}">${g?"Bahoni yangilash":"Bahoni saqlash"}</button><button class="btn wide" data-c="return" data-id="${id}" data-a="${a[0].id}">Qayta ishlashga qaytarish</button></section>`+talkBox(talk),
    bind(){const r=$("gs"),n=$("gv");r.oninput=()=>{n.value=r.value;r.style.setProperty("--p",r.value+"%")};n.oninput=()=>{const x=Math.max(0,Math.min(100,+n.value||0));r.value=x;r.style.setProperty("--p",x+"%")};bindTalk(id);hydrate()}}},quiet)}
async function finish(b,back){const id=b.dataset.id,er=$("ge"),fail=(t,el)=>{er.textContent=t;er.hidden=false;if(el)el.focus()},note=$("gt").value.trim(),raw=$("gv").value.trim(),n=+raw;er.hidden=true;
  if(back&&!note)return fail("Nimani tuzatish kerakligini izohga yozing.",$("gt"));
  if(!back&&(raw===""||!Number.isInteger(n)||n<0||n>100))return fail("0 dan 100 gacha butun son yozing.",$("gv"));
  const old=b.textContent;b.disabled=true;b.textContent="Saqlanmoqda…";
  try{await call(back?"return_work":"grade_work",back?{target:id,remark:note}:{target:id,points:n,remark:note});counted=0;
    const more=await q("submissions","id,assignment_id",x=>x.eq("status","sent").neq("user_id",me().id).order("sent_at").limit(200)),nx=more.find(x=>x.assignment_id===b.dataset.a)||more[0];
    toast(back?"Ish qaytarildi":"Baho saqlandi");if(nx)go("#ish-"+nx.id);else{FX.confetti();FX.sfx.win();toast("Hamma ish tekshirildi");go("#vazifa-"+b.dataset.a)}}
  catch(e){fail(say(e));b.disabled=false;b.textContent=old}}

/* ---------- bosishlar ---------- */
async function share(code){const url=LINK+"#taklif-"+code,text="O‘rgan: guruhimga qo‘shiling. Kod: "+code.slice(0,4)+"-"+code.slice(4);
  if(navigator.share)try{await navigator.share({title:"O‘rgan",text,url});return}catch(e){if(e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(text+"\n"+url);toast("Havola nusxalandi. Guruhingizga yuboring")}catch(e){toast(url)}}
document.getElementById("app").addEventListener("click",async e=>{
  const b=e.target.closest("[data-c]");if(!b||b.disabled)return;const a=b.dataset.c,id=b.dataset.id;
  if(b.dataset.ask&&!twice(b,b.dataset.ask))return;
  const run=async f=>{b.disabled=true;try{await f()}catch(x){toast(x.message==="has_work"?"Topshirilgan ishlar bor, vazifani o‘chirib bo‘lmaydi":say(x));b.disabled=false}};
  if(a==="again")navigate();
  else if(a==="share")share(b.dataset.code);
  else if(a==="renew")run(async()=>{await call("renew_code",{gid:id});toast("Yangi kod tayyor");group(true)});
  else if(a==="kick")run(async()=>{await call("leave_group",{gid:id,who:b.dataset.u});toast("O‘quvchi chiqarildi");group(true)});
  else if(a==="leave")run(async()=>{await call("leave_group",{gid:id,who:me().id});LIB.forget();toast("Guruhdan chiqdingiz");go("#vazifalar")});
  else if(a==="due"){const d=new Date();d.setDate(d.getDate()+ +b.dataset.n);d.setHours(20,0,0,0);$("a5").value=localValue(d);FX.sfx.tap()}
  else if(a==="deltask")run(async()=>{await call("delete_assignment",{target:id});toast("Vazifa o‘chirildi");go("#guruh-"+b.dataset.g)});
  else if(a==="edit"){editing=hid();W=null;task(true)}
  else if(a==="unfile"){const f=W.files.splice(+b.dataset.i,1)[0];keepW(W);drawW();if(!W.had.includes(f.path))ACC.lib().then(sb=>sb.storage.from("homework").remove([f.path])).catch(()=>{})}
  else if(a==="rec")record();else if(a==="recstop")stopRec(true);else if(a==="reccancel")stopRec(false);
  else if(a==="send")send(b);
  else if(a==="grade")finish(b,false);else if(a==="return")finish(b,true)});

/* pastki menyudagi son: bajariladigan yoki tekshiriladigan ishlar */
function tally(){if(!me()){todo=0;return 0}if(countedFor!==me().id)todo=0;
  if(countedFor!==me().id||Date.now()-counted>300000){countedFor=me().id;counted=Date.now();const who=countedFor;gather().then(d=>{if(me()&&me().id===who)setTodo(d.open.length+d.wait.length)}).catch(()=>{})}return todo}
const U="[0-9a-f-]{36}",PG={tasks,invite,group,edittask:editTask,task,check};
const MAP=[[/^#vazifalar$/,"tasks"],[/^#taklif-[A-Za-z0-9]{8}$/,"invite"],[new RegExp(`^#guruh-${U}$`),"group"],[new RegExp(`^#yangi-vazifa-${U}(/${U})?$`),"edittask"],[new RegExp(`^#vazifa-${U}$`),"task"],[new RegExp(`^#ish-${U}$`),"check"]];
return{page:h=>(CLOUD.key&&MAP.find(([r])=>r.test(h))||[])[1]||null,render:p=>PG[p](),owns:p=>p in PG,next,tally,view,call,when,filesHtml,hydrate,chip,
  leave(){stopRec(false);if(W&&!W.up)W=null;editing=""},
  forget(){W=null;NM={};todo=counted=0;countedFor="";try{localStorage.removeItem(DRAFT);localStorage.removeItem(SEEN)}catch(e){}}}})();
