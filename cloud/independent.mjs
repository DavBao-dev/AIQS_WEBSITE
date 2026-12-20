import portal from './dist/worker.js'

// This host only accepts signed Google identities. Never use identity headers
// sent by an HTTP client, including when the deployment is misconfigured.
export default {
  async scheduled(event, env) {
    const [members,entries,tas] = await env.DB.batch([
      env.DB.prepare('SELECT * FROM members'),
      env.DB.prepare('SELECT * FROM entries'),env.DB.prepare('SELECT * FROM program_tas')
    ])
    const at = new Date(event.scheduledTime).toISOString()
    const data = JSON.stringify({version:2,at,tas:tas.results,members:members.results,entries:entries.results})
    await env.BACKUPS.put('db/'+at.slice(0,10)+'.json',data,{expirationTtl:30*86400})
  },
  fetch(req, env) {
    if (!env.GOOGLE_CLIENT_ID || !env.DB || !env.FILES || !env.AIQS_OWNER) {
      return new Response('Portal not configured', {status:503})
    }
    const BUCKET = {
      async put(key, data) {
        await env.FILES.put(key,data)
        await env.BACKUPS.put('files/'+key,data,{expirationTtl:30*86400})
      },
      async get(key) {
        const body = await env.FILES.get(key, 'stream')
        return body ? {body} : null
      }
    }
    return portal.fetch(req, {DB:env.DB, BUCKET, AIQS_OWNER:env.AIQS_OWNER, GOOGLE_CLIENT_ID:env.GOOGLE_CLIENT_ID})
  }
}
