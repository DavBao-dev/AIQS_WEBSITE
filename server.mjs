import {createServer} from 'node:http'
import {readFile, writeFile, rename} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('./public/',import.meta.url))
const port=Number(process.env.PORT||4278)
const host='127.0.0.1:'+port
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',woff2:'font/woff2',svg:'image/svg+xml',png:'image/png'}
let busy=false
createServer(async(req,res)=>{
 const send=(status,data='')=>{res.statusCode=status;res.end(data)}
 if(req.headers.host!==host)return send(403)
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Frame-Options','DENY')
 const path=req.url.split('?')[0]
 if(req.method==='POST'&&path==='/save'){
  if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return send(403)
  if(busy)return send(409)
  busy=true
  try{
   let raw=''
   req.setEncoding('utf8')
   for await(const chunk of req){raw+=chunk;if(raw.length>2000000)return send(413)}
   const {items,base}=JSON.parse(raw)
   const file=root+'content.js'
   const old=await readFile(file,'utf8')
   if(JSON.stringify(JSON.parse(old.slice(old.indexOf('['))))!==base)return send(409)
   if(!Array.isArray(items)||!items.every(x=>['AP','VOAI'].includes(x.track)&&typeof x.title==='string'&&x.title.trim()&&typeof x.body==='string'&&typeof x.url==='string'&&(!x.url||new URL(x.url).protocol==='https:')&&(x.body.trim()||x.url)))return send(400)
   await writeFile(file+'.tmp','window.lessons = '+JSON.stringify(items,null,2))
   await rename(file+'.tmp',file)
   return send(200,'OK')
  }catch{return send(400)}finally{busy=false}
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return send(405)
 const name=path==='/'?'index.html':path==='/admin'?'admin.html':path.slice(1)
 const type=types[name.split('.').pop()]
 if(!type||!/^[a-z0-9.-]+$/.test(name))return send(404)
 try{const data=await readFile(name==='admin.html'?new URL('./admin.html',import.meta.url):root+name)
 res.setHeader('Content-Type',type);send(200,data)}catch{send(404)}
}).listen(port,'127.0.0.1',()=>console.log('http://'+host))
