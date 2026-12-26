import './Rosters.css'
import {Check,Plus,Minus,Mail,Eye} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {type Line,countBits} from './format'
export function Fiscal({b}:{b:Part<'fiscal'>}){
 const {t}=useInk(),[range]=useDial(0),[to]=useDial(1)
 const recipients:Line[]=['军队团级|Regimental staff|連隊級幹部','地方地委|Prefectural committee|地方党委員会','村里布告栏|Village noticeboard|村の掲示板']
 return <>
  <div className="study-plate fiscal" data-case={b.kind}>
   <header>{t('九月一日 · 摘抄|Extract · 1 September|九月一日・抜き書き')}<span>1947</span></header>
   <Pick group={0} label="统计期|Period|集計期間" options={['一九四六年|Calendar 1946|一九四六年','作战第一年|First year of fighting|作戦の第一年']}/>
   {[1946,1947].map((y,i)=><div key={y}>
    <b>{y}</b><div className="fiscal-months">{Array.from({length:12},(_,m)=>{
     const h=i*12+m,here=h>=range*6&&h<range*6+12
     return <span key={m} data-here={here} data-later={h>=21}>{m+1}</span>
    })}</div>
   </div>)}
   <div className="dispatch-strip">{range?<><b>{t('文中所报 · 万人|As reported · persons|本文の報告・万人')}</b>
     {t('正规军 78 ＋ 杂部 34 ＝ 112|780,000 regulars + 340,000 others = 1,120,000|正規軍 78 ＋ その他 34 ＝ 112')}</>:t('一至六月不在这笔统计内。照公历年另算，材料不足。|January to June 1946 fall outside the figures. There is no total here for calendar 1946.|一月から六月までは集計外。暦年の数字はこの資料からは出せない。')}</div>
   <b>{t('照第八条传达给|Circulate under point 8|第八項による伝達先')}</b>
   <Pick group={1} options={recipients} label="收件人|Destination|宛先"/>
  </div>
  <Notice>
   <b>{t(to===0?'在军队传达范围内|Within the army list|軍の伝達範囲内':to===1?'在地方传达范围内|Within the civilian list|地方の伝達範囲内':'这份指示没叫张贴|No instruction to post this|掲示の指示はない')}</b>
   {t('文件规定军队团级以上、地方地委和专署以上的干部。总数是文件所报，不可直接写成阵亡人数。|The text names cadres at regimental level and above and at prefectural Party and administrative offices and above. The reported total is not a death toll.|軍では連隊級以上、地方では地区党委員会と専員公署以上の幹部が対象だ。集計を戦死者数とは読めない。')}
  </Notice>
 </>
}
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
   <small>{t('估算中文篇幅。每项略写算五十五字。选作重点，另一期便略写。|Lengths in Chinese characters. Each brief takes 55. A full item here gets a brief in the other issue.|中国語の推定字数。略記は一項五十五字。重点にした項目はもう一期で略記する。')}</small>
   {lines.map(([name,record,n],i)=><button className="slip" key={i} aria-pressed={!!(emphasis&1<<i)} data-toggle={i} onClick={()=>{select(bits^1<<i);post(0)}}>
    <span>{emphasis&1<<i?<Check/>:<Plus/>}{t(name)} · {emphasis&1<<i?n:55}</span>
    {!!(emphasis&1<<i)&&<span>{t(record)}</span>}
   </button>)}
   <div className="fullness" aria-hidden="true"><div style={{width:sz/20+'%'}}/></div>
   <b>{t('估计|Estimate|概算')} {sz} {t('字 · 中线 1,000 · 通常上限 2,000|characters · Midpoint 1,000 · Usual limit 2,000|字・中央線 1,000・通常上限 2,000')}</b>
   <button className="case-primary" data-reveal="2" aria-expanded={!!sent} onClick={()=>post(1-sent)}>{sent?<Minus/>:<Mail/>}{t(sent?'改稿|Revise|手直し':'试发 · 对照另一期|File and compare issues|試しに出して他方を確認')}</button>
  </div>
  {!!sent&&<Notice><b>{t(round?'三月详报过的|Full in March|三月に詳報した項目':'五月留待详报|Full in May|五月の詳報に回す項目')}</b>
   <div>{lines.filter((_,i)=>!(emphasis&1<<i)).map(([name])=>t(name)).join(' · ')||'—'}</div>
   {t(!emphasis?'全是短讯。出了什么争论、打算怎样解决，电报里一件也没说透。|Briefs only. No dispute or remedy is explained.|すべて略記。争点も解決策も伝わりにくい。':sz>1100?'过了千字上下的平常篇幅，尚在一般两千字上限内。可把一件移到另一期详报。|Longer than the usual thousand, within the normal ceiling of two thousand. Try moving a full item to the other issue.|千字前後を超えたが通常の上限二千字以内。詳報を一件移してみよう。':'要把动态、争论和解决办法讲清。此处只试四项，临时报告另发。|Explain developments, disagreements and remedies. This trial covers four subjects. Urgent reports go separately.|動き、争点、解決策を記す。ここでは四件で試した。臨時報告は別に出す。')}</Notice>}
 </>
}
export function Trades({b}:{b:Part<'trades'>}){
 const {t}=useInk(),[kind]=useDial(0),[yrs]=useDial(1),[shop]=useDial(2),[review]=useDial(3)
 const years=yrs+2,enough=years>=(kind?3:5)
 return <>
  <div className="study-plate trade-register" data-case={b.kind}>
   <header>{t('老解放区 · 同户三栏|Older area · One household|旧解放区・一戸三欄')}<span>1948</span></header>
   <small>{t('设这一户在老解放区减租减息时已经改变生计。|This household changed its livelihood during the rent and interest cuts in an older liberated area.|旧解放区で減租減息が行われた時期に生計が変わった家とする。')}</small>
   <Pick group={0} label="旧成分|Previous status|従来の区分" options={['地主改为劳动|Landlord now working|労働を始めた地主','富农降为中贫农|Rich peasant now middle or poor|中農・貧農になった富農']}/>
   <b>{t('生活改变已满|Full years since the change|変化後の満年数')}</b>
   <Pick group={1} options={['二年|2 years|二年','三年|3 years|三年','四年|4 years|四年','五年|5 years|五年']} label="年数|Years|年数"/>
   <Pick group={3} label="表现|Conduct|態度" options={['未核表现|Conduct unknown|態度未確認','表现良好|Good conduct|態度良好']}/>
   <Pick group={2} label="财物|Property|財産" options={['自开店铺|Private shop|自営店','大量多余财产|Large surplus property|多額の余剰財産']}/>
  </div>
  <Notice>
   <b>{t(!enough?'年限未到|Time requirement unmet|年数が足りない':!review?'年限已到，还要查表现|Time met, conduct unchecked|年数を満たし、態度は未確認':'可以照现状改定成分|Reclassification permitted|現状に合わせ変更できる')}</b>
   <div>{t(kind?'富农降为中贫农，满三年。|Three years after a rich peasant became middle or poor.|富農から中農・貧農になって満三年。':'地主转入劳动，满五年。|Five years since a landlord took up labour.|地主が労働を始めて満五年。')}</div>
   <div>{t(!shop?'普通店铺一般应保护。不能只据原来的成分，便说开店是逃避土改。|An ordinary shop is generally to be protected. Previous class alone cannot make opening it an evasion of land reform.|普通の店は原則として保護する。昔の区分だけで商売を土地改革逃れとは決められない。':'若确有大量多余财产，依农民要求拿出多余部分。文件特别排除了少量的情形。|The text calls for large verified surpluses to be given up at peasants’ request. It expressly excludes small ones.|多額の余剰が確かなら農民の要求に応じて余剰分を出す。少額の場合は明確に除いている。')}</div>
  </Notice>
 </>
}
