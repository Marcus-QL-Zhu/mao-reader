import {useLayoutEffect,useRef,useState,type ReactNode} from 'react'
import {ArrowUp,BookOpen} from 'lucide-react'
import {locales,passage,type Lang,type Text} from '../src/book'
import {useInk} from './model'
import './agreement.css'

// The January statement is one long paragraph. The April draft is reproduced
// as note 1 in a different work. Only the short index labels are editorial.
export const articles:[number,Text][]=[
 [11,['战犯','War crimes','戦犯']],
 [16,['宪法','Constitution','憲法']],
 [19,['法统','Legal order','法統']],
 [22,['军队','Forces','軍隊']],
 [39,['官僚资本','Capital','官僚資本']],
 [45,['土地','Land','土地']],
 [48,['条约','Treaties','条約']],
 [50,['政府交接','Transfer','政権移譲']]
]
export const pactTitle=(n:number,l:Lang)=>passage('v4-61',articles[n][0],l)
const order='一二三四五六七八'
export function january(n:number,l:Lang){
 const source=passage('v4-50',0,l)
 const startOf=(i:number)=>source.lastIndexOf(l==='en'?'('+(i+1)+')':'（'+order[i]+'）')
 const start=startOf(n)
 const last=source.indexOf(l==='en'?'.':'。',start)
 return source.slice(start,n===7?last+1:startOf(n+1)).trim()
}
export function pactLines(i:number){
 const start=articles[i][0],end=articles[i+1]?.[0]??57
 return Array.from({length:end-start},(_,index)=>start+index)
}

type Props={at:number;other?:Lang|null;children:ReactNode}
export function Agreement({at,other,children}:Props){
 const {t,lang,read}=useInk()
 const [choice,set]=useState(()=>articles.reduce((a,[n],i)=>at>=n?i:a,-1))
 const grid=useRef<HTMLDivElement>(null)
 const sheet=useRef<HTMLDivElement>(null)
 const moving=useRef(false)
 function show(target:HTMLElement|null,toTop=false){
   if(!target)return
   const pane=target.closest<HTMLElement>('#pages,.desk-body')
   if(!pane)return
   const y=target.getBoundingClientRect().top-pane.getBoundingClientRect().top
   target.focus({preventScroll:true})
   if(toTop||y<0||y>pane.clientHeight*.48)pane.scrollTop+=y-10
   pane.dispatchEvent(new Event('scroll'))
 }
 function pick(i:number){
   moving.current=true
   set(choice===i?-1:i)
 }
 useLayoutEffect(()=>{
   if(!moving.current)return
   // Here a single click can replace two lines with sixteen paragraphs. Pin
   // after the parent reader has restored the anchor it saw before the resize.
   let task=requestAnimationFrame(()=>{task=requestAnimationFrame(()=>{
     moving.current=false
     if(choice<0)show(grid.current,true)
     else show(sheet.current)
   })})
   return ()=>cancelAnimationFrame(task)
 },[choice])
 const back=()=>{
   show(grid.current,true)
   grid.current?.querySelector<HTMLElement>('button[aria-pressed=true]')?.focus({preventScroll:true})
 }
 const languages:Lang[]=other?[lang,other]:[lang]
 const intro=t('一月的八项条件，四月的协定草案。南京政府于四月二十日拒绝签字。|The eight terms of January and the April draft. On April 20 the Nanjing government refused to sign.|一月の八条件と四月の協定案。四月二十日、南京政府は調印を拒否した。')
 const compare=t('逐条对读|Compare by article|条文ごとに対照')
 const reset=t('回到原注|Back to the note|注に戻る')
 const pickAgain=t('另选一条|Choose another article|ほかの条文を選ぶ')
 return <div className="pact">
   <div className="pact-head"><b>1949　·　{compare}</b>{intro}</div>
   <div ref={grid} className="pact-grid" role="group" aria-label={compare} tabIndex={-1}>
     {articles.map(([n,title],i)=><button key={n} type="button" data-pact-at={n} aria-pressed={i===choice}
        aria-label={pactTitle(i,lang)+' · '+t(title)} onClick={()=>pick(i)}><i>{i+1}</i>{t(title)}</button>)}
   </div>
   {choice<0?children:<div className="pact-sheet" ref={sheet} tabIndex={-1} data-pact-choice={choice+1} data-article-start={articles[choice][0]}>
     <div className="pact-line">
       {t('1 月 14 日　·　中共的条件|January 14 · The CPC’s terms|1月14日　·　中国共産党の条件')}
       <button type="button" onClick={()=>pick(choice)}>{reset}</button>
     </div>
     <div className="pact-quote">{languages.map(l=><p key={l} lang={locales[l]}>{january(choice,l)}</p>)}</div>
     <div className="pact-line">
       {t('4 月 15 日　·　最后修正案|April 15 · Final revised draft|4月15日　·　最終修正案')}
     </div>
     <div className="pact-heading">
       {pactTitle(choice,lang)}　·　{t(articles[choice][1])}
       <button type="button" data-locate-pact onClick={()=>read('v4-61',articles[choice][0],true)}>
        <BookOpen/>{t('翻到这一条|Find in book|この条文へ')}
       </button>
     </div>
     {pactLines(choice).slice(1).map(n=><div key={n} data-pact-clause={n}>
       {languages.map(l=><p key={l} lang={locales[l]}>{passage('v4-61',n,l)}</p>)}
     </div>)}
     <div className="pact-line">
       <button type="button" onClick={back}><ArrowUp/>{pickAgain}</button>
       <button type="button" onClick={()=>pick(choice)}>{reset}</button>
     </div>
   </div>}
 </div>
}
