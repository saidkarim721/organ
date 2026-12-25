/* Hamma kitob sahifasi Destination B1 ko‘rinishida: bosqichlar yo‘li, foiz, saralash, qidiruv, takrorlash.
   Unit nomlari bazadan keladi, bu yerda faqat ko‘rinish. */
const COURSE_UI=(()=>{
const UZ={"destination-b2":["Hozirgi zamonlar","Sayohat va transport","O‘tgan zamonlar","Hobbi, sport va o‘yinlar","Kelasi zamon","Fan va texnologiya","Artikllar, sanaladigan va sanalmaydigan otlar","Ommaviy axborot","Shart gaplar","Odamlar va jamiyat","Qiyosiy va orttirma daraja","Qonun va jinoyat","Modal fe’llar","Salomatlik va sport","Majhul nisbat","Yegulik va ichimlik","-ing yoki infinitiv","Ta’lim va o‘qish","So‘roq gaplar","Ob-havo va atrof-muhit","O‘zlashtirma gap","Pul va xarid","Nisbiy gaplar va sifatdoshlar","Ko‘ngilochar soha","Noreal o‘tgan zamon va istaklar","Moda va dizayn","Inversiya va egalik","Ish va biznes"],
"destination-c1c2":["Hozirgi zamonlar","Fikrlash va o‘rganish","O‘tgan zamonlar","O‘zgarish va texnologiya","Kelasi zamon","Vaqt va ish","Majhul nisbat","Harakat va transport","Modal fe’llar","Muloqot va ommaviy axborot","Shart gaplar","Tasodif va tabiat","Noreal zamon","Miqdor va pul","Sifat va ravish","Materiallar va qurilish","Ergash gaplar","Munosabat va salomatlik","Murakkab gaplar","Hokimiyat va ijtimoiy masalalar","Otli birikmalar","Sifat va san’at","Fe’l to‘ldiruvchilari","Munosabatlar va odamlar","Gapni yetkazish","Afzal ko‘rish va bo‘sh vaqt"]};
/* so‘z unitlarining belgisi: B1 dagi rasmlar */
const PIC={"destination-b2":[9,3,18,21,12,42,30,24,6,36,15,39,33,27],"destination-c1c2":[6,18,27,9,21,36,15,33,30,42,39,12,3]};
const STEP={destination:2,words4000:5,"reading-challenge":4};
const KN={reading:["Reading","O‘qib tushunish",'<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>'],listening:["Listening","Eshitib tushunish",'<path d="M4 15v-3a8 8 0 0116 0v3M4 14h3v6H5a1 1 0 01-1-1zM20 14h-3v6h2a1 1 0 001-1z"/>'],writing:["Writing","Yozish",'<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>'],speaking:["Speaking","Gapirish",'<path d="M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4"/>']};
const ABOUT={destination:"Qisqa qoida, keyin mashq. Javobingiz darhol tekshiriladi.",words4000:"So‘zlarni yodlang, gapda ishlating, eshitib yozing.","reading-challenge":"Matnni o‘qing, keyin savollarga javob bering.","listening-strategies":"Avval usulni o‘qing, keyin eshitib javob bering."};
const MAP="organ-units-v1",VIEW="organ-view-v1",rd=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* unitda qaysi darslar borligi (foiz uchun): dars ochilganda eslab qolinadi */
let far={};
const learn=(uid,ids)=>{const m=rd(MAP);if(JSON.stringify(m[uid])!==JSON.stringify(ids)){m[uid]=ids;wr(MAP,m)}};
const link=rows=>{far={};rows.forEach(r=>{const u=r.lessons&&r.lessons.unit_id;if(u)(far[u]=far[u]||[]).push(r.lesson_id)})};
const reset=()=>{far={}};
function progress(uid,res,map){const known=map[uid],ids=[...new Set((known||[]).concat(far[uid]||[]))],n=Math.max(known?known.length:3,ids.length);
  return Math.round(100*ids.reduce((s,id)=>s+(res[id]&&res[id].total?res[id].best/res[id].total:0),0)/n)}
const ico=(p,i)=>{const b=p.book_id;if(b==="destination"&&PIC[p.id])return i%2?`<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[PIC[p.id][(i-1)/2]]||IC[6]}</svg></span>`:'<span class="ico txt" aria-hidden="true">Gr</span>';return `<span class="ico txt n" aria-hidden="true">${i+1}</span>`};
let cur=null;
const label=u=>{const n=LIB.name(u),k=n.indexOf(" · ");return k<0?`<em>${esc(n)}</em>`:`<em>${esc(n.slice(0,k))}</em>${esc(n.slice(k))}`};
/* unit ichidagi bir xil tartib. gs: [{k,items:[{href,m,n,off,shut,win}]}], bo‘sh qism ko‘rsatilmaydi */
const GN={dars:"Dars",mashq:"Mashq",test:"Yakuniy test"},DONE='<i aria-label="Bajarilgan">✓</i> ';
function steps(all,at){const gs=all.filter(g=>g.items.length),on=gs.find(g=>g.items.some(t=>t.m===at));if(gs.reduce((s,g)=>s+g.items.length,0)<2)return"";
  const mk=(t,n)=>(t.shut?`<i role="img" aria-label="Premium">${LIB.svg("lock")}</i>`:t.win?DONE:"")+esc(n);
  return `<nav class="seg steps3n" style="--n:${gs.length}" aria-label="Unit qismlari">${gs.map(g=>{const to=g.items.find(t=>!t.win)||g.items[0],every=k=>g.items.every(t=>t[k]);return `<a href="${to.href}" data-g="${g.k}" ${g===on?'aria-current="true"':""}>${mk({shut:every("shut"),win:every("win")},GN[g.k])}</a>`}).join("")}</nav>
  ${gs.map(g=>g.items.length<2?"":`<nav class="ltabs" data-of="${g.k}" aria-label="${GN[g.k]}" ${g===on?"":"hidden"}>${g.items.map(t=>`<a href="${t.href}" data-m="${t.m}" ${t.m===at?'aria-current="page"':""}><span>${mk(t,t.n)}</span>${t.off?"<small>Qoralama</small>":""}</a>`).join("")}</nav>`).join("")}`}
/* Destination B1 da sahifa qayta chizilmaydi, faqat belgi ko‘chadi */
function mark(m){const nav=document.querySelector(".steps3n");if(!nav)return;let g=m==="ex/exam"?"test":"mashq";
  document.querySelectorAll(".ltabs[data-of]").forEach(n=>{let hit=null;n.querySelectorAll("a").forEach(a=>{if(a.dataset.m===m){a.setAttribute("aria-current","page");hit=a}else a.removeAttribute("aria-current")});if(hit)g=n.dataset.of});
  document.querySelectorAll(".ltabs[data-of]").forEach(n=>{n.hidden=n.dataset.of!==g;const a=n.querySelector("[aria-current]");if(a&&!n.hidden)n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2});
  nav.querySelectorAll("a").forEach(a=>a.dataset.g===g?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}
const gram=i=>i%2===0;
function rowOf(x,k=0){const {p,pr}=cur,{u,i}=x,uz=(UZ[p.id]||[])[i],dst=!!UZ[p.id],v=pr[u.id],sub=!u.ready?"Tez orada":dst?(gram(i)?"Grammatika":"So‘zlar")+(uz?" · "+uz:""):v?v+"% bajarildi":"Boshlanmagan";
  return `<a class="urow u ${v>=100?"full":""} ${u.ready?"":"dim"}" style="--h:${cur.h};--i:${Math.min(k,10)}" href="#dars-${u.id}">${ico(p,i)}<span class="ut"><b>${label(u)}</b><small>${esc(sub)}</small><span class="meter"><i style="width:${v}%"></i></span></span><span class="go2" aria-hidden="true">${v>=100?TICK:"›"}</span></a>`}
const skill=(x,k)=>{const [n,uz,d]=KN[k]||[k,"",""];return `<a class="urow u" style="--h:${cur.h}" href="#dars-${x.u.id}/${k}"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></span><span class="ut"><b>${n}</b><small>${uz}</small></span><span class="go2" aria-hidden="true">›</span></a>`};
function draw(){const el=$("cpath");if(!el)return;const {p,xs,gs,pr,at,test}=cur,v=UZ[p.id]?rd(VIEW)[p.id]||"path":"path";
  document.querySelectorAll('[data-l="cview"]').forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));
  if(v!=="path"||gs.length<2){el.className="flat";el.innerHTML=xs.filter(x=>v==="path"||gram(x.i)===(v==="gram")).map(rowOf).join("");return}
  el.className="path";
  el.innerHTML=gs.map((g,n)=>{const q=avg(g),a=g[0].i+1,b=g[g.length-1].i+1,now=n===at,t=test?LIB.name(g[0].u):a===b?`Unit ${a}`:`Unit ${a}–${b}`,names=g.map(x=>LIB.name(x.u).split(" · ")[1]).filter(Boolean);
    const sub=test?g[0].u.ready?p.sections.length+" ta ko‘nikma":"Tez orada":names.length?names.join(", "):g.length+" ta unit";
    return `<details class="stage u ${now?"now":""} ${q>=100?"full":""}" id="cst${n+1}" style="--h:${cur.h};--i:${Math.min(n,10)}" ${now?"open":""}><summary><span class="node" style="--p:${q}"><b>${n+1}</b></span><span class="ut"><b>${esc(t)}</b><small class="one">${q}% · ${esc(sub)}</small></span></summary><div class="srows ${test?"four":""}">${test?p.sections.map(k=>skill(g[0],k)).join(""):g.map(rowOf).join("")}</div></details>`}).join("")}
const avg=g=>Math.round(g.reduce((s,x)=>s+cur.pr[x.u.id],0)/g.length);
const flat=s=>s.toLowerCase().replace(/['`’‘ʻ]/g,"").trim();
/* x: {p,title,h,us,res,tools,badge} */
function page(x){
  const {p,us,res}=x,map=rd(MAP),xs=us.map((u,i)=>({u,i})),test=(p.sections||[]).length>0,size=test?1:STEP[p.book_id]||1,gs=[];for(let i=0;i<xs.length;i+=size)gs.push(xs.slice(i,i+size));
  const same=cur&&cur.p.id===p.id&&$("cpath"),was=same?[...document.querySelectorAll("#cpath .stage")].map(d=>d.open):null,typed=same&&$("cq")?$("cq").value:"";
  cur={p,h:x.h,xs,gs:test||size>1?gs:[],test,pr:Object.fromEntries(us.map(u=>[u.id,progress(u.id,res,map)]))};
  const l=resume(),mine=l&&us.find(u=>u.ready&&l.h.split("/")[0]==="#dars-"+u.id),open=xs.filter(y=>y.u.ready),nx=mine&&cur.pr[mine.id]<100?mine:(open.find(y=>cur.pr[y.u.id]<100)||open[0]||{}).u,began=mine||us.some(u=>cur.pr[u.id]>0);
  cur.at=Math.max(0,nx?cur.gs.findIndex(g=>g.some(y=>y.u===nx)):0);
  const dst=!!UZ[p.id],done=us.filter(u=>cur.pr[u.id]>=100).length,low=xs.filter(y=>cur.pr[y.u.id]>0&&cur.pr[y.u.id]<100).sort((a,b)=>cur.pr[a.u.id]-cur.pr[b.u.id])[0],name=y=>brief(LIB.name(y));
  const what=test?`${us.length} ta test. Har testda ${p.sections.length} ta ko‘nikma: ${p.sections.map(k=>(KN[k]||[k])[0]).join(", ")}.`:dst?`${us.length} ta unit: ${xs.filter(y=>gram(y.i)).length} ta grammatika va ${xs.filter(y=>!gram(y.i)).length} ta lug‘at.`:`${us.length} ta unit.`;
  app.innerHTML=`<div class="${same?"quiet":""}"><header class="hero course u" style="--h:${x.h}"><div class="in">
    <div class="brand"><a class="btn ghost small" href="#kutubxona">← Kutubxona</a><div>${us.length?`<span class="count">${done} / ${us.length} ${test?"test":"unit"}</span>`:""}${soundBtn()}${ACC.badge()}</div></div>
    <div class="htop">${SCENE.book(p.id,esc(x.title),"lg")}<div class="htx"><h1 class="${x.title.length>16?"long":""}">${esc(x.title)}</h1><p>${us.length?what+(test?"":" "+(ABOUT[p.book_id]||"Unitni tanlang va boshlang.")):esc(p.levels.join(", "))}</p></div></div>
    ${nx?`<div class="cta"><a class="btn signal" href="#dars-${nx.id}">${began?"Davom etish":"Boshlash"}: ${esc(name(nx))}</a></div>`:""}
    ${cur.gs.length>1?`<nav class="route" style="--n:${cur.gs.length}" aria-label="Bosqichlar yo‘li">${cur.gs.map((g,i)=>{const q=avg(g);return `<button class="stop ${q>=100?"full":""} ${i===cur.at?"now":""}" style="--i:${i}" data-l="cstage" data-v="${i+1}" aria-label="${i+1}-bosqich, ${q}% bajarilgan"><i style="--p:${q}"></i>${i+1}</button>`}).join("")}</nav>`:""}
  </div></header>
  <main class="in" style="--h:${x.h}">${p.note?`<p class="card">${esc(p.note)}</p>`:""}${x.tools}
    ${us.length?`<div class="uhd"><h2 class="h">${test?"Testlar":"Unitlar"}</h2><p class="hint">${x.own}</p></div>
    ${dst?`<div class="seg" role="group" aria-label="Unitlarni saralash">${VIEWS.map(([v,n])=>`<button data-l="cview" data-v="${v}">${n}</button>`).join("")}</div>`:""}
    <div id="cpath"></div>
    ${open.length>1?`<h2 class="h">Takrorlash</h2><section class="quick two">
      ${low?`<a class="tile" style="--h:354" href="#dars-${low.u.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 108-8 8 8 0 00-6 3M5 3v4h4"/></svg><b>Tugatilmagan</b><small>${esc(name(low.u))}: ${cur.pr[low.u.id]}%</small></a>`:""}
      <button class="tile" style="--h:172" data-l="crand"><svg viewBox="0 0 24 24" aria-hidden="true">${IC.all}</svg><b>Tasodifiy ${test?"test":"unit"}</b><small>Istalgan joydan mashq qiling</small></button></section>`:""}
    ${dst||p.book_id==="reading-challenge"?'<input class="search" type="search" id="cq" placeholder="Mavzuni qidiring…" aria-label="Mavzu qidirish"><div id="cfound" class="flat"></div>':""}`:LIB.box("<h2>Tez orada</h2><p>Bu qismning bo‘limlari hali kiritilmagan.</p>")}
  </main></div>`;
  draw();if(was&&was.length)document.querySelectorAll("#cpath .stage").forEach((d,i)=>{d.open=!!was[i]});SCENE.turn(document);const q=$("cq");if(q)q.oninput=()=>{const s=flat(q.value);$("cfound").innerHTML=s.length<2?"":xs.filter(y=>flat(LIB.name(y.u)+" "+((UZ[p.id]||[])[y.i]||"")).includes(s)).map(rowOf).join("")||"<p>Hech narsa topilmadi.</p>"};if(typed){q.value=typed;q.oninput()}}
function act(a,b){const v=b.dataset.v;
  if(a==="cview"){const m=rd(VIEW);m[cur.p.id]=v;wr(VIEW,m);draw()}
  else if(a==="cstage"){const m=rd(VIEW);if((m[cur.p.id]||"path")!=="path"){m[cur.p.id]="path";wr(VIEW,m);draw()}const d=$("cst"+v);if(d){d.open=true;d.scrollIntoView({behavior:FX.reduce?"auto":"smooth",block:"center"})}}
  else if(a==="crand"){const o=cur.xs.filter(y=>y.u.ready);location.hash="#dars-"+o[Math.floor(Math.random()*o.length)].u.id}
  else return false;return true}
return{steps,mark,page,act,learn,link,reset}})();
