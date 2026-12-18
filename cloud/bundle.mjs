import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const portal=readFileSync(new URL('./portal.html',import.meta.url),'utf8')
await build({
  entryPoints:[fileURLToPath(new URL('./worker.mjs',import.meta.url))],
  bundle:true,platform:'browser',format:'esm',target:'es2022',
  define:{PORTAL:JSON.stringify(portal)},
  outfile:process.argv[2]||'dist/worker.js'
})
