import portal from './dist/worker.js'

// This host only accepts signed Google identities. Never use identity headers
// sent by an HTTP client, including when the deployment is misconfigured.
export default {
  fetch(req, env) {
    if (!env.GOOGLE_CLIENT_ID || !env.DB || !env.FILES || !env.AIQS_OWNER) {
      return new Response('Portal not configured', {status:503})
    }
    const BUCKET = {
      put: (key, data) => env.FILES.put(key, data),
      async get(key) {
        const body = await env.FILES.get(key, 'stream')
        return body ? {body} : null
      }
    }
    return portal.fetch(req, {DB:env.DB, BUCKET, AIQS_OWNER:env.AIQS_OWNER, GOOGLE_CLIENT_ID:env.GOOGLE_CLIENT_ID})
  }
}
