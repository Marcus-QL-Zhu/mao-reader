import {ArrowRight,ArrowDown,ChevronRight,Undo2} from 'lucide-react'
import {useBook,SourceLink} from './common'
import {L} from './edition'
import {Extract} from './Extract'
import {play,families,market,clockNames,names,strings,rules,moveName,stopName,initial,needs,type Year,type Daybook,type State} from './life'
import {labels,policyName} from './villageText'
export function Rulebook(){
 const {t}=useBook()
 const rows=[
  L('走路和交谈不计时。办一件事花两小时。午前、午后各三次。18 点从手里的钱中扣当天未还的欠款，最多扣到零。余债保留。|Walking and talking take no time. Each action takes two hours, three on either side of noon. At 18:00 cash goes towards today’s unpaid debt until one runs out. Any remaining debt stays.|移動と会話は時間外。行動は二時間、午前と午後に三回ずつ。18時に手持ちの範囲で今日の借金を支払い、足りなければ残る。'),
  L('目标是留下三十份口粮，结清今天的八文欠款。租已经交了。现借六文，下季还八文。祠堂只能资助一次，夜学核账能找出两文重账。|Try to keep 30 units of food and clear 8 coins of debt. Rent has been paid. Borrowing 6 costs 8 next season. The hall funds one project. A check at school finds 2 coins charged twice.|小作料は支払い済み。米30を残し借金8文を返す。今6文借りると来期8文。祠堂の資金は一度だけ。夜学で2文の重複を見つけられる。'),
  L('米行开门有二十六份，最多放三十八份。早价每份一文，买卖同价。不另模拟掌柜的现金。午后定一次价，不再随交易变动。秀嫂所缺的两份没有算入九份订单。|The shop starts with 26 and holds 38. It buys and sells at 1 coin before noon. Shop cash is not modelled. The price resets once at noon and stays there. Xiu’s need for two is separate from the nine orders.|店の在庫は26、上限38。朝は売買とも一つ一文。店の現金は計算外。昼に一度だけ値を改める。秀さんが必要な二つは予約の九つとは別。'),
  L('不去农会，米行照旧先装船，最多十四份。有农会一起执行，才可以拦船或先留米。听两户陈述，再议办法。清点方案先留九份订单和八份储备，多余的最多装十四份。|Without a meeting, the shop loads first, up to 14. Collective enforcement makes holding or reserving possible. Hear both households before acting. A count reserves 9 orders plus 8 in stock, then ships up to 14.|寄合に行かなければ店は先に最大14を積む。協会が一緒に動けば停止や取り置きができる。二軒の話を聞く。在庫案では予約9と備蓄8を先に残し、残りから最大14を出す。'),
  L('卸去外运和本地订单，剩粮少于八份时，午后每份两文，否则一文。接了装船的活且确有外运才得五文。这个模型不估算真实米价、战费、税收、远途运输和别县的替代粮源。|After shipment and local orders, fewer than 8 left sets the price at 2. Otherwise it stays 1. A booked dock job earns 5 only if grain ships. The model omits real prices, war costs, taxes, distance and alternative supplies outside the village.|搬出と予約を引いた後、8未満なら午後の単価は2文、それ以外は1文。荷積みを請け、実際に積めば5文。実際の米価、軍費、税、距離、他県の別の供給源は計算外。')]
 return <div className="v-rules"><b>{t(labels.model)}</b><ol>{rows.map((s,i)=><li key={i}>{t(s)}</li>)}</ol><SourceLink source="grain"/></div>
}
export function TimelineLog({year}:{year:Year}){
 const {t}=useBook(),{log}=play(year)
 const row=(s:State)=>[s.grain,s.cash,s.debt,s.future].map((a,k)=><td key={k}>{a}</td>)
 return <table className="rice-log"><thead><tr><th>{t(labels.diary)}</th>{[strings.grain,strings.cash,strings.debt,strings.next].map((l,i)=><th key={i}>{t(l)}</th>)}</tr></thead>
  <tbody><tr><td>{t(families[year.family].name)}</td>{row(initial(year.family))}</tr>
   {log.map((x,i)=><tr key={i}><td><small>{clockNames[i]}　{t(stopName[x.place])}</small>{moveName(x.move,t)}{i===2&&<small>＋ {t(L('午钟结算|Noon settlement|正午の精算'))}</small>}{i===5&&<small>− {t(L('收账|Collection|取り立て'))} {x.before.cash-x.after.cash}</small>}</td>{row(x.after)}</tr>)}
  </tbody></table>
}
function Flow({year}:{year:Year}){
 const {t}=useBook(),{log}=play(year),before=log[2].before,b=market(before,before.votes)
 const picked=before.votes||1
 return <>
 <div className="noon-route"><span>{t(strings.store)} <b>{before.store}</b> 　·　 {t(policyName(before.votes))}</span><ArrowDown size={17}/>
  <div className="grain-tray">{Array.from({length:before.store},(_,i)=><i key={i} className={i<b.shipped?'away':i<b.shipped+b.local?'local':''}/>)}</div>
  <div className="grain-key"><span>{t(labels.outside)}<b>{b.shipped} / 14</b></span><span>{t(labels.buyer)}<b>{b.local} / 9</b></span><span>{t(L('店内余粮|Left in store|在庫'))}<b>{b.store}</b></span></div>
 </div>
 <p className="v-talk">{t(!before.votes?L('午前没有议出新办法，掌柜照旧先装了船。|No new agreement. The shop loaded first as usual.|取り決めがなく、店は従来どおり先に船に積んだ。'):before.votes<0?L('周婶领人守在埠头。阿田空着手走回去。|Zhou and the others stand on the wharf. Tian walks home empty-handed.|周さんたちが船着場に立ち、田さんは手ぶらで帰った。'):before.votes===2?L('当着掌柜的面，先把订单和储备留在了岸上。|In front of the shopkeeper, the group sets aside local orders and a reserve.|店主の前で、先に予約分と備蓄を岸に残した。'):L('米行依约优先给外地装船。|The shop gives the other bank first claim as agreed.|店は合意どおり対岸の注文を先に積んだ。'))}</p>
 <p>{t(labels.price)}　<b>{b.price}{t(strings.coin)}</b>　·　{t(L('你装船挣到|Your dock pay|荷積みの収入'))}　<b>{b.wages}{t(strings.coin)}</b></p>
 {(b.short>0||b.away>0)&&<p className="still-owed">{t(L('这条船没送到的份数|Orders left unfilled here|未達の注文'))}　{t(L('本地|Local|村内'))} {b.short}　{t(L('对岸|Across the river|対岸'))} {b.away}</p>}
 <div className="compare-v">
 <b>{t(L('保留你上午的买卖，换一条规矩|Keep your morning trades. Change one rule.|午前の売買はそのままで、決まりを替える'))}</b>
 <table className="rice-log"><thead><tr>{[L('办法|Rule|決まり'),strings.boat,L('本地交付|Local filled|村内引渡'),L('剩余|Left|在庫'),strings.price,L('你的船工钱|Dock pay|荷積み賃')].map((l,i)=><th key={i}>{t(l)}</th>)}</tr></thead>
 <tbody>{rules.map(rule=>{const m=market(before,rule)
   return <tr key={rule} className={rule===picked?'picked':''}><td>{t(policyName(rule))}{rule===picked?' *':''}</td><td>{m.shipped}</td><td>{m.local}</td><td>{m.store}</td><td>{m.price}</td><td>{m.wages}</td></tr>
 })}</tbody></table>
 <small>* {t(L('实际推演。按同一库存试算，不退回开会的时间。|Your simulation. Same stock, no refund of meeting time.|今回の試算。同じ在庫で比較し、会議の時間は戻さない。'))}</small>
 </div></>
}
function GrainEvidence(){
 const {t}=useBook()
 return <div className="rice-evidence">
  <h3>{t(L('再读一封从缺粮地方来的消息|A report from a grain-short district|米の足りない地域からの知らせ'))}</h3>
  <p>{t(L('毛在三月的报告里肯定阻止谷米外运。他解释，许多种田人自己也要买米。|In March Mao welcomed efforts to stop grain being shipped out of the area. Many who grew rice also had to buy it.|三月の報告で毛は穀物の搬出阻止を評価した。米を作る人も買う必要があった。'))}</p>
  <Extract aid="v1-02" at={38}/><Extract aid="v1-02" at={83}/>
  <p>{t(L('1927 年 1 月，湖南省农民协会已主张清查存谷，留足当地口粮，让余粮流通。4 月，衡山反映连年水旱，邻县阻运使购粮困难。这两条材料来自何益忠引述的通告和报告。没有证据把衡山的困难归给你刚才那条船。|In January 1927 the provincial association recommended counting grain and releasing the surplus after reserving local food. In April Hengshan reported floods, drought and trouble buying grain across local blockades. He Yizhong cites the notices. Our boat is fictional.|1927年1月、省農民協会は在庫を調べ、地元の食糧を確保し余りを流通させるよう求めていた。4月、衡山は水害と干ばつに加え、近隣県の搬出阻止で買い付けが困難と報告した。何益忠が引く記録で、この架空の船が原因だったとする根拠はない。'))}</p>
  <SourceLink source="grain"/>
 </div>
}
export function Noon({day,close,again}:{day:Daybook;close:()=>void;again:(index:number)=>void}){
 const {t}=useBook(),voted=day.moves.findIndex(m=>['stay','survey','open'].includes(m.job))
 return <><Flow year={day}/><div className="v-ops">
  <button className="primary" data-dismiss onClick={close}>{t(day.moves.length===3?L('回村过下午|Return for the afternoon|村に戻って午後へ'):L('回去|Return|戻る'))}<ArrowRight size={17}/></button>
  <button className="text-btn" onClick={()=>again(voted>=0?voted:2)}><Undo2 size={15}/>{t(L('退回午前，改掉之后的安排|Rewind and replace later actions|午前に戻り、その後を変更'))}</button></div>
  <details className="v-details"><summary>{t(L('查对湖南的实际争论|Read the real Hunan debate|湖南での実際の議論'))}</summary><GrainEvidence/></details></>
}
function Balance({year}:{year:Year}){
 const {t}=useBook(),{s,log}=play(year),b=log[2].before,m=market(b,b.votes)
 return <div className="balance"><h3>{t(families[year.family].name)}</h3><span>{t(policyName(b.votes))}　·　{t(strings.price)} {m.price}</span>
 <div>{[strings.grain,strings.cash,strings.debt,strings.next].map((v,i)=><span key={i}>{t(v)}<b>{[s.grain+'/'+needs,s.cash,s.debt,s.future][i]}</b></span>)}</div>
 <p>{t(L('秀嫂收到|Xiu received|秀さんへ'))} {s.shared?2:0}/2　·　{t(L('本地交付|Local|村内'))} {m.local}/9　·　{t(L('对岸|Other bank|対岸'))} {m.shipped}/14</p></div>
}
export function Dusk({day,again,switchFamily}:{day:Daybook;again:(index:number)=>void;switchFamily:(family:0|1)=>void}){
 const {t}=useBook(),{s,log}=play(day),b=log[2].before,m=market(b,b.votes)
 const last=day.previous?.filter(x=>x.moves.length===6).at(-1)
 const yours=s.grain<needs?L('钱收走了，家里的米仍不够。|After collection your family is short of rice.|取り立ての後、家の米がまだ足りない。'):s.debt?L('米够了，账房只收到了部分欠款。|Enough rice, but the debt was only partly covered.|米は足りたが、借金が残った。'):s.future?L('今天够了。下季的八文先记在这里。|Enough today. Eight coins are due next season.|今日は足りた。来期に八文が残る。'):L('你家今晚米够了，今天的债也结清了。|Your household has enough rice and cleared today’s debt.|家の米は足り、今日の借金も返した。')
 const theirs=m.short?L('同一时刻，米行没有交齐村里的订单。你上午买的每一份，也出自那堆米。|The shop did not fill all local orders. Your morning purchases came from the same stock.|店は村の予約を全部渡せなかった。朝に買う米も同じ在庫から出る。'):m.away?L('本地的订单交齐了。对岸要的十四份却没有运足。|Local orders were filled. The far bank did not receive all fourteen.|村の予約は渡せた。対岸には十四すべては届かなかった。'):L('两边的订单都交齐了。那些没钱下单的人又怎样？|Both orders were filled. What about people who could not afford an order?|両岸の注文は満たした。予約する金のない人はどうだろう。')
 return <>
  <div className="dusk-words"><h3>{t(yours)}</h3><p>{t(theirs)}</p><p>{t(s.shared?L('秀嫂捧走了两份。你记得这两份从哪儿来吗？|Xiu carried away two. Where did they come from?|秀さんは二つ持ち帰った。その米はどこから来たか。'):L('秀嫂来过了。她没从你家拿到米，后来去哪里借，我们不知道。|Xiu called. She got no rice here. We do not know where she turned next.|秀さんは来たが、ここでは米をもらえなかった。その後どこを頼ったかは分からない。'))}</p></div>
  <div className={'balances'+(last?' vs':'')}><Balance year={day}/>{last&&<Balance year={last}/>}</div>
  <div className="v-ops"><a className="primary" data-dusk href="#thread/pond">{t(labels.next)}<ArrowRight size={15}/></a>
   <button className="text-btn" data-switch onClick={()=>switchFamily(s.role===0?1:0)}>{t(labels.switch)}<ChevronRight size={16}/></button>
   <button className="text-btn" onClick={()=>again(5)}><Undo2 size={14}/>{t(L('撤回最后一次行动|Undo last action|最後の行動を戻す'))}</button>
  </div>
  <p className="soft">{t(labels.model)}</p>
  <details className="v-details"><summary>{t(labels.diary)}</summary><TimelineLog year={day}/></details>
  <details className="v-details"><summary>{t(L('午前不变，改一条规矩|Compare the three rules|三つの決まりを比べる'))}</summary><Flow year={day}/></details>
  <GrainEvidence/>
  <a className="text-btn" href="#thread/pond">{t(labels.next)}<ArrowRight size={15}/></a>
 </>
}
export function Council({s}:{s:State}){
 const {t}=useBook()
 if(s.votes!==0)return <b>{t(policyName(s.votes))}</b>
 return <div className="estimate"><p>{t(L('按现存的米试算。午前还有买卖，数字就会变。|Estimate at today’s stock. Morning trades change these figures.|今の在庫での試算。午前の売買で数字は変わる。'))}</p>
 {rules.map(v=>{
   const b=market(s,v)
   return <span key={v}><b>{t(policyName(v))}</b>　{t(strings.boat)} {b.shipped}　·　{t(strings.price)} {b.price}</span>
 })}</div>
}
