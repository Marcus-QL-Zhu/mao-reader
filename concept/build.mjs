import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {build} from 'esbuild'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const readText=f=>read(f,'utf8')
const data=(p,mime)=>'data:'+mime+';base64,'+read(p).toString('base64')
const text=JSON.parse(readText('public/texts/zh1.json'))['v1-02'][75][1]
const link=JSON.parse(readText('public/texts/index.json')).find(x=>x.id==='v1-02').urls[0]
if(!text.startsWith('轿子。')||!text.includes('轿工要失业'))throw Error('Recheck Chinese source')
const editions={
 zh:['湖南农民运动考察报告','第九件　农民诸禁',text,'轿工要失业','毛泽东　·　一九二七年三月　节选'],
 en:['Report on an Investigation of the Peasant Movement in Hunan','IX　Prohibitions imposed by the peasants','Sedan chairs. In many counties peasants smashed sedan chairs, especially in Xiangxiang. The peasants hated the people who rode in them and kept wanting to smash the chairs. But the peasant associations stopped them. The organisers told the peasants, “If you smash the chairs, you’ll only save the rich money. The bearers will lose their jobs. Wouldn’t you be hurting your own people?” The peasants thought it over and hit on a new way to make the rich pay. They raised the bearers’ wages considerably.','The bearers will lose their jobs.','March 1927 · Working translation for this study'],
 ja:['湖南農民運動視察報告','第九項　農民のさまざまな禁令','駕籠。多くの県で駕籠を打ち壊す事件があり、とりわけ湘郷で激しかった。農民は駕籠に乗る連中が憎くて、駕籠を見ると壊したがったが、農民協会はそれを禁じた。協会の世話役は農民に言った。「駕籠を壊せば、かえって金持ちの出費を減らしてやることになる。駕籠かきは仕事を失う。これでは自分たちが損をするじゃないか」。よくよく考えた農民たちは別のやり方を思いついた。駕籠かきの賃金を大幅に引き上げて、金持ちを懲らしめることにしたのである。','駕籠かきは仕事を失う。','一九二七年三月　·　本試作のための試訳']
}
const js=await build({entryPoints:['concept/film.ts'],bundle:true,format:'iife',target:'es2020',minify:true,write:false,legalComments:'inline'})
const content={
 css:readText('concept/print.css'),
 fonts:['SC','JP'].map(x=>'@font-face{font-family:Ink'+x+';font-style:normal;font-weight:400 900;font-display:swap;src:url("'+data('public/fonts/'+x+'.woff2','font/woff2')+'") format("woff2")}').join(''),
 seal:data('public/seal.svg','image/svg+xml'),
 field:data('concept/plates/field.png','image/png'),
 shoulder:data('concept/plates/shoulder.png','image/png'),
 editions:JSON.stringify(editions).replaceAll('<','\\u003c'),
 javascript:js.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'),
 source:link,
 license:['node_modules/three/LICENSE','public/fonts/OFL-SC.txt','public/fonts/OFL-JP.txt'].map(readText).join('\n\n')
}
const html=readText('concept/treatment.html').replace(/@([a-z]+)@/g,(a,b)=>content[b]??a)
const artifact='换肩·美术与技术提案.html'
write(artifact,html)
console.log(artifact,(Buffer.byteLength(html)/1024/1024).toFixed(2)+' MiB')
