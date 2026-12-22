import type {Session,T,Text} from './book'
import {L} from './edition'
export const clauses=[
 [L('以和平方式建设国家|A commitment to peaceful reconstruction|平和的な国家建設'),true,9,L('双方接受以和平、民主、团结、统一为基础的原则。|Both parties accept the principles of peace, democracy, solidarity and unity.|和平、民主、団結、統一を基礎とする原則で一致。')],
 [L('具体编成多少个师、驻在哪里|The number and locations of divisions|師団の数と駐屯地'),false,10,L('中共提出二十四个师至少二十个师，政府方面在一定条件下可考虑二十个师，驻地还要讨论。|The CCP proposed 24 divisions or at least 20. The government could consider 20 under conditions. Deployment still required discussion.|中共は24個師団、少なくとも20個を提案。政府は条件付きで20個を検討できるとし、駐屯地は協議を残した。')],
 [L('解放区地方政府的法律地位|Legal status of local governments in Communist-led areas|解放区の地方政府の法的地位'),false,11,L('中共要求承认当地民选政府。政府方面强调政令统一。双方列出不同提议。|The CCP sought recognition of locally elected governments. The National Government stressed unified authority. Distinct proposals remained.|中共は民選政府の承認を求め、政府は政令の統一を重視した。双方の提案に隔たりがあった。')]
] as const
export const positions=[L('有共识|Agreed|合意した'),L('有分歧|Unresolved|未決着')]
export const wireOptions=[L('能维持长期抵抗|Resistance can last|長期抗戦が可能'),L('短期内会失去抵抗能力|Resistance may collapse soon|近く抵抗が続けられなくなる'),L('我还无法预测|I cannot predict yet|まだ予測できない')]
export const recordLabels:Record<string,Text>={
 april:L('四月头条|April headline|4月の見出し'),may:L('五月头条|May headline|5月の見出し'),
 question:L('追问|My follow-up|追加質問'),first:L('初稿台词|First line|初稿'),second:L('改稿台词|Revised line|改稿'),
 revise:L('证据改变了什么|What the evidence changed|資料で何が変わったか'),letter:L('家书初稿|First letter home|手紙の初稿'),test:L('怎样检验|What I would test|確かめ方'),news:L('家书改稿|Revised letter home|手紙の改稿')
}
export const identified=L('我当时的判断|My judgment then|当時の判断')
export const established=L('纪要核对|The record shows|紀要との照合')
export const labelsFrom=(d:Session,t:T)=>{
 const result=Object.entries(d.lines||{}).flatMap(([k,v])=>Object.hasOwn(recordLabels,k)&&v.trim()?[t(recordLabels[k])+'　'+v]:[])
 if(wireOptions[d.choices.forecast])result.push(t(L('个人预测|My forecast|私の予測'))+'　'+t(wireOptions[d.choices.forecast]))
 return result
}
export const clauseNotes=(d:Session,t:T)=>clauses.flatMap(([text,agree,n],j)=>{
 const selected=positions[d.choices[100+j]]
 if(!selected)return []
 return [t(text)+'　·　'+t(identified)+'　'+t(selected)+'　·　'+t(established)+'　'+t(positions[agree?0:1])+'　¶ '+(n+1)]
})

import {chapters} from './lessons'
export const warStage=[L('防御|Defence|防御'),L('相持|Stalemate|持久'),L('反攻|Counter-offensive|反攻')]
export const warFacts=[
 L('台儿庄一带反攻得手，驻沪日军否认中方获胜。两条消息都不足以推断战争即将结束。|The cable reports a Chinese counterattack near Tai’erzhuang and a Japanese denial in Shanghai. Neither report establishes how soon the war will end.|台児荘付近で中国軍が反攻し、上海の日本軍は中国側の勝利を否定した。どちらからも終戦の時期までは分からない。'),
 L('徐州失守。电报谈的是日方怎样引导舆论，没有说明中国军队还能否重组。|Xuzhou fell. The cable describes Japanese guidance to the press. It does not measure the Chinese army’s ability to regroup.|徐州は陥落した。電報は日本側の報道への働きかけを伝える。中国軍が再編できるかまでは分からない。')]
export const wiresLeft=(d:Session)=>[0,1].filter(i=>!((d.choices.wire||0)&(1<<i)))
export const phaseMask=(d:Session)=>(d.choices.phase||0)|(d.act===2||d.seen?.includes('2')?1:0)
export function warDebrief(d:Session,t:T) {
 const mask=phaseMask(d),out:string[]=[]
 for(const n of [0,1]){
   const entry=chapters.war[n].options?.[d.choices[n]]
   const prefix=(n?'1938.05':'1938.04')+' · '
   if(entry)out.push(prefix+t(identified)+'　'+t(entry.label))
   if(wiresLeft(d).includes(n))out.push(prefix+t(n?L('尚未读五月电报的解释|May commentary unopened|5月の電報の解説は未読'):L('第二行还没展开|Second line unopened|続きは未読')))
   else out.push(prefix+t(L('电报能支持什么|What the cable supports|電報から分かること'))+'　'+t(warFacts[n]))
 }
 for(const visited of [true,false]){
   const names=warStage.filter((_,i)=>!!(mask&(1<<i))===visited)
   if(names.length)out.push(t(visited?L('已查看的阶段|Stages opened|確認した段階'):L('还没查看的阶段|Stages not opened|未確認の段階'))+'　'+names.map(t).join(' / '))
 }
 if(d.choices.later)out.push(t(L('翻阅了 1945 年的投降书资料|Opened the 1945 surrender record|1945年の降伏文書を閲覧')))
 return out
}
