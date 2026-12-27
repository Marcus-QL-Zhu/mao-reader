import './Minutes.css'
import {Check,Plus,Minus,Eye} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import type {Line} from './format'
export function Motions({b}:{b:Part<'motions'>}){
 const {t}=useInk(),[method]=useDial(0),[when]=useDial(1),[subject]=useDial(2)
 const stages:Line[]=['会前|Before|会議の前','会上|In session|会議中','散会后|After|散会後']
 const early=method?when<2:when===0
 return <>
  <div className="study-plate meeting-ledger" data-case={b.kind}>
   <header>{t('报馆 · 会议记录|Minutes at a newspaper|新聞社の議事録')}<span>1948</span></header>
   <Pick group={2} label="议题|Matter|議題" options={['改办周刊|Switch to weekly|週刊に変更','照旧取校样|Collect proofs as agreed|決定どおり校正紙を取りに行く']}/>
   <div className="dispatch-strip">{t(subject?'照已议定的办法，派人去取校样。|Collect a proof under a procedure already decided.|すでに決まった手順で校正紙を取りに行く。':'纸不够用了，有人主张把日报改成周刊。|With paper running short, someone proposes turning the daily into a weekly.|用紙が足りず、日刊から週刊に変える案が出た。')}</div>
   {subject?<div className="minutes-flow">
    <div><b>{t('原决定|Standing decision|決定事項')}</b><span>{t('出报前到印刷房取校样。|Collect the proof before publication.|発行前に印刷所で校正紙を受け取る。')}</span></div>
    <div><b>{t('照办的人|Assigned to|実行する人')}</b><span>{t('当日值班编辑|The editor on duty|当番の編集者')}</span></div>
   </div>:<>
   <Pick group={0} label="决定|Decision|決定" options={['一人先定|One decides first|一人で先に決める','委员讨论决定|Committee decides|委員会で決める']}/>
   <b>{t('印刷房的意见何时送到|When the printers report|印刷所からの意見が届く時')}</b>
   <Pick group={1} options={stages} label="时点|Time|時点"/>
   <div className="minutes-flow">{stages.map((name,i)=><div key={i}>
      <b>{t(name)}</b><span>
       {when===i&&<span>{t('还有一批旧纸可用|Spare paper found|古い紙がまだ使える。')}</span>}
       {method===i&&<strong>{t(method?'委员作决定|Committee decision|委員会の決定':'个人作决定|Individual decision|一人の決定')}</strong>}
       {method===0&&i===1&&<span>{t('委员听取通知|Members are informed|委員には通知のみ')}</span>}
      </span>
   </div>)}</div>
   </>}
  </div>
  <Notice>{t(subject?'这件事只待照办。指示把已经议决只待执行的事排除在须反复开会的范围外。|The task is ready for execution. The directive expressly exempts matters already decided and awaiting action.|決まっていて実行するだけの用件だ。指示はそうした事柄をあらためて審議する対象から外した。':!early?'纸张的消息落在决定以后。这一次的纪要上不能写成已经听过。|The news comes after the decision. The minutes cannot claim it was considered.|決定後に知らせが来た。意見を取り入れたとは議事録に書けない。':!method?'一个人也听见了新消息。可是会上的委员只听宣布，名单到齐仍没有讨论。|One person heard the news. The others were only informed. Full attendance did not produce discussion.|一人には知らせが届いたが、委員たちは通知を聞くだけだった。全員出席でも討議したことにはならない。':'纸张的消息来得及带入讨论。开会前先商谈，会上听取不同意见，决定后分别执行。|The new paper supply can be discussed. Consult beforehand, hear different views together, then divide up the work.|用紙の情報を討議に間に合わせた。あらかじめ相談し、会議で異なる意見を聞き、決定後は分担して実行する。')}</Notice>
 </>
}
