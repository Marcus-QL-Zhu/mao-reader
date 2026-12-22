/** Generate a three-language reference from the same registry used by the site. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
const result=await build({stdin:{
 contents:'export * from "./src/edition"; export * from "./src/epochs"; export * from "./src/testimony";',
 resolveDir:process.cwd(), loader:'ts'},platform:'node',format:'cjs',bundle:true,write:false})
const mod={exports:{}}
new Function('module','exports',result.outputFiles[0].text)(mod,mod.exports)
const {sourceBook:refs,eras,stages}=mod.exports
const titles=JSON.parse(fs.readFileSync('public/texts/index.json','utf8'))
const catalog=[
 ['译本与出版史 · Translation history · 翻訳と出版','manifestoEnglish manifestoJapan manifestoChina manifestoStudy'],
 ['留学、社团与殖民统治 · Exchange and empire · 留学と植民地支配','chronology minbao press tokyo student cultural taiwanGov koreaGov hkGov'],
 ['上海、北伐与军系 · Shanghai and regional armies · 上海と諸軍','factory may30 shanghai25 demands marchNorth frontHunan northRoute tang sun jan27 feng jin shu hankou27'],
 ['农会、农村与根据地 · Villages and bases · 農民協会と根拠地','visit grain farmersBank bankClosed may21 split firstLaw cutRent land47 ruijin longMarch border council'],
 ['战争与谈判 · War and negotiations · 戦争と交渉','shenyang bridge bertram nanjing april may front pingjin taihang xuzhou railway wuhan pactDate instrument surrender tianjin handover nankingGov refugees minutes agreement'],
 ['美国观察与争论 · US accounts and debates · 米国の記録と論争','barrett service serviceLater letter whitePaper canton49'],
 ['城市交接 · Cities changing hands · 都市の引き継ぎ','beiping49 gates49 water49 banks49 plant49'],
 ['背景与地理 · Background and geography · 背景と地理','country revolution timeline coast']
]
const ids=catalog.flatMap(([,v])=>v.split(' '))
assert.deepEqual([...ids].sort(),Object.keys(refs).sort())
const serial=id=>String(ids.indexOf(id)+1).padStart(2,'0')
const doc=(url,label)=>'['+label+']('+url.replaceAll('(','%28').replaceAll(')','%29')+')'
const editions=titles.reduce((sum,t)=>sum+t.urls.length,0)
const links=list=>[...new Set(list)].map(key=>{
 assert.ok(refs[key],key)
 return doc(refs[key][0],serial(key))
}).join(' · ')
const r=[]
const add=(...lines)=>r.push(...lines,'')
add('# 资料索引 · Sources · 資料一覧')
add('[阅读说明](README.md)　·　[制作与复查](DEVELOPMENT.md)　·　[插画与生成提示词](artwork/Prompts.md)')
add('## 如何核对')
add('请先核对材料是谁写的、写于何时、当时能知道什么。政府电报记录发报人当时掌握的消息。编者注、地方志、学术研究和回忆录的成文时间可能晚得多。馆藏目录可以确认某一版书的存在，不能单独证明某位读者当年读到了哪一页。')
add('数字链接通往外部资料，需联网。¶ 后面是阅读器按底本顺序编的段号，标题和编注也计数。人物台词、账本、田亩、工单和未刊报样为情境推演。地图绘制势力中心与联系，采用现代海岸和水系作定位，色块轮廓经过概括。')
add('A cable records what its author reported at the time. Later accounts and editorial notes may contain hindsight. The numbered links go to external sources. Paragraph numbers include headings and notes. The exercises and approximate map boundaries are editorial reconstructions. English and Japanese texts are working translations.')
add('電報に書かれた当時の情報と、後年の注や回想は区別してください。資料番号は外部リンクです。段番号には見出しと注も含めます。体験場面と地図上の勢力範囲は編集上の再構成です。英語・日本語の本文は参考訳です。')
add('## 时局地图 · Maps of power · 情勢地図')
add('图中点选每一方可以查看单独的说明与出处。下表列出该时点各点所用资料，另见地理底图 '+links(['coast'])+'。')
add('| 时点 | 地图 | 组织、地点与事件 | 资料编号 |','| --- | --- | --- | --- |',...eras.map(e=>'| '+e.when+' | '+doc('落笔之前.html#atlas/'+e.id,e.tab[0])+' | '+e.groups.map(g=>g.name[0]).join('、')+' | '+links(e.groups.flatMap(g=>g.links))+' |'))
add('## 十处抉择 · Decisions · 選択の場面')
add('| 场景 | 对读段落 | 补充材料 |','| --- | --- | --- |',...stages.map(s=>{
 const trace=s.traces.map(([a,i])=>doc('落笔之前.html#read/'+a+'/'+i,a+' ¶ '+(i+1))).join(' · ')
 const extra=links([...s.sources,...s.people.flatMap(p=>p.ref?[p.ref]:[])])
 return '| '+doc('落笔之前.html#thread/'+s.id,s.time[0]+' · '+s.title[0])+' | '+trace+' | '+(extra||'—')+' |'
}))
add('## 导读与地图 · Guides and maps · ガイドと地図')
add('阅读器的资料目录共列 '+ids.length+' 项。部分链接直接打开长篇 PDF。外部网页内容可能变化。')
for(const [heading,items] of catalog){
 add('### '+heading)
 add('| № | 资料 | English | 日本語 |','| --- | --- | --- | --- |',...items.split(' ').map(key=>{
   const [url,[c,e,j]]=refs[key]
   return '| '+serial(key)+' | '+doc(url,c)+' | '+e+' | '+j+' |'
 }))
}
add('## 四卷中文底本 · Collected Chinese texts · 中国語の底本')
add('共 '+titles.length+' 篇。下列 '+editions+' 个采集页地址来自项目所附的 maoxuan_reader_data.zip。多页文章按底本记录的次序排列。表中 ID 对应上面的篇目编号，英日篇名为本版拟译。')
for(const [i,number] of ['I','II','III','IV'].entries()){
 add('### 第'+'一二三四'[i]+'卷 · Vol. '+number+' · 第'+(i+1)+'巻')
 add('| ID | 篇名 | English | 日本語 | 求是网 |','| --- | --- | --- | --- | --- |',...titles.filter(t=>t.vol===i+1).map(t=>'| '+t.id+' | '+t.titles.join(' | ')+' | '+t.urls.map((u,k)=>doc(u,k+1)).join(' · ')+' |'))
}
const body=r.join('\n')
if(process.argv.includes('--check'))assert.ok(fs.readFileSync('SOURCES.md','utf8').replaceAll('\r','')===body,'Refresh SOURCES.md with node scripts/sources.mjs')
else fs.writeFileSync('SOURCES.md',body)
console.log('Source guide:',ids.length,'references,',eras.length,'dates,',titles.length,'works,',editions,'original links.')
