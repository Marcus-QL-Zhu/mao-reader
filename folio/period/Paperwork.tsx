import './Paperwork.css'
import {ArrowRight,Check,Eye,Mail,MailOpen,Plus,Minus,CornerDownRight} from 'lucide-react'
import {useInk} from '../model'
import {countBits,type Line} from './format'
import {Notice,Pick,Tag,useDial,type Part} from './Dials'
export function Household({b}: {b:Part<'household'>}){
 const {t}=useInk()
 const [i]=useDial(0),[stay,update]=useDial(1),[policy,sign]=useDial(2),[reserve,carry]=useDial(3)
 const jobs:Line[]=['织工|Weaver|織工','租田户|Tenant|小作人','借粮户|Borrower|米を借りた家']
 const work:Line[]=['出一天工|Take a shift|一日働く','替人挑一天担|Carry loads for hire|一日荷を担ぐ','替人碾一天米|Husk rice for pay|一日米を搗く']
 const cost:Line[]=['今日的口粮|Food for today|今日の食費','口粮、该交的租|Food and rent|食費と小作料','口粮、到期的息|Food and interest|食費と利息']
 const measures:Line[]=['添一份工钱|Add one unit to wages|賃金を一つ分増やす','减去一份租|Cut rent by one|小作料を一つ分減らす','减去一份息|Cut interest by one|利息を一つ分減らす']
 // One day away from hired work costs a day's earnings. The weaver only
 // benefits from better wages for days actually worked.
 const cash=(i===0?2:3)+reserve
 const pay=stay?0:1+(i===0?policy:0)
 const due=cash-reserve+1-(i!==0?policy:0)
 const coins=(value:number)=> <span className="rice-dots" aria-hidden="true">{[0,1,2,3].map(x=><i key={x} data-full={value>x}/>)}</span>
 return <>
   <div className="study-plate paybook" data-case={b.kind}>
    <header>{t('一天的家用|One day’s accounts|一日の家計')}<span>{t('设数 · 份|Model units|仮の単位')}</span></header>
    <Pick group={0} options={jobs} label="人家|Household|世帯"/>
    <div className="period-tabs">{[work[i],'请假赴救亡会|Miss work for a meeting|仕事を休み救国集会へ'].map((x,j)=>
      <button key={j} data-dial="1" data-to={j} aria-pressed={stay===j} onClick={()=>update(j)}>{t(x)}</button>)}</div>
    <button className="ticket" aria-pressed={!!policy} data-reveal="2" onClick={()=>sign(1-policy)}>{policy?<Minus/>:<Plus/>}{t(measures[i])}</button>
    <button className="ticket" aria-pressed={!!reserve} data-reveal="3" onClick={()=>carry(1-reserve)}>{reserve?<Minus/>:<Plus/>}{t('带上昨日一份余钱|Bring one unit saved yesterday|昨日の残りを一つ加える')}</button>
    <div aria-live="polite">
     {[[t('手头原有|In hand|手持ち'),cash],[t('今日挣得|Today’s pay|今日の日当'),pay],[t(cost[i]),due]].map(([word,v],j)=>
      <div className="pay-row" key={j}><span>{word}</span>{coins(+v)}<b>{v}</b></div>)}
     <div className="pay-total"><Tag>{t(cash+pay<due?'短一份|One short|一つ不足':cash+pay-due===2?'余两份|Two left|二つ余る':cash+pay>due?'余一份|One left|一つ余る':'刚够|Just enough|ちょうど足りる')}</Tag> {cash} + {pay} − {due} = {cash+pay-due}</div>
    </div>
   </div>
   <Notice>{t(!stay?'有工做，账才这样算。把这一天空出来，去参加救亡会。|This reckoning assumes a day of paid work. Try taking the day off for a resistance meeting.|これは一日働けた時の勘定。抗日救国の集会に出る日も試してみよう。':
     reserve?'昨日余下来的一份，今日可以补上工钱的缺。要连着去开几天会，还得再算。|Yesterday’s savings can cover today’s lost pay. Another day at the meeting would require a new reckoning.|昨日の残りで今日の日当の穴を埋められる。明日も集会に出るなら改めて勘定が要る。':
     !policy?'会场离家不远。只怕散了会回家，该付的账照旧，一天的工钱却没有了。|The meeting is close by. The bills will still be there when you get home, with a day’s pay gone.|集会場はすぐそこだ。家に帰れば、払いは同じで日当が一日分ない。':
     i===0?'工钱添了，今天没上工，仍领不到。要赴会，得看昨天有没有余钱。把日子拨回做工的一天看看。|A raise brings in nothing on a day off. You would need something saved from yesterday. Try a paid day at the new rate.|賃上げがあっても休んだ日の支給はない。昨日の残りが要る。働いた日の勘定に戻ってみよう。':
     '少交一份，今天的账凑齐了。原文把改善生活列进动员办法，没有替这一户定数目。|One unit less to pay makes ends meet today. The programme calls for relief without setting a rate for this family.|払いが一つ減って、今日の分がそろった。本文は生活改善を動員策に掲げるが、この家の額は定めていない。')}</Notice>
   <small>{t('这里都按日折算，数目、会期和停工扣薪都是设例。|These are illustrative daily equivalents. The meeting and lost wages are assumed.|日割りにした架空の金額。集会の日取りと欠勤時の無給も仮定した。')}</small>
 </>
}
export function Relay({b}:{b:Part<'relay'>}){
 const {t}=useInk()
 const [i]=useDial(0),[go,send]=useDial(1)
 const [via,heard,note,result]=b.channels[i]
 return <>
  <div className="study-plate relay-case">
    <header>{t(b.heading)}<span>{countBits(heard)} / {b.people.length}</span></header>
    <div className="dispatch-strip">{t(b.message)}</div>
    <Pick group={0} label={b.heading} options={b.channels.map(row=>row[0])}/>
    <div className="relay-branch" aria-live="polite">
     <b>{t(via)}</b>
     <div>{b.people.map((name,n)=>
      <div className="relay-line" key={n} data-active={!!(heard&1<<n)}>
       {heard&1<<n?<MailOpen/>:<Mail/>}
       <div>{t(name)}<small>{t(heard&1<<n?'收到|Reached|届く':'未收到|Out of reach|届かない')}</small></div>
      </div>)}</div>
    </div>
    <div>{t(note)}</div>
    <button data-reveal="1" className="case-primary" aria-expanded={!!go} onClick={()=>send(1-go)}>{go?<Minus/>:<CornerDownRight/>}{t(go?'收回|Take back|戻す':b.follow)}</button>
  </div>
  {!!go&&<Notice>{t(result)}</Notice>}
 </>
}
export function Sorting({b}:{b:Part<'sorting'>}){
 const {t}=useInk()
 const [n,turn]=useDial(0),[bits,put]=useDial(1),[attempt,place]=useDial(2)
 const [bin,label,why]=b.notes[n]
 const filed=!!(bits&1<<n)
 return <>
  <div className="study-plate sorting">
   <header>{t(b.heading)}<span>{countBits(bits)} / {b.notes.length}</span></header>
   <div className="period-tabs">{b.notes.map(([,name],q)=>
    <button key={q} data-dial="0" data-to={q} aria-pressed={n===q} onClick={()=>{place(0);turn(q)}}>{bits&1<<q?<Check/>:null}{t(name)}</button>)}</div>
   <div className="dispatch-strip">{t(b.clues[n])}</div>
   {filed?<button className="ticket" aria-pressed="true" data-reveal="1" onClick={()=>{put(bits^1<<n);place(0)}}><Minus/>{t('抽回|Retrieve|戻す')} · {t(label)}</button>:
   <><small>{t('按手里的证据，选一栏归档。|Choose a file for this evidence.|この資料を入れる欄を選ぶ。')}</small>
    <div className="period-tabs">{b.bins.map((name,j)=>
      <button key={j} data-file={j} aria-pressed={attempt===j+1} onClick={()=>{place(j+1);if(j===bin)put(bits|1<<n)}}>{t(name)}</button>)}</div></>}
   {(filed||attempt>0)&&<div role="status" className="filing-note"><b><ArrowRight/>{t(filed?b.bins[bin]:'先放回案头|Hold for review|いったん保留')}</b>{t(why)}</div>}
   <div className="pigeonholes">
     {b.bins.map((name,j)=><div key={j} data-selected={filed&&j===bin}>
       <b>{t(name)}</b>
       {b.notes.map(([to,sub],q)=>to===j&&bits&1<<q?<button key={q} onClick={()=>{turn(q);place(0)}}>{t(sub)}<Eye/></button>:null)}
     </div>)}
   </div>
  </div>
  {countBits(bits)===b.notes.length&&<Notice>{t(b.result)}</Notice>}
 </>
}
export function Pairing({b}:{b:Part<'pairing'>}){
 const {t}=useInk()
 const [bits,put]=useDial(0),[lens]=useDial(1)
 const row=b.lenses[lens]
 return <>
  <div className="study-plate diptych">
   <header>{t(b.heading)}<span>{countBits(bits)} / 2</span></header>
   <Pick group={1} label={b.heading} options={b.lenses.map(r=>r[0])}/>
   <div className="paired-entries">{b.sides.map((entry,i)=>{
    const on=!!(bits&1<<i)
    return <div key={i} data-active={on}>
     <button aria-expanded={on} data-toggle={i} onClick={()=>put(bits^1<<i)}>{on?<Check/>:<Plus/>}{t(entry)}</button>
     {on&&<div>{t(row[i+1])}</div>}
    </div>
   })}</div>
   {bits!==3&&<small>{t('把两页都翻开，对照着读。|Open both leaves to compare them.|両方の紙を開いて読み比べる。')}</small>}
  </div>
  {bits===3&&<Notice>{t(row[3])}</Notice>}
 </>
}
