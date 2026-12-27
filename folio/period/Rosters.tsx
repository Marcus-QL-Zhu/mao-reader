import './Rosters.css'
import {Check,Plus,Minus,Mail,Eye} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {type Line,countBits} from './format'
export function Saucepan({b}:{b:Part<'saucepan'>}){
 const {t}=useInk(),[broken]=useDial(0),[back]=useDial(1),[paid]=useDial(2)
 const closed=!!back&&(!broken||!!paid)
 return <>
  <div className="study-plate kitchen" data-case={b.kind}>
   <header>{t('借条 · 铁锅一口|Loan · One iron pot|借用書・鉄鍋一つ')}<span>1947</span></header>
   <svg viewBox="0 0 300 104" aria-hidden="true">
    <ellipse cx="152" cy="91" rx="77" ry="8" fill="#bdae88"/>
    <path fill="#352e25" d="M53 26Q79 94 137 94H167Q229 93 247 26L214 20H76Z"/>
    <ellipse cx="150" cy="26" rx="97" ry="21" fill="#f5e6c6" stroke="#3c3327" strokeWidth="4"/>
    <ellipse cx="150" cy="26" rx="85" ry="15" fill="#615442"/>
    <path d="M55 24Q18 10 26 25L62 36M245 24Q283 10 274 25L238 36" stroke="#352e25" strokeWidth="7" fill="none"/>
    <path d="M70 48Q90 80 118 84L92 67L99 69Z" fill="#daca9d"/>
    {!!broken&&<path d="M196 42L175 53L184 65L160 75L155 94" stroke="#fff4cf" strokeWidth="5" fill="none"/>}
   </svg>
   <Pick group={0} label="锅的情形|Condition|鍋の状態" options={['完好|Sound|無傷','裂了一道|Cracked|ひび割れ']}/>
   <Pick group={1} label="归还|Return|返却" options={['还在营里|Still in camp|宿営地にある','交还物主|Returned|返した']}/>
   <Pick group={2} label="赔偿|Payment|弁償" options={['未付款|No payment|未払い','已付款|Paid|支払い済み']}/>
   <div className="settlement">
    <span>{back?<Check/>:<Minus/>}{t('第三项 · 归还|No. 3 · Return|第三項・返す')}</span>
    <span>{!broken?'—':paid?<Check/>:<Minus/>}{t('第四项 · 赔偿|No. 4 · Damages|第四項・弁償')}</span>
   </div>
  </div>
  <Notice><b>{t(!broken&&paid?'多出一笔钱|An extra payment|余計な支払い':closed?'借条可以销了|The loan can be closed|借用書を消せる':'借条还得留着|Keep the slip open|借用書を残す')}</b>
  {t(!back?'锅还在营里。借东西要还，付款这一笔不能替物主在收物栏里画押。|The pot is still in camp. Payment alone cannot stand in for its owner’s receipt.|鍋はまだ宿営地にある。金を払っても持ち主に返したことにはならない。':broken&&!paid?'物主接到一口裂锅。第三项有了着落，炒菜却还用不得。|The owner received a cracked pot. The return is recorded, but dinner still cannot be cooked in it.|返ってきたのはひびの入った鍋。第三項は済んでも夕飯は作れない。':broken?'物已还，损坏也赔了。这两件事，训令分列两项。|The pot is back and its damage has been paid for. The order gives each a separate line.|返却し、破損の弁償も済ませた。訓令は二つを別項にした。':paid?'完好的锅已经还了。若另有买卖，该另写一笔。|The pot came back intact. Record any purchase separately.|無傷で返した。売買があったなら別に記帳する。':'锅已完好交还，没有损坏可赔。|The pot was returned undamaged. No compensation is due.|無傷のまま返した。弁償は要らない。')}</Notice>
  {closed&&<div className="dated-record" data-old-rules="">
    <b>{t('归还、赔偿 · 两次成文|Return and compensation in two versions|返却と弁償　二つの規定')}</b>
    <div>{t('1928 · 井冈山，六项注意的第五、第六项。|1928 · Jinggangshan. Points five and six of six.|一九二八年　井岡山の六項注意の第五、六項。')}</div>
    <div>{t('1947 · 重行颁布，八项注意的第三、第四项。|1947 · Reissued as points three and four of eight.|一九四七年　再公布した八項注意の第三、四項。')}</div>
    {t('这两条已经用了十九年。训令第一条说，各地各军的规矩略有出入。|Both rules were nineteen years old. The order begins by pointing to differences among units and regions.|すでに十九年前からある規則だった。訓令は部隊や地方ごとに違いがあることから書き起こしている。')}
  </div>}
 </>
}
export function Summary({b}:{b:Part<'summary'>}){
 const {t}=useInk(),[bits,select]=useDial(0),[round]=useDial(1),[sent,post]=useDial(2)
 const lines:[Line,Line,number][]=[
  ['土地复查|Reviewing land allotments|土地の再点検','两户漏分，核地册、请本人到场。|Two households missed out. Check registers with them present.|配分漏れ二戸。本人と土地台帳を照合。',340],
  ['整党|Party consolidation|整党','会上只有干部发言，另听村民的意见。|Only cadres spoke. Seek villagers’ accounts too.|幹部の発言だけ。村民の話も聞く。',320],
  ['工商业|Industry and trade|商工業','两铺歇业，先查货被谁拿去。|Two shops shut. Trace the missing goods.|二店が休業。商品を持ち出した者を調べる。',370],
  ['文化和宣传|Education and the press|文化と宣伝','报上有误，约请当事人核对更正。|A newspaper error. Check with those involved and correct it.|記事に誤り。当事者に確認し訂正。',300]]
 const emphasis=round?bits^15:bits,sz=lines.reduce((s,[,,n],i)=>s+((emphasis&1<<i)?n:55),0)
 return <>
  <div className="study-plate work-summary" data-case={b.kind}>
   <header>{t('书记亲笔 · 综合报告|Secretary’s own report|書記自筆の総合報告')}<span>{countBits(emphasis)} / 4</span></header>
   <Pick group={1} options={['三月上旬|Early March|三月上旬','五月上旬|Early May|五月上旬']} label="写发|Dispatch|発送" onChange={()=>post(0)}/>
   <small>{t('估算中文篇幅。每项略写算五十五字。选作重点，另一期便略写。|Lengths in Chinese characters. Each brief takes 55. A full item here gets a brief in the other issue.|中国語の推定字数。短く触れる項目は一件五十五字。三月に詳しく書く項目は五月には短く、三月に短くした項目は五月に詳しく書く。')}</small>
   {lines.map(([name,record,n],i)=><button className="slip" key={i} aria-pressed={!!(emphasis&1<<i)} data-toggle={i} onClick={()=>{select(bits^1<<i);post(0)}}>
    <span>{emphasis&1<<i?<Check/>:<Plus/>}{t(name)} · {emphasis&1<<i?n:55}</span>
    {!!(emphasis&1<<i)&&<span>{t(record)}</span>}
   </button>)}
   <div className="fullness" aria-hidden="true"><div style={{width:sz/20+'%'}}/></div>
   <b>{t('估计|Estimate|概算')} {sz} {t('字 · 每次千字左右，除特殊情况外至多两千|characters · Aim for 1,000. Exceed 2,000 only in exceptional cases.|字　毎回千字程度。特別な場合を除き二千字まで。')}</b>
   <button className="case-primary" data-reveal="2" aria-expanded={!!sent} onClick={()=>post(1-sent)}>{sent?<Minus/>:<Mail/>}{t(sent?'改稿|Revise|手直し':'试发 · 对照另一期|File and compare issues|もう一方の月に回す項目を見る')}</button>
  </div>
  {!!sent&&<Notice><b>{t(round?'三月详报过的|Full in March|三月に詳報した項目':'五月留待详报|Full in May|五月の詳報に回す項目')}</b>
   <div>{lines.filter((_,i)=>!(emphasis&1<<i)).map(([name])=>t(name)).join(' · ')||'—'}</div>
   {t(!emphasis?'四项都略写了。两户为什么没分到田，会上只有干部讲话，旁人又有什么意见，读了这份报告都无从知道。|All four are briefs. You cannot tell why two households got no land or what the villagers thought at a meeting where only officials spoke.|四件とも略記した。二戸が土地の配分から漏れた理由も、幹部しか発言しなかった会で村人が何を考えたかも、これではわからない。':sz>1100?'过了千字上下的平常篇幅，尚在一般两千字上限内。可把一件移到另一期详报。|Longer than the usual thousand, within the normal ceiling of two thousand. Try moving a full item to the other issue.|千字前後を超えたが通常の上限二千字以内。詳報を一件移してみよう。':'要把动态、争论和解决办法讲清。此处只试四项，临时报告另发。|Explain developments, disagreements and remedies. This trial covers four subjects. Urgent reports go separately.|動き、争点、解決策を記す。ここでは四件で試した。臨時報告は別に出す。')}</Notice>}
 </>
}
export function Trades({b}:{b:Part<'trades'>}){
 const {t}=useInk(),[kind]=useDial(0),[yrs]=useDial(1),[shop]=useDial(2),[review]=useDial(3)
 const years=yrs+2,target=kind?3:5
 const waits:Line[]=[
  '还差一年，不能改。|One year short. The entry must stand.|あと一年足りない。まだ変更できない。',
  '还差两年，不能改。|Two years short. The entry must stand.|あと二年足りない。まだ変更できない。',
  '还差三年，不能改。|Three years short. The entry must stand.|あと三年足りない。まだ変更できない。'
 ]
 return <>
  <div className="study-plate trade-register" data-case={b.kind}>
   <header>{t('老解放区 · 一户两本账|One family, two ledgers|旧解放区　ある家の二冊の帳簿')}<span>1948</span></header>
   <b>{t('户册 · 生计的变动|Household register · Livelihood|戸別台帳　生計の変化')}</b>
   <Pick group={0} label="旧成分|Earlier status|以前の区分" options={['地主转入劳动|Landlord now working|地主が自ら働く','富农降为中贫农|Rich peasant now middle or poor|富農から中農・貧農へ']}/>
   <b>{t('改变生计已满|Full years since the change|変化してからの満年数')}</b>
   <Pick group={1} options={['二年|2 years|二年','三年|3 years|三年','四年|4 years|四年','五年|5 years|五年']} label="年数|Years|年数"/>
   <Pick group={3} label="表现|Conduct|行い" options={['未核表现|Conduct unknown|行いは未確認','表现良好|Good conduct|行いは良好']}/>
   <div className="dispatch-strip trade-status" role="status">
    <b>{t(kind?'满三年才可改定。|At least three years must pass.|満三年が条件。':'满五年才可改定。|At least five years must pass.|満五年が条件。')}</b>{' '}
    {t(years<target?waits[target-years-1]:!review?'年限已到，表现还没查过，改定的事仍须等一等。|The time has passed. The family’s conduct still has to be checked.|年数は足りている。行いを確かめるまでは変更を見合わせる。':'表现也好，可以照现在的生计改定成分。|With good conduct confirmed, the entry can be changed to reflect the family’s present livelihood.|行いも良好なら、現在の生計に合わせて区分を変更できる。')}
   </div>
   <b>{t('铺账 · 另查财产|Shop ledger · Property|店の帳簿　財産は別に調べる')}</b>
   <Pick group={2} label="财物|Property|財産" options={['店里的货|Stock for sale|店の商品','另有大笔余财|A large surplus apart from the shop|別に多額の余剰']}/>
  </div>
  <Notice>
   <b>{t('这家铺子照常开门|The shop stays open|この店は営業を続ける')}</b>
   <div className="trade-property">{t(!shop?'柜上的货是做生意用的。不能翻一翻旧户册，便把店里的货搬出去分了。|The goods on the counter are there to be sold. An old entry in the register is no warrant to carry them out and divide them up.|帳簿にあるのは商売に必要な品だ。昔の戸別台帳を見ただけで店の商品を持ち出して分けてはならない。':'店铺仍受保护。另查实有大量多余财产，农民要求拿出来，就交出多余的部分。少量的，文件明说不在此例。|The shop is still protected. If the family holds a large surplus separately and the peasants demand it, that surplus is to be handed over. The draft expressly excludes small amounts.|店は引き続き保護する。別に多額の余剰財産があると確認できれば、農民の要求に応じて余剰分を出す。少額ならこの限りでないと草案は明記している。')}</div>
   <div>{t('第七条讲户里的成分。第三条另讲工商业，准许没收的只限于官僚资本和真正恶霸反革命分子的工商业。即使接收过来，有益于国民经济的也得继续营业。|Point 7 deals with the household’s class status. Point 3 permits confiscation only of bureaucrat capital and businesses of people actually found to be counter-revolutionary local despots. Even after a takeover, a business useful to the national economy must keep operating.|第七項は一家の階級区分を扱う。第三項が没収を認めるのは官僚資本と、現に横暴を働いてきた反革命分子の商工業に限られる。接収した場合も、国民経済に役立つ事業は続けるよう求めた。')}</div>
  </Notice>
 </>
}
