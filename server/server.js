'use strict';
// Untuk dijalankan di komputer sendiri (npm start). Di Vercel dipakai api/[action].js.
const http=require('http'),fs=require('fs'),path=require('path'),api=require('./game');
const PUB=path.join(__dirname,'..','public');
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.txt':'text/plain'};
const hits=new Map;
setInterval(()=>hits.clear(),6e4).unref();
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
