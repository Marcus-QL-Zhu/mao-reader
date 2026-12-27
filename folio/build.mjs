import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import {build} from 'vite'
import {guideData} from './guide-data.mjs'
import {makeHistory} from './make-history.mjs'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8')
const text=(p,s)=>fs.writeFileSync(p,s,'utf8')
const out='folio/web',portable='落笔之前·木刻版.html'
const file=(k)=>out+'/'+k
for(const dir of ['','plates','texts','fonts'])fs.mkdirSync(file(dir),{recursive:true})
for(const folder of ['texts','fonts'])for(const k of fs.readdirSync('public/'+folder)){
 if(!/\.(?:woff2|txt|json)$/.test(k))continue
 fs.copyFileSync('public/'+folder+'/'+k,file(folder+'/'+k))
}
fs.copyFileSync('public/seal.svg',file('seal.svg'))
const media={},texts={}
const embed=k=>{
 const mime={svg:'image/svg+xml',woff2:'font/woff2',webp:'image/webp'}[path.extname(k).slice(1)]
 return 'data:'+mime+';base64,'+fs.readFileSync(file(k)).toString('base64')
}
const expected=['before','before-pocket','field','shoulder','dry','doorway','salt','hall','seated','valley','chase','grain','night','county','meeting','press','mill','ridge','interview','rail','stage','river','paper','station','tram']
const working=process.argv.includes('--work')
for(const name of expected){
 const found=['folio/plates/'+name+'.png','concept/plates/'+name+'.png','public/art/'+name+'.webp'].find(p=>fs.existsSync(p))
 if(!found&&!working)throw Error(name+' has no artwork')
 const k='plates/'+name+'.webp',src=found||'public/art/hunan.webp'
 const target=file(k)
 if(src.endsWith('.webp'))fs.copyFileSync(src,target)
 else if(!fs.existsSync(target)||fs.statSync(target).mtimeMs<fs.statSync(src).mtimeMs||!fs.existsSync(target+'.src')||read(target+'.src')!==src){
   execFileSync('ffmpeg',['-loglevel','error','-y','-i',src,'-frames:v','1','-c:v','libwebp','-quality','91','-compression_level','5',target])
   text(target+'.src',src)
 }
 media[k]=embed(k)
}
for(const k of fs.readdirSync(file('texts')))if(k.endsWith('.json'))texts['texts/'+k]=JSON.parse(read(file('texts/'+k)))
// Corrections apply to the woodcut edition only.
const titles=JSON.parse(read('folio/titles.json'))
const index=texts['texts/index.json']
for(const [id,revised] of Object.entries(titles)){
 const row=index.find(work=>work.id===id)
 if(!row||row.titles[0]!==revised[0]||revised.length!==3||revised.some(s=>!s.trim()))throw Error('Recheck title '+id)
 row.titles=revised
}
text(file('texts/index.json'),JSON.stringify(index))
const edits=JSON.parse(read('folio/revisions.json'))
for(const [id,ns] of Object.entries(edits))for(const [at,[check,en,ja]] of Object.entries(ns)){
 if(!texts['texts/zh'+id[1]+'.json'][id][at][1].includes(check)||!en||!ja)throw Error('Recheck source '+id+' '+at)
 texts['texts/en'+id[1]+'.json'][id][at]=en
 texts['texts/ja'+id[1]+'.json'][id][at]=ja
}
for(const [k,b] of Object.entries(texts))if(k.match(/\/(ja|en)/))text(file(k),JSON.stringify(b))
if(process.argv.includes('--assets'))process.exit(0)
for(const lang of ['SC','JP'])fs.copyFileSync('folio/supplement/'+lang+'Extra.woff2',file('fonts/'+lang+'Extra.woff2'))
const license=[
 '落笔之前 · Before the Ink · 筆を執る前に',
 'Notices for included software and fonts. Texts and translations are documented separately.',
 'Coastlines and hydrology: Natural Earth 1:50m public domain. https://www.naturalearthdata.com/',
 'Areas of influence and routes are approximate editorial overlays. The coastlines do not represent political boundaries.',
 ...['react','react-dom','scheduler','three','lucide-react'].map(k=>k+'\n'+read('node_modules/'+k+'/LICENSE')),
 ...['JP','SC'].map(k=>'Noto Serif '+k+' subset and supplemental glyphs\n'+read(file('fonts/OFL-'+k+'.txt')))
].join('\n\n')
text(file('THIRD-PARTY.txt'),license)
const built=await build({
 configFile:false,root:path.resolve('folio'),publicDir:false,logLevel:'warn',
 define:{'process.env.NODE_ENV':'"production"'},
 build:{write:false,minify:'esbuild',target:'es2020',lib:{entry:path.resolve('folio/main.tsx'),formats:['iife'],name:'Woodcuts'},
 rollupOptions:{output:{inlineDynamicImports:true}},cssCodeSplit:false}
})
const chunks=built.flatMap(b=>b.output)
const js=chunks.find(c=>c.type==='chunk')
if(!js||js.imports.length||js.dynamicImports.length)throw Error('Unbundled script')
const css=chunks.find(c=>c.fileName.endsWith('.css')).source
const fonts=(offline)=>['SCExtra','JPExtra','SC','JP'].map(k=>'@font-face{font-family:Ink'+k+';font-style:normal;font-weight:400 900;font-display:swap;src:url("'+(offline?embed('fonts/'+k+'.woff2'):'./fonts/'+k+'.woff2')+'") format("woff2")}').join('\n')
media['seal.svg']=embed('seal.svg')
text(file('folio.css'),fonts(false)+css)
text(file('folio.js'),js.code)
const page=(head,body,seal)=>'<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#181915"><link rel="icon" href="'+seal+'"><title>落笔之前 · Before the Ink · 筆を執る前に</title>'+head+'</head><body><div id="root"><div class="loading" role="status">落笔之前　·　Before the Ink　·　筆を執る前に</div></div>'+body+'</body></html>'
// On a fresh visit, fetch the one visible print while the script loads.
const startPrint=`<script>if(!location.hash||location.hash==='#cover'){const cover=document.createElement('link');cover.rel='preload';cover.as='image';cover.href='./plates/'+(matchMedia('(max-aspect-ratio: 6/7)').matches?'before-pocket':'before')+'.webp';document.head.appendChild(cover)}</script>`
text(file('index.html'),page('<link rel="stylesheet" href="./folio.css">'+startPrint,'<script src="./folio.js"></script>','./seal.svg'))
const standalone=page('<style>'+fonts(true)+css+'</style>',
 '<script id="licenses" type="text/plain">'+license.replace(/<\/script/gi,'<\\/script')+'</script>'+
 '<script>window.__BOOK__='+JSON.stringify({media,texts}).replaceAll('<','\\u003c')+'</script>'+
 '<script>'+js.code.replace(/<\/script/gi,'<\\/script')+'</script>',media['seal.svg'])
text(portable,standalone)
console.log('Wrote '+portable+' · '+(Buffer.byteLength(standalone)/1048576).toFixed(1)+' MiB, '+texts['texts/index.json'].length+' works, '+expected.length+' plates.')
if(!working){
 const editorial=await guideData()
 editorial.tables.meta=texts['texts/index.json']
 makeHistory(editorial,true,true)
 execFileSync('python',['-X','utf8','folio/zipweb.py'],{stdio:'inherit'})
}
