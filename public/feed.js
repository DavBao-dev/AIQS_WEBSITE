const feedIcons = {
  compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5Z',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  bookmark:'M6 3h12v18l-6-4-6 4z',
  share:'M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2',
  posts:'M3 3h18v18H3zM7 7h4v4H7zM15 7h2m-2 4h2M7 16h10',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20Z',
  edit:'M4 16L16 4l4 4L8 20H4zM13 7l4 4',
  group:'M2 20v-2c0-6 13-6 13 0v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4c4 0 4 7 0 7m2 3q4 1 4 6',
  fb:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M11 21V9q0-4 5-3M8 12h8'
}
const feedIcon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${feedIcons[name]}"/></svg>`
const savedKey = 'aiqs.post-bookmarks'
function bookmarks(){
  try { return new Set(JSON.parse(localStorage.getItem(savedKey)||'[]')) }
  catch { return new Set() }
}
function postBody(post){
  return post.body.split(/(\[\[anh-[a-z0-9-]+\]\])/g).map(part=>{
    const photo=post.photos?.find(x=>x.marker===part)
    if(photo)return `<img class="inline-photo" src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy">`
    return part.trim()?'<p>'+escapeHtml(part.trim())+'</p>':''
  }).join('')
}
function opportunityMeta(post){
  const deadline=post.deadline
  const expired=deadline && deadline<new Date(Date.now()+7*3600000).toISOString().slice(0,10)
  return `<div class="op-meta"><b>${escapeHtml(post.category)}</b>
    <span>${escapeHtml(post.organizer)}</span><span>${escapeHtml(post.levels.join(', '))} · ${escapeHtml(post.regions.join(', '))}</span>
    ${deadline?`<time datetime="${escapeHtml(deadline)}">${expired?'Đã hết hạn':'Hạn đăng ký'} · ${escapeHtml(deadline.split('-').reverse().join('/'))}</time>`:''}</div>`
}
function opportunityGallery(posts,saved,empty){
  const filters=[['Bậc học','levels',['Cử nhân','Thạc sĩ']],['Khu vực','regions',['Việt Nam','Ngoài nước']]]
  return `<div class="op-intro"><h1>Góc <mark>chia sẻ</mark></h1>
    <p>Thông tin về học bổng, sự kiện, trại hè và các chương trình ngoài AIQS.</p><a class="btn lime" href="https://aiqs.io.vn/admin#share">Thêm tin chia sẻ ${icon('out')}</a></div>
    <div class="op-controls">${filters.map(([name,key,options])=>`<div class="op-filters" role="group" aria-label="${name}" data-key="${key}"><strong>${name}</strong>${['Tất cả',...options].map((label,i)=>`<button aria-pressed="${i===0}" data-filter="${i?label:''}">${label}</button>`).join('')}</div>`).join('')}</div>
    ${posts.length?`<p id="op-none" hidden>Chưa có bài phù hợp với bộ lọc này.</p><div class="op-gallery">${posts.map(post=>`<article class="post op-card" data-category="${escapeHtml(post.category)}" data-post="${escapeHtml(post.id)}">
      <a href="#news/${escapeHtml(post.id)}">
        <img loading="lazy" src="${escapeHtml(post.image)}" alt="${escapeHtml(post.alt)}">
        <h2>${escapeHtml(post.title)}</h2>${opportunityMeta(post)}
      </a>
      <div class="post-actions">
        <button class="save" aria-label="Lưu bài viết" aria-pressed="${saved.has(post.id)}">${feedIcon('bookmark')}</button>
        <button class="share">${feedIcon('share')} Chia sẻ</button>
      </div><div class="feedback" role="status"></div>
    </article>`).join('')}</div>`:`<div class="op-empty">${feedIcon('compass')}<p>${escapeHtml(empty||'Chưa có thông báo từ các đơn vị bên ngoài.')}</p></div>`}`
}
function postCard(post,saved){
  const e=escapeHtml
  const date=new Intl.DateTimeFormat('vi-VN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(post.date))
  const hasLink=post.link && /^(https:\/\/|#)/.test(post.link)
  return `<article class="post" data-post="${e(post.id)}">
    <div class="byline">
      <a href="${fb}" ${ext(fb)} class="avatar" aria-label="Facebook AIQS"><img src="aiqs-wolf.svg" alt=""></a>
      <div><strong>The High School AIQS Project</strong>
      <a href="#news/${e(post.id)}" class="published"><time datetime="${post.date}">${date}</time> · ${feedIcon('globe')}</a></div>
      <button class="save" aria-label="Lưu bài viết" aria-pressed="${saved}" title="${saved?'Bỏ lưu':'Lưu bài viết'}">${feedIcon('bookmark')}</button>
    </div>
    <div class="caption"><h2>${e(post.title)}</h2>${post.category?opportunityMeta(post):''}${postBody(post)}</div>
    ${post.image?`<img class="post-media" src="${e(post.image)}" loading="lazy" alt="${e(post.alt)}">`:''}
    <div class="post-actions">
      ${hasLink?`<a href="${e(post.link)}" ${ext(post.link)}>${e(post.label)} ${icon('out')}</a>`:''}
      <button class="share">${feedIcon('share')} Chia sẻ</button>
    </div>
    <div class="feedback" role="status"></div>
  </article>`
}
function renderNewsFeed(){
  const id=location.hash.split('/')[1]
  const onlySaved=id==='saved'
  const gallery=id==='share'
  const sharing=gallery||newsPosts.some(p=>p.id===id&&p.category)
  const saved=bookmarks()
  const posts=[...newsPosts].sort((a,b)=>b.date.localeCompare(a.date))
    .filter(p=>gallery?!!p.category:onlySaved?saved.has(p.id):id?id===p.id:!p.category)
  const empty=syncNotice || (onlySaved?'Bạn chưa lưu bài nào trên thiết bị này.':id?'Không tìm thấy bài viết.':'Chưa có bài đăng.')
  const tabs=`<div class="news-tabs" role="navigation" aria-label="News &amp; Feeds">
        <a href="#news" ${!onlySaved&&!sharing?'aria-current="page"':''}>${feedIcon('posts')}Bảng tin</a>
        <a href="#news/share" ${sharing?'aria-current="page"':''}>${feedIcon('compass')}Góc chia sẻ</a>
        <a href="#news/saved" ${onlySaved?'aria-current="page"':''}>${feedIcon('bookmark')}Đã lưu</a>
        <a href="${portalURL}/noi-bo">${feedIcon('lock')}Tin nội bộ</a>
      </div>`
  if(gallery)return `${tabs}<section class="feed-page wrap share-page">
    ${opportunityGallery(posts,saved,syncNotice)}
  </section>`
  return `${tabs}<section class="feed-page wrap">
    <aside class="feed-sidebar">
      <h1>News &amp; <mark>Feeds</mark></h1>
      <div class="feed-social">
        <a href="${portalURL}/admin">${feedIcon('edit')}Quản trị bài đăng ${icon('out')}</a>
        <a href="${fb}" ${ext(fb)}>${feedIcon('fb')}Facebook AIQS ${icon('out')}</a>
        <a href="${group}" ${ext(group)}>${feedIcon('group')}AIQS Community ${icon('out')}</a>
      </div>
    </aside>
    <div class="timeline">
      ${sharing?'<a class="back-feed" href="#news/share">← Góc chia sẻ</a>':id&&!onlySaved?'<a class="back-feed" href="#news">← Tất cả bài viết</a>':''}
      ${posts.map(p=>postCard(p,saved.has(p.id))).join('')||`<p class="empty">${empty}</p>`}
    </div>
  </section>`
}
const shareFilters={levels:'',regions:''}
function mountNews(){
  function filterCards(){
    let shown=0
    for(const card of document.querySelectorAll('.op-card')){
      const post=newsPosts.find(p=>p.id===card.dataset.post)
      card.hidden=!Object.entries(shareFilters).every(([key,value])=>!value||post[key].includes(value))
      if(!card.hidden)shown++
    }
    if($('#op-none'))$('#op-none').hidden=shown>0
  }
  for(const group of document.querySelectorAll('.op-filters')){
    const buttons=group.querySelectorAll('button')
    const update=()=>buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===shareFilters[group.dataset.key])))
    update()
    for(const button of buttons)button.onclick=()=>{
      shareFilters[group.dataset.key]=button.dataset.filter
      update()
      filterCards()
    }
  }
  filterCards()
  for(const card of document.querySelectorAll('.post')){
    const id=card.dataset.post
    const save=card.querySelector('.save')
    const feedback=card.querySelector('.feedback')
    let timer
    function notify(message){
      clearTimeout(timer)
      feedback.textContent=message
      timer=setTimeout(()=>feedback.textContent='',2600)
    }
    save.onclick=()=>{
      const saved=bookmarks()
      const next=!saved.has(id)
      if(next)saved.add(id)
      else saved.delete(id)
      try {localStorage.setItem(savedKey,JSON.stringify([...saved]))}
      catch {notify('Trình duyệt đang chặn lưu trên thiết bị.');return}
      save.setAttribute('aria-pressed',String(next))
      save.title=next?'Bỏ lưu':'Lưu bài viết'
      if(location.hash==='#news/saved'&&!next){
        card.remove()
        if(!$('.post'))$('.timeline').innerHTML='<p class="empty">Bạn chưa lưu bài nào trên thiết bị này.</p>'
      } else notify(next?'Đã lưu trên thiết bị này':'Đã bỏ lưu')
    }
    card.querySelector('.share').onclick=async()=>{
      const url=new URL('#news/'+id,location.href).href
      try {
        if(navigator.share)await navigator.share({title:card.querySelector('h2').textContent,url})
        else {await navigator.clipboard.writeText(url);notify('Đã sao chép liên kết')}
      } catch(error){
        if(error.name!=='AbortError')window.prompt('Sao chép liên kết bài viết',url)
      }
    }
    const p=card.querySelector('.caption p')
    if(p && !card.querySelector(".inline-photo") && p.textContent.length>300 && location.hash!=='#news/'+id){
      const full=p.textContent
      const short=full.slice(0,270).replace(/\s+\S*$/,'')+'…'
      const toggle=document.createElement('button')
      toggle.className='expand'
      function expand(open){
        p.textContent=open?full:short
        toggle.textContent=open?'Thu gọn':'Xem thêm'
        toggle.setAttribute('aria-expanded',String(open))
      }
      expand(false)
      toggle.onclick=()=>expand(toggle.getAttribute('aria-expanded')!=='true')
      p.after(toggle)
    }
  }
}
