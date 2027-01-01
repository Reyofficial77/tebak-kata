'use strict';
// Sesi permainan di perangkat saat server tidak bisa dihubungi. Soal diambil dari offline.json.
async function local(p,b){
  const pack=s=>'L:'+JSON.stringify(s);
  if(p==='session'){
    const all=(await (await fetch('offline.json')).json())[b.lang].filter(f=>f.difficulty===b.diff),seen=new Set(b.seen);
    let pool=all.filter(f=>!seen.has(f.id));if(pool.length<24)pool=all;
    const words=generate(pool,Date.now(),b.diff==='easy'?6:8),ids=words.map(w=>all.find(f=>norm(f.answer)===w.answer).id),total=b.dur*6e4;
    return{id:'luring-'+Date.now(),ids,left:total,token:pack({words,total,left:total,run:Date.now(),help:[]}),words:words.map(w=>({...w,answer:'?'.repeat(w.answer.length)}))}}
  const s=JSON.parse(b.token.slice(2)),left=()=>Math.max(0,s.run?s.left-(Date.now()-s.run):s.left);
  if(p==='act'){
    if(b.a==='pause'||b.a==='away'){s.left=left();s.run=null}
    if(b.a==='resume')s.run??=Date.now();
    return{left:left(),token:pack(s)}}
  if(p==='hint'){
    const w=s.words[b.i],k=cells(w),n=k.findIndex((c,j)=>b.letters[c]!==w.answer[j]);
    if(n<0)return{token:pack(s)};
    if(!s.help.includes(k[n]))s.help.push(k[n]);
    return{key:k[n],ch:w.answer[n],token:pack(s)}}
  const rows=s.words.map(w=>({answer:w.answer,mine:cells(w).map(c=>norm(b.letters[c]||'').slice(0,1)||'_').join(''),help:cells(w).flatMap((c,j)=>s.help.includes(c)?[j]:[])}));
  const ok=rows.filter(r=>r.mine===r.answer).length,l=left();
  return{rows,ok,timeout:l<=0,used:Math.round((s.total-l)/1e3),r:score(ok,rows.length,l,s.total,s.help.length)}}
