import {createContext,useContext} from 'react'
import {bargain,validDeal,type Deal,type Use,type Verdict} from '../src/bargain'
import type {Article,Block,Lang,Text} from '../src/book'
import {L} from '../src/edition'
declare global {
 interface Window { PAPER:{meta:Article;seal:string;art:Record<string,string>;zh:Block[];en:string[];ja:string[]} }
}
export const P=window.PAPER
export const langs=['zh','en','ja'] as const
export const name=['中文','EN','日本語']
export const translate=(lang:Lang)=>(v:Text|string)=>(typeof v==='string'?L(v):v)[langs.indexOf(lang)]
export const steps=[
 ['一张租帖|The rent slip|一枚の小作証書','算清租谷和押谷|Rent and security|小作料と保証の米'],
 ['两家争一丘田|One field, two families|一つの田を争う二軒','拿一袋谷作个打算|Decide what to do|一袋の使い道'],
 ['东家的回话|The landlord replies|地主の返事','看看田归谁种|See who gets the field|だれが耕すか'],
 ['十月以后|After October|十月を過ぎて','读报告，看农会的作用|Read about the associations|報告で農民協会を知る']
]
export const route=[
 ['1905—24','留学、译书与新思潮|Study abroad and new ideas|留学・翻訳と新思潮'],
 ['1925—27','北伐与农民运动|The Northern Expedition and rural organising|北伐と農民運動'],
 ['1927—36','乡村根据地|Rural base areas|農村の根拠地'],
 ['1937—45','抗日战争|War against Japan|抗日戦争'],
 ['1945—49','和谈与内战|Peace talks and civil war|和平交渉と内戦']
]
export const uses:Use[]=['keep','deposit','share','appeal']
export const options:Record<Use,string[]>={
 keep:['留给自家|Keep the grain|家に残す','加租的事，我不答应。谷留着防荒。|I’ll refuse the increase and save the sack for a lean year.|値上げは断る。凶作に備えておく。'],
 deposit:['交给东家作押|Lodge it with the landlord|地主に預ける','依他。押谷添一袋，明年租交五袋。|I’ll pay. One sack down now, five in rent next year.|言い分をのもう。今一袋預け、来年は五袋納める。'],
 share:['送给阿生|Give it to Ah Sheng|阿生に渡す','谷白送你。咱们讲定，五袋租的田，你莫去接。|Take mine, free and clear. Promise me you’ll turn down the field at five sacks.|うちの米をやる。返さなくていい。五袋で田を借りぬ約束だ。'],
 appeal:['换盘缠，去县里|Take a petition to the county|旅費に換えて県に訴える','卖了这一袋，托人写状子，到县里告一回。|I’ll sell it to pay a petition writer and travel to the county seat.|売った金で訴状を書いてもらい、県城まで出向こう。']
}
export const resultTitle:Record<Verdict,string>={
 higher:'田照种，租谷加了一袋|You keep the field, at a price|田は残り、小作料は一袋増えた',
 backed:'县里保了你一年|The county buys you one year|県が守ってくれたのは一年',
 old:'还是你种，仍交四袋|You stay on at four sacks|四袋のまま、また耕せる',
 seng:'阿生接了这丘田|Ah Sheng gets the field|阿生が田を借りた',
 chen:'阿生守了约，田归陈婶种|Mrs Chen takes the field|阿生は約束を守り、田は陳さんに',
 farm:'东家收回去自己种了|The landlord takes it back|地主が田を引き上げた'
}
export function verdict(d:Deal){
 switch(bargain(d).result){
 case 'higher':return '东家把谷收了，在租帖上把四改作五。明年倘使仍旧打得十袋，交完租，一家人吃掉五袋，年头忙到年尾，恰好落得一个空。|The landlord puts away your grain and changes the four on the slip to a five. Another ten sacks would leave five after rent. Your family will eat all five. A year’s work, and nothing to set aside.|地主は米をしまい、証書の四を五に直した。来年も十袋なら、納めたあとに五袋。家族が食べればしまいだ。一年働いて、蓄えは一粒もできない。'
 case 'backed':return '县里派了人来，叫东家仍照旧租租你一年。跑这一趟，一袋谷用光了。你的事算办了。阿生的缸里还是没有米。|The county sends a man to see that the old rent stands for one more year. There goes your last sack. Your petition is settled. Ah Sheng’s jar is as empty as ever.|県から人が来て、もう一年もとの小作料で貸せと言った。訴えに一袋を使い切った。あなたの件は片づいた。阿生の米びつは空のままだ。'
 case 'old':return '阿生说不种，陈婶也说不种。东家自己种不来，白白搁荒又舍不得，末了说，四袋就四袋罢。三家人说定了，一袋租没有加。原来的四袋，也一袋没有少。|Ah Sheng turns it down. So does Mrs Chen. The landlord cannot work it himself and hates to leave it idle. “Four, then.” Three households have stopped the rise. They have not knocked a single sack off the old rent.|阿生も陳さんも引き受けない。地主は自分で耕せず、荒らすのも惜しい。「では四袋でいい」。三軒で申し合わせ、一袋も上げさせずに済んだ。もとの四袋からは、一袋も減っていない。'
 case 'seng':return d.use==='appeal'
 ?'状子递进去了。等你从县里回来，东家早已同阿生立了新帖。县里没有派人来，倒是你为跑这一趟，把那一袋谷花光了。|The clerk takes your petition. By the time you get home the landlord and Ah Sheng have signed a new slip. Nobody follows you back from the county. The whole sack has gone on the trip.|訴状は受け取ってもらった。帰ってみると、地主と阿生はとうに証書を交わしていた。県からはだれも来ない。出向くのに一袋使い果たした。'
 :'谷是留下了，田没有留下。阿生答应了五袋租。东家果然借谷给他。一袋谷，保住了他家几日的饭，换掉了你一家明年的田。|You have your grain. You no longer have your field. Ah Sheng has agreed to five sacks. The landlord lends him the grain as promised. One sack buys his family a few days’ food and costs yours a year’s work.|米は残ったが、田は残らなかった。阿生は五袋で引き受けた。地主は約束どおり米を貸した。一袋で阿生の家の数日の食事がまかなえ、あなたの家は来年の田を失った。'
 case 'chen':return '阿生说：“五袋租的田，我不种。”东家转过一道田塍，找着了陈婶。她的大儿子长成了，正愁无田可种，当场应了。你同阿生两家讲得好好的，偏偏漏了第三家。|Ah Sheng keeps his word. The landlord walks along the ridge to Mrs Chen’s house. Her eldest is grown and needs a field. You and Ah Sheng had agreed on everything between you. You left out her household.|阿生は約束を守った。地主はあぜを一つ越えて陳さんを訪ねた。長男が一人前になり、耕す田を探していたのだ。二軒できちんと話をつけ、陳さんの一家だけが抜けていた。'
 case 'farm':return '阿生也罢，陈婶也罢，都不曾失信。东家说，既是你们都不肯种，我收回来自己种。先前防的是另招佃户。如今一个佃户也没有另招，你的田仍旧丢了。|Neither neighbour breaks the agreement. “If none of you will take it,” says the landlord, “I’ll farm it myself.” You had made sure no tenant would take your place. No one has. You still lose the field.|阿生も陳さんも約束を破らなかった。地主が言う。「だれも借りないなら、わしが耕そう」。ほかの小作人には渡るまいと手を打った。だれにも渡らず、それでも田を失った。'
 }
}
export type Tool='map'|'people'|'note'|'source'
export type Edit={draft:Use|null;trial:Deal|null;deal:Deal|null;notes:string[];full:boolean;paired:boolean;font:number;step:number;lang:Lang;at:number;old:boolean;inspect:number}
export const key='ink.pilot.xiangtan.1'
export const start:Edit={draft:null,trial:null,deal:null,notes:['','','',''],full:false,paired:false,font:1,step:1,lang:'zh',at:1,old:true,inspect:1}
export function load():Edit{
 let s
 try{s=JSON.parse(localStorage.getItem(key)||'null')}catch{}
 const chosen=new URLSearchParams(location.search).get('lang') as Lang
 const input=location.hash.slice(1)
 const lang=langs.includes(chosen)?chosen:langs.includes(s?.lang)?s.lang:navigator.language.startsWith('en')?'en':navigator.language.startsWith('ja')?'ja':'zh'
 const valid=(v:number)=>Number.isInteger(v)&&v>=1&&v<=4
 const idx=(v:number)=>Number.isInteger(v)&&v>=0&&v<=3
 return {...start,lang,step:valid(+input)?+input:valid(s?.step)?s.step:1,
 draft:uses.includes(s?.draft)?s.draft:null,trial:validDeal(s?.trial)&&validDeal(s?.deal)?s.trial:null,deal:validDeal(s?.deal)?s.deal:null,
 full:!!s?.full,paired:!!s?.paired,font:idx(s?.font)?s.font:1,at:idx(s?.at)?s.at:1,inspect:s?.inspect===-1||idx(s?.inspect)?s.inspect:1,old:s?.old!==false,
 notes:Array.isArray(s?.notes)&&s.notes.length===4&&s.notes.every((v:unknown)=>typeof v==='string')?s.notes:start.notes}
}
export type Desk=Edit&{
 t:ReturnType<typeof translate>;save:(patch:Partial<Edit>,preserve?:boolean)=>void;go:(n:number,patch?:Partial<Edit>,anchor?:string)=>void;
 tool:Tool|null;mapCue:number;open:(tool:Tool|null,focus?:number)=>void;source:(i:number)=>void;persisted:boolean;
}
export const Book=createContext<Desk>(null!)
export const useDesk=()=>useContext(Book)
