import {passage,tables,type Lang} from '../src/book'
import {includedNote,noteTitle} from '../src/references'

// Use the opening words of a paragraph as a wayfinding aid. These are not
// new headings in the source. All offsets stay in the supplied Chinese text.
const passages:Record<string,number[]>={
 'v1-01':[2,3,4,5,6,7,8],
 'v1-02':[11,13,15],
 'v1-06':[1,2,3,4,5,6,7,11,15,17],
 'v1-08':[1,2,5,6,7,8,9],
 'v1-10':[1,2,3,4,5,6,7,8,9,10,11,12],
 'v1-11':[1,3,6,8,10],
 'v1-17':[1,5,9,10,11,12,14,15,16,17,18,19,21,23,25],
 'v2-03':[2,3,4,5,6,7,8,9,10,11,12,13,16,17,20],
 'v2-20':[2,6,8,10,11,12,13,14,16,17],
 'v2-24':[3,4,5,7,8,10],
 'v2-37':[1,12,14,15,16,17,18,19,20,21,22,23,24],
 'v2-38':[3,19,27,28,39,40],
 'v3-06':[2,7,9,12,15,19,23,26,29,31,34,37,39,41,43],
 'v3-07':[2,4,8,9,10,11,12,13,14,15,16,20,21,27,32,41],
 'v3-14':[1,4,7,12,16,20,23,26],
 'v3-16':[1,4,5,8,10,11,12,14,15,17],
 'v3-18':[49,51,57,78,80,86,89,92,97,107,110],
 'v4-01':[2,3,4,6,8,11,14,15,16],
 'v4-13':[19,21],
 'v4-48':[2,3,5,7,9,10,11,13],
 'v4-61':[2,3,4,5,9],
 'v4-65':[3,5,8,10,11,12,13,14,15,16,18,21,23,27,29,31,34,36]
}
const numbered=/^(?:（[一二三四五六七八九十甲乙丙丁]+）|[一二三四五六七八九十]+[、曰]|第[一二三四五六七八九十]+[件条])/
const question=/^(?:记者|斯特朗|斯蒂尔)?问[：:]/
const bare=/^(?:（[一二三四五六七八九十]+）|[一二三四五六七八九十]+|第[一二三四五六七八九十]+条)$/

// Two introductions precede the author's text. The notice of 15 May
// carries a starred introduction between its text and its numbered notes.
export function firstText(id:string){
 return id==='v4-25'||id==='v4-58'?1:0
}
export function bookIntroduction(id:string,n:number){
 if((n===0&&firstText(id)===1)||(id==='v2-07'&&n===6))return true
 const blocks=tables.cn[id]
 if(n!==blocks.length-1)return false
 const text=blocks[n][1]
 return text.startsWith('（')&&text.trimEnd().endsWith('）')
}
export function outlineStarts(id:string){
 const rows=tables.cn[id]
 const index=new Set([0,...passages[id]||[]])
 const headed=rows.some(([k,s],i)=>k==='h'&&!noteTitle(s)&&includedNote(id,i)<0)
 for(const [n,[kind,s]] of rows.entries()){
   if(id==='v1-03'&&n===10)continue // one title split across two blocks
   if(kind==='h'||bookIntroduction(id,n)){
     index.add(n)
     continue
   }
   if(kind!=='p'||includedNote(id,n)>=0)continue
   if(!headed&&(question.test(s)||numbered.test(s)&&id!=='v3-07'))index.add(n)
 }
 if(!headed&&index.size<=3){
   const stop=rows.findIndex(([k,s])=>k==='note'||noteTitle(s))
   const count=stop<0?rows.length:stop
   // For unsectioned speeches prefer a few well-spaced incipits to a
   // single jump straight from the opening sentence to the endnotes.
   const step=count>22?4:count>10?3:count>6?2:1
   for(let n=0;n<count;n+=step)index.add(n)
 }
 index.add(firstText(id))
 return Array.from(index).sort((a,b)=>a-b)
}

export function entryText(id:string,n:number,l:Lang){
 const rows=tables.cn[id]
 const here=passage(id,n,l)
 const s=rows[n][1].trim()
 if(id==='v1-03'&&n===9)return here+(l==='zh'?'':l==='ja'?'が':' · ')+passage(id,n+1,l)
 if(bare.test(s)&&rows[n+1]&&!noteTitle(rows[n+1][1]))return here+'　'+passage(id,n+1,l)
 return here
}
