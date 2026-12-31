'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),{randomUUID}=require('crypto');
const {generate,cells,score,norm}=require('../public/engine'),{loadBank,refill}=require('./generate');
const PUB=path.join(__dirname,'..','public'),S=new Map,GUARD=9e4,SILENT=2e4;
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.txt':'text/plain'};
let filling=false;
const fail=(code)=>{throw{code}};
const remain=s=>s.run?s.left-(Date.now()-s.run):s.left;
function stop(s,at=Date.now()){if(s.run){s.left-=at-s.run;s.run=null}}
function get(id){const s=S.get(id);if(!s)fail(404);
  if(s.run&&Date.now()-s.seen>SILENT){stop(s,s.seen);s.away=s.seen} // klien hilang: offline atau dibekukan
  if(s.away&&Date.now()-s.away>GUARD){S.delete(id);fail(410)}
  return s}
function board(s,letters={}){return s.words.map(w=>({answer:w.answer,mine:cells(w).map(k=>norm(letters[k]||'').slice(0,1)||'_').join('')}))}
const api={
  session({diff,dur,seen}){
    if(!['easy','medium','hard'].includes(diff)||![5,10,15].includes(dur))fail(400);
    const all=loadBank().filter(f=>f.difficulty===diff),used=new Set(Array.isArray(seen)?seen:[]);
    let pool=all.filter(f=>!used.has(f.id));
    if(pool.length<30&&process.env.ANTHROPIC_API_KEY&&!filling){filling=true;refill(diff,20).catch(e=>console.error(e.message)).finally(()=>filling=false)}
    if(pool.length<12)pool=all;
    const words=generate(pool,Math.random()*2**31|0),id=randomUUID(),total=dur*6e4;
    S.set(id,{words,ids:words.map(w=>all.find(f=>norm(f.answer)===w.answer).id),total,left:total,run:Date.now(),seen:Date.now(),born:Date.now(),hints:0});
    return{id,left:total,words:words.map(w=>({...w,answer:'?'.repeat(w.answer.length)}))}},
  act({id,a}){const s=get(id);s.seen=Date.now();
    if(a==='pause'||a==='away'){stop(s);if(a==='away')s.away??=Date.now()}
    if(a==='resume'){s.away=null;s.run??=Date.now()}
    return{left:Math.max(0,remain(s))}},
  hint({id,i,letters={}}){const s=get(id),w=s.words[i];if(!w||!s.run||remain(s)<=0)fail(409);
    const k=cells(w),n=k.findIndex((c,j)=>letters[c]!==w.answer[j]);if(n<0)return{};
    s.hints++;return{key:k[n],ch:w.answer[n]}},
  submit({id,letters}){const s=get(id),left=Math.max(0,remain(s)),rows=board(s,letters);S.delete(id);
    const ok=rows.filter(r=>r.mine===r.answer).length;
    return{rows,ids:s.ids,ok,timeout:left<=0,used:Math.round((s.total-left)/1e3),r:score(ok,rows.length,left,s.total,s.hints)}}
};
const hits=new Map;
setInterval(()=>{hits.clear();for(const[id,s]of S)if(Date.now()-s.born>36e5*3)S.delete(id)},6e4).unref();
http.createServer((req,res)=>{
  const send=(c,b,t='application/json')=>{res.writeHead(c,{'content-type':t,'x-content-type-options':'nosniff'});res.end(b)};
  const url=req.url.split('?')[0];
  if(req.method==='POST'&&url.startsWith('/api/')){
    const ip=req.socket.remoteAddress,n=(hits.get(ip)||0)+1;hits.set(ip,n);if(n>300)return send(429,'{}');
    let b='';req.on('data',d=>{b+=d;if(b.length>2e4)req.destroy()});
    return req.on('end',()=>{try{const f=Object.hasOwn(api,url.slice(5))&&api[url.slice(5)];if(!f)return send(404,'{}');send(200,JSON.stringify(f(JSON.parse(b))))}catch(e){send(e.code||400,'{}')}})}
  const name=url==='/'?'index.html':url.slice(1),file=path.join(PUB,name);
  if(!file.startsWith(PUB+path.sep))return send(403,'');
  fs.readFile(file,(e,d)=>e?send(404,'Tidak ditemukan','text/plain'):send(200,d,TYPE[path.extname(file)]||'text/plain'));
}).listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
