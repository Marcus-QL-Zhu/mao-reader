import {useId,useLayoutEffect,useRef,useState} from 'react'
import {BookOpen,ChevronDown,ChevronUp} from 'lucide-react'
import {find,locales,passage,tables,trans,vol,type Lang,type Text} from '../src/book'
import {readingBreaks} from '../src/readingBreaks'
import {noteRange} from '../src/references'
import {secondLanguage,useInk} from './model'
import {Agreement} from './Agreement'
import './seeAlso.css'

// The note numbers printed at the END of another work are not the numbers
// cited in its running text. In particular v3-18 restarts at 1 in the appendix.
export type Reference={id:string;at:number;kind:'note'|'text'|'preface'|'opening';mark?:string;anchor?:string;focus?:Text}
const normal=(s:string)=>s.split('——')[0].replace(/？$/u,'')
const notes=/^\s*(?:一文的?)?\s*注\s*[\[〔](\d+)[\]〕]/
// A printed page number is not an offset in this edition. Match the quoted
// wording in each language so the reader sees the context around the citation.
const quotedAt:Record<string,number>={
 'v2-06:66/v3-25':27,
 'v3-07:60/v2-10':39,
 'v3-18:131/v1-06':7,
 'v3-18:139/v1-06':0,
 'v3-18:141/v1-04':1,
 'v3-18:142/v1-04':2,
 'v3-18:143/v1-04':4,
 'v3-18:144/v1-06':15,
 'v3-18:146/v1-13':82,
 'v3-18:147/v2-37':11,
 'v3-18:153/v1-06':11,
 'v3-18:156/v2-09':131,
 'v4-06:15/v3-25':134,
 'v4-66:27/v4-65':16,
 'v4-34:13/v4-45':2,
 'v4-40:9/v4-45':2,
 'v4-01:19/v3-16':11,
 'v4-04:2/v3-16':11,
}
const wording:Record<string,Text>={
 'v3-25:27':['寄予极大的希望','pinned great hopes','大きな望みをかけていた'],
 'v2-10:39':['洋八股','the foreign stereotype in writing','洋八股'],
 'v1-06:7':['农民斗争得不到工人的领导','peasant struggles have failed for want of working-class leadership','農民闘争が労働者の指導を得られずに'],
 'v1-06:0':['促进革命的高潮','we hasten the revolutionary upsurge','こうしてこそ革命の高揚を早める'],
 'v1-04:1':['红色政权区域','small areas under Red political power','赤色政権の支配する小さな地域'],
 'v1-04:2':['最忌把人力分得四散','avoid scattering our people in all directions','人手を四方に散らして'],
 'v1-04:4':['对统治势力比较强大的湖南取守势','Take the defensive in Hunan','湖南に対しては守勢をとり'],
 'v1-06:15':['争取江西，同时兼及闽西、浙西','for Jiangxi and at the same time attend to western Fujian and western Zhejiang','江西を争い、同時に福建西部と浙江西部にも力を及ぼす'],
 'v1-13:82':['争取一切可能的同盟者','win over every possible ally','獲得できる同盟者をすべて獲得する'],
 'v2-37:11':['利用矛盾，争取多数','Make use of contradictions, win over the majority','矛盾を利用し、多数を獲得し'],
 'v1-06:11':['敌进我退','When the enemy advances, we retreat','敵が進めばわれ退き'],
 'v2-09:131':['基本的是游击战','Guerrilla warfare is basic','基本は遊撃戦'],
 'v3-25:134':['我们是愿意和他们恢复谈判的','we are ready to resume negotiations with them','われわれはいつでも交渉を再開する用意がある'],
 'v4-65:16':['只许他们规规矩矩','require them to behave themselves','おとなしくしていることだけを許し'],
 'v4-45:2':['原来预计，从一九四六年七月起','We originally reckoned','初めの見通しでは'],
 'v3-16:11':['三次反共高潮','launched three anti-Communist campaigns','三度の反共攻勢を起こし']
}
const location:Record<string,[number,string]>={
 'v1-02:104/v2-26':[93,'旧三民主义和新三民主义'],
 'v1-15:49/v2-26':[83,'驳顽固派'],
 'v2-01:59/v1-15':[14,'（八）政治上'],
 'v2-02:61/v1-15':[14,'（八）政治上'],
 'v2-09:180/v3-25':[14,'抗日战争中的两条路线'],
 'v2-10:47/v2-26':[93,'旧三民主义和新三民主义'],
 'v2-10:55/v3-07':[2,'洋八股'],
 'v2-14:19/v2-26':[93,'旧三民主义和新三民主义'],
 'v2-15:20/v2-26':[93,'旧三民主义和新三民主义'],
 'v2-28:18/v3-25':[43,'两个战场'],
 'v2-39:5/v3-16':[11,'反共高潮'],
 'v2-39:10/v2-38':[28,'悬崖勒马'],
 'v3-12:10/v3-16':[11,'反共高潮'],
 'v3-18:130/v1-04':[47,'革命性质问题'],
 'v3-18:154/v1-13':[100,'战略防御'],
 'v3-18:160/v3-18':[3,'对于任何问题应取分析态度'],
 'v3-18:162/v3-18':[2,'惩前毖后'],
 'v3-25:262/v3-16':[11,'反共高潮'],
 'v3-27:11/v3-16':[11,'反共高潮'],
 'v4-13:25/v1-13':[197,'集中兵力问题'],
 'v4-13:25/v4-26':[1,'轻视'],
 'v4-25:0/v4-39':[10,'六'],
 'v4-25:0/v4-42':[12,'（四）'],
 'v4-26:23/v2-23':[76,'中国革命的动力'],
 'v4-32:5/v4-22':[5,'一、联合工农兵学商'],
 'v4-33:13/v4-24':[4,'三'],
 'v4-54:5/v4-58':[3,'二']
}

export function references(id:string,n:number):Reference[]{
 const [type,s]=tables.cn[id][n]
 if(type!=='note'&&!/(?:参看|见)本[书卷]/.test(s))return []
 const result:Reference[]=[]
 const add=(ref:Reference)=>{
   if(!result.some(x=>x.id===ref.id&&x.at===ref.at))result.push(ref)
 }
 for(const m of s.matchAll(/《([^《》]+)》/gu)){
   const title=normal(m[1])
   const work=tables.meta.find(a=>normal(a.titles[0])===title)
   if(!work)continue
   const key=id+':'+n+'/'+work.id
   const blocks=tables.cn[work.id]
   if(work.id===id&&!location[key])continue
   const tail=s.slice(m.index!+m[0].length)
   const cite=tail.match(notes)
   if(cite){
     const mark='〔'+cite[1]+'〕'
     const exact=blocks.flatMap(([k,z],i)=>k==='note'&&z.trimStart().startsWith(mark)?[i]:[])
     // v4-24 refers to the 1942 rectification campaign, not the 1931 conference.
     const at=key==='v4-24:27/v3-18'?exact.find(i=>blocks[i][1].includes('一九四二年的全党整风')):exact.length===1?exact[0]:undefined
     if(at!==undefined)add({id:work.id,at,kind:'note',mark})
   }else if(/^(?:一文)?的?题解/.test(tail)){
     add({id:work.id,at:blocks.length-1,kind:'preface'})
   }else if(quotedAt[key]!==undefined||location[key]){
     if(quotedAt[key]!==undefined){
       const at=quotedAt[key],focus=wording[work.id+':'+at]
       if(focus&&blocks[at]?.[1].includes(focus[0]))add({id:work.id,at,kind:'text',anchor:focus[0],focus})
       continue
     }
     const [at,anchor]=location[key]
     if(blocks[at]?.[1].includes(anchor))add({id:work.id,at,kind:'text',anchor,focus:wording[work.id+':'+at]})
     if(key==='v1-15:49/v2-26'&&tail.startsWith('第九节和第十节'))add({id:work.id,at:93,kind:'text',anchor:'旧三民主义和新三民主义'})
   }else if(work.id!=='v3-18'||!tail.includes('附录《关于若干历史问题的决议》')){
     add({id:work.id,at:0,kind:'opening'})
   }
 }
 const appendix=s.match(/附录《关于若干历史问题的决议》第([三四])部分/)
 if(appendix)add({id:'v3-18',at:appendix[1]==='三'?57:78,kind:'text',anchor:'（'+appendix[1]+'）'})
 return result
}

// A heading alone is rarely useful. Include the first paragraph that follows it.
export function previewLines({id,at,kind}:Reference){
 if(kind==='note')return noteRange(id,at)
 if(id==='v2-38'&&at===28)return Array.from({length:12},(_,i)=>28+i)
 if(id==='v3-18'&&(at===78||at===57))return [at,at+1]
 const rows=tables.cn[id],lines=[at]
 while(rows[lines[lines.length-1]][0]==='h'&&rows[at+lines.length]?.[0]&&rows[at+lines.length][0]!=='note')lines.push(at+lines.length)
 return lines
}

export function citedExcerpt(source:string,l:Lang,focus?:Text){
 const needle=focus&&trans(l)(focus)
 const parts=readingBreaks(source,l,needle?(l==='en'?300:l==='ja'?125:100):undefined)
 const index=needle?Math.max(0,parts.findIndex(part=>part.includes(needle))):0
 const preview=(index?'…':'')+parts[index].trimEnd()+(index<parts.length-1?'…':'')
 return {needle,parts,preview}
}
function marked(text:string,needle?:string){
 if(!needle)return text
 const start=text.indexOf(needle)
 return start<0?text:<>{text.slice(0,start)}<mark>{needle}</mark>{text.slice(start+needle.length)}</>
}
export function SeeAlso({id,n,depth=0}:{id:string;n:number;depth?:number}){
 const targets=references(id,n)
 if(!targets.length)return null
 return <div className="compare-links">
   {targets.map(target=><Extract key={id+':'+n+'/'+target.id+':'+target.at} target={target} depth={depth} multiple={targets.length>1}/>)}
 </div>
}
function Extract({target,depth,multiple}:{target:Reference;depth:number;multiple:boolean}){
 const {t,lang,read,mem}=useInk()
 const {id,at,kind,mark}=target
 const [show,set]=useState(false)
 const [full,expand]=useState(false)
 const control=useRef<HTMLButtonElement>(null)
 const pin=useRef<{element:HTMLElement;top:number;reveal:boolean}|null>(null)
 const returnTop=useRef<number|undefined>(undefined)
 const boxId=useId()
 const article=find(id)!
 const title=t(article.titles)
 const section=kind==='note'?t('注|Note |注')+mark:kind==='opening'?t('篇首|Opening|冒頭'):kind==='preface'?t('题解|Editor’s introduction|解題'):'§ '+(at+1)
 const line=vol(article.vol,lang)+' · '+section
 const description=t(show?'收起对照|Close comparison|対照を閉じる':'就地对照|Compare here|ここで参照')
 function remember(reveal=false,closing=false){
   const element=control.current!,pane=element.closest<HTMLElement>('.desk-body,#pages')
   if(!pane)return
   const y=element.getBoundingClientRect().top-pane.getBoundingClientRect().top
   let top=y<0||y>pane.clientHeight*.45?12:y
   if(pane.id==='pages'){
     // Put the chosen source under the toolbar as soon as it opens. Remember
     // where the reader tapped so closing it restores the surrounding text.
     if(!show)returnTop.current=y
     const origin=returnTop.current
     top=closing&&origin!==undefined&&origin>=0&&origin+element.offsetHeight<=pane.clientHeight?origin:12
   }
   pin.current={element,top,reveal}
 }
 useLayoutEffect(()=>{
   const change=pin.current
   if(!change)return
   let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
     pin.current=null
     // Wait for the reader's ResizeObserver before pinning this particular note.
     const {element,top}=change,pane=element.closest<HTMLElement>('.desk-body,#pages')
     if(!pane)return
     element.focus({preventScroll:true})
     pane.scrollTop+=element.getBoundingClientRect().top-pane.getBoundingClientRect().top-top
     const hit=change.reveal&&element.nextElementSibling?.querySelector('mark')
     if(hit){
       const y=hit.getBoundingClientRect().top-pane.getBoundingClientRect().top
       if(y>pane.clientHeight*.65)pane.scrollTop+=y-pane.clientHeight*.32
     }
     pane.dispatchEvent(new Event('scroll'))
   })})
   return ()=>cancelAnimationFrame(frame)
 },[show,full])
 function toggle(){remember(false,show);set(!show);expand(false)}
 const all=show?previewLines(target):[]
 const lines=full?all:all.slice(0,3)
 const other=secondLanguage(lang,mem)
 const excerpt=(l:Lang,i:number)=>citedExcerpt(passage(id,i,l),l,i===at?target.focus:undefined)
 const long=all.length>3||(target.focus?([lang,other] as const).some(l=>l&&excerpt(l,at).parts.length>1):lines.some(i=>tables.cn[id][i][1].length>420))
 const copy=(l:Lang,i:number)=>{
   const {parts,needle,preview}=excerpt(l,i)
   return <p lang={locales[l]} data-cited-line={i}>{!full&&long&&parts.length>1?marked(preview,needle):parts.map((part,k)=><span key={k}>{marked(part,needle)}</span>)}</p>
 }
 const excerptBody=show&&<>
   {lines.map(i=><div key={i}>{copy(lang,i)}{other&&copy(other,i)}</div>)}
   {long&&!full&&<button data-expand-citation onClick={()=>{remember(!!target.focus);expand(true)}} type="button"><ChevronDown/>{t(kind==='note'?'展开全注|Show the entire note|注をすべて読む':'展开引文|Show the full passage|引用箇所をすべて読む')}</button>}
   {kind==='note'&&depth<2&&(!long||full)&&<SeeAlso id={id} n={at} depth={depth+1}/>}
 </>
 return <div className="compare-extract" data-reference={id+':'+at}>
  <button ref={control} type="button" onClick={toggle} aria-expanded={show} aria-controls={boxId}
    title={title} aria-label={description+' · '+line+' · '+title}>
   <ChevronDown/>{description}<span>{line}</span>{multiple&&!show&&<b>{title}</b>}
  </button>
  <div className="cited-text" id={boxId} hidden={!show}>
   {show&&<>
    <strong>{title}</strong>
    {id==='v4-61'&&at===9?<Agreement at={at} other={other}>{excerptBody}</Agreement>:excerptBody}
    <div className="compare-actions">
     <button type="button" onClick={()=>read(id,at,true)}><BookOpen/>{t('翻到出处|Open in book|出典を開く')}</button>
     <button type="button" onClick={toggle}><ChevronUp/>{t('收起|Close|閉じる')}</button>
    </div>
   </>}
  </div>
 </div>
}
