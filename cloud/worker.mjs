import {warmups} from './warmups.mjs'
import {voaiQuizSets} from './voai-module1.mjs'
import {fromGoogle,googleCookie} from './google.mjs'
const defaults=[
  {
    "id": "high-school-phai-cool-2026",
    "date": "2026-12-18",
    "title": "High School Phải “Cool” đang mở đơn!",
    "body": "Bạn muốn thử sức với VOAI hay tìm hiểu kinh tế vi mô qua AP Microeconomics? Chọn một trong hai nhánh để cùng AIQS học miễn phí trong 16 buổi.\n\nHạn đăng ký 31/12/2026. Mỗi buổi kéo dài từ 2 đến 2,5 giờ.",
    "image": "https://aiqs-portal.davidtuber710.workers.dev/post-cool-2026.png",
    "alt": "High School Phải “Cool” – Tuyển học viên, hạn đăng ký 31/12",
    "link": "https://aiqs-portal.davidtuber710.workers.dev/#cool",
    "label": "Xem chương trình",
    "kind": "news",
    "audience": "public"
  },
  {
    "id": "aiqs-community",
    "date": "2026-12-18",
    "title": "Cùng ôn thi trong AIQS Community",
    "body": "Có một bài bạn đã thử vài cách mà vẫn chưa giải được? Đăng đề bài, cách bạn đã làm và chỗ bạn còn vướng vào nhóm. Các bạn cùng ôn VOAI và AP Microeconomics sẽ dễ góp ý hơn khi nhìn thấy từng bước bạn đã thử.\n\nBạn cũng có thể chia sẻ một cách giải khác dưới bài của bạn học. Đôi khi chỉ cần đổi cách vẽ đồ thị hoặc thử một bộ dữ liệu nhỏ là đã nhìn ra vấn đề.",
    "link": "https://www.facebook.com/groups/2253096655262174",
    "label": "Tham gia nhóm",
    "kind": "news",
    "audience": "public"
  }
]
const originSite='https://davbao-dev.github.io'
const mime={jpg:'image/jpeg',png:'image/png',webp:'image/webp',txt:'text/plain; charset=utf-8',pdf:'application/pdf'}
const cors={'Access-Control-Allow-Origin':originSite,'Cross-Origin-Resource-Policy':'cross-origin'}
const security={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer'}
function reply(body,status=200,headers={}){
 return new Response(body,{status,headers:{...security,...headers}})
}
function json(data,headers={}){
 return reply(JSON.stringify(data),200,{'Content-Type':'application/json; charset=utf-8',...headers})
}
function requireThat(ok,status=400){
 if(!ok)throw reply('Invalid request',status)
}
function field(form,name,limit,required=true){
 const s=form.get(name)||''
 requireThat(typeof s==='string'&&s.length<=limit&&(!required||s.trim()))
 return s.trim()
}
function validURL(s){
 try{
   const parsed=new URL(s)
   return parsed.protocol==='https:'&&!parsed.username&&!parsed.password
 }catch{return false}
}
async function identity(req,env,verified){

 const google=!!env.GOOGLE_CLIENT_ID
 const {email,uid}=google?(verified||await fromGoogle(req,env.GOOGLE_CLIENT_ID)||{}):{
   email:(req.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase(),
   uid:req.headers.get('oai-authenticated-user-id')
 }
 if(!email||!uid)return {role:'guest',signedIn:false}
 const owner=email===env.AIQS_OWNER
 // Keep each provider's stable identifier independent when switching providers.
 const column=google?'google_uid':'uid'
 const sql=env.DB
 const pending=owner?null:await sql.prepare('SELECT '+column+' AS uid,role FROM members WHERE email=?').bind(email).first()
 if(pending&&!pending.uid){
   await sql.prepare('UPDATE OR IGNORE members SET '+column+'=? WHERE email=? AND '+column+' IS NULL').bind(uid,email).run()
 }
 const member=owner?null:await sql.prepare('SELECT role FROM members WHERE '+column+'=? AND email=?').bind(uid,email).first()
 let ta=false
 if(google){
   const assignment=await sql.prepare('SELECT google_uid FROM program_tas WHERE email=?').bind(email).first()
   if(assignment&&!assignment.google_uid){
     await sql.prepare('UPDATE OR IGNORE program_tas SET google_uid=? WHERE email=? AND google_uid IS NULL').bind(uid,email).run()
     ta=!!await sql.prepare('SELECT 1 FROM program_tas WHERE google_uid=? AND email=?').bind(uid,email).first()
   }else ta=assignment?.google_uid===uid
 }
 return {email,uid,owner,ta,role:owner?'admin':member?.role||'guest',signedIn:true}
}
async function upload(bucket,file,kind,previous){
 if(!file||!file.size)return previous
 const max=kind==='pdf'?20:kind==='txt'?2:5
 requireThat(file.size<=max*1024*1024,413)
 const bytes=await file.arrayBuffer()
 const prefix=new TextDecoder().decode(bytes.slice(0,12))
 const b=new Uint8Array(bytes)
 let ext=kind
 if(kind==='image'){
   if(b[0]===255&&b[1]===216&&b[2]===255)ext='jpg'
   else if(b[0]===137&&prefix.slice(1,4)==='PNG')ext='png'
   else if(prefix.startsWith('RIFF')&&prefix.endsWith('WEBP'))ext='webp'
   else requireThat(false)
 }else if(kind==='pdf')requireThat(prefix.startsWith('%PDF-'))
 else {
   const html=new TextDecoder().decode(bytes)
   requireThat(/<html[\s>]/i.test(html)&&/<\/html>/i.test(html))
 }
 const key=crypto.randomUUID()+'.'+ext
 await bucket.put(key,bytes)
 return '/files/'+key
}
async function entryPayload(form,old,bucket){
 const kind=field(form,'kind',12)
 requireThat(['news','library','visual','practice','story'].includes(kind))
 const title=field(form,'title',150)
 const item={kind,title}
 requireThat(!old||old.kind===kind)
 if(kind==='story'){
   item.id=old?.id||'story-'+crypto.randomUUID()
   item.student=field(form,'student',80)
   item.branch=field(form,'branch',4)
   requireThat(['AP','VOAI'].includes(item.branch))
   item.result=field(form,'result',180)
   item.storyText=field(form,'storyText',8000)
   item.alt=field(form,'alt',250,false)||item.student
   item.image=await upload(bucket,form.get('image'),'image',form.has('removeImage')?null:old?.image)
 }else if(kind==='news'){
   item.id=old?.id||'post-'+crypto.randomUUID()
   item.date=old?.date||new Date(Date.now()+7*3600000).toISOString().slice(0,10)
   item.audience=field(form,'audience',12)
   requireThat(['public','members'].includes(item.audience))
   const category=field(form,'category',24,false)
   if(category){
     requireThat(item.audience==='public'&&['Sự kiện','Trại hè','Cuộc thi','Học bổng','Thông tin hữu ích','Khác'].includes(category))
     requireThat(validURL(field(form,'url',1800)))
     for(const [key,values] of Object.entries({levels:['Cử nhân','Thạc sĩ'],regions:['Việt Nam','Ngoài nước']})){
       const chosen=form.getAll(key)
       requireThat(chosen.length>=1&&chosen.length<=2&&chosen.every(v=>values.includes(v)))
       item[key]=[...new Set(chosen)]
     }
     item.category=category
     item.organizer=field(form,'organizer',120)
     item.deadline=field(form,'deadline',10,false)
     if(item.deadline){
       const day=new Date(item.deadline)
       requireThat(/^\d{4}-\d{2}-\d{2}$/.test(item.deadline)&&Number.isFinite(+day)&&day.toISOString().slice(0,10)===item.deadline)
     }
   }
   item.body=field(form,'body',12000)
   item.photos=[]
   const markers=[...new Set(item.body.match(/\[\[anh-[a-z0-9-]+\]\]/g)||[])]
   requireThat(markers.length<=8)
   for(const marker of markers){
     const existing=old?.photos?.find(pic=>pic.marker===marker)
     const src=await upload(bucket,form.get(marker),'image',existing?.src)
     requireThat(src)
     item.photos.push({marker,src,alt:field(form,'alt'+marker,250,false)||title})
   }
   item.link=field(form,'url',1800,false)
   if(item.link){
     requireThat(validURL(item.link))
     item.label=field(form,'label',90,false)||'Xem chi tiết'
   }
   item.image=await upload(bucket,form.get('image'),'image',form.has('removeImage')?null:old?.image)
   if(category)requireThat(item.image)
   item.alt=field(form,'alt',250,false)||title
 }else{
   item.track=field(form,'track',4)
   item.session=Number(field(form,'session',2))
   requireThat(['AP','VOAI'].includes(item.track)&&Number.isInteger(item.session)&&item.session>=1&&item.session<=16)
   item.id=[kind,item.track,item.session].join('-')
   if(old)requireThat(old.id===item.id)
   if(kind==='practice'){
     let questions
     try{questions=JSON.parse(field(form,'questions',100000))}catch{requireThat(false)}
     requireThat(Array.isArray(questions)&&questions.length>=1&&questions.length<=30)
     const valid=(s,n)=>typeof s==='string'&&s.trim()&&s.length<=n
     item.questions=questions.map(q=>{
       requireThat(Array.isArray(q)&&q.length===4)
       const [prompt,choices,index,why]=q
       requireThat(valid(prompt,600)&&valid(why,800)&&Array.isArray(choices)&&choices.length===4)
       requireThat(choices.every(x=>valid(x,220))&&Number.isInteger(index)&&index>=0&&index<4)
       const options=choices.map(x=>x.trim())
       requireThat(new Set(options).size===4)
       return [prompt.trim(),options,index,why.trim()]
     })
   }else if(kind==='visual'){
     item.file=await upload(bucket,form.get('html'),'txt',old?.file)
     requireThat(item.file)
   }else{
     item.links=[]
     for(const line of field(form,'links',12000,false).split('\n').filter(x=>x.trim())){
       const [name,...parts]=line.split('|')
       const url=parts.join('|').trim()
       requireThat(name.trim()&&validURL(url))
       item.links.push({label:name.trim(),url})
     }
     const oldPDF=old?.links?.find(x=>x.url.startsWith('/files/'))
     const pdf=await upload(bucket,form.get('pdf'),'pdf',form.has('removePdf')?null:oldPDF?.url)
     if(pdf)item.links.push({label:field(form,'pdfLabel',120,false)||'Tải PDF',url:pdf})
     item.cover=await upload(bucket,form.get('image'),'image',old?.cover)
     requireThat(item.links.length&&item.cover)
   }
 }
 requireThat(!old||old.id===item.id)
 return item
}
async function visibleEntries(db,audience){
 const {results}=await db.prepare('SELECT payload,revision FROM entries ORDER BY created DESC').all()
 const rows=results.map(row=>({item:JSON.parse(row.payload),revision:row.revision}))
 for(const item of defaults)if(!rows.some(row=>row.item.id===item.id))rows.push({item,revision:0})
 return rows.filter(({item})=>!item.removed && (audience==='admin'||
   (audience==='members'?item.kind==='news'&&item.audience==='members':
   (item.kind==='news'?item.audience==='public':['library','visual','story'].includes(item.kind)))))
   .map(({item,revision})=>audience==='admin'?{...item,revision}:item)
}
async function handler(req,env){
 const {pathname:path,origin}=new URL(req.url)
 const db=env.DB
 const read=req.method==='GET'
 if(read&&path==='/api/feed'){
   return json(await visibleEntries(db,'public'),cors)
 }
 if(read&&/^\/files\/[a-f0-9-]{36}\.(jpg|png|webp|txt|pdf)$/.test(path)){
   const row=await db.prepare("SELECT payload FROM entries WHERE json_extract(payload,'$.cover')=? OR json_extract(payload,'$.image')=? OR json_extract(payload,'$.file')=? OR EXISTS (SELECT 1 FROM json_each(entries.payload,'$.photos') WHERE json_extract(value,'$.src')=?) OR EXISTS (SELECT 1 FROM json_each(entries.payload,'$.links') WHERE json_extract(value,'$.url')=?) LIMIT 1").bind(path,path,path,path,path).first()
   if(!row)return reply('Not found',404)
   const post=JSON.parse(row.payload)
   const restricted=post.kind==='news'&&post.audience!=='public'
   if(restricted&&(await identity(req,env)).role==='guest')return reply('Not found',404)
   const object=await env.BUCKET.get(path.slice(7))
   if(!object)return reply('Not found',404)
   return reply(object.body,200,{...(restricted?{'Cross-Origin-Resource-Policy':'same-origin'}:cors),'Content-Type':mime[path.split('.').pop()],'Content-Security-Policy':"sandbox; default-src 'none'"})
 }
 if(read&&['/dang-nhap','/admin','/admin/','/noi-bo','/noi-bo/'].includes(path))return reply(PORTAL,200,{'Content-Type':'text/html; charset=utf-8','Cross-Origin-Opener-Policy':'same-origin-allow-popups','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline' https://accounts.google.com/gsi/client; style-src 'unsafe-inline' https://accounts.google.com/gsi/style; img-src 'self' data: https://*.googleusercontent.com; connect-src 'self' https://accounts.google.com/gsi/; frame-src https://accounts.google.com/gsi/; base-uri 'none'; frame-ancestors 'none'"})
 if(!path.startsWith('/api/'))return reply('Not found',404)
 if(!read)requireThat(req.method==='POST'&&req.headers.get('origin')===origin&&req.headers.get('x-aiqs')==='1',403)
 if(!read&&env.GOOGLE_CLIENT_ID&&(path==='/api/google'||path==='/api/logout')){
   requireThat(Number(req.headers.get('content-length')||0)<=4096,413)
   const cookie=await googleCookie(req,env.GOOGLE_CLIENT_ID,path==='/api/logout')
   requireThat(cookie,401)
   return json({ok:true},{'Set-Cookie':cookie})
 }
 if(read&&(path==='/api/practice'||path.startsWith('/api/practice/'))){
   const account=env.GOOGLE_CLIENT_ID&&await fromGoogle(req,env.GOOGLE_CLIENT_ID)
   requireThat(account,401)
   const {role,ta}=await identity(req,env,account)
   requireThat(ta||role==='member'||role==='admin',403)
   if(path!=='/api/practice'){
     const key=path.slice('/api/practice/'.length)
     requireThat(key==='catalog'||key==='index'||/^[a-f0-9]{64}\.(pdf|xlsx|docx|pptx|jpg)$/.test(key),404)
     const file=await env.BUCKET.get('veo/'+key)
     requireThat(file?.body,404)
     const headers={'Cross-Origin-Resource-Policy':'same-origin'}
     if(key.endsWith('.jpg'))return reply(file.body,200,{...headers,'Content-Type':'image/jpeg'})
     if(key==='index'||key==='catalog')return reply(file.body,200,{...headers,'Content-Type':'application/json'})
     const name=encodeURIComponent((new URL(req.url).searchParams.get('name')||'AIQS').replace(/[\/\\\x00-\x1f']/g,'_').slice(0,160))
     return reply(file.body,200,{...headers,'Content-Type':'application/octet-stream',
       'Content-Disposition':"attachment; filename*=UTF-8''"+name+'.'+key.split('.')[1]})
   }
   const {results}=await db.prepare("SELECT payload FROM entries WHERE json_extract(payload,'$.kind')='practice'").all()
   const sessions=results.map(row=>JSON.parse(row.payload)).filter(item=>!item.removed)
   return json({warmups,voaiQuizSets,sessions,uid:account.uid,expires:account.expires})
 }
 const user=await identity(req,env)
 const admin=user.role==='admin'
 if(read&&path==='/api/me')return json({googleClientId:env.GOOGLE_CLIENT_ID,email:user.email,role:user.role,ta:user.ta,signedIn:user.signedIn,owner:user.owner})
 if(read&&path==='/api/internal'){
   requireThat(admin||user.role==='member',403)
   return json(await visibleEntries(db,'members'))
 }
 const contribute=user.role==='member'&&!read&&path==='/api/save'
 requireThat(admin||contribute,403)
 if(path==='/api/members'){
   if(read)return json((await db.prepare(`SELECT email,coalesce(role,'guest') AS role,program_tas.email IS NOT NULL AS ta
      FROM members FULL OUTER JOIN program_tas USING(email) ORDER BY email`).all()).results)
   const {email:input,role,ta}=await req.json()
   if(typeof ta==='boolean'){
     requireThat(typeof input==='string'&&input.trim().length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.trim()))
     const target=input.trim().toLowerCase()
     requireThat(target!==user.email&&target!==env.AIQS_OWNER,403)
     await db.prepare(ta?'INSERT OR IGNORE INTO program_tas(email) VALUES(?)':'DELETE FROM program_tas WHERE email=?').bind(target).run()
     return json({ok:true})
   }
   requireThat(typeof input==='string'&&['admin','member','guest'].includes(role))
   const email=input.trim().toLowerCase()
   requireThat(email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
   requireThat(email!==env.AIQS_OWNER&&email!==user.email,403)
   if(role==='guest')await db.prepare('DELETE FROM members WHERE email=?').bind(email).run()
   else await db.prepare('INSERT INTO members(email,role) VALUES (?,?) ON CONFLICT(email) DO UPDATE SET role=excluded.role').bind(email,role).run()
   return json({ok:true})
 }
 if(read&&path==='/api/entries'){
   return json(await visibleEntries(db,'admin'))
 }
 if(!read&&(path==='/api/save'||path==='/api/delete')){
   requireThat(Number(req.headers.get('content-length')||0)<28*1024*1024,413)
   const form=await req.formData()
   const id=field(form,'id',80,false)
   if(contribute)requireThat(!id&&form.get('kind')==='news'&&form.get('audience')==='public'&&field(form,'category',24,false),403)
   const stored=id?await db.prepare('SELECT * FROM entries WHERE id=?').bind(id).first():null
   const original=defaults.find(item=>item.id===id)
   if(id){
     requireThat(stored||original,409)
     requireThat(Number(form.get('revision'))===(stored?.revision??0),409)
   }
   let change
   if(path==='/api/delete'){
     requireThat(id)
     if(original){
       const tombstone=JSON.stringify({id,removed:true})
       change=stored?await db.prepare('UPDATE entries SET payload=?,revision=revision+1 WHERE id=? AND revision=?').bind(tombstone,id,stored.revision).run()
        :await db.prepare('INSERT OR IGNORE INTO entries(id,author,payload,created) VALUES(?,?,?,?)').bind(id,user.uid,tombstone,Date.now()).run()
     }else change=await db.prepare('DELETE FROM entries WHERE id=? AND revision=? AND author=?').bind(id,stored.revision,stored.author).run()
   }else{
     const item=await entryPayload(form,stored?JSON.parse(stored.payload):original,env.BUCKET)
     const data=JSON.stringify(item)
     if(stored)change=await db.prepare('UPDATE entries SET payload=?,revision=revision+1 WHERE id=? AND revision=? AND author=?').bind(data,id,stored.revision,stored.author).run()
     else change=await db.prepare('INSERT OR IGNORE INTO entries (id,author,payload,created) VALUES(?,?,?,?)').bind(item.id,user.uid,data,Date.now()).run()
   }
   requireThat(change.meta.changes===1,409)
   return json({ok:true})
 }
 return reply('Not found',404)
}
export default { async fetch(req,env){
 try{return await handler(req,env)}
 catch(e){return e instanceof Response?e:reply('Request failed',500)}
}}
