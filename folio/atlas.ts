import {inserts,extraByGroup,addedReferences} from './MapYears'
import {eras as gallery,byDate as existing,towns,type Era,type Power,type Tone,type RouteMark} from '../src/epochs'
import {L,type Ref} from '../src/edition'
// Each added point is approximate. Trade and travel lines connect the endpoints only.
Object.assign(towns,{
 xunwu:{at:[115.65,24.96],name:L('寻乌|Xunwu|尋烏')},
 meixian:{at:[116.12,24.3],name:L('梅县|Meixian|梅県')},
 wuan:{at:[114.2,36.7],name:L('武安|Wu’an|武安')}
})
export const further={
 ...addedReferences,
 survey:['https://handandangshi.gov.cn/yaolun/2370.html',L('邯郸党史 · 寻乌的调查会|Handan history · Xunwu investigation|邯鄲党史・尋烏の調査会')],
 saltTrade:['https://mdw.marx.gq/maoxuan/nongcun.pdf#page=103',L('《寻乌调查》· 寻乌的商业，米与盐|Xunwu Investigation · Trade in grain and salt|『尋烏調査』・米と塩の取引')],
 saltGIS:['https://www.rddl.com.cn/CN/10.13284/j.cnki.rddl.003035',L('《热带地理》· 寻乌商路考|Tropical Geography · Trade routes of Xunwu|『熱帯地理』・尋烏の交易路')],
 north:['https://legalinfo.moj.gov.cn/pub/sfbzhfx/zt/2021zt/fdbnl20210518/fzzj/202106/t20210625_428756.html',L('司法部智慧普法 · 华北政权的建立|Ministry of Justice · Government in North China|司法部・華北の政権成立')],
 landCheck:['https://www.handandangshi.gov.cn/dangshishijian/518.html',L('邯郸党史 · 冶陶会议和武安复查|Handan · Yetao conference and Wu’an review|邯鄲党史・冶陶会議と武安の再調査')],
 pingjin:['https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4835504.html',L('国防部 · 平津交接经过|Ministry of National Defense · Tianjin and Beiping|国防部・天津と北平の経過')],
 jin:['https://www.handandangshi.gov.cn/dianxingzhanyi/810.html',L('邯郸党史 · 晋中战役|Handan · The Jinzhong campaign|邯鄲党史・晋中戦役')],
 city:['https://www.forestry.gov.cn/c/www/dszl/621833.jhtml',L('党史资料 · 太原战役|Party history · Battle of Taiyuan|党史資料・太原戦役')]
} as const
export type RecordKey=keyof typeof further
export const extraReading:Record<string,RecordKey[]>={
 ...extraByGroup,
 fieldwork:['survey','saltTrade','saltGIS'],meisalt:['saltTrade','saltGIS'],north48:['north','pingjin'],north49:['pingjin'],middle:['north'],west:['landCheck'],shanxi:['jin','city'],
 practice:['survey','saltTrade','saltGIS'],land:['north','landCheck']
}
// Use the print edition's own itinerary without replacing any date in the earlier edition.
const twin=(key:string)=>gallery.flatMap(e=>e.groups).find(g=>g.id===key)!
const taiwan=twin('jptw'),korea=twin('jpkr')
function extend(e:Era):Era{
 if(e.id==='print')return {...e,area:[108.6,20,142.1,40.2],groups:[...e.groups,taiwan,{...korea,name:L('朝鲜总督府 · 1910起|Korea · from 1910|朝鮮総督府・1910年から')}]}
 if(e.id==='nov31')return {...e,area:[107,20.4,131.5,45.8],groups:[...e.groups,taiwan]}
 return e
}
const g=(id:string,tone:Tone,town:string,name:string,title:string,fact:string,links:Ref[]=[],related?:[string,number]):Power=>({
 id,tone,places:town.split(' '),name:L(name),title:L(title),fact:L(fact),stake:L(title),links,related})
const row=(owner:string,kind:RouteMark['kind'],places:string,label?:string):RouteMark=>({owner,kind,points:places.split(' ').map(t=>towns[t].at),label:label?L(label):undefined})
const frame=(id:string,when:string,caption:string,area:Era['area'],groups:Power[],lines:RouteMark[]=[],start?:string):Era=>
 ({id,when,tab:L(caption),title:L(caption),summary:L(caption),area,groups,lines,start})
const county=frame('xun30','1930.05','寻乌调查|Xunwu survey|尋烏調査',[114.75,23.9,117,25.43],[
 g('fieldwork','redArmy','xunwu','红四军|Red Fourth Army|紅四軍','江西寻乌 · 趁圩的日子|Xunwu, Jiangxi · Market days|江西尋烏・市の立つ日',
  '一九三〇年五月，红四军到了寻乌。毛泽东在这里开调查会，问城里做什么生意，乡下田地怎样分。这一年的《反对本本主义》把开调查会的办法也写了下来。|In May 1930 the Fourth Red Army came to Xunwu. Mao held meetings on trade in town and land in the countryside. His essay that year explains how to conduct such an inquiry.|一九三〇年五月、紅四軍が尋烏に入った。毛沢東は調査会を開き、町の商売と農村の土地関係を聞いた。同年の論文には調査会の開き方も記される。',[],['v1-07',7]),
 g('meisalt','olive','meixian','挑盐人|Salt porters|塩の担ぎ手','广东梅县 · 盐去米回|Meixian, Guangdong · Salt out, rice back|広東梅県・行きは塩、帰りは米',
  '据《寻乌调查》，有梅县人挑盐到寻乌，换米回去。线只连两头。先前读到的长江战事与湖南盐价，是另一处、另一年的事。|The Xunwu investigation records people from Meixian carrying salt to Xunwu and returning with rice. The line joins the endpoints. The Yangtze fighting and the cost of salt in Hunan belong to an earlier story elsewhere.|『尋烏調査』によれば、梅県から塩を担いで来て、米に換えて帰る人がいた。線は両端を結ぶ。長江の戦闘と湖南の塩価は別の土地、別の年のことだ。')
],[row('meisalt','exchange','meixian xunwu','盐与米|Salt / rice|塩と米')])
const old=existing('may42')
const observers=frame('sep44','1944.07–09','美国观察组|US observers|米軍観察団',old.area,old.groups.map(p=>{
 if(p.id==='base')return {...p,name:L('延安 · 边区|Border region|延安・辺区'),title:L('延安 · 两份报告，一场追悼会|Yan’an · Two reports and a memorial|延安・二通の報告と追悼会'),
   fact:L('七月，美国陆军观察组第一批人员到了中共中央所在地延安。谢伟思写下个人观感。到九月八日，毛泽东在这里为张思德开追悼会，讲《为人民服务》。|The first US Army observers reached the Communist headquarters in Yan’an in July. John Service recorded his impressions. On 8 September Mao delivered “Serve the People” at a memorial for Zhang Side.|七月、米陸軍観察団の第一陣が中共中央のある延安に着いた。サーヴィスは印象を記した。九月八日、毛沢東は張思徳の追悼会で「人民に奉仕する」を語った。'),
   links:['barrett','service','serviceLater'] as Ref[],related:['v3-19',2] as [string,number]}
 if(p.id==='government')return {...p,title:L('重庆 · 国民政府战时驻地|Chongqing · Wartime seat of government|重慶・戦時の国民政府所在地'),fact:L('美国陆军观察组从重庆飞往延安。美国驻华使馆从重庆发出的报告，记下了飞行和抵达的经过。线上只标起讫。|The US Army observers flew from Chongqing to Yan’an. A report sent by the US embassy in Chongqing described their flight and reception. The line joins only the endpoints.|米陸軍観察団は重慶から延安へ飛んだ。重慶の米大使館は飛行と出迎えの様子を報告した。線は出発地と到着地だけを結ぶ。'),links:['barrett','country'] as Ref[],related:undefined}
 return {...p,fields:undefined}
}),[row('government','move','chongqing yanan','观察组|Observers|観察団')])
const north=(later:boolean)=>frame(later?'jan49':'feb48',later?'1949.01.31':'1948.02',later?'平津易手|Beiping and Tianjin|平津の交替':'华北土改|North China|華北の土地改革',[110.9,35.7,119.2,41.05],[
 {...existing('aug49').groups.find(p=>p.id==='land')!,name:L('土地会议|Land conference|土地会議'),title:L('西柏坡 · 一九四七年的全国土地会议|Xibaipo · National Land Conference of 1947|西柏坡・一九四七年の全国土地会議'),related:['v4-28',1]},
 g('middle','cpc','shijia','解放军|PLA|解放軍','石家庄 · 两片地方接通|Shijiazhuang · Joining two regions|石家荘・二地域がつながる',
  '一九四七年十一月十二日，解放军攻下石家庄。晋察冀、晋冀鲁豫两块解放区连在一处。接在一处的地方，先前分田的情形却各不相同。|On 12 November 1947 the People’s Liberation Army took Shijiazhuang, linking two Communist-held regions. Districts that now adjoined each other had followed different paths in distributing land.|一九四七年十一月十二日、人民解放軍は石家荘を攻略。晋察冀と晋冀魯豫の両解放区がつながった。土地分配の経過は地域で違っていた。',[],['v4-28',2]),
 g('west','soviet','wuan','土改工作团|Land team|土地改革隊','武安 · 进村复查|Wu’an · Rechecking the allotments|武安・村での再調査',
  '二月二十五日，晋冀鲁豫中央局派工作团去武安九区。查前次分配得公道不公道，又重新组织村政权。图上这个点标的是工作地点，三张田图另作设例。|On 25 February 1948 a Communist regional bureau sent a team to District Nine of Wu’an. It reviewed unfair allocations and the village government was reorganised. The pin is a place of work. The three plot plans are separate examples.|一九四八年二月二十五日、晋冀魯豫中央局は武安九区へ工作隊を派遣。分配の不公平を調べ、村政権の再組織も行った。点は作業地域。三枚の田の図は別に設けた仮の例。',[],['v4-28',2]),
 g('shanxi','yan','taiyuan','阎锡山部|Yan’s troops|閻錫山軍','太原 · 晋军|Taiyuan · Shanxi forces|太原・山西軍',
  later?'北平城里已经交防，太原还在阎锡山部手里。太原战役延续到四月二十四日。|The transfer in Beiping was complete. Yan Xishan’s forces still held Taiyuan. The battle there lasted until 24 April.|北平で守備が交替した時も太原を守るのは閻錫山軍だった。太原の戦闘は四月二十四日まで続いた。':
  '太原是阎锡山部的据点。太行山以东有了共产党领导的地方政府，太行山以西的省城仍由这支地方军控制。|Taiyuan remained a stronghold of Yan Xishan’s Shanxi forces. East of the Taihang Mountains, Communist-led local governments were already operating.|省都太原は閻錫山軍の拠点。太行山の東に共産党が率いる地方政府ができても、西の省都は地元軍の手にあった。'),
 ...(later?[
  {...twin('people'),title:L('一月三十一日 · 北平交防|31 January · Beiping changes hands|一月三十一日・北平の守備交替')},
  g('north49','redArmy','tianjin','天津 · 解放军|Tianjin · PLA|天津・解放軍','天津 · 一月十五日|Tianjin · 15 January|天津・一月十五日',
   '解放军经过战斗攻下天津。十六天后北平换防，经过又不同。|The PLA took Tianjin by force. Sixteen days later Beiping changed hands by agreement.|解放軍は戦闘で天津を占領。十六日後の北平は合意の下で守備を交替した。',['beiping49'])]:
  [g('north48','republic','beiping tianjin','国民党军|Nationalist army|国民党軍','北平、天津 · 国民党军驻守|Beiping and Tianjin · Nationalist garrisons|北平・天津・国民党軍駐屯',
   '石家庄已经易手，北平、天津两城还在国民党军手里。图上只标两处驻地。拖线对照下一年一月的变化。|Shijiazhuang had changed hands. Nationalist troops still held Beiping and Tianjin. Only garrisons are marked. Compare the following January.|石家荘が陥落した後も、北平と天津は国民党軍の手にあった。点は駐屯地。翌年一月の図と比べられる。',['beiping49'])])
],[],later?'people':'west')
const handover=frame('may49','1949.05.27','城市交接|Urban handovers|都市の引継ぎ',[109.3,28.5,123.45,41.7],
 existing('aug49').groups.filter(g=>['people','river','ports','power'].includes(g.id)).map(p=>p.id==='power'?{...p,related:['v4-62',3]}:p),[],'power')
export const eras:Era[]=gallery.flatMap(original=>{
 const e=extend(original)
 const base=e.id==='oct28'?[e,county]:e.id==='may42'?[e,observers]:e.id==='oct45'?[e,north(false),north(true),handover]:[e]
 return base.flatMap(at=>[at,...(inserts[at.id]||[])])
})
export const byDate=(id:string)=>eras.find(e=>e.id===id)??existing(id)
export function forArticle(d:string,defaultId:string){
 const [y,m]=d.split('/')[0].split('-').map(Number),period=y*100+(m||1)
 if(period>=192912&&period<=193105)return 'xun30'
 if(period>=193301&&period<193410)return 'nov33'
 if(period>=193612&&period<193707)return 'dec36'
 if(period>=193811&&period<194003)return 'nov39'
 if(period>=194003&&period<194101)return 'mar40'
 if(period>=194101&&period<194201)return 'jan41'
 if(period>=194407&&period<194508)return 'sep44'
 if(period>=194601&&period<194606)return 'jan46'
 if(period>=194606&&period<194703)return 'jul46'
 if(period>=194703&&period<194711)return 'may47'
 if(period>=194711&&period<194809)return 'feb48'
 if(period>=194809&&period<194901)return 'dec48'
 if(period>=194901&&period<194904)return 'jan49'
 if(period>=194904&&period<194908)return 'may49'
 return defaultId
}
