// Run the same TypeScript as the client, without a server, browser or network.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import fs from 'node:fs'
import {build} from 'esbuild'
const bundle=await build({stdin:{contents:[
  'export * from "./src/epochs"','export * from "./src/edition"','export * from "./src/testimony"',
  'export * from "./src/hearing"','export * from "./src/marks"','export * from "./src/bargain"','export * from "./src/life"','export * from "./src/lessons"','export * from "./src/book"',
  'export {walkPath,openGround} from "./src/walk"','export {porch} from "./src/hamlet"',
  'export {vocabulary,period} from "./src/context"'
].join('\n'),resolveDir:process.cwd(),loader:'ts'},platform:'node',format:'cjs',bundle:true,write:false})
const mod={exports:{}}
new Function('module','exports','require',bundle.outputFiles[0].text)(mod,mod.exports,createRequire(import.meta.url))
const m=mod.exports
const load=name=>JSON.parse(fs.readFileSync('public/texts/'+name+'.json','utf8'))
m.tables.meta=load('index')
for(const key of ['zh','en','ja'])for(let i=1;i<=4;i++)Object.assign(m.tables[key==='zh'?'cn':key],load(key+i))
const t=x=>assert.ok(Array.isArray(x)&&x.length===3&&x.every(a=>typeof a==='string'&&a.trim()),JSON.stringify(x))
const unique=ids=>assert.equal(ids.length,new Set(ids).size,ids.join(' / '))
const ref=k=>assert.ok(m.sourceBook[k]?.[0].startsWith('https://'),k)
const anchor=pin=>{if(pin)for(const l of ['zh','en','ja'])assert.ok(m.passage(pin[0],pin[1],l)?.trim(),pin.join('/'))}
for(const [k,entry] of Object.entries(m.sourceBook)){ref(k);t(entry[1]);new URL(entry[0])}
let groups=0,locations=0,routes=0,areas=0,words=0
assert.equal(m.eras.length,16)
unique(m.eras.map(e=>e.id))
for(const e of m.eras){
  unique(e.groups.map(g=>g.id))
  if(e.start)assert.ok(e.groups.some(g=>g.id===e.start),e.id+' '+e.start)
  t(e.summary);t(e.title);t(e.tab)
  for(const g of e.groups){
    groups++;assert.ok(m.color[g.tone],e.id+' '+g.id)
    t(g.fact);t(g.title);t(g.stake);t(g.name)
    assert.ok(g.links.length>0,g.id)
    for(const k of g.links)ref(k)
    for(const k of g.places){locations++;t(m.towns[k].name);assert.ok(m.towns[k].at.every(Number.isFinite),k)}
    if(g.fields)for(const d of g.fields){areas++;assert.ok(!d.includes('NaN')&&!d.includes('undefined')&&d.length>8)}
    anchor(g.related)
    const [r,gc,b]=m.color[g.tone].slice(1).match(/../g).map(x=>parseInt(x,16))
    switch(m.familyOf(g)){
     case 'communist':case 'resistance':assert.ok(r>gc*1.7&&r>b*1.7,g.id);break
     case 'warlord':assert.ok(r>gc&&gc>b,g.id);break
     case 'foreign':assert.ok(b>gc&&gc>r,g.id);break
    }
  }
  for(const l of e.lines){
    routes++;assert.ok(l.points.length>=2&&l.points.every(pt=>pt.every(Number.isFinite)),l.owner)
    if(l.label)t(l.label)
  }
}
for(const id of ['cpc','redArmy','soviet'])assert.equal(m.tones[id][0],'communist')
for(const id of ['eighth','fifth','army','battle'])assert.equal(m.tones[id][0],'resistance')
unique(['eighth','fifth','army','battle','cpc'].map(k=>m.color[k]))
for(const [a,b] of [['jun26','jan27'],['apr38','may38']])assert.deepEqual(m.byDate(a).area,m.byDate(b).area)
for(const a of m.tables.meta){
  const intro=m.period(a)
  t(intro.text);assert.ok(m.find(intro.related))
  const all=m.vocabulary(a)
  for(const w of all){words++;t(w.name);t(w.definition);anchor([a.id,w.at])}
}
unique(m.stages.map(e=>e.id));assert.equal(m.stages.length,10)
for(const q of m.stages){
 for(const k of ['title','time','place','object','premise','ask','after','stamp','document','question','nextName'])t(q[k])
 assert.equal(m.byDate(q.map).id,q.map)
 assert.ok(fs.existsSync('public/art/'+q.art+'.webp'),q.id)
 if(q.next.startsWith('thread/'))assert.ok(m.stageFor(q.next.slice(7)))
 q.sources.forEach(ref);q.traces.forEach(anchor)
 for(const w of q.people){t(w.caption);t(w.label);t(w.reply);anchor(w.trace);if(w.ref)ref(w.ref)}
}
for(const s of m.stories){
 for(const a of m.chapters[s.id]){
  t(a.title);t(a.body);if(a.ask)t(a.ask);if(a.ref)ref(a.ref)
  for(const option of a.options||[]){t(option.label);t(option.response)}
  anchor([a.aid||s.aid,a.at])
 }
}
console.log('Archive and atlas:',m.stages.length,'decision scenes,',m.eras.length,'dates,',groups,'group entries,',areas,'area shapes,',locations,'place links,',routes,'routes,',words,'in-text vocabulary links.')
let margins=0
for(const [id,places] of Object.entries(m.doorways)){
 assert.ok(m.starts[id])
 for(const [i,entries] of Object.entries(places)){
  anchor([id,Number(i)])
  for(const b of entries){
   t(b.title);t(b.date);t(b.question)
   assert.ok(fs.existsSync('public/art/'+b.art+'-sm.webp'))
   if(b.map)assert.ok(m.eras.some(e=>e.id===b.map))
   margins++
  }
 }
}
console.log('Return paths:',margins,'links in',Object.keys(m.starts).length,'works at',Object.values(m.doorways).reduce((a,v)=>a+Object.keys(v).length,0),'paragraphs.')
let paths=0
for(const a of m.stops)for(const b of m.stops){
 const path=m.walkPath(m.porch[a],m.porch[b]);paths++
 assert.ok(path.length&&path.every(pt=>m.openGround(...pt)),a+' -> '+b)
}
let cases=0
for(const role of [0,1])for(const stock of Array.from({length:39},(_,i)=>i))for(const contract of [true,false])for(const rule of [0,-1,1,2]){
 const s={...m.initial(role),contract,store:stock}
 const x=m.market(s,rule)
 assert.equal(x.store+x.local+x.shipped,stock)
 assert.equal(x.short+x.local,9);assert.equal(x.away+x.shipped,14)
 assert.ok(Object.values(x).every(n=>Number.isInteger(n)&&n>=0))
 assert.equal(x.price,x.store<8?2:1)
 assert.equal(x.wages,contract&&x.shipped>0?5:0)
 if(rule===2)assert.ok(x.store>=Math.min(Math.max(0,stock-9),8))
 if(rule===-1)assert.equal(x.shipped,0)
 cases++
}
let seed=26051927
const next=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const done=new Set()
for(let i=0;i<12000;i++){
 const year={family:i%2,moves:[]}
 let state=m.initial(year.family)
 for(let j=0;j<6;j++){
   const choices=m.possible(state)
   const a=choices[next(choices.length)],move={job:a.job,n:next(a.limit)+1}
   done.add(a.job);year.moves.push(move)
   const result=m.act(state,move)
   state=result.after
   assert.equal(state.clock,j+1)
   for(const k of ['cash','grain','debt','store','future'])assert.ok(Number.isInteger(state[k])&&state[k]>=0)
   assert.ok(state.store<=38)
   if(j===5)assert.ok(state.cash===0||state.debt===0)
 }
 assert.deepEqual(m.play(year).s,state)
 assert.equal(m.possible(state).length,0)
}
assert.equal(done.size,Object.keys(m.names).length)
assert.ok(!m.validDay({family:0,moves:[{job:'buy',n:300}]}))
assert.ok(!m.validDay({family:1,moves:[{job:'bill',n:1}]}))
assert.ok(!m.validPath({...m.emptyPath(),harvest:39}))
assert.ok(m.validPath({...m.emptyPath(),harvest:48}))
console.log('Village:',paths,'walkable connections,',cases,'noon balances, 12,000 reproducible six-action days,',done.size,'actions.')
let deals=0
const results=new Set()
for(let door=0;door<5;door++)for(const use of m.purse)for(const asked of [true,false])for(const enforced of [true,false])for(const self of [true,false]){
 const d={door,use,asked,self,enforced}
 assert.ok(m.validDeal(d))
 const b=m.bargain(d)
 assert.equal(b.cash+b.spent+b.pledged,1)
 assert.equal(b.pledged,use==='deposit'?1:0)
 assert.equal(b.spent,use==='share'||use==='appeal'?1:0)
 if(b.rent!=null)assert.equal(b.left+b.rent,10)
 else assert.equal(b.left,null)
 if(!asked&&use==='share')assert.equal(b.result,'chen')
 if(use==='deposit')assert.equal(b.result,'higher')
 if(use==='keep')assert.equal(b.result,'seng')
 if(asked&&use==='share')assert.equal(b.result,self?'farm':'old')
 if(use==='appeal')assert.equal(b.result,enforced?'backed':'seng')
 t(m.findings(d))
 for(const lang of ['en','zh','ja'])assert.ok(!m.summarize(d,m.trans(lang)).includes('undefined'))
 results.add(b.result)
 deals++
}
assert.equal(results.size,6)
assert.ok(!m.validPath({...m.emptyPath(),bargains:[{use:'cash'}]}))
assert.ok(!m.validPath({...m.emptyPath(),draft:{}}))
console.log('Lease:',deals,'combinations,',results.size,'distinct outcomes, balanced grain and deposit, 3 languages.')
const rulings=new Set()
let bills=0
for(const by of [0,1,2])for(let bill=0;bill<16;bill++){
 const entry={by,bill,sealed:true}
 if(by===2&&bill!==15){
  assert.ok(!m.validHearing(entry));continue
 }
 bills++
 assert.ok(m.validHearing(entry))
 assert.ok(m.validPath({...m.emptyPath(),hearing:entry}))
 const j=m.judgement(entry)
 assert.equal(j.count,bill.toString(2).split('1').length-1)
 assert.equal(j.watered,by!==2&&j.count>=3)
 assert.equal(j.outcome==='clear',by!==2&&bill===11)
 for(const lang of ['en','zh','ja'])assert.ok(m.hearingLine(entry,m.trans(lang)).length>30)
 rulings.add(j.outcome)
}
assert.equal(rulings.size,5)
for(const bad of [null,'',{},12,{by:0,bill:-1,sealed:false},{by:3,bill:15,sealed:1},{by:0,bill:16,sealed:true}])assert.ok(!m.validPath({...m.emptyPath(),hearing:bad}))
console.log('Pond hearing:',bills,'orders,',rulings.size,'outcomes, 3 languages.')
const luminance=hex=>[1,3,5].reduce((sum,k,i)=>{
 const v=parseInt(hex.slice(k,k+2),16)/255
 return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
},0)
const contrast=(a,b)=>(luminance(a)+.05)/(luminance(b)+.05)
const ratios=Object.values(m.ink).flatMap(c=>['#fcf3dc','#f1eadb','#ffffff'].map(bg=>contrast(bg,c)))
assert.ok(Math.min(...ratios)>=4.5)
unique(Object.keys(m.palette).map(id=>m.pin[id]))
console.log('Atlas legend:',Object.keys(m.pin).length,'different symbols,',Object.keys(m.ink).length,'label colours. Minimum contrast on paper',Math.min(...ratios).toFixed(2))
