'use strict';
// Logika game tanpa state di memori: sesi disimpan di token terenkripsi yang dipegang browser.
const {randomUUID,createHash,createCipheriv,createDecipheriv,randomBytes}=require('crypto');
const {generate,cells,score,norm}=require('../public/engine'),loadBank=()=>require('./bank.json');
const capitals=require('./capitals'),easy=require('./easy');
// Mudah: hanya kata pendek dan akrab, tanpa nama kota.
const CITY=['MEDAN','PADANG','BANDUNG'],simple=a=>a.length<=6&&!CITY.includes(a)&&a!=='KOMODO';
// AI pencari soal: membaca teks/*.txt saat server mulai, hanya memakai hasil yang sangat yakin.
const fs=require('fs'),path=require('path'),find=require('../ai/find'),model=require('../ai/model.json'),{baca}=require('../ai/sumber');
const found={};
function mined(lang){if(found[lang])return found[lang];const dir=path.join(__dirname,'..','teks');
  try{const docs=fs.readdirSync(dir).filter(f=>f.endsWith('.txt')).map(f=>baca(fs.readFileSync(path.join(dir,f),'utf8'))).filter(d=>d&&d.lang===lang);
    found[lang]=find(docs.map(d=>d.isi).join('\n'),model,lang==='id'?loadBank():[],lang).filter(c=>c.yakin>=.8).map(c=>({id:`ai_${lang}_${c.answer}`,answer:c.answer,clue:c.clue,difficulty:c.difficulty==='easy'&&c.answer.length>6?'medium':c.difficulty}))}catch(e){console.error(e.message);found[lang]=[]}
  return found[lang]}
// Soal isian manual (server/manual.txt), hanya yang bersumber tepercaya.
function manual(lang){return fs.readFileSync(path.join(__dirname,'manual.txt'),'utf8').split(/\r?\n/).filter(l=>l&&!l.startsWith('#')).map(l=>{
  const[difficulty,answer,clue,url,bahasa='id']=l.split('|').map(x=>x.trim());
  return bahasa===lang&&['easy','medium','hard'].includes(difficulty)&&/^[A-Z]{3,10}$/.test(answer)&&clue&&url&&baca(`Sumber: ${url}\n`)?{id:`man_${lang}_${answer}`,answer,clue,difficulty}:null}).filter(Boolean)}
const GUARD=9e4,SILENT=2e4;
const KEY=createHash('sha256').update(process.env.SESSION_SECRET||JSON.stringify(loadBank().slice(0,20))).digest();
const seal=s=>{const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',KEY,iv),d=Buffer.concat([c.update(JSON.stringify(s)),c.final()]);return Buffer.concat([iv,c.getAuthTag(),d]).toString('base64url')};
function open(t){try{const b=Buffer.from(t,'base64url'),d=createDecipheriv('aes-256-gcm',KEY,b.subarray(0,12),{authTagLength:16});d.setAuthTag(b.subarray(12,28));return JSON.parse(Buffer.concat([d.update(b.subarray(28)),d.final()]))}catch{fail(410)}}
const fail=(code)=>{throw{code}};
const remain=s=>s.run?s.left-(Date.now()-s.run):s.left;
function stop(s,at=Date.now()){if(s.run){s.left-=at-s.run;s.run=null}}
function get(token){const s=open(token);if(Date.now()-s.born>36e5*3)fail(410);
  if(s.run&&Date.now()-s.seen>SILENT){stop(s,s.seen);s.away=s.seen} // klien hilang: offline atau dibekukan
  if(s.away&&Date.now()-s.away>GUARD)fail(410);
  return s}
function board(s,letters={}){return s.words.map(w=>({answer:w.answer,mine:cells(w).map(k=>norm(letters[k]||'').slice(0,1)||'_').join('')}))}
const poolOf=(lang,diff)=>(lang==='id'?loadBank():[]).concat(manual(lang),mined(lang)).concat(capitals(lang),easy(lang)).filter(f=>f.difficulty===diff&&(diff!=='easy'||simple(f.answer)));
const api={
  session({diff,dur,seen,lang='id'}){
    if(!['id','en','ms'].includes(lang))fail(400);
    if(!['easy','medium','hard'].includes(diff)||![5,10,15].includes(dur))fail(400);
    const all=poolOf(lang,diff),old=Array.isArray(seen)?seen:[],used=new Set(old);
    let pool=all.filter(f=>!used.has(f.id));
    // Stok baru menipis: tambah dari yang paling lama tidak muncul (seen berurutan terbaru dulu).
    if(pool.length<24)pool=pool.concat(all.filter(f=>used.has(f.id)).sort((x,y)=>old.indexOf(y.id)-old.indexOf(x.id)).slice(0,24-pool.length));
    const words=generate(pool,Math.random()*2**31|0,diff==='easy'?6:8),id=randomUUID(),total=dur*6e4;
    const s={words,ids:words.map(w=>all.find(f=>norm(f.answer)===w.answer).id),total,left:total,run:Date.now(),seen:Date.now(),born:Date.now(),hints:0,help:[]};
    return{id,ids:s.ids,token:seal(s),left:total,words:words.map(w=>({...w,answer:'?'.repeat(w.answer.length)}))}},
  act({token,a}){const s=get(token);s.seen=Date.now();
    if(a==='pause'||a==='away'){stop(s);if(a==='away')s.away??=Date.now()}
    if(a==='resume'){s.away=null;s.run??=Date.now()}
    return{left:Math.max(0,remain(s)),token:seal(s)}},
  hint({token,i,letters={}}){const s=get(token),w=s.words[i];if(!w||!s.run||remain(s)<=0)fail(409);
    const k=cells(w),n=k.findIndex((c,j)=>letters[c]!==w.answer[j]);if(n<0)return{token:seal(s)};
    s.hints++;(s.help??=[]).push(k[n]);return{key:k[n],ch:w.answer[n],token:seal(s)}},
  submit({token,letters}){const s=get(token),left=Math.max(0,remain(s)),rows=board(s,letters).map((r,i)=>({...r,help:cells(s.words[i]).flatMap((c,j)=>s.help?.includes(c)?[j]:[])}));
    const ok=rows.filter(r=>r.mine===r.answer).length;
    return{rows,ids:s.ids,ok,timeout:left<=0,used:Math.round((s.total-left)/1e3),r:score(ok,rows.length,left,s.total,s.hints)}}
};
api[Symbol.for('pool')]=poolOf;
module.exports=api;
