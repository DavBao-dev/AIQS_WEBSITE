import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
const db=new DatabaseSync(':memory:')
for(const path of ['0000_members','0001_entries','0002_google','0003_program_tas'])db.exec(readFileSync(new URL('./drizzle/'+path+'.sql',import.meta.url),'utf8'))
const files=new Map()
const env={
 AIQS_OWNER:'owner@example.org',
 DB:{prepare(sql){
   const q=db.prepare(sql)
   const run=(...args)=>({first:()=>q.get(...args),all:()=>({results:q.all(...args)}),run:()=>({meta:q.run(...args)})})
   return {...run(),bind:run}
 }},
 BUCKET:{put:(key,b)=>files.set(key,b),get:key=>({body:files.get(key)})}
}
const request=(name,path,data,origin='https://example.org')=>{
 const headers={origin,'x-aiqs':'1'}
 if(name){headers['oai-authenticated-user-id']='uid-'+name;headers['oai-authenticated-user-email']=name+'@example.org'}
 return worker.fetch(new Request('https://example.org'+path,{method:data?'POST':'GET',headers,body:data}),env)
}
const entry=values=>{
 const form=new FormData()
 for(const [k,v] of Object.entries(values))form.set(k,v)
 return form
}
const save=(name,values)=>request(name,'/api/save',entry(values))
const role=(who,email,role)=>request(who,'/api/members',JSON.stringify({email:email+'@example.org',role}))

const image=new Blob([Uint8Array.of(255,216,255)])
const post={kind:'news',title:'Private test',body:'First\n[[anh-1]]\nEnd',audience:'members','[[anh-1]]':image}
const code=async (r,n)=>assert.equal((await r).status,n)
const list=async (who,path)=>(await request(who,'/api/'+path)).json()
await code(role('owner','one','member'),200)
await code(role('owner','two','admin'),200)
await code(role('two','owner','guest'),403)
for(const who of ['','unknown','one']){
 await code(save(who,post),403)
 await code(role(who,'one','admin'),403)
 await code(request(who,'/api/members'),403)
 await code(request(who,'/api/entries'),403)
 await code(request(who,'/api/delete',entry({id:'x'})),403)
}
await code(request('owner','/api/save',entry(post),'https://other.example.org'),403)
await code(save('two',post),200)
const [row]=await list('owner','entries')
assert.equal(row.title,post.title)
const pic=row.photos[0].src
for(const who of ['','unknown']){
 await code(request(who,'/api/internal'),403)
 await code(request(who,pic),404)
}
assert(!(JSON.stringify(await list('','feed')).includes('Private test')))
assert(!(JSON.stringify(await list('','feed')).includes(pic)))
assert.equal((await list('one','internal'))[0].title,post.title)
await code(request('one',pic),200)
await code(role('owner','one','guest'),200)
await code(request('one','/api/internal'),403)
await code(request('one',pic),404)
await code(save('owner',{...row,audience:'public',title:'Edited'}),200)
await code(save('two',row),409)
await code(request('',pic),200)
assert.equal((await list('','feed'))[0].title,'Edited')
await code(request('two','/api/delete',entry({...row,revision:2})),200)
await code(request('',pic),404)
const [first]=await list('two','entries')
await code(save('two',{...first,title:'Updated'}),200)
assert.equal((await list('','feed'))[0].title,'Updated')
await code(request('owner','/api/delete',entry({...first,revision:1})),200)
assert.equal((await list('','feed')).length,1)
const visual={kind:'visual',title:'Visual',track:'AP',session:'1',html:new Blob(['<html>test</html>'])}
await code(save('two',visual),200)
await code(save('two',visual),409)
const gallery={kind:'library',title:'Slides',track:'VOAI',session:'2',image,pdf:new Blob(['%PDF-1.5'])}
await code(save('two',gallery),200)
const publicData=await list('','feed')
assert.equal(publicData.length,3)
for(const item of publicData){
 assert(!item.author&&!item.email)
 if(item.kind!=='news')await code(request('',item.file||item.cover),200)
}
assert.equal((await request('',publicData.find(x=>x.kind==='visual').file)).headers.get('Content-Type'),'text/plain; charset=utf-8')
const quiz={kind:'practice',track:'AP',session:'1',title:'Practice',questions:JSON.stringify([['Question',['A','B','C','D'],2,'Because']])}
await code(save('',quiz),403)
await code(save('two',{...quiz,questions:'[]'}),400)
await code(save('two',{...quiz,questions:'invalid'}),400)
await code(save('two',quiz),200)
await code(save('two',quiz),409)
assert(!(await list('','feed')).some(x=>x.kind==='practice'))
const quizItem=(await list('two','entries')).find(x=>x.kind==='practice')
assert.deepEqual(quizItem.questions,JSON.parse(quiz.questions))
await code(save('two',{...quiz,id:quizItem.id,revision:1,title:'Updated'}),200)

assert(!(await list('','feed')).some(x=>x.kind==='practice'))
const shared={kind:'news',title:'Summer',category:'Trại hè',organizer:'Example',url:'https://example.org/',body:'Test',image,audience:'public',levels:'Cử nhân',regions:'Việt Nam',deadline:'2027-06-01'}
await code(save('',shared),403)
for(const invalid of [{category:'Other'},{audience:'members'},{regions:'XX'},{levels:''},{deadline:'2027-02-30'},{url:'javascript:alert(1)'},{image:''}])await code(save('two',{...shared,...invalid}),400)
const both=entry(shared)
both.append('levels','Thạc sĩ')
await code(request('two','/api/save',both),200)
const opportunity=(await list('','feed')).find(x=>x.category)
assert.deepEqual(opportunity.levels,['Cử nhân','Thạc sĩ'])
assert.deepEqual(opportunity.regions,['Việt Nam'])
assert.equal(opportunity.link,shared.url)
await code(save('two',{...shared,id:opportunity.id,revision:1,image:'',regions:'Ngoài nước'}),200)
assert.deepEqual((await list('','feed')).find(x=>x.category).regions,['Ngoài nước'])
await code(request('two','/api/delete',entry({id:opportunity.id,revision:2})),200)
const story={kind:'story',title:'Test',student:'Student',branch:'VOAI',result:'Done',storyText:'Test body',image}
await code(save('',story),403)
await code(save('two',{...story,branch:'X'}),400)
await code(save('two',story),200)
const publishedStory=(await list('','feed')).find(x=>x.kind==='story')
assert.ok(publishedStory.image)
await code(save('two',{...story,id:publishedStory.id,revision:1,result:'Updated',image:''}),200)
assert.equal((await list('','feed')).find(x=>x.id===publishedStory.id).result,'Updated')
await code(request('two','/api/delete',entry({id:publishedStory.id,revision:2})),200)
assert(!(await list('','feed')).some(x=>x.kind==='story'))
console.log('Shared gallery validation, permissions and updates passed')
console.log('Three roles, publication, private media, revocation and edit tests passed')

import {generateKeyPair,exportJWK,SignJWT} from 'jose'
const {privateKey,publicKey}=await generateKeyPair('RS256')
const oldFetch=globalThis.fetch
globalThis.fetch=async url=>{
 assert.equal(String(url),'https://www.googleapis.com/oauth2/v3/certs')
 return Response.json({keys:[{...await exportJWK(publicKey),alg:'RS256',kid:'test'}]})
}
env.GOOGLE_CLIENT_ID='test-client'
const token=(claims={},key=privateKey)=>new SignJWT({
 iss:'https://accounts.google.com',aud:env.GOOGLE_CLIENT_ID,
 email:'two@example.org',hd:'example.org',email_verified:true,sub:'2',
 iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+3500,...claims
}).setProtectedHeader({kid:'test',alg:'RS256'}).sign(key)
const signed=(cookie,path='/api/me',body)=>worker.fetch(new Request('https://example.org'+path,{
 headers:{cookie,origin:'https://example.org','x-aiqs':'1'},method:body?'POST':'GET',body
}),env)
async function login(claims){
 const res=await request('','/api/google',await token(claims))
 assert.equal(res.status,200)
 const cookie=res.headers.get('set-cookie')
 assert.match(cookie,/Path=\/; Secure; HttpOnly; SameSite=Lax;/)
 return cookie.split(';')[0]
}
await code(request('owner','/api/entries'),403)
await code(request('','/api/google',await token(),'https://other.example.org'),403)
for(const payload of [{email_verified:false},{hd:null},{aud:'other'},{azp:'other'},{iss:'other'},{exp:1},{sub:''}]){
 await code(request('','/api/google',await token(payload)),401)
}
await code(request('','/api/google',await token({},(await generateKeyPair('RS256')).privateKey)),401)
const adminCookie=await login({})
await code(signed(adminCookie,'/api/entries'),200)
await code(signed(await login({sub:'3'}),'/api/entries'),403)
const gmail=await login({email:'visitor@gmail.com',hd:null,sub:'4'})
const grant=role=>signed(adminCookie,'/api/members',JSON.stringify({email:'visitor@gmail.com',role}))
await code(request('owner','/api/practice'),401)
await code(signed('invalid','/api/practice'),401)
const exam='/api/practice/'+'a'.repeat(64)+'.pdf'
files.set('veo/'+exam.split('/').pop(),'test')
const preview=exam.replace('.pdf','.jpg')
files.set('veo/'+preview.split('/').pop(),'jpeg')
files.set('veo/catalog','[]')
for(const route of ['/api/practice','/api/practice/index','/api/practice/catalog',preview,exam]){
 await code(signed(gmail,route),403)
 await code(signed('invalid',route),401)
}
await code(signed(adminCookie,exam),200)
const lab=await (await signed(adminCookie,'/api/practice')).json()
assert.equal(lab.voaiQuizSets.flatMap(x=>x.questions).length,74)
assert.equal(lab.sessions[0].title,'Updated')
assert.equal(lab.warmups.AP.questions.length,3)
await code(signed(adminCookie,'/api/delete',entry({id:quizItem.id,revision:2})),200)
await code(signed(gmail,'/api/practice'),403)
await code(signed(gmail,'/api/internal'),403)
const toggleTA=(cookie,ta)=>signed(cookie,'/api/members',JSON.stringify({email:'visitor@gmail.com',ta}))
await code(toggleTA(gmail,true),403)
await code(toggleTA(adminCookie,true),200)
assert.equal((await signed(gmail,preview)).headers.get('content-type'),'image/jpeg')
await code(signed(gmail,'/api/practice/catalog'),200)
await code(signed(gmail,exam),200)
await code(signed(gmail,'/api/internal'),403)
await code(signed(gmail,'/api/save',entry(shared)),403)
await code(grant('member'),200)
assert.equal((await (await signed(gmail)).json()).ta,true)
await code(toggleTA(adminCookie,false),200)
assert.equal((await (await signed(gmail)).json()).ta,false)
assert.equal((await (await signed(gmail,'/api/practice')).json()).sessions.length,0)
await code(signed(gmail,exam),200)
await code(signed(gmail,'/api/save',entry(shared)),200)
const contribution=(await list('','feed')).find(x=>x.category)
assert.equal(contribution.title,shared.title)
for(const patch of [{id:contribution.id,revision:1},{kind:'practice'},{category:' '},{audience:'members'}])
 await code(signed(gmail,'/api/save',entry({...shared,...patch})),403)
await code(signed(gmail,'/api/delete',entry({id:contribution.id,revision:1})),403)
await code(signed(gmail,'/api/entries'),403)
await code(signed(gmail,'/api/internal'),200)
await code(signed(gmail,'/api/members'),403)
await code(signed(gmail,'/api/save',entry(post)),403)
await code(grant('guest'),200)
await code(signed(gmail,'/api/save',entry(shared)),403)
await code(signed(gmail,exam),403)
await code(signed(gmail,'/api/internal'),403)
assert.match((await signed(gmail,'/api/logout','logout')).headers.get('set-cookie'),/Max-Age=0/)
globalThis.fetch=oldFetch
console.log('Google signature, issuer, account binding, authorization and logout passed')
