import {useState,useRef,useLayoutEffect} from 'react'
import {ArrowRight,ArrowLeftRight,ChevronDown,CornerUpLeft} from 'lucide-react'
import {find,issued,tables} from '../src/book'
import {includedNote} from '../src/references'
import {readingBreaks} from '../src/readingBreaks'
import {compactQuery} from './mobile'
import {useInk,atText} from './model'
import type {LinkReading} from './annotations'
import type {Point} from './catalog'
import {linkOffset,refocusLink} from './sourceReturn'

// The source blocks stay intact. This fold only presents two passages already in the book.
export function Fold({pair}:{pair:LinkReading}){
 const {lang,t,article,read,route}=useInk()
 const ref=useRef<HTMLDivElement>(null)
 const [shown,unfold]=useState(false)
 const [swap,reverse]=useState(false)
 const [narrow,setNarrow]=useState(false)
 const [expanded,toggle]=useState<Record<string,boolean>>({})
 const opening=useRef<null|{target?:HTMLElement;top?:number}>(null)
 const sides=[{p:[article.id,pair.from] as Point,caption:pair.a},{p:pair.other,caption:pair.b}]
 useLayoutEffect(()=>{
   const from=route.returnTo
   if(from?.kind!=='fold')return
   opening.current=null
   unfold(true)
   reverse(from.swap)
   toggle(from.expanded)
   let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
     ref.current?.querySelectorAll<HTMLElement>('.leaf-text').forEach((node,i)=>{node.scrollTop=from.scroll[i]||0})
     refocusLink(ref.current?.querySelectorAll<HTMLElement>('.leaf-source')[from.side],from.top)
   })})
   return ()=>cancelAnimationFrame(frame)
 },[route])
 useLayoutEffect(()=>{
   if(!shown)return
   const mq=matchMedia(compactQuery)
   const update=()=>setNarrow(mq.matches)
   update()
   mq.addEventListener('change',update)
   return ()=>mq.removeEventListener('change',update)
 },[shown])
 useLayoutEffect(()=>{
   const change=opening.current
   if(!change)return
   let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
    opening.current=null
    const b=change.target||ref.current!,scroller=b.closest('#pages')
    if(!scroller)return
    const y=b.getBoundingClientRect().top-scroller.getBoundingClientRect().top
    // Restore by the tapped line, not a fraction of a header that just changed height.
    if(change.target){
     const next=change.target.matches('.leaf')?change.target.querySelector<HTMLElement>('h3'):change.target
     next?.focus({preventScroll:true})
    }
    scroller.scrollBy(0,y-(change.top??(shown?10:55)))
    scroller.dispatchEvent(new Event('scroll'))
   })
   })
   return ()=>cancelAnimationFrame(frame)
 },[shown,swap,expanded,narrow])
 const fold=(show:boolean)=>{opening.current={};unfold(show);if(!show)toggle({})}
 return <div className="fold" ref={ref} data-unfolded={shown} data-stacked={narrow}>
  <button className="fold-handle" aria-expanded={shown} aria-controls="facing" onClick={()=>fold(!shown)}>
   <span>{t('并读|Read together|読み合わせ')}</span>
   <b>{t(pair.a)}<ArrowLeftRight/>{t(pair.b)}</b>
   <ChevronDown/>
  </button>
  {shown&&<div id="facing">
   <div className="leaves">{(swap?[...sides].reverse():sides).map(({p,caption},index)=>{
    const [id,n]=p,a=find(id)!,note=tables.cn[id][n][0]==='note'||includedNote(id,n)>=0
    const stamp=note?'编者注|Editors’ note (draft)|編者注・試訳':'原文|Draft translation|試訳'
    const name='leaf-'+id+'-'+n,full=!!expanded[name]
    const parts=readingBreaks(atText(p,lang),lang,narrow?(lang==='en'?245:lang==='ja'?106:88):undefined)
    const collapsible=narrow&&parts.length>1
    return <div className="leaf" data-leaf={id+'/'+n} key={id+n}>
     <div className="leaf-head">
      <div className="leaf-meta">{issued(a.date,lang)}　·　{t(stamp)}</div>
      {narrow&&<button className="leaf-other" onClick={()=>{
       const destination=ref.current?.querySelectorAll<HTMLElement>('[data-leaf]')[1-index]
       destination?.querySelector<HTMLElement>('h3')?.focus({preventScroll:true})
       destination?.scrollIntoView({block:'start',behavior:'instant'})
      }}>{t(index?'回前段|First passage|前の段へ':'看后段|Next passage|次の段へ')}<ChevronDown/></button>}
     </div>
     <h3 tabIndex={-1}>{t(caption)}</h3>
     <div className="leaf-text" id={name} tabIndex={narrow?undefined:0} aria-label={t(caption)}>
      {parts.map((text,i)=><span key={i} className="sentence" tabIndex={collapsible&&i===1?-1:undefined} hidden={collapsible&&i>0&&!full}>{text}</span>)}
     </div>
     {collapsible&&<button className="leaf-toggle" aria-expanded={full} aria-controls={name} onClick={e=>{
        const leaf=e.currentTarget.closest<HTMLElement>('.leaf')!
        const text=leaf.querySelector<HTMLElement>('.leaf-text')!
        const scroller=leaf.closest('#pages')!
        const top=e.currentTarget.getBoundingClientRect().top-scroller.getBoundingClientRect().top
        opening.current=full?{target:leaf}:{target:text.children[1] as HTMLElement,top:Math.min(top,scroller.clientHeight*.52)}
        toggle({...expanded,[name]:!full})
     }}>{t(full?'收起本段|Show less|短く表示':'展开本段|Read full passage|段落をすべて読む')}<ChevronDown/></button>}
     <button className="leaf-source" onClick={e=>read(id,n,true,{
       kind:'fold',top:linkOffset(e.currentTarget),side:index,swap,expanded,
       scroll:Array.from(ref.current!.querySelectorAll('.leaf-text'),node=>node.scrollTop)
     })}><span>{t(a.titles)}</span><b>§ {n+1}</b><ArrowRight/></button>
    </div>
   })}</div>
   <div className="leaf-tools">
    <button onClick={()=>{opening.current={};reverse(!swap)}}><ArrowLeftRight/>{t('交换顺序|Swap order|順を入れ替える')}</button>
    <button onClick={()=>fold(false)}><CornerUpLeft/>{t('收起并读|Fold away|閉じる')}</button>
   </div>
  </div>}
 </div>
}
