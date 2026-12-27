import './Counterbooks.css'
import {BookOpen,BookMarked} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {color} from '../../src/epochs'
import type {Line} from './format'
export function Thirds({b}:{b:Part<'thirds'>}){
 const {t}=useInk(),[n]=useDial(0),[enter,sign]=useDial(1)
 const positions=n===0?2:n===1?3:2
 const open=n===0
 return <>
  <div className="study-plate seats-register" data-case={b.kind}>
   <header>{t('民意机关 · 九席|Representative body · 9 seats|住民を代表する議会・九議席')}<span>{positions} / 9</span></header>
   <div className="ink-seats" aria-hidden="true">{Array.from({length:9},(_,i)=>
    <i key={i} style={{backgroundColor:i===8&&open?'transparent':i<2||i===8&&n===1?color.cpc:'#505441'}}>{i===8&&open?'?':i+1}</i>)}</div>
   <div>{t('中共党员|Communists|共産党員')} {positions}　{t('其他抗日民主人士|Other supporters of resistance and democracy|その他の抗日民主人士')} {open?6:9-positions}</div>
   <Pick label="末席|Ninth seat|最後の一席" group={0} options={['空一席|Vacant|空席','补入中共党员|Seat a Communist|共産党員を補充','补入其他人士|Seat another|他の人を補充']}/>
   <div role="status">{t(open?'照九席算，三分之一是多少，先补末一席。|Fill the ninth seat to make up a third of nine.|九議席の三分の一を考えて、最後の一席を埋める。':n===1?
     '三席对六席，按本文的三分之一、三分之二排定。|Three seats to six, the proportions proposed in the text.|三席と六席。本文の三分の一と三分の二に合う。':
     '现在是二席对七席。本文所列的比例是三席对六席。|The split is two to seven. The proposed proportions give three and six.|いまは二対七。本文の割合なら三対六になる。')}</div>
   <header>{t('友军另有一本名册|A separate allied roll|友軍には別の名簿')}<span>§ 4</span></header>
   <button className="ticket" data-reveal="1" aria-pressed={!!enter} onClick={()=>sign(1-enter)}>{enter?<BookMarked/>:<BookOpen/>}{t(enter?'撤回组织登记|Withdraw entry|登録を取り下げる':'试在友军发展党组织|Try forming a Party unit there|友軍で党組織を作る案')}</button>
  </div>
  <Notice>{t(enter?'这项要撤回。中共承诺不在友军发展党的组织。上面九席里的比例，不能搬到军队中去算。|Withdraw the entry. The CPC pledged not to build Party organizations in allied armies. The nine-seat formula has no place on this roll.|取り下げるべき案だ。共産党は友軍内で党組織を広げないと約束した。九議席の比率は軍の名簿には使えない。':
   '军队名册没有添上这一项。讲话还说，过去有过冲突的友军，停止冲突后应该恢复友好关系。|No entry has been made. Even after clashes with allied forces, the text calls for resuming friendly relations once the clashes stop.|軍の名簿には書き加えていない。衝突のあった友軍とも、衝突が止まれば友好関係を回復するようにと書いてある。')}</Notice>
 </>
}

const before=60
const rentByContract=[before,before*.75,40,30]
export function Rent({b}:{b:Part<'rent'>}){
 const {t}=useInk(),[rate]=useDial(0),[era]=useDial(1),[tab]=useDial(2)
 const rent=rentByContract[rate],remaining=100-rent
 const seats:Line[]=['原约|Old rent|旧契約','二五减租|Cut rent by 25%|二割五分減租','倒四六 · 佃六|Tenant keeps 60%|地主四・小作六','倒三七 · 佃七|Tenant keeps 70%|地主三・小作七']
 const terms:Line[][]=[
  ['一九四〇年这条仍认地主有土地所有权。减下租额，地契没有换名。|The 1940 clause leaves ownership with the landlord. A rent cut does not change the name on the deed.|一九四〇年は地主の所有権を認める。小作料を下げても名義は変わらない。','一百份是全收成，六十份才是原租。减租与重新分成用的底数不同。原文还说，后两种办法在群众要求提高时才用。|The crop is 100 units. The old rent is 60. A cut and a new crop share use different bases. The last two shares apply only if people press for more relief.|収穫は百、元の小作料は六十。減額と取り分の変更では分母が違う。後の二通りは、さらに引き下げを求められた場合だ。','地主减息，农民仍付息。文中还怕减到无人肯出借，没有在这里规定划一利率。|Interest is reduced but still due. Mao worries that credit may dry up and gives no single rate here.|地主は利子を下げ、農民はなお支払う。貸し手がなくなることを恐れ、ここで一律の利率は決めていない。'],
  ['一九四八年所说的是大反攻后新解放的地方。先宣传、组织，再分步骤分地主的地。一张旧契还不能定哪一天轮到这块田。|The 1948 text concerns areas newly taken in the counter-offensive. Organizing precedes distribution of landlords’ land in stages. The old deed tells us no date for this field.|一九四八年の対象は大反攻後の新解放地区。宣伝と組織づくりを経て、地主の土地を段階的に分ける。旧契約だけでこの田の時期は決まらない。','这里讲分地的先后，没有给这块地另开一张收租单。上面的分成只供回看旧例。|This passage orders the stages of land distribution. It sets no new rent for this plot. The chart above records the earlier example.|ここにあるのは分配の順序。この田の新しい小作料は示されていない。上の図は以前の例だ。','第四卷这一段没有替债户算息。留空，也不能就填成免债。|The later paragraph does not compute interest. A blank is no proof of debt cancellation.|第四巻のこの段には利息の計算がない。空白を借金免除とは読めない。'],
  ['第二阶段谈到富农出租和多余的土地等，也要补分上阶段尚未分彻底的地主土地。两阶段是当时的工作安排。|Stage two reaches land leased out by rich peasants, their surplus land and incomplete distribution of landlords’ land from stage one. These were proposed stages.|第二段階には富農が貸す土地や余分な土地が入り、第一段階に分け残した地主の土地も対象となる。当時の計画だ。','要知道这户还交不交租，须查本地实际分配结果。不能把全收成都填作佃户所得。|Rent now depends on what actually happened to the plot. We cannot simply assign the entire crop to this tenant.|小作料が残るかは現地の分配結果次第。収穫全部がこの家に入るとは書けない。','分地进到哪一步，同借据还有多少利息，是两笔账。本文这段没有后一本账。|Land distribution and the balance on a loan are distinct accounts. This paragraph gives no loan balance.|分配の進み具合と借用証の利息は別勘定だ。この段に後者の記載はない。']]
 return <>
  <div className="study-plate rent-slip" data-case={b.kind}>
   <header>{t('旧契试算 · 收成一百|Old deed · crop of 100|旧契約・収穫百の例')}<span>1940</span></header>
   <Pick group={0} options={seats} label="租约|Rent terms|小作条件"/>
   <div className="rice-account" aria-hidden="true">{Array.from({length:20},(_,i)=>
     <i key={i} data-rent={i*5<rent}/>)}</div>
   <div className="crop-division" aria-live="polite">
    <b>{t('交租|Rent|小作料')} {rent}</b><b>{t('留粮|Kept|手元')} {remaining}</b>
   </div>
   <div>{t('交租|Rent|小作料')}　{!rate?'100 × 60% = 60':rate===1?'60 − (60 × 25%) = 45':rate===2?'100 × 40% = 40':'100 × 30% = 30'}</div>
   <div>{t('留粮|Kept|手元')}　100 − {rent} = {remaining}</div>
   <small>{t('收成、原租是假定数，每束五份。只算租，不扣种子等费用。|Crop and old rent assumed. Five units per sheaf. Seed and other costs excluded.|収穫と元の小作料は仮定。一束は五。種代などは引いていない。')}</small>
   <header>{t('换卷查条文|Compare provisions|巻を替えて条文を見る')}<span>{era?'1948':'1940'}</span></header>
   <Pick group={1} label="地区与时期|Place and period|地域と時期" options={['抗日根据地|Wartime base|抗日根拠地','新区第一阶段|New area I|新区第一段階','新区第二阶段|New area II|新区第二段階']}/>
   <Pick group={2} label="项目|Entry|事項" options={['地权|Title|所有権','田租|Rent|小作料','借据|Loan|借用証']}/>
  </div>
  <Notice><b>{era?'1948　Ⅳ · 28　§ 4':'1940　Ⅱ · 37　§ 18'}</b>{t(terms[era][tab])}
   {!!era&&<div>{t('当时估计第一阶段约须两年，第二阶段须一年。这里是工作计划。|The first stage was expected to take about two years and the second another year. These were estimates.|計画では第一段階におよそ二年、第二段階に一年を見込んだ。')}</div>}
  </Notice>
 </>
}
