// Editorial finding aid, regenerated from the same locators used in the reader.
import {writeFileSync} from 'node:fs'
export function makeIndex({rows,chapters,trail,eras,annotations,sketches,studies,sourceBook,further,extraReading,tables,towns,includedNote}){
 const title=id=>rows.find(x=>x.id===id).titles[0]
 const md=s=>s.replaceAll('|','／').replaceAll('[','［').replaceAll(']','］').replace(/\s+/g,' ')
 const link=(name,url)=>'['+md(name)+'](<'+url+'>)'
 const base='../落笔之前·木刻版.html#'
 const passage=([id,n],local=false)=>link((local?'':title(id)+' ')+
   (tables.cn[id][n][0]==='note'||includedNote(id,n)>=0?'编注 ':'')+'§ '+(n+1),base+'read/'+id+'/'+n)
 const go=(v,i=0)=>link(v.name[0]+(i?' · '+v.cues[i].name[0]:''),base+'walk/'+v.id+'/'+i)
 const extra=k=>(extraReading[k]||[]).map(id=>further[id])
 const refs=(keys,name)=>{
   const entries=[...keys.map(k=>sourceBook[k]),...extra(name)]
   return Array.from(new Map(entries.map(([url,label])=>[url,link(label[0],url)])).values()).join('、')
 }
 const result=[
  '# 落笔之前 · 木刻版读图索引','',
  '[打开全书](../落笔之前·木刻版.html#cover)　·　[看实机画面](实机预览.html)　·　[读法和版本](README.md)　·　按题材选篇　[中文](../review/history/index.html)　[English](../review/history/en.html)　[日本語](../review/history/ja.html)','',
  '先列互动行程，再列地图和全书。段号从一算起，计入小标题和编注。行程列的是每一步的初始对照段。换人物、换账目后，右下的“读原段”可能随之改变。','',
  '地图按所标日期查找。地点与机构的顺序和阅读器一致。色块表示大致影响范围。地理位置参照现代海岸、河流，遇到并存的势力要看各条说明。空白处省绘。','',
  '外部史料需联网。索引中的链接来自底本和编辑选材，网址可用性可能变化。英日文是工作译稿。','',
  '## 二十一场',''
 ]
 for(const chapter of chapters){
  result.push('### '+chapter.name[0]+'　'+chapter.time,'')
  for(const v of trail.slice(chapter.first,chapter.until)){
   const i=trail.indexOf(v),articles=refs(v.refs,v.id)
   result.push('**'+String(i+1).padStart(2,'0')+'　'+go(v)+'**　'+v.when+'　'+v.where[0],'',v.lead[0],'')
   for(const [j,c] of v.cues.entries()){
    result.push('- '+link(c.name[0],base+'walk/'+v.id+'/'+j)+'　'+passage(c.at))
   }
   result.push('')
   if(articles)result.push('参看　'+articles,'')
  }
 }
 result.push('## 三十幅时局图','','在书中摊开“时局图”，用日期栏切换。下表只列材料和可对照的书中段落，文字解说见图内相应条目。','')
 for(const e of eras){
  result.push('### '+e.when+'　'+e.tab[0],'','| 人物、机构或势力 | 地点 | 对照段与材料 |','| --- | --- | --- |')
  for(const g of e.groups){
   const names=g.places.map(k=>md(towns[k].name[0])).join('、')
   const citations=[g.related?passage(g.related):'',refs(g.links,g.id)].filter(Boolean).join('、')
   result.push('| '+md(g.name[0])+' | '+names+' | '+(citations||'见图内说明')+' |')
  }
  result.push('')
 }
 result.push('## 一百五十九篇','','篇题通向篇首。两栏段号通向对读的两段。后栏列出关联场景、篇中互动的原文依据和补充史料。相近的主题有时会出现在不同年份，须以篇题下的写作日期为准。','')
 for(let vol=1;vol<=4;vol++){
  result.push('### 第'+'一二三四'[vol-1]+'卷','','| 篇名和底本 | 第一处 | 第二处 | 行程与互动 |','| --- | --- | --- | --- |')
  for(const a of rows.filter(r=>r.vol===vol)){
   const id=a.id,r=annotations[id],s=studies[id]||sketches[id],[scene,cue]=r.scene.split('.')
   const b=trail.find(v=>v.id===scene)
   const word=(name,at)=>md(name.split('|')[0])+'　'+passage(at,at[0]===id)
   const sketch=s?'　'+link(s.title.split('|')[0],base.slice(0,-1)+'?study='+id+'#read/'+id+'/0'):''
   const study=studies[id]
   const related=study?[...study.sources.map(([i])=>[id,i]),...study.related?[study.related]:[],...study.setup?.externals||[]]:[]
   const supplemental=(study?.setup?.references||[]).map(([caption,url])=>link(caption.split('|')[0],url))
   const proof=[...related.map(([other,n])=>passage([other,n],other===id)),...supplemental]
   const touch=sketch+(proof.length?'　'+proof.join('、'):'')
   const external=a.urls.map((url,i)=>link('底本'+(a.urls.length>1?i+1:''),url)).join(' ')
   result.push('| '+link(a.titles[0],base+'read/'+id+'/0')+'　'+external+' | '+word(r.a,[id,r.from])+' | '+word(r.b,r.other)+' | '+go(b,+cue)+touch+' |')
  }
  result.push('')
 }
 writeFileSync('folio/读图索引.md',result.join('\n'),'utf8')
 console.log('Index written to folio/读图索引.md')
}
