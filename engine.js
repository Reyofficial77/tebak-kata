'use strict';
if(typeof document!=='undefined')try{document.documentElement.dataset.theme=JSON.parse(localStorage['tebak-kata:settings:v1']).theme}catch{}
const norm=s=>String(s).normalize('NFD').toUpperCase().replace(/[^A-Z]/g,'');
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function attempt(pool,r,max){
  const words=[...pool].map(w=>[r(),w]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),g=new Map,out=[];
  const at=(x,y)=>g.get(x+','+y);
  const fits=(w,x,y,d)=>{const dx=d?0:1,dy=d?1:0;let cross=0;
    if(at(x-dx,y-dy)||at(x+dx*w.length,y+dy*w.length))return 0;
    for(let i=0;i<w.length;i++){const cx=x+dx*i,cy=y+dy*i,c=at(cx,cy);
      if(c){if(c.ch!==w[i]||c.d[d])return 0;cross++}
      else if(at(cx+dy,cy+dx)||at(cx-dy,cy-dx))return 0}
    const xs=[x,x+dx*(w.length-1),...[...g.values()].map(c=>c.x)],ys=[y,y+dy*(w.length-1),...[...g.values()].map(c=>c.y)];
    return Math.max(...xs)-Math.min(...xs)<12&&Math.max(...ys)-Math.min(...ys)<12?cross:0};
  const put=(f,w,x,y,d)=>{[...w].forEach((ch,i)=>{const cx=x+(d?0:i),cy=y+(d?i:0),c=at(cx,cy)||{ch,x:cx,y:cy,d:[]};c.d[d]=1;g.set(cx+','+cy,c)});out.push({answer:w,clue:f.clue,x,y,d})};
  for(const f of words){if(out.length>=max)break;const w=norm(f.answer);
    if(!out.length){put(f,w,0,0,0);continue}
    if(out.some(o=>o.answer===w))continue;
    let best;for(const c of g.values())for(let i=0;i<w.length;i++)if(w[i]===c.ch)for(const d of[0,1]){const x=c.x-(d?0:i),y=c.y-(d?i:0),s=fits(w,x,y,d)+r()/2;if(s>=1&&(!best||s>best.s))best={x,y,d,s}}
    if(best)put(f,w,best.x,best.y,best.d)}
  return out}
function generate(pool,seed=Date.now(),max=8){
  const r=rng(seed);let best=[];
  for(let i=0;i<60;i++){const a=attempt(pool,r,max);if(a.length>best.length)best=a;if(best.length===max)break}
  if(best.length<4)throw Error('Grid tidak dapat dibentuk');
  const mx=Math.min(...best.map(w=>w.x)),my=Math.min(...best.map(w=>w.y));
  best.forEach(w=>{w.x-=mx;w.y-=my});
  best.sort((a,b)=>a.y-b.y||a.x-b.x||a.d-b.d);
  let n=0,last;best.forEach(w=>{const k=w.x+','+w.y;if(k!==last){n++;last=k}w.n=n});
  return best}
const cells=w=>[...w.answer].map((_,i)=>(w.x+(w.d?0:i))+','+(w.y+(w.d?i:0)));
function score(correct,total,left,duration,hints){
  const acc=correct/total*100,speed=Math.max(0,left)/duration*100;
  return{acc,speed,hints,final:Math.round(Math.min(100,Math.max(0,acc*.95+speed*.05-hints*2)))}}
if(typeof module!=='undefined')module.exports={norm,generate,cells,score};
