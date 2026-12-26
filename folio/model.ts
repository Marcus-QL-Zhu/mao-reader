import {createContext,useContext} from 'react'
import {type Article,type Lang,type Saved,type Spot,languages,locales,firstLang,tables,media,find,linkKey,getUser} from '../src/book'
import {type Translate,type Words,type Visit,type Cue,type Point,trail,seat,safe,phase,restAt,stops,report} from './catalog'
import {relevant} from '../src/epochs'
import {forArticle} from './atlas'
import {annotations} from './annotations'
import {studyLimits} from './studies'
import type {SourceReturn} from './sourceReturn'

export const key='ink-woodcut.v3'
export type Drawer='route'|'library'|'map'|'journal'|'guide'|'outline'|'note'|'settings'|'sources'|'fourteen'|'about'|''
export type Notebook=Record<string,string>
export type Column={language:string;fraction:number}
export type Memory={
 lang:Lang;size:number;paper:'cream'|'white'|'night';dual:boolean;breaks:boolean;
 moments:Record<string,number>;decisions:Record<string,number>;drafts:Notebook;marks:Record<string,Saved>;spots:Record<string,Spot>;
 last:string;read:string;point:number;focus:number;column?:Column;study?:string
}
export type NoteVariant={printed:string;missing:boolean}
export type Route={mode:'walk'|'read';id:string;at:number;fraction:number;column?:Column;tryPage?:boolean;returnTo?:SourceReturn;returnStudy?:string;visit:number;cue:number;pos:number}
export type Ink={
 cover:boolean;toCover:()=>void
 t:Translate;mem:Memory;lang:Lang;route:Route;visit:Visit;cue:Cue;article:Article;
 patch:(p:Partial<Memory>)=>void;langTo:(l:Lang)=>void;setChoice:(id:string,n:number)=>void;choice:(id:string,defaultN?:number)=>number;
 draft:(id:string,s:string)=>void;toggleMark:(id:string,line:number,props?:Partial<Saved>)=>void;
 enter:(n:number,at?:number,from?:number)=>void;seek:(n:number)=>void;read:(id?:string,n?:number,exact?:boolean,origin?:SourceReturn)=>void;tryPage:(id:string)=>void;back:()=>void;
 drawer:Drawer;open:(d:Drawer)=>void;sources:(which?:Point)=>void;examine:(which:Point,variant?:NoteVariant)=>void;select:(n:number)=>void;
 mapFocus?:[string,string];inspectMap:(era:string,group:string)=>void;
 note:Point;variant?:NoteVariant;line:number;focus:(n:number,fraction:number,column?:Column)=>void;notify:(s:string)=>void;
 audio:boolean;ambience:()=>void;full:()=>void;canFull:boolean;progress:(v:number)=>void;
}
export const ink=createContext<Ink>(null!)
export const useInk=()=>useContext(ink)
export const plate=(name:string)=>media('plates/'+name+'.webp')
export const zh=(id:string,i:number)=>tables.cn[id]?.[i]?.[1]||''
export const atText=(p:Point,l:Lang)=>l==='zh'?zh(...p):tables[l][p[0]]?.[p[1]]||zh(...p)
export const bookPage=(id:string,n:number)=>!!find(id)&&Number.isInteger(n)&&!!tables.cn[id]?.[n]
export const secondLanguage=(l:Lang,m:Memory):Lang|null=>!m.dual?null:l==='zh'?(m.decisions.pair===1?'ja':'en'):'zh'
// Elsewhere the English edition uses (21), (22), ... to number sections.
export const isNoteMarker=(id:string,part:string)=>part[0]!=='('||id==='v3-18'||id==='v3-25'
export function currentPassage(route:Route,line:number):Point{
 if(route.mode==='read'){
   const active=document.querySelector<HTMLElement>('.book-head[data-cited-work]')?.dataset
   return active?.citedWork&&bookPage(active.citedWork,Number(active.citedAt))?[active.citedWork,Number(active.citedAt)]:[route.id,line]
 }
 const active=document.querySelector<HTMLElement>('.frame[data-work-id][data-passage]')?.dataset
 return active?.workId&&bookPage(active.workId,Number(active.passage))?[active.workId,Number(active.passage)]:[route.id,route.at]
}
export const pathAt=(article:string,n:number)=>['read',article,n].join('/')
export const pathOn=(v:number,n:number)=>['walk',trail[v].id,n].join('/')
export function lengthOf(id:string){return tables.cn[id]?.length||0}
export function eraFor(r:Route,article:Article,visit:Visit){
 if(r.mode==='walk')return visit.cues[r.cue].map
 if(r.id===report&&r.at===62)return 'jun26'
 if(r.id==='v2-23'&&r.at===177)return 'print'
 if(r.id==='v2-23'&&r.at===166)return 'mill'
 if(r.id==='v2-09'&&r.at===4)return 'apr38'
 if(r.id==='v4-10')return 'jul46'
 if(r.id==='v4-18')return r.at<2?'jul46':'may47'
 if(r.id==='v4-12'&&(r.at===7||r.at===8))return 'jan46'
 if(r.id==='v2-23'&&r.at===38)return 'nov31'
 return forArticle(article.date,relevant(article.date))
}
const clean=<T>(v:unknown,ok:(k:string,obj:T)=>boolean)=>Object.fromEntries(
 Object.entries(v&&typeof v==='object'&&!Array.isArray(v)?v as Record<string,T>:{}).filter(([k,o])=>k!=='__proto__'&&k!=='constructor'&&ok(k,o))) as Record<string,T>
const isSpot=(v:Spot)=>v&&Number.isFinite(v.when)&&bookPage(v.id,v.line)
// A recovered notebook may contain choices from a different version of a scene.
// Ignore out-of-range values rather than silently choosing an answer for the reader.
const bounds:Record<string,number>={
 cooperative:2,dam:2,days:10,actor:2,grain:5,wage:4,bond:3,fund:2,dutuan:2,delegate:7,penalties:3,
 record:2,firm:2,street:2,argument:2,mouths:8,crop:12,dues:6,copy:2,headline:2,period:2,guess:2,
 observed:2,publisher:2,recipient:3,strike:2,stores:2,pillars:2,matter:2,verdict:2,seat:2,tuition:2,'grain-year':2
}
const floors:Record<string,number>={days:1,grain:1,wage:1,mouths:3,crop:6}
export function validDecision(k:string,n:number){
 if(!/^[a-z][a-z0-9-]{0,40}$/.test(k)||!Number.isInteger(n)||n<(floors[k]??0))return false
 if(/^(?:lens|fields|clause|view)\d+$/.test(k))return n<=2
 if(/^(?:gate|saltline|marchsplit|shanghai|warcut|imprint|ridgearea|pressmap\w+|(?:ricepos|citypos|scrollvalley)\d+)$/.test(k))return n<=100
 if(k.startsWith('study-'))return Object.hasOwn(studyLimits,k)&&n<=studyLimits[k]
 return n<=(bounds[k]??1)
}
export function normalMemory(s:Partial<Memory>,force?:string|null):Memory{
 const l=(force||s.lang) as Lang
 return {
 lang:languages.includes(l)?l:firstLang(),size:safe(Math.round(s.size||21),16,32),
 paper:s.paper==='night'||s.paper==='white'?s.paper:'cream',dual:s.dual===true,breaks:s.breaks!==false,
 decisions:clean<number>(s.decisions,validDecision),
 drafts:clean<string>(s.drafts,(k,x)=>/^[a-z][a-z0-9-]{0,40}$/.test(k)&&typeof x==='string'&&x.length<=12000),
 moments:clean<number>(s.moments,(k,n)=>trail.some(s=>s.id===k&&Number.isFinite(n)&&n>=0&&(k==='chair'?n<=1:n<s.cues.length&&Number.isInteger(n)))),
 marks:clean<Saved>(s.marks,(k,v)=>isSpot(v)&&k===linkKey(v.id,v.line)&&typeof v.note==='string'&&v.note.length<=50000),
 spots:clean<Spot>(s.spots,(k,v)=>isSpot(v)&&k===v.id),
 last:typeof s.last==='string'&&/^[a-z0-9.-]+(\/[a-z0-9.-]+){1,2}$/.test(s.last)?s.last:'walk/chair/0',
  column:s.column&&Object.values(locales).includes(s.column.language)&&Number.isFinite(s.column.fraction)
     ?{language:s.column.language,fraction:safe(s.column.fraction)}:undefined,
 study:typeof s.study==='string'?find(s.study)?.id:undefined,
 read:find(s.read||'')?.id||report,point:safe(Math.floor(s.point||0),0,trail.length-1),focus:safe(s.focus||0,-1,1)}
}
export function getMemory(){
 let raw
 try{raw=JSON.parse(localStorage.getItem(key)||'null')}catch{}
 const settings=raw&&typeof raw==='object'?raw:getUser()
 return normalMemory(settings,new URLSearchParams(location.search).get('lang'))
}
export function getRoute(path:string,m:Memory):Route{
 const [mode,id,value]=path.split('/')
 let visit=mode==='walk'?seat(id):m.point
 let n=Number(value)
 let landingStep:number|undefined
 if(mode==='read'&&find(id)&&!Object.keys(m.moments).length){
   const [key,step]=annotations[id].scene.split('.')
   visit=seat(key);landingStep=+step
   const direct=trail[visit].cues.findIndex(q=>q.at[0]===id&&q.at[1]===n)
   if(direct>=0)landingStep=direct
 }
 const initial=mode==='walk'&&Number.isFinite(n)?safe(Math.floor(n),0,trail[visit].cues.length-1):landingStep
 const saved=m.moments[trail[visit].id]||0
 const pos=visit===0?(initial===undefined||initial===phase(saved)?restAt(saved):stops[initial]):initial??saved
 const cue=visit===0?phase(pos):pos
 if(mode==='read'&&find(id)){
  if(!bookPage(id,n))n=m.spots[id]?.line||0
  const resume=m.read===id&&m.spots[id]?.line===n
  return {mode,id,at:n,fraction:resume?m.focus:0,column:resume?m.column:undefined,visit,cue,pos}
 }
 const [aid,at]=trail[visit].cues[cue].at
 return {mode:'walk',id:aid,at,fraction:0,visit,cue,pos}
}
export const sceneFor=(id:string,line:number)=>{
 const n=trail.findIndex(s=>s.cues.some(c=>c.at[0]===id&&c.at[1]===line))
 if(n>=0)return [n,trail[n].cues.findIndex(c=>c.at[0]===id&&c.at[1]===line)]
 const r=trail.findIndex(s=>s.cues.some(c=>c.at[0]===id))
 return r>=0?[r,trail[r].cues.findIndex(c=>c.at[0]===id)]:null
}
