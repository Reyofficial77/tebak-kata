'use strict';
const api=require('../server/game');
module.exports=async(req,res)=>{
  const send=(c,b)=>{res.statusCode=c;res.setHeader('content-type','application/json');res.setHeader('cache-control','no-store');res.end(JSON.stringify(b))};
  const name=req.url.split('?')[0].replace(/^\/api\//,'');
  if(req.method!=='POST'||!Object.hasOwn(api,name))return send(404,{});
  try{
    let b=req.body;
    if(b===undefined){b='';for await(const d of req){b+=d;if(b.length>2e4)return send(413,{})}}
    if(typeof b==='string'||Buffer.isBuffer(b))b=JSON.parse(b);
    send(200,api[name](b));
  }catch(e){if(typeof e.code!=='number')console.error(e);send(typeof e.code==='number'?e.code:400,{})}
};
