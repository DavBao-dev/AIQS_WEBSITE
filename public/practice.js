let labData=null, labUser=null, labTimer
function practice(){
 return '<section class="wrap block" id="lab-gate" role="status"><h1>Practice <mark>Lab</mark></h1><p>Đang kiểm tra đăng nhập…</p></section>'
}
async function mountPractice(){
 const gate=$('#lab-gate'),target=location.hash
 const current=()=>gate.isConnected&&location.hash===target
 clearTimeout(labTimer)
 labData=null
 const practiceOrigin='https://aiqs.io.vn'
 if(location.origin!==practiceOrigin){
   location.replace(practiceOrigin+'/'+target)
   return
 }
 try{
   const res=await fetch('/api/practice',{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(20000)})
   if(!current())return
   if(res.status===401){
     attempts.clear()
     location.replace('/dang-nhap'+target)
     return
   }
   if(res.status===403){
     attempts.clear()
     gate.innerHTML='<h1>Practice <mark>Lab</mark></h1><p>Practice Lab dành cho TA, Thành viên dự án và Ban Điều hành AIQS. Nếu bạn đã tham gia, hãy gửi email Google của bạn cho Ban Điều hành để được cấp quyền.</p><a class="btn lime" href="/admin">Kiểm tra tài khoản</a> <a class="btn" href="#library">Kho học liệu</a>'
     return
   }
   if(!res.ok)throw Error()
   const data=await res.json()
   if(!current())return
   if(labUser!==data.uid)attempts.clear()
   labUser=data.uid
   if(target==='#practice/VEO'){
     const index=await fetch('/api/practice/catalog',{cache:'no-store',signal:AbortSignal.timeout(20000)})
     if(!index.ok)throw Error()
     data.exams=await index.json()
     if(!current())return
   }
   labData=data
   const html=practiceContent()
   gate.outerHTML=html
   if(data.exams)mountExamGallery()
   else mountExercise()
   labTimer=setTimeout(refreshPractice,Math.max(5000,data.expires*1000-Date.now()+1000))
 }catch{
   if(!current())return
   gate.innerHTML='<h1>Practice Lab</h1><p>Chưa kiểm tra được đăng nhập. Hãy kiểm tra kết nối rồi thử lại.</p><button class="btn lime">Thử lại</button>'
   gate.querySelector('button').onclick=()=>render()
 }
}
function refreshPractice(){
 if(/^#practice(\/|$)/.test(location.hash))render()
}
window.addEventListener('pageshow',e=>{if(e.persisted)refreshPractice()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshPractice()})
const attempts=new Map()
const moduleSets=track=>track==='VOAI'?labData.voaiQuizSets:[]
const practiceSets=track=>[{...labData.warmups[track],session:0},...labData.sessions.filter(x=>x.track===track).sort((a,b)=>a.session-b.session)]
const findPractice=(track,session)=>[...moduleSets(track),...practiceSets(track)].find(s=>String(s.session)===session)
const voaiModuleOne=()=>`<section class="voai-module">
 <small>MODULE 1 · ${labData.voaiQuizSets.length} bộ · ${labData.voaiQuizSets.reduce((n,s)=>n+s.questions.length,0)} câu</small>
 <h2>Phân tích dữ liệu và học máy cơ bản</h2>
 <p>Biên tập từ <cite>Sách luyện Olympic AI</cite> của AI VIETNAM (12/2026). AIQS điều chỉnh một số đề và bổ sung lời giải. <a href="https://learning.aivietnam.edu.vn/practice/hoc-ai-quiz/?module=1" target="_blank" rel="noopener">Xem AI Quiz gốc ↗</a></p>
 ${labData.voaiQuizSets.map((s,i)=>{
 const attempt=attempts.get('VOAI/'+s.session)
 const action=!attempt?'Bắt đầu':attempt.position===attempt.ids.length?'Kết quả':'Làm tiếp'
 return `<a class="module-row" href="#practice/VOAI/${s.session}">
 <b>1.${i+1}</b><strong>${escapeHtml(s.title)}</strong><small>${s.questions.length} câu</small><span>${action} ${icon('right')}</span></a>`
 }).join('')}
 </section><h2>Bài tập khác</h2>`
function practiceContent(){
 const [,slug,session]=location.hash.split('/')
 const track=labData.exams?'VEO':Object.hasOwn(tracks,slug)?slug:'AP'
 const sets=track==='VEO'?[]:practiceSets(track)
 const tabs=Object.entries({...tracks,VEO:"Sưu tầm đề thi"}).map(([k,label])=>`<a href="#practice/${k}" ${k===track?'aria-current="true"':''}>${label}</a>`).join('')
 const links=sets.map(s=>`<a class="drill-link" href="#practice/${track}/${s.session}">
 <small>${s.session?sessionNumber(s.session):'Khởi động'} · ${s.questions.length} câu</small>
 <strong>${escapeHtml(s.title)}</strong><span>Bắt đầu ${icon('out')}</span></a>`).join('')
 const set=track==='VEO'?null:findPractice(track,session)
 const intro=`<p class="lab-lead">Kho bài tập tự luyện. Chọn một bộ câu hỏi, xem giải thích sau mỗi lần trả lời và luyện lại những câu còn sai.</p>`
 return `<section class="wrap theory lab"><div class="theory-top"><h1>Practice <mark>Lab</mark></h1><div class="tracks">${tabs}</div></div>
 ${track==='VEO'?examLibrary(labData.exams):set?`<a class="lab-back" href="#practice/${track}">← Tất cả bài tập</a><h2>${escapeHtml(set.title)}</h2><div id="exercise"></div>`:
 intro+(track==='VOAI'?voaiModuleOne():'')+(session?'<p>Chưa có bộ câu hỏi này. Bạn có thể chọn bài khác bên dưới.</p>':'')+`<div class="drill-list">${links}</div>`}
 </section>`
}
function examLibrary(cards){
 const filter=(key,label,values)=>`<label>${label}<select data-filter="${key}"><option value="">Tất cả</option>${values.map(v=>`<option>${escapeHtml(v)}</option>`).join('')}</select></label>`
 return `<section class="exam-library"><h2>Sưu tầm đề thi</h2>
 <div class="exam-tools"><div role="group" aria-label="Bộ sưu tập">
 <button data-exam="VOAI" aria-pressed="false">Olympic AI</button>
 <button data-exam="VEO" aria-pressed="true">VEO - IEO</button></div>
 <span id="exam-count" role="status"></span></div>
 <div class="exam-filters">
 ${filter('year','Năm thi',[...new Set(cards.map(c=>c.year))].sort().reverse())}
 ${filter('exam','Kỳ thi',['VEO','IEO'])}
 ${filter('lang','Ngôn ngữ',['Tiếng Việt','Tiếng Anh'])}
 ${filter('kind','Loại bài',[...new Set(cards.map(c=>c.kind))])}
 <button type="button">Xóa lọc</button></div>
 <div class="exam-gallery"></div></section>`
}
function examLinks(files){
 return files.map(({key,label,name})=>{
   if(key==='game')return '<a href="https://finance.ecolymp.org/login" target="_blank" rel="noopener noreferrer">Vào game ↗</a>'
   const title=name.slice(0,name.lastIndexOf('.'))
   const ext=key.split('.')[1].toUpperCase()
   return `<a download href="/api/practice/${encodeURIComponent(key)}?name=${encodeURIComponent(title)}">${escapeHtml(label)} <small>${escapeHtml(ext)}</small> ↓</a>`
 }).join('')
}
function examCard(card){
 const {title,year,exam,files,lang,kind}=card
 const pdf=files.find(f=>f.key.endsWith('.pdf'))
 const info=escapeHtml(exam+' '+year)
 const cover=pdf?`<button class="paper-preview" aria-label="Xem trang đầu · ${info} · ${escapeHtml(title)}"><img loading="lazy" alt="" src="/api/practice/${encodeURIComponent(pdf.key.slice(0,-3))}jpg"><span>Xem trang đầu ↗</span></button>`:
 `<div class="paper-fallback">${info}<br>${escapeHtml(title)}</div>`
 return `<article class="exam-card" data-tone="${exam==='VEO'?'green':kind==='Tự luận'?'blue':kind==='Tình huống kinh doanh'?'sand':'gray'}">
 ${cover}<div class="exam-meta"><b>${info}</b> ${escapeHtml(lang)} · ${escapeHtml(kind)}</div>
 <h3>${escapeHtml(title)}</h3><div class="exam-links">${examLinks(files)}</div></article>`
}
function mountExamGallery(){
 const root=$('.exam-library'),gallery=root.querySelector('.exam-gallery')
 const buttons=root.querySelectorAll('[data-exam]'),filters=root.querySelectorAll('select')
 function update(){
   const ai=buttons[0].getAttribute('aria-pressed')==='true'
   const cards=labData.exams.filter(c=>(c.exam==='VOAI')===ai)
   root.querySelector('.exam-filters').hidden=!cards.length
   const rows=cards.filter(c=>Array.from(filters).every(({value,dataset:{filter}})=>
     !value||(filter==='lang'?c.lang.includes(value==='Tiếng Việt'?'VI':'EN'):c[filter]===value)))
   $('#exam-count').textContent=rows.length+' bộ'
   gallery.innerHTML=rows.map(examCard).join('')||(ai?'<div><p>Chưa có đề thi Olympic AI.</p><a class="btn lime" href="#practice/VOAI">Luyện tập VOAI ↗</a></div>':'<p>Chưa có bộ đề phù hợp. Hãy thử xóa bộ lọc.</p>')
 }
 function reset(){for(const f of filters)f.value='';update()}
 for(const button of buttons)button.onclick=()=>{
   for(const item of buttons)item.setAttribute('aria-pressed',String(item===button))
   reset()
 }
 for(const f of filters)f.onchange=update
 root.querySelector('.exam-filters button').onclick=reset
 gallery.onclick=e=>{
   const preview=e.target.closest('.paper-preview')
   if(!preview)return
   const card=preview.closest('.exam-card'),img=preview.querySelector('img').cloneNode()
   img.loading='eager'
   img.alt=preview.getAttribute('aria-label')
   img.className='paper-page'
   const modal=$('dialog')
   modal.querySelector('article').replaceChildren(card.querySelector('h3').cloneNode(true),card.querySelector('.exam-links').cloneNode(true),img)
   modal.classList.add('paper-modal')
   modal.addEventListener('close',()=>{modal.classList.remove('paper-modal')},{once:true})
   modal.showModal()
   modal.scrollTop=0
 }
 update()
}
function mountExercise(){
 const host=$('#exercise')
 if(!host)return
 const [,slug,session]=location.hash.split('/')
 const track=Object.hasOwn(tracks,slug)?slug:'AP'
 const questions=findPractice(track,session).questions
 const key=track+'/'+session
 const version=JSON.stringify(questions)
 const start=ids=>{
   attempts.set(key,{version,ids,answers:[]})
   draw()
 }
 function draw(focus=true){
   const {ids,answers}=attempts.get(key)
   const n=attempts.get(key).position||0
   const wrong=ids.filter((id,i)=>i<n&&questions[id][2]!==answers[i])
   if(n===ids.length){
     host.innerHTML=`<h3 tabindex="-1">Bạn trả lời đúng ${n-wrong.length}/${n} câu</h3>
     <p>${wrong.length?'Thử lại những câu còn nhầm nhé.':'Bạn đã hoàn thành lượt luyện tập này.'}</p>
     <div class="actions">${wrong.length?'<button class="btn lime" id="retry">Luyện lại câu sai</button>':''}<button class="btn paper" id="restart">Làm lại cả bộ</button></div>`
     if(wrong.length)$('#retry').onclick=()=>start(wrong)
     $('#restart').onclick=()=>start(questions.map((_,i)=>i))
   }else{
     const [prompt,choices,correct,why]=questions[ids[n]]
     host.innerHTML=`<small>Câu ${n+1} / ${ids.length}</small><progress max="${ids.length}" value="${n}" aria-label="Số câu đã trả lời"></progress>
     <h3 tabindex="-1">${escapeHtml(prompt)}</h3>
     <div class="lab-options">${choices.map((v,i)=>`<button><b>${'ABCD'[i]}</b>${escapeHtml(v)}</button>`).join('')}</div>
     <div role="status"></div><button hidden id="advance">${n+1===ids.length?'Xem kết quả':'Câu tiếp theo'} →</button>`
     const buttons=host.querySelectorAll('.lab-options button')
     buttons.forEach((b,i)=>b.onclick=()=>{
       answers[n]=i
       buttons.forEach(el=>el.disabled=true)
       b.className='miss'
       buttons[correct].className='hit'
       host.querySelector('progress').value=n+1
       host.querySelector('[role=status]').innerHTML=`<strong>${i===correct?'Chính xác!':'Đáp án đúng là '+ 'ABCD'[correct]+'.'}</strong> ${escapeHtml(why)}`
       const next=$('#advance')
       next.hidden=false
       next.className='btn lime'
       next.onclick=()=>{attempts.get(key).position=n+1;draw()}
       if(focus||document.activeElement===b)next.focus({preventScroll:true})
     })
     if(answers[n]!==undefined)buttons[answers[n]].click()
   }
   if(focus)host.querySelector('h3').focus()
 }
 if(attempts.get(key)?.version!==version)attempts.set(key,{version,ids:questions.map((_,i)=>i),answers:[]})
 draw(false)
}
