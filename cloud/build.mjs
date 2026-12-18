import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const cwd=fileURLToPath(new URL('../',import.meta.url))
for(const args of [['test.mjs'],['cloud/test.mjs'],['cloud/bundle.mjs','cloud/dist/worker.js'],['build.mjs','--worker'],['cloud/production-test.mjs']]){
  execFileSync(process.execPath,args,{cwd,stdio:'inherit'})
}
