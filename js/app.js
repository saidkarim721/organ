/* Destination B1 trener */
const IC={
3:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M12 12h.01M15 15h.01"/>',
6:'<path d="M4 5a2 2 0 012-2h13v15H6a2 2 0 00-2 2z"/><path d="M4 20a2 2 0 002 1h13v-3"/>',
9:'<path d="M21 3L3 10.5l7 2.5 2.5 7z"/><path d="M10 13L21 3"/>',
12:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4 1.7 4 4.5"/>',
15:'<path d="M5 8h14l-1 13H6z"/><path d="M9 11V6a3 3 0 016 0v5"/>',
18:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.4.3.5 1.1.5 2.1h6c0-1 .1-1.8.5-2.1A6 6 0 0012 3z"/>',
21:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
24:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',
27:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>',
30:'<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.4 12 20 12 20z"/>',
33:'<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
36:'<path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15z"/><path d="M5 19c3-5 6-7.5 10-10"/>',
39:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.7 2.3 2.5 4 2.5s3-.8 4-2.5M9 9.5v.01M15 9.5v.01"/>',
42:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
all:'<path d="M3 6h4l10 12h4M3 18h4l3-3.6M14 9.6L17 6h4M18 3l3 3-3 3M18 15l3 3-3 3"/>'};
const META={3:["O‘yin-kulgi",16],6:["O‘qish va o‘rganish",172],9:["Safar va qatnov",202],12:["Do‘stlar va qarindoshlar",340],15:["Oldi-sotdi",305],18:["Ixtiro va kashfiyotlar",232],21:["Aloqa va axborot",262],24:["Odamlar va kundalik hayot",26],27:["Ish va daromad",214],30:["Salomatlik va turmush tarzi",354],33:["Yaratish va qurish",282],36:["Tabiat va koinot",136],39:["His-tuyg‘ular",42],42:["Muammo va yechimlar",188]};
const CATS={t:"Asosiy so‘z",p:"Phrasal verb",pp:"Predlogli ibora",wf:"So‘z yasalishi",wp:"Word pattern"};
const SKILL={t:"So‘z tanlash",p:"Phrasal verbs",pp:"Predlogli iboralar",wf:"So‘z yasalishi",wp:"Word patterns"};
const SHORT={t:"So‘z",p:"Phr.",pp:"Predl.",wf:"Yasal.",wp:"Pattern"};
const EXT=[["t","ch","A","To‘g‘ri so‘zni tanlang","Ikki so‘zdan gapga mosini belgilang"],["p","pv","B","Phrasal verbs","Tushib qolgan qo‘shimchani yozing"],["pp","pp","C","Predlogli iboralar","Mos predlogni yozing"],["wf","wf","D","So‘z yasalishi","Katta harfdagi so‘zdan yangi so‘z yasang"],["wp","wp","E","Word patterns","Har bir bo‘shliqqa bitta so‘z yozing"]];
const ERR={empty:"Bo‘sh qoldirilgan",spell:"Imlo xatosi",prep:"Noto‘g‘ri predlog",particle:"Phrasal verb qo‘shimchasi",meaning:"So‘z ma’nosi adashgan",form:"So‘z o‘zgartirilmagan",pos:"So‘z turkumi adashgan",neg:"Inkor qo‘shimchasi unutilgan",plural:"Ko‘plik unutilgan",word:"Boshqa so‘z yozilgan",gram:"Grammatik shakl xato",order:"So‘z tartibi xato"};
const GEXT=[["ga","a","A","To‘g‘ri shaklni tanlang","Uch variantdan gapga mosini belgilang"],["gb","b","B","Bo‘shliqni to‘ldiring","Qavsdagi fe’lni kerakli shaklga soling yoki mos so‘zni yozing"],["gc","c","C","Gap tuzing","So‘zlarni bosib, to‘g‘ri tartibda tering"],["gd","d","D","Boshqacha ayting","Ikkinchi gap birinchisi bilan bir xil ma’noni bersin"]];
const GSKILL={ga:"Shakl tanlash",gb:"Bo‘shliq to‘ldirish",gc:"Gap tuzish",gd:"Boshqacha aytish"};
Object.assign(SKILL,GSKILL);
const VK=["t","p","pp","wf","wp"],GK=Object.keys(GSKILL);
Object.assign(SHORT,{ga:"Shakl",gb:"Bo‘shliq",gc:"Gap",gd:"Qayta ayt."});
const POS={n:"ot",a:"sifat",d:"ravish",v:"fe’l"};
const GOAL=30;

const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7"/></svg>';
const SND='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9a5 5 0 010 6M20 6.5a9 9 0 010 11"/></svg>';
const MUTE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
const TICK='<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 13l5 5L20 6"/></svg>';
const CROSS='<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M6 6l12 12M18 6L6 18"/></svg>';

const $=id=>document.getElementById(id),app=$("app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icon=k=>isG(k)?`<span class="ico txt" aria-hidden="true">${k==="gram"?"Gr":GR[k].g}</span>`:`<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg></span>`;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ORDER=Object.keys(UNITS).map(Number).sort((a,b)=>a-b);
const NOT={"at the back (of)":"in","in the beginning":"at","on the coast":"at","at the top/bottom (of)":"on in","at the end (of)":"in","work for":"with","help (sb) with":"in","fight against":"with","talented at":"in","succeed in":"at","suitable for":"to","look at":"to","angry (with sb) about":"at","ask for":"about","a letter (from sb) about":"from","write (to sb) about":"from","send sth to sb":"from"};
const senses=uz=>uz.toLowerCase().replace(/\([^)]*\)/g,"").split(/[;,]/).map(x=>x.trim()).filter(Boolean);
const PREPS=new Set("about against at as between for from in into like of on to with".split(" "));
const cut=s=>{const i=s.indexOf("=");return i<0?[s,""]:[s.slice(0,i),s.slice(i+1)]};
const norm=s=>s.toLowerCase().replace(/[’‘`]/g,"'").replace(/-/g,"").replace(/[.,!?"“”]/g," ").replace(/\s+/g," ").trim();
/* grammatika: lug‘at unitlari orasidagi raqamlar */
const GR=typeof GRAM==="undefined"?{}:GRAM;
const GORDER=Object.keys(GR).map(Number).sort((a,b)=>a-b),ALL=ORDER.concat(GORDER).sort((a,b)=>a-b);
const isG=u=>u==="gram"||u in GR;
const nameOf=u=>u==="all"?"Aralash so‘zlar":u==="gram"?"Aralash grammatika":isG(u)?GR[u].name:UNITS[u].name;
const uzOf=u=>isG(u)?GR[u].uz:META[u][0];
const stageOf=u=>Math.ceil(u/3);
const hue=u=>u==="all"||u==="gram"?222:META[stageOf(u)*3][1];


/* ---------- ma'lumot ---------- */
const WORDS=[],WID={};
function addWord(u,c,pair,base){const i=pair.indexOf("=");const en=pair.slice(0,i),uz=pair.slice(i+1);const w={id:u+"|"+c+"|"+en,u,c,en,uz,base};WORDS.push(w);WID[w.id]=w}
ORDER.forEach(u=>{for(const c of ["t","p","pp","wf","wp"]){
  if(c==="wf")UNITS[u].wf.split("\n").forEach(line=>{const parts=line.split("|");const base=parts[0].split("=")[0];parts.forEach((p,i)=>addWord(u,c,p,i?base:null))});
  else UNITS[u][c].split("|").forEach(p=>addWord(u,c,p))}});
const DICT={t:{},p:{},pp:{},wp:{}};
WORDS.forEach(w=>{if(w.c!=="wf"){DICT[w.c][w.u+"|"+w.en]=w.uz;DICT[w.c][w.en]??=w.uz}});
const look=(c,u,key)=>DICT[c][u+"|"+key]??DICT[c][key]??"";
function meaning(u,form){
  const c=[form,form.replace(/ies$/,"y"),form.replace(/ied$/,"y"),form.replace(/s$/,""),form.replace(/es$/,""),form.replace(/d$/,""),form.replace(/ed$/,""),form.replace(/ing$/,""),form.replace(/ing$/,"e"),form.replace(/(.)\1(ed|ing)$/,"$1")];
  for(const x of c){const m=look("t",u,x);if(m)return m}return ""}
const family=(u,base)=>{for(const line of UNITS[u].wf.split("\n")){const m=line.split("|").map(p=>p.split("="));if(m.some(x=>x[0].replace("(ination)","")===base.toLowerCase()))return m}return []};

const ITEMS={},BANK={};
ORDER.forEach(u=>{BANK[u]={};for(const [k,src] of EXT){
  BANK[u][k]=EX[u][src].split("\n").map((line,i)=>{const a=line.split("|"),it={id:"x:"+u+":"+k+":"+i,u,k,text:a[0]};
    if(k==="t"){const [r,rb]=a[1].split(":"),[w,wb]=a[2].split(":");it.ans=[r];it.opts=[[r,rb||r],[w,wb||w]]}
    else{it.ans=a[1].split("/");if(k==="wf"){it.base=a[2];it.pos=a[3]}else it.key=a[2]}
    return ITEMS[it.id]=it})}});
const isGi=it=>it.k in GSKILL;
/* grammatika savollari: r — unitdagi qoida raqami */
const RULES={};
GORDER.forEach(u=>{BANK[u]={};RULES[u]=GR[u].r.split("\n").map(l=>{const [n,f,x,ex,q]=l.split("|");return{n,f:f.split("~"),x,ex:ex.split("~"),q:(q||"").split("~").filter(Boolean)}});
  for(const [k,src] of GEXT)BANK[u][k]=GR[u][src].split("\n").map((line,i)=>{
    const a=line.split("|"),it={id:"x:"+u+":"+k+":"+i,u,k,r:+a[a.length-1]-1};
    if(k==="ga"){it.text=a[0];it.ans=[a[1]];it.opts=[a[1],...a[2].split("/")].map(x=>[x,x])}
    else if(k==="gb"){it.text=a[0];it.ans=a[1].split("/");it.base=a[2]}
    else if(k==="gd"){it.first=a[0];it.text=a[1];it.ans=a[2].split("/");it.key=a[3]}
    else{const [en,uz]=a[0].split("=");it.ans=en.split(" // ");it.uz=uz;it.text="_";it.toks=mix(it.ans[0].replace(/[.?!]$/,"").split(" "),u*31+i*7);if(it.ans.some(x=>norm(x)===norm(it.toks.join(" "))))it.toks.reverse();it.end=it.ans[0].slice(-1)}
    return ITEMS[it.id]=it})});
/* har safar bir xil aralashadigan tartib: qoralama shu bilan tiklanadi */
function mix(a,seed){const o=a.map((w,i)=>[w,(Math.sin(seed*12.9+i*78.2)*43758.5%1+1)%1]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);return o.join(" ")===a.join(" ")?o.reverse():o}
/* generator savoli: id = g1:unit:tur:qoida:urug‘ */
/* «Ali Bobur bilan…» kabi gapda ikki odam o‘rin almashsa ham gap to‘g‘ri: ikkalasi qabul qilinadi */
function swaps(full,u){
  const out=[full],same=(a,b)=>norm(a).split(" ").sort().join(" ")===norm(b).split(" ").sort().join(" "),up=s=>s[0].toUpperCase()+s.slice(1);
  for(const g of u===34||u===26&&!/\b(is|are|was|were)\b/.test(full)?[GEN.who.flat()]:GEN.who){const re=new RegExp("\\b("+g.join("|")+")\\b(?!’s)","gi"),m=full.match(re);
    if(m&&m.length===2&&m[0].toLowerCase()!==m[1].toLowerCase()){let i=0;const x=up(full.replace(re,()=>m[1-i++].replace(/^(My|Our|The)\b/,w=>w.toLowerCase())));if(same(x,full)&&!/\b(Ali and Aziz|Lola and Madina)\b/.test(full))out.push(x)}}
  const y=full.replace(/\bAli and Aziz\b/,"Aziz and Ali").replace(/\bLola and Madina\b/,"Madina and Lola");if(y!==full)out.push(y);
  return out}
function genItem(id){
  if(ITEMS[id])return ITEMS[id];
  const [,us,k,rs,sd]=id.split(":"),u=+us,r=+rs,q=typeof GEN==="undefined"||!RULES[u]?null:GEN.make(u,k,r,+sd);if(!q)return null;
  const it={id,u,k,r,text:q.text,ans:q.ans};
  if(k==="ga")it.opts=[q.ans[0],...q.w].map(x=>[x,x]);else if(k==="gb")it.base=q.base;else if(k==="gd"){it.first=q.first;it.key=q.key}
  else{const [a,b=""]=q.text.split("_"),full=a+q.ans[0]+b;it.ans=swaps(full,u);it.text="_";it.end=full.slice(-1);it.toks=mix(full.replace(/[.?!]$/,"").split(" "),+sd%9973);if(norm(it.toks.join(" "))===norm(full))it.toks.reverse()}
  return ITEMS[id]=it}
const newSeed=()=>Math.floor(Math.random()*2**31);
/* so‘z ma’nosidan savol: m:unit:tur:so‘z raqami:urug‘ */
const MW={};
const wordsFor=(u,k)=>MW[u+k]??=k==="wf"
  ?UNITS[u].wf.split("\n").map(l=>l.split("|").map(p=>p.split("="))).flatMap(f=>f.slice(1).filter(x=>/^[a-z]+$/.test(x[0])&&f.every(y=>y===x||!sameSense(y[1],x[1]))).map(x=>({en:x[0],uz:x[1],base:f[0][0]})))
  :WORDS.filter(w=>w.u===u&&w.c===k).map(w=>{if(k==="t")return w;
    if(!/^[a-z’' -]+$/i.test(w.en)||/\b(sb|sth)\b/.test(w.en)||NOT[w.en])return null;
    const t=w.en.split(" ");if(t.length<2||k==="p"&&t.length!==2)return null;
    const i=k==="p"?1:k==="pp"?0:t.length-1;if(k!=="p"&&!PREPS.has(t[i])&&!["under","off","out","by"].includes(t[i]))return null;
    return{...w,gapText:t.map((x,j)=>j===i?"_":x).join(" "),a:t[i]}}).filter(Boolean);
const sameSense=(a,b)=>senses(a).some(z=>senses(b).includes(z));
function wordQ(id){
  if(ITEMS[id])return ITEMS[id];const [,us,k,n,sd]=id.split(":"),u=+us;if(!UNITS[u]||!VK.includes(k))return null;
  const w=wordsFor(u,k)[+n];if(!w)return null;const it={id,u,k};
  if(k==="t"){const o=mix(wordsFor(u,"t").filter(x=>x!==w&&!sameSense(x.uz,w.uz)),+sd).slice(0,2);const back=+sd>=1e6;/* yarmi inglizchadan o‘zbekchaga */
    it.text=`${back?w.en:cap1(w.uz)}: _`;it.ans=[back?w.uz:w.en];it.opts=[w,...o].map(x=>[back?x.uz:x.en,x.en])}
  else if(k==="wf"){it.text=`${cap1(w.uz)}: _`;it.ans=[w.en];it.base=w.base.toUpperCase()}
  else{it.text=w.gapText+` <span class="tr">(${w.uz})</span>`;it.ans=[w.a];it.key=w.en;
    for(const b of BANK[u][k])if(b.key===w.en)it.ans.push(...b.ans.filter(x=>x!==w.a))}
  return ITEMS[id]=it}
/* ibora qolipidan gap: v1:unit:tur:qator:urug‘ */
const VL=(u,k)=>typeof VGEN==="undefined"||typeof GEN==="undefined"||!VGEN[u]||!VGEN[u][k]?[]:VGEN[u][k].split("\n");
function wordGap(id){
  if(ITEMS[id])return ITEMS[id];const [,us,k,n,sd]=id.split(":"),u=+us,l=VL(u,k)[+n],w=l&&WORDS.filter(w=>w.u===u&&w.c===k)[+n];if(!w)return null;
  if(k==="wf"){const [base,ans,t]=l.split("|");return ITEMS[id]={id,u,k,key:ans,base,text:GEN.fill(t,+sd),ans:[ans]}}
  const [ans,t]=l.split("|");return ITEMS[id]={id,u,k,key:w.en,text:GEN.fill(t,+sd),ans:ans.split("/")}}
const cap1=s=>s[0].toUpperCase()+s.slice(1);
/* dars misollari ham mashq savoli bo‘ladi: x:unit:tur:e raqam */
ORDER.forEach(u=>{for(const k of ["p","pp","wp"]){const ws=WORDS.filter(w=>w.u===u&&w.c===k);BANK[u][k+"+"]=LESSON[u][k].split("\n").map((l,i)=>{
  const [en,uz]=cut(l),seg=[...en.matchAll(/\*([^*]+)\*/g)],s=k==="pp"?seg[0]:seg[seg.length-1],t=s[1].split(" "),w=k==="pp"?t[0]:t[t.length-1],at=k==="pp"?s.index+1:s.index+1+s[1].length-w.length;
  const same=BANK[u][k].filter(b=>b.key===ws[i].en).flatMap(b=>b.ans),it={id:`x:${u}:${k}:e${i}`,u,k,key:ws[i].en,text:(en.slice(0,at)+"_"+en.slice(at+w.length)).replace(/\*/g,"")+` <span class="tr">${uz}</span>`,ans:[...new Set([w.toLowerCase(),...same])]};
  return ITEMS[it.id]=it})}});

/* ---------- ko‘rilgan savollar: takrorlanmasin ---------- */
const SKEY="organ-seen-v1";let SEEN={};try{SEEN=JSON.parse(localStorage.getItem(SKEY))||{}}catch(e){}
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(36)};
const sign=it=>hash([it.first||"",it.text,it.ans[0]].join("|").toLowerCase());
const seenSet=key=>new Set((SEEN[key]||"").split(" "));
function markSeen(key,hs){const a=(SEEN[key]||"").split(" ").filter(x=>x&&!hs.includes(x)).concat(hs).slice(-1200);SEEN[key]=a.join(" ");
  try{localStorage.setItem(SKEY,JSON.stringify(SEEN))}catch(e){}}
/* tayyor ro‘yxatdan: avval ko‘rilmaganlari, tugasa eng oldin ko‘rilganlari */
function unseen(list,key,n){const a=(SEEN[key]||"").split(" "),at=it=>a.indexOf(sign(it));return shuffle(list.slice()).map(it=>[at(it),it]).sort((x,y)=>x[0]-y[0]).slice(0,n)}
function grammarSet(u,k,n){
  const key=u+"."+k,used=seenSet(key),out=[],have=new Set(),add=it=>{if(!it)return false;const h=sign(it);if(used.has(h)||have.has(h))return false;have.add(h);out.push(it);return true};
  for(const it of shuffle(BANK[u][k].slice())){if(out.length>=Math.ceil(n/5))break;add(it)}
  const rs=typeof GEN==="undefined"?[]:shuffle(GEN.rules(u,k).slice());
  for(let t=0;t<n*30&&out.length<n&&rs.length;t++)add(genItem(`g1:${u}:${k}:${rs[t%rs.length]}:${newSeed()}`));
  if(out.length<n)unseen(BANK[u][k].filter(it=>!out.includes(it)),key,n-out.length).forEach(x=>out.push(x[1]));
  return shuffle(out)}
function wordSet(u,k,n){
  const key=u+"."+k,sent=BANK[u][k].concat(BANK[u][k+"+"]||[]),lines=VL(u,k);
  if(lines.length){/* har ibora navbat bilan, gap har safar yangi */
    const used=seenSet(key),out=[],have=new Set();
    unseen(sent,key,Math.ceil(n*.3)).forEach(([p,it])=>{const w=it.key||it.ans[0];if(p<0&&!have.has(w)){have.add(w);out.push(it)}});
    const order=shuffle(lines.map((_,i)=>i));
    for(let t=0;t<200&&out.length<n;t++){const it=wordGap(`v1:${u}:${k}:${order[t%order.length]}:${newSeed()}`),h=it&&sign(it);if(!it||used.has(h)||have.has(h)||t<order.length&&have.has(it.key))continue;have.add(h);out.push(it)}
    return shuffle(out)}
  const mean=wordsFor(u,k).map((_,i)=>wordQ(`m:${u}:${k}:${i}:${k==="t"?newSeed()%1e6:0}`));
  if(k==="t")wordsFor(u,k).forEach((_,i)=>mean.push(wordQ(`m:${u}:t:${i}:${newSeed()%1e6+1e6}`)));
  const a=unseen(sent,key,n),b=unseen(mean,key,n),fresh=x=>x.filter(y=>y[0]<0).length;
  let ns=Math.min(fresh(a),Math.ceil(n*.6));let nm=Math.min(fresh(b),n-ns);ns=Math.min(fresh(a),n-nm);
  const got=a.slice(0,ns).concat(b.slice(0,nm)),rest=a.slice(ns).concat(b.slice(nm)).sort((x,y)=>x[0]-y[0]);
  return shuffle(got.concat(rest).slice(0,n).map(x=>x[1]))}
function takeSet(u,k,n){const s=(isG(u)?grammarSet:wordSet)(u,k,n);markSeen(u+"."+k,s.map(sign));return s}
function freshItems(us,k,n){if(us.length===1)return takeSet(us[0],k,n);
  const count={};for(let i=0,o=shuffle(us.slice());i<n;i++){const u=o[i%o.length];count[u]=(count[u]||0)+1}
  return shuffle(Object.entries(count).flatMap(([u,c])=>takeSet(+u,k,c)))}

const extOf=u=>isG(u)?GEXT:EXT;
const groupOf=u=>u==="all"?ORDER:u==="gram"?GORDER:[u];
const wordItem=w=>({id:"w:"+w.id,u:w.u,k:"w",word:w,text:w.uz+" — _",ans:[w.en]});
const itemOf=id=>id.startsWith("g1:")?genItem(id):id.startsWith("m:")?wordQ(id):id.startsWith("v1:")?wordGap(id):id.startsWith("x:")?ITEMS[id]:WID[id.slice(2)]?wordItem(WID[id.slice(2)]):null;

/* ---------- holat va saqlash ---------- */
const KEY="destb1-cards-v1";
const EMPTY=()=>({step:{},pass:{},read:{},known:{},st:{},miss:{},err:{},days:{},best:{},resetAt:0});
let S=Object.assign({dir:"en",mode:"learn",hide:false,last:1,sound:true},EMPTY());
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
FX.sound(S.sound);
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const save=()=>{local();sync.later()};
const has=key=>S.known[key]>0;
const know=key=>{S.known[key]=Date.now()};
const unknow=key=>{if(S.known[key]>0)S.known[key]=-Date.now()};
const day=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function streak(){const d=new Date();let n=0;if(!S.days[day(d)])d.setDate(d.getDate()-1);while(S.days[day(d)]){n++;d.setDate(d.getDate()-1)}return n}
function record(u,k,ok,missId,err){
  const c=S.st[u+"."+k]||(S.st[u+"."+k]=[0,0]);c[ok?0:1]++;
  const d=day();S.days[d]=(S.days[d]||0)+1;
  if(missId){const m=S.miss[missId];
    if(!ok)S.miss[missId]=[(m?m[0]:0)+1,0,Date.now()];
    else if(m&&m[0]>0)S.miss[missId]=m[1]+1>=2?[0,m[1]+1,Date.now()]:[m[0],m[1]+1,Date.now()]}
  if(!ok&&err)S.err[err]=(S.err[err]||0)+1;
  if(S.days[d]===GOAL){toast("Bugungi maqsad bajarildi: "+GOAL+" ta javob");FX.sfx.win()}
  save()}

/* hisobga sinxronlash (db) */
const sync=(()=>{
  let ref=null,ready=false,last="",timer=0,job=Promise.resolve(),state="local";
  const stable=o=>JSON.stringify(o,(k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
  const pick=()=>({read:S.read,known:S.known,st:S.st,miss:S.miss,err:S.err,days:S.days,best:S.best,resetAt:S.resetAt||0});
  const join=(a={},b={},f)=>{const o=Object.assign({},a);for(const k in b)o[k]=k in o?f(o[k],b[k],k):b[k];return o};
  function merge(a,b){
    const r=Math.max(a.resetAt||0,b.resetAt||0);
    if((a.resetAt||0)<r)a=EMPTY();if((b.resetAt||0)<r)b=EMPTY();
    return{resetAt:r,read:join(a.read,b.read,Math.max),
      known:join(a.known,b.known,(x,y)=>Math.abs(y)>Math.abs(x)?y:x),
      st:join(a.st,b.st,(x,y)=>y[0]+y[1]>x[0]+x[1]?y:x),
      miss:join(a.miss,b.miss,(x,y)=>y[2]>x[2]?y:x),
      err:join(a.err,b.err,Math.max),days:join(a.days,b.days,Math.max),
      best:join(a.best,b.best,(x,y,k)=>k[0]==="m"?Math.min(x,y):Math.max(x,y))}}
  const show=s=>{state=s;const el=$("sync");if(el)el.textContent=text()};
  const text=()=>({local:"Natija shu qurilmada saqlanadi.",ok:"Natija hisobingizda saqlanadi va boshqa qurilmangizda ham ochiladi.",wait:"Hisobingizga hozircha ulanib bo‘lmadi. Natija shu qurilmada saqlanyapti.",err:"Hisobga saqlab bo‘lmadi. Natija shu qurilmada turibdi."}[state]);
  const empty=c=>!["known","st","days","read"].some(k=>Object.keys(c[k]).length)&&!c.resetAt;
  function later(){if(!ref||!ready)return;clearTimeout(timer);timer=setTimeout(push,8000)}
  /* hisobdagi natijani qurilmadagisi bilan birlashtiradi */
  async function pull(fresh){
    const mine=ref,remote=await mine.load();if(ref!==mine)return;
    if(fresh)S.resetAt=remote&&remote.resetAt||0;/* egasiz qurilmadagi “o‘chirish” hisobga tegmaydi */
    if(remote){const before=stable(pick());Object.assign(S,merge(pick(),remote));local();last=stable(remote);
      if(stable(pick())!==before&&true)redraw()}
    ready=true}
  /* true: hammasi saqlangan, false: saqlanmagan yoki hisobga ulanmagan */
  function push(){clearTimeout(timer);if(!ref)return Promise.resolve(false);return job=job.then(run,run)}
  async function run(){
    const mine=ref;if(!mine)return true;
    try{
      if(!ready)await pull(false);
      for(let i=0;i<4&&ref===mine;i++){
        const cur=pick(),blob=stable(cur);if(blob===last||empty(cur)){show("ok");return true}
        if(await mine.save(cur)){last=blob;show("ok")}else await pull(false)}
      return ref!==mine||stable(pick())===last
    }catch(e){if(ref===mine)show(ready?"err":"wait");return false}}
  async function attach(r,fresh,done){clearTimeout(timer);ref=r;ready=false;last="";try{await pull(fresh)}catch(e){show("wait");ref=null;throw e}done();await push()}
  return{later,text,attach,live:()=>!!ref,flush:push,fail:()=>show("wait"),detach:()=>{clearTimeout(timer);ref=null;ready=false;last="";show("local")}}})();

/* ---------- umumiy ---------- */
let unit=null,page="home",cat="all",queue=[],size=0,quiz=null,typ=null,X=null,M=null,timer=null,clock=null,find="",pending=null,combo=0,lastUnit=null;
const canSpeak="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
function speak(t){if(!canSpeak)return;const u=new SpeechSynthesisUtterance(t.replace("(isement)","").replace("(ination)","ination").replace(/\bsb\b/g,"somebody").replace(/\bsth\b/g,"something").replace(/[()]/g,"").replace(/\//g," or "));u.lang="en-GB";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),2600)}
function hit(el,ok){
  if(ok){combo++;if(combo===5)PLAY.did("combo");FX.sfx.right(combo)}
  else{combo=0;FX.sfx.wrong();if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}}}
const pool=()=>WORDS.filter(w=>(unit==="all"||w.u===unit)&&(cat==="all"||w.c===cat));
const front=w=>S.dir==="en"?w.en:w.uz;
const back=w=>S.dir==="en"?w.uz:w.en;
const K=w=>S.dir==="en"?w.id:w.id+"|uz";
const learned=w=>has(w.id)||has(w.id+"|uz");
const pct=list=>100*list.filter(learned).length/list.length;
function totals(filter){let r=0,w=0;for(const key in S.st){const [u,k]=key.split(".");if(filter&&!filter(+u,k))continue;r+=S.st[key][0];w+=S.st[key][1]}return{r,w,n:r+w,p:r+w?Math.round(100*r/(r+w)):null}}
/* grammatika uniti 5 qadam: dars va to‘rtta mashq (70% dan) */
const gsteps=u=>(S.read[u]?1:0)+GK.filter(k=>(S.best["x"+u+k]||0)>=70).length;
const prog=u=>isG(u)?20*gsteps(u):pct(WORDS.filter(w=>w.u===u));
const missList=()=>Object.entries(S.miss).filter(([id,m])=>m[0]>0&&itemOf(id)).sort((a,b)=>b[1][0]-a[1][0]||b[1][2]-a[1][2]);
/* mashq oxirida qizil ruchkada chiziladigan baho; 50% dan past natijaga qo‘yilmaydi */
const DIGIT={5:"M62 27H41l-4 23c13-8 29-1 27 15-3 16-22 19-32 8",4:"M53 25L31 59h38M59 45v38",3:"M36 31c10-11 28-5 24 9-3 9-12 10-14 10 12 0 22 8 16 20-6 14-24 13-30 3"};
const gradeMark=p=>{const g=p>=90?5:p>=70?4:p>=50?3:0;return g?`<svg class="grade" viewBox="0 0 100 100" role="img" aria-label="Baho: ${g}"><path pathLength="1" d="${DIGIT[g]}"/><path class="loop" pathLength="1" d="M76 19c22 20 15 70-26 72C8 92 2 45 27 20 45 3 75 9 86 31"/></svg>`:""};
const ring=(p,label,cls="")=>`<svg class="ring ${cls}" viewBox="0 0 100 100" role="img" aria-label="${Math.round(p)} foiz"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42" pathLength="100" style="--p:${Math.max(0,Math.min(100,p))}"/></svg><b>${label}</b>`;
const soundBtn=()=>`<button class="btn icon" data-a="sound" aria-label="${S.sound?"Ovozni o‘chirish":"Ovozni yoqish"}">${S.sound?SND:MUTE}</button>`;

/* ---------- bosh sahifa ---------- */
const VIEWS=[["path","Tartib bilan"],["gram","Grammatika"],["vocab","So‘zlar"]];
const unitRow=(u,i=0)=>{const p=prog(u),a=totals(x=>x===u);
  return `<a class="urow u ${p>=100?"full":""}" style="--h:${hue(u)};--i:${i}" href="#unit-${u}" data-u="${u}">${icon(u)}<span class="ut"><b><em>${u}</em> ${nameOf(u)}</b><small>${isG(u)?"Grammatika":"So‘zlar"} · ${uzOf(u)}${a.n?` · aniqlik ${a.p}%`:""}</small><span class="meter"><i style="width:${p}%"></i></span></span><span class="go2" aria-hidden="true">${p>=100?TICK:"›"}</span></a>`};
function drawPath(){
  const v=S.view||"path",el=$("path"),now=stageOf(nextUnit());
  document.querySelectorAll("[data-a=view]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));
  el.className=v==="path"?"path":"flat";
  if(v!=="path"){el.innerHTML=(v==="gram"?GORDER:ORDER).map((u,i)=>unitRow(u,Math.min(i,10))).join("");return}
  el.innerHTML=ORDER.map((u3,i)=>{const n=i+1,us=ALL.filter(u=>stageOf(u)===n),p=us.reduce((s,u)=>s+prog(u),0)/us.length;
    return `<details class="stage u ${n===now?"now":""} ${p>=100?"full":""}" id="st${n}" style="--h:${hue(u3)};--i:${Math.min(i,10)}" ${n===now?"open":""}><summary><span class="node" style="--p:${p}"><b>${n}</b></span><span class="ut"><b>${UNITS[u3].name}</b><small>Unit ${us[0]}–${us[us.length-1]} · ${us.filter(isG).map(u=>GR[u].g).join(", ")} · ${Math.round(p)}%</small></span></summary><div class="srows">${us.map(unitRow).join("")}</div></details>`}).join("");
}
/* oxirgi ochilgan dars: bosh sahifadagi “Davom etish” */
const LAST="organ-last-v1",visit=(h,t,s)=>{try{localStorage.setItem(LAST,JSON.stringify({h,t,s}))}catch(e){}};
function resume(){let l=null;try{l=JSON.parse(localStorage.getItem(LAST))}catch(e){}
  if(l&&!l.h.startsWith("#unit-"))return l;if(!l&&!totals().n&&!Object.keys(S.read).length&&!Object.keys(S.known).length)return null;
  const n=nextUnit();return{h:"#unit-"+n+(n===S.last?"/"+(isG(n)&&!["learn","ex","list"].includes(S.mode)?"learn":S.mode):""),t:`Unit ${n}: ${nameOf(n)}`,s:"Destination B1"}}
/* ochiq turgan bosh sahifa yoki kitob sahifasini joyida yangilaydi */
function redraw(){if(unit!==null)return false;if(page==="home")renderHome(true);else if(page==="part"&&location.hash===COURSE)renderCourse(true);else return false;return true}
/* tartib bo‘yicha birinchi tugallanmagan unit, avval oxirgi ochilgani */
function nextUnit(){if(prog(S.last)<100)return S.last;const i=ALL.indexOf(S.last);return ALL.slice(i+1).concat(ALL).find(u=>prog(u)<100)||1}
function renderHome(quiet){
  const me=ACC.me(),staff=me&&me.role!=="student",go1=resume(),all=totals(),today=S.days[day()]||0,wait=me?CLS.tally():0;
  const main=staff?["#vazifalar",wait?`Ishlarni tekshirish (${wait})`:"Guruhlarim"]:go1?[go1.h,"Davom etish"]:["#kutubxona","Kitob tanlash"];
  app.innerHTML=`<div class="${quiet?"quiet":""}"><header class="hero home ${go1&&!staff?"last":""}"><div class="in">
    <div class="brand"><span>O‘rgan</span><div>${soundBtn()}${ACC.badge()}</div></div>
    <div class="htop">
      ${go1&&!staff?`<a class="lastc" href="${go1.h}" aria-hidden="true" tabindex="-1">${LIB.coverOf(go1.h)}</a>`:""}
      <div class="htx"><h1>${me?`Salom, <span class="nm">${esc(me.name)}</span>!`:"Ingliz tilini kitobdan o‘rganing"}</h1>
      <p>${staff?"Guruhlaringizga vazifa bering, ishlarni tekshiring va natijalarni kuzating.":go1?`<b>${esc(go1.t)}</b><br>${esc(go1.s)}`:"Tanish kitoblar bo‘yicha qisqa dars va mashqlar. Boshlash bepul."}</p></div>
    </div>
    <div class="cta"><a class="btn signal" href="${main[0]}">${main[1]}</a><button class="btn" id="install" data-a="install">Ilovani o‘rnatish</button></div>
    ${go1||staff?"":LIB.fan()}
  </div></header>
  <main class="in">
    ${staff?"":go1||me?`<section class="stats" aria-label="Bugungi natija">
      <div class="stat"><div class="mini">${ring(100*today/GOAL,"")}</div><div><b data-n="${today}">${today}</b><small>bugun, maqsad ${GOAL}</small></div></div>
      <div class="stat"><div><b data-n="${streak()}">${streak()}</b><small>kunlik seriya</small></div></div>
      <div class="stat"><div id="hweek"><b>${all.n?all.p+"%":"–"}</b><small>aniqlik</small></div></div>
    </section>`:`<ol class="steps3"><li style="--i:0"><span>1</span><b>Kitob tanlang</b><small>O‘z darajangizga mosini</small></li><li style="--i:1"><span>2</span><b>Mashq qiling</b><small>Xatoingiz tushuntiriladi</small></li><li style="--i:2"><span>3</span><b>Bellashing</b><small>Guruhingiz reytingida</small></li></ol>`}
    ${staff?"":PLAY.homeBox()}
    <div class="hcards">${me?`<a class="hcard u" style="--h:214" href="#vazifalar"><span><b>Vazifalar</b><small id="htodo">${todoText(wait,staff)}</small></span><span class="arr" aria-hidden="true">›</span></a>`:""}<div id="hrank"></div><div id="hprem"></div></div>
    <div class="uhd"><h2 class="h">Kitoblar</h2><a class="allb" href="#kutubxona">Hammasi ›</a></div>
    <div class="covers">${LIB.covers()}</div>
    ${staff?"":PLAY.homeGames()}
    <div class="foot"><span id="sync">${sync.text()}</span></div>
  </main></div>`;
  showInstall();if(!quiet)app.querySelectorAll("[data-n]").forEach(el=>FX.count(el,+el.dataset.n,""));RANK.home();if(!staff)PLAY.homePremium()}
const todoText=(n,staff)=>n?staff?`${n} ta ish tekshirishni kutyapti`:`${n} ta vazifa kutyapti`:staff?"Guruhlar va topshirilgan ishlar":"Ustozingiz bergan ishlar";

/* ---------- Destination B1 sahifasi: kutubxonadagi kitoblardan biri ---------- */
const COURSE="#qism-destination-b1";
let courseTools="";
function renderCourse(quiet,extra=courseTools){courseTools=extra;
  const total=WORDS.filter(learned).length,next=nextUnit(),nm=next===S.last?"/"+(isG(next)&&!["learn","ex","list"].includes(S.mode)?"learn":S.mode):"";
  const all=totals(),miss=missList().length,gdone=GORDER.filter(u=>prog(u)>=100).length;
  app.innerHTML=`<div class="${quiet?"quiet":""}"><header class="hero course u" style="--h:${COVERS.hue("destination-b1")}"><div class="in">
    <div class="brand"><a class="btn ghost small" href="#kutubxona">← Kutubxona</a><div><span class="count">${total} / ${WORDS.length} so‘z</span>${soundBtn()}${ACC.badge()}</div></div>
    <div class="htop">${COVERS.img("destination-b1","","lg")}<div class="htx"><h1>Destination B1</h1>
    <p>${ALL.length} ta unit: ${GORDER.length} ta grammatika va ${ORDER.length} ta lug‘at. Qisqa dars, keyin mashq. Javobingiz darhol tekshiriladi, xatolaringiz tushuntiriladi.</p></div></div>
    <div class="cta">${total||all.n||Object.keys(S.read).length?`<a class="btn signal" href="#unit-${next}${nm}">Davom etish: Unit ${next}</a>`:'<button class="btn signal" data-a="first">Boshlash: Unit 1</button>'}</div>
    <nav class="route" aria-label="Bosqichlar yo‘li">${ORDER.map((u,i)=>{const us=ALL.filter(x=>stageOf(x)===i+1),p=us.reduce((s,x)=>s+prog(x),0)/us.length;return `<button class="stop ${p>=100?"full":""} ${i+1===stageOf(next)?"now":""}" style="--i:${i}" data-a="stage" data-n="${i+1}" aria-label="${i+1}-bosqich, ${Math.round(p)}% bajarilgan"><i style="--p:${p}"></i>${i+1}</button>`}).join("")}</nav>
  </div></header>
  <main class="in">${extra}
    <div class="uhd"><h2 class="h">Unitlar</h2><p class="hint">Har bosqichda 2 ta grammatika va 1 ta lug‘at uniti bor.</p></div>
    <div class="seg" role="group" aria-label="Unitlarni saralash">${VIEWS.map(([v,n])=>`<button data-a="view" data-v="${v}">${n}</button>`).join("")}</div>
    <div id="path"></div>
    <h2 class="h">Takrorlash</h2>
    <section class="quick">
      <a class="tile" style="--h:214" href="#unit-gram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/></svg><b>Aralash grammatika</b><small>${gdone}/${GORDER.length} unit tugagan</small></a>
      <a class="tile" style="--h:32" href="#unit-all"><svg viewBox="0 0 24 24" aria-hidden="true">${IC.all}</svg><b>Aralash so‘zlar</b><small>${total}/${WORDS.length} yodlangan</small></a>
      <button class="tile" style="--h:172" data-a="quick" data-m="match"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L5 14h6l-1 8 9-12h-6z"/></svg><b>Juftlash</b><small>${S.best.m?"Rekord "+S.best.m+" soniya":"Vaqtga qarshi o‘yin"}</small></button>
      <a class="tile" style="--h:354" href="#xatolar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 108-8 8 8 0 00-6 3M5 3v4h4"/></svg><b>Xatolarim</b><small>${miss?miss+" ta ustida ishlash kerak":"Hozircha yo‘q"}</small></a>
      <a class="tile" style="--h:262" href="#tahlil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V11M12 20V4M19 20v-6"/></svg><b>Tahlil</b><small>Nimani ko‘p ishlash kerak</small></a>
    </section>
    <input class="search" type="search" id="all-q" placeholder="So‘z yoki mavzuni qidiring…" aria-label="So‘z yoki mavzu qidirish">
    <div id="found"></div>
    <div class="foot"><span id="sync">${sync.text()}</span><button class="link" data-a="reset">Natijani o‘chirish</button></div>
  </main></div>`;
  drawPath();
  $("all-q").oninput=e=>{const flat=s=>s.toLowerCase().replace(/['`’‘]/g,""),q=flat(e.target.value.trim());
    if(q.length<2){$("found").innerHTML="";return}
    const topics=GORDER.filter(u=>flat(nameOf(u)+" "+uzOf(u)+" "+RULES[u].map(r=>r.n).join(" ")).includes(q));
    const hits=WORDS.filter(w=>flat(w.en+" "+w.uz).includes(q)).sort((a,b)=>b.en.toLowerCase().startsWith(q)-a.en.toLowerCase().startsWith(q));
    $("found").innerHTML=(topics.length?`<div class="flat">${topics.map(u=>unitRow(u)).join("")}</div>`:"")+(hits.length?`<div class="list">${hits.slice(0,30).map(w=>`<div class="row u" style="--h:${hue(w.u)}"><span class="en">${w.en}</span><span>${w.uz}</span><a class="gl" href="#unit-${w.u}/list" data-a="goto" data-w="${w.en}">Unit ${w.u}</a></div>`).join("")}</div>${hits.length>30?`<p class="hint">Yana ${hits.length-30} ta natija bor. Aniqroq yozing.</p>`:""}`:topics.length?"":"<p>Hech narsa topilmadi.</p>")};
}

/* ---------- unit sahifasi ---------- */
function renderUnit(){
  const all=unit==="all"||unit==="gram",g=isG(unit),i=ALL.indexOf(unit),prev=ALL[i-1],nxt=ALL[i+1];
  app.innerHTML=`<header class="uhead u" style="--h:${hue(unit)}"><div class="in">
    <div class="nav"><a class="btn" href="${COURSE}">← Unitlar</a><div>${soundBtn()}${!all&&prev?`<a class="btn" href="#unit-${prev}" aria-label="Oldingi unit">‹ ${prev}</a>`:""}${!all&&nxt?`<a class="btn" href="#unit-${nxt}" aria-label="Keyingi unit">${nxt} ›</a>`:""}</div></div>
    <div class="title">${icon(unit)}<div><h1 class="${g&&!all?"long":""}">${nameOf(unit)}</h1><p>${all?(g?"28 ta grammatika mavzusi":"Barcha lug‘at unitlari"):`Unit ${unit} · ${uzOf(unit)}`}</p></div></div>
    <div class="info"><span class="meter"><i id="um"></i></span><span id="uc"></span></div>
  </div></header>
  <main class="in u" style="--h:${hue(unit)}">
    <div class="tabs ${g?"few":""}" role="group" aria-label="Mashq turi" ${unit==="gram"?"hidden":""}>${(g?[["learn","Dars"],["ex","Mashqlar"],["list","Qisqacha"]]:[["learn","Dars"],["card","Kartochka"],["ex","Mashqlar"],["test","Test"],["write","Yozish"],["match","Juftlash"],["list","Ro‘yxat"]]).map(([m,n])=>`<button data-a="mode" data-m="${m}">${n}</button>`).join("")}</div>
    <div class="chips" id="chips"></div>
    <section id="view"></section>
  </main>`;
  renderView();
}
function head(){
  if(!$("um"))return;
  if(isG(unit)){const us=groupOf(unit),n=us.reduce((s,u)=>s+gsteps(u),0),t=5*us.length;$("um").style.width=100*n/t+"%";$("uc").textContent=`${n} / ${t} qadam`;return}
  const list=WORDS.filter(w=>unit==="all"||w.u===unit),k=list.filter(learned).length;
  $("um").style.width=100*k/list.length+"%";$("uc").textContent=`${k} / ${list.length} yodlandi`;
}
function chips(){
  const el=$("chips");el.hidden=isG(unit)||S.mode==="ex"||S.mode==="learn";if(el.hidden)return;
  const base=WORDS.filter(w=>unit==="all"||w.u===unit);
  el.innerHTML=[["all","Hammasi"],["t","Asosiy"],["p","Phrasal verbs"],["pp","Predlogli"],["wf","So‘z yasalishi"],["wp","Word patterns"]].map(([c,n])=>`<button data-a="cat" data-c="${c}" aria-pressed="${cat===c}">${n} ${c==="all"?base.length:base.filter(w=>w.c===c).length}</button>`).join("")
    +(["card","test","match"].includes(S.mode)?`<button class="dir" data-a="dir">${S.dir==="en"?"EN → UZ":"UZ → EN"} ⇄</button>`:"");
}
function renderView(){
  clearTimeout(timer);clearInterval(clock);head();chips();
  $("view").className=S.mode==="learn"?"wide":"";
  const tabs=document.querySelector(".tabs");
  tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===S.mode));
  const on=tabs.querySelector('[aria-pressed="true"]');if(on)tabs.scrollLeft=on.offsetLeft-tabs.clientWidth/2+on.clientWidth/2;
  (isG(unit)?{learn:renderGram,ex:renderEx,list:renderSheet}:{learn:renderLearn,card:renderCard,ex:renderEx,test:renderTest,write:renderWrite,match:renderMatch,list:renderList})[S.mode]();
}
const tag=w=>`<span class="tag">Unit ${w.u} · ${CATS[w.c]}</span>`;
const baseHint=w=>w.base?`<span class="hint">${w.base} so‘zidan</span>`:"";

/* kartochka */
function newBatch(){let b=pool().filter(w=>!has(K(w)));if(unit==="all")shuffle(b);b=b.slice(0,10);size=b.length;queue=shuffle(b)}
function renderCard(){
  const view=$("view"),list=pool(),left=list.filter(w=>!has(K(w))).length;
  if(!queue.length){
    view.innerHTML=left
      ?`<div class="panel pop"><h2>To‘plam yodlandi</h2><p>Yana ${left} ta so‘z qoldi.</p><button class="btn signal" data-a="batch">Keyingi ${Math.min(10,left)} ta</button><button class="btn" data-a="mode" data-m="ex">Mashqlarda sinab ko‘ring</button></div>`
      :`<div class="panel pop"><h2>Bu bo‘limni tugatdingiz</h2><p>${list.length} ta so‘zning hammasi yodlandi. Endi Mashqlar yoki Yozish bilan tekshiring.</p><button class="btn" data-a="redo">Qayta boshlash</button></div>`;
    return}
  const w=queue[0],done=size-queue.length;
  view.innerHTML=`<div class="info"><span>To‘plam ${done}/${size}</span><span class="meter"><i style="width:${100*done/size}%"></i></span><span>${left} ta qoldi</span></div>
  <div class="deck u" style="--h:${hue(w.u)}">${queue.length>2?"<span class='under two'></span>":""}${queue.length>1?"<span class='under'></span>":""}
  <div class="flip" data-a="flip" role="button" tabindex="0" aria-label="Kartochkani aylantirish">
    <div class="inner">
      <div class="face">${tag(w)}<span class="word">${front(w)}</span>${baseHint(w)}<span class="tip">Bosing: javob. Suring: o‘ngga bildim, chapga bilmadim</span></div>
      <div class="face backf" aria-hidden="true">${tag(w)}<span class="hint">${front(w)}</span><span class="ans">${back(w)}</span></div>
    </div>
    <span class="stamp good">Bildim</span><span class="stamp bad">Bilmadim</span>
  </div></div>
  <div class="actions"><button class="btn no" data-a="again">Bilmadim</button>
  <button class="btn say" data-a="say" aria-label="Talaffuzni tinglash" ${canSpeak&&S.dir==="en"?"":"hidden"}>${SPK}</button>${canSpeak&&S.dir==="en"?"":"<span></span>"}
  <button class="btn yes" data-a="know">Bildim</button></div>`;
  swipe(view.querySelector(".flip"));
}
function swipe(card){
  let x0=null,dx=0;
  card.onpointerdown=e=>{x0=e.clientX;dx=0;card._drag=false};
  card.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;
    if(Math.abs(dx)>10){if(!card._drag){card._drag=true;try{card.setPointerCapture(e.pointerId)}catch(_){}}
      card.style.transition="none";card.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;
      card.style.setProperty("--yes",Math.max(0,Math.min(1,dx/90)));card.style.setProperty("--nah",Math.max(0,Math.min(1,-dx/90)))}};
  const end=()=>{if(x0===null)return;x0=null;setTimeout(()=>{card._drag=false},80);
    if(card._drag&&Math.abs(dx)>90){mark(dx>0);return}
    card.style.transition="";card.style.transform="";card.style.setProperty("--yes",0);card.style.setProperty("--nah",0)};
  card.onpointerup=end;card.onpointercancel=()=>{dx=0;end()};
}
function flip(){const f=document.querySelector(".flip");if(!f||f._drag)return;const on=f.classList.toggle("on");FX.sfx.flip();
  f.querySelectorAll(".face")[0].setAttribute("aria-hidden",on);f.querySelector(".backf").setAttribute("aria-hidden",!on);
  if(canSpeak&&S.dir!=="en"){const s=document.querySelector(".say");s.hidden=!on;s.nextElementSibling.hidden=on}}
let flying=false;
function mark(ok){
  const card=document.querySelector(".flip");if(!queue.length||flying||!card)return;
  hit(card.closest(".deck"),ok);
  const go=()=>{flying=false;const w=queue.shift();if(!w)return;
    if(ok)know(K(w));else queue.splice(Math.min(3,queue.length),0,w);
    record(w.u,w.c,ok,"w:"+w.id,ok?null:"meaning");renderView()};
  if(FX.reduce){go();return}
  flying=true;card.style.transition="transform .28s ease-in,opacity .28s";card.style.transform=`translateX(${ok?"":"-"}120%) rotate(${ok?"":"-"}14deg)`;card.style.opacity="0";
  timer=setTimeout(go,260);
}

/* test */
function newTest(){quiz={items:shuffle(pool().slice()).slice(0,10),i:0,score:0,wrong:[],picked:null};options()}
function options(){const w=quiz.items[quiz.i];if(!w)return;
  const seen=new Set([back(w)]),out=[w];
  for(const x of shuffle(pool().filter(x=>x.c===w.c)).concat(shuffle(WORDS.filter(x=>x.c===w.c)))){if(out.length===4)break;if(!seen.has(back(x))&&front(x)!==front(w)){seen.add(back(x));out.push(x)}}
  quiz.opts=shuffle(out)}
function result(r,again){const n=r.items.length,p=100*r.score/n;
  return `<div class="panel pop"><div class="outcome"><div class="score">${ring(p,`${r.score}/${n}`,p>=80?"great":"")}</div>${gradeMark(p)}</div><h2>${p===100?"Mukammal!":p>=80?"Zo‘r natija":p>=50?"Yaxshi, yana biroz":"Takrorlash kerak"}</h2>${unit!=="all"?'<button class="btn" data-a="mode" data-m="learn">Darsda tushuntirishini o‘qish</button>':""}${r.wrong.length?`<p class="hint">Qayta ko‘rib chiqing:</p>${r.wrong.map(w=>`<p><b>${w.en}</b>: ${w.uz}</p>`).join("")}`:""}<button class="btn signal" data-a="${again}">Yana 10 ta</button></div>`}
function celebrate(r){if(r.done)return;r.done=true;if(r.score/r.items.length>=.8){FX.sfx.win()}}
function renderTest(){
  if(!quiz)newTest();
  const view=$("view");
  if(quiz.i>=quiz.items.length){view.innerHTML=result(quiz,"retest");celebrate(quiz);return}
  const w=quiz.items[quiz.i],p=quiz.picked;
  view.innerHTML=`<div class="info"><span>Savol ${quiz.i+1}/${quiz.items.length}</span><span class="meter"><i style="width:${100*quiz.i/quiz.items.length}%"></i></span><span>To‘g‘ri: ${quiz.score}</span></div>
  <div class="q u ${p===null?"slide":""}" style="--h:${hue(w.u)}">${tag(w)}<span class="word">${front(w)}</span></div>
  <div class="opts">${quiz.opts.map((o,i)=>`<button data-a="pick" data-i="${i}" style="--i:${i}" ${p!==null?"disabled":""} class="${p===null?"slide":o===w?"right":i===p?"wrong":""}">${back(o)}</button>`).join("")}</div>
  ${p!==null&&quiz.opts[p]!==w?'<button class="btn signal center" data-a="tnext">Keyingi savol</button>':""}`;
}
function testNext(){quiz.i++;quiz.picked=null;options();renderView()}
function pickTest(b){
  if(quiz.picked!==null)return;
  const w=quiz.items[quiz.i];quiz.picked=+b.dataset.i;const ok=quiz.opts[quiz.picked]===w;
  if(ok)quiz.score++;else{quiz.wrong.push(w);unknow(K(w));newBatch()}
  record(w.u,w.c,ok,"w:"+w.id,ok?null:"meaning");renderView();
  hit(document.querySelector(`.opts [data-i="${quiz.picked}"]`),ok);
  if(ok)timer=setTimeout(testNext,850);
}

/* javob tekshirish */
function variants(en){
  const out=new Set();
  [en.replace(/[()]/g,""),en.replace(/\([^)]*\)/g,""),en.replace(/-/g," ")].forEach(s=>{
    let list=[""];
    s.trim().split(/\s+/).forEach(tok=>{
      let alts=tok.includes("/")?tok.split("/").concat(tok):[tok];
      if(tok==="sb")alts=["sb","somebody","someone",""];
      if(tok==="sth")alts=["sth","something",""];
      list=list.flatMap(p=>alts.map(a=>p+" "+a))});
    list.forEach(x=>out.add(norm(x)))});
  return out}
function dist(a,b){const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++){if(!i){d[0][j]=j;continue}
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}}return d[a.length][b.length]}
const typo=(v,c)=>c.length>=4&&dist(v,c)<=(c.length>=7?2:1);
function diff(mine,right){
  const a=mine,b=right,t=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)t[i][j]=a[i].toLowerCase()===b[j].toLowerCase()?t[i+1][j+1]+1:Math.max(t[i+1][j],t[i][j+1]);
  let i=0,j=0,x="",y="";
  while(i<a.length||j<b.length){
    if(i<a.length&&j<b.length&&a[i].toLowerCase()===b[j].toLowerCase()){x+=esc(a[i]);y+=esc(b[j]);i++;j++}
    else if(j<b.length&&(i>=a.length||t[i][j+1]>=t[i+1][j])){y+=`<ins>${esc(b[j])}</ins>`;j++}
    else{x+=`<del>${esc(a[i])}</del>`;i++}}
  return `<span class="diff">Siz: ${x} → To‘g‘ri: ${y}</span>`}
/* qisqartma va to‘liq shakl teng: didn’t = did not, he’s = he is / he has */
function forms(v){
  let s=v.replace(/\bcan't\b|\bcan not\b/g,"cannot").replace(/\bwon't\b/g,"will not").replace(/n't\b/g," not").replace(/'re\b/g," are").replace(/'ve\b/g," have").replace(/'ll\b/g," will").replace(/\bi'm\b/g,"i am"),out=[s];
  for(const [a,...b] of [["'s"," is"," has"],["'d"," had"," would"]])out=out.flatMap(x=>x.includes(a)?[x,...b.map(y=>x.split(a).join(y))]:[x]);
  return out}
const ruleText=it=>{const r=RULES[it.u][it.r];return `<b>${r.n}.</b> ${rich(r.x)}`};
function correct(it,raw){
  const v=norm(raw);if(!v)return false;
  if(it.k==="w")return variants(it.word.en).has(v);
  if(isGi(it)){const f=forms(v);return it.ans.some(a=>forms(norm(a)).some(x=>f.includes(x)))}
  if(it.ans.some(a=>norm(a)===v))return true;
  return it.k==="p"&&it.ans.some(a=>norm(it.key.split(" ")[0]+" "+a)===v)}
function explain(it,ok){
  if(isGi(it))return ok?(it.uz||"Qoida: "+RULES[it.u][it.r].n):ruleText(it);

  if(it.k==="t")return it.opts.map(([f,b])=>{const m=meaning(it.u,b);return m?`<b>${f}</b>: ${m}`:`<b>${f}</b>`}).join("<br>");
  if(it.k==="w")return `<b>${it.word.en}</b>: ${it.word.uz}`;
  if(it.k==="wf"){const f=family(it.u,it.base),m=f.find(x=>x[0].replace("(ination)","")===it.ans[0]);return `<b>${it.base} → ${it.ans[0]}</b> (${POS[it.pos]||"boshqa shakl"})${m?": "+m[1]:""}`}
  return `<b>${it.key}</b>: ${look(it.k,it.u,it.key)}`}
function diagnose(it,raw){
  const v=norm(raw),c=norm(it.ans[0]);
  if(!v)return["empty","Javob yozilmagan."];
  if(isGi(it)){
    if(it.k==="gc")return["order",`Siz: <b>${esc(raw)}</b>`];
    if(it.base&&v===norm(it.base))return["form","Fe’lni o‘zgartirmagansiz."];
    return["gram",it.k==="ga"?"":diff(raw.trim(),it.ans.slice().sort((a,b)=>dist(v,norm(a))-dist(v,norm(b)))[0])]}
  if(it.k==="t")return["meaning",`<b>${esc(raw)}</b> bu yerga mos emas. So‘zlarning ma’nosini solishtiring.`];
  if(it.k==="p"){const verb=it.key.split(" ")[0],hit2=Object.keys(DICT.p).find(k=>!k.includes("|")&&(k===verb+" "+v||k.startsWith(verb+" "+v+" (")||k.startsWith(verb+" "+v+"("))),other=hit2?look("p",it.u,hit2):"";
    return["particle",other?`<b>${verb} ${esc(v)}</b> boshqa ma’noni beradi: ${other}.`:`<b>${verb}</b> fe’li bu ma’noda <b>${it.ans[0]}</b> bilan keladi.`]}
  if(it.k==="pp"||it.k==="wp"){
    if(typo(v,c))return["spell",diff(raw.trim(),it.ans[0])];
    return["prep",`<b>${esc(v)}</b> emas, <b>${it.ans.join(" / ")}</b>. Bu birikmani bir butun holda yodlang.`]}
  if(it.k==="wf"){
    if(v===it.base.toLowerCase())return["form",`So‘zni o‘zgartirmagansiz. Bu yerda <b>${POS[it.pos]||"boshqa shakl"}</b> kerak.`];
    const pre=["un","in","im","dis"].find(p=>c.startsWith(p)&&v===c.slice(p.length));
    if(pre)return["neg",`Gap inkor ma’noni talab qiladi: <b>${pre}-</b> qo‘shimchasi kerak.`];
    if(c===v+"s"||c===v+"es")return["plural","Bu yerda ko‘plik shakli kerak."];
    if(family(it.u,it.base).some(x=>x[0]===v))return["pos",`<b>${esc(v)}</b> shu oiladan, lekin so‘z turkumi boshqa. Bu yerda <b>${POS[it.pos]||"boshqa shakl"}</b> kerak.`];
    if(typo(v,c))return["spell",diff(raw.trim(),it.ans[0])];
    return["word",`Bu yerda <b>${it.base}</b> so‘zidan yasalgan <b>${POS[it.pos]||"boshqa shakl"}</b> kerak.`]}
  if(typo(v,c))return["spell",diff(raw.trim(),it.word.en)];
  return["word","Boshqa so‘z yozildi. To‘g‘ri javobni bir necha marta yozib ko‘ring."]}

/* yozish */
const mask=en=>en.replace(/\([^)]*\)/g,"").trim().split(/\s+/).map((t,i)=>[...t].map((ch,j)=>(i===0&&j===0)||!/[a-z]/i.test(ch)?ch:"_").join("")).join("  ");
function newWrite(){const p=pool(),fresh=shuffle(p.filter(w=>!has(w.id+"|uz"))),rest=shuffle(p.filter(w=>has(w.id+"|uz")));typ={items:fresh.concat(rest).slice(0,10),i:0,score:0,wrong:[],state:null,val:""}}
function renderWrite(){
  if(!typ)newWrite();
  const view=$("view");
  if(typ.i>=typ.items.length){view.innerHTML=result(typ,"rewrite");celebrate(typ);return}
  const w=typ.items[typ.i],st=typ.state;
  view.innerHTML=`<div class="info"><span>So‘z ${typ.i+1}/${typ.items.length}</span><span class="meter"><i style="width:${100*typ.i/typ.items.length}%"></i></span><span>To‘g‘ri: ${typ.score}</span></div>
  <div class="q u ${st?"":"slide"}" style="--h:${hue(w.u)}">${tag(w)}<span class="ans">${w.uz}</span>${baseHint(w)}<span class="mask">${mask(w.en)}</span></div>
  <form class="write" id="wform"><input id="wi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Inglizchasini yozing" aria-label="Inglizchasini yozing" ${st?"readonly":""}>${st?"":'<button class="btn signal">Tekshirish</button>'}</form>
  ${st?`<p class="fb ${st==="ok"?"yes":"no"}" role="status">${st==="ok"?"To‘g‘ri!":"To‘g‘ri javob: "+w.en}</p>${st==="no"&&typ.why?`<p class="why">${typ.why}</p>`:""}`:'<button class="link center" data-a="give">Bilmayman, javobni ko‘rsat</button>'}
  ${st==="no"?`<button class="btn signal center" data-a="wnext" id="wn">Keyingisi</button>`:""}`;
  $("wi").value=typ.val;
  $("wform").onsubmit=e=>{e.preventDefault();if(typ.state)return;const v=$("wi").value;if(!v.trim())return;typ.val=v;answer(variants(w.en).has(norm(v)))};
  if(st==="no")$("wn").focus({preventScroll:true});else if(!st)$("wi").focus({preventScroll:true});
}
function answer(ok){const w=typ.items[typ.i];typ.state=ok?"ok":"no";
  const why=ok?null:diagnose(wordItem(w),typ.val);typ.why=why?why[1]:"";
  if(ok){typ.score++;know(w.id+"|uz")}else{typ.wrong.push(w);unknow(w.id+"|uz")}
  record(w.u,w.c,ok,"w:"+w.id,why&&why[0]);renderView();hit($("wi"),ok);if(ok)timer=setTimeout(writeNext,950)}
function writeNext(){typ.i++;typ.state=null;typ.val="";renderView()}

/* ---------- yarim qolgan mashqlar ---------- */
const DKEY="organ-drafts-v1";
const drafts=()=>{try{return JSON.parse(localStorage.getItem(DKEY))||{}}catch(e){return{}}};
function putDraft(k,v){const d=drafts();if(v)d[k]=v;else if(k in d)delete d[k];else return;try{localStorage.setItem(DKEY,JSON.stringify(d))}catch(e){}}
const draftKey=()=>X.kind==="weak"?"weak":unit+"/"+X.route;
function saveDraft(){if(!X||X.checked||X.retry)return;
  putDraft(draftKey(),X.val.some(v=>v.trim())?{ids:X.items.map(it=>it.id),val:X.val,order:X.order,ms:Date.now()-X.t0}:null)}
function openDraft(){const d=drafts()[draftKey()];if(!d||!d.ids||!d.ids.length)return;
  const items=d.ids.map(itemOf);if(items.some(x=>!x)||d.val.length!==items.length)return;
  X.items=items;X.val=d.val;X.order=d.order;X.t0=Date.now()-d.ms;X.restored=true}

/* ---------- mashqlar ---------- */
function startEx(kind,again){
  const units=groupOf(unit),ext=extOf(unit),many=units.length>1;
  if(!again){session([],"","",kind);X.route=kind;openDraft()}
  const old=!again&&X&&X.restored?X:null;let items,title,note="";
  if(kind==="exam"){items=old?old.items:ext.flatMap(([k])=>freshItems(units,k,5));title="Imtihon";note=items.length+" ta savol. Maslahat yo‘q, vaqt hisoblanadi."}
  else{const e=ext.find(x=>x[0]===kind);items=old?old.items:freshItems(units,kind,many?12:10);title=e[2]+". "+e[3];note=e[4]}
  if(old){old.title=title;old.note=note;X=old}else{session(items,title,note,kind);X.route=kind}
}
function session(items,title,note,kind){
  X={items,title,note,kind,t0:Date.now(),checked:false,val:items.map(()=>""),order:items.map(()=>Math.floor(Math.random()*6)),armed:false};
}
function renderEx(){
  const view=$("view");
  if(!X){
    const units=groupOf(unit),ext=extOf(unit),many=units.length>1,dr=drafts();
    view.innerHTML=`<p class="hint">${many?"Turli unitlardan aralash savollar.":"Har safar yangi savollar chiqadi."} Hammasini bajaring, keyin “Tekshirish” tugmasini bosing.</p><div class="exmenu">${ext.map(([k,,L,name,desc],i)=>{
      const best=many?null:S.best["x"+unit+k],n=many?12:10;
      return `<button class="excard" style="--i:${i}" data-a="start" data-k="${k}"><span class="letter">${L}</span><span class="what"><b>${name}</b><small>${desc}</small></span><span class="exbest ${best>=80?"great":""}">${dr[unit+"/"+k]?"Davom etish":best!=null?best+"%":n+" ta"}</span></button>`}).join("")}
      <button class="excard exam" style="--i:5" data-a="start" data-k="exam"><span class="letter">Im</span><span class="what"><b>Imtihon</b><small>Hamma turdan ${5*ext.length} ta aralash savol, vaqt bilan</small></span><span class="exbest">${!many&&S.best["x"+unit+"exam"]!=null?S.best["x"+unit+"exam"]+"%":5*ext.length+" ta"}</span></button></div>`;
    return}
  sheet(view);
}
function sheet(view){
  const mixed=["exam","weak","mix"].includes(X.kind);
  view.innerHTML=`<div class="exhead">${X.kind==="weak"?'<a class="link" href="#tahlil">← Tahlil</a>':'<button class="link" data-a="exmenu">← Mashqlar ro‘yxati</button>'}<span id="xtime" class="time"></span></div>
  <div><h2 class="extitle">${X.title}</h2><p class="hint">${X.note}</p>${X.restored&&!X.checked?'<p class="hint">Yarim qolgan joyidan davom etyapsiz. <button class="link" data-a="redoex">Javoblarni tozalash</button></p>':""}</div>
  <div id="xsum"></div>
  <ol class="sheet">${X.items.map((it,i)=>row(it,i,mixed)).join("")}</ol>
  <div class="bar"><span id="xn"></span><span class="meter"><i id="xm"></i></span><button class="btn signal" data-a="check" id="xc">Tekshirish</button></div>`;
  view.querySelectorAll("input[data-i]").forEach(inp=>{
    inp.value=X.val[+inp.dataset.i];
    inp.oninput=()=>{X.val[+inp.dataset.i]=inp.value;X.armed=false;counter()};
    inp.onkeydown=e=>{if(e.key!=="Enter")return;e.preventDefault();const all=[...view.querySelectorAll("input[data-i]")],n=all[all.indexOf(inp)+1];if(n)n.focus();else inp.blur()}});
  X.items.forEach((it,i)=>{if(it.k==="gc")drawBuild(i)});
  counter();
  if(X.checked)paint(false);
  else if(X.kind==="exam"){const tick=()=>{const el=$("xtime");if(el)el.textContent=mmss(Date.now()-X.t0)};tick();clock=setInterval(tick,1000)}
}
/* gap tuzish: tanlangan so‘zlar X.val dan tiklanadi */
function usedToks(i){const t=X.items[i].toks,free=t.map((_,n)=>n);return X.val[i].split(" ").filter(Boolean).map(w=>{const p=free.findIndex(n=>t[n]===w);return p<0?-1:free.splice(p,1)[0]}).filter(n=>n>=0)}
function drawBuild(i,fresh){const it=X.items[i],used=usedToks(i),off=X.checked?"disabled":"";
  $("bl"+i).innerHTML=used.map((n,p)=>`<button class="tok ${fresh===n?"drop":""}" data-a="untok" data-i="${i}" data-p="${p}" ${off}>${it.toks[n]}</button>`).join("")+(used.length===it.toks.length?`<span class="dot">${it.end}</span>`:"");
  $("bk"+i).innerHTML=it.toks.map((w,n)=>`<button class="tok" data-a="tok" data-i="${i}" data-n="${n}" ${used.includes(n)||X.checked?"disabled":""}>${w}</button>`).join("");$("bk"+i).hidden=X.checked}
function setToks(i,used,fresh){X.val[i]=used.map(n=>X.items[i].toks[n]).join(" ");X.armed=false;FX.sfx.tap();drawBuild(i,fresh);counter()}
const mmss=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
function row(it,i,mixed){
  const [pre,post=""]=it.text.split("_"),cap=s=>/^[“"]?$/.test(pre.trim())?s[0].toUpperCase()+s.slice(1):s;
  let slot,extra="";
  if(it.k==="gc"){slot=`<span class="build" id="bl${i}"></span>`;extra=`<div class="bank" id="bk${i}"></div>`}
  else if(it.opts){const n=it.opts.length,s=+X.order[i],o=it.opts.map((_,j)=>(j+s)%n);if(n>2&&s>2)o.reverse();slot=`<span class="slot" id="sl${i}">${X.val[i]?cap(X.val[i]):""}</span>`;
    extra=`<div class="pick">${o.map(n=>`<button data-a="opt" data-i="${i}" data-o="${n}" aria-pressed="${X.val[i]===it.opts[n][0]}">${it.opts[n][0]}</button>`).join("")}</div>`}
  else{const len=it.k==="w"?18:it.k==="gd"?22:it.k==="gb"?17:it.k==="wf"?14:8;slot=`<input data-i="${i}" id="in${i}" style="width:${len}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${i+1}-gap javobi">`;
    if(it.base||it.k==="gd"&&it.key)extra=`<span class="base ${isGi(it)&&it.base?"low":""}">${it.base||it.key}</span>`}
  const label=it.k==="w"?"Inglizchasini yozing":SKILL[it.k];
  return `<li class="it" data-i="${i}" style="--i:${Math.min(i,12)}"><span class="n">${i+1}</span><div class="body">
    ${mixed?`<span class="kind">Unit ${it.u} · ${label}</span>`:""}
    ${it.first?`<p class="first">${it.first}</p>`:""}${it.k==="gc"&&it.uz?`<p class="uzs">${it.uz}</p>`:""}
    <p class="sent">${pre}${slot}${post}</p>${it.k==="w"?`<span class="mask">${mask(it.word.en)}</span>`:""}${extra}
    ${X.kind!=="exam"&&it.k!=="w"&&it.k!=="t"?`<button class="hintb" data-a="hint" data-i="${i}">Maslahat</button>`:""}
    <div class="fbk"></div></div></li>`;
}
function counter(){
  saveDraft();
  const n=X.val.filter(v=>v.trim()).length;
  if($("xn")){$("xn").textContent=n+" / "+X.items.length;$("xm").style.width=100*n/X.items.length+"%";if(!X.checked&&!X.armed)$("xc").textContent="Tekshirish"}
}
function check(){
  const blank=X.val.filter(v=>!v.trim()).length;
  if(blank===X.items.length){toast("Avval kamida bitta javob yozing");return}
  if(blank&&!X.armed){X.armed=true;$("xc").textContent=blank+" ta bo‘sh. Baribir tekshirish";return}
  if(!X.retry)putDraft(draftKey(),null);
  X.checked=true;X.ms=Date.now()-X.t0;clearInterval(clock);
  X.res=X.items.map((it,i)=>{const raw=X.val[i],ok=correct(it,raw),why=ok?null:diagnose(it,raw);
    record(it.u,it.k==="w"?it.word.c:it.k,ok,it.id,why&&why[0]);return{ok,why}});
  X.score=X.res.filter(r=>r.ok).length;
  const p=Math.round(100*X.score/X.items.length);
  if(unit&&unit!=="all"&&X.kind!=="weak"&&!X.retry){const k="x"+unit+X.kind;S.best[k]=Math.max(S.best[k]||0,p);save()}
  paint(true);
  if(p>=80){FX.sfx.win()}else if(p>=50)FX.sfx.right(2);else FX.sfx.wrong();
  $("xsum").scrollIntoView({behavior:FX.reduce?"auto":"smooth",block:"start"});
}
function paint(animate){
  const rows=document.querySelectorAll(".it");
  X.items.forEach((it,i)=>{const li=rows[i],{ok,why}=X.res[i];
    li.classList.add(ok?"ok":"no");if(animate)li.classList.add("reveal");
    li.querySelectorAll("input,.pick button").forEach(el=>{el.disabled=true});
    const h=li.querySelector(".hintb");if(h)h.remove();
    if(it.k==="gc")drawBuild(i);if(it.opts)li.querySelectorAll(".pick button").forEach(b=>{const f=it.opts[+b.dataset.o][0];if(f===it.ans[0])b.classList.add("right");else if(f===X.val[i])b.classList.add("wrong")});
    const answer=it.k==="w"?it.word.en:it.ans.slice(0,isGi(it)?2:9).join(" / ");
    li.querySelector(".fbk").innerHTML=`<div class="verdict">${ok?TICK:CROSS}<span>${ok?"To‘g‘ri":why[0]==="empty"?"Javob: <b>"+answer+"</b>":"Noto‘g‘ri. Javob: <b>"+answer+"</b>"}</span>${!ok&&why[0]!=="empty"?`<span class="errtag">${ERR[why[0]]}</span>`:""}</div>${!ok&&why[1]&&why[0]!=="empty"?`<p class="why">${why[1]}</p>`:""}<p class="mean">${explain(it,ok)}</p>`});
  document.querySelector(".bar").hidden=true;
  const n=X.items.length,p=100*X.score/n,wrong=n-X.score,by={},types={};
  X.items.forEach((it,i)=>{const k=it.k==="w"?it.word.c:it.k;by[k]=by[k]||[0,0];by[k][1]++;if(X.res[i].ok)by[k][0]++;else types[X.res[i].why[0]]=(types[X.res[i].why[0]]||0)+1});
  /* grammatikada eng ko‘p xato qilingan qoidaga qaytaramiz */
  const rc={};X.items.forEach((it,i)=>{if(isGi(it)&&!X.res[i].ok)rc[it.r]=(rc[it.r]||0)+1});
  const weakRule=Object.entries(rc).sort((a,b)=>b[1]-a[1])[0];
  const lessonKey=!unit||unit==="all"||unit==="gram"?"":isG(unit)?"r"+(weakRule?weakRule[0]:0):VK.includes(X.kind)?X.kind:"";
  const worst=Object.entries(types).sort((a,b)=>b[1]-a[1]);
  $("xtime").textContent=X.kind==="exam"?"Vaqt "+mmss(X.ms):"";
  $("xsum").innerHTML=`<div class="panel pop"><div class="outcome"><div class="score">${ring(p,`<span id="sc">${X.score}</span>/${n}`,p>=80?"great":"")}</div>${gradeMark(p)}</div>
    <h2>${p===100?"Mukammal! Birorta xato yo‘q":p>=80?"Zo‘r natija":p>=50?"Yaxshi, lekin hali ishlash kerak":"Bu mavzuni takrorlash kerak"}</h2>
    ${Object.keys(by).length>1?`<div class="bars">${Object.entries(by).map(([k,[r,t]])=>bar(SKILL[k],100*r/t,r+"/"+t)).join("")}</div>`:""}
    ${worst.length?`<p>Eng ko‘p xato turi: <b>${ERR[worst[0][0]].toLowerCase()}</b> (${worst[0][1]} ta). Pastda har bir xato tushuntirilgan.</p>`:""}
    <div class="row-btns">${wrong?`<button class="btn signal" data-a="fix">${wrong} ta xatoni qayta ishlash</button>`:""}${X.kind==="weak"||X.retry?`<button class="btn" data-a="redoex">Boshidan yechish</button>`:""}${X.route?`<button class="btn ${wrong?"":"signal"}" data-a="moreex">Yana yangi savollar</button>`:""}${lessonKey?`<button class="btn" data-a="lesson" data-k="${lessonKey}">${isG(unit)&&wrong?"Qoidani takrorlash":"Darsni qayta o‘qish"}</button>`:""}${X.kind==="weak"?'<a class="btn" href="#tahlil">Tahlilga qaytish</a>':'<button class="btn" data-a="exmenu">Boshqa mashq</button>'}</div></div>`;
  if(animate)FX.count($("sc"),X.score);
}
const bar=(label,p,val)=>`<div class="hbar"><span>${label}</span><span class="track"><i style="width:${Math.max(p,1.5)}%"></i></span><b>${val}</b></div>`;

/* ---------- juftlash ---------- */
function newMatch(){
  const fr=new Set(),bk=new Set(),pairs=[];
  for(const w of shuffle(pool().slice())){if(fr.has(w.en)||bk.has(w.uz))continue;fr.add(w.en);bk.add(w.uz);pairs.push(w);if(pairs.length===6)break}
  M={pairs,l:shuffle(pairs.map((_,i)=>i)),r:shuffle(pairs.map((_,i)=>i)),sel:null,done:new Set(),miss:0,t0:0,ms:0};
}
function renderMatch(){
  if(!M)newMatch();
  const view=$("view");
  if(M.done.size===M.pairs.length){
    const s=(M.ms/1000).toFixed(1);
    view.innerHTML=`<div class="panel pop"><h2>${M.record?"Yangi rekord!":"Hammasi juftlandi"}</h2><span class="word">${s} s</span><p class="hint">Xatolar: ${M.miss}. Eng yaxshi vaqt: ${S.best.m||s} s</p><button class="btn signal" data-a="rematch">Yana o‘ynash</button></div>`;
    return}
  const side=(arr,s)=>`<div class="col">${arr.map((n,i)=>{const w=M.pairs[n],t=s==="l"?front(w):back(w);return `<button class="slide ${M.done.has(n)?"gone":""}" style="--i:${i}" data-a="m" data-s="${s}" data-n="${n}" aria-pressed="${!!M.sel&&M.sel.s===s&&M.sel.n===n}" ${M.done.has(n)?"disabled":""}>${t}</button>`}).join("")}</div>`;
  view.innerHTML=`<div class="info"><span>Juftini toping</span><span class="meter"><i id="mm" style="width:${100*M.done.size/M.pairs.length}%"></i></span><span class="time" id="mt">0.0 s</span></div><div class="match">${side(M.l,"l")}${side(M.r,"r")}</div>`;
  const tick=()=>{const el=$("mt");if(el)el.textContent=(M.t0?(Date.now()-M.t0)/1000:0).toFixed(1)+" s"};tick();clock=setInterval(tick,100);
}
function pickMatch(b){
  const s=b.dataset.s,n=+b.dataset.n;if(M.done.has(n))return;
  if(!M.t0)M.t0=Date.now();
  const all=[...document.querySelectorAll(".match button")];
  if(!M.sel||M.sel.s===s){M.sel={s,n};FX.sfx.tap();all.forEach(x=>x.setAttribute("aria-pressed",x===b));return}
  const first=all.find(x=>x.dataset.s===M.sel.s&&+x.dataset.n===M.sel.n),w=M.pairs[n],ok=M.sel.n===n;
  M.sel=null;all.forEach(x=>x.setAttribute("aria-pressed",false));
  if(ok){M.done.add(n);hit(b,true);
    [b,first].forEach(x=>{x.disabled=true;x.classList.remove("slide");x.classList.add("gone")});$("mm").style.width=100*M.done.size/M.pairs.length+"%"}
  else{M.miss++;hit(b,false);first.classList.remove("shake");void first.offsetWidth;first.classList.add("shake")}
  record(w.u,w.c,ok,"w:"+w.id,ok?null:"meaning");
  if(M.done.size===M.pairs.length){M.ms=Date.now()-M.t0;clearInterval(clock);const sec=+(M.ms/1000).toFixed(1);
    if(M.miss<=2&&(!S.best.m||sec<S.best.m)){S.best.m=sec;M.record=true;save()}
    timer=setTimeout(()=>{renderView();FX.sfx.win()},650)}
}

/* ro'yxat */
function renderList(){
  $("view").innerHTML=`<div class="tools"><input class="search" type="search" id="q" placeholder="Shu bo‘limdan qidirish" aria-label="Qidirish"><label><input type="checkbox" id="hide" ${S.hide?"checked":""}> Tarjimani yashirish</label></div><div id="rows" class="${S.hide?"hide":""}"></div>`;
  $("q").value=find;rows();
  $("q").oninput=e=>{find=e.target.value;rows()};
  $("hide").onchange=e=>{S.hide=e.target.checked;local();$("rows").className=S.hide?"hide":""};
}
function rows(){
  const q=find.trim().toLowerCase(),groups={};
  pool().filter(w=>!q||(w.en+" "+w.uz).toLowerCase().includes(q)).forEach(w=>(groups[w.u+"|"+w.c]??=[]).push(w));
  $("rows").innerHTML=Object.values(groups).map(g=>`<div class="group u" style="--h:${hue(g[0].u)}"><h3>Unit ${g[0].u} · ${CATS[g[0].c]}</h3><div class="list">${g.map(w=>`<div class="row"><span class="en">${w.en}${w.base?`<small>${w.base} so‘zidan</small>`:""}</span><button class="uz" data-a="reveal">${w.uz}</button>${canSpeak?`<button class="ib" data-a="row-say" data-w="${w.en}" aria-label="${w.en} talaffuzi">${SPK}</button>`:"<span></span>"}</div>`).join("")}</div></div>`).join("")||"<p>Bunday so‘z topilmadi.</p>";
}

/* ---------- tahlil va xatolar ---------- */
const sub=(title,desc,back=["#home","Bosh sahifa"])=>`<header class="uhead u" style="--h:262"><div class="in"><div class="nav"><a class="btn" href="${back[0]}">← ${back[1]}</a><div>${soundBtn()}</div></div><div class="title"><div><h1>${title}</h1><p>${desc}</p></div></div></div></header>`;
function renderStats(){
  const all=totals(),miss=missList(),known=WORDS.filter(learned).length;
  const rowsOf=[[GORDER,GK],[ORDER,VK]],skills=GK.concat(VK).map(k=>({k,...totals((u,x)=>x===k)}));
  const tried=skills.filter(s=>s.n>=3).sort((a,b)=>a.p-b.p);
  const cells=[];rowsOf.forEach(([us,ks])=>us.forEach(u=>ks.forEach(k=>{const t=totals((a,b)=>a===u&&b===k);if(t.n>=3&&t.p<100)cells.push({u,k,...t})})));
  cells.sort((a,b)=>a.p-b.p||b.w-a.w);
  const errs=Object.entries(S.err).filter(([k])=>ERR[k]).sort((a,b)=>b[1]-a[1]),emax=errs.length?errs[0][1]:1;
  const advice=!all.n?`<p>Hali javob yo‘q. Istalgan unitda mashq bajaring, shunda bu yerda qaysi joy oqsayotgani ko‘rinadi.</p><a class="btn signal" href="#unit-${S.last}">Unit ${S.last} dan boshlash</a>`
    :cells.length?`<p>Eng kuchsiz joyingiz: <b>Unit ${cells[0].u}, ${SKILL[cells[0].k].toLowerCase()}</b> (${cells[0].p}% to‘g‘ri). ${tried.length?`Umumiy olganda <b>${SKILL[tried[0].k].toLowerCase()}</b> ustida ko‘proq ishlang.`:""}</p><div class="row-btns">${cells.slice(0,3).map((c,i)=>`<button class="btn ${i?"":"signal"}" data-a="drill" data-u="${c.u}" data-k="${c.k}">Unit ${c.u}: ${SKILL[c.k]}</button>`).join("")}</div>`
    :`<p>Hozircha sezilarli kuchsiz joy yo‘q. Ko‘proq mashq bajarsangiz, tahlil aniqroq bo‘ladi.</p>`;
  app.innerHTML=sub("Tahlil","Qayerda xato ko‘p va nimani ishlash kerak",[COURSE,"Destination B1"])+`<main class="in">
    <section class="stats four">
      <div class="stat"><div><b data-n="${all.n}">${all.n}</b><small>jami javob</small></div></div>
      <div class="stat"><div><b>${all.n?all.p+"%":"–"}</b><small>aniqlik</small></div></div>
      <div class="stat"><div><b data-n="${known}">${known}</b><small>yodlangan so‘z</small></div></div>
      <div class="stat"><div><b data-n="${streak()}">${streak()}</b><small>kunlik seriya</small></div></div>
    </section>
    <section class="card"><h2>Birinchi navbatda</h2>${advice}</section>
    <section class="card"><h2>Ko‘nikmalar bo‘yicha aniqlik</h2><div class="bars">${skills.map(s=>bar(SKILL[s.k],s.p||0,s.n?s.p+"%":"–")).join("")}</div></section>
    <section class="card"><h2>Unitlar xaritasi</h2><p class="hint">Katakdagi raqam to‘g‘ri javoblar foizi. Rang qancha to‘q bo‘lsa, xato shuncha ko‘p. Katakni bosing va o‘sha mashqni oching.</p>
      ${rowsOf.map(([us,ks],n)=>`<h3>${n?"So‘zlar":"Grammatika"}</h3><div class="scroll"><table class="heat"><thead><tr><th scope="col">Unit</th>${ks.map(k=>`<th scope="col">${SHORT[k]}</th>`).join("")}</tr></thead><tbody>${us.map(u=>`<tr><th scope="row">${u}</th>${ks.map(k=>{const t=totals((a,b)=>a===u&&b===k),e=t.n?100-t.p:0;return `<td><button data-a="drill" data-u="${u}" data-k="${k}" style="--e:${Math.round(e*.5)}%" class="${t.n?(e>=55?"hot":""):"none"}" title="Unit ${u}, ${SKILL[k]}: ${t.n?t.r+" / "+t.n+" to‘g‘ri":"hali yechilmagan"}">${t.n?t.p:"–"}</button></td>`}).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}</section>
    ${errs.length?`<section class="card"><h2>Xato turlari</h2><div class="bars">${errs.map(([k,n])=>bar(ERR[k],100*n/emax,n)).join("")}</div></section>`:""}
    <section class="card"><h2>Ko‘p xato qilinganlar</h2>${miss.length?`<ul class="misses">${miss.slice(0,12).map(([id,m])=>{const it=itemOf(id);return `<li><span>${it.k==="w"?`<b>${it.word.en}</b>: ${it.word.uz}`:(it.first?it.first+" → ":"")+it.text.replace("_",`<b>${it.ans[0]}</b>`)}</span><em>${m[0]}×</em></li>`}).join("")}</ul><a class="btn signal" href="#xatolar">Shu xatolarni mashq qilish</a>`:"<p>Xatolar ro‘yxati bo‘sh. Bitta savolni ketma-ket ikki marta to‘g‘ri topsangiz, u ro‘yxatdan chiqadi.</p>"}</section>
    <div class="foot"><span id="sync">${sync.text()}</span><button class="link" data-a="reset">Natijani o‘chirish</button></div></main>`;
  app.querySelectorAll("[data-n]").forEach(el=>FX.count(el,+el.dataset.n));
}
function renderWeak(){
  const items=shuffle(missList().slice(0,15).map(([id])=>itemOf(id)));
  app.innerHTML=sub("Xatolar ustida ishlash","Ilgari adashgan savollaringiz. Ikki marta to‘g‘ri topsangiz, ro‘yxatdan chiqadi",[COURSE,"Destination B1"])+`<main class="in u" style="--h:262"><section id="view"></section></main>`;
  if(!items.length){$("view").innerHTML=`<div class="panel pop"><h2>Xato qolmagan</h2><p>Mashq yoki test bajaring. Adashgan savollaringiz shu yerga tushadi.</p><a class="btn signal" href="#unit-${S.last}">Unit ${S.last} ga o‘tish</a></div>`;return}
  session(items,items.length+" ta savol","Har birini diqqat bilan yeching.","weak");openDraft();X.title=X.items.length+" ta savol";sheet($("view"));
}

/* ---------- darslar ---------- */
const rich=s=>esc(s).replace(/\*([^*]+)\*/g,"<b>$1</b>");
const plain=s=>s.replace(/\*/g,"");
const prepOf=key=>key.split(" ").reverse().find(t=>PREPS.has(t.split("/")[0]))||"";
const voice=t=>canSpeak?`<button class="ib" data-a="row-say" data-w="${esc(plain(t))}" aria-label="Tinglash: ${esc(plain(t))}">${SPK}</button>`:"";
const example=s=>{const [en,uz]=cut(s);return `<div class="exm">${voice(en)}<p><span class="en">${rich(en)}</span>${uz?`<span class="tr">${rich(uz)}</span>`:""}</p></div>`};
/* asosga qo‘shilgan qismni ajratib ko‘rsatadi */
function affix(base,w){
  const at=w.indexOf(base);
  if(at>=0)return (at?`<mark>${w.slice(0,at)}</mark>`:"")+base+(w.length>at+base.length?`<mark>${w.slice(at+base.length)}</mark>`:"");
  let n=0;while(n<w.length&&n<base.length&&w[n]===base[n])n++;
  return n>=3?w.slice(0,n)+`<mark>${w.slice(n)}</mark>`:w}
const drillBtn=k=>{const e=EXT.find(x=>x[0]===k);return `<button class="btn go" data-a="lex" data-k="${k}">Mashq ${e[2]}: ${e[3]}</button>`};
const rules=t=>`<div class="rules">${t.split("\n").map(l=>{const [a,b,c]=l.split("|");return `<div class="rule"><b class="rk">${rich(a)}</b><div><p>${rich(b)}</p>${c?`<p class="ruleex">${rich(c)}</p>`:""}</div></div>`}).join("")}</div>`;
const mistakes=t=>`<div class="errs">${t.split("\n").map(l=>{const [bad,ok,why]=l.split("|");return `<div class="err"><p class="bad">${CROSS}<span>${rich(bad)}</span></p><p class="good">${TICK}<span>${rich(ok)}</span></p><p class="why">${rich(why)}</p></div>`}).join("")}</div>`;
/* dars bitta uzun sahifa emas, qisqa qadamlar: har birida mavzu va tez tekshiruv */
let jumpTo=null,lesson=null;
const fold=(head,sub,body,open)=>`<details class="fold"${open?" open":""}><summary><b>${head}</b>${sub?`<span>${sub}</span>`:""}</summary><div class="fbody">${body}</div></details>`;
function learnPage(view,intro,secs,end){
  const at=jumpTo?secs.findIndex(s=>s[0]===jumpTo):S.step[unit]||0,jumped=!!jumpTo;jumpTo=null;
  S.pass[unit]??=S.step[unit]||0;
  lesson={view,intro,secs,end,i:Math.max(0,Math.min(at,secs.length-1)),mini:[]};drawStep();
  if(jumped)view.scrollIntoView({block:"start"})
}
function drawStep(){
  const {view,intro,secs,end,i}=lesson,[id,title,lead,html,k]=secs[i],last=i===secs.length-1,name=s=>s[5]||s[1];
  lesson.make=unit==="all"?null:secs[i][6]||(k?()=>miniFor(k):null);lesson.mini=lesson.make?lesson.make():[];lesson.sl=null;lesson.ok=!lesson.mini.length;
  const free=canPass();
  view.innerHTML=`<div class="learn"><nav class="steps" aria-label="Dars qadamlari">${secs.map((s,n)=>`<button data-a="step" data-n="${n}" class="${n<i?"done":""} ${canGo(n)?"":"lock"}" ${n===i?'aria-current="step"':""} aria-label="${n+1}-qadam: ${name(s)}"><i></i><span>${name(s)}</span></button>`).join("")}</nav>
  <div class="stepbody ${lesson.back?"fromleft":"fromright"}"><section class="sec" id="sec-${id}"><p class="stepno">${i+1}-qadam, jami ${secs.length} ta</p><h2>${title}</h2>${i===0?`<p class="intro">${intro}</p>`:""}${lead?`<p class="lead">${lead}</p>`:""}${typeof html==="function"?html():html}
  ${lesson.mini.length?`<div class="mini2"><h3>Tez tekshiruv</h3>${free?"":`<p class="mnote">${last?"Darsni tugatish":"Keyingi qadam ochilishi"} uchun ${lesson.mini.length} ta savolga to‘g‘ri javob bering.</p>`}${lesson.mini.map((q,n)=>`<div class="mq" data-q="${n}">${mq(q,n)}</div>`).join("")}</div>`:""}</section>
  ${last?`<div id="fin" ${free?"":"hidden"}>${end}</div>${free?"":lockBtn("fin")}`:`<div class="stepnav">${i?'<button class="btn" data-a="step" data-n="'+(i-1)+'">Orqaga</button>':""}<button class="btn signal" id="nx" data-a="step" data-n="${i+1}" ${free?"":"hidden"}>Keyingisi: ${name(secs[i+1])}</button>${free?"":lockBtn("nx")}</div>`}
  ${k?`<div class="more">${drillBtn(k)}</div>`:""}</div></div>`;
  if(lesson.sl)drawSlide(0);
}
/* qadam faqat savollari to‘g‘ri yechilgach ochiladi; o‘qib tugatilgan darsda hammasi ochiq */
const canPass=()=>lesson.ok||!!S.read[unit]||lesson.i<(S.pass[unit]||0);
const canGo=n=>unit==="all"||!!S.read[unit]||n<=Math.max(lesson.i,S.pass[unit]||0)||n===lesson.i+1&&canPass();
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const left=()=>lesson.mini.filter(q=>!q.right).length;
const lockBtn=id=>`<button class="btn locked" id="lk" data-a="tomini" data-for="${id}">${LOCK}<span>Avval savollar: ${left()} ta qoldi</span></button>`;
const mq=(q,n)=>`<p>${q.ask}</p><div class="pick">${q.opts.map((o,m)=>`<button data-a="mini" data-q="${n}" data-o="${m}">${o}</button>`).join("")}</div><div class="mfb" role="status"></div>`;
function toMini(){const el=[...document.querySelectorAll(".mq")].find((_,n)=>!lesson.mini[n].right);if(!el)return;
  toast("Avval savollarga javob bering");el.scrollIntoView({behavior:FX.reduce?"auto":"smooth",block:"center"});el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}
function unlock(){
  lesson.ok=true;if(lesson.i===S.pass[unit]){S.pass[unit]=lesson.i+1;local()}
  const lk=$("lk");if(lk){const el=$(lk.dataset.for);lk.remove();el.hidden=false;el.classList.add("pop")}
  const nt=document.querySelector(".mnote");if(nt)nt.remove();
  document.querySelectorAll(".steps button").forEach((b,n)=>b.classList.toggle("lock",!canGo(n)))}
/* adashilgan savol o‘rniga boshqasi: iloji bo‘lsa ekrandagidan farqli */
function newMini(n){const busy=lesson.mini.map(q=>q.ask+q.ans);let q=null;
  for(let t=0;t<12;t++){const c=lesson.make();q=c.find(x=>!busy.includes(x.ask+x.ans));if(q)break;q=null}
  if(!q){const o=lesson.mini[n];q={ask:o.ask,ans:o.ans,why:o.why,opts:shuffle(o.opts.slice())}}
  lesson.mini[n]=q;const el=document.querySelector(`.mq[data-q="${n}"]`);el.innerHTML=mq(q,n);el.classList.add("fromright");setTimeout(()=>el.classList.remove("fromright"),500)}
function goStep(n){if(!lesson)return;
  if(!canGo(n)){toMini();return}
  lesson.back=n<lesson.i;lesson.i=n;S.step[unit]=n;local();drawStep();lesson.view.scrollIntoView({block:"start"})}

/* bitta ekranda bitta narsa: varaqlanadigan kartalar. it: [sarlavha, tarjima, ichi, yopiqmi] */
const slides=items=>()=>{lesson.sl={items,i:0,all:false};return '<div class="sl" id="sl"></div>'};
function drawSlide(dir){
  const s=lesson.sl,el=$("sl");if(!s||!el)return;const n=s.items.length;
  const more=`<button class="link" data-a="slall">${s.all?"Bittadan ko‘rish":`Hammasini ro‘yxatda ko‘rish`}</button>`;
  if(s.all){el.innerHTML=`<div class="lrows">${s.items.map(([h,t,b])=>fold(h,t,b)).join("")}</div>${more}`;return}
  const [h,t,b]=s.items[s.i];
  el.innerHTML=`<div class="slcard ${dir<0?"fromleft":dir>0?"fromright":""}" ${n>1?'data-swipe="1"':""}><p class="slh">${h}</p>${t?`<p class="slt">${t}</p>`:""}<div class="slb">${b}</div></div>
  <div class="slnav"><button class="btn icon" data-a="sl" data-d="-1" aria-label="Oldingisi" ${s.i?"":"disabled"}>‹</button><span class="sldots" aria-hidden="true">${s.items.map((_,j)=>`<i class="${j===s.i?"on":j<s.i?"was":""}"></i>`).join("")}</span><span class="sln">${s.i+1}/${n}</span><button class="btn icon" data-a="sl" data-d="1" aria-label="Keyingisi" ${s.i<n-1?"":"disabled"}>›</button></div>${more}`;
  const c=el.querySelector("[data-swipe]");let x0=null;
  if(c){c.onpointerdown=e=>{x0=e.clientX};c.onpointerup=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>50)moveSlide(d<0?1:-1)};c.onpointercancel=()=>{x0=null}}}
function moveSlide(d){const s=lesson&&lesson.sl;if(!s||s.all||!s.items[s.i+d])return;s.i+=d;FX.sfx.flip();drawSlide(d)}

/* ---------- grammatika darsi ---------- */
const formula=f=>{const m=f.match(/^([+\-?]): (.*)$/),body=m?m[2]:f;let n=0;
  return `<div class="fm">${m?`<span class="sign s${m[1]==="+"?"p":m[1]==="-"?"n":"q"}">${m[1]==="-"?"–":m[1]}</span>`:""}${body.split(" + ").map((p,i)=>`${i?'<span class="plus">+</span>':""}<span class="fp ${p.includes("*")?"key":""}" style="--i:${n++}">${rich(p)}</span>`).join("")}</div>`};
const formulas=r=>`<div class="fms">${r.f.map(formula).join("")}</div>`;
function visual(v){
  const lines=v[1].split("\n").map(l=>l.split("|"));let n=0;
  const words=s=>rich(s).split(/(<b>.*?<\/b>)|\s+/).filter(Boolean).map(w=>`<span class="tw" style="--i:${n++}">${w}</span>`).join(" ");
  const body=v[0]==="tl"?`<div class="tl"><div class="axis"><span>o‘tmish</span><span class="now">hozir</span><span>kelajak</span></div>${lines.map(([t,m,ex],j)=>`<div class="tlrow"><b>${t}</b><div class="track2">${m[0]==="d"?m.slice(1).split(",").map((x,i)=>`<i class="pt" style="left:${x}%;--i:${i+j*4}"></i>`).join(""):(([a,b])=>`<i class="span" style="left:${a}%;width:${b-a}%;--i:${j*4}"></i>`)(m.slice(1).split("-"))}</div>${example(ex)}</div>`).join("")}</div>`
    :(([a,b,note])=>`<div class="tf"><p class="tfa">${rich(a)}</p><span class="tfar" aria-hidden="true">↓</span><p class="tfb">${words(b)}</p><p class="tr">${note}</p></div>`)(lines[0]);
  return `<div class="visual" id="vis">${body}<button class="link" data-a="replay">Qayta ko‘rsatish</button></div>`}
/* qoida savollari: o‘zining 2 ta savoli va shu qoidaga oid A mashqi savollari */
const ruleMini=(n,count=2)=>{const key=unit+".mini",used=seenSet(key),out=[],busy=new Set();
  const own=shuffle(RULES[unit][n].q.map(q=>{const [s,...o]=q.split(">");return[s,o]})),why=a=>`To‘g‘ri javob: <b>${a}</b>. ${rich(RULES[unit][n].x)}`;
  const add=(s,o,force)=>{const h=hash(s+o[0]);if(busy.has(h)||!force&&used.has(h))return;busy.add(h);out.push({ask:`<b>${esc(s).replace("_","___")}</b>`,ans:o[0],opts:shuffle(o.slice()),why:why(o[0])})};
  if(own.length&&Math.random()<.4)add(...own[0]);
  if(typeof GEN!=="undefined")for(let t=0;t<60&&out.length<count;t++){const q=GEN.make(unit,"ga",n,newSeed());if(q)add(q.text,[q.ans[0],...q.w])}
  for(const o of own)if(out.length<count)add(o[0],o[1],true);
  markSeen(key,[...busy]);return out};
/* xato va to‘g‘ri gapdan birini tanlash */
const errMini=t=>()=>shuffle(t.split("\n")).map(l=>{const [bad,ok,why]=l.split("|").map(rich);return{ask:"Qaysi gap to‘g‘ri?",ans:ok.replace(/<\/?b>/g,""),opts:shuffle([bad,ok].map(x=>x.replace(/<\/?b>/g,""))),why}});
/* hikoyadagi ajratilgan so‘zlar */
const storyMini=()=>{const ws=[...new Set([...LESSON[unit].s[0].matchAll(/\*([^*]+)\*/g)].map(m=>m[1].toLowerCase()))].map(w=>[w,meaning(unit,w)]).filter(x=>x[1]);
  return ws.length<4?miniFor("t"):some(ws,2).map(([w,m])=>({ask:`Hikoyada qaysi so‘z “<b>${m}</b>” degani?`,ans:w,opts:shuffle([w,...some(ws.filter(x=>!senses(x[1]).some(z=>senses(m).includes(z))),2).map(x=>x[0])])}))};

function renderGram(){
  const g=GR[unit],rs=RULES[unit];
  learnPage($("view"),g.i,[["idea","Asosiy g‘oya","",visual(g.v),"","Asosiy g‘oya",()=>ruleMini(0,1)]].concat(rs.map((r,n)=>["r"+n,r.n,"",`${formulas(r)}<p class="gx">${rich(r.x)}</p><div class="exs">${r.ex.map(example).join("")}</div>`,"",r.n,()=>ruleMini(n)]))
    .concat([["err","Xatoni toping","Ikki gapdan biri xato. To‘g‘risini tanlang.","","","",errMini(g.e)]]),lessonEnd(false))}
const lessonEnd=cards=>`<div class="panel lend"><h2>${S.read[unit]?"Bu darsni o‘qigansiz":"Dars tugadi"}</h2><p>Endi mashqlarda sinab ko‘ring.</p><div class="row-btns"><button class="btn signal" data-a="learned">${S.read[unit]?"Mashqlarga o‘tish":"Tugatdim, mashqlarga o‘tish"}</button><button class="btn" data-a="mode" data-m="${cards?"card":"list"}">${cards?"Kartochkalar":"Qisqacha qoidalar"}</button></div></div>`;
/* hamma qoida bitta sahifada */
function renderSheet(){$("view").innerHTML=`<p class="hint">Mashqdan oldin tez eslab olish uchun.</p>${RULES[unit].map((r,n)=>`<section class="gs slide" style="--i:${n}"><h3>${r.n}</h3>${formulas(r)}<p>${rich(r.x)}</p></section>`).join("")}<button class="btn signal center" data-a="mode" data-m="ex">Mashqlarga o‘tish</button>`}

/* tez tekshiruv savollari dars matnidan tuziladi */
const some=(a,n)=>shuffle(a.slice()).slice(0,n);
/* gap mazmuniga ham mos kelib qoladigan variantlar berilmaydi */
function gap(line,answer,ok,pool,key,hint){
  const [en,uz]=cut(line),segs=[...en.matchAll(/\*([^*]+)\*/g)],first=pool==="first",s=first?segs[0]:segs[segs.length-1];
  const words=s[1].split(" "),w=first?words[0]:words[words.length-1],from=first?s.index+1:s.index+1+s[1].length-w.length;
  const sentence=(en.slice(0,from)+"___"+en.slice(from+w.length)).replace(/\*/g,""),right=w.toLowerCase();
  const bad=new Set([right,...ok,...(NOT[key]||"").split(" ")]);
  if(["about","of","on","for"].includes(right)&&hint)["about","of","on","for"].forEach(x=>bad.add(x));
  return{ask:`<b>${esc(sentence)}</b><span class="tr">${hint||uz}</span>`,ans:right,opts:shuffle([right,...some(answer.filter(x=>!bad.has(x)),2)])}}
function miniFor(k){
  const L=LESSON[unit],of=c=>WORDS.filter(w=>w.u===unit&&w.c===c);
  if(k==="t")return some(L.d.split("\n").map(l=>l.split("|")[0].split(" / ").filter(w=>look("t",unit,w))).filter(g=>g.length>1),2).map(g=>{const a=some(g,1)[0];return{ask:`Qaysi so‘z “<b>${look("t",unit,a)}</b>” degani?`,ans:a,opts:shuffle(g.slice())}});
  if(k==="wf")return some(UNITS[unit].wf.split("\n").map(l=>l.split("|").map(cut)).map(f=>{
    const good=f.slice(1).filter(x=>f.every(y=>y===x||!senses(y[1]).some(z=>senses(x[1]).includes(z))));return f.length>2&&good.length?[f,some(good,1)[0]]:null}).filter(Boolean),2)
    .map(([f,a])=>({ask:`Qaysi so‘z “<b>${a[1]}</b>” degani?`,ans:a[0],opts:shuffle([a[0],...some(f.filter(x=>x!==a),2).map(x=>x[0])])}));
  const tl=k==="wf"?[]:VL(unit,k);if(tl.length){const key=unit+".mini"+k,used=seenSet(key),alt={p:["up","down","off","on","out","away","back","in"],pp:["in","on","at","under","to","by","for"],wp:["with","of","at","in","for","to","about","from"]}[k],out=[],hs=[];
    for(let t=0;t<60&&out.length<2;t++){const it=wordGap(`v1:${unit}:${k}:${Math.floor(Math.random()*tl.length)}:${newSeed()}`),h=sign(it);if(used.has(h)||out.some(q=>q.key===it.key))continue;
      const no=new Set([...it.ans,...(NOT[it.key]||"").split(" ")]);if(["about","of","on","for"].includes(it.ans[0]))["about","of","on","for"].forEach(x=>no.add(x));
      hs.push(h);out.push({key:it.key,ask:`<b>${it.text.replace("_","___")}</b><span class="tr">${it.key}: ${look(k,unit,it.key)}</span>`.replace(it.key+":",""),ans:it.ans[0],why:`<b>${it.key}</b>: ${look(k,unit,it.key)}`,opts:shuffle([it.ans[0],...some(alt.filter(x=>!no.has(x)),2)])})}
    markSeen(key,hs);return out}
  const lines=L[k].split("\n"),ws=of(k),pool={p:["up","down","off","on","out","away","back","in"],pp:["in","on","at","under","to"],wp:["with","of","at","in","for","to","about","from"]}[k];
  return some(ws.map((_,i)=>i),2).map(i=>gapFor(k,ws[i],lines[i],BANK[unit][k].find(it=>it.key===ws[i].en),pool))}
const gapFor=(k,w,line,it,pool)=>{
  const ok=it?it.ans.flatMap(a=>a.split(" ")):[];
  return k==="pp"?gap(line,pool,ok,"first",w.en,""):gap(line,pool,ok,"",w.en,k==="wp"?w.uz:"")};
function pickMini(b){
  const q=lesson.mini[+b.dataset.q],v=q.opts[+b.dataset.o],ok=v===q.ans;if(q.done)return;q.done=true;
  b.parentElement.querySelectorAll("button").forEach((x,n)=>{x.disabled=true;if(q.opts[n]===q.ans)x.classList.add("right");else if(x===b)x.classList.add("wrong")});hit(b,ok);
  const fb=b.closest(".mq").querySelector(".mfb");
  if(ok){q.right=true;if(q.why)fb.innerHTML=`<p class="why">${q.why}</p>`;const lk=$("lk");if(lk)lk.lastElementChild.textContent=`Avval savollar: ${left()} ta qoldi`;if(!left())unlock()}
  else fb.innerHTML=`<p class="why">${q.why||`To‘g‘ri javob: <b>${q.ans}</b>`}</p><button class="btn" data-a="remini" data-q="${b.dataset.q}">Yana bir savol</button>`}


function renderLearn(){
  const view=$("view");
  if(unit==="all"){renderGuide(view);return}
  const L=LESSON[unit],of=c=>WORDS.filter(w=>w.u===unit&&w.c===c);
  const list=c=>{const ex=L[c].split("\n");return slides(of(c).map((w,i)=>[w.en,w.uz,example(ex[i])]))};
  const wpx=L.wp.split("\n"),groups={};
  of("wp").forEach((w,i)=>(groups[prepOf(w.en)]??=[]).push([w,wpx[i]]));
  const patterns=slides(Object.entries(groups).sort((a,b)=>b[1].length-a[1].length).map(([p,g])=>[p,g.map(([w])=>w.en.replace(/\([^)]*\) ?/g,"").replace(/ (sb|sth)\b/g,"").split(" ").filter(t=>t!==p).join(" ")).join(", "),`<ul class="pl">${g.map(([w,x])=>`<li><b>${w.en}</b> <span class="tr">${w.uz}</span><span class="pe">${rich(x)}</span></li>`).join("")}</ul>`]));
  const famList=UNITS[unit].wf.split("\n").map(line=>{const [b,...d]=line.split("|").map(cut);return [b[0],b[1],`<ul class="pl">${d.map(([en,uz])=>`<li><b>${affix(b[0],en)}</b> <span class="tr">${uz}</span></li>`).join("")}</ul>`]});
  const fams=slides(famList);
  const diffs=slides(L.d.split("\n").map((l,i)=>{const [t,why,ex]=l.split("|");return [t,"",`<p>${rich(why)}</p>${ex.split("~").map(example).join("")}`]}));
  const story=`<div class="story"><p class="sten">${rich(L.s[0])}</p><p class="stuz" id="stuz" hidden>${rich(L.s[1])}</p><div class="row-btns">${canSpeak?`<button class="btn" data-a="row-say" data-w="${esc(plain(L.s[0]))}">${SPK}Tinglash</button>`:""}<button class="btn" data-a="sttr" aria-expanded="false" aria-controls="stuz">Tarjimasini ko‘rsatish</button></div></div>`;
  learnPage(view,L.i,[
    ["story","Hikoya","Ajratilgan so‘zlar ma’nosini gapdan topib ko‘ring.",story,"","",storyMini],
    ["t","Adashtirmang","O‘xshash so‘zlar va ularning farqi.",diffs,"t"],
    ["p","Phrasal verbs","Bittadan varaqlang, misolni ovoz chiqarib o‘qing.",list("p"),"p"],
    ["pp","Predlogli iboralar","Tayyor birikmalar, butun holda yodlang.",list("pp"),"pp"],
    ["wf","So‘z yasalishi","Qo‘shimcha so‘z turkumini o‘zgartiradi.",()=>`<div class="lrows">${fold("Qo‘shimchalar qoidasi","bosib oching",rules(L.w))}</div>`+fams(),"wf"],
    ["wp","Word patterns","Qaysi so‘z qaysi predlog bilan keladi?",patterns,"wp"],
    ["err","Xatoni toping","Ikki gapdan biri xato. To‘g‘risini tanlang.","","","",errMini(L.e)]
  ],lessonEnd(true));
}
function renderGuide(view){
  const ph=`<div class="lrows">${[
    ["Ot ikki joyda turishi mumkin","Fe’l + qo‘shimcha + ot yoki fe’l + ot + qo‘shimcha.","*Turn off* the light.=Chiroqni o‘chir.~*Turn* the light *off*.=Chiroqni o‘chir."],
    ["Olmosh faqat o‘rtada turadi","It, him, her, them kabi olmoshlar fe’l bilan qo‘shimcha orasiga qo‘yiladi. *Turn off it* deyish xato.","*Turn* it *off*.=Uni o‘chir.~*Pick* them *up*.=Ularni yerdan ko‘tar."],
    ["Ba’zilari ajralmaydi","*Look after, get over, come across* kabi birikmalar orasiga so‘z kirmaydi.","I *look after* him.=Men unga qarayman."],
    ["Ba’zilari to‘ldiruvchi olmaydi","*Break down, grow up, take off* (samolyot haqida) o‘zi yetarli.","The car *broke down*.=Mashina buzilib qoldi."]
  ].map(([t,d,x])=>`<div class="lrow"><div class="key"><b>${t}</b><span>${rich(d)}</span></div><div>${x.split("~").map(example).join("")}</div></div>`).join("")}</div>`;
  learnPage(view,"Bu yerda barcha unitlarga tegishli umumiy qoidalar jamlangan. Ularni bir marta tushunib olsangiz, har bir unit osonlashadi.",[
    ["how","Qanday o‘rganish kerak","",rules("Dars|Hikoya va tushuntirishni o‘qing, misollarni ovoz chiqarib ayting.\nKartochka|So‘zlarni o‘ntadan yodlang. Bilmaganingiz o‘zi qaytib chiqadi.\nMashqlar|A dan E gacha bajaring. Har bir xatoning sababini o‘qing.\nXatolarim|Ertasi kuni, 3 kundan keyin va bir haftadan keyin xatolaringizni qayta ishlang."),"","O‘rganish tartibi"],
    ["p","Phrasal verb qoidalari","Phrasal verb: fe’l + *up, off, out* kabi kichik so‘z.".replace(/\*([^*]+)\*/,"<b>$1</b>"),ph,"p","Phrasal verbs"],
    ["wp","Predlogdan keyin nima keladi","Predlogdan keyin ot, olmosh yoki fe’lning -ing shakli keladi. To (infinitiv) kelmaydi.",mistakes("She is good at swim.|She is good at swimming.|*At* predlog, shuning uchun fe’l *-ing* oladi.\nThank you for help me.|Thank you for helping me.|*For* dan keyin ham *-ing* keladi.\nI’m interested in to learn Spanish.|I’m interested in learning Spanish.|*Interested in* + *-ing*."),"wp","Predlog + -ing"],
    ["pos","Qaysi so‘z turkumi kerak?","So‘z yasalishi mashqida avval bo‘sh joyning atrofiga qarang.",rules("Ot|*A, the, my, some* yoki sifatdan keyin keladi.|She made a quick *decision*.\nSifat|Otdan oldin yoki *be, look, feel, become* dan keyin keladi.|a *useful* book, He looks *unhappy*.\nRavish|Fe’lni ta’riflaydi yoki butun gap oldida keladi.|She spoke *quietly*. *Luckily*, we won.\nFe’l|*To, can, must, will* yoki egadan keyin keladi.|You must *memorise* it."),"","So‘z turkumlari"],
    ["wf","Qo‘shimchalar jadvali","Shu qo‘shimchalar B1 darajadagi so‘zlarning katta qismini qamrab oladi.",rules("-ion, -ation|Fe’ldan ot|connect → connection, inform → information\n-ment|Fe’ldan ot|agree → agreement, employ → employment\n-ness, -ity|Sifatdan ot|happy → happiness, able → ability\n-er, -or, -ist, -ian|Odam|play → player, act → actor, art → artist, music → musician\n-ful / -less|Sifat: “bor” va “yo‘q”|use → useful, useless\n-able, -ous, -al, -ive, -y|Sifat|afford → affordable, fame → famous, nature → natural, act → active, fog → foggy\n-ly|Sifatdan ravish|secret → secretly\n-ise, -ify|Fe’l|memory → memorise, simple → simplify\nun-, in-, im-, dis-|Inkor ma’no|unable, incorrect, imperfect, dishonest"),"wf"]
  ],`<div class="panel lend"><h2>Unitni tanlang</h2><div class="chips">${ORDER.map(u=>`<a class="btn u" style="--h:${hue(u)}" href="#unit-${u}">Unit ${u}</a>`).join("")}</div></div>`);
}
/* ---------- statistika: faqat sahifa nomi yuboriladi ---------- */
window.goatcounter={no_onload:true};
document.addEventListener("load",e=>{if(e.target.dataset&&e.target.dataset.goatcounter)track()},true);
let tracked="";
function track(){try{
  const g=window.goatcounter;if(!g||!g.count)return;
  const h=location.hash,p=parse()||h==="#tahlil"||h==="#xatolar"?h.slice(1):"home";
  if(p!==tracked){tracked=p;g.count({path:p,title:p})}}catch(e){}}

/* ---------- ilova qilib o‘rnatish ---------- */
const isApp=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let installEvent=null;
function showInstall(){const b=$("install");if(b)b.hidden=isApp()}
const LINK="https://saidkarim721.github.io/organ/";
function guide(){
  const android=/Android/.test(navigator.userAgent);
  const steps=isIOS?["Sahifani <b>Safari</b>’da oching. Telegram yoki Instagram ichida o‘rnatib bo‘lmaydi.","<b>Ulashish</b> tugmasini bosing: yuqoriga strelkali kvadrat. Ko‘rinmasa, avval <b>•••</b> ni bosing.","Ro‘yxatni pastga surib, <b>Add to Home Screen</b> (ruscha: <b>На экран «Домой»</b>) ni tanlang.","<b>Add</b> (<b>Добавить</b>) ni bosing. Yangi ikonkani birinchi marta internet bilan oching."]
    :android?["Sahifani <b>Chrome</b>’da oching. Telegram ichida o‘rnatib bo‘lmaydi.","Yuqoridagi <b>⋮</b> menyusini bosing.","<b>Install app</b> yoki <b>Add to Home screen</b> (ruscha: <b>Установить приложение</b> yoki <b>Добавить на главный экран</b>) ni tanlang."]
    :["Sahifani <b>Chrome</b> yoki <b>Edge</b>’da oching.","Manzil qatorining o‘ng tomonidagi <b>o‘rnatish</b> belgisini bosing."];
  let d=$("guide");if(!d){d=document.createElement("dialog");d.id="guide";d.setAttribute("aria-labelledby","gt");document.body.append(d);
    d.addEventListener("click",async e=>{if(e.target===d||e.target.closest("[data-g=close]")){d.close();return}
      const c=e.target.closest("[data-g=copy]");if(c){try{await navigator.clipboard.writeText(LINK);c.textContent="Nusxalandi"}catch(x){c.textContent=LINK}}})}
  d.innerHTML=`<div class="gbox"><h2 id="gt">Ilovani o‘rnatish</h2><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol>${isIOS?'<p class="hint">Ilovadagi natijalar Safari’dagidan alohida saqlanadi.</p>':""}<div class="row-btns"><button class="btn signal" data-g="close">Tushunarli</button><button class="btn" data-g="copy">Havolani nusxalash</button></div></div>`;
  d.showModal()}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;showInstall()});
window.addEventListener("appinstalled",()=>{installEvent=null;showInstall();toast("O‘rgan o‘rnatildi")});
window.addEventListener("offline",()=>{if(navigator.serviceWorker&&navigator.serviceWorker.controller)toast("Internet uzildi. O‘rgan ishlayveradi")});
if("serviceWorker" in navigator&&window.isSecureContext&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

/* ---------- boshqaruv ---------- */
const reset=()=>{quiz=null;typ=null;M=null;X=null;combo=0;newBatch()};
function route(){
  clearTimeout(timer);clearInterval(clock);flying=false;LIB.leave();CLS.leave();PLAY.leave();
  const h=location.hash,r=parse(),soft=same(r);
  if(r&&!r.mode){r.mode=r.u==="gram"?"ex":isG(r.u)?(S.read[r.u]?"ex":"learn"):r.u!=="all"&&!S.read[r.u]?"learn":S.mode;history.replaceState(null,"","#unit-"+r.u+"/"+r.mode)}
  track();
  if(soft){window.scrollTo(0,0);applyMode(r);renderView();return}
  
  if(r){
    const u=r.u;
    unit=u;page="unit";cat=pending&&pending.cat||"all";find=pending&&pending.find||"";pending=null;if(typeof u==="number"){S.last=u;lastUnit=u;visit("#unit-"+u,"","")}
    reset();applyMode(r);renderUnit();
  }else{
    pending=null;
    unit=null;X=null;page=h==="#tahlil"?"stats":h==="#xatolar"?"weak":ACC.page(h)||LIB.page(h)||CLS.page(h)||RANK.page(h)||PLAY.page(h)||"home";
    if(page==="stats")renderStats();else if(page==="weak")renderWeak();else if(LIB.owns(page))LIB.render(page);else if(CLS.owns(page))CLS.render(page);else if(RANK.owns(page))RANK.render(page);else if(PLAY.owns(page))PLAY.render();else if(page!=="home")ACC.render(page);else renderHome();
    if(h===COURSE){const ico=app.querySelector(`.urow[data-u="${lastUnit}"] .ico`);if(ico)ico.style.viewTransitionName="uico"}
  }
  LIB.nav();window.scrollTo(0,0);
}
const MODES=["learn","card","ex","test","write","match","list"];
function parse(){const m=location.hash.match(/^#unit-(\d+|all|gram)(?:\/([a-z]+))?(?:\/([a-z]+))?$/);if(!m)return null;
  const u=/\d/.test(m[1])?+m[1]:m[1];if(typeof u==="number"&&!ALL.includes(u)||u==="gram"&&!GORDER.length)return null;
  const ok=u==="gram"?["ex"]:isG(u)?["learn","ex","list"]:MODES,mode=ok.includes(m[2])?m[2]:null;
  return{u,mode,kind:mode==="ex"&&((isG(u)?GK:VK).includes(m[3])||m[3]==="exam")?m[3]:null}}
const same=r=>!!r&&page==="unit"&&unit===r.u&&!pending;
function applyMode(r){
  S.mode=r.mode;local();
  if(S.mode==="card"&&!queue.length)newBatch();
  if(typ&&typ.state){typ.i++;typ.state=null;typ.val=""}
  if(quiz&&quiz.picked!==null){quiz.i++;quiz.picked=null;options()}
  if(M&&M.done.size<M.pairs.length)M=null;
  if(S.mode==="ex"){if(!r.kind)X=null;else if(!X||X.route!==r.kind)startEx(r.kind)}
}
const at=(mode,kind)=>go("#unit-"+unit+"/"+mode+(kind?"/"+kind:""));
function navigate(){
  if(!same(parse())&&document.startViewTransition&&!FX.reduce){const c=tapped&&tapped.isConnected&&!document.querySelector(".uhead .cov,.course .cov")?tapped:null;tapped=null;if(c)c.style.viewTransitionName="cov";const t=document.startViewTransition(route);t.ready.catch(()=>{});t.finished.catch(()=>{})}
  else route();
}
function go(target,opts){pending=opts||null;if(location.hash===target)navigate();else location.hash=target}
let armed=null,tapped=null;
app.addEventListener("click",e=>{
  const cv=e.target.closest("a");tapped=cv?[...cv.querySelectorAll(".cov")].pop()||null:null;
  const card=e.target.closest("a.urow");
  if(card){app.querySelectorAll(".ico").forEach(i=>i.style.viewTransitionName="");const i=card.querySelector(".ico");if(i)i.style.viewTransitionName="uico"}
  const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
  if(a==="flip")flip();
  else if(a==="know")mark(true);
  else if(a==="again")mark(false);
  else if(a==="say")speak(queue[0].en);
  else if(a==="row-say")speak(b.dataset.w);
  else if(a==="batch"){newBatch();renderView()}
  else if(a==="redo"){pool().forEach(w=>unknow(K(w)));save();reset();renderView()}
  else if(a==="mode")at(b.dataset.m);
  else if(a==="install"){const ev=installEvent;if(ev){installEvent=null;ev.prompt()}else guide()}
  else if(a==="first")go("#unit-1/learn");
  else if(a==="cat"){cat=b.dataset.c;quiz=typ=M=null;newBatch();renderView()}
  else if(a==="dir"){S.dir=S.dir==="en"?"uz":"en";local();quiz=typ=M=null;newBatch();renderView()}
  else if(a==="pick")pickTest(b);
  else if(a==="tnext")testNext();
  else if(a==="retest"){quiz=null;renderView()}
  else if(a==="give"){typ.val="";answer(false)}
  else if(a==="wnext")writeNext();
  else if(a==="rewrite"){typ=null;renderView()}
  else if(a==="reveal")b.classList.toggle("show");
  else if(a==="goto")pending={find:b.dataset.w};
  else if(a==="start")at("ex",b.dataset.k);
  else if(a==="exmenu")at("ex");
  else if(a==="opt"){const i=+b.dataset.i,it=X.items[i],f=it.opts[+b.dataset.o][0];if(X.checked)return;X.val[i]=f;X.armed=false;FX.sfx.tap();
    b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
    const pre=it.text.split("_")[0].trim(),sl=$("sl"+i);sl.textContent=/^[“"]?$/.test(pre)?f[0].toUpperCase()+f.slice(1):f;sl.classList.remove("drop");void sl.offsetWidth;sl.classList.add("drop");counter()}
  else if(a==="hint"&&isGi(X.items[+b.dataset.i])){b.innerHTML=ruleText(X.items[+b.dataset.i]);b.classList.add("shown")}
  else if(a==="hint"){const it=X.items[+b.dataset.i];const m=it.k==="wf"?(family(it.u,it.base).find(x=>[it.ans[0],it.ans[0].slice(0,-1)].includes(x[0].replace("(ination)","")))||[])[1]:look(it.k,it.u,it.key);
    b.textContent=it.k==="wf"?`${POS[it.pos]||"boshqa shakl"} kerak. Ma’nosi: ${m||"?"}`:`Ma’nosi: ${m||"?"}`;b.classList.add("shown")}
  else if(a==="check")check();
  else if(a==="fix"){const bad=X.items.filter((_,i)=>!X.res[i].ok),kind=X.kind,way=X.route;session(bad,"Xatolarni qayta ishlash","Faqat adashgan savollaringiz.",kind==="exam"?"mix":kind);X.retry=true;X.route=way;sheetNow()}
  else if(a==="moreex"){startEx(X.route,true);sheetNow()}
  else if(a==="redoex"){const again=X.retry,way=X.route;if(!again)putDraft(draftKey(),null);session(X.items,X.title,X.note,X.kind);X.retry=again;X.route=way;sheetNow()}
  else if(a==="m")pickMatch(b);
  else if(a==="rematch"){M=null;renderView()}
  else if(a==="lex"){if(X&&X.checked)X=null;at("ex",b.dataset.k)}
  else if(a==="lesson"){jumpTo=b.dataset.k;at("learn")}
  else if(a==="step")goStep(+b.dataset.n);
  else if(a==="sl")moveSlide(+b.dataset.d);
  else if(a==="slall"){lesson.sl.all=!lesson.sl.all;drawSlide(0)}
  else if(a==="tomini")toMini();
  else if(a==="remini")newMini(+b.dataset.q);
  else if(a==="replay"){const v=$("vis"),c=v.cloneNode(true);v.replaceWith(c);FX.sfx.tap()}
  else if(a==="tok"&&!X.checked){const i=+b.dataset.i,n=+b.dataset.n;setToks(i,usedToks(i).concat(n),n)}
  else if(a==="untok"&&!X.checked){const i=+b.dataset.i,u=usedToks(i);u.splice(+b.dataset.p,1);setToks(i,u)}
  else if(a==="view"){S.view=b.dataset.v;local();drawPath()}
  else if(a==="stage"){if(S.view!=="path"&&S.view){S.view="path";drawPath()}const d=$("st"+b.dataset.n);d.open=true;d.scrollIntoView({behavior:FX.reduce?"auto":"smooth",block:"center"})}
  else if(a==="mini")pickMini(b);
  else if(a==="sttr"){const t=$("stuz");t.hidden=!t.hidden;b.setAttribute("aria-expanded",!t.hidden);b.textContent=t.hidden?"Tarjimasini ko‘rsatish":"Tarjimasini yashirish"}
  else if(a==="learned"){S.step[unit]=0;if(!S.read[unit]){S.read[unit]=Date.now();save();FX.sfx.win();toast("Unit "+unit+" darsi o‘qildi")}at("ex")}
  else if(a==="quick"){const mode=b.dataset.m;go(mode==="match"?"#unit-all/match":mode==="exam"?"#unit-all/ex/exam":"#unit-"+S.last+"/"+mode)}
  else if(a==="drill")go("#unit-"+b.dataset.u+"/ex/"+b.dataset.k);
  else if(a==="sound"){S.sound=!S.sound;local();FX.sound(S.sound);b.innerHTML=S.sound?SND:MUTE;b.setAttribute("aria-label",S.sound?"Ovozni o‘chirish":"Ovozni yoqish");if(S.sound)FX.sfx.right()}
  else if(a==="reset"){
    if(armed){clearTimeout(armed);armed=null;Object.assign(S,EMPTY(),{resetAt:Date.now()});try{localStorage.removeItem(DKEY)}catch(e){}save();sync.flush();navigate();toast("Natija o‘chirildi")}
    else{b.textContent="O‘chirish uchun yana bir marta bosing";armed=setTimeout(()=>{armed=null;b.textContent="Natijani o‘chirish"},3000)}}
});
function sheetNow(){sheet($("view"));window.scrollTo(0,0)}
document.addEventListener("keydown",e=>{
  if(unit===null||S.mode!=="card"||!queue.length||e.target.closest("input"))return;
  if(e.key==="ArrowRight")mark(true);
  else if(e.key==="ArrowLeft")mark(false);
  else if((e.key===" "||e.key==="Enter")&&!e.target.closest("button,a")){e.preventDefault();flip()}
});
document.addEventListener("animationend",e=>{if(e.animationName==="shake")e.target.classList.remove("shake")});
window.addEventListener("hashchange",navigate);
document.addEventListener("visibilitychange",()=>{if(document.hidden)sync.flush()});
route();
ACC.start();

