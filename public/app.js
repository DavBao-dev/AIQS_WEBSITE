const $ = s => document.querySelector(s)
const fb='https://www.facebook.com/the.high.school.aiqs.project', group='https://www.facebook.com/groups/2253096655262174', ig='https://www.instagram.com/aiqsproject/', signup='https://docs.google.com/forms/d/e/1FAIpQLSfRc9cryTH-opwA-8id-1BT3tXcfFdZ_PmUBhYFfKmYMBFbDg/viewform', plan='https://tinyurl.com/2vv76utk'
const icons={out:'M5 19 19 5M5 5H19V19',down:'M12 3V21M4 13L12 21L20 13',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',right:'M3 12H21M13 4L21 12L13 20',left:'M21 12H3M11 4L3 12L11 20'}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
const ext=u=>u.startsWith('https:')?'target="_blank" rel="noopener"':''
const btn=(u,label,k='out',c='lime')=>`<a class="btn ${c}" href="${u}" ${ext(u)}>${label}${icon(k)}</a>`
const row=(u,label,sub)=>`<a class="row" href="${u}" ${ext(u)}><span>${label}<small>${sub}</small></span>${icon('out')}</a>`
const socials=()=>row(fb,'Facebook','The High School AIQS Project')+row(ig,'Instagram','@aiqsproject')+row(group,'AIQS Community','Nhóm hỗ trợ học tập')
const clickSymbol = `<svg class="click-symbol" aria-hidden="true" viewBox="0 0 126 126">
  <g class="rays" stroke-linecap="round" stroke-width="5"><path d="M34 8l4 15 M10 29l15 7 M9 61l17-5 M55 23l10-13 M70 39l17-4"/></g>
  <path class="pointer" fill="white" stroke-width="3.5" stroke-linejoin="round" d="M42 39 111 66 83 75 103 102 87 114 67 86 49 108Z"/>
</svg>`
const home=()=>`<section class="hero"><div class="wrap heroGrid">
<div class="copy"><div class="hello"><img src="mark.svg" alt=""> Xin chào! Chúng mình là</div>
<h1>The High School<br><mark>AIQS Project</mark></h1>
<p>Cộng đồng học tập dành cho học sinh THPT và sinh viên yêu thích trí tuệ nhân tạo, kinh tế và tài chính. Cùng đặt câu hỏi, tranh luận và bắt tay làm dự án thực tế.</p>
<div class="actions">${btn('#about','Tìm hiểu thêm','down')}${btn('#library','Kho học liệu','book','paper')}</div></div>
<div class="art"><img src="aiqs-wolf.svg" fetchpriority="high" alt="Biểu tượng đầu sói AIQS"></div>
</div></section>
<div class="tape" aria-hidden="true"><div>${Array(4).fill(['AP Microeconomics','VOAI','High School Phải “Cool”','AIQS Community','Think Outside the Prompts!'].map(x=>'<span>'+x+'</span>').join('')).join('')}</div></div>
<section class="wrap block"><h2>Khám phá AIQS <em>✳</em></h2><div class="features">${[['library','Kho học liệu','book'],['theory','Interactive Theory','plot'],['cool','Tham gia lớp học','class'],['news','Hoạt động đang diễn ra','news']].map(([href,name,pic],i)=>`<a href="#${href}"><small>[ 0${i+1} ]</small>${icon('out')}<div class="pic ${pic}">${pic==="plot"?clickSymbol:""}</div>${name}</a>`).join('')}</div></section>
<section class="dark"><div class="wrap block"><h2>High School Phải “Cool”</h2><a class="btn lime" href="#cool">Xem chương trình ↗</a><div class="stats"><div><strong>02</strong>nhánh học tập</div><div><strong>16</strong>buổi mỗi nhánh</div><div><strong>100%</strong>miễn học phí</div></div></div></section>${registration()}
<section class="wrap block split"><h2>Nền tảng<br>hoạt động <em>✳</em></h2><div>${socials()}</div></section>
<section id="about"><div class="wrap block split">
  <div><h2>AIQS Project là gì?</h2><a class="btn paper impact-link" href="#dau-an">Dấu ấn hoạt động ${icon('down')}</a></div>
  <div class="story">
    <p>The High School AIQS Project là cộng đồng học sinh và sinh viên cùng tìm hiểu trí tuệ nhân tạo, kinh tế và tài chính qua các buổi thảo luận và dự án nghiên cứu.</p>
    <h3>Câu chuyện hoạt động</h3>
    <p>Còn học cấp ba thì có thể nghiên cứu AI đến đâu? Đó là một trong những câu hỏi khiến chúng mình lập AIQS vào tháng 6/2026. Chúng mình muốn tìm hiểu cách dùng AI trong tài chính và cách tự kiểm chứng lời giải do AI đưa ra.</p>
    <p>Chúng mình mang những câu hỏi ấy đến các buổi seminar để cùng trao đổi. Từ đó, các nhóm thử sức với những đề tài ứng dụng AI trong tài chính, đầu tư và y khoa.</p>
    <h3>Tầm nhìn</h3>
    <p>AIQS hướng tới một cộng đồng học AI dành cho học sinh THPT, nơi mỗi thế hệ chia sẻ kinh nghiệm với các bạn đến sau. Chúng mình rèn tư duy qua việc trình bày và phản biện, rồi mang kiến thức từ seminar vào dự án thực tế.</p>
  </div>
</div></section>
<section class="wrap block compass" aria-labelledby="compass-title">
  <h2 id="compass-title">Kim chỉ nam <em aria-hidden="true">✳</em></h2>
  <ol>
    <li>Làm sao để học sâu và bắt đầu nghiên cứu AI ngay từ cấp ba?</li>
    <li>Chúng mình có thể ứng dụng AI trong tài chính để tạo thu nhập và khởi nghiệp như thế nào?</li>
    <li>Khi dùng AI, làm sao để vẫn suy nghĩ độc lập và biết phản biện?</li>
    <li>Làm thế nào để điều kiện kinh tế gia đình không giới hạn cơ hội học tập của mỗi bạn?</li>
  </ol>
</section>
<section class="missions" aria-labelledby="missions-title">
  <div class="wrap block">
    <h2 id="missions-title">Ba sứ mệnh</h2>
    <h3><span>01</span> Cùng tìm ra con đường</h3>
    <div class="imo-line">
      <div>
        <h4>IMO 2024</h4>
        <p>Thử tưởng tượng bạn vừa thi xong lớp 9. Mùa hè năm ấy, tại kỳ Olympic Toán quốc tế (IMO), hai hệ thống AI của Google DeepMind cùng giải được <strong>4 trong 6 bài</strong>, đạt mức điểm huy chương Bạc.</p>
      </div>
      <span aria-hidden="true">→</span>
      <div>
        <h4>IMO 2025</h4>
        <p>Một năm sau, bạn vừa học xong lớp 10. Một phiên bản Gemini Deep Think đã đọc đề trực tiếp, viết lời giải trọn vẹn cho <strong>5 trong 6 bài</strong> và <a href="https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/" target="_blank" rel="noopener noreferrer">đạt mức điểm huy chương Vàng</a> trong thời gian quy định.</p>
      </div>
    </div>
    <div class="mission-question">
      <p>Bạn vẫn còn hai năm nữa mới tốt nghiệp.</p>
      <strong>Đến lúc ấy, AI sẽ làm được những gì? Và ngay từ tối nay, khi ngồi vào bàn học, bạn sẽ chọn học gì, học như thế nào?</strong>
    </div>
    <div class="mission-pair">
      <p>Thật lòng mà nói, chúng mình cũng <mark>đang loay hoay</mark> với những câu hỏi ấy. Bạn đã bao giờ đọc lời giải của AI, thấy bước nào cũng hợp lý, nhưng đến khi bạn cùng bàn hỏi “Sao ở đây lại được phép làm thế?” thì bỗng khựng lại chưa?</p>
      <p>Đó là lý do chúng mình muốn rủ bạn cùng tìm câu trả lời ở AIQS. Bạn có thể mang chính bước giải còn vướng ấy đến một buổi seminar. Biết đâu người ngồi cạnh sẽ tìm ra một phản ví dụ, còn bạn lại nghĩ ra cách kiểm tra mà cả nhóm chưa từng thử.</p>
    </div>
    <div class="mission-pair mission-rest">
      <div><h3><span>02</span> Thu hẹp khoảng cách tiếp cận AI</h3>
        <p>Hai bạn cùng muốn học AI từ năm lớp 10. Một bạn có anh chị trong câu lạc bộ ở trường hướng dẫn. Bạn còn lại tự mày mò giữa hàng chục khóa học trên mạng. Nếu khóa học phù hợp nhất vượt quá khả năng chi trả của gia đình, bạn ấy sẽ bắt đầu từ đâu?</p>
        <p>Đó là lý do chúng mình mở lớp miễn phí qua <a href="#cool">High School Phải “Cool”</a>. Nếu chưa theo kịp một buổi học, bạn có thể mở lại <a href="#library">học liệu</a>, thử thay đổi từng tham số trong <a href="#theory">mô phỏng</a> rồi mang phần còn vướng đến hỏi cộng đồng AIQS.</p></div>
      <div><h3><span>03</span> Trau dồi tư duy</h3>
        <p>Giả sử nhóm bạn vừa làm xong một mô hình ước lượng giá nhà. Kết quả khá sát với giá thực tế, nhưng một thành viên chợt hỏi “Nếu phần lớn dữ liệu đều là nhà ở thành phố lớn, mô hình này có đoán đúng giá một căn nhà ở quê mình không?”</p>
        <p>Để trả lời, cả nhóm có thể tách dữ liệu theo khu vực, so sánh sai số rồi tìm xem mô hình thường đoán sai ở đâu. Ở AIQS, chúng mình rèn tư duy qua những lần như thế. Một người dám đặt câu hỏi, những người khác cùng tìm bằng chứng và sẵn sàng sửa kết luận ban đầu.</p></div>
    </div>
  </div>
</section>
<section class="dark academics"><div class="wrap block">
  <h2>Hoạt động học thuật <em aria-hidden="true">✳</em></h2>
  <div class="academic-pair">
    <div><h3>01 · Seminar</h3><p>Mỗi nhóm trình bày một chủ đề để các thành viên cùng thảo luận và phản biện. Chẳng hạn, cây quyết định phân loại hồ sơ vay vốn ra sao? Chính sách tiền tệ tác động thế nào đến thị trường cổ phiếu?</p></div>
    <div><h3>02 · Thực hiện các project thực tế</h3><p>Các nhóm chọn một bài toán, xử lý dữ liệu, thử mô hình rồi viết báo cáo. Có nhóm ước lượng giá nhà từ vị trí và đặc điểm căn nhà, có nhóm nghiên cứu cách nhận diện bệnh tim bằng học máy.</p></div>
  </div>
</div></section>
<section id="dau-an" class="wrap block impact" aria-labelledby="impact-title">
  <h2 id="impact-title">Dấu ấn hoạt động <em aria-hidden="true">✳</em></h2>
  <dl class="impact-stats">
    <div><dt>Học sinh và sinh viên trong cộng đồng</dt><dd>40+</dd></div>
    <div><dt>Buổi seminar đã tổ chức</dt><dd>6+</dd></div>
    <div><dt>Đề tài ứng dụng AI</dt><dd>4</dd></div>
  </dl>
  <div class="album-controls">
    <h3 id="album-title">Góc ảnh AIQS</h3>
    <button aria-label="Ảnh trước">←</button><button aria-label="Ảnh tiếp theo">→</button>
  </div>
  <div class="highlight-rail" role="region" aria-labelledby="album-title">
    ${highlights.map(([file,kind,title],i)=>`<button class="highlight-card" aria-label="Phóng to ảnh · ${title}">
      <img src="impact-${file}.png" alt="" loading="lazy">
      <span><small>0${i+1} / ${kind}</small>${icon('out')}</span>${title}
    </button>`).join('')}
  </div>
  <div class="impact-note">
    <h3>Nghiên cứu và giải thưởng</h3>
    <p>Các thành viên AIQS đã trình bày <strong>1 bài báo</strong> tại Hội nghị quốc tế SoICT và giành <strong>2 giải Nhất</strong> tại hội thi sáng tạo toàn quốc trong lĩnh vực AI.</p>
  </div>
  <div class="impact-note">
    <h3>AIQS trên truyền thông</h3>
    <p>Tính đến tháng 12/2026, trang Facebook của AIQS có <strong>gần 1.200 người theo dõi</strong>. Trong 30 ngày từ 19/11 đến 18/12/2026, trang ghi nhận <strong>52.170 lượt xem</strong>, tăng 55% so với kỳ trước. Báo <i>Mực Tím</i> cũng đã trực tiếp phỏng vấn chúng mình.</p>
  </div>
</section>`
const intro=(title,desc,links)=>`<section class="intro"><div class="wrap"><h1>${title}</h1><p>${desc}</p><div class="actions">${links}</div></div></section>`
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function library(){
  return intro('Kho học liệu','Tài liệu theo từng buổi của AP Microeconomics và VOAI.',btn(group,'Nhóm hỗ trợ')) +
    Object.entries(tracks).map(([track,label])=>{
      const entries=published('library',track)
      const cards=entries.map(x=>`<button class="lesson" data-id="${lessons.indexOf(x)}">
        <img class="cover" loading="lazy" alt="" src="${escapeHtml(x.cover)}">
        <small>${sessionNumber(x.session)}</small><span>${escapeHtml(x.title)}${icon('out')}</span></button>`).join('')
      return `<section class="wrap shelf" id="${track}"><div class="tools"><h2>${label}</h2>
        ${entries.length>1?`<button aria-label="Trước">${icon('left')}</button><button aria-label="Sau">${icon('right')}</button>`:''}</div>
        ${cards?`<div class="rail">${cards}</div>`:'<p class="empty">Chưa có tài liệu cho nhánh này.</p>'}</section>`
    }).join('')
}
const coolEnd=Date.parse('2027-01-01T00:00:00+07:00')
const registration=()=>`<section class="registration" aria-label="Đăng ký High School Phải Cool"><div class="wrap reg-grid">
<div><strong class="reg-heading">Thời gian đăng ký còn lại</strong><span>Đến hết 31/12/2026 · Giờ Việt Nam</span></div>
<div class="reg-time" role="timer">${['Ngày','Giờ','Phút','Giây'].map(unit=>`<div><b>00</b>${unit}</div>`).join('')}</div>
</div></section>`
let clockTimer
function mountRegistration(){
 clearInterval(clockTimer)
 const box=$('.registration')
 if(!box)return
 const digits=box.querySelectorAll('.reg-time b')
 const tick=()=>{
   const seconds=Math.max(0,Math.ceil((coolEnd-Date.now())/1000))
   ;[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].forEach((v,i)=>{
     const str=String(v).padStart(2,'0')
     if(digits[i].textContent!==str) digits[i].textContent=str
   })
   if(!seconds){
     clearInterval(clockTimer)
     box.querySelector('.reg-heading').textContent='Đã hết hạn đăng ký'
     document.querySelectorAll('main a').forEach(a=>{if(a.href===signup)a.remove()})
   }
 }
 clockTimer=setInterval(tick,1000)
 tick()
}
const programInfo=()=>`
<section class="wrap block handbook">
 <h2>2 “Chất” của chương trình</h2>
 <div class="qualities">
  <article><h3><mark>01</mark> Đội ngũ chuyên môn</h3><p>Khi bạn mắc ở một bước giải, giảng viên và trợ giảng sẽ cùng bạn tìm xem vì sao. Đội ngũ có kinh nghiệm thi Olympic, nghiên cứu AI và ứng dụng kinh tế học. Chương trình còn có sự tham gia của TS. Đình Quang Vinh, người có nhiều năm nghiên cứu và giảng dạy về AI.</p></article>
  <article><h3><mark>02</mark> Môi trường học tập</h3><p>Bạn có thể hỏi cả những điều nằm ngoài đề thi. Học xong một mô hình, mình dùng nó ở đâu? Muốn đi sâu hơn thì bắt đầu từ đâu? Trong 16 buổi, chúng mình cùng giải bài, chia sẻ kinh nghiệm và giúp bạn chọn hướng học tiếp theo.</p></article>
 </div>
 <h2>Cố vấn chuyên môn</h2>
 <div class="advisors">
  ${[
   ['advisor-khiem.png','VOAI','Nguyễn Đăng Khiêm','Sinh viên ngành Khoa học dữ liệu và Trí tuệ nhân tạo tại NTU, Singapore. Huy chương Đồng IOAI 2024 và giải Nhất VOAI toàn quốc.'],
   ['advisor-phuc.png','VOAI','Nguyễn Hồng Phúc','Nhận học bổng Tài năng tinh hoa ngành Khoa học máy tính tại PTIT. Huy chương Bạc Đại số và Đồng Giải tích tại Olympic Toán sinh viên toàn quốc 2026, bảng A.'],
   ['advisor-hao.jpg','AP Microeconomics','Vũ Đỗ Anh Hào','Tốt nghiệp xuất sắc Trường Đại học Kinh tế, ĐHQG Hà Nội, thuộc nhóm 4% sinh viên có kết quả cao nhất khóa. Từng nghiên cứu chiến lược giao dịch định lượng tại Horizon Sigma.']
  ].map(([src,track,name,bio])=>`<article><img loading="lazy" src="${src}" alt=""><mark>${track}</mark><h3>${name}</h3><p>${bio}</p></article>`).join('')}
 </div>
 <div class="tools team-heading">
  <h2 id="team-heading">Giảng viên và trợ giảng</h2>
  <button aria-label="Xem người trước" aria-controls="team-rail">${icon('left')}</button>
  <button aria-label="Xem người tiếp theo" aria-controls="team-rail">${icon('right')}</button>
 </div>
 <div class="advisors team-rail" id="team-rail" role="region" aria-labelledby="team-heading" tabindex="0">
  ${[
   ['hy.jpg','AP','Dương Kiến Hy','Từng tham gia Dash For Impact và hoàn thành hai khóa AP Microeconomics, AP Macroeconomics trên Khan Academy.'],
   ['khoa.jpg','VOAI','Phan Xuân Khoa','Giải Nhất bảng THPT tại AI Challenge TP.HCM 2026. Đồng tác giả bài báo về truy xuất video đa phương thức tại SoICT 2026.'],
   ['khoi.jpg','AP','Lê Đắc Anh Khôi','Giải Khuyến khích VEO 2026. Á quân ACCA Futurist 2025 và đạt hạng nhất Việt Nam ở môn FIA của ACCA.'],
   ['huy.jpg','VOAI','Võ Tạ Hữu Huy','Tốt nghiệp loại giỏi Trường Đại học Công nghệ Thông tin, ĐHQG TP.HCM. Có bài báo được chấp nhận tại hội nghị AEICON.'],
   ['thao.png','VOAI','Phạm Phương Thảo','Xếp hạng 11/1.404 vòng sơ loại VAIO 2026. Trưởng nhóm VSLink, dự án nhận diện ngôn ngữ ký hiệu Việt Nam từ nhiều góc quay.'],
   ['leminh.jpg','VOAI','Lê Minh','Phó ban Trí tuệ nhân tạo AIQS. Nghiên cứu ứng dụng AI để hỗ trợ người dùng thực hiện hồi sức tim phổi theo thời gian thực.'],
   ['thanh.jpg','VOAI','Trần Kim Thành','Top 3 toàn quốc vòng sơ khảo VAIO. Tham dự vòng chung kết Olympic AI PTIT 2026.'],
   ['minh.jpg','VOAI','Nguyễn Đăng Minh','Top 64 toàn quốc vòng loại VAIO. Cùng nhóm phát triển ứng dụng nhận diện và điều tiết giao thông tại TĐNHackathon 2026.'],
   ['thinh.png','VOAI','Đoàn Phú Thịnh','Giải Nhất bảng B và được chọn tham dự vòng chung kết Cuộc thi Sáng tạo trẻ quốc gia về AI năm 2026.']
  ].map(([src,track,name,bio])=>`<article><img loading="lazy" src="team-${src}" alt=""><mark>${track==='AP'?'Giảng viên':'Trợ giảng'} · ${tracks[track]}</mark><h3>${name}</h3><p>${bio}</p></article>`).join('')}
 </div>
 <div class="quiz-tour">
  <div><h2>AI Quiz của AI VIETNAM</h2>
   <p>Học viên nhánh VOAI có thể chọn một chủ đề trong lộ trình AI Quiz, làm câu hỏi lý thuyết và bài lập trình, rồi xem số câu đúng và tiến độ để biết phần nào cần ôn lại.</p>
  </div>
  <img src="ai-quiz.png" loading="lazy" alt="Lộ trình AI Quiz của AI VIETNAM với các bộ câu hỏi và thanh tiến độ">
 </div>
</section>`

const stories=()=>`<section class="wrap block handbook">
 <h1>Success Stories</h1>
 <p>Hành trình của học viên High School Phải “Cool”, từ những bài tập đầu tiên đến kết quả các bạn tự hào nhất.</p>
 ${studentStories.length?studentStories.map(s=>`<article class="student-story">
   ${s.image?`<img loading="lazy" src="${escapeHtml(s.image)}" alt="${escapeHtml(s.alt)}">`:''}
   <div><mark>${tracks[s.branch]}</mark><h3>${escapeHtml(s.title)}</h3><strong>${escapeHtml(s.student)} · ${escapeHtml(s.result)}</strong><p>${escapeHtml(s.storyText)}</p></div>
 </article>`).join(''):`<div class="story-empty"><p>${syncNotice||'Chưa có câu chuyện nào được đăng. Bạn đã tham gia chương trình và muốn kể về hành trình của mình? Hãy nhắn cho AIQS nhé.'}</p>${btn(fb,'Nhắn cho AIQS')}</div>`}
</section>`
const cool=()=>intro('High School Phải “Cool”','Cùng AIQS ôn thi VOAI hoặc AP Microeconomics miễn phí ngay từ THPT. Mỗi nhánh gồm 16 buổi học trực tuyến, 2 buổi mỗi tuần, mỗi buổi từ 2 đến 2,5 giờ.',btn(signup,'Đăng ký học')+btn(plan,'Lộ trình học','out','paper'))+registration()+programInfo()+`<section class="wrap block"><h2>Chọn nhánh của bạn</h2>${row('#AP','AP Microeconomics','Từ chi phí cơ hội đến cách thị trường vận hành')}${row('#VOAI','VOAI','Ôn luyện Olympic Trí tuệ nhân tạo qua dữ liệu và mô hình')}</section>`
const contact=()=>intro('Liên hệ','Bạn cần hỗ trợ học tập hay muốn hợp tác với AIQS? Gửi email cho chúng mình hoặc tham gia nhóm cộng đồng.',btn('mailto:aiqsproject@gmail.com','aiqsproject@gmail.com'))+`<section class="wrap block">${socials()}</section>`
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
function transitionPage(previous){
 if(reduceMotion.matches)return
 const active=$('.tracks [aria-current]')
 if(previous&&active){
   const buttons=[...document.querySelectorAll('.tracks a')]
   const from=buttons.find(a=>a.hash===previous)
   if(from&&from!==active){
     active.style.setProperty('--from-x',from.offsetLeft-active.offsetLeft+'px')
     active.style.setProperty('--from-w',from.offsetWidth/active.offsetWidth)
     active.classList.add('sliding')
   }
   $('.theory').classList.add('switching')
 }else if(!['#about','#dau-an'].includes(location.hash)){
   $('main').animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'none'}],
     {duration:240,easing:'cubic-bezier(.2,.75,.25,1)'})
 }
}
const highlights=[
  ['seminar','Seminar','Sáu buổi trình bày và thảo luận của AIQS năm 2026'],
  ['challenge','Giải thưởng','Đội của Phan Xuân Khoa giành giải Nhất HCMC AI Challenge 2026'],
  ['housing','Dự án','Ước lượng giá nhà ở Việt Nam từ vị trí và đặc điểm căn nhà'],
  ['heart','Dự án','Nghiên cứu nhận diện bệnh tim bằng các mô hình học máy dạng cây'],
  ['stock','Dự án','Dự báo tỷ suất lợi nhuận cổ phiếu FPT bằng chuỗi thời gian và biến vĩ mô'],
  ['portfolio','Dự án','Các bước phân tích và tối ưu hóa danh mục đầu tư']
]
function mountHighlights(){
 const rail=$('.highlight-rail')
 if(!rail)return
 const [prev,next]=document.querySelectorAll('.album-controls button')
 const state=()=>{
   prev.disabled=rail.scrollLeft<=5
   next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2
 }
 function move(direction){
   rail.scrollBy({left:direction*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:reduceMotion.matches?'instant':'smooth'})
 }
 prev.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 rail.onscroll=state
 rail.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault()
     move(e.key==='ArrowLeft'?-1:1)
   }
 }
 state()
 rail.querySelectorAll('button').forEach(button=>button.onclick=()=>{
   const modal=$('dialog')
   const photo=button.querySelector('img').cloneNode()
   photo.loading='eager'
   photo.alt=button.innerText
   $('dialog article').replaceChildren(photo)
   modal.classList.add('full-photo')
   modal.addEventListener('close',()=>modal.classList.remove('full-photo'),{once:true})
   modal.showModal()
 })
}
function render(){
 const previous=$('.tracks [aria-current]')?.hash
 if(document.querySelector("dialog").open) document.querySelector("dialog").close()
 const hash=location.hash.slice(1),page=['AP','VOAI'].includes(hash)?'library':hash.split('/')[0]
 const pages={practice,theory,library,home,news:renderNewsFeed,cool,stories,contact}
 $('main').innerHTML=(Object.hasOwn(pages,page)?pages[page]:home)()
 mountRegistration()
 mountHighlights()
 if(page==='practice') mountPractice()
 if(page==='theory') loadVisual()
 if(page==='news') mountNews()
 transitionPage(previous)
 const program=['cool','library','theory','stories'].includes(page)
 const topPage=program?'cool':Object.hasOwn(pages,page)?page:'home'
 document.querySelectorAll('.nav-menu > a').forEach(a=>a.classList.toggle('active',a.hash==='#'+topPage))
 $('.program-tabs').hidden=!program
 const activeChild=program?'#'+page:page==='practice'?(hash.split('/')[1]==='VEO'?'#practice/VEO':hash.split('/')[1]==='VOAI'?'#practice/VOAI':'#practice/AP'):page==='news'?$('.news-tabs a[aria-current]')?.hash:location.hash
 document.querySelectorAll('.program-tabs a, .nav-panel a').forEach(a=>{
   if(a.hash&&a.hash===activeChild)a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 })
 document.querySelectorAll('.tools button').forEach((b,i)=>b.onclick=()=>{const rail=b.parentNode.nextElementSibling;if(!rail.firstElementChild)return;rail.scrollBy({left:(rail.firstElementChild.offsetWidth+20)*(i%2?1:-1),behavior:reduceMotion.matches?'instant':'smooth'})})
 const team=$('#team-rail')
 if(team){
   const [prev,next]=document.querySelectorAll('.team-heading button')
   const update=()=>{
     prev.disabled=team.scrollLeft<=1
     next.disabled=team.scrollLeft+team.clientWidth>=team.scrollWidth-1
   }
   team.addEventListener('scroll',update,{passive:true})
   new ResizeObserver(update).observe(team)
   update()
 }
 document.querySelectorAll('.lesson').forEach(b=>b.onclick=()=>{
 const x=lessons[b.dataset.id]
 $('dialog article').innerHTML=`<small>${x.track} · ${sessionNumber(x.session)}</small><h2>${escapeHtml(x.title)}</h2>`
 for(const item of x.links){
   if(!/^(https:\/\/|uploads\/[a-f0-9]{64}\.pdf$)/.test(item.url)) continue
   const a=document.createElement('a')
   a.className='row'
   a.href=item.url
   a.target='_blank'
   a.rel='noopener noreferrer'
   a.textContent=item.label
   a.insertAdjacentHTML('beforeend',icon('out'))
   $('dialog article').append(a)
 }
 $('dialog').showModal()})
 if(['about','dau-an','missions-title','compass-title','album-title','AP','VOAI'].includes(hash))document.getElementById(hash).scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'})
 else scrollTo(0,0)
}
const menus={
 home:[['#about','AIQS Project là gì?'],['#compass-title','Kim chỉ nam'],['#missions-title','Ba sứ mệnh'],['#dau-an','Dấu ấn hoạt động'],['#album-title','Góc ảnh AIQS']],
 cool:Array.from(document.querySelectorAll('.program-tabs a'),a=>[a.hash,a.textContent]),
 practice:Object.entries({...tracks,VEO:'Sưu tầm đề thi'}).map(([key,label])=>['#practice/'+key,label]),
 news:[['#news','Bảng tin'],['#news/share','Góc chia sẻ'],['#news/saved','Đã lưu'],[portalURL+'/noi-bo','Tin nội bộ']]
}
let currentMenu=null
function closeMenu(){
 if(!currentMenu)return
 currentMenu.querySelector('.nav-links').hidden=true
 currentMenu.querySelector('button').setAttribute('aria-expanded','false')
 currentMenu=null
}
for(const link of document.querySelectorAll('#nav > a')){
 const key=link.hash.slice(1)
 const menu=document.createElement('div')
 menu.className='nav-menu'
 link.replaceWith(menu)
 menu.append(link)
 menu.insertAdjacentHTML('beforeend',`<button class="nav-toggle" aria-label="Các mục của ${escapeHtml(link.textContent)}" aria-expanded="false" aria-controls="${key}-links"></button>
 <div class="nav-links" id="${key}-links" hidden><div class="nav-panel">${menus[key].map(([url,label])=>`<a href="${url}">${escapeHtml(label)}</a>`).join('')}</div></div>`)
 const toggle=menu.querySelector('button'),links=menu.querySelector('.nav-links')
 function openMenu(){
   if(currentMenu===menu)return
   closeMenu()
   currentMenu=menu
   links.hidden=false
   toggle.setAttribute('aria-expanded','true')
 }
 menu.onpointerenter=e=>{if(e.pointerType==='mouse')openMenu()}
 menu.onpointerleave=e=>{if(e.pointerType==='mouse'&&currentMenu===menu&&!links.contains(document.activeElement))closeMenu()}
 toggle.onclick=()=>links.hidden?openMenu():closeMenu()
 menu.onfocusout=e=>{if(currentMenu===menu&&!menu.contains(e.relatedTarget))closeMenu()}
 menu.onkeydown=e=>{
   if(e.key==='Escape'&&!links.hidden){
     e.stopPropagation()
     closeMenu()
     toggle.focus()
   }
   if(e.key==='ArrowDown'&&e.target===toggle){
     e.preventDefault()
     openMenu()
     links.querySelector('a').focus()
   }
 }
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#nav'))closeMenu()})
$('.menu').onclick=()=>{
 closeMenu()
 const open=$('nav').classList.toggle('open')
 $('.menu').setAttribute('aria-expanded',open)
 $('.menu').textContent=open?'×':'☰'
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){
   $('.menu').click()
   $('.menu').focus()
 }
})
$('header').onclick=e=>{
 if(!e.target.closest('a'))return
 closeMenu()
 if($('nav').classList.contains('open'))$('.menu').click()
}
$('i').outerHTML=icon('out')
window.onhashchange=render
render()
