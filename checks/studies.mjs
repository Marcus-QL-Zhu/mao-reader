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
export const planData=JSON.parse(readFileSync('review/history/plans.json','utf8'))
function variants(spec){
 return Object.entries(spec.limits).reduce((prev,[key,max])=>
   prev.flatMap(o=>Array.from({length:max+1},(_,i)=>({...o,['study-'+key]:i}))),[{}])
}
export function studyChecks(api){
 const {tables,Study,ink,translate,normalMemory,validDecision,getRoute,studyLimits,studies,sketches,trail,annotations,
   allocate,riceAt,workdays,debtStatus,trainPosition,aidMarkers,rentFiles}=api
 const cn=tables.cn,rows=tables.meta
 const direct=new Set(trail.flatMap(v=>v.cues.map(c=>c.at[0])))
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
 assert.equal(Object.keys(studies).length,10)
 assert.equal(new Set([...direct,...Object.keys(sketches),...Object.keys(studies)]).size,32)
 assert.equal(new Set(Object.values(studies).map(x=>x.kind)).size,10)
 const split=s=>assert(s.split('|').length===3&&s.split('|').every(x=>x.trim()),s)
 for(const [name,max] of Object.entries(studyLimits)){
  for(const val of [-1,0.7,undefined,NaN,max+1])assert(!validDecision(name,val),name)
  assert(validDecision(name,max)&&validDecision(name,0),name)
 }
 assert.equal(Object.values(studies).flatMap(s=>Object.keys(s.limits)).length,Object.keys(studyLimits).length)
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
 let combinations=0,anchors=0
 for(const [id,s] of Object.entries(studies)){
   const kind=s.kind,article=rows.find(a=>a.id===id)
   split(s.title)
   split(s.prompt)
   assert.equal(s.sources.length,tests[kind].length,id)
   for(const [i,[n,name]] of s.sources.entries()){
     ++anchors
     split(name)
     assert.match(cn[id][n][1],tests[kind][i],id+'#'+n)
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
     assert.equal(shapes.size,choices.length,id+' '+lang+' indistinguishable choices')
   }
 }
 console.log('Historical studies:',anchors,'source links ·',combinations,'trilingual states ·',plans.length,'distinct storyboards')
}
