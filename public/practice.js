// Introductory exercises are separate from the 16 scheduled lessons.
const warmups={
 AP:{title:'Cung, cầu và chi phí cơ hội',questions:[
  ['Giá trà sữa giảm, các yếu tố khác giữ nguyên. Theo luật cầu, điều gì xảy ra?', ['Cầu tăng','Lượng cầu tăng','Cầu giảm','Lượng cung tăng'],1,'Giá của chính sản phẩm thay đổi khiến ta di chuyển dọc theo đường cầu. Giá giảm thì lượng cầu tăng.'],
  ['Bạn có hai lựa chọn cho một giờ rảnh. Nếu chọn đi học thay vì làm thêm với mức lương 50.000 đồng mỗi giờ, chi phí cơ hội của giờ học là bao nhiêu?', ['0 đồng','25.000 đồng','50.000 đồng','100.000 đồng'],2,'Chi phí cơ hội là giá trị của phương án tốt nhất bị bỏ qua. Ở đây, bạn bỏ qua một giờ làm thêm trị giá 50.000 đồng.'],
  ['Ở mức giá hiện tại, người mua muốn mua 120 vé nhưng ban tổ chức chỉ bán ra 90 vé. Thị trường đang ở trạng thái nào?', ['Thiếu 30 vé','Dư 30 vé','Cân bằng','Thiếu 90 vé'],0,'Lượng cầu lớn hơn lượng cung. Số vé còn thiếu là 120 − 90 = 30.']
 ]},
 VOAI:{title:'Dữ liệu và mô hình học máy',questions:[
  ['Mô hình dự đoán một email là thư rác hay thư thường. Đây là dạng bài toán nào?', ['Hồi quy','Phân cụm','Giảm chiều','Phân loại nhị phân'],3,'Đầu ra là một trong hai nhãn xác định trước. Đó là đặc trưng của phân loại nhị phân.'],
  ['Mô hình dự đoán đúng 36 trong 40 mẫu kiểm tra. Độ chính xác (accuracy) là bao nhiêu?', ['10%','36%','90%','96%'],2,'Lấy số dự đoán đúng chia cho tổng số mẫu. Ta có 36 ÷ 40 = 0,9, tức 90%.'],
  ['Khi chuẩn hóa dữ liệu, nên tính trung bình và độ lệch chuẩn từ tập nào?', ['Chỉ tập huấn luyện','Chỉ tập kiểm tra','Toàn bộ dữ liệu trước khi chia','Chỉ tập xác thực'],0,'Tính các tham số trên tập huấn luyện rồi dùng chúng cho các tập khác để tránh rò rỉ thông tin vào quá trình học.']
 ]}
}
const attempts=new Map()
const moduleSets=track=>track==='VOAI'?voaiQuizSets:[]
const practiceSets=track=>[{...warmups[track],session:0},...published('practice',track)]
const findPractice=(track,session)=>[...moduleSets(track),...practiceSets(track)].find(s=>String(s.session)===session)
const voaiModuleOne=()=>`<section class="voai-module">
 <small>MODULE 1 · ${voaiQuizSets.length} bộ · ${voaiQuizSets.reduce((n,s)=>n+s.questions.length,0)} câu</small>
 <h2>Phân tích dữ liệu và học máy cơ bản</h2>
 <p>Biên tập từ <cite>Sách luyện Olympic AI</cite> của AI VIETNAM (12/2026). AIQS điều chỉnh một số đề và bổ sung lời giải. <a href="https://learning.aivietnam.edu.vn/practice/hoc-ai-quiz/?module=1" target="_blank" rel="noopener">Xem AI Quiz gốc ↗</a></p>
 ${voaiQuizSets.map((s,i)=>{
 const attempt=attempts.get('VOAI/'+s.session)
 const action=!attempt?'Bắt đầu':attempt.position===attempt.ids.length?'Kết quả':'Làm tiếp'
 return `<a class="module-row" href="#practice/VOAI/${s.session}">
 <b>1.${i+1}</b><strong>${escapeHtml(s.title)}</strong><small>${s.questions.length} câu</small><span>${action} ${icon('right')}</span></a>`
 }).join('')}
 </section><h2>Bài tập khác</h2>`
function practice(){
 const [,slug,session]=location.hash.split('/')
 const track=Object.hasOwn(tracks,slug)?slug:'AP'
 const sets=practiceSets(track)
 const tabs=Object.entries(tracks).map(([k,label])=>`<a href="#practice/${k}" ${k===track?'aria-current="true"':''}>${label}</a>`).join('')
 const links=sets.map(s=>`<a class="drill-link" href="#practice/${track}/${s.session}">
 <small>${s.session?sessionNumber(s.session):'Khởi động'} · ${s.questions.length} câu</small>
 <strong>${escapeHtml(s.title)}</strong><span>Bắt đầu ${icon('out')}</span></a>`).join('')
 const set=findPractice(track,session)
 const intro=`<p class="lab-lead">Kho bài tập tự luyện. Chọn một bộ câu hỏi, xem giải thích sau mỗi lần trả lời và luyện lại những câu còn sai.</p>`
 return `<section class="wrap theory lab"><div class="theory-top"><h1>Practice <mark>Lab</mark></h1><div class="tracks">${tabs}</div></div>
 ${set?`<a class="lab-back" href="#practice/${track}">← Tất cả bài tập</a><h2>${escapeHtml(set.title)}</h2><div id="exercise"></div>`:
 intro+(track==='VOAI'?voaiModuleOne():'')+(session?'<p>Chưa có bộ câu hỏi này. Bạn có thể chọn bài khác bên dưới.</p>':'')+`<div class="drill-list">${links}</div>`}
 </section>`
}
function mountPractice(){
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
