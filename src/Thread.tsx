import {useEffect,useRef,useState} from 'react'
import {ArrowRight,Check,CircleHelp,ChevronRight,FileText,Hand,LockOpen,PenLine,RotateCcw,ScrollText} from 'lucide-react'
import {useBook,SourceLink,SceneImage,Sheet} from './common'
import {L,ui} from './edition'
import {num,go,type Pathway,type Text} from './book'
import {Extract} from './Extract'
import {stages,stageFor,type Turn} from './testimony'
import {TripBar,useVisit} from './Journey'
import {sound} from './sound'
import {play,report,strings,market} from './life'
import {clothLog,Currency,EventMap,LawBook} from './CaseWork'
import LeaseTable,{PreviousDeal} from './LeaseTable'
import {same,bargain,summarize} from './bargain'
import {Evidence,OtherReading} from './Evidence'
import Editorial,{NewHeading,Afterword} from './Editorial'
import {HearingDesk} from './HearingDesk'
import {hearingLine} from './hearing'
import {SourceMap} from './Atlas'

const points:Record<string,string>={lease:'tang',roll:'tang',loan:'fund',raid:'raid'}
const before:Record<string,string[]>={lease:['jun26','jan27'],roll:['jun26','jan27'],raid:['jan27','may27'],base:['may27','oct28'],council:['oct28','nov31','oct35'],land:['may42','oct45'],verdict:['oct45','aug49']}
const warnings:Record<string,Text>={
 lease:L('图示北伐前后，六月与次年一月|Map snapshots · June and the following January|地図は北伐前後の6月と翌1月'),
 roll:L('地图可对照次年一月的进军|Compare the advance by the following January|地図で翌年1月までの進軍を比較'),
 council:L('地图取事前的 1931 年和稍后的长征|Maps before and after · 1931 and the Long March|地図は1931年と後の長征を表示'),
 verdict:L('地图为两个月后的八月形势|Map · August, two months later|地図は2か月後の8月の情勢')
}
const specimen=L('情境复原 · 人物与对白为虚构|Reconstruction · invented characters and dialogue|場面再構成・登場人物と会話は創作')
const revealLabel=L('读当年的文字|Read the period text|当時の文章を読む')
const rollLabels=[L('本户留名|Household signed|一家として署名'),L('暂缓登记|Decision deferred|登録を保留'),L('本户空白|Left unsigned|空欄のまま')]
const echoLabels:Record<string,Text[]>={
 roll:[L('你把这家的名字留在会簿上。听到省城的事，家人又问起那本册子。|Your name is on the roll. After the news from Changsha the family asks about that book again.|家の名を記した。長沙の知らせを受け、家族は名簿をまた気にし始めた。'),L('你说等邻家先签。如今邻家来问，册子交到哪里去了。|You waited for a neighbour to sign. Now they come to ask where the roll is.|隣の署名を待つと言った。今、その隣人が名簿の行方を尋ねて来た。'),L('你没有署名。即便没有留下名字，今天你也进不了这扇门。|You left the line blank. Yet you too are locked out today.|署名しなかった。それでも今日はこの門に入れない。')],
 loan:[L('旧契还在手里。能换一家借钱的机会少了。|You still hold the deed. One alternative lender is gone.|古い証書は手元に残り、別の貸し手が一つ消えた。'),L('你打算同邻人凑钱。若要兑现布币，现在又该找谁？|You wanted to pool cash. Who could redeem a cloth note now?|隣と金を出し合うつもりだった。今、布幣は誰が換えてくれるか。'),L('你上次进过的柜台，就在这扇门后。|The counter you visited is behind this door.|先日訪ねた窓口がこの門の奥にあった。')]
}
export const labelFor=(q:Turn,n:number)=>q.id==='verdict'&&n===4?L('我选的材料与判断|My evidence and judgment|私が選んだ資料と判断'):q.id==='roll'?rollLabels[n]:q.people[n]?.caption
export const selection=(trail:Pathway,id:string)=>(trail.opened[id]||[]).filter(x=>stageFor(id)?.people[x])
export function NotesFromRoad({hide}:{hide?:string}){
 const {t,user}=useBook(),p=user.trail,d=user.stories.hunan?.day
 const run=d&&play(d),noon=run?.log[2]?.before,account=noon&&market(noon,noon.votes)
 const visited=stages.filter(x=>x.id!==hide&&(selection(p,x.id).length||p.notes[x.id]))
 if(!visited.length&&!d&&!hide)return null
 return <div className="notes-road"><small>{t(L('个人选择与手记 · 史料可回各站核对|My decisions and notes · open a stop to check its sources|私の選択と手記・各場面で史料を確認'))}</small>{hide==='verdict'&&<OtherReading/>}{visited.map(x=>{
   const picks=selection(p,x.id)
   return <div key={x.id}><a href={'#thread/'+x.id}>{t(x.time)} · {t(x.object)}<ChevronRight size={14}/></a>
    {!!picks.length&&<p>{picks.map(i=>t(labelFor(x,i))).join('　·　')}</p>}{x.id==='pond'&&p.hearing?.sealed&&<p>{hearingLine(p.hearing,t)}</p>}{x.id==='loan'&&clothLog(p,t).map(s=><p key={s}>{s}</p>)}{x.id==='lease'&&p.bargains?.length?<PreviousDeal past={p.bargains} details/>:null}{x.id==='verdict'&&p.notes.headline&&<strong>{p.notes.headline}</strong>}{x.id==='verdict'&&p.notes.evidence&&<blockquote>{p.notes.evidence}</blockquote>}{p.notes[x.id]&&<blockquote>{p.notes[x.id]}</blockquote>}{x.id==='verdict'&&p.notes.afterword&&<blockquote>{p.notes.afterword}</blockquote>}</div>
  })}
  {d&&<div><a href="#village">{t(L('赶集那天 · 推演|Market day · simulation|市の日・試算'))}<ChevronRight size={14}/></a><p>{report(play(d).s,t)}</p>
   {account&&run&&<p>{t(L('本地交付|Local orders|村の注文'))} {account.local}/9　·　{t(L('送到对岸|Other bank|対岸へ'))} {account.shipped}/14　·　{t(L('秀嫂收到|Xiu received|秀さんへ'))} {run.s.shared?2:0}/2</p>}</div>}
 </div>
}
function Echo({id}:{id:string}){
 const {t,user}=useBook(),p=user.trail,d=user.stories.hunan?.day,s=d&&play(d).s
 const pick=(key:string)=>selection(p,key)[0]
 const earlier= (key:string)=>p.resolved.includes(key)&&pick(key)!==undefined
 let memory:string[]=[]
 const agreement=p.bargains?.at(-1)
 if(agreement&&earlier('lease')){
  const v=bargain(agreement)
  if(id==='roll'){
   memory.push(t(L('上一次推演|Your last trial|前回の試算'))+'　'+summarize(agreement,t))
   memory.push(t(v.result==='farm'?L('陈婶和阿生都信守了承诺，田却被收回。入会以后，谁能替失去田的人说话？|Both kept their word, yet you lost the field. Who can speak for evicted families?|二人とも約束を守ったのに、田を失った。誰が小作人のために声を上げるのか。'):v.result==='backed'?L('县里已经替你作过保。为了一年以后的事，你还愿不愿把名字留给农会？|The county has kept you on for a season. Would you put your name down for the years beyond it?|県は一年守ってくれた。その先のために協会に名前を残すか。'):v.result==='old'?L('你已经见过两个人守诺的分量。若不写下名字，来年还能相互认账吗？|Two promises carried weight. Can you count on them next year without names in writing?|二人の約束は力になった。来年も名前を記さずに頼れるだろうか。'):v.rent==null?L('明年的田已经转给别人。下一户收到同样的口信，你还愿意站出来吗？|Your field has gone to someone else next year. Will you speak up for the next family to be threatened?|来年の田はもう別の家に貸し出された。次の家が同じ目に遭う時、声を上げるだろうか。'):L('你答应了涨租。若东家还要再加一次，这次愿意留下名字吗？|You accepted an increase. Would you sign now in case the rent goes up again?|値上げは受け入れた。さらに上がるとしたら、今度は名前を記すか。')))
  }
  if(id==='roll'&&v.chen)memory.push(t(L('陈婶让孩子来提醒你，明春若有人来找你接她家的田，记得当晚的约定。|Mrs Chen sends a reminder. If you are offered her field next spring, remember your promise.|陳さんからの伝言が届く。「来春、うちの田を借りてくれと言われても、あの約束を忘れないで」')))
  if(id==='raid'&&v.result==='old')memory.push(t(L('上次推演，你们靠两户人家的约定保住旧租。若不能再公开碰头，明年谁还敢应承？|Two households helped save your lease. Who will promise again if meeting openly is dangerous?|二軒の約束で小作料を守った。公然と会えなくなったら誰が約束できるか。')))
 }
 if(id==='raid') for(const k of ['roll','loan']){if(earlier(k))memory.push(t(echoLabels[k][pick(k)]))}
 if(id==='base'&&p.bankVisit)memory.push(...clothLog(p,t))
 if(id==='loan'&&s&&s.clock===6)memory.push(t(L('你在赶集那天留下的账（推演）|From your simulated market day|市の日の試算'))+' · '+t(strings.debt)+' '+s.debt+'　'+t(strings.next)+' '+s.future)
 if(id==='pond'&&s&&s.clock>=3) memory.push(t(L('午钟响时，船上装了|At noon the boat took|正午、船に載った穀物'))+' '+s.shipped+'　·　'+t(L('这回，你要决定别人出多少。|Now you set someone else’s share.|今度は他人の負担を決める。')))
 if(id==='land'&&earlier('lease'))memory.push(t(L('一九二六年，你带着租帖迈出的第一步|Your first step with the 1926 lease|1926年、証書を手に最初にしたこと'))+'　'+t(stageFor('lease')!.people[pick('lease')].caption))
 if(id==='verdict')return <details open className="road-review"><summary>{t(L('我带来的证据|What I brought with me|持ち寄った根拠'))}</summary><NotesFromRoad hide="verdict"/><a href="#journal">{t(L('翻看手记|Open notebook|手記を開く'))} →</a>　<a href="#thread/mill">{t(L('回到上海纱厂|Back to the Shanghai mill|上海の工場に戻る'))} →</a></details>
 return memory.length?<aside className="memory-slip"><ScrollText size={18}/><div>{memory.map(x=><p key={x}>{x}</p>)}</div></aside>:null
}
function Harvest({mode,compare}:{mode:number;compare:boolean}){
 const {t,user,set}=useBook(),size=user.trail.harvest??80
 const change=(harvest:number)=>set({trail:{...user.trail,harvest,when:Date.now()}})
 const rent=Math.round(size*[.50,.375,0][mode])
 return <div className="divide-grain">
  <label>{t(L('假定主粮收成|Assumed harvest|仮の収穫量'))} <strong>{size}</strong><input type="range" value={size} min="40" max="120" step="8" onChange={e=>change(+e.target.value)}/></label>
  {compare&&<table className="rice-log"><thead><tr><th>{t(L('条件|Case|条件'))}</th><th>{t(L('租|Rent|小作料'))}</th><th>{t(L('租后余粮|Left|残り'))}</th></tr></thead><tbody>{stageFor('land')!.people.map((v,i)=><tr key={i} className={i===mode?'picked':''}><td>{t(v.caption)}</td><td>{size*[.5,.375,0][i]}</td><td>{size*[.5,.625,1][i]}</td></tr>)}</tbody></table>}
  {!compare&&<><div className="sacks" aria-hidden>{Array.from({length:24},(_,i)=><i className={i<rent/size*24?'collected':''} key={i}/>)}</div>
  <div aria-live="polite"><span>{t(L('交给旧东家|Rent to owner|元の地主へ'))} <b>{rent}</b></span><span>{t(L('租后余粮|After rent|支払後の残り'))} <b>{size-rent}</b></span></div></>}
 </div>
}
function CasePaper({stage:q,active:i,picks,done}:{stage:Turn;active:number;picks:number[];done:boolean}){
 const {t}=useBook(),id=q.id

 if(id==='verdict')return null
 const a=Math.max(i,0)
 return <div className={'case-paper paper-'+id}>
   <header><span>◆　{t(q.object)}</span><span>{t(L('示意|Model|模式図'))}</span></header>
   {id==='mill'&&<div className="addresses"><b>5.15　{t(L('厂内|Inside the mill|工場内'))}</b><i/><b>5.30　{t(L('南京路|Nanking Road|南京路'))}</b></div>}
   {id==='lease'&&<div className="lease-strip">
    <b>{t(L('承租此田，秋后交谷|Field leased, rent in grain after harvest|借り田、秋の収穫後に納める'))}</b>
    <span className={'message-slip'+(done?' crossed':'')}>{t(L('另附口信 · 来年加租加押|Word from the owner · raise rent and deposit|別の伝言・来年は小作料と小作保証金を増す'))}</span>
    {done&&<em>{t(L('合议抵制|Resisted together|共同で拒む'))}</em>}</div>}
   {id==='roll'&&<div className="roll-strip">
    <div className="names-band">{Array.from({length:9},(_,n)=><span key={n} className={n===5?'mine':''}>{n===5?done&&a===0?<span className="fingerprint"/>:t(L('本户|You|自家')):n%3!==1?'〆':''}</span>)}</div>
    {done&&<strong>{t(rollLabels[a])}</strong>}{done&&<p>{t(L('会员 30–40 万 → 200 万　·　可带动约 1,000 万人|Members 300–400k → 2m · about 10m within reach|会員30～40万 → 200万・指導可能とされた約1千万人'))}</p>}</div>}
   {id==='pond'&&<div className="pond-strip"><b>{t(L('塘埂缺口|Leak in the bank|堤の漏れ'))}</b><span> ⇢ </span><b>{i<0?t(L('待议|Unresolved|未決')):t(q.people[i].caption)}</b></div>}
   {id==='loan'&&(done?<div className="cloth-note"><strong>壹 圓</strong><span>{t(L('可兑换的布币 · 字样示意|Redeemable cloth note · illustration|換金可能な布幣・文字はイメージ'))}</span></div>:<div className="lease-strip"><b>{t(L('今借种钱，秋收归还|For seed, due at harvest|種代として借り、秋に返す'))}</b><span>{t(L('出借人|Lender|貸し手'))} __________</span></div>)}
   {id==='raid'&&<div className="date-thread">{q.people.map((p,k)=><span key={k} className={picks.includes(k)||done?'there':''}>{t(p.caption)}</span>)}</div>}
   {id==='base'&&<div className="lease-strip">
    <b>{t(L('盐 · 布 · 药|Salt · cloth · medicine|塩・布・薬'))}</b>
    </div>}
   {id==='council'&&<div className="agenda-strip">{[0,1].map(k=><div key={k}><b>{k+1}.</b>{picks[k]!=null?t(q.people[picks[k]].caption):'________________'}</div>)}</div>}
   {id==='land'&&<Harvest mode={a} compare={done}/>}
  </div>
}
const visitNames:Record<string,Text>={
 mill:L('追一追跨海而来的思想|Trace ideas across the sea|海を渡る思想を追う'),
 council:L('沿时间往前 · 从夜校到战时|Follow the years · night school to war|時を追う・夜学から戦時へ'),
 land:L('回到 1945 年的重庆谈判|Visit the 1945 negotiations|1945年の重慶交渉へ'),
 verdict:L('对读美国观察者的报告|Read an American observer|米国側の報告も読む')
}
export default function Thread({chapter,variation}:{chapter:string;variation?:string}){
 const {user,set,t}=useBook(),p=user.trail
 const q=stageFor(chapter)??stages[0],id=q.id,table=id==='lease'&&variation==='table',to='thread/'+id+(table?'/table':'')
 useVisit(to)
 const picks=selection(p,id),done=p.resolved.includes(id)
 const [current,focus]=useState<number>(picks.at(-1)??-1)
 const [source,sources]=useState(false),[map,show]=useState(false),[which,locate]=useState('')
 const sheet=useRef<HTMLDivElement>(null),evidence=useRef<HTMLDivElement>(null)
 const person=q.people[current]
 const agenda=id==='council',single=id==='roll'||id==='pond'||id==='verdict'||id==='base'
 const minimum=agenda?2:id==='land'||id==='raid'?3:1
 const citeNeeded=id==='verdict'&&current===4&&!p.notes.evidence&&!p.notes[id]?.trim()
 const lost=id==='roll'&&!!p.bargains?.length&&bargain(p.bargains.at(-1)!).rent==null
 const enough=picks.length>=minimum&&!citeNeeded
 const update=(patch:Partial<Pathway>)=>set({trail:{...p,at:to,when:Date.now(),...patch}})
 const moveTo=(target:HTMLElement|null,top=false)=>requestAnimationFrame(()=>{
   if(!target)return
   const r=target.getBoundingClientRect()
   if(top||r.top<0||r.bottom>innerHeight-12)target.scrollIntoView({block:top?'start':'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 })
 const select=(i:number)=>{
  sound.cue(id==='raid'?'door':'paper',i/4-.4)
  let next=single?[i]:agenda&&picks.includes(i)?picks.filter(j=>j!==i):picks.includes(i)?id==='land'?[...picks.filter(j=>j!==i),i]:picks:[...picks,i]
  if(agenda&&next.length>2)next=[picks[0],i]
  const active=agenda&&!next.includes(i)?next.at(-1)??-1:i
  focus(active)
  update({opened:{...p.opened,[id]:next},...(id==='verdict'&&i!==4&&p.notes.evidence?{notes:{...p.notes,evidence:''}}:{})})
  if(active>=0)moveTo(sheet.current)
 }
 const resolve=()=>{
   if(!enough&&!table)return
   sound.cue(id==='raid'?'door':id==='roll'?'stamp':'gong')
   if(table){
    const active=p.draft
    const previous=p.bargains||[]
    const matched=active&&previous.some(x=>same(x,active))
    const final=matched?[...previous.filter(x=>!same(x,active!)),active!]:previous
    update({at:'thread/lease',opened:{...p.opened,lease:picks.length?picks:[active?.door||0]},resolved:[...new Set([...p.resolved,id])],bargains:final})
    go('thread/lease')
    return
   }
   update({resolved:[...new Set([...p.resolved,id])]})
   moveTo(evidence.current,true)
 }
 const reset=()=>{
  focus(-1);update({opened:{...p.opened,[id]:[]},resolved:p.resolved.filter(v=>v!==id)})
  window.scrollTo({top:0})
 }
 const note=<label className="travel-note"><span><PenLine size={16}/>{id==='verdict'?t(L('我的判断 · 可以留白|My argument · optional|私の判断・任意')):t(ui.note)}</span>
  <textarea maxLength={2600} rows={id==='verdict'?4:2} value={p.notes[id]||''} placeholder={t(id==='verdict'?L('我原以为……后来……我仍想知道……|I thought… Then… What I still want to know…|初めは……その後……まだ知りたいことは……'):L('把一个还没有答案的问题带走……|Take an unanswered question with you…|答えの出ない問いを残す…'))} onChange={e=>update({notes:{...p.notes,[id]:e.target.value}})}/></label>
 const mapAllowed=before[id]||[q.map]
 const lastDay=user.stories.hunan?.day
 const settled=lastDay&&lastDay.moves.length===6&&!(play(lastDay).s.debt+play(lastDay).s.future)
 const premise=id==='loan'&&settled?L('上回的账结清了。下种前，手头还得周转。放钱的人看了看你，连连摆手。“上回的账是清了，今年我一文也不借。”你把没填的借据折好。|Your last debt is paid. Before sowing you need working cash again. The old lender shakes his head. “You paid me back. This year I won’t lend a single coin.” You fold the blank slip.|前の借金は返した。それでも種まきには現金が要る。貸し手は首を振った。「前の分は受け取った。今年は一文も貸さないよ」。白紙の借用証を畳んだ。'):q.premise
 const gallery=done&&id==='lease'?'register':q.art
 const focusMap=id==='lease'&&done?'jan27':q.map
 const point=id==='raid'?['nanking','raid','close'][current]||'close':points[id]
 const buttonLabel=id==='roll'&&current>=0?t(rollLabels[current])+' · '+t(q.after):t(q.after)
 useEffect(()=>{if(done){window.scrollTo(0,0)}},[id])
 if(table)return <LeaseTable start={current} resolve={resolve}/>
 const atTable=()=>{
   const d=p.draft??{use:'keep' as const,asked:false,enforced:false,self:false,door:0}
   update({draft:{...d,door:current>=0?current:0}})
   go('thread/lease/table')
 }
 return <main className={'testimony chapter-'+id+(done?' is-read':'')}>
  <aside className="testimony-art">
    <SceneImage key={gallery} id={gallery}/>
    <div className="print-shade"/>
    <div className="frame-text">
     <button className="film-date" onClick={()=>show(true)}>{t(q.time)}　·　{t(q.place)}<ChevronRight size={17}/></button>
     <h1>{t(q.title)}</h1>
     <p>{t(premise)}</p>
     <button className="micro-credit" onClick={()=>sources(true)}><CircleHelp size={14}/>{t(specimen)}</button>
    </div>
  </aside>
  <div className="testimony-desk">
   <TripBar to={to} map={focusMap} maps={mapAllowed} point={point}/>
   {warnings[id]&&<small className="map-foot">{t(warnings[id])}</small>}
   <Echo id={id}/>
   {id==='raid'&&<Currency june/>}
   {!done&&<div className="choose-turn">
    <h2>{t(q.ask)}</h2>
    <CasePaper stage={q} active={current} picks={picks} done={false}/>
    {id==='raid'&&<EventMap active={current} pick={select} open={g=>{locate(g);show(true)}}/>}
    {id==='roll'&&<div className="table-voices">{q.people.map((v,k)=><p key={k}><b>{t(v.label)}</b>　{t(lost&&k===0?L('明年这块田就不归我们种了。等到再找田的时候，下一家肯不肯替我们说话？|We have lost next year’s lease. When we look for another field, will a neighbour stand up for us?|来年はこの田を借りられない。次に田を探すとき、近所の誰かが力を貸してくれるだろうか。'):v.reply)}</p>)}</div>}
    <div className="try-list">
     {q.people.map((w,i)=><button key={i} data-offer={i} aria-pressed={picks.includes(i)} className={current===i?'current':''} onClick={()=>select(i)}>
      <small>{picks.includes(i)?<Check size={16}/>:num(i+1)}</small><span>{t(w.caption)}</span><ChevronRight size={16}/></button>)}
    </div>
    <div ref={sheet} className="first-reply">
     {person&&<div className="response" key={current} aria-live="polite">
       {id!=='roll'&&<><strong>{t(person.label)}</strong><p>{t(person.reply)}</p></>}
       {person.trace&&<Extract compact aid={person.trace[0]} at={person.trace[1]} context={t(q.ask)}/>}
       {person.ref&&<SourceLink source={person.ref}/>}
     </div>}
     {id==='verdict'&&current===4&&<Evidence write={evidence=>update({notes:{...p.notes,evidence}})}/>}
     {id==='verdict'&&current===4&&p.notes.evidence&&<blockquote className="selected-proof">{p.notes.evidence}</blockquote>}
     {id==='verdict'&&<><NewHeading/>{note}</>}
     {person&&<div className="commit">
       {id==='lease'?<><button className="primary" data-bargain onClick={atTable}><Hand size={17}/>{t(L('入夜了，带一袋谷去谈|Negotiate with one sack of grain|夜、一袋を手に交渉する'))}<ArrowRight size={17}/></button><button className="text-btn commit-turn" onClick={resolve}>{t(L('先读十月的记录|Read the October account first|十月の記録を先に読む'))}</button></>:enough?<button className="primary commit-turn" onClick={resolve}>{id==='roll'?<Hand size={18}/>:<LockOpen size={17}/>}{buttonLabel}<ArrowRight size={17}/></button>:
        <p className="soft">{t(citeNeeded?L('点选一行手记，或在上面写下自己的判断。也可以改选另一件事。|Choose a line, write your own judgment above, or select another event.|手記から一行を選ぶか、上に自分の考えを書く。別の出来事も選べる。'):agenda?L('还空着一行。再选一项，点已选项可撤回。|One more place. Tap a selected item to remove it.|あと一行。選んだ項目は再度押すと外せる。'):L('三处都看过，再放在一起比较。|Open all three to compare.|三つとも開いて比べる。'))}</p>}
       {enough&&agenda&&<p className="left-out">{t(L('这次搁下的事|Waiting until next time|見送った議題'))}　{q.people.filter((_,i)=>!picks.includes(i)).map(w=>t(w.caption)).join(' · ')}</p>}
     </div>}
    </div>
   </div>}
   <div ref={evidence} className="evidence">
    {done&&<>
     <div className="history-leaf">
      <span className="kicker"><FileText size={15}/> {t(q.stamp)}</span>
      <h2>{t(q.object)}</h2>
      <div className="choice-back"><span>{id==='raid'||id==='land'?t(L('已对照三份材料|Three records compared|三つの資料を比較済み')):picks.map(i=>t(labelFor(q,i))).join('　→　')}</span><button onClick={reset}><RotateCcw size={14}/>{t(L('重走|Retry|やり直す'))}</button></div>
      {id==='lease'&&<>{p.bargains?.length?<PreviousDeal past={p.bargains} details/>:null}<a className="link-line" href="#thread/lease/table" data-replay-lease>{t(L('回到灯下，换个条件再谈|Change the terms and bargain again|条件を変えてもう一度交渉'))} <RotateCcw size={15}/></a><small className="folio-mark">{t(L('以下为毛在报告中的记载|Below · the account in Mao’s report|以下は毛の報告による記述'))}</small></>}
       <CasePaper stage={q} active={current} picks={picks} done/>
      {id==='verdict'&&<Editorial current={current}/>}
       {id==='raid'&&<div className="raid-dates">{q.people.map(w=><p key={w.label[0]}><b>{t(w.caption)}</b>　{t(w.label)}</p>)}</div>}
      {agenda&&<p className="left-out">{t(L('未上议程|Left off|議題外'))}　{q.people.filter((_,i)=>!picks.includes(i)).map(w=>t(w.caption)).join(' · ')}</p>}
      <p className="reveal-copy">{id==='mill'&&t(L('两次开枪的人不同。5 月 15 日打死顾正红的是日方厂内人员，30 日南京路开枪的是公共租界巡捕。|The gunmen were different. Japanese mill personnel shot Gu Zhenghong on 15 May. International Settlement police fired on Nanking Road on 30 May. |二度の発砲は別の主体による。5月15日に顧正紅を撃ったのは工場の日本側の人、30日に南京路で発砲したのは共同租界の警察だ。'))}{t(q.document)}</p>
      {id==='roll'&&current>0&&<p>{t(L('你家这一行暂时空着。这张统计表也无法说明，空白里有多少是观望，多少是反对。|Your line remains blank. The totals cannot distinguish waiting from opposition.|あなたの家の欄は空白のまま。集計からは様子見と反対を区別できない。'))}</p>}
      {id==='roll'&&<div className="link-count"><span>1</span><i/> <span>5?</span><small>{t(L('用总数折算 · 每户实际人数不同|Ratio of estimates · real households varied|推計の比・戸別の人数は異なる'))}</small></div>}
      {(id==='lease'||id==='raid'||id==='base')&&<button className="text-btn" onClick={()=>show(true)}>{t(id==='lease'?L('把北伐前后的地图叠起来|Compare maps before and after the advance|北伐前後の地図を重ねる'):id==='raid'?L('在地图上追踪军队与银行|Trace the troops and bank|地図で軍と銀行を追う'):L('谁在这片山地周围？|Who surrounds the hills?|山を囲むのは誰か'))}<ChevronRight size={14}/></button>}
      {id==='loan'&&<Currency/>}
       {id==='base'&&<LawBook/>}
       {id==='pond'&&<HearingDesk/>}
       <p className="margin-ask">{t(q.question)}</p>
      <div className="why-read"><strong>{t(revealLabel)}</strong>{user.lang!=='zh'&&<small>{t(ui.translation)}</small>}</div>
      {q.traces.map(([aid,at],k)=><Extract key={aid+at} aid={aid} at={at} compact={k>=(id==='verdict'?2:1)} context={t(q.question)}/>)}
      <button className="micro-credit" onClick={()=>sources(true)}><CircleHelp size={14}/>{t(ui.source)}</button>
     </div>
     {id==='verdict'&&<NewHeading/>}
     {note}
     {id==='verdict'&&<><Afterword/><button className="text-btn" onClick={()=>moveTo(evidence.current,true)}>{t(L('看改好的报样|Review revised proof|直した紙面を見る'))} ↑</button></>}
     <div className="leave-case">
      {id==='council'&&q.visit&&<a className="primary" href={'#'+q.visit}>{t(visitNames[id])}<ArrowRight size={17}/></a>}
      <a className={id==='council'?'text-btn':'primary'} data-next={id} href={'#'+q.next}>{t(q.nextName)}<ArrowRight size={17}/></a>
      {id==='roll'&&<a className="text-btn" href="#thread/pond">{t(L('略过赶集，去修塘|Skip market day and visit the pond|市を飛ばし、池へ進む'))}<ChevronRight size={15}/></a>}
      {q.visit&&id!=='council'&&<a className="text-btn" href={'#'+q.visit}>{t(visitNames[id])}<ChevronRight size={15}/></a>}
     </div>
    </>}
   </div>
   {!done&&<div className="leave-case"><button className="text-btn" onClick={()=>sources(true)}><CircleHelp size={15}/>{t(ui.source)}</button><a className="text-btn" href={'#'+q.next}>{t(L('跳过此处|Skip this stop|この場面を飛ばす'))}<ChevronRight size={14}/></a></div>}
  </div>
  {source&&<Sheet title={t(ui.source)} onClose={()=>sources(false)}>
    <p>{t(L('插画、人物、物件和可选行动为复原或假设。回信和对话是编写的。没有你的历史档案。下列书页和史料可以逐一核对史实。外部链接需联网。|The images, roles, objects, decisions and replies are reconstructions. They do not document a real participant. Compare the passages and records below. External links require a connection.|絵、人物、道具、行動、応答は再構成や仮定で、実在の人物の記録ではない。以下の本文や史料で照合できる。外部リンクには接続が必要。'))}</p>
    <div className="turn-sources">
    {q.traces.map(([aid,at])=><Extract key={aid+at} aid={aid} at={at} compact/>)}
    {q.sources.map(source=><SourceLink key={source} source={source}/>)}</div>
  </Sheet>}
  {map&&<SourceMap date={focusMap} wipe={id==='lease'&&done} point={which||point} allowed={mapAllowed} onClose={()=>{show(false);locate('')}}/>}
 </main>
}
