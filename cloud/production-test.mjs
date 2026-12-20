import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import worker from './independent.mjs'
const index=await readFile('cloud/dist/static/index.html','utf8')
assert.match(index,/AIQS/)
assert.doesNotMatch(index,/voai-module1/)
assert.doesNotMatch(await readFile('cloud/dist/static/practice.js','utf8'),/Giá trà sữa giảm/)
const env={GOOGLE_CLIENT_ID:'test',AIQS_OWNER:'admin@example.org',FILES:{},DB:{
  prepare:sql=>sql,batch:async queries=>{
    assert.deepEqual(queries,['SELECT * FROM members','SELECT * FROM entries','SELECT * FROM program_tas'])
    return [{results:[{role:'admin'}]},{results:[]},{results:[]}]
  }
},BACKUPS:{put:async (...args)=>{env.snapshot=args}}}
const request=path=>worker.fetch(new Request('https://example.org'+path),env)
for(const path of ['/admin','/noi-bo','/dang-nhap']){
  const res=await request(path)
  assert.equal(res.status,200)
  assert.match(await res.text(),/Về website/)
}
assert.equal((await request('/api/practice')).status,401)
assert.equal((await request('/api/internal')).status,403)
assert.equal((await request('/db/2026-12-18.json')).status,404)
await worker.scheduled({scheduledTime:Date.UTC(2026,11,18)},env)
const [key,json,options]=env.snapshot
assert.equal(key,'db/2026-12-18.json')
assert.equal(JSON.parse(json).members[0].role,'admin')
assert.equal(options.expirationTtl,2592000)
console.log('Portal and scheduled backup OK')

assert.equal((await worker.fetch(new Request('https://example.org/api/cool-count',{method:'POST',headers:{Authorization:'Bearer '+'a'.repeat(72)}}),env)).status,403)
assert.equal((await request('/api/cool-count')).status,403)
