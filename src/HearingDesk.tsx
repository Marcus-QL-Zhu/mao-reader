import {useRef} from 'react'
import {Check,RotateCcw,Stamp,Minus} from 'lucide-react'
import {useBook} from './common'
import {L} from './edition'
import {type Hearing,benches,parts,costs,judgement,ruling} from './hearing'
import {sound} from './sound'

function Waterline({x}:{x?:Hearing}){
 const sealed=x?.sealed,wet=sealed&&judgement(x).watered,look=sealed||x?.by===1
 return <svg className="sluice" viewBox="0 0 400 106" fill="none" aria-hidden>
  <defs>
   <pattern id="runoff" width="32" height="9" patternUnits="userSpaceOnUse"><path d="M2 6q6 -3 12 0t12 0" stroke="#c5decb" opacity=".7"/></pattern>
   <pattern id="tilth" width="24" height="12" patternUnits="userSpaceOnUse"><path d="M-8 12L16 0M16 12L40 0" stroke="#654e27" opacity=".23"/></pattern>
  </defs>
  <path d="M0 0H400V106H0Z" fill="#c2a663"/>
  <path d="M0 70H400V106H0Z" fill="url(#tilth)"/>
  <path d="M0 0H400V44Q375 48 330 47T202 45T82 48T0 45Z" fill="#547f74"/>
  <path d="M0 0H400V44H0Z" fill="url(#runoff)"/>
  <path d="M0 47Q30 50 94 47T204 45T330 47T400 45M0 69Q103 66 172 68T400 67" stroke="#644a30" strokeWidth="2"/>
  <path d="M0 85L400 84M120 68L112 106M250 68L269 106" stroke="#6c562f"/>
  <g fill="#634726"><path d="M204 54q10 -17 3 -39l4 -1q8 21 3 40Z"/><path d="M210 27q-9 -14 -22 -15q11 -3 22 10l9 -16q1 13 -9 21"/></g>
  {[0,1,2,3,4,5,6].map(i=><path key={i} stroke="#273e27" strokeWidth="2.4" d={'M209 11q'+(-36+11*i)+' -15 '+(-29+9*i)+' '+(16+Math.abs(i-3)*4)} />)}
  {parts.map((_,i)=>{
   const solid=i===2&&look||wet
   return <g key={i} transform={'translate('+((i+.5)*100)+' 0)'}>
    {solid?<path fill="#866034" d="M-19 52l10 -5 11 3 10 -3 9 16 -39 2Z"/>:
      <path fill="#547f74" d="M-12 42h24l-8 8 4 9 -10 6 8 8 -7 9 -2 -10 -9 -7 8 -8Z"/>}
    <path d="M0 36L1 58" stroke="#42381f" strokeWidth="3"/>
    <rect x="-10" y="19" width="20" height="21" fill="#f2e7c9" stroke="#67502c"/>
    <text x="0" y="35" fill="#513e27" fontSize="15" textAnchor="middle">{i+1}</text>
   </g>
  })}
  {wet&&<g className="water-gate"><path stroke="#507965" strokeWidth="10" d="M379 40L383 85H-6"/><path stroke="#cee3c8" strokeWidth="2" strokeDasharray="9 9" d="M379 40L383 85H-6"/></g>}
  <path stroke="#57381b" strokeWidth="4" d="M370 48v21m19 -21v21M366 49H393"/>
 </svg>
}

export function HearingDesk(){
 const {t,user,set}=useBook(),p=user.trail,x=p.hearing
 const desk=useRef<HTMLElement>(null)
 const out=x&&judgement(x)
 const amend=(hearing?:Hearing)=>{
   sound.cue(hearing?.sealed?'stamp':'paper')
   set({trail:{...p,hearing,when:Date.now()}})
 }
 return <section className="hearing-desk" ref={desk}>
  <header><span>{t(L('另案推演 · 四段塘埂|A fictional case · four sections|別件の試算・土手四か所'))}</span><span>№ 04</span></header>
  <h3>{t(L('“慢着。这一工，我昨天就出了。”|“Wait. I paid for that work yesterday.”|「待ってくれ。そこは昨日直した」'))}</h3>
  <p>{t(L('假定农会按昨早的估数开了四工。东家说柳树下那段已经补过，其余愿意出谷雇人修。明早轮到你家放水。你来复核。|Suppose the association bills four shifts on yesterday morning’s estimate. The owner says he fixed the section by the willow and will pay in grain for the rest. Your turn at the sluice comes tomorrow morning. You must review the bill.|昨日の朝の見積りで農民協会は四人分を請求したとする。地主は柳の下はもう直した、残りは穀物を出して人を雇うと言う。明朝はあなたの田に水を引く番だ。請求を見直そう。'))}</p>
  <div className="bench-switch">{benches.map((b,i)=><button key={i} data-bench={i} aria-pressed={x?.by===i} onClick={()=>amend({by:i as Hearing['by'],bill:15,sealed:false})}>{t(b)}</button>)}</div>
  {x&&<p className="side-cost">{t(costs[x.by])}</p>}
  <Waterline x={x}/>
  <div className="pond-bill">{parts.map((v,i)=>{
   const set=!!((x?.bill??15)&(1<<i))
   return <button key={i} disabled={!x||x.sealed||out?.delay} data-reach={i} aria-pressed={set} onClick={()=>x&&amend({...x,bill:x.bill^(1<<i)})}>
    {set?<Check size={16}/>:<Minus size={16}/>}<span>{t(v)}</span>
   </button>
  })}</div>
  <small>{!x?t(L('先决定谁来复核。|First choose who will review the order.|まず誰が見直すかを決める。')):out?.delay?t(L('随状子附上原估数。|The original bill travels with the petition.|訴状に元の見積りを添える。')):t(L('每段一工，一工一斗谷。点段名划掉或恢复。到场的工人先堵漏处。|One shift per section, one dou of grain per shift. Tap to strike or restore a line. Workers tackle actual leaks first.|一か所一人分、一人分につき穀物一斗。地名を押して消すか戻す。人夫は水漏れから直す。'))}</small>
  {x&&out&&<div className="order-counter">
   <div aria-live="polite">{t(x.by===2?L('暂缓|Pending|保留'):L('应交|Due|請求額'))}　{!out.delay&&<><b>{out.count}</b> {t(L('斗|dou|斗'))}</>}</div>
   {!x.sealed?<button className="primary" data-seal-order onClick={()=>amend({...x,sealed:true})}><Stamp size={16}/>{t(out.delay?L('送状|File|提出'):L('落印|Seal|押印'))}</button>:
    <button className="text-btn" data-unseal onClick={()=>{amend();desk.current?.scrollIntoView({block:'start'})}}><RotateCcw size={15}/>{t(L('重审|Reopen|やり直す'))}</button>}
  </div>}
  {x?.sealed&&<div data-ruling={out?.outcome} className="order-result" role="status">
    <p>{ruling(x,t)}</p>
    <div><strong>60　→　4–5</strong><span>{t(L('湘乡县公署每天平均收到的民刑诉讼禀帖数，据毛转述承审员的话。|Average daily civil and criminal petitions to Xiangxiang County, according to a judicial clerk quoted by Mao.|湘郷県が受理した民事・刑事の訴状の一日平均。毛が伝える承審員の話。'))}</span></div>
    <p>{t(out?.delay?L('你送去的状子若被收下，县里多记一件。村里的水却还没来。|If accepted, yours adds one to the county tally. Water has yet to reach the village.|受理されれば県の受付は一件増える。村にはまだ水が届かない。'):L('你刚才的裁断，无论有没有多收谷，都不会给县里添一件案子。|Whether you overcharged or not, your ruling adds nothing to the county count.|取りすぎても、そうでなくても、あなたの判断で県の件数は増えない。'))}
     {t(L(' 读下方第 54 段。数字里看不见谁的委屈？| Read paragraph 54 below. Whose grievances are invisible in the tally?| 下の第54段落へ。この数に表れないのは誰の不満か。'))}</p>
  </div>}
 </section>
}
