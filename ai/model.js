'use strict';
// Naive Bayes buatan sendiri: tanpa API, tanpa LLM, tanpa dependensi.
const tokens=t=>{const w=t.toLowerCase().match(/\p{L}+/gu)||[];return w.concat(w.slice(1).map((x,i)=>w[i]+'_'+x),w.map(x=>'^'+x.slice(0,4)))};
const levelFeatures=(answer,clue)=>tokens(clue).concat('len'+Math.min(answer.length,10),'len'+Math.min(answer.length,10),'kata'+Math.min(clue.split(/\s+/).length,9));
function train(rows){const m={n:{},total:{},count:{},vocab:{}};
  for(const[f,y]of rows){m.n[y]=(m.n[y]||0)+1;m.count[y]??=Object.create(null);for(const t of f){m.count[y][t]=(m.count[y][t]||0)+1;m.total[y]=(m.total[y]||0)+1;m.vocab[t]=1}}
  m.vocab=Object.keys(m.vocab).length;return m}
function predict(m,f){const all=Object.values(m.n).reduce((a,b)=>a+b,0);
  const s=Object.keys(m.n).map(y=>[y,f.reduce((v,t)=>v+Math.log(((Object.hasOwn(m.count[y],t)?m.count[y][t]:0)+1)/(m.total[y]+m.vocab)),Math.log(m.n[y]/all))]).sort((a,b)=>b[1]-a[1]);
  const p=1/(1+Math.exp(s[1][1]-s[0][1]));return{label:s[0][0],p}}
// Regresi logistik untuk menilai petunjuk; bobot kelas diseimbangkan.
const UMUM=/^(salah satu|sesuatu|hal |yang |bagian |mereka|dia |sebuah halaman|tidak |bukan |seperti |sebagai berikut)|\b(tersebut|tadi|di atas|di bawah|sebelumnya|saya|kita|nanti|kemarin)\b/i;
const prob=(m,f)=>{const u=new Set(f);let z=m.bias;for(const t of u)if(Object.hasOwn(m.w,t))z+=m.w[t]/Math.sqrt(u.size);return 1/(1+Math.exp(-z))};
function fit(rows,pos='baik'){const m={bias:0,w:{}},n={};for(const[,y]of rows)n[y]=(n[y]||0)+1;
  for(let e=0;e<60;e++)for(let j=0;j<rows.length;j++){const[f,y]=rows[(j*101+e*37)%rows.length],u=new Set(f),g=((y===pos)-prob(m,f))*(y===pos?rows.length/(2*n[y]):rows.length/(2*(rows.length-n[pos])))*.5;
    m.bias+=g*.1;for(const t of u){const w=Object.hasOwn(m.w,t)?m.w[t]:0;m.w[t]=w*.999+g/Math.sqrt(u.size)}}
  return m}
const LEVELS=['easy','medium','hard'];
const level=(m,f)=>LEVELS.map(l=>[l,prob(m[l],f)]).sort((a,b)=>b[1]-a[1])[0][0];
const fitLevel=rows=>Object.fromEntries(LEVELS.map(l=>[l,fit(rows,l)]));
module.exports={level,fitLevel,UMUM,prob,fit,tokens,levelFeatures,train,predict};
