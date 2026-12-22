import {type Deal,validDeal} from './bargain'
import {validDay,type Daybook} from './life'
export const languages=['zh','en','ja'] as const
export type Lang=typeof languages[number]
export type Text=[string,string,string]
export type Article={id:string;vol:number;order:number;date:string;titles:Text;chars:number;urls:string[]}
export type Block=['h'|'p'|'note',string]
export type Corpus=Record<string,Block[]>
export type Translation=Record<string,string[]>
export type Saved={id:string;line:number;note:string;when:number;favorite:boolean}
export type Spot={id:string;line:number;when:number}
export type Session={choices:Record<string,number>;memo:string;act:number;when:number;done?:boolean;seen?:string[];day?:Daybook;lines?:Record<string,string>;version?:number}
import {validHearing,type Hearing} from './hearing'
export type Pathway={hearing?:Hearing;noteHolder?:number;bankVisit?:boolean;bargains?:Deal[];draft?:Deal;harvest?:number;at:string;when:number;opened:Record<string,number[]>;notes:Record<string,string>;resolved:string[]}
export function validPath(d:any):d is Pathway{
 const group=(v:any)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>/^[a-z][a-z0-9-]{0,33}$/.test(k))
 return !!d&&(d.hearing===undefined||validHearing(d.hearing))&&(d.noteHolder===undefined||Number.isInteger(d.noteHolder)&&d.noteHolder>=0&&d.noteHolder<=3)&&(d.bankVisit===undefined||typeof d.bankVisit==='boolean'&&(!d.bankVisit||d.noteHolder!==undefined))&&(d.draft===undefined||validDeal(d.draft))&&(d.bargains===undefined||Array.isArray(d.bargains)&&d.bargains.length<=12&&d.bargains.every(validDeal))&&(d.harvest===undefined||Number.isInteger(d.harvest)&&d.harvest>=40&&d.harvest<=120&&d.harvest%8===0)&&typeof d.at==='string'&&/^([a-z0-9-]+\/){0,2}[a-z0-9-]+$/.test(d.at)&&Number.isFinite(d.when)&&
 group(d.opened)&&Object.values(d.opened).every(v=>Array.isArray(v)&&v.length<40&&v.every(n=>Number.isInteger(n)&&n>=0&&n<40))&&
 group(d.notes)&&Object.values(d.notes).every(v=>typeof v==='string'&&v.length<=4000)&&
 Array.isArray(d.resolved)&&d.resolved.every((key:unknown)=>typeof key==='string'&&key.length<40)
}
export function emptyPath():Pathway{return {at:'thread/mill',when:0,opened:{},notes:{},resolved:[]}}
export type Personal={
    trail:Pathway;
    lang:Lang;size:number;paper:'cream'|'white'|'night';paired:boolean;breaks:boolean;margins:boolean;libVol:number;
    marks:Record<string,Saved>;spots:Record<string,Spot>;stories:Record<string,Session>;home:string
}
export type T=(x:Text)=>string
export const locales={zh:'zh-CN',en:'en',ja:'ja-JP'}
export const tables: {meta:Article[];cn:Corpus;en:Translation;ja:Translation}={meta:[],cn:{},en:{},ja:{}}
export const trans=(l:Lang):T=>(s:Text)=>s[languages.indexOf(l)]||s[0]
export const find=(id:string)=>tables.meta.find(a=>a.id===id)
declare global { interface Window { __BOOK__?:{texts:Record<string,unknown>;media:Record<string,string>} } }
export const media=(k:string)=>window.__BOOK__?.media[k]||'./'+k
export const art=(id:string,sm=false)=>media('art/'+id+(sm?'-sm':'')+'.webp')
const getJson=async(k:string)=>{
  if(window.__BOOK__?.texts[k])return window.__BOOK__.texts[k]
  const res=await fetch('./'+k)
  if(!res.ok)throw Error(k)
  return res.json()
}
export async function boot(){
  tables.meta=await getJson('texts/index.json')
  await Promise.all([1,2,3,4].map(async v=>{
    Object.assign(tables.cn,await getJson('texts/zh'+v+'.json'))
  }))
}
const loads:Partial<Record<Lang,Promise<void>>>={}
export async function loadTranslation(l:Lang){
  if(l==='zh')return
  if(!loads[l])loads[l]=Promise.all([1,2,3,4].map(async v=>{
    Object.assign(tables[l],await getJson('texts/'+l+v+'.json'))
  })).then(()=>{}).catch(err=>{delete loads[l];throw err})
  await loads[l]
}
export function passage(id:string,line:number,l:Lang){
  return (l!=='zh' && tables[l][id]?.[line])||tables.cn[id]?.[line]?.[1]||''
}
export const num=(n:number)=>('0'+n).slice(-2)
export function vol(v:number,l:Lang){
  return l==='en'?'Vol. '+['','I','II','III','IV'][v]:'第'+['','一','二','三','四'][v]+'卷'.replace('卷',l==='ja'?'巻':'卷')
}
export function issued(d:string,l:Lang){
  const chunks=d.split('/')
  const months='January February March April May June July August September October November December'.split(' ')
  return chunks.map(a=>{
    const [y,m,day]=a.split('-').map(Number)
    return l==='en'?(m?((day?day+' ':'')+months[m-1]+' '+y):months[y-1]):(m?y+'年'+m+'月'+(day?day+'日':''):y+'月')
  }).join(l==='en'?' / ':'、')
}
export const firstLang=():Lang=>{
  const l=navigator.language.slice(0,2)
  return l==='ja'?'ja':l==='en'?'en':'zh'
}
export const localKey='before-the-ink.v1'
export function getUser():Personal{
  const fresh:Personal={trail:emptyPath(),lang:firstLang(),size:20,paper:'cream',paired:false,margins:true,breaks:true,libVol:0,marks:{},spots:{},stories:{},home:'hunan'}
  const requested=new URLSearchParams(location.search).get('lang') as Lang
  if(languages.includes(requested))fresh.lang=requested
  try {
    const s=JSON.parse(localStorage.getItem(localKey)||'{}')
    if(!s||typeof s!=='object')return fresh
    const valid=(x:unknown)=>x!==null&&typeof x==='object'&&!Array.isArray(x)
    const entries=(x:unknown,check:(k:string,v:any)=>boolean)=>Object.fromEntries(
      Object.entries(valid(x)?x as Record<string,any>:{}).filter(([k,v])=>
        valid(v)&&Number.isFinite(v.when)&&check(k,v)))
    const located=(v:Spot)=>typeof v.id==='string'&&Number.isInteger(v.line)&&!!tables.cn[v.id]?.[v.line]
    const spots=entries(s.spots,(k,v)=>k===v.id&&located(v))
    const marks=entries(s.marks,(k,v)=>k===linkKey(v.id,v.line)&&located(v)&&typeof v.note==='string')
    const stories=entries(s.stories,(k,v)=>/^[a-z]+$/.test(k)&&Number.isInteger(v.act)&&typeof v.memo==='string'&&
      (v.day===undefined||validDay(v.day))&&(v.lines===undefined||valid(v.lines)&&Object.values(v.lines).every(x=>typeof x==='string'))&&valid(v.choices)&&Object.values(v.choices).every(x=>Number.isInteger(x))&&
      (v.seen===undefined||Array.isArray(v.seen)&&v.seen.every((x:unknown)=>typeof x==='string')))
    return {...fresh,marks,spots,stories,trail:validPath(s.trail)?s.trail:emptyPath(),
      lang:languages.includes(requested)||!languages.includes(s.lang)?fresh.lang:s.lang,
      size:Number.isInteger(s.size)&&s.size>=16&&s.size<=30?s.size:fresh.size,
      paper:['cream','white','night'].includes(s.paper)?s.paper:fresh.paper,
      libVol:Number.isInteger(s.libVol)&&s.libVol>=0&&s.libVol<=4?s.libVol:0,
      paired:s.paired===true,margins:s.margins!==false,breaks:s.breaks!==false,home:typeof s.home==='string'?s.home:fresh.home}
  }catch{return fresh}
}
export function route(){
  const [page,a='',b='']=(location.hash.slice(1)||'home').split('/')
  return {page,a,b}
}
export function go(to:string){
  if(location.hash==='#'+to){window.dispatchEvent(new HashChangeEvent('hashchange'));return}
  if(history.state?.inspectChart){location.replace('#'+to);return}
  location.hash=to
}
export const read=(a:string,b?:number)=>go('read/'+a+(b===undefined?'':'/'+b))
export const linkKey=(id:string,i:number)=>id+':'+i
export function saveFile(name:string,data:string,type='text/plain'){
  const url=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download=name;a.click()
  window.setTimeout(()=>URL.revokeObjectURL(url),5000)
}
