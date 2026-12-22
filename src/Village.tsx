import {useEffect,useRef,useState,type PointerEvent} from 'react'
import {ArrowRight,BookOpen,Check,ChevronRight,CircleHelp,Coins,Footprints,Hand,Landmark,List,Minus,Plus,ReceiptText,RotateCcw,Timer,Undo2,Wheat} from 'lucide-react'
import {useBook,SceneImage,Sheet,IconBtn} from './common'
import {L,ui} from './edition'
import {type Session} from './book'
import {TripBar,useVisit} from './Journey'
import {sound} from './sound'
import {Extract} from './Extract'
import type {createWalk,PlaceLabels} from './walk'
import {act,play,moveName,possible,strings,stops,stopName,families,needs,names,clockNames,hourNames,initial,type State,type Daybook,type Stop,type Move,type Posting,type Year} from './life'
import {voices,reply,labels,policyName} from './villageText'
import {Noon,Dusk,Rulebook,Council,TimelineLog} from './VillageReview'

type Panel='ledger'|'rules'|'noon'|'end'|'help'|'change'|Stop
const guide=L('走访和听人说话不费时间。办一件事，过两个钟头。|Visit and listen freely. An action costs two hours.|移動と会話に時間はかからない。行動一回に二時間。')
const askBoth=L('先听两户人家把话说完。可以就在这里听。|Hear both households first. They can speak here.|まず二軒の話を聞こう。ここでも聞ける。')
const viewNames=[L('鸟瞰|Above|俯瞰'),L('跟随|Follow|追従'),L('第一人称|First person|一人称')]
const fieldJob:Record<Stop,ReturnType<typeof L>>={
 yard:L('看粮缸，见邻居|Food and neighbour|食糧と隣家'),bank:L('还账或借钱|Borrow or repay|借りる・返す'),field:L('做工挣钱|Farm work|畑仕事'),school:L('核对借据|Check an IOU|証文の確認'),
 hall:L('分配祠款|Common funds|共同資金'),stall:L('买米卖米|Trade rice|米の売買'),pier:L('接装船的活|Look for work|荷積みの仕事'),union:L('议粮船去留|Set a shipping rule|船の相談')
}
function Flashback({place}:{place:Stop}){
 const {t}=useBook()
 const lines:Record<Stop,number>={yard:83,bank:41,field:20,school:90,hall:56,stall:38,pier:92,union:52}
 return <details className="v-details"><summary><BookOpen size={15}/>{t(L('这件事在报告里怎么写？|What does the report say?|報告ではどう書いているか'))}</summary>
   <p className="soft">{t(place==='hall'?L('报告写到白果的妇女同去祠堂吃席。祠款的两种用法为推演。|Mao describes women joining the meal at Baiguo. The two budget options are invented.|白果で女性たちが祠堂の宴に出た記述。資金の二案は仮定。'):place==='union'?L('县里的联席会议和此处假设的村中议事层级不同。|This passage concerns a county meeting. The village vote here is invented.|本文は県の合同会議。村の議決は仮定。'):labels.model)}</p>
   <Extract aid="v1-02" at={lines[place]}/>
 </details>
}
function Conversation({s,place,found,hear,dispatch,noon}:{s:State;place:Stop;found:string[];hear:(s:Stop)=>void;dispatch:(m:Move)=>void;noon:()=>void}){
 const {t}=useBook()
 const jobs=possible(s).filter(j=>j.place===place)
 const [draft,choose]=useState<Posting>(),[amount,quantity]=useState(1)
 const [show,peek]=useState<Stop>()
 const debate=place==='union'&&s.clock<3&&!s.votes
 const heard=found.includes('stall')&&found.includes('pier')
 const move=draft?{job:draft.job,n:amount}:undefined
 const result=move?act(s,move):undefined
 const delta=result?.before
 const cost=delta?[{key:strings.grain,n:delta.grain-s.grain},{key:strings.cash,n:delta.cash-s.cash},{key:strings.debt,n:delta.debt-s.debt},{key:strings.next,n:delta.future-s.future}].filter(x=>x.n!==0):[]
 return <>
  <div className="v-speaker"><b>{t(voices[place].who)}</b><span>{t(L('拟写对白|Dramatised|創作会話'))}</span></div>
  <p className="v-talk">{t(reply(place,s))}</p>
  {place==='stall'&&<div className="today-price"><b>{t(strings.store)} {s.store} / 38</b><span>{t(strings.price)}　{s.price} {t(strings.coin)}</span>{s.store===38&&<small>{t(L('仓满，暂停收米。|Store full. No more purchases.|満杯のため買い取り停止。'))}</small>}</div>}
  {place==='bank'&&<p className="today-price"><b>{t(strings.debt)}　{s.debt}</b><span>{t(strings.next)}　{s.future}</span></p>}
  {place==='yard'&&<p className="today-price"><b>{t(strings.grain)}　{s.grain} / {needs}</b><span>{t(strings.cash)}　{s.cash}</span></p>}
  {place==='hall'&&s.fund!==0&&<p>{t(names[s.fund===1?'supper':'teach'])}</p>}
  {place==='pier'&&s.contract&&<p className="today-price">{t(s.clock<3?L('已接活 · 船装了米才有五文。|Booked · 5 coins only if loaded.|請負済・荷があれば五文。'):s.shipped>0?L('五文工钱已入账。|5 coins already paid.|五文は受取済み。'):L('船没装米，没有工钱。|No load, no pay.|積荷がなく賃金なし。'))}</p>}
  {place==='union'&&(s.clock>=3?<button className="text-btn" onClick={noon}>{t(L('查看午时的账|Check the noon ledger|正午の帳面を見る'))}<ChevronRight size={15}/></button>:<>
    {debate&&<div className="v-hear">
     <div>{(['stall','pier'] as Stop[]).map(k=><button className="secondary" key={k} data-hear={k} aria-pressed={show===k} onClick={()=>{peek(k);hear(k)}}>{found.includes(k)?<Check size={15}/>:<Hand size={14}/>}{t(voices[k].who)}</button>)}</div>
     {show&&<p className="v-talk">{t(reply(show,s))}</p>}{!heard&&<small>{t(askBoth)}</small>}
     {heard&&<p>{t(L('两户意见相反。举手定一边，或让两家一起清点、先留足。这里假设农会能执行议定的办法。|The households disagree. Break the tie or secure a count with both present. We assume a local association able to enforce this agreement.|二軒の意見は割れた。一方に加わるか、両家で在庫を調べ先に確保する。ここでは協会に実行する力があると仮定。'))}</p>}
    </div>}
    {(!debate||heard)&&<Council s={s}/>}
   </>)}
  {s.clock<6&&!!jobs.length&&(!debate||heard)&&<div className="job-stack">
   {jobs.map(j=><button className={'job '+(draft?.job===j.job?'picked':'')} key={j.job} data-job={j.job} aria-pressed={draft?.job===j.job} onClick={()=>{choose(j);quantity(1);sound.cue('paper')}}>
    <b>{t(names[j.job])}<ChevronRight size={16}/></b><small>{t(j.hint)}</small></button>)}
   </div>}
  {draft&&move&&result&&<div className="job-confirm" key={draft.job}>
    {(move.job==='buy'||move.job==='sell')&&<label>{t(L('份数|Units|数量'))} <strong>{amount}</strong>
      <input type="range" aria-label={t(strings.unit)} value={amount} min={1} max={draft.limit} step={1} onChange={e=>quantity(+e.target.value)}/><span>× {s.price} = {s.price*amount}{t(strings.coin)}</span></label>}
    <p>{cost.length?cost.map(v=>t(v.key)+' '+(v.n>0?'+':'')+v.n).join('　·　'):t(names[move.job])}</p>
    <button className="primary" data-act={move.job} onClick={()=>dispatch(move)}><Timer size={17}/>{t(L('就这样办|Do this|実行する'))}　{clockNames[s.clock]} → {clockNames[s.clock+1]}</button>
   </div>}
  {s.clock===6?<button className="primary" onClick={noon}>{t(labels.finish)}</button>:!jobs.length&&<p className="soft">{t(L('此时在这里没有别的事可办了。|Nothing else to do here at this hour.|今はここでほかにできることはない。'))}</p>}
  <Flashback place={place}/>
 </>
}
function FamilyChoice({start}:{start:(n:0|1)=>void}){
 const {t}=useBook()
 return <div className="choose-family">{families.map((f,i)=><button data-role={i} key={i} onClick={()=>start(i===0?0:1)}>
   <div><h3>{t(f.name)}</h3><ArrowRight size={20}/></div>
   <p>{t(f.intro)}</p>
   <span><Wheat size={16}/> {f.grain} / 30 　<Coins size={16}/> {f.cash}　<ReceiptText size={15}/> {t(strings.debt)} 8</span>
  </button>)}</div>
}
function Door({start,rules}:{start:(n:0|1)=>void;rules:()=>void}){
 const {t}=useBook()
 return <main className="testimony gate">
   <aside className="testimony-art"><SceneImage id="granary"/><div className="print-shade"/>
    <div className="frame-text"><div className="film-date">{t(labels.today)}</div><h1>{t(labels.cover)}</h1>
     <p>{t(L('天亮，米行有二十六份米。对岸托船工捎十四份。本地已有九份订单。你刚要出门，隔壁的秀嫂来问，晚些时候能不能匀给她两份。|At first light the shop has 26 units of rice. The other bank has asked the boatman for 14. Local buyers have ordered 9. As you leave, Xiu next door asks if you could spare 2 later.|夜明け、米屋には26の米。対岸は船で14を頼み、村内で9の予約がある。出かけようとしたら、隣の秀さんが後で2つ分けてもらえないかと来た。'))}</p>
    </div>
   </aside>
   <div className="testimony-desk"><TripBar to="village" map="village" maps={['jan27','village']}/>
    <h2>{t(L('这一次，你替哪一家出门？|Which household will you take to market?|どちらの家のために市に行くか'))}</h2>
    <p className="gate-task">{t(L('这里另选一户。假定农会请你来议粮船的去留，前面那户人家是否署名，留在他们自己的故事里。|You take another household’s place. The association has invited you to discuss the boat. The signature on the earlier roll belongs to another family.|ここでは別の家を選ぶ。農民協会に招かれ、米の出荷を話し合う。先ほど名簿に署名するか決めたのは別の家だ。'))}</p>
    <p className="gate-task">{t(L('日落前留足三十份口粮，结清八文欠款。正午船要开。若想改变装船的规矩，午前得去一趟农会。|Keep 30 units of rice and settle 8 coins of debt by dusk. The boat sails at noon. To change the loading rule, visit the association in the morning.|日暮れまでに米30を残し、借金8文を返す。船は正午に出る。積み方を変えるには午前中に農民協会へ。'))}</p>
    <FamilyChoice start={start}/>
    <p className="soft">{t(guide)} {t(labels.model)}</p>
    <div className="leave-case"><button className="text-btn" onClick={rules}><CircleHelp size={16}/>{t(labels.numbers)}</button><a className="text-btn" href="#thread/pond">{t(labels.skip)}<ChevronRight size={15}/></a></div>
   </div>
  </main>
}
function Help(){
 const {t}=useBook()
 return <div className="v-rules"><p>{t(guide)}</p><ol>
  <li>{t(L('点击牌子，人物会沿小路过去。再点一次可以直接到。地点表中的名字可以直接进入。|Click a sign to walk there. Click again to arrive immediately. The destinations list is instant.|札を押すと小道を歩く。もう一度押すとすぐ到着。行き先一覧からも直接入れる。'))}</li>
  <li>{t(L('W A S D 或方向键行走，靠近后按 F 交谈。V 切换视角。鸟瞰可点地面走动，用滚轮缩放。跟随和第一人称可拖动转头，或用 Q E 转向。|Use WASD or arrows to move and F nearby to speak. V changes view. Tap ground and scroll to zoom from above. Drag to look around or turn with Q and E in other views.|WASDか矢印で移動し近くでFを押すと会話。Vで視点変更。俯瞰では地面を押して歩き、ホイールで拡大。ほかの視点はドラッグかQとEで向きを変える。'))}</li>
  <li>{t(L('手机可以按住左下角方向盘滑动，或直接点地点。画面不流畅时可选平面走访，行动和账目完全相同。|On a phone drag the thumb pad or choose a place. Flat view has the same people, actions and accounts.|スマホは左下のパッドを動かすか場所を選ぶ。平面表示でも人、行動、勘定は同じ。'))}</li></ol>
  <Rulebook/>
 </div>
}
const flatPos:Record<Stop,[number,number]>={hall:[19,22],union:[49,18],school:[82,22],field:[11,71],yard:[25,48],stall:[52,46],bank:[82,50],pier:[65,79]}
function Pad({steer}:{steer:(x:number,z:number)=>void}){
 const {t}=useBook(),dot=useRef<HTMLSpanElement>(null)
 const move=(e:PointerEvent<HTMLDivElement>)=>{
  const el=e.currentTarget
  if(!el.hasPointerCapture(e.pointerId))return
  const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2,n=Math.max(26,Math.hypot(x,z))
  steer(x/n,z/n)
  if(dot.current)dot.current.style.transform='translate('+x/n*25+'px,'+z/n*25+'px)'
 }
 const up=()=>{steer(0,0);if(dot.current)dot.current.style.transform=''}
 return <div className="thumb-pad" aria-label={t(L('方向盘|Movement pad|移動パッド'))} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);move(e)}} onPointerMove={move} onLostPointerCapture={up} onPointerCancel={up} onPointerUp={up}><span ref={dot}/></div>
}
function World({day,save,panel,open}:{day:Daybook;save:(d:Daybook)=>void;panel?:Panel;open:(v?:Panel)=>void}){
 const {t}=useBook(),{s,log}=play(day)
 const [mode,view]=useState(0),[flat,setFlat]=useState(false),[unavailable,fail]=useState(false)
 const [near,by]=useState<Stop>(),[way,goTo]=useState<Stop>(),[list,toggle]=useState(false)
 const [ready,readyForWalk]=useState(false)
 const currentWorld=useRef({s,at:day.at,panel})
 currentWorld.current={s,at:day.at,panel}
 const engine=useRef<ReturnType<typeof createWalk>|null>(null),canvas=useRef<HTMLCanvasElement>(null),tags=useRef<PlaceLabels>({})
 const walkTo=useRef<(p:Stop)=>void>(()=>{})
 const atDoor=(p:Stop)=>{
  sound.cue(p==='pier'?'boat':'door')
  const found=day.found||[]
  save({...day,at:p,found:found.includes(p)?found:[...found,p]})
  open(p)
 }
 walkTo.current=atDoor
 const onFoot=(k:Stop,n=false)=>{
  if(flat||!engine.current)atDoor(k)
  else engine.current.goto(k,n)
 }
 const flatNow=()=>{goTo(undefined);by(undefined);view(0);setFlat(true)}
 const broken=()=>{fail(true);flatNow()}
 useEffect(()=>{
  if(flat||!canvas.current)return
  const surface=canvas.current
  let active=true
  readyForWalk(false)
  try{
    if(!surface.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})){broken();return}
  }catch{broken();return}
  import('./walk').then(({createWalk})=>{
    if(!active)return
    const z=currentWorld.current
    engine.current=createWalk(surface,z.s,{labels:tags.current,arrive:x=>walkTo.current(x),closeBy:by,failed:broken,start:z.at,view,way:goTo})
    engine.current.refresh(z.s,!!z.panel)
    readyForWalk(true)
  }).catch(()=>{if(active)broken()})
  return ()=>{active=false;engine.current?.close();engine.current=null}
 },[flat])
 useEffect(()=>{engine.current?.refresh(s,!!panel)},[s.clock,panel,flat,day.family])
 const last=log.at(-1)
 const aim=day.moves.length===0?L('正午船要开。先去米行和河埠听听两家的难处。|The boat sails at noon. Hear the buyer at the shop and the boatman at the wharf.|船は正午に出る。米屋と船着場で二軒の事情を聞こう。'):
  s.clock===6?L('账房收过钱了。回看今晨那条船。|The creditor has come. Check what happened at the wharf.|取り立ては済んだ。船を振り返ろう。'):
  s.clock<3&&!s.votes?L('午前还能去农会议事。没人提议，照旧先装船。|There is still time to meet. Without a change, the boat loads first.|午前なら寄合に行ける。決めなければ船が先。'):
  s.clock<3&&s.votes===-1?L('船不装米了。午前的买卖还会改变村里剩下多少米。|No rice will leave on the boat. Morning trades still change how much stays in the shop.|米は積まない。午前の売買で店に残る量はまだ変わる。'):
  s.clock<3?L('办法已定。米行午前的买卖还会改变装船的数量。|Rule set. Morning trades can still change the load.|決まりはついた。午前の売買で積荷はまだ変わる。'):
  !s.shared?L('秀嫂还没凑齐米。回家可以匀两份给她。|Xiu still needs rice. You can share two at home.|秀さんの米が足りない。家で二つ分けられる。'):
  L('傍晚账房会来。别忘了手里的钱。|The creditor comes at dusk. Check your cash.|夕方に取り立てが来る。手元の銭を確かめよう。')
 const post=(k:Stop,isFlat=false)=><button key={k} data-place={k} ref={el=>{tags.current[k]=el}}
    style={isFlat?{left:flatPos[k][0]+'%',top:flatPos[k][1]+'%'}:undefined}
    className={'place-tag tag-'+k+(k===near?' near':'')+(way===k?' walking':'')}
    onClick={()=>onFoot(k)}>{t(stopName[k])}{(day.found||[]).includes(k)&&<Check size={12}/>}</button>
 const allJobs=possible(s)
 return <main className="village">
  <div className="v-ribbon">
   <TripBar to="village" map="village" maps={['jan27','village']}/>
   <button className="v-family" data-panel="change" onClick={()=>open('change')}><Landmark size={16}/>{t(families[day.family].name)}<RotateCcw size={14}/></button>
   <div className="v-tools">
    <button data-panel="ledger" onClick={()=>open('ledger')}><ReceiptText size={16}/>{t(labels.diary)}</button>
    <button data-panel="help" onClick={()=>open('help')}><CircleHelp size={16}/>{t(labels.how)}</button>
    <button data-flat onClick={()=>flat?setFlat(false):flatNow()} hidden={unavailable}>{t(flat?labels.town:labels.flat)}</button>
   </div>
  </div>
  <div className="v-main">
   <div className="v-map">
    <div className="v-status">
     <div className="v-time"><b>{clockNames[s.clock]}</b><span>{t(hourNames[s.clock])}</span></div>
     {([strings.grain,strings.cash,strings.debt,strings.next] as const).map((str,i)=><span key={i}>{t(str)}<strong className={(i===0&&s.grain<30||i===2&&s.cash<s.debt||i===3&&s.future)?'low':''}>{[s.grain+'/30',s.cash,s.debt,s.future][i]}</strong></span>)}
     <div className="sundial"><span>{t(L('到收账还有|Actions left|残り行動'))} {6-s.clock}</span><div>{Array.from({length:6},(_,i)=><i key={i} className={i<s.clock?'past':''}/>)}</div></div>
    </div>
    <div className={'v-canvas '+(flat?'flat':'mode'+mode)}>
     {flat?<><SceneImage id="hunan"/><div className="veil"/>{stops.map(k=>post(k,true))}</>:<>
      {!ready&&<div className="v-wait" role="status"><Footprints size={18}/>{t(L('村里的路正在展开…|Loading the village…|村を読み込んでいます…'))}</div>}
      <canvas ref={canvas} aria-label={t(labels.town)} tabIndex={0}/>
      {stops.map(k=>post(k))}
      <div className="v-cameras">{viewNames.map((v,i)=><button key={i} aria-pressed={mode===i} data-view={i} onClick={()=>engine.current?.view(i)}>{t(v)}</button>)}</div>
      {mode===0?<div className="v-zoom">
       <IconBtn label={t(L('放大|Zoom in|拡大'))} onClick={()=>engine.current?.zoom(.28)}><Plus size={15}/></IconBtn>
       <IconBtn label={t(L('缩小|Zoom out|縮小'))} onClick={()=>engine.current?.zoom(-.28)}><Minus size={15}/></IconBtn>
      </div>:<Pad steer={(x,z)=>engine.current?.steer(x,z)}/>}
      {way?<button className="arriving" onClick={()=>onFoot(way,true)}><Footprints size={15}/>{t(L('直接到|Go straight to|直行'))} {t(stopName[way])}<ChevronRight size={15}/></button>:
       near&&<button className="arriving" onClick={()=>onFoot(near,true)}><Hand size={16}/>{t(stopName[near])} · {t(L('交谈|Talk|話す'))} F</button>}
     </>}
    </div>
    <div className="v-news">
     <div role="status">{last&&<span>{clockNames[s.clock-1]}　{moveName(last.move,t)}</span>}<p>{t(aim)}</p></div>
     {s.clock===6?<button className="primary" onClick={()=>open('end')}>{t(labels.finish)}<ArrowRight size={16}/></button>:s.clock>0?<button className="text-btn" data-undo onClick={()=>save({...day,moves:day.moves.slice(0,-1)})}><Undo2 size={16}/>{t(L('撤一步|Undo|一つ戻る'))}</button>:null}
    </div>
   </div>
   <aside className="v-sidebar">
    <p className="kicker">{t(labels.today)}</p>
    <h1>{t(labels.cover)}</h1>
    <p className="v-how">{s.clock===6?t(L('今日的决定已存进手记。|The day is in your notebook.|今日の決定は手記に残った。')):t(L('18 点自动收账。留够三十份粮，还完八文。|Collection at 18:00. Keep 30 rice and repay 8 coins.|18時に取り立て。米30を残し、8文を返す。'))}</p>
    <button className="market-button" data-panel="noon" onClick={()=>open(s.clock<3?'rules':'noon')}>
     <span>{t(strings.store)} <b>{s.store}</b>　·　{t(strings.price)} <b>{s.price}</b></span>
     <span>{s.clock<3?(s.votes?t(policyName(s.votes)):t(strings.unknown)):t(strings.boat)+' '+s.shipped} <ChevronRight size={15}/></span>
    </button>
    <div className="walk-intro"><b>{t(labels.menu)}</b><small>{t(L('直接走访|Enter instantly|直接訪問'))}</small><button aria-expanded={list} onClick={()=>toggle(!list)}><List size={17}/>{t(labels.menu)}</button></div>
    <div className={'walk-list '+(list?'show':'')}>{(['stall','pier','union','field','bank','hall','school','yard'] as Stop[]).map(k=>{
     const v=allJobs.filter(j=>j.place===k)
     return <button key={k} data-go={k} onClick={()=>{toggle(false);onFoot(k,true)}}>
      <span>{t(stopName[k])}</span><small>{t(v.length?fieldJob[k]:L('听听近况|Ask for news|近況を聞く'))}</small><ChevronRight size={14}/></button>
    })}</div>
    {unavailable&&<p className="soft">{t(L('此设备未启用三维显示，已切到平面。|3D unavailable. Using flat view.|3Dが使えないため平面で表示。'))}</p>}
    <p className="v-tip">{t(guide)}</p>
    <a className="text-btn" href="#thread/pond">{t(labels.next)}<ChevronRight size={15}/></a>
   </aside>
  </div>
 </main>
}
export default function Village(){
 useVisit('village')
 const {user,t,set}=useBook(),prev=user.stories.hunan,d=prev?.day
 const [panel,open]=useState<Panel|undefined>(d?.moves.length===6?'end':undefined)
 const state=d?play(d).s:initial(0)
 const save=(day:Daybook)=>{
  const when=Date.now(),entry:Session={...(prev||{choices:{},memo:'',act:0}),when,day,version:2}
  set({stories:{...user.stories,hunan:entry},trail:{...user.trail,at:'village',when}})
 }
 const [round,begin]=useState(0)
 const start=(family:0|1)=>{
  const past:Year[]=[...(d?.previous||[])]
  if(d?.moves.length===6)past.push({family:d.family,moves:d.moves})
  save({family,moves:[],previous:past.slice(-5),found:[]});begin(x=>x+1);open(undefined);sound.cue('bell')
  window.scrollTo(0,0)
 }
 const rewind=(index:number)=>{if(d)save({...d,moves:d.moves.slice(0,index)});open(undefined)}
 const hear=(k:Stop)=>{if(d&&!(d.found||[]).includes(k))save({...d,found:[...(d.found||[]),k]})}
 const dispatch=(m:Move)=>{
  if(!d)return
  const event=act(state,m)
  save({...d,moves:[...d.moves,m]})
  const noon=event.after.clock===3,late=event.after.clock===6
  sound.cue(noon?'bell':late?'gong':m.job==='sell'||m.job==='buy'?'rice':'stamp')
  open(noon?'noon':late?'end':undefined)
 }
 const title=panel==='help'?labels.how:panel==='rules'?labels.numbers:panel==='ledger'?labels.diary:panel==='end'?labels.finish:panel==='noon'?labels.lunch:panel==='change'?labels.family:panel?stopName[panel]:ui.close
 return <>
  {d?<World key={round} day={d} panel={panel} save={save} open={open}/>:<Door start={start} rules={()=>open('rules')}/>}
  {panel&&<Sheet key={panel} wide={panel==='noon'||panel==='end'} title={t(title)} extra={'v-sheet v-'+panel} onClose={()=>open(undefined)}>
    {panel==='rules'?<Rulebook/>:panel==='help'?<Help/>:d&&(
     panel==='change'?<>
      <p>{t(state.clock===6?L('这一家保留在对照账里。选另一家试试。|This day stays for comparison. Try another family.|この日の結果は比較用に残る。別の家で試そう。'):L('选一家重新开始，会替换今天尚未完成的安排。|Choosing a household replaces this unfinished day.|家を選ぶと、進行中の一日が置き換わる。'))}</p><FamilyChoice start={start}/>
     </>:panel==='ledger'?<>
      <TimelineLog year={d}/><div className="v-ops">{!!state.clock&&<button className="text-btn" onClick={()=>rewind(state.clock-1)}><Undo2 size={16}/>{t(L('撤回最后一笔|Undo last entry|最後の一件を戻す'))}</button>}<button className="text-btn" onClick={()=>open('rules')}>{t(labels.numbers)}</button></div>
     </>:panel==='noon'?<Noon day={d} again={rewind} close={()=>open(undefined)}/>:panel==='end'?<Dusk day={d} again={rewind} switchFamily={start}/>:<>
      <Conversation place={panel} s={state} found={d.found||[]} hear={hear} dispatch={dispatch} noon={()=>open(state.clock===6?'end':'noon')}/>
      <button data-dismiss className="text-btn v-back" onClick={()=>open(undefined)}>← {t(L('回村里 · 不用时|Back to the village · no time spent|村に戻る・時間は進まない'))}</button>
     </>)}
  </Sheet>}
 </>
}
