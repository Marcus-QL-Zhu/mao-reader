import {useState} from 'react'
import {ArrowLeft,ArrowRight,BookOpen,Check,ChevronDown,ChevronRight,Compass,Feather,Info,Landmark,Map,MapPin,NotebookPen,RotateCcw,ScrollText,Wheat,BookOpenText} from 'lucide-react'
import {go,num,find,type Session} from './book'
import {storyById,ui,L} from './edition'
import {chapters,type Act} from './lessons'
import {household} from './household'
import {useBook,Back,SourceLink,SceneImage,Selected} from './common'

import {Clauses,StageWork,Desk,AfterChoice,IntoText} from './StoryDesk'
import {Onward,Contents,useVisit} from './Journey'
import {Extract,readHere} from './Extract'
import {SourceMap} from './Atlas'
import {Primer,primerTitle} from './Primer'
import {sound} from './sound'
const gates=[
 {icon:Wheat,title:L('农家的米缸|The rice jar|農家の米がめ'),caption:L('算一年的收支|Balance a household budget|一年の収支を計算する')},
 {icon:Landmark,title:L('祠堂的宴席|The clan hall|祠堂の宴席'),caption:L('看看谁能坐下|Who may sit here?|誰が座れるのか')},
 {icon:ScrollText,title:L('农会的名册|The register|農民協会の名簿'),caption:L('听听入会的理由|Hear why people joined|加入の動機を聞く')}
]
type Props={d:Session;put:(key:string,n:number)=>void}
function Ledger({d,put}:Props){
 const {t}=useBook(),{r,b,p,left,diff,receipt,amount}=household(d.choices)
 const costs=[{k:'rent',n:r,max:60,label:L('地租|Rent|小作料')},{k:'debt',n:b,max:30,label:L('还债|Debt|借金返済')}]
 return <div className="ledger">
  <div className="account"><span>{t(L('收成|Harvest|収穫'))} <b>100</b></span><span>{t(L('剩余口粮|Remaining|手元に残る量'))} <b>{left}</b></span></div>
  <div className="grain-bar" aria-hidden><i style={{width:r+'%'}}/><i style={{width:b+'%'}}/><i style={{width:left+'%'}}/></div>
  {costs.map(a=><label key={a.k}><span>{t(a.label)}</span><input type="range" min={0} max={a.max} step="5" value={a.n} onChange={e=>put(a.k,+e.target.value)}/><b>{a.n}</b></label>)}
  <div className="rice-price"><span>{t(L('米价|Rice price|米価'))}</span><div>{[1,2,3].map(i=><button key={i} aria-pressed={p===i} onClick={()=>put('price',i)}>× {i}</button>)}</div></div>
  <div aria-live="polite" className="rice-result">
    <strong>{t(diff<0?L('还缺|Shortfall|不足'):diff>0?L('可出售|Surplus|余剰'):L('刚好够吃|Just enough|過不足なし'))} {diff!==0&&Math.abs(diff)}</strong>
    <span>{t(receipt)}　{amount}</span>
  </div>
  <p className="smallprint">{t(L('教学假设，所有数字均为示例。每份粮基准价为 1，未计种子等其他开支。|Illustrative numbers only. The base price is 1 per measure. Seed and other costs are omitted.|教材用の仮定。基準単価は1。種子などの支出は省略している。'))}</p>
 </div>
}
const prompts:Record<string,ReturnType<typeof L>>={
 hunan:L('同一次变化，谁得到权力，谁失去了什么？|Who gained power, and what did others lose?|誰が力を得て、誰が何を失ったか。'),
 practice:L('哪条新材料改变了你的第一印象？|Which evidence changed your first impression?|最初の印象を変えた手がかりは何か。'),
 bertram:L('如果还可以追问一次，你想让谁来回答？|One more question. Whom would you ask?|もう一つだけ質問できるなら、誰に何を聞くか。'),
 war:L('哪些当时还不知道的事会改变你的判断？|What unknowns could change your assessment?|当時わからなかった何が、判断を変えうるか。'),
 yanan:L('改稿后，谁有权决定这出戏演给谁看？|After the revision, who decides whom the play should address?|書き直した後、誰がこの劇を誰のために上演するかを決めるのか。'),
 chongqing:L('写一条消息，把共识和仍有争议的事分开。|Write a dispatch separating agreements from disputes.|合意点と争点を分け、短い記事を書こう。')
}
export default function Scene({id,start}:{id:string;start:string}){
 const {t,user,set,about}=useBook()
 const s=storyById(id),sid=s.id, acts=chapters[sid]
 const session:Session=user.stories[sid]||{choices:{},act:0,memo:'',when:Date.now()}
 const cap=(n:number)=>Math.min(acts.length,Math.max(0,Math.floor(n)||0))
 const [i,turn]=useState(()=>cap(start?+start:session.act))
 const [draft,type]=useState(session.memo)
 const [overlay,popup]=useState<''|'primer'|'map'|'route'>('')
 useVisit(sid==='hunan'?'':'scene/'+sid+'/'+i)
 const act:Act|undefined=acts[i]
 const isFinal=i===acts.length
 const prior=session.choices[i]
 const goStep=(n:number)=>{
   turn(n)
   const url=new URL(location.href)
   url.hash='scene/'+sid+'/'+n
   try{history.replaceState({},'',url)}catch{}
 }
 const goto=(n:number)=>{const a=cap(n);goStep(a);patch({act:a});window.scrollTo(0,0)}
 const patch=(partial:Partial<Session>)=>set({stories:{...user.stories,[sid]:{...session,...partial,version:2,when:Date.now()}}})
 const put=(k:string,n:number)=>{sound.cue('paper');patch({choices:{...session.choices,[k]:n,...(k==='stage'?{phase:(session.choices.phase||1)|(1<<n)}:{})}})}
 const seen=(a:number)=>session.seen?.includes(String(a))||session.choices[a]!==undefined
 const follow=(a:number)=>{sound.cue(sid==='war'?'wire':'paper');const j=cap(a);goStep(j);patch({act:j,done:j===acts.length||session.done,seen:[...new Set([...(session.seen||[]),String(i)])]});window.scrollTo(0,0)}
 const write=(v:string)=>{type(v);patch({memo:v})}
 const toBook=()=>{
   patch({done:true,act:acts.length})
   readHere(s.aid,0)
 }
 const book=find(s.aid)!
 const opening=i===0&&sid==='hunan'
 const visual=act?.img||sid
 const goMap=()=>popup('map')
 const when=sid==='war'&&i===0?L('1938 年 4 月 11 日|11 April 1938|1938年4月11日'):sid==='war'&&i===1?L('1938 年 5 月 21 日|21 May 1938|1938年5月21日'):sid==='bertram'&&!i?L('1905 年|1905|1905年'):sid==='practice'&&i<2?L('1927 年初|Early 1927|1927年初め'):s.when
 const where=sid==='war'&&i===0?L('上海 · 台儿庄|Shanghai · Taierzhuang|上海・台児荘'):sid==='war'&&i===1?L('东京 · 徐州|Tokyo · Xuzhou|東京・徐州'):sid==='bertram'&&!i?L('日本 · 东京|Tokyo, Japan|日本・東京'):sid==='practice'&&i<2?L('湖南 · 学校|School in Hunan|湖南の学校'):s.place
 const era=sid==='war'&&i===0?'apr38':sid==='practice'&&i<2?'village':sid==='bertram'&&i===0?'print':s.map
 const allowed=sid==='war'&&i>=1?['apr38','may38']:sid==='bertram'&&i>=1?['print','nov31','jul37','oct37']:[era]
 const spot=era==='print'?'tokyo':era==='apr38'?'taierzhuang':era==='village'?'xiangtan':s.point
 const route=sid==='hunan'?'village':'scene/'+sid+'/'+i
 const imgText=t(act?.title||s.title)
 return <main className={'scene-page story-'+sid+(opening?' opening':'')+(isFinal?' recap':'')}>
  <div className="scene-toolbar wrap">
   <Back to="home" label={t(L('历史现场|All scenes|歴史の現場'))}/>
   <div className="scene-steps">{[...acts,null].map((item,idx)=><button key={idx} className={(i===idx?'now ':'')+(seen(idx)?'past':'')} aria-label={item?t(item.title):t(ui.notes)} title={item?t(item.title):t(ui.notes)} onClick={()=>goto(idx)}>{item?num(idx+1):<Feather size={16}/>}</button>)}</div>
   <button className="quiet" onClick={goMap}><Map size={17}/><span>{t(L('看地图|View map|地図を見る'))}</span></button>
  </div>
  <div className="scene-spread" key={i}>
   <section className={'scene-frame media-'+visual}>
     <SceneImage id={visual}/>
     <button className="recon" onClick={about}><Info size={13}/>{t(ui.art)}</button>
     {opening&&<div className="hotspots">{gates.map((g,j)=><button key={j} onClick={()=>follow(j+1)}><i/>{t(g.title)}</button>)}</div>}
     <div className="frame-caption"><div><span>{t(when)}</span>　/　{t(where)}</div><h2>{t(s.short)}</h2></div>
   </section>
   <section className="scene-leaf">
     <div className="leaf-inner">
      <div className="kicker"><span className="rule"/>{t(s.role)}　·　{num(i+1)} / {num(acts.length+1)}</div>
      <div className="leaf-guide"><button className="text-btn" onClick={()=>popup('primer')}><BookOpenText size={15}/>{t(primerTitle)}</button>
        <button className="text-btn" onClick={()=>popup('route')}><Compass size={15}/>{t(L('行程|Journey|行程'))}</button></div>
       {isFinal?<>
       <h1>{t(L('带着问题，打开原文|Take your question to the text|問いを抱いて本文へ'))}</h1>
       <h3>{t(book.titles)}</h3>
       <div className="answer-list">{sid!=='war'&&acts.map((a,j)=>{
        const sel=a.options?.[session.choices[j]]
        return sel?<button key={j} onClick={()=>goto(j)}><small>{t(a.title)}</small><b>{t(sel.label)}</b><ChevronRight size={16}/></button>:null
       })}</div>
       <IntoText sid={sid} d={session} goto={goto}/>
        <Memo text={draft} onChange={write} sid={sid}/>
       <div className="scene-next">
        <button className="quiet" onClick={()=>goto(0)}><RotateCcw size={15}/>{t(L('重访现场|Revisit|もう一度見る'))}</button>
        <button className="primary" onClick={toBook}><BookOpen size={18}/>{t(ui.full)}</button>
       </div>
       <div className="onward-station"><span>{t(L('下一站|Next stop|次の場面'))}</span>{sid==='hunan'?<a className="primary" href="#village">{t(L('到村里赶集|Go to market|村の市へ'))}<ArrowRight size={16}/></a>:<Onward to={route}/>}</div>
       <button className="lower-link" onClick={()=>go('journal')}>{t(L('查看我的手记|View notebook|ノートを開く'))}<ArrowRight size={16}/></button>
      </>:<>
       <h1>{imgText}</h1>
       <p className="narrative">{t(act!.body)}</p>
       <Desk sid={sid} index={i} d={session} save={patch}/>
       {opening&&<div className="gates">{gates.map(({title,icon:Icon,caption},j)=><button key={j} onClick={()=>follow(j+1)}><Icon size={23}/><span><strong>{t(title)}</strong><small>{t(caption)}</small></span>{seen(j+1)?<Check size={17}/>:<ArrowRight size={18}/>}</button>)}</div>}
       {act?.kind==='ledger'&&<Ledger d={session} put={put}/>}
       {act?.kind==='time'&&<StageWork d={session} put={put}/>}
       {act?.kind==='pact'&&<Clauses d={session} put={put}/>}
       {act?.kind==='map'&&<button className="mini-map" onClick={goMap}><MapPin size={17}/>{t(L('对照台儿庄和徐州的战线|Compare the fronts at Taierzhuang and Xuzhou|台児荘と徐州の戦線を比較'))}<ArrowRight size={16}/></button>}
       {act?.options&&<div className="questions">
         <h3>{act.ask&&t(act.ask)}</h3>
         {act.options.map((o,j)=><button key={j} aria-pressed={prior===j} onClick={()=>put(String(i),j)}><span>{String.fromCharCode(65+j)}</span><b>{t(o.label)}</b>{prior===j&&<Selected/>}</button>)}
         {act.options[prior]&&<p className="reply" aria-live="polite">{t(act.options[prior].response)}</p>}
       </div>}
       <AfterChoice sid={sid} index={i} d={session} save={patch}/>
       {opening&&<div className="scene-extra"><a className="text-btn" href="#thread/lease">{t(L('回到加租那年|Go back to the rent demand|値上げの年へ'))} →</a><a className="text-btn" href="#village">{t(L('去赶集|Go to market|市へ'))} →</a></div>}
       {act?.ref&&<SourceLink source={act.ref}/>}
       {sid==='bertram'&&i===0&&<button className="mini-map" onClick={()=>go('crossing/0')}><BookOpen size={17}/>{t(L('专题 · 从东京书店到延安窑洞|Feature · Tokyo to Yan’an|特集・東京から延安へ'))}<ArrowRight size={16}/></button>}
       <div className="scene-next">
         {i>0?<button className="quiet" onClick={()=>goto(i-1)}><ArrowLeft size={16}/>{t(L('上一幕|Back|前へ'))}</button>:<button className="quiet" onClick={()=>readHere(s.aid,0)}><BookOpen size={15}/>{t(ui.read)}</button>}
         <button className="primary" onClick={()=>follow(i+1)}>{t(i===acts.length-1?L('整理手记|Reflect|ノートへ'):opening?L('先去米缸旁|Start at the jar|米がめへ'):ui.nextPage)}<ArrowRight size={18}/></button>
       </div>
       {i>0&&sid==='hunan'&&i<4&&<button className="lower-link" onClick={()=>goto(0)}><Compass size={16}/>{t(L('回村口选地点|Choose a village stop|村の入口に戻る'))}</button>}
       {act&&!(sid==='bertram'&&i===0)&&!(sid==='chongqing'&&i===0)&&!(sid==='war'&&i<2)&&<details className="chapter-cite"><summary><BookOpen size={16}/>{t(L('这段导读依据什么？|Where is this in the text?|本文の根拠を読む'))}<ChevronDown size={16}/></summary>
        <Extract aid={act.aid||s.aid} at={act.at}/>
        {sid==='bertram'&&i===2&&<Extract aid={s.aid} at={25} phrase={prior===0?L('不加侮辱|neither humiliate|侮辱も'):undefined}/>}
        {sid==='hunan'&&i===3&&<><Extract aid={s.aid} at={20}/><Extract aid={s.aid} at={21}/></>}
        {sid==='hunan'&&i===1&&<Extract aid={s.aid} at={38}/>}
       </details>}
      </>}
     </div>
   </section>
  </div>
  {overlay==='primer'&&<Primer a={book} line={act?.at||0} jump={k=>readHere(s.aid,k)} close={()=>popup('')}/>}
  {overlay==='route'&&<Contents at={route} close={()=>popup('')}/>}
  {overlay==='map'&&<SourceMap date={era} allowed={allowed} point={spot} onClose={()=>popup('')}/>}
 </main>
}
function Memo({text,onChange,sid}:{text:string;onChange:(v:string)=>void;sid:string}){
 const {t}=useBook()
 return <label className="scene-memo"><span><NotebookPen size={17}/>{t(prompts[sid])}</span>
  <textarea value={text} rows={4} onChange={e=>onChange(e.currentTarget.value)} placeholder={t(L('记下此刻的想法，也可以稍后再写。|Jot down a thought, or return later.|今の考えを書き留めよう。後でも書けます。'))}/>
  <small>{t(ui.private)}</small></label>
}
