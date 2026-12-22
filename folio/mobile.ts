import {useLayoutEffect} from 'react'

// Keep the breakpoint in sync with base.css, desk.css and mobile.css.
export const compactQuery='(max-width:830px), (max-height:560px) and (orientation:landscape)'
export const compact=()=>matchMedia(compactQuery).matches

export const writable='textarea, input[type="search"], input[type="number"], input[type="text"], input:not([type])'
export function useMobileViewport(){
 useLayoutEffect(()=>{
   const root=document.getElementById('folio')!
   const view=window.visualViewport
   let frame=0
   function adjust(){
     const field=document.activeElement
     const writing=compact()&&field instanceof HTMLElement&&field.matches(writable)
     if(!writing||view&&Math.abs(view.scale-1)>.025){
       delete root.dataset.writing
       root.style.removeProperty('--window-height')
       root.style.removeProperty('--window-top')
       return
     }
     const height=Math.floor(view?.height||window.innerHeight)
     const top=Math.round(view?.offsetTop||0)
     root.style.setProperty('--window-height',height+'px')
     root.style.setProperty('--window-top',top+'px')
     root.dataset.writing=field.closest('#desk')?'desk':'scene'
     const region=field.closest<HTMLElement>('.desk-body, .script-roll, .library')
     if(!region)return
     const r=region.getBoundingClientRect(),f=field.getBoundingClientRect()
     if(f.bottom>Math.min(top+height,r.bottom)-8||f.top<Math.max(top,r.top)+6){
       field.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
     }
   }
   const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(adjust)}
   view?.addEventListener('resize',queue)
   view?.addEventListener('scroll',queue)
   window.addEventListener('resize',queue)
   document.addEventListener('focusin',queue)
   document.addEventListener('focusout',queue)
   return ()=>{
     cancelAnimationFrame(frame)
     view?.removeEventListener('resize',queue)
     view?.removeEventListener('scroll',queue)
     window.removeEventListener('resize',queue)
     document.removeEventListener('focusin',queue)
     document.removeEventListener('focusout',queue)
   }
 },[])
}
