'use strict';
// Sumber yang dipercaya. Baris pertama setiap file teks harus "Sumber: <alamat https>".
const DIPERCAYA=['id.wikipedia.org','en.wikipedia.org','ms.wikipedia.org','science.nasa.gov','kbbi.kemdikbud.go.id','kbbi.kemendikdasmen.go.id'];
function baca(text){const m=text.match(/^\uFEFF?Sumber:\s*(\S+)\r?\n/);if(!m)return null;
  try{const u=new URL(m[1]);return u.protocol==='https:'&&DIPERCAYA.includes(u.hostname)?{url:u.href,lang:u.hostname.startsWith('ms.')?'ms':u.hostname.startsWith('en.')||u.hostname==='science.nasa.gov'?'en':'id',isi:text.slice(m[0].length)}:null}catch{return null}}
module.exports={baca,DIPERCAYA};
