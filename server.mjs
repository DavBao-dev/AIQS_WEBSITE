import {createServer} from 'node:http'
import {readFile, writeFile, rename, mkdir, access} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('./public/',import.meta.url))
const port=Number(process.env.PORT||4278)
const host='127.0.0.1:'+port
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',woff2:'font/woff2',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',pdf:'application/pdf'}
const assetPattern=/^uploads\/[a-f0-9]{64}\.(jpg|png|webp|html|pdf)$/
const limits={jpg:5,png:5,webp:5,html:2,pdf:20}
const signature={
 jpg:b=>b.subarray(0,3).toString('hex')==='ffd8ff',
 png:b=>b.subarray(0,8).toString('hex')==='89504e470d0a1a0a',
 webp:b=>b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP',
 pdf:b=>b.toString('ascii',0,5)==='%PDF-',
 html:b=>/<html[\s>]/i.test(b.toString())&&/<\/html>/i.test(b.toString())
}
async function body(req,mb){
 const chunks=[]
 let size=0
 for await(const chunk of req){
   size+=chunk.length
   if(size>mb*1024*1024)throw new RangeError()
   chunks.push(chunk)
 }
 return Buffer.concat(chunks)
}
async function valid(items){
 if(!Array.isArray(items)||items.length>64)return false
 const keys=new Set()
 const text=s=>typeof s==='string'&&s.trim()&&s.length<=150
 const asset=async(s,ext)=>{
   if(typeof s!=='string'||!assetPattern.test(s)||!ext.includes(s.split('.').pop()))return false
   await access(root+s)
   return true
 }
 for(const x of items){
   if(!['AP','VOAI'].includes(x.track)||!Number.isInteger(x.session)||x.session<1||x.session>16||!text(x.title))return false
   const key=[x.kind,x.track,x.session].join('/')
   if(keys.has(key))return false
   keys.add(key)
   if(x.kind==='visual'){
     if(!await asset(x.file,['html']))return false
   }else if(x.kind==='library'){
     if(!await asset(x.cover,['jpg','webp','png'])||!Array.isArray(x.links)||!x.links.length)return false
     for(const {label,url} of x.links){
       if(!text(label)||typeof url!=='string')return false
       if(url.startsWith('https://')){
         const link=new URL(url)
         if(link.username||link.password||link.protocol!=='https:')return false
       }else if(!await asset(url,['pdf']))return false
     }
   }else return false
 }
 return true
}
let busy=false
createServer(async(req,res)=>{
 const send=(status,data='')=>{res.statusCode=status;res.end(data)}
 if(req.headers.host!==host)return send(403)
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 const path=req.url.split('?')[0]
 const upload=path.match(/^\/upload\/(png|jpg|webp|html|pdf)$/)
 if(req.method==='POST'&&(path==='/save'||upload)){
   if(req.headers.origin!=='http://'+host)return send(403)
   if(upload){
     if(req.headers['content-type']!=='application/octet-stream')return send(415)
     const ext=upload[1]
     try{
       const bytes=await body(req,limits[ext])
       if(!signature[ext](bytes))return send(400)
       const name='uploads/'+createHash('sha256').update(bytes).digest('hex')+'.'+ext
       await mkdir(root+'uploads',{recursive:true})
       await writeFile(root+name,bytes)
       return send(200,name)
     }catch(e){return send(e instanceof RangeError?413:500)}
   }
   if(req.headers['content-type']!=='application/json')return send(415)
   if(busy)return send(409)
   busy=true
   try{
     const {items,base}=JSON.parse((await body(req,2)).toString())
     const file=root+'content.js'
     const old=await readFile(file,'utf8')
     if(JSON.stringify(JSON.parse(old.slice(old.indexOf('['))))!==base)return send(409)
     if(!await valid(items))return send(400)
     await writeFile(file+'.tmp','window.lessons = '+JSON.stringify(items,null,2)+'\n')
     await rename(file+'.tmp',file)
     return send(200,'OK')
   }catch(e){return send(e instanceof RangeError?413:400)}finally{busy=false}
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return send(405)
 const name=path==='/'?'index.html':path==='/admin'?'admin.html':path.slice(1)
 const type=types[name.split('.').pop()]
 if(!type||(!/^[a-z0-9.-]+$/.test(name)&&!assetPattern.test(name)))return send(404)
 if(name.startsWith('uploads/')&&name.endsWith('.html')){
   res.setHeader('Content-Security-Policy',"sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; frame-ancestors 'self'")
 }else res.setHeader('X-Frame-Options','DENY')
 try{
   const data=await readFile(name==='admin.html'?new URL('./admin.html',import.meta.url):root+name)
   res.setHeader('Content-Type',type)
   send(200,data)
 }catch{send(404)}
}).listen(port,'127.0.0.1',()=>console.log('http://'+host))
