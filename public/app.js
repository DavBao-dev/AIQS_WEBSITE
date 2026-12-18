const $ = s => document.querySelector(s)
const fb='https://www.facebook.com/the.high.school.aiqs.project', group='https://www.facebook.com/groups/2253096655262174', ig='https://www.instagram.com/aiqsproject/', signup='https://forms.gle/2aZ8xq91dMDbBVwQ7', plan='https://tinyurl.com/2vv76utk'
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
<section class="dark"><div class="wrap block"><h2>High School Phải “Cool”</h2><div class="stats"><div><strong>02</strong>nhánh học tập</div><div><strong>16</strong>buổi mỗi nhánh</div><div><strong>100%</strong>miễn học phí</div></div></div></section>
<section class="wrap block split"><h2>Nền tảng<br>hoạt động <em>✳</em></h2><div>${socials()}</div></section>
<section id="about"><div class="wrap block split"><h2>AIQS Project là gì?</h2><div><p>The High School AIQS Project là cộng đồng nơi học sinh và sinh viên cùng học AI, kinh tế và tài chính qua seminar, thảo luận và dự án.</p><h3>Câu chuyện ra đời</h3><p>AIQS ra đời vào tháng 6/2026 từ mong muốn có một nhóm bạn cùng học. Khi gặp một bài toán khó, chúng mình có thể mang lời giải ra bàn, hỏi lại từng giả định và thử cách làm khác.</p><h3>Sứ mệnh phát triển</h3><p>Chúng mình muốn các bạn học sinh có thể tiếp cận học liệu miễn phí, tự kiểm chứng câu trả lời và dùng những gì đã học để giải quyết vấn đề quanh mình.</p></div></div></section>`
const intro=(title,desc,links)=>`<section class="intro"><div class="wrap"><h1>${title}</h1><p>${desc}</p><div class="actions">${links}</div></div></section>`
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const library=()=>intro('Kho học liệu','Chọn một chủ đề để đọc nhanh, làm bài tập và đối chiếu lời giải. Có câu hỏi khó? Mang vào nhóm cùng thảo luận nhé!',btn(group,'Nhóm hỗ trợ'))+
['AP','VOAI'].map((t,n)=>`<section class="wrap shelf" id="${t}"><div class="tools"><h2>${n?t:'AP Microeconomics'}</h2><button aria-label="Trước">${icon('left')}</button><button aria-label="Sau">${icon('right')}</button></div>
<div class="rail">${lessons.map((item,i)=>({...item,i})).filter(x=>x.track===t).map((x,j)=>`<button class="lesson" data-id="${x.i}"><span class="cover"><small>${t} / ${String(j+1).padStart(2,'0')}</small><b>${(n?['{ }','ŷ','%','⌘']:['$','⇅','%','∆'])[j%4]}</b></span><span>${escapeHtml(x.title)}${icon('out')}</span></button>`).join('')||'Chưa có bài học.'}</div></section>`).join('')
const cool=()=>intro('High School Phải “Cool”','Think Outside the Prompt · Chương trình ôn thi miễn phí dành cho bạn yêu thích kinh tế vi mô hoặc trí tuệ nhân tạo. Mỗi nhánh gồm 16 buổi, từ 2 đến 2,5 giờ mỗi buổi.',btn(signup,'Đăng ký học')+btn(plan,'Lộ trình học','out','paper'))+`<section class="wrap block"><h2>Chọn nhánh của bạn</h2>${row('#AP','AP Microeconomics','Từ chi phí cơ hội đến cách thị trường vận hành')}${row('#VOAI','VOAI','Ôn luyện Olympic Trí tuệ nhân tạo qua dữ liệu và mô hình')}</section>`
const news=()=>intro('News & Feeds','Theo dõi thông báo lớp học, buổi thảo luận và học liệu mới từ AIQS.',btn(fb,'Xem Facebook'))+`<section class="wrap block"><h2>Hoạt động & tin tức</h2>${row('#cool','High School Phải “Cool” mở đơn','Đợt đăng ký từ 11/12 đến 31/12/2026')}${row(group,'Cùng ôn thi trong AIQS Community','Đặt câu hỏi và trao đổi bài tập với cộng đồng')}${row('#library','Bộ bài đọc AP Microeconomics và VOAI','Học liệu nhập môn kèm bài tập ngắn')}</section>`
const contact=()=>intro('Liên hệ','Bạn cần hỗ trợ học tập hay muốn hợp tác với AIQS? Gửi email cho chúng mình hoặc tham gia nhóm cộng đồng.',btn('mailto:aiqsproject@gmail.com','aiqsproject@gmail.com'))+`<section class="wrap block">${socials()}</section>`
function render(){
 const hash=location.hash.slice(1),page=['AP','VOAI'].includes(hash)?'library':hash.split('/')[0]
 const pages={theory,library,home,news,cool,contact}
 $('main').innerHTML=(Object.hasOwn(pages,page)?pages[page]:home)()
 if(page==='theory')mountTheory()
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(Object.hasOwn(pages,page)?page:'home')))
 document.querySelectorAll('.tools button').forEach((b,i)=>b.onclick=()=>{const rail=b.parentNode.nextElementSibling;if(!rail.firstElementChild)return;rail.scrollBy({left:(rail.firstElementChild.offsetWidth+20)*(i%2?1:-1),behavior:'smooth'})})
 document.querySelectorAll('.lesson').forEach(b=>b.onclick=()=>{
 const x=lessons[b.dataset.id];$('article').innerHTML=`<small>${x.track}</small><h2>${escapeHtml(x.title)}</h2><p>${escapeHtml(x.body)}</p>`+(/^https:\/\//.test(x.url)?btn(escapeHtml(x.url),'Mở tài liệu'):'');$('dialog').showModal()})
 if(['about','AP','VOAI'].includes(hash))document.getElementById(hash).scrollIntoView({behavior:'smooth'})
 else scrollTo(0,0)
}
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').onclick=e=>{if(e.target.closest('a')&&$('nav').classList.contains('open'))$('.menu').click()}
$('i').outerHTML=icon('out')
window.onhashchange=render
render()
