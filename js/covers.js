/* Kitoblarning asl muqovalari (covers/<qism>.jpg) va muqovadan olingan rang tusi.
   Yangi qism uchun: 300 px enli rasmni covers/ ga qo‘ying va shu yerga qism id’si bilan tusini yozing. */
const COVERS=(()=>{
const HUE={"destination-b1":192,"destination-b2":18,"destination-c1c2":258,"words-1":96,"words-2":6,"words-3":214,"words-4":312,"words-5":160,"words-6":226,"rc-1":336,"rc-2":118,"rc-3":226,"listening-strategies-1":222,
  "cam-ac-1":336,"cam-ac-2":282,"cam-gt-11":198,"cam-gt-12":198,"cam-gt-13":198,"cam-gt-14":186,"cam-gt-15":186,"cam-gt-16":186,"cam-gt-17":186,"cam-gt-18":186};
for(let i=3;i<22;i++)HUE["cam-ac-"+i]=i<11?246:i<14?212:i<19?258:350;
for(let i=19;i<22;i++)HUE["cam-gt-"+i]=350;
/* 1–10-kitoblarda Academic va General Training bitta muqovada */
const file=id=>{const m=id.match(/^cam-gt-(\d+)$/),k=m&&+m[1]<11?"cam-ac-"+m[1]:id;return HUE[k]===undefined?"":k};
/* bosh sahifada to‘plam oldida turadigan qismlar */
const FRONT={"cambridge-ielts":["cam-ac-21","cam-ac-16","cam-ac-1"],destination:["destination-b2","destination-b1","destination-c1c2"],words4000:["words-1","words-3","words-4"]};
const img=(id,title="",cls="")=>file(id)?`<img class="cov ${cls}" src="covers/${file(id)}.jpg" alt="" width="300" height="400" decoding="async">`:`<span class="cov none ${cls}"><b>${title}</b></span>`;
return{img,hue:id=>HUE[file(id)],front:(b,ids)=>(FRONT[b]||[]).filter(x=>ids.includes(x)).concat(ids).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3)};
})();
