// Verify the historical exercises against the same texts and decision codec as the reader.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createElement as h} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
const tests={
 bonds:[/三百万元.*一百万.*两百万/,/万安.*泰和.*赣州/],
 tenants:[/经常地依靠剥削.*一部或大部/,/中农一般不出卖劳动力/,/中农和贫农/],
 lineup:[/德日意侵略阵线/,/朝鲜和日本国内的工农/],
 debt:[/国内和平开始时.*已经废除过的债务/,/减租减息/],
 ox:[/变工队/,/三种形式的合作社/],
 assembly:[/两个步骤/,/民主同盟.*圆桌会议/,/一手包办/,/不能参加选举/],
 rail:[/铁路上运兵.*三项问题/,/恢复交通/,/东北、华北/],
 wage:[/物价.*公教人员/,/学生.*运动/],
 proof:[/⑸.*⑹/,/第五点.*第四点/,/二月西兵团转移/],
 aid:[/四十五亿余美元.*五十九亿一千四百余万美元/,/友谊.*大规模援助/]
}
const planData=JSON.parse(readFileSync('review/history/plans.json','utf8'))
function variants(spec){
 return Object.entries(spec.limits).reduce((prev,[key,max])=>
   prev.flatMap(o=>Array.from({length:max+1},(_,i)=>({...o,['study-'+key]:i}))),[{}])
}
export function studyChecks(api){
 const {tables,Study,ink,translate,normalMemory,validDecision,getRoute,studyLimits,studies,sketches,trail,annotations,
   allocate,riceAt,workdays,debtStatus,trainPosition,aidMarkers,rentFiles}=api
 const cn=tables.cn,rows=tables.meta
 const direct=new Set(trail.flatMap(v=>v.cues.map(c=>c.at[0])))
 const {themes,topicOf}=api
 assert.equal(new Set(themes.map(g=>g.id)).size,9)
 assert.deepEqual(themes.flatMap(g=>g.works).sort(),rows.map(a=>a.id).sort())
 for(const group of themes){
   assert(group.works.includes(group.start))
   if(group.opening)assert.equal(trail.find(s=>s.id===group.opening)?.cues[0].at[0],group.start,group.id)
   for(const id of group.works)assert.equal(topicOf[id],group.id)
   for(const text of [group.title,group.lead])assert(text.split('|').length===3&&text.split('|').every(s=>s.trim()))
 }
 const plans=Object.values(planData)
 assert.deepEqual(Object.keys(planData),rows.map(a=>a.id))
 assert.equal(new Set(plans.map(r=>r[1])).size,159)
 assert.equal(direct.size,16)
 assert.equal(trail.flatMap(v=>v.cues).filter(c=>c.at[0]==='v1-02').length,31)
 for(const id of direct){
  const [visit,cue]=annotations[id].scene.split('.')
  assert.equal(trail.find(s=>s.id===visit).cues[cue].at[0],id,'scene opens on a different work')
 }
 for(const row of plans){
  assert.equal(row.length,4)
  assert.match(row[0],/^[账时图席文证路声制景]$/)
  assert(row.every(s=>s.trim()&& !s.includes('\ufffd')))
 }
 const expanded=Object.entries(studies).filter(([,s])=>s.setup)
 assert.equal(Object.keys(studies).length,10+expanded.length)
 const all=new Set([...direct,...Object.keys(sketches),...Object.keys(studies)])
 assert.equal(all.size,32+expanded.length)
 assert.equal(new Set(Object.values(studies).map(x=>x.kind)).size,Object.keys(studies).length)
 assert.equal(expanded.length,127)
 assert.deepEqual([...all].sort(),rows.map(a=>a.id).sort())
 const split=s=>assert(s.split('|').length===3&&s.split('|').every(x=>x.trim()),s)
 for(const [name,max] of Object.entries(studyLimits)){
  for(const val of [-1,0.7,undefined,NaN,max+1])assert(!validDecision(name,val),name)
  assert(validDecision(name,max)&&validDecision(name,0),name)
 }
 assert.equal(Object.values(studies).flatMap(s=>Object.keys({...s.limits,...s.archived})).length,Object.keys(studyLimits).length)
 assert(!validDecision('study-constructor',0))
 const m=normalMemory({lang:'en',read:'v3-18',focus:.62,column:{language:'en',fraction:.71},
   spots:{'v3-18':{id:'v3-18',line:85,when:10}},decisions:{'study-wagon':1,'study-other':1}})
 assert.deepEqual(getRoute('read/v3-18/85',m).column,m.column)
 assert.equal(m.column?.fraction,.71)
 assert(!getRoute('read/v3-18/84',m).column)
 assert.deepEqual(m.decisions,{'study-wagon':1})
 for(let i=0;i<=6;i++)assert.deepEqual(allocate(i),{army:i*50,capital:300-i*50})
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const used=new Set([i,j].filter(n=>n))
   assert.deepEqual(workdays(i,j),{a:used.has(1),b:used.has(2),total:used.size})
 }
 for(let i=0;i<8;i++)assert.equal(rentFiles(i).complete,i===7)
 assert.deepEqual([0,1,2].map(i=>debtStatus(1,i)),['unverified','protected','undecided'])
 assert.deepEqual([0,1,2].map(i=>debtStatus(0,i)),['unknown','unknown','unknown'])
 assert.deepEqual([0,1,2,3,4].map(i=>riceAt(i).bags),[10,8,5,4,2])
 assert.deepEqual([0,1,2,3,4].map(i=>riceAt(i).balance),[0,0,0,0,2])
 assert.deepEqual(aidMarkers,[4500,5914])
 let end=0
 for(let i=-1;i<=101;i++){
   const {shift,turn}=trainPosition(i/100)
   assert(shift>=end&&shift<=241&&Math.abs(shift-13*turn*Math.PI/180)<.00001)
   end=shift
 }
 assert.equal(end,241)
 let combinations=0,anchors=0,cross=0
 const titles=[new Set(),new Set(),new Set()]
 const modes=new Set()
 for(const [id,s] of Object.entries(studies)){
   const kind=s.kind,article=rows.find(a=>a.id===id)
   split(s.title)
   split(s.prompt)
   s.title.split('|').forEach((title,l)=>{assert(!titles[l].has(title),title);titles[l].add(title)})
   if(s.setup){
     const {board,more,only}=s.setup
     modes.add(board.kind)
     assert.equal(kind,id)
     assert.equal(s.title.split('|')[0],planData[id][1],id+' title must agree with the register')
     assert(s.sources.length>0,id)
     assert.equal(new Set(s.sources.map(([i])=>i)).size,s.sources.length,id+' same source twice')
     const inspect=item=>{
       if(typeof item==='string'&&item.includes('|'))split(item)
       if(item&&typeof item==='object')Object.values(item).forEach(inspect)
     }
     inspect(board)
     const urls=new Set()
     for(const [name,href] of s.setup.references||[]){
       split(name)
       const url=new URL(href)
       assert.equal(url.protocol,'https:',id+' external source')
       assert(!urls.has(url.href),id+' duplicate source '+href)
       urls.add(url.href)
     }
     if(board.kind==='underlines'){
       for(const [n,label,exact] of board.lines){
         for(const [l,token] of exact.split('|').entries()){
           const whole=[cn[id][n][1],tables.en[id][n],tables.ja[id][n]][l]
           assert(whole.includes(token),id+' §'+(n+1)+' cannot mark '+token+' in '+label)
         }
       }
       for(const [n] of [...board.sides,...board.lines])
         assert(s.sources.some(([i])=>i===n),id+' unlinked excerpt '+n)
     }
     if(board.kind==='letter'&&board.support){
       assert.equal(board.support.length,board.claims.length,id+' claims')
       for(const mask of board.support)assert(Number.isInteger(mask)&&mask>0&&mask<2**board.entries.length,id+' evidence')
     }
     if(board.kind==='contact'){
       assert.equal(board.rows.length,board.names.length,id+' speakers')
       for(const row of board.rows)assert.equal(row.length,board.business.length,id+' topics')
     }
     if(board.kind==='survey'){
       assert.equal(board.sheets.length,board.steps.length,id+' map dates')
       for(const step of board.sheets){
         assert.equal(step.length,board.layers.length,id+' map layers')
         for(const [pins] of step)assert.equal(pins.length,board.towns.length,id+' map locations')
       }
     }
     if(board.kind==='balance'){
       assert.equal(board.notes.length,board.supply.length,id+' balance')
       for(const notes of board.notes)assert.equal(notes.length,board.claims.length,id+' ledger')
     }
     if(board.kind==='dateline')for(const [i] of board.dates.entries())assert(board.cables.some(c=>c[0]<=i),id+' no dated record available')
     for(const [w,n,label,match] of s.setup.externals||[]){
       assert(w!==id&&cn[w]?.[n]?.[1].includes(match),id+' additional cross-reference')
       split(label);cross++
     }
     if(board.kind==='sorting')assert.equal(board.clues.length,board.notes.length,id)
     if(board.kind==='diary')assert.equal(board.days.length,3,id)
     if(board.kind==='margin')for(const [n] of board.items)assert(s.sources.some(([index])=>n===index),id)
     for(const [i,caption,match] of only||more||[]){
       assert(cn[id][i]?.[1].includes(match),id+' §'+(i+1)+' missing source text '+match)
       split(caption)
     }
     if(s.related){
       const [w,n,label]=s.related
       assert(w!==id&&cn[w]?.[n],id+' other article')
       if(s.setup.compare)assert(cn[w][n][1].includes(s.setup.compare[3]),id+' cross-reference')
       split(label);cross++
     }
     if(board.kind==='docket'&&board.cap)assert.equal(board.cap,board.tasks.length-1,id+' capacity')
     if(board.kind==='gate')for(const [bits] of board.lines)assert(bits>0&&bits<2**board.levers.length,id+' permissions')
     if(board.kind==='dateline')for(const [day] of board.cables)assert(day>=0&&day<board.dates.length,id+' issue date')
   }else assert.equal(s.sources.length,tests[kind].length,id)
   for(const [i,[n,name]] of s.sources.entries()){
     ++anchors
     split(name)
     if(!s.setup)assert.match(cn[id][n][1],tests[kind][i],id+'#'+n)
     else assert(cn[id][n][1].trim()&&tables.en[id][n].trim()&&tables.ja[id][n].trim())
   }
   for(const lang of ['zh','en','ja']){
     const shapes=new Set(),t=translate(lang)
     const choices=variants(s)
     for(const decisions of choices){
       const mem=normalMemory({decisions,lang})
       assert.deepEqual(mem.decisions,decisions)
       const value={lang,t,mem,article,route:getRoute('read/'+id+'/0',mem),choice:(key)=>{
         assert(Object.hasOwn(decisions,key),id+' '+key)
         return decisions[key]
       }}
       const body=renderToStaticMarkup(h(ink.Provider,{value},h(Study,{spec:s})))
       const visible=body.replaceAll(/<[^>]*>/g,'')
       assert(!/undefined|NaN|\[object Object\]|\ufffd|\|/.test(visible),id+lang)
       if(lang==='en')assert(!/[\p{Script=Han}\p{Script=Hiragana}]/u.test(visible.replaceAll('伍拾萬','')),id+' mixed English')
       assert(body.includes('data-study="'+kind+'"'))
       for(const [n] of s.sources)assert(body.includes('data-source-line="'+n+'"'))
       if(kind==='proof'){
         assert.equal(body.includes('class="tail-leaf">Ⅴ'),!!decisions['study-restorefour'])
         assert.doesNotMatch(body,/class="proof-strip">\s*0/)
         if(decisions['study-restorefeb'])assert.match(body,/<mark>[^<]*(二月|2月|February)[^<]*<\/mark>/)
         if(decisions['study-restorefour'])assert.match(visible,/(?:打成一片|with Shandong|一つにつながる)…/)
       }
       shapes.add(body)
       combinations++
     }
     if(s.setup)assert(shapes.size>=Math.min(4,choices.length),id+' '+lang+' too few distinct states')
     else assert.equal(shapes.size,choices.length,id+' '+lang+' indistinguishable choices')
   }
 }
 console.log('Historical studies:',expanded.length,'new in',modes.size,'forms ·',anchors,'source links +',cross,'cross-article ·',combinations,'trilingual states ·',plans.length,'works with direct activities')
}
