import {type Block} from './book'
import {L} from './edition'
export const splitMarkers=/(〔\d+[〕）]|[⑴-⒇]|\((?:2[1-9]|[34]\d)\))/g
const numbers=/〔\d+[〕）]|[⑴-⒇]|\((?:2[1-9]|[34]\d)\)/g
export const numberOf=(m:string)=>m.startsWith('〔')||m[0]==='('?parseInt(m.slice(1)):m.charCodeAt(0)-9331
export const noteTitle=(x:string)=>/^注\s*释$/.test(x)
export const hasVariants=(id:string)=>['v1-15','v2-04','v2-23'].includes(id)
export const variantText=L('底本中部分正文注号与篇末编号不一致。可辨认的条目按内容对应，未能确认的注号单独标出。|Some references in this source differ from the endnotes. Identifiable notes are linked by content. Uncertain matches are marked.|底本の注番号と末尾の番号に一部食い違いがあります。内容で確認できた注を結び、対応が不確かな箇所は明示しました。')
export const uncertainText=L('这处注号在底本中缺少可以确认的对应条目。可查阅完整注释和篇末来源。|This reference has no certain match in the supplied text. See the full notes and source links at the end.|この注番号に対応する項目を底本では確認できません。末尾の注と出典を参照してください。')
export const matchedText=L('此处依据上下文定位到编号不同的注释。底本的两个号码均保留。|The context points to a differently numbered endnote. Both source numbers are retained.|文脈に基づき、番号の違う注を表示しています。どちらも底本の番号です。')
export function endnotes(id:string,blocks:Block[]){
 const notes=blocks.flatMap(([typ,text],i)=>{
  const m=typ==='note'&&text.match(numbers)
  return m?[{n:numberOf(m[0]),i}]:[]
 })
 // Two bodies with separate numbering can occur within one work (v3-18).
 return (i:number,n:number,occurrence:number)=>{
  let want=n,exact:number|undefined
  if(id==='v1-15'){
   if([5,8,9].includes(n))want=-1
   if(n===6||n===7)want=n-1
   if(n>=10)want=n-3
  }
  if(id==='v2-04'&&n>=11)exact=25+n-11
  if(id==='v2-23'){
   if(i===17&&n===9&&occurrence===0)want=8
   if(i===63&&n===33)want=32
   if((i===90&&n===35)||(i===95&&n===36))want=-1
  }
  if(want===-1)return {n,index:-1,changed:true}
  const row=notes.find(x=>exact!==undefined?x.i===exact:x.i>i&&x.n===want)
  return {n,index:row?.i??-1,changed:row?.n!==n}
 }
}

// These two notes reproduce documents across several paragraphs in the supplied edition.
export function includedNote(id:string,i:number){
 if(id==='v4-06'&&i>=9&&i<=11)return 9
 if(id==='v4-61'&&i>=9&&i<=56)return 9
 return -1
}
export function noteRange(id:string,at:number){
 const start=includedNote(id,at)
 if(start<0)return [at]
 return Array.from({length:id==='v4-06'?3:48},(_,n)=>n+start)
}
