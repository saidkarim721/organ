/* Animatsiya va ovoz */
const FX=(()=>{
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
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

/* ---- raqam sanash ---- */
function count(el,to,suffix=""){if(reduce){el.textContent=to+suffix;return}
  const t0=performance.now(),step=now=>{const k=Math.min(1,(now-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-k,3)))+suffix;if(k<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)}

return{reduce,sfx,count,sound:v=>{on=v}};
})();

