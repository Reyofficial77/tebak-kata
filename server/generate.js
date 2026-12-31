'use strict';
// Membuat soal dengan AI, lalu hanya menyimpan yang didukung artikel Wikipedia.
const fs=require('fs'),path=require('path'),{norm}=require('../public/engine');
const FILE=path.join(__dirname,'bank.json'),MODEL=process.env.AI_MODEL||'claude-haiku-5-5';
const loadBank=()=>JSON.parse(fs.readFileSync(FILE,'utf8'));
const save=b=>{fs.writeFileSync(FILE+'.tmp',JSON.stringify(b,null,1));fs.renameSync(FILE+'.tmp',FILE)};
const LEVEL={easy:'kata sehari-hari yang dikenal anak SD (hewan, buah, profesi, kota besar)',medium:'pengetahuan umum tingkat SMP/SMA (tokoh, ibu kota, geografi)',hard:'istilah sains, sejarah, dan budaya yang menantang'};
async function ask(prompt){
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:AbortSignal.timeout(60000),
    headers:{'x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},
    body:JSON.stringify({model:MODEL,max_tokens:3000,messages:[{role:'user',content:prompt}]})});
  if(!r.ok)throw Error('API AI gagal: '+r.status);
  const t=(await r.json()).content.map(c=>c.text||'').join('');
  return JSON.parse(t.slice(t.search(/[\[{]/),Math.max(t.lastIndexOf(']'),t.lastIndexOf('}'))+1))}
async function wiki(title){
  const r=await fetch('https://id.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title),{headers:{'user-agent':'TebakKata/1.0'},signal:AbortSignal.timeout(10000)});
  if(!r.ok)return null;const j=await r.json();
  return j.type==='standard'?{extract:j.extract,url:j.content_urls.desktop.page}:null}
async function check(c,level){
  const w=await wiki(c.title||c.answer);if(!w)return null;
  const v=await ask(`Periksa soal TTS hanya berdasarkan kutipan ini.\nKutipan: ${w.extract}\nJawaban: ${c.answer}\nPetunjuk: ${c.clue}\nLevel: ${LEVEL[level]}\nBalas JSON {"ok":boolean}. ok=true hanya jika petunjuk benar menurut kutipan, mengarah jelas ke jawaban, tidak menyebut jawaban, dan sesuai level.`);
  return v.ok===true?{name:'Wikipedia bahasa Indonesia',url:w.url}:null}
async function refill(level,count=20){
  const have=new Set(loadBank().map(f=>norm(f.answer)));
  const list=await ask(`Buat ${count} soal TTS bahasa Indonesia. Level: ${LEVEL[level]}. Jawaban satu kata, 3-10 huruf, topik beragam. Hindari: ${[...have].join(', ')}. Balas hanya array JSON [{"answer":"","clue":"","title":"judul artikel Wikipedia Indonesia"}].`);
  let n=0;
  for(const c of list){const a=norm(c.answer||'');if(a.length<3||a.length>10||have.has(a)||!c.clue||norm(c.clue).includes(a))continue;
    const source=await check(c,level).catch(()=>null);if(!source)continue;
    const b=loadBank();b.push({id:level+'_'+Date.now().toString(36)+n,answer:a,clue:c.clue,difficulty:level,source,language:'id',verified:'otomatis'});save(b);have.add(a);n++}
  console.log(`${level}: ${n} soal baru`);return n}
// Periksa ulang soal yang sudah ada; yang gagal dipindah ke ditolak.json untuk ditinjau.
async function verify(){
  const keep=[],bad=[];
  for(const f of loadBank()){
    if(f.verified){keep.push(f);continue}
    const source=await check(f,f.difficulty).catch(()=>null);
    source?keep.push({...f,source,verified:'otomatis'}):bad.push(f)}
  save(keep);fs.writeFileSync(path.join(__dirname,'ditolak.json'),JSON.stringify(bad,null,1));console.log(`lolos ${keep.length}, ditolak ${bad.length}`)}
module.exports={loadBank,refill};
if(require.main===module)(async()=>{
  if(!process.env.ANTHROPIC_API_KEY)throw Error('Isi ANTHROPIC_API_KEY dulu');
  if(process.argv[2]==='verify')return verify();
  for(const l of Object.keys(LEVEL))await refill(l,+process.argv[2]||30)})().catch(e=>{console.error(e.message);process.exit(1)});
