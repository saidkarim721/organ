/* 3D qatlam: aylanadigan kitoblar, bosh sahifadagi sahna, javonlar, buyumlar va kitob ochilishi.
   Hammasi CSS 3D, kutubxonasiz. “Harakatni kamaytirish” yoqilgan bo‘lsa, sahnalar qimirlamaydi. */
const SCENE=(()=>{
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
/* bitta kitob: oldi asl muqova, yonida umurtqa va varaqlar */
const book=(id,title,cls="")=>`<span class="bk ${cls}" style="--bh:${COVERS.hue(id)??214}"><span class="bk3"><i class="f-in"></i><i class="f-back"></i><i class="f-spine"><s>${title}</s></i><i class="f-page"></i><i class="f-top"></i><i class="f-bot"></i><span class="f-front">${COVERS.img(id,title)}</span></span></span>`;

/* ---------- bosh sahifa: kitoblar halqasi. Suring, o‘rtadagisini bosing ---------- */
let ring=null;
function mount(quiet){
  const el=document.getElementById("ring");if(ring)cancelAnimationFrame(ring.raf);ring=null;if(!el)return;
  const it=[...el.querySelectorAll(".hbook")],n=it.length;if(!n)return;
  const start=Math.max(0,it.findIndex(x=>x.hasAttribute("data-on"))),hero=el.closest(".hero");
  const r=ring={el,it,n,pos:quiet||FX.reduce?start:start-1.6,to:start,v:0,mx:0,my:0,drag:null,raf:0,at:-1};
  const near=i=>{let d=(i-r.pos)%n;if(d>n/2)d-=n;if(d<-n/2)d+=n;return d};
  const paint=t=>{
    it.forEach((x,i)=>{const d=near(i),a=Math.abs(d),s=Math.sign(d),k=Math.min(a,1),idle=FX.reduce?0:Math.sin(t/1700+i)*3*(1-k);
      const ry=-s*k*48+(1-k)*(r.mx*26-20)+idle,rx=(1-k)*(-r.my*12);
      x.style.transform=`translate3d(${(s*(k*.86+Math.max(0,a-1)*.42)).toFixed(3)}em,${(FX.reduce?0:Math.sin(t/1300+i*2)*.012*(1-k)).toFixed(3)}em,${(-k*.62-Math.max(0,a-1)*.5).toFixed(3)}em) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      x.style.zIndex=20-Math.round(a*6);x.style.opacity=a>2?Math.max(0,1-(a-2)*2):1;x.style.setProperty("--dim",Math.min(.55,a*.3).toFixed(2))});
    const c=((Math.round(r.pos)%n)+n)%n;if(c!==r.at){r.at=c;focus(c)}};
  const focus=c=>{it.forEach((x,i)=>{x.tabIndex=i===c?0:-1;x.classList.toggle("on",i===c)});hero.style.setProperty("--stage",`hsl(${it[c].dataset.h} 72% 34%)`);
    const cap=document.getElementById("rcap");cap.querySelector("b").textContent=it[c].dataset.t;cap.querySelector("small").textContent=it[c].dataset.s;cap.href=it[c].getAttribute("href")};
  const loop=t=>{if(ring!==r||!el.isConnected)return;if(!document.hidden&&el.getBoundingClientRect().bottom>0){if(!r.drag)r.pos+=(r.to-r.pos)*(1-Math.exp(-(t-(r.t||t))/150));paint(t)}r.t=t;r.raf=requestAnimationFrame(loop)};
  r.move=d=>{r.to=Math.round(r.to)+d;if(FX.reduce){r.pos=r.to;paint(0)}FX.sfx.flip()};
  el.onpointerdown=e=>{if(e.button)return;r.drag={x:e.clientX,p:r.pos,far:0,last:e.clientX,v:0}};
  el.onpointermove=e=>{const b=el.getBoundingClientRect();if(e.pointerType==="mouse"){r.mx=clamp((e.clientX-b.left)/b.width*2-1,-1,1);r.my=clamp((e.clientY-b.top)/b.height*2-1,-1,1)}
    const d=r.drag;if(!d)return;const w=it[0].offsetWidth*.95,dx=e.clientX-d.x;d.far=Math.max(d.far,Math.abs(dx));d.v=e.clientX-d.last;d.last=e.clientX;if(d.far>6){if(!el.hasPointerCapture(e.pointerId))try{el.setPointerCapture(e.pointerId)}catch(x){}r.pos=d.p-dx/w;if(FX.reduce)paint(0)}};
  const end=()=>{const d=r.drag;if(!d)return;r.drag=null;if(d.far>6){r.to=Math.round(r.pos-clamp(d.v/22,-1,1)*.6);r.stop=Date.now();if(FX.reduce){r.pos=r.to;paint(0)}}};
  el.onpointerup=end;el.onpointercancel=end;el.onpointerleave=()=>{r.mx=r.my=0};
  el.ondragstart=e=>e.preventDefault();
  /* chetdagi kitob bosilsa oldinga keladi, o‘rtadagisi ochiladi */
  el.addEventListener("click",e=>{if(Date.now()-(r.stop||0)<350){e.preventDefault();e.stopPropagation();return}const a=e.target.closest(".hbook");if(!a||!e.detail)return;const d=Math.round(near(it.indexOf(a)));if(d){e.preventDefault();e.stopPropagation();r.move(d)}},true);
  el.parentNode.querySelectorAll("[data-turn]").forEach(b=>{b.onclick=()=>r.move(+b.dataset.turn)});
  paint(0);if(!FX.reduce)r.raf=requestAnimationFrame(loop)}

/* ---------- javon: surilganda kitoblar o‘quvchiga qarab buriladi ---------- */
function shelves(root){root.querySelectorAll(".pchips").forEach(s=>{const it=[...s.querySelectorAll(".bk3")];if(!it.length)return;let q=0;
  const paint=()=>{q=0;const w=s.clientWidth,x0=s.scrollLeft;it.forEach(b=>{const a=b.closest("a"),k=clamp((a.offsetLeft-s.offsetLeft+a.offsetWidth/2-x0)/w*2-1,-1.4,1.4);b.style.setProperty("--ry",(-24+k*-16).toFixed(1)+"deg")})};
  s.onscroll=()=>{if(!q&&!FX.reduce)q=requestAnimationFrame(paint)};paint()})}

/* ---------- katta kitob: barmoq yoki sichqon bilan har tomonga aylantiriladi ---------- */
function turn(root){root.querySelectorAll(".bk.lg .bk3").forEach(b=>{let ry=-30,rx=4,d=null;const h=b.parentNode,set=()=>{b.style.setProperty("--ry",ry+"deg");b.style.setProperty("--rx",rx+"deg")};set();
  h.onpointerdown=e=>{d={x:e.clientX,y:e.clientY,ry,rx};b.classList.add("held");try{h.setPointerCapture(e.pointerId)}catch(x){}};
  h.onpointermove=e=>{if(!d)return;ry=d.ry+(e.clientX-d.x)*.7;rx=clamp(d.rx-(e.clientY-d.y)*.3,-30,30);set()};
  h.onpointerup=h.onpointercancel=()=>{if(!d)return;d=null;b.classList.remove("held");ry=Math.round((ry+30)/360)*360-30;rx=4;set()}})}

/* ---------- kitob ochilib, sahifaga kiriladi ---------- */
let busy=false;
function open(a){const src=a.querySelector(".bk");if(!src||busy||FX.reduce||!src.animate)return false;
  const f=src.getBoundingClientRect(),w=src.offsetWidth;if(!w||f.bottom<0||f.top>innerHeight)return false;busy=true;
  const veil=document.createElement("div");veil.className="opening";veil.setAttribute("aria-hidden","true");const b=src.cloneNode(true);b.classList.remove("lg");b.style.fontSize=w+"px";b.style.left=f.left+f.width/2-w/2+"px";b.style.top=f.top+f.height/2-w*.68+"px";veil.append(b);document.body.append(veil);
  const k=Math.min(innerWidth*.52,300)/w,dx=innerWidth/2-(f.left+f.width/2)+w*k*.18,dy=innerHeight*.45-(f.top+f.height/2),b3=b.querySelector(".bk3"),o={duration:520,easing:"cubic-bezier(.3,.1,.2,1)",fill:"forwards"};
  veil.animate([{background:"rgba(10,10,16,0)"},{background:"rgba(10,10,16,.72)"}],o);
  b.animate([{transform:"none"},{transform:`translate(${dx}px,${dy}px) scale(${k})`}],o);
  b3.animate([{transform:"perspective(5em) rotateY(-24deg)"},{transform:"perspective(5em) rotateY(0deg) rotateX(8deg)"}],o);
  b.querySelector(".f-front").animate([{transform:"translateZ(.08em) rotateY(0)"},{transform:"translateZ(.08em) rotateY(-158deg)"}],{duration:560,delay:260,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
  FX.sfx.flip();
  setTimeout(()=>{SCENE.flying=true;const h=a.getAttribute("href");if(location.hash===h)navigate();else location.hash=h;
    setTimeout(()=>{SCENE.flying=false;b.animate([{opacity:1},{opacity:0}],{duration:260,fill:"forwards"});const z=veil.animate([{opacity:1},{opacity:0}],{duration:340,easing:"ease-out",fill:"forwards"});const end=()=>{veil.remove();busy=false};z.onfinish=end;setTimeout(end,600)},40)},700);
  return true}
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||!e.isTrusted)return;const a=e.target.closest("a.hbook,.pchips a.on");if(a&&open(a))e.preventDefault()});

/* ---------- buyumlar ---------- */
const layers=(n,c="")=>Array.from({length:n},(_,i)=>`<i class="${c}" style="--z:${i}"></i>`).join("");
const coin=(txt,cls="",label="")=>`<span class="coin ${cls}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}><span class="coin3">${layers(9,"rim")}<b class="cb">${txt}</b><b>${txt}</b></span></span>`;
const pips={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const dice=()=>`<span class="obj dice" aria-hidden="true"><span class="o3">${[1,2,3,4,5,6].map(n=>`<i class="d${n}">${pips[n].map(p=>`<u style="grid-area:${Math.ceil(p/3)}/${(p-1)%3+1}"></u>`).join("")}</i>`).join("")}</span></span>`;
const cards=()=>'<span class="obj duo" aria-hidden="true"><span class="o3"><i>book</i><i>kitob</i></span></span>';
const target=()=>`<span class="obj aim" aria-hidden="true"><span class="o3">${layers(5)}<u></u></span></span>`;
const keycap=()=>'<span class="obj cap" aria-hidden="true"><span class="o3"><i class="t">A</i><i class="s1"></i><i class="s2"></i></span></span>';
const slab=(h,c)=>`<span class="slab" style="--bh:${h};--c1:${c}"><i class="t"></i><i class="s"></i><i class="p"></i></span>`;
const stack=()=>`<span class="obj stack" aria-hidden="true"><span class="o3">${slab(192,0)+slab(350,1)+slab(46,2)+slab(118,3)}</span></span>`;
const papers=()=>'<span class="obj papers" aria-hidden="true"><span class="o3"><i></i><i></i><i><svg class="mk" viewBox="0 0 24 24"><path d="M5 13l5 5L20 6"/></svg></i></span></span>';
/* sahifa sarlavhasidagi buyum */
const prop=p=>({library:stack,part:stack,tasks:papers,group:papers,submit:papers,premium:()=>coin("P","prop"),rating:()=>coin("1","prop"),profile:()=>coin("O‘","prop"),login:()=>coin("O‘","prop"),signup:()=>coin("O‘","prop"),stats:target,weak:target}[p]||(()=>""))();
const after=quiet=>{mount(quiet);turn(document);shelves(document)};
return{book,open,mount,shelves,turn,after,coin,dice,cards,target,keycap,prop,flying:false}})();
