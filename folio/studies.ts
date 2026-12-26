import {volume1} from './period/volume1'
import {volume2} from './period/volume2'
import {volume3} from './period/volume3'
import {volume4} from './period/volume4'
import {ranges,field,type Setup,type Book} from './period/format'
import {annotations} from './annotations'
// Paragraphs use the same zero-based addresses as the reading links.
// Limits are also the import boundary for saved choices. A new study needs a new key.
export type Study={
 kind:string
 title:string
 prompt:string
 model:boolean
 limits:Record<string,number>
 // Records on other leaves never affect the visible controls until the reader turns back.
 archived?:Record<string,number>
 sources:[number,string][]
 setup?:Setup
 related?:[string,number,string]
}
export const studies:Record<string,Study>={
 'v1-08':{
   kind:'bonds',title:'三百万元的分单|Dividing three million yuan|三百万元の使い道',model:true,
   prompt:'一九三三年，前方要经费，后方运谷买盐也得有本钱。把三百万元分给这两头。|In 1933 the army needed funds. So did the people shipping grain out and buying salt. Divide three million yuan between them.|一九三三年。軍には戦費が要る。穀物を運び出して塩を買うにも元手が要る。三百万元を二つに分けてみよう。',
   limits:{bonds:6,openbill:1},
   sources:[[2,'公债的分法|The proposed split|公債の配分案'],[1,'一担谷的两种价|Two prices for the same grain|穀物一担の二つの値段']]
 },
 'v1-09':{
   kind:'tenants',title:'两户人家都租田|Two families, both tenants|どちらも小作の二家族',model:true,
   prompt:'两家人各拿来一纸租约。要照这篇文件登记，还得把人家一年靠什么过活问明白。|Both households bring a lease. To use the categories in this document, find out how each family makes a living over the year.|二軒とも小作契約書を持ってきた。この文書に従って記帳するには、一年の暮らしを何で支えているか、もう少し聞いてみたい。',
   limits:{files:7},sources:[[7,'富农一节|Rich peasants|富農の項'],[9,'中农一节|Middle peasants|中農の項'],[12,'中农同贫农的区别|Middle and poor peasants|中農と貧農の違い']]
 },
 'v2-02':{
   kind:'lineup',title:'同在日本，分列两行|Two entries for Japan|同じ日本が二行に分かれる',model:false,
   prompt:'一九三七年八月，抗战已经打起来了。把外交纲领里点到的几方，先按地方排，再照原文的动词排。|In August 1937, with the war under way, the programme named several groups. Sort them first by place, then by the action the text proposes.|一九三七年八月、日中戦争が広がるなかで書かれた外交綱領。登場する人々や勢力を、まず地域別に、次に文中の動詞に沿って並べ替える。',
   limits:{lineup:1},sources:[[33,'纲领反对什么|What the programme opposes|何に反対したか'],[34,'主张联合谁|Whom it seeks as allies|誰と手を結ぼうとしたか']]
 },
 'v2-07':{
   kind:'debt',title:'一张旧债据|An old promissory note|古い借用証書',model:true,
   prompt:'一九三八年，一个债主拿旧借据上门。布告上写着“国内和平开始时”。翻出那时的辖册和债册，查这村子归谁管，这笔债还在不在。|In 1938 a creditor turns up with an old IOU. The proclamation says “when domestic peace began”. Go back to that date. Was this village under the Border Region’s jurisdiction? Had the debt already been cancelled?|一九三八年、貸し手が古い証書を持って取り立てにきた。布告に「国内に和平が訪れた時点」とある。そのころ、村は辺区の管轄下にあったか。すでに債務は取り消されていたか。二冊の台帳を開いてみよう。',
   limits:{county:1,debtrecord:2},sources:[[1,'布告第一条|Article one|布告第一条'],[9,'编注〔2〕|Editorial note 2|編注〔2〕']]
 },
 'v3-17':{
   kind:'ox',title:'两家换工|One ox, two households|二軒で労働を交換する',model:true,
   prompt:'两块田，趁这两天各翻一遍。甲家一人有牛，乙家两人没牛。姑且算一块田要两个人、一头牛，做上一天。|Two fields, two days. Household A has one worker and an ox. B has two workers and no ox. Suppose each field takes two people and one ox a full day.|二枚の畑を二日で耕す。甲の家は一人と牛一頭、乙の家は二人で牛なし。一枚に二人と牛一頭で丸一日かかるとしよう。',
   limits:{fieldone:2,fieldtwo:2},sources:[[4,'变工队的办法|How labour exchange worked|労働交換の仕組み'],[5,'还有几种合作社|Other cooperatives|ほかの協同組合']]
 },
 'v3-25':{
   kind:'assembly',title:'谁来筹办国民大会|Who convenes the National Assembly?|国民大会を誰が準備するのか',model:false,
   prompt:'一九四五年四月，抗战还没有完。国民党说要开国民大会。先看由谁筹备大会，再回到你住的地方，看看这张选票能不能投出去。|April 1945. The war with Japan continues. The ruling Kuomintang proposes a National Assembly. Compare who would organise it, then see what stands in a voter’s way in three parts of China.|一九四五年四月。まだ戦争が続くなか、政権を握る国民党は国民大会を開こうとしていた。誰が準備を進めるのか。住む地域を選んで、一票を投じるまでにどんな障害があったかを見てみよう。',
   limits:{assembly:1,ballot:2},sources:[[132,'两步主张|The proposed two steps|二段階の提案'],[129,'圆桌会议|Round table|円卓会議'],[130,'对另一方案的批评|Critique of the alternative|もう一案への批判'],[131,'选民的处境|The voter’s position|有権者の立場']]
 },
 'v4-07':{
   kind:'rail',title:'铁路修通的头一班车|The first train through|開通した線路の一番列車',model:true,
   prompt:'一九四五年十一月，抗战胜利才两个多月。车站里有回乡的旅客，也有待运的货。给头一班车挂上车厢，扳动信号。|November 1945, just over two months after Japan’s surrender. People are waiting to go home. Freight is piled on the platform. Couple a carriage to the first train and set the signal.|一九四五年十一月、日本の降伏から二か月余り。故郷へ帰る人が待ち、荷が積まれた駅で、一番列車に車両をつなぎ、信号を切り替える。',
   limits:{wagon:2,departure:1},sources:[[2,'发言人答复|The spokesman’s reply|スポークスマンの答え'],[0,'记者的来意|Why the reporter came|記者の来訪のいきさつ'],[4,'编注〔1〕的铁路去向|The routes in note 1|編注〔1〕にある行き先']]
 },
 'v4-20':{
   kind:'wage',title:'教员发薪日|A teacher’s payday|先生の給料日',model:true,
   prompt:'旧价买十袋米的钱，夹在教员的薪水袋里。走到米铺，黑板上的价钱改了。换一回米价，数一数能带回几袋。|A teacher’s pay envelope holds enough for ten bags of rice at the old price. The shopkeeper has changed the price on the board. Set it again and count the full bags.|給料袋には、前の値なら米を十袋買えたお金がある。米屋の黒板はもう書き換わった。値を変えて、何袋持って帰れるか数えてみよう。',
   limits:{riceprice:4},sources:[[4,'文中所说的物价|Prices in the article|本文が述べる物価'],[11,'编注〔1〕的学生运动|Student protests in note 1|編注〔1〕にある学生運動']]
 },
 'v4-43':{
   kind:'proof',title:'消失的第四点|The missing fourth point|消えた第四項',model:false,
   prompt:'一九四八年的电报，排进一九六〇年版书里，末一条编作第四。照着两条编注，把删过的地方放回去。|A telegram from 1948 ends at point four in the 1960 edition. Use the two editorial notes to restore the cuts.|一九四八年の電報は、一九六〇年版では第四項で終わる。二つの編注を頼りに、削られた箇所を戻してみよう。',
   limits:{restorefour:1,restorefeb:1},sources:[[5,'印本第四点|Printed point 4|刊本の第四項'],[12,'编注〔6〕所录原文|Text in note 6|編注〔6〕の原文'],[11,'编注〔5〕所记删句|Cut recorded in note 5|編注〔5〕の削除箇所']]
 },
 'v4-69':{
   kind:'aid',title:'两种援助总数|Two totals for aid|援助総額が二つある',model:false,
   prompt:'一九四九年八月，论战中摆出了两笔美元数。拿同一把尺子量，再看两个数都有的一个“余”字。|In August 1949 the two sides cited different totals for US aid. Put them on one scale and see what the word “over” does to each figure.|一九四九年八月、論争のなかで二つのドル建て総額が挙がった。同じ目盛りに直し、どちらにも付く「余り」に注目しよう。',
   limits:{aidunit:1,aidcheck:1},sources:[[6,'两项统计|Both estimates|二つの集計'],[1,'文中引艾奇逊来信|Acheson’s letter as quoted|本文に引かれたアチソンの書簡']]
 }
}
export const additions:Book={...volume1,...volume2,...volume3,...volume4}
for(const [id,setup] of Object.entries(additions)){
 const pair=annotations[id], [other,n]=pair.other
 const sources:[number,string][]=[]
 if(!setup.only){
   sources.push([pair.from,pair.a])
   if(other===id)sources.push([n,pair.b])
 }
 for(const [at,label] of setup.only||setup.more||[])sources.push([at,label])
 const limits=Object.fromEntries(ranges(setup.board).map((max,i)=>[field(id,i),max]))
 const b=setup.board
 const rows=b.kind==='register'?b.lists:b.kind==='deeds'?b.items:[]
 const archived=Object.fromEntries(rows.map((_,i)=>[field(id,3+i),limits[field(id,1)]]))
 studies[id]={kind:id,archived,title:setup.title,prompt:setup.prompt,model:!!setup.model,limits,sources,setup,
   related:setup.compare?[setup.compare[0],setup.compare[1],setup.compare[2]]:other!==id?[other,n,pair.b]:undefined}
}
export const studyLimits=Object.fromEntries(Object.values(studies).flatMap((spec)=>Object.entries({...spec.limits,...spec.archived}).map(([k,n])=>['study-'+k,n]))) as Record<string,number>
