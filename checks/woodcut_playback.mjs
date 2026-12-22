// In-memory unit tests for the real opening controller, independent of a layout engine.
// These tests exercise the JS event policy. They cannot measure real finger targets or mobile CSS.
import {build} from 'esbuild'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../',import.meta.url))
const output=await build({stdin:{resolveDir:root,contents:
 "export {project} from './folio/player';export {stops,phase,restAt} from './folio/catalog'"},
 bundle:true,platform:'node',format:'cjs',write:false,packages:'external',jsx:'automatic',loader:{'.css':'empty'}})
const setup=new Function('module','exports','require','window','document','matchMedia','performance','requestAnimationFrame','cancelAnimationFrame','ResizeObserver',output.outputFiles[0].text)
let events=0,positions=0
function rig(width,reduced){
 const nodes=new Map(),frames=new Map(),listeners=new Map()
 let current=0,stamp=0,sequence=0,resizer,playing=false
 const make=key=>{
   if(nodes.has(key))return nodes.get(key)
   const classes=new Set()
   const item={
    dataset:{},style:{setProperty(k,n){this[k]=n}},
    classList:{add:c=>classes.add(c),remove:c=>classes.delete(c)},
    closest:()=>null,querySelector:make,setPointerCapture(){},setAttribute(k,v){this[k]=v},
    addEventListener(type,fn,options){listeners.set(key+type,[fn,options.signal])},
    clientWidth:width,clientHeight:width>760?275:521,
    dispatch(type,init={}){
     const [fn,signal]=listeners.get(key+type)||[]
     if(!signal?.aborted){assert(fn,key+' '+type);events++;fn({pointerId:17,isPrimary:true,button:0,type,target:item,...init})}
    }
   }
   nodes.set(key,item)
   return item
 }
 const mod={exports:{}},doc=make('document'),media={matches:reduced}
 setup(mod,mod.exports,createRequire(import.meta.url),{},doc,()=>media,{now:()=>stamp},fn=>{
   frames.set(++sequence,fn)
   return sequence
 },id=>frames.delete(id),class{constructor(f){resizer=f}observe(){}disconnect(){resizer=null}})
 const tick=ms=>{
   const batch=[...frames.values()]
   frames.clear();stamp+=ms
   for(const f of batch)f(stamp)
 }
 const film=make('#film'),stage=make('#stage'),seek=make('#seek'),page=make('#page'),cover=make('#shutter')
 const {project,stops,phase,restAt}=mod.exports
 const open=start=>project(film,start,n=>{current=n},p=>{playing=p})
 const confirm=()=>{
   assert.equal(cover.style.visibility,'hidden','transition left the screen dark at '+current)
   assert.equal(page.inert,phase(current)!==3,'phase and active text disagree at '+current)
   assert.equal(playing,false)
   assert.equal(current,restAt(current))
   assert.equal(stage.dataset.phase,String(phase(current)))
 }
 for(const value of [.01,.38,.52,.54,.63,.69,.77,.85,.889,.99,1]){
   const ctrl=open(value)
   confirm()
   ctrl.dispose()
 }
 const ctrl=open(0)
 const pointer=(type,x,details={})=>stage.dispatch('pointer'+type,{clientX:x,...details})
 const tap=()=>{pointer('down',102);pointer('up',102);tick(1100)}
 tap()
 assert.equal(current,stops[1])
 assert.equal(playing,!reduced)
 ctrl.pause()
 if(reduced){
   tap();assert.equal(current,stops[2])
   tap();assert.equal(current,1)
 }
 ctrl.jump(0,true)
 pointer('down',20);pointer('move',98);pointer('up',98);tick(480)
 assert.equal(current,stops[1],'short right swipe')
 ctrl.pause()
 ctrl.jump(0,true)
 pointer('down',10);pointer('move',10+width*.54/.91)
 pointer('cancel',224)
 confirm()
 assert.equal(phase(current),2)
 for(let i=0;i<=1200;i++){
   seek.value=String(i)
   seek.dispatch('input')
   seek.dispatch(['pointerup','blur','keyup','lostpointercapture','pointercancel'][i%5])
   confirm()
   assert.equal(phase(current),phase(i/1200),'rest jumped beyond its scene')
   positions++
 }
 seek.value='650';seek.dispatch('input');doc.hidden=true;doc.dispatch('visibilitychange');confirm()
 seek.value='1040';seek.dispatch('input');ctrl.pause();confirm()
 assert.equal(current,1)
 film.clientWidth=stage.clientWidth=width>760?390:844
 resizer()
 assert(page.style.transform.startsWith(film.clientWidth>760?'translateX':'translateY'))
 ctrl.dispose()
 assert.equal(frames.size,0)
 assert.equal(resizer,null)
 seek.value='0';seek.dispatch('input')
 assert.equal(current,1,'disposed controller received input')
}
for(const w of [320,360,390,430,568,740,844,932]){
 rig(w,false)
 rig(w,true)
}
console.log('Opening controller:',positions,'slider releases,',events,'synthetic events at 8 widths, both motion modes')
