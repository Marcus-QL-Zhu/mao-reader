// Verify the historical exercises against the same texts and decision codec as the reader.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createElement as h} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
const tests={
 bonds:[/三百万元.*一百万.*两百万/,/万安.*泰和.*赣州/],
 lineup:[/德日意侵略阵线/,/朝鲜和日本国内的工农/],
 debt:[/国内和平开始时.*已经废除过的债务/,/减租减息/,/这个布告.*起草的/],
 ox:[/变工队/,/三种形式的合作社/],
 assembly:[/两个步骤/,/民主同盟.*圆桌会议/,/一手包办/,/不能参加选举/],
 rail:[/铁路上运兵.*三项问题/,/恢复交通/,/东北、华北/],
 proof:[/⑸.*⑹/,/第五点.*第四点/,/二月西兵团转移/],
}
const planData=JSON.parse(readFileSync('review/history/plans.json','utf8'))
function variants(spec){
 return Object.entries(spec.limits).reduce((prev,[key,max])=>
   prev.flatMap(o=>Array.from({length:max+1},(_,i)=>({...o,['study-'+key]:i}))),[{}])
}
// Vary one choice while holding the rest fixed. A highlight, a checkmark
// or a changed label alone cannot stand in for a change to the evidence.
function effects(id,lang,s,states){
 const signatures={}
 for(const [key,max] of Object.entries(s.limits)){
   const name='study-'+key
   const groups=Array.from({length:max+1},()=>[])
   for(const item of states)groups[item.decisions[name]].push(item)
   const size=groups[0].length
   assert(groups.every(group=>group.length===size),name)
   // variants() enumerates the other fields in the same order for each value.
   const changed=groups[0].map((_,i)=>new Set(groups.map(group=>group[i].outside)).size)
   assert(changed.some(n=>n>1),id+' '+lang+' no evidence changes outside the buttons for '+key)
   // An extra field note can change the evidence without changing the conclusion.
   const result=new Set(groups.map(group=>JSON.stringify(group.map(i=>i.words))))
   assert.equal(result.size,max+1,id+' '+lang+' duplicate options for '+key)
   signatures[key]=changed
 }
 return signatures
}
export function studyChecks(api){
 const {tables,Study,ink,translate,normalMemory,validDecision,getRoute,studyLimits,studies,sketches,trail,annotations,
   allocate,workdays,debtStatus,trainPosition}=api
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
 const printed=Object.entries(studies).filter(([,s])=>s.print)
 const modesByArticle=new Map(rows.map(({id})=>[id,[studies[id]?.print?'print':studies[id]?'study':sketches[id]?'sketch':'scene']]))
 assert.deepEqual(['print','study','sketch','scene'].map(m=>[...modesByArticle.values()].filter(([x])=>x===m).length),[48,92,4,15])
 assert.equal(printed.length,48)
 assert.equal(Object.keys(studies).length,Object.keys(tests).length+expanded.length+printed.length)
 const newIndex=JSON.parse(readFileSync('review/reading/findings.json','utf8'))
 assert.deepEqual(Object.keys(newIndex),rows.map(a=>a.id))
 for(const [id,[mode]] of modesByArticle){
    const entry=newIndex[id]
    assert.equal(entry.type,mode,id+' wrong editorial status')
    assert.deepEqual(entry.route,annotations[id].scene)
    assert.deepEqual(entry.focus,annotations[id].focus[0]+1,id+' review link changed')
    for(const l of ['zh','en','ja']){
      const record=entry.review[l]
      assert(record.finding.trim()&&record.fix.trim(),id+' '+l)
      assert(record.refs.length&&(record.refs.length>=2||cn[id].length===1),id+' '+l)
      for(const n of record.refs)assert(cn[id][n-1],id+' absent review paragraph '+n)
    }
 }
 const all=new Set([...direct,...Object.keys(sketches),...Object.keys(studies)])
 assert.equal(all.size,159)
 assert.equal(new Set(Object.values(studies).map(x=>x.kind)).size,Object.keys(studies).length)
 assert.equal(expanded.length,85)
 assert.deepEqual([...all].sort(),rows.map(a=>a.id).sort())
 const split=s=>assert(s.split('|').length===3&&s.split('|').every(x=>x.trim()),s)
 for(const [name,max] of Object.entries(studyLimits)){
  for(const val of [-1,0.7,undefined,NaN,max+1])assert(!validDecision(name,val),name)
  assert(validDecision(name,max)&&validDecision(name,0),name)
 }
 assert.equal(Object.values(studies).flatMap(s=>Object.keys({...s.limits,...s.archived})).length,Object.keys(studyLimits).length)
 // A notebook may carry answers from exercises that are no longer shown.
 // Read them back without using them as choices in the revised article.
 const archived=Object.fromEntries(Object.values(studies).flatMap(s=>
   Object.entries(s.archived||{}).map(([key,n])=>['study-'+key,n])))
 assert.equal(Object.keys(archived).length,141)
 const legacy=JSON.parse(readFileSync('checks/woodcut_60980b5.json','utf8'))
 assert.equal(Object.keys(legacy).length,311)
 for(const [key,max] of Object.entries(legacy)){
   for(let n=0;n<=max;n++)assert(validDecision(key,n),'lost notebook value '+key+'='+n)
 }
 assert.deepEqual(normalMemory({decisions:legacy}).decisions,legacy,'cover edition notebook')
 for(const name of ['study-riceprice','study-v4-09-0','study-v4-12-1','study-v4-38-2','study-v4-37-1','study-v4-08-1','study-v4-50-0'])
   assert(Object.hasOwn(archived,name),'lost notebook field '+name)
 const imported=normalMemory(JSON.parse(JSON.stringify({lang:'ja',decisions:studyLimits})))
 assert.deepEqual(imported.decisions,studyLimits,'reloading a full notebook')
 let restored=0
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
 assert.deepEqual([0,1,2].map(i=>debtStatus(1,i)),['unverified','protected','undecided'])
 assert.deepEqual([0,1,2].map(i=>debtStatus(0,i)),['unknown','unknown','unknown'])
 let end=0
 for(let i=-1;i<=101;i++){
   const {shift,turn}=trainPosition(i/100)
   assert(shift>=end&&shift<=241&&Math.abs(shift-13*turn*Math.PI/180)<.00001)
   end=shift
 }
 assert.equal(end,241)
 let combinations=0,anchors=0,cross=0,changedFields=0
 const titles=[new Set(),new Set(),new Set()]
 const modes=new Set()
 for(const [id,s] of Object.entries(studies)){
   const kind=s.kind,article=rows.find(a=>a.id===id)
   split(s.title)
   split(s.prompt)
   s.title.split('|').forEach((title,l)=>{assert(!titles[l].has(title),title);titles[l].add(title)})
   assert.equal(s.title.split('|')[0],newIndex[id].label,id+' title must agree with the register')
   if(s.print){
     const {form,lines,externals,references}=s.print
     assert(['days','ledger','voices'].includes(form),id)
     assert(lines.length>=2&&lines.length<=5,id)
     assert.deepEqual(s.limits,{},id+' print should not ask for decisions')
     for(const [n,caption,text] of lines){
        split(caption);split(text)
        assert(n<0?s.related:s.sources.some(([i])=>n===i),id+' missing reading passage '+n)
     }
     if(s.related){
       const [w,n,label]=s.related
       assert(w!==id&&cn[w]?.[n],id+' paired article')
       split(label);cross++
     }
     for(const [w,n,label,match] of externals||[]){
       assert(w!==id&&cn[w]?.[n]?.[1].includes(match),id+' additional source')
       split(label);cross++
     }
     for(const [name,url] of references||[]){
       split(name)
       assert.equal(new URL(url).protocol,'https:',id+' reference')
     }
   }else if(s.setup){
     const {board,more,only}=s.setup
     modes.add(board.kind)
     assert.equal(kind,id)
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
       for(const [i,row] of board.rows.entries()){
          const choices=board.local?.[i]||board.business
          assert.equal(row.length,choices.length,id+' row-dependent choices')
          assert.equal(choices.length,board.business.length,id+' topics')
       }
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
     if(board.kind==='diary')assert.equal(board.days.length,3,id)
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
   anchors+=new Set([annotations[id].focus[0],...s.sources.map(([n])=>n)]).size
   for(const [i,[n,name]] of s.sources.entries()){
     split(name)
     if(!s.setup&&!s.print)assert.match(cn[id][n][1],tests[kind][i],id+'#'+n)
     else assert(cn[id][n][1].trim()&&tables.en[id][n].trim()&&tables.ja[id][n].trim())
   }
   let baseline
   for(const lang of ['zh','en','ja']){
     const touched=new Set(),shapes=new Set(),states=[],t=translate(lang)
     if(Object.keys(s.archived||{}).length){
       for(const key of Object.keys(s.limits))assert(!Object.hasOwn(archived,'study-'+key),id+' reuses archived choice '+key)
       const opening=decisions=>{
         const mem=normalMemory({decisions,lang})
         assert.deepEqual(mem.decisions,decisions)
         const value={lang,t,mem,article,route:getRoute('read/'+id+'/0',mem),
           choice:(key,initial=0)=>mem.decisions[key]??initial}
         return renderToStaticMarkup(h(ink.Provider,{value},h(Study,{spec:s})))
       }
       assert.equal(opening(archived),opening({}),id+' '+lang+' archived data changed the opening')
       restored++
     }
     const choices=variants(s)
     for(const decisions of choices){
       const mem=normalMemory({decisions,lang})
       assert.deepEqual(mem.decisions,decisions)
       const value={lang,t,mem,article,route:getRoute('read/'+id+'/0',mem),choice:(key)=>{
         assert(Object.hasOwn(decisions,key),id+' '+key)
         touched.add(key)
         return decisions[key]
       }}
       const body=renderToStaticMarkup(h(ink.Provider,{value},h(Study,{spec:s})))
       const visible=body.replaceAll(/<[^>]*>/g,'')
       assert(!/undefined|NaN|\[object Object\]|\ufffd|\|/.test(visible),id+lang)
       if(lang==='en')assert(!/[\p{Script=Han}\p{Script=Hiragana}]/u.test(visible.replaceAll('伍拾萬','')),id+' mixed English')
       assert(body.includes('data-study="'+kind+'"'))
       for(const [n] of s.sources)assert(body.includes('data-source-line="'+n+'"'))
       assert(body.includes('class="occasion"')&&body.includes('class="occasion-end"'),id+' missing narrative')
       assert(body.includes('data-source-line="'+annotations[id].focus[0]+'"'),id+' missing focus link')
       if(s.print){
         assert.equal((body.match(/class="print-entry"/g)||[]).length,s.print.lines.length,id)
         assert(!/aria-pressed|data-dial|data-option|data-reveal|data-toggle|<input |<textarea /.test(body),id+' gratuitous action')
       }
       if(kind==='proof'){
         assert.equal(body.includes('class="tail-leaf">Ⅴ'),!!decisions['study-restorefour'])
         assert.doesNotMatch(body,/class="proof-strip">\s*0/)
         if(decisions['study-restorefeb'])assert.match(body,/<mark>[^<]*(二月|2月|February)[^<]*<\/mark>/)
         if(decisions['study-restorefour'])assert.match(visible,/(?:打成一片|with Shandong|一つにつながる)…/)
       }
       const withoutButtons=body.replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi,'')
       states.push({decisions,words:visible.replace(/\s+/g,' '),
         outside:withoutButtons.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()})
       shapes.add(body)
       combinations++
     }
     for(const key of Object.keys(s.limits))assert(touched.has('study-'+key),id+' unused choice '+key)
     const signature=effects(id,lang,s,states)
     if(lang==='zh')baseline=signature
     else assert.deepEqual(signature,baseline,id+' '+lang+' responses differ by language')
     changedFields+=Object.keys(signature).length
     if(s.setup)assert(shapes.size>=Math.min(4,choices.length),id+' '+lang+' too few distinct states')
     else assert.equal(shapes.size,choices.length,id+' '+lang+' indistinguishable choices')
   }
 }
 assert(readFileSync('review/translation.md','utf8').includes(anchors+' 个本篇引文入口和 '+cross+' 个跨篇入口'))
 assert.equal(restored,65*3)
 console.log('Notebook:',Object.keys(archived).length,'archived choices retained,',restored,'openings match a fresh copy')
 assert.equal(changedFields,198*3)
 console.log('Activity responses:',changedFields,'checks in three languages, excluding button-only changes')
 console.log('Period activities:',expanded.length,'in',modes.size,'forms ·',Object.keys(studies).length,'article sheets ·',anchors,'source links +',cross,'cross-article ·',combinations,'trilingual states ·',plans.length,'works individually reviewed')
}
