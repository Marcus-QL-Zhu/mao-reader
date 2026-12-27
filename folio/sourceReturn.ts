// A link within the front matter can lead to §1 without changing the hash.
// Keep its button and layout in *that history entry*, not in the notebook.
export type SourceReturn=
 | {kind:'fold';top:number;swap:boolean;expanded:Record<string,boolean>;side:number;scroll:number[]}
 | {kind:'study';top:number;line:number;fromBar?:boolean}
 | {kind:'sketch';top:number;index:number;fromBar?:boolean}

// The fixed reading bar may be used halfway down a long activity.
// Its page position belongs to this visit, including when the target is §1.
export function resumeSheet(sheet:HTMLDetailsElement,top:number){
 const pane=sheet.closest<HTMLElement>('#pages')
 if(!pane)return
 pane.scrollTop+=linkOffset(sheet)-Math.min(Math.max(-sheet.offsetHeight+44,top),pane.clientHeight-44)
 pane.focus({preventScroll:true})
 pane.dispatchEvent(new Event('scroll'))
}

export function focusSheet(sheet:HTMLDetailsElement){
 const summary=sheet.querySelector('summary')
 if(!summary||document.activeElement===summary)return
 summary.dataset.arrival=''
 const clear=()=>{delete summary.dataset.arrival}
 summary.addEventListener('blur',clear,{once:true})
 summary.addEventListener('keydown',clear,{once:true})
 summary.focus({preventScroll:true})
}

export function linkOffset(button:HTMLElement){
 const pane=button.closest('#pages')
 return button.getBoundingClientRect().top-(pane?.getBoundingClientRect().top||0)
}

export function refocusLink(button:HTMLElement|undefined|null,top:number){
 const pane=button?.closest<HTMLElement>('#pages')
 if(!button||!pane)return
 // Preserve the precise position unless the viewport has shrunk in the meantime.
 const y=Math.max(0,Math.min(top,pane.clientHeight-button.offsetHeight))
 pane.scrollTop+=linkOffset(button)-y
 button.focus({preventScroll:true})
 pane.dispatchEvent(new Event('scroll'))
}
