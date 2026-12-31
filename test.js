const test=require('node:test'),assert=require('node:assert'),{generate,cells,score,norm}=require('./public/engine'),F=require('./server/bank.json');
test('normalisasi',()=>assert.equal(norm("Jum'at-é"),'JUMATE'));
test('grid valid',()=>{for(const d of['easy','medium','hard'])for(let s=1;s<100;s++){const g={};for(const w of generate(F.filter(f=>f.difficulty===d),s))cells(w).forEach((k,i)=>{assert(!g[k]||g[k]===w.answer[i]);g[k]=w.answer[i]})}});
test('skor',()=>{assert.equal(score(8,8,100,100,0).final,100);assert.equal(score(8,8,0,100,1).final,93);assert.equal(score(0,8,0,100,5).final,0)});
test('sesi lewat fungsi Vercel tanpa memori server',async()=>{
  const handler=require('./api/[action].js');
  const hit=async(name,body)=>{let out;const res={setHeader(){},end(b){out=JSON.parse(b)}};await handler({url:'/api/'+name,method:'POST',body:JSON.stringify(body)},res);return{status:res.statusCode,...out}};
  const s=await hit('session',{diff:'easy',dur:5,seen:[]});assert.equal(s.status,200);
  const p=await hit('act',{token:s.token,a:'pause'}),r=await hit('act',{token:p.token,a:'resume'});assert.equal(r.status,200);
  const h=await hit('hint',{token:r.token,i:0,letters:{}});assert(h.ch);
  const d=await hit('submit',{token:h.token,letters:{}});assert.equal(d.r.hints,1);
  assert.equal((await hit('submit',{token:'rusak',letters:{}})).status,410);
});
test('tiga bahasa bisa membuat soal',()=>{const api=require('./server/game');
  for(const lang of['id','en','ms'])for(const diff of['easy','medium','hard'])for(let i=0;i<10;i++)assert(api.session({diff,dur:5,lang}).ids.length>=4,lang+diff)});
