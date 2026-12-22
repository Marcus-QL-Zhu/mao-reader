import type {Lang} from './book'

// Visual whitespace only. All text, quote marks, and following note markers are retained.
// Spans do not acquire paragraph IDs of their own. No inferred sentence-to-sentence pairing.
export function readingBreaks(s:string,lang:Lang){
 const limit=lang==='en'?550:lang==='ja'?225:185
 if(s.length<limit*1.35)return [s]
 const ends=lang==='en'
  ? /[.!?]+(?:["'”’)\]]|〔\d+〕)*(?:\s+|$)/gu
  : /[。！？]+(?:[”’」』）】⑴-⒇]|〔\d+[〕）]|\((?:2[1-9]|[34]\d)\))*/gu
 let start=0
 const spans:string[]=[]
 for(const m of s.matchAll(ends)){
  const end=m.index!+m[0].length
  if(end-start<limit*.62||s.length-end<limit*.4)continue
  if(lang==='en' && /(?:\b(?:[A-Z]|Dr|Mr|Mrs|Ms|Prof|Gen|e\.g|i\.e|Vol|No|etc|St|Dept|U\.S|U\.K))\.$/i.test(s.slice(Math.max(0,end-16),end).trim()))continue
  // Avoid a gap in the middle of e.g. “Why?” he asked or 「……。」と述べた.
  if(lang==='en' ? /^[a-z]/.test(s.slice(end,end+1)) : /^(?:と[言述答思呼いし]|という|とある|って|的|地|[，、；：])/.test(s.slice(end)))continue
  spans.push(s.slice(start,end))
  start=end
 }
 spans.push(s.slice(start))
 return spans
}
