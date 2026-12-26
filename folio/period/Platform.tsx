import './Platform.css'
import {Check,Plus,Eye,Minus} from 'lucide-react'
import {useInk} from '../model'
import {Pick,Notice,useDial,type Part} from './Dials'
import {countBits,type Line} from './format'

export function Parable({b}:{b:Part<'parable'>}){
 const {t}=useInk(),[agenda,write]=useDial(0),[line]=useDial(1),[outside,speak]=useDial(2)
 const acts:Line[]=['决定党的路线|Decide the Party line|党の路線を決める','通过新党章|Adopt new Party rules|新しい党規約を採択','选举中央委员会|Elect the Central Committee|中央委員会を選出']
 const work:Line[]=[
  '路线定了。发动群众、打败日本侵略者、建设新中国，都还要在会外去做。|The line is settled. Mobilizing the people, defeating the Japanese invaders and building a new China remain to be done outside.|路線は決まった。民衆を動かし、日本の侵略者を打ち破り、新中国を建てる仕事はこれからだ。',
  '党章管党内。要使党外的人一道做事，还得听凭他们自愿。|The rules govern Party members. People outside must choose whether to join the work.|規約が及ぶのは党員まで。党外の人が加わるかどうかは自分で決める。',
  '选出的是中央委员会。散会以后，还要领导全党去办议定的事。|The Central Committee was elected. It must now lead the Party in carrying out the decisions.|選んだのは中央委員会。閉会後は全党を率いて決定を実行する。'
 ]
 const speech:[Line,Line,Line][]=[
 ['拦路|In the way|道をふさぐ','太行、王屋两座山，挡在愚公家门前。|The Taihang and Wangwu mountains block the way out of the old man’s home.|太行山と王屋山が愚公の家の前に立ちはだかる。','讲到中国，毛把两座山比作帝国主义和封建主义。|Speaking of China, Mao names the two mountains imperialism and feudalism.|中国に話を移し、毛は二つの山を帝国主義と封建主義にたとえる。'],
 ['挖山|Digging|山を掘る','智叟只数眼前的父子。愚公把孙子和往后的人都数上了。|The wise man counts a father and sons. The old man counts his grandchildren and the generations after them.|智叟が数えるのは父子だけ。愚公は孫から先の代まで数える。','闭幕词把决定动手、坚持工作的一方说成共产党。|In the address the Communist Party is the one that decides to dig and keeps at it.|閉会の辞で、掘ろうと決意し仕事を続けるのは共産党だ。'],
 ['搬走|Moving the mountains|山を移す','上帝受了感动，派两个神仙来背山。|Moved by the old man, the Lord of Heaven sends two immortals to carry the mountains away.|天帝が心を動かされ、二人の神仙を遣わして山を背負わせる。','讲演到这里，上帝换成了全国人民。人民自己愿意一道来挖，散会后才有了帮手。|In the address the people of China take the place of Heaven. Help comes if they freely join in the digging after the congress.|ここで天帝に当たるのは全国の民衆だ。散会後、自分から一緒に掘ろうとする人が加わって初めて力になる。']]
 return <>
  <div className="study-plate mountains" data-case={b.kind}>
   <header>{t('七大纪要 · 六月十一日|Seventh Congress · 11 June|第七回党大会・六月十一日')}<span>{countBits(agenda)} / 3</span></header>
   {acts.map((x,i)=><button key={i} className="ticket" aria-pressed={!!(agenda&1<<i)} data-toggle={i} onClick={()=>write(agenda^1<<i)}>{agenda&1<<i?<Check/>:<Plus/>}{t(x)}</button>)}
   {work.map((row,i)=>agenda&1<<i?<div className="case-minute" key={i}>{t(row)}</div>:null)}
   <svg viewBox="0 0 344 106" aria-hidden="true">
    <defs><pattern id="mtCuts" width="8" height="32" patternTransform="rotate(35)" patternUnits="userSpaceOnUse"><path d="M0 32V0H7L4 7L6 17Z" fill="#352c21"/></pattern></defs>
    <circle cx="208" cy="39" r="30" fill="#a22e1b"/>
    <path fill="#807652" d="M0 85L30 73L48 52L82 57L137 41L200 60L256 46L344 65L344 106H0Z"/>
    <path fill="url(#mtCuts)" d="M0 97L53 66L78 33L98 24L120 4L129 5L157 38L167 39L196 83L223 65L232 48L268 23L279 25L318 65L344 75V106H0Z"/>
    <path d="M0 101L50 88L122 16L93 59L72 84L120 49L111 75L147 52L161 70L195 88L237 68L267 31L251 66L293 46L315 78L344 83V106H0Z" fill="#302a22"/>
    <path d="M15 102Q37 91 49 95L48 89Q92 95 106 86L150 85L118 89L121 93L90 94L102 100L60 97Z" fill="#ecdcb6"/>
   </svg>
   <Pick group={1} label="移山的故事|In the parable|寓話" options={speech.map(row=>row[0])}/>
   <div className="dispatch-strip">{t(speech[line][1])}</div>
   <button className="case-primary" data-reveal="2" aria-expanded={!!outside} onClick={()=>speak(1-outside)}>
    {outside?<Minus/>:<Eye/>}{t(outside?'只读故事|Read the tale alone|寓話だけ読む':'把故事带出会场|Take the story outside|会場の外へ話を伝える')}
   </button>
  </div>
  <Notice>
   {agenda===7?<b>{t('大会办完的三件事已经记全。|All three decisions recorded.|大会で済ませた三件がそろった。')}</b>:<b>{t('先记下会内办的事，再看会外的人。|Record what the delegates did. Then look outside.|会場で済んだことを書き留め、外の人に目を向ける。')}</b>}
   {!!outside&&t(speech[line][2])}
  </Notice>
 </>
}
export function Sequence({b}:{b:Part<'sequence'>}){
 const {t}=useInk(),[source]=useDial(0),[year,change]=useDial(1)
 return <>
  <div className="study-plate sequence" data-case={b.kind}>
   <header>{t(b.heading)}<span>{t(b.times[year])}</span></header>
   <Pick group={0} label={b.heading} options={b.keys}/>
   <div className="seq-column" style={{gridTemplateColumns:'repeat('+b.times.length+',1fr)'}}>
    {b.times.map((title,k)=><button key={k} data-dial="1" data-to={k} aria-pressed={year===k} onClick={()=>change(k)}>{t(title)}</button>)}
   </div>
   {b.rows.map(([name,guess,record],q)=><div key={q} className="seq-row">
    <b>{t(name)}</b><div className="seq-column" style={{gridTemplateColumns:'repeat('+b.times.length+',1fr)'}}>
      {b.times.map((_,n)=><span key={n} data-ink={n>=(source?record:guess)&&n<=year} data-year={n===year}>{n===(source?record:guess)&&n<=year?'◆':' '}</span>)}
    </div>
   </div>)}
  </div>
  <Notice>{t(b.entries[year][source])}</Notice>
 </>
}
