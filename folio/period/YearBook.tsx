import './YearBook.css'
import {Check, Plus} from 'lucide-react'
import {useInk} from '../model'
import {Pick,useDial,Notice,type Part} from './Dials'
import {countBits,type Line} from './format'
export function Shifts({b}:{b:Part<'shifts'>}){
 const {t}=useInk(),[meet]=useDial(0),[field]=useDial(1),[assembly]=useDial(2)
 const dayLabels:Line[]=['第一天|Day 1|一日目','第二天|Day 2|二日目','第三天|Day 3|三日目']
 const hands:Line[]=['佃农 · 借牛耕田|Tenant · borrowed ox|小作人・借りた牛で耕す','帮工 · 说好来帮一天|Neighbour · one day’s help|隣人・一日の手伝い']
 const clash=field===meet
 const lost=assembly?2:1
 return <>
  <div className="study-plate new-year-ledger" data-case={b.kind}>
   <header>{t('一九四六年 · 借牛三日内用|1946 · An ox on loan|一九四六年・牛を借りる')}<span>{t('设例|Example|設例')}</span></header>
   <b>{t('核减租，佃农带收条到会|Rent review · Tenant brings receipts|小作料の点検に帳面を持参')}</b>
   <Pick group={0} options={dayLabels} label="会期|Meeting|会合"/>
   <b>{t('约好帮工与牛下田，只能用一天|Book the ox and a helper for one day|一日だけ使う牛と手伝いの人を頼む')}</b>
   <Pick group={1} options={dayLabels} label="农事|Field day|農作業"/>
   <Pick group={2} options={['只请当事户|Households concerned|当事者だけ','全村到会|Everyone attends|全村で出席']} label="到会者|Attendance|出席者"/>
   {hands.map((name,i)=>
   <div className="worker-calendar" key={i}><b>{t(name)}</b><div>{dayLabels.map((date,k)=>{
     const m=k===meet&&(!i||assembly),f=k===field
     return <div key={k} data-busy={m&&f?'conflict':m?'meeting':f?'field':'rest'}>
       <small>{t(date)}</small>
       {t(m&&f?'撞期|Clash|重複':m?'开会|Meet|会合':f?'下田|Farm|耕作':'留空|Free|空き')}
     </div>
   })}</div></div>)}
  </div>
  <Notice><b>{t('同一天有两桩差事的人|Double bookings|予定が重なる人')}　{clash?lost:0}</b>
   {t(!clash?'牛到的那一天，两个人都在田里。留空的日子还可歇息、办家里的事。|Both can work on the day the ox comes. Free days can go to rest or household affairs.|牛の来る日は二人とも田に出られる。空いた日は休息や家の用事に回せる。':assembly?'一张会单勾了两个人，那天的牛就白借了。|Both names are on the meeting list. The loan of the ox is wasted that day.|二人とも会合に出れば、その日の牛は借り損だ。':'帮工能来。佃农却要带收条到会。你虽有两本簿子，只有这一个佃农。|The helper can come. The tenant has to take the receipts to the meeting. Two ledgers, one tenant.|手伝いの人は来られる。小作人は帳面を持って会合に行く。帳簿は二冊あっても小作人は一人だ。')}
   <div>{t('原文另分新、老解放区。一边要发动减租，一边要复查。三日工期是这里排的。|The text calls for initiating rent cuts in new areas and reviewing them in older ones. The three-day schedule is illustrative.|本文では新解放区で減租を進め、旧解放区で実施状況を再点検する。三日の日程は設例だ。')}</div>
  </Notice>
 </>
}
export function Mouths({b}:{b:Part<'mouths'>}){
 const {t,lang}=useInk(),[head]=useDial(0),[ration]=useDial(1),[share]=useDial(2)
 const people=[400000,450000,500000][head],per=[400,500,600][ration],fraction=[0,25,50][share]
 const amount=people*per*30/1000000
 const f=(x:number)=>x.toLocaleString(lang==='zh'?'zh-CN':lang)
 return <>
  <div className="study-plate new-year-ledger" data-case={b.kind}>
    <header>{t('东北、热河 · 一个月|Northeast and Rehe · A month|東北と熱河・一か月')}<span>30 {t('日|days|日')}</span></header>
    <div className="dispatch-strip">{t('来十余万，又扩大二十余万，加上党政人员，文中估计一年内脱产者将达四十万以上。|Over 100,000 arrivals, over 200,000 additional recruits, plus civilian cadres. The paper estimates 400,000 or more outside production within a year.|十万余りが到着し、さらに二十万余り増員。党と政府の職員を含め一年内に生産を離れる人が四十万以上になるとみた。')}</div>
    <b>{t('试算人数|Assumed number|仮の人数')}</b>
    <Pick group={0} label="人数|People|人数" options={['40 万|400,000|40万','45 万|450,000|45万','50 万|500,000|50万']}/>
    <b>{t('每人每天用粮 · 假定|Daily grain per person · Assumed|一日一人の穀物量・仮定')}</b>
    <Pick group={1} label="用粮|Grain|穀物" options={['400 克|400 g|400 g','500 克|500 g|500 g','600 克|600 g|600 g']}/>
    <b>{t('其中能自给几成|Share supplied by own production|うち自給できる割合')}</b>
    <small>{t('文件要部队和机关得空就生产，担负重大作战任务的野战兵团除外。这里算全体平均。|Units and offices are to produce in their spare time, except field formations on major combat assignments. Use an average across all personnel.|重大な戦闘任務のある野戦兵団を除き、部隊や機関は合間に生産するとした。ここでは全員の平均を使う。')}</small>
    <Pick group={2} label="自给|Self-supply|自給" options={['0%|0%|0%','25%|25%|25%','50%|50%|50%']}/>
    <div className="monthly-grain">{f(people)} × {per} g × 30 <b>= {f(amount)} t</b></div>
    <div className="own-grain" aria-hidden="true"><i style={{width:fraction+'%'}}/></div>
    <div className="two-shares">
      <span>{t('自给|Own|自給')}　{f(amount*fraction/100)} t</span>
      <span>{t('另筹|From outside|別途調達')}　{f(amount*(100-fraction)/100)} t</span>
    </div>
  </div>
  <Notice>{t('第一档拿四十万作起算数。人均口粮和自给比例都没有写在原文里。另筹的数，也不能径说全由本地百姓缴纳。|The first calculation starts at 400,000. The text specifies neither rations nor a self-supply rate. The remainder need not all come from local households.|四十万を計算の起点とした。配給量と自給率は本文にない。残りをすべて現地住民の負担と決めることもできない。')}</Notice>
 </>
}
export function Loom({b}:{b:Part<'loom'>}){
 const {t}=useInk(),[date]=useDial(0),[stock,choose]=useDial(1)
 const jobs:Line[]=['收粮|Harvest grain|穀物を収穫','种棉|Grow cotton|綿を作る','纺纱|Spin yarn|糸を紡ぐ','织布|Weave cloth|布を織る']
 const names:Line[]=['粮|Grain|穀物','棉|Cotton|綿','纱|Yarn|糸','布|Cloth|布']
 const ready=(n:number)=>[1,2,6,14].map(v=>(stock&v)===v)[n]
 return <>
  <div className="study-plate new-year-ledger" data-case={b.kind}>
   <header>{t('一九四六年 · 半年历|Six months · 1946|一九四六年の半年間')}<span>{date?'7 · 20':'1 · 10'}</span></header>
   <Pick group={0} options={['一月停战协定|January truce|一月の停戦協定','七月指示|July directive|七月の指示']} label="月份|Month|月"/>
   <div className="dispatch-strip">{t(date?'据篇末注一，六月下旬国民党军向解放区全面进攻。七月二十日，中共中央把粮、布自给列为持久之计。|Note 1 dates a general Kuomintang offensive against the liberated areas to late June. On 20 July the Central Committee puts local grain and cloth production first in planning for a long war.|注一によれば六月下旬に国民党軍が解放区に全面攻撃をかけた。七月二十日、中共中央は長期を見越してまず穀物と布の自給を求めた。':'一月十日公布停战协定，订明十三日午夜各在原地停止军事行动。|The ceasefire agreement published on 10 January calls for both sides to halt military operations in place at midnight on the 13th.|一月十日公表の協定は、十三日深夜に双方がその場で軍事行動を停止すると定めた。')}</div>
   <small>{t('设村里没有外货。排出各项活计，查看到七月的打算能否接续。|Assume no outside supplies. Line up village tasks, then see what the July plan still needs.|外の品が届かないとする。村の仕事を選び、七月の計画に足りないものを見る。')}</small>
   {jobs.map((job,n)=><button className="ticket" aria-pressed={!!(stock&1<<n)} data-toggle={n} key={n} onClick={()=>choose(stock^1<<n)}>{stock&1<<n?<Check/>:<Plus/>}{t(job)}</button>)}
   <div className="loom-chain">{names.map((name,n)=><div key={n} data-in={ready(n)}>{n>=2?'→ ':''}{t(name)} {ready(n)?'✓':'—'}</div>)}</div>
  </div>
  <Notice><b>{t('已安排的活计|Tasks arranged|手配した仕事')}　{countBits(stock)} / 4</b>
   {t(!date?'协定规定何时停战。村里的粮和布要不要作长久预备，单凭这纸协定还定不了。|The truce sets a date. It cannot settle how long a village must provision itself.|協定で決めたのは停戦の期日だ。村でいつまで穀物と布を備えるかは決まらない。':
    !ready(1)?'没有棉花，织机旁边的人也只能等。|Without cotton, even a weaver at the loom must wait.|綿がなければ織り手も待つしかない。':!ready(2)?'棉已种下，还少纺纱的人。|Cotton is planted. The spinner is missing.|綿は植えた。紡ぐ人が足りない。':!ready(3)?'纱有了，少一道织布的工序。|There is yarn. Weaving is missing.|糸はある。機織りが残っている。':!ready(0)?'布这一头接上了，粮食还没有着落。|The cloth chain works. Food is still missing.|布の手配はついた。食糧はまだだ。':'粮和布两头都安排了。还须省人力物力，减轻负担。原文没有许下这半年就能办成。|Both needs have a plan. Labour and supplies still have to be saved and burdens reduced. No promise of results within six months was made.|二つとも手配はした。なお人手と物を節約し、負担を軽くする必要がある。半年で実現するとの約束はない。')}
  </Notice>
 </>
}
