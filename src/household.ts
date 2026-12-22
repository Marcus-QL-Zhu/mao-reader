import type {Session} from './book'
import {L} from './edition'

// The scene, notebook and exported text must all use the same teaching assumptions.
export function household(c:Session['choices']){
 const r=c.rent??35,b=c.debt??15,p=c.price??2
 const left=100-r-b,diff=left-60
 const receipt=diff<0?L('买粮花费|Cost to buy|購入費'):L('卖粮收入|Sale income|売上')
 return {r,b,p,left,diff,receipt,amount:Math.abs(diff*p)}
}
