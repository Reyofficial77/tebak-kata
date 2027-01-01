'use strict';
// Pakai: npm run cari -- teks.txt   |  lalu ubah "pakai" jadi true di kandidat.json, kemudian npm run terima
const fs=require('fs'),path=require('path'),{tokens,levelFeatures,level,prob,UMUM}=require('./model'),{norm}=require('../public/engine');
const BANK=path.join(__dirname,'..','server','bank.json'),OUT=path.join(__dirname,'kandidat.json');
function find(text,model,bank,lang='id'){const R=lang==='id'?null:require('./lang').RULE[lang];const have=new Set(bank.map(f=>norm(f.answer))),out=[];
  for(const line of text.split(/(?<=[.!?])\s+|\n+/)){
    const m=line.replace(/\([^)]*\)|\[[^\]]*\]/g,'').trim().match(R?R.line:/^(\p{L}{3,10})\s+(?:adalah|merupakan|ialah)\s+(.+?)[.!?]?$/u);if(!m)continue;
    const answer=norm(m[1]),clue=m[2].replace(/\s+/g,' ').trim(),words=clue.split(' ').length;
    if(have.has(answer)||words<3||words>16||norm(clue).includes(answer))continue;
    if((R?R.skip:UMUM).test(clue))continue;
    const p=prob(model[R?'clue_'+lang:'clue'],tokens(clue));if(p<=.5)continue;
    have.add(answer);out.push({answer,clue:clue[0].toUpperCase()+clue.slice(1),difficulty:R?(answer.length<=6?'easy':answer.length<=8?'medium':'hard'):level(model.level,levelFeatures(answer,clue)),yakin:+p.toFixed(2),pakai:false})}
  return out.sort((a,b)=>b.yakin-a.yakin)}
module.exports=find;
if(require.main===module){
  const bank=JSON.parse(fs.readFileSync(BANK,'utf8')),arg=process.argv[2];
  if(arg==='terima'){const semua=JSON.parse(fs.readFileSync(OUT,'utf8')).filter(c=>c.pakai);
    // English/Melayu ditulis ke server/manual.txt
    for(const c of semua.filter(c=>c.bahasa!=='id'))fs.appendFileSync(path.join(__dirname,'..','server','manual.txt'),`${c.difficulty}|${c.answer}|${c.clue.replace(/\|/g,' ')}|${c.sumber}|${c.bahasa}\n`);
    const ok=semua.filter(c=>c.bahasa==='id'&&!bank.some(f=>norm(f.answer)===norm(c.answer)));
    ok.forEach((c,i)=>bank.push({id:'ai_'+Date.now().toString(36)+i,answer:c.answer,clue:c.clue,difficulty:c.difficulty,language:'id',source:{name:'Sumber tepercaya',url:c.sumber}}));
    fs.writeFileSync(BANK,JSON.stringify(bank,null,1));console.log(semua.length+' soal diproses')}
  else if(!arg)console.log('Sebutkan file teks, contoh: npm run cari -- teks.txt');
  else{const doc=require('./sumber').baca(fs.readFileSync(arg,'utf8'));
    if(!doc){console.error('Ditolak: baris pertama harus "Sumber: https://..." dari sumber tepercaya (lihat ai/sumber.js)');process.exit(1)}
    const r=find(doc.isi,require('./model.json'),doc.lang==='id'?bank:[],doc.lang).map(c=>({...c,bahasa:doc.lang,sumber:doc.url}));fs.writeFileSync(OUT,JSON.stringify(r,null,1));console.log(r.length+' kandidat di ai/kandidat.json')}}
