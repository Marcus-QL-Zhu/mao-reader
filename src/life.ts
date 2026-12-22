// An explicitly invented household exercise. No historical measures, wages or returns.
import {L} from './edition'
import type {Text,T} from './book'
export type Stop='yard'|'stall'|'bank'|'pier'|'hall'|'union'|'field'|'school'
export type Job='buy'|'sell'|'earn'|'ship'|'survey'|'stay'|'open'|'wait'|'loan'|'pay'|'bill'|'supper'|'teach'|'carry'|'share'
export type Move={job:Job,n:number}
export type Year={family:0|1; moves:Move[]}
export type Daybook=Year&{at?:Stop;previous?:Year[];found?:string[]}
export type State={cash:number;grain:number;debt:number;future:number;store:number;price:number;shipped:number;votes:number;contract:boolean;fund:number;checked:boolean;shared:boolean;clock:number;role:0|1}
export const families=[
 {name:L('租田的一家|A tenant family|小作農家'),intro:L('缴租后存粮少。你手里还有点钱，欠款今天到期。|After rent, there is little rice left. You have some cash, but a debt falls due today.|小作料を払うと米があまり残らない。手元に少しの金。借金の期限は今日。'),grain:25,cash:6},
 {name:L('有余粮的一家|A family with rice to sell|米の余る農家'),intro:L('你家有余粮，手里却只剩一文。你盼着能把米卖个好价。|The bin is full, but you have one coin left. You need a good price for your rice.|米は余っているのに手元は一文だけ。なるべく高く売りたい。'),grain:43,cash:1}
] as const
export const needs=30
export const clockNames=['06:00','08:00','10:00','12:00','14:00','16:00','18:00']
export const hourNames=[L('天刚亮|First light|夜明け'),L('早市|Early market|朝市'),L('会前|Before the vote|寄合の前'),L('午钟|Noon bell|正午の鐘'),L('午后|Afternoon|昼下がり'),L('日头偏西|Late afternoon|夕暮れ前'),L('掌灯|Lamplight|灯りをともす頃')]
export const stopName:Record<Stop,Text>={
 yard:L('自家粮仓|Home|自宅の米蔵'),stall:L('米行|Rice shop|米屋'),bank:L('账房|Creditor|帳場'),pier:L('河埠|Wharf|船着場'),
 hall:L('祠堂|Ancestral hall|祠堂'),union:L('农会|Association|農民協会'),field:L('田埂|Paddies|あぜ道'),school:L('夜学|Night school|夜学')
}
export const stops=Object.keys(stopName) as Stop[]
export const strings={
 grain:L('粮|Rice|米'),cash:L('钱|Cash|銭'),debt:L('今日欠款|Due today|今日の返済'),store:L('米行存粮|Shop stock|店の在庫'),next:L('下季债|Next debt|来期の借金'),
 price:L('市价|Price|米価'),need:L('口粮所需|Rice needed|必要な米'),future:L('下季要还|Due next season|来期の返済'),boat:L('外运|Shipped|搬出'),
 unit:L('份| units|単位'),coin:L('文| coins|文'),
 unknown:L('午前未定|Pending until noon|正午に決定')
}
export const names:Record<Job,Text>={
 buy:L('向米行买粮|Buy rice|米を買う'),sell:L('卖给米行|Sell locally|店に売る'),
 earn:L('给邻田做工|Take farm work|畑仕事をする'),ship:L('接下装船的活|Book dock work|荷積みを請ける'),
 survey:L('先清点，留足再运|Count first, ship the surplus|在庫を調べ、余りだけ出す'),
 stay:L('提议拦下运粮船|Vote to stop the shipment|米の搬出に反対する'),open:L('主张放船出村|Vote to let the boat sail|搬出を認める'),
 wait:L('回家等一等|Wait at home|家で待つ'),loan:L('借六文，来季还八文|Borrow 6, owe 8 next season|六文借り、来期に八文返す'),
 pay:L('提前还清|Pay the debt now|繰り上げて返す'),bill:L('查借据上的重账|Check for a duplicate charge|借用証を照合する'),
 supper:L('动用祠款办粥棚|Use clan funds for a kitchen|祠堂の金で炊き出しをする'),
 teach:L('请先生，今夜教人识账|Fund lessons in reading accounts|帳簿を読む夜学に出す'),
 carry:L('挑担挣工钱|Carry loads|荷を担ぐ'),share:L('匀两份给邻家|Give a neighbour 2 units|隣家に米を二つ分ける')
}
export type Posting={place:Stop;job:Job;limit:number;hint:Text}
const can=(place:Stop,job:Job,hint:string,limit=1):Posting=>({place,job,hint:L(hint),limit})
export function possible(s:State):Posting[]{
 const crew=s.clock<3
 if(s.clock===6)return []
 const jobs=[
 can('stall','buy','每份照当时市价付款，店里存粮也会减少。|Pay the current price. Each unit comes out of the shop’s stock.|その時の値で買う。店の在庫も同じだけ減る。',Math.min(Math.floor(s.cash/s.price),s.store,12)),
 can('stall','sell','当天现结。卖得多，午后村里也就多留了一些米。|Cash now. A large sale can leave more rice in town after noon.|現金で受け取る。多く売れば午後も村に米が残る。',Math.min(s.grain,12,38-s.store)),
 can('yard','wait','时间过去两小时。到傍晚，账房会来收钱。|Let two hours pass. The creditor comes at dusk.|二時間待つ。夕方に取り立てが来る。'),
 can('field','earn','挣两文，不受船期影响。|Earn 2 coins, boat or no boat.|船に関係なく二文稼ぐ。'),
 can('pier','carry','帮人挑担，工钱一文。|Earn 1 coin carrying a load.|荷を運び一文稼ぐ。'),
 can('yard','share','邻家还差两份粮。送出去，家里就少两份。|A neighbour is 2 short. What you give comes from your bin.|隣は米が二つ足りない。分けた分だけ家の米は減る。',!crew&&s.grain>=2&&!s.shared?1:0)]
 if(crew&&!s.votes)jobs.push(
 can('union','stay','另两户一拦一放。你若赞成拦船，米留在村里，装船的工钱也没了。|Two households split. Stop the cargo and the rice stays, but the dock job vanishes.|二軒の意見は分かれた。搬出を止めれば米は残るが荷積みの賃金はなくなる。'),
 can('union','survey','提议另议办法。先留足九份本地订单和八份储备，再发船。|Propose another rule. Reserve 9 for local orders and 8 more in stock, then ship the rest.|別案を出す。村の注文九つと備蓄八つを確保してから出す。'),
 can('union','open','村外出价高。船一开，米行最多要运走十四份。|Outside buyers pay more. The shop will send up to 14 units.|村外の買い値が高く、店は最大十四を船で出す。'))
 if(crew&&!s.contract)jobs.push(can('pier','ship','午钟时船若运粮，你得五文。拦下船，白等一场。|Earn 5 at noon if the boat takes rice. No cargo, no pay.|正午に米が出れば五文。船が止まれば賃金なし。'))
 if(!s.future)jobs.push(can('bank','loan','只此一次。今天多六文，下一季要还八文。|Once only. Six now, eight owed next season.|一度きり。今六文を受け取り、来期八文返す。'))
 if(s.debt>0&&s.cash>=s.debt)jobs.push(can('bank','pay','不等傍晚就清账。交过的钱，不能再用。|Settle now. You can no longer spend that money.|夕方を待たずに返す。払った分はもう使えない。'))
 if(!s.fund&&s.clock<5)jobs.push(
 can('hall','supper','同一笔祠款只能用一次。你家可分得三份口粮，夜学就要推迟。|The same funds cannot do both jobs. Your share is 3 units. Lessons must wait.|同じ金は二度使えない。三つ分の食糧を受け取り、夜学は延期。'),
 can('hall','teach','下午去夜学核对借据，查出重账可少还两文。|Check the debt at school this afternoon. A duplicate could save you 2 coins.|午後に夜学で借用証を調べ、重複分二文を引ける。'))
 if(s.fund===2&&!crew&&!s.checked&&s.debt>0)jobs.push(can('school','bill','把借据和账本并在一起看，要花两小时。|Spend two hours comparing the two records.|借用証と帳面を二時間かけて照らす。'))
 return jobs.filter(j=>j.limit>0)
}
export function initial(role:0|1):State{
 const {cash,grain}=families[role]
 return {role,cash,grain,debt:8,future:0,store:26,price:1,shipped:0,votes:0,contract:false,fund:0,shared:false,checked:false,clock:0}
}
export const rules=[-1,2,1] as const
export const ruleTitle=(rule:number)=>names[rule<0?'stay':rule===2?'survey':'open']
export function market(s:State,rule:number){
 const shipped=rule===-1?0:Math.min(14,rule===2?Math.max(0,s.store-17):s.store)
 const local=Math.min(9,s.store-shipped)
 const store=s.store-shipped-local
 const price=store<8?2:1,wages=s.contract&&shipped?5:0
 return {shipped,local,store,price,wages,short:9-local,away:14-shipped}
}
export function act(s:State,m:Move){
 const v={...s},n=m.n,job=possible(s).find(j=>j.job===m.job)
 if(!job||!Number.isInteger(n)||n<1||n>job.limit)throw Error('Action not available')
 switch(m.job){
  case 'buy':v.grain+=n;v.store-=n;v.cash-=n*s.price;break
  case 'sell':v.grain-=n;v.store+=n;v.cash+=n*s.price;break
  case 'earn':v.cash+=2;break
  case 'carry':v.cash++;break
  case 'ship':v.contract=true;break
  case 'open':v.votes=1;break
  case 'survey':v.votes=2;break
  case 'stay':v.votes=-1;break
  case 'loan':v.cash+=6;v.future=8;break
  case 'supper':v.fund=1;v.grain+=3;break
  case 'teach':v.fund=2;break
  case 'bill':v.checked=true;v.debt-=2;break
  case 'pay':v.cash-=v.debt;v.debt=0;break
  case 'share':v.grain-=2;v.shared=true;break
 }
 const before={...v}
 v.clock++
 if(v.clock===3){
  const {shipped,store,price,wages}=market(v,v.votes)
  Object.assign(v,{shipped,store,price,cash:v.cash+wages})
 }
 if(v.clock===6){
   const paid=Math.min(v.cash,v.debt);v.cash-=paid;v.debt-=paid
 }
 return {before,after:v,move:m,place:job.place,start:s}
}
export const play=(year:Year)=>{
 let s=initial(year.family)
 const log=year.moves.map(m=>{const tr=act(s,m);s=tr.after;return tr})
 return {s,log}
}
export function validDay(y:unknown):y is Daybook{
 const d=y as Daybook
 const valid=(z:Year)=>[0,1].includes(z?.family)&&Array.isArray(z?.moves)&&z.moves.length<=6&&play(z).s.clock===z.moves.length
 try{return valid(d)&&(!d.at||stops.includes(d.at))&&(!d.previous||Array.isArray(d.previous)&&d.previous.length<=12&&d.previous.every(valid))&&(!d.found||Array.isArray(d.found)&&d.found.every(x=>typeof x==='string'&&x.length<70))}catch{return false}
}
export const trade=(m:Move)=>m.job==='buy'||m.job==='sell'
export const moveName=(m:Move,t:T)=>t(names[m.job])+(trade(m)?' × '+m.n:'')
export const report=(s:State,t:T)=>[t(families[s.role].name),t(strings.grain)+' '+s.grain+'/'+needs,t(strings.cash)+' '+s.cash,t(strings.debt)+' '+s.debt,t(strings.next)+' '+s.future].join(' · ')
export const dayNote=(d:Year,t:T)=>{
 const {s,log}=play(d)
 const noon=log[2]?.before
 const clarity=noon&&market(noon,noon.votes)
 const shared=clarity?[t(L('本地交付|Local orders|村の注文'))+' '+clarity.local+'/9　·　'+t(L('对岸交付|Other bank|対岸の注文'))+' '+clarity.shipped+'/14　·　'+t(L('秀嫂收到|Xiu received|秀さんへ'))+' '+(s.shared?2:0)+'/2']:[]
 return [t(L('村中一日 · 假设推演|A day in the village · simulation|村の一日・仮定に基づく試算')),report(s,t),...shared,...log.flatMap((m,i)=>[clockNames[i]+'  '+t(stopName[m.place])+' · '+moveName(m.move,t),...i===2?[t(strings.boat)+' '+m.after.shipped+' · '+t(strings.price)+' ×'+m.after.price]:[]])]
}
