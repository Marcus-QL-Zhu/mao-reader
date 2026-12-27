import {useEffect,useLayoutEffect,useRef,useState,type ReactNode} from 'react'
import {ArrowLeft,ArrowRight,BookOpen,ChevronRight,Maximize,Pause,Play,RotateCcw,Volume2,VolumeX,Map as MapIcon,ScrollText,CornerDownRight} from 'lucide-react'
import {num,issued} from '../src/book'
import {trail,phase,stops,type Point,type Words} from './catalog'
import {plate,useInk,atText} from './model'
import {project,type Controller} from './player'
import {Occasion,OccasionEnd} from './readings/Leaves'
import {annotations} from './annotations'
import {Hunan} from './Hunan'
import {Beyond} from './Beyond'

function Opening(){
 const {visit,article,route,t,lang,sources,read}=useInk()
 const value=atText([route.id,75],lang)
 const mark=t('轿工要失业|The bearers will lose their jobs.|駕籠かきは仕事を失う。'),ix=value.indexOf(mark)
 return <section id="stage" className="stage" aria-label={t(visit.name)+' · '+t(visit.lead)}>
   <div id="inside"><img src={plate('field')} className="plate" alt={t('轿窗外，田里人抬起头来。|Someone in the fields looks up at the chair.|駕籠の窓の外で、田の人が顔を上げる。')}/><div className="matte"/><div className="jamb jambLeft"/><div className="jamb jambTop"/><div className="jamb jambBottom"/></div>
   <div id="outside"><img src={plate('shoulder')} className="plate" alt={t('轿杠压在前头那人的肩上。|The pole presses into the lead bearer’s shoulder.|棒が先棒の男の肩に食い込む。')}/>
    <div className="caption">
     <small>{t('湘乡　·　轿外|Xiangxiang · Outside|湘郷　駕籠の外')}</small>
     <strong>{t('轿子打烂了，阔人省了钱。|Smash the chair. The rich man saves his fare.|駕籠を壊せば、金持ちは出費が減る。')}<br/>{t('轿工却丢了饭碗。|The bearer loses his living.|駕籠かきは仕事を失う。')}</strong>
     <span>{t('据《湖南农民运动考察报告》改写|After the Hunan Report|湖南農民運動視察報告からの翻案')}</span>
    </div>
   </div>
   <canvas id="cloth" aria-hidden="true"/><div id="backup"/>
   <div id="title"><div className="coverType"><div className="date">{t(visit.where)}<br/>{t('一九二六至一九二七|1926 — 1927|一九二六〜二七年')}</div>
    <h1>{lang==='en'?<>On his<br/>shoulders</>:lang==='ja'?<>駕籠かきの肩</>:'换肩'}</h1>
    <div className="swatch" aria-hidden="true"><i/><i/><i/><i/></div></div></div>
   <div id="arrival">{t('一九二七年初，毛泽东到湖南五县调查。|Early in 1927, Mao Zedong visited five counties in Hunan.|一九二七年初め、毛沢東は湖南の五県を調べて歩いた。')}<br/>{t('先坐一回轿。|Take a seat in the sedan chair.|まず駕籠に乗ってみる。')}</div>
   <div className="gesture" id="gesture"><span><ArrowRight/></span><b>{t('轻点或向右拉开轿帘|Tap or pull right|タップか右へ引く')}</b></div>
   <span className="made">{t('木刻想象图|Imagined woodcut|創作版画')}</span>
   <div id="shutter"/>
   <article id="page" className="paper">
    <span className="eyebrow">{t('第九件　农民诸禁|IX　Prohibitions imposed by the peasants|第九項　農民のさまざまな禁令')}</span>
    <h2>{lang==='en'?<><span className="full-heading">{t(article.titles)}</span><span className="pocket-heading" title={t(article.titles)}>The Peasant Movement in Hunan</span></>:t(article.titles)}</h2>
    <small>{t('毛泽东|Mao Zedong|毛沢東')} · {issued(article.date,lang)} · {t('原文节选|Working translation|試訳')}</small>
    <p id="quotation">{ix<0?value:<>{value.slice(0,ix)}<mark>{mark}</mark>{value.slice(ix+mark.length)}</>}</p>
     <div className="note-plain">{t('农民协会，农民自己结的团体，乡下人简称农会。|Local peasants formed organisations known as peasant associations.|農民が自らつくった団体を農民協会といい、農会と略す。')}</div>
    <h3 className="eyebrow">{t('调查缘起　·　本版导读|Why Mao went to Hunan · Reading guide|調査のきっかけ　・　本版の解説')}</h3>
    <Occasion id="v1-02"/>
    <OccasionEnd id="v1-02"/>
   <button className="inline-ref" onClick={()=>read('v1-02',annotations['v1-02'].focus[0],true)}>{t(annotations['v1-02'].focus[1])} §125</button>
   <div className="actions"><button className="red" onClick={()=>read()}><BookOpen/>{t('接读全文|Full text|全文へ')} §76</button><button className="link" onClick={()=>sources()}>{t('版本与出处|Sources|出典')}</button></div>
   </article>
  </section>
}
export function Theatre(){
 const ctx=useInk(),{t,visit,route,seek,progress,lang,audio,ambience,full,canFull,drawer,enter,open}=ctx
 const i=route.visit,j=route.cue
 const film=useRef<HTMLDivElement>(null)
 const ctrl=useRef<Controller>(null)
 const [playing,play]=useState(false),[end,finish]=useState(route.pos>=.999)
 useLayoutEffect(()=>{
   if(i)return
   const c=project(film.current!,route.pos,(p)=>{progress(p);finish(p>=.999)},play)
   ctrl.current=c
   return ()=>{c.dispose();ctrl.current=null}
 },[])
 useLayoutEffect(()=>{
   if(drawer)ctrl.current?.pause()
 },[drawer])
 useLayoutEffect(()=>{
   if(!i&&ctrl.current&&phase(ctrl.current.where())!==j)ctrl.current.jump(j,true)
 },[route])
 const last=j===visit.cues.length-1
 const next=i===trail.length-1?null:trail[i+1]
 const jump=(n:number)=>i?seek(n):ctrl.current?.jump(n)
 const previous=()=>j?jump(j-1):i?enter(i-1,trail[i-1].cues.length-1):jump(0)
 const forward=()=>!last?jump(j+1):next?enter(i+1,0):open('journal')
 const text=i===0&&playing?'暂停|Pause|一時停止':i===0&&end?'重放|Replay|再生':'播放|Play|再生'
 useEffect(()=>{
   function key(e:KeyboardEvent){
    if(drawer||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.repeat||(e.target as Element)?.closest('input,select,textarea,button,a,summary,[contenteditable]'))return
    if(e.key==='ArrowRight'){e.preventDefault();forward()}
    if(e.key==='ArrowLeft'){e.preventDefault();previous()}
    if(!i&&e.code==='Space'){e.preventDefault();ctrl.current?.toggle()}
   }
   window.addEventListener('keydown',key)
   return ()=>window.removeEventListener('keydown',key)
 })
 const cueName=!last?visit.cues[j+1].name:next?.name||'回看手记|Review notes|ノートへ'
 const nextLabel=t(last?(i===8?'回到 1905|Back to 1905|1905年へ':next?'下一幕|Next scene|次の場面':'终章|End|終章'):'继续|Continue|次へ')
 return <div id="film" ref={film} data-scene={visit.id}>
   {i===0?<Opening/>:i<9?<Hunan/>:<Beyond/>}
   <nav className="transport" aria-label={t('镜头进度|Scene progress|場面の進み方')}>
    {!i?<button id="playBtn" onClick={()=>ctrl.current?.toggle()} title={t(text)}>{playing?<Pause/>:end?<RotateCcw/>:<Play/>}
     <b>{t(text)}</b><span className="time"><strong id="elapsed"/> / 12 s</span></button>:
     <button className="prev" onClick={previous} aria-label={t('退一步|Previous step|一つ戻る')}><ArrowLeft/><b>{t('上一步|Back|戻る')}</b></button>}
    <div className={'scrub'+(i?' discrete':'')}>
     {!i?<input id="seek" type="range" min="0" max="1200" defaultValue="0" aria-label={t('拖动镜头|Scrub through the shot|場面を送る')}/>:
     <div className="track" aria-hidden="true"><div style={{width:(100*j/(visit.cues.length-1))+'%'}}/>{visit.cues.map((v,k)=><i key={k} className={k<=j?'past':''}/>)}</div>}
     <div className="stops">{visit.cues.map((v,k)=><button className="stop" key={k} onClick={()=>jump(k)} aria-current={j===k?'step':undefined}>{t(v.name)}</button>)}</div>
    </div>
    <div className="reeltools">
     <button title={t(audio?'关闭声场|Mute ambience|消音':'开启声场|Sound on|音を出す')} aria-pressed={audio} onClick={ambience}>{audio?<Volume2/>:<VolumeX/>}</button>
     {canFull&&<button title={t('全屏|Full screen|全画面')} onClick={full}><Maximize/></button>}
    </div>
    <button className="forward" onClick={forward}><span><small>{nextLabel}</small><strong>{t(cueName)}</strong></span><ArrowRight/></button>
   </nav>
 </div>
}
