const tracks = { AP: 'AP Microeconomics', VOAI: 'VOAI' }
const sessionNumber = n => 'Buổi ' + String(n).padStart(2, '0')
const published = (kind,track) => lessons.filter(x => x.kind === kind && x.track === track)
  .sort((a,b) => a.session - b.session)
const theoryLink = (track,n) => '#theory/' + track + (n ? '/' + n : '')

function theory(){
  const [,slug,number,lesson] = location.hash.split('/')
  const defaultTrack = published('visual','AP').length ? 'AP' : 'VOAI'
  const track = Object.hasOwn(tracks,slug) ? slug : defaultTrack
  const entries = published('visual',track)
  const current = number ? entries.find(x=>x.session===Number(number)) : entries[0]
  const simulations = current ? [current,...(current.additional||[])] : []
  const selected = simulations.find(x=>x.slug===lesson) || current
  const picker = simulations.length>1 ? simulations.map(x=>{
    const href=theoryLink(track,current.session)+(x.slug?'/'+x.slug:'')
    return `<a href="${href}" ${x===selected?'aria-current="page"':''}>${escapeHtml(x.title)}</a>`
  }).join('') : ''
  const tabs = Object.entries(tracks).map(([id,label]) =>
    `<a href="${theoryLink(id)}" ${id===track?'aria-current="true"':''}>${label}</a>`).join('')
  const choices = entries.map(x =>
    `<a href="${theoryLink(track,x.session)}" ${x===current?'aria-current="page"':''}>${sessionNumber(x.session)}</a>`).join('')
  return `<section class="wrap theory">
    <div class="theory-top"><h1>Interactive <mark>Theory</mark></h1><div class="tracks">${tabs}</div></div>
    ${choices?`<div class="sessions">${choices}</div>`:''}
    ${current?`<h2>${sessionNumber(current.session)} · ${picker?'Chọn bài học':escapeHtml(selected.title)}</h2>
      ${picker?`<div class="sessions simulations" role="navigation" aria-label="Bài học trong buổi">${picker}</div>`:''}
      <iframe sandbox="allow-scripts" referrerpolicy="no-referrer" title="${escapeHtml(selected.title)}" ${selected.file.endsWith(".txt")?"data-source":"src"}="${escapeHtml(selected.file)}"></iframe>`
      :`<p class="empty">${number?'Buổi này chưa có mô phỏng.':'Chưa có mô phỏng cho '+tracks[track]+'.'}</p>`}
  </section>`
}

async function loadVisual(){
  const frame=document.querySelector('.theory iframe[data-source]')
  if(!frame)return
  try{
    const response=await fetch(frame.dataset.source)
    if(!response.ok)throw Error('Missing file')
    const policy="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; base-uri 'none'; form-action 'none'"
    frame.srcdoc='<!doctype html><meta http-equiv="Content-Security-Policy" content="'+policy+'">'+await response.text()
  }catch{
    const message=document.createElement('p')
    message.textContent='Không tải được mô phỏng. Vui lòng tải lại trang.'
    frame.replaceWith(message)
  }
}
