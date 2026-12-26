import './FolioNotes.css'
import {Plus,Check,PenLine,Minus,Eye} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {countBits} from './format'

export function Roster({b}:{b:Part<'roster'>}){
 const {t}=useInk()
 const [bits,put]=useDial(0)
 const selected=b.cards.filter((_,i)=>bits&1<<i)
 return <>
  <div className="study-plate roll">
   <header>{t(b.heading)}<span>{selected.length} / {b.cards.length}</span></header>
   <div className="name-types">{b.cards.map(([who],i)=>
    <button key={i} data-toggle={i} aria-pressed={!!(bits&1<<i)} onClick={()=>put(bits^1<<i)}>{bits&1<<i?<Check/>:<Plus/>}{t(who)}</button>)}</div>
   <div className="legend-print" aria-live="polite">
   {b.lists.map((name,q)=>{
    const members=selected.filter(([, ,flag])=>flag&1<<q)
    return <div key={q}><b>{t(name)}</b>
     <div>{members.length?members.map(([who])=><span key={who}>{t(who)}</span>):'—'}</div></div>
   })}
   </div>
  </div>
  {bits>0&&<Notice>{selected.map(([person,note])=><div key={person}><b>{t(person)}</b>{t(note)}</div>)}
   {selected.length===b.cards.length&&<div><b>{t(b.finish)}</b></div>}</Notice>}
 </>
}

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

export function Restore({b}:{b:Part<'restore'>}){
 const {t}=useInk()
 const [bits,set]=useDial(0),[end,open]=useDial(1)
 return <>
  <div className="study-plate return-type">
   <header>{t(b.heading)}<span>{t('摘意|Paraphrase|要旨')}</span></header>
   <div className="sorts">{b.keys.map((key,i)=>
    <button key={i} data-toggle={i} aria-pressed={!!(bits&1<<i)} onClick={()=>set(bits^1<<i)}>
      {bits&1<<i?<Minus/>:<Plus/>}{t(key)}
    </button>)}</div>
   {b.pages.map(([line,first,second,out],n)=>
    <div className="torn-slip" key={n}>
     <b>〔{n+1}〕 {t(line)}</b>
     {[first,second].map((label,i)=><div key={i}>{(bits&1<<i)?t(label):<i role="img" aria-label={t(b.keys[i])}>　</i>}</div>)}
     {!!end&&bits===3&&<div>{t(out)}</div>}
    </div>)}
   <button className="case-primary" data-reveal="1" disabled={bits!==3&&!end} aria-expanded={!!end} onClick={()=>open(1-end)}>
    {end?<Minus/>:<Eye/>}{t(end?'收起按语|Hide annotations|注記を閉じる':'读编者按语|See annotations|注記を読む')}
   </button>
  </div>
  <Notice>{t(b.compare[bits])}</Notice>
 </>
}
