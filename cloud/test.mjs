import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
const db=new DatabaseSync(':memory:')
for(const path of ['0000_members','0001_entries'])db.exec(readFileSync(new URL('./drizzle/'+path+'.sql',import.meta.url),'utf8'))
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
console.log('Three roles, publication, private media, revocation and edit tests passed')
