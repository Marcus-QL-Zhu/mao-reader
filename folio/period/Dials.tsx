import type {ReactNode} from 'react'
import {useInk} from '../model'
import {field,type Line,type Board} from './format'
export type Part<T extends Board['kind']>=Extract<Board,{kind:T}>
export function useDial(k:number):[number,(x:number)=>void]{
 const {choice,setChoice,article}=useInk()
 const id='study-'+field(article.id,k)
 return [choice(id,0),x=>setChoice(id,x)]
}
export function Pick({group,options,label,onChange}:{group:number;options:Line[];label:Line;onChange?:(n:number)=>void}){
 const {t}=useInk()
 const [i,put]=useDial(group)
 return <div className="period-tabs" role="group" aria-label={t(label)}>
   {options.map((o,n)=><button data-dial={group} data-to={n} key={n} aria-pressed={n===i} onClick={()=>{if(n!==i){put(n);onChange?.(n)}}}>{t(o)}</button>)}
 </div>
}
// Archive just the outgoing entry. Read the incoming entry from its own
// key, never from the currently displayed slot or another article.
export function useTurnLeaf(row:number){
 const {mem,article,setChoice}=useInk()
 const [current,write]=useDial(1),[,close]=useDial(2)
 const key=(i:number)=>'study-'+field(article.id,3+i)
 return (next:number)=>{
   setChoice(key(row),current)
   write(mem.decisions[key(next)]??0)
   close(0)
 }
}
export function Notice({children}:{children:ReactNode}){
 return <div className="study-result" role="status" aria-live="polite">{children}</div>
}
export function Tag({children}:{children:ReactNode}){
 return <span className="case-stamp">{children}</span>
}
