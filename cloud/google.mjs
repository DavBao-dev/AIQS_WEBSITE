import {createRemoteJWKSet,jwtVerify} from 'jose'

const googleKeys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))
const name='__Host-aiqs-google'
const cookie=(jwt,ttl)=>name+'='+jwt+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+ttl

// The browser only carries Google's signed identity. Roles always come from D1.
async function verify(token,clientId){
 if(!clientId||typeof token!=='string'||!token||token.length>3800)return null
 try{
   const {payload:p}=await jwtVerify(token,googleKeys,{
     algorithms:['RS256'],issuer:['https://accounts.google.com','accounts.google.com'],
     audience:clientId,requiredClaims:['email','sub','iat','exp'],maxTokenAge:'1h'
   })
   if(p.aud!==clientId||(p.azp!==undefined&&p.azp!==clientId))return null
   if(typeof p.sub!=='string'||!p.sub||p.sub.length>255||p.email_verified!==true)return null
   if(typeof p.email!=='string'||!/^\S+@[^@\s]+$/.test(p.email))return null
   const email=p.email.toLowerCase()
   if(!email.endsWith('@gmail.com')&&!(typeof p.hd==='string'&&p.hd))return null
   return {email,uid:'google:'+p.sub,expires:p.exp}
 }catch{return null}
}
export function fromGoogle(req,clientId){
 const token=(req.headers.get('cookie')||'').split(';').map(v=>v.trim())
   .find(v=>v.startsWith(name+'='))?.slice(name.length+1)
 return verify(token,clientId)
}

export async function googleCookie(req,clientId,logout){
 if(logout)return cookie('',0)
 const token=await req.text()
 const identity=await verify(token,clientId)
 if(!identity)return null
 return cookie(token,Math.min(3600,identity.expires-Math.floor(Date.now()/1000)))
}
