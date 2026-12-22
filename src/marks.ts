import {chapters} from './lessons'
import {stages} from './testimony'
import {L,stories} from './edition'
import type {Text} from './book'

export type Entry={to:string;art:string;title:Text;question:Text;map?:string;date:Text}
export const doorways:Record<string,Record<number,Entry[]>>={}
export const starts:Record<string,string>={}
function attach(a:string,n:number,x:Entry){
 const page=doorways[a]??={}
 const at=page[n]??=[]
 if(!at.some(o=>o.to===x.to))at.push(x)
 starts[a]??=x.to
}
// The first passage for each case in each work gives a way back into the same encounter.
for(const s of stages){
 const pinned=new Set<string>()
 for(const [a,i] of s.traces){
  if(!pinned.has(a))attach(a,i,{to:'thread/'+s.id,title:s.title,art:s.art,question:s.question,date:s.time,map:s.map})
  pinned.add(a)
 }
}
for(const s of stories){
 starts[s.aid]=s.id==='hunan'?'thread/lease':'scene/'+s.id
 for(const [i,act] of chapters[s.id].entries()){
  if(s.id==='bertram'&&!i||s.id==='chongqing'&&!i||s.id==='practice'&&i===1)continue
  const early=s.id==='practice'&&!i
  attach(act.aid||s.aid,act.at,{to:'scene/'+s.id+'/'+i,title:act.title,art:act.img,question:act.ask||s.question,date:early?L('1927 · 湖南|1927 · Hunan|1927年・湖南'):s.when,map:early?'village':s.id==='war'&&!i?'apr38':s.map})
 }
}
function extra(a:string,n:number,to:string,art:string,title:string,question:string,time:string,map?:string){
 attach(a,n,{to,art,title:L(title),question:L(question),date:[time,time,time],map})
}
extra('v1-02',38,'village','granary','赶集那一天|At the market|市の一日','留下这船粮，谁家的米便宜了，谁又丢了工钱？|If the boat stays, who gets cheaper rice and who loses wages?|船を止めれば、誰が安く買え、誰が賃金を失うか。','1927','village')
extra('v1-02',40,'thread/lease/table','hunan','只余一袋谷|One sack to spare|残るのは一袋','两家都不肯接新租，东家能收回去自己种吗？|Both families refuse the higher rent. Can the owner take the land back?|二軒とも断れば、地主は引き取って自作できるか。','1926','jun26')
extra('v1-02',49,'thread/raid','closed','谁来保护发号施令的人？|Who protects the association?|誰が農民協会を守るか','三月的报告写成以后，省城与这家银行分别发生了什么？|After the March report, what happened in the capital of Hunan and at this bank?|三月の報告のあと、省都と銀行では何が起きたか。','1927','may27')
extra('v1-02',53,'thread/pond','weir','谁来重审一张工单？|Who can review a work order?|誰が作業命令を見直すか','县署收到的状子少了，能说明判得更公平了吗？|Do fewer petitions at the county mean fairer rulings?|訴えの減少だけで裁きが公正になったと言えるか。','1927','village')
extra('v1-02',62,'atlas/jun26/tang','chase','放牛娃扮的是谁？|Who do the boys play?|牛飼いの子の役は誰か','在北伐前后的两张图上，找找长沙和衡阳。|Find Changsha and Hengyang before and after the advance.|進軍前後の長沙と衡陽を探そう。','1926–27','jun26')
extra('v1-02',92,'thread/loan','counter','种子铺的一张布币|A cloth note at the seed shop|種屋と布幣','换过三次手以后，谁还需要这间银行开门？|After the note has changed hands, who still needs the bank?|布幣が手を渡った後、誰が銀行の営業を必要とするか。','1927','village')
extra('v1-17',6,'scene/practice/0','school','夜校的灯|The night-school lamp|夜学の灯','不喜欢新学校，就一定不想读书吗？|Does disliking a new school mean people do not want to learn?|新しい学校を嫌えば、学ぶ気がないのか。','1927 / 1937','village')
extra('v2-23',177,'crossing/1','tokyo','东京的书页|Pages from Tokyo|東京の紙面','哪些人让思想越过了海峡？|How did these ideas cross the sea?|誰が思想を海の向こうに運んだか。','1905','print')
extra('v3-19',2,'dispatch/0','dispatch','同一座延安|Two accounts of Yan’an|延安をめぐる二つの記録','外来的观察者和当事人各看到了什么？|What could an outside observer see, and what could a participant see?|外から来た観察者と当事者は何を見たか。','1944–45')
extra('v4-70',2,'dispatch/1949','dispatch','信中的人口问题|The population argument|人口をめぐる議論','把刊出的论辩同美国方面的信件对照。|Set the argument beside the American letter.|論争を米国側の書簡と比べよう。','1949','aug49')
extra('v4-06',9,'scene/chongqing/1','table','哪一条谈成了？|Which clause was settled?|合意した条項はどれか','把公开的纪要和你想写进家书的话分别放好。|Compare the published minutes with what you would tell your family.|公表された紀要と家族に伝えたいことを比べよう。','1945','oct45')
