import * as T from 'three'
import type {State} from './life'

export function actors(scene:T.Scene){
 const cube=new T.BoxGeometry(),stone=new T.DodecahedronGeometry(.5),rod=new T.CylinderGeometry(.5,.5,1,9),pot=new T.CylinderGeometry(.42,.5,1,9),cone=new T.ConeGeometry(.5,1,14)
 const paints=new Map<string,T.MeshLambertMaterial>()
 const group=(parent:T.Object3D,x=0,y=0,z=0)=>{
  const v=new T.Group();v.position.set(x,y,z);parent.add(v);return v
 }
 function mesh(g:T.BufferGeometry,parent:T.Object3D,color:string,x:number,y:number,z:number,w:number,h:number,d:number){
  if(!paints.has(color))paints.set(color,new T.MeshLambertMaterial({color,flatShading:true}))
  const v=new T.Mesh(g,paints.get(color));v.scale.set(w,h,d);v.position.set(x,y,z);v.castShadow=true;v.receiveShadow=true;parent.add(v);return v
 }
 const hair='#202325',shoe='#312922',pants='#283639',skin='#b6784f',rice='#ecc273',reed='#be8e49',wood='#653e26'
 function person(x:number,z:number,cloth:string,hat=false,child=false){
  const root=group(scene,x,.1,z),body=group(root),leg:T.Group[]=[],arm:T.Group[]=[],shins:T.Group[]=[]
  mesh(pot,body,cloth,0,1,0,.56,.65,.39)
  mesh(rod,body,'#372b21',0,.88,0,.53,.065,.39)
  mesh(rod,body,skin,0,1.344,0,.14,.13,.14)
  mesh(stone,body,skin,0,1.522,0,.34,.42,.343)
  mesh(stone,body,hair,0,1.632,-.026,.37,.28,.378)
  mesh(rod,body,cloth,0,1.307,0,.218,.092,.211)
  mesh(cube,body,skin,0,1.503,.163,.05,.056,.033)
  if(hat){mesh(cone,body,reed,0,1.744,-.032,.8,.248,.8);mesh(rod,body,'#e3aa57',0,1.627,-.032,.817,.025,.817)}
  else if(!child){mesh(rod,body,pants,0,1.68,-.016,.39,.136,.383);mesh(rod,body,hair,0,1.626,0,.401,.023,.4)}
  for(const s of [-1,1]){
   const thigh=group(body,s*.127,.79,0),calf=group(thigh,0,-.36,0)
   mesh(pot,thigh,pants,0,-.185,0,.226,.41,.228)
   mesh(pot,calf,pants,0,-.147,0,.166,.38,.169)
   mesh(cube,calf,shoe,0,-.362,.036,.162,.114,.285)
   leg.push(thigh);shins.push(calf)
   const shoulder=group(body,s*.284,1.242,0)
   mesh(rod,shoulder,cloth,0,-.129,0,.178,.351,.189)
   const elbow=group(shoulder,0,-.266,.015);elbow.rotation.x=-.36
   mesh(pot,elbow,cloth,0,-.112,.011,.155,.26,.149)
   mesh(stone,elbow,skin,0,-.292,.013,.123,.183,.13)
   shoulder.rotation.z=s*.126
   arm.push(shoulder)
   mesh(cube,body,hair,.061*s,1.532,.145,.032,.022,.023)
  }
  if(child)root.scale.setScalar(.76)
  return {root,body,arm,walk:(t:number,factor:number,phase=0)=>{
   const a=t*(child?10:8)+phase
   for(let i=0;i<2;i++){
    const stride=Math.sin(a+Math.PI*i)
    leg[i].rotation.x=(stride*.43-.1)*factor
    shins[i].rotation.x=Math.max(0,-Math.cos(a+Math.PI*i))*.52*factor
    arm[i].rotation.x=.1-stride*.52*factor
   }
   body.position.y=.033*Math.sin(a*2)*factor+.009*Math.sin(t*2.7+phase)
   body.rotation.y=Math.cos(a)*.067*factor
   body.rotation.x=.07*factor
  }}
 }
 const player=person(-5.71,5.02,'#476e72',true)
 mesh(cube,player.body,'#c66d38',0,1.04,-.205,.322,.343,.15)
 const mat=new T.MeshBasicMaterial({color:'#fee8a1',side:T.DoubleSide})
 const ring=new T.Mesh(new T.RingGeometry(.55,.623,44),mat);ring.position.y=.037;ring.rotation.x=-Math.PI/2;player.root.add(ring)
 const runners=[person(0,0,'#c78a47',false,true),person(0,0,'#3a485b',false,true)]
 const idle=[
 person(2.87,4.28,'#604b42'),person(8.54,3.82,'#324a57'),person(-7,3.6,'#81563f',true),
 person(-1.41,-5.5,'#455958'),person(2.53,-5.05,'#744339',true),person(11.8,-4.69,'#687b7e'),
 person(-10.82,-4.93,'#934e37'),person(-8.02,-4.77,'#38565b'),person(5.9,13.27,'#345a53',true),
 person(-18,7.6,'#8d5235',true),person(0,-3.34,'#495768')]
 idle.forEach(({root:r},i)=>r.rotation.y=[-1.97,.82,.9,.75,-1.3,-.9,1.81,-1.65,-2.7,2.97,2.98][i])
 // A river boat carries all or part of the shop stock when the clock reaches noon.
 const boat=group(scene,5,-.41,16.52)
 mesh(cube,boat,wood,0,.22,0,5.42,.59,1.61)
 for(const s of [-1,1]){
  const prow=mesh(cube,boat,'#5b3521',s*3.09,.41,0,1.1,.51,1.41);prow.rotation.z=s*.29
  const rail=mesh(cube,boat,'#ac713c',0,.62,s*.78,5.62,.23,.134);rail.rotation.x=s*.09
  mesh(cube,boat,'#8c5d2e',s*1.65,.63,0,.35,.125,1.65)
 }
 for(let i=0;i<9;i++){
  const a=Math.PI*i/8
  const slat=mesh(cube,boat,'#ad7c43',1.17,.65+Math.sin(a),Math.cos(a)*.78,2.15,.078,.42)
  slat.rotation.x=a-Math.PI/2
 }
 const pilot=person(0,0,'#704734',true)
 boat.add(pilot.root);pilot.root.position.set(2.63,.55,0);pilot.root.rotation.y=1.2
 const staff=mesh(rod,boat,wood,3.12,1.32,-.27,.059,4.1,.059);staff.rotation.z=.65
 const cargo=Array.from({length:7},(_,i)=>mesh(stone,boat,rice,-1.94+i%3*.6,.845+Math.floor(i/3)*.45,(i%2-.5)*.46,.69,.71,.62))
 const sacks=Array.from({length:18},(_,i)=>mesh(stone,scene,i%2?reed:rice,-2.39+.57*(i%3),.35+.48*Math.floor(i/6),4.8+Math.floor(i%6/3)*.51,.64,.62,.56))
 const homeSacks=Array.from({length:12},(_,i)=>mesh(stone,scene,i%3?rice:reed,-8.21+.54*(i%3),.35+.46*Math.floor(i/6),3.87+Math.floor(i%6/3)*.53,.53,.72,.55))
 const buffalo=group(scene,-17.16,.17,1.76),head=group(buffalo,.91,.96,0)
 mesh(stone,buffalo,'#404137',0,.97,0,2.02,1.09,.89)
 mesh(stone,head,'#363a32',.15,-.13,0,.66,.79,.68)
 mesh(stone,head,'#5b5445',.41,-.42,0,.495,.35,.509)
 for(const i of [-1,1]){
  for(const j of [-1,1])mesh(rod,buffalo,shoe,i*.58,.44,j*.21,.17,.98,.18)
  const horn=mesh(cone,head,'#af9d79',.03,.17,i*.46,.21,.697,.21);horn.rotation.x=i*1.16;horn.rotation.z=.73
 }
 const flag=group(scene,3.2,0,-6.03)
 mesh(rod,flag,wood,0,1.9,0,.059,3.82,.059)
 const cloth=mesh(cube,flag,'#9c3020',.71,3.29,0,1.46,.92,.047)
 const shut=group(scene,4.83,1.07,14.82)
 for(const s of [-1,1])mesh(cube,shut,'#993520',0,0,s*.075,2.68,.14,.09).rotation.z=.42*s
 const peasants=[person(-4,-2,'#394d4a',true),person(5.1,7,'#9a6a48',true)]
 const hen=Array.from({length:5},(_,i)=>{
  const v=group(scene)
  mesh(stone,v,i%2?'#e7cf9d':wood,0,.26,0,.283,.29,.45)
  mesh(stone,v,'#a33823',0,.41,.148,.164,.206,.182);mesh(cone,v,reed,0,.407,.24,.064,.127,.085).rotation.x=Math.PI/2
  for(const s of [-1,1])mesh(rod,v,reed,s*.049,.103,0,.026,.178,.026)
  return v
 })
 let leftAt=0,lastStatus=false
 function animate(t:number,state:State,walking:boolean,dt:number,still=false){
  player.walk(t,walking?1:0)
  ring.scale.setScalar(1+Math.sin(t*3)*.085)
  idle.forEach((p,i)=>{p.walk(t,0,i);p.arm[i%2].rotation.x=.36*Math.sin(.86*t+i*31)-.31})
  for(const [i,p] of runners.entries()){
   const a=(t*.243+1.36)-i*.34
   p.root.position.set(-7+7.91*Math.sin(a),.135,5.56+.63*Math.cos(a))
   p.root.rotation.y=Math.atan2(7.91*Math.cos(a),-.63*Math.sin(a))
   p.walk(t,1.35,i*Math.PI);p.root.visible=state.clock<3
  }
  for(const [i,p] of peasants.entries()){
   const a=t*.123+i*2.6
   p.root.position.set(i?5.09:-4.31,.1,2.3+8.28*Math.sin(a))
   p.root.rotation.y=Math.cos(a)>0?0:Math.PI;p.walk(t,.82,i);p.root.visible=state.clock<6
  }
  hen.forEach((v,i)=>{v.position.set(-11+Math.cos(t*.53+i*4)*1.17+i*.86,.13,6.35+Math.sin(t*.41+i*2)*.43);v.rotation.y=t*.53+i;v.rotation.x=Math.max(0,Math.sin(t*2.1+i*3))*.73})
  head.rotation.z=-.54-Math.sin(.91*t)*.32
  cloth.rotation.y=Math.sin(t*2)*.22;cloth.rotation.x=Math.sin(t*1.77)*.04
  homeSacks.forEach((b,i)=>b.visible=i<Math.ceil(state.grain/4))
  sacks.forEach((b,i)=>b.visible=i<Math.ceil(state.store/2))
  const leaves=state.shipped>0
  if(lastStatus!==leaves){leftAt=t;lastStatus=leaves}
  if(!leaves)boat.position.x=5
  else if(still||state.clock>3)boat.position.x=55
  else boat.position.x=5+Math.min(50,(t-leftAt)**1.45*.98)
  boat.position.y=-.43+Math.sin(t*1.3)*.028
  boat.rotation.x=Math.sin(t)*.024;staff.rotation.z=.55+.33*Math.sin(t*.97)
  shut.visible=state.votes===-1&&state.clock>=3
  for(let j=0;j<cargo.length;j++)cargo[j].visible=j<Math.ceil(state.shipped/2)
  idle[8].root.visible=state.clock<3||!leaves
  idle[10].root.visible=state.clock<3
 }
 return {player:player.root,animate}
}
