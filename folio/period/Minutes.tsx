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
   <Pick group={2} label="议题|Matter|議題" options={['改办周刊|Switch to weekly|週刊に変更','照旧取样|Collect proofs as agreed|決定どおり校正紙を取りに行く']}/>
   <div className="dispatch-strip">{t(subject?'照已议定的办法，派人去取校样。|Collect a proof under a procedure already decided.|すでに決まった手順で校正紙を取りに行く。':'纸不够用了，有人主张把日报改成周刊。|With paper running short, someone proposes turning the daily into a weekly.|用紙が足りず、日刊から週刊に変える案が出た。')}</div>
   <Pick group={0} label="决定|Decision|決定" options={['一人先定|One decides first|一人で先に決める','委员讨论决定|Committee decides|委員会で決める']}/>
   <b>{t('印刷房的意见何时送到|When the printers report|印刷所からの意見が届く時')}</b>
   <Pick group={1} options={stages} label="时点|Time|時点"/>
   <div className="minutes-flow">{stages.map((name,i)=><div key={i}>
      <b>{t(name)}</b><span>
       {when===i&&<span>{t(subject?'校样已备|Proof ready|校正紙の用意ができた':'还有一批旧纸可用|Spare paper found|古い紙がまだ使える')}</span>}
       {method===i&&<strong>{t(method?'委员作决定|Committee decision|委員会の決定':'个人作决定|Individual decision|一人の決定')}</strong>}
       {method===0&&i===1&&<span>{t('委员听取通知|Members are informed|委員には通知のみ')}</span>}
      </span>
   </div>)}</div>
  </div>
  <Notice>{t(subject?'这件事只待照办。指示把已经议决只待执行的事排除在须反复开会的范围外。|The task is ready for execution. The directive expressly exempts matters already decided and awaiting action.|決まっていて実行するだけの用件だ。指示はそうした事柄をあらためて審議する対象から外した。':!early?'纸张的消息落在决定以后。这一次的纪要上不能写成已经听过。|The news comes after the decision. The minutes cannot claim it was considered.|決定後に知らせが来た。意見を取り入れたとは議事録に書けない。':!method?'一个人也听见了新消息。可是会上的委员只听宣布，名单到齐仍没有讨论。|One person heard the news. The others were only informed. Full attendance did not produce discussion.|一人には知らせが届いたが、委員たちは通知を聞くだけだった。全員出席でも討議したことにはならない。':'纸张的消息来得及带入讨论。开会前先商谈，会上听取不同意见，决定后分别执行。|The new paper supply can be discussed. Consult beforehand, hear different views together, then divide up the work.|用紙の情報を討議に間に合わせた。あらかじめ相談し、会議で異なる意見を聞き、決定後は分担して実行する。')}</Notice>
 </>
}
export function AssemblyRoll({b}:{b:Part<'assemblyRoll'>}){
 const {t}=useInk(),[bits,mark]=useDial(0),[other]=useDial(1)
 const seats:[Line,number][]=[['政治局委员|Political Bureau members|政治局員',7],['中央委员和候补委员|Central Committee members and alternates|中央委員と候補委員',14],['重要工作人员|Key staff|主要職員',10]]
 const active=seats.reduce((sum,[,n],i)=>sum+(bits&1<<i?n:0),0)
 return <>
  <div className="study-plate meeting-ledger" data-case={b.kind}>
   <header>{t('九月政治局会议|September Political Bureau meeting|九月の政治局会議')}<span>{active} / 31</span></header>
   {seats.map(([name,n],i)=><button key={i} className="ticket" aria-pressed={!!(bits&1<<i)} data-toggle={i} onClick={()=>mark(bits^1<<i)}>
     {bits&1<<i?<Check/>:<Plus/>}{t(name)}　{n}</button>)}
   <div className="roll-tally" aria-hidden="true">{Array.from({length:31},(_,i)=><i key={i} data-ink={!!(bits&1<<(i<7?0:i<21?1:2))}/>)}</div>
   <b>{t('第九项另记的大会|Other congresses in point 9|第九項に出る別の大会')}</b>
   <Pick group={1} options={['劳动|Labour|労働','妇女|Women|女性','青年|Youth|青年']} label="大会|Congress|大会"/>
  </div>
  <Notice><b>{t(other?'预定来年上半年|Planned for early 1949|翌年上半期の予定':'已经召开|Already held|開催済み')}</b>
   {t(!other?'通报写全国总工会已经「成立」。翻到注七，八月哈尔滨大会办的是恢复全国组织这件事。|The circular says the trade union federation had been formed. Note 7 explains that the August congress in Harbin re-established the national organization.|通報には中華全国総工会が「成立」とある。注七によると、八月のハルビン大会で全国組織を再建したのだ。':other===1?'十月通报说，明年上半年将开全国妇女代表大会，成立全国民主妇女联合会。|The October circular schedules a national women’s congress and a democratic women’s federation for the first half of 1949.|十月の通報は翌年前半に全国婦女代表大会を開き、全国民主婦女連合会を設けると予告した。':'青年代表大会和青年联合会也写作将来要办的事，文中还说要建新民主主义青年团。|The youth congress, federation and New Democratic Youth League also appear as future work.|青年代表大会、青年連合会、新民主主義青年団もこれからのことだ。')}
   <div>{t('后面提到的代表不能再添进九月的出席数。|Do not add delegates of other meetings to September’s roll.|ほかの大会の代表は九月の出席者数に足さない。')}</div>
  </Notice>
 </>
}
export function Anniversary({b}:{b:Part<'anniversary'>}){
 const {t}=useInk(),[which]=useDial(0),[margin,flip]=useDial(1)
 const cards:Line[]=['一九一七年十月革命。周年从这里算。|The October Revolution of 1917. Count anniversaries from here.|一九一七年の十月革命。周年はここから数える。','一周年。斯大林写论文，说民族问题的范围如何扩大到被压迫民族和殖民地、半殖民地。|First anniversary. Stalin writes on how the national question came to include oppressed nations, colonies and semi-colonies.|一周年。スターリンは民族問題が被抑圧民族と植民地、半植民地へ広がったと論じた。','三十一周年。毛泽东引旧文，再列中国战争近两年的材料。|Thirty-first anniversary. Mao quotes the earlier essay, then gives figures on two years of war in China.|三十一周年。毛沢東は旧論文を引用した後、中国の戦争二年分の数字を示した。']
 return <>
  <div className="study-plate anniversary" data-case={b.kind}>
   <header>{t('两次纪念 · 相隔三十年|Anniversaries thirty years apart|三十年を隔てた二度の記念')}<span>{[1917,1918,1948][which]}</span></header>
   <div className="thirty-years" aria-hidden="true">{Array.from({length:31},(_,j)=><i key={j} data-here={j===(which===0?-1:which===1?0:30)}/>)}</div>
   <small>{t('每一线记一周年，起于 1918。|One tick per anniversary, beginning in 1918.|一目盛りが一周年。最初が一九一八年。')}</small>
   <Pick group={0} options={['1917|1917|1917','1918|1918|1918','1948|1948|1948']} label="年份|Year|年"/>
   <div className="dispatch-strip">{t(cards[which])}</div>
   <button data-reveal="1" className="case-primary" aria-expanded={!!margin} onClick={()=>flip(1-margin)}>{margin?<Minus/>:<Eye/>}{t(margin?'收起时间签|Hide dates|日付を隠す':'试贴中国战事的时间签|Place the China figures|中国の戦況の時期を合わせる')}</button>
  </div>
  {!!margin&&<Notice><div><b>{t('统计签 · 两年俘虏和消灭国民党军二百六十四万人，照本文所列。|Tally · the article puts Kuomintang troops captured or otherwise put out of action over two years at 2,640,000.|集計票・本文によれば二年間に捕虜とし、または殲滅した国民党軍は二六四万人。')}</b></div><div>{t(which===2?'可以贴在这一篇。文中两年的战果算到一九四八年六月为止。这是十一月的纪念文章，七月以后的战果特意没有计入。|This is the article. The two-year war figures end in June 1948. Writing in November, Mao expressly excludes results from July onward.|この文章に置ける。二年間の戦果は一九四八年六月まで。十一月の文章だが七月以後の分は明記して除いた。':'这一签所记的是一九四六年七月至一九四八年六月。贴到这里，便把几十年后的事情放进旧文了。|The slip covers July 1946 to June 1948. Putting it here would date the figures decades too early.|一九四六年七月から一九四八年六月の数字だ。ここに置くと何十年も先のことをさかのぼらせる。')}</div></Notice>}
 </>
}
