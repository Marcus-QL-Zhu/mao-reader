import {useRef,useState,type PointerEvent} from 'react'
import {ArrowLeft,ArrowRight,BookOpen,Check,ChevronDown,Hand,RotateCcw,Scale,UserRound,Users} from 'lucide-react'
import {useBook,Sheet} from './common'
import {L} from './edition'
import {go,type Pathway,type Text} from './book'
import {type Deal,type Use,same,moves,titles,findings,bargain,summarize,purse} from './bargain'
import {Extract} from './Extract'
import {stageFor} from './testimony'
import {sound} from './sound'

const useText:Record<Use,Text>={
 keep:L('不肯加租。家里还有一点防身粮。|Refuse the increase. Keep a reserve.|値上げを断り、蓄えを残す。'),
 deposit:L('肯交押，也就答应了来年加租。|Accept next year’s increase as well.|保証を積み増し、来年の値上げも承諾。'),
 share:L('他有余地去找短工，肯答应不接。|He can look for day work and pass up the field.|日雇いを探す余裕ができ、田を断れる。'),
 appeal:L('请县里作保，照旧续租一季。|Ask the county to uphold the old rent for a season.|県に一年だけ旧条件の継続を頼む。')
}
const counsel=[
 L('东家说，过了今晚，我就找下一家。|The owner says he will approach the next family tomorrow.|明日には別の家を当たると地主が言う。'),
 L('族长答应替你捎口信。他也问，陈婶那头，可说好了？|The elder can carry word. Has Mrs Chen agreed?|族長は言付けを引き受けた。「陳さんの方は話がついたのか」'),
 L('都团里的人把租帖还给你，说只管问东家愿不愿自种。|The district men hand the lease back. “Ask whether he might farm it himself.”|都団の人は契約を返した。「地主が自作する気か聞いてみろ」'),
 L('代写状子的人说，去一趟县城，就得花掉你多的那袋谷。|The petition writer reckons that a trip to the county costs the whole sack.|代書人が言う。「県へ行けば余分の一袋はなくなるぞ」'),
 L('同来的人把门掩上。先问问另外两家，谁肯同你一起不接新租？|A neighbour closes the door. Which families would also turn down the new terms?|隣人が戸を閉めた。「あと二軒、誰が一緒に値上げを断ってくれるだろう」')
]
const caption=L('推演 · 人物、数量和结果均为假定|Simulation · invented people, amounts and outcomes|試算・人物、数量、結果は仮定')
function Sack(){
 return <svg className="sack" width="38" height="46" viewBox="0 0 50 58" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
  <path d="M17 12 13 4 18 5 23 2 30 5 36 3 32 13C35 23 48 30 46 45Q45 54 32 55L12 54Q2 53 4 41C5 29 16 23 17 12Z" fill="var(--sack-fill,none)"/>
  <path d="m17 10 15 1m-17 3 18 1-2-1 8 5m-17-9-2-4m8 4 2-3M15 26 21 15m10 6-4-7M10 49q5-2 5-5m15 5q5 3 10-1"/>
  <path d="M18 35h14m-7-7v15m-5-13 2 2m8-2-2 2m-3 3-6 6m6-6 7 6"/>
 </svg>
}
function Counter({name,text,signed,children}:{name:Text;text:Text;signed:boolean;children?:React.ReactNode}){
 const {t}=useBook()
 return <div className={'offer-house'+(signed?' signed':'')}>
  <strong><UserRound size={16}/>{t(name)}</strong>
  <span>{t(text)}</span>
  <b>{t(signed?L('不接|Declines|断る'):L('肯接|Willing|引受可'))}</b>
  {children}
 </div>
}
export function PreviousDeal({past,details=false}:{past:Deal[];details?:boolean}){
 const {t}=useBook()
 if(!past.length)return null
 const last=past.at(-1)!
 return <div className="lease-memory">
  <b>{t(L('你试过的办法 · 假设|Your trial · simulation|あなたの試算'))}</b>
  <p>{summarize(last,t)}</p>
  {details&&past.length>1&&<details><summary>{t(L('再看前几次|Earlier attempts|以前の試算'))} · {past.length-1}</summary>{past.slice(0,-1).map((x,i)=><p key={i}>{i+1}　{summarize(x,t)}</p>)}</details>}
 </div>
}
type Props={start:number;resolve:()=>void}
export default function LeaseTable({start,resolve}:Props){
 const {t,set,user}=useBook()
 const p=user.trail,attempts=p.bargains||[],last=attempts.at(-1)
 const draft:Deal=p.draft||{use:'keep',asked:false,enforced:false,self:false,door:Math.max(0,start)}
 const {use,asked,enforced,self}=draft
 const [manual,explain]=useState(false)
 const [visible,reveal]=useState(!!last&&same(draft,last))
 const [over,highlight]=useState<Use>()
 const moving=useRef<HTMLDivElement>(null)
 const outcome=useRef<HTMLDivElement>(null)
 const drag=useRef<number|undefined>(undefined)
 const patch=(change:Partial<Pathway>)=>set({trail:{...p,at:'thread/lease/table',...change,when:Date.now()}})
 const edit=(changes:Partial<Deal>)=>{
   sound.cue('paper')
   reveal(false)
   patch({draft:{...draft,...changes}})
 }
 const assign=(k:Use)=>edit({use:k,enforced:k==='appeal'&&enforced,self:k==='share'&&self})
 const showResult=()=>{
   sound.cue('stamp')
   patch({draft,bargains:[...attempts.filter(x=>!same(draft,x)),draft].slice(-12)})
   reveal(true)
   requestAnimationFrame(()=>{
    if(outcome.current&&outcome.current.getBoundingClientRect().bottom>innerHeight-20)outcome.current.scrollIntoView({block:'center'})
   })
 }
 const computed=bargain(draft)
 const {result,cash,spent,pledged,seng,chen,rent,left}=computed
 const target=(e:PointerEvent)=>document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-purse]')?.dataset.purse as Use|undefined
 const position=(e:PointerEvent)=>{
   if(drag.current!==e.pointerId)return
   const icon=moving.current!
   icon.style.transform='translate3d('+(e.clientX-22)+'px,'+(e.clientY-38)+'px,0) rotate(-8deg)'
   icon.hidden=false
   highlight(target(e))
 }
 const release=(e:PointerEvent)=>{
   if(drag.current!==e.pointerId)return
   drag.current=undefined
   highlight(undefined)
   moving.current!.hidden=true
   if(e.type!=='pointercancel'){const where=target(e);if(where)assign(where)}
 }
 const canReclaim=seng&&chen
 const from=stageFor('lease')!.people[draft.door]||stageFor('lease')!.people[0]
 return <main className="lamp-room">
   <div className="lamp-table">
    <div className="lamp-head">
     <button onClick={()=>go('thread/lease')}><ArrowLeft size={16}/>{t(L('回到租帖|Back to the lease|小作証に戻る'))}</button>
     <span>1926　 /　 {t(L('湘中 · 入夜|Central Hunan · Nightfall|湖南省中部・日暮れ'))}</span>
     <button onClick={()=>explain(true)}><BookOpen size={16}/>{t(L('推演依据|How this works|試算の根拠'))}</button>
    </div>
    <article className="lamp-ledger">
     <section className="lamp-left">
      <div className="folio-date">{t(caption)}</div>
      <h1>{t(L('只余一袋谷。你给谁？|One sack to spare. Who gets it?|余る米は一袋。誰に渡す？'))}</h1>
      <p className="counsel"><b>{t(from.caption)}</b>　{t(counsel[draft.door])}</p>
      <b className="last-crop">{t(L('上一季的账 · 收成十袋|Last harvest · ten sacks|前期の収穫・十袋'))}</b>
      <div className="bags-box">
       <div className="bag-stack" aria-hidden>{Array.from({length:9},(_,i)=><i key={i}><Sack/></i>)}</div>
       <span className="grain-drag" aria-hidden onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;drag.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);position(e)}} onPointerMove={position} onPointerUp={release} onPointerCancel={release}><Sack/></span>
       <p>{t(L('交旧租 4 袋|4 for rent|旧小作料 4'))}</p>
       <p>{t(L('留口粮 5 袋|5 for food|食糧 5'))}</p>
       <p>{t(L('余 1|1 left|残り1'))}</p>
      </div>
      <p className="next-offer">{t(L('今年的稻子还在田里。上季的余粮只剩这一袋。东家要今夜加押一袋，明年起租从四袋涨到五袋。|This year’s rice is still in the fields. One sack from the last harvest remains. The owner wants it as extra security tonight, and five sacks in rent next year instead of four.|今年の稲はまだ田にある。前の収穫から残った一袋を、今夜さらに保証として預けろという。来年は小作料も四袋から五袋になる。'))}</p>
      <div className="pick-legend"><Hand size={15}/>{t(L('把最后一袋拖过去，或点选用途|Drag the last sack or choose where it goes|最後の一袋を動かすか、使い道を選ぶ'))}</div>
      <div className="bag-targets">
       {purse.map(k=><button data-purse={k} aria-pressed={use===k} className={over===k?'is-drop':''} key={k} onClick={()=>assign(k)}>
        <i>{use===k?<Sack/>:<span/>}</i><div><b>{t(moves[k])}</b><span>{t(useText[k])}</span></div></button>)}
      </div>
     </section>
     <section className="lamp-right">
      <div className="neighbour-title"><Users size={19}/><h2>{t(L('谁会接这块田？|Who might take your field?|誰がこの田を引き受ける？'))}</h2></div>
      <p>{t(L('你若不接新约，东家先问阿生，再问陈婶。|If you refuse, the owner asks Ah Sheng, then Mrs Chen.|あなたが断れば、地主は阿生、次に陳さんを訪ねる。'))}</p>
      <Counter name={L('阿生 · 等活的短工|Ah Sheng · day labourer|阿生・日雇い')} signed={seng}
       text={seng?L('“这袋谷能顶几天，我另去找活。”|“I can look for work while this sack lasts.”|「この米があるうちに別の仕事を探すよ」'):L('“谁肯给我活做，能先支点粮，我就点头。”|“If I can get an advance on the work, I’ll say yes.”|「食糧の前借りができるなら引き受ける」')}/>
      <Counter name={L('陈婶 · 邻家的佃户|Mrs Chen · a tenant next door|陳さん・隣の小作人')} signed={asked}
       text={asked?L('“我不顶你的租。哪天轮到我家，你也别接。”|“I’ll turn it down. Don’t take my field when my turn comes.”|「引き受けないよ。うちの番が来たら、あなたもうちの田を借りないでね」'):L('“我想给大儿子找块田。可你家涨了租，明春就轮到我家了。”|“My eldest needs a field. But if your rent goes up, mine could be next.”|「長男の田は欲しい。でも、ここで値が上がれば、次はうちだ」')}>
       <button className="invite" data-ask aria-pressed={asked} onClick={()=>edit({asked:!asked,self:false})}>{asked?<Check size={15}/>:<Users size={15}/>}{t(asked?L('已约定 · 收回口信|Agreed · withdraw request|約束済み・撤回する'):L('约定互不顶租|Promise not to replace each other|互いに借り替えないと約束'))}</button>
      </Counter>
      {use==='appeal'&&<div className="counter-test"><b><Scale size={16}/>{t(L('改变假设 · 县署|Change the premise · county|仮定を変える・県'))}</b>
       <div>{[L('只给回执|Receipt only|受取証だけ'),L('出面保住旧约|Enforce the old terms|元の条件を守らせる')].map((v,i)=><button key={i} data-enforce={i} aria-pressed={!!i===enforced} onClick={()=>edit({enforced:!!i})}>{t(v)}</button>)}</div></div>}
      {canReclaim&&<div className="counter-test"><b><Scale size={16}/>{t(L('改变假设 · 无人接田后|If both decline · change the premise|二人とも断ったら・仮定を変える'))}</b>
       <div>{[L('东家无力自种|Cannot farm it himself|自作できない'),L('东家收回自种|Takes it back to farm|取り戻して自作')].map((v,i)=><button key={i} data-self={i} aria-pressed={!!i===self} onClick={()=>edit({self:!!i})}>{t(v)}</button>)}</div></div>}
      {!visible&&<button className="primary knock" data-knock onClick={showResult}>{t(L('带这个答复去见东家|Give the owner your answer|地主に返事をする'))}<ArrowRight size={18}/></button>}
      <div ref={outcome} aria-live="polite">
       {visible&&<div className="terms-result" data-outcome={result}>
        <h3>{t(titles[result])}</h3>
        <p>{t(findings(draft))}</p>
        <div className="grain-remaining"><span>{t(L('今夜 · 留下 / 押着 / 用去|Tonight · kept / pledged / spent|今夜・手元 / 保証 / 使用'))}　<b>{cash} / {pledged} / {spent}</b></span><span>{t(L('来年 · 租后余粮|Next year · after rent|来年・支払い後'))}　<b>{left==null?t(L('失佃，收入未知|Lease lost · unknown|失地・不明')):('10 − '+rent+' = '+left)}</b></span></div>
        <div className="result-routes">
        <button className="text-btn" onClick={()=>{reveal(false);document.querySelector('.lamp-ledger')?.scrollIntoView({block:'start'})}}><RotateCcw size={14}/>{t(L('再谈一次|Try again|やり直す'))}</button>
        <button className="primary commit-turn" onClick={resolve}>{t(L('看报告怎样写十月|What changed by October?|十月の変化を読む'))}<ArrowRight size={17}/></button></div>
       </div>}
      </div>
      {attempts.length>0&&<div className="previous-terms">
       <details open={attempts.length>1}><summary>{t(L('交涉记录 · 最近十二种|Trial record · last twelve plans|交渉記録・直近十二通り'))}　{attempts.length}<ChevronDown size={15}/></summary>
       {attempts.slice().reverse().map((x,i)=><button data-attempt={i} key={i} aria-pressed={same(draft,x)} onClick={()=>{patch({draft:x});reveal(true)}}>{attempts.length-i}　{summarize(x,t)}</button>)}
       </details>
      </div>}
      {!visible&&<button className="skip-terms" onClick={resolve}>{t(L('先看报告里的十月|Go straight to the October account|十月の記録を先に読む'))} →</button>}
     </section>
    </article>
   </div>
   <div className="grain-flight" ref={moving} hidden><Sack/></div>
   {manual&&<Sheet title={t(L('一袋谷的算法|The one-sack model|一袋の計算'))} onClose={()=>explain(false)}>
    <div className="prose">
     <p>{t(L('1927 年的报告记载了加租加押、退佃另佃、地主收回自耕时的争议。没有这三家人的账。|The 1927 report describes rent increases, extra deposits, replacement tenants and disputes over self-cultivation. These households are invented.|1927年の報告は値上げ、保証の上積み、小作の交代や地主の自作をめぐる争いを記す。この三軒は創作。'))}</p>
     <p>{t(L('两季都假定收十袋、吃五袋，只算这一块田。押谷暂时动不了，不是多交一袋租。给阿生的一袋和去县城的花费不退。失佃以后，别处的收入无法推算。|Each harvest is ten sacks. The family eats five. Security ties up grain without adding to rent. Aid and travel cost one sack each and are not reimbursed. Income from other work after eviction is unknown.|二年とも収穫十袋、食糧五袋とする。保証の一袋は預けるだけで小作料に含めない。援助と旅費は戻らない。失地後の賃金は不明。'))}</p>
     <p>{t(L('推演假定阿生能预支口粮，收到你的粮就另找工。陈婶担心下一户就是自己，愿意互相作保。能执行的调解优先。否则东家先找肯加租的人，找不到才考虑自种，不能自种就照旧续租。调解和自种均为可改的假设。|Ah Sheng can obtain an advance by taking the field. Your grain lets him look elsewhere. Mrs Chen, fearing a rise herself, accepts a mutual pledge. An enforced settlement takes priority. Otherwise the owner looks for a higher rent, considers farming himself and, if unable, renews the old lease. Test both conditions.|阿生は借りれば前借りができるが、援助があれば別の仕事を探す。陳さんは自分の小作料も上がることを恐れ、互いの約束を受け入れる。実行される調停を優先し、次に高い小作料を払う借り手、次に地主の自作を考え、どれも無理なら元の契約を更新する。調停と自作の仮定は変更できる。'))}</p>
     <Extract aid="v1-02" at={39}/><Extract aid="v1-02" at={40}/><Extract aid="v1-02" at={53} compact/>
    </div>
   </Sheet>}
 </main>
}
