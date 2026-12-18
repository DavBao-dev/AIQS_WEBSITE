import {mkdtemp,copyFile,mkdir,writeFile,rm} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'
import assert from 'node:assert/strict'

const dir=await mkdtemp(join(tmpdir(),'aiqs-'))
await mkdir(join(dir,'public'))
await copyFile(new URL('server.mjs',import.meta.url),join(dir,'server.mjs'))
await writeFile(join(dir,'public','content.js'),'window.lessons = []')
const proc=spawn(process.execPath,['server.mjs'],{cwd:dir,env:{...process.env,PORT:'14278'},windowsHide:true})
try{
 await once(proc.stdout,'data')
 const origin='http://127.0.0.1:14278'
 const read=async()=>JSON.parse((await (await fetch(origin+'/content.js')).text()).replace(/^window.lessons = /,''))
 const save=async(items,base=[])=> (await fetch(origin+'/save',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({items,base:JSON.stringify(base)})})).status
 const upload=(ext,body,from=origin)=>fetch(origin+'/upload/'+ext,{method:'POST',headers:{origin:from,'Content-Type':'application/octet-stream'},body})
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aS1kAAAAASUVORK5CYII=','base64')
 assert.equal((await upload('png',png,'https://example.org')).status,403)
 assert.equal((await upload('png','not an image')).status,400)
 assert.equal((await upload('html',Buffer.alloc(2097153))).status,413)
 const cover=await (await upload('png',png)).text()
 const pdf=await (await upload('pdf','%PDF-1.4\n%%EOF')).text()
 const file=await (await upload('html','<!doctype html><html><body>Test</body></html>')).text()
 for(const [name,mime] of [[cover,'image/png'],[pdf,'application/pdf'],[file,'text/html']]){
   const res=await fetch(origin+'/'+name)
   assert.equal(res.status,200)
   assert.ok(res.headers.get('content-type').startsWith(mime))
   if(name===file)assert.match(res.headers.get('content-security-policy'),/sandbox allow-scripts/)
 }
 const item={kind:'library',title:'Test',track:'AP',session:3,cover,links:[{label:'PDF',url:pdf},{label:'Link',url:'https://example.org'}]}
 const visual={kind:'visual',title:'Test',track:'AP',session:3,file}
 for(const invalid of [{...item,session:17},{...item,links:[]},{...item,cover:pdf},{...item,cover:''},{...visual,file:pdf},{...item,links:[{label:'Bad',url:'javascript:alert(1)'}]}])
   assert.equal(await save([invalid]),400)
 assert.equal(await save([item,item]),400)
 const added=[item,visual]
 assert.equal(await save(added),200)
 assert.deepEqual(await read(),added)
 assert.equal(await save([]),409)
 const edit=[{...item,title:'New title'},visual]
 assert.equal(await save(edit,added),200)
 assert.deepEqual(await read(),edit)
 assert.equal(await save([],edit),200)
 assert.deepEqual(await read(),[])
 console.log('Upload, validation, session and CMS tests passed')
}finally{proc.kill();await once(proc,'exit');await rm(dir,{recursive:true})}
