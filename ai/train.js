'use strict';
const fs=require('fs'),path=require('path'),{tokens,levelFeatures,train,predict,fit,prob,UMUM,level,fitLevel}=require('./model');
const bank=require('../server/bank.json'),bad=fs.readFileSync(path.join(__dirname,'buruk.txt'),'utf8').trim().split('\n');
const sets={clue:bank.map(f=>[tokens(f.clue),'baik']).concat(bad.map(t=>[tokens(t),'buruk'])),level:bank.map(f=>[levelFeatures(f.answer,f.clue),f.difficulty])};
const out={};
for(const[name,rows]of Object.entries(sets)){
  // uji silang 10 bagian: setiap contoh diuji oleh model yang tidak pernah melihatnya
  const hit={},all={};
  for(let k=0;k<10;k++){const part=rows.filter((_,i)=>i%10!==k),m=name==='clue'?fit(part):fitLevel(part);rows.forEach(([f,y],i)=>{if(i%10!==k)return;all[y]=(all[y]||0)+1;hit[y]=(hit[y]||0)+((name==='clue'?(prob(m,f)>.5?'baik':'buruk'):level(m,f))===y)})}
  console.log(name,rows.length,'contoh;',Object.keys(all).map(y=>`${y} ${hit[y]}/${all[y]}`).join(', '));
  out[name]=name==='clue'?fit(rows):fitLevel(rows)}
const uji=fs.readFileSync(path.join(__dirname,'uji.txt'),'utf8').trim().split('\n'),skor={'+':0,'-':0};
for(const u of uji){const t=u.slice(1),baik=!UMUM.test(t)&&prob(out.clue,tokens(t))>.5;skor[u[0]]+=baik===(u[0]==='+')}
console.log('ujian terpisah: menerima',skor['+'],'/15, menolak',skor['-'],'/15');
for(const l of['en','ms']){const d=require('./lang').data(l),rows=d.good.map(x=>[tokens(x),'baik']).concat(d.bad.map(x=>[tokens(x),'buruk']));
  let g=0,b=0;rows.forEach(([f,y],i)=>{const ok=(prob(fit(rows.filter((_,j)=>j!==i)),f)>.5)===(y==='baik');if(ok)y==='baik'?g++:b++});
  console.log(l,'menerima',g+'/'+d.good.length,'menolak',b+'/'+d.bad.length);out['clue_'+l]=fit(rows)}
fs.writeFileSync(path.join(__dirname,'model.json'),JSON.stringify(out));
