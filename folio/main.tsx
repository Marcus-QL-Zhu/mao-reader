import {createRoot} from 'react-dom/client'
import {useCallback,useRef,useState,useEffect,useLayoutEffect} from 'react'
import {boot,locales,loadTranslation,find,linkKey,getUser,trans,tables,type Lang,type Saved} from '../src/book'
import {brand,collection} from '../src/edition'
import {AppContext} from '../src/common'
import {trail,translate,phase,restAt,stops,safe,type Point} from './catalog'
import {key,ink,getMemory,getRoute,pathAt,pathOn,normalMemory,secondLanguage,type Column,type Memory,type Route,type Ink,type Drawer,type NoteVariant} from './model'
import {Top,Companion} from './Cabinet'
import {Reader} from './Reader'
import {Theatre} from './Theatre'
import {audio} from './sound'
import type {SourceReturn} from './sourceReturn'
import './base.css'
import './stage.css'
import './plates.css'
import './objects.css'
import './desk.css'
import './reading.css'
import './after.css'
import {compact,compactQuery,useMobileViewport} from './mobile'
import './mobile.css'
import {FrontCover} from './FrontCover'
import {sketches} from './Sketches'

const atCover=()=>!location.hash||location.hash==='#cover'

// A hosted reader only needs one translation at a time. A parallel view
// always pairs that translation with Chinese. Keep the previous page visible
// while fetching a new draft, including when the network is unavailable.
const loaded=new Set<Lang>(['zh'])
const draftFor=(m:Memory)=>m.lang==='zh'?secondLanguage('zh',m)||'zh':m.lang
const fetchDraft=async(l:Lang)=>{
 if(!loaded.has(l)){
   await loadTranslation(l)
   loaded.add(l)
 }
}
const missingDraft='译稿暂时未能载入，请重试。|Could not load the translation. Please try again.|訳文を読み込めません。もう一度お試しください。'

function App({initial,failed}:{initial:Memory;failed:boolean}){
 useMobileViewport()
 const [mem,change]=useState(initial)
 const pending=useRef(0)
 const [fetching,busy]=useState(false)
 const [oldUser]=useState(getUser)
 const [cover,setCover]=useState(atCover)
 const [route,move]=useState(()=>{
   const r=getRoute(location.hash.slice(1)||mem.last,mem)
   if(r.mode==='read'&&history.state?.returnStudy&&find(history.state.returnStudy))r.returnStudy=history.state.returnStudy
   if(r.mode==='read'&&!r.at&&!r.returnStudy&&new URLSearchParams(location.search).get('study')===r.id)return {...r,tryPage:true,fraction:0,column:undefined}
   return r
 })
 const [line,select]=useState(route.at)
 const [drawer,drawerTo]=useState<Drawer>('')
 const [mapFocus,mapAt]=useState<[string,string]>()
 const [note,single]=useState<Point>([route.id,route.at])
 const [variant,caution]=useState<NoteVariant>()
 const [live,audible]=useState(false)
 const [alert,print]=useState('')
 const [blocked,warn]=useState(false)
 const timeout=useRef(0),saveJob=useRef(0)
 const current=useRef(mem),here=useRef(route)
 // A narrow companion covers the page. Back dismisses that one layer.
 const mobileLayer=useRef(false)
 // A dismissal and a return from a source can both pop back to the very
 // same URL. Only the latter should reposition the study or comparison.
 const closingLayerAt=useRef<string|null>(null)
 function dropLayer(){
   if(!mobileLayer.current||!history.state?.woodcut)return
   closingLayerAt.current=location.hash
   mobileLayer.current=false
   history.back()
 }
 const trigger=useRef<HTMLElement|null>(null)
 const previousDrawer=useRef<Drawer>('')
 useLayoutEffect(()=>{
   if(previousDrawer.current&&!drawer){
     const from=trigger.current
     if(from?.isConnected&&from.getClientRects().length)from.focus({preventScroll:true})
     trigger.current=null
   }
   previousDrawer.current=drawer
 },[drawer])
 useLayoutEffect(()=>{
   if(!drawer)return
   const media=matchMedia(compactQuery)
   const resize=()=>{
     if(!media.matches){
       // Drop only the temporary history entry. Keep the same map beside the now visible book.
       dropLayer()
       return
     }
     if(!mobileLayer.current){
       try{history.pushState({woodcut:drawer},'',location.href);mobileLayer.current=true}catch{}
     }
     if(!document.activeElement?.closest('#desk'))document.querySelector<HTMLElement>('#desk .close')?.focus({preventScroll:true})
   }
   media.addEventListener('change',resize)
   return ()=>media.removeEventListener('change',resize)
 },[drawer])
 const dismiss=()=>{
   drawerTo('')
   dropLayer()
 }
 const show=(d:Drawer)=>{
   if(!d){dismiss();return}
   change(current.current)
   if(!drawer&&document.activeElement instanceof HTMLElement)trigger.current=document.activeElement
   if(mobileLayer.current||compact()){
    try{
     const state={woodcut:d}
     if(mobileLayer.current)history.replaceState(state,'',location.href)
     else history.pushState(state,'',location.href)
     mobileLayer.current=true
    }catch{/* The companion close button also works on restricted file URLs. */}
   }
   drawerTo(d)
 }
 const visit=trail[route.visit],cue=visit.cues[route.cue]
 const article=find(route.id)!
 const lang=mem.lang,t=translate(lang)
 const flush=useCallback(()=>{
   window.clearTimeout(saveJob.current);saveJob.current=0
   try{localStorage.setItem(key,JSON.stringify(current.current))}catch{warn(true)}
 },[])
 const stage=(p:Partial<Memory>,silent=false)=>{
   const next={...current.current,...p}
   current.current=next
   if(!silent)change(next)
   if(!saveJob.current)saveJob.current=window.setTimeout(()=>{saveJob.current=0;flush()},250)
 }
 const notify=(s:string)=>{print(s);clearTimeout(timeout.current);timeout.current=window.setTimeout(()=>print(''),2600)}
 function writeHash(path:string,replace:boolean,origin?:SourceReturn){
   if(origin&&!mobileLayer.current&&here.current.mode==='read'){
     // Following a primary source is a real navigation even when the current
     // fold and the first paragraph both live at #read/.../0.
     try{
       history.replaceState({fromPage:location.hash,origin},'',location.href)
       history.pushState({toPassage:'#'+path,returnStudy:origin.kind==='sketch'||origin.kind==='study'?here.current.id:undefined},'','#'+path)
       return
     }catch{/* Fall through to ordinary hash navigation for restricted file URLs. */}
   }
   if(mobileLayer.current&&history.state?.woodcut){
    if(!replace){
      if(location.hash==='#'+path){dismiss();return}
      mobileLayer.current=false
      try{history.replaceState(null,'','#'+path);return}catch{}
    }else if(location.hash!=='#'+path){
      try{history.replaceState(history.state,'','#'+path);return}catch{}
    }
   }
   if(location.hash==='#'+path)return
   try{if(replace)history.replaceState(history.state?.returnStudy?{returnStudy:history.state.returnStudy}:null,'','#'+path);else history.pushState(null,'','#'+path)}
   catch{if(replace)location.replace('#'+path);else location.hash=path}
 }
 const commit=(r:Route,policy:'push'|'replace'|'pop'='push',origin?:SourceReturn)=>{
   setCover(false)
   const walk=r.mode==='walk'
   const last=walk?pathOn(r.visit,r.cue):pathAt(r.id,r.at)
   const m=current.current
   if(policy!=='pop')writeHash(last,policy==='replace',origin)
   if(walk)stage({last,point:r.visit,moments:{...m.moments,[trail[r.visit].id]:r.pos}})
   else stage({last,read:r.id,study:r.tryPage?r.id:undefined,focus:r.fraction,column:r.column,spots:{...m.spots,[r.id]:{id:r.id,line:r.at,when:Date.now()}}})
   here.current=r
   move(r);select(r.at)
   if(policy!=='replace')drawerTo('')
 }
 const progress=(position:number)=>{
   const r=here.current
   if(r.mode!=='walk'||r.visit!==0)return
   const n=phase(position)
   if(n!==r.cue){
     const [id,at]=trail[0].cues[n].at
     commit({...r,id,at,cue:n,pos:position},'replace')
   }else{
    here.current={...r,pos:position}
    stage({moments:{...current.current.moments,chair:position}},true)
   }
 }
 const focus=(at:number,fraction:number,column?:Column)=>{
   const r=here.current
   if(r.mode!=='read'||!tables.cn[r.id]?.[at])return
   const last=pathAt(r.id,at)
   const prev=current.current.spots[r.id]
   if(prev?.line!==at||current.current.last!==last){
    select(at)
    writeHash(last,true)
   }
   const openSheet=sketches[r.id]?document.querySelector<HTMLElement>('#reading-plate[open]'):
     !at&&fraction<0?document.querySelector<HTMLElement>('#deskwork[open]'):null
   const pane=openSheet?.closest('#pages')?.getBoundingClientRect(),bounds=openSheet?.getBoundingClientRect()
   const inStudy=pane&&bounds&&bounds.top<pane.bottom&&bounds.bottom>pane.top+28
   stage({last,read:r.id,study:inStudy?r.id:undefined,focus:fraction,column,spots:{...current.current.spots,[r.id]:{id:r.id,line:at,when:Date.now()}}},true)
 }
 const toCover=()=>{
   if(!atCover())writeHash('cover',false)
   change(current.current)
   setCover(true)
   drawerTo('')
   audible(false)
 }
 const resume=()=>{
   const m=current.current,r=getRoute(m.last,m)
   if(r.mode==='read'&&m.study===r.id&&(!r.at||sketches[r.id]))r.tryPage=true
   commit(r)
 }
 const enter=(n:number,at?:number,from?:number)=>{
   const reader=here.current
   if(from!==undefined&&reader.mode==='read'&&tables.cn[reader.id]?.[from]){
    const id=reader.id
    stage({read:id,spots:{...current.current.spots,[id]:{id,line:from,when:Date.now()}},focus:0,column:undefined},true)
    writeHash(pathAt(id,from),true)
   }
   const i=safe(n,0,trail.length-1)
   const m=current.current
   const s=trail[i],saved=m.moments[s.id]||0,v=i?saved:restAt(saved)
   const j=at===undefined?(i===0?phase(v):v):safe(at,0,s.cues.length-1)
   const [id,a]=s.cues[j].at
   commit({mode:'walk',id,at:a,fraction:0,visit:i,cue:j,pos:i===0?(at===undefined?v:stops[j]):j})
 }
 const seek=(n:number)=>{
   const j=safe(n,0,visit.cues.length-1)
   const [id,a]=visit.cues[j].at
   if(mobileLayer.current&&compact()){dismiss();return}
   commit({...route,id,at:a,cue:j,pos:route.visit?j:stops[j]},mobileLayer.current?'push':'replace')
 }
 const read=(target?:string,n?:number,exact=false,origin?:SourceReturn)=>{
   const ref=route.mode==='walk'&&!target?document.querySelector<HTMLElement>('.frame[data-passage]')?.dataset:undefined
   const id=target||ref?.workId||route.id
   if(ref)n=Number(ref.passage)
   if(!find(id))return
   const m=current.current
   const at=n??(route.mode==='walk'&&!target?route.at:m.spots[id]?.line||0)
   const next=getRoute(pathAt(id,at),m)
   if(origin?.kind==='sketch'||origin?.kind==='study')next.returnStudy=route.id
   commit(n===undefined?next:{...next,fraction:(exact||ref)&&!at ? .0001:0,column:undefined},'push',origin)
 }
 const tryPage=(id:string)=>{if(find(id))commit({...getRoute(pathAt(id,0),current.current),fraction:0,column:undefined,tryPage:true})}
 const back=()=>{const v=here.current;enter(v.visit,current.current.moments[trail[v.visit].id]===undefined?v.cue:undefined)}
 // Build the patch again at completion so that a note, position or decision
 // made during a fetch cannot be overwritten by an older snapshot.
 const changeReading=(update:(m:Memory)=>Partial<Memory>)=>{
   const attempt=++pending.current
   const m=current.current,l=draftFor({...m,...update(m)})
   const finish=()=>{
     if(attempt!==pending.current)return
     busy(false)
     const patch=update(current.current)
     if(patch.lang&&location.search.includes('lang='))try{
       const u=new URL(location.href)
       u.searchParams.delete('lang')
       history.replaceState(history.state,'',u)
     }catch{}
     stage(patch)
   }
   if(loaded.has(l)){finish();return}
   busy(true)
   void fetchDraft(l).then(finish).catch(()=>{
     if(attempt===pending.current){busy(false);notify(t(missingDraft))}
   })
 }
 const langTo=(l:Lang)=>changeReading(()=>({lang:l}))
 const setChoice=(k:string,n:number)=>{
   const patch=(m:Memory)=>({decisions:{...m.decisions,[k]:n}})
   if(k==='pair')changeReading(patch)
   else stage(patch(current.current))
 }
 const patch=(p:Partial<Memory>)=>{
   if(p.dual!==undefined){changeReading(()=>p);return}
   // Imports merge existing choices. The display language may need a download.
   const pair=p.decisions?.pair,prior=current.current.decisions.pair
   if(pair!==undefined&&pair!==prior&&p.decisions){
     const decisions={...p.decisions}
     if(prior===undefined)delete decisions.pair
     else decisions.pair=prior
     stage({...p,decisions})
     setChoice('pair',pair)
   }else stage(p)
 }
 useEffect(()=>{if(failed)notify(translate(initial.lang)(missingDraft))},[])
 const toggleMark=(id:string,at:number,p?:Partial<Saved>)=>{
   const k=linkKey(id,at),marks={...current.current.marks}
   const old=marks[k]||{id,line:at,favorite:false,note:''}
   const v={...old,...(p||{favorite:!old.favorite}),when:Date.now()}
   if(!v.favorite&&!v.note)delete marks[k];else marks[k]=v
   stage({marks})
 }
 const open=(d:Drawer)=>{mapAt(undefined);show(d===drawer?'':d)}
 const inspectMap=(era:string,group:string)=>{mapAt([era,group]);show('map')}
 const examine=(p:Point,issue?:NoteVariant)=>{single(p);caution(issue);show('note')}
 const sources=(p:Point=[route.id,route.mode==='walk'?route.at:line])=>{single(p);show('sources')}
 const full=()=>{void (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>notify(t('无法切换全屏|Fullscreen unavailable|全画面は使えません')))}
 useLayoutEffect(()=>{
   const onPop=(e:PopStateEvent)=>{
    const closed=closingLayerAt.current
    closingLayerAt.current=null
    if(closed===location.hash&&!e.state?.woodcut)return
    if(e.state?.woodcut){
      mobileLayer.current=true
      change(current.current)
      drawerTo(e.state.woodcut)
    }else if(mobileLayer.current){
      mobileLayer.current=false
      drawerTo('')
    }else if((e.state?.fromPage||e.state?.toPassage)&&location.hash==='#'+current.current.last){
      // Back/Forward between entries with equal hashes emits no hashchange.
      onHistory()
    }
   }
   const onHistory=()=>{
    const state=history.state,layer=state?.woodcut
    mobileLayer.current=!!layer
    if(atCover()){
      setCover(true);change(current.current);drawerTo(layer||'');audible(false)
      return
    }
    const page=getRoute(location.hash.slice(1)||'walk/chair/0',current.current)
    if(state?.returnStudy&&find(state.returnStudy))page.returnStudy=state.returnStudy
    if(state?.fromPage===location.hash&&page.mode==='read')page.returnTo=state.origin
    if(state?.toPassage===location.hash&&page.mode==='read'&&!page.at){
      page.fraction=.0001
      page.column=undefined
    }
    commit(page,'pop')
    if(layer)drawerTo(layer)
   }
   if(history.state?.woodcut)try{history.replaceState(null,'',location.href)}catch{}
   window.addEventListener('popstate',onPop)
   const visibility=()=>{if(document.hidden){flush();saveJob.current=0;audible(false)}}
   const onEscape=(e:KeyboardEvent)=>{if(e.key==='Escape')dismiss()}
   window.addEventListener('hashchange',onHistory)
   window.addEventListener('pagehide',flush)
   document.addEventListener('visibilitychange',visibility)
   document.addEventListener('keydown',onEscape)
   history.scrollRestoration='manual'
   if(!atCover())commit(route,'replace')
   return ()=>{
    document.removeEventListener('keydown',onEscape)
    document.removeEventListener('visibilitychange',visibility)
    window.removeEventListener('popstate',onPop)
    window.removeEventListener('hashchange',onHistory);window.removeEventListener('pagehide',flush)
   }
 },[])
 useEffect(()=>{
   document.documentElement.lang=locales[lang]
   document.title=(cover?'':t(route.mode==='read'?article.titles:visit.name)+' · ')+t(brand)+' — '+t(collection)
 },[route.id,route.visit,route.mode,lang,cover])
 useEffect(()=>{
   if(live&&route.mode==='walk'){
    void audio.start(visit.id,here.current.pos).catch(()=>{audible(false);notify(t('声音暂不可用|Sound unavailable|音声を再生できません'))})
   }else audio.stop()
   return ()=>audio.stop()
 },[live,visit.id,route.mode])
 useEffect(()=>{audio.place(route.cue)},[route.visit,route.cue])
 const value:Ink={mem,lang,t,visit,cue,route,line,focus,select,article,cover,toCover,
 patch,langTo,read,tryPage,back,enter,seek,progress,open,mapFocus,inspectMap,drawer,note,variant,notify,sources,examine,
 choice:(k,otherwise=0)=>mem.decisions[k]??otherwise,
 setChoice,
 draft:(k,s)=>stage({drafts:{...current.current.drafts,[k]:s}}),toggleMark,
 audio:live,ambience:()=>audible(!live),full,canFull:!!document.fullscreenEnabled}
 return <AppContext.Provider value={{user:{...oldUser,lang},set:()=>{},about:()=>open('about'),t:trans(lang),langSwitch:langTo,toast:notify}}>
  <ink.Provider value={value}>
  <div id="folio" data-mode={cover?'cover':route.mode} data-desk={drawer||undefined} lang={locales[lang]}>
   {!cover&&<Top/>}
   <button type="button" className="input-done" onPointerDown={e=>e.preventDefault()} onClick={()=>{if(document.activeElement instanceof HTMLElement)document.activeElement.blur()}}>{t('完成|Done|完了')}</button>
   {blocked&&<div className="warning">{t('保存受限，关闭前请从手记导出备份。|Storage disabled. Export your notes before leaving.|保存できません。閉じる前にノートを書き出してください。')}</div>}
   <div id="workspace">
    <main id="main">{cover?<FrontCover resume={resume}/>:route.mode==='walk'?<Theatre key={visit.id}/>:<Reader key={route.id}/>}</main>
    {drawer&&<Companion key={drawer}/>}
   </div>
   {(fetching||alert)&&<div className="toast" role="status">{fetching?t('正在载入译稿…|Loading the translation…|訳文を読み込んでいます…'):alert}</div>}
  </div>
  </ink.Provider>
 </AppContext.Provider>
}
const root=createRoot(document.getElementById('root')!)
async function start(){
 await boot()
 const initial=getMemory()
 let failed=false
 if(window.__BOOK__)await Promise.all([fetchDraft('en'),fetchDraft('ja')])
 else try{await fetchDraft(draftFor(initial))}catch{
   failed=true;initial.lang='zh';initial.dual=false
 }
 root.render(<App initial={initial} failed={failed}/>)
}
void start()
 .catch(err=>{console.error(err);root.render(<div className="loading">请打开独立版「落笔之前·木刻版.html」。<br/>Open the standalone HTML or serve the web directory over HTTP.<br/>単体版の HTML を開いてください。</div>)})
