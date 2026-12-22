import {useState,useRef,useLayoutEffect} from 'react'
import {ArrowRight,ArrowLeftRight,ChevronDown,CornerUpLeft} from 'lucide-react'
import {find,issued,tables} from '../src/book'
import {includedNote} from '../src/references'
import {useInk,atText} from './model'
import type {LinkReading} from './annotations'
import type {Point} from './catalog'

// The source blocks stay intact. This fold only presents two passages already in the book.
export function Fold({pair}:{pair:LinkReading}){
 const {lang,t,article,read}=useInk()
 const ref=useRef<HTMLDivElement>(null)
 const [shown,unfold]=useState(false)
 const [swap,reverse]=useState(false)
 const opening=useRef(false)
 const sides=[{p:[article.id,pair.from] as Point,caption:pair.a},{p:pair.other,caption:pair.b}]
 useLayoutEffect(()=>{
   if(!opening.current)return
   opening.current=false
   let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
    const b=ref.current!,scroller=b.closest('#pages')
    if(!scroller)return
    const y=b.getBoundingClientRect().top-scroller.getBoundingClientRect().top
    if(shown&&y>36)scroller.scrollBy(0,y-19)
    if(!shown&&y<0)scroller.scrollBy(0,y-75)
    scroller.dispatchEvent(new Event('scroll'))
   })
   })
   return ()=>cancelAnimationFrame(frame)
 },[shown])
 return <div className="fold" ref={ref} data-unfolded={shown}>
  <button className="fold-handle" aria-expanded={shown} aria-controls="facing" onClick={()=>{opening.current=true;unfold(!shown)}}>
   <span>{t('并读|Read together|読み合わせ')}</span>
   <b>{t(pair.a)}<ArrowLeftRight/>{t(pair.b)}</b>
   <ChevronDown/>
  </button>
  {shown&&<div id="facing">
   <div className="leaves">{(swap?[...sides].reverse():sides).map(({p,caption})=>{
    const [id,n]=p,a=find(id)!,note=tables.cn[id][n][0]==='note'||includedNote(id,n)>=0
    const stamp=note?'编者注|Editors’ note (draft)|編者注・試訳':'原文|Draft translation|試訳'
    return <div className="leaf" data-leaf={id+'/'+n} key={id+n}>
     <div className="leaf-meta">{issued(a.date,lang)}　·　{t(stamp)}</div>
     <h3>{t(caption)}</h3>
     <div className="leaf-text" tabIndex={0} aria-label={t(caption)}>{atText(p,lang)}</div>
     <button onClick={()=>read(id,n,true)}><span>{t(a.titles)}</span><b>§ {n+1}</b><ArrowRight/></button>
    </div>
   })}</div>
   <div className="leaf-tools">
    <button onClick={()=>reverse(!swap)}><ArrowLeftRight/>{t('交换顺序|Swap order|順を入れ替える')}</button>
    <button onClick={()=>{opening.current=true;unfold(false)}}><CornerUpLeft/>{t('收起并读|Fold away|閉じる')}</button>
   </div>
  </div>}
 </div>
}
