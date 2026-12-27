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
