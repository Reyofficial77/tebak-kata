const test=require('node:test'),assert=require('node:assert'),{generate,cells,score,norm}=require('./public/engine'),F=require('./server/bank.json');
test('normalisasi',()=>assert.equal(norm("Jum'at-é"),'JUMATE'));
test('grid valid',()=>{for(const d of['easy','medium','hard'])for(let s=1;s<100;s++){const g={};for(const w of generate(F.filter(f=>f.difficulty===d),s))cells(w).forEach((k,i)=>{assert(!g[k]||g[k]===w.answer[i]);g[k]=w.answer[i]})}});
test('skor',()=>{assert.equal(score(8,8,100,100,0).final,100);assert.equal(score(8,8,0,100,1).final,93);assert.equal(score(0,8,0,100,5).final,0)});
