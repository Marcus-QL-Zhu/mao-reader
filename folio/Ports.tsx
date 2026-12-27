import {useEffect,useLayoutEffect,useRef,type CSSProperties} from 'react'
import {ArrowDown,ArrowLeftRight,ArrowRight,ArrowUp,ArrowUpRight,ChevronRight,CornerDownRight,Check,Repeat2,RotateCcw,Stamp,Waypoints} from 'lucide-react'
import {Choice,Frame,Quote,Passage,MapLink,Step,Cite,Write} from './Frame'
import {WallMap,atlasChoice,ProofNote,InkDesk,CalendarTag} from './Furniture'
import {Proof} from './Proof'
import {useInk,plate} from './model'
import {report,trail,safe,type Words} from './catalog'
import {audio} from './sound'
const termLabels=['开头一句|Opening|冒頭の一句','两种人|Two classes|二つの階級']
function Types(){
 const {t,choice,setChoice}=useInk()
 const k=choice('sorts')
 return <InkDesk heading="共产党宣言　 /　The Communist Manifesto　 /　共産党宣言" footer={t('节取三种译本，今字重排。中文用简体。|Three translations, reset in modern type. Simplified Chinese.|三つの訳から抜粋し、現代活字で組み直した。中国語は簡体字。')}>
   <div className="sort-cases">
   {[['1888','English','en'],['1906','日本語','ja'],['1920','中文','zh-CN']].map(([y,l,lang],i)=>
    <button key={y} onClick={()=>setChoice('sorts',+!k)} className="type-bed" lang={lang} aria-label={t(termLabels[+!k])}>
     <span>{y}<small>{l}</small></span>
     <strong key={+k}>{[
      k?<>Bourgeois <i>/</i> Proletarian</>:<>A <em>spectre</em> is haunting Europe</>,
      k?<><em>紳士</em>・平民</>:<>一個の<em>怪物</em>欧州を徘徊す。</>,
      k?<><em>有产者</em>・无产者</>:<>有一个<em>怪物</em>，在欧洲徘徊着</>
     ][i]}</strong>
    </button>)}
   </div>
 </InkDesk>
}
export function Print(){
 const {t,choice,setChoice,route:{cue:n}}=useInk()
 const key=safe(choice('publisher'),0,2),proof=choice('galley'),k=choice('sorts')
 const empire=choice('empire')===1
 const period=empire?'nov31':'print',gis='pressmap'+period
 const first=empire?'japan':'jptw'
 const {group}=atlasChoice(period,gis,first,choice(gis,-1))
 const characters=['办报人|Publishers|発行人','日本友人|A supporter|日本の友人','留学生|Students|留学生']
 if(!n)return <Frame title="东京印的中国报|Printed in Tokyo|東京で刷る中国の雑誌" position="59%" kind="evidence"
   scene={!proof?<button className="glass" onClick={()=>setChoice('galley',1)}>{t('上墨，试印报头|Ink the title|題字を刷る')}<Stamp/></button>:
    <Proof name="imprint" action="向下滚印|Roll down to print|下へ刷る">
     <div className="minbao" lang="zh-CN"><div><span>東　京</span><span>一九〇五</span></div><strong>民報</strong><span>中國同盟會</span></div>
    </Proof>}>
   <p>{t('从湖南往前翻二十二年。清朝还在，孙中山、黄兴等人已在东京结成中国同盟会，主张推翻清政府，建立共和国。同年，《民报》在东京出刊。|Turn back twenty-two years. The Qing still ruled China. In Tokyo, Sun Yat-sen, Huang Xing and others formed the Tongmenghui to overthrow the dynasty and establish a republic. Their journal Minbao appeared that year.|湖南の調査から二十二年さかのぼる。中国では清朝の時代。孫文や黄興らは清を倒し共和国を建てるため、東京で中国同盟会を結成した。同年、機関誌『民報』が東京で創刊された。')}</p>
   <Choice id="publisher" labels={characters}/>
   <p>{t([
     '东京的中国留学生，在日本就能读到中国人写的时论。办报的人在海外，议论的是本国要立什么政权。',
     '宫崎滔天帮助中国革命者联络。一个日本人尽力相助，并不能代日本政府说话。',
     '同一年，日本政府颁布管理清国留学生的规定。学生起来反对，有的罢课，有的回了国。'
   ][key]+'|'+[
     'Students from China could read political arguments in their own language in Tokyo. A journal issued abroad addressed the future government of their country.',
     'Miyazaki Tōten helped put Chinese revolutionaries in touch. He could lend them his support. He could not speak for Japan’s government.',
     'That same year Japan issued regulations for students from Qing China. Some protested by boycotting classes, others by going home.'
   ][key]+'|'+[
     '中国からの留学生は東京で、中国人の書いた時論を母語で読めた。国外で本国の政治を論じたのである。',
     '宮崎滔天は中国の革命家どうしの連絡を助けた。一個人による支援を日本政府の立場と混同することはできない。',
     '同じ年、日本政府は清国留学生に関する取締規則を出した。留学生は反発し、授業をボイコットしたり帰国したりした。'
   ][key])}</p>
   <button className="inline-ref" onClick={()=>setChoice('galley',+!proof)}>{proof?<RotateCcw/>:<Stamp/>}{t(proof?'看印刷所全景|View the print shop|印刷所の全景':'动手印一张|Pull a proof|試し刷り')}</button>
   <p className="aside">{t('试印用现代字样，版式为创作。下引《毛选》编者注，讲的是当年的留学风潮。|The proof is a design study. The note in the Selected Works describes students going abroad.|試し刷りの版面は創作。下の『選集』の編注は当時の留学熱について述べる。')}</p>
  </Frame>
 if(n===1)return <Frame title="铅字换了两个|A change of type|活字を替える" kind="evidence" art="" scene={<Types/>}>
   <p>{t('另有一条路。幸德秋水、堺利彦在一九〇四年发表《共产党宣言》日译，一九〇六年又出一版。一九二〇年，陈望道译的中文全本在上海出版。|Socialist writing took another route. Kōtoku Shūsui and Sakai Toshihiko published a Japanese Manifesto in 1904 and again in 1906. Chen Wangdao’s complete Chinese translation appeared in Shanghai in 1920.|もう一つの道があった。幸徳秋水と堺利彦は一九〇四年に『共産党宣言』の邦訳を発表し、〇六年に別の版を出した。陳望道の中国語全訳は二〇年に上海で刊行された。')}</p>
   <Choice id="sorts" labels={termLabels}/>
   <p className="answer">{t(k?'叫一声绅士，想的是那人在当地的身份。说他是有产者，便得查他有何产业。换了两个名词，划分人的法子跟着变了。|“Gentleman” and “commoner” suggest social standing. “Those with property” and “those without” send you to the accounts. A change of nouns alters the line between people.|「紳士」と「平民」なら身分を連想する。「有産者」と「無産者」なら財産を調べる。訳語を替えると人を分ける基準も違ってくる。':'两个译本开头都印着“怪物”。英文本用的是 spectre，近于“幽灵”。照其中一个词去想，现到眼前的东西也跟着变了。|The Japanese and Chinese openings share 怪物, a monster. The English “spectre” suggests a ghost. The word changes the figure that comes to mind.|日中の訳はともに「怪物」。英語の spectre は幽霊に近い。言葉が替わるだけで、目に浮かぶ姿も違う。')}</p>
   <p className="aside">{t('陈望道参看过英、日译本。研究者据回忆和多处异文，推定日译一九〇六年本为主要底本。这几个字单独作不得凭据。|Chen consulted English and Japanese texts. Scholars draw on recollections and many variants to identify the 1906 edition as his likely main source. These few words alone cannot establish that.|陳は英訳も参照した。回想や多数の異同から一九〇六年版を主な底本と推定する研究がある。この数語だけでは確定できない。')}</p>
   <Cite k="manifestoStudy"/>
  </Frame>
 return <Frame title="书船与军舰|Books and warships|書物と軍艦" art="" kind="evidence" scene={<WallMap period={period} name={gis} initial={first} caption="书社往来用虚线。蓝色表示日本殖民机构和军队。|Dashes link publishers. Blue marks Japanese colonial and military power.|破線は書物の交流。青は日本の植民地機関と軍。"/>}>
   <p>{t('《民报》创刊那年，日本统治台湾已经十年。一九一〇年，日本吞并朝鲜。等到一九三一年九月十八日，日本关东军又进攻沈阳。|When Minbao appeared, Taiwan had been under Japanese colonial rule for ten years. Japan annexed Korea in 1910. On 18 September 1931 its Kwantung Army attacked Shenyang.|『民報』の創刊時、台湾はすでに十年にわたって日本の植民地支配下にあった。一九一〇年には韓国を併合。三一年九月十八日、日本の関東軍は瀋陽を攻撃した。')}</p>
   <Choice id="empire" labels={['1905–20','1931.11']}/>
   <h3>{t(group.name)}</h3><p className="answer">{t(group.fact)}</p>
   <p className="aside">{t('留学生办报的年月，也正是台湾人受殖民统治的年月。把两地的日历合拢来读。|Chinese students were publishing in Tokyo while Taiwanese people lived under colonial rule. Read the two calendars together.|東京で留学生が出版していた時、台湾の人々は植民地支配下にいた。二つの暦を重ねて読む。')}</p>
  </Frame>
}

// The sound and the spindles stop together. No number of actual workers is implied.
function Spindles({still}:{still:number}){
 const {t,setChoice}=useInk()
 return <InkDesk heading="纱厂 · 停工试演|Spinning mill · model|紡績工場・仮の操業" footer={t('一排锭子示意一组工人，排数不作统计。|One row for each group. The number is illustrative.|一列を一組の工員に見立てた。列数は仮定。')}>
  <button className="spindles" onClick={()=>setChoice('strike',(still+1)%3)} aria-label={t('增减停工人数|Change strike participation|参加する範囲を替える')}>
   <svg viewBox="0 0 700 406" aria-hidden="true">
    {[0,1,2,3,4].map(row=>{
      const halt=still===2||still===1&&row===0
      return <g key={row} transform={'translate(20 '+(row*79+8)+')'} data-still={!!halt}>
       <path d="M0 67H656M0 5H656" stroke="#b9925f" strokeWidth="2"/>
       {Array.from({length:13},(_,col)=>{
        const x=26+col*50
        return <g key={col} transform={'translate('+x+' 6)'}>
         <path d="M-1 0L-1 61" stroke="#a48058" strokeWidth="3"/>
         <path d="M-4 8L-13 50L-10 54H10L13 50L4 8Z" fill={halt?'#ce4b2a':'#e3ca9e'} stroke="#3a2622" strokeWidth=".9"/>
         <path d="M0 -2L-4 14L8 18L-7 22L9 27L-9 34L10 39L-9 43L-4 50" stroke={halt?'#f28867':'#704f36'} fill="none" strokeWidth="2.6" strokeDasharray="6 3" className="spool" style={{animationDelay:-col*.087+'s'}}/>
         <path d="M-12 55H12" stroke="#ccb284" strokeWidth="5"/>
        </g>
       })}
      </g>
    })}
   </svg>
   <span>{t(['照旧开工|At work|操業中','一处停工|One group out|一組が停止','各处同停|All out|一斉停止'][still])}<Repeat2/></span>
  </button>
 </InkDesk>
}
const address=['厂方|Mill|工場側','工部局|Council|工部局','中国政府|Beijing|中国政府','工友|Co-workers|仲間']
const reply=[
 '厂里能出面交涉工钱、开工和厂内的事。南京路上巡捕开枪，巡捕却不归厂主管。|The owners can negotiate over pay, shifts and events inside the mill. They do not command the police on Nanjing Road.|賃金や操業、工場内のことなら工場側と交渉できる。だが南京路の警察は工場主の指揮下にない。',
 '工部局管公共租界的行政，也管巡捕。控告巡捕的信，仍旧送到管巡捕的机关。|The Municipal Council administered the settlement and controlled its police. You have given your complaint to the very authority in charge of the force.|工部局は共同租界の行政と警察を管轄する。警察を訴える手紙は、その警察を指揮する機関に届いた。',
 '信送到北京，成了外交上的交涉。六月二十六日，中方要求收回会审公廨，要求华人参加工部局和纳税人会议。开出条件，离办到还有一段路。|In Beijing it becomes a diplomatic matter. On 26 June China demanded the return of the Mixed Court and Chinese representation on the council and at ratepayers’ meetings. These were demands.|北京では外交交渉となる。六月二十六日、中国側は会審公廨の返還と、工部局と納税者会議への中国人の参加を求めた。まだ要求の段階だった。',
 '信在两班人中间传看。要叫厂主不能照旧开工，单少一个人还不成。下了班，家里还在等你拿工钱买米。|Your letter passes from one shift to another. One absence will barely affect the mill. At home the family is counting on your pay for rice.|手紙を交替の仲間に回す。一人が抜けても工場は動く。家では賃金で米を買うのを待っている。'
]
function LetterBox({recipient}:{recipient:number}){
 const {t,setChoice}=useInk()
 return <InkDesk heading="南京路　·　五月三十日|Nanjing Road · 30 May|南京路・五月三十日" footer={t('递信为设例。点击收信人，比较四条路。|An imagined petition. Pick its recipient.|手紙は創作。宛先を替えて比べる。')}>
   <div className="airmail">
     <small>{t('沪西工人　呈|From a mill worker|上海の工員より')}</small>
     <b>{t(['内外棉厂方|Mill management|内外綿の経営者','上海公共租界工部局|Shanghai Municipal Council|上海共同租界工部局','北京政府外交部|Foreign Ministry, Beijing|北京政府外交部','两班同工|Both shifts|両番の工員'][recipient])}</b>
     <div>{t('五月十五日　厂内|15 May　Mill|五月十五日　工場内')}<br/>{t('五月三十日　街上|30 May　Street|五月三十日　街頭')}</div>
   </div>
   <nav className="address-line">{address.map((x,i)=><button key={i} onClick={()=>setChoice('recipient',i)} aria-pressed={i===recipient}>{t(x)}</button>)}</nav>
 </InkDesk>
}
export function Mill(){
 const {t,choice,setChoice,route:{cue:n}}=useInk()
 const k=safe(choice('recipient',1),0,3),still=safe(choice('strike'),0,2)
 useEffect(()=>{audio.worker(n===2?still:0);return ()=>audio.worker(0)},[n,still])
 if(!n)return <Frame title="五月十五日|The fifteenth of May|五月十五日" position="45%"
    scene={<CalendarTag time="05.15">{t('沪西　内外棉七厂|West Shanghai · Mill No. 7|滬西・内外綿第七工場')}</CalendarTag>}>
    <p>{t('一九二五年，上海。棉纱从锭子上牵过来，一锭挨一锭，一排接一排。吃饭靠双手的工人，照班次集中在一个厂里。厂在中国，资本是日本的。|Shanghai, 1925. Cotton threads pass through row after row of spindles. The people who live by their hands come together by shift. The mill is in China. Its owners are Japanese.|一九二五年の上海。幾列もの紡錘に綿糸が掛かっている。手の働きで暮らす工員が交替で一つの工場に集まる。工場は中国にあり、資本は日本のものだった。')}</p>
    <p>{t('五月十五日，日商内外棉七厂的工人顾正红，在劳资冲突中遭日方人员枪击，伤重身亡。学生上街声援工人。|On 15 May Japanese personnel shot Gu Zhenghong, a worker at Naigai Wata Mill No. 7, during a labour dispute. He died of his wounds. Students took to the streets in support of the workers.|五月十五日、日系の内外綿第七工場で、労働争議のさなかに工員の顧正紅が日本側の者に撃たれ、傷がもとで死亡した。学生は労働者を支援して街頭に出た。')}</p>
    <Step to={1}>{t('跟到南京路|On to Nanjing Road|南京路へ')}</Step>
    <p className="aside">{t('本幕引《毛选》第一卷编者注〔9〕。|See editorial note 9 in volume I.|第一巻の編注〔9〕参照。')}</p>
   </Frame>
 if(n===1)return <Frame title="五月三十日|The thirtieth of May|五月三十日" kind="evidence" art="" scene={<LetterBox recipient={k}/>}>
   <p className="aside">{t('这里借一九三九年合写的课本《中国革命和中国共产党》，回看十四年前上海租界里的一桩事。|A look back from 1939. The textbook The Chinese Revolution and the Chinese Communist Party, written by Mao and others, helps explain who held power here fourteen years earlier.|一九三九年に毛らが書いた教科書『中国革命と中国共産党』を手がかりに、十四年前の上海の租界を振り返る。')}</p>
   <p>{t('一九二五年五月十五日，日资纱厂的工人顾正红中枪，学生上街声援。半个月后，公共租界的巡捕逮捕了作街头演说的学生。群众到南京路老闸巡捕房要人，巡捕向群众开了枪。租界在上海，巡捕听命于外国人把持的工部局。|On 15 May 1925, a worker named Gu Zhenghong was shot at a Japanese-owned mill. Students rallied in support. Two weeks later settlement police arrested students speaking in the streets. A crowd demanded their release outside Laozha police station on Nanjing Road. Police fired into the crowd. They answered to the foreign-controlled Municipal Council of Shanghai’s International Settlement.|一九二五年五月十五日、日系紡績工場の工員、顧正紅が撃たれ、学生が街頭で支援に立った。半月後、共同租界の警察が街頭演説中の学生を逮捕した。南京路の老閘警察署前で釈放を求める群衆に警察が発砲した。この警察を指揮したのは外国人が支配する工部局だった。')}</p>
   <Passage id="v2-23" n={173}>{t('编注〔31〕 · 老闸巡捕房门前|Note 31 · At Laozha police station|注〔31〕　老閘警察署の前で')}</Passage>
   <h3>{t('沪西工人四处投书（设例）|Where could a mill worker appeal? (Illustration)|滬西の工員の訴え先（仮定）')}</h3>
   <Choice id="recipient" labels={address} initial={1}/>
   <p className="answer">{t(reply[k])}</p>
   {k===2?<><p className="aside">{t('会审公廨是租界内的审判机关。|The Mixed Court heard cases in the settlement.|会審公廨は租界内の裁判機関。')}</p><Cite k="demands"/></>:<Cite k={k===0?'factory':k===1?'shanghai25':'may30'}/>}
  </Frame>
 return <Frame title="一停都停|When the mill stops|一斉に止まる" kind="try" art="" scene={<Spindles still={still}/>}>
   <p>{t('厂里把几百双手集中在一起，也叫这几百双手有了合起来停工的可能。|The mill brings hundreds of pairs of hands together. Once together, those hands can stop work together.|工場は何百人もの手を一か所に集めた。その手をいっせいに休めることもできるようになった。')}</p>
   <Choice id="strike" labels={['开工|At work|操業中','一组停|One group|一組が停止','同停|All out|一斉停止']}/>
   <p>{t(['纱一锭一锭地出来。工人指着工钱，厂主指着出纱。|Yarn comes off the spindles. The workers depend on pay, the owners on output.|糸ができていく。工員には賃金、工場主には製品が要る。','这里一排歇下来，那边几排还转。先停的人，家里先得另想法子买米。|One row stops, others keep turning. The first workers out have to find another way to buy rice.|一列が止まり、ほかの列は回っている。先に休んだ家から米代に困る。','全厂停下来，厂主没纱卖，工人也没工钱买米。工友能接济几天？再看乡下，半自耕农靠自己的田，一年也短了约半年的口粮。毛泽东请党内只看工厂或只看国民党的人，把这些人也算进去。|All the spindles stop. The owner has no yarn to sell. The workers have no wages to buy rice. How long can they help one another? In the countryside a family farming its own small plot might lack half a year’s grain. Mao asked colleagues looking to urban labour or to the Nationalists to reckon with these families too.|工場主には売る糸がなく、工員には米を買う賃金がない。仲間で何日支え合えるか。農村では、自分の田だけでは半年分の食糧が足りない半自作農がいた。都市の労働者か国民党にだけ目を向ける党員に、毛はこうした農家のことも考えるよう求めた。'][still])}</p>
   <p>{t('把眼光再移到一家华商纱厂。厂主吃过外资的亏，工人要抵制外货，他也许肯一道干。工人要罢工、要加工钱，他还肯一道干吗？这是拿本文论民族资产阶级的一段来设想。|Now imagine a Chinese mill owner losing orders to foreign firms. He might join a boycott of imported goods. How would he respond to a strike for higher wages at his own mill? The example draws on Mao’s account of the national bourgeoisie.|今度は外国資本に注文を奪われた中国人の工場主を考える。外国製品の不買には賛成しても、自分の工場で賃上げを求めるストが起きたらどうか。民族資産階級を論じた段から考えた例である。')}</p>
   <Passage id="v1-01" n={3}>{t('厂主的两种态度|Where the mill owner might stand|工場主の二つの態度')}</Passage>
   <Passage id="v1-01" n={5}>{t('再查乡下的半自耕农|What a part-owner farmer lacked|半自作農の暮らし')}</Passage>
   <Quote words="他们所以能如此，第一个原因是集中。|What gives the workers this strength? First, their concentration.|なぜこれだけの力があるのか。第一に、集中しているからである。"/>
   <p className="aside">{t('原文说到上海、香港两处大罢工。停机演示只说明集中生产的关系，实际停工经过与救济另须查证。|Mao cites strikes in Shanghai and Hong Kong. The model explains concentration. It does not reconstruct shifts or relief payments.|本文は上海と香港のストに触れる。図は集中生産の関係を示す例で、当日の操業や救済を再現したものではない。')}</p>
  </Frame>
}

const stores=['食盐|Salt|塩','布和药|Cloth & medicine|布と薬','木材和茶油|Wood & tea oil|木材と茶油']
function Goods({k}:{k:number}){
 const {t,setChoice}=useInk()
 return <InkDesk heading="宁冈 · 永新　 /　1928.11|Ninggang · Yongxin　 /　1928.11|寧岡・永新　 /　1928.11" footer={t('据《井冈山的斗争》。“山上山下”只示货物流向。|From The Struggle in the Jinggang Mountains. Arrows indicate the direction of trade.|『井岡山の闘争』より。上下は商品の移動方向の例。')}>
   <div className="passage-lines">
    <div><span>{t('山下|Below|麓')}</span><span>{t('山上|Base area|山上')}</span></div>
    {stores.map((l,i)=><button key={i} onClick={()=>setChoice('stores',i)} aria-pressed={k===i}>
     <span>{t(i===2?'买主|Buyers|買い手':l)}</span>
     <svg viewBox="0 0 270 51" aria-hidden="true"><path d={i===2?'M14 25L258 25M29 15L13 25L29 35':'M12 25L256 25M241 15L257 25L241 35'} fill="none" stroke="currentColor" strokeWidth="3"/>
      {i?<path stroke="#d85c3d" strokeWidth="6" fill="none" d="M120 7L150 43M150 7L120 43"/>:<path d="M22 25H241" className="running" stroke="#d1673d" strokeWidth="5" strokeDasharray="9 16"/>}
     </svg>
     <span>{t(i===2?l:i===1?'断绝|Unavailable|途絶':'极贵|Very dear|非常に高価')}</span>
    </button>)}
   </div>
 </InkDesk>
}
export function Border(){
 const {t,choice,enter,route:{cue:n},setChoice}=useInk()
 const k=safe(choice('stores'),0,2)
 const {era,group}=atlasChoice('oct28','ridgearea','red',choice('ridgearea',-1))
 const pillars=['乡里的组织|Associations|村の組織','军队|Armies|軍隊','政权|Government|政権']
 const view=safe(choice('pillars'),0,2)
 if(!n)return <Frame title="两省交界|Between provinces|二つの省の境" art="" scene={<WallMap period="oct28" name="ridgearea" initial="red" caption="红色示根据地核心。赭色示地方军系，斜线示势力交叠。|Red marks the Communist base, ochre the regional armies. Hatching shows overlap.|赤は根拠地、黄土色は地方軍、斜線は勢力の重なる地域。"/>}>
   <p>{t('一九二七年，长沙的省农会挨了枪。到了一九二八年，湖南、江西两省交界处，却有一块地方由共产党领导的红军保护，另立了政权。毛泽东把四周与它对立的政权叫作白色政权。|In 1927 troops attacked the provincial peasant association in Changsha. A year later, a government protected by the Communist-led Red Army held a small area on the Hunan–Jiangxi border. Mao called the opposing authorities around it “White”.|一九二七年、長沙の省農民協会が襲撃された。翌年には湖南と江西の境に共産党の率いる紅軍が守る政権ができていた。毛沢東は周囲の対立する政権を白色政権と呼んだ。')}</p>
   <Choice id="ridgearea" labels={era.groups.map(g=>g.name)}/>
   <p className="answer">{t(group.fact)}</p>
   <Quote words="那就是白色政权之间的战争。|For this remarkable phenomenon necessarily goes hand in hand with another, war among the White regimes.|この珍しい現象には、必ずもう一つの珍しい現象、すなわち白色政権どうしの戦争が伴うからである。"/>
  </Frame>
 if(n===1)return <Frame title="趁隙立脚|A foothold|足場を築く" position="48%" scene={<div className="voice-tags">
   {pillars.map((l,i)=><button key={i} aria-pressed={view===i} onClick={()=>setChoice('pillars',i)}>{t(l)}</button>)}
  </div>}>
   <p>{t('两省的军队各有各的打算。分头打仗的时候，边界有空隙。两边一时讲和，又可以合兵来攻。|The two provincial armies had interests of their own. When divided they left an opening on the border. A truce allowed them to attack together.|二省の軍隊にはそれぞれの利害がある。分裂すると省境に隙ができ、いったん和解すれば共同で攻めてくる。')}</p>
   <Quote words="但军阀之间的战争不是每天不停的。|But the warlords do not fight one another every day.|だが、軍閥どうしの戦争は毎日休みなくつづくわけではない。"/>
   <Choice id="pillars" labels={pillars}/>
   <p>{t(['在湖南，许多农民已经一同办过会，派过工，清过账。作者把这一段经历也数作条件。|Many Hunan villagers had already organised together, assigned labour and examined accounts. Mao counted that experience among the conditions for survival.|湖南ではすでに多くの農民が協会をつくり、地元の有力者と争った。毛は、住民が団結して行動した経験を政権が存続する条件の一つに数えた。','乡里有赤卫队，还得有能对付正规军的红军。决议说，对方最多出动过十八个团，红军还不足四个团。|Village Red Guards alone could not face regular troops. The resolution puts the opposing forces at up to eighteen regiments and the Red Army at fewer than four.|村の赤衛隊のほかに正規軍に対抗できる紅軍が要る。敵は多い時で十八個連隊、自軍は四個連隊に満たなかったと記す。','土地一分，地方上的事务由新组织经管。这些人怎样办事，国内形势怎样变动，作者也列入能否站稳的条件。|New local bodies handled affairs as land was redistributed. Mao also counted the quality of their leadership and developments across China among the conditions.|土地を分け、新しい組織が地域を治める。党の指導や全国情勢の変化も条件に挙げた。'][view])}</p>
   <p>{t('四月至七月，两省都派兵来攻，又不尽同心，红军守住了。八月，红军一部分向湘南走，边界却打了败仗。十月会上，分兵出击的主张也就得拿这两段经过来检验。|From April to July the Red Army held against two provincial forces whose aims did not fully coincide. In August part of the force left for southern Hunan and the border area suffered a defeat. The October meeting could weigh the decision to divide the force against both experiences.|四月から七月にかけて、両省の軍の足並みはそろわず、紅軍は持ちこたえた。八月、一部が湖南南部へ向かい、省境では敗北を喫した。十月の会議では兵力を分ける方針をこの二つの経過に照らして考えることができた。')}</p>
   <Passage id="v1-03" n={8}>{t('八月分兵的经过|What happened in August|八月の分兵の経過')}</Passage>
   <Passage id="v1-03" n={6}>{t('合看五项条件|Read the five conditions|五条件を読む')}</Passage>
  </Frame>
 return <Frame title="挑不上来，挑不下去|Trade cut both ways|両方の道が閉ざされる" art="" scene={<Goods k={k}/>}>
   <p>{t('从前在湖南，河里少来几条船，盐就贵了。如今井冈山周围，山下的东西上不来，山上的东西也下不去。|In Hunan even a few missing boats could make salt dear. In the Jinggang Mountains goods could barely get in or out.|湖南では船が減ると塩が高くなった。井岡山の周辺では麓の品が届かず、山の品も出ていかない。')}</p>
   <Choice id="stores" labels={stores}/>
   <p className="answer">{t(['宁冈、永新先是没有盐吃。到写报告时有盐卖了，价钱还极贵。|First there was no salt in Ninggang or Yongxin. By November some was on sale at a very high price.|寧岡と永新には塩がなかった。十一月には売られていたが、ひどく高かった。','布和药跟盐不同。这两样仍然断绝，有钱也买不来。|Medicine and cloth were different. Mao reported neither could be had, even for cash.|薬と布は依然として途絶え、金があっても買えなかった。','木材、茶油出不了山，农户再有出产，也没进款买盐。毛泽东担心，这样熬下去，原先肯同红军来往的中间阶级会转过身去投靠豪绅。|Timber and tea-seed oil could not get out. Even a farm with a good harvest might earn no cash for salt. Mao feared the hardship would drive the middle strata back to the local gentry.|木材と茶油が山を下りない。産物があっても、塩を買う現金が入らない。この苦境が続くと、中間層はまた地元の有力者を頼るようになると毛は危ぶんだ。'][k])}</p>
   <Quote words="因为敌人的严密封锁和我们对小资产阶级的处理失当这两个原因，两区几乎完全断绝贸易|Trade between them has almost ceased, both because of the enemy’s tight blockade and because we have mishandled the petty bourgeoisie.|敵の封鎖が厳重なうえ、われわれの小ブルジョアジーにたいする扱いにも誤りがあったため、両地区の取引はほとんど絶えてしまった。"/>
   <button className="inline-ref" onClick={()=>enter(1,1)}>{t('回湖南看那包盐|Return to salt in Hunan|湖南の塩へ戻る')}<ArrowUpRight/></button>
  </Frame>
}
const records=[
 '私塾开着，有农民宁可送孩子到那里去。|Some families preferred a traditional tutor for their children.|私塾を選んで子供を通わせる家があった。',
 '课本常说城里的事。小学教员待农民很不好。|The primer dealt with city life. Teachers treated villagers poorly.|教材は町のことばかりで、教師の農民への態度も悪かった。',
 '农民自己办起夜学，又同县教育局争办学的经费。|Villagers started night schools and disputed the use of school funds.|農民は夜学を開き、学校の資金をめぐって県教育局と争った。'
]
const topics=['私塾|Tutor|私塾','课本|Primer|教科書','夜学|Night class|夜学']
export function Practice(){
 const {t,choice,setChoice,route:{cue:n},mem}=useInk()
 const word=choice('primer')===1,slip=safe(choice('matter'),0,2)
 const text=word?'农民不喜欢这所学堂。|Villagers dislike this school.|農民はこの学校を嫌う。':'农民不喜欢学堂。|Villagers dislike school.|農民は学校を嫌う。'
 if(!n)return <Frame title="起初的断语|First impressions|初めの判断" kind="desk" position="33%" scene={<button className="chalkboard" onClick={()=>setChoice('primer',+!word)}>
   <b>{t(text)}</b><small>{t('换上或抽去“这所”|Add or remove “this”|「この」を入れる・外す')}<Repeat2/></small>
  </button>}>
   <p>{t('从前有学生回乡，见农民反对新式学堂，怪农民不明白事理。那学生就是毛泽东。到一九二五年，自己在乡下住了半年，他才说先前错了。|A student went home, found villagers hostile to the new schools and blamed them for it. The student was Mao. In 1925, after half a year in the countryside, he decided he had been wrong.|学生時代、毛沢東は帰郷したとき、新式の学校に反対する農民の方が間違いだと思っていた。共産党員となっていた一九二五年、農村に半年暮らして自分の思い違いに気づいた。')}</p>
   <Choice id="primer" labels={['学堂|School|学校','这所学堂|This school|この学校']}/>
   <p className="aside">{t('黑板上是编者试拟的两句话。|The two lines on the board are an editorial exercise.|黒板の二文は編者による例。')}</p>
   <details className="spare-note"><summary>{t('记下初见（可选）|Jot down an impression (optional)|第一印象を記す（任意）')}</summary>
   <Write id="practice" label="依我初看|My first reading|私の第一印象" placeholder={text} rows={2}/></details>
   <Step to={1}>{t('查三件事|Check three observations|三つの事実を調べる')}</Step>
  </Frame>
 if(n===1)return <Frame title="回头查一查|Go back and check|調べ直す" art="" kind="evidence" scene={
  <InkDesk heading="湖南　 /　调查摘记|Hunan　 /　Field notes|湖南　 /　調査の抄録" footer={t('据《湖南农民运动考察报告》第 91 段分列。|From the Hunan Report, §91.|湖南農民運動視察報告、第91段から。')}>
   <div className="files">{topics.map((x,i)=><button key={i} aria-pressed={i===slip} onClick={()=>setChoice('matter',i)}>
    <small>0{i+1}　/　{t(x)}</small>
    <b>{t(records[i])}</b>
   </button>)}</div>
  </InkDesk>}>
   <p>{t('试拿三年前湖南调查里的一件事来想。有人报告说农民反对办学。县里要拿公款办小学，听了这句话便罢手，漏掉了什么？|Consider a case from Mao’s Hunan inquiry three years earlier. Someone reports that villagers oppose schools. If the county drops its plan to spend public funds on education, what has it missed?|三年前の湖南調査の一例を借りよう。農民は学校に反対だという報告が届く。県がそれを聞いて教育に公金を出すのをやめたら、何を見落とすか。')}</p>
   <Choice id="matter" labels={topics}/>
   <p className="answer">{t(['送孩子去私塾的人，也要孩子识字。|Parents who send a child to a tutor want that child to read.|私塾に通わせる親も、子に字を覚えてほしい。','把一本课本、一个教员的事，说成全村人厌恶读书，断语就下得太快了。|A bad primer and an unhelpful teacher are thin grounds for saying a village shuns learning.|一冊の教材、一人の教師の話で、村中が勉強嫌いとは決められない。','要一所学堂，争到拿什么钱来办，谁来经管，才算争到手。|Getting a school meant securing its funds and a say in how to spend them.|資金を確保し、その管理にも加わってこそ、自分たちの学校を持てる。'][slip])}</p>
   <Quote words="一切结论产生于调查情况的末尾，而不是在它的先头。|All conclusions come at the end of an investigation, never at the beginning.|どんな結論も、事情を調査した最後に出る。調査をする前に出るものではない。"/>
   <Passage id="v1-02" n={90}>{t('核对三件事|Check all three|湖南の報告で三点を確かめる')}</Passage>
   <MapLink>{t('再看寻乌 · 赶圩人怎样换盐|Xunwu · Salt on market day|尋烏・市で塩を交換する')}</MapLink>
  </Frame>
 const prediction=choice('schooltest',-1)
 return <Frame title="这笔钱若由农民作主|If villagers controlled the funds|農民が資金を使えるなら" kind="try" scene={
   <ProofNote label="湖南 · 一九二七年调查摘意|Hunan · From the 1927 inquiry|湖南・一九二七年の調査から">
    {t('农民反对新式学堂。|Villagers opposed the new schools.|農民は新式の学校に反対した。')}<hr/>
    {t(records[slip===2?1:slip])}
   </ProofNote>}>
   <p>{t('借用十年前湖南的事，试试这两种判断。若农民自己管得着祠堂那笔钱，照你的判断，他们会不会拿出钱来办学？|Put two explanations to the test with a case from Hunan ten years earlier. If the villagers had a say over clan funds, would they spend any of the money on a school?|十年前の湖南の事例を借りて二つの見方を試す。農民が一族の資金の使い道を決められたら、学校にお金を出すだろうか。')}</p>
   <Choice id="schooltest" initial={-1} vertical labels={['不愿读书，钱另作他用|They dislike schooling and will spend it elsewhere|学ぶのが嫌で、他に使う','不满意原来的学堂，会另办一所|They object to this school and may open their own|今の学校に不満があり、自分たちで開く']}/>
   {prediction>=0&&<section aria-live="polite" className="field-test">
    <p className="answer">{t(records[2])}</p>
    <p>{t(prediction===0?'若当真厌恶读书，何至于为夜学争经费？先前听到的反对声是真的，拿这声音断定他们什么书也不愿读，错了。|Why fight for school funds if you dislike learning? The opposition was real. The prediction about all schooling failed.|学ぶことが嫌なら、なぜ夜学の資金を求めて争ったのか。反対の声は事実でも、どんな勉強も嫌うという予想は外れた。':'湖南农民争着办夜学。这回讲得通了。|In Hunan the villagers fought for night classes. Your explanation fits what happened there.|湖南の農民は夜学を開こうとした。この村の出来事には、その説明が当てはまる。')}</p>
    <p>{t('再设一个村子。照样拨了钱，换了课本，夜里学堂仍空着。沿用头一村的解释就够了吗？到学生家里去问，晚上那段工夫，原是拿来做什么的。|Now imagine a second village. It has funding and new books, yet the night school stays empty. Does the first explanation still hold? Ask a family what work usually fills those evening hours.|もう一つの村を仮定する。予算もつき教科書も替えたのに、夜の教室は空のままだ。前の村の説明がここでも通じるか。まず家を訪ね、夜のその時間には何をしているか聞いてみよう。')}</p>
   </section>}
   <Passage id="v1-02" n={90}>{t('湖南报告怎样记这笔争款|The dispute in the Hunan report|湖南報告に見る資金の争い')}</Passage>
   <Quote words="概念同感觉，不但是数量上的差别，而且有了性质上的差别。|The difference between a concept and a sensation is qualitative as well as quantitative.|概念と感覚の違いは、量の違いにとどまらず、質の違いでもある。"/>
   <Passage id="v1-17" n={25}>{t('一九三七年讲的再实践|The 1937 lecture on returning to practice|一九三七年の講義で再び実践へ')}</Passage>
   <details className="spare-note"><summary>{t('对照自己的笔记（可选）|Compare your notes (optional)|自分のメモと比べる（任意）')}</summary>
   {mem.drafts.practice&&<p>{mem.drafts.practice}</p>}
   <Write id="revision" label="换个村子，还须查什么|What would you check in the second village?|次の村で何を調べるか" rows={3}/></details>
   <p className="aside">{t('夜学的材料出于一九二七年的报告。编者借来举例，《实践论》里并没有这一段。|The night school comes from the 1927 report. The editors use it here to illustrate the argument of On Practice.|夜学は一九二七年の報告にある例で、編集部が『実践論』を読むために取り上げた。')}</p>
  </Frame>

}
