import {Household,Relay,Sorting,Pairing} from './Paperwork'
import {Survey,Village} from './Survey'
import {Roster,Diary,Restore} from './FolioNotes'
import {Margin,Post,Deeds} from './Proofs'
import {Register,Edit} from './Newswire'
import {Thirds,Rent} from './Counterbooks'
import {Wall,Balance,Shelf} from './FieldWork'
import {Theatres,Formations,Returning,Stock} from './Tables'
import {Attendance,Delegates} from './Meetings'
import {Parable,Sequence} from './Platform'
import {Peach,Handover} from './Orchard'
import {Shifts,Mouths,Loom} from './YearBook'
import {Underlines,TownList,Claims,County} from './Dossier'
import {Fiscal,Saucepan,Summary,Trades} from './Rosters'
import {Editorial,WallTown,Levy,Seasonal} from './LedgerLeaves'
import {Motions,AssemblyRoll,Anniversary} from './Minutes'
import {Terms,CityDuty} from './Negotiations'
import {Agenda,Signatures} from './Fold'
import {RiverLog,Rights} from './River'
import type {ReactNode} from 'react'
import {ArrowDown,ArrowLeft,ArrowRight,Check,ChevronLeft,ChevronRight,Eye,FileText,Link2,Minus,Plus,Stamp,Unlock,LockKeyhole,CornerDownRight,MoveHorizontal} from 'lucide-react'
import {useInk,plate,atText} from '../model'
import {countBits,type Board,type Line} from './format'
import './workshop.css'

import {useDial,Pick,Tag,Notice,type Part} from './Dials'
function Docket({b}:{b:Part<'docket'>}){
 const {t}=useInk()
 const [bits,mark]=useDial(0),[filed,seal]=useDial(1)
 const count=countBits(bits),full=!!b.cap&&count>=b.cap
 return <>
  <div className="study-plate daybook">
   <header>{t(b.heading)}<span>{t(b.done)} {count} / {b.cap||b.tasks.length}</span></header>
   {b.tasks.map(([title,yes,no],i)=>{
     const active=!!(bits&1<<i)
     return <div className="case-row" key={i}>
      <button data-toggle={i} aria-pressed={active} disabled={!!filed||(!active&&full)} onClick={()=>mark(bits^1<<i)}>
        <i>{active?<Check/>:i+1}</i>{t(title)}
      </button>
      {!!filed&&<div className="receipt" data-missed={!active}>{t(active?yes:no)}</div>}
     </div>
   })}
   {full&&!filed&&<small>{t(b.full||'人手已派完。要换差事，先撤下一项。|All hands assigned. Clear one duty to take on another.|人手が尽きた。一つ外せば別の仕事に回せる。')}</small>}
   <button data-reveal="1" className="case-primary" disabled={!filed&&count<(b.minimum??0)} aria-expanded={!!filed} onClick={()=>seal(1-filed)}>{filed?<ArrowLeft/>:<Stamp/>}{t(b.action[filed])}</button>
  </div>
  {!!filed&&<Notice>{t(b.record)}</Notice>}
 </>
}
const contactPrint={mill:'mill',meeting:'meeting',pass:'county',farm:'field',school:'night',port:'river',wire:'press'}
function Contact({b}:{b:Part<'contact'>}){
 const {t}=useInk()
 const [i]=useDial(0),[k]=useDial(1)
 const [stamp,result]=b.rows[i][k]
 return <>
   <div className="study-plate counterfoil">
     <header>{t(b.heading)}<span>№ {1+i} · {1+k}</span></header>
     <Pick group={0} options={b.names} label={b.heading}/>
     <div className="counter-image"><img src={plate(contactPrint[b.face])} alt="" loading="lazy"/>
       <div className="counter-entry"><b>{t(b.names[i])}</b><ArrowDown/>{t(b.business[k])}</div>
     </div>
     <Pick group={1} options={b.business} label={b.names[i]}/>
     <div className="ink-reply" key={i+'-'+k}><Tag>{t(stamp)}</Tag></div>
   </div>
   <Notice>{t(result)}</Notice>
 </>
}
function Freight({b}:{b:Part<'route'>}){
 const {t}=useInk()
 const [a]=useDial(0),[z]=useDial(1)
 const list:Line[]=['未接通|No link|未接続',...b.roads.map(r=>r[0])]
 return <>
   <div className="study-plate consignment">
    <header>{t(b.heading)}<span>{t('经手|Arranged|取扱先')} {+!!a + +!!z} / 2</span></header>
    <div className="waypoints"><b>{t(b.ends[0])}</b><MoveHorizontal/><b>{t(b.ends[1])}</b></div>
    {[a,z].map((v,i)=><div className="waybill" data-connected={!!v} key={i}>
       <div>{i?<ArrowLeft/>:<ArrowRight/>}<b>{t(b.directions[i])}</b></div>
       <Pick group={i} options={list} label={b.directions[i]}/>
       {v>0&&<div role="status" className="carrier">{t(b.roads[v-1][i+1])}</div>}
    </div>)}
  </div>
  {b.blockade?<SaltRun a={a} z={z} both={b.both}/>:!!a&&!!z&&<Notice>{t(b.both)}</Notice>}
 </>
}
function SaltRun({a,z,both}:{a:number;z:number;both:Line}){
 const {t}=useInk()
 const [condition]=useDial(2)
 const out=a>0&&(condition!==2||a===2)
 const back=z>0&&(condition!==1||z===1)
 const goods=(passed:boolean)=>t(passed?'办成|Filled|成立':'未成|Unfilled|未成立')
 return <div className="salt-balance">
   <small>{t('另换这一天的市况（假定）|Change today’s market (illustration)|その日の市況を変える（仮定）')}</small>
   <Pick group={2} label="市况|Market|市況" options={['平日|Ordinary day|平常日','盐布到货少|Low stocks|品薄','只收整批粮|Bulk orders only|大口買付のみ']}/>
   <div className="salt-mark"><span data-filled={out}>{t('卖粮|Grain|穀物')} · {goods(out)}</span><span data-filled={back}>{t('盐布|Supplies|塩と布')} · {goods(back)}</span></div>
   <Notice>{t(condition===1?'设今日只有公家一批盐布到货。便是粮卖完了，回程也可能挑一副空担。|Suppose only a state consignment of salt and cloth arrived. Even after selling the grain, you might go home empty-handed.|今日届いた塩と布は公営の一便だけとする。穀物が売れても、帰りの天秤棒は空かもしれない。':
    condition===2?'设买家不肯分户收，眼下只有合作社能凑齐一批。盐布货架上虽有，手头的粮还等着卖。|Suppose the buyer wants a single lot and only the cooperative can pool it today. There may be cloth on the shelf with your grain still unsold.|買い手は一括でしか買わず、今日まとめられるのは組合だけとする。布は店にあっても穀物が売れないことがある。':
    a&&z?both:'一张单办进，一张单办出。两处都选好，再看封锁下若有一批货到不了会怎样。|Arrange each leg. Then try a shortage under the blockade.|往復の取引を決めてから、封鎖で荷が届かない日も試そう。')}</Notice>
 </div>
}
function Gate({b}:{b:Part<'gate'>}){
 const {t}=useInk()
 const [entry,save]=useDial(0)
 const bits=entry^(b.initial||0),put=(v:number)=>save(v^(b.initial||0))
 const pass=(n:number)=>(bits&n)===n
 const counted=b.lines.filter(([n])=>n!==b.aside)
 return <>
   <div className="study-plate gate-sheet">
    <header>{t(b.heading)}<span>{counted.filter(([n])=>pass(n)).length} / {counted.length}</span></header>
    <div className="gate-levers">
     {b.levers.map((name,i)=><button data-toggle={i} key={i} aria-pressed={pass(1<<i)} onClick={()=>put(bits^1<<i)}>
       {pass(1<<i)?<Unlock/>:<LockKeyhole/>}{t(name)}
     </button>)}
    </div>
    <div aria-live="polite">
    {b.lines.map(([n,title,yes,no],i)=><div key={i} className="permission" data-granted={pass(n)}>
       <div><b>{t(title)}</b>{pass(n)?<Check/>:<Minus/>}</div>
       {t(pass(n)?yes:no)}
       {!pass(n)&&n!==b.aside&&<small>{t('还缺|Still needed|不足')}　{b.levers.filter((_,i)=>!!(n&1<<i)&&!pass(1<<i)).map(x=>t(x)).join(' · ')}</small>}
    </div>)}
    </div>
   </div>
   {bits!==0&&<Notice>{t(b.record)}</Notice>}
 </>
}
function Minutes({b}:{b:Part<'minutes'>}){
 const {t}=useInk()
 const [bits,put]=useDial(0)
 const list=b.speakers.filter((_,i)=>!!(bits&1<<i))
 const all=b.speakers.length===list.length
 return <>
  <div className="study-plate minutes">
    <header>{t(b.heading)}<span>{t('入稿|In print|採録')} {list.length} / {b.speakers.length}</span></header>
    {b.speakers.map(([who,what],i)=>{
     const keep=!!(bits&1<<i)
     return <button key={i} aria-pressed={keep} data-toggle={i} className="speaker" onClick={()=>put(bits^1<<i)}>
       <span><b>{t(who)}</b>{keep?<Minus/>:<Plus/>}</span><span>{t(what)}</span>
     </button>
    })}
  </div>
  {!!bits&&<div className="minute-copy"><small>{t('拟送出的摘要|Your digest|送る要旨')}</small>{list.map(([who,what],i)=><div key={i}>{t(what)}</div>)}</div>}
  <Notice>{all?t(b.joined):!bits?t('选一段入稿，再添一段。|Choose a passage for the record, then add another.|一節を選んで記録し、もう一節を加える。'):
   (b.omissions?b.speakers.filter((_,i)=>!(bits&1<<i)):list).map(([who,,effect],i)=><div key={i}><b>{t(who)}</b>{t(effect)}</div>)}</Notice>
 </>
}
function Files({b}:{b:Part<'files'>}){
 const {t}=useInk()
 const [i]=useDial(0),[compare,open]=useDial(1)
 const [subject,entry,other]=b.papers[i]
 return <>
  <div className="study-plate file-case">
    <header>{t(b.heading)}<span>{i+1} / {b.papers.length}</span></header>
    {b.objection&&<div className="dispatch-strip">{t(b.objection)}</div>}
    <Pick group={0} label={b.heading} options={b.papers.map(r=>r[0])}/>
    <div className="file-leaves">
     <div className="file-leaf"><small>{t(b.columns[0])}</small><b>{t(subject)}</b>{t(entry)}</div>
     {compare>0&&<div key={i} className="file-leaf"><small>{t(b.xian?'按引文校勘|Editor’s reading|編集部の照合':b.columns[1])}</small>
        {b.xian&&<b>{t('所引蒋语　“言必信，行必果”|Chiang’s pledge, in substance · Keep one’s word and carry it out|蒋の言葉の大意　言葉を守り、やり遂げる')}</b>}{t(other)}</div>}
    </div>
    <button data-reveal="1" className="case-primary" aria-expanded={!!compare} onClick={()=>open(1-compare)}>{compare?<Minus/>:<FileText/>}{t(compare?'收起对照|Put away the second file|照合を閉じる':b.columns[1])}</button>
  </div>
  {!!compare&&<Notice>{t(b.finding)}</Notice>}
  {b.xian&&<XiAn/>}
 </>
}
function XiAn(){
 const {lang,t}=useInk(),[later]=useDial(2)
 return <>
  <div className="dated-record">
   <Pick group={2} options={['1936 · 12 · 28|28 Dec 1936|1936年12月28日','后来编注|Later notes|後の注記']} label="见报日期|Publication date|掲載時点"/>
   {later?<div><small>{t('编注　地点与释放时间|Notes · place and date of release|注記　場所と釈放の時期')}</small>
      {atText(['v1-14',10],lang)}<br/>{atText(['v1-14',11],lang)}</div>:
    <div>{t('按当日评论，发表地点写作洛阳。文中说已下令撤兵，仍待撤兵后看实际行动。释放上海被捕者列在条件内，今天不能发获释消息。|The commentary places the announcement in Luoyang. It reports a withdrawal order and awaits action. Freeing the Shanghai prisoners is on the list. It is too early to report their release.|当日の論評には発表地は洛陽とある。撤兵命令が出たと書き、実施を待っている。上海の被拘束者の釈放は条件の一つ。まだ釈放の報は出せない。')}</div>}
  </div>
  {!!later&&<Notice>{t('正文说在洛阳。编注说由洛阳抵达南京后。两种记载照列。七月才有的获释消息，不能补进十二月的当日讯。|The text says Luoyang. The note says after arrival in Nanjing from Luoyang. We keep both readings. The July release cannot go into a December dispatch.|本文は洛陽、注は洛陽から南京に着いた後とする。両方の記載を残した。七月の釈放を前年十二月の電報には入れられない。')}</Notice>}
 </>
}
function Letter({b}:{b:Part<'letter'>}){
 const {t}=useInk()
 const [bits,put]=useDial(0),[line]=useDial(1),[open,peek]=useDial(2)
 const need=(b.support?.[line]??0)&~bits
 return <>
   <div className="study-plate letter-form">
    <header>{t(b.heading)}<span>{countBits(bits)} / {b.entries.length}</span></header>
    {b.entries.map(([label,entry],i)=>{
      const on=!!(bits&1<<i)
      return <button className="slip" key={i} aria-pressed={on} data-toggle={i} onClick={()=>put(bits^1<<i)}>
        <span>{on?<Check/>:<Plus/>}{t(label)}</span>{on&&<span>{t(entry)}</span>}
      </button>
    })}
    <div className="period-sentence"><small>{t('拟稿|Your draft|下書き')}</small>
     <Pick group={1} label={b.heading} options={b.claims.map(c=>c[0])}/>
    </div>
    <div className="minute-copy">
      {b.entries.filter((_,i)=>!!(bits&1<<i)).map(([label,entry],i)=><div key={i}>{t(entry)}</div>)}
      <strong>{t(b.claims[line][0])}</strong>
    </div>
    <button className="case-primary" data-reveal="2" aria-expanded={!!open} onClick={()=>peek(1-open)}>{open?<Minus/>:<Eye/>}{t(open?'收起校读|Close comparison|照合を閉じる':'对照本文|Compare with the text|本文と照合する')}</button>
   </div>
   {!!open&&need!==0&&<Notice><b>{t('要校这一句，稿上还缺材料。|More evidence is needed to check this sentence.|この一文を照合するには資料が足りない。')}</b>{b.entries.map(([label],i)=>need&1<<i?<div key={i}>{t(label)}</div>:null)}</Notice>}
   {!!open&&need===0&&<Notice>{b.clipping&&<div>{t(!bits?'稿上还没有贴证据。|No evidence attached yet.|まだ資料が貼られていない。':!(bits&3)?'七十一次战斗能说明仗打得勤。区队办没办生产，还须往前翻。|Seventy-one engagements tell us how often the unit fought. Turn back for evidence of production.|七十一回というのは戦いの数だ。生産については前に戻って調べる。':(bits&6)===6?'作坊和战斗两条写的都是第四区队，一支队伍，两样事情。|The workshops and the fighting concern the same Fourth Detachment. One unit did both.|工房も戦闘も第四区隊の記事だ。同じ隊が両方を担った。':bits&2?'作坊有了着落。再对照同一区队这一年打过的仗。|The workshops establish production. Compare the same unit’s engagements that year.|工房で生産を確認できた。同じ隊の戦闘も見比べる。':'报道说有人伙耕。要说一个区队能兼顾两头，还得把同一支队的两件事找齐。|The report records joint cultivation. To show one detachment did both, look for two entries naming the same unit.|共同耕作の例はある。一つの隊で二つをこなしたかは、同じ隊の記事をそろえてみる。')}</div>}
    {(!b.clipping||!!(bits&3))&&<b>{t(b.claims[line][1])}</b>}{b.jiangxi&&<Spark bits={bits}/>}{(!b.clipping||!!(bits&3))&&t(b.reveal)}</Notice>}
 </>
}
function Spark({bits}:{bits:number}){
 const {lang,t}=useInk()
 const first=atText(['v1-06',16],lang).split(/(?<=。|\. )/)[0]
 const next=atText(['v1-06',17],lang).split(/(?<=。|\. |\? )/).slice(0,lang==='zh'?1:5).join('')
 return <div className="spark-lines"><div>{t(!(bits&4)?'底稿还缺江西本省的情形。|The draft has no evidence from Jiangxi yet.|下書きに江西そのものの事情がない。':
   !(bits&2)?'底稿里有江西的情形。拿来估量全国，尚缺各省材料。|The draft covers Jiangxi. Other provinces have yet to be heard from.|江西の事情はある。全国を見渡すには他省の材料が要る。':
   '各省和江西两项并列，才看得见两种估计的范围不同。|With both entries in view the two estimates have different geographical limits.|各省と江西を並べると見通しの範囲の違いがわかる。')}</div>
   <blockquote>§ 17　{first}</blockquote><blockquote>§ 18　{next}</blockquote></div>
}
function Dateline({b}:{b:Part<'dateline'>}){
 const {t}=useInk()
 const [date]=useDial(0),[n,select]=useDial(1)
 const [at,what,news,limit]=b.cables[n],known=at<=date
 return <>
   <div className="study-plate period-telegraph">
    <header>{t(b.heading)}<span>{t(b.chronicle?'已见于文件|On record|記録あり':'已到|Received|着信')} {b.cables.filter(c=>c[0]<=date).length} / {b.cables.length}</span></header>
    <Pick group={0} options={b.dates.map(d=>d[0])} label="截稿日|Deadline|締切日" onChange={day=>{
      const arrived=b.cables.filter(c=>c[0]<=day)
      const latest=Math.max(...arrived.map(c=>c[0]))
      select(Math.max(0,b.cables.findIndex(c=>c[0]===latest)))
    }}/>
    <div className="folio-date"><b>{t(b.dates[date][0])}</b>{t(b.dates[date][1])}</div>
    <Pick group={1} options={b.cables.map(c=>c[1])} label="来电|Dispatches|電報"/>
    <div className="cable" data-known={known}>
      <small>{t(what)}　/　{known?t(b.dates[at][0]):t(b.chronicle?'未到此日|Later date|後日の記録':'尚未收到|Not yet received|未着')}</small>
      {known?t(news):<i aria-hidden="true"/>}
    </div>
   </div>
   <Notice>{t(known?limit:b.future)}</Notice>
 </>
}
function Press({b}:{b:Part<'press'>}){
 const {t}=useInk()
 const [bits,set]=useDial(0)
 const [headline,meaning]=b.editions[bits]
 return <>
   <div className="study-plate type-case">
     <header>{t(b.heading)}<span>{t('试排|Proof|試し刷り')}</span></header>
     <div className="sorts">{b.type.map((s,i)=><button data-toggle={i} aria-pressed={!!(bits&1<<i)} key={i} onClick={()=>set(bits^1<<i)}>
        {bits&1<<i?<Minus/>:<Plus/>}{t(s)}</button>)}</div>
     <div className="galley" key={bits}>{t(headline)}</div>
     <small>{t('以上是编者拟稿，点字块添删。|Tap a block to edit this sample, written for this edition.|編集部による試案。活字を押して出し入れする。')}</small>
   </div>
   <Notice>{t(meaning)}</Notice>
 </>
}
function Reel({b}:{b:Part<'reel'>}){
 const {t}=useInk()
 const [i,set]=useDial(0),[other,focus]=useDial(1)
 const [date,head,one,two]=b.plates[i]
 return <>
   <div className="study-plate contact-sheet-film">
     <header>{t(b.heading)}<span>{i+1} / {b.plates.length}</span></header>
     <Pick group={0} options={b.plates.map(p=>p[0])} label={b.heading}/>
     <div className="negative">
       <div className="film-title"><button data-shift="-1" aria-label={t('上一张|Previous frame|前のコマ')} disabled={i===0} onClick={()=>set(i-1)}><ChevronLeft/></button>
         {t(date)}<button data-shift="1" aria-label={t('下一张|Next frame|次のコマ')} disabled={i===b.plates.length-1} onClick={()=>set(i+1)}><ChevronRight/></button>
       </div>
       <b>{t(head)}</b>
       {b.parties&&<Relations time={i} layer={other}/>}
       <button data-reveal="1" className="emulsion" aria-pressed={!!other} onClick={()=>focus(1-other)}>
          <Link2/>{t(b.ends[other])}<CornerDownRight/>
       </button>
       <small>{t('点上方换一层看|Tap above to change layers|上の枠で切り替える')}</small>
     </div>
   </div>
   <Notice>{t(other?two:one)}</Notice>
 </>
}
function Relations({time,layer}:{time:number;layer:number}){
 const {t}=useInk()
 const danger=time===1?'1931':time===2?'1937':''
 return <div className="relations">
   <div data-dim={!!layer}>
    <b>{t('国民党|KMT|国民党')}</b>
    <span data-war={time===1}>{t(time===1?'内战|Civil war|内戦':time===2?'走向合作|Rapprochement|合作へ':'联合|Alliance|合作')}</span>
    <b>{t('共产党|CPC|共産党')}</b>
   </div>
   <div data-dim={!layer}><b>{danger||'1926'}</b><span>{t(time===0?'北伐|Northern Expedition|北伐':time===1?'日本侵入东北|Japan invades Manchuria|日本の東北侵攻':'全面抗战|Full-scale resistance|全面抗戦')}</span></div>
 </div>
}
function Scale(){
 const {t}=useInk()
 const [wide,change]=useDial(0),[ford,put]=useDial(1),[scope]=useDial(2)
 return <>
  <div className="study-plate scale-sheet">
    <header>{t('地方来电　·　示意|Local wire · diagram|地方電・模式図')}<span>{t(wide?'沿河各地|Whole river|流域全体':'一镇|One town|一つの町')}</span></header>
    <svg className="valley-print" aria-hidden="true" viewBox="0 0 340 139">
     <g transform={wide?'':'translate(-23 -147) scale(2.6)'}>
      <path fill="#e6d5ab" d="M0 0H340V139H0z"/>
      <path d="M0 61 78 23 164 59 211 15 249 39 288 17 340 51V0H0Z M0 142V95L33 80 106 126 130 113 200 130 262 103 340 129V142Z" fill="#797450"/>
      <path d="m0 48 77-32 78 29 49-38 44 26 40-21 52 29 M0 55 77 21 162 52 208 9 248 34 289 14 340 45" stroke="#332e24" fill="none"/>
      <path d="M205 -4Q226 38 198 61T187 144" stroke="#466570" strokeWidth="20" fill="none"/>
      <path d="M201 -4Q225 38 197 61T185 144" stroke="#f5dfb1" strokeWidth="2" fill="none"/>
      <path d="M10 69 75 82 151 63 181 67 M216 67 274 81 334 60" fill="none" stroke="#623b20" strokeDasharray="4 3" strokeWidth="3"/>
      {[75,128,275].map((x,i)=><g transform={'translate('+x+' '+[77,59,75][i]+')'} key={x}>
        <path d="M-13 4V-6H13V5H2V1H-2V5Z M-17-7 -8-11 8-11 17-7Z" fill={i?'#3c3023':'#ae2d18'}/>
        {!i&&<circle cx="0" cy="-3" r="19" fill="none" stroke="#a53421" strokeWidth="2"/>}
      </g>)}
      {ford?<path d="m185 56 24 24m-24 0 24-24" stroke="#932816" strokeWidth="4"/>:<path d="M180 71h36l-6 6h-26z M193 69V52l13 13z" fill="#262920"/>}
     </g>
    </svg>
    <Pick group={2} options={['一镇报捷|Town reports victory|町からの勝報','全线获胜|Victory everywhere|全線で勝利']} label="试排报题|Draft headline|仮の見出し"/>
    <div className="period-tabs">
     <button data-reveal="0" aria-pressed={!!wide} onClick={()=>change(1-wide)}>{t(wide?'只留这一镇|Crop to town|町だけを見る':'摊开全图|Unfold the map|全図を開く')}</button>
     {!!wide&&<button data-reveal="1" aria-pressed={!!ford} onClick={()=>put(1-ford)}>{t(ford?'渡船复航|Resume crossings|運航を再開':'渡船停开|Halt crossings|渡しを止める')}</button>}
    </div>
  </div>
  <Notice>{!!wide&&<b>{t(scope?'标题多写了两个还没有消息的镇。|Your headline covers two more towns that have yet to report.|まだ便りのない二つの町まで見出しに含めてしまった。':'只报红圈内的一镇，来电可以作凭。|The wire supports a report on the one town circled in red.|赤い丸の町に限れば電報を根拠にできる。')}</b>}
    {t(!wide?'本镇报捷。单凭这一纸来电，连对岸的消息送不送得到，还不晓得。|A victory in town. This wire cannot even tell you whether news can get through from the far bank.|町から勝報。対岸から便りが届くかさえ、この一通ではわからない。':
  ford?'胜仗照旧算数。可是船停了，对岸的家人还得等消息。这个渡口对两岸的来往有决定作用，能否左右整个战局，又须另查。|The victory stands. With no ferry, families across the river still wait for news. The crossing matters to them. Its weight in the entire war is another question.|町での勝利は変わらない。船が止まれば対岸の家族に知らせは届かない。両岸を結ぶ渡しが戦局全体も左右するかは、また別の話だ。':
  '报捷的是一镇，通船的是两岸。一仗、一条河、整个战局，各有各的范围。把船停了，再看这份捷报。|One town reports victory. A boat still connects two banks. Try stopping the ferry and reread the local news.|勝ったのは一つの町。船は両岸を結んでいる。渡しを止めて、同じ勝報を読み直そう。')}</Notice>
 </>
}

export function Workshop({board:b}:{board:Board}){
 let child:ReactNode
 switch(b.kind){
  case 'riverLog':child=<RiverLog b={b}/>;break
  case 'rights':child=<Rights b={b}/>;break
  case 'agenda':child=<Agenda b={b}/>;break
  case 'signatures':child=<Signatures b={b}/>;break
  case 'terms':child=<Terms b={b}/>;break
  case 'cityDuty':child=<CityDuty b={b}/>;break
  case 'motions':child=<Motions b={b}/>;break
  case 'assemblyRoll':child=<AssemblyRoll b={b}/>;break
  case 'anniversary':child=<Anniversary b={b}/>;break
  case 'editorial':child=<Editorial b={b}/>;break
  case 'wallTown':child=<WallTown b={b}/>;break
  case 'levy':child=<Levy b={b}/>;break
  case 'seasonal':child=<Seasonal b={b}/>;break
  case 'fiscal':child=<Fiscal b={b}/>;break
  case 'saucepan':child=<Saucepan b={b}/>;break
  case 'summary':child=<Summary b={b}/>;break
  case 'trades':child=<Trades b={b}/>;break
  case 'underlines':child=<Underlines b={b}/>;break
  case 'townList':child=<TownList b={b}/>;break
  case 'claims':child=<Claims b={b}/>;break
  case 'county':child=<County b={b}/>;break
  case 'shifts':child=<Shifts b={b}/>;break
  case 'mouths':child=<Mouths b={b}/>;break
  case 'loom':child=<Loom b={b}/>;break
  case 'peach':child=<Peach b={b}/>;break
  case 'handover':child=<Handover b={b}/>;break
  case 'parable':child=<Parable b={b}/>;break
  case 'sequence':child=<Sequence b={b}/>;break
  case 'attendance':child=<Attendance b={b}/>;break
  case 'delegates':child=<Delegates b={b}/>;break
  case 'theatres':child=<Theatres b={b}/>;break
  case 'formations':child=<Formations b={b}/>;break
  case 'returning':child=<Returning b={b}/>;break
  case 'stock':child=<Stock b={b}/>;break
  case 'wall':child=<Wall b={b}/>;break
  case 'balance':child=<Balance b={b}/>;break
  case 'shelf':child=<Shelf b={b}/>;break
  case 'thirds':child=<Thirds b={b}/>;break
  case 'rent':child=<Rent b={b}/>;break
  case 'register':child=<Register b={b}/>;break
  case 'edit':child=<Edit b={b}/>;break
  case 'margin':child=<Margin b={b}/>;break
  case 'post':child=<Post b={b}/>;break
  case 'deeds':child=<Deeds b={b}/>;break
  case 'roster':child=<Roster b={b}/>;break
  case 'diary':child=<Diary b={b}/>;break
  case 'restore':child=<Restore b={b}/>;break
  case 'survey':child=<Survey b={b}/>;break
  case 'village':child=<Village b={b}/>;break
  case 'household':child=<Household b={b}/>;break
  case 'relay':child=<Relay b={b}/>;break
  case 'sorting':child=<Sorting b={b}/>;break
  case 'pairing':child=<Pairing b={b}/>;break
  case 'docket':child=<Docket b={b}/>;break
  case 'contact':child=<Contact b={b}/>;break
  case 'route':child=<Freight b={b}/>;break
  case 'gate':child=<Gate b={b}/>;break
  case 'minutes':child=<Minutes b={b}/>;break
  case 'files':child=<Files b={b}/>;break
  case 'letter':child=<Letter b={b}/>;break
  case 'dateline':child=<Dateline b={b}/>;break
  case 'press':child=<Press b={b}/>;break
  case 'reel':child=<Reel b={b}/>;break
  case 'scale':child=<Scale/>;break
 }
 return <div className="period" data-board={b.kind}>{child}</div>
}
