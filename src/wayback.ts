import {go} from './book'

type Tab={route:string;book:string;n:number;from:string}
let ribbon:Tab|undefined
let scrollMark:{from:string;y:number;extract?:string;top?:number}|undefined
export function fromText(to:string,book:string,n:number){
 const parts=location.hash.slice(1).split('/')
 const from=['read',book,n,...parts.slice(3)].join('/')
 ribbon={route:to,book,n,from}
 const u=new URL(location.href)
 u.hash=from
 try{history.replaceState(history.state,'',u)}catch{}
 go(to)
}
export function currentRibbon(){
 const page=location.hash.slice(1).split('/')[0]
 if(!ribbon||['home','read','library','journal',''].includes(page))return
 return ribbon
}
export function dropRibbon(){ribbon=undefined}
export function beforeReading(from:string,aid:string,n:number){
 const key=aid+'/'+n
 const el=[...document.querySelectorAll<HTMLElement>('[data-extract]')].find(e=>e.dataset.extract===key&&!e.closest('dialog')&&e.offsetWidth&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight)
 scrollMark={from,y:scrollY,extract:el&&key,top:el?.getBoundingClientRect().top}
}
export function arriveAt(target:string){
 if(['home','journal','library'].includes(target.split('/')[0])||!target||target===ribbon?.from)dropRibbon()
 if(!scrollMark||target.startsWith('read/'))return
 const last=scrollMark
 scrollMark=undefined
 if(target!==last.from)return
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(location.hash.slice(1)!==target)return
   const el=last.extract&&[...document.querySelectorAll<HTMLElement>('[data-extract]')].find(e=>e.dataset.extract===last.extract&&!e.closest('dialog')&&e.offsetWidth)
   const y=el&&last.top!==undefined?el.getBoundingClientRect().top+scrollY-last.top:last.y
   window.scrollTo({top:Math.max(0,y),behavior:'instant'})
   if(el)el.focus({preventScroll:true})
 }))
}
