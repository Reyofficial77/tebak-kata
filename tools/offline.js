'use strict';
// Membuat public/offline.json (soal untuk main tanpa internet).
const fs=require('fs'),path=require('path'),api=require('../server/game'),pool=api[Symbol.for('pool')];
const out={};for(const l of['id','en','ms'])out[l]=['easy','medium','hard'].flatMap(d=>pool(l,d)).map(({id,answer,clue,difficulty})=>({id,answer,clue,difficulty}));
fs.writeFileSync(path.join(__dirname,'..','public','offline.json'),JSON.stringify(out));
console.log(Object.entries(out).map(([l,a])=>l+' '+a.length).join(', '));
