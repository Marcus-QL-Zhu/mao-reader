import React,{useContext,useEffect,useRef} from 'react'
import {ArrowUpRight,BookOpen,Check,ChevronLeft,ChevronRight,MapPin,X} from 'lucide-react'
import {type T,type Lang,type Personal,type Text,art,go,media,find,read,passage,num} from './book'
import {brand,collection,L,sourceBook,ui,type Ref,type Story} from './edition'
export type ContextValue={user:Personal;langSwitch:(l:Lang)=>void;t:T;set:(p:Partial<Personal>)=>void; about:()=>void;toast:(s:string)=>void}
export const AppContext=React.createContext<ContextValue>(null!)
export const useBook=()=>useContext(AppContext)
export function Brand(){
 const {t}=useBook()
 return <a href="#home" className="brand"><img src={media('seal.svg')} width="38" height="42" alt=""/><span>{t(brand)}<small>{t(collection)}</small></span></a>
}
export function PageTop({eyebrow,title,children}:{eyebrow?:string;title:string;children?:React.ReactNode}){
 return <div className="page-top"><div>{eyebrow&&<p className="kicker">{eyebrow}</p>}<h1>{title}</h1></div>{children}</div>
}
export function IconBtn({label,children,className='',...rest}:{label:string}&React.ButtonHTMLAttributes<HTMLButtonElement>){
 return <button type="button" className={'icon '+className} title={label} aria-label={label} {...rest}>{children}</button>
}
export function Sheet({title,onClose,children,extra='',wide=false}:{title:string;onClose:()=>void;children:React.ReactNode;extra?:string;wide?:boolean}){
 const ref=useRef<HTMLDialogElement>(null)
 const {t}=useBook()
 useEffect(()=>{
  const d=ref.current!
  const old=document.body.style.overflow
  d.showModal()
  document.body.style.overflow='hidden'
  return ()=>{d.close();document.body.style.overflow=old}
 },[])
 return <dialog aria-label={title} ref={ref} className={'sheet '+(wide?'wide ':'')+extra}
  onClick={e=>{if(e.target===ref.current)onClose()}}
  onCancel={e=>{e.preventDefault();onClose()}}>
    <article><header><h2>{title}</h2><IconBtn label={t(ui.close)} onClick={onClose}><X/></IconBtn></header>
    <div className="sheet-content">{children}</div></article></dialog>
}
export function SourceLink({source}:{source:Ref}){
 const {t}=useBook()
 const [url,label]=sourceBook[source]
 return <a href={url} target="_blank" rel="noreferrer" className="source-link">{t(label)}<ArrowUpRight size={14}/></a>
}
export function QuoteLink({aid,at,quote,label}:{aid:string;at:number;quote?:Text;label?:Text}){
 const {t,user}=useBook()
 const a=find(aid)!
 const raw=passage(aid,at,user.lang), cut=user.lang==='en'?240:110
 return <button className="quote-link" onClick={()=>read(aid,at)}>
  <span className="quote-label"><BookOpen size={16}/>{label?t(label):t(a.titles)} <small>¶ {at+1}</small></span>
  <span className="quote-text">{quote?t(quote):raw.slice(0,cut)+(raw.length>cut?'…':'')}</span>
  <span className="lower-link">{t(ui.locate)} <ChevronRight size={15}/></span></button>
}
export function Place({s}:{s:Story}){
 const {t}=useBook()
 return <span className="place"><MapPin size={15}/>{t(s.place)}</span>
}
const descriptions:Record<string,Text>={
 ridge:L('竹林山道上，一个人挑着空筐，同伴在路旁查看布里剩下的一点盐。|On a wooded mountain path a man carries empty baskets. His companion examines the last grains of salt on a cloth.|竹林の山道で一人は空のかごを担ぎ、もう一人は布に残ったわずかな塩を見つめる。'),
 assembly:L('一位妇女捧着烧过的瓦片向会场发言。记事员停下了笔。|A woman holds a scorched tile and addresses the meeting. The clerk stops writing.|女性が焼けた瓦を手に発言し、書記が筆を止める。'),
 counter:L('木柜台上，伙计把一小块布递给农妇。身旁是算盘、种子和账册。|A clerk passes a cloth note across a wooden counter. An abacus, seeds and ledgers lie beside him.|店員が木の台越しに農婦に布幣を渡す。脇にそろばんと種と帳簿がある。'),
 weir:L('水从塘埂的缺口流下来。三个人站在锄头和石筐旁，一人指向对岸。|Water leaks through a gap in a pond bank. Three villagers gather beside tools and baskets of stones. One points across the water.|ため池の堤の隙間から水が漏れる。道具と石かごのそばで村人の一人が向こう岸を指す。'),
 mill:L('纱厂里，手上还拿着纱锭的女工转头望向厂门外的人群。|Inside a mill, a woman holding a bobbin looks out at the crowd beyond the gate.|紡績工場で糸巻きを手にした女性が門外の人だかりを見つめる。'),
 closed:L('手里拿着纸站在上锁的祠门前，巷里两个挑担人渐行渐远。|Paper in hand at a locked gate. Two porters walk away down a wet alley.|紙を手に、鎖の掛かった門の前に立つ。二人の荷担ぎが濡れた路地を去る。'),
 chase:L('稻田边，一头水牛低头吃草，穿蓝衣的放牛娃追着穿黄褐衣的伙伴。|A buffalo grazes by the paddies. A child in blue chases a playmate in ochre.|田のそばで水牛が草を食む。青い服の牛飼いの子が黄土色の服の仲間を追う。'),
 hunan:L('一位农民挑着担子，走在湖南稻田和村舍之间。|A farmer carries two baskets down a path between rice fields and village houses in Hunan.|湖南の水田と民家の間を、天秤棒に籠を下げた農民が歩く。'),
 granary:L('一位妇女在屋里的粮缸边清点余粮。|A woman checks the grain left in a storage jar inside her house.|家の中で女性がかめに残った穀物を確かめている。'),
 hall:L('三位妇女走向祠堂内的酒席，席间的人回头看她们。|Three women approach a feast in an ancestral hall. The diners turn to look.|三人の女性が祠堂の宴席へ向かい、食事中の人々が振り返る。'),
 register:L('一张木桌上摊着名册，村民们围在桌旁。|Villagers gather around an open register on a wooden table.|木の机に名簿が広げられ、村人が取り囲む。'),
 practice:L('月光下，一名青年拿着笔记本，望着延安的山坡和灯火。|A young person with a notebook looks towards the lamps and hills of Yan’an in the moonlight.|月明かりの下、手帳を手にした若者が延安の丘と灯を眺める。'),
 school:L('夜学的老师举起一株禾苗，学生在灯下围坐。|An evening teacher holds up a seedling to students seated by lamplight.|夜学の教師が苗を掲げ、灯の下で人々が耳を傾ける。'),
 tokyo:L('湿漉漉的东京街头，一名留学生在书店门前与店主交谈。|On a rain-damp Tokyo street a student speaks with a bookseller.|雨にぬれた東京の通りで、留学生が書店の主人と話し込む。'),
 bertram:L('记者和陪同者坐在窑洞门口，桌上放着笔记本和茶壶。|A reporter and his companion sit by a cave entrance. A notebook and kettle are on the table.|記者と同行者が窰洞の入口で机を囲む。机上には手帳とやかん。'),
 war:L('冒着黑烟的列车穿过田野，一家人背着行李走在铁道边。|A train trailing smoke crosses a field. A family walks beside the tracks carrying bundles.|煙を上げる列車が野を横切る。線路脇を荷物を背負った家族が歩く。'),
 dispatch:L('夜晚的报馆，编辑在收音机旁低头读稿。|In a newsroom at night, an editor reads copy beside a radio.|夜の新聞社で、編集者がラジオのそばで原稿を読む。'),
 yanan:L('露天戏台上，两位演员拿着红绸表演，观众在树下围坐。|Two actors perform with red scarves on an outdoor stage. Spectators sit under a tree.|屋外の舞台で二人が赤い布を手に演じ、観客は木の下に座る。'),
 press:L('一位印刷工在手压机旁查看刚印好的木刻。|A print worker inspects a fresh woodcut beside a hand press.|印刷工が手動印刷機のそばで刷りたての木版画を確かめる。'),
 chongqing:L('旅客沿重庆码头的石阶走向江边，轮船停靠在岸旁。|Travellers make their way down the steps to a steamer at a Chongqing wharf.|旅人が重慶の埠頭の石段を下りる。岸には汽船が停泊している。'),
 table:L('空着的会议桌上摊着文件，窗外是江面和山城。|Papers lie on an empty conference table overlooking a river and hillside city.|会議を終えた机の上に書類が広がり、窓から川と斜面の街が見える。')
}
export function SceneImage({id,sm=false}:{id:string;sm?:boolean}){
 const {t}=useBook()
 return <img src={art(id,sm)} alt={sm?'':t(ui.art)+' · '+t(descriptions[id]||ui.art)} className={'scene-img img-'+id} decoding="async" draggable={false}/>
}
export function OpenBook({id,full=false}:{id:string;full?:boolean}){
 const {t,user}=useBook()
 return <button className="text-btn" onClick={()=>read(id,full?0:undefined)}><BookOpen size={19}/>{t(full?ui.full:user.spots[id]?.line?ui.resume:ui.read)}</button>
}
export function Footer(){
 const {t,about}=useBook()
 return <footer className="footer wrap"><span>{t(collection)} &nbsp; · &nbsp; 1925 — 1949</span><button onClick={about}>{t(ui.source)}<ArrowUpRight size={14}/></button></footer>
}
export function Pager({index,total,prev,next}:{index:number;total:number;prev:()=>void;next:()=>void}){
 const {t}=useBook()
 return <div className="pager"><span><b>{num(index+1)}</b><i/> {num(total)}</span><IconBtn label={t(ui.previous)} onClick={prev}><ChevronLeft/></IconBtn><IconBtn label={t(ui.next)} onClick={next}><ChevronRight/></IconBtn></div>
}
export function Back({to,label}:{to:string;label?:string}){
 const {t}=useBook()
 return <button className="quiet" onClick={()=>go(to)}><ChevronLeft size={17}/>{label||t(ui.back)}</button>
}
export function Selected(){return <span className="chosen"><Check size={15}/></span>}
export const versionNotice=L('插图为当代艺术复原，声音为合成环境声。|The illustrations are modern reconstructions. The ambient sound is synthetic.|挿絵は現代の想像復元図で、環境音は合成したものです。')
