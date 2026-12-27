import './Orchard.css'
import {Eye,Minus,Check,Plus} from 'lucide-react'
import {useInk} from '../model'
import {color} from '../../src/epochs'
import {Pick,useDial,Notice,type Part} from './Dials'
import {type Line,countBits} from './format'
export function Peach({b}:{b:Part<'peach'>}){
 const {t}=useInk(),[town]=useDial(2)
 const places:Line[]=['上海等大城市|Shanghai and other large cities|上海などの大都市','铁路沿线中小城|Railway towns|鉄道沿線の中小都市','连成片的乡村|Linked rural areas|一続きの農村']
 const forecasts:Line[]=['毛估计上海、南京、杭州这些大桃子会落到蒋介石手里。|Mao expects Chiang to take the big peaches of Shanghai, Nanjing and Hangzhou.|上海、南京、杭州という大きな桃は蒋介石が取ると見た。','文中举正太、胶济等铁路。双方都要争，毛说还不知道最后归谁。|Along lines including the Zhengtai and Jiaoji, Mao expects a contest with the outcome open.|正太線、膠済線などは双方が争い、どちらの手に入るかまだ分からないとした。','在河北等地相连的大片乡村和一批中小城，毛说自己这边有把握。|Mao expresses confidence about linked tracts of countryside and towns in Hebei and elsewhere.|河北などの広く連なる農村と中小都市については、自分たちに見込みがあるとした。']
 return <>
  <div className="study-plate peach-ledger" data-case={b.kind}>
   <header>{t('延安 · 八月十三日|Yan’an · 13 August|延安・八月十三日')}<span>1945</span></header>
   <svg viewBox="0 0 340 158" aria-hidden="true">
    <path d="M0 98L70 68L102 71L158 97L198 85L238 56L258 52L302 79L340 69V158H0Z" fill="#b2a577"/>
    <path fill="#67643e" d="M0 115L87 102L167 108L219 100L284 74L340 96V158H0Z"/>
    <path fill="#f6e8c7" d="M0 122Q85 100 340 145V158H0ZM191 106L262 87L286 89L244 98L259 95L229 105Z"/>
    <g>
     <path fill="#36271c" d="M120 145L138 128L145 90L130 65L74 43L124 55L95 16L146 59L175 19L161 63L242 34L171 76L156 124L179 144L137 138Z"/>
     {[[88,38],[114,31],[148,46],[179,25],[200,48],[230,33],[116,69],[166,74],[74,45]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+') rotate('+(i%2?28:-26)+')'}><path fill="#393c26" d="M-28 0 Q-4 -24 26 -5 Q12 15 -28 0"/><path fill="#ada464" d="M-19 1 L20 -7 L3 -1Z"/></g>)}
     {[[93,54],[185,67],[221,43],[124,77]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}><path d="M0 -7C14 -16 20 2 0 15C-19 5 -15 -14 0 -7" fill="#b82615" stroke="#fff2cc" strokeWidth="1.4"/><path d="M0 -5Q5 0 1 9" stroke="#751909" strokeWidth="1.5" fill="none"/></g>)}
    </g>
    {[19,251].map(x=><g key={x} transform={'translate('+x+' 109)'}><path fill="#422a1c" d="M0 0H34L31 29H3Z"/><path fill="none" d="M2 0Q17 -34 32 0" stroke="#422a1c" strokeWidth="3"/><path stroke="#ecdbb3" d="M2 6H32M3 22H30" strokeWidth="2"/></g>)}
   </svg>
   <div className="dispatch-strip">{t('照毛泽东的比方，解放区人民挑水浇了八年树，桃子该由他们摘。可是到了接收城市的时候，实际能摘到的又是哪几处？|In Mao’s analogy, people in the Communist areas had watered the tree for eight years and deserved its fruit. Which cities did he actually expect them to take over?|毛のたとえでは、八年間木に水をやった解放区の人々に桃を取る権利がある。実際にどの町を受け取れると見たのだろう。')}</div>
   <Pick group={2} label="文中举例|Examples|本文の例" options={places}/>
  </div>
  <Notice><b>{t('八月十三日的估计|Forecast on 13 August|八月十三日の見通し')}</b>{t(forecasts[town])}</Notice>
 </>
}
export function Handover({b}:{b:Part<'handover'>}){
 const {t}=useInk(),[bits,pin]=useDial(0),[site]=useDial(1)
 const orders:Line[]=['延安 · 八月十日|Yan’an · 10 Aug|延安・八月十日','重庆 · 十一日广播|Chongqing · 11 Aug|重慶・十一日の放送']
 const desks:Line[]=['城门|City gate|城門','车站|Station|駅','县公署|County office|県公署']
 const ledgers:Line[][]=[
  ['附近解放区武装可以发出通牒，限日军交械，进城接管。|Forces in nearby liberated areas may demand surrender from Japanese troops and take over the town.|近くの解放区部隊は日本軍に武器の引き渡しを求め、町に入って接収できる。','解放区部队获准接收交通要道，维持秩序。|The order authorizes those forces to take over transport routes and maintain order.|解放区部隊に交通の要所の接収と秩序の維持を認める。','朱德的命令还准委任专员，办理当地行政。|Zhu De’s order also provides for a commissioner to run local administration.|朱徳の命令では行政を扱う専員も任命できる。'],
  ['第十八集团军原地待命，另电各战区将士积极推进。两种收报人。|The Eighteenth Group Army is to stand by. A separate message directs troops of the war zones to advance.|第十八集団軍は現地で待機。各戦区の将兵には前進せよと別に伝えた。','原地待命的命令也约束往车站去的第十八集团军。广播没有开列本站接收人。|The order to stand by also binds units of the Eighteenth Group Army near the station. The broadcast names no recipient here.|待機命令は駅のそばの第十八集団軍にも及ぶ。放送にこの駅の接収者の名はない。','据本文，蒋令所谓地下军和伪军维持治安。当地官署谁来接手，文中没有点名。|According to Mao, Chiang left policing to the so-called underground and puppet troops. No official for this office is named.|本文によれば蒋は地下軍と傀儡軍に治安維持を命じた。この役所の後任者の名は出ない。']]
 return <>
  <div className="study-plate handover-plan" data-case={b.kind}>
    <header>{t('一座城 · 示意|One town · diagram|ある町の模式図')}<span>{countBits(bits)} / 2</span></header>
    <div className="period-tabs">{orders.map((name,i)=><button key={i} data-toggle={i} aria-pressed={!!(bits&1<<i)} style={{borderLeft:'5px solid '+(i?color.nanjing:color.eighth)}} onClick={()=>pin(bits^1<<i)}>{bits&1<<i?<Check/>:<Plus/>}{t(name)}</button>)}</div>
    <svg viewBox="0 0 340 163" aria-hidden="true">
     <rect width="340" height="163" fill="#ead6a6"/>
     <path d="M0 112Q88 125 102 142T228 126T340 134" stroke="#83a7ad" fill="none" strokeWidth="18"/>
     <path d="M105 21H238V123H105Z" stroke="#5e593f" strokeWidth="5" fill="#f9e9c8"/>
     <path d="M27 45H247M122 15V140M174 23V122M218 23V122M81 77H321M83 101H244" stroke="#c5ae86" fill="none" strokeWidth="5"/>
     <path d="M268 0V163M276 0V163" stroke="#554d38" fill="none" strokeWidth="2"/>
     <path d="M272 0V163" stroke="#554d38" strokeDasharray="3 6" strokeWidth="20"/>
     {[[105,77],[272,76],[174,45]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>
      <circle r={site===i?19:14} stroke="#312118" strokeWidth={site===i?3:1} fill="#fff5d2"/>
      <text textAnchor="middle" y="6" fontSize="19" fontWeight="800" fill="#34241d">{i+1}</text>
      {site===i&&<>{!!(bits&1)&&<path stroke={color.eighth} strokeWidth="6" d="M-25 -2a25 25 0 0 1 50 0" fill="none"/>}
      {!!(bits&2)&&<path stroke={color.nanjing} strokeWidth="6" d="M-25 2a25 25 0 0 0 50 0" fill="none"/>}</>}
     </g>)}
    </svg>
    <Pick group={1} options={desks.map((d,i)=>d.split('|').map(s=>(i+1)+' · '+s).join('|') as Line)} label="看一处|Select a place|場所を選ぶ"/>
    <small>{t('圆弧记命令所及，不作占领记号。|Arcs mark orders in force on paper. They show no transfer of control.|円弧は命令の及ぶ先。占領を表す印ではない。')}</small>
  </div>
  <Notice>{!bits?t('先把两方文件各钉上去。|Pin the two orders to the plan.|双方の文書を図に留める。'):orders.map((name,i)=>bits&1<<i?<div key={i}><b style={{color:i?color.nanjing:color.eighth}}>{t(name)}</b>{t(ledgers[i][site])}</div>:null)}
   {!!(bits&1)&&<div><b>{t('命令里的日期|Dating the order|命令の日付')}</b>{t('注一收的八月十日命令已写“日本已宣布无条件投降”。对看外交文件，十日日本提出附条件的接受，十四日最后决定，十五日广播，九月二日签字。命令保存了当时的说法。|The 10 August order in note 1 already speaks of an announcement of unconditional surrender. Diplomatic records show a qualified offer on the 10th, the final decision on the 14th, a broadcast on the 15th and signature on 2 September. Read the order as wording of the time.|注一の八月十日命令はすでに日本が無条件降伏を表明したと記す。外交記録では十日に条件付きの申入れ、十四日に最終決定、十五日に放送、九月二日に調印。命令は当時の表現を伝える。')}</div>}
   {bits===3&&<div>{t('接管的权限撞在一处了。要画哪天谁真的进了城，还须另找交接记录。|The claims collide. To put an actual entry date on the map we would need a local handover record.|接収の権限がぶつかった。実際にいつ誰が町に入ったかは現地の引き継ぎ記録が要る。')}</div>}</Notice>
 </>
}
