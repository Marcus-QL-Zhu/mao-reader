import {L} from './edition'
import type {T} from './book'

// An invented hearing. A bit is set for each reach kept on the bill.
// The willow section (bit 2) was mended last night. The other three still leak.
export type Hearing={by:0|1|2;bill:number;sealed:boolean}
export const validHearing=(d:unknown):d is Hearing=>{
 if(!d||typeof d!=='object')return false
 const x=d as Hearing
 return [0,1,2].includes(x.by)&&Number.isInteger(x.bill)&&x.bill>=0&&x.bill<=15&&(x.by!==2||x.bill===15)&&typeof x.sealed==='boolean'
}
export const benches=[
 L('我按旧工簿复核|I check my ledger|自分で元帳を見る'),
 L('两家一起量|Walk it with both sides|両家と現地へ'),
 L('停工，送县署|Suspend and petition|止めて県に訴える')
]
export const costs=[
 L('当场能签。开单的也是你。桌上只有昨早的工簿和东家的口信。|You can sign now. You also wrote the order. All you have is yesterday morning’s ledger and the owner’s word.|すぐ署名できる。作業票を出したのもあなた。手元には昨日朝の元帳と地主の伝言しかない。'),
 L('你误了自家半天农活。两家一起踩过塘埂，柳树下的新泥已经夯实，另三段还在冒水。|You lose half a day in your fields. On site, both parties find the fresh earth under the willow firm. The other three sections leak.|自分の畑仕事が半日遅れる。両家と土手を歩くと、柳の下の新しい土は固まり、他の三か所は水が漏れていた。'),
 L('带上原单和异议去县城。这回假定往返要两天，等回话再动工。|Carry the order and the objection into town. Allow two days for the round trip in this case. Work waits for a reply.|元の作業票と異議を携えて県城に行く。ここでは往復二日と仮定し、返事まで作業を止める。')
]
export const parts=[L('进水口|Inlet|取水口'),L('东埂|East|東堤'),L('柳树下|Willow|柳の下'),L('闸边|Gate|水門')]
export function judgement(x:Hearing){
 const count=[1,2,4,8].filter(n=>(x.bill&n)!==0).length
 const delay=x.by===2
 const surplus=count-3
 const watered=!delay&&count>=3
 const disputed=!!(x.bill&4)
 const outcome=delay?'delay':surplus>0?'over':surplus<0?'short':disputed?'misplaced':'clear'
 return {count,delay,surplus,watered,disputed,outcome} as const
}
const decisions={
 delay:L('明早轮到你家的水，等不到了。县署会不会受理、怎样裁断，都还不知道。这份工单没有生效。|Your turn at the water gate passes. It is still unclear whether the county will hear the case or how it will rule. The order is on hold.|明朝の水の順番には間に合わない。県が受け付けるか、どう裁くかは分からない。作業票は保留になった。'),
 over:L('水到田里了。柳树下那段已经修过，东家却多交了一斗。剩谷在你手里。凭什么条子，他能把谷领回去？|Water reaches the field. The willow section was already sound. The owner paid one measure too much. You hold the excess. What slip lets him get it back?|水は届いた。柳の下は直っていたのに、地主は一斗余計に納めた。手元に残る一斗を、地主は何を証拠に取り戻せるか。'),
 short:L('工人先补还在漏的地方。柳树下已经修过，余下三工的谷仍没凑够。下游等水的人来找你了。|Workers start on the leaks. The willow section was already sound. Grain falls short of the three shifts still needed. The people downstream come looking for you.|漏れている所から直し始めた。柳の下はすでに直っていたが、残る三人分の穀物が足りない。下流の人が訪ねてくる。'),
 misplaced:L('工人照漏水处修了三段，水到了。可你把柳树下已修过的一段算了进去。工数相同，账上却有一段新工没名目。谁替它作证？|The crew patches three leaks and water arrives. Your order charges again for the willow. The total is right, but one new repair is missing from the ledger. Who can attest to it?|三か所の水漏れを直し、水は届いた。ただし帳面には修理済みの柳の下が残り、新たに直した一か所が抜けた。誰が証明するのか。'),
 clear:L('柳树下那一工划掉了。三斗谷换来三工。水到你家的田里，东家也能拿着这张工单核数。|You cross off the willow. Three measures pay for three shifts. Water reaches your field. The owner has a bill he can check.|柳の下一か所を消した。三斗で三人分の仕事を賄い、田に水が届いた。地主も作業票で確認できる。')
}
export const ruling=(x:Hearing,t:T)=>t(decisions[judgement(x).outcome])
export function hearingLine(x:Hearing,t:T){
 const {count,delay}=judgement(x)
 return t(L('修塘复核推演|Pond hearing exercise|ため池の再審例'))+' · '+t(benches[x.by])+(delay?'':' · '+count+' '+t(L('斗|dou|斗')))+'　'+ruling(x,t)
}
