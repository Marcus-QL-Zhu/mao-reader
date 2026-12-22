import {useEffect,useRef} from 'react'
import {ArrowUpRight,BookOpen,Download,Map as MapIcon,NotebookPen,UsersRound,X} from 'lucide-react'
import {sourceBook} from '../src/edition'
import {Atlas} from './Atlas'
import {P,steps,type Tool,useDesk} from './desk'
const people=[
 ['你家　·　佃农|Your household · tenants|あなたの家　小作人','种田的是你，田却是东家的。每年交谷四袋，年年交。另有押谷存在他那里，租田时交，退田时照约取回。|You work the land. The landlord owns it. Four sacks change hands every year as rent. A separate deposit stays with him for the duration of the lease, to be returned on the agreed terms.|耕すのはあなた、田は地主のもの。小作料は毎年四袋。別に契約の間は保証の米を預け、田を返すときに約束に従って受け取る。'],
 ['阿生　·　隔壁人家|Ah Sheng · your neighbour|阿生　隣人','没有田，靠做短工吃饭。肯接重租，为的是明年有田种。眼前断炊的几日若能接济他，他答应不来顶你的佃。|He lives on day wages. A costly lease still gives him a field next year. Help him feed his family until the next job and he agrees to stay out of the bidding.|田を持たず日雇いで暮らす。高くても来年の田がほしい。次の仕事まで食いつなぐ米があれば、あなたの代わりに借りないと約束する。'],
 ['陈婶　·　田塍那头|Mrs Chen · across the fields|陳さん　あぜの向こう','大儿子长成了，家里的田不够种。倘若三家说定，哪一家遭了加租，其余两家都不去接佃，她才肯舍掉这个机会。|Her eldest has grown up. They need more land. She will let this chance go if both neighbours promise to do the same for her when her rent goes up.|長男が一人前になり、家の田だけでは足りない。自分が値上げを迫られた時も二軒が同じように断ってくれるなら、今回は見送る。'],
 ['东家　·　地主|The landlord|地主','田契在他手里。换个人来种，叫另佃。收了田自己种，叫自耕。能不能自耕，三家人作同样的打算，就会有两样的结果。|He holds the title. He can seek another tenant or take the field back and farm it himself. Whether he can manage the latter matters even if all three families agree.|田の権利証を持つ。人を替えるのが貸し替え、自分で耕すのが自作。三軒の約束が同じでも、地主に自作できるかどうかで結果が変わる。']
]
function People(){
 const {t,inspect,save,source}=useDesk()
 return <div className="people companion"><div className="kicker">{t('推演里的人物|People in this fiction|仮想の登場人物')}</div>
  {people.map(([who,bio],i)=><section key={i}>
   <button aria-expanded={inspect===i} onClick={()=>save({inspect:inspect===i?-1:i})}><span>{t(who)}</span><b>{inspect===i?'−':'+'}</b></button>
   {inspect===i&&<p>{t(bio)}</p>}
  </section>)}
  <img src={P.art.assembly} alt={t('农会开会，想象画|Illustration of an association meeting|農民協会の集会・想像図')}/>
  <div className="kicker">{t('报告中的农会|In the report|報告に出てくる農民協会')}</div>
  <p>{t('三家人私下讲定，关系只到三家。农民协会却能把一乡、几乡的农民联合起来。毛泽东记载，入会时，一家人多半只写一个人的名字。|A private agreement binds three homes. An association could bring together whole townships. Mao wrote that most families entered just one name on the register.|三軒の約束は三軒まで。農民協会は村ぐるみで、いくつもの村の農民を結びつけた。名簿に載るのはたいてい一家に一人だったと毛沢東は記す。')}</p>
  <button className="text-link" onClick={()=>source(3)}><ArrowUpRight size={16}/>{t('读“组织起来”|Read the account|報告を読む')}</button>
 </div>
}
function Notes(){
 const {notes,save,t,step,persisted,go}=useDesk()
 const write=(v:string)=>save({notes:notes.map((old,i)=>i===step-1?v:old)},false)
 function download(){
  const text=['# '+t(P.meta.titles),...notes.map((v,i)=>'## '+(i+1)+' · '+t(steps[i][0])+'\n\n'+v)].join('\n\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/markdown;charset=utf-8'}))
  a.download=t('湘潭手记|Xiangtan notes|湘潭ノート')+'.md'
  a.click()
  window.setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 return <div className="notes companion">
  <div className="kicker">{t('本节手记|Notes for this part|この節のノート')}</div>
  <h3>{step}　{t(steps[step-1][0])}</h3>
  <textarea aria-label={t('手记|Notes|ノート')} value={notes[step-1]} onChange={e=>write(e.target.value)} placeholder={t('写在这里……|Write here…|ここに記入…')}/>
  <p className="micro">{t(persisted?'自动存于本机此浏览器。|Saved in this browser on this device.|このブラウザーに自動保存。':'浏览器不允许保存，请下载手记。|Local storage unavailable. Download your notes.|保存できません。ノートをダウンロードしてください。')}</p>
  <button className="text-link" onClick={download}><Download size={16}/>{t('下载四节手记|Download all four parts|四節分を保存')}</button>
  {notes.map((v,i)=>i!==step-1&&v&&<button key={i} className="snippet" onClick={()=>go(i+1)}><strong>{t(steps[i][0])}</strong><span>{v}</span></button>)}
 </div>
}
function Sources(){
 const {t}=useDesk()
 return <div className="companion sources">
  <h3>{t('底本与译文|Text and translations|底本と翻訳')}</h3>
  <a href={P.meta.urls[0]} target="_blank" rel="noreferrer">{t('求是网　·　第一卷，第二篇|Qiushi · Vol. I, essay 2|求是網・第一巻、第二篇')}<ArrowUpRight size={14}/></a>
  <p>{t('选读取自“第三件经济上打击地主”中相邻两段。下划线为编者所加。英文、日文为 Qwen3 参考译稿，选段经校订，全文未逐段审定。|The two passages are consecutive in the third of the fourteen achievements. Underlining is editorial. English and Japanese are Qwen3 drafts. The selection was revised. The full text has not been reviewed throughout.|十四件のうち第三件から連続する二段を抜粋。下線は編者による。英語・日本語は Qwen3 による参考訳。抜粋には手を入れたが、全文の校閲は終えていない。')}</p>
  <h3>{t('推演的限度|What we invented|仮定したこと')}</h3>
  <p>{t('阿生、陈婶、东家的话，三家的约定，县里的处置，都是为说明租佃关系而设的情形。袋是算账用的数目，不是当地的量器。十袋收成、四袋租、五袋口粮，都不作史实看。插图为想象画，声音由浏览器合成。|The neighbours, dialogue, pact and county response are invented. Sacks are units for this example. The harvest, rent and diet are not historical estimates. The illustrations are imagined. Sound is synthesised locally.|人物、会話、取り決め、県の対応は創作。「袋」は説明上の単位で現地の升目ではない。収穫、小作料、食いぶちの数字は実測値ではない。絵は想像図、音はブラウザーで合成。')}</p>
  <h3>{t('地图与时序|Maps and dates|地図と年代')}</h3>
  <p>{t('湘江图只示相对位置与进军方向。军队驻地和农会活动是两回事。各地势力图据既有底图重绘，不能当作勘定的疆界。|The river sketch shows relative positions and movements. Army positions do not measure association strength. Shaded influence on the larger map is approximate.|湘江図は相対的な位置と進軍の方向を示す。軍の駐留と農民協会の活動は別である。広域図の色分けは確定した境界を表さない。')}</p>
  {(['frontHunan','tang','northRoute','marchNorth','visit'] as const).map(k=><a key={k} href={sourceBook[k][0]} rel="noreferrer" target="_blank">{t(sourceBook[k][1])}<ArrowUpRight size={14}/></a>)}
  <p className="micro">{t('以上链接需联网查阅。|External sources need internet access.|外部資料の閲覧には通信が必要。')}</p>
 </div>
}
export const tabList=[
 ['map',MapIcon,'地图|Map|地図'],['people',UsersRound,'人物|People|人物'],['note',NotebookPen,'手记|Notes|ノート'],['source',BookOpen,'出处|Sources|出典']
] as const
export function Tabs({compact=false}:{compact?:boolean}){
 const {tool,open,t}=useDesk()
 return <div className={'tabs'+(compact?' compact':'')}>
  {tabList.map(([key,Icon,label])=><button key={key} aria-pressed={key===tool} aria-label={t(label)} title={t(label)} onClick={()=>open(key===tool?null:key)}>
   <Icon size={17}/><span>{t(label)}</span></button>)}
  {!compact&&<button className="icon" onClick={()=>open(null)} title={t('收起侧栏|Fold away|閉じる')} aria-label={t('收起侧栏|Fold away|閉じる')}><X size={17}/></button>}
 </div>
}
export function Companion(){
 const {tool,t,mapCue}=useDesk()
 const panel=useRef<HTMLDivElement>(null)
 const panes:Record<Tool,()=>React.JSX.Element>={map:Atlas,people:People,note:Notes,source:Sources}
 useEffect(()=>{if(panel.current)panel.current.scrollTop=0},[tool,mapCue])
 return <aside className="side" hidden={!tool} aria-label={t('随读资料|Reading companion|資料')}>
  <Tabs/>
  <div className="side-content" ref={panel}>{Object.entries(panes).map(([key,Pane])=><div key={key} hidden={tool!==key}><Pane key={key==='map'?mapCue:key}/></div>)}</div>
 </aside>
}
