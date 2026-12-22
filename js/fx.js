/* Animatsiya va ovoz */
const FX=(()=>{
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(hover: hover) and (pointer: fine)").matches;
const COL=["#ffc53d","#5eead4","#a78bfa","#fb7185","#60a5fa","#4ade80"];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---- zarralar qatlami ---- */
const cv=document.getElementById("fx"),ctx=cv.getContext("2d");
let parts=[],raf=0,W=0,H=0;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
addEventListener("resize",size);size();
function loop(){
  ctx.clearRect(0,0,W,H);
  parts=parts.filter(p=>p.life>0&&p.y<H+40);
  for(const p of parts){
    if(p.wait>0){p.wait--;continue}
    p.life--;p.vy+=p.g;p.vx*=p.drag;p.vy*=p.drag;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;
    ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,p.life/22));ctx.translate(p.x,p.y);ctx.fillStyle=ctx.strokeStyle=p.c;
    if(p.type==="rect"){ctx.rotate(p.rot);ctx.scale(1,Math.cos(p.rot*2.3));ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2)}
    else if(p.type==="ring"){p.s+=4.5;ctx.lineWidth=Math.max(.5,p.life/6);ctx.beginPath();ctx.arc(0,0,p.s,0,7);ctx.stroke()}
    else if(p.type==="text"){const k=Math.min(1,(p.max-p.life)/8);ctx.scale(.6+k*.4,.6+k*.4);ctx.font=`800 ${p.s}px "Bricolage Grotesque",sans-serif`;ctx.textAlign="center";ctx.lineWidth=5;ctx.strokeStyle="rgba(10,16,31,.65)";ctx.strokeText(p.t,0,0);ctx.fillText(p.t,0,0)}
    else if(p.type==="star"){ctx.rotate(p.rot);ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?p.s*.45:p.s,a=i*Math.PI/5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.fill()}
    else{ctx.beginPath();ctx.arc(0,0,Math.max(0,p.s*Math.min(1,p.life/20)),0,7);ctx.fill()}
    ctx.restore();
  }
  if(parts.length)raf=requestAnimationFrame(loop);else{raf=0;ctx.clearRect(0,0,W,H)}
}
const add=p=>{parts.push(Object.assign({vx:0,vy:0,g:0,drag:1,rot:0,vr:0,life:60,max:p.life||60,wait:0},p));if(!raf)raf=requestAnimationFrame(loop)};
const at=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function burst(x,y,n=22,colors=COL){if(reduce)return;
  add({type:"ring",x,y,s:8,c:colors[0],life:26});
  for(let i=0;i<n;i++){const a=rnd(0,7),v=rnd(2,7.5);add({type:i%5===0?"star":"dot",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,g:.16,drag:.96,s:rnd(2,i%5?4:7),vr:rnd(-.2,.2),c:pick(colors),life:rnd(30,56)})}}
function text(x,y,t,c="#ffc53d",s=26){if(reduce)return;add({type:"text",x:Math.max(60,Math.min(W-60,x)),y,vy:-1.6,drag:.97,t,c,s,life:55})}
function confetti(){if(reduce)return;
  const n=W<600?90:170;
  for(let i=0;i<n;i++){const left=i%2===0;add({type:i%9===0?"star":"rect",x:left?-10:W+10,y:H*rnd(.55,.8),vx:(left?1:-1)*rnd(3,W<600?11:17),vy:rnd(-17,-6),g:.3,drag:.975,s:rnd(7,13),rot:rnd(0,6),vr:rnd(-.25,.25),c:pick(COL),life:rnd(110,190),wait:Math.floor(rnd(0,18))})}
  for(let k=0;k<4;k++)setTimeout(()=>burst(rnd(W*.15,W*.85),rnd(H*.15,H*.45),34),250+k*280)}

/* ---- ovoz ---- */
let ac=null,on=true;
function tone(f,t,d,type="sine",vol=.07){try{
  ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();
  const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;
  o.type=type;o.frequency.setValueAtTime(f,s);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(vol,s+.012);g.gain.exponentialRampToValueAtTime(.0008,s+d);
  o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.02)}catch(e){}}
const sfx={
  right(combo=0){if(!on)return;const b=620*Math.pow(1.06,Math.min(combo,10));tone(b,0,.13,"triangle");tone(b*1.5,.08,.2,"triangle")},
  wrong(){if(!on)return;tone(210,0,.18,"sawtooth",.045);tone(150,.09,.26,"sawtooth",.045)},
  flip(){if(!on)return;tone(340,0,.07,"sine",.04);tone(520,.04,.08,"sine",.03)},
  tap(){if(!on)return;tone(480,0,.06,"sine",.035)},
  win(){if(!on)return;[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.3,"triangle",.07))}
};

/* ---- bosh sahifadagi jonli osmon ---- */
function sky(canvas,words){
  const c=canvas.getContext("2d"),host=canvas.parentElement;
  let w=0,h=0,stars=[],flo=[],trail=[],shoot=null,nextShoot=90,t=0,id=0,seen=true,mx=0,my=0,tx=0,ty=0,dead=false;
  function fit(){const d=Math.min(devicePixelRatio||1,2),r=host.getBoundingClientRect();w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0);
    stars=Array.from({length:Math.min(150,Math.round(w*h/3800))},()=>({x:rnd(0,w),y:rnd(0,h),r:rnd(.4,1.7),p:rnd(0,7),s:rnd(.02,.07),z:rnd(.2,1)}));
    flo=Array.from({length:Math.max(9,Math.min(20,Math.round(w/60)))},(_,i)=>word(i,true))}
  function word(i,anywhere){const z=rnd(.3,1);return{t:pick(words),x:rnd(w>760?w*.56:0,w),y:anywhere?rnd(0,h):h+20,s:11+z*13,z,v:.12+z*.32,c:pick(COL),p:rnd(0,7)}}
  const bez=(u,a,b,d,e)=>{const m=1-u;return m*m*m*a+3*m*m*u*b+3*m*u*u*d+u*u*u*e};
  const path=u=>[bez(u,-50,w*.45,w*.5,w+70),bez(u,h*.93,h*.42,h*1.02,h*.08)];
  function frame(){
    t++;mx+=(tx-mx)*.06;my+=(ty-my)*.06;
    c.clearRect(0,0,w,h);c.globalCompositeOperation="lighter";
    [["99,102,241",.78,.2,.55],["20,184,166",.15,.85,.5],["236,72,153",.95,.95,.42]].forEach(([rgb,px,py,pr],i)=>{
      const x=w*px+Math.sin(t*.006+i*2)*w*.14-mx*18,y=h*py+Math.cos(t*.008+i)*h*.12-my*14,r=Math.max(w,h)*pr;
      const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},.30)`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(0,0,w,h)});
    for(const s of stars){c.globalAlpha=.25+.6*Math.abs(Math.sin(t*s.s+s.p));c.fillStyle="#fff";c.beginPath();c.arc(s.x-mx*14*s.z,s.y-my*10*s.z,s.r,0,7);c.fill()}
    if(--nextShoot<0){shoot={x:rnd(w*.3,w),y:rnd(0,h*.35),l:1};nextShoot=rnd(150,330)}
    if(shoot){shoot.x-=9;shoot.y+=4.2;shoot.l-=.025;if(shoot.l<=0)shoot=null;else{const g=c.createLinearGradient(shoot.x,shoot.y,shoot.x+90,shoot.y-42);g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(1,"rgba(255,255,255,0)");c.globalAlpha=shoot.l;c.strokeStyle=g;c.lineWidth=2;c.beginPath();c.moveTo(shoot.x,shoot.y);c.lineTo(shoot.x+90,shoot.y-42);c.stroke()}}
    for(let i=0;i<flo.length;i++){const f=flo[i];f.y-=f.v;if(f.y<-20)flo[i]=word(i,false);
      c.globalAlpha=Math.max(0,Math.min(1,(h-110-f.y)/70))*(w>760?1:.45)*(.10+f.z*.24)*(.75+.25*Math.sin(t*.02+f.p));c.fillStyle=f.c;c.font=`600 ${f.s}px "Bricolage Grotesque",sans-serif`;
      c.fillText(f.t,f.x+Math.sin(t*.01+f.p)*12-mx*34*f.z,f.y-my*22*f.z)}
    const u=(t%620)/620,[x,y]=path(u),[x2,y2]=path(u+.004);
    if(u<.005)trail=[];trail.push([x,y]);if(trail.length>95)trail.shift();
    c.lineCap="round";for(let i=1;i<trail.length;i++){if(i%6<3){c.globalAlpha=i/trail.length*.85;c.strokeStyle="#ffc53d";c.lineWidth=2.2;c.beginPath();c.moveTo(...trail[i-1]);c.lineTo(...trail[i]);c.stroke()}}
    c.save();c.translate(x,y);c.rotate(Math.atan2(y2-y,x2-x));c.globalAlpha=1;
    const gl=c.createRadialGradient(0,0,0,0,0,34);gl.addColorStop(0,"rgba(255,197,61,.55)");gl.addColorStop(1,"rgba(255,197,61,0)");c.fillStyle=gl;c.beginPath();c.arc(0,0,34,0,7);c.fill();
    c.fillStyle="#fff";c.beginPath();c.moveTo(18,0);c.lineTo(-12,-11);c.lineTo(-5,0);c.closePath();c.fill();
    c.fillStyle="#ffd97a";c.beginPath();c.moveTo(18,0);c.lineTo(-12,11);c.lineTo(-5,0);c.closePath();c.fill();c.restore();
    c.globalAlpha=1;c.globalCompositeOperation="source-over";
  }
  function run(){id=0;if(dead||!seen||document.hidden)return;frame();id=requestAnimationFrame(run)}
  const wake=()=>{if(!id&&!reduce&&!dead)id=requestAnimationFrame(run)};
  const move=e=>{const r=host.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5};
  const tap=e=>{if(e.target.closest("a,button"))return;burst(e.clientX,e.clientY,26);text(e.clientX,e.clientY-18,pick(words),pick(COL),24);sfx.tap()};
  host.addEventListener("pointermove",move);host.addEventListener("click",tap);
  const ro=new ResizeObserver(()=>{if(Math.abs(host.clientWidth-w)>1||Math.abs(host.clientHeight-h)>1){fit();if(reduce)frame()}});
  const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()});
  document.addEventListener("visibilitychange",wake);
  fit();if(reduce){t=210;frame()}else wake();
  ro.observe(host);io.observe(host);
  return()=>{dead=true;cancelAnimationFrame(id);ro.disconnect();io.disconnect();document.removeEventListener("visibilitychange",wake)}
}

/* ---- 3D egilish ---- */
let tilted=null;
function untilt(){if(tilted){tilted.style.removeProperty("--rx");tilted.style.removeProperty("--ry");tilted=null}}
if(fine&&!reduce)addEventListener("pointermove",e=>{
  const el=e.target.closest&&e.target.closest(".tilt");
  if(el!==tilted)untilt();if(!el)return;tilted=el;
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.setProperty("--rx",(.5-y)*11+"deg");el.style.setProperty("--ry",(x-.5)*13+"deg");
  el.style.setProperty("--mx",x*100+"%");el.style.setProperty("--my",y*100+"%")},{passive:true});

/* ---- raqam sanash ---- */
function count(el,to,suffix=""){if(reduce){el.textContent=to+suffix;return}
  const t0=performance.now(),step=now=>{const k=Math.min(1,(now-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-k,3)))+suffix;if(k<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)}

return{reduce,burst,text,confetti,sfx,sky,count,at,sound:v=>{on=v}};
})();

