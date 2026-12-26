// A link within the front matter can lead to §1 without changing the hash.
// Keep its button and layout in *that history entry*, not in the notebook.
export type SourceReturn=
 | {kind:'fold';top:number;swap:boolean;expanded:Record<string,boolean>;side:number;scroll:number[]}
 | {kind:'study';top:number;line:number}
 | {kind:'sketch';top:number;index:number}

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
