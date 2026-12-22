import {readHere,Extract} from './Extract'
import {useVisit} from './Journey'
import {useState} from 'react'
import {ArrowLeft,ArrowRight,BookOpen,ChevronDown,FileText,NotebookPen,Check} from 'lucide-react'
import {useBook,Footer,SourceLink,SceneImage,Back} from './common'
import {L,ui} from './edition'
import {go,linkKey} from './book'

const lead=L('两句话，一份报告？|Two sentences. One report?|二つの文、一つの報告書？')
const extracts=[
 L('没有人批评党的领导人，也听不到政治闲谈。|There is no criticism of Party leaders and no political talk.|党の指導者への批判も、政治についての雑談もない。'),
 L('与此同时，也感受不到约束或压制。|At the same time there is no feeling of restraint or suppression.|その一方で、束縛も抑圧も感じられない。')
]
export function DispatchCard(){
 const {t}=useBook()
 return <button className="dispatch-card" onClick={()=>go('dispatch')}>
   <div><div className="kicker"><FileText size={17}/>{t(L('英文档案对读|Reading the US archives|米国の公文書を読む'))}　·　1944 / 1949</div>
   <h2>{t(lead)}</h2><p>{t(L('先读两句话，猜猜是谁写的，再翻开美国外交档案。|Read two lines without the byline. Then open the diplomatic file.|筆者を伏せた二つの文を読み、米国の外交記録を開く。'))}</p></div>
   <span className="link-line">{t(L('打开档案|Open the file|記録を開く'))}<ArrowRight size={18}/></span>
 </button>
}
export default function Dispatch({part}:{part:string}){
 const {user,t,set,toast}=useBook()
 const [choice,pick]=useState<number>()
 const [revealed,show]=useState(()=>{try{return sessionStorage.getItem('archive.open')==='yes'}catch{return false}})
 const second=part==='1949'
 useVisit(second?'dispatch/1949':'dispatch/0')
 const id=second?'v4-70':'v3-19',line=2,key=linkKey(id,line)
 const current=user.marks[key]
 const [memo,type]=useState(current?.note||'')
 const save=()=>{
  set({marks:{...user.marks,[key]:{id,line,when:Date.now(),favorite:current?.favorite||false,note:memo.trim()}}})
  toast(t(ui.saved))
 }
 const other=()=>go(second?'dispatch':'dispatch/1949')
 return <><main className="archive-page wrap">
  <div className="archive-top">
    <Back to="home" label={t(ui.home)}/>
    <div>{['1944','1949'].map((y,i)=><button key={y} aria-pressed={second===(i===1)} onClick={()=>go(i?'dispatch/1949':'dispatch')}>{y}</button>)}</div>
  </div>
  <div className="dossier">
   <aside>
    <figure><SceneImage id={second?'press':'practice'}/><figcaption>{t(ui.art)}</figcaption></figure>
    <p className="kicker">{second?'1949.08':'1944.07'}　·　{t(L('中美之间|China and the US|中国と米国'))}</p>
    <h1>{t(second?L('吃饭问题，谁的解释？|What explains hunger?|食糧問題をどう説明するか'):lead)}</h1>
    <p>{t(second?L('在读卷末评论之前，先把信里的论点和回应中的概括各读一次。|Before reading the last essay, compare a letter’s argument with the way its critic restates it.|巻末の論評に入る前に、手紙の主張と批判者による要約を読み比べよう。'):L('你在整理关于延安的报道，手上有两张摘抄。先不看落款。|You are sorting reports about Yan’an. Two slips turn up with their bylines hidden.|延安についての報告を整理していると、二枚の抜き書きが出てきた。まずは署名を隠して読もう。'))}</p>
   </aside>
   <section className="dossier-body">
    {!second?<><div className="archive-quotes">
      {extracts.map((item,i)=><blockquote key={i}><b>{i?'B':'A'}</b>
       <span lang="en">{item[1]}</span>
       {user.lang!=='en'&&<small>{t(item)}</small>}
      </blockquote>)}
    </div>
    <small className="muted">{t(L('英文据档案摘录。中文、日文为本版译文。|Original English. The translations are by this edition.|英文は史料からの抜粋。中国語と日本語は本版の訳。'))}</small>
    <h3>{t(L('读起来，像是同一个人写的吗？|Do they sound like the same writer?|同じ人が書いたように思うだろうか。'))}</h3>
    <div className="blind-picks">{[L('像是同一个人|One writer|同じ人'),L('像是两个不同的人|Two writers|別の人'),L('只凭这些无法判断|Too little to tell|これだけではわからない')].map((label,i)=><button className="secondary" key={i} aria-pressed={choice===i} onClick={()=>pick(i)}>{choice===i&&<Check size={15}/>}{t(label)}</button>)}</div>
    {!revealed?<button className="primary" onClick={()=>{show(true);try{sessionStorage.setItem('archive.open','yes')}catch{}}}>{t(L('揭开署名|Reveal the byline|署名を見る'))}<ChevronDown size={17}/></button>:
      <div className="prose" aria-live="polite">
       <h2>{t(L('同一份报告里，相邻的两句话。|Consecutive sentences by the same writer.|同じ報告書の連続した二文。'))}</h2>
       <p>{t(L('1944年7月28日，美国外交官谢伟思（John S. Service）写下这份初步印象。他在开头说明，自己到延安才六天。他接触过中共领导人，也听取了几位外国记者的经验。|On 28 July 1944 US diplomat John S. Service wrote down these first impressions. At the outset he acknowledged that he had been in Yan’an just six days. He had met Communist leaders and drawn on foreign correspondents’ observations.|1944年7月28日、米国の外交官ジョン・S・サーヴィスはこの第一印象を記した。冒頭で延安に来てまだ六日と断っている。共産党指導者に会い、外国人記者の見聞も参考にしていた。'))}</p>
       <SourceLink source="service"/>
       <p>{t(L('第一句概括他没有听见什么。第二句说的是他的感受。一位来访者感到自由，和当地人愿意公开批评领导，中间还隔着什么证据？|The first sentence describes what he did not hear. The second reports a feeling. What evidence would connect a visitor’s sense of freedom to residents’ willingness to criticise leaders in public?|一つ目は耳にしなかったこと、二つ目は自分の感じ方だ。訪問者の自由な感覚と住民が公に指導者を批判する意思を結ぶには、どんな証拠が必要だろう。'))}</p>
       <p>{t(L('9月4日，他又写了一份报告。这次他区分了高层干部对具体做法的讨论和对总目标的讨论。观察对象已经变了。|In a second report on 4 September, Service distinguished senior officials’ discussion of specific measures from debate over general aims. His subjects had changed.|9月4日の別の報告では、幹部が具体策を論じることと、全体の目標を論じることを区別した。観察の対象も変わっている。'))}</p>
       <SourceLink source="serviceLater"/>
       <h3>{t(L('再读两段中文|Now read two Chinese passages|次に二つの中国語の文章へ'))}</h3>
       <p>{t(L('1937年《实践论》恰好举了初到延安的考察者这个例子。七年后的《为人民服务》谈到应当如何对待批评。一个是认识问题的例子，一个是行为要求。两者能替这位访客回答什么？|In 1937 On Practice used the example of visitors newly arrived in Yan’an. Seven years later Serve the People set out how criticism should be received. What can an example about knowledge and a statement of principle tell this visitor?|1937年の『実践論』には延安に着いたばかりの視察者が登場する。七年後の『人民に奉仕する』は批判をどう受け止めるべきかを説く。認識の例と行動の指針はこの訪問者の問いにどこまで答えるか。'))}</p>
       <Extract aid="v1-17" at={6}/><Extract aid="v3-19" at={2}/>
      </div>}
    </>:<>
      <div className="prose">
       <div className="kicker">A　/　{t(L('信件 · 本版概述|The letter · editorial summary|書簡・編集部の要約'))}</div>
       <h2>{t(L('人口、土地与治理|Population, land and government|人口、土地、統治'))}</h2>
       <p>{t(L('美国国务卿艾奇逊在致杜鲁门总统的信中，把近代中国的变化同人口增长给土地带来的压力、西方及其思想的影响联系起来。他还批评国民政府的土地改革法令有的失效，有的没有执行。|In his letter to President Truman, Secretary of State Dean Acheson linked modern China’s course to population pressure on land and to the influence of the West and its ideas. He also criticised land reform laws that failed or went unimplemented under the National Government.|アチソン米国務長官はトルーマン大統領宛ての書簡で、近代中国の変化を人口増加による土地への圧力と西洋やその思想の影響に結びつけた。国民政府の土地改革法令が失敗したり実行されなかったりしたことも批判した。'))}</p>
       <div className="source-list"><SourceLink source="letter"/><SourceLink source="whitePaper"/></div>
       <div className="kicker">B　/　{t(L('选集第四卷 · 九月十六日|Volume IV · 16 September|第四巻・9月16日'))}</div>
       <h2>{t(L('一句反问改变了什么？|What changes in the reply?|反問で何が変わるか'))}</h2>
       <p>{t(L('毛泽东先引述信中的一段，再用反问检验人口增长能否解释不同国家的革命。读者可以把他给对方的概括和信件原文逐一比较。|Mao quotes a passage and asks whether population growth can explain revolutions in different countries. Compare his account of the opposing argument with the original letter.|毛沢東は書簡の一節を引き、人口増加で各国の革命を説明できるかと問い返す。相手の主張をどう要約したか、元の手紙と照らし合わせよう。'))}</p>
       <Extract aid="v4-70" at={2}/><Extract aid="v4-70" at={4}/>
       <small>{t(L('这里的英文段落从选集中文译出。核对艾奇逊的原话请开上方信件。|These English passages are translated from the collected Chinese text. Use the letter above for Acheson’s own words.|選集の英文は中国語からの翻訳です。アチソンの原文は上の書簡を参照してください。'))}</small>
       <h3>{t(L('如果能再找一份材料，你会找什么？|Which further record would you seek?|もう一つ資料を探すなら何を選ぶか。'))}</h3>
       <div className="blind-picks">{[L('粮食产量|Harvests|収穫量'),L('田租和债务|Rents and debts|小作料と借金'),L('当地人口|Local population|地域人口')].map((label,i)=><button className="secondary" key={i} aria-pressed={choice===i} onClick={()=>pick(i)}>{t(label)}</button>)}</div>
       {choice!==undefined&&<p className="archive-reply">{t([
        L('产量能帮助估算一地收了多少粮。要知道谁吃得饱，还得知道收成怎样分配。|Harvest figures suggest how much food was grown. Who ate enough also depends on its distribution.|収穫量でその土地の生産がわかる。誰が十分に食べられたかを知るには、分配も見たい。'),
        L('佃户的账能解释为什么种米还要买米。要判断是否普遍，还得比较不同年份、不同地区。|A tenant’s accounts might explain why a rice grower buys rice. Compare years and regions before generalising.|小作人の帳簿で、米を作る家が米を買う理由が見えるかもしれない。一般化する前に年や地域を比べたい。'),
        L('人口数要和同一地区、同一时期的耕地及产量配对。总数本身不能说明一家能留下多少粮。|Pair population with farmland and output for the same time and place. A headcount cannot show how much a family kept.|同じ時期、同じ地域の耕地や収穫量と人口を組み合わせよう。人口だけでは一家の手元に残った量はわからない。')
       ][choice])}</p>}
       <button className="text-btn" onClick={()=>go('scene/hunan/1')}>{t(L('回到湖南，试算一户人家的收支|Return to the Hunan household exercise|湖南に戻って一家の収支を試算する'))}<ArrowRight size={16}/></button>
      </div></>}
    {(second||revealed)&&<section className="archive-memo">
      <label htmlFor="archive-note"><NotebookPen size={17}/>{t(L('留给原文第 3 段的手记|A note on passage 3|本文の第3段落にメモを残す'))}</label>
      <textarea id="archive-note" rows={3} value={memo} onChange={e=>type(e.target.value)} placeholder={t(ui.private)}/>
      <div className="cluster"><button className="primary" disabled={!memo.trim()||memo.trim()===current?.note} onClick={save}>{t(ui.save)}</button><button className="text-btn" onClick={()=>readHere(id,line)}><BookOpen size={16}/>{t(ui.locate)}</button></div>
    </section>}
    <button className="archive-next" onClick={other}>{second?<ArrowLeft/>:null}{t(second?L('1944 · 访客的六天|1944 · Six days in Yan’an|1944年・延安での六日間'):L('1949 · 一封信，两种解释|1949 · One letter, two readings|1949年・一通の手紙、二つの読み方'))}{!second&&<ArrowRight/>}</button>
   </section>
  </div>
   <div className="cross-start"><a className="text-btn" href="#thread/verdict">{t(L('把这份材料带回 1949 年的讨论|Bring this record to the 1949 discussion|この資料を1949年の議論へ'))}<ArrowRight size={16}/></a></div>
 </main><Footer/></>
}
