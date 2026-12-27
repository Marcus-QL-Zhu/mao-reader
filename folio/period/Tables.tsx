import './Tables.css'
import {Check,MoveRight,Eye,FileInput,Minus,Plus} from 'lucide-react'
import {useInk} from '../model'
import {Pick,useDial,Notice,type Part} from './Dials'
import {type Line,countBits} from './format'
import relief from './theatres.json'
export function Formations({b}:{b:Part<'formations'>}){
 const {t}=useInk(),[scope]=useDial(0),[moved]=useDial(1),[open,reveal]=useDial(2)
 return <>
  <div className="study-plate army-ledger" data-case={b.kind}>
   <header>{t('本文所列 · 西北|Northwest · author’s figures|本文の数字・西北')}<span>§ 2</span></header>
   <Pick group={0} options={['看集团军|Army groups|集団軍','只看河防三个军|Three river corps|河防の三個軍']} label="单位|Unit|単位"/>
   <div className="two-banks">
    <div><b>{t('河防|River defence|黄河の防衛')}</b>
     {!scope?<i>1</i>:<>
      <i>{t('第十六军|16th Corps|第十六軍')}</i>
      {!moved&&<><i>{t('第一军|1st Corps|第一軍')}</i><i>{t('第九十军|90th Corps|第九十軍')}</i></>}
     </>}
    </div>
    <div><b>{t(scope?'调离河防|Left the river|移動した軍':'包围边区|Around the border region|辺区の包囲')}</b>
     {!scope?<><i>1</i><i>1</i></>:moved?<><i>{t('第一军|1st Corps|第一軍')}</i><i>{t('第九十军|90th Corps|第九十軍')}</i></>:'—'}
    </div>
   </div>
   {scope>0?<Pick group={1} label="时点|Time|時点" options={['原来|Previously|従来','文中说的近日|“Recently”|本文の「最近」']}/>:<small>{t('三个集团军，各以一枚签代表。正文未将三个番号逐一配给两处。|One token per army group. The text does not assign the three numbers individually.|一枚が一個集団軍。三つの番号の個別配置は明記されていない。')}</small>}
   <button data-reveal="2" className="case-primary" aria-expanded={!!open} onClick={()=>reveal(1-open)}>{open?<Minus/>:<Eye/>}{t(open?'遮住判断|Cover the judgement|判断を隠す':'对读作者的质问|Read the accusation|著者の追及を見る')}</button>
  </div>
  <Notice><b>{t(!scope?'两个集团军和一个集团军|Two army groups and one|二個集団軍と一個集団軍':moved?'三个军中调动两个|Two of three corps moved|三個軍のうち二個軍が移動':'单看河防，计三个军|Three corps on river duty|河防だけで三個軍')}</b>
   {t('集团军和军不是一回事。不能把两次所列的数字加在一块，也不能就此换算人数。|An army group and a corps are different units. Adding the two counts or converting them to headcounts would be misleading.|集団軍と軍は別の単位。両方の数は足せず、人数にも直せない。')}
   {!!open&&<div>{t('毛泽东据调动作出准备进攻边区的判断，要求蒋介石下令调回。调动情况和用意都据此文，尚无对方的调令在案。|Mao infers preparations to attack the border region and calls on Chiang to order a return. We have Mao’s account, without the opposing command’s orders.|毛沢東は辺区攻撃の準備と判断し、蒋介石に元に戻す命令を求めた。移動も意図もこの文章による。相手側の命令書はここにない。')}</div>}
  </Notice>
 </>
}
export function Returning({b}:{b:Part<'returning'>}){
 const {t}=useInk(),[mask,read]=useDial(0),[fix,choose]=useDial(1),[sent,send]=useDial(2)
 const options:Line[]=['原样再发|No change|原文のまま',...b.posts.map(r=>r[2])]
 return <>
  <div className="study-plate circular">
   <header>{t(b.heading)}<span>{countBits(mask)} / {b.posts.length}</span></header>
   <div className="dispatch-strip">{t(b.order)}</div>
   {b.posts.map(([where,response],i)=>
    <button className="slip" aria-pressed={!!(mask&1<<i)} disabled={!!sent} data-toggle={i} key={i} onClick={()=>{read(mask^1<<i);if(fix===i+1)choose(0)}}>
      <span>{mask&1<<i?<Check/>:<FileInput/>}{t(where)}</span>{mask&1<<i?<span>{t(response)}</span>:null}
    </button>)}
   <small>{t('取回各地的回条，再改一处。|Collect replies and make one change.|各地の返事を集めて一か所直す。')}</small>
   <div className="period-tabs">{options.map((o,j)=><button key={j} data-dial="1" data-to={j} disabled={!!sent||!!j&&!(mask&1<<(j-1))} aria-pressed={fix===j} onClick={()=>choose(j)}>{t(o)}</button>)}</div>
   <button className="case-primary" data-reveal="2" aria-expanded={!!sent} onClick={()=>send(1-sent)}>{sent?<Minus/>:<MoveRight/>}{t(sent?'再议|Reconsider|再検討':'再发一次|Send again|再び出す')}</button>
  </div>
  {!!sent&&<Notice>{b.posts.map(([where,response,,follow],i)=><div key={i}><b>{t(where)}</b>{t(!(mask&1<<i)?'没拆回条，还不知道当地的难处。|Reply unopened. Local conditions unknown.|未開封で事情は不明。':fix===i+1?follow:response)}</div>)}<div>{t(fix?b.finish:mask?'布告照旧，已经知道的几处难事也都照旧。|The notice went out unchanged. The difficulties you heard about remain.|布告は前のまま。聞き取った難点もそのまま残る。':'两趟都只把纸送出去，没听到一句回话。|Two rounds of notices and no word heard in return.|二度配ったが、返事は一つも聞いていない。')}</div></Notice>}
 </>
}

export function Stock({b}:{b:Part<'stock'>}){
 const {t}=useInk(),[bits,mark]=useDial(0),[season]=useDial(1)
 // In this example the mill starts with cotton on hand for one season.
 const cottonRunsOut=season===2&&!(bits&1)
 const ok=season?countBits(cottonRunsOut?bits&~2:bits):b.goods.length
 return <>
  <div className="study-plate stock">
   <header>{t(b.heading)}<span>{t(season?"设例推算|Projection|仮の見通し":"眼前库存|Stocks on hand|現在の在庫")}</span></header>
   <Pick group={1} label={b.heading} options={b.dates}/>
   {b.goods.map(([item,renew,failure],i)=>{
     const ready=!!(bits&1<<i),missingFibre=i===1&&cottonRunsOut&&ready,covered=season===0||ready&&!missingFibre
     return <div className="stock-line" key={i} data-gone={!covered}>
      <div><b>{t(item)}</b>{covered?<Check/>:<Minus/>}</div>
      <button className="ticket" aria-pressed={ready} data-toggle={i} onClick={()=>mark(bits^1<<i)}>{ready?<Minus/>:<Plus/>}{t(renew)}</button>
      {!covered&&<div className="missing">{t(missingFibre?'机杼还在，余棉已尽，纱布也就断了。|The looms are still there. With the cotton reserve gone, yarn and cloth run out too.|織機はある。手持ちの綿が尽き、糸も布も出なくなる。':failure)}</div>}
     </div>
   })}
  </div>
  <Notice><b>{t(!season?'旧存还在|Old stores available|手持ちの在庫あり':ok===b.goods.length?'照这番打算，各项有了来路|If the plan works, each has a source|計画どおりなら各品に入手先あり':'缺项|Unfilled orders|不足')}　{!season||ok===b.goods.length?'':b.goods.length-ok}</b>{t(b.note)}</Notice>
 </>
}
