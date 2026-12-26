import './Meetings.css'
import {Check, Mail, Eye, Minus} from 'lucide-react'
import {useInk} from '../model'
import {Pick,Notice,useDial,type Part} from './Dials'
import {countBits,type Line} from './format'

export function Attendance({b}:{b:Part<'attendance'>}){
 const {t}=useInk()
 const [rounds,visit]=useDial(0),[hour]=useDial(1),[nearby]=useDial(2)
 const homes:[Line,Line,number,boolean][]=[
   ['渡船人|Ferry worker|渡し守','我送过末班船，夜里才有空。|I’m free only at night, after the last crossing.|最終の船を出した後、夜だけなら。',4,false],
   ['带孩子的母亲|A mother with children|子どもを育てる母','晌午有人代我照看。天黑以后过不了河。|Someone can mind the children at noon. I can’t cross after dark.|昼なら子どもを預けられる。暗くなると川を渡れない。',2,false],
   ['学徒|Apprentice|見習い','我也想认账本。铺子旁边早晚有空。先让我旁听一堂，报名的事再议。|I want to read the accounts. I’m free early or late near the shop. Let me listen in once before I sign up.|帳面は読めるようになりたい。店の近くなら朝か夜に間に合う。まず一度見学してから申し込むか決めたい。',5,true]
 ]
 const accepts=(j:number)=>!!(homes[j][2]&1<<hour)&&(!homes[j][3]||!!nearby)
 const signed=homes.filter((_,j)=>j!==2&&rounds&1<<j&&accepts(j))
 return <>
  <div className="study-plate village-school" data-case={b.kind}>
   <header>{t('陕甘宁边区|Shaanxi-Gansu-Ningxia|陝甘寧辺区')}<span>1944</span></header>
   <div className="population" aria-hidden="true">{Array.from({length:15},(_,i)=><i key={i} data-min={i<10}/>)}</div>
   <small>{t('一格十万人。文中说一百五十万人里一百多万人不识字。着色十格，只画出整百万，零头不详。|Each block stands for 100,000 people. The text says more than a million of 1.5 million could not read. The ten shaded blocks show only the first million.|一枠十万人。本文では百五十万人中、読み書きのできない人は百万人余り。塗った十枠はそのうち百万人分。端数は不明だ。')}</small>
   <hr/>
   <b>{t('本村设例 · 挨户问一问|Village example · Ask each household|村の設例・一軒ずつ聞く')}</b>
   {homes.map(([who,reply],i)=><button className="slip" key={i} aria-pressed={!!(rounds&1<<i)} data-toggle={i} onClick={()=>visit(rounds^1<<i)}>
     <span>{rounds&1<<i?<Check/>:<Mail/>}{t(who)}</span>
     {!!(rounds&1<<i)&&<span>{t(reply)}</span>}
    </button>)}
   <Pick group={1} label="开课时间|Time|時刻" options={['清早|Dawn|早朝','晌午|Noon|昼','夜里|Night|夜']}/>
   <Pick group={2} label="地点|Venue|場所" options={['祠堂|Ancestral hall|祠堂','铺子旁|By the shop|店のそば']}/>
  </div>
  <Notice>
   <b>{t('愿来又能来|Willing and able to come|希望して参加できる人')}　{signed.length}　{signed.map(([who])=>t(who)).join(' · ')}</b>
   {!!(rounds&4)&&accepts(2)&&<div>{t('学徒可来旁听。先不把他的名字上册。|The apprentice can visit. Leave the name off the roll for now.|見習いは見学できる。名簿に載せるのはまだ先だ。')}</div>}
   {rounds!==7&&t('还没问过的有|Households still to ask|まだ聞いていない家')} {rounds!==7?3-countBits(rounds):null}
   {rounds===7&&t('一处只排一个时辰，怎么排也有人赶不上。把到不了的算成不愿意，第二班就无从办起了。|No single time suits all three. If absence is taken for refusal, nobody will think to open a second class.|一つの時間帯だけでは来られない人がいる。その人を希望なしと数えれば、別の時間にもう一組開く考えも出てこない。')}
  </Notice>
 </>
}
export function Delegates({b}:{b:Part<'delegates'>}){
 const {t}=useInk(),[assembly]=useDial(0),[seen,reveal]=useDial(1)
 return <>
  <div className="study-plate councillors" data-case={b.kind}>
   <header>{t('重庆 · 七月七日|Chongqing · 7 July|重慶・七月七日')}<span>1945</span></header>
   <Pick group={0} label="会议|Meeting|会議" options={['国民参政会|People’s Political Council|国民参政会','国民大会|National Assembly|国民大会']}/>
   {assembly===0?<div>
    <div className="attendance-list" aria-hidden="true">{Array.from({length:290},(_,q)=><i key={q} data-in={!!seen&&q<180}/>)}</div>
    <small>{t('一格一人，依次填记。看不出个人姓名和座次。|One mark per member, filled in order. Names and seating unknown.|一点が一名分。順に記入したもので個人名や席順は不明。')}</small>
    <button className="case-primary" data-reveal="1" aria-expanded={!!seen} onClick={()=>reveal(1-seen)}>{seen?<Minus/>:<Eye/>}{t(seen?'只看定额|Show quota only|定員だけ見る':'对点出席人数|Count those present|出席者を数える')}</button>
   </div>:<div className="dispatch-strip">
    {seen>0?<small>{t('参政会签到簿另存 · 一百八十人已点过|Council roll filed separately · 180 counted|参政会の出席簿は別冊・百八十人を確認')}</small>:<small>{t('参政会签到簿还没有点过。|The council roll is still unchecked.|参政会の出席簿は未確認。')}</small>}
    <b>{t('原说十一月十二日召集|Proposed for 12 November|十一月十二日の招集案')}</b>
    {t('七月这一天，蒋介石说政府不拟提出具体方案，听取诸位意见。“诸位”是眼前的参政员。|On 7 July Chiang says the government will hear opinions without proposing a definite plan. His audience is the council then in session.|七月七日、蒋介石は具体案を出さずに意見を聴くと述べた。聞き手は今ここにいる参政員だ。')}
    </div>}
  </div>
  <Notice><b>{t(assembly?'国民大会 · 召集问题尚在议|Assembly · Convening still under discussion|国民大会・招集を協議中':seen?'到会 180　缺席 110|180 present · 110 absent|出席180　欠席110':'参政员定额 290|Council · 290 places|参政員の定員290')}</b>
  {t(assembly?'毛说赫尔利曾怂恿蒋召集这个大会，并据七月的发言估计此案将收场。到会的一百八十人不能记到这本册子里。|Mao says Hurley pressed Chiang to convene this assembly. From the July remarks he infers the plan is likely to lapse. The 180 belong to a different register.|毛はハーレーが蒋にこの大会の招集を促したとし、七月の発言から案は立ち消えになると見た。百八十人は別の名簿の数字だ。':seen?'按本文，中共无人出席，此外也有不少人缺席。把一百一十人都算在中共名下就错了。|Mao says no CCP members attended, and many others stayed away. All 110 absences cannot be assigned to the CCP.|本文によれば中共は全員欠席し、ほかにも欠席者は多かった。百十人をすべて中共とは数えられない。':'定额只说明应有的席位。翻出七月这次会议的签到数。|The quota counts places. Check how many attended in July.|定員から分かるのは席の数。七月の実際の出席を確かめよう。')}</Notice>
 </>
}
