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
     const index=await fetch('/api/practice/index',{cache:'no-store',signal:AbortSignal.timeout(20000)})
     if(!index.ok)throw Error()
     data.exams=await index.json()
     if(!current())return
   }
   labData=data
   const html=practiceContent()
   gate.outerHTML=html
   mountExercise()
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
 const tabs=Object.entries({...tracks,VEO:"VEO & IEO"}).map(([k,label])=>`<a href="#practice/${k}" ${k===track?'aria-current="true"':''}>${label}</a>`).join('')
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
function examLibrary(files){
 const years=[...new Set(files.map(f=>f.year))].sort().reverse()
 return '<h2>Đề thi VEO &amp; IEO</h2><p>Chọn năm để tải đề, đáp án và tệp thực hành. Financial Literacy Game mở trên trang của ban tổ chức.</p>'+
 years.map((year,i)=>{
   const rows=files.filter(f=>f.year===year)
   return `<details class="exam-year" ${i?'':'open'}><summary>${escapeHtml(year)} · ${rows.length} mục</summary>`+
   rows.map(({key,name,group},j)=>{
     const heading=group&&group!==rows[j-1]?.group?'<h3>'+escapeHtml(group)+'</h3>':''
     if(key==='game')return heading+'<a href="https://finance.ecolymp.org/login" target="_blank" rel="noopener noreferrer">Financial Literacy Game <b>↗</b></a>'
     const title=name.slice(0,name.lastIndexOf('.'))
     return heading+`<a download href="/api/practice/${encodeURIComponent(key)}?name=${encodeURIComponent(title)}"><span>${escapeHtml(title)}</span><b>${escapeHtml(key.split('.')[1].toUpperCase())} ↓</b></a>`
   }).join('')+'</details>'
 }).join('')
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
