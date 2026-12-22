import {useCallback,useEffect,useLayoutEffect,useRef,useState,type CSSProperties} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowDown,ArrowLeft,ArrowRight,BookOpen,Check,ChevronDown,ChevronLeft,ChevronRight,Headphones,List,Minus,Plus,Undo2,Volume2} from 'lucide-react'
import {bargain} from '../src/bargain'
import {brand,collection} from '../src/edition'
import {sound} from '../src/sound'
import {Book,key,langs,load,name,P,resultTitle,route,steps,translate,useDesk,type Desk,type Edit,type Tool} from './desk'
import {Answer,Negotiation,Opening,proposed} from './Scenes'
import {Reading} from './Reading'
import {Companion,Tabs} from './Companion'

type Mark={id:string;r:number;gap:number;top:number;width:number;size:number;lang:string}
type Exit={step:number;full:boolean;mark:Mark;at:number;tool:Tool|null}
const start:Mark={id:'',r:0,gap:0,top:0,width:0,size:0,lang:''}
function capture(el:HTMLElement|null):Mark{
 if(!el||el.scrollTop<2)return start
 const top=el.getBoundingClientRect().top
 const node=Array.from(el.querySelectorAll<HTMLElement>('[data-anchor]')).find(n=>n.getBoundingClientRect().bottom>top+2)
 if(!node)return start
 const b=node.getBoundingClientRect()
 return {id:node.dataset.anchor!,r:Math.max(0,(top-b.top)/b.height),gap:Math.max(0,b.top-top),top:el.scrollTop,width:el.clientWidth,size:el.scrollHeight,lang:document.documentElement.lang}
}
function restore(el:HTMLElement,m:Mark){
 if(m.width===el.clientWidth&&m.size===el.scrollHeight&&m.lang===document.documentElement.lang){el.scrollTop=m.top;return}
 const a=Array.from(el.querySelectorAll<HTMLElement>('[data-anchor]')).find(n=>n.dataset.anchor===m.id)
 if(!a){el.scrollTop=0;return}
 const b=a.getBoundingClientRect()
 el.scrollTop+=b.top-el.getBoundingClientRect().top+m.r*b.height-m.gap
}
function Toolbar(){
 const {t,lang,save,font}=useDesk()
 const [audio,setAudio]=useState(false),[failed,setFailed]=useState(false)
 const toggle=async()=>{
  if(audio){sound.stop();setAudio(false);return}
  try{await sound.play('hunan');setAudio(true);setFailed(false)}catch{setFailed(true)}
 }
 const audioLabel=t(failed?'声音不可用|Audio unavailable|音声を利用できません':audio?'关闭田间声|Mute fields|環境音を切る':'听田间声|Field sounds|田の音を聞く')
 const fonts=['小一号|Smaller|縮小','大一号|Larger|拡大']
 return <header className="top">
  <div className="brand"><img width="35" height="39" src={P.seal} alt=""/><strong>{t(brand)}<small>{t('毛选　卷一　试读|Vol. I · Pilot|毛沢東選集　第一巻　試読')}</small></strong></div>
  <div className="crumb"><span>{t(collection)}</span><ChevronRight size={14}/><span>{t('第一卷|Vol. I|第一巻')}</span><ChevronRight size={14}/><strong>{t(P.meta.titles)}</strong></div>
  <small className="sample">{t('试读|Pilot|試読')}</small>
  <div className="controls">
   <button className="audio icon" title={audioLabel} aria-label={audioLabel} aria-pressed={audio} onClick={toggle}>{audio?<Volume2 size={18}/>:<Headphones size={18}/>}</button>
   <div className="font-tools">{fonts.map((f,i)=><button key={f} disabled={font===(i?3:0)} title={t(f)} aria-label={t(f)} onClick={()=>save({font:font+(i?1:-1)})}>A{i?<Plus size={11}/>:<Minus size={11}/>}</button>)}</div>
   <div className="languages">{langs.map((v,i)=><button key={v} lang={v} aria-pressed={v===lang} onClick={()=>{save({lang:v});if(location.search.includes('lang=')){const u=new URL(location.href);u.searchParams.set('lang',v);history.replaceState(null,'',u.href)}}}>{name[i]}</button>)}</div>
  </div>
 </header>
}
function Path({close}:{close:()=>void}){
 const {t,step,go,trial,deal,draft,notes,full}=useDesk()
 const x=trial||deal, r=x?bargain(x):null
 const [overview,overviewSet]=useState(false)
 return <div className="path"><div className="mobile-title">{t(collection)} · {t(P.meta.titles)}</div>
  <div className="route">
   <button className="route-toggle" onClick={()=>overviewSet(!overview)} aria-expanded={overview}><span>{t('全书行程|Journey|全体の流れ')}</span><ChevronDown size={15}/></button>
   {overview?<ol>{route.map(([year,label],i)=><li key={year} aria-current={i===1?'step':undefined}><small>{year}</small><span>{t(label)}</span></li>)}</ol>:
    <div className="current-era"><small>1925 — 1927</small><strong>{t(route[1][1])}</strong></div>}
   {overview&&<p className="micro">{t('本次只开放湘潭一节。|Only the Xiangtan episode is open in this pilot.|今回は湘潭の一節のみ試読できます。')}</p>}
  </div>
  <div className="sequence">
   <div className="side-title">{t('本篇四节|This episode|この篇の四節')}<span>{step} / 4</span></div>
   <nav aria-label={t('本篇四节|This episode|この篇の四節')}>{steps.map(([title,desc],i)=><button key={i} aria-current={i+1===step?'step':undefined} onClick={()=>{close();if(i===2&&draft&&draft!==deal?.use)go(3,{deal:proposed(draft),trial:null},'start');else go(i+1)}}><span className="ordinal">{i+1===2&&deal&&step!==2?<Check size={15}/>:i+1}</span><span><b>{t(title)}</b><small>{t(desc)}</small></span>{notes[i]&&<i/>}</button>)}</nav>
  </div>
  <div className="identity">
    <small>{t(step===4?'正在读　·　1927 年 3 月|Reading · March 1927|読書中　1927年3月':'身在　·　1926 年 7 月|Your role · July 1926|役どころ　1926年7月')}</small>
    <strong>{t(step===4?'毛泽东的调查报告|Mao’s report|毛沢東の調査報告':'湖南湘潭　佃农|Tenant in Xiangtan|湖南省湘潭　小作人')}</strong>
    <p>{step===3&&r?<>{t(resultTitle[r.result])}<br/>{t(r.cash?'存谷仍有一袋。|One sack left.|残る米は一袋。':r.pledged?'存谷一袋，已经作押。|Your sack is pledged.|手もとの米は保証に。':r.seng?'存谷一袋，已给阿生。|Your sack went to Ah Sheng.|一袋は阿生に。':'存谷一袋，已作盘缠。|Your sack paid for the trip.|一袋は旅費に。')}</>:step===4&&full?t('全文　·　含原注|Complete text with notes|全文・原注つき'):t(step===4?'第三件　经济上打击地主|The third achievement|第三件　地主への経済的打撃':'家中存谷一袋，明年的田尚未讲定。|One sack to spare. Next year’s lease is at stake.|残る米は一袋。来年の田の契約を控えている。')}</p>
  </div>
 </div>
}
function Footer(){
 const {step,t,go,draft,deal,full}=useDesk()
 const next=step===1?'去隔壁见阿生|Visit Ah Sheng|阿生の家へ':step===2?!draft?'看四种办法|See four choices|四つの方法を見る':'去听东家的回话|Hear his reply|地主の返事を聞く':step===3&&deal?'读报告中的两段|Read the two passages|報告の二段を読む':step===3?'先去见阿生|Visit Ah Sheng|阿生の家へ':full?'回到选读两段|Back to the selection|抜粋に戻る':deal?'回阿生家重选|Choose again next door|阿生の家に戻る':'去隔壁见阿生|Visit Ah Sheng|阿生の家へ'
 const advance=()=>{
  if(step===1)go(2,{},'start')
  if(step===2){if(!draft){go(2,{},'choose');requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>('[data-use]')?.focus({preventScroll:true}))}else go(3,{deal:proposed(draft),trial:null},'start')}
  if(step===3){if(!deal)go(2);else go(4,{full:false,at:2},'start')}
  if(step===4){if(full)go(4,{full:false},'start');else go(2,{at:1},deal?'choose':'start')}
 }
 return <footer className="foot">
   {step===1?<button className="previous" onClick={()=>go(4,{full:false,at:2},'start')}><BookOpen size={17}/><span>{t('直接读原文|Go to the text|すぐ本文へ')}</span></button>:
   <button className="previous" aria-label={t('上一步|Previous|前へ')} onClick={()=>go(step===4&&!deal?1:step-1)}><ArrowLeft size={17}/><span>{t(steps[step===4&&!deal?0:step-2][0])}</span></button>}
   <div className="progress" aria-label={step+' / 4'}>{steps.map((s,i)=><i key={i} className={i<step?'filled':''}/>)}</div>
   <button className="primary" onClick={advance}>{t(next)}{step===4?<Undo2 size={17}/>:step===2&&!draft?<ArrowDown size={17}/>:<ArrowRight size={18}/>}</button>
 </footer>
}
function App(){
 const [s,set]=useState(load),{lang,step,font,full}=s
 const [tool,setTool]=useState<Tool|null>(()=>innerWidth>=864?(step===2?'people':'map'):null)
 const automatic=useRef(true)
 const [mapCue,syncMap]=useState(0)
 const [expanded,expand]=useState(false)
 const [returns,setReturns]=useState<Exit[]>([])
 const back=returns.at(-1)
 const [persisted,persist]=useState(true)
 const t=translate(lang)
 const well=useRef<HTMLDivElement>(null)
 const marks=useRef<Record<string,Mark>>({})
 const first=useRef(true)
 const restoreTo=useRef<Mark|null>(null)
 const recent=useRef<Mark>(start)
 const keyAt=(n:number,entire:boolean)=>n===4&&entire?'full':String(n)
 const member=keyAt(step,full)
 const remember=()=>marks.current[member]=capture(well.current)
 const preserve=()=>{restoreTo.current??=capture(well.current)}
 const save:Desk['save']=(patch,keep=true)=>{
  if(keep)preserve()
  set(prev=>({...prev,...patch}))
 }
 const open:Desk['open']=(value,inspect)=>{
  preserve();expand(false);setTool(value);automatic.current=false
  if(inspect!==undefined){
   if(value==='map'){save({at:inspect});syncMap(x=>x+1)}
   else save({inspect})
  }
 }
 const jump=(n:number,patch:Partial<Edit>={},anchor?:string,push=true,record?:Mark)=>{
  const id=keyAt(n,patch.full??full)
  remember()
  restoreTo.current=record??(anchor?{...start,id:anchor,gap:anchor==='start'?0:18}:marks.current[id]||start)
  if(anchor==='start')restoreTo.current=start
  if(push&&location.hash!=='#'+n)history.pushState(null,'','#'+n)
  if(automatic.current&&n!==step&&!record){
   if(innerWidth>=864)setTool(n===2?'people':'map')
   patch={at:n>=3?2:1,inspect:1,...patch}
  }
  set(prev=>({...prev,...patch,step:n}))
  expand(false)
  if(!record&&(n!==4||patch.full===false))setReturns([])
  sound.cue(n===3?'stamp':'paper')
  well.current?.focus({preventScroll:true})
 }
 const go:Desk['go']=(n,patch={},anchor)=>jump(n,patch,anchor)
 const source=(i:number)=>{
  const present={step,full,mark:capture(well.current),at:s.at,tool}
  if(!(present.mark.id==='p'+i&&full&&step===4))setReturns(v=>[...v.slice(-11),present])
  jump(4,{full:true,at:s.at},'p'+i)
 }
 const closeReturn=()=>{if(back){setTool(back.tool);jump(back.step,{full:back.full,at:back.at},undefined,true,back.mark);setReturns(v=>v.slice(0,-1))}}
 useEffect(()=>{
  const changed=()=>{const x=Number(location.hash.slice(1)||'1');if(Number.isInteger(x)&&x>=1&&x<=4&&x!==step)jump(x,{},undefined,false)}
  window.addEventListener('hashchange',changed)
  return ()=>window.removeEventListener('hashchange',changed)
 })
 useLayoutEffect(()=>{
  document.documentElement.lang=lang==='zh'?'zh-CN':lang
  document.title=t(steps[step-1][0])+' · '+t(brand)
  const el=well.current!
  if(first.current){
   first.current=false
   try{const v=sessionStorage.getItem(key+'.reading');if(v){const {id,m}=JSON.parse(v);if(member===id&&typeof m?.r==='number')restoreTo.current=m}}catch{}
   if(!location.hash)history.replaceState(null,'','#'+step)
  }
  if(restoreTo.current){restore(el,restoreTo.current);restoreTo.current=null}
  recent.current=capture(el)
 })
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(s));persist(true)}catch{persist(false)}},[s])
 useEffect(()=>{
  const el=well.current!
  let active=true
  const align=()=>{if(active)restore(el,recent.current)}
  const record=()=>{try{sessionStorage.setItem(key+'.reading',JSON.stringify({id:member,m:capture(el)}))}catch{}}
  document.fonts.ready.then(align)
  const observer=new ResizeObserver(align)
  observer.observe(el)
  window.addEventListener('pagehide',record)
  return ()=>{observer.disconnect();active=false;window.removeEventListener('pagehide',record)}
 },[member])
 const desk:Desk={...s,t,open,save,go,tool,mapCue,persisted,source}
 const Content=[Opening,Negotiation,Answer,Reading][step-1]
 return <Book.Provider value={desk}>
  <div className={'app '+(tool?'with-side':'without-side')+(expanded?' show-path':'')} style={{'--fs':['16px','18px','20px','22px'][font],'--mobilefs':['15.5px','17px','18.5px','20px'][font]} as CSSProperties}>
   <Toolbar/>
   <section className="desk">
    <div className="mobile-bar" data-route={t(steps[step-1][0])}>
      <button className="route-btn" aria-expanded={expanded} onClick={()=>{preserve();expand(!expanded);if(!expanded)setTool(null)}}><List size={17}/><span>{t('行程|Path|行程')} {step}/4</span></button>
      <Tabs compact/>
    </div>
    <aside className="spine"><Path close={()=>expand(false)}/></aside>
    <main className="main">
     {(!tool||back||full&&step===4)&&<div className="utility">
       {back?<button onClick={closeReturn} className="text-link"><Undo2 size={16}/>{t('回到|Return to |戻る　')}{t(back.step===4?(back.full?'刚读的一段|previous passage|直前の箇所':'两段选读|the selection|抜粋'):steps[back.step-1][0])}</button>:
        step===4&&full?<button className="text-link" onClick={()=>go(4,{full:false},'start')}><ChevronLeft size={16}/>{t('两段选读|Two passages|二段抜粋')}</button>:<span>{step}/4　{t(steps[step-1][0])}</span>}
       {step===4&&full&&<button className="text-link" onClick={()=>go(4,{full:true},'start')}><List size={16}/>{t('篇内目录|Contents|目次')}</button>}
       {!tool&&<Tabs compact/>}
     </div>}
     <div className="well" tabIndex={-1} aria-label={t(steps[step-1][0])} ref={well} onScroll={e=>{recent.current=capture(e.currentTarget)}}>
      <Content key={step}/>
     </div>
     <Footer/>
    </main>
    <Companion/>
   </section>
  </div>
 </Book.Provider>
}
createRoot(document.getElementById('root')!).render(<App/>)
