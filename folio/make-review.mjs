// Editorial record. Build with npm run check:woodcut -- --index.
// The published reader and its history guide do not load reviewer comments.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root='review/reading/'
const read=file=>readFileSync(root+file,'utf8')
const languages=['zh','en','ja']
const types={print:'读',study:'改留',scene:'幕',sketch:'图'}
const trim=x=>(Array.isArray(x)?x:x.split('|')).map(t=>t.trim())
export function makeReview(api,update=false){
 const {tables,trail,annotations,sketches,studies}=api
 const decisions=JSON.parse(read('findings.json')), checked=JSON.parse(read('linked.json'))
 const changes=JSON.parse(read('changes.json')), notes=JSON.parse(read('editorial.json'))
 assert.deepEqual(Object.keys(notes),Object.keys(decisions),'missing translated review notes')
 assert.equal(changes.base,'60980b5925fea7b238cd1f78663756ce41d9a3b7')
 assert.deepEqual(Object.keys(changes.works),Object.keys(decisions))
 assert.deepEqual(Object.keys(decisions),tables.meta.map(x=>x.id))
 const data=tables.meta.map(({id,vol,order,titles,date})=>{
   const r=decisions[id], a=annotations[id], s=studies[id]||sketches[id]
   const type=studies[id]?.print?'print':studies[id]?'study':sketches[id]?'sketch':'scene'
   const [v,n]=a.scene.split('.'), scene=trail.find(x=>x.id===v), cue=scene.cues[+n]
   const title=s?trim(s.title):scene.name.map((t,k)=>t+' · '+cue.name[k])
   assert.deepEqual([r.type,r.route,r.focus,r.label],[type,a.scene,a.focus[0]+1,title[0]],id+' review out of sync')
   assert(types[type].includes(r.mode)&&r.edit.trim()&&r.problem.trim()&&r.refs.length)
   if(!s)assert.equal(cue.at[0],id)
   const reviews=languages.map(lang=>{
     const j=r.review[lang]
     assert(j.finding?.trim()&&j.fix?.trim()&&j.refs?.length,id+' '+lang)
     for(const p of j.refs)assert(tables.cn[id][p-1],id+' paragraph '+p)
     return j
   })
   for(const p of r.refs)assert(tables.cn[id][p-1],id+' paragraph '+p)
   const intro=trim(a.lead), why=trim(a.why), focus=trim(a.focus[1])
   const {en:english,ja:japanese}=notes[id]
   for(const lines of [english,japanese]){
     assert(lines?.length===2&&lines.every(t=>typeof t==='string'&&t.trim()),id+' blank editorial note')
   }
   assert(english.every(t=>!/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u.test(t)),id+' English note')
   assert(japanese.every(t=>/\p{Script=Hiragana}/u.test(t)),id+' Japanese note')
   const problem=[r.problem,english[0],japanese[0]], edit=[r.edit,english[1],japanese[1]]
   const count=Object.keys(checked).filter(k=>k.startsWith(id+':')).length
   assert(checked[id+':'+r.focus],id+' missing checked link')
   const href=s?'&study='+id+'#read/'+id+'/0':'#walk/'+v+'/'+n
   const {lead:previous,titles:retitled,en,ja}=changes.works[id]
   assert(previous.length===3&&previous.every((s,i)=>s.trim()&&s.trim()!==intro[i]),id+' compare each introduction')
   for(const n of [...en,...ja])assert(tables.cn[id][n-1],id+' changed paragraph '+n)
   return {id,vol,order,titles,date,title,href,why,intro,focus,count,reviews,
     previous,retitled,revised:[new Set([...en,...ja]).size,en.length,ja.length],
     mode:r.mode,edit,problem,refs:r.refs,paragraph:r.focus}
 })
 const counts=Object.fromEntries([...'读改留图幕'].map(k=>[k,data.filter(x=>x.mode===k).length]))
 assert.equal(data.length,159)
 assert.equal(data.reduce((n,w)=>n+w.count,0),Object.keys(checked).length)
 const content=JSON.stringify({data,counts}).replaceAll('<','\\u003c')
 const html=read('template.html').replace('<!--EVIDENCE-->',()=>content)
 assert(html.includes(content)&&!html.includes('<!--EVIDENCE-->'))
 if(update)writeFileSync(root+'index.html',html)
 else assert.equal(read('index.html')===html,true,'Update the review index with --index')
 console.log('First readings:',data.length+' works, '+3*data.length+' assessments, '+Object.keys(checked).length+' checked passages')
}
