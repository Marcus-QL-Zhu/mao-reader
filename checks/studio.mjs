import {build} from 'esbuild'
import fs from 'node:fs'
const code=await build({stdin:{contents:`
import {createWalk,walkPath} from './src/walk'
import {initial,play} from './src/life'
import {porch} from './src/hamlet'
const h=initial(0)
for(let p in porch) for(let q in porch) if(!walkPath(porch[p],porch[q]).length)console.error(p,q)
window.demo=createWalk(document.querySelector("canvas"),h,{labels:{},arrive:(e)=>console.log(e),closeBy:()=>{},failed:()=>{},view:()=>{},way:()=>{}})
window.adjust=(clock)=>window.demo.refresh({...h,clock},false)
`,resolveDir:process.cwd(),loader:'ts'},bundle:true,minify:true,write:false})
fs.writeFileSync('.cache/studio.html','<!doctype html><meta charset=utf-8><title>Set lighting</title><body style="margin:0"><main style="width:100vw;height:100vh"><canvas style="width:100%;height:100%"></canvas></main><script>'+code.outputFiles[0].text.replaceAll('</script','<\\/script')+'</script>')
