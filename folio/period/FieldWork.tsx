import './FieldWork.css'
import {useId} from 'react'
import {Book,Eye,Minus,Plus} from 'lucide-react'
import {useInk} from '../model'
import {type Line,countBits} from './format'
import {Pick,useDial,Notice,type Part} from './Dials'

export function Shelf({b}:{b:Part<'shelf'>}){
 const {t}=useInk(),[bits,set]=useDial(0),[back,turn]=useDial(1)
 return <>
  <div className="study-plate loose-books">
   <header>{t(b.heading)}<span>{countBits(bits)} / {b.books.length}</span></header>
   <div className="book-slots">{b.books.map(([name,tag,note],i)=>{
      const lit=!!(bits&1<<i)
      return <button key={i} data-toggle={i} aria-pressed={lit} onClick={()=>set(bits^1<<i)}>
        <b><Book/>{t(name)}</b><span>{lit?t(tag):'…'}</span>
      </button>
    })}</div>
   {b.books.map(([name,tag,line],n)=>bits&1<<n?<div key={n} className="card-catalogue"><b>{t(name)} · {t(tag)}</b>{t(line)}</div>:null)}
   <button data-reveal="1" aria-expanded={!!back} className="case-primary" onClick={()=>turn(1-back)}>{back?<Minus/>:<Eye/>}{t(back?'合上|Close|閉じる':b.links[0])}</button>
  </div>
  {!!back&&<Notice>{t(b.links[1])}</Notice>}
 </>
}

export function Balance({b}:{b:Part<'balance'>}){
 const {t}=useInk(),[x]=useDial(0),[y]=useDial(1)
 const gross=b.supply[x][1],demand=b.claims[y][1],net=gross-demand
 const max=Math.max(...[...b.supply,...b.claims].map(r=>r[1]))
 return <>
  <div className="study-plate means">
   <header>{t(b.heading)}<span>{t(b.unit)}</span></header>
   {[b.supply,b.claims].map((row,i)=>{
    const v=i?demand:gross
    return <div key={i}>
     <div className="account-title"><b>{t(b.labels[i])}</b><span>{v}</span></div>
     <div className="ink-bar" aria-hidden="true" style={{gridTemplateColumns:'repeat('+max+',1fr)'}}>
      {Array.from({length:max},(_,k)=><i key={k} data-active={k<v} data-over={!!i&&k>=gross&&k<v}/>)}
     </div>
     <Pick group={i} label={b.labels[i]} options={row.map(r=>r[0])}/>
    </div>
   })}
   <div role="status" className="balance-line" data-loss={net<0}>{gross} − {demand} = {net}　{t(net<0?'短缺|Short|不足':net?'余下|Left|残り':'恰够|Just enough|過不足なし')}</div>
   <small>{t(b.legend)}</small>
  </div>
  <Notice>{t(b.notes[x][y])}</Notice>
 </>
}

export function Wall({b}:{b:Part<'wall'>}){
 const {t}=useInk(),[far]=useDial(0),[clear,paint]=useDial(1),[stop]=useDial(2)
 const bricks='bricks'+useId().replace(/[^a-z0-9]/gi,'')
 const words:Line[]=['两字 · 工人|Two characters · workers|二文字・工人（労働者）','工字中间一笔|Centre stroke in the first character|工の中央の縦画','人字旁的三撇|Three strokes by the second character|人の右の三本の払い']
 return <>
  <div className="study-plate poster-letter" data-case={b.kind}>
   <header>{t('延安城墙|Yan’an city wall|延安の城壁')}<span>§ 12</span></header>
   <Pick group={0} label="看字的地方|Viewing distance|読む位置" options={['站到墙前|By the wall|壁の前','退到街上|From the street|通りから']}/>
   <svg className="painted-wall" viewBox="0 0 320 156" aria-hidden="true">
    <defs><pattern width="54" height="26" patternUnits="userSpaceOnUse" id={bricks}>
     <rect width="54" height="26" fill="#aa8c62"/>
     <path d="M0 0H54M0 13H54M12 0V13M42 13V26" stroke="#5a4932" strokeWidth="1.4"/>
     <path d="M0 3H7M16 3H46M3 15H32M43 16H54" stroke="#d8b886"/>
    </pattern></defs>
    <rect width="320" height="156" fill={'url(#'+bricks+')'}/>
    {far>0&&<path d="M0 142 320 121V156H0Z" fill="#6a5033"/>}
    <g transform={far?'translate(92 34) scale(.42)':''}>
     <path d="M23 18 287 14 297 20 291 26 295 132 284 137 32 135 26 130 22 132 25 53 21 48Z" fill="#f5dfab" opacity=".94"/>
     <g fill="none" stroke="#712116" strokeWidth="9" strokeLinejoin="miter" strokeLinecap="square">
      <path d="M58 44 135 41 M49 115 147 111"/>
      <path stroke={stop===1?'#143f64':undefined} d={clear?'M98 46 98 110':'M108 46 80 76 114 76 89 110'}/>
      <path d="M213 33 Q212 87 172 114 M209 59 Q224 92 265 115"/>
      {!clear&&<path stroke={stop===2?'#143f64':undefined} d="M242 45l-14 15 M259 62l-18 15 M273 78l-17 15" strokeWidth="6"/>}
     </g>
     {stop>0&&<circle cx={stop===1?98:242} cy="76" r="51" stroke="#153e66" strokeWidth="2" strokeDasharray="4 4" fill="none"/>}
    </g>
   </svg>
   <div className="wall-caption">{t(words[stop])}</div>
   <small>{t('照文中笔画重画的示意，标语开头两字。|The first word, reconstructed from the strokes described in the essay.|本文の筆画の説明から描いた標語冒頭の二字。')}</small>
   <Pick group={2} options={['连着读|Both|続けて読む','看第一字|First|一字目','看第二字|Second|二字目']} label="停笔处|Inspect a stroke|手を止めた箇所"/>
   <button className="ticket" data-reveal="1" aria-pressed={!!clear} onClick={()=>paint(1-clear)}>
     {clear?<Plus/>:<Minus/>}{t(clear?'恢复花笔|Restore the flourishes|飾りを戻す':'去掉弯笔和三撇|Remove the flourishes|飾りを省く')}
   </button>
  </div>
  <Notice><b>{t('工人农民联合起来争取抗日胜利。|Workers and peasants, unite to win victory in the war against Japan.|労働者農民、団結して抗日の勝利をかちとろう。')}</b>
   {t(clear?(far?'街上来往的人读得快慢，才是写这句话的人须问的事。|What matters to the painter is whether a passer-by can read it in time.|通りを行く人が読み取れるか。書き手が確かめたいのはそこだ。':'号召的是工人，起头先要让工人认得这两个字。退回街上，看看改过的写法。|Workers are the audience. They must be able to recognize the word for themselves. Step back into the street.|呼びかける相手は労働者だ。その二文字を本人が読めるか、通りから見よう。'):
   stop===1?'本来直写一笔，照文中说的样子却拐了两个弯。|A single upright has been given two turns in Mao’s account.|まっすぐ書く縦画を二度も曲げたという。':
   stop===2?'右笔旁又添三撇，认得通常写法的人也得停一停。|Three extra strokes beside the right leg may give even a familiar reader pause.|右の払いに三本も足した。見慣れた人も一度立ち止まるかもしれない。':
   '写的人晓得要写什么。路过的人来不及先听一篇解释。|The painter knows the words. A passer-by has no time for an explanation.|書いた人は意味を知っている。通りすがりの人に説明を聞く暇はない。')}</Notice>
 </>
}
