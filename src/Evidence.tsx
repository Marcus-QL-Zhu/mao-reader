import {useState} from 'react'
import {ChevronRight,Check,FileText} from 'lucide-react'
import {L,stories} from './edition'
import {find,passage,type Personal,type T} from './book'
import {chapters} from './lessons'
import {labelsFrom,warDebrief,clauseNotes} from './records'
import {useBook} from './common'
import {hearingLine} from './hearing'
import {summarize} from './bargain'
import {clothLog} from './CaseWork'
import {stages} from './testimony'
import {dayNote} from './life'

export function entries(user:Personal,t:T,includeVillage=true) {
 const items=stories.flatMap(s=>{
   const d=user.stories[s.id]
   if(!d)return []
   const body=[d.memo,...labelsFrom(d,t)]
   if(s.id==='war')body.push(...warDebrief(d,t))
   else for(const [i,a] of chapters[s.id].entries()){
     const o=a.options?.[d.choices[i]]
     if(o)body.push(t(a.title)+' · '+t(o.label))
   }
   if(s.id==='chongqing')body.push(...clauseNotes(d,t))
   if(includeVillage&&s.id==='hunan'&&d.day)body.unshift(...dayNote(d.day,t).slice(1,3))
   if(!body.some(Boolean))return []
   return [{title:t(s.short),body:body.filter(Boolean),where:'scene/'+s.id+'/'+d.act,when:d.when}]
 })
 const quotes=Object.values(user.marks).flatMap(m=>{
   const a=find(m.id)
   if(!a||!m.favorite&&!m.note)return []
   const extract=passage(m.id,m.line,user.lang)
   const cut=Array.from(extract).slice(0,140).join('')
   return [{title:t(a.titles)+' · ¶ '+(m.line+1),body:[m.note,cut+(cut.length<extract.length?'…':'')].filter(Boolean),where:'read/'+m.id+'/'+m.line+'/thread/verdict',when:m.when}]
 })
 return [...items,...quotes].sort((a,b)=>b.when-a.when)
}

export function OtherReading(){
 const {t,user}=useBook()
 const all=entries(user,t,false)
 return <>{all.map(x=><div key={x.where}><a href={'#'+x.where}>{x.title}<ChevronRight size={14}/></a>
 {x.body.slice(0,2).map((v,i)=><blockquote key={i}>{v}</blockquote>)}
 {x.body.length>2&&<details><summary>{t(L('其余记录|More notes|ほかの記録'))} · {x.body.length-2}</summary>{x.body.slice(2).map((v,i)=><p key={i}>{v}</p>)}</details>}
 </div>)}</>
}
export function Evidence({write}:{write:(s:string)=>void}){
 const {t,user}=useBook()
 const [index,turn]=useState(0)
 const p=user.trail
 const all=[...entries(user,t),...stages.flatMap(x=>{
   if(x.id==='verdict')return []
   const body=[p.notes[x.id],...(p.opened[x.id]||[]).flatMap(i=>x.people[i]?[t(x.people[i].caption)]:[])].filter(Boolean)
   if(x.id==='pond'&&p.hearing?.sealed)body.push(hearingLine(p.hearing,t))
   if(x.id==='lease')for(const trial of p.bargains||[])body.push(summarize(trial,t))
   if(x.id==='loan')body.push(...clothLog(p,t))
   return body.length?[{title:t(x.title),where:'thread/'+x.id,body}]:[]
 })]
 const x=all[index]
 if(!x)return <p>{t(L('手记里还没有材料。可以在下方直接写想法，或在选集中标一段话再来。|Your notebook is empty. Write below or return with a bookmarked passage.|まだ手記はない。下に考えを書くか、本文にしおりを付けて戻ろう。'))}</p>
 return <div className="pull-evidence">
 <label><FileText size={16}/>{t(L('选一页手记|Choose a page|手記の頁を選ぶ'))}
 <select value={index} onChange={e=>turn(+e.target.value)}>{all.map((x,i)=><option key={x.where} value={i}>{x.title}</option>)}</select></label>
 <small>{t(L('点一行，夹进社论。保留此刻的文字。|Choose a line to keep with the editorial as it reads now.|行を選ぶと、今の内容のまま社説に挟む。'))}</small>
 <div>{x.body.map((v,i)=>{
   const line=(x.title+'　·　'+v).slice(0,4000)
   const picked=p.notes.evidence===line
   return <button data-cite={i} key={i} aria-pressed={picked} onClick={()=>write(picked?'':line)}>{picked?<Check size={16}/>:<ChevronRight size={16}/>}{v}</button>
 })}</div>
 </div>
}
