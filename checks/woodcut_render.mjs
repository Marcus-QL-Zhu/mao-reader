// Render the project's real React components without a browser or network access.
// Tests text and markup only. Layout, audio, gestures and effects require browser tests.
import assert from 'node:assert/strict'
import {createElement as h} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
const entities={'&amp;':'&','&lt;':'<','&gt;':'>','&#x27;':"'",'&quot;':'"'}
const decode=s=>s.replace(/<[^>]*>/g,'').replace(/&(?:amp|lt|gt|#x27|quot);/g,m=>entities[m])
const normal=s=>s.replace(/\s+/gu,'')
function same(have,want,label){
 if(have!==want)assert(normal(have)===normal(want),label+' text changed during rendering')
}
export function renderChecks(api){
 const {Reader,Theatre,Top,Companion,ink,AppContext,trail,tables,eras,normalMemory,getRoute,translate,trans}=api
 // Compare both working translations to the same paragraph as each Chinese excerpt.
 // Some captions appear only on the other side of a question or after switching a document.
 const extraCaptions={
   'school/2':[{altar:1}],'judgment/0':[{pole:1}],'interview/1':[{captives:1}],
   'observer/2':[{observed:2}],'talks/1':[{record:1},{record:2}],'lights/1':[{firm:0},{firm:2}]
 }
 const passages=new Map(),captions=new Set()
 function checkCaption(key,body,lang){
   const match=body.match(/class="pullquote"[^>]*><span>([\s\S]*?)<\/span><small>[^<]*§\s*(\d+)/)
   if(!match){assert(!body.includes('class="pullquote"')&&!passages.has(key),key+' missing quote '+lang);return}
   const words=decode(match[1]),at=+match[2]-1
   if(lang==='zh'){
     const origins=Object.keys(tables.cn).filter(id=>tables.cn[id][at]?.[1].includes(words))
     assert.equal(origins.length,1,key+' ambiguous caption source '+words)
     passages.set(key,[origins[0],at])
     captions.add(words)
   }else{
     const [id,line]=passages.get(key)
     assert.equal(at,line,key+' wrong caption number')
     assert(tables[lang][id][at].includes(words),key+' '+id+' §'+(at+1)+' '+lang+' differs from reader: '+words)
   }
 }
 let readerPages=0,totalBlocks=0,dualBlocks=0,footnotes=0,scenes=0,pins=0
 for(const lang of ['zh','en','ja']){
   const t=translate(lang)
   const base={user:{lang},t:trans(lang)}
   const draw=(path,Component,options={})=>{
     const mem=normalMemory({lang,...options.prefs}),route=getRoute(path,mem)
     const visit=trail[route.visit],article=tables.meta.find(a=>a.id===route.id)
     const ctx={mem,lang,t,visit,article,route,cue:visit.cues[route.cue],line:route.at,
       note:[route.id,route.at],choice:(k,n=0)=>mem.decisions[k]??n,
       audio:false,canFull:false,drawer:options.drawer||'',mapFocus:options.pin}
     const body=renderToStaticMarkup(h(AppContext.Provider,{value:base},
       h(ink.Provider,{value:ctx},h(Top),h(Component))))
     assert(body.includes('data-tool="map"')&&body.includes('data-tool="route"'),path+' navigation')
     assert(!body.match(/>\s*(undefined|NaN|null)\s*</),path+' empty label')
     return body
   }
   let labelled=0
   const count={total:0,shifted:0,missing:0}
   for(const a of tables.meta){
     const id=a.id,path='read/'+id+'/0',cn=tables.cn[id]
     const original=cn.map(b=>b[1])
     const want=lang==='zh'?original:tables[lang][id]
     for(const other of [null,...(lang==='zh'?['en','ja']:['zh'])]){
       const prefs={dual:!!other,breaks:!other,decisions:{pair:other==='ja'?1:0}}
       const body=draw(path,Reader,{prefs})
       same(decode(body.match(/<h1>(.*?)<\/h1>/s)[1]),t(a.titles),id+' title')
       assert(body.includes('class="orientation"')&&body.includes('class="front-scene"'),id+' orientation')
        const spec=api.studies[id]
        assert.equal((body.match(/data-study="/g)||[]).length,spec?1:0,id+' study link')
        assert.equal((body.match(/class="study-back"/g)||[]).length,spec?new Set([...spec.sources.map(x=>x[0]),api.annotations[id].focus[0]]).size:0,id+' return links')
       const early=id==='v4-25'||id==='v4-58'
       const editorAt=early?0:id==='v2-07'?6:/^（.*）\s*$/s.test(original.at(-1))?cn.length-1:-1
       const origins=[...body.matchAll(/<section data-block="(\d+)"[^>]*><button[^>]*>\d+<\/button><div class="source-caption" data-text-origin="(editors|author)">([^<]+)/g)]
       const expect=editorAt<0?[]:[[editorAt,'editors']]
       if(early)expect.push([1,'author'])
       assert.deepEqual(origins.map(m=>[+m[1],m[2]]),expect,path+' editor labels')
       if(editorAt>=0){
         assert(decode(origins[0][3]).includes(t('原书题解|Editors’ note in the book|原書の解題')))
         if(!other)labelled++
       }
       const editions={'v1-02':1,'v2-06':1,'v2-10':1,'v2-26':1,'v2-37':1,'v2-39':2,'v3-09':1,'v3-23':1,'v3-28':1,'v3-30':1,'v4-12':1,'v4-63':1,'v4-69':1}
       if(id==='v2-26')assert.match(body,/青年学生[\s\S]*?basic-html\/page334\.html/)
       assert.equal((body.match(/class="edition-detail"/g)||[]).length,editions[id]??0,id+' editorial annotation')
       if(id==='v2-06'||id==='v2-39')assert.match(body,/CC[\s\S]*?basic-html\/page72\.html/)
       if(id==='v2-39')assert.match(body,/basic-html\/page450\.html/)
       if(id==='v2-37')assert.match(body,/volume-2\/mswv2_37\.htm/)
       if(id==='v2-10')assert.match(body,/遵议会议[\s\S]*?遵[义義]/)
       if(id==='v3-09')assert.match(body,/㘎[\s\S]*?www\.shidianguji\.com/)
       if(id==='v3-23'||id==='v3-28')assert(body.includes('volume-3/mswv3_'+id.slice(-2)+'.htm'))
       if(id==='v3-30')assert(body.includes('browder/1944/teheran-path.htm'))
       if(id==='v4-69')assert.match(body,/frus1947v07\/d18[\s\S]*?everyday-occupation\/intimate-relations/)
       if(id==='v4-12')assert.match(body,/basic-html\/page77\.html[\s\S]*?basic-html\/page78\.html/)
       if(id==='v4-63')assert.match(body,/one aircraft carrier, if not two[\s\S]*?hansard\.parliament\.uk\/Commons\/1949-04-26/)
       assert.deepEqual([...body.matchAll(/data-reference="([^"]+)"/g)].map(m=>m[1]),
         cn.flatMap((_,n)=>api.references(id,n).map(r=>r.id+':'+r.at)),id+' '+lang+' linked endnotes')
       const rows=[...body.matchAll(/<div class="lang-block( parallel)?" lang="[^"]+">([\s\S]*?)<\/div>/g)]
       assert.equal(rows.length,cn.length*(other?2:1),path+' column count')
       for(let n=0;n<cn.length;n++){
         const main=rows[n*(other?2:1)]
         assert.equal(main[1],undefined)
         same(decode(main[2]),want[n],id+'/'+n+'/'+lang)
         if(other){
           const second=rows[2*n+1]
           assert.equal(second[1],' parallel')
           same(decode(second[2]),other==='zh'?original[n]:tables[other][id][n],id+'/'+n+'/'+other)
           dualBlocks++
         }else totalBlocks++
       }
       if(!other){
         readerPages++
         count.total+=(body.match(/class="foot-ref"/g)||[]).length
         count.shifted+=(body.match(/data-match="shifted"/g)||[]).length
         count.missing+=(body.match(/data-match="missing"/g)||[]).length
       }
     }
   }
   assert.equal(labelled,123,lang+' published introductions')
   assert.deepEqual(count,{total:1225,shifted:24,missing:5},lang+' visible reference labels')
   footnotes+=count.total
   console.log('Reader rendered:',lang,tables.meta.length,'articles,',count.total,'note buttons')
   for(const scene of trail)for(const [n,cue] of scene.cues.entries()){
     const path='walk/'+scene.id+'/'+n
     const body=draw(path,Theatre)
     assert(body.includes('data-scene="'+scene.id+'"'),path+' scene')
     const label=body.match(/aria-current="step">([^<]*)<\/button>/)
     assert(label,path+' current step')
     same(decode(label[1]),t(cue.name),path+' step')
     if(lang==='zh'&&scene.id==='print'&&!n)assert(body.includes('上墨，试印报头'))
     assert(body.includes('class="forward"'),path+' next')
     checkCaption(path,body,lang)
     for(const [i,decisions] of (extraCaptions[scene.id+'/'+n]||[]).entries()){
       checkCaption(path+'#'+i,draw(path,Theatre,{prefs:{decisions}}),lang)
     }
     scenes++
   }
   const page='read/v1-01/0'
   for(const era of eras)for(const group of era.groups){
     const label=era.id+' / '+group.id+' / '+lang
     const body=draw(page,Companion,{drawer:'map',pin:[era.id,group.id]})
     const detail=body.match(/<div class="power-detail">[\s\S]*?<p>([\s\S]*?)<\/p>/)
     assert(detail,label+' missing map detail')
     same(decode(detail[1]),t(group.fact),label)
     assert(body.includes('data-tool="resume"')&&body.includes('class="map-slot"'),label+' no return')
     pins++
   }
 }
 assert.deepEqual({readerPages,totalBlocks,dualBlocks,footnotes,scenes,pins},
   {readerPages:477,totalBlocks:15123,dualBlocks:20164,footnotes:3675,scenes:198,pins:492})
 assert.equal(captions.size,36,'Check all selectable scenes and documents')
 console.log('Scene quotations:',captions.size,'distinct excerpts across three languages')
 console.log('Static React rendering:',readerPages,'articles,',totalBlocks,'primary and',dualBlocks,'parallel passages,',scenes,'steps,',pins,'map entries')
}
