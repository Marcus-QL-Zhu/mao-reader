import type {ReactNode} from 'react'
import {useInk} from '../model'
import {field,liveSlot,type Line,type Board} from './format'
export type Part<T extends Board['kind']>=Extract<Board,{kind:T}>
export function useDial(k:number,enabled=true):[number,(x:number)=>void]{
 const {choice,setChoice,article}=useInk()
 const id='study-'+field(article.id,liveSlot(article.id,k))
 return [enabled?choice(id,0):0,x=>{if(enabled)setChoice(id,x)}]
}
export function Pick({group,options,label,onChange}:{group:number;options:Line[];label:Line;onChange?:(n:number)=>void}){
 const {t}=useInk()
 const [i,put]=useDial(group)
 return <div className="period-tabs" role="group" aria-label={t(label)}>
   {options.map((o,n)=><button data-dial={group} data-to={n} key={n} aria-pressed={n===i} onClick={()=>{if(n!==i){put(n);onChange?.(n)}}}>{t(o)}</button>)}
 </div>
}
export function Notice({children}:{children:ReactNode}){
 return <div className="study-result" role="status" aria-live="polite">{children}</div>
}
export function Tag({children}:{children:ReactNode}){
 return <span className="case-stamp">{children}</span>
}
