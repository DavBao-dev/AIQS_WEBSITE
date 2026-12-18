import { readFile, writeFile, mkdir, readdir, copyFile, lstat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const root = dirname(fileURLToPath(import.meta.url))
const out = join(root,'dist')
const src = join(root,'public')
const materials = join(root,'materials')
const records = []
const used = new Set()
const checks = {
  jpg: b=>b[0]===255 && b[1]===216 && b[2]===255,
  png: b=>b.subarray(0,8).toString('hex')==='89504e470d0a1a0a',
  webp: b=>b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP',
  pdf: b=>b.toString('ascii',0,5)==='%PDF-',
  html: b=>/<html[\s>]/i.test(b.toString()) && /<\/html>/i.test(b.toString())
}

function title(s){
  assert(typeof s==='string' && s.trim() && s.length<=150,'Tên cần có từ 1 đến 150 ký tự')
  return s.trim()
}

async function asset(folder,name,allowed){
  assert(typeof name==='string' && /^[a-zA-Z0-9_-]+\.[a-zA-Z]+$/.test(name),'Tên file không hợp lệ: '+name)
  const ext=name.split('.').pop().toLowerCase().replace(/^jpeg$/,'jpg')
  const file=join(folder,name)
  assert(allowed.includes(ext) && (await lstat(file)).isFile(),file)
  const bytes=await readFile(file)
  assert(bytes.length<=({html:2,pdf:20}[ext]||5)*1024*1024 && checks[ext](bytes),'Kiểm tra dung lượng và định dạng: '+file)
  const hash=createHash('sha256').update(bytes).digest('hex')
  // Only run contributed HTML in a sandboxed frame, never as a top-level page.
  const dest='uploads/'+hash+'.'+(ext==='html'?'txt':ext)
  await writeFile(join(out,dest),bytes)
  return dest
}

async function add(item,folder){
  const {track,session,kind}=item
  const key=[track,session,kind].join('/')
  assert(['AP','VOAI'].includes(track)&&Number.isInteger(session)&&session>=1&&session<=16,key)
  assert(!used.has(key),'Buổi bị trùng: '+key)
  used.add(key)
  const entry={track,session,kind,title:title(item.title)}
  if(kind==='visual'){
    entry.file=await asset(folder,item.file,['html'])
  }else{
    assert(kind==='library' && Array.isArray(item.links) && item.links.length,'Thiếu tài liệu: '+key)
    entry.cover=await asset(folder,item.cover,['jpg','png','webp'])
    entry.links=[]
    for(const link of item.links){
      let url=link.url
      if(typeof url==='string' && url.startsWith('https://')){
        const parsed=new URL(url)
        assert(!parsed.username && !parsed.password && parsed.protocol==='https:',key)
        url=parsed.href
      }else url=await asset(folder,url,['pdf'])
      entry.links.push({label:title(link.label),url})
    }
  }
  records.push(entry)
}

await mkdir(join(out,'uploads'),{recursive:true})
for(const f of await readdir(src,{withFileTypes:true})){
  if(f.isFile() && /^(index\.html|LICENSE|[a-z0-9-]+\.(css|svg|woff2|js))$/.test(f.name) && f.name!=='content.js')
    await copyFile(join(src,f.name),join(out,f.name))
}
// Preserve earlier entries authored in the optional local editor.
const data=JSON.parse((await readFile(join(src,'content.js'),'utf8')).replace(/^window.lessons\s*=\s*/,''))
for(const item of data){
  const strip=s=>s?.replace(/^uploads\//,'')
  await add({...item,cover:strip(item.cover),file:strip(item.file),links:item.links?.map(x=>({...x,url:strip(x.url)}))},join(src,'uploads'))
}
for(const dir of await readdir(materials,{withFileTypes:true})){
  if(dir.name==='README.md')continue
  assert(dir.isDirectory() && ['AP','VOAI'].includes(dir.name),'Sai nhánh: '+dir.name)
  const track=dir.name
  for(const sub of await readdir(join(materials,track),{withFileTypes:true})){
    assert(sub.isDirectory() && /^(0[1-9]|1[0-6])$/.test(sub.name),'Sai số buổi: '+sub.name)
    const folder=join(materials,track,sub.name)
    const config=join(folder,'session.json')
    assert((await lstat(config)).isFile(),config)
    const info=JSON.parse((await readFile(config,'utf8')).replace(/^\uFEFF/,''))
    assert(info.library || info.visual,'Thiếu library hoặc visual: '+folder)
    for(const kind of ['library','visual']){
      if(info[kind])await add({...info[kind],track,session:Number(sub.name),kind},folder)
    }
  }
}
await writeFile(join(out,'content.js'),'window.lessons = '+JSON.stringify(records,null,2)+'\n')
console.log('AIQS Pages: '+records.length+' mục đã kiểm tra')
