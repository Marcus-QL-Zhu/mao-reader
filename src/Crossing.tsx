import {useState} from 'react'
import {SourceMap} from './Atlas'
import {readHere,Extract} from './Extract'
import {useVisit} from './Journey'
import {ArrowRight,BookOpen,MapPin,Newspaper,Globe2} from 'lucide-react'
import {TranslationDesk,TranslationSources} from './TranslationDesk'
import {SceneImage,SourceLink,Footer,useBook} from './common'
import {L,ui,type Ref} from './edition'
import {go,type Text} from './book'
type Chapter={when:string;where:Text;img:string;headline:Text;paras:Text[];sources:Ref[];point:string}
const steps:Chapter[]=[
 {when:'1894 — 1895',where:L('日本与清朝|Japan and Qing China|日本と清国'),point:'tokyo',img:'tokyo',
  headline:L('把时钟再拨早十年|Ten years before the bookshop|書店の十年前へ'),
  paras:[L('如果从 1905 年东京的留学生讲起，很容易把中日关系读成两段。先是学习与交流，后来才是战争。把时间再往前拨十年，会看见另一幅景象。|If we start with Chinese students in Tokyo in 1905, the story might seem to fall into two neat periods, exchange followed by war. Turn the clock back ten years.|1905年の東京にいた中国人留学生から話を始めると、交流の時代の後に戦争の時代が来たように見える。十年ほど時計を戻してみよう。'),
   L('1894 年，日本向清政府宣战。次年双方签订《马关条约》。当中国青年人后来到日本求学时，两国已经有过这场战争的记忆。|Japan declared war on Qing China in 1894. The Treaty of Shimonoseki followed in 1895. Young Chinese people who later came to study in Japan travelled in the shadow of that war.|1894年、日本は清国に宣戦を布告し、翌年に下関条約が結ばれた。その後、中国の青年たちはこの戦争の記憶を抱えながら日本で学んだ。')],
  sources:['chronology']},
 {when:'1902 — 1905',where:L('横滨与东京|Yokohama and Tokyo|横浜と東京'),point:'tokyo',img:'tokyo',
  headline:L('同一片海，两份刊物|Two journals across one sea|海を渡る二つの雑誌'),
  paras:[L('1902 年，梁启超等人在横滨创办《新民丛报》。1905 年，孙中山等人在东京成立中国同盟会，同年在东京创办机关刊物《民报》。留学生可以在日本读到中国人用中文讨论中国前途的不同主张。|Liang Qichao and colleagues founded Xinmin Congbao in Yokohama in 1902. In 1905 Sun Yat-sen and others formed the Tongmenghui in Tokyo and launched its journal, Minbao, there. Students in Japan could read different arguments in Chinese about China’s future.|1902年、梁啓超らが横浜で『新民叢報』を創刊。1905年、孫文らが東京で中国同盟会を結成し、機関誌『民報』を創刊した。留学生は日本にいながら、中国の将来をめぐる異なる主張を中国語で読むことができた。'),
   L('日本人宫崎滔天帮助联络革命者。与此同时，日本政府出台针对清国留学生的规定，学生以罢课、归国等方式抗议。把支持者、办刊人、学生和政府分开看，才看得清思想怎样流动。|Miyazaki Tōten helped bring Chinese revolutionaries together. Meanwhile, Japanese regulations on Qing students provoked boycotts and returns to China. Follow the actions of the intermediaries, editors, students and officials separately.|宮崎滔天が革命家たちを結びつける一方、日本政府の清国留学生取締規程に対しては、学生たちが授業拒否や帰国で抗議した。支援者、編集者、学生、政府それぞれの動きをたどってみよう。')],
  sources:['press','minbao','tokyo','student']},
 {when:'1906 — 1920',where:L('东京与上海|Tokyo and Shanghai|東京と上海'),point:'tokyo',img:'type',
  headline:L('一本书过了海，词语变了吗？|What changes on the way across?|海を渡ると、言葉はどう変わるか'),
  paras:[L('把三本《共产党宣言》摊开。幸德秋水和堺利彦在 1904 年发表日译，1906 年又刊出一版。1920 年，陈望道的中文全译本在上海出版。|Lay three editions of the Communist Manifesto side by side. Kōtoku Shūsui and Sakai Toshihiko published their Japanese translation in 1904 and another version in 1906. In 1920, Chen Wangdao’s complete Chinese translation appeared in Shanghai.|『共産党宣言』を三冊並べてみよう。幸徳秋水と堺利彦は1904年に日本語訳を発表し、1906年にも刊行した。1920年、上海で陳望道による中国語全訳が出版された。'),
    L('先看开头，再切换到两类人的称呼。陈望道读过日文和英文。根据回忆和多处用词比对，研究者认为他主要依据 1906 年的日译本。你看到的这组相似之处，单独拿出来还不能证明底本是哪一版。|Compare the opening, then switch to the names for two classes. Chen consulted Japanese and English. On the evidence of recollections and many comparisons, scholars have argued that he relied chiefly on the 1906 Japanese edition. An echo in one line alone cannot identify his source.|冒頭を見たら、階級の呼び名に切り替えてみよう。陳は日本語訳と英訳を参照した。回想と多くの語句の比較から、主な底本は1906年の日本語訳だったとする研究がある。一か所の一致だけで底本を特定することはできない。'),
    L('再翻到 1925 年，毛泽东用“中产阶级”指谁？到 1949 年，他又怎样借《宣言》跟美国国务卿艾奇逊争论？|Now look at whom Mao included in the “middle class” in 1925. How did he later draw on the Manifesto to argue with US Secretary of State Dean Acheson in 1949?|1925年に毛沢東が「中産階級」と呼んだのは誰か。1949年には、米国務長官アチソンへの反論でどう『宣言』を引いたのか。')],
  sources:[]},
 {when:'1931 — 1937',where:L('沈阳与北平|Shenyang and Beiping|瀋陽と北平'),point:'shenyang',img:'war',
  headline:L('从九一八到卢沟桥|From Mukden to the Marco Polo Bridge|満州事変から盧溝橋へ'),
  paras:[L('1931 年 9 月，日军以沈阳附近铁路爆炸为借口扩大军事行动，随后占领中国东北。1937 年 7 月，北平西南的卢沟桥一带发生冲突，日本全面侵华战争由此展开。|In September 1931, the Japanese army used a railway explosion near Shenyang, then often called Mukden in English, as a pretext for military action. It went on to occupy northeastern China. Fighting at the Marco Polo Bridge near Beiping in July 1937 escalated into Japan’s full-scale invasion.|1931年9月、日本軍は瀋陽近郊の鉄道爆破を口実に軍事行動を拡大し、中国東北部を占領した。1937年7月、北平南西の盧溝橋付近での衝突を機に、日本の中国侵略は全面戦争へと拡大した。'),
   L('可以对读两种材料。美国大使发回的电报记录桥附近仍在交火。数月后，贝特兰请毛泽东解释战争的影响。两份文本各自能回答什么？|Compare a US ambassador’s cable on continuing gunfire near the bridge with Bertram’s question to Mao months later about what the war had brought about. What can each tell us?|橋の付近で銃撃が続いていると伝えた米国大使の電報と、数か月後に戦争の影響を問うたベルトラムの取材を読み比べよう。それぞれ何を知る手がかりになるだろう。')],
  sources:['shenyang','bridge']},
 {when:'1937.10.25',where:L('延安|Yan’an|延安'),point:'yanan',img:'bertram',
  headline:L('一位记者问起日本俘虏|The question of prisoners|日本軍の捕虜をめぐって'),
  paras:[L('新西兰出生的记者詹姆斯·贝特兰，在选集的篇名中被称为“英国记者”。翻开新西兰传记辞典，会看见一条跨越奥克兰、牛津和中国的个人经历。|The collected title calls New Zealand–born James Bertram a British journalist. His entry in the Dictionary of New Zealand Biography traces a life across Auckland, Oxford and China.|ニュージーランド生まれのジェームズ・ベルトラムは選集の題名では「イギリス人記者」。ニュージーランド人名辞典から、オークランド、オックスフォード、中国をまたぐ足取りが見える。'),
   L('请先读记者的疑问，再读毛泽东的回答。战争中的侵略责任、对被俘士兵的态度以及一项政策能否落实，是三件需要分别核查的事。|Read the objection before the answer. Responsibility for aggression, the treatment of individual prisoners and how a policy worked in practice are distinct questions. Each needs evidence.|まず記者の疑問を読み、それから毛沢東の答えを読もう。侵略の責任、捕虜一人ひとりへの態度、方針が実行されたかどうか。それぞれに別の検証が必要だ。')],
  sources:['bertram']}
]
export default function Crossing({part}:{part:string}){
 const {t}=useBook()
 const i=part&&/^[0-4]$/.test(part)?Number(part):0
 const [map,open]=useState(false)
 useVisit('crossing/'+i)
 const turn=(v:number)=>go('crossing/'+v)
 const c=steps[i]
 return <><main className="crossing wrap">
   <header className="page-top">
    <div><span className="kicker"><Globe2 size={17}/>{t(L('跨海专题|Across borders|海を越えて'))}</span>
    <h1>{t(L('从东京书店到延安窑洞|From Tokyo to Yan’an|東京の書店から延安の窰洞へ'))}</h1></div>
    <button className="quiet" onClick={()=>open(true)}><MapPin size={17}/>{t(c.where)}<ArrowRight size={17}/></button>
   </header>
   <nav className="cross-tabs">{steps.map((step,j)=><button key={j} aria-pressed={j===i} onClick={()=>turn(j)}>{step.when}<span>{t(step.where)}</span></button>)}</nav>
   <div className="cross-spread" key={i}>
    {i===2?<TranslationDesk/>:<figure><SceneImage id={c.img}/><figcaption>{t(ui.art)} · {t(i<=1?L('东京书店，约 1905 年|Tokyo bookshop, c. 1905|東京の書店、1905年頃'):i===3?L('流离途中的一家人|A displaced family|避難する家族'):L('延安的采访|Interview at Yan’an|延安での取材'))}</figcaption></figure>}
    <div className="prose">
     <h2>{t(c.headline)}</h2>
     {c.paras.map(p=><p key={p[1]}>{t(p)}</p>)}
     {i===2?<TranslationSources/>:<div className="source-list">{c.sources.map(k=><SourceLink key={k} source={k}/>)}</div>}
     {i===0&&<Extract aid="v2-23" at={162}/>}
     {i===1&&<Extract aid="v2-23" at={177} label={t(L('原书注释 · 留学生的报刊与结社|Edition note · Students and their publications|原注・留学生と出版活動'))}/>}
     {i===3&&<Extract aid="v2-05" at={5}/>}
     {i===4&&<><Extract aid="v2-05" at={24}/><Extract aid="v2-05" at={25}/></>}
     <div className="cluster">{i>0&&<button className="secondary" onClick={()=>{turn(i-1);window.scrollTo(0,0)}}>{t(L('上一页|Previous|前の頁'))}</button>}
     <button className="primary" onClick={()=>{if(i===4)readHere('v2-05',0);else{turn(i+1);window.scrollTo(0,0)}}}>{i===4?t(ui.read):t(ui.nextPage)}<ArrowRight size={17}/></button></div>
    </div>
   </div>
   <div className="cross-end"><Newspaper/><div><h3>{t(L('接着读 · 一九三八年|Continue into 1938|続いて1938年へ'))}</h3>
    <p>{t(L('贝特兰访问延安七个月后，《论持久战》讨论战争会持续多久。|Seven months after Bertram’s interview, On Protracted War asks how long the war might last.|取材の七か月後、『持久戦論』は戦争がどれほど続くかを問う。'))}</p></div><button className="text-btn" onClick={()=>go('scene/war')}><BookOpen size={18}/>{t(ui.open)}</button></div>
  <div className="cross-start"><a className="text-btn" href="#thread/mill">1925　{t(L('跟着书页去上海，进纱厂|Follow the printed page into a Shanghai mill|書物と上海の工場へ'))}<ArrowRight size={16}/></a></div>
   {map&&<SourceMap date={i<=2?'print':i===3?'nov31':'oct37'} point={c.point} allowed={i<=2?['print','mill']:['nov31','jul37','oct37']} onClose={()=>open(false)}/>}
 </main><Footer/></>
}
