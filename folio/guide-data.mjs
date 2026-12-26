// Load the trilingual content once for a static index or the editorial checks.
import {build} from 'esbuild'
import {createRequire} from 'node:module'
export async function guideData(additional=[]){
 const bundle=await build({
  stdin:{resolveDir:process.cwd(),loader:'ts',contents:[
   "export {trail,chapters,translate} from './folio/catalog'",
   "export {themes,topicOf} from './folio/themes'",
   "export {annotations} from './folio/annotations'",
   "export {sketches} from './folio/Sketches'",
   "export {studies,studyLimits} from './folio/studies'",
   "export {tables,trans} from './src/book'",
   ...additional
  ].join('\n')},
  bundle:true,write:false,platform:'node',format:'cjs',jsx:'automatic',loader:{'.css':'empty'},packages:'external'
 })
 const mod={exports:{}}
 new Function('module','exports','require','window','matchMedia',bundle.outputFiles[0].text)(mod,mod.exports,createRequire(import.meta.url),{},()=>({matches:true}))
 return mod.exports
}
