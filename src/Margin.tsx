import {useState} from 'react'
import {ArrowLeft,ArrowRight,Compass,ChevronDown,MapPin,X} from 'lucide-react'
import {L} from './edition'
import {useBook,SceneImage} from './common'
import {SourceMap} from './Atlas'
import {byDate} from './epochs'
import {hearingLine} from './hearing'
import {summarize} from './bargain'
import {report,play} from './life'
import {clothLog} from './CaseWork'
import {labelsFrom} from './records'
import {stageFor} from './testimony'
import {currentRibbon,dropRibbon,fromText} from './wayback'
import {type Personal,type T,find,go,linkKey} from './book'
import type {Entry} from './marks'

function saved(x:Entry,u:Personal,t:T){
 const [page,key]=x.to.split('/')
 const p=u.trail
 const d=u.stories[key]
 if(page==='village'&&u.stories.hunan?.day)return report(play(u.stories.hunan.day).s,t)
 if(page==='scene'&&d)return d.memo||labelsFrom(d,t).at(-1)
 if(page==='thread'){
  if(p.notes[key])return p.notes[key]
  if(key==='pond'&&p.hearing?.sealed)return hearingLine(p.hearing,t)
  if(key==='lease'&&p.bargains?.length)return summarize(p.bargains.at(-1)!,t)
  if(key==='loan'||key==='raid'){
   const a=clothLog(p,t).at(-1)
   if(a)return a
  }
  if(key==='verdict')return p.notes.evidence
  const stage=stageFor(key)
  if(stage?.people&&p.opened[key]?.length)return p.opened[key].flatMap(i=>stage.people[i]?[t(stage.people[i].caption)]:[]).join(' / ')
 }
}

export function Margin({paths,aid,n}:{paths:Entry[];aid:string;n:number}){
 const {user,t}=useBook()
 const [map,place]=useState<string>()
 const [unfold,open]=useState(false)
 const memo=user.marks[linkKey(aid,n)]?.note
 return <div className="margin-entry">
  <button className="margin-trigger" aria-expanded={unfold} data-memory={n} onClick={()=>open(!unfold)}>
   <Compass size={16}/><span>{t(L('现场|Scene|現場'))}</span>
   <b>{t(paths[0].title)}{paths.length>1?'  +'+(paths.length-1):''}</b>
   <ChevronDown size={15}/>
  </button>
  {unfold&&<div className="margin-list">{paths.map(x=>{
    const v=saved(x,user,t)
    return <div key={x.to} className="margin-path">
     <SceneImage id={x.art} sm/>
     <div>
      <span>{t(x.date)}　·　{t(x.title)}</span>
      <p>{t(x.question)}</p>
      {v&&v!==memo&&<blockquote><b>{t(L('我的记录|My record|私の記録'))}　</b>{v}</blockquote>}
      <div>
        <button data-into={x.to} onClick={()=>fromText(x.to,aid,n)}>{t(L('走进这段经历|Step inside|この場面へ'))}<ArrowRight size={15}/></button>
        {x.map&&<button onClick={()=>place(x.map)}><MapPin size={15}/>{t(L('看地图|Map|地図'))} · {byDate(x.map).when}</button>}
      </div>
     </div>
    </div>
   })}</div>}
  {map&&<SourceMap date={map} onClose={()=>place(undefined)}/>}
 </div>
}

export function BackToBook(){
 const {t}=useBook()
 const point=currentRibbon()
 const [,dismiss]=useState(false)
 if(!point)return null
 const a=find(point.book)
 if(!a)return null
 return <div className="back-book"><div className="wrap">
  <button onClick={()=>{dropRibbon();go(point.from)}}><ArrowLeft size={16}/><b>{t(L('回原段|Back to text|元の段落へ'))}</b><span>{t(a.titles)}</span><b>¶ {point.n+1}</b></button>
  <button aria-label={t(L('收起返回条|Dismiss shortcut|戻り先を閉じる'))} onClick={()=>{dropRibbon();dismiss(v=>!v)}}><X size={16}/></button>
 </div></div>
}
