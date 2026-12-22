import * as T from 'three'
import {type Stop} from './life'
export type Pair=[number,number]
export type Plot={id:Stop;x:number;z:number;width:number;depth:number;sign:string}
export const houses:Plot[]=[
 {id:'hall',x:-9.1,z:-9.1,width:8,depth:5.6,sign:'祠　堂'},
 {id:'union',x:.8,z:-9.1,width:6.4,depth:4.9,sign:'農民協會'},
 {id:'school',x:10.4,z:-9.3,width:6.3,depth:5.1,sign:'夜　學'},
 {id:'yard',x:-9.5,z:.65,width:6.1,depth:4.4,sign:'米　倉'},
 {id:'stall',x:.4,z:.7,width:6.2,depth:4.2,sign:'米　行'},
 {id:'bank',x:10,z:.6,width:6.3,depth:4.3,sign:'帳　房'}
]
export const porch:Record<Stop,Pair>={yard:[-9.5,4.95],stall:[.4,4.95],bank:[10,4.95],hall:[-9.1,-3.6],union:[.8,-3.42],school:[10.4,-3.4],field:[-16.5,5],pier:[5,12.25]}
export const posts:Record<Stop,[number,number,number]>={yard:[-9.5,3.7,1],stall:[.4,3.7,1],bank:[10,3.7,1],hall:[-9.1,4.2,-9],union:[.8,3.9,-9],school:[10.4,3.9,-9],field:[-17.4,.8,4.35],pier:[5,1,13]}
const bone='#f1d9ab',ink='#283932',walnut='#704932',light='#c69656',red='#a33622',black='#242f2d'
export function terrain(world:T.Scene){
 let seed=17328
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const rand=(a:number,b:number)=>a+rnd()*(b-a)
 const pick=(a:string[])=>a[Math.floor(rnd()*a.length)]
 const cube=new T.BoxGeometry(),post=new T.CylinderGeometry(.5,.5,1,8),bowl=new T.CylinderGeometry(.5,.38,1,9),pyramid=new T.ConeGeometry(.5,1,7),pebble=new T.DodecahedronGeometry(.5,0),sphere=new T.IcosahedronGeometry(.5,1)
 const palette=new T.MeshStandardMaterial({roughness:1,flatShading:true})
 const batches=new Map<T.BufferGeometry,{mat:T.Matrix4;col:T.Color}[]>()
 const helper=new T.Object3D()
 function block(g:T.BufferGeometry,x:number,y:number,z:number,w:number,h:number,d:number,color:string,rz=0,rx=0,ry=0){
  if(!batches.has(g))batches.set(g,[])
  helper.position.set(x,y,z);helper.rotation.set(rx,ry,rz,'YXZ')
  helper.scale.set(w,h,d);helper.updateMatrix()
  batches.get(g)!.push({mat:helper.matrix.clone(),col:new T.Color(color)})
 }
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,c:string,rz=0,rx=0,ry=0)=>block(cube,x,y,z,w,h,d,c,rz,rx,ry)
 const pole=(x:number,y:number,z:number,r:number,h:number,c:string,rz=0,rx=0)=>block(post,x,y,z,r,h,r,c,rz,rx)
 function timber(a:T.Vector3,b:T.Vector3,w:number,c:string){
  const v=b.clone().sub(a)
  helper.position.copy(a).lerp(b,.5);helper.scale.set(w,v.length(),w)
  helper.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());helper.updateMatrix()
  if(!batches.has(post))batches.set(post,[])
  batches.get(post)!.push({mat:helper.matrix.clone(),col:new T.Color(c)})
 }
 const grass=['#918344','#a99b5a','#bda365','#b88d45','#9a9b59','#808556']
 const tile=['#304340','#384b49','#3c5250','#2a393b','#314443']
 const bark=['#754c36','#5c422f','#48352a','#583d2c']
 const leaves=['#465939','#7a7e3d','#6f7d3f','#3c5134','#435c42','#636d39']
 const smokePins:T.Vector3[]=[]
 const lamps:T.Mesh[]=[]
 function sign(x:number,y:number,z:number,w:number,word:string,colour=black,fore='#f6daa0'){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=135
  const c=canvas.getContext('2d')!;c.fillStyle=colour;c.fillRect(0,0,512,135)
  c.strokeStyle=fore;c.lineWidth=2;c.strokeRect(6,6,500,123);c.fillStyle=fore;c.font='bold 91px "KaiTi","SimSun","Yu Mincho",serif';c.textAlign='center';c.textBaseline='middle'
  c.fillText(word,256,74,454)
  const map=new T.CanvasTexture(canvas);map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
  const plate=new T.Mesh(new T.PlaneGeometry(w,w*135/512),new T.MeshBasicMaterial({map}))
  plate.position.set(x,y,z);world.add(plate)
 }
 function pot(x:number,z:number,y=0,d=.6,clr=walnut){
  block(bowl,x,y+d*.36,z,d,d*.72,d,clr)
  block(post,x,y+d*.725,z,d*.88,.04,d*.88,black)
  for(const offset of [.11,.54])block(post,x,y+d*offset,z,d*(offset===.11?.87:.985),.033,d*(offset===.11?.87:.985),ink)
 }
 function sack(x:number,z:number,y=0,scale=1,lighter=false){
  const colour=lighter?'#d9b573':'#ac894c'
  block(sphere,x,y+.32*scale,z,.58*scale,.72*scale,.55*scale,colour,rand(-.13,.13))
  block(bowl,x,y+.67*scale,z,.24*scale,.14*scale,.23*scale,colour)
  pole(x,y+.62*scale,z,.2*scale,.055*scale,walnut)
 }
 function rice(x:number,z:number,y=0){
  pot(x,z,y,.69,light)
  block(sphere,x,y+.5,z,.62,.22,.62,'#f2cf83')
 }
 const panes=new T.MeshLambertMaterial({color:'#d1b075',emissive:'#ff9045',emissiveIntensity:.03})
 const glow=new T.MeshLambertMaterial({color:'#b02f20',emissive:'#ff541b',emissiveIntensity:.15})
 function lantern(x:number,y:number,z:number){
  pole(x,y+.33,z,.03,.45,ink)
  const l=new T.Mesh(new T.SphereGeometry(.24,10,8),glow)
  l.scale.y=1.38;l.position.set(x,y,z);world.add(l);lamps.push(l)
  for(let i=-1;i<=1;i+=2)pole(x,y+i*.29,z,.28,.067,light)
  pole(x,y-.43,z,.049,.23,red)
 }
 // Tiled roofs with raised ridge ends, lower side courses and turned eaves.
 function roof(x:number,z:number,y:number,w:number,d:number,ornate:boolean,distant=false){
  const half=d/2;const n=distant?2:5,top=y+(ornate?1.53:1.12)
  const height=(k:number,u:number)=>top-(top-y)*(1-Math.pow(1-k,1.7))+(ornate?.33:.16)*k*Math.pow(Math.abs(u),4)
  for(const sd of [-1,1]){
   for(let slice=0;slice<n;slice++){
    const u=(slice+.5)/n*2-1,wn=w/n
    const pitch=(ornate?.5:.2)*u**3
    for(let j=0;j<3;j++){
     const a=j/3,b=(j+1)/3,dy=height(b,u)-height(a,u),dz=half/3
     const px=x+(slice-(n-1)/2)*wn
     box(px,(height(a,u)+height(b,u))/2,z+sd*(a+b)*half*.5,wn+.05,.13,Math.hypot(dy,dz)+.08,pick(tile),pitch*(j+1)/n,Math.atan2(-dy*sd,dz))
    }
   }
   if(!distant)for(let i=0;i<=Math.floor(w/.215);i++){
    const px=x-w/2+i*.215,u=2*(px-x)/w
    for(let j=0;j<3;j++){
     const a=j/3,b=(j+1)/3
     timber(new T.Vector3(px,height(a,u)+.063,z+sd*a*half),new T.Vector3(px,height(b,u)+.063,z+sd*b*half),.078,pick(tile))
    }
    pole(px,height(1,u),z+sd*half,.125,.16,black,0,Math.PI/2)
   }
   box(x,y-.115,z+sd*(half-.12),w,.15,.18,black)
   if(ornate)box(x,y-.24,z+sd*(half-.15),w,.055,.12,red)
  }
  box(x,top+.06,z,w+.2,.25,.29,black);box(x,top+.2,z,w+.03,.08,.34,'#56605a')
  for(const s of [-1,1]){
   box(x+s*w/2,top+.3,z,.49,.13,.36,ink,.4*s)
   if(ornate)box(x+s*(w/2+.22),top+.5,z,.27,.38,.27,black,.25*s)
  }
 }
 function house({x,z,width:w,depth:d,id,sign:word}:Plot){
  const main=id==='hall',shop=id==='stall',home=id==='yard',h=main?3.9:3.2,f=z+d/2
  box(x,.15,z,w+.46,.38,d+.7,'#726a55')
  box(x,h/2,z,w-.22,h,d-.4,pick([bone,'#e7d3ac','#eccd9e']))
  for(const i of [-1,1]){
   box(x+i*(w/2-.065),h*.51,z,.18,h+.06,d+.07,main?bone:'#d8bc8e')
   box(x+i*(w/2+.016),.46,z,.12,.78,d+.11,'#596058')
   for(let a=0;a<4;a++){
    const span=d*(1-a*.22)
    box(x+i*(w/2-.06),h+.09+a*.224,z,.19,.245,span*.9,bone)
    box(x+i*(w/2-.06),h+.18+a*.215,z,.31,.087,span*.9+.04,ink)
   }
  }
  box(x,.51,f-.17,w,.47,.26,'#676a60')
  box(x,h-.21,f,w+.22,.29,.24,walnut)
  box(x,h-.51,f+.12,w,.17,.22,main?red:walnut)
  box(x,1.38,f-.13,1.55,2.38,.26,home||shop?'#1e221e':'#422e24')
  if(!shop)for(let j=0;j<7;j++)box(x-.63+j*.21,1.35,f+.021,.18,2.14,.075,j<4&&home?'#2c241d':pick(bark))
  for(const i of [-1,1]){
   const cx=x+i*(w/4+.41),winw=w/2-1.49
   const window=new T.Mesh(cube,panes)
   window.position.set(cx,1.68,f-.015);window.scale.set(winw,1.31,.09);world.add(window)
   for(let j=0;j<=8;j++)box(cx-winw*.5+j*winw/8,1.68,f+.06,j%4?.04:.08,1.44,.12,walnut)
   for(let j=0;j<=4;j++)box(cx,1.03+j*.325,f+.06,winw+.12,j===2?.1:.055,.12,walnut)
   for(const px of [x+i*.87,x+i*(w/2-.22)]){
    pole(px,h*.48,f+.36,.18,h-.26,main?'#923323':walnut);pole(px,.38,f+.36,.32,.33,'#716e5f')
    box(px,h-.69,f+.34,.54,.18,.49,walnut)
   }
   if(main||id==='bank'||id==='union')lantern(x+i*(w/2-.94),h-.98,f+.65)
   if(id==='union'||main)box(x+i*.95,1.52,f+.48,.16,1.94,.04,red)
  }
  for(let j=0;j<3;j++)box(x,.075+j*.105,f+.69-j*.205,2.18-j*.08,.14,.33,'#968873')
  roof(x,z,h-.04,w+.89,d+1.45,main)
  sign(x,h-.51,f+.64,main?2.5:2.04,word,id==='union'?'#852e1e':black)
  if(home||id==='bank'){box(x-1.39,h+1,z+.5,.48,.84,.47,'#726153');smokePins.push(new T.Vector3(x-1.39,h+1.42,z+.5))}
  if(shop){
   box(x,2.34,f+1.05,5.8,.084,1.53,'#a96234',0,.18)
   for(let i=0;i<15;i++)box(x-2.73+.39*i,2.06,f+1.79,.39,.31+rand(-.04,.04),.064,i%2?'#ad4d2d':'#ac5434')
   for(const s of [-1,1]){pole(x+s*2.78,1.1,f+1.74,.076,2.18,walnut);box(x+s*1.86,.48,f+1.1,1.98,.79,.93,walnut);box(x+s*1.86,.92,f+1.1,2.1,.11,.99,light)}
   for(const off of [-2.35,-1.42,1.46,2.37])rice(x+off,f+1.2,.98)
  }else if(home){for(let i=0;i<4;i++)sack(x-2.64+i*.55,f+.85,.02,1.18,true);pot(x+2.52,f+.68,.01,.93,ink)}
  if(id==='union'){
   box(x+1.87,1.63,f+.31,1.33,1.17,.1,'#dfbe86')
   for(let j=0;j<6;j++)box(x+1.43+.17*j,1.67,f+.371,.04,.48+rand(0,.32),.024,walnut)
  }
 }
 // Village roads, winter paddies and irrigation channels.
 box(0,-.53,-26,158,1,78.8,'#b69759')
 box(0,-.65,52,158,1,59,'#989051')
 box(0,-.67,13.36,135,1.07,.38,'#735c3c')
 for(let i=0;i<260;i++){
  const x=rand(-51,53),z=rand(-42,13.35)
  if(x>-15&&x<14&&z>-15)continue
  block(pebble,x,.08,z,rand(.6,3.7),rand(.2,.44),rand(1,3.8),pick(grass),.03)
 }
 // A broad, legible junction. The two continuous alleys are also the walking graph.
 for(const z of [-4.3,4.95,10.6]){
  box(0,.006,z,40,.083,2.53,'#d4af75')
  for(let i=0;i<190;i++)box(rand(-15,15),.059,z+rand(-1.12,1.12),rand(.12,.8),rand(.004,.02),rand(.07,.36),pick(['#c4a16c','#e1bd83','#b29460','#dabc86']),0,0,rand(-.3,.3))
 }
 for(const x of [-15,-4.33,5.1,14.25]){
  box(x,.012,-1.25,2.34,.084,29,'#d4af75')
  for(let j=0;j<40;j++)box(x+rand(-.74,.74),.072,rand(-12.5,12.8),rand(.25,.6),.02,rand(.3,.69),pick(['#bba074','#bdab83','#c4a677']),0,0,rand(-.2,.2))
 }
 for(let j=0;j<3;j++)for(let k=0;k<8;k++){
   const x=-18.98-k*6.97,z=9.2-j*8.26
   box(x,.024,z,6.24,.17,7.7,j===0?'#9fa37d':'#7e9890')
   for(let a=0;a<11;a++)box(x+rand(-2.8,2.8),.116,z+rand(-3.4,3.4),rand(.15,1.15),.012,.04,'#e5cc89')
   for(let a=0;a<9;a++)for(let b=0;b<8;b++){
    const px=x-2.67+a*.67,pz=z-3.1+b*.82
    if(j===1&&k===0&&pz>3.5)continue
    block(pyramid,px,.17,pz,.19,rand(.18,.54),.18,pick(grass),rand(-.2,.2))
   }
 }
 box(-17.1,.11,5,5.2,.16,1.11,'#c69b60')
 for(let j=0;j<33;j++){
  const x=rand(-14,17)
  box(x,-.16,13.48,rand(.5,1.21),rand(.4,.88),rand(.32,1.15),pick(['#6d634b','#8f825f','#695844']),rand(-.1,.1),0,rand(-.48,.48))
 }
 for(const h of houses)house(h)
 for(let j=0;j<18;j++){
   const x=-29+j%9*7.5,z=-18.2-Math.floor(j/9)*7+rand(-1,1),h=rand(2.6,4.1)
   box(x,h/2,z,5.4,h,4.4,pick([bone,'#cdb586','#dbc09c']));roof(x,z,h,6.3,5.65,false,true)
   box(x,h*.38,z+2.27,1.38,h*.76,.05,walnut)
   for(const s of [-1,1])box(x+s*1.82,h*.56,z+2.25,1.19,.98,.083,ink)
 }
 function tree(x:number,z:number,h:number){
  const c=pick(bark)
  pole(x,h*.28,z,h*.071,h*.65,c,rand(-.12,.12))
  const t=rnd()
  for(let i=0;i<8;i++){
   const a=i*2.4,r=h*rand(.09,.29),x1=x+Math.sin(a)*r,z1=z+Math.cos(a)*r,y=h*rand(.58,.93)
   timber(new T.Vector3(x,h*.37,z),new T.Vector3(x1,y,z1),h*.027,c)
   for(let j=0;j<3;j++){
    const w=rand(.19,.47)*h
    block(pebble,x1+rand(-.12,.12)*h,y+rand(-.06,.06)*h,z1+rand(-.06,.06)*h,w,w*.7,w*.97,t>.83?pick(['#a65026','#ca7534','#ce9238','#b55d2a']):pick(leaves))
   }
  }
 }
 for(const [x,z,h] of [[-14,-8,7.3],[-13.77,.85,5.9],[15.8,-10.2,6.8],[14,1.25,5.7],[4.48,-12,6.6],[-3,-13.1,6],[-13.6,11.02,5.45],[11.7,12.17,4.6],[17,6,7.4],[-28,8,9],[.85,11.7,3.7]])tree(x,z,h)
 for(let i=0;i<60;i++){
  const x=rand(-42,38),z=rand(-34,-12)
  if(z<-25||Math.abs(x)>16||rnd()>.68)tree(x,z,rand(4,8))
 }
 for(let i=0;i<35;i++)tree(rand(-38,36),rand(24,35),rand(4,9))
 // Stalks around the lane, clipped garden beds, piles of logs and baskets.
 for(let j=0;j<16;j++){
  const px=-13+rand(-.4,.4),pz=-3+rand(-.6,.2),h=rand(2.1,5.2)
  pole(px,h/2,pz,.068,h,'#596437')
  for(let k=1;k<5;k++){
   pole(px,h*k*.2,pz,.094,.059,ink)
   for(const s of [-1,1])block(pyramid,px+s*.19,h*(k+1)*.2,pz+rand(-.3,.3),.18,.68,.08,'#74814a',s*.9)
  }
 }
 for(const [cx,cz] of [[-9,8.32],[9.6,8.28],[-9,-2.12],[9.3,-2.27]]){
  for(let j=0;j<4;j++){
   box(cx,.087,cz-.7+.44*j,5.6,.18,.35,'#785135')
   for(let k=0;k<11;k++)block(pebble,cx-2.55+k*.51,.23,cz-.67+.44*j,.4,rand(.2,.48),.34,pick(leaves))
  }
  for(let i=0;i<15;i++)box(cx-2.8+.4*i,.42,cz-.86,.08,.76,.073,light,i%2?.31:-.31)
  box(cx,.46,cz-.86,5.92,.078,.071,walnut)
 }
 for(let j=0;j<35;j++){
  const x=pick(['l','r'])==='l'?rand(-15,-6):rand(8,16),z=rand(11.7,13.1)
  for(let k=-1;k<=1;k++)block(pyramid,x+k*.08,.28,z,.11,rand(.4,.91),.09,pick(grass),-.22*k)
 }
 for(const [x,z] of [[-8,11.93],[-10.5,12],[9.7,10.91],[13.1,9.42]]){block(bowl,x,.62,z,1.75,1.36,1.75,'#c49143');block(pyramid,x,1.74,z,2.14,1.12,2.14,'#d5a64c');pole(x,1.2,z,.09,2.63,walnut)}
 // Timber landing and gangplank.
 for(let i=0;i<12;i++)box(5,.098,11.7+i*.319,3.12,.17,.302,pick(bark))
 for(const x of [3.53,6.47])for(const z of [11.93,13.42,15.23]){pole(x,.045,z,.25,1.85,walnut);pole(x,.85,z,.27,.13,light)}
 for(let j=0;j<8;j++)sack(7.14+(j%4)*.52,12.4+Math.floor(j/4)*.46,.06,1.01,true)
 for(const i of [-1,1]){
  for(let j=0;j<40;j++){
   const theta=j*Math.PI/20,r=rand(54,86),h=rand(10,32)
   block(pyramid,Math.sin(theta)*r,-5,Math.cos(theta)*r,rand(23,53),h*1.65,rand(20,46),i>0?'#597a6b':'#3f635c',.14)
  }
 }
 for(const [g,items] of batches){
  const batch=new T.InstancedMesh(g,palette,items.length)
  items.forEach((v,i)=>{batch.setMatrixAt(i,v.mat);batch.setColorAt(i,v.col)})
  batch.castShadow=g!==pyramid;batch.receiveShadow=true
  batch.computeBoundingSphere();world.add(batch)
 }
 const water=new T.Mesh(new T.PlaneGeometry(141,9.6),new T.MeshStandardMaterial({color:'#54867b',roughness:.36}))
 water.position.set(0,-.44,17.95);water.rotation.x=-Math.PI/2;water.receiveShadow=true;world.add(water)
 const glints=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:'#ecdc9d',transparent:true,opacity:.52}),250)
 for(let i=0;i<glints.count;i++){helper.position.set(rand(-33,33),-.416,rand(13.66,22.07));helper.rotation.set(0,rand(-.1,.1),0)
  helper.scale.set(rand(.25,1.63),.009,rand(.018,.063));helper.updateMatrix();glints.setMatrixAt(i,helper.matrix)}
 world.add(glints)
 const smoke=new T.InstancedMesh(pebble,new T.MeshLambertMaterial({color:'#eee7cc',transparent:true,opacity:.18,depthWrite:false}),smokePins.length*6)
 smoke.frustumCulled=false;world.add(smoke)
 function wind(t:number,dark:number){
  glints.position.x=Math.sin(t*.44)*1.7;glints.position.z=Math.sin(t*.77)*.33
  for(const [i,p] of smokePins.entries())for(let j=0;j<6;j++){
   const u=(t*.167+j/6)%1
   helper.position.copy(p);helper.position.x+=.48*Math.sin(u*3+t*.47)+u*1.88;helper.position.y+=u*4.15
   helper.scale.setScalar(.45+u*1.48);helper.rotation.set(u,t*.25,u);helper.updateMatrix();smoke.setMatrixAt(i*6+j,helper.matrix)
  }
  smoke.instanceMatrix.needsUpdate=true
  lamps.forEach((l,i)=>l.rotation.z=Math.sin(t*1.8+i*.6)*.032)
  glow.emissiveIntensity=.22+dark*1.58;panes.emissiveIntensity=.035+dark*.98
 }
 return {wind}
}
