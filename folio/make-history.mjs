// Companion indexes read directly from the book. Original prototypes remain
// in plans.json for comparison with the chapters that grew out of them.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir='review/history/'
const languages=['zh','en','ja'],file=['index.html','en.html','ja.html']
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const path=(id,n=0)=>'read/'+id+'/'+n
const href=(hash,lang,study='')=>'../../落笔之前·木刻版.html?lang='+lang+(study?'&amp;study='+study:'')+'#'+hash
const label={print:'史料对读|Comparisons|史料の対照',study:'篇首互动|Activities|冒頭の体験',sketch:'篇内图解|Diagrams|本文の図解',scene:'走读现场|Scenes|場面'}
const volume=['第一卷|Vol. I|第一巻','第二卷|Vol. II|第二巻','第三卷|Vol. III|第三巻','第四卷|Vol. IV|第四巻']
export function makeHistory(api,update,web=false){
 const output=web?'folio/web/guide/':dir
 if(update&&web)mkdirSync(output,{recursive:true})
 const {tables,trail,annotations,sketches,studies,themes,topicOf}=api
 const books=tables.meta,byId=new Map(books.map(a=>[a.id,a]))
 const template=readFileSync(dir+'template.html','utf8')
 for(const [k,lang] of languages.entries()){
   const t=term=>{
     const value=(Array.isArray(term)?term:term.split('|'))[k]
     assert(value?.trim(),'Missing '+lang+' index translation for '+term)
     return value
   }
   const anchor=(name,hash,style='',activity='',lc=lang)=>'<a class="'+style+'" href="'+href(hash,lc,activity)+'">'+esc(name)+'</a>'
   const entries=books.map(a=>{
     const {id}=a,activity=studies[id]||sketches[id],pair=annotations[id]
     const state=studies[id]?.print?'print':studies[id]?'study':sketches[id]?'sketch':'scene'
     const [v,s]=pair.scene.split('.'),scene=trail.find(x=>x.id===v)
     const cue=scene.cues[+s]
     if(!activity)assert.equal(cue.at[0],id,id+' missing scene')
     const title=activity?t(activity.title):t(scene.name)+' · '+t(cue.name)
     const subject=themes.find(group=>group.id===topicOf[id])
     const action=pair.lead
     const first=activity?path(id):'walk/'+v+'/'+s
     const go=(name,l,primary=false)=>anchor(name+(primary?' ↗':''),first,primary?'enter':'idiom',activity?id:'',l)
     const spot=(bid,n,text)=>anchor((bid===id?'':t(byId.get(bid).titles)+' · ')+t(text)+' §'+(n+1),path(bid,n),'source')
     const spec=studies[id]
     const refs=spec?spec.sources.map(([n,q])=>spot(id,n,q)):[spot(id,pair.from,pair.a),spot(...pair.other,pair.b)]
     if(!(spec?.sources||[[pair.from],[pair.other[0]===id?pair.other[1]:-1]]).some(([at])=>at===pair.focus[0]))refs.unshift(spot(id,...pair.focus))
     if(spec?.related)refs.push(spot(...spec.related))
     for(const link of (spec?.setup||spec?.print)?.externals||[])refs.push(spot(...link))
     const notes=spec?.model?t('设例|Illustrative case|仮の例'):spec?t('据文对读|Based on the text|本文に沿って'):''
     const alt=['中文','English','日本語'].map((l,i)=>i===k?'':go(l,languages[i])).join(' ')
     const method=t(state==='print'?'展开对读|Compare accounts|読み比べる':state==='study'?'进入互动|Open activity|体験を開く':state==='sketch'?'看图解|Open diagram|図解を見る':'进现场|Enter scene|場面を開く')
     const names=[...a.titles,activity?.title??[...scene.name,...cue.name].join(' '),action,subject.title].join(' ')
     const place='<span>'+'ⅠⅡⅢⅣ'[a.vol-1]+' · '+String(a.order).padStart(2,'0')+'</span><time>'+esc(a.date)+'</time><span class="badge">'+t(label[state])+'</span>'
     const view='<article id="'+id+'" data-vol="'+a.vol+'" data-type="'+subject.id+'" data-state="'+state+'" data-names="'+esc(names)+'">'+
      '<div class="place">'+place+'</div><div class="piece"><h3>'+anchor(t(a.titles),path(id),'open')+'</h3>'+
      '<div class="leaf"><strong>'+esc(title)+'</strong><span>'+esc(t(subject.title))+'</span></div>'+
      '<p>'+esc(t(action))+'</p><div class="sources"><span>'+t('对读|Passages|対照')+'</span>'+refs.join(' ')+'</div></div>'+
      '<div class="visit">'+go(method,lang,true)+'<div>'+alt+'</div><small>'+notes+'</small></div></article>'
     return {id,view,state,vol:a.vol,go,title}
   })
   const count=s=>entries.filter(e=>e.state===s).length
   const states=Object.keys(label)
   assert.deepEqual(states.map(count),[48,92,4,15])
   const summary=states.map(s=>'<button data-state="'+s+'" aria-pressed="false"><i></i>'+t(label[s])+' <b>'+count(s)+'</b></button>').join('')
   const measures=volume.map((name,i)=>{
     const rows=entries.filter(e=>e.vol===i+1)
     return '<button class="volume" data-vol="'+(i+1)+'" aria-pressed="false"><span>'+t(name)+'</span><span class="spine" aria-hidden="true">'+rows.map(e=>'<i data-state="'+e.state+'"></i>').join('')+'</span><b>'+rows.length+'</b></button>'
   }).join('')
   const options=(pairs)=>pairs.map(([id,name])=>'<option value="'+id+'">'+esc(name)+'</option>').join('')
   const modes=options(themes.map(g=>[g.id,t(g.title)+' · '+g.works.length]))
   const menu=options(states.map(s=>[s,t(label[s])+' · '+count(s)]))
   const volumes=options(volume.map((v,i)=>[i+1,t(v)]))
   const top=themes.map(g=>{
     if(g.opening){
       const open=trail.find(v=>v.id===g.opening)
       assert.equal(open?.cues[0].at[0],g.start,g.id+' starting scene')
       return anchor(t(g.title)+' · '+t(open.name),'walk/'+open.id+'/0','idiom')
     }
     const e=entries.find(d=>g.start===d.id)
     return e.go(t(g.title)+' · '+e.title,lang)
   }).join('')
   const locale=['中文','English','日本語'].map((name,i)=>'<a class="lang" href="'+file[i]+'" lang="'+languages[i]+'"'+(i===k?' aria-current="page"':'')+'>'+name+'</a>').join('')
   const all={summary,measures,modes,menu,top,locale,volumes,cards:entries.map(e=>e.view).join('\n')}
   const local=template.replace(/\{\{([^{}]+)\}\}/g,(_,s)=>esc(t(s))).replace(/<!--@(\w+)-->/g,(_,key)=>all[key])
   const result=web?local.replaceAll('../../落笔之前·木刻版.html','../index.html'):local
   assert(!result.includes('undefined'))
   if(web)assert(!result.includes('../../'))
   const dest=output+file[k]
   if(update)writeFileSync(dest,result,'utf8')
   else assert.equal(readFileSync(dest,'utf8')===result,true,web?'Rebuild the web guide with npm run build:woodcut':'Historical index out of date. Run npm run check:woodcut -- --index')
 }
 console.log(web?'Web guide':'Historical register',books.length,'works ×',languages.length,'languages ·',themes.length,'themes · 48 comparisons, 92 activities, 4 diagrams, 15 scenes')
}
