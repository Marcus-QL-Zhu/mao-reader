import {L} from './edition'
import type {T,Text} from './book'

export const purse=['keep','deposit','share','appeal'] as const
export type Use=typeof purse[number]
export type Deal={use:Use;asked:boolean;enforced:boolean;self:boolean;door:number}
export type Verdict='higher'|'backed'|'old'|'seng'|'chen'|'farm'
export function validDeal(v:unknown):v is Deal{
 const x=v as Deal
 return !!x&&typeof x==='object'&&purse.includes(x.use)&&['asked','enforced','self'].every(k=>typeof x[k as keyof Deal]==='boolean')&&Number.isInteger(x.door)&&x.door>=0&&x.door<5
}
export const same=(a:Deal,b:Deal)=>a.use===b.use&&a.asked===b.asked&&a.enforced===b.enforced&&a.self===b.self&&a.door===b.door
// A single stipulated example, not calibrated data or a probability estimate.
export function bargain(d:Deal){
 const pay=d.use==='deposit',seng=d.use==='share',ordered=d.use==='appeal'&&d.enforced
 const result:Verdict=pay?'higher':ordered?'backed':!seng?'seng':!d.asked?'chen':d.self?'farm':'old'
 const pledged=pay?1:0,spent=seng||d.use==='appeal'?1:0,cash=1-spent-pledged
 const rent=result==='higher'?5:result==='old'||result==='backed'?4:null
 return {result,seng,chen:d.asked,pledged,spent,cash,rent,left:rent==null?null:10-rent}
}
export const moves:Record<Use,Text>={
 keep:L('留在家里|Keep it|家に残す'),
 deposit:L('交给东家作押|Pay the deposit|追加の保証に'),
 share:L('送给阿生救急|Feed Ah Sheng|阿生を助ける'),
 appeal:L('花在县城往返|Go to the county|県に出向く')
}
export const titles:Record<Verdict,Text>={
 higher:L('田留下了，租加了|Land kept at higher rent|作れるが、小作料は上がる'),
 backed:L('县里保住了一季|One season secured by the county|県の仲裁で一年だけ継続'),
 old:L('东家照旧续租|The owner renews on old terms|元の条件で契約を更新'),
 seng:L('东家把田转给了阿生|The lease goes to Ah Sheng|阿生に貸し替え'),
 chen:L('东家把田转给了陈婶|Mrs Chen takes the lease|陳さんに貸し替え'),
 farm:L('收回去自己种|The owner takes the land back|地主が引き取って自作')
}
export function findings(d:Deal):Text{
 const {result}=bargain(d)
 switch(result){
  case 'higher':return L('“明春你照旧来。”东家收下加押的一袋。明年若还收十袋，交五袋租，剩下的刚够吃。押着的那一袋，还算你的，急用时却拿不出来。|“Come back in spring.” One sack is tied up as security. With another harvest of ten and rent of five, you have just enough to eat. The deposit is still yours, but you cannot spend it.|「春にはまたおいで」。一袋を保証として預けた。来年も十袋なら、五袋を納めて食べる分でちょうど。預けた一袋は自分のものだが、急には使えない。')
  case 'backed':return L('县里有人肯把旧约再保一季，东家照办。你花掉了跑这一趟的盘缠，阿生仍没有田。等到来年，下一张状纸还有人管吗？|The county sees to it that the old lease runs for one more season. Your travel money is gone. Ah Sheng still has no field. Will the next petition carry the same weight?|県が旧契約を一年延ばし、地主も従った。旅費は消え、阿生にはまだ田がない。来年も訴えを聞いてくれるだろうか。')
  case 'old':return L('阿生有了眼前这口饭，陈婶也守了约。东家找不到肯接新租的人，自己又种不了，旧帖才又作了数。旧租一袋没少，田契仍在他手里。|Ah Sheng can eat tonight and Mrs Chen keeps her word. With no one willing to take the increase and no way to farm it himself, the owner renews. The old rent stands. He still holds the title.|阿生は食べられ、陳さんも約束を守った。高い小作料で引き受ける人がいない。自作できない地主は旧契約を延ばした。元の小作料も所有権も変わらない。')
  case 'seng':return d.use==='appeal'?L('你手里有一张收条。差役没有来，租帖先换了名字。阿生急着找活，答应了新价。来年你家得另找活计。|You have a receipt. No officer comes. Ah Sheng needs work and agrees to the higher rent. Next season you must find another livelihood.|受取証は手元にある。役人は来ない。仕事に困る阿生が高い小作料を承諾した。来年は別の仕事を探す。'):L('你不接新约。阿生家里断了粮，他愿意试试。东家把你的名字划去。你还留着一袋谷，来年却得另找活计。|You refuse the increase. Ah Sheng’s family has run out of food. He will take the risk. You keep your sack but must find work elsewhere next season.|値上げを断った。食べ物の尽きた阿生の家は引き受けた。一袋は残ったが、来年は仕事を探さねばならない。')
  case 'chen':return L('阿生收了谷，守诺不接。陈婶却没收到你的口信。她想给大儿子找块田，就这样接了新价。|Ah Sheng accepts your grain and keeps his word. Mrs Chen never received a message. She takes the lease for her eldest son.|阿生は約束どおり断った。陳さんには話が届いていない。長男のために新しい条件で田を借りた。')
  case 'farm':return L('没有人肯接新租。东家把自家人叫回来下田。加租是拦住了，你家的田也没了。谁来判断这算不算借自种赶人？|No one takes the higher rent. The owner calls his family home to work the field. You have blocked the increase and lost the land. Who decides whether self-cultivation is a pretext?|値上げには誰も応じなかった。地主は家族を呼び戻して自作した。値上げは止まったのに田を失った。自作を口実にした追い出しか、誰が判断するのか。')
 }
}
export function summarize(d:Deal,t:T){
 const q=bargain(d)
 const out=[t(moves[d.use]),t(d.asked?L('陈婶答应不接|Chen pledged|陳さんと約束'):L('没找陈婶|Chen not asked|陳さんと約束なし'))]
 if(d.use==='appeal')out.push(t(d.enforced?L('有人执行|Order enforced|執行あり'):L('只有回执|Receipt only|受取証だけ')))
 if(q.seng&&q.chen)out.push(t(d.self?L('东家可自耕|Owner can farm|自作可能'):L('东家无法自耕|Owner cannot farm|自作不可')))
 return out.join(' · ')+' → '+t(titles[q.result])+(q.left==null?'':' · '+t(L('明年租后|Next year after rent|翌年の支払い後'))+' '+q.left+'/10')
}
