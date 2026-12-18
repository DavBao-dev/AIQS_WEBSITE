import {mkdtemp,copyFile,mkdir,readFile,rm} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const dir=await mkdtemp(join(tmpdir(),'aiqs-'))
await mkdir(join(dir,'public'))
for(const path of ['server.mjs','public/content.js'])await copyFile(new URL(path,import.meta.url),join(dir,path))
const proc=spawn(process.execPath,['server.mjs'],{cwd:dir,env:{...process.env,PORT:'14278'},windowsHide:true})
try{
 await once(proc.stdout,'data')
 const origin='http://127.0.0.1:14278'
 const read=async()=>JSON.parse((await (await fetch(origin+'/content.js')).text()).split(' = ').slice(1).join(' = '))
 const save=async(items,base)=> (await fetch(origin+'/save',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({items,base:JSON.stringify(base)})})).status
 const original=await read()
 const added=[...original,{title:'Kiểm thử',track:'AP',body:'Nội dung',url:''}]
 assert.equal(await save(added,original),200)
 assert.deepEqual(await read(),added)
 assert.equal(await save(original,original),409)
 const edit=structuredClone(added)
 edit.at(-1).url='javascript:alert(1)'
 assert.equal(await save(edit,added),400)
 edit.at(-1).url='https://example.org'
 assert.equal(await save(edit,added),200)
 assert.deepEqual(await read(),edit)
 assert.equal(await save(original,edit),200)
 assert.deepEqual(await read(),original)
 console.log('CMS tests passed')
}finally{proc.kill();await once(proc,'exit');await rm(dir,{recursive:true})}
