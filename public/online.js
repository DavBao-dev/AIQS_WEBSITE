// Public data only. Authentication and all mutations stay on the portal routes.
const portalURL=location.origin==='https://aiqs.io.vn'?location.origin:'https://aiqs-portal.davidtuber710.workers.dev'
document.querySelector('footer a[href$="/admin"]').href=portalURL+'/admin'
const originalPosts=[...newsPosts]
const originalLessons=[...lessons]
const fileURL=path=>path?.startsWith('/files/')?portalURL+path:path
let studentStories=[]
let previousFeed=null
let syncNotice='Đang tải nội dung…'
let syncing=false
async function syncPublicContent(){
 if(syncing)return
 syncing=true
 try{
   const res=await fetch(portalURL+'/api/feed',{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(22000)})
   if(!res.ok)throw Error()
   const published=await res.json()
   if(!Array.isArray(published))throw Error()
   const revision=JSON.stringify(published)
   if(revision===previousFeed&&!syncNotice)return
   if(document.querySelector('dialog[open]')){
     document.querySelector('dialog').addEventListener('close',syncPublicContent,{once:true})
     return
   }
   syncNotice=''
   const articles=[],sessions=[],stories=[]
   for(const item of published){
     if(item.kind==='news'&&item.audience==='public')articles.push({...item,image:fileURL(item.image),photos:item.photos?.map(photo=>({...photo,src:fileURL(photo.src)}))})
     else if(item.kind==='story')stories.push({...item,image:fileURL(item.image)})
     else if(item.kind==='library')sessions.push({...item,cover:fileURL(item.cover),links:item.links.map(x=>({...x,url:fileURL(x.url)}))})
     else if(item.kind==='visual'){
       // An online edit replaces the default simulation only.
       const local=originalLessons.find(x=>x.kind==='visual'&&x.track===item.track&&x.session===item.session)
       sessions.push({...item,file:fileURL(item.file),additional:local?.additional})
     }
   }
   // Online edits take precedence for the same track and session.
   window.lessons=sessions.concat(originalLessons.filter(x=>!sessions.some(y=>x.kind===y.kind&&x.track===y.track&&x.session===y.session)))
   studentStories=stories
   window.newsPosts=articles.concat(originalPosts)
   const unchanged=!previousFeed&&!sessions.length&&!location.hash.startsWith('#news')&&!location.hash.startsWith('#stories')
   previousFeed=revision
   if(!unchanged&&/^#(news|stories|theory|library|AP|VOAI)(\/|$)/.test(location.hash)&&!document.querySelector('dialog[open]'))render()
 }catch{
   syncNotice='Không tải được nội dung. Hãy tải lại trang để thử lại.'
   if(location.hash.startsWith('#stories')||(location.hash.startsWith('#news')&&!newsPosts.length))render()
   console.warn('Chưa đồng bộ được nội dung trực tuyến. Đang dùng bản có sẵn.')
 }finally{syncing=false}
}
window.addEventListener('pageshow',syncPublicContent)
window.addEventListener('online',syncPublicContent)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncPublicContent()})
