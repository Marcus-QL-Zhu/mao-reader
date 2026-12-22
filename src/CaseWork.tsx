import {useState} from 'react'
import {ArrowRight,DoorClosed,Landmark,MoveRight,RotateCcw,Ship,Store,Wheat} from 'lucide-react'
import {useBook,SourceLink} from './common'
import {L} from './edition'
import {type Pathway,type T} from './book'
import {Chart} from './Chart'
import {byDate} from './epochs'
import {sound} from './sound'

const holders=[L('买种人|Farmer|種の買い手'),L('种子铺|Seed shop|種屋'),L('船户|Boatman|船頭'),L('银行|Bank|銀行')]
const traded=[
 L('掌柜不收。种子还在铺里，布币仍在你手中。|The shopkeeper refuses. The seed stays on the shelf. You still hold the note.|店は受け取らなかった。種は店に残り、布幣はあなたの手にある。'),
 L('掌柜收下布币，你拿到了种子。现在，轮到他担心怎么兑现了。|The shopkeeper takes the note. You have the seed. Now he must worry about redemption.|店主は布幣を受け取り、あなたは種を手にした。交換を心配するのは今度は店主だ。'),
 L('掌柜拿它结了船钱。你有种子，他清了运费，船户收下一张还没兑的布币。|The shopkeeper pays the boatman. You have seed. The freight is paid. The boatman has a note yet to be redeemed.|店主は船賃を支払った。あなたは種を手にし、船頭が未交換の布幣を受け取った。'),
 L('假定掌柜当时就拿去兑现，柜台照付。你有种子，他也拿到了现钱。|Suppose the shopkeeper cashes the note at once and the bank pays. You have seed and he has cash.|店主がすぐに銀行へ行き、換金できたと仮定する。あなたは種を、店主は現金を手にした。')
]
const missing=L('停业以后，这张布币究竟还能到哪里兑，现有资料没有交代。|Our sources do not tell us whether this particular note could be redeemed elsewhere after closure.|閉鎖後にこの布幣をほかで換金できたかは、ここで用いた資料からは分からない。')
const after=L('春天已经兑过的这张不受影响。现在又有一户来借种钱，还能进这扇门吗？|The note cashed in spring is settled. Another household arrives for a seed loan. Can they use this door?|春に換金した分には影響しない。今、種を買う金を借りに来た家はこの戸を開けられるだろうか。')
export function clothLog(p:Pathway,t:T){
 const v=p.noteHolder
 if(v===undefined)return []
 const logs=[t(L('布币推演 · 春|Cloth note · spring trial|布幣の試算・春'))+'　'+t(traded[v])]
 if(p.bankVisit)logs.push(t(L('六月 · 银行停业|June · bank closed|六月・銀行閉鎖'))+'　'+t(v===3?after:missing))
 return logs
}
export function Currency({june=false}:{june?:boolean}){
 const {t,user,set}=useBook()
 const p=user.trail,n=p.noteHolder
 const hidden=n===undefined
 const at=n??0
 const update=(v:Partial<Pathway>)=>set({trail:{...p,...v,when:Date.now()}})
 const act=(k?:number)=>{sound.cue(k===3?'stamp':'paper');update({noteHolder:k,bankVisit:false})}
 const ask=()=>{sound.cue('door');update({bankVisit:true})}
 if(june&&hidden)return <a href="#thread/loan" className="currency-link"><Wheat size={16}/>{t(L('回到春天，看谁收了布币|Go back to spring and follow a cloth note|春に戻り、布幣の行方をたどる'))}<ArrowRight size={15}/></a>
 const visited=!!p.bankVisit&&june
 const order=at===3?[0,1,3]:[0,1,2]
 return <section className={'note-path'+(june?' locked':'')} data-holder={n??'none'}>
  <div className="note-path-head"><span>{t(L('一张布币 · 情境推演|One cloth note · simulation|一枚の布幣・試算'))}</span><span>{t(june?L('1927 年六月|June 1927|1927年6月'):L('1927 年春|Spring 1927|1927年春'))}</span></div>
  <h3>{t(june?L('你还记得它在谁手里吗？|Do you remember who has it?|誰の手に渡っただろう？'):L('种子铺肯收这块布吗？|Will the shop accept cloth?|種屋は布を受け取るか？'))}</h3>
  {!june&&<p>{t(L('假设你带着一张壹元布币去买种。站到柜台另一边，替掌柜拿个主意。金额与交易都是举例。|Imagine taking a one-yuan cloth note to buy seed. Step behind the counter. What would you do as the shopkeeper? The price and transaction are invented.|一元の布幣で種を買いに来たとする。今度は店主の立場で考えよう。価格も取引も仮定。'))}</p>}
  <div className="note-journey">
   {order.map((k,i)=>{
    const Glyph=[Wheat,Store,Ship,Landmark][k]
    return <div key={k} className={at===k?'holding':!hidden&&at>=k?'passed':''}>
      <Glyph size={23} strokeWidth={1.6}/><b>{t(holders[k])}</b>
      {i!==2&&<MoveRight className="travel-edge" size={27} strokeWidth={1.2}/>}
     </div>
   })}
   <div className="mini-cloth" aria-hidden style={{left:((order.indexOf(at)+.5)*100/3)+'%'}}>壹 圓</div>
  </div>
  {!hidden&&<p className="trace-reply" aria-live="polite">{t(traded[at])}</p>}
  {!june&&<div className="circulate">
   {hidden?<><button data-transfer="1" onClick={()=>act(1)}>{t(L('收下，交种子|Accept and give seed|受け取り種を渡す'))}</button>
    <button data-transfer="0" onClick={()=>act(0)}>{t(L('只收现钱|Cash only|現金のみ'))}</button></>:<>
    {at===1&&<><button data-transfer="2" onClick={()=>act(2)}>{t(L('用它付船钱|Pay for transport|船賃に使う'))}</button>
      <button data-transfer="3" onClick={()=>act(3)}>{t(L('当日兑成现钱|Cash it today|当日換金する'))}</button></>}
    <button data-transfer="reset" onClick={()=>act()}><RotateCcw size={14}/>{t(L('换个做法|Try again|やり直す'))}</button>
   </>}
  </div>}
  {june&&!visited&&<button data-bank-door className="secondary" onClick={ask}><DoorClosed size={16}/>{t(at===3?L('陪另一户去敲门|Go with the next family|次の家と戸をたたく'):L('陪持币的人去敲门|Knock with the note holder|持ち主と戸をたたく'))}</button>}
  {visited&&<div className="locked-response" aria-live="polite"><b>{t(L('六月，柜台已停业。|The counter is closed in June.|六月、銀行は閉鎖。'))}</b><p>{t(at===3?after:missing)}</p><SourceLink source="bankClosed"/></div>}
  {!june&&<small>{t(L('下一站仍能找到这张布币。|Follow the same note into June.|次の場面でこの布幣を追う。'))}</small>}
  {june&&<a href="#thread/loan" className="currency-link">{t(L('回到春天，改变一次交接|Change a handoff in spring|春に戻って手渡しを変える'))} →</a>}
 </section>
}

const dispatches=['nanking','raid','close']
export function EventMap({active,pick,open}:{active:number;pick:(v:number)=>void;open:(point:string)=>void}){
 const {t}=useBook()
 const e=byDate('may27'),pt=dispatches[active]||'wuhan'
 return <div className="event-location">
   <Chart era={e} chosen={pt} mini onChange={x=>{
    const n=dispatches.indexOf(x.id)
    if(n<0)open(x.id)
    else pick(n)
   }}/>
   <button onClick={()=>open(pt)}>{t(L('点地名追查 · 五六月的局势示意|Choose a place · May–June power centres|地名からたどる・5、6月の勢力略図'))}<ArrowRight size={14}/></button>
 </div>
}

const parcels=[
 L('公田|Public land|公有地'),L('地主的田|Landlord’s field|地主の田'),L('自家耕种的小田|Our smallholding|自作の小さな田')
]
const owners=[
 L('这块地算公共土地，两份法令都把它列入没收范围。依赖它的收入办事的人，接下来靠什么？|Public land is included in both laws. What happens to work paid for by its income?|公有地はどちらの規定にも含まれる。その収入に頼ってきた仕事はどうなるか。'),
 L('田归地主，耕田的是佃户。两种写法都把这块地列入了没收范围。这句话能保证它一定分给正在耕种的那一家吗？|A tenant works the landlord’s land. Both laws include it. Does that alone promise the field to this tenant?|地主の田を小作人が耕す。いずれも対象だが、この小作人に必ず分配されると言えるか。'),
 L('假定你家靠这一小块自有田生活，没被认作地主。两种写法对你家有什么差别？|Your family lives on a small field it owns and is not classified as a landlord. What changes for you?|地主とは見なされず、小さな自分の田で暮らす家だとしよう。両者で何が変わるか。')
]
const laws=[L('井冈山|Jinggangshan|井岡山'),L('兴国|Xingguo|興国')]
const scope=[L('一切土地|All land|全ての土地'),L('公共土地与地主阶级土地|Public land and land of the landlord class|公共の土地と地主階級の土地')]
const units=[
 ['M1 7 109 14 95 65 49 86 6 75Z','M6 81 49 93 97 71 112 142 9 156Z'],
 ['M114 14 212 3 227 58 143 76 102 64Z','M102 69 141 80 229 64 245 129 118 141Z'],
 ['M219 3 350 10 356 79 239 57Z','M240 63 356 86 349 152 253 130Z']
]
export function LawBook(){
 const {t}=useBook()
 const [law,turn]=useState(0),[field,choose]=useState(2)
 const included=(i:number)=>law===0||i!==2
 return <section className="land-case">
  <div className="note-path-head"><span>{t(L('同三块田，试套两份法令|Two laws, the same three fields|同じ三つの田に二つの法令を当てる'))}</span><span>{t(L('假设|Example|仮定'))}</span></div>
  <div className="law-tabs">{laws.map((x,k)=><button key={k} data-statute={k} aria-pressed={law===k} onClick={()=>{turn(k);sound.cue('stamp')}}>{k?'1929.04':'1928.12'} · {t(x)}</button>)}</div>
  <div className="law-statement"><span>{t(L('没收范围|Subject to confiscation|没収の範囲'))}</span>　<b>{t(scope[law])}</b></div>
  <svg viewBox="0 0 360 162" className="land-outline" role="img" aria-label={t(L('三块田示意。红线是法令列入的田。|Three fields. Red outlines indicate land covered by the law.|田の略図。赤枠は法令の対象。'))}>
    <defs>
     <pattern id="raised-rice" patternUnits="userSpaceOnUse" width="12" height="10"><path d="M2 1l4 5 4-6m-4 6v3" stroke="#76734c" fill="none" strokeWidth=".9" opacity=".56"/></pattern>
     <pattern id="taken-rice" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(25)"><path d="M0 0v8" stroke="#a2452b" strokeWidth="1.8" opacity=".56"/></pattern>
    </defs>
    {units.map((parts,i)=><g key={i} className={'field-group'+(included(i)?' seized':'')+(i===field?' now':'')} onClick={()=>{choose(i);sound.cue('step')}}>
     {parts.map(d=><g key={d}><path d={d} className="earth"/><path d={d} fill={'url(#'+(included(i)?'taken':'raised')+'-rice)'}/></g>)}
     <circle cx={51+i*122} cy={i===0?78:66} r="15"/><text x={51+i*122} y={i===0?83:71} textAnchor="middle" fontSize={15}>{i+1}</text>
    </g>)}
  </svg>
  <div className="field-tags">{parcels.map((x,i)=><button key={i} data-field={i} aria-pressed={field===i} onClick={()=>{choose(i);sound.cue('paper')}}><b>{i+1}　{t(x)}</b><span>{t(included(i)?L('列入|Included|対象'):L('不列入|Excluded|対象外'))}</span></button>)}</div>
  <div className="trace-reply" aria-live="polite"><p>{t(owners[field])}</p></div>
  <small>{t(L('按两份法令中的没收条款比较。图示不代表两地的地籍、面积或实际分配结果。|This compares the scope of the laws. The sketch shows no real holdings, acreage or actual redistribution.|没収条項の比較。実際の土地台帳、面積、分配結果ではない。'))}</small>
  <SourceLink source="firstLaw"/>
 </section>
}
