// Run from the project root. The pilot never writes into the existing edition.
import { readFileSync as read, writeFileSync as write } from 'node:fs'
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const name='一张租帖·试读.html'
const data=(path,type)=>'data:'+type+';base64,'+read('public/'+path).toString('base64')
const source=id=>JSON.parse(read('public/texts/'+id+'.json','utf8'))
const id='v1-02'
const corpus=Object.fromEntries(['zh','en','ja'].map(k=>[k,source(k+'1')[id]]))
const meta=source('index').find(q=>q.id===id)
if (!meta||corpus.zh.length!==125||corpus.ja.length!==125||corpus.en.length!==125||!corpus.zh[40][1].startsWith('不准退佃。')) throw Error('Recheck source anchors before building.')
const art=Object.fromEntries(['hunan','granary','assembly'].map(k=>[k,data('art/'+k+(k==='hunan'?'':'-sm')+'.webp','image/webp')]))
const seal=data('seal.svg','image/svg+xml')
const fonts=['SC','JP'].map(f=>'@font-face{font-family:Book'+f+';font-style:normal;font-weight:400 900;font-display:swap;src:url("'+data('fonts/'+f+'.woff2','font/woff2')+'") format("woff2")}').join('')
const pack=await build({entryPoints:['pilot/main.tsx'],bundle:true,write:false,jsx:'automatic',minify:true,format:'iife',target:'es2020',define:{'process.env.NODE_ENV':'"production"'},legalComments:'inline'})
const script=pack.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const payload=JSON.stringify({meta,art,seal,...corpus}).replaceAll('<','\\u003c')
const credits=read('dist/THIRD-PARTY.txt','utf8').replace(/<\/script/gi,'<\\/script')
const html='<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#f7f2e6"><title>一张租帖 · 落笔之前</title><link rel="icon" href="'+seal+'"><style>'+fonts+read('pilot/style.css','utf8')+'</style></head><body><div id="root"></div><script>window.PAPER='+payload+'</script><script>'+script+'</script><script type="text/plain" id="licenses">'+credits+'</script></body></html>'
write(name,html)
console.log(name,Math.round(Buffer.byteLength(html)/1024)+' KB')
