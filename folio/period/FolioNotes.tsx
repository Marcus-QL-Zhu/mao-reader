import './FolioNotes.css'
import {Plus,Check,PenLine,Minus,Eye} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {countBits} from './format'

function Day({b,q}:{b:Part<'diary'>;q:number}){
 const {t}=useInk(),[n]=useDial(q)
 const [date,choices]=b.days[q]
 const [,line,gained]=choices[n]
 return <div className="diary-row">
  <div><PenLine/>{t(date)}</div>
  <Pick group={q} options={choices.map(row=>row[0])} label={date}/>
  <div aria-live="polite">{t(line)}{gained>0&&<strong>＋ {b.marks.filter((_,i)=>gained&1<<i).map(x=>t(x)).join(' · ')}</strong>}</div>
 </div>
}
export function Diary({b}:{b:Part<'diary'>}){
 const {t}=useInk()
 const [a]=useDial(0),[c]=useDial(1),[d]=useDial(2)
 const score=b.days.reduce((bits,[,events],i)=>bits|events[[a,c,d][i]][2],0)
 return <>
  <div className="study-plate daybook">
   <header>{t(b.heading)}<span>{countBits(score)} / {b.marks.length}</span></header>
   {b.days.map((_,i)=><Day key={i} b={b} q={i}/>)}
  </div>
  <Notice><div className="diary-summary">{b.marks.map((w,i)=>
   <span data-signed={!!(score&1<<i)} key={i}>{score&1<<i?<Check/>:<Minus/>}{t(w)}</span>)}</div>
   {t(b.verdict[countBits(score)])}</Notice>
 </>
}
