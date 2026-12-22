import * as THREE from 'three'
import {type Area} from './mapData'
export type Pose={scale:number;angle:number;x:number;y:number}
export type Layout={width:number;height:number}
export const baseline={scale:1,angle:33,x:0,y:0}
const rad=Math.PI/180
export const aspect=({bounds:[w,s,e,n]}:Area)=>(n-s)/(e-w)/Math.cos((s+n)*rad/2)
const bound=(n:number,l:number,h:number)=>Math.max(l,Math.min(h,n))
export function elevation(a:Area,h:number){return Math.pow(bound(h/a.max,0,1),.8)*.083}
export function fit(a:Area,layout:Layout,v:Pose){
 const w=layout.width,h=layout.height,extent=aspect(a),size=Math.min(w*.97,h*.935/extent)*v.scale
 return {size,extent,cx:w/2+v.x,cy:h/2+v.y,cos:Math.cos(v.angle*rad),sin:Math.sin(v.angle*rad)}
}
export function project(a:Area,dem:Int16Array,layout:Layout,v:Pose){
 const {size,extent,cx,cy,cos,sin}=fit(a,layout,v)
 const [w,s,e,n]=a.bounds
 return a.points.map(p=>{
   const nx=(p.lon-w)/(e-w),ny=(n-p.lat)/(n-s)
   const z=elevation(a,dem[Math.round(ny*(a.rows-1))*a.cols+Math.round(nx*(a.cols-1))])
   return [cx+size*(nx-.5),cy+size*(extent*(ny-.5)*cos-z*sin)]
 })
}
// Elevation-sensitive ink palette with hillshade derived from neighbouring samples.
function shade(a:Area,raw:Int16Array,i:number){
 const h=raw[i],p=a.cols
 if(h<0)return [139,175,175].map(v=>Math.round(v-Math.min(1,-h/4200)*35))
 const t=Math.min(1,h/a.max),stops=[[0,226,219,188],[.05,206,205,171],[.17,160,179,147],[.38,102,143,122],[.66,70,111,100],[.9,133,136,107],[1,218,204,172]]
 const k=stops.findIndex(r=>r[0]>=t)
 const b=stops[k],lo=stops[Math.max(k-1,0)],d=(t-lo[0])/(b[0]-lo[0]||1)
 const l=((raw[i+1]??h)-(raw[i-1]??h))*.68+((raw[i+p]??h)-(raw[i-p]??h))*.6
 const illum=bound(l/(a.max*.11),-.57,.57)*59
 return [1,2,3].map(j=>bound(Math.round(lo[j]*(1-d)+b[j]*d+illum),0,255))
}
export function createRelief(canvas:HTMLCanvasElement,a:Area,dem:Int16Array){
 const w=a.cols,h=a.rows,extent=aspect(a)
 const mode=canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true})
 if(!mode){
   // A shaded, still navigable orthographic map for browsers without WebGL2.
   const ctx=canvas.getContext('2d')!,surface=document.createElement('canvas')
   surface.width=w;surface.height=h
   const off=surface.getContext('2d')!,img=off.createImageData(w,h)
   for(let i=0;i<dem.length;i++)img.data.set([...shade(a,dem,i),255],i*4)
   off.putImageData(img,0,0)
   return {is3d:false,draw:(dims:Layout,v:Pose)=>{
     const {cx,cy,size}=fit(a,dims,v)
     canvas.width=dims.width*2;canvas.height=dims.height*2
     ctx.setTransform(2,0,0,2,0,0);ctx.imageSmoothingQuality='high'
     ctx.drawImage(surface,cx-size/2,cy-size*extent/2,size,size*extent)
   },dispose:()=>{surface.width=0}}
 }
 const renderer=new THREE.WebGLRenderer({canvas,context:mode,alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio))
 renderer.setClearColor(0,0)
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,20)
 camera.position.set(0,0,5);camera.lookAt(0,0,0)
 const geo=new THREE.PlaneGeometry(1,extent,w-1,h-1),pos=geo.getAttribute('position')
 const colors=new Float32Array(w*h*3),color=new THREE.Color()
 for(let i=0;i<w*h;i++){
   pos.setZ(i,elevation(a,dem[i]))
   const [r,g,b]=shade(a,dem,i)
   color.setRGB(r/255,g/255,b/255,THREE.SRGBColorSpace)
   color.toArray(colors,i*3)
 }
 geo.setAttribute('color',new THREE.BufferAttribute(colors,3))
 geo.computeVertexNormals()
 const mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})
 const mesh=new THREE.Mesh(geo,mat)
 const fill=new THREE.AmbientLight(0xffffff,2.15)
 const sun=new THREE.DirectionalLight(0xfff9df,1.7);sun.position.set(-1,.35,1)
 scene.add(fill,sun,mesh)
 let rw=0,rh=0
 return {is3d:true,draw:(dims:Layout,v:Pose)=>{
   if(!dims.width||!dims.height)return
   const {width,height}=dims
   if(rw!==width||rh!==height){renderer.setSize(width,height,false);rw=width;rh=height}
   const {size,cx,cy}=fit(a,dims,v)
   mesh.rotation.x=-v.angle*rad
   Object.assign(camera,{left:-cx/size,right:(width-cx)/size,top:cy/size,bottom:-(height-cy)/size})
   camera.updateProjectionMatrix()
   renderer.render(scene,camera)
 },dispose:()=>{geo.dispose();mat.dispose();renderer.dispose();renderer.forceContextLoss()}}
}
