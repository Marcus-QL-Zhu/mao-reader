import {PerspectiveCamera,Scene,WebGLRenderer,PlaneGeometry,Mesh,ShaderMaterial,DoubleSide,BufferAttribute} from 'three'

type Frame={p:number; grid:boolean; time:number; drift:number}
const vertex=`
varying vec2 textile;
varying vec3 n;
varying vec3 pt;
void main(){
 textile=vec2(uv.x,1.0-uv.y);
 n=normalMatrix*normal;
 vec4 eye=modelViewMatrix*vec4(position,1.0);
 pt=eye.xyz;
 gl_Position=projectionMatrix*eye;
}
`
const fragment=`
varying vec2 textile;
varying vec3 n;
varying vec3 pt;
uniform float ratio;
uniform float grid;
float rand(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(rand(i),rand(i+vec2(1,0)),f.x),mix(rand(i+vec2(0,1)),rand(i+1.),f.x),f.y);
}
float stripe(float k,float a,float b){
 return smoothstep(a-.001,a+.001,k)-smoothstep(b-.001,b+.001,k);
}
void main(){
 vec2 t=textile;
 vec2 paper=t*vec2(ratio*.63,1.);
 float grain=rand(floor(paper*vec2(1100.,1000.)))-.5;
 float chip=noise(paper*vec2(155.,36.))-.5;
 float grain2=noise(paper*vec2(292.,10.));
 float direction=(paper.x+paper.y*.14+sin(paper.y*9.+paper.x*10.)*.017);
 float cuts=abs(fract(direction*168.+chip*1.6+grain*.17)-.5);
 vec3 N=normalize(n); if(!gl_FrontFacing)N=-N;
 float light=dot(N,normalize(vec3(-.74,.31,.68)));
 float d=light*.62+.285+grain*.14+chip*.19+(grain2-.5)*.22;
 float step1=smoothstep(.06,.10,d);
 float step2=smoothstep(.29,.34,d);
 float step3=smoothstep(.68,.73,d);
 vec3 ink=vec3(.083,.071,.069);
 vec3 cinnabar=mix(ink,vec3(.303,.107,.086),step1);
 cinnabar=mix(cinnabar,vec3(.555,.149,.088),step2);
 cinnabar=mix(cinnabar,vec3(.725,.224,.126),step3);
 float gouge=1.-smoothstep(.011,.090,cuts);
 float slash=gouge*smoothstep(.30,.74,grain2+chip*.5);
 vec3 paint=mix(cinnabar,vec3(.945,.546,.278),slash*.44*max(d+.18,0.));
 paint=mix(paint,ink,.48*gouge*(1.0-step3));
 float u=t.x+.002*chip+.00075*grain;
 float hem=stripe(u,.007,.016)+stripe(u,.022,.066)+stripe(u,.074,.079);
 vec2 motif=vec2((u-.044)/.022,fract((t.y+.001*chip)*30.)*2.-1.);
 float r=abs(motif.x)+abs(motif.y);
 float gold=stripe(u,.017,.020)+stripe(u,.069,.071)+stripe(u,.026,.062)*(stripe(r,.54,.74)+stripe(r,.0,.14));
 vec3 ochre=mix(vec3(.38,.18,.08),vec3(.9,.67,.37),clamp(d+.07,0.,1.));
 paint=mix(paint,ink,clamp(hem*.93,0.,1.));
 paint=mix(paint,ochre,clamp(gold*.92,0.,1.));
 paint+=grain*.054+max(0.,grain-.41)*noise(paper*90.)*.85;
 paint*=.70+.30*smoothstep(-.04,.30,t.y);
 if(grid>.5){
   vec2 uv=t*vec2(56.,30.);
   vec2 g=abs(fract(uv-.5)-.5)/max(fwidth(uv),vec2(.01));
   float l=1.-min(min(g.x,g.y),1.);
   paint=mix(vec3(.043,.098,.112)+vec3(.04,.08,.08)*d, vec3(.64,.96,.86),l*.83);
 }
 gl_FragColor=vec4(paint,1.);
}
`
/** Travelling pleats on a rail. This is a driven surface, not a cloth simulation. */
export function makeCurtain(canvas:HTMLCanvasElement){
 const cols=168,rows=60
 const render=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false})
 render.setClearColor(0,0)
 const cam=new PerspectiveCamera(38,1,.05,6)
 cam.position.z=1.45
 const scene=new Scene()
 const geom=new PlaneGeometry(1,1,cols,rows)
 const uniform={ratio:{value:1},grid:{value:0}}
 const fabric=new ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:uniform,side:DoubleSide})
 const mesh=new Mesh(geom,fabric)
 mesh.frustumCulled=false
 scene.add(mesh)
 const pos=geom.attributes.position as BufferAttribute
 const height=2*cam.position.z*Math.tan(19*Math.PI/180)
 let ar=1,W=1,H=1,rest=1,current=1
 // The curtain never reaches the leftmost 40 percent. Crop the camera frustum,
 // leaving the static print behind that part of the window completely alone.
 const previewScale=()=>Math.min(rest,.8,Math.sqrt(150000/(W*H*.60)))
 function resolution(inMotion:boolean){
  const dpr=inMotion?previewScale():rest
  if(Math.abs(dpr-current)<.01)return
  current=dpr
  render.setPixelRatio(dpr)
 }
 function resize(w:number,h:number){
  if(!w||!h)return
  W=w;H=h
  ar=w/h
  rest=Math.min(devicePixelRatio,1.55,Math.sqrt(1350000/(W*H*.6)))
  render.setPixelRatio(rest);current=rest
  render.setSize(Math.round(w*.6),h,false)
  cam.setViewOffset(w,h,w*.4,0,w*.6,h)
  cam.aspect=ar
  cam.updateProjectionMatrix()
  uniform.ratio.value=Math.max(.86,ar)
 }
 function draw({p,grid,time,drift}:Frame){
  uniform.grid.value=grid?1:0
  const width=height*ar
  const start=ar<.82?.52:.515
  const comp=Math.min(1,ar*.94)
  const sweep=p*(.45+.02*comp)
  const foldCount=ar<.8?4.35:7.7
  const amplitude=(.032+p*.011)*comp
  let i=0
  for(let y=0;y<=rows;y++){
   const v=y/rows
   const dv=Math.abs(v-.49)
   const slack=Math.sin(v*4.88+time)*.004*drift
   const left=start+sweep*(1.03-.62*dv*dv-.21*(1-v)*(1-v))+.028*Math.sin((v-.1)*4.62)+slack
   const tether=.021*Math.cos(v*6.-p*3.55)+.012*Math.sin(v*8.4+p*1.31)+.012*Math.cos(v*3.+time*.64)*drift
   for(let x=0;x<=cols;x++,i++){
    const u=x/cols
    const vert=(u+.30*v)*Math.PI
    const drape=tether*(.63+.37*Math.cos(vert))*(.5-u)+.008*Math.sin(v*7+u*9-p*3)
    const a=(u+drape+.009*Math.sin(u*13+v*2.1))*foldCount*2*Math.PI
    const b=.64*Math.sin(a)+.24*Math.sin(2*a+.56)+.13*Math.cos(a*3+.52)+.15*Math.sin(a*.7+v)
    const z=amplitude*b+.049*(1-u)*Math.sin(Math.PI*v)*p
    const distance=1.085-left
    const xx=left+distance*(u+.009*Math.sin(a*1.02))+.007*Math.sin(u*7.7+v*5+p)*comp
    const yy=1.15*(.5-v)+.004*Math.sin(u*16+v*7)+.017*p*(1-u)*Math.sin(v*4.62)
    pos.setXYZ(i,(xx-.5)*width,yy*height,z)
   }
  }
  pos.needsUpdate=true
  geom.computeVertexNormals()
  render.render(scene,cam)
 }
 return {draw,resize,resolution,triangles:cols*rows*2,dispose(){geom.dispose();fabric.dispose();render.dispose()}}
}
