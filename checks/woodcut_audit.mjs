// Structural check of the source data, published files and cross-links. No network calls.
import {guideData} from '../folio/guide-data.mjs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const api=await guideData([
  "export {Reader} from './folio/Reader'",
  "export {references,previewLines,citedExcerpt} from './folio/SeeAlso'",
  "export {outlineStarts,entryText,bookIntroduction,firstText} from './folio/contents'",
  "export {articles,january,pactLines,pactTitle} from './folio/Agreement'",
  "export {Theatre} from './folio/Theatre'",
  "export {Top,Companion} from './folio/Cabinet'",
  "export {AppContext} from './src/common'",
  "export {ink} from './folio/model'",
  "export {eras,further,extraReading,forArticle} from './folio/atlas'",
  "export {Study} from './folio/Study'",
  "export * from './folio/studyMath'",
  "export {validDecision,isNoteMarker,normalMemory,getRoute,eraFor} from './folio/model'",
  "export {towns,tones,color,palette,familyOf,shape} from './src/epochs'",
  "export {sourceBook} from './src/edition'",
  "export {splitMarkers,numberOf,includedNote,endnotes} from './src/references'"
])
const {trail,chapters,annotations,eras,further,extraReading,sketches,validDecision,isNoteMarker,normalMemory,getRoute,eraFor,towns,tones,color,palette,familyOf,shape,tables,sourceBook,splitMarkers,numberOf,includedNote,endnotes}=api
const read=k=>readFileSync(k,'utf8'),json=k=>JSON.parse(read(k))
const equalFiles=(a,b)=>assert(readFileSync(a).equals(readFileSync(b)),a+' diverges from '+b)
const old='public/texts/',web='folio/web/',out=web+'texts/'
const rows=tables.meta=json(old+'index.json'),revisions=json('folio/revisions.json')
const revisedTitles=json('folio/titles.json')
for(const [id,titles] of Object.entries(revisedTitles)){
 const row=rows.find(r=>r.id===id)
 assert.equal(titles[0],row.titles[0],id+' original title')
 assert.notDeepEqual(titles,row.titles,id+' empty revision')
 row.titles=titles
}
assert.deepEqual(rows,json(out+'index.json'),'only the reviewed English and Japanese titles may change')
const ids=rows.map(a=>a.id)
const contains=(s,label)=>assert(typeof s==='string'&&s.trim()&&!s.includes('\ufffd'),label)
function three(x,label){
 const xs=Array.isArray(x)?x:x.split('|')
 assert.equal(xs.length,3,label)
 xs.forEach(t=>contains(t,label))
}
function point([id,i]){
 assert(ids.includes(id)&&Number.isInteger(i)&&i>=0&&tables.cn[id][i],id+'#'+i)
}
function unique(a,size,label){
 assert.equal(a.length,size,label)
 assert.equal(new Set(a).size,size,label)
}
const digest=x=>createHash('sha256').update(x).digest('hex')
unique(ids,159,'article IDs')
assert.deepEqual(Object.keys(annotations).sort(),[...ids].sort())
const data={}
let edits=0
const revisionTotals=[1,2,3,4].map(v=>({v,en:0,ja:0,any:new Set(),blocks:0}))
for(const l of ['zh','en','ja'])for(let v=1;v<=4;v++){
 const file=l+v+'.json',src=json(old+file),dst=json(out+file)
 data['texts/'+file]=dst
 if(l==='zh')equalFiles(old+file,out+file)
 assert.deepEqual(Object.keys(dst).sort(),rows.filter(a=>a.vol===v).map(a=>a.id).sort())
 for(const [id,body] of Object.entries(src)){
  const audit=revisionTotals[v-1]
  if(l==='zh')audit.blocks+=body.length
  if(l!=='zh')for(const [i,[check,en,ja]] of Object.entries(revisions[id]||{})){
   point([id,+i]);assert(tables.cn[id][i][1].includes(check),id+' '+i)
   if(body[i]!==dst[id][i]){audit[l]++;audit.any.add(id+'#'+i)}
   body[i]=l==='en'?en:ja
   if(l==='en')edits++
  }
  assert.deepEqual(dst[id],body,id+' '+l+' unreviewed edits')
  tables[l==='zh'?'cn':l][id]=dst[id]
 }
}
assert.equal(edits,Object.values(revisions).reduce((n,ns)=>n+Object.keys(ns).length,0))
// Count changes against the distributed translations. A block revised in
// both languages contributes once to the last column of the editorial note.
const changed=revisionTotals.map(({v,en,ja,any,blocks})=>
 [rows.filter(r=>r.vol===v).length,blocks,en,ja,any.size])
const totals=changed[0].map((_,i)=>changed.reduce((n,row)=>n+row[i],0))
const printed=read('review/translation.md').split(/\r?\n/)
 .filter(line=>/^\| (一|二|三|四|全书) \|/.test(line))
 .map(line=>line.split('|').slice(2,-1).map(n=>Number(n.trim().replaceAll(',',''))))
assert.deepEqual(printed,[...changed,totals],'revision table in review/translation.md')
assert.equal(totals.at(-1),edits,'revision entries with no change')
// A note can itself point to a numbered note in another volume. Check the printed
// number and title against the source, not just that the destination exists.
const {references,previewLines,outlineStarts,entryText}=api
let entries=0
for(const id of ids){
 const list=outlineStarts(id)
 entries+=list.length
 assert.equal(list[0],0)
 for(const [i,n] of list.entries()){
   point([id,n])
   if(i)assert(n>list[i-1])
   for(const l of ['zh','en','ja'])contains(entryText(id,n,l),id+' '+n+' '+l)
 }
}
assert(!outlineStarts('v1-03').includes(10))
assert(entryText('v1-03',9,'en').includes('Hubei and Jiangxi'))
assert(entryText('v4-24',4,'zh').includes(tables.cn['v4-24'][5][1].slice(0,20)))
assert.deepEqual( outlineStarts('v4-59').slice(0,12),Array.from({length:12},(_,i)=>i))
assert.deepEqual( outlineStarts('v2-02').slice(3,13),[3,9,19,25,31,35,37,45,47,48])
assert.deepEqual( outlineStarts('v4-13').slice(0,8),[0,2,4,6,8,10,12,17])
assert( outlineStarts('v3-18').includes(78))
const {articles,january,pactLines,pactTitle}=api
assert.equal(articles.length,8)
assert.deepEqual(articles.flatMap((_,i)=>pactLines(i)),Array.from({length:46},(_,i)=>11+i))
for(const [i,[start,label]] of articles.entries()){
  assert(outlineStarts('v4-61').includes(start))
  three(label,'April article '+start)
  for(const l of ['zh','en','ja']){
    const text=january(i,l), n='一二三四五六七八'[i]
    assert(text.startsWith(l==='en'?'('+(i+1)+')':'（'+n+'）'),text)
    assert(text.endsWith(l==='en'?'.':l==='ja'||i===7?'。':'；'),text)
    assert(pactTitle(i,l).startsWith(l==='en'?'Article ':'第'+n+'条'))
    assert.equal(text.includes('〔5〕')||text.includes('⑸'),i===7)
  }
}
assert.equal(january(5,'zh'),'（六）改革土地制度；')
assert.equal(january(5,'en'),'(6) Reform the land system.')
assert.equal(january(5,'ja'),'（六）土地制度を改革する。')
console.log('Outline entries:',entries,'across',ids.length,'works')
const counts={note:0,text:0,opening:0,preface:0}
const titleKey=t=>t.replace(/[^A-Za-z0-9\u3040-\u9fff]/g,'').toLowerCase()
let linked=0,focused=0
for(const id of ids)for(const [n,[,source]] of tables.cn[id].entries()){
 const links=references(id,n)
 if(links.length)linked++
 const pairs=new Set()
 for(const target of links){
   const {id:dest,at,kind,mark,anchor}=target
   assert(!pairs.has(dest+':'+at),id+' duplicate reference')
   pairs.add(dest+':'+at)
   point([dest,at])
   counts[kind]++
   const [type,text]=tables.cn[dest][at]
   const {titles}=rows.find(x=>x.id===dest)
   const title=titles[0].split('——')[0].replace(/？$/u,'')
   assert(source.includes(title)||dest==='v3-18'&&source.includes('关于若干历史问题的决议'),id+' '+n+' target title')
   for(const [i,l] of ['en','ja'].entries()){
     const full=titles[i+1],name=dest==='v4-65'&&!source.includes('纪念中国共产党二十八周年')?full.split(/ — |――/)[0]:full
     assert(titleKey(tables[l][id][n]).includes(titleKey(name)),id+' '+n+' '+l+' title for '+dest)
   }
   if(kind==='note'){
     assert.equal(type,'note')
     assert(text.trim().startsWith(mark)&&source.replaceAll('[','〔').replaceAll(']','〕').replace(/\s/g,'').includes('注'+mark),id+' '+n+' '+mark)
   }
   if(kind==='text')assert(text.includes(anchor))
   if(target.focus){
     focused++
     for(const l of ['zh','en','ja']){
       const source=l==='zh'?text:tables[l][dest][at]
       const {needle,parts,preview}=api.citedExcerpt(source,l,target.focus)
       assert.equal(parts.join(''),source)
       assert(needle&&preview.includes(needle),dest+' '+at+' '+l+' missing phrase in preview')
     }
   }
   if(kind==='preface')assert(text.trim().startsWith('（')&&source.includes('题解'))
   if(kind==='opening')assert.equal(at,0)
   const preview=previewLines(target)
   assert.equal(preview[0],at)
   for(const i of preview)point([dest,i])
   assert(preview.some(i=>tables.cn[dest][i][0]!=='h'&&tables.cn[dest][i][1].length>4),dest+' '+at+' only a heading')
 }
}
assert.deepEqual(counts,{note:154,text:53,opening:71,preface:4})
assert.equal(focused,22)
assert.equal(linked,257)
assert.deepEqual(references('v4-24',27).map(x=>x.at),[35])
assert.deepEqual(references('v1-15',49).map(x=>x.at),[83,93])
assert.deepEqual(references('v4-70',24).map(x=>[x.id,x.at]),[['v4-68',13]])
assert.equal(previewLines(references('v4-50',6)[0]).length,48)
assert.equal(previewLines(references('v2-39',10)[0]).length,12)
console.log('In-place comparisons:',linked,'entries,',counts,focused,'marked phrases')
let blocks=0,notes=0,reassigned=0,cross=0
const openingLines=new Set()
const uncertain=[],markers=(id,s)=>(s.match(splitMarkers)||[]).filter(t=>isNoteMarker(id,t)).map(numberOf)
const memo=normalMemory({lang:'zh'})
for(const a of rows){
 const {id}=a,body=tables.cn[id],ref=endnotes(id,body)
 three(a.titles,id);contains(a.date,id)
 const landing=getRoute('read/'+id+'/0',memo)
 assert(eras.some(e=>e.id===eraFor(landing,a,trail[landing.visit])),id+' map')
 for(const l of ['en','ja'])assert.equal(tables[l][id].length,body.length)
 for(const [i,[kind,zh]] of body.entries()){
  const label=id+'#'+i
  blocks++
  contains(zh,label)
  for(const l of ['en','ja'])contains(tables[l][id][i],label+' '+l)
  if(kind==='note'||includedNote(id,i)>=0)continue
  const marks=markers(id,zh),seen={}
  for(const l of ['en','ja'])assert.deepEqual(markers(id,tables[l][id][i]),marks,label+' '+l+' note markers')
  for(const n of marks){
   const hit=ref(i,n,seen[n]||0)
   seen[n]=(seen[n]||0)+1
   notes++
   if(hit.index<0)uncertain.push(label+'['+n+']')
   else {point([id,hit.index]);if(hit.changed)reassigned++}
  }
 }
 const r=annotations[id]
 point([id,r.from]);point(r.other)
 openingLines.add(id+':'+r.from)
 openingLines.add(r.other.join(':'))
 assert(r.other[0]!==id||r.other[1]!==r.from,id+' repeated paragraph')
 if(r.other[0]!==id)cross++
 for(const f of ['a','b','lead'])three(r[f],id+' / '+f)
 const [scene,i]=r.scene.split('.')
 assert.equal(trail[landing.visit].id,scene,id+' missing scene')
 assert(trail[landing.visit].cues[+i],id+' bad scene step '+r.scene)
}
assert.equal(blocks,5041)
assert.equal(cross,31)
console.log('Corpus',rows.length,'works × 3 ·',blocks,'blocks per language ·',edits,'passages with translation revisions')
execFileSync('python',['-X','utf8','checks/woodcut_translations.py'],{stdio:'inherit'})
console.log('Notes',notes,'·',reassigned,'reassigned · unresolved in base edition',uncertain.join(', '))
assert.equal(notes,1225)
assert.deepEqual(uncertain,['v1-15#6[5]','v1-15#6[8]','v1-15#6[9]','v2-23#90[35]','v2-23#95[36]'])
const rules={council:/三分之一/,counts:/户数百分之八，人口百分之十/,grain:/九万担.*二十万担.*十六万担/,years:/五年左右/}
for(const [id,{title,at,kind}] of Object.entries(sketches)){
 three(title,id);point([id,at]);assert.match(tables.cn[id][at][1],id==='v4-45'?/五年左右.*一年左右/:rules[kind],id)
}
assert.deepEqual(Object.keys(sketches).sort(),['v2-33','v3-12','v4-30','v4-45'])
const kept=new Set()
// New translations and deliberately retained passages carry the same evidence.
const audited=json('review/reading/linked.json')
assert.equal(Object.keys(audited).length,904)
for(const [key,hash] of Object.entries(audited)){
 const [id,number]=key.split(':'),n=Number(number)-1
 point([id,n])
 assert.equal(digest(JSON.stringify([tables.cn[id][n][1],tables.en[id][n],tables.ja[id][n]])),hash,'Check the revised passage in both languages at '+key)
 kept.add(id+':'+n)
}
let editorCount=0
const editorLinks=new Set()
for(const [id,entry] of Object.entries(annotations)){
 const contents=outlineStarts(id)
 assert(contents.includes(api.firstText(id)),id+' text start missing from outline')
 const blocks=tables.cn[id]
 // Include the opening after short salutations, an editor's introduction,
 // headings and datelines. Indices in the evidence file are one-based.
 let opening=true
 for(const [i,[kind,s]] of blocks.entries()){
   const editors=api.bookIntroduction(id,i)
   if(editors){
     editorCount++
     assert(contents.includes(i),id+' introduction missing from outline')
     const sources=[entry.focus,...(entry.contextNote?[entry.contextNote]:[]),...api.studies[id]?.sources||[]]
     const link=sources.find(([n])=>n===i)
     assert(link,id+' no route from the opening to the editors’ introduction')
     three(link[1],id+' introduction link')
     assert.match(link[1],/^题解 · .+\|Editors’ note · .+\|解題・.+$/,id+' missing note topic')
     editorLinks.add(link[1])
   }
   if(opening||editors)assert(kept.has(id+':'+i),id+' review opening or introduction at § '+(i+1))
   if(kind==='p'&&s.length>=35&&!editors)opening=false
 }
 if(entry.contextNote)assert(api.bookIntroduction(id,entry.contextNote[0])&&!api.studies[id]&&!sketches[id])
 assert(!opening,id+' no substantive opening')
 for(const name of ['lead','why'])three(entry[name],id+' '+name)
 const [n,title]=entry.focus
 three(title,id+' source label');point([id,n])
 assert(audited[id+':'+(n+1)],id+' focus has not been reviewed')
}
assert.equal(editorCount,123)
console.log('Book introductions:',editorCount,'identified and linked,',editorLinks.size,'distinct labels')
assert.equal(openingLines.size,300)
for(const key of openingLines){
 assert(kept.has(key),'Review both translations for the new excerpt at '+key)
}
const unreviewedLinks=new Set()
for(const [id,study] of Object.entries(api.studies)){
 for(const [w,n] of [...study.related?[study.related]:[],...(study.setup||study.print)?.externals||[]])
   if(!kept.has(w+':'+n))unreviewedLinks.add(w+':'+n)
 for(const [n] of study.sources)assert(kept.has(id+':'+n),'Review the new study source at '+id+':'+n)
}
for(const [id,item] of Object.entries(json('review/reading/findings.json'))){
 for(const p of item.refs)assert(audited[id+':'+p],id+' reading reference '+p)
}
console.log('Translation coverage:',openingLines.size,'distinct opening passages, all study sources')
console.log('Openings',ids.length,'passage pairs ·',cross,'across works ·',Object.keys(rules).length,'interactive diagrams on',Object.keys(sketches).length,'works')
assert(!unreviewedLinks.size,'Review cross-article sources '+[...unreviewedLinks].join(', '))
const {studyChecks}=await import('./studies.mjs')
studyChecks(api)

const sources=new Set()
function source(key,list){
 assert(Object.hasOwn(list,key),'missing source '+key)
 const [url,title]=list[key]
 assert(/^https?:$/.test(new URL(url).protocol),url);three(title,key)
 sources.add(url)
}
const location=p=>assert(Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90,'bad location '+JSON.stringify(p))
unique(eras.map(e=>e.id),30,'map dates')
let powers=0,filters=0
for(const e of eras){
 const groups=e.groups.map(g=>g.id)
 unique(groups,e.groups.length,e.id+' map entries')
 if(e.start)assert(groups.includes(e.start),e.id+' default '+e.start)
 for(const k of ['title','tab','summary'])three(e[k],e.id+' '+k)
 for(const g of e.groups){
  powers++
  const label=e.id+' '+g.id
  for(const f of ['name','title','fact','stake'])three(g[f],label+' '+f)
  assert(g.places.length,label+' no pin')
  for(const key of g.places){assert(towns[key],key);three(towns[key].name,key);location(towns[key].at)}
  if(g.related)point(g.related)
  if(g.labelAt)location(g.labelAt)
  for(const f of g.fields||[])assert(!/NaN|undefined/.test(shape(f)),label+' region')
  for(const key of g.links)source(key,sourceBook)
  for(const key of extraReading[g.id]||[])source(key,further)
  assert(tones[g.tone]&&palette[familyOf(g)]&&color[g.tone],label+' missing colour')
 }
 for(const r of e.lines){
  assert(groups.includes(r.owner),e.id+' line owner '+r.owner)
  assert(r.points.length>1,e.id+' route length')
  r.points.forEach(location)
  if(r.label)three(r.label,e.id+' route')
 }
 filters+=new Set(e.groups.map(familyOf)).size
}
for(const [family,spec] of Object.entries(palette)){
 three(spec.label,family)
 assert.equal(new Set(spec.shades).size,spec.shades.length)
 for(const colour of spec.shades){
  const [r,g,b]=colour.slice(1).match(/../g).map(x=>parseInt(x,16))
  if(['communist','resistance'].includes(family))assert(r>g&&r>b,family+' needs red')
  if(family==='foreign')assert(b>g&&b>r,family+' needs blue')
  if(family==='warlord')assert(r>g&&g>b,family+' needs ochre')
 }
}
assert.equal(powers,164)
assert.equal(filters,83)
console.log('Atlas',eras.length,'dates ·',powers,'entries ·',filters,'filter choices')
unique(trail.map(x=>x.id),21,'scene ids')
assert.equal(chapters[0].first,0)
for(const [i,c] of chapters.entries()){
 assert.equal(c.until,chapters[i+1]?.first??trail.length);three(c.name,'journey chapter')
}
const plates=readdirSync(web+'plates').filter(x=>x.endsWith('.webp'))
unique(plates,25,'illustrations')
for(const format of ['before','before-pocket'])assert(plates.includes(format+'.webp'))
let steps=0
for(const [j,v] of trail.entries()){
 assert(plates.includes(v.art+'.webp'),v.id+' scene image')
 for(const f of ['name','where','lead'])three(v[f],v.id+' '+f)
 for(const key of v.refs)source(key,sourceBook)
 for(const key of extraReading[v.id]||[])source(key,further)
 for(const [i,c] of v.cues.entries()){
  steps++
  three(c.name,v.id+' '+i);point(c.at)
  assert(eras.some(e=>e.id===c.map),v.id+' map '+c.map)
  const r=getRoute('walk/'+v.id+'/'+i,memo)
  assert.equal(r.visit,j);assert.equal(r.cue,i);assert.deepEqual([r.id,r.at],c.at)
 }
}
assert.equal(steps,66)
for(const [key,max] of [['days',10],['gate',100],['view2',2],['actor',2],['delegate',7],['observed',2],['cooperative',2],['headline',2],['marchmap',1],['dues',6],['grain-year',2],['warcut',100]]){
 assert(validDecision(key,max)&&!validDecision(key,max+1)&&!validDecision(key,-1),key)
}
const restored=normalMemory({lang:'en',moments:{chair:0.65,salt:100},decisions:{cooperative:200,actor:0,verdict:1,gate:100,observed:7},drafts:{letter:'<draft>'}})
assert.deepEqual(restored.decisions,{actor:0,verdict:1,gate:100})
assert.deepEqual(restored.moments,{chair:0.65})
assert.equal(restored.drafts.letter,'<draft>')
console.log('Journey',trail.length,'scenes ·',steps,'steps ·',sources.size,'distinct scene/map reference URLs (syntax only)')
const standalone=read('落笔之前·木刻版.html'),begin='<script>window.__BOOK__=',start=standalone.indexOf(begin)
assert(start>0)
const embedded=JSON.parse(standalone.slice(start+begin.length,standalone.indexOf('</script>',start)))
data['texts/index.json']=rows
assert.deepEqual(Object.keys(embedded.texts).sort(),Object.keys(data).sort())
for(const [k,x] of Object.entries(data))assert.equal(digest(JSON.stringify(embedded.texts[k])),digest(JSON.stringify(x)),k)
for(const f of [...plates.map(k=>'plates/'+k),'seal.svg']){
 const b=Buffer.from(embedded.media[f].split(',')[1],'base64')
 assert.equal(digest(b),digest(readFileSync(web+f)),f)
}
for(const f of ['SC','JP','SCExtra','JPExtra'])assert(standalone.includes(readFileSync(web+'fonts/'+f+'.woff2').toString('base64')),f+' offline font')
assert(standalone.includes(read(web+'folio.js').replace(/<\/script/gi,'<\\/script')),'bundle differs')
const onlineCSS=read(web+'folio.css')
const inlineCSS=onlineCSS.replace(/\.\/fonts\/([A-Za-z]+\.woff2)/g,(_,name)=>
 'data:font/woff2;base64,'+readFileSync(web+'fonts/'+name).toString('base64'))
const styleStart=standalone.indexOf('<style>'),styleEnd=standalone.indexOf('</style>',styleStart)
assert(styleStart>=0&&styleEnd>styleStart,'inline style missing')
assert.equal(digest(standalone.slice(styleStart+7,styleEnd)),digest(inlineCSS),'styles differ')
console.log('Offline and web text, script, styles,',plates.length,'plates and fonts agree.')
execFileSync('python',['-X','utf8','folio/zipweb.py','--check'],{stdio:'inherit'})
if(process.argv.includes('--render')){
 const {renderChecks}=await import('./woodcut_render.mjs')
 renderChecks(api)
}
const {makeHistory}=await import('../folio/make-history.mjs')
makeHistory(api,process.argv.includes('--index'))
makeHistory(api,false,true)
const {makeReview}=await import('../folio/make-review.mjs')
makeReview(api,process.argv.includes('--index'))
if(process.argv.includes('--index')){
 const {makeIndex}=await import('../folio/make-index.mjs')
 makeIndex({rows,chapters,trail,eras,annotations,sketches,studies:api.studies,sourceBook,further,extraReading,tables,towns,includedNote})
}
