import {useEffect,useState} from 'react'
import {ArrowRight,Check,ChevronLeft,Map,Menu} from 'lucide-react'
import {num,go,type Text} from './book'
import {Sheet,useBook} from './common'
import {L} from './edition'
import {stageFor} from './testimony'
import {SourceMap} from './Atlas'
export type Step={to:string;when:string;name:Text}
const extra=(to:string,when:string,name:string)=>({to,when,name:L(name)})
const chapter=(id:string,when:string)=>({to:'thread/'+id,when,name:stageFor(id)!.title})
export const journey:Step[]=[
 extra('crossing/0','1905','跨海的书页|Pages across the sea|海を渡る本'),
 chapter('mill','1925'),chapter('lease','1926'),chapter('roll','1926'),
 extra('village','1927','一条船，几家的口粮|One boat, several families|一隻の船と家々の食糧'),
 chapter('pond','1927'),chapter('loan','1927'),chapter('raid','1927'),chapter('base','1928'),chapter('council','1934'),
 extra('scene/practice/0','1937','一盏夜校的灯|A night-school lamp|夜学の灯'),
 extra('scene/bertram/0','1937','采访的底稿|Reporter’s notes|取材メモ'),
 extra('scene/war/0','1938','两封隔月的电报|Two telegrams, a month apart|一か月を隔てた二通の電報'),
 extra('scene/yanan/0','1942','台下的人|The audience|客席の人々'),
 extra('scene/chongqing/0','1945','纸上的和平|Peace on paper|紙の上の平和'),
 chapter('land','1948'),chapter('verdict','1949'),
 extra('dispatch/0','1949','另一个观察者|Another observer|もう一人の観察者')
]
export const stepAt=(to:string)=>journey.findIndex(x=>x.to===to||(x.to==='thread/lease'&&to==='thread/lease/table')||(x.to.endsWith('/0')&&(to+'/0'===x.to||to.startsWith(x.to.slice(0,-1)))))
export const trailTitle=L('从厂门到田埂|From mill gate to paddy|工場の門から田の畦へ')
export function useVisit(to:string){
 const {user,set}=useBook()
 useEffect(()=>{if(stepAt(to)>=0&&(to!==user.trail.at||!user.trail.when))set({trail:{...user.trail,at:to,when:Date.now()}})},[to])
}
export function Contents({close,at=''}:{close:()=>void;at?:string}){
 const {t,user}=useBook(),index=stepAt(at||user.trail.at)
 return <Sheet title={t(trailTitle)} onClose={close} extra="contents-sheet">
  <p className="soft">{t(L('可以从任何一站开始。场景会更换人物，手记会跟着你。|Start anywhere. Your role changes along the way. Your notebook travels with you.|どこからでも始められる。役は変わっても手記は持ち歩ける。'))}</p>
  <div className="trip-index">{journey.map(({to,name,when},i)=>{
   const link=i===index&&user.trail.when&&stepAt(user.trail.at)===i?user.trail.at:to
   const done=to==='village'?user.stories.hunan?.day?.moves.length===6:to.startsWith('thread/')?user.trail.resolved.includes(to.slice(7)):user.stories[to.split('/')[1]]?.done
   return <a key={to} href={'#'+link} onClick={close} aria-current={i===index?'step':undefined}><span>{num(i+1)}</span><b>{when}</b>{t(name)}{done?<Check size={16}/>:<ArrowRight size={15}/>}</a>})}</div>
 </Sheet>
}
export function TripBar({to,map,maps,point}:{to:string;map?:string;maps?:string[];point?:string}){
 const {t}=useBook(),index=stepAt(to)
 const [menu,show]=useState(false),[view,see]=useState(false)
 return <div className="trip-bar">
  <button className="trip-menu" onClick={()=>show(true)}><Menu size={17}/>{t(L('行程|Journey|行程'))}　{num(index+1)} / {journey.length}</button>
  {index>0&&<button className="trip-prev" onClick={()=>go(journey[index-1].to)}><ChevronLeft size={14}/>{t(L('前一站|Previous stop|前の場面'))}</button>}
  {map&&<button className="trip-map" onClick={()=>see(true)}><Map size={17}/>{t(L('看当时的局势|Map of power|当時の情勢'))}</button>}
  {menu&&<Contents at={to} close={()=>show(false)}/>}
  {view&&map&&<SourceMap date={map} allowed={maps||[map]} point={point} onClose={()=>see(false)}/>}
 </div>
}
export function Onward({to}:{to:string}){
 const {t}=useBook(),step=journey[stepAt(to)+1]
 return step?<a className="primary" href={'#'+step.to}>{step.when}　{t(step.name)}<ArrowRight size={16}/></a>:null
}
