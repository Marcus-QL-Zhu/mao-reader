import './Fold.css'
import {Check,Minus,Plus,ChevronsDown,Scissors,Undo2} from 'lucide-react'
import {atText,useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import type {Line} from './format'
const slips:Line[]=[
 '关于最近大家再三关切的那一件极要紧的事，|As to the very important matter that has repeatedly drawn our attention of late,|かねてから一同がたびたび心にかけてきたきわめて重要な一件につき、',
 '三月十六日上午开会，议定县城两所小学春季用煤的分法。|On the morning of 16 March we will meet to divide the spring coal supply between the town’s two primary schools.|三月十六日午前の会議で町の小学校二校に春の石炭をどう分けるかを決めます。',
 '这件事关系不小，务望大家十分重视。|As a matter of no small consequence, this deserves everyone’s closest attention.|ことは重大なので、十分に重視されたい。',
 '请两校带上存煤数和每天的用煤数。|Both schools should bring figures for stocks and daily use.|両校とも在庫量と一日の使用量の記録を持参してください。'
]
export function Agenda({b}:{b:Part<'agenda'>}){
 const {article,t,lang}=useInk(),[when]=useDial(0),[deleted,cut]=useDial(1),[opened,open]=useDial(2)
 const copy=slips.filter((_,i)=>!(deleted&1<<i)).map(t).join(lang==='en'?' ':'')
 const issue=!!(deleted&2),supply=!!(deleted&8)
 return <>
  <div className="study-plate agenda-slip" data-case={b.kind}>
   <header>{t('给两所小学的通知|To two schools|二つの小学校への通知')}<span>{t('拟稿|Draft|下書き')}</span></header>
   <small>{t('点一行划去，再点一次恢复。|Tap a line to strike it out or restore it.|一行ずつ押して削る。もう一度押すと戻る。')}</small>
   {slips.map((line,i)=><button key={i} className="spare-line" aria-pressed={!!(deleted&1<<i)} data-toggle={i} onClick={()=>cut(deleted^1<<i)}>
    {deleted&1<<i?<Undo2/>:<Scissors/>}<span>{t(line)}</span></button>)}
   <Pick group={0} label="送达|Delivery|届く時" options={['前一天下午|Previous afternoon|前日の午後','到会才发|At the meeting|会議の席']}/>
   <div className="dispatch-strip"><small>{t('送到手的通知|As received|受け取った文面')}</small>
   <p>{copy||t('一张白纸|A blank sheet|白紙一枚')}</p></div>
   <button data-reveal="2" className="case-primary" aria-expanded={!!opened} onClick={()=>open(1-opened)}>
    {opened?<Minus/>:<Check/>}{t(opened?'收起原文|Close passage|本文を閉じる':'对读第九条|Read point 9|第九項を読む')}</button>
   {!!opened&&<blockquote>{atText([article.id,8],lang)}</blockquote>}
  </div>
  <Notice>{t(!copy?'通知全删光了，连开会的事也无从知道。|Everything has gone, even the announcement of a meeting.|全部消え、会議があることすら伝わらない。':issue?'连何时开会、商量什么一齐删掉了。|The time and the matter for decision have both been cut.|時刻と議題まで消えた。':when?'人已到会，账簿还在学校。临时凑一张单子，就误在通知来晚了。|The teachers are here. The ledgers are still at school. A late notice leaves them scrambling for figures.|先生は来たが帳簿は学校だ。通知が遅いとその場で数字を寄せ集めることになる。':supply?'收报的人晓得要分煤，还不晓得须带哪两笔数。|The schools know coal is to be divided. They have not been told which two figures to bring.|石炭を分けるとは分かるが、どの数字を二つ持っていくかが抜けた。':deleted===5?'议题和要带的两笔数都在，还留了半天工夫。|The question and the two figures remain, with time to prepare.|議題と二つの数字が残り、準備の時間もある。':'事情已经交代清楚。再看哪几句删了也不耽误准备。|The schools have the facts. Which lines could go without hindering their preparations?|用件は伝わった。準備を妨げずに削れる行を探してみよう。')}</Notice>
 </>
}
export function Signatures({b}:{b:Part<'signatures'>}){
 const {t,article,lang}=useInk(),[party]=useDial(0),[open,unfold]=useDial(1),[line]=useDial(2)
 const passage=(n:number)=>atText([article.id,n],lang)
 return <>
  <div className="study-plate seal-fold" data-case={b.kind}>
   <header>{t('进军命令|Order to advance|進軍命令')}<span>1949.4.21</span></header>
   <Pick group={0} label="对方|Other party|相手" options={['地方方面|A local authority|地方側','南京方面|Nanjing|南京側']}/>
   <blockquote>{passage(party?5:4)}</blockquote>
   <div className="fold-sign">{passage(6)}<br/>{passage(7)}</div>
   <button className="fold-edge" data-reveal="1" aria-expanded={!!open} onClick={()=>unfold(1-open)}>
    {open?<Minus/>:<ChevronsDown/>}{t(open?'折回署名以下|Fold at the signatures|署名の下で折る':'展开署名下的注一|Unfold note 1 below the signatures|署名の下の注一を開く')}</button>
   {!!open&&<div className="under-leaf">
    <b>{t('注一所附 · 国内和平协定最后修正案|Appended to note 1 · final revised draft of the domestic peace agreement|注一所収・国内和平協定最終修正案')}</b>
    <Pick group={2} label="协定|Agreement|協定" options={['送交日期|Delivery|提出日','生效条件|Entry into force|発効の条件']}/>
    <blockquote>{line?<>…{passage(56).trim().split(/(?<=[。.])\s*/u).at(-1)}</>:passage(9)}</blockquote>
   </div>}
  </div>
  <Notice>{t(party?'第四项说，包围南京以后，如果政府尚未逃散并且愿意签字，再给一次机会。|Point 4 leaves another chance to sign if, after the encirclement of Nanjing, the government is still there and willing.|第四項は南京包囲後にも政府がとどまり署名を望めば、もう一度機会を与えるとした。':'第三项给地方政府和地方军事集团另订协定的办法。全国协定被拒，还留下这一层。|Point 3 allows separate agreements with local governments and military groups even after the national agreement has been rejected.|全国協定が拒否されても、第三項には地方政府や地方軍事集団と個別に協定を結ぶ道が残る。')}
   {!!open&&<div>{t(line?'协定末句说签字后立即生效。上边毛泽东、朱德的署名属于命令，不能挪来使这份协定生效。|The draft would take effect on signature. Mao and Zhu signed the order above. Those signatures cannot put the draft into effect.|協定は署名後ただちに発効するとある。上の毛沢東、朱徳の署名は命令に対するもので、協定を発効させるものではない。':'十五日提交，二十日拒绝。两天的事由编注补记。二十一日才是这份命令的日期。|Submitted on the 15th, rejected on the 20th. The editors supply both dates. The order itself is dated the 21st.|十五日に提出、二十日に拒否。この二日は編注による。命令の日付は二十一日。')}</div>}
  </Notice>
 </>
}
