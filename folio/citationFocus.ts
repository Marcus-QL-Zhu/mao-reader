import {useLayoutEffect,useState,type RefObject} from 'react'
import {bookPage} from './model'

// Only scope the tools when the reader has a citation under the reading line.
// The book's own paragraph, URL, map and scroll position stay where they were.
type CurrentQuote={id:string;at:number;control:HTMLButtonElement}
function readingLine(pane:HTMLElement):CurrentQuote|undefined{
 const box=pane.getBoundingClientRect()
 if(!box.width)return
 const y=box.top+Math.min(112,box.height*.28)
 const visible=pane.querySelectorAll<HTMLElement>('.compare-extract>.cited-text:not([hidden])')
 // A note inside a note takes precedence over its parent.
 for(let i=visible.length-1;i>=0;i--){
   const sheet=visible[i],r=sheet.getBoundingClientRect()
   if(r.bottom<=y)continue
   const [id,first]=(sheet.parentElement?.dataset.reference||'').split(':')
   const control=sheet.previousElementSibling as HTMLButtonElement
   if(!control||control.getBoundingClientRect().top>y)continue
   const selected=sheet.querySelector<HTMLElement>(':scope>.pact>.pact-sheet')
   let at=Number(selected?.dataset.articleStart??first)
   const lines=(selected||sheet).querySelectorAll<HTMLElement>(selected?'[data-pact-clause]':'[data-cited-line]')
   for(const row of lines){
     if(row.getBoundingClientRect().top>y)break
     at=Number(row.dataset.pactClause??row.dataset.citedLine)
   }
   if(bookPage(id,at))return {id,at,control}
 }
}

export function useCitationFocus(pages:RefObject<HTMLElement|null>){
 const [current,set]=useState<CurrentQuote>()
 useLayoutEffect(()=>{
   const pane=pages.current!
   let frame=0
   const update=()=>{
     if(frame)return
     frame=requestAnimationFrame(()=>{
       frame=0
       if(!pane.clientWidth)return // preserve the scope under an open mobile drawer
       const next=readingLine(pane)
       set(last=>last?.control===next?.control&&last?.at===next?.at?last:next)
     })
   }
   const resize=new ResizeObserver(update)
   resize.observe(pane);resize.observe(pane.firstElementChild!)
   pane.addEventListener('scroll',update,{passive:true})
   return ()=>{cancelAnimationFrame(frame);pane.removeEventListener('scroll',update);resize.disconnect()}
 },[pages])
 return current
}
