// Standalone editorial register. Recompute coverage from the reader's actual links on each audit.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir='review/history/'
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cn=s=>Array.isArray(s)?s[0]:s.split('|')[0]
const workPath=(id,n=0)=>'read/'+id+'/'+n
const href=(hash,lang='zh',study='')=>'../../落笔之前·木刻版.html?lang='+lang+(study?'&amp;study='+study:'')+'#'+hash
const anchor=(name,hash,style='',lang='zh',study='')=>'<a class="'+style+'" href="'+href(hash,lang,study)+'">'+esc(name)+'</a>'
const methods={
 '账':'算一笔账','时':'排年月','图':'对照地图','席':'换座位','文':'读两份文书',
 '证':'查证据','路':'通路与运输','声':'听各方说','制':'照章办事','景':'走进现场'
}
export function makeHistory(api,plans,update){
 const {tables,trail,annotations,sketches,studies}=api
 const books=tables.meta
 const labels={study:'新试做',sketch:'篇内图解',scene:'原有现场',plan:'待制作'}
 const byId=Object.fromEntries(books.map(a=>[a.id,a]))
 const figures=trail.flatMap(v=>v.cues.map((cue,i)=>({id:cue.at[0],v,i})))
 const entries=books.map(a=>{
   const {id}=a, scenes=figures.filter(d=>d.id===id), activity=studies[id]||sketches[id]
   const state=studies[id]?'study':sketches[id]?'sketch':scenes.length?'scene':'plan'
   const [type,title,action,effect]=plans[id],pair=annotations[id]
   if(studies[id])assert.equal(title,cn(activity.title),id+' mismatch between reader and draft')
   let launch='',live='先读原文',chips=''
   if(activity){
     launch=workPath(id)
     live=(state==='study'?'试一试':'看图解')+'　'+cn(activity.title)
     chips=studies[id]?(studies[id].model?'设例':'据本文'):''
   }else if(scenes.length){
     const [v,k]=pair.scene.split('.')
     launch='walk/'+v+'/'+k
     live='进现场　'+cn(trail.find(x=>x.id===v).name)
     chips=scenes.length+' 步对读'
   }
   const first=launch||workPath(id)
   const go=(label,lang,primary=false)=>anchor(label+(primary?' ↗':''),first,primary?'enter':'idiom',lang,activity?id:'')
   const spot=([bid,n],text)=>
     anchor((bid===id?'':'《'+cn(byId[bid].titles)+'》 ')+cn(text)+' §'+(n+1),workPath(bid,n),'source')
   const refs=studies[id]?studies[id].sources.map(([n,t])=>spot([id,n],t)):[spot([id,pair.from],pair.a),spot(pair.other,pair.b)]
   const no=String(a.order).padStart(2,'0')
   const view=`<article id="${id}" data-vol="${a.vol}" data-type="${type}" data-state="${state}" data-names="${esc([...a.titles,activity?.title??''].join(' '))}">
  <div class="place"><span>${'ⅠⅡⅢⅣ'[a.vol-1]} · ${no}</span><time>${esc(a.date)}</time><span class="badge">${labels[state]}</span></div>
  <div class="piece"><h3>${anchor(cn(a.titles),workPath(id),'open')}</h3>
  <div class="leaf"><strong>${state==='study'?'试做':'构想'}　${esc(title)}</strong><span>${methods[type]}</span></div>
  <p>${esc(action)}</p><p class="note">${esc(effect)}</p>
  <div class="sources"><span>${state==='study'?'互动出处':'篇前对读'}</span>${refs.join(' ')}</div></div>
  <div class="visit">${go(live,'zh',true)}
  <div>${go('EN','en')} ${go('日本語','ja')}</div><small>${chips}</small></div>
 </article>`
   return {view,state,type,vol:a.vol,id,title}
 })
 const count=(where)=>entries.filter(where).length
 const keyN=k=>count(e=>e.state===k)
 const summary=Object.keys(labels).map(k=>'<button data-state="'+k+'" aria-pressed="false"><i></i>'+labels[k]+' <b>'+keyN(k)+'</b></button>').join('')
 const measures=[1,2,3,4].map(vol=>{
   const part=entries.filter(e=>e.vol===vol)
   return '<button class="volume" data-vol="'+vol+'" aria-pressed="false"><span>第'+'一二三四'[vol-1]+'卷</span><span class="spine" aria-hidden="true">'+part.map(e=>'<i data-state="'+e.state+'"></i>').join('')+'</span><b>'+part.filter(e=>e.state!=='plan').length+' / '+part.length+'</b></button>'
 }).join('')
 const modes=Object.keys(methods).map(k=>'<option value="'+k+'">'+methods[k]+' · '+count(e=>e.type===k)+'</option>').join('')
 const top=entries.filter(e=>e.state==='study').map(e=>anchor(e.title,workPath(e.id),'','zh',e.id)).join('')
 const all={summary,measures,modes,top,cards:entries.map(e=>e.view).join('\n')}
 const result=readFileSync(dir+'template.html','utf8').replace(/<!--@(\w+)-->/g,(_,k)=>all[k])
 assert(!result.includes('undefined'))
 const dest=dir+'index.html'
 if(update)writeFileSync(dest,result,'utf8')
 else assert.equal(readFileSync(dest,'utf8')===result,true,'Historical index out of date. Run npm run check:woodcut -- --index')
 console.log('Historical register',entries.length,'works ·',entries.length-keyN('plan'),'direct ·',keyN('plan'),'proposed')
}
