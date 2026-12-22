import type {Text} from './book'
import {L,type Ref} from './edition'
export type XY=[number,number]
export type Frame=[number,number,number,number]
// The hue is a promise across time. Shade separates actors, hatching describes control.
export const palette={
 communist:{label:L('中共及其根据地|CCP and bases|中共と根拠地'),shades:['#b4211b','#a81a14','#ca3124']},
 resistance:{label:L('各支抗日力量|Anti-Japanese forces|各抗日勢力'),shades:['#85152f','#c34641','#ad3743','#d45851']},
 warlord:{label:L('军阀与地方军系|Regional armies|軍閥・地方軍'),shades:['#65330d','#89531a','#a47026','#ad6413','#694526','#936030','#7a4526','#a97639','#6d4116']},
 foreign:{label:L('外国军队、殖民与占领统治|Foreign forces and colonial or occupation rule|外国軍・植民地支配・占領統治'),shades:['#213f61','#416684','#315978','#57768e','#324b72']},
 national:{label:L('国民政府及其机关|National Government|国民政府と機関'),shades:['#236659','#325348','#427260']},
 local:{label:L('社会团体与其他机构|Other organisations|社会団体・その他'),shades:['#59574d','#626033','#554c4f','#62576d','#4e5950']}
}
export type Faction=keyof typeof palette
export const tones={
 cpc:['communist',0],redArmy:['communist',1],soviet:['communist',2],
 eighth:['resistance',0],fifth:['resistance',1],army:['resistance',2],battle:['resistance',3],
 zhang:['warlord',0],sun:['warlord',1],wu:['warlord',2],tang:['warlord',3],gui:['warlord',4],yan:['warlord',5],feng:['warlord',6],shu:['warlord',7],lu:['warlord',8],
 japan:['foreign',0],occupied:['foreign',1],colony:['foreign',2],clients:['foreign',3],settlement:['foreign',4],
 nanjing:['national',0],wuhan:['national',1],republic:['national',2],
 slate:['local',0],olive:['local',1],plain:['local',2],lilac:['local',3],ink:['local',4]
} as const satisfies Record<string,readonly [Faction,number]>
export type Tone=keyof typeof tones
export const color=Object.fromEntries(Object.entries(tones).map(([id,[k,i]])=>[id,palette[k].shades[i]])) as Record<Tone,string>
// Shape repeats the category in the key and on the map if red/green look alike.
// The ink variant keeps small labels legible on warm paper without dimming regions.
export const pin:Record<Faction,string>={
 communist:'M0 -7.8L2.2 -2.6L7.6 -2.35L3.4 1.3L4.7 6.8L0 3.65L-4.7 6.8L-3.4 1.3L-7.6 -2.35L-2.2 -2.6Z',
 resistance:'M0 -6.8L6.4 5.1H-6.4Z',
 warlord:'M-5 -5H5V5H-5Z',
 foreign:'M0 -6.6L6.5 0L0 6.6L-6.5 0Z',
 national:'M0 -6L5.5 -2V5H-5.5V-2Z',
 local:'M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z'
}
function darkInk(v:string){
 const rgb=[1,3,5].map(i=>parseInt(v.slice(i,i+2),16))
 const coeff=[.2126,.7152,.0722]
 const lum=()=>rgb.reduce((sum,n,i)=>sum+coeff[i]*(n<=10?n/3294.6:((n/255+.055)/1.055)**2.4),0)
 while(lum()>.124)for(let i=0;i<3;i++)rgb[i]=Math.floor(rgb[i]*.97)
 return '#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join('')
}
export const ink=Object.fromEntries(Object.entries(color).map(([key,value])=>[key,darkInk(value)])) as Record<Tone,string>
export const familyOf=(p:Power):Faction=>tones[p.tone][0]
type Town={at:XY;name:Text}
const town=(x:number,y:number,a:string):Town=>({at:[x,y],name:L(a)})
export const towns:Record<string,Town>={
 taipei:town(121.52,25.04,'台北|Taipei|台北'),keijo:town(126.98,37.57,'京城（今首尔）|Keijō (Seoul)|京城（現ソウル）'),
 beijing:town(116.39,39.91,'北京|Beijing|北京'),beiping:town(116.39,39.91,'北平|Beiping|北平'),bridge:town(116.22,39.85,'卢沟桥|Lugou Bridge|盧溝橋'),
 xian:town(108.94,34.26,'西安|Xi’an|西安'),yanan:town(109.49,36.59,'延安|Yan’an|延安'),
 taiyuan:town(112.55,37.87,'太原|Taiyuan|太原'),wuyuan:town(108.27,41.1,'五原|Wuyuan|五原'),
 jilin:town(125.32,43.9,'长春|Changchun|長春'),fengtian:town(123.43,41.79,'奉天|Fengtian|奉天'),shenyang:town(123.43,41.79,'沈阳|Shenyang|瀋陽'),
 tianjin:town(117.2,39.13,'天津|Tianjin|天津'),jinan:town(117,36.67,'济南|Jinan|済南'),taihang:town(113.4,36.78,'太行山|Taihang|太行山'),
 shijia:town(114.5,38.04,'石家庄|Shijiazhuang|石家荘'),zhengzhou:town(113.65,34.75,'郑州|Zhengzhou|鄭州'),kaifeng:town(114.34,34.8,'开封|Kaifeng|開封'),
 xuzhou:town(117.18,34.26,'徐州|Xuzhou|徐州'),taierzhuang:town(117.73,34.56,'台儿庄|Tai’erzhuang|台児荘'),bengbu:town(117.39,32.92,'蚌埠|Bengbu|蚌埠'),
 nanjing:town(118.79,32.06,'南京|Nanjing|南京'),pukou:town(118.7,32.13,'浦口|Pukou|浦口'),shanghai:town(121.47,31.23,'上海|Shanghai|上海'),
 hangzhou:town(120.16,30.26,'杭州|Hangzhou|杭州'),fuzhou:town(119.3,26.08,'福州|Fuzhou|福州'),nanchang:town(115.86,28.68,'南昌|Nanchang|南昌'),
 wuhan:town(114.31,30.59,'武汉|Wuhan|武漢'),wuchang:town(114.32,30.55,'武昌|Wuchang|武昌'),hankou:town(114.28,30.59,'汉口|Hankou|漢口'),
 changsha:town(112.97,28.19,'长沙|Changsha|長沙'),hengyang:town(112.61,26.9,'衡阳|Hengyang|衡陽'),xiangtan:town(112.94,27.86,'湘潭|Xiangtan|湘潭'),
 xiangxiang:town(112.53,27.74,'湘乡|Xiangxiang|湘郷'),hengshan:town(112.87,27.23,'衡山|Hengshan|衡山'),baiguo:town(112.636,27.411,'白果|Baiguo|白果'),
 liling:town(113.5,27.66,'醴陵|Liling|醴陵'),jinggang:town(114.17,26.57,'井冈山|Jinggangshan|井岡山'),ruijin:town(116.03,25.89,'瑞金|Ruijin|瑞金'),
 guangzhou:town(113.26,23.13,'广州|Guangzhou|広州'),nanning:town(108.33,22.82,'南宁|Nanning|南寧'),guilin:town(110.29,25.27,'桂林|Guilin|桂林'),
 chengdu:town(104.06,30.67,'成都|Chengdu|成都'),chongqing:town(106.56,29.56,'重庆|Chongqing|重慶'),zunyi:town(106.93,27.71,'遵义|Zunyi|遵義'),
 wuqi:town(108.17,36.93,'吴起镇|Wuqi|呉起鎮'),tokyo:town(139.7,35.68,'东京|Tokyo|東京'),osaka:town(135.5,34.69,'大阪|Osaka|大阪'),
 xibaipo:town(113.94,38.35,'西柏坡|Xibaipo|西柏坡'),wuchang2:town(113.92,31.0,'鄂豫边区|Hubei–Henan|鄂豫辺区'),
 hk:town(114.16,22.28,'香港|Hong Kong|香港'),ninggang:town(113.96,26.71,'宁冈|Ninggang|寧岡')}
// Coordinates of influence sketches are editorial approximations, NOT administrative shapes.
type Extra={fields?:string[];labelAt?:XY;stripe?:boolean;related?:[string,number];story?:string}
export type Power=Extra&{id:string;tone:Tone;name:Text;title:Text;fact:Text;stake:Text;links:Ref[];places:string[]}
export type RouteMark={points:XY[];owner:string;kind:'rail'|'move'|'exchange'|'river'|'road'|'front';label?:Text}
export type Era={id:string;when:string;tab:Text;title:Text;summary:Text;area:Frame;groups:Power[];lines:RouteMark[];start?:string}
const group=(id:string,tone:Tone,places:string,name:string,title:string,fact:string,stake:string,links:Ref[],extra:Extra={}):Power=>({
 id,tone,places:places.split(' '),name:L(name),title:L(title),fact:L(fact),stake:L(stake),links,...extra})
function route(owner:string,kind:RouteMark['kind'],places:string,label?:string):RouteMark{
 return {owner,kind,points:places.split(' ').map(tok=>towns[tok]?.at||tok.split(',').map(Number) as XY),label:label?L(label):undefined}
}
export const coords=(x:number,y:number):XY=>[(x-100)*32,(45-y)*39]
export const draw=(points:XY[])=>'M'+points.map(([x,y])=>coords(x,y).map(n=>+n.toFixed(2)).join(',')).join('L')
export const shape=(ring:string)=>draw(ring.split(' ').map(p=>p.split(',').map(Number) as XY))+'Z'
const wide:Frame=[100.2,20.3,130.5,43.35]
const main:Frame=[103,25,124,41.6]
const across:Frame=[108.5,25.2,142.6,43.95]
const south='109.4,18.1 112,18.1 115,21.1 118.3,23.4 116.7,24.73 114.8,24.57 113.42,25.5 112.2,25.15 111.6,24.6 111.37,23.3 110.5,22.5 109.74,21.54'
const guangxi='106.05,22.48 107.75,21.54 109.74,21.54 110.5,22.5 111.37,23.3 111.6,24.6 111.07,25.01 110.7,26.01 109.35,25.72 108.6,25.08 107.37,24.84 105.64,24.6'
const mid='108.93,29.6 109.49,31.34 110.49,32.41 112.58,32.45 113.65,31.96 115.5,31.95 116.05,30.71 115.39,29.87 114.45,29.53 113.68,29.37 113.31,28.05 113.65,27.23 113.6,25.4 112.2,25.15 111.6,24.6 111.07,25.01 110.7,26.01 109.35,25.72 109.46,27.4 108.6,28.9'
const henan='110.49,32.41 110.9,34.08 110.35,34.68 111.65,34.96 113.56,35.52 114.61,36.02 115.46,35.02 116.32,34.37 115.3,33.32 115.5,31.95 113.65,31.96 112.58,32.45'
const southeast='114.45,29.53 115.39,29.87 116.28,30.05 117.13,29.2 118.44,29.41 118.24,28.54 119.44,27.58 120.44,27.24 121.19,27.03 119.78,24.03 118.3,23.4 116.7,24.73 114.8,24.57 113.42,25.5 113.6,25.4 113.65,27.23 113.31,28.05 113.68,29.37'
const coast='115.39,29.87 116.05,30.71 115.5,31.95 115.3,33.32 116.32,34.37 117.78,34.63 119.16,35.02 122.6,33.99 123.56,30.1 121.19,27.03 120.44,27.24 119.44,27.58 118.24,28.54 118.44,29.41 117.13,29.2 116.28,30.05'
const northeast='114.61,36.02 113.88,37.12 114.61,38.8 115.63,40.39 117.78,41.49 120.21,41.19 121.71,42.56 124.76,45.93 127.26,46.2 129.13,43.76 126.41,42.07 125.7,40.91 124.21,39.8 122.6,39.27 121.57,38.78 120.1,39.79 119.43,38.65 118.75,37.62 117.19,37.21 115.56,36.7'
const shandong='114.61,36.02 115.56,36.7 117.19,37.21 118.75,37.62 122.92,38.08 123.13,36.4 119.16,35.02 117.78,34.63 116.32,34.37 115.46,35.02'
const jin='110.5,35.01 111.65,34.96 113.56,35.52 114.61,36.02 113.88,37.12 114.61,38.8 114.16,40.47 112.73,40.15 111.04,39.47 110.46,38.04 110.68,36.61'
const shu='101.98,29.82 103.5,32.12 105.04,32.42 107.36,31.93 108.6,31.48 108.93,29.6 107.83,28.93 106.39,28.37 105.34,28.83 103.66,28.24 102.32,28.58'
const west='105.3,34.39 106.92,33.69 108.59,33.48 110.39,33.88 110.35,34.68 110.5,35.01 109.34,35.66 107.48,35.42 105.78,36.47 104.2,35.59'
const manch='119.25,40.38 120.15,41.9 120,44.24 122.4,46.64 126.18,48.61 131.41,46.05 131.1,43.68 129.13,42.62 127.66,41.9 126.41,42.07 125.7,40.91 124.21,39.8 122.16,39.3 121.56,39.42 120.79,40.62'
const base='107.58,35.75 108.48,35.03 109.71,35.25 110.33,36.03 110.53,37.64 109.73,38.27 108.56,37.72 107.22,37.48 106.91,36.22'
const mountains='112.45,37.86 113.42,38.34 114.44,37.61 114.07,36.5 113.66,35.55 112.57,35.91 112.96,36.86'
const sharedPowers=(after:boolean):Power[]=>[
 group('zhang','zhang','fengtian beijing','张作霖|Zhang Zuolin|張作霖','奉系 · 东北与京津的军权|Fengtian armies · Northeast and Beijing|奉天派・東北と北京、天津',
 '张作霖以东三省为根基，把军队调进关内。北京有中央机关，北方各军却各有首领。奉系也并非独占京津。|Zhang’s base was in the Northeast. His armies crossed the Great Wall. Beijing housed central offices, but northern commanders kept separate forces. Control around Beijing and Tianjin was shared.|東北三省を地盤とし、軍を関内へ進めた。北京に中央の官庁があっても軍ごとに指揮官がいた。京津の支配も奉天派だけのものではなかった。',
 '收到北京的布告，还得打听本地驻军听谁调遣。|When an order comes from Beijing, whose orders will the garrison obey?|北京から布告が来ても、駐屯軍が誰の指揮を受けるか確かめる必要がある。',['marchNorth','jan27'],{fields:[northeast],labelAt:[122.15,42.48]}),
 group('shandong','lu','jinan','张宗昌|Zhang Zongchang|張宗昌','山东 · 与奉系结盟|Shandong · allied with Zhang Zuolin|山東・奉天派と提携',
 '张宗昌以山东为据点，与张作霖联合。南北军队可以临时合兵，彼此也在防备。|Based in Shandong, Zhang Zongchang worked with Zhang Zuolin. Commanders could send help and still distrust their allies.|山東を地盤とする張宗昌は張作霖と連携。援軍を出すことと、互いに警戒することは両立した。',
 '看向河南。同一批援军到了，受援的一方会担心什么？|Look towards Henan. Why might a commander fear his own reinforcements?|河南を見る。助けに来る軍を、なぜ受け手が警戒するのか。',['jan27'],{fields:[shandong],labelAt:[119,36.2]}),
 group('yan','yan','taiyuan','阎锡山|Yan Xishan|閻錫山','山西 · 晋军|Shanxi · a provincial army|山西・晋軍',
 '阎锡山长期掌握山西军政。省城太原有自己的军事指挥系统。|Yan Xishan held military and civil power in Shanxi. Taiyuan had its own chain of command.|山西では閻錫山が長く軍政を握った。省都の太原には独自の指揮系統があった。',
 '在北京和广州之外，还有这样以一省为根基的力量。|Beijing and Guangzhou were only two centres of power. A province could have its own.|北京や広州のほかに、一省を地盤とする軍事勢力もあった。',['jin'],{fields:[jin],labelAt:[112.52,36.67]}),
 group('sichuan','shu','chengdu chongqing','川军各部|Sichuan armies|四川の諸軍','四川 · 一省多防区|Sichuan · separate garrisons|四川・一省に幾つもの防区',
 '川军各部控制不同防区，驻军也参与征收。这里的斜纹把互相分立的防区合在一起示意。|Different forces held separate districts and collected revenue. The hatching groups these rival districts together.|各軍が別々の防区を持ち、徴税にも関わった。斜線は複数の防区をまとめて示す。',
 '军费可以靠预征往后年份的田赋筹措。换了驻军，交过的税还算数吗？|Armies drew on future land taxes. Will the next garrison honour your receipt?|軍費のために先の年の地税を取る。次の駐屯軍はその領収書を認めるのか。',['shu'],{fields:[shu],stripe:true,labelAt:[104.86,29.74]}),
 group('feng','feng',after?'xian wuyuan':'xian',after?'冯玉祥部|Feng’s forces|馮玉祥軍':'西安被围|Xi’an besieged|西安包囲','陕西 · 西安守军与国民军|Shaanxi · Xi’an and the Guominjun|陝西・西安守備軍と国民軍',
 after?'冯玉祥在五原誓师后，国民联军南下，1926 年 11 月西安解围。|After Feng Yuxiang rallied forces at Wuyuan, relief came from the north. The siege of Xi’an ended in November 1926.|馮玉祥が五原で挙兵。国民聯軍が南下し、1926年11月に西安の包囲が解けた。':
 '刘镇华的镇嵩军围攻西安，杨虎城、李虎臣等守城。城内外不属一个指挥系统。|Liu Zhenhua’s army surrounded Xi’an. Yang Hucheng, Li Huchen and others defended the city under a separate command.|劉鎮華の鎮嵩軍が西安を包囲。楊虎城、李虎臣らが城を守った。城内外で軍の指揮系統が違う。',
 '一条进城的粮道，比远处的政令更能决定城里人今天怎么吃。|A supply road can matter more to the evening meal than a decree from afar.|遠くからの命令より、城に食糧が届く道が夕食を左右する。',['feng'],{fields:[west],stripe:true,labelAt:[107.36,34.81]})
]
const nra=(after:boolean)=>group('nra','republic',after?'guangzhou wuhan nanchang fuzhou':'guangzhou','国民政府|Nationalists|国民政府',after?'广州至武汉 · 国民革命军|Guangzhou to Wuhan · National Revolutionary Army|広州から武漢へ・国民革命軍':'广州国民政府 · 北伐将启|Guangzhou government · before the expedition|広州国民政府・北伐前夜',
 after?'国民革命军已取长沙、武昌、南昌，进入福建。政府重心向武汉转移。国共仍在合作，内部争论正加剧。|The army had taken Changsha, Wuchang and Nanchang and entered Fujian. Political power was shifting to Wuhan. The Nationalists and Communists still cooperated amid growing tensions.|国民革命軍は長沙、武昌、南昌を押さえ福建に進んだ。政治の中心は武漢へ。国共は協力していたが、対立も深まった。':
 '国民党在广州建立国民政府。共产党人以个人身份加入国民党，双方合作。蒋介石任国民革命军总司令，准备北上。|The Kuomintang set up a government at Guangzhou. Communists joined the party as individuals in a united front. Chiang Kai-shek commanded the army preparing to move north.|国民党が広州に政府を置き、共産党員は個人の資格で国民党に加わった。蒋介石を総司令とする軍は北上の準備を進めた。',
 '农会会员给北伐军带路、挑担。换到议租时，军官也一定支持他们吗？|Association members guided the army and carried supplies. Would officers also back them against a rent increase?|農民協会員が道案内や荷運びをした。小作料をめぐる交渉でも将校たちは味方になるだろうか。',['marchNorth','northRoute'],{fields:after?[south,mid,southeast]:[south],labelAt:after?[112.55,29.66]:[113.81,24.04],related:['v1-02',3]})
const generals=(after:boolean):Power[]=>[
 nra(after),
 group('tang','tang',after?'changsha hengyang':'hengyang','唐生智|Tang Shengzhi|唐生智','湘军 · 国民革命军第八军|Hunan troops · Eighth Army|湘軍・国民革命軍第八軍',
 after?'唐生智部与援湘部队向北推进，1926 年 7 月北伐军进入长沙，10 月攻下武昌。|Tang and allied units moved north. The expedition entered Changsha in July and took Wuchang in October 1926.|唐の部隊と援軍は北進。北伐軍は1926年7月に長沙、10月に武昌を攻略した。':
 '叶开鑫在吴佩孚支持下进攻。唐生智退守衡阳，向广州求援。6 月唐部编为国民革命军第八军。|Ye Kaixin attacked with Wu Peifu’s support. Tang held Hengyang and appealed to Guangzhou. His troops became the Eighth Army in June.|呉佩孚に支援された葉開鑫の攻勢を受け、唐生智は衡陽に退いて広州に援軍を求めた。6月に第八軍となる。',
 '湘潭放牛的孩子把战事编进了游戏。毛记下，扮唐生智的追，扮叶开鑫的跑。|In a game Mao recorded near Xiangtan, the child playing Tang chased the one playing Ye.|湘潭で牛を追う子たちは、唐の役が葉の役を追いかける遊びをしたと毛は書く。',['frontHunan','tang','northRoute'],{labelAt:after?[111.34,27.58]:[111.85,26.58],fields:after?undefined:['110.9,26.24 112.12,25.55 113.26,25.91 113.44,27.18 112.39,27.42 111.14,27.06'],related:['v1-02',62]}),
 group('wu','wu',after?'zhengzhou':'wuchang changsha zhengzhou',after?'吴佩孚|Wu Peifu|呉佩孚':'吴佩孚 · 叶开鑫|Wu & Ye|呉佩孚・葉開鑫',after?'直系 · 退守河南|Zhili forces · pushed into Henan|直隷派・河南に後退':'直系 · 两湖与河南|Zhili forces · middle Yangtze|直隷派・両湖と河南',
 after?'吴佩孚在两湖失利，退入河南。奉系及山东军队以增援为名入豫，吴担心失去地盘。|Defeated in Hunan and Hubei, Wu retreated to Henan. Reinforcements from rival northern armies threatened his hold there.|湖南と湖北で敗れた呉は河南へ退いた。援軍として入る奉天派や山東軍は支配を脅かす存在でもあった。':
 '吴佩孚的主力控制长江中游要地，在河南也有势力。叶开鑫借吴支持占长沙。湖南境内已有两套敌对军令。|Wu held key points on the middle Yangtze and had a base in Henan. Ye held Changsha with Wu’s support. Hunan was split between commands.|呉は長江中流の要地と河南に勢力を持ち、葉は呉の支援で長沙を押さえた。湖南には敵対する二つの軍令が届いていた。',
 '谁要是今天在农会名册上签了名，会不会担心这支军队再回来？|If you sign the association register, do you worry these troops might return?|農民協会の名簿に署名した後、この軍が戻るとしたら。',['frontHunan','jan27'],{fields:after?[henan]:[mid,henan],labelAt:after?[113.78,33.64]:[112.96,30.12],related:['v1-02',19]}),
 group('sun','sun',after?'shanghai nanjing hangzhou':'shanghai nanjing hangzhou nanchang fuzhou','孙传芳|Sun Chuanfang|孫伝芳','东南 · 五省联军|Southeast · five-province coalition|東南・五省聯軍',
 after?'丢掉江西、福建的要地后，孙传芳仍控制沪宁一带。浙江战局也在变化。|Sun lost major positions in Jiangxi and Fujian but still held the Shanghai–Nanjing region. Zhejiang was in flux.|江西・福建の要地を失ったが、上海と南京の一帯はなお孫の勢力下。浙江でも戦況は変わりつつあった。':
 '孙传芳掌握江苏、浙江、安徽、江西、福建的军政要地。他也出身直系，却有自己的军队和地盘。|Sun held key centres in Jiangsu, Zhejiang, Anhui, Jiangxi and Fujian. He shared Wu’s Zhili origins but commanded his own forces.|江蘇・浙江・安徽・江西・福建の要地を押さえた。呉と同じ直隷派出身でも、軍も地盤も別だった。',
 '在上海，城外驻军与租界内的巡捕还分属不同权力。|Around Shanghai, army garrisons and settlement police answered to different authorities.|上海の駐屯軍と租界の警察は、別の権力の下にあった。',['sun','marchNorth'],{fields:after?[coast]:[coast,southeast],labelAt:[118.23,31.24],related:['v1-02',116]}),
 group('gui','gui','nanning guilin','桂军|Guangxi army|桂軍','广西 · 李宗仁的第七军|Guangxi · Li Zongren’s Seventh Army|広西・李宗仁の第七軍',
 '以广西为地盘的桂军编为国民革命军第七军。部分兵力在正式誓师前就已入湘援唐。|Based in Guangxi, Li’s forces formed the Seventh Army. Some entered Hunan to support Tang before the formal launch.|広西を地盤とする桂軍は第七軍となった。一部は北伐の正式な出発より早く湖南に入って唐を助けた。',
 '同一个军名之下，部队仍有地方来源和原来的将领。|A shared army name did not erase local ties to commanders.|同じ軍に編入されても、土地や指揮官とのつながりは残る。',['northRoute'],{fields:[guangxi],stripe:true,labelAt:[108.32,23.86]}),
 ...sharedPowers(after)]
function era(id:string,when:string,tab:string,title:string,summary:string,area:Frame,groups:Power[],lines:RouteMark[]=[],start?:string):Era{
 return {id,when,tab:L(tab),title:L(title),summary:L(summary),area,groups,lines,start}
}
const ideas=era('print','1905–20','跨海书页|Print|海を渡る本','同样从东京出发，传来哪些不同的主张？|Which ideas travelled from Tokyo?|東京から何が渡ったか',
 '虚线连接书、人和社团，表示交流关系。刊期与事件各有日期。|The links follow people, associations and editions at different dates.|破線は人・団体・版の間のつながり。出来事は別々の時期に起きた。',[108.6,21.7,142.1,39.5],[
 group('league','olive','tokyo','同盟会|Tongmenghui|同盟会','东京 · 1905 年结社|Tokyo · an alliance in 1905|東京・1905年の結社',
 '孙中山、黄兴等在东京组织中国同盟会，以推翻清朝、建立共和国为目标。宫崎滔天等日本民间人士支持中国革命者。|Sun Yat-sen, Huang Xing and others formed the Tongmenghui in Tokyo to overthrow the Qing and found a republic. Private Japanese supporters included Miyazaki Tōten.|孫文や黄興らは清朝を倒し共和制を樹立するため東京で中国同盟会を結成した。宮崎滔天ら日本の民間人が革命家を支援した。',
 '同一年，日本政府加强对清国留学生的管理。结社的空间和政府的态度要分开看。|The Japanese government also tightened controls on Chinese students that year. Distinguish a meeting place from government policy.|同年、日本政府は清国留学生への管理を強めた。結社の場と政府の方針は分けて考えたい。',['tokyo','student','minbao'],{story:'crossing/1'}),
 group('translation','lilac','shanghai','上海译本|Shanghai edition|上海の訳本','上海 · 1920 年《共产党宣言》|Shanghai · the Manifesto in 1920|上海・1920年の『共産党宣言』',
 '陈望道的中文全译本在上海出版。把英译、日译和中译并排放，才能追查某个词的来路。|Chen Wangdao’s complete Chinese translation appeared in Shanghai. English, Japanese and Chinese editions help trace the path of a word.|陳望道の中国語全訳が上海で刊行された。英訳・日本語訳・中国語訳を並べ、言葉の経路をたどる。',
 '同盟会的共和主张和社会主义译著是两条线。这个词从哪条线来？|Republican organising and socialist translation were separate currents. Which shaped a given term?|共和制をめざす結社と社会主義の翻訳は別の流れ。語ごとに出所を確かめる。',['manifestoJapan','manifestoChina','manifestoStudy'],{story:'crossing/2'}),
 group('clubs','ink','changsha','长沙书社|Changsha|長沙の書社','长沙 · 1920 年文化书社|Changsha · a book society in 1920|長沙・1920年の文化書社',
 '毛泽东等在长沙发起文化书社。书要有人选、有人筹钱、有人把它送到读者面前。|Mao and others founded a book society in Changsha. Someone had to choose titles, raise money and get books into readers’ hands.|毛沢東らが長沙で文化書社を設立した。選書、資金集め、読者に本を届ける人が要る。',
 '想一想，能读到这些书的青年和后来在乡间办夜学的人，差在哪一步？|What separates a young reader here from someone hoping to start a village night school?|ここの若い読者と、のちに農村で夜学を始める人では、どこに違いがあるか。',['cultural'],{related:['v1-02',90]})
],[route('translation','exchange','tokyo 136,33.1 128.5,31.67 shanghai','译本关系|Editions|翻訳の関係')])
const strike=era('mill','1925.05–06','上海罢工|Shanghai|上海のスト','工厂在上海，谁能管厂门外的街道？|Whose law applies outside a mill in Shanghai?|上海の工場の外で誰が警察を動かすのか',
 '同一座上海有不同辖区。图上连接交涉各方，上海城内另看厂门与租界两处现场。|Shanghai had several jurisdictions. Follow the dispute from the mill to the settlement and diplomatic talks.|上海には複数の管轄があった。工場、租界、外交交渉をたどる。',[108,20.5,142,41.95],[
 group('factory','plain','shanghai','沪西纱厂|Cotton mill|紡績工場','沪西 · 厂门和租界|Western Shanghai · mill and settlement|上海西部・工場と租界',
 '5 月 15 日，日商内外棉七厂工人顾正红遭日方人员枪击身亡。30 日，学生和工人抗议，公共租界巡捕开枪，造成死伤。两次开枪者不同。|On 15 May Gu Zhenghong, a worker at a Japanese-owned mill, was shot by Japanese personnel and died. On 30 May settlement police fired on demonstrators. Different actors fired the shots.|5月15日、日系紡績工場で労働者の顧正紅が日本側の者に撃たれ死亡した。30日、共同租界の警察が抗議する群衆に発砲。発砲の主体が異なる。',
 '若只写一封加薪申请，谁来回答巡捕开枪和司法管辖的问题？|Where in a pay demand could workers settle who controlled the police and courts?|賃上げの要求だけで警察と裁判権をめぐる問題は決着するだろうか。',['factory','may30','shanghai25'],{related:['v1-01',18]}),
 group('diplomacy','ink','beijing','北京政府|Beijing|北京政府','北京 · 向驻华外交官交涉|Beijing · diplomatic demands|北京・外交交渉',
 '中国政府在 6 月的交涉中提出收回会审公廨、让华人参加租界工部局等要求。|In June the Chinese government demanded the return of the Mixed Court and Chinese participation in the settlement’s Municipal Council.|中国政府は6月、会審公廨の返還や租界工部局への中国人の参加などを要求した。',
 '诉求本身就揭示了谁原先缺少决定权。交涉条件与已经实现的结果要分开。|The demands reveal who lacked a say. They record requests, not outcomes.|要求から、それまで誰に決定権が乏しかったかが見える。要求と実現は別のことだ。',['demands'],{related:['v2-23',31]}),
 group('workers','olive','guangzhou hk','省港罢工|Canton & HK|省港スト','广州与香港 · 罢工扩大|Guangzhou and Hong Kong · a wider strike|広州と香港・広がるスト',
 '五卅之后，上海和香港工人先后罢工，香港罢工工人大批回到广州。|Strikes spread in Shanghai and Hong Kong after 30 May. Many Hong Kong strikers went to Guangzhou.|五・三〇の後、上海と香港でストが起き、香港の労働者が大勢広州に戻った。',
 '停工使雇主受损，也使工人家里少了工资。谁能撑得更久？|A strike costs the employer business and the family wages. Who has the means to hold out?|操業停止で企業は損をし、家族は賃金を失う。どちらが持ちこたえられるか。',['timeline'],{related:['v1-01',25]})
],[route('diplomacy','exchange','shanghai beijing'),route('workers','exchange','shanghai 119.9,26.61 hk guangzhou')])
const summer=era('jun26','1926.06','北伐前|Before the march|北伐前','一省之内，谁的命令算数？|Who commands Hunan?|湖南で誰の命令が通るか',
 '北伐正式出师前。叶开鑫占长沙，唐生智退守衡阳。点两支军队，再把时间拨到次年一月。|Before the formal expedition. Ye holds Changsha, Tang holds Hengyang. Select both, then move to January.|北伐の正式な出発前。葉は長沙、唐は衡陽にいる。両軍を選び、翌年1月と比べよう。',wide,generals(false),[
 route('gui','move','guilin hengyang'),route('nra','move','guangzhou 113.2,24.75 hengyang'),route('wu','move','wuchang changsha')],'wu')
const january=era('jan27','1927.01','北伐推进|After the advance|北伐の進展','城里的军队换了，乡下谁敢签名？|After the army passes, who dares to sign?|軍が入れ替わり、農村で誰が署名できるか',
 '箭头回顾此前半年的主要推进。北伐尚未结束。农民在军情未明时就要决定是否入会。|Arrows recall the previous six months. The expedition continues. A household has to decide whether to join.|矢印は直前の半年の進軍。北伐はまだ続き、農家は加入を決めねばならない。',wide,generals(true),[
 route('tang','move','hengyang changsha 113.14,29.4 wuhan'),route('nra','move','changsha 114.4,27.82 nanchang'),route('feng','move','wuyuan 106.36,37.1 xian')],'tang')
const local=era('village','1927.01–02','五县调查|Five counties|五県調査','县城里的布告，到了村子谁执行？|Who can enforce an order in a village?|県の布告を村で誰が実行するのか',
 '五个县加一处镇。各点取自毛的记述，连线只示水系。可对照省城、县署、农会和祠堂。|Five counties and a town in Mao’s account. Lines show waterways only. Compare provincial, county, association and clan authority.|毛の記述にある五県と一つの町。線は水系の概略。省都・県庁・農民協会・祠堂を比べる。',[112.18,27.02,113.84,28.46],[
 group('bank','ink','xiangtan','农会与军情|War news|軍と農民協会','湘潭 · 放牛娃记住了谁？|Xiangtan · names in a game|湘潭・牛飼いの子が覚えた名',
 '毛写道，孩子扮成唐生智和叶开鑫追逐。大人的消息也有真假，报告里还有吴佩孚重占岳州的传闻。|In Mao’s account children played Tang and Ye. Adults also heard rumours, including an unconfirmed story that Wu had retaken Yuezhou.|牛飼いの子は唐と葉を演じたという。大人の耳には呉が岳州を奪回したとの噂も届いた。',
 '传闻若成真，名册交到谁手里？回看 1926 年 6 月的湖南。|If the rumour came true, who might get the register? Look back to June 1926.|噂が本当なら名簿は誰の手に渡るか。1926年6月の湖南に戻ろう。',['visit','frontHunan'],{related:['v1-02',62]}),
 group('court','slate','xiangxiang','县公署|Court|県公署','湘乡 · 谁来断案？|Xiangxiang · who hears a case?|湘郷・誰が訴えを聞くか',
 '毛转述一位承审员的话，县署日收诉状由约 60 件降至 4、5 件。他解释为许多事转交农会处理。|Mao quotes a court official. Daily filings fell from about 60 to four or five. Mao attributes this in part to associations handling disputes.|毛が伝える審理担当者の話では、県への訴状は一日約60件から4、5件に減った。争いの処理が農民協会に移ったと毛はみた。',
 '这是一个人的说法。收件少了，能说明纠纷少了、裁断更公平了吗？|This is one official’s account. Do fewer filings prove fewer disputes or fairer decisions?|一人の証言だ。受付件数から争いの減少や公正さまで分かるか。',['visit'],{related:['v1-02',53]}),
 group('clan','lilac','baiguo','祠堂|Clan hall|祠堂','衡山白果 · 谁能入席？|Baiguo in Hengshan · who may sit down?|衡山県白果・誰が席につけるか',
 '按报告，当地旧例不让妇女和穷人进祠吃酒。一群女子一起入席。|Mao says custom excluded women and poor people from the feast. A group of women went in together.|報告によれば女性や貧しい人は宴席に加われなかった。女性たちが連れ立って入った。',
 '跨过门槛和管得着公款，还隔着几步？|How far is it from taking a seat to controlling the funds?|席につくことから公金を決めることまで、あと何歩あるか。',['visit'],{related:['v1-02',56]}),
 group('fund','olive','hengshan','租押与借贷|Credit|敷金と融資','衡山县 · 押金与借贷|Hengshan · deposits and credit|衡山県・敷金と融資',
 '报告提到衡山等地正在减押。另据湖南地方资料，柴山洲的农民银行与农会同在夏拜公祠。此点标县，不标银行门址。|Mao notes reductions in tenancy deposits. Provincial records place the Chaishanzhou farmers’ bank and association in the same hall. The dot marks the county, not the bank.|報告に敷金の減額が見える。柴山洲の銀行と農民協会は同じ夏拝公祠にあった。点は県の位置を示す。',
 '旧债催得缓了，谁肯借出下一季的种子钱？|If collection eases, who will finance next season’s seed?|取り立てが緩んだとき、次の種代を誰が貸してくれるか。',['farmersBank'],{related:['v1-02',39]}),
 group('custom','plain','liling','禁令|Bans|禁令','醴陵 · 谁来改变风俗？|Liling · who can change a custom?|醴陵・慣習を誰が変えるか',
 '毛列举了醴陵若干节俗禁令，连过节送礼、仪式开支也在其中。|Mao lists bans affecting festival gifts and ritual spending in Liling.|毛は醴陵で贈答や祭礼の費用にまで及んだ禁令を列挙した。',
 '节约了谁的钱？以此谋生的人怎么办？|Whose money was saved? Who used to earn it?|誰の出費が減り、誰の稼ぎが減るか。',['visit'],{related:['v1-02',82]}),
 group('city','slate','changsha','省城舆论|City opinion|省都の世論','长沙 · 谁在说“糟”？|Changsha · who called it terrible?|長沙・誰が「ひどい」と言うのか',
 '毛说他在长沙听到许多坏评。随后召集的调查会，主要听有经验的农民和农运工作者说。|Mao heard criticism in Changsha. His own meetings drew chiefly on experienced peasants and organisers.|長沙では批判を耳にした。毛の調査会は主に経験のある農民と運動の担い手から話を聞いた。',
 '这两张桌子上，各自缺了谁？|Whose voice is missing from each table?|それぞれの席で、誰の声が欠けているか。',['visit'],{related:['v1-02',1]})
],[route('bank','river','112.75,26.9 112.86,27.21 112.93,27.31 112.88,27.45 113.06,27.55 113.13,27.8 112.97,27.85 112.94,27.9 113.01,28.04 112.96,28.2 112.88,28.34 112.8,28.53','湘江|Xiang|湘江'),
 route('court','river','112.18,27.75 xiangxiang 112.76,27.77 112.9,27.8 112.97,27.85'),route('custom','river','113.86,27.56 liling 113.37,27.7 113.15,27.67 113.09,27.69')])
const breakUp=era('may27','1927.05–06','宁汉分裂|Split|寧漢分裂','省农协被袭，保护它的是谁？|Who can protect a provincial association?|省の農民協会を守れるのは誰か',
 '上海四一二之后，南京和武汉两方并立。长沙城里的一次军事行动，改变了许多人的处境。|Two rival governments after the 12 April purge in Shanghai. An attack in Changsha changes the stakes.|上海の四・一二事件の後、南京と武漢に二つの政府。長沙の軍事行動で人々の立場が変わる。',[107,24.3,124,35.1],[
 group('raid','tang','changsha','长沙驻军|Changsha|長沙駐屯軍','5 月 21 日 · 长沙|21 May · Changsha|5月21日・長沙',
 '国民革命军第三十五军的许克祥等率兵袭击省农民协会和省总工会等处，有人被杀。这是马日事变。|Xu Kexiang and soldiers of the National Revolutionary Army’s 35th Army attacked the provincial peasants’ and labour organisations. People were killed.|国民革命軍第三十五軍の許克祥らが省農民協会や省総工会などを襲撃し死者が出た。馬日事変と呼ばれる。',
 '省城遭袭不等于全省一夜易手。三月写报告时，作者还不知道这件事。|This did not transfer every village overnight. The attack was still ahead when Mao wrote in March.|一夜で全村の支配が変わったわけではない。3月の執筆時にはまだ先の出来事だった。',['may21'],{related:['v1-02',19]}),
 group('wuhan','wuhan','wuhan','武汉政府|Wuhan|武漢政府','武汉 · 国民政府|Wuhan · National Government|武漢・国民政府',
 '武汉方面在这一时期仍容纳共产党人，国民党内部对工农运动意见分裂。|The Wuhan government still included Communists. The Kuomintang was divided over labour and rural movements.|この時期、武漢政府はなお共産党員を含んでいた。労農運動をめぐって国民党内が割れた。',
 '省城、乡下和名义上的上级，究竟哪一级有力量执行自己的决定？|Who could carry out orders in practice, the village, the provincial capital or their nominal superiors?|村、省都、名目上の上級機関。決定を実施できるのはどこか。',['split'],{fields:[mid],stripe:true,labelAt:[111.8,30.8]}),
 group('nanking','nanjing','nanjing shanghai','南京政府|Nanjing|南京政府','南京 · 4 月另立政府|Nanjing · rival government in April|南京・4月に別政府',
 '蒋介石在上海清共，4 月 18 日南京国民政府成立。此前北伐中的同盟已分裂。|Chiang Kai-shek purged Communists in Shanghai. A new National Government was established at Nanjing on 18 April. The expedition’s alliance had split.|蒋介石が上海で共産党を弾圧。4月18日に南京国民政府が発足し、北伐の同盟は割れた。',
 '同样叫国民革命军，为什么其中的部队开始向工农组织动手？|Why did units of the same National Revolutionary Army turn against organised workers and peasants?|同じ国民革命軍の一部が労農組織に矛先を向けたのはなぜか。',['split'],{fields:['117.08,30.85 118.37,32.76 120.45,33.06 122.4,32.01 122.69,28.9 119.5,28.47 118.73,30.11'],stripe:true,labelAt:[119.68,30.44]}),
 group('close','olive','hengshan','柴山洲银行|Farmers’ bank|農民銀行','衡山 · 六月停业|Hengshan · closure in June|衡山・6月に閉鎖',
 '柴山洲特别区第一农民银行与当地农会同在一座祠堂。1927 年 6 月，银行被迫关闭。|The Chaishanzhou farmers’ bank shared a clan hall with the local association. The bank was forced to close in June 1927.|柴山洲の農民銀行と農民協会は一つの祠堂に入っていた。1927年6月、銀行は閉鎖に追い込まれた。',
 '一张借据后面得有一个能开门、能兑现的机构。哪里还能借到下季的本钱？|A promise on paper needs an institution that can open its doors. Where could you borrow next season’s capital?|証書を有効にするには、窓口を開ける組織が要る。来期の資金をどこで借りるか。',['farmersBank','bankClosed'],{related:['v1-02',92]})])
const baseAreas=era('oct28','1928.10','井冈山|Jinggangshan|井岡山','谁能使一小块地方的决定持续下去？|What can keep a small base alive?|小さな地域の決定を支えるものは何か',
 '以 1928 年 10 月文章为观察点。色斑只指核心地区，山区边界和县城归属常有变化。|View from the October essay. The base is a core area. County seats and front lines changed hands.|10月の文章から見る。色は中心部のみ。山地の境界や県城の支配は変動した。',[105.2,21.7,122.6,34.5],[
 group('red','redArmy','jinggang','边界根据地|Border base|辺界根拠地','湘赣边界 · 井冈山|Jinggangshan · Hunan–Jiangxi border|湘贛辺界・井岡山',
 '在湘赣交界，红军和地方组织维持一块与国民政府对立的政权。毛强调当地群众基础、武装和外部势力间的分裂。|The Red Army and local organisations held a base opposed to the National Government. Mao stresses local support, armed forces and divisions among opponents.|紅軍と地方組織が国民政府に対抗する政権を維持。毛は地元の支持、武装、対立勢力間の分裂に注目した。',
 '有了田，盐、布和药能从哪条路进来？|With land secured, how do salt, cloth and medicine get in?|田を得ても、塩・布・薬はどこから入るか。',['firstLaw','timeline'],{fields:['113.72,26.99 114.25,27.18 114.61,26.67 114.34,26.07 113.82,26.26'],related:['v1-03',13]}),
 group('provinces','gui','changsha nanchang','湘赣两省|Two provinces|湘贛両省','两省之间 · 地方军队|Between provincial armies|二省の軍隊の間',
 '长沙与南昌是两省省会。边界根据地要面对来自两省的军队，各军之间也有利益冲突。|Changsha and Nanchang were provincial capitals. The base faced armies from both provinces, with conflicting interests of their own.|長沙と南昌は両省の省都。根拠地は二つの省の軍に囲まれ、その軍同士にも利害の対立があった。',
 '分属两省，让共同下令和长期驻守更容易，还是更难？|Does a provincial boundary help or hinder cooperation between these forces?|省境は双方の指揮と駐留を容易にするか。',['timeline'],{fields:[mid,southeast],stripe:true,labelAt:[112.52,29.64],related:['v1-03',8]}),
 group('nanjing','nanjing','nanjing','南京政府|Nanjing|南京政府','南京 · 国民政府|Nanjing · National Government|南京・国民政府',
 '北伐进入北方后，原先的盟友依然有各自的军队。毛在文章里分列蒋、桂、冯、阎。|After the northern advance the allies still commanded separate forces. Mao distinguishes Chiang, the Guangxi leaders, Feng and Yan.|北伐の後も同盟者は別々の軍を保持した。毛は蒋・桂・馮・閻を分けている。',
 '地图的同色能代表统一指挥吗？|Can a single colour stand for a single command?|同じ色なら指揮も一つか。',['split'],{related:['v1-03',2]})
],[route('provinces','road','changsha jinggang nanchang')])
const invasion=era('nov31','1931.11','两地政权|1931|二つの動き','南方成立新政权，东北的车站又在谁手里？|A new government in the south. Who holds the stations in the northeast?|南の新政権と東北の駅',
 '九一八事变两个月后。日本关东军的扩张和国共内战同时存在。|Two months after the Mukden Incident, Japanese expansion and the Chinese civil war coexist.|満州事変の発端から二か月。関東軍の進出と国共内戦が同時に進む。',[107,23.5,129,45.8],[
 group('japan','japan','shenyang jilin','日本关东军|Kwantung Army|日本関東軍','沈阳 · 南满铁路沿线|Shenyang · South Manchuria Railway|瀋陽・南満洲鉄道沿線',
 '1931 年 9 月，日军以柳条湖铁路爆炸为借口进攻，迅速占据沈阳等地。|In September 1931 Japanese forces used an explosion on the railway as a pretext to attack and took Shenyang and other centres.|1931年9月、日本軍は柳条湖の鉄道爆破を口実に攻撃し、瀋陽などを占領した。',
 '在铁路边工作，轨道由谁守与家门外由谁巡逻连在了一起。|If your job is by the rail line, control of the track can decide who patrols your street.|鉄道のそばで働く人には、線路の警備と家の前の巡回がつながる。',['shenyang'],{story:'crossing/3'}),
 group('gov','nanjing','nanjing','南京政府|Nanjing|南京政府','南京 · 国民政府|Nanjing · National Government|南京・国民政府',
 '国民政府面对日本侵略，同时还在与共产党领导的红军作战。|The National Government faced Japanese aggression while fighting the Communist-led Red Army.|国民政府は日本の侵略と中国共産党の率いる紅軍との戦いに直面した。',
 '国内各派能否暂停内战，成为随后数年反复争论的问题。|Could the opposing forces suspend the civil war? That question would recur.|内戦を止められるか。その後も繰り返し議論された。',['shenyang','front']),
 group('soviet','soviet','ruijin','中央苏区|Soviet base|中央ソビエト区','瑞金 · 11 月的代表大会|Ruijin · a congress in November|瑞金・11月の大会',
 '赣南、闽西的根据地相连。瑞金召开代表大会，宣告成立中华苏维埃共和国临时中央政府。|Bases in southern Jiangxi and western Fujian linked up. A congress at Ruijin established the provisional central government of the Chinese Soviet Republic.|江西南部と福建西部の根拠地がつながり、瑞金の大会で中華ソビエト共和国臨時中央政府が成立した。',
 '在这里，分田、收税、组织生产的政权与南京并不相同。|Here the authority distributing land and collecting taxes was distinct from Nanjing.|この地域で土地を分け、税を取る政権は南京とは別だった。',['ruijin'],{fields:['114.79,26.41 116.07,27.09 117.11,26.56 117.27,25.37 116.27,24.95 115.17,25.39'],related:['v1-11',4]})
],[route('japan','rail','122.12,39.37 shenyang jilin')])
const shift=era('oct35','1934–35','长征|Long March|長征','人走了，原先的根据地怎么办？|When the main force leaves, who stays?|主力が去った後、誰が残るか',
 '只连中央红军出发、会议和抵达等节点，省略途中迂回与其他各路红军。|Selected waypoints of the central Red Army. Connectors omit detours and other armies.|中央紅軍の出発、会議、到達地点を結ぶ。迂回や他部隊は省略。',[99.5,22.7,121,39.2],[
 group('start','cpc','ruijin','赣南|Jiangxi|江西南部','赣南 · 1934 年 10 月|Southern Jiangxi · October 1934|江西南部・1934年10月',
 '第五次反“围剿”失利后，中共中央和中央红军主力离开中央苏区。|After failing to break the fifth encirclement campaign, the central Party leadership and main Red Army left the base.|第五次包囲戦で敗れ、党中央と中央紅軍の主力が根拠地を離れた。',
 '回想动员参军、照料家属和解决口粮，这些承诺依靠什么？|Who could now keep promises to recruits and their families?|兵の家族の暮らしを誰が今後支えるか。',['timeline','longMarch'],{related:['v1-11',4]}),
 group('meeting','soviet','zunyi','遵义会议|Zunyi|遵義会議','遵义 · 1935 年 1 月|Zunyi · January 1935|遵義・1935年1月',
 '中共中央政治局扩大会议检讨军事指挥，调整领导。|An enlarged Politburo meeting reviewed military command and changed the leadership.|党中央政治局拡大会議が軍事指揮を検討し、指導部を改めた。',
 '一项判断错了，谁来承担从家乡撤离的代价？|Who bears the cost of retreat after a mistaken judgment?|判断を誤り、故郷を離れる代償を払うのは誰か。',['timeline']),
 group('end','redArmy','wuqi','陕北|North Shaanxi|陝北','吴起镇 · 1935 年 10 月|Wuqi · October 1935|呉起鎮・1935年10月',
 '中央红军抵达陕北已有的根据地。其他各路红军的长征尚在继续。|The central Red Army reached an existing base in northern Shaanxi. Other forces were still on the march.|中央紅軍は陝北の既存の根拠地に着いた。他の部隊の長征は続いていた。',
 '到了新的地方，哪一种政治主张能把原来的敌手也争取过来？|In a new region, could a change of policy win over a former adversary?|移動先で、かつての敵を味方にできる方針はあるか。',['longMarch'],{related:['v1-12',80]})
],[route('meeting','move','ruijin 110.6,25.75 zunyi'),route('end','move','zunyi 102.45,26.6 102.58,31.5 103.6,34.7 wuqi')])
const foreign=group('manch','clients','shenyang jilin','日军与伪满|Manchukuo|日本軍と満洲国','东北 · 日本扶植的“满洲国”|Northeast · Japanese-backed Manchukuo|東北・日本の傀儡国家「満洲国」',
 '1932 年成立的伪满洲国受日本控制。斜纹只示东北的核心区域，不表示边界或地方抵抗已消失。|Japan controlled Manchukuo, established in 1932. Hatching indicates a core area. Local resistance continued.|1932年に成立した「満洲国」は日本の支配下にあった。斜線は中心地域で、各地の抵抗は続いた。',
 '铁路沿线的军事占领，怎样变成对普通人办事、上学和出行的管辖？|How could occupation of rail centres turn into authority over schools and travel?|駅の軍事占領が、学校や移動の管理にどうつながるか。',['shenyang','chronology'],{fields:[manch],stripe:true,story:'crossing/3'})
const yanan=(date:'jul'|'oct'|'war'|'art')=>group('base','cpc','yanan',date==='jul'?'中共驻地|CCP centre|中共中央': '陕甘宁边区|Border region|陝甘寧辺区','延安 · 中共中央驻地|Yan’an · Communist headquarters|延安・中国共産党中央所在地',
 date==='jul'?'中共中央在延安。西安事变和平解决后，国共正在谈合作。此时陕甘宁边区政府尚未正式成立。|The Communist headquarters were in Yan’an. After the Xi’an Incident the parties were negotiating cooperation. The border region government had yet to be formed.|党中央は延安に移った。西安事件の平和的解決後、国共は協力を交渉中。辺区政府はまだ発足していない。':
 '1937 年 9 月陕甘宁边区政府成立。国共同在抗日阵线中，边区仍有自己的施政与动员系统。|A border region government was formed in September 1937. Even in a united front against Japan, the region retained its own administration.|1937年9月、陝甘寧辺区政府が成立した。抗日統一戦線の内でも辺区には独自の行政と動員の仕組みがあった。',
 date==='art'?'一出戏要从城里走进村里。谁听得懂，谁有机会改变台词？|A play is going into the villages. Who will understand it? Who can change the lines?|芝居が村に入る。誰に分かり、誰に台詞を変える力があるか。':
 '从这里判断远处的情势，手里是一线的见闻、转来的消息，还是推测？|Judging distant events from here, what is firsthand and what has travelled through others?|ここから遠方を判断する。直接の見聞、伝聞、推測のどれか。',date==='jul'?['front','timeline']:['border','council'],{fields:[base],related:date==='art'?['v3-08',6]:date==='war'?['v2-09',62]:date==='oct'?['v2-05',1]:['v1-17',6]})
const railway=(owner:string)=>route(owner,'rail','tianjin 116.31,37.45 jinan 116.9,35.53 117.16,35.1 xuzhou bengbu pukou','津浦铁路|Tianjin–Pukou|津浦鉄道')
const eastWest=(owner:string)=>route(owner,'rail','xian zhengzhou kaifeng 115.66,34.42 xuzhou 118.7,34.48 119.22,34.6','陇海铁路|Longhai|隴海鉄道')
const taihang=group('rural','eighth','taihang','八路军|Eighth Route|八路軍','太行山区 · 敌后抗日力量|Taihang · resistance behind the lines|太行山・占領地域の背後の抵抗',
 '日军掌握若干城市和交通干线，中共领导的八路军在山区和乡村开辟根据地，建立交通联络。|Japanese forces held cities and main routes. The Communist-led Eighth Route Army built rural bases and courier networks in the hills.|日本軍が都市や幹線を押さえる一方、共産党指導の八路軍は山地や農村に根拠地と交通網を築いた。',
 '铁路旁一座车站和旁边村子，未必听同一套号令。谁能把消息送过封锁线？|A station and a nearby village might answer to different authorities. Who could carry news across a blockade?|駅と隣村で指揮する側が違うことがある。誰が封鎖を越えて便りを運ぶのか。',['taihang'],{fields:[mountains],stripe:true,related:['v2-05',18]})
const july=era('jul37','1937.07','卢沟桥|Lugou Bridge|盧溝橋','一座桥的消息怎样到达延安？|How does news of a bridge reach Yan’an?|橋の知らせはどう延安に届くか',
 '7 月事变前后。此图保留当时各方的落脚点，不把以后的战线倒画进来。|Around 7 July. These are contemporary centres, before later advances.|7月の事件前後の拠点を表示。後の戦線は含めない。',[104,27.7,128,44.6],[
 yanan('jul'),group('bridge','japan','bridge tianjin','卢沟桥|Lugou Bridge|盧溝橋','北平西南 · 7 月 7 日|Southwest of Beiping · 7 July|北平南西・7月7日',
 '日军在卢沟桥一带与中国守军发生冲突。日本随后扩大侵华战争。|Japanese troops clashed with Chinese defenders near the bridge. Japan expanded its invasion.|盧溝橋付近で日本軍と中国守備軍が衝突。日本はその後、中国への侵略を拡大した。',
 '外交电报能保留下当日所知，也会留下误报和信息空白。|A cable preserves what was known that day, including its uncertainties.|電報は当日の情報とともに誤報や空白も残す。',['bridge','pingjin'],{story:'crossing/3'}),
 group('gov','nanjing','nanjing shanghai','国民政府|National Govt|国民政府','南京 · 国民政府|Nanjing · National Government|南京・国民政府','国民政府所在的南京是全国性军事和外交决策中心。|Nanjing was the centre of the National Government’s military and diplomatic decisions.|南京は国民政府の軍事・外交方針を決める中心だった。','在南京的谈判桌上，谁能代表尚在各地的军队？|Who at the table can speak for the different armies?|南京の席で誰が各地の軍を代表できるか。',['front']),foreign],
 [route('bridge','rail','bridge shijia zhengzhou wuhan','平汉铁路|Beiping–Hankou|平漢鉄道')])
const oct=era('oct37','1937.10.25','记者到访|Interview|記者の訪問','记者在延安，战事在何处？|Where is the fighting as the interview begins?|延安で取材中、戦闘はどこで続くか',
 '只看谈话当日。平津已陷，上海仍在交战。全国性的合作没有抹去军队的不同来历。|As of the interview, Beiping and Tianjin have fallen. Fighting continues in Shanghai.|取材の日。北平と天津は陥落し、上海では戦闘が続く。', [105.5,27,127.2,43.7],[
 group('north','japan','beiping tianjin','日军占领|Occupation|日本軍占領','北平和天津 · 被日军占领|Beiping and Tianjin under occupation|北平・天津を日本軍が占領',
 '7 月底两城相继失陷。日军沿交通线向华北内地进攻。|Both cities fell in late July. Japanese forces advanced along major routes into North China.|7月末に両市が相次いで陥落。日本軍は交通線沿いに華北内陸へ進んだ。',
 '城门与车站已易手，能否由此推知所有村庄都已被控制？|Can the loss of gates and stations tell us who controls every village?|城門と駅を失えば、すべての村が支配されたと言えるか。',['pingjin','taihang'],{fields:['115.5,40.25 116.89,40.51 118.6,39.44 117.26,38.07 115.91,38.49 115.2,39.19']}),
 group('shanghai','battle','shanghai','淞沪战场|Shanghai front|上海戦線','上海 · 交战中的城市|Shanghai · a city under fire|上海・戦闘のさなか',
 '中国军队与日军在上海激战。大量平民从战区涌入公共租界与法租界。|Chinese troops were fighting Japanese forces in Shanghai. Civilians fled to the International Settlement and French Concession.|中国軍と日本軍が激戦を続け、多くの市民が共同租界やフランス租界に逃れた。',
 '1925 年抗议的租界，此刻又是许多家庭逃难的去处。|The settlements contested in 1925 now offer many families a place to flee.|1925年に抗議の対象となった租界が、今は多くの家族の避難先にもなる。',['refugees','nankingGov'],{related:['v2-05',5]}),
 group('army','army','nanjing taiyuan','国民政府军|Chinese forces|国民政府軍','南京与山西 · 正面战场|Nanjing and Shanxi · fighting on the front|南京と山西・正面戦場',
 '国民政府组织正面作战。八路军由红军改编，进入山西，与其他中国军队配合作战。|The National Government directed front-line resistance. Red Army units reorganised as the Eighth Route Army went into Shanxi to fight alongside other Chinese troops.|国民政府は正面での抵抗を指揮。紅軍から改編された八路軍は山西に入り、他の中国軍と協力した。',
 '统一抗日的承诺，怎样落实到两支部队和一个县之间？|How does an agreement to resist together translate into cooperation on the ground?|共に抗戦する約束は、現地でどう実行されるか。',['front','taihang'],{related:['v2-05',18]}),
 yanan('oct'),foreign],[route('north','move','beiping 115.55,38.87 shijia'),route('army','road','yanan 110.5,35.46 112.1,36.4 taiyuan')],'base')
const holding=group('occupation','japan','beiping jinan nanjing shanghai','日军占领区|Occupied hubs|日本軍占領地','日军 · 北方与长江下游的据点|Japanese positions · north and lower Yangtze|日本軍・華北と長江下流の拠点',
 '日军占领济南、南京等要地，从南北两面沿津浦路进攻。北平和南京另有日方扶植的政权，上海租界的情况有别。|Japanese forces held Jinan and Nanjing and pushed along the railway from both ends. Japan sponsored separate administrations in Beiping and Nanjing. Shanghai’s foreign settlements had a different status.|日本軍は済南と南京などを占領し、津浦線沿いに南北から進攻。北平と南京には日本の傀儡政権もあった。上海の租界は事情が違う。',
 '占一座车站与维持整条线的运输，是同一回事吗？|Does holding a station mean supplies can get through along the entire line?|駅を押さえれば全線で輸送できるか。',['xuzhou','april','nankingGov'],{fields:['115.61,40.43 117.36,40.39 118.34,39.02 117.44,37.61 118.57,36.92 117.54,36.13 116.44,36.37 115.56,37.82 115.14,39.01','118.02,32.12 118.82,32.48 120.18,32.16 122.14,31.82 121.47,30.68 119.55,31.3 118.34,31.65'],labelAt:[117.1,38.1]})
const hinge=(late:boolean)=>era(late?'may38':'apr38',late?'1938.05.21':'1938.04.11',late?'徐州|Xuzhou|徐州':'台儿庄|Tai’erzhuang|台児荘',late?'徐州站易手，战争就会结束吗？|Does taking the junction end the war?|徐州駅を取れば戦争は終わるか':'为什么一座小镇牵动两条铁路？|Why does this small town matter?|この町がどの道に関わるか',
 '两路交会于徐州。黑虚线只画铁路走向，彩色箭头标进军方向，不保证全线通车。|Two railways meet at Xuzhou. Black tracks show alignments, coloured arrows advances. Lines may be unusable.|二路線が徐州で交差する。黒い破線は鉄路、色矢印は進軍。通行可能とは限らない。',[108,29.1,123.6,40.75],[
 group('junction',late?'occupied':'fifth','xuzhou',late?'徐州失守|Xuzhou falls|徐州陥落':'第五战区|5th War Area|第五戦区',late?'徐州 · 5 月 19 日|Xuzhou · 19 May|徐州・5月19日':'徐州 · 李宗仁指挥第五战区|Xuzhou · Li Zongren’s Fifth War Area|徐州・李宗仁の第五戦区',
 late?'中国军队主力撤离，日军占领徐州。南北的津浦线，在此与东西向的陇海线相交。|Chinese main forces withdrew and Japan occupied Xuzhou, where the north–south Tianjin–Pukou line meets the east–west Longhai line.|中国軍主力が撤退し、日本軍が徐州を占領。南北の津浦線と東西の隴海線の交点だ。':'第五战区军队保卫徐州。津浦路南北相接，陇海路西通郑州。|Chinese troops of the Fifth War Area defend the junction. The Tianjin–Pukou line runs north–south and the Longhai line runs west to Zhengzhou.|第五戦区の中国軍が徐州を守る。津浦線は南北に、隴海線は西の鄭州に通じる。',
 late?'电报记下日本政府也在压低速胜预期。丢掉车站与军队被全歼，相差什么证据？|A cable says even Tokyo discouraged hopes of quick victory. What would prove that the defending army had been destroyed?|電報では日本政府も早期勝利への期待を抑えている。軍の壊滅を示すには何が足りないか。':'如果南北两头的铁路都受威胁，一列西去的车会挤上多少人？|If both ends are threatened, how crowded might the westbound train become?|南北が危うければ西行き列車にどれほどの人が集まるか。',late?['may','xuzhou','railway']:['xuzhou','railway'],{related:late?['v2-09',3]:undefined}),
 group('town','battle','taierzhuang',late?'台儿庄 · 4月战报|Tai’erzhuang · Apr report|台児荘・4月の報告':'台儿庄|Tai’erzhuang|台児荘','徐州东北 · 四月战报|Northeast of Xuzhou · April reports|徐州の北東・4月の報告',
 '上海发出的 4 月 11 日电报转述外国观察员报告。中国军队在台儿庄一带反攻得手，驻沪日军当局仍予否认。|An 11 April cable from Shanghai cites foreign observers reporting a Chinese counterattack that drove Japanese forces back. Japanese authorities there denied Chinese victories.|上海発4月11日の電報は中国軍の反攻成功を伝える外国人観戦者の報告を記す。現地の日本軍当局は勝利を否定した。',
 '电报从上海发出，战事在台儿庄。你给哪一层消息加上“据报”？|Battle, report and transmission are separate. Where do you need to say “reportedly”?|戦場と報告と発信は別々だ。どこに「との報道」を付けるか。',['april'],{related:late?['v2-09',4]:undefined}),
 holding,
 group('rear','army','wuhan zhengzhou','中国守军|Chinese defence|中国守備軍','武汉与郑州 · 后方联系|Wuhan and Zhengzhou · routes inland|武漢と鄭州・後方との連絡',
 '两城仍在中国军队手中。郑州能把陇海路接上南下汉口的平汉路。|Both cities remain in Chinese hands. Zhengzhou connects the Longhai line with the southbound route to Hankou.|両市は中国側にある。鄭州で隴海線は漢口へ南下する平漢線に接続する。',
 '如果只用失去的城市量胜负，会漏掉哪些能继续抵抗的条件？|What capacity for resistance is invisible if you count only cities lost?|失った都市だけを数えると、抵抗を続ける何が見えなくなるか。',['xuzhou'],{labelAt:[111.77,31.41]}),
 taihang,yanan('war')],[railway('junction'),eastWest('junction'),route('rear','rail','beiping shijia zhengzhou 114.06,32.1 hankou','平汉铁路|Beiping–Hankou|平漢鉄道'),
 route('occupation','move','jinan 117.15,35.36 '+(late?'xuzhou':'taierzhuang')),
 route('occupation','move','pukou bengbu'+(late?' xuzhou':''))],late?'junction':'town')
const literature=era('may42','1942.05','战时文艺|Culture|戦時文芸','一张传单，送到哪一边？|Where can a leaflet go?|一枚のビラはどこへ届くか',
 '选取战时行政中心、占领据点和敌后根据地。交通线不代表道路畅通。|Selected wartime administrations, occupied hubs and resistance bases. Routes may be blocked.|戦時の行政中心、占領の拠点と抵抗の根拠地。経路が通じるとは限らない。',[103,26.5,126.8,43.6],[
 yanan('art'),taihang,
 group('wang','occupied','nanjing shanghai wuhan beiping','日军与汪政权|Occupation|占領地・汪政権','南京 · 汪精卫政权|Nanjing · Wang Jingwei’s regime|南京・汪兆銘政権',
 '日军控制南京等城市及许多交通要地。1940 年在南京成立的汪精卫政权依靠日本支持。各地占领机构并不完全相同。|Japan held Nanjing and many transport hubs. Wang Jingwei’s regime, established at Nanjing in 1940, relied on Japan. Occupation authorities varied by place.|日本軍は南京などの都市と交通の要地を占領。1940年に南京で成立した汪兆銘政権は日本に依存した。占領機構は地域で異なる。',
 '印刷、过关和演出，要经过谁的许可？|Whose permission might printing, travel and a performance require?|印刷、通行、上演には誰の許可が要るか。',['nankingGov','wuhan','taihang'],{fields:holding.fields,labelAt:[118.79,32.81]}),
 group('government','republic','chongqing chengdu','国民政府|National Govt|国民政府','重庆 · 战时国民政府|Chongqing · wartime government|重慶・戦時の国民政府',
 '南京失守前，国民政府宣布移驻重庆。这里聚集了来自沿海的学校、报刊和文化人。|Before Nanjing fell, the National Government announced its move to Chongqing. Schools, publishers and writers moved inland.|南京陥落前に国民政府は重慶への移転を発表。沿海から学校、新聞、文化人が内陸へ移った。',
 '同样一篇抗战文章，在城市报刊和村口戏台会遇到怎样不同的听众？|What changes between a city newspaper and a village stage?|抗戦を扱う同じ文章でも、都市の新聞と村の芝居で受け手はどう違うか。',['country','timeline'],{fields:[shu],related:['v3-08',6]}),foreign],[railway('wang'),route('wang','rail','beiping shijia zhengzhou wuhan')])
const talks=era('oct45','1945.10.12','重庆谈判|Negotiations|重慶交渉','日本投降了，沿路谁能放行？|Japan has surrendered. Who can clear the road?|日本降伏後、道を通す権限は誰にあるか',
 '会谈纪要见报时。受降地点、谈判双方和交错的地方力量分开标示。|At publication of the minutes. Surrender sites, negotiating parties and local forces are distinct.|会談記録が新聞に載った時点。降伏受理地点、交渉当事者、各地の勢力を区別。',[103,26,124,42.25],[
 group('talk','republic','chongqing','国民政府|National Govt|国民政府','重庆 · 国民政府与谈判地点|Chongqing · government and talks|重慶・国民政府と交渉の場',
 '国民党政府与中共代表在重庆谈判，10 月 10 日签署纪要，12 日公布。|National Government and Communist representatives negotiated here. The minutes were signed on 10 October and published on the 12th.|国民政府と共産党の代表がこの地で交渉。10月10日に署名し12日に公表した。',
 '你在码头等一封家书。签字能保证写信的人通过沿线每一处关卡吗？|You are waiting for a letter. Does a signature get the writer past every checkpoint?|家からの便りを待つ。署名で差出人が各地の検問を通れるか。',['minutes','pactDate'],{fields:[shu],related:['v4-06',0]}),
 group('ccp','cpc','yanan taihang','中共与根据地|CCP bases|共産党の根拠地','延安 · 中共的根据地与军队|Yan’an · Communist bases and forces|延安・共産党の根拠地と軍隊',
 '中共掌握军队，在若干根据地已有地方政权。毛泽东 11 日回到延安。|The Communists had their own forces and local administrations in a number of bases. Mao returned to Yan’an on 11 October.|共産党は軍を持ち、複数の根拠地で地方政権を運営していた。毛は11日に延安に戻った。',
 '县里的印信由谁承认？在纪要里查双方各自写下了什么。|Whose local seal will be recognised? Compare both positions in the minutes.|県の公印を誰が認めるか。会談記録で両方の主張を確かめよう。',['minutes','handover','pactDate'],{fields:[base,mountains],stripe:true,related:['v4-06',3]}),
 group('surrender','ink','beiping tianjin','受降地点|Surrender|降伏受理','天津与北平 · 两个日期|Tianjin and Beiping · two dates|天津と北平・二つの日付',
 '天津、北平分别在 10 月 6 日、10 日举行日军受降仪式。点标的是受降，不把一条铁路沿线画成一方已经接管。|Japanese surrender ceremonies took place on 6 October in Tianjin and 10 October in Beiping. The dots mark ceremonies, not control of every station.|天津で10月6日、北平で10日に日本軍の降伏受理式が行われた。点は式の場所で、全駅の接収を示さない。',
 '把“日本军队向谁投降”和“各县今后归谁管”分开问。|Who accepted a surrender? Who would govern each county? Ask separately.|降伏を受けたのは誰か。各県を治めるのは誰か。分けて問おう。',['surrender','tianjin'])],
 [route('ccp','move','chongqing yanan','返程|Return|帰路'),railway('surrender'),route('surrender','rail','beiping shijia zhengzhou wuhan')])
const end=era('aug49','1949.08','再问出路|1949|再び問う','二十多年以后，再问谁能改变规则|Two decades later, who can change the rules?|二十年余りの後、決まりを変えられるのは誰か',
 '选择几个城市看政权转移。北平仍沿用当时名称。未画出完整战线。|Selected cities that changed hands. Beiping retains its period name. Fronts are not exhaustive.|政権の移動を主要都市で追う。北平は当時の名。戦線を網羅していない。',[104,21,125,42.13],[
 group('people','cpc','beiping','北平 · 1月|Beiping · Jan|北平・1月','1 月 31 日 · 谁守住城门，谁守着灯？|31 January · At the gates and the power desk|1月31日・城門と電灯を守る人',
 '北平和平交接，人民解放军进城接管防务。城门钥匙换了人保管，前门西大街的电业职工照常值班。2 月 3 日才举行入城式。|The People’s Liberation Army took over the gates in a peaceful transfer. Electricity staff at Qianmen West Street worked their usual shifts. The entry parade followed on 3 February.|北平は平和裏に引き渡され、人民解放軍が城門の守備を引き継いだ。前門西大街の電力会社の職員は平常どおり勤務。入城式は2月3日だった。',
 '一座城市换了政权，哪些人要留在原来的岗位上，家里的电灯才会亮？|Who needs to stay at work when authority changes hands if the lights at home are to stay on?|政権が交代しても、家の電灯をつけるには誰が持ち場に残る必要があるか。',['beiping49','gates49'],{related:['v4-65',7]}),
 group('river','cpc','nanjing','南京 · 4月|Nanjing · Apr|南京・4月','4 月 23 日 · 城里的水从哪里来？|23 April · Who keeps the water running?|4月23日・水道を守るのは誰か',
 '人民解放军进入南京。五天后，市军事管制委员会成立。接管刚开始，铁路车站、发电所和北河口水厂就面临国民党飞机的轰炸。|The PLA entered Nanjing. Five days later a military control commission was formed. Nationalist air raids threatened the railway station, the power station and the Beihekou waterworks as the takeover began.|人民解放軍が南京に入り、五日後に市の軍事管制委員会が成立。接収が始まる中、駅、発電所、北河口浄水場は国民党軍機の爆撃にさらされた。',
 '守住一座政府大楼和把水送进千家万户，各自要靠谁？|Who can hold a government building? Who can get water to every household?|庁舎を守るには誰が、各戸に水を届けるには誰が要るか。',['water49','timeline'],{related:['v4-65',9]}),
 group('ports','cpc','wuhan','武汉 · 5月|Wuhan · May|武漢・5月','5 月 16–17 日 · 两条江，三座城|16–17 May · Two rivers, three towns|5月16、17日・二つの川、三つの町',
 '武汉市档案馆核对了各部队的进城记录。解放军 16 日进入汉口，17 日到达武昌和汉阳。站在不同的江岸，同一句“今天进城了”指的日期也不同。|The Wuhan archives compared unit records. PLA troops entered Hankou on the 16th and Wuchang and Hanyang on the 17th. A witness on each bank could give a different date.|武漢市档案館が各部隊の記録を照合した。人民解放軍は16日に漢口、17日に武昌と漢陽に入った。どの岸に立つかで「今日入った」の日付は変わる。',
 '接到对岸来信，你准备先问地点，还是先改日期？|A letter arrives from the opposite bank. Do you check the place before correcting its date?|対岸から手紙が来た。日付を訂正する前に、どこで書いたかを確かめるだろうか。',['banks49'],{related:['v1-17',6]}),
 group('power','cpc','shanghai','上海 · 5月|Shanghai · May|上海・5月','5 月 27 日 · 工人留在厂里|27 May · Workers stay at their posts|5月27日・工場に残った人々',
 '解放军在上海作战时，杨树浦的发电厂和水厂仍有国民党军队。强攻可能断水断电。电厂工人守护设备，维持供电。|During the battle for Shanghai, Nationalist troops still held positions at Yangshupu’s water and power plants. A direct assault risked both services. Power workers protected the equipment and kept electricity flowing.|上海の戦いで楊樹浦の発電所と浄水場には国民党軍が残っていた。強攻すれば断水、停電の恐れがあった。発電所の労働者は設備を守り送電を続けた。',
 '回想 1925 年的上海。停工和保住开工，为什么都可能成为工人的政治选择？|Back in Shanghai in 1925, workers stopped work. How could keeping a plant running also be a political choice?|1925年の上海では労働者は仕事を止めた。操業を続けることも政治的な選択になるのはなぜか。',['plant49','may30'],{story:'thread/mill',related:['v4-65',9]}),
 group('land','redArmy','xibaipo','1947 土地会议|1947 Land reform|1947年土地会議','西柏坡 · 回看 1947 年|Xibaipo · looking back to 1947|西柏坡・1947年を振り返る',
 '1947 年全国土地会议在此召开。10 月公布的土地法大纲提出耕者有其田。|The 1947 national land conference met here. The October outline called for land to those who till it.|1947年に全国土地会議が開かれた。10月の土地法大綱が耕す者に土地を与える方針を掲げた。',
 '一张地契改变谁有资格收租。划错了成分，谁会失去土地？|A deed changes who can collect rent. Whose land might be lost through misclassification?|証書で小作料を取る権利が変わる。階級を誤認すれば誰が土地を失うか。',['land47'],{related:['v4-29',1]}),
 group('south','nanjing','guangzhou','国民党政府|KMT government|国民党政府','广州 · 战争仍在继续|Guangzhou · fighting continues|広州・続く戦争',
 '南京失守后，国民党政府仍在南方运作。8 月美国公布对华关系白皮书。|After losing Nanjing, the Nationalist government still operated in the south. Washington issued its China White Paper in August.|南京を失った後も国民党政府は南方で活動した。8月に米国が中国白書を公表した。',
 '在广州的外交电报和毛的评论里，谁为国民党失败承担责任？|Who bears responsibility for the defeat in the diplomatic files and in Mao’s account?|外交電報と毛の論評は、国民党の敗因をどこに求めるか。',['canton49','whitePaper'],{story:'dispatch/1949'})])
const taiwan=group('jptw','colony','taipei','台湾总督府|Taiwan · Japan|台湾総督府','台湾 · 日本殖民统治|Taiwan under Japanese colonial rule|台湾・日本の植民地支配',
 '甲午战争后，日本迫使清政府割让台湾及澎湖，在台北设置总督府。台北的官署与在东京支持中国革命的民间人士不是同一个行动者。|After the 1894–95 war, Japan forced the Qing to cede Taiwan and the Penghu Islands. The colonial office in Taipei and private supporters of Chinese revolutionaries in Tokyo were different actors.|日清戦争後、日本は清に台湾と澎湖諸島を割譲させ、台北に総督府を置いた。東京で中国の革命家を支えた民間人と植民地の官庁は別の主体だ。',
 '同一片海，有书刊和留学生往来，也有军队和总督府。|The same sea carried books, students and the administrators of an empire.|同じ海を、書物と留学生も、軍隊と植民地の官吏も渡った。',['taiwanGov','tokyo'],{fields:['119.45,23.5 121.14,25.57 122.59,25.11 121.24,21.13 120.18,21.55'],labelAt:[123.51,24.06],story:'crossing/0'})
const korea=group('jpkr','colony','keijo','朝鲜总督府|Korea · Japan|朝鮮総督府','朝鲜半岛 · 日本殖民统治|Korea under Japanese colonial rule|朝鮮半島・日本の植民地支配',
 '1910 年日本吞并朝鲜，在京城设朝鲜总督府，实行殖民统治。|After annexing Korea in 1910, Japan imposed colonial rule through the Government-General in Keijō, today’s Seoul.|日本は1910年に韓国を併合し、京城に朝鮮総督府を置いて植民地支配を進めた。',
 '在东北读到“日本”二字，要区分日本政府、军队、殖民机构和普通人。|When a document says “Japan”, distinguish the government, military, colonial offices and individuals.|「日本」と書かれたとき、政府・軍・植民地機関・個人を分けて読む。',['koreaGov'],{fields:['124.26,39.59 125.89,40.67 126.93,41.48 128.46,41.63 129.38,42.36 130.6,42.31 129.45,38.88 130.6,35.34 128.17,33.16 126.3,33.09 124.73,36.07'],labelAt:[127.24,36.28]})
const hk=group('british','settlement','hk','英国管治|British rule|英国統治','香港 · 英国殖民管治|Hong Kong under British rule|香港・英国による植民地統治',
 '香港处在英国殖民管治下。省港罢工中，工人往来于政治管辖不同的广州与香港之间。|Hong Kong was under British colonial rule. Striking workers crossed between two different jurisdictions, Guangzhou and Hong Kong.|香港は英国の植民地統治下。省港ストで労働者は管轄の異なる広州と香港を行き来した。',
 '停工离开香港以后，住处和饭食在哪里解决？|Who could provide food and lodging after strikers left Hong Kong?|香港を離れた労働者の食住を誰が支えるか。',['hkGov','timeline'],{labelAt:[115.48,21.68],related:['v1-01',25]})
const concession=group('concession','settlement','shanghai','公共租界|Settlement|共同租界','上海 · 公共租界的巡捕|Shanghai · settlement police|上海・共同租界の警察',
 '上海城内存在不同管辖。公共租界由工部局管理，有自己的巡捕。这个标记只指租界机构，并非全上海归外国人管理。|The Municipal Council administered the International Settlement and its own police. Other parts of Shanghai had different authorities.|上海には異なる管轄が併存した。共同租界は工部局が管理し独自の警察を持った。印は租界の機関で上海全域ではない。',
 '工厂是日商经营。1925 年 5 月 30 日开枪的又归谁指挥？|A mill was Japanese-owned. Who commanded the police that fired on 30 May 1925?|日系の工場と、1925年5月30日に発砲した警察。指揮するのは同じ側か。',['shanghai25','demands'],{labelAt:[124.24,31.88],related:['v2-23',166]})
for(const e of [summer,january,strike])e.groups.push(taiwan,korea,hk,concession)
for(const e of [breakUp,baseAreas])e.groups.push(taiwan)
for(const e of [invasion,july,oct,literature])e.groups.push(korea)
export const eras=[ideas,strike,summer,january,local,breakUp,baseAreas,invasion,shift,july,oct,hinge(false),hinge(true),literature,talks,end]
export const byDate=(id:string)=>eras.find(e=>e.id===id)??summer
export function originDate(id:string,p:string){
 if(id==='central')return 'may38'
 if(id==='xiang')return 'village'
 if(id==='east')return ({tokyo:'print',shanghai:'print',shenyang:'nov31',beiping:'jul37',chongqing:'oct45',yanan:'oct37',changsha:'village'} as Record<string,string>)[p]??'print'
 return byDate(id).id
}
export function relevant(d:string){
 const [y,m=1]=d.split('-').map(Number)
 const n=y*100+(m||1)
 return n<=192512?'mill':n<192701?'jun26':n<192705?'village':n<192801?'may27':n<193111?'oct28':n<193410?'nov31':n<193701?'oct35':n<193710?'jul37':n<193804?'oct37':n<193805?'apr38':n<194201?'may38':n<194508?'may42':n<194901?'oct45':'aug49'
}
