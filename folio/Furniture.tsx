import {type ReactNode} from 'react'
import {CornerUpLeft,Map as MapIcon,ArrowUpRight} from 'lucide-react'
import {Chart} from '../src/Chart'
import {ink,palette,color,familyOf,type Era,type Power} from '../src/epochs'
import {useInk} from './model'
import {byDate} from './atlas'
import {type Words,safe} from './catalog'

// A full canvas in the scene and the adjacent atlas share the same projections and dates.
export function atlasChoice(period:string,id:string,first:string,index:number){
 const era=byDate(period)
 const home=era.groups.findIndex(g=>g.id===first)
 const group=era.groups[index]||era.groups[home]||era.groups[0]
 return {era,group,id}
}
export function WallMap({period,initial,name,caption}:{period:string;initial:string;name:string;caption?:Words}){
 const {t,choice,setChoice,open}=useInk()
 const {era,group}=atlasChoice(period,name,initial,choice(name,-1))
 const pick=(p:Power)=>setChoice(name,era.groups.findIndex(g=>g.id===p.id))
 return <div className="wall-map">
  <div className="wall-inset">
   <Chart key={period} era={{...era,title:era.tab}} chosen={group.id} onChange={pick}/>
  </div>
  <div className="wall-key">
   <span>{era.when}</span>
   <i style={{background:color[group.tone]}}/>
   <select value={group.id} aria-label={t('图中各方|Map key|地図の各勢力')} onChange={e=>pick(era.groups.find(g=>g.id===e.currentTarget.value)!)}>
    {era.groups.map(g=><option key={g.id} value={g.id}>{t(g.name)}</option>)}
   </select>
   <button onClick={()=>open('map')}><MapIcon/>{t('图例|Key|凡例')}</button>
  </div>
  <small>{t(caption||'可点地名。色面示势力所及的大致范围，斜线示间接控制或交叠。|Select a place. Colour shows broad influence, hatching overlap or indirect control.|地名を選ぶ。色は大まかな勢力範囲、斜線は重複や間接支配。')}</small>
 </div>
}

export function Recalled({name,label,empty,to,step=0}:{name:string;label:Words;empty:Words;to:number;step?:number}){
 const {t,mem,enter,route,seek}=useInk()
 return <button className={'recalled'+(mem.drafts[name]?' filled':'')} onClick={()=>route.visit===to?seek(step):enter(to,step)}>
   <small>{t(label)} <CornerUpLeft/></small>
   <span>{mem.drafts[name]||t(empty)}</span>
 </button>
}
export function ProofNote({label,by,children}:{label:Words;by?:Words;children:ReactNode}){
 const {t}=useInk()
 return <div className="proof-note">
   <small>{t(label)}</small>
   <div>{children}</div>
   {by&&<strong>{t(by)}</strong>}
 </div>
}
export function InkDesk({heading,children,footer,warm=false}:{heading:Words;children:ReactNode;footer?:ReactNode;warm?:boolean}){
 const {t}=useInk()
 return <div className={'ink-desk'+(warm?' warm':'')}>
  <header>{t(heading)}</header>
  {children}
  {footer&&<footer>{footer}</footer>}
 </div>
}
export function CalendarTag({time,children}:{time:string;children:ReactNode}){
 return <div className="date-over"><b>{time}</b><span>{children}</span></div>
}
