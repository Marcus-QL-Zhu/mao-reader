// A self-contained file for file:// and a directory for conventional static hosting.
import fs from 'node:fs'
import path from 'node:path'
import {build} from 'vite'
const dir='dist'
const read=p=>fs.readFileSync(path.join(dir,p),'utf8')
const mime={webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',bin:'application/octet-stream'}
const asUrl=k=>'data:'+mime[k.split('.').pop()]+';base64,'+fs.readFileSync(path.join(dir,k)).toString('base64')
const media={}
const texts={}
for(const d of ['art','texts'])for(const f of fs.readdirSync(path.join(dir,d))){
  const name=d+'/'+f
  if(f.endsWith('.json'))texts[name]=JSON.parse(read(name))
  else if(f.split('.').pop() in mime) media[name]=asUrl(name)
}
media['seal.svg']=asUrl('seal.svg')
const packages=['react','react-dom','scheduler','three','lucide-react']
const notices=[
 'Before the Ink · 落笔之前 · 筆を執る前に',
 'These notices concern included dependencies and assets, not the texts in this edition.',
 'Physical reference from Natural Earth, 1:50m, public domain. https://www.naturalearthdata.com/',
 'Historical influence sketches and routes are editorial approximations. The underlying geography does not depict political boundaries.',
 ...packages.map(name=>'\n'+name+'\n'+fs.readFileSync(path.join('node_modules',name,'LICENSE'),'utf8')),
 ...['JP','SC'].map(name=>'\nNoto Serif '+name+' (subset)\n'+read('fonts/OFL-'+name+'.txt'))
].join('\n')
fs.writeFileSync(path.join(dir,'THIRD-PARTY.txt'),notices)
let html=read('index.html')
// The hosted edition defers Three.js. For the standalone file, roll the same
// modules into a single offline script in memory, without touching dist.
const portable=await build({mode:'portable',logLevel:'warn',build:{write:false}})
const chunks=portable.output.filter(file=>file.type==='chunk')
if(chunks.length!==1||chunks[0].imports.length||chunks[0].dynamicImports.length)throw Error('Portable edition has external JS dependencies')
const js=chunks[0].code
const css=read(html.match(/href="([^"]+\.css)"/)[1]).replace(/url\(["']?(\.\.\/|\.\/|\/)?(fonts\/[^)"']+\.woff2)["']?\)/g,(_,p,k)=>'url("'+asUrl(k)+'")')
const data=JSON.stringify({media,texts}).replaceAll('<','\\u003c')
html=html.replace(/<script.*?src="[^"]+\.js".*?<\/script>/,'')
 .replace(/<link rel="stylesheet"[^>]+>/,()=>'<style>'+css+'</style>')
 .replace('./seal.svg',media['seal.svg'])
 .replace('</body>',()=>'<script type="text/plain" id="third-party">'+notices.replace(/<\/script/gi,'<\\/script')+'</script>\n<script>window.__BOOK__='+data+'</script>\n<script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script></body>')
fs.writeFileSync('落笔之前.html',html)
console.log('Offline file:',(Buffer.byteLength(html)/1048576).toFixed(1),'MiB')
