// Each entry contains the topic, prompt, choices, correct index and explanation.
const courses = {
  AP: {
    title: 'AP Microeconomics',
    pdf: '1YMy0BhcqdX8GGnTp5TpvAHf_9yCcvqOm',
    sessions: [
      ['Nhập môn · Cung và cầu','Nếu cầu tăng trong khi đường cung dốc lên giữ nguyên, điều gì xảy ra tại cân bằng mới?',['Giá giảm, lượng tăng','Giá và lượng cùng tăng','Giá tăng, lượng giảm'],1,'Ở giá cũ, người mua muốn mua nhiều hơn lượng người bán cung cấp. Giá tăng khiến người bán cung cấp thêm hàng cho đến khi thị trường cân bằng.'],
      ['Độ co giãn của cầu theo giá','Giá tăng 5% và lượng cầu giảm 10%. Cầu thuộc loại nào?',['Co giãn nhiều','Co giãn đơn vị','Kém co giãn'],0,'Độ lớn của hệ số co giãn là 10 ÷ 5 = 2, lớn hơn 1. Lượng cầu phản ứng mạnh hơn mức thay đổi giá.'],
      ['Độ co giãn chéo và thặng dư','Khi giá cà phê tăng, lượng cầu trà tăng nếu các yếu tố khác giữ nguyên. Hai mặt hàng này có quan hệ gì?',['Bổ sung','Độc lập','Thay thế'],2,'Độ co giãn chéo dương cho thấy người mua chuyển sang trà khi cà phê đắt hơn.'],
      ['Thuế, thương mại và tiêu dùng','Sau khi áp thuế, người mua trả 25 và người bán nhận 21. Thuế trên mỗi đơn vị là bao nhiêu?',['4','21','46'],0,'Khoảng cách giữa giá người mua trả và giá người bán nhận là 25 − 21 = 4.'],
      ['Sản xuất và chi phí ngắn hạn','Khi sản lượng tăng từ 10 lên 11, tổng chi phí tăng từ 80 lên 92. Chi phí biên là bao nhiêu?',['8','12','92'],1,'Chi phí biên bằng thay đổi tổng chi phí chia cho thay đổi sản lượng, tức 12 ÷ 1 = 12.'],
      ['Chi phí dài hạn và lợi nhuận','Doanh thu là 100 triệu, chi phí hiện là 60 triệu và chi phí ẩn là 15 triệu. Lợi nhuận kinh tế bằng bao nhiêu?',['40 triệu','55 triệu','25 triệu'],2,'Lợi nhuận kinh tế trừ cả chi phí hiện lẫn chi phí ẩn. Ta có 100 − 60 − 15 = 25 triệu.'],
      ['Cạnh tranh hoàn hảo · Sản lượng','Một doanh nghiệp chấp nhận giá thị trường 8. Bán thêm một đơn vị đem về doanh thu biên bao nhiêu?',['8','0','16'],0,'Doanh nghiệp không tác động được đến giá thị trường nên doanh thu biên bằng giá bán.'],
      ['Cạnh tranh hoàn hảo · Quyết định đóng cửa','Giá thị trường là 6, còn chi phí biến đổi bình quân thấp nhất là 7. Trong ngắn hạn, doanh nghiệp nên làm gì?',['Tăng sản lượng','Tạm dừng sản xuất','Giữ sản lượng cũ'],1,'Không có mức sản lượng dương nào đủ bù chi phí biến đổi. Tạm dừng giúp giới hạn lỗ ở phần chi phí cố định.'],
      ['Độc quyền','Nhà độc quyền bán cùng một giá trên đường cầu dốc xuống. Doanh thu biên so với giá bán thế nào ở sản lượng dương?',['Bằng giá','Cao hơn giá','Thấp hơn giá'],2,'Để bán thêm hàng, doanh nghiệp phải giảm giá cả các đơn vị đang bán. Phần doanh thu tăng thêm vì thế nhỏ hơn giá bán.'],
      ['Phân biệt giá và điều tiết','Điều kiện nào giúp doanh nghiệp duy trì giá vé sinh viên thấp hơn vé thường?',['Vé gắn với thẻ sinh viên','Vé tự do bán lại','Mọi người có cùng mức sẵn lòng trả'],0,'Xác minh thẻ hạn chế việc mua vé rẻ để bán lại cho nhóm trả giá cao hơn.'],
      ['Cạnh tranh không hoàn hảo','Một vài hãng lớn phải cân nhắc phản ứng của nhau khi đổi giá. Đây là thị trường nào?',['Cạnh tranh hoàn hảo','Độc quyền nhóm','Độc quyền đơn'],1,'Khi chỉ có vài hãng lớn, quyết định của mỗi hãng tác động rõ rệt tới lợi nhuận của đối thủ.'],
      ['Thị trường lao động','Một lao động làm thêm được 4 sản phẩm mỗi giờ. Giá bán cố định là 6 mỗi sản phẩm. Doanh thu sản phẩm biên mỗi giờ bằng bao nhiêu?',['10','6','24'],2,'Mỗi sản phẩm thêm mang về 6 nên doanh thu tăng thêm là 4 × 6 = 24.'],
      ['Thất bại thị trường và ngoại tác','Chi phí biên tư nhân là 10 và thiệt hại ô nhiễm biên là 3. Chi phí biên xã hội bằng bao nhiêu?',['13','7','10'],0,'Cộng chi phí mà bên sản xuất chịu với thiệt hại gây ra cho bên thứ ba.'],
      ['Hàng hóa công, thu nhập và thuế','Hàng hóa công thuần túy có đặc điểm nào?',['Có cạnh tranh trong tiêu dùng','Không loại trừ và không cạnh tranh','Chỉ người trả tiền được dùng'],1,'Khó ngăn một người hưởng lợi và việc họ hưởng lợi không làm giảm phần dành cho người khác.'],
      ['Thi thử · Câu luyện tập','Với Qd = 90 − 2P và Qs = 15 + P, giá cân bằng là bao nhiêu?',['15','40','25'],2,'Cho lượng cầu bằng lượng cung, ta có 75 = 3P. Vậy P = 25 và Q = 40.'],
      ['Chữa đề · Đọc đồ thị','Một bạn nói “giá hàng hóa giảm làm đường cầu dịch phải”. Nếu chỉ giá của chính hàng hóa thay đổi, sửa thế nào?',['Di chuyển dọc đường cầu','Dịch đường cung trái','Dịch đường cầu trái'],0,'Giá của chính hàng hóa làm thay đổi lượng cầu dọc đường cầu hiện có. Thu nhập và thị hiếu mới là ví dụ về yếu tố làm dịch chuyển đường cầu.']
    ]
  },
  VOAI: {
    title: 'VOAI',
    pdf: '1Cmp2C1IvGIKElDR9DM7_5jSC8gYtOl2S',
    sessions: [
      ['Nhập môn AI và Python cho dữ liệu','Một DataFrame có 120 dòng và 5 cột. df.shape trả về gì?',['(5, 120)','(120, 5)','600'],1,'Pandas trả kích thước theo thứ tự số dòng trước, số cột sau.'],
      ['Vector, ma trận và tensor','Tích vô hướng của (2, 3) và (4, 1) bằng bao nhiêu?',['11','10','(8, 3)'],0,'Nhân các phần tử cùng vị trí rồi cộng lại. Ta có 2 × 4 + 3 × 1 = 11.'],
      ['Đạo hàm và Gradient Descent','Với w = 3, gradient bằng 4 và tốc độ học 0,1, w mới sau một bước Gradient Descent là bao nhiêu?',['3,4','0,4','2,6'],2,'Trừ đi tốc độ học nhân gradient, ta có 3 − 0,1 × 4 = 2,6.'],
      ['Xác suất, thống kê và entropy','Đồng xu nào có entropy lớn nhất cho một lần tung?',['Luôn ra ngửa','Hai mặt có xác suất bằng nhau','Ra ngửa với xác suất 90%'],1,'Hai kết quả đồng khả năng khiến kết quả khó dự đoán nhất. Entropy khi đó là 1 bit.'],
      ['Hồi quy và hàm mất mát','Mô hình dự đoán 7 trong khi giá trị thật là 9. Sai số bình phương của mẫu này bằng bao nhiêu?',['4','2','16'],0,'Lấy bình phương của chênh lệch, ta được (7 − 9)² = 4. MSE là trung bình các sai số bình phương.'],
      ['Overfitting và đánh giá mô hình','Loss huấn luyện giảm liên tục nhưng loss xác thực bắt đầu tăng. Khả năng nào đáng kiểm tra nhất?',['Thiếu dữ liệu kiểm tra','Tốc độ học bằng 0','Mô hình học quá khớp'],2,'Mô hình có thể đang học cả nhiễu riêng của tập huấn luyện. Hãy so sánh các checkpoint theo loss xác thực.'],
      ['KNN, cây quyết định và ensemble','KNN dùng 5 láng giềng, bỏ phiếu đều. Nhãn lần lượt là A, B, A, A, B. Dự đoán là gì?',['B','A','Hòa'],1,'Ba trong năm láng giềng mang nhãn A nên A chiếm đa số.'],
      ['Học không giám sát và dữ liệu bảng','Trong K-Means chuẩn, tâm mới của cụm gồm (0, 2) và (4, 4) là điểm nào?',['(2, 3)','(4, 6)','(0, 4)'],0,'Tâm cụm là trung bình từng tọa độ. Ta có (0 + 4) ÷ 2 = 2 và (2 + 4) ÷ 2 = 3.'],
      ['Mạng nơ-ron và lan truyền ngược','Lan truyền ngược chủ yếu tính đại lượng nào?',['Số lớp tối ưu','Kích thước tập dữ liệu','Gradient của loss theo tham số'],2,'Quy tắc dây chuyền truyền đạo hàm từ đầu ra qua từng lớp để tính gradient cho các tham số.'],
      ['Huấn luyện với PyTorch','Trong vòng lặp huấn luyện thông thường, lệnh nào cập nhật tham số sau khi tính gradient?',['loss.backward()','optimizer.step()','model.eval()'],1,'backward tính gradient. Bộ tối ưu dùng các gradient này để cập nhật tham số khi gọi step.'],
      ['Ảnh số, tích chập và CNN','Ảnh 8 × 8 qua bộ lọc 3 × 3, bước trượt 1, không đệm. Kích thước không gian đầu ra là gì?',['6 × 6','8 × 8','3 × 3'],0,'Mỗi chiều có 8 − 3 + 1 = 6 vị trí đặt bộ lọc.'],
      ['Tăng cường dữ liệu và phát hiện vật thể','Khi lật ngang ảnh chứa hộp giới hạn để huấn luyện mô hình phát hiện vật thể, cần làm gì?',['Giữ nguyên tọa độ hộp','Xóa nhãn','Lật cả tọa độ hộp theo ảnh'],2,'Phép biến đổi hình học phải được áp dụng tương ứng cho nhãn vị trí để hộp vẫn bao quanh vật thể.'],
      ['Xử lý văn bản, embedding và RNN','Một câu gồm 8 token, mỗi token có embedding 64 chiều. Ma trận xếp mỗi token thành một hàng có kích thước nào?',['64 × 8','8 × 64','8 × 8'],1,'Mỗi token đóng góp một hàng chứa 64 giá trị. Tám token tạo thành tám hàng.'],
      ['Attention, Transformer và LLM','Mặt nạ nhân quả trong mô hình tự hồi quy ngăn token hiện tại nhìn thấy gì?',['Các token phía sau','Tất cả token phía trước','Chính nó và mọi token trước đó'],0,'Khi dự đoán token kế tiếp, mô hình chỉ được dùng ngữ cảnh đến vị trí hiện tại để tránh lộ đáp án.'],
      ['Ôn thi vòng sơ loại','Có 20 mẫu dương tính thật. Mô hình tìm đúng 15 trong số đó. Recall là bao nhiêu?',['15%','25%','75%'],2,'Recall bằng số dương tính tìm đúng chia tổng số dương tính thật. 15 ÷ 20 = 0,75.'],
      ['Thi thực hành · Kiểm tra bài nộp','Trước khi nộp file dự đoán, bạn nên đối chiếu điều gì với file mẫu?',['Chỉ dung lượng file','Tên cột, ID và số dòng','Chỉ thời gian huấn luyện'],1,'Kiểm tra định dạng, ghép dự đoán đúng ID, xác nhận đủ dòng và không có giá trị bị thiếu.']
    ]
  }
}

const sessionNumber = n => 'Buổi ' + String(n).padStart(2,'0')
const theoryLink = (track,n) => '#theory/'+track+'/'+n
const completed = new Set()
try {
  for (const key of JSON.parse(localStorage.getItem('aiqs.sessions.completed.v1') || '[]')) completed.add(key)
} catch {}

function currentSession(){
  const [,slug,number] = location.hash.split('/')
  const track = slug==='VOAI'?'VOAI':'AP'
  const n = Number(number)
  return {track,n:Number.isInteger(n)&&n>0&&n<=courses[track].sessions.length?n:1}
}

function theory(){
  const {track,n} = currentSession()
  const {sessions,pdf} = courses[track]
  const [title,question,choices] = sessions[n-1]
  const hasLab = track==='AP'?n===1:n===5
  return `<section class="wrap theory">
    <div class="theory-top"><h1>Interactive <mark>Theory</mark></h1>
    <div class="tracks">${Object.entries(courses).map(([key,c])=>`<a href="${theoryLink(key,1)}" ${track===key?'aria-current="true"':''}>${c.title}</a>`).join('')}</div></div>
    <div class="study">
      <aside><div class="syllabus"><strong>Lộ trình</strong><small id="count"></small></div>
        <div class="sessions">${sessions.map(([name],i)=>`<a href="${theoryLink(track,i+1)}" ${i+1===n?'aria-current="page"':''}><small>${sessionNumber(i+1)}</small>${name}</a>`).join('')}</div>
        <select aria-label="Chọn buổi học">${sessions.map(([name],i)=>`<option value="${i+1}" ${i+1===n?'selected':''}>${sessionNumber(i+1)} · ${name}</option>`).join('')}</select>
      </aside>
      <div class="activity">
        <div class="session-meta"><small>${sessionNumber(n)} / ${sessions.length}</small><a href="https://drive.google.com/file/d/${pdf}/view" target="_blank" rel="noopener">Đề cương ↗</a></div>
        <h2>${title}</h2>
        ${hasLab?labMarkup(track):''}
        <div class="quiz">
          <small>LUYỆN TẬP</small><h3>${question}</h3>
          ${choices.map((answer,i)=>`<button class="answer" aria-pressed="false"><b>${'ABC'[i]}</b>${answer}</button>`).join('')}
          <div role="status" id="explain"></div>
        </div>
        <div class="pager">${n>1?btn(theoryLink(track,n-1),'Buổi trước','left','paper'):''}
        ${n<sessions.length?btn(theoryLink(track,n+1),'Buổi tiếp','right'):btn('#'+track,'Kho học liệu','book')}</div>
      </div>
    </div></section>`
}

function mountTheory(){
  const {track,n}=currentSession()
  const key=theoryLink(track,n)
  const links=[...document.querySelectorAll('.sessions a')]
  function progress(){
    let count=0
    for(const a of links){
      const done=completed.has(a.hash)
      a.classList.toggle('done',done)
      if(done) count++
    }
    $('#count').textContent=count+'/'+links.length+' đã đúng'
  }
  progress()
  const list=$('.sessions')
  list.scrollTop=Math.max(0,links[n-1].offsetTop-list.clientHeight/3)
  $('.study select').onchange=e=>location.hash=theoryLink(track,e.target.value)
  const [,,,correct,why]=courses[track].sessions[n-1]
  const answers=[...document.querySelectorAll('.answer')]
  answers.forEach((button,i)=>button.onclick=()=>{
    answers.forEach(a=>{a.className='answer';a.setAttribute('aria-pressed',String(a===button))})
    const right=i===correct
    button.classList.add(right?'right':'wrong')
    $('#explain').textContent=right?'Chính xác! '+why:'Chưa đúng. '+why+' Thử chọn lại nhé.'
    if(right){
      completed.add(key)
      try { localStorage.setItem('aiqs.sessions.completed.v1',JSON.stringify([...completed])) } catch {}
      progress()
    }
  })
  if($('.lab')) mountLab(track)
}

function labMarkup(track){
  const ap=track==='AP'
  const sliders=ap?[['Hệ số cầu a',70,130,3,100],['Hệ số cung b',1,31,3,10]]:[['Trọng số w',0,3,0.1,1],['Hệ số chặn b',0,4,0.1,2]]
  return `<div class="lab">
    <figure><svg class="chart" viewBox="0 0 360 252" role="img" aria-label="${ap?'Đường cung, cầu và giao điểm':'Đường hồi quy và các điểm dữ liệu'}"></svg>
    <figcaption>${ap?'Cầu · nét liền &nbsp; / &nbsp; Cung · nét đứt':'Dữ liệu · chấm tròn &nbsp; / &nbsp; Dự đoán · đường thẳng'}</figcaption></figure>
    <div class="controls">
      <strong>${ap?'Thử tăng cầu và giữ nguyên cung.':'Chỉnh đường thẳng để MSE bằng 0.'}</strong>
      ${sliders.map(([name,min,max,step,val])=>`<label>${name}<output></output><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`).join('')}
      <div class="equation"></div><div class="result" aria-live="polite"></div>
      <button class="reset">Đặt lại ↺</button>
    </div></div>`
}

function mountLab(track){
  const ap=track==='AP'
  const sliders=[...document.querySelectorAll('.lab input')]
  const X=x=>42+290*x/(ap?140:6)
  const Y=y=>216-188*y/(ap?70:20)
  const line=(x,y,u,v,css='')=>`<line x1="${X(x)}" y1="${Y(y)}" x2="${X(u)}" y2="${Y(v)}" class="${css}"/>`
  const point=(x,y)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="5"/>`
  const label=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`
  function draw(){
    const [a,b]=sliders.map(el=>{
      el.previousElementSibling.value=el.value
      return Number(el.value)
    })
    let plot=''
    for(let x=0;x<=(ap?140:6);x+=ap?20:1)
      plot+=line(x,0,x,ap?70:20,'grid')+label(X(x),235,x)
    for(let y=0;y<=(ap?70:20);y+=ap?10:5)
      plot+=line(0,y,ap?140:6,y,'grid')+label(24,Y(y)+4,y)
    plot+=line(0,0,0,ap?70:20,'axis')+line(0,0,ap?140:6,0,'axis')
    plot+=label(42,15,ap?'P':'y')+label(348,220,ap?'Q':'x')
    if(ap){
      const p=(a-b)/3, q=b+p
      plot+=line(0,a/2,a,0)+line(b,0,b+70,70,'supply')
      plot+=line(q,0,q,p,'guide')+line(0,p,q,p,'guide')+point(q,p)
      $('.equation').textContent='Qd = '+a+' − 2P · Qs = '+b+' + P'
      $('.result').textContent='Cân bằng tại P = '+p+', Q = '+q
    }else{
      let loss=0
      plot+=line(0,b,6,6*a+b,'fit')
      for(let x=1;x<=5;x++){
        const y=2*x+1
        loss+=(y-a*x-b)**2
        plot+=line(x,y,x,a*x+b,'guide')+point(x,y)
      }
      $('.equation').textContent='ŷ = '+a+'x + '+b
      $('.result').textContent='MSE = '+(loss/5).toFixed(2)+(loss===0?' · Khớp cả 5 điểm!':'')
    }
    $('.chart').innerHTML=plot
  }
  sliders.forEach(el=>el.oninput=draw)
  $('.reset').onclick=()=>{sliders.forEach(el=>el.value=el.defaultValue);draw()}
  draw()
}
