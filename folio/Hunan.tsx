import {useInk,plate} from './model'
import {Frame,MapLink,Choice,Passage,Quote,Step,Write} from './Frame'
import {SaltRoute,Spot,Paddies,ScrollPrint} from './Prints'
import {Gate} from './Gate'
import {River} from './Xiang'
import {report,type Point,type Words,safe} from './catalog'
import {useState,type ReactNode,type CSSProperties} from 'react'
import {ArrowRight,ArrowUp,ChevronRight,MoveHorizontal,ArrowUpRight,Check,ScrollText} from 'lucide-react'
import {Wipe} from './MapDesk'

function Salt(){
 const {t,route:{cue:n},choice,setChoice,seek,open}=useInk()
 const deal=choice('cooperative'),cut=choice('saltline',100)>54
 const trade=['买盐|Buy salt|塩を買う','卖谷|Sell grain|穀物を売る','借钱|Borrow|借りる']
 if(n===0)return <Frame kind="try" title="一包盐|A pinch of salt|一包みの塩" position="42%" scene={<button className="glass" onClick={()=>seek(1)}>{t('沿盐路上溯|Trace the trade route|塩の道をたどる')}<ArrowRight/></button>}>
   <p>{t('且设想一个湘乡的轿工，刚多拿了几文工钱。走到河埠头，解开钱袋来买盐，盐也涨了价。|Imagine a bearer from Xiangxiang who has just earned a little more for a journey. At the wharf he unties his purse to buy salt. Its price has risen too.|湘郷の駕籠かきがいくらか余分に賃金をもらったとしよう。河岸で塩を買おうと財布を開くと、塩も値上がりしていた。')}</p>
   <p className="aside">{t('报告第 76 段讲轿工的工价，第 93 段讲盐贵。买盐的这一趟是为了连起来看两笔账而设。|The report records the wage rise in §76 and higher salt prices in §93. This trip connects the two. It is fictional.|報告の第76段には駕籠かきの賃金、第93段には塩の値上がりが記される。二つをつなぐ買い物は創作。')}</p>
   <p>{t('湖南人家家烧菜，家家用盐。长江上打起仗来，先断的是商旅的路。等到盐挑进乡里，战事就摆在了秤盘上。|Every kitchen in Hunan needed salt. Fighting on the Yangtze disrupted trade. By the time a load reached a village, the war made itself felt on the scales.|湖南ではどの家の炊事にも塩を使う。長江で戦いが起きると、商人の道が途絶えた。村のはかりに戦火の影が落ちる。')}</p>
   <Step to={1}>{t('从秤盘看到长江|From scales to river|はかりから長江へ')}</Step>
  </Frame>
 if(n===1)return <Frame title={cut?'船过不去了|The boats stop|船が通らない':'江路通时|Open water|舟運が通じる時'} art="" scene={<SaltRoute/>}>
   <Quote words="去冬长江打仗，商旅路断，湖南盐贵，农民为盐的需要组织合作社的很多。|Last winter the fighting along the Yangtze cut the trade routes and sent the price of salt soaring in Hunan. Many peasants formed cooperatives to get the salt they needed.|昨冬、長江沿いの戦闘で交易の道が断たれ、湖南では塩の値が上がった。必要な塩を手に入れるために協同組合をつくった農民は多かった。"/>
   <p>{t(cut?'一家少买几两，看起来是省了钱。可是合村人家家都少买几两，商路依然不通。于是有的村人合在一处，自己办起买卖来。|A family might save by taking less salt. Even if every household did so, the route stayed closed. Some villagers began to buy together.|一軒で買う量を減らせば、いくらか節約になる。村中で控えても商路は開かない。そこで共同で買い付ける者が現れた。':'顺着水路，一头是跑买卖的人，一头是烧火做饭的人。一条路隔了两地，也连了两地。|Traders travelled the waterway. At the far end people were cooking dinner. The same stretch of water separated them and connected them.|川の一方に商いをする人が、もう一方に飯を炊く人がいる。同じ水路が二つの土地を隔て、結んでもいた。')}</p>
   <p className="aside">{t('拨动图下的横杆，比较通、断。报告没列盐价，涨幅无从算起。|Slide between open and cut. The report gives no salt prices from which to calculate the increase.|下のつまみで開通と途絶を比べる。報告に価格がなく、値上がり幅は不明。')}</p>
   <MapLink>{t('看一九二七年初各方势力|Forces in early 1927|一九二七年初頭の勢力')}</MapLink>
  </Frame>
 return <Frame title="各办各的难处|Three kinds of cooperation|三つの協同組合" position="34%" at={[report,deal===2?41:92]} scene={<div className="arrange">
   <div className="pano-head"><span>{t('合伙办事|Working together|力を合わせる')}</span><strong>{t(trade[deal])}</strong></div>
   <div className="bundle">{[0,1,2].map(k=><span key={k}>{t(['甲户|Jia|甲','乙户|Yi|乙','丙户|Bing|丙'][k])}</span>)}</div>
   <svg viewBox="0 0 300 45" aria-hidden="true"><path d="M50 0Q50 20 150 20V45M150 0V45M250 0Q250 20 150 20" fill="none" stroke="#f3ca88" strokeWidth="1.8" strokeDasharray="5 4" className="running"/></svg>
   <h2>{t(['消费合作社|Consumers’ cooperative|消費組合','贩卖合作社|Sales cooperative|販売組合','信用合作社|Credit cooperative|信用組合'][deal])}</h2>
   <div className="output">{t(['合起来买|A joint purchase|共同で買う','合起来卖|A joint sale|共同で売る','合起来想借贷的办法|Arrange credit together|資金を融通する'][deal])}</div></div>}>
   <p>{t('种田人买进货物，有买进的亏吃。卖出谷子，有卖出的亏吃。等到青黄不接，还得央人借钱。|A farmer lost out buying supplies, lost out selling grain, and still had to ask for credit between harvests.|品物を買うにも損があり、米を売るにも損がある。端境期になればまた借金を頼みに行く。')}</p>
   <Choice id="cooperative" labels={trade}/>
   <p>{t(['买进的时候，单家独户只有一包盐的生意。几家合办，才有了出门采买的本钱。买得便宜多少，报告没有说。|A single family wants one packet. Together, families can pool the money for a buying trip. Mao gives no figure for what they saved.|一戸の買い物は塩一包み。数戸でまとめて買い出す元手をつくる。いくら安くなったかは報告にない。','谷子挑到市上，买主把价钱压下来。几家合卖，可以一同出面议价。压价的事同盐路不通又各有缘故。|A buyer at market could force the price down. Growers selling jointly could bargain together. This pressure was distinct from a break in the salt trade.|穀物を市場に運ぶと買い手が値をたたく。共同で売れば交渉も一緒にできる。商路の途絶とは別の事情である。','安化减了旧债的利，另一些地方，地主连新债也不肯放了。种子要下田，旧债少付几文，未必抵得上借不到一笔新钱。|Anhua saw interest on old debt fall. Elsewhere landlords stopped making new loans. A saving on past interest might not pay for the seed needed now.|安化では古い借金の利子が下がった。一方、新しい金を貸さなくなった地主もいる。種まきに要る金は利払いを減らすだけでは工面できない。'][deal])}</p>
   <Quote at={[report,92]} words="大问题，就是详细的正规的组织法没有。|The great difficulty is the lack of detailed, systematic guidance on how to organise a cooperative.|大きな問題は、組合のつくり方について詳しい、きちんとした手引きがないことである。"/>
  </Frame>
}
function Valley(){
 const {t,route:{cue:n},choice,setChoice}=useInk()
 const lens=choice('rentlens'),work=choice('dam'),days=safe(choice('days',4),1,10)
 return <Frame title={['谷子往高墙里走|Where the grain goes|塀の内へ運ぶ穀物','水从高处来|Downstream|水は高みから','斗谷一工|One dou for a day|一人一日に一斗'][n]} art="" scene={<Paddies/>} kind={n===2?'try':'read'}>
  {!n?<><p>{t('田是东家的，佃户租来种。犁田、插秧、割禾，佃户出力。打下谷来，一担一担挑去交租。|The owner lets out the land. The tenant ploughs, plants and reaps. At harvest the family carries grain away, load after load, as rent.|地主の田を借り、小作人が耕し、植え、刈る。収穫すると、籾を一荷ずつ担いで小作料を納めに行く。')}</p>
    <Choice id="rentlens" labels={['在佃户家|Tenant|小作人の家','在东家屋里|Owner|地主の家']}/>
    <p>{t(lens?'七八月间，好些地主还敢加租、加押。十月里农会势力大了，加租的口信就不敢送来了。旧租却已经收过。|In July and August many owners still demanded more rent and larger deposits. By October the associations had the strength to stop new demands. Rent already paid stayed paid.|七、八月は小作料や保証金の値上げを求める地主が多かった。十月には協会の力が増し、値上げを言い出せなくなった。納めた分は戻らない。':'交得起今年的租，未必凑得足明年的押。押是租田先交的一笔保证钱物，失了这块田，来年的工夫也就无处安放。|A family able to pay this year’s rent might still fall short of next year’s deposit. Losing the plot meant losing a place to put next year’s labour.|今年の小作料が払えても、来年の保証金は用意できないかもしれない。田を手放せば、働く場所もなくなる。')}</p>
    <p className="aside">{t('拖开长卷，沿挑担的路看到塘边。图中田宅为合成示意。|Pan along the path to the dam. The holdings are illustrative.|絵巻を動かし、担ぎ手の道からため池へ。田と屋敷の配置は想像図。')}</p>
   </>:n===1?<><p>{t('收租有路可走，放水有坝可开。路坏了，还可绕一转。塘坝坏了，下头的几亩田只好等雨。|Grain travels by road, water by the sluice. A bad road may allow a detour. Below a broken dam, the fields must wait for rain.|小作料は道を、水は堤の樋を通る。悪路は回り道もできるが、堤が壊れれば下の田は雨を待つほかない。')}</p>
     <Quote words="无情的地主总是要从佃农身上取得东西，却不肯花几个大钱修理塘坝，让塘干旱，饿死佃农，他们却只知收租。|The heartless landlords were forever taking things from their tenants, yet would not spend a few coppers to repair the ponds and embankments. They let the ponds dry up and the tenants starve to death. All they cared about was collecting rent.|情け容赦のない地主は、小作人から取るものはいつも取るくせに、ため池や堤を直すにはわずかな金も出し惜しむ。池が干上がり、小作人が飢え死にしようと、ただ小作料を取り立てることしか頭にない。"/>
     <Step to={2}>{t('接手这段塘坝|Take on the repair|堤の普請を受け持つ')}</Step>
   </>:<>
    <p>{t('乡里的农民自己结成协会，简称农会。农会出令，叫地主修坝。地主不动手，便照一个工一斗谷出粮，另请人来修。|Villagers organised in peasant associations. The association ordered the owner to repair the dam. If he supplied no labour he owed grain at one dou per day of work to hire others.|農民が自分たちで組織した農民協会が地主に修理を命じた。自分でしなければ一人一日につき穀物一斗を出して人を雇う。')}</p>
    <Choice id="dam" labels={['无人修|No repair|放置','东家修|Owner works|自分で修理','出谷|Pay grain|穀物を出す']}/>
    {work===2&&<label className="amount">{t('假定用工|Assumed labour days|仮の延べ日数')} <b>{days}</b><input min={1} max={10} type="range" value={days} onChange={e=>setChoice('days',+e.target.value)}/></label>}
    <p className="answer">{t(!work?'田还缺水。只要东家能照旧收租，这一笔修坝钱就省在他手里，难处留在下游。|The fields still lack water. As long as rent comes in, the owner saves the expense while those downstream bear the shortage.|水は届かない。小作料が入るうちは地主が修理代を節約し、下流が難儀する。':work===1?'东家自己安排人手，把坝修了。报告说，地主算着出谷划不来，赶快自己修。|The owner arranges the work. Mao reports that owners repaired quickly once the alternative was to pay in grain.|地主が人手を手配する。穀物を出すと損なので急いで自分で修理したと報告にある。':'另请人做工，照报告所记的办法折谷。|Hire others and convert labour to grain at the reported rate.|人を雇い、報告の比率で穀物に換算する。')}{work===2&&<strong>　{days} × 1 = {days} {t('斗|dou|斗')}</strong>}</p>
    {work===1&&<p className="aside">{t('坝修好后，图中假定塘里已经蓄水。|The drawing assumes the repaired pond has filled again.|図では修理後の池に水がたまったと仮定した。')}</p>}{work!==1&&<p className="aside">{t('斗是量粮的容积单位。工数和地块是假设。一工一斗出自报告。|A dou measures grain by volume. Plot and workdays are hypothetical. The rate comes from the report.|斗は容積の単位。区画と工数は仮定し、一日一斗の割合は報告による。')}</p>}
    <Passage n={40}>{t('收田自种还有争议|The contested right to farm one’s own land|自作のための取上げを読む')}</Passage>
   </>}
 </Frame>
}
function March(){
 const {t,route:{cue:n},choice,setChoice,seek}=useInk()
 const showMap=choice('marchmap')===1
 const wide=choice('marchwide')===1
 const dates=['1926.06','1926.07','1926.10','1927.01']
 const names=['军队进退|Armies|軍の進退','农会消长|Associations|農民協会','租帖上的事|Farm leases|小作契約']
 const views=[
 ['叶开鑫背后有吴佩孚，在北边占住长沙。唐生智退守衡阳，向广州求援，六月编成国民革命军第八军。湘潭正在两军之间。|Backed by Wu Peifu, Ye Kaixin held Changsha to the north. Tang Shengzhi fell back on Hengyang, sought help from Guangzhou and joined the National Revolutionary Army as its Eighth Army in June. Xiangtan lay between them.|呉佩孚を後ろ盾に葉開鑫が北の長沙を占めた。唐生智は衡陽まで退き、広州に援助を求め、六月に国民革命軍第八軍に編入された。間に湘潭がある。',
 '上半年，办农民协会的人在秘密中活动。农民协会，简称农会，是农民自己结的团体。|For the first six months peasant organisers worked in secret. The associations were organisations formed by the peasants themselves.|上半期はひそかに農民協会を組織した。農民協会は農民自身が結んだ団体である。',
 '农会还不能公开出面。报告把地主纷纷通知加租的事记在后来七八月间。|The associations could not yet act openly. The report dates the widespread demands for higher rent to July and August.|協会は表立って動けず、報告は地主が一斉に値上げを通告したのを後の七、八月としている。'],
 ['七月，北伐军到了长沙。原在湘南的一支军队，沿湘江向北推进。给它领路、挑行李的，有农会会员。|In July the Northern Expedition reached Changsha. Troops advanced north along the Xiang. Some of the guides and porters were association members.|七月、北伐軍が長沙に入った。湘南から湘江沿いに進む軍を会員が案内し、荷物も担いだ。',
 '农会公开出来了。北伐军用得着向导和挑夫，军官中有人说农会的好话。|The associations came into the open. Officers who needed guides and porters spoke well of them.|農民協会は公然と活動した。道案内や荷運びが必要な軍の将校には協会をほめる者もいた。',
 '就在这两个月，东家还敢加租加押，还能把田收回另租给别人。进了省城同管得住乡下，中间隔着一段路。|In those same months owners could still raise rents and deposits or replace tenants. Entry into the capital did not give the associations command of the villages.|この頃も地主は小作料や保証金を引き上げ、別の人に貸し直せた。省都に軍が入っても、村で協会に力がつくまでには間があった。'],
 ['北伐军已打到武昌。两位军长的名字传到田头，连放牛娃也会分两边演他们的胜败。|The advance reached Wuchang. Even the herdboys out in the fields acted out the fortunes of the two commanders.|北伐軍は武昌に達した。二人の名が田にまで届き、牛飼いの子もその勝ち負けを演じた。',
 '九月以前，会员不过三四十万。报告引的统计，十月十一月两个月便新添了约一百万人。|Before September there were just 300,000–400,000 members. Statistics cited by Mao show about a million joining in October and November alone.|九月に入る前は三十万から四十万人。報告が引く統計では、十月と十一月に約百万人が加わった。',
 '十月里，许多农户一齐反对加租，东家便不敢再提了。十一月以后，又有了减租的议论。拦下加租和已经减租相差一着。|In October, tenants acted together and new demands stopped. After November, talk turned to reductions. Stopping an increase left the old rent in place.|十月、一斉に反対されて、地主は値上げを言い出せなくなった。十一月以後は引き下げも論じられた。値上げを防いでも元の額はまだ残る。'],
 ['一月四日到二月五日，毛泽东在湘潭、湘乡、衡山、醴陵、长沙五县开调查会。图上只标五县的位置，不拿直线当作考察行程。|From 4 January to 5 February Mao held inquiries in Xiangtan, Xiangxiang, Hengshan, Liling and Changsha. The map locates the five counties without implying a travel route.|一月四日から二月五日まで、毛沢東は湘潭、湘郷、衡山、醴陵、長沙の五県で調査会を開いた。地図は五県の位置だけを示す。',
 '到一月底，据报告估计，会员至少二百万。一家多登记一人，照一家五口算，约及一千万人。会员数同家属合计不能混用。|Mao estimated at least two million members by late January. Often one name stood for a household. At five people each he reckoned a reach of ten million. They were not ten million enrolled members.|一月末には少なくとも二百万会員と推計。一家から一人を登録することが多く、五人家族として約一千万人に及ぶとの計算。会員数とは別である。',
 '收田改租别人，农民反对。收回去自己种，有的地方准许，有的地方不准。一经准许，原来的佃户便丢了工。一时没有共同的办法。|Replacing a tenant met opposition. Some places allowed an owner to resume cultivation personally and others refused. Where allowed, the tenant lost work. There was no common rule.|小作人の入れ替えには反対したが、地主が自作するなら認めた所と、認めない所があった。認めれば前の小作人は失業する。統一した解決策はなかった。']
 ]
 const pick=safe(choice('lens'+n,n===2?1:0),0,2)
 const art=!n&&!showMap&&!wide
 return <Frame title={['田埂上的两军|Two armies on a ridge|畦の上の両軍','七月进长沙|July in Changsha|七月、長沙入り','从三四十万到二百万|Membership swells|会員の急増','五县，三十二天|Five counties in 32 days|五県、三十二日'][n]} at={[report,[[62,3,39],[3,3,39],[62,25,39],[1,25,40]][n][pick]]}
   art={art?'chase':''} position="53%" scene={art?<button className="glass" onClick={()=>setChoice('marchmap',1)}>{t('认一认两军的来路|Trace the two armies|両軍の道をたどる')}<ArrowRight/></button>:
    <div className="valley-map">
     {wide?<div className="two-dates"><Wipe a="jun26" b="jan27" value={choice('marchsplit',52)} set={v=>setChoice('marchsplit',v)}/></div>:<River/>}
     <div className="date-buttons">{dates.map((d,i)=><button key={i} aria-pressed={n===i&&!wide} onClick={()=>{setChoice('marchwide',0);setChoice('marchmap',1);seek(i)}}>{d}</button>)}</div>
    </div>}>
   {n===0&&<p>{t('起初，农会的人还得背着人开会。到后来，敢上门叫东家修塘了。这中间，湖南先换了一回军队。|At first the associations had to meet in secret. Later they could call on the landlord to mend the dam. Between the two, the armies holding Hunan changed.|初めはひそかに集まっていた農民協会が、やがて地主の家に修理を命じに行けた。その間に湖南を押さえる軍が替わった。')}</p>}
   {n===0&&<Quote words="湘潭一带的小孩子看牛时打起架来，一个做唐生智，一个做叶开鑫|Around Xiangtan, when the children minding the cattle play at fighting, one plays Tang Shengzhi and another Ye Kaixin〔19〕.|湘潭のあたりでは、牛の番をしている子どもたちが戦争ごっこを始めると、一人が唐生智、もう一人が葉開鑫〔19〕になる。" at={[report,62]}/>}
   <Choice id={'lens'+n} labels={names} initial={n===2?1:0}/>
   <p>{t(views[n][pick])}</p>
   {n===2&&pick===1&&<div className="membership" aria-label={t(views[n][pick])}>{[['09','30–40'],['11','136.8'],['01','≥ 200']].map(([mo,v],i)=><div key={mo}><small>{i===2?'1927':'1926'}.{mo}</small><span style={{width:[17.5,68.4,100][i]+'%'}}/><b>{v}</b></div>)}<small>{t('单位为万人。据报告第 26 段，十一月数取约值。|In tens of thousands. Report §26, November rounded.|単位は万人。報告第26段、十一月は概数。')}</small></div>}
   {!n&&<button className="inline-ref" onClick={()=>{setChoice('marchwide',0);setChoice('marchmap',+!showMap)}}>{t(art?'摊开湘江图|Open river map|湘江図を開く':'回田埂|Back to the fields|畦へ戻る')} <ArrowRight/></button>}
   <button className="inline-ref" onClick={()=>{setChoice('marchmap',1);setChoice('marchwide',+!wide)}}><MoveHorizontal/>{t(wide?'回湘江沿岸|Back to the Xiang|湘江図に戻る':'叠看北伐前后|Compare the two dates|北伐前後を重ねる')}</button>
   {wide&&<p className="aside">{t('左图为一九二六年六月，右图为次年一月。赭色分地方军系。唐部已编入北伐军，仍用赭色。|June 1926 on the left, January 1927 on the right. Ochre denotes regional forces, including Tang’s after joining the advance.|左は一九二六年六月、右は翌年一月。北伐軍に加わった唐軍も地方軍として黄土色で示す。')}</p>}
  </Frame>
}
const traders=['买米的|Buyer|買い手','挑担的|Porter|担ぎ手','卖谷的|Grower|売り手']
export function market(hold:boolean,loads:number,freight:number){
 const price=hold?2:3
 return [-price*loads,hold?0:freight,price*loads]
}
function Wharf(){
 const {choice,t,setChoice,route:{cue:n},seek}=useInk()
 const role=safe(choice('actor',0),0,2),hold=choice('hold')===1
 const grain=safe(choice('grain',2),1,5),freight=safe(choice('wage',1),1,4)
 const ledger=market(hold,grain,freight),other=market(!hold,grain,freight)
 const account=(i:number,stopped:boolean)=>{const x=market(stopped,grain,freight)[i];return (x===0?'':x<0?'−':'+')+Math.abs(x)}
 const flow=t(['买米支出|Cost of rice|米の支出','装船工钱|Loading fee|積み賃','卖谷收入|Grain receipts|穀物の収入'][role])
 const money=(n:number)=>t(Math.abs(n)===1?'文|coin|文':'文|coins|文')
 const arithmetic=(halt:boolean)=>role===1?(halt?'0':String(freight)):grain+' × '+(halt?2:3)+' = '+Math.abs(market(halt,grain,freight)[role])
 const reasons=[
  '早上翻开米缸，缸底见了天。船若照开，这里少一批谷子，赶集只怕要多花钱。|In the morning you see the bottom of the rice jar. If the boat sails, less grain may be left for you at the market.|朝、米びつの底が見えた。船が出れば市場の穀物が減り、買い物が高くつくかもしれない。',
  '靠肩膀吃饭，讲好装船才算工。拦住这船谷，回家买米也许便宜些，今日这一趟脚钱却落了空。|Your shoulders earn your living. You are paid if the boat loads. Keeping grain here may make rice cheaper, but it costs you today’s fee.|荷を船に積んで初めて賃金が出る。穀物を残せば帰りの米は安くなるかもしれないが、今日の運び賃を失う。',
  '这季收下几担谷，眼下等钱用，才挑到埠头来卖。要是压下了谷价，一样的几担谷，换回的钱就少了。|You brought grain to the wharf because you need cash now. A lower price means less money home for the very same harvest.|現金が要るからこの収穫を河岸まで担いできた。値が下がれば同じ量を売っても持ち帰る金は減る。'
 ]
 const diff=ledger[role]-other[role]
 return <Frame title={n===0?'同一条船|One boat|同じ一隻':n===1?'留谷，还是放行|Keep the grain or let it go|穀物を残すか、船を出すか':'三笔账|Three accounts|三つの勘定'} kind="try" art="" at={[report,n===2?85:38]}
  scene={n!==2?<ScrollPrint art="grain" lens={'rice'+role} saveKey={'ricepos'+role} center={[.18,.53,.84][role]}>
    {[[14,63],[54,31],[86,48]].map(([x,y],i)=><Spot key={i} x={x} y={y} active={role===i} label={traders[i]} hit={()=>setChoice('actor',i)}/>)}
    <div className="crate-tag">{t(n===0?'选个人到埠头去|Choose a place at the wharf|河岸で一人を選ぶ':hold?'暂不装船|Loading halted|積み込み中止':'照常装船|Loading|積み込み')}</div>
   </ScrollPrint>:
   <div className="accounts">
    <div className="pano-head"><span>{t('埠头　/　假定账目|Wharf · model accounts|河岸・仮の勘定')}</span><strong>{t('以文计|Cash coins|単位・文')}</strong></div>
    <div className="accounts-sheet">
     <div className="acct-row"><span/><span className={!hold?'hot-col':''}>{t('开船|Sail|出船')}</span><span className={hold?'hot-col':''}>{t('拦船|Stop|止める')}</span></div>
     {traders.map((k,i)=><button key={k} className="acct-row" aria-pressed={role===i} onClick={()=>setChoice('actor',i)}><span>{t(k)}</span>{[false,true].map(open=><b key={+open} className={hold===open?'hot-col':''}>{account(i,open)}</b>)}</button>)}
    </div>
    <div className="undercut">{t('买米支出为负，卖谷收入和运费为正。各列只记这三笔收支。|Minus is money spent. Plus is money received. Three transactions only.|支出は負、収入は正。この三つの出入りだけを示す。')}</div>
   </div>}>
   {n===0&&<p>{t('贫农拦谷出境，报告写谷价大减。且把自己放在埠头，替三个人各站一会儿。|The report says prices fell sharply when poor peasants stopped exports from the district. Stand for a moment in each of three places at the wharf.|貧農が穀物の県外搬出を止めると価格が急落した、と報告は記す。河岸の三人の立場に順に立ってみる。')}</p>}
   {n!==1&&<Choice id="actor" labels={traders}/>}
   {n!==2&&<p className="answer"><strong>{t(traders[role])}　</strong>{t(reasons[role])}</p>}
   {n===0?<><p className="aside">{t('三人是合成角色。原文说拦的是地主富农的谷米。这里另让一个小户卖谷，试算本地跌价会波及哪些人。|These roles are imagined. The report concerns landlords’ and rich peasants’ grain. A small seller is added to test the wider effects of a price fall.|三人は創作。報告で止めたのは地主と富農の穀物。地元の値下がりが小さな売り手にも及ぶと仮定した。')}</p><Step to={1}>{t('跟到跳板跟前|Go to the gangplank|渡し板の前へ')}</Step></>:<>
    {n===1&&<p>{t('约定一份粮，放行时本地卖三文，留下卖两文。装船的工钱由外运商付，船停则这一趟没有。|Assume the local price is three coins per ration if the boat sails and two if stopped. An outside shipper pays the loading fee only if it goes.|一口分の地元価格は出船なら三文、止めれば二文と仮定。積み賃は出船した時だけ外の荷主が払う。')}</p>}
    <Choice id="hold" labels={['开船|Let it sail|出船','拦船|Keep it here|止める']}/>
    {n===1?<Step to={2}>{t('收工算账|Settle up|勘定する')}</Step>:<>
     <div className="formula">
       <b>{t(traders[role])}　/　{flow}</b>
       {[false,true].map(deny=><div key={+deny} className={deny===hold?'chosen':''}><span>{t(deny?'拦船|Stopped|船を止める':'开船|Sailing|船を出す')}</span><b>{arithmetic(deny)} {money(market(deny,grain,freight)[role])}</b></div>)}
       <strong>{t(hold?'拦船比开船|Stopping instead of sailing|止めた場合の差':'开船比拦船|Sailing instead of stopping|出船した場合の差')}　{t(role===0?diff>0?'少花|saves|支出減':'多花|costs an extra|支出増':diff>0?'多得|earns an extra|収入増':'少得|loses|収入減')} {Math.abs(diff)} {money(diff)}</strong>
     </div>
     <label className="amount">{t('买卖粮食的份数|Rations traded|売買する口数')} <b>{grain}</b><input type="range" min="1" max="5" value={grain} onChange={e=>setChoice('grain',+e.target.value)}/></label>
     <label className="amount">{t('装船这趟的脚钱|Fee if loaded|積み賃')} <b>{freight}</b><input type="range" min="1" max="4" value={freight} onChange={e=>setChoice('wage',+e.target.value)}/></label>
     <p className="aside">{t('三文、两文、份数和脚钱都是假设。原文另举春冬两季谷价，不能拿来当作同一天开船和拦船的差价。|All amounts are hypothetical. The spring and winter prices in §86 cannot measure the effect of one sailing on one day.|価格、口数、運び賃はすべて仮定。第86段の春と冬の価格差を同じ日の出船の効果にはできない。')}</p>
     <Passage n={38}>{t('回看拦谷的记载|Read about the ban|搬出禁止の記述')}</Passage>
    </>}
   </>}
  </Frame>
}
function Hall(){
 const {t,route:{cue:n},choice,seek,setChoice}=useInk()
 const bonds=['政权|State|政権','族权|Clan|族権','神权|Religion|神権','夫权|Husband|夫権']
 const cut=safe(choice('bond',1),0,3)
 return <Frame title={['席摆在里头|A feast within|内には宴席','白果的女子|Women of Baiguo|白果の女性たち','四条绳索|Four bonds|四本の縄'][n]} art={n?'seated':'doorway'} position="42%"
  scene={!n?<Gate/>:n===1?<button className="glass" onClick={()=>seek(2)}>{t('从酒桌看到四种权力|Four powers at the table|食卓から四つの権力へ')}<ArrowRight/></button>:
  <div className="knots">{bonds.map((x,i)=><button key={i} onClick={()=>setChoice('bond',i)} aria-pressed={i===cut}>
    <span>{t(x)}</span><i/><b>{t(['县署、都团|County and district|県と都団','族长、家长|Elders and kin|族長と家長','庙宇、祭祀|Temple and rite|寺廟と祭祀','家里的主张|Voice at home|家庭の発言権'][i])}</b>
  </button>)}</div>}>
  {!n?<><p>{t('族里摆酒，男子坐了两边。照老例，女子同穷人连祠堂的门也不能进来吃这一餐。|The men have taken their places at the clan feast. Custom barred women and the poor from coming into the ancestral hall to dine.|一族の宴で男たちが両側に座っている。昔のしきたりでは女と貧しい者は祠堂に入ってこの膳につくこともできなかった。')}</p>
    <p>{t('门里是同族，门外也是同族。隔开他们的这一道门槛，由族里有权的人看守了多年。|People of the same clan stood on both sides of that threshold. Those in charge of clan affairs had long decided who could cross it.|内も外も同族である。長い間、一族の実権を握る者がこの敷居をまたげる者を決めてきた。')}</p>
    <p className="aside">{t('向上拖动门框，或点画面跟她们进去。|Drag up or tap to enter with them.|上に引くか画面を押して中へ。')}</p></>:
   n===1?<><Quote words="衡山白果地方的女子们，结队拥入祠堂，一屁股坐下便吃酒，族尊老爷们只好听她们的便。|At Baiguo in Hengshan the women marched into the hall in a body, plumped themselves down and started feasting. The venerable gentlemen of the clan had to let them have their way.|衡山の白果では、女性たちが連れ立って祠堂に押し入り、どっかと座るなり酒盛りを始めた。一族のご立派な長老たちも、好きにさせておくほかなかった。"/>
     <p>{t('一个人进来，原可赶出去。结队来，坐下就吃，老规矩便在一张桌上破了。|One person might have been turned away. The women came together, sat down to eat, and broke a rule at a single table.|一人なら追い出せたかもしれない。皆で入り座って食べた。古いしきたりがその食卓で破れた。')}</p>
     <p className="aside">{t('下文另写一批贫农闯席，只说是“又有一处地方”。两件事分开读。|The report next describes poor peasants entering a feast elsewhere. It does not place that episode in Baiguo.|次の貧農が宴席に入る話は別の場所である。白果とは書かれていない。')}</p>
   </>:<>
    <p>{t('毛泽东把束缚农民的权力分作四项。入席破的是族规。出了祠门，还有别的绳索。|Mao distinguished four powers binding peasants. The feast broke a clan rule. Beyond the threshold other bonds remained.|毛沢東は農民を縛る権力を四つに分けた。宴席で破ったのは一族の掟。外にはまだほかの縄がある。')}</p>
    <Choice id="bond" labels={bonds} initial={1}/>
    <p>{t(['乡里的都团可以派捐、拿人。作者把地主政权看作其余几种权力的基干。|District authorities could levy charges and arrest people. Mao saw the landlords’ political power as the foundation of the others.|都団は課税も逮捕もできた。毛沢東は地主の政治権力を他の権力の根幹と考えた。','从宗祠、支祠到家长，层层有管事的人。管席面的人，也管祠款。办夜学，争的就是这笔钱。|Authority ran from the main clan hall through its branches down to the family head. Clan funds came under dispute when villagers opened night schools.|宗祠から分家の祠堂、家長へと支配が続く。夜学を開くとき、一族の金をめぐって争いになった。','庙里供着菩萨，庙还有产业。有人主张拿庙产办学校，也有老农从火里抢救神像。|Temples held property as well as images. Some wanted temple assets for schools. An old farmer saved two figures from destruction.|寺廟には神像も財産もある。財産を学校に回そうとした人も、壊されそうな像を救った老農もいた。','报告说，贫农妇女参加劳动多，家里的事往往也更说得上话。作者自己说，这时的变化还在开始。|In Mao’s account, women of poor families did more work outside the home and often had more say within it. He called the changes a beginning.|報告では貧農の女性ほど労働に加わり、家事の決定にも発言できたという。著者も変化はまだ始まりだと述べた。'][cut])}</p>
   </>}
 </Frame>
}
function Night(){
 const {t,choice,setChoice,route:{cue:n},seek}=useInk()
 const study=choice('booktopic'),fund=safe(choice('fund',1),0,2),voice=choice('altar')
 return <Frame title={['读书和讨厌学堂|Reading, but in whose school?|学ぶことと学校嫌い','祠款的两张用单|Two claims on one fund|一つの資金、二つの用途','庙里的两尊小像|Two figures|二つの像'][n]}
 position="42%" scene={n===1?<div className="fund-sheet">
    <div className="pano-head"><span>{t(fund?'祠款去向　/　报告记载|Clan funds · Reported|祠堂の資金・報告書':'祠款去向　/　假设|Clan funds · Hypothetical|祠堂の資金・仮定')}</span></div>
    {['县教育局 · 国民学校|County · Public school|県教育局・国民学校','农民 · 夜学|Peasants · Night school|農民・夜学'].map((row,k)=><div key={k} className="fund-claim"><b>{t(row)}</b><span>{t(fund===1?'若干，数未载|Share unknown|一部・金額不詳':k===fund/2?'全数|All|全額':'未得|None|なし')}</span></div>)}
   </div>:n===0?<button className="glass" onClick={()=>setChoice('booktopic',+!study)}>{t(study?'再看旧课本|Old primer|古い教科書へ':'换一本课本|Change the primer|教科書を替える')}<ArrowRight/></button>:undefined} kind={n===1?'try':'read'}>
   {!n?<><p>{t('从前读书的人，见农民不喜欢新式学堂，便说他们不对。毛泽东也这样想过。他后来在乡下住了半年，改了口。|Students saw villagers dislike the new schools and blamed them. Mao had thought so too. After half a year in the countryside, he changed his mind.|農民が新式の学校を嫌うのを見て学生は農民を責めた。毛沢東も同じだったが、農村に半年暮らして考えを改めた。')}</p>
    <Choice id="booktopic" labels={['城里的课本|City primer|町の教科書','村里的课本|Village primer|村の教科書']}/>
    <p>{t(study?'把修坝的工数、要出的谷数，写在纸上。学会写自己的名字，工簿里也就认得自己那一行。|Write the dam workdays and grain due on a sheet. Learn your name and you can find your entry in the work ledger.|堤の工数と出す穀物の量を紙に書く。自分の名を覚えれば、出役簿の自分の行が読める。':'书里说的尽是城里的东西，教员又瞧不起农民。宁肯送孩子上私塾，也不愿意进这所“洋学堂”。|The books dealt with the city and the teachers looked down on villagers. Some preferred sending children to a traditional tutor.|教科書は都会の話ばかりで、先生は農民を見下す。それなら私塾に通わせる方がよいと考える者もいた。')}</p>
    <p className="aside">{t('村里的课文据修塘一节拟写。报告没有附夜学校本。|The village exercise is imagined from the dam passage. The report includes no primer.|村の例文は堤の記述からの創作。夜学の教材は報告に添付されていない。')}</p>
   </>:n===1?<><p>{t('办学校要用钱。县教育局看中了祠款，农民也看中了祠款。都是开学堂，一个要办国民学校，一个要办夜学。|Schools cost money. The county education office and the villagers laid claim to the same clan funds. One wanted a public school, the other night classes.|学校には金が要る。県教育局と農民が同じ一族の公金に目を付けた。一方は国民学校、他方は夜学を開くためだ。')}</p>
    <Choice id="fund" initial={1} labels={['假设归县|Suppose county only|仮に県へ','两下分|Divide|分ける','夜学全得|Night only|夜学のみ']}/>
    <p className="answer">{t(['夜学还得另找经费。全数归县是试想的一条路。|The night school must find another source. This is a hypothetical allocation.|夜学は別の資金を探すことになる。全額を県に回すのは仮定。','各得若干。报告记有这样的结果，至于哪边多，没开数字。|Both sides got a share in some places. The report does not say how much.|いくらかずつ分けた所があった。どちらが多かったか、数字はない。','也有地方农民全得了。一笔公款换了经管的人，能坐到灯下来读书的人也就跟着换了。|In some places peasants obtained the entire fund. A change in who controlled the money changed who could study by lamplight.|農民が全額を得た地方もあった。公金を扱う者が替わると、灯の下で学ぶ顔ぶれも変わった。'][fund])}</p>
    <Write id="school" label="村里议款，我主张这样办|My proposal for the funds|私の考えた資金の使い道" rows={2}/>
    <Quote words="争议结果，各得若干，有些地方是农民全得了。|The disputes have generally ended with each side getting a share, though in some places the peasants have got it all.|争った結果、双方がいくらかずつ得たが、農民が全部取った所もある。"/>
   </>:<>
    <p>{t('争到庙产，事情又进了一层。主张提钱办学校的有，动手把神像烧了的也有。|The dispute reached temple property. Some proposed financing schools with it. Some went on to burn religious images.|争いは寺廟の財産に及んだ。それで学校を開こうという人もいれば、神像を焼いた人もいる。')}</p>
    <Choice id="altar" labels={['学生和农民|Students and farmers|学生と農民','一位老农|An older farmer|一人の老農']}/>
    <p>{t(voice?'东富寺有个老年农民抢下了两尊小像。他也在农民中间，却不肯看着人把包公老爷一并烧掉。|An older farmer at Dongfu Temple rescued two little images of Judge Bao. A peasant himself, he could not watch them burn.|東富寺で一人の老農が包公の小像二つを奪い返した。同じ農民でも焼かれるのを黙って見てはいなかった。':'据作者记，醴陵南区东富寺的神像多被学生和农民烧了。这件事在醴陵。妇女进祠堂吃酒，在衡山白果。|Mao reports that students and peasants burned most of the images at Dongfu Temple in southern Liling. This took place in a different county from the women’s feast at Baiguo.|報告では醴陵南区の東富寺で学生と農民が多くの神像を焼いた。女性たちが宴席に入った衡山白果とは別の県である。')}</p>
    {voice===1&&<Quote words="莫造孽！|Don’t commit a sin!|罰当たりなことをするな！"/>}
   </>}
 </Frame>
}
const chairs=['县长|Magistrate|県長','县农民协会|Peasants|県農民協会','县总工会|Unions|県労働組合','县商民协会|Merchants|県商民協会','县女界联合会|Women|県女性連合会','县教职员联合会|Teachers|県教職員連合会','县学生联合会|Students|県学生連合会','国民党县党部|KMT branch|国民党県党部']
function Office(){
 const {t,choice,route:{cue:n},setChoice}=useInk()
 const filed=choice('filed',1),old=choice('dutuan')
 return <Frame title={['乡里的衙门|Rule in the district|村の役所','县长请人开会|At the magistrate’s table|県長の会議','湘乡的禀帖|Petitions in Xiangxiang|湘郷の訴状'][n]} kind={n===2?'evidence':'read'} position="40%"
  at={[report,n===0?[43,49,88][old]:n===1?52:53]}
  scene={n===0?null:n===1?<div className="delegate-rail" role="list">
    {chairs.map((c,i)=><span key={i} role="listitem">{t(c)}</span>)}</div>:
    <div className="petitions"><div className="pano-head">{t('湘乡县署　·　承审员口述|County petitions · Clerk’s account|湘郷県庁・審理官の証言')}</div>
     <div className="sheets">{Array.from({length:60},(_,i)=><i key={i} style={{'--delay':(i*8)+'ms'} as CSSProperties} className={filed&&i>=4?i===4?'maybe':'empty':''}/>)}</div>
     <div className="signet"><strong>{filed?'4–5':'60'}</strong> {t('件 / 日|per day|件 / 日')}</div>
     <div className="flat-actions">{['没有农会时|Before|協会以前','有了农会后|After|協会以後'].map((x,i)=><button key={i} aria-pressed={filed===i} onClick={()=>setChoice('filed',i)}>{t(x)}</button>)}</div>
    </div>}>
   {!n?<><p>{t('总统、督军、县长，名位一个大似一个。到了乡下，农民切身碰到的，却是县下面那一级的都团。|President, military governor, magistrate. In the countryside a peasant dealt most directly with the district authorities beneath them.|大総統、督軍、県長。農村の人々が直接ぶつかるのは、その下の都団という地元組織だった。')}</p>
    <Choice id="dutuan" labels={['拿人|Arrest|逮捕','团防|Militia|民団','派捐|Levies|課税']}/>
    <p>{t(['一个都管辖上万乃至五六万人。乡绅把持的机关，自己可以抓人、关人、审人、罚人。|A district might cover ten to sixty thousand people. Bodies controlled by local gentry could arrest, imprison, try and punish people.|一つの都が一万から五、六万人を管轄した。郷紳の握る機関が自ら逮捕し、拘禁し、審理し、罰した。','团防局有枪。农民运动起来，湘潭、湘乡等地的地主武装大部倒向农会。宜章、临武等地却仍然敌对。|The local militia had rifles. In Xiangtan and Xiangxiang much of the landlords’ force sided with the associations. In Yizhang and Linwu it remained hostile.|民団には銃があった。湘潭、湘郷などでは地主の武装の多くが協会側へ移ったが、宜章や臨武ではなお敵対した。','按田亩派下来的捐，有些地方取消了，有些地方减轻了。至于政府收的税捐和军费负担，作者说当时还免不了。|Some local land levies disappeared or fell. Government taxes and the burden of military expenses remained, Mao noted.|面積に応じた地方の徴収金は廃止または軽減されたが、政府の税と軍費負担は当時なお免れなかったという。'][old])}</p>
    <MapLink/>
   </>:n===1?<><p>{t('同在这间县署里，县长召集了联合会议。报告列了七方面的代表。原先同衙门打交道的，如今有了席位。|The magistrate called joint meetings in the county office. Mao listed seven groups of representatives. Some who once petitioned the office now had a place at its table.|県長は同じ役所で合同会議を招集した。報告が挙げる代表は七団体。以前は役所に掛け合う側だった人々が席を得た。')}</p>
    <p>{t('会还是县长召集的。照报告的说法，四乡里旧日替县长撑腰的豪绅已经倒了，县长办起事来，便不能不听这些团体的意见。|The magistrate still convened the meeting. In Mao’s account the local gentry who had backed him had lost power. He now had to listen to the organisations at the table.|会議を招くのは相変わらず県長だ。だが毛によれば、県長の後ろ盾だった各地の有力者が力を失い、県長は席に着いた団体の意見を聞き入れざるを得なくなった。')}</p>
    <p className="aside">{t('这里只列到会各方。报告没有开出座次、人数和表决办法。|The report names the groups. It gives no seating order, head count or voting rules.|報告にあるのは出席団体の名で、席順、人数、採決方法の記載はない。')}</p>
   </>:<>
    <p>{t('承审员帮县长审案。他告诉毛泽东，从前平均一天收到六十件民刑禀帖，有了农会，只有四五件了。|The official assisting the magistrate with cases told Mao that an average of sixty civil and criminal petitions a day had fallen to four or five.|県長を補佐して審理する役人の話では、民刑事の訴状は一日平均六十件から四、五件に減った。')}</p>
    <Choice id="filed" initial={1} labels={['六十件|Sixty|六十件','四五件|Four or five|四、五件']}/>
    <p>{t(filed?'许多事改在农会里处理。县里少收的五十多张禀帖，有多少调解好了、多少无处再告，单看这个数目还分不出来。|Many cases moved to the associations. The missing petitions alone cannot tell us how many disputes were settled and how many people could no longer appeal.|多くは協会の扱いになった。減った五十余件のうち、解決したものと訴え先を失ったものは、この数字だけでは区別できない。':'禀帖是递到衙门的书面陈诉。六十是承审员所说的日均数，范围限于湘乡。|A petition was a written submission to the office. Sixty is the daily average the official recalled for Xiangxiang alone.|訴状は役所に出す書面。六十はこの役人が述べた湘郷一県の一日平均である。')}</p>
   </>}
 </Frame>
}
function Judgment(){
 const {t,route:{cue:n},choice,setChoice,open,enter}=useInk()
 const pole=choice('pole'),fine=safe(choice('penalties'),0,3)
 const clauses=[28,33,34,36],types=['清账|Audit|清算','游乡|Parade|引き回し','收监|Prison|投獄','处死|Execution|処刑']
 const list=['田租|Rent|小作料','办学|School|教育','县政|Government|県政','用刑|Punishment|処罰']
 const then=choice('after')
 return <Frame title={['两种说法|Two verdicts|二つの評判','从清账到处死|Accounts and lives|清算から処刑まで','“过分”一节|On “excess”|「行き過ぎ」の一節',then?'后来，门关了|Then the doors closed|その後、戸は閉じた':'十四件大事|Fourteen measures|十四の大事'][n]}
  kind="evidence" at={[report,n===1?clauses[fine]:n===3?95:n===2?14:12]} position={pole?'33%':'72%'}
  scene={n===0?<div className="two-voices">
    <button aria-pressed={!!pole} onClick={()=>setChoice('pole',1)}>{t('好得很|Very good|じつによい')}</button>
    <button aria-pressed={!pole} onClick={()=>setChoice('pole',0)}>{t('糟得很|Terrible|ひどい')}</button>
   </div>:n===1?<div className="voice-tags">{types.map((x,i)=><button key={i} aria-pressed={i===fine} onClick={()=>setChoice('penalties',i)}>{t(x)} <b>§ {clauses[i]+1}</b></button>)}</div>:
    n===3?<div className="voice-tags">{list.map((x,i)=><button key={i} onClick={()=>enter([2,6,7,8][i],[0,1,1,1][i])}>{t(x)}<ArrowUpRight/></button>)}</div>:null}>
   {n===0?<><p>{t('湖南的消息传到城里。毛泽东说，他从汉口、长沙绅士那里听来的，跟在五县听来的，许多恰恰相反。|News reached the cities. Mao wrote that much of what the gentry told him in Hankou and Changsha was the opposite of what he heard in the five counties.|町にうわさが届いた。漢口と長沙の郷紳から聞いた話は、五県で耳にした話と正反対のものが多かったと毛沢東は書く。')}</p>
    <Choice id="pole" labels={['长沙的议论|Town opinion|長沙の評判','作者的判断|Mao’s view|著者の判断']}/>
    {pole?<Quote words="国民革命需要一个大的农村变动。|Every revolutionary comrade must understand that the national revolution needs a great upheaval in the countryside.|革命の同志はみな、国民革命には農村の大変動が必要だと知っておかねばならない。"/>:<Quote words="从中层以上社会至国民党右派，无不一言以蔽之曰：“糟得很。”|Everyone from the middle and upper ranks of society to the Kuomintang Right summed it up in two words, “Simply terrible!”|社会の中層以上の人々から国民党右派に至るまで、誰もがひと言で「まったくひどい」と片づけた。"/>}
    <p>{t(pole?'作者认定，军阀、官吏的势力，在乡下有土豪劣绅撑着。要连根动摇，非得农民自己起来不可。|Mao argued that local strongmen and gentry sustained the power of warlords and officials. Only the peasants rising themselves could shake its foundations.|軍閥や官吏の力は村の土豪劣紳が支える。その根を揺るがすには農民自身が立ち上がらねばならない、と著者は論じた。':'原来管团防、经手公款的，如今有人得把账拿出来受查。这一转手，触着许多人的利害。|Some who once commanded militias and held public funds now had to submit their accounts. Many had a stake in that transfer of power.|民団や公金を握っていた者が今度は帳簿を取り調べられる。実権の移動が多くの利害に触れた。')}</p>
   </>:n===1?<><p>{t('在“政治上打击地主”这一节，列了好几种办法。各是各的事，不能串成一个人挨罚的经过。|The section on political action against landlords lists distinct practices. They were not successive punishments of a single person.|「政治面で地主に打撃を与える」の節には複数の手段が出てくる。一人に順に下した罰ではない。')}</p>
    <Choice id="penalties" labels={types}/>
    <p>{t(['地方公款经手不清，农民组织清算委员会，翻出旧账。作者说，看重的是揭出罪状，打掉乡绅的政治地位。|Peasants formed committees to examine local public funds. Mao considered exposing wrongdoing and stripping gentry of standing more important than recovering money.|農民が公金を調べる委員会をつくった。著者が重く見たのは金を取り返すこと以上に、不正を明るみに出し政治的地位を崩すことだった。','给人戴上纸扎的高帽子，用绳牵着游乡。报告说，有钱的人宁愿罚款。一场羞辱落在身上，钱交足了也赎不回来。|People were led through villages with ropes, wearing tall paper hats. Mao wrote that the wealthy often preferred fines. Money could not buy back a reputation.|紙の高い帽子をかぶせ、縄で村を引き回す。金持ちは罰金を望んだという。受けた屈辱を金で取り戻すことはできない。','过去绅士把农民送进县监狱，如今农民押了绅士去，要求县官治罪。监狱还在那里，送人进去的换了。|Where gentry once sent peasants to the county jail, peasants now took gentry there and demanded punishment. The same jail, with different accusers.|かつて郷紳が農民を入れた県の監獄に、今度は農民が郷紳を連れてきて処罰を求めた。監獄は同じでも訴える側が替わった。','报告分别记下了催促政府枪决、把人从监狱提出枪决和直接打死。作者肯定其威力。这几种情形的处置人和程序各异。|The report describes pressure for government executions, taking a prisoner out to shoot him, and killing without that process. Mao praised the impact. The actors and procedures differed.|政府に銃殺を迫る、獄から連れ出して銃殺する、直接打ち殺す。報告が効果を評価するこれらの例は、実行者も手続きも異なる。'][fine])}</p>
    <p className="aside">{t('下方“读原段”随所选办法换段。|The text link changes with the selected practice.|下の本文リンクは選択に従って変わる。')}</p>
    </>:n===2?<><p>{t('东家要加租，众人合力抵住。谈到怎样打倒绅权，毛泽东又往前走了一步。|Tenants resisted rent increases together. When it came to overthrowing gentry rule, Mao went further.|皆で小作料の値上げを押し返す。郷紳の支配を倒す段になると、毛沢東はさらに踏み込んだ。')}</p>
     <Quote words="质言之，每个农村都必须造成一个短时期的恐怖现象，非如此决不能镇压农村反革命派的活动，决不能打倒绅权。|To put it plainly, there must be a brief reign of terror in every village. There is no other way to suppress the activities of the counter-revolutionaries in the countryside or to overthrow the power of the gentry.|端的に言えば、どの村にも短期間、恐怖の空気をつくりだす必要がある。そうしなければ農村の反革命派の活動を抑えることも、郷紳の権力を打ち倒すこともできない。"/>
     <Passage n={36}>{t('核对处死的几例|Check the cases of killing|処刑の事例を確かめる')}</Passage>
     <Write id="rentjudge" label="抵制加租，我的看法|My view on resisting rent increases|小作料の値上げへの抵抗について" rows={2}/>
     <Write id="penalty" label="处死一人，证据和手续，我的看法或疑问|Taking a life, the evidence and the procedure. My view or doubts|人命を奪うことと証拠や手続きについての意見と疑問" rows={2}/>
   </>:<>
    <Choice id="after" labels={['三月 · 报告写成|March · Report|三月・報告','五月至六月|May–June|五、六月']}/>
    {then?<><p>{t('五月二十一日，长沙驻军袭击省农民协会等机关。六月，衡山柴山洲农民银行停业。当地人拿来周转的布币，背后原有一家能开门兑钱的银行。|On 21 May troops in Changsha attacked the provincial peasant association and other organisations. In June the farmers’ bank at Chaishanzhou, Hengshan, closed. A bank able to redeem the local cloth notes had stood behind them.|五月二十一日、長沙の駐屯軍が省農民協会などを襲撃した。六月には衡山の柴山洲農民銀行が営業を停止。それまで地域の布幣を引き換える銀行があった。')}</p>
     <p className="aside">{t('两处另有记载。不能据此认定系同一支部队所为。这些事在三月写成的报告之后。|Separate sources cover the two places. They do not establish action by the same unit. Both events followed the March report.|別々の記録による。同じ部隊の行動とは断定できない。いずれも三月の報告の後の出来事。')}</p>
     <MapLink>{t('查五月至六月的时局|Find the map for May–June|五、六月の地図へ')}</MapLink></>:<>
     <p>{t('交租、雇工、收税、断案、吃酒、读书，原来分散在各家的事，办起来都触到乡里的权力。到这里，再从头读十四件事，哪一件动了钱粮，哪一件动了管钱粮的人，就看得清楚些了。|Rent, wages, taxes, lawsuits, a meal and a lesson all touched the way a village was governed. Reread the fourteen measures and trace the changes in money and grain, then in the people who handled them.|小作料、雇用、徴税、裁判、酒宴、学問。家々のことがいずれも村の権力に触れた。十四項を読み直し、銭や穀物の動きと、それを扱う人の変化を追う。')}</p>
     <Quote at={[report,95]} words="嘴里天天说“唤起民众”，民众起来了又害怕得要死，这和叶公好龙〔27〕有什么两样！|They talk every day of “rousing the masses”, and when the masses rise, they are scared to death. How does that differ from Lord Ye’s love of dragons〔27〕?|毎日、口では「民衆を奮い立たせよ」と言いながら、民衆が立ち上がると死ぬほど怖がる。これでは、竜が好きだと言っていた葉公〔27〕とどこが違うのか！"/></>}
    <button className="action" onClick={()=>open('fourteen')}>{t('展开十四件大事|Open all fourteen measures|十四項を開く')} <ArrowRight/></button>
   </>}
 </Frame>
}
export function Hunan(){
 const {visit}=useInk()
 switch(visit.id){
  case 'salt':return <Salt/>
  case 'valley':return <Valley/>
  case 'march':return <March/>
  case 'rice':return <Wharf/>
  case 'hall':return <Hall/>
  case 'school':return <Night/>
  case 'office':return <Office/>
  default:return <Judgment/>
 }
}
