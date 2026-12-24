/* Ball, daraja va guruh reytingi. Ballni faqat baza hisoblaydi (supabase/4-reyting.sql), bu yerda faqat ko‘rinish. */
const RANK=(()=>{
const {call,view,chip}=CLS,{box}=LIB,SAW="organ-points-v1";
const KINDS={mashq:["✏️","Mashqlar"],dars:["📖","Kutubxona darslari"],vazifa:["📝","Uy vazifasi"],kun:["🔥","Har kunlik mashq"]};
/* daraja: 1 → 0 ball, 2 → 100, 3 → 300, 4 → 600 … */
const need=l=>50*l*(l-1),level=p=>{let l=1;while(need(l+1)<=p)l++;return l};
let data=null,at=0,who="",job=null;
function mine(force){const m=ACC.me();if(!m)return Promise.resolve(null);
  if(who!==m.id){data=null;at=0;who=m.id}
  if(!force&&data&&Date.now()-at<30000)return Promise.resolve(data);
  return job||(job=call("my_points",{}).then(d=>{if(who===m.id){data=d;at=Date.now()}return d}).finally(()=>{job=null}))}
/* oxirgi ko‘rilganidan beri qo‘shilgan ball */
function gained(total){let old=null;try{old=localStorage.getItem(SAW);localStorage.setItem(SAW,total)}catch(e){}return old===null?0:Math.max(0,total-old)}
const levelCard=d=>{const l=level(d.total),a=need(l),b=need(l+1);return `<section class="card lvl"><div class="lring">${ring(100*(d.total-a)/(b-a),l)}</div><div><h2>${l}-daraja</h2><p><b data-n="${d.total}">${d.total}</b> ball</p><p class="hint">Keyingi darajagacha ${b-d.total} ball</p></div></section>`};
const count=root=>root.querySelectorAll("[data-n]").forEach(e=>FX.count(e,+e.dataset.n,""));

/* bosh sahifa va profildagi joylar: SQL hali ishlamagan yoki internet yo‘q bo‘lsa, shunchaki chiqmaydi */
async function home(){const el=$("hrank"),sw=$("hweek");if(!el||!ACC.me())return;let d;try{d=await mine(true)}catch(e){return}if(!$("hrank")||$("hrank")!==el||!d)return;
  if(sw){sw.innerHTML=`<b data-n="${d.week}">${d.week}</b><small>ball, shu hafta</small>`;count(sw)}
  const g=d.groups.filter(x=>!x.mine).sort((a,b)=>a.place-b.place)[0]||d.groups[0],up=gained(d.total);
  if(g)el.innerHTML=`<a class="hcard u" style="--h:44" href="#reyting-${g.id}"><span class="hi">🏆</span><span><b>${g.mine?"Guruh reytingi":`${g.place}-o‘rin`}</b><small>${esc(g.name)}${g.mine?"":` · ${g.size} kishi ichida`}</small></span><span class="arr" aria-hidden="true">›</span></a>`;
  if(up)toast(`+${up} ball! Jami ${d.total}`)}
async function profile(){const el=$("lvl");if(!el)return;try{const d=await mine();if($("lvl")!==el)return;el.innerHTML=levelCard(d);count(el);
  if($("pavg"))$("pavg").textContent=d.avg??"–";if($("pun")&&d.units)$("pun").textContent=+$("pun").textContent+d.units}catch(e){}}

/* ---------- reyting sahifasi ---------- */
let weekly=true;
const gid=()=>(location.hash.match(/^#reyting-(.+)$/)||[])[1];
function page(quiet){return view("Reyting","Guruhingiz bilan bellashing",["#home","Bosh sahifa"],async()=>{
  const d=await mine(true),g=d.groups.find(x=>x.id===gid())||d.groups.find(x=>!x.mine)||d.groups[0],teacher=ACC.me().role!=="student";
  const how=`<details class="xfold"><summary>Ball qanday yig‘iladi?</summary><div class="xin"><ul class="how"><li><b>Mashq:</b> har turi uchun 10 ballgacha. 90% bo‘lsa, 9 ball.</li><li><b>Kutubxona darsi:</b> 10 ballgacha.</li><li><b>Uy vazifasi:</b> ustoz bahosining yarmi, 50 ballgacha.</li><li><b>Har kun:</b> 10 ta to‘g‘ri javob uchun 5 ball.</li></ul><p class="hint">Bir mashqni qayta yechsangiz, faqat natijangiz oshgan qismi qo‘shiladi. Mashqlardan bir kunda 150 ballgacha yig‘iladi, ortig‘i keyingi kunga o‘tadi. Haftalik reyting dushanba kuni noldan boshlanadi.</p></div></details>`;
  const own=teacher&&!d.total?"":levelCard(d)+(d.total?`<section class="card"><h2>Ballarim</h2><dl class="facts">${Object.entries(KINDS).filter(([k])=>d.kinds[k]).map(([k,[i,n]])=>`<dt>${i} ${n}</dt><dd>${d.kinds[k]}</dd>`).join("")}<dt>Shu hafta</dt><dd>${d.week}</dd></dl></section>`:"");
  if(!g)return{html:box(`<span class="big">🏆</span><h2>${teacher?"Avval guruh oching":"Reyting guruhda bo‘ladi"}</h2><p>${teacher?"O‘quvchilar qo‘shilgach, reyting o‘zi paydo bo‘ladi.":"Ustozingiz bergan kod bilan guruhga qo‘shiling va sinfdoshlaringiz bilan bellashing."}</p><a class="btn signal" href="#vazifalar">${teacher?"Guruh ochish":"Guruhga qo‘shilish"}</a>`)+own+how,bind};
  const rows=await call("group_rating",{gid:g.id,weekly}),top=rows.filter(r=>r.pts>0),pod=top.length>2?top.slice(0,3):[],rest=pod.length?rows.slice(3):rows;
  const list=rest.map((r,i)=>`<li class="${r.me?"me":""}" style="--i:${Math.min(i,14)}"><span class="pl">${r.pts?r.place:"–"}</span><b>${esc(r.name)}${r.me?" (siz)":""}</b><span class="ppt">${r.pts}</span></li>`).join("");
  return{desc:g.name,html:`${d.groups.length>1?`<nav class="ltabs" aria-label="Guruhlar">${d.groups.map(x=>`<a href="#reyting-${x.id}" ${x.id===g.id?'aria-current="page"':""}>${esc(x.name)}</a>`).join("")}</nav>`:""}
    <div class="seg two" role="group" aria-label="Davr"><button data-r="week" aria-pressed="${weekly}">Shu hafta</button><button data-r="all" aria-pressed="${!weekly}">Umumiy</button></div>
    ${!rows.length?box('<span class="big">👥</span><h2>Guruhda hali o‘quvchi yo‘q</h2>'):!top.length?box(`<span class="big">🏁</span><h2>${weekly?"Yangi hafta boshlandi":"Hali ball yo‘q"}</h2><p>${teacher?"O‘quvchilar mashq bajarishi bilan reyting shu yerda chiqadi.":"Birinchi bo‘lib mashq bajaring va 1-o‘rinni oling."}</p>${teacher?"":'<a class="btn signal" href="#kutubxona">Mashq bajarish</a>'}`):""}
    ${pod.length?`<div class="podium">${[1,0,2].map(k=>{const r=pod[k];return `<div class="p${k+1} ${r.me?"me":""}"><span class="pface" aria-hidden="true">${esc([...r.name][0].toUpperCase())}</span><b>${esc(r.name)}${r.me?" (siz)":""}</b><span class="ppt">${r.pts} ball</span><i><em>${r.place}</em></i></div>`}).join("")}</div>`:""}
    ${top.length&&list?`<ol class="rank">${list}</ol>`:""}${own}${how}`,bind}},quiet)}
const bind=()=>{const l=app.querySelector(".lvl");if(l)count(l)};
document.getElementById("app").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(!b)return;weekly=b.dataset.r==="week";app.querySelectorAll("[data-r]").forEach(x=>x.setAttribute("aria-pressed",x===b));FX.sfx.tap();page(true)});
return{page:h=>CLOUD.key&&/^#reyting(-[0-9a-f-]{36})?$/.test(h)?"rating":null,owns:p=>p==="rating",render:()=>page(),home,profile,level,need,forget(){data=null;who="";try{localStorage.removeItem(SAW)}catch(e){}}}})();
