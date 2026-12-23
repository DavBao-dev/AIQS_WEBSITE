import { readFile, writeFile, mkdir, readdir, copyFile, lstat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const root = dirname(fileURLToPath(import.meta.url))
const workerBuild = process.argv.includes('--worker')
const out = join(root,workerBuild?'cloud/dist/static':'dist')
if(workerBuild){
  const {realpath,rm}=await import('node:fs/promises')
  await mkdir(out,{recursive:true})
  assert.equal(await realpath(out),join(await realpath(root),'cloud/dist/static'))
  await rm(out,{recursive:true})
}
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
    if(item.additional){
      assert(Array.isArray(item.additional),'Danh sách mô phỏng không hợp lệ: '+key)
      entry.additional=[]
      for(const lesson of item.additional){
        const {slug}=lesson
        assert(typeof slug==='string' && /^[a-z0-9-]+$/.test(slug) &&
          !entry.additional.some(x=>x.slug===slug),'Mã mô phỏng không hợp lệ hoặc trùng: '+key)
        entry.additional.push({slug,title:title(lesson.title),file:await asset(folder,lesson.file,['html'])})
      }
    }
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
  if(f.isFile() && /^(index\.html|LICENSE|(?:advisor|team)-[a-z]+\.(png|jpg)|ai-quiz\.png|aiqs-share\.png|post-cool-2026\.png|impact-[a-z]+\.png|[a-z0-9-]+\.(css|svg|woff2|js))$/.test(f.name) && f.name!=='content.js')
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

// Validate editor-authored news without executing the posts file.
const posts=JSON.parse((await readFile(join(src,'posts.js'),'utf8')).replace(/^window\.newsPosts\s*=\s*/,''))
const slugs=new Set(['saved'])
assert(Array.isArray(posts),'Danh sách bản tin không hợp lệ')
for(const post of posts){
  assert(typeof post.id==='string' && /^[a-z0-9-]+$/.test(post.id) && !slugs.has(post.id),'Mã bài viết trùng hoặc không hợp lệ: '+post.id)
  slugs.add(post.id)
  title(post.title)
  assert(typeof post.body==='string' && post.body.trim(),'Thiếu nội dung: '+post.id)
  assert(/^\d{4}-\d{2}-\d{2}$/.test(post.date) && new Date(post.date).toISOString().slice(0,10)===post.date,'Ngày không hợp lệ: '+post.id)
  if(post.link){
    title(post.label)
    assert(/^#(home|about|contact|library|AP|VOAI|cool|theory)(\/[-A-Za-z0-9]+)*$/.test(post.link) ||
      (post.link.startsWith('https://') && new URL(post.link).protocol==='https:'),'Liên kết không hợp lệ: '+post.id)
  }
  if(post.image){
    assert(/^post-[a-z0-9-]+\.(png|jpe?g|webp|svg)$/.test(post.image) && (await lstat(join(src,post.image))).isFile(),'Thiếu ảnh: '+post.id)
    assert(typeof post.alt==='string' && post.alt.trim(),'Thiếu mô tả ảnh: '+post.id)
    const bytes=await readFile(join(src,post.image))
    const ext=post.image.split('.').pop().replace('jpeg','jpg')
    assert(bytes.length<=5*1024*1024 && (ext==='svg'||checks[ext](bytes)),'Ảnh sai định dạng hoặc lớn hơn 5 MB: '+post.id)
    await writeFile(join(out,post.image),bytes)
  }
}
console.log('News & Feeds: '+posts.length+' bài viết')

// Keep each deployment's markup, scripts and data together across cached visits.
const indexFile=join(out,'index.html')
let html=await readFile(indexFile,'utf8')
for(const [,attr,name] of html.matchAll(/(src|href)="([a-z0-9-]+\.(?:js|css|svg))"/g)){
  const digest=createHash('sha256').update(await readFile(join(out,name))).digest('hex').slice(0,12)
  html=html.replaceAll(attr+'="'+name+'"',attr+'="'+name+'?v='+digest+'"')
}
await writeFile(indexFile,html)
