'use strict';
// Pakai: npm run ambil -- Kompas Barometer   (mengunduh artikel Wikipedia Indonesia ke folder teks)
const fs=require('fs'),path=require('path');
const bersih=html=>(html.match(/<p[\s>][\s\S]*?<\/p>/g)||[]).map(p=>p.replace(/<(style|sup)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'').replace(/&#160;|&nbsp;/g,' ').replace(/&#91;.*?&#93;/g,'').replace(/&amp;/g,'&').trim()).filter(Boolean).slice(0,3).join('\n');
module.exports=bersih;
if(require.main===module)(async()=>{
  const args=process.argv.slice(2),lang=args[0]==='--en'?'en':args[0]==='--ms'?'ms':'id';
  for(const judul of args.filter(x=>!x.startsWith('--'))){
    const url=`https://${lang}.wikipedia.org/wiki/`+encodeURIComponent(judul.replace(/ /g,'_'));
    const r=await fetch(url,{headers:{'user-agent':'TebakKata/1.0'}});if(!r.ok){console.log(judul+': gagal '+r.status);continue}
    fs.writeFileSync(path.join(__dirname,'..','teks',lang+'_'+judul.replace(/[^\p{L}\d]+/gu,'_')+'.txt'),`Sumber: ${url}\n${bersih(await r.text())}\n`);console.log(judul+': tersimpan')}
})().catch(e=>{console.error(e.message);process.exit(1)});
