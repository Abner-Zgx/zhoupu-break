const T=THREE,V=T.Vector3,$=id=>document.getElementById(id),S=new T.Scene,C=new T.PerspectiveCamera(70,1,.06,430),R=new T.WebGLRenderer({antialias:true}),canvas=R.domElement
document.body.prepend(canvas);S.add(C);C.rotation.order='YXZ'
function resize(){R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}
resize();onresize=resize
S.fog=new T.FogExp2(0xd0deea,.008)
S.add(new T.HemisphereLight(0xfffaff,0x98989b,1.45))
let light=new T.DirectionalLight(0xffe2b9,2.15);light.position.set(6,7,4);S.add(light)
let sky=new T.Mesh(new T.SphereGeometry(380,40,30),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);float h=max(0.,d.y);float r=distance(d,normalize(vec3(1.,.72,.55)));vec3 col=mix(vec3(.72,.82,.9),vec3(.10,.34,.63),smoothstep(.0,.58,h));col=mix(col,vec3(.045,.12,.36),smoothstep(.5,1.,h));col+=vec3(1.,.47,.12)*exp(-r*6.)+vec3(1.,.94,.6)*(1.-smoothstep(.027,.029,r));gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}))
S.add(sky)
function tex(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
let seed=842,rand=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rand()*a.length)]
const bounds=[-670,-740,2040,1060],W=2800,H=1900,X=-700,Z=-800,lines=[]
roads.push(["周市路",9,[[284.9,-50.2],[294.8,-4.8],[300.3,16.3],[302.5,21.8],[323,108.7]]])
let surface=tex(4096,2780,c=>{
c.scale(4096/W,2780/H);c.translate(-X,-Z);c.fillStyle='#777985';c.fillRect(X,Z,W,H);c.lineJoin=c.lineCap='round'
for(let [n,w,g] of roads){
c.beginPath();let prev
for(let [x,z] of g){c.lineTo(x,z);if(prev&&w){let [a,b]=prev,dx=x-a,dz=z-b,l=Math.hypot(dx,dz);if(l)lines.push({a,b,dx,dz,l,n,w})}prev=[x,z]}
for(let [width,color] of w?[[w+3,'#b9acaa'],[w,'#414859']]:[[6,'#488fa1']]){
c.lineWidth=width;c.strokeStyle=color;c.stroke()}
if(w>=10){c.lineWidth=.25;c.strokeStyle='#ffd174';c.setLineDash([3,2]);c.stroke();c.setLineDash([])}
}
for(let i=0;i<9;i++){c.fillStyle='#eee6dc';c.fillRect(10,-9+i*1.8,4,1)}
})
surface.anisotropy=12
let floor=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshLambertMaterial({map:surface}));floor.rotation.x=-Math.PI/2;floor.position.set(X+W/2,0,Z+H/2);S.add(floor)
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false
light.castShadow=true;S.add(light.target);floor.receiveShadow=true
light.shadow.mapSize.set(2048,2048);Object.assign(light.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:195});light.shadow.camera.updateProjectionMatrix();light.shadow.normalBias=.037;light.shadow.bias=-.00013
const cube=new T.BoxGeometry(),obj=new T.Object3D(),color=new T.Color()
function batch(max,map){let m=new T.InstancedMesh(cube,new T.MeshLambertMaterial({map}),max);m.castShadow=m.receiveShadow=true;m.count=0;m.frustumCulled=false;S.add(m);return m}
const canal=[[273.5,18.5],[274.8,38.5],[281.4,77],[286.4,99.4],[289.3,106],[297.4,119],[300.5,130.9],[302.5,152.9],[302.9,161.3],[303.4,173.8],[304.9,182.2],[307.8,188.1]]
const bridgeX=295.9,bridgeZ=116.45,cosB=Math.cos(.255),sinB=Math.sin(.255)
function span(x,z){return (x-bridgeX)*cosB-(z-bridgeZ)*sinB}
function lateral(x,z){return (z-bridgeZ)*cosB+(x-bridgeX)*sinB}
function bank(x,z){
for(let j=1;j<canal.length;j++){
let [a,b]=canal[j-1],[c,d]=canal[j]
if(z>=b&&z<=d)return x-a-(c-a)*(z-b)/(d-b)}
return 999}
function heightAt(x,z){
let a=Math.abs(span(x,z)),b=Math.abs(lateral(x,z))
return b<6.6&&a<21? .085+1.85*Math.min(1,(21-a)/11):.055}
function blocked(x,z){
let a=Math.abs(span(x,z)),b=Math.abs(lateral(x,z))
return (Math.abs(bank(x,z))<6.1&&b>5.9)||(a<18&&b>=5.95&&b<6.7)}
function corridor(x,z,r){return Math.abs(bank(x,z))<7+r||Math.abs(span(x,z))<24+r&&Math.abs(lateral(x,z))<8+r||z>0&&z<112&&Math.abs(x-297-z*.236)<6+r}
const district=new T.Group();S.add(district)
function grain(base,amount){
let map=tex(512,512,c=>{
c.fillStyle=base;c.fillRect(0,0,512,512)
let a=c.getImageData(0,0,512,512)
for(let i=0;i<a.data.length;i+=4){let v=(Math.random()+Math.random()-1)*amount
for(let k=0;k<3;k++)a.data[i+k]+=v}
c.putImageData(a,0,0)})
map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;return map}
const asphalt=new T.MeshStandardMaterial({map:grain('#555b60',32),roughness:.92}),concrete=new T.MeshStandardMaterial({map:grain('#b8b5a9',24)}),iron=new T.MeshStandardMaterial({color:0x304756,metalness:.34,roughness:.4}),white=new T.MeshStandardMaterial({color:0xf4eee2}),gold=new T.MeshStandardMaterial({color:0xf6bc45})
function box(parent,x,y,z,w,h,d,mat,angle=0,geo=cube){
let m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=angle;m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function axis(x,z,yaw){let o=new T.Group();o.position.set(x,0,z);o.rotation.y=yaw;district.add(o);return o}
const bridge=axis(bridgeX,bridgeZ,.255)
function roadDeck(o,len,width,y,tilt=0,rail=false){
let m=asphalt.clone();m.map=asphalt.map.clone();m.map.repeat.set(len/4,width/4);m.map.needsUpdate=true
box(o,0,y-.26,0,len,.52,width,m,tilt)
for(let side of [-1,1]){
box(o,0,y+.019,side*.13,len,.024,.095,gold,tilt)
box(o,0,y+.016,side*(width/2-1.72),len,.02,.12,white,tilt)
box(o,0,y+.061,side*(width/2-.77),len,.14,1.54,concrete,tilt)
if(!rail)continue
let z=side*(width/2-.3)
box(o,0,y+.24,z,len,.3,.42,concrete,tilt)
for(let h of [.48,1.17,1.36])box(o,0,y+h,z,len,.078,.09,h>1.3?white:iron,tilt)
for(let j=0;j<len;j+=.31){
let x=j-len/2,f=j%2.48<.305
box(o,x,y+.81+x*Math.tan(tilt),z,f?.15:.034,f?1.19:.72,f?.17:.038,iron)}
}}
roadDeck(bridge,20,13,1.935,0,true)
for(let side of [-1,1]){
let ramp=axis(bridgeX+cosB*side*15.5,bridgeZ-sinB*side*15.5,.255)
roadDeck(ramp,11.17,13,1.01,-side*Math.atan(1.85/11),true)
box(ramp,0,-.41,0,11.1,2.24,12.86,concrete,-side*Math.atan(1.85/11))
box(bridge,side*8.25,.75,0,1.05,1.5,12.6,concrete)
for(let z of [-6.15,6.15]){
box(bridge,side*10,2.62,z,.62,1.63,.62,concrete)
box(bridge,side*10,3.47,z,.77,.12,.77,iron)
box(bridge,side*10,3.61,z,.45,.23,.45,white)}
}
function link(x,z,x2,z2,width){
let dx=x2-x,dz=z2-z
let o=axis((x+x2)/2,(z+z2)/2,-Math.atan2(dz,dx))
roadDeck(o,Math.hypot(dx,dz),width,.055)}
link(302.5,21.8,322,104,11)
link(316.2,111.1,355.1,98.8,13)
link(274.9,121.9,231,130,13)
let crossing=axis(323,108.7,.29)
for(let j=-4;j<=4;j++)box(crossing,j,.086,-6.9,.54,.022,2.8,white)
const ripple={value:0}
const water=new T.ShaderMaterial({uniforms:{time:ripple},side:T.DoubleSide,vertexShader:`varying vec3 v;void main(){vec4 p=modelMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
varying vec3 v;uniform float time;
float hash(vec2 p){return fract(sin(dot(p,vec2(123.34,456.21)))*4321.55);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){
vec2 p=v.xz;float t=time*.46;
float a=noise(p*vec2(1.4,6.)+t)+.45*noise(p*vec2(3.,18.)-t);
vec3 eye=normalize(cameraPosition-v);
vec3 col=mix(vec3(.024,.103,.115),vec3(.38,.58,.68),pow(1.-abs(eye.y),4.)*.85+a*.17);
col+=vec3(.43,.42,.34)*smoothstep(1.06,1.39,a);
col*=.65+.35*smoothstep(4.,9.,abs(dot(p-vec2(295.9,116.45),vec2(.252,.968))));
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`})
for(let j=1;j<canal.length;j++){
let [a,b]=canal[j-1],[x,z]=canal[j],dx=x-a,dz=z-b
let geom=new T.BufferGeometry()
geom.setAttribute('position',new T.Float32BufferAttribute([a-5.8,.045,b,a+5.8,.045,b,x-5.8,.045,z,x+5.8,.045,z],3));geom.setIndex([0,1,2,1,3,2]);district.add(new T.Mesh(geom,water))
let o=axis((x+a)/2,(z+b)/2,-Math.atan2(dz,dx)),l=Math.hypot(dx,dz)
for(let side of [-1,1]){
let edge=axis((x+a)/2+side*5.8,(z+b)/2,-Math.atan2(dz,dx))
box(edge,0,.28,0,l+.15,.55,.48,concrete)
box(edge,0,.61,0,l+.18,.14,.62,white)
if(Math.abs(lateral(edge.position.x,edge.position.z))>10){
for(let h of [.91,1.19])box(edge,0,h,0,l,.048,.066,iron)
for(let k=-l/2;k<l/2;k+=1.7)box(edge,k,.96,0,.092,.7,.092,iron)}
}}
const pole=new T.CylinderGeometry(.053,.095,1,16)
for(let [x,z] of [[311,32],[307,63],[323,83],[315,103],[333,112],[314,118],[274,129],[254,119]]){
let o=axis(x,z,.25)
box(o,0,3.1,0,1,6.2,1,iron,0,pole)
box(o,.71,6.24,0,1.56,.09,.1,iron,.18)
box(o,1.5,6.35,0,1,.16,.48,white)}
function streetSign(x,z,str,rot){
let o=axis(x,z,rot)
box(o,0,1.8,0,1,3.6,1,iron,0,pole)
let map=tex(768,192,c=>{c.fillStyle='#fafafa';c.fillRect(0,0,768,192);c.fillStyle='#126193';c.fillRect(6,6,756,180);c.fillStyle='white';c.textAlign='center';c.font='bold 106px sans-serif';c.fillText(str,384,133)})
box(o,0,3.53,0,4,.99,.08,new T.MeshBasicMaterial({map}))}
streetSign(316,103,'祝 家 港 路',Math.PI+.24)
streetSign(329,101,'周 市 路',-1.34)
streetSign(309,106.9,'咸 塘 港',Math.PI/2+.25)

// Batch repeated railings and masonry by material.
district.updateMatrixWorld(true)
let batches=new Map()
district.traverse(o=>{if(o.geometry!==cube)return
if(!batches.has(o.material))batches.set(o.material,[])
batches.get(o.material).push(o)})
for(let [mat,items] of batches){
if(items.length<3)continue
let mesh=new T.InstancedMesh(cube,mat,items.length);mesh.castShadow=mesh.receiveShadow=true
items.forEach((item,i)=>{mesh.setMatrixAt(i,item.matrixWorld);item.removeFromParent()});district.add(mesh)}
let blocks=batch(120000,null),towers=batch(85000,tex(1024,256,c=>{c.scale(4,4);
c.fillStyle='#fffaf2';c.fillRect(0,0,256,64)
for(let i=0;i<64;i+=3){c.fillStyle='#ebe6e0';c.fillRect(0,i,256,.44)}
for(let i=0;i<4;i++){
let x=i*64+12
c.fillStyle='#ae9f96';c.fillRect(x-2,9,44,38)
c.fillStyle='#fefefe';c.fillRect(x,11,40,36)
for(let j=0;j<3;j++){c.fillStyle=(i+j)%5?'#406084':'#ffcc88';c.fillRect(x+2+j*13,13,11,31);c.fillStyle='#243750';c.fillRect(x+2+j*13,13,11,6)}
c.fillStyle='#b7ada4';c.fillRect(x-3,47,46,3)}
c.fillStyle='#e2dcd5';c.fillRect(0,61,256,3)
})),groups=[],cars=[],trees=[],signs=[]
function group(x,z,r,type){let g={x,z,r,type,parts:[],alive:true};groups.push(g);return g}
function part(g,x,y,z,w,h,d,col,m=blocks,ang=0){
let i=m.count++;obj.position.set(g.x+x,y,g.z+z);obj.scale.set(w,h,d);obj.rotation.set(0,ang,0);obj.updateMatrix();m.setMatrixAt(i,obj.matrix);m.setColorAt(i,color.set(col))
let box=new T.Box3().setFromCenterAndSize(obj.position,obj.scale)
g.parts.push({i,m,box,pos:obj.position.clone(),col,alive:true})}
function tower(x,z,w,d,num,mall=false,style=-1){
let g=group(x,z,Math.hypot(w,d)/2,'楼')
g.spec={w,d,num,style,mall};let tint=pick([0x9caec9,0xd3ac9b,0x8996bc,0xe9caca,0xa9a7be])
if(style>=0)tint=[0xe4ceb5,0xe2c9ab,0xf1d2a8,0xdcc7b2,0xd6b799,0xe4bea8,0xefdcc0,0xe6cdb9][style]
for(let i=0;i<num;i++)part(g,0,1.8+i*3.6,0,w,3.6,d,mall?0xffdbc3:tint,towers)
part(g,0,num*3.6+.32,0,w+.6,.65,d+.6,0x414a62)
if(num>7||mall)part(g,0,num*3.6+1.45,0,w*.36,2,d*.42,0x718097)
part(g,0,3,0,w+.4,.68,d+.4,pick([0x785144,0x49576a,0x937258]))
return g}
function label(g,str,x,y,z,width,bg,rot=-Math.PI/2){
let m=new T.Mesh(new T.PlaneGeometry(width,width*.24),new T.MeshBasicMaterial({map:tex(768,184,c=>{c.fillStyle=bg;c.fillRect(0,0,768,184);c.fillStyle='white';c.textAlign='center';c.font='900 106px sans-serif';c.fillText(str,384,130,730)}),side:T.DoubleSide}))
m.position.set(x,y,z);m.rotation.y=rot;m.material.polygonOffset=true;m.material.polygonOffsetFactor=-2;S.add(m);g.sign=m;signs.push(m);m.userData.owner=g}
let mall=tower(38,-28,39,24,4,true)
label(mall,'万 达 广 场',18.25,11,-28,22,'#c63234')
let station=group(12,-14,4,'站');part(station,0,1.7,0,5,3.4,7,0x274463);part(station,0,3.6,0,5.5,.4,7.6,0xffb728)
label(station,'18  周浦站',9.43,3,-14,7,'#b77919')
function dist(s,x,z){let t=Math.max(0,Math.min(1,((x-s.a)*s.dx+(z-s.b)*s.dz)/s.l**2));return Math.hypot(s.a+t*s.dx-x,s.b+t*s.dz-z)}
const places=[
['绿地景汇佳苑','横桥路',1590,2085,0,1,'#217061',10],
['明天华城','繁荣路',1990,2360,0,1,'#9e5234',13],
['美林小城','沪南公路',1010,1210,-1,0,'#375786',7],
['荣浦印务','康沈公路',1880,1080,1,0,'#c43324',2],
['东南二村','周市路',2420,1590,-1,0,'#925236',5],
['金田花园','周东路',2940,1480,1,0,'#a07924',6],
['文馨园','川周公路',2380,545,0,1,'#426e76',6],
['丽都苑','周市路',2240,1050,1,0,'#764777',8]
].map(([name,road,x,z,u,v,bg,h],i)=>{
x=(x-1030)*.22;z=(z-1400)*.22
let seg=lines.filter(s=>s.n===road).sort((a,b)=>dist(a,x,z)-dist(b,x,z))[0]
if(seg&&dist(seg,x,z)<28){
let t=Math.max(0,Math.min(1,((x-seg.a)*seg.dx+(z-seg.b)*seg.dz)/seg.l**2))
x=seg.a+t*seg.dx;z=seg.b+t*seg.dz}
return {name,road,x,z,u,v,bg,h,i}})
function reserved(x,z,r=0){return places.some(p=>{
let a=x-p.x,b=z-p.z,t=a*p.u+b*p.v
return t>-5-r&&t<(p.i===3?30:55)+r&&Math.abs(a*p.v-b*p.u)<(p.i===3?14:26)+r})}
let used=new Set()
function car(x,z,ang){
let g=group(x,z,2.8,'车'),col=pick([0xff5023,0xffb51d,0x18c6db,0xecebea])
function piece(a,y,b,w,h,d,c){part(g,a*Math.cos(ang)+b*Math.sin(ang),y,b*Math.cos(ang)-a*Math.sin(ang),w,h,d,c,blocks,ang)}
piece(0,.76,0,4.6,1,2,col);piece(0,1.49,0,2.65,.72,1.88,0x203451);piece(.22,1.85,0,2.35,.095,1.65,col)
for(let a of [-1.5,1.5])for(let b of [-1,1])piece(a,.46,b,.85,.87,.32,0x171b29)
for(let b of [-.98,.98]){
piece(0,1.49,b,.13,.72,.06,col);piece(1.27,1.49,b,.11,.72,.06,col)
piece(-1.12,1.3,b*1.16,.34,.15,.28,col)}
piece(-2.32,.63,0,.07,.24,1.1,0x1b2633)
piece(2.32,.7,0,.055,.22,.62,0x3564af)
for(let b of [-.68,.68])piece(2.32,.98,b,.08,.22,.51,0xcc1924)
for(let b of [-.67,.67])piece(-2.31,.94,b,.09,.3,.47,0xfff9bb)}
function tree(x,z){let g=group(x,z,1.3,'树');part(g,0,2,0,.5,4,.5,0x734147);part(g,0,4.65,0,3,2.8,3,pick([0x619044,0x477348,0x889f49]));part(g,0,6,0,2,1.3,2,0x72974a)}
car(14,4,-.02);car(29,-9,.15)
for(let s of lines){
if(s.n||s.w<7)continue
for(let t=0;t<s.l;t+=16){
let u=s.dx/s.l,v=s.dz/s.l,x=s.a+t*u,z=s.b+t*v,key=Math.round(x/13)+','+Math.round(z/13)
if(corridor(x,z,3)||reserved(x,z,5)||used.has(key)||Math.hypot(x,z)<34)continue
used.add(key)
if(rand()<.28)car(x-v*2,z+u*2,-Math.atan2(v,u))
if(rand()<.65)tree(x+v*(s.w/2+1),z-u*(s.w/2+1))
}}
let roadmask=surface.image.getContext('2d').getImageData(0,0,4096,2780).data
for(let x=-660;x<2040;x+=23)for(let z=-730;z<1060;z+=23){
if(corridor(x,z,11)||Math.hypot(x,z)<24||reserved(x,z,11)||(x>6&&x<71&&z<0&&z>-51)||rand()<.24)continue
let ok=true,near=false
for(let a of [-8,0,8])for(let b of [-8,0,8]){
let i=4*(Math.floor((z+b-Z)*2780/H)*4096+Math.floor((x+a-X)*4096/W))
if(roadmask[i]!=119)ok=false}
if(ok)tower(x,z,11+rand()*6,10+rand()*7,2+Math.floor(rand()**2*9))
}
for(let {x,z,u,v,name,bg,h,i} of places){
let shop=i===3,rot=Math.atan2(-u,-v)
let at=(a,b)=>[x+a*u+b*v,z+a*v-b*u]
if(!shop){
let [gx,gz]=at(i===4?8:12,0),gate=group(gx,gz,23,'门')
for(let side of [-1,1]){
part(gate,side*7*v,2.6,-side*7*u,1.4,5.2,1.4,0xffdbad)
part(gate,side*7*v,5.4,-side*7*u,1.75,.4,1.75,bg)
if(!shop){
if(i!==4)tree(...at(16,side*10));if(i!==4)tree(...at(23,side*10))
function post(t,y,w,h,d,c){part(gate,side*t*v,y,-side*t*u,u?d:w,h,u?w:d,c)}
post(7,.52,1.87,1.04,1.85,0x494853)
post(7,3.1,1.63,.19,1.66,0xdab375)
post(7,5.77,.96,.47,.96,0xffeaab)
for(let k=0;k<26;k++)post(8+k*.55,1.2,.083,2.36,.11,0x253947)
for(let y of [.38,2.16])post(15,y,14.6,.11,.14,0x303940)
post(15,.22,14.6,.44,.56,0x928983)
}
}
part(gate,0,5,0,u?1.4:15,2.9,u?15:1.4,bg)
label(gate,name,gx-u*.79,5,gz-v*.79,12,bg,rot)
let back=new T.Mesh(gate.sign.geometry,gate.sign.material);back.position.set(gx+u*.79,5,gz+v*.79);back.rotation.y=rot+Math.PI;S.add(back)
gate.sign.material.side=T.FrontSide
}
if(shop){
let g=tower(...at(22,0),13,21,h,false,3)
streetSign(x+9,z+6,'荣浦印务',-Math.PI/2)
for(let k=-4;k<=4;k++){
part(g,-6.56,1.42,k*2.22,.12,2.8,2.14,0x284461)
part(g,-6.7,1.42,k*2.22+1.07,.19,2.8,.1,0xccc5bd)}
part(g,-7.25,3.19,0,1.6,.22,20.5,0x973822)
label(g,'荣 浦 印 务',g.x-6.65,4.7,g.z,12,'#ab3926')
for(let j=-2;j<=2;j++)part(g,-6.7,2.85,j*3,.5,.22,3,['#099bd7','#e01983','#ffdc22','#202433','#fff'][j+2])
}else{
let layouts=[
[[23,-16,18],[25,16,21],[46,-16,21],[46,16,18]],
[[23,-16,6],[23,16,6],[45,-15,16],[43,16,18]],
[[24,-16,6],[25,16,6],[45,-15,11],[44,15,6]],[],
[[15,-15,5],[12,19,5],[8,36,5]],
[[23,-17,6],[25,16,6],[45,-17,6],[45,16,6]],
[[23,-16,6],[27,16,6],[45,-16,6]],
[[25,-16,6],[22,16,6],[45,16,6],[45,-16,6]]]
for(let [a,b,f] of layouts[i]){
let width=i===4?11:f>7?14:18
tower(...at(a,b),width,11,f,false,i)
}
car(...at(i===4?17:31,i===4?6:4),u?0:Math.PI/2)
}
}
for(let [x,z] of [[313,36],[315,49],[320,68],[324,87],[309,82],[311,93],[302,89],[299,79],[285,96],[281,83],[286,127],[289,142],[315,138],[315,149],[317,162],[280,137],[280,108],[342,110],[341,92]])tree(x,z)
roadmask=null
function bevel(radius){
let geo=new T.BoxGeometry(1,1,1,5,5,5),pos=geo.attributes.position,norm=geo.attributes.normal
for(let i=0;i<pos.count;i++){
let v=new V().fromBufferAttribute(pos,i)
for(let a of ['x','y','z']){
let f=Math.abs(v[a])
v[a]=Math.sign(v[a])*(f>.4?.5:f>.2?.5-radius*.45:.5-radius)}
let core=v.clone().clampScalar(radius-.5,.5-radius),n=v.sub(core).normalize()
core.addScaledVector(n,radius);pos.setXYZ(i,core.x,core.y,core.z);norm.setXYZ(i,n.x,n.y,n.z)}
return geo}
const rounded=bevel(.18)
let orange=0xff5615,dark=0x16243a,metal=0xb2c4d6,glow=0x6dffff
function detail(parent,x,y,z,w,h,d,col,geo=rounded){
let o=new T.Mesh(geo,col===glow||col===0xff3211?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,roughness:.55,metalness:.22}));parent.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);return o}
let drones=[]
function drone(){let o=new T.Group();S.add(o);drones.push(o)}
let gun=new T.Group();C.add(gun);gun.position.set(.32,-.32,-.59);gun.rotation.y=.13;gun.scale.setScalar(.54)
detail(gun,0,0,0,.29,.27,.64,dark);detail(gun,0,.02,-.36,.24,.2,.55,metal)
for(let i=0;i<5;i++)detail(gun,0,.02,-.23-.08*i,.265,.23,.044,i%2?glow:dark)
detail(gun,0,.12,.07,.275,.092,.39,orange);detail(gun,0,.174,.08,.15,.025,.24,dark)
for(let i=0;i<4;i++)detail(gun,0,.19,.02+i*.045,.1,.009,.02,glow)
for(let i of [-1,1])detail(gun,i*.15,0,0,.05,.21,.53,orange)
let flash=detail(gun,0,0,-.72,.25,.25,.32,glow,new T.OctahedronGeometry())
let particles=[],sparks=Array.from({length:220},()=>{let m=detail(S,0,0,0,1,1,1,orange);m.visible=false;return m}),si=0
function burst(p,col,n=12){
for(let j=0;j<n;j++){let m=sparks[si++%sparks.length];m.visible=true;m.position.copy(p);m.material.color.set(j%3?col:0xffbf18);m.scale.setScalar(.07+Math.random()*.42);m.v=new V(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(16);m.life=.36+Math.random()*.56}}
let playing=false,started=false,kills=0,total=0,keys={},yaw=-1.4,pitch=.04,vy=0,shot=0,holding=false,sound=true,ac,nearby=[],stick=[0,0],clock=0
C.position.set(-4,2.5,1)
for(let i=0;i<4;i++)drone()
const trim=batch(42000,null),roof=batch(1800,null)
let wedge=new T.Shape()
wedge.moveTo(-.5,0);wedge.lineTo(0,1);wedge.lineTo(.5,0);wedge.closePath()
roof.geometry=new T.ExtrudeGeometry(wedge,{depth:1,bevelEnabled:false}).translate(0,0,-.5).rotateY(Math.PI/2)
function facade(g){
const {w,d,num,style,mall}=g.spec
let range=Math.hypot(g.x-C.position.x,g.z-C.position.z)
if(range>145)return
let fine=range<55,mid=range<90,low=num<=7&&!mall&&style!==3
let stone=0xe5d8c4,rail=0x3a4956,glass=0x426985,base=style===4?0x904934:0x686161
function add(x,y,z,a,b,c,col,m=trim){
if(m.count>=m.instanceMatrix.count)return
obj.position.set(g.x+x,y,g.z+z);obj.rotation.set(0,0,0);obj.scale.set(a,b,c);obj.updateMatrix()
m.setMatrixAt(m.count,obj.matrix);m.setColorAt(m.count++,color.set(col))}
let floors=g.parts.filter(p=>p.alive&&p.m===towers),top=3.6*floors.length
if(g.parts[num].alive){
if(low){
add(0,top+.62,0,w+.95,2.35,d+1,[0x934c40,0x5d6771,0x854b38][Math.abs(style)%3],roof)
add(0,top+2.95,0,w+1,.2,.24,base)
if(fine)for(let side of [-1,1])for(let j=1;j<10;j++)add(0,top+.72+j*.233,side*(d+1)*.5*(1-j/10),w+.96,.1,.17,0x703e34)
}else{
for(let side of [-1,1]){add(0,top+.83,side*d/2,w+.4,.82,.22,stone);add(side*w/2,top+.83,0,.24,.82,d,stone)}
add(-w*.22,top+1.55,0,.12,3,.12,rail)}
}
if(!mid)return
for(let q of floors){
let y=q.pos.y-1.8
for(let side of [-1,1]){
let x=side*w*.25
add(x,y+1.6,d/2+.45,w*.26,3.2,.94,glass)
add(x,y+.35,d/2+.76,w*.29,.35,1.62,stone)
add(x,y+1,d/2+1.48,w*.28,1,.13,low?base:glass)
add(x,y+1.55,d/2+1.48,w*.29,.11,.16,rail)
for(let edge of [-1,1])add(side*(w/2-.2),y+1.8,edge*d*.49,.54,3.6,.58,low?stone:base)
for(let k of [-1,1]){
add(side*(w/2+.12),y+.85,k*d*.25,.33,.18,d*.21,stone)
add(side*(w/2+.05),y+2.87,k*d*.25,.19,.1,d*.2,stone)}
if(fine){
for(let k=-2;k<=2;k++)add(x+k*w*.06,y+2,d/2+.95,.07,2.48,.1,stone)
for(let j of [-1,1]){
add(x+j*w*.137,y+1.8,d/2+.8,.15,3.6,1.5,stone)
add(x,y+.83,j*(d/2+.12),w*.18,.14,.33,stone)}
add(side*(w/2+.29),y+1.15,0,.62,.7,1.15,0xc2bcb0)
add(side*(w/2+.62),y+1.15,0,.04,.49,.75,rail)
add(side*(w/2+.11),y+1.8,-d*.41,.13,3.62,.13,0xbab2aa)
}}
add(0,y+1.8,-d/2-.65,w*.19,3.61,1.35,base)
add(0,y+1.82,-d/2-1.35,w*.12,1.7,.08,glass)}
for(let side of [-1,1]){
add(0,1.33,side*(d/2+1.41),2.3,2.7,.15,rail)
add(0,2.88,side*(d/2+1.42),3.5,.26,2.7,stone)
for(let j of [-1,1])add(j*.53,1.5,side*(d/2+1.52),.91,1.9,.1,glass)
for(let j=0;j<3;j++)add(0,.08+j*.15,side*(d/2+1.96-j*.23),3.1,.16,1.3-j*.25,base)
}
}
const foliage=batch(12000,null)
foliage.geometry=new T.SphereGeometry(.67,14,10)
let leaves=tex(512,512,c=>{
for(let j=0;j<2200;j++){
let x=Math.random()*512,y=Math.random()*512
c.fillStyle='hsl(79,18%,'+(45+Math.random()*54)+'%)'
c.beginPath();c.ellipse(x,y,7+Math.random()*10,3+Math.random()*4,Math.random()*Math.PI,0,7);c.fill()}})
foliage.material.map=leaves;foliage.material.alphaTest=.43;foliage.material.side=T.DoubleSide
const trunks=batch(4000,null);trunks.geometry=new T.CylinderGeometry(.27,.55,1,10)
const bodies=batch(2000,null),cabins=batch(2000,null)
bodies.geometry=bevel(.22);cabins.geometry=bevel(.17)
let cp=cabins.geometry.attributes.position
for(let i=0;i<cp.count;i++){let t=cp.getY(i)+.5;cp.setX(i,cp.getX(i)*(1.27-t*.4)+.09*t);cp.setZ(i,cp.getZ(i)*(1-.12*t))}
cabins.geometry.computeVertexNormals()
const tires=batch(8000,null)
tires.geometry=new T.CylinderGeometry(.5,.5,1,12).rotateX(Math.PI/2)
function props(g){
for(let p of g.parts){
let b=p.box.getSize(new V())
let mesh=g.type==='树'?(b.x>1?foliage:trunks):g.type==='车'&&b.z===.32?tires:null
if(g.type==='车'&&Math.abs(b.z-.32)<.001)mesh=tires
if(g.type==='车'&&Math.hypot(g.x-C.position.x,g.z-C.position.z)<95){
if(b.x>4)mesh=bodies
else if(b.x>2.5&&b.y>.5)mesh=cabins}
if(!mesh){p.alt=false;continue}
p.alt=true;let j=mesh.count++
p.m.getMatrixAt(p.i,obj.matrix);mesh.setMatrixAt(j,obj.matrix);mesh.setColorAt(j,color.set(p.col))
if(mesh===foliage&&Math.hypot(g.x-C.position.x,g.z-C.position.z)<90){
for(let k=0;k<7;k++){let a=k*2.4+p.i
obj.position.copy(p.pos).add(new V(Math.cos(a)*b.x*.41,Math.sin(a*3)*.72,Math.sin(a)*b.x*.41))
obj.scale.setScalar(b.x*(.46+k*.036));obj.rotation.set(a,k,a*.4);obj.updateMatrix()
mesh.setMatrixAt(mesh.count,obj.matrix);mesh.setColorAt(mesh.count++,color.set(p.col).multiplyScalar(.86+.08*k))}}
}
}
let lastCenter=new V(9999,0,0)
for(let m of [blocks,towers]){S.remove(m);m.localBatch=batch(16000,m.material.map)}
function refresh(force=false){
if(!force&&lastCenter.distanceTo(C.position)<10)return
lastCenter.copy(C.position)
light.position.copy(C.position).add(new V(49,75,38));light.target.position.copy(C.position);R.shadowMap.needsUpdate=true
nearby=groups.filter(g=>g.alive&&(g.x-C.position.x)**2+(g.z-C.position.z)**2<270**2)
trim.count=roof.count=foliage.count=trunks.count=cabins.count=bodies.count=tires.count=0
nearby.sort((a,b)=>(a.x-C.position.x)**2+(a.z-C.position.z)**2-(b.x-C.position.x)**2-(b.z-C.position.z)**2)
for(let g of nearby)if(g.spec)facade(g);else if(g.type==="树"||g.type==="车")props(g)
for(let m of [trim,roof,foliage,trunks,cabins,bodies,tires]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
for(let m of [blocks,towers])m.localBatch.count=0
for(let g of nearby)for(let p of g.parts)if(p.alive&&!p.alt){
let m=p.m,b=m.localBatch,i=b.count++
m.getMatrixAt(p.i,obj.matrix);b.setMatrixAt(i,obj.matrix)
m.getColorAt(p.i,color);b.setColorAt(i,color)}
for(let m of [blocks,towers]){let b=m.localBatch;b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true}
}
refresh()
let ray=new T.Raycaster(),zero=new T.Vector2(),point=new V(),hide=new T.Matrix4().makeScale(0,0,0)
function removePart(p){if(!p.alive)return;p.alive=false;p.m.setMatrixAt(p.i,hide);p.m.instanceMatrix.needsUpdate=true;burst(p.pos,p.col,8)}
let bus,beat=0,foot=0,beatNo=0,meter,sampleBank=new Map(),soundPeak=0
function enableAudio(chime=true){
 if(!sound)return
 try{
 if(!ac||ac.state==='closed'){
 ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
 sampleBank.clear();bus=ac.createGain();meter=ac.createAnalyser();meter.fftSize=16384
 const limit=ac.createDynamicsCompressor();limit.threshold.value=-14;limit.ratio.value=8;limit.attack.value=.001
 bus.connect(limit)
 let soft=ac.createWaveShaper();soft.curve=Float32Array.from({length:4097},(_,i)=>Math.tanh((i/2048-1)*1.16))
 limit.connect(soft);soft.connect(meter);meter.connect(ac.destination)
 }
 bus.gain.value=.78
 ac.resume().then(()=>{if(sound&&chime){tone(510,740,.24,.27);tone(960,1050,.29,.22,'sine',.13)}}).catch(audioError)
 }catch(e){audioError()}
}
function audioError(){$('audio').textContent='音频未启用 · 重试';sound=false}
function tone(f,end,len,vol,type='sine',delay=0){
 if(!sound||!bus)return
 if(ac.state!=='running')ac.resume().catch(audioError)
 const key=[f,end,len,vol,type].join('/')
 let buffer=sampleBank.get(key)
 if(!buffer){
 let rate=ac.sampleRate,n=Math.ceil(len*rate);buffer=ac.createBuffer(1,n,rate)
 let a=buffer.getChannelData(0),phase=0,noise=0
 for(let i=0;i<n;i++){
 let t=i/n,hz=f*Math.pow(end/f,t)
 phase=(phase+hz/rate)%1
 let value=Math.sin(phase*Math.PI*2)
 if(type==='noise'){noise+=(Math.random()*2-1-noise)*(1-Math.exp(-6.28*hz/rate));value=noise*1.9}
 if(type==='triangle')value=1-4*Math.abs(phase-.5)
 if(type==='sawtooth')value=phase*2-1
 a[i]=vol*value*Math.min(1,i/(rate*.003))*Math.pow(1-t,2.4)
 }
 sampleBank.set(key,buffer)
 }
 let node=ac.createBufferSource();node.buffer=buffer;node.connect(bus)
 node.onended=()=>node.disconnect()
 node.start(delay?ac.currentTime+delay:0)
}
function fireSound(){
 tone(215,43,.19,.49);tone(4700,160,.17,.47,'noise');tone(1150,150,.145,.17,'triangle')
}
function impactSound(){
 tone(1450,610,.19,.28,'triangle');tone(3700,320,.21,.38,'noise');tone(245,70,.23,.34)
}
function testAudio(){
 sound=true;$('audio').textContent='声音　开';enableAudio(false)
 if(!bus)return
 fireSound();setTimeout(impactSound,330);setTimeout(()=>boom(.65),720)
 const data=new Float32Array(meter.fftSize);let peak=0
 $('listen').textContent='试听中…'
 let timer=setInterval(()=>{meter.getFloatTimeDomainData(data);for(let x of data)peak=Math.max(peak,Math.abs(x))},22)
 setTimeout(()=>{clearInterval(timer);$('listen').textContent=peak>.001?'已测到音频 · 重听':'未测到声音 · 重试'},1500)
}
$('listen').onclick=testAudio
function boom(v=1){tone(152,26,.42,.65*v);tone(2900,80,.57,.63*v,'noise')}
function soundtrack(dt){
 beat-=dt;foot-=dt
 if(beat<=0){
 let n=beatNo++%16;beat=free?.39:.275
 let base=[110,130.81,98,146.83][n>>2]
 if(!(n%4))tone(base,base,.88,.09,'triangle')
 if(n%2===0)tone(115,38,.14,free?.04:.16)
 if(n%4===2)tone(3500,750,.12,.065,'noise')
 if([0,3,6,9,10,14].includes(n))tone(base*4,base*4,.33,.06)
 }
 if(foot<0&&(keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD||stick[0]||stick[1])&&C.position.y<heightAt(C.position.x,C.position.z)+2.26){
 foot=.265;tone(670,130,.14,.22,'noise');tone(130,70,.1,.12)}
}
let free=false,wave=0,hp=100,maxHP=100,points=0,combo=0,comboTime=0,charge=0,down=0,goal=0,ended=false,choosing=false,damage=1,rate=.15,shake=0,red=0,marker=0,stun=0,hitStop=0,respawn=0,notice=0
const names=['小上海灯笼怪','咸塘港飞鱼','四色墨团','咸塘龙舟'],colors=[0xff552e,0x22edee,0xfd56c2,0xffbe23]
const ball=new T.SphereGeometry(.5,20,12),ringGeo=new T.TorusGeometry(.5,.036,8,40)
function sculpt(o,k){
 let a=new T.Group();o.add(a)
 function bit(x,y,z,w,h,d,c,geo=rounded){return detail(a,x,y,z,w,h,d,c,geo)}
 function orb(x,y,z,w,h,d,c){return bit(x,y,z,w,h,d,c,ball)}
 let c=colors[k],gold=0xffbe30
 if(k===0){
 orb(0,0,0,2.25,2,2,c)
 for(let j=0;j<8;j++){let t=j*Math.PI/4;bit(0,0,0,2.28,2.05,1,gold,ringGeo).rotation.y=t}
 for(let j of [-1,1])bit(0,j*.96,0,.9,.22,.9,gold)
 for(let j=-1;j<=1;j++)bit(j*.18,-1.37,0,.09,.7,.09,c)
 }else if(k===1){
 orb(0,0,0,1.7,1.58,3,0x128fba)
 for(let j of [-1,1]){
 bit(j*1.13,0,-.17,1.6,.21,1.1,c,new T.OctahedronGeometry(.65)).rotation.z=j*.3
 bit(0,j*.47,-1.58,.35,1,.62,c).rotation.x=-j*.56}
 bit(0,.8,-.23,.16,.76,.77,c).rotation.x=-.42
 }else if(k===2){
 orb(0,0,0,2,1.87,2,0x371d54)
 for(let j=0;j<4;j++){
 let t=j*1.57;orb(Math.cos(t)*1.1,Math.sin(t)*1.1,0,.85,.85,.96,[0x1cecff,c,gold,0x30283a][j])}
 for(let j=-2;j<3;j++)orb(j*.32,-.84,0,.3,.6+.58*Math.abs(Math.sin(j+1)),.4,c)
 }else{
 orb(0,0,-.5,2.4,1.9,4,0xb53420)
 bit(0,-.45,.99,1.9,.62,1.8,gold)
 for(let j of [-1,1]){
 bit(j*.66,1.08,-.3,.2,1.36,.25,gold).rotation.z=-j*.44
 bit(j*.92,.42,.76,1.07,.19,.54,gold).rotation.z=j*.43
 for(let h=0;h<4;h++)bit(j*1.36,-.26,-h*.64,1.38,.15,.28,gold).rotation.z=j*.56}
 for(let h=0;h<4;h++)orb(0,.46,-1.6-h*.76,1.3-h*.2,1.3-h*.2,1.3,gold)
 }
 for(let j of [-1,1]){
 let z=k===3?1.49:k===1?1.37:1
orb(j*.36,.17,z,.56,.52,.43,dark);orb(j*.36,.18,z+.2,.24,.23,.14,glow)
if(k===3){
 bit(j*.43,.46,1.63,.86,.14,.21,gold).rotation.z=j*.3
 orb(j*.45,-.31,1.88,.21,.12,.09,dark)
 bit(j*.85,-.68,1.68,.12,.52,.14,0xfff4d9).rotation.z=j*.3
 bit(j*.86,1.17,-.2,.57,.15,.18,gold).rotation.z=j*.38
 bit(j*1.37,-.23,1.58,1.07,.05,.06,gold).rotation.z=j*.12
}}
 return a
}
const bolts=[],blast=detail(S,0,0,0,1,1,1,glow,ringGeo)
blast.visible=false
function prepare(o){
 o.clear()
 let u=o.userData={models:names.map((_,i)=>sculpt(o,i)),base:new V(),active:false}
 u.hpLine=detail(o,0,1.96,0,2,.1,.12,glow)
 u.warn=detail(o,0,0,1.52,2,2,2,0xff3211,ringGeo)
 o.visible=false
}
for(let o of drones)prepare(o)
for(let i=0;i<42;i++){
 let b=detail(S,0,0,0,.66,.66,.66,0xff3211,ball);b.visible=false;b.v=new V();bolts.push(b)
 let ring=detail(b,0,0,0,1.65,1.65,1.65,glow,ringGeo)
}
const viewRay=new T.Ray(),vec=new V()
function obstruct(a,b){
 let len=a.distanceTo(b);viewRay.set(a,vec.subVectors(b,a).normalize())
 for(let g of nearby){
 if(!g.alive||Math.abs(g.x-a.x)>len+g.r||Math.abs(g.z-a.z)>len+g.r)continue
 for(let p of g.parts)if(p.alive&&viewRay.intersectBox(p.box,tmp)&&tmp.distanceTo(a)<len-.05)return true}
 return false
}
const tmp=new V()
const checkpoints=[
 {name:'东南二村',x:places[4].x,z:places[4].z,r:9,yaw:-2.91},
 {name:'周市路',x:315,z:75,r:7,yaw:-2.91},
 {name:'祝家港路口',x:323,z:108.7,r:7,yaw:1.83},
 {name:'咸塘港桥面',x:303,z:114.6,r:4.6,yaw:1.83}]
let marching=false
const beacon=new T.Group();S.add(beacon);beacon.visible=false
let circle=new T.Mesh(new T.RingGeometry(2.6,2.85,64),new T.MeshBasicMaterial({color:0x15ffdb,side:T.DoubleSide}))
circle.rotation.x=-Math.PI/2;beacon.add(circle)
let flag=new T.Mesh(new T.ConeGeometry(.7,1.1,6),new T.MeshBasicMaterial({color:0x14ffcc}))
flag.rotation.z=Math.PI;beacon.add(flag)
function here(){return checkpoints[Math.max(0,wave-1)]}
function stageDistance(){let a=here();return Math.hypot(C.position.x-a.x,C.position.z-a.z)}
function inZone(){
 if(free)return true
 if(marching)return false
 if(wave===4)return Math.abs(span(C.position.x,C.position.z))<=10&&Math.abs(lateral(C.position.x,C.position.z))<6
 return stageDistance()<17
}
function navigate(){
 let a=here();marching=true;clearField();respawn=Infinity;down=0;stun=0;blast.visible=false
 beacon.position.set(a.x,heightAt(a.x,a.z)+.12,a.z);beacon.visible=true
 yaw=Math.atan2(C.position.x-a.x,C.position.z-a.z);pitch=.02
 tell('进入青色光圈，前往'+a.name,1.7);next=0
}
function guide(){
 let a=here(),dx=a.x-C.position.x,dz=a.z-C.position.z,d=stageDistance()
 let delta=yaw-Math.atan2(-dx,-dz)
 $('stat').innerHTML='<span style="display:inline-block;transform:rotate('+delta+'rad)">⬆</span>　'+(marching?'前往':'返回')+a.name+'　<b>'+Math.ceil(d)+' m</b>'
 flag.position.y=2.5+Math.sin(clock*3)*.3
 if(marching&&d<=a.r&&(wave!==4||Math.abs(span(C.position.x,C.position.z))<10)){
 marching=false;beacon.visible=false;yaw=a.yaw;pitch=.14;begin();next=0
 }
}

function placeEnemy(o,front=false){
 let u=o.userData,p=C.position
 if(!free&&wave===4){
 u.base.set(290,6.45,118);o.position.copy(u.base);u.timer=2.2;u.phase=0;u.hidden=0;return}
 for(let j=0;j<28;j++){
 let angle=free?yaw+(Math.random()-.5)*(front?1.28:5.9):here().yaw+(Math.random()-.5)*(j<20?.95:3),r=free?10+Math.random()*15:8+Math.random()*10
 u.base.set(p.x-r*Math.sin(angle),p.y+1.8+Math.random()*4,p.z-r*Math.cos(angle))
 if(!obstruct(p,u.base)&&!drones.some(q=>q!==o&&q.visible&&q.position.distanceTo(u.base)<4))break
 if(j===27)u.base.copy(p).add(new V(0,6,-2))
 }
 o.position.copy(u.base);u.timer=2+Math.random()*2.4;u.phase=Math.random()*6;u.hidden=0
}
function summon(o,front=false){
 let u=o.userData,k=wave===4&&!free?3:Math.random()<.42?(Math.abs(bank(C.position.x,C.position.z))<32?1:C.position.distanceTo(new V(places[3].x,2,places[3].z))<45?2:0):Math.floor(Math.random()*3)
 u.kind=k;u.hp=u.max=[2,2,3,32][k];u.radius=k===3?2.8:1.26;u.flash=0
 u.models.forEach((m,i)=>m.visible=i===k);o.scale.setScalar(k===3?1.95:1);o.visible=true;u.warn.visible=false;u.hpLine.scale.x=2;placeEnemy(o,front)
}
function tell(msg,time=2){$('msg').textContent=msg;notice=time}
function clearField(){for(let o of drones)o.visible=false;for(let b of bolts)b.visible=false}
function begin(){
 clearField();down=0;goal=free?Infinity:[5,8,11,1][wave-1];respawn=.95
 let count=free?3:wave===4?1:wave+1
 for(let i=0;i<count;i++)summon(drones[i],i===0)
 tell(free?'自由探索 · 敌人不会反击':wave===4?'首领出现 · 咸塘龙舟':'第 '+wave+' 波 · 躲开红色光球',2.7)
}
function feedback(kill){
 impactSound()
 marker=kill?.23:.12;shake=kill?.046:.018;hitStop=kill?.052:.018
 $('cross').textContent='×';$('cross').style.color=kill?'#ffcf30':'#fff'
 tone(kill?880:530,kill?1470:720,.12,.25,'triangle')
}
function hurt(o,n){
 if(!inZone())return
 let u=o.userData;u.hp-=n;u.flash=.1;feedback(u.hp<=0);burst(o.position,colors[u.kind],u.hp<=0?32:7)
 u.hpLine.scale.x=Math.max(.01,2*u.hp/u.max)
 if(u.hp>0)return
 o.visible=false;boom(.76);kills++;down++;combo=comboTime>0?Math.min(8,combo+1):1;comboTime=3.6
 points+=100*combo;charge=Math.min(100,charge+20);hp=Math.min(maxHP,hp+3)
 tell(names[u.kind]+'  +'+100*combo+'　连击 ×'+combo,1.25)
 if(!free&&down===goal){
 clearField()
 if(wave===4){ended=true;pauseGame(true)}
 else{choosing=true;pauseGame();$('desc').textContent='第 '+wave+' 波完成 · 选一项强化，恢复 25 点生命'}
 }
}
function pulse(){
 if(!playing||!inZone())return
 if(charge<100){tell('再击败 '+Math.ceil((100-charge)/20)+' 个敌人充能',1);return}
 charge=0;stun=3;boom();blast.position.copy(C.position);blast.position.y-=1.4;blast.rotation.x=-Math.PI/2
 for(let b of bolts)b.visible=false
 for(let o of drones)if(o.visible)hurt(o,2)
 if(playing)tell('潮汐脉冲 · 全场冻结 3 秒')
}
function launch(o){
 let u=o.userData
 for(let j of (u.kind===3?[-.21,0,.21]:u.kind===2?[-.1,.1]:[0])){
 let b=bolts.find(b=>!b.visible);if(!b)return
 b.visible=true;b.position.copy(o.position);b.v.subVectors(C.position,o.position).normalize().applyAxisAngle(new V(0,1,0),j).multiplyScalar(u.kind===1?10:8);b.life=5}
 tone(640,105,.27,.2,'triangle')
}
function combat(dt){
 soundtrack(dt);stun-=dt;comboTime-=dt;respawn-=dt;red=Math.max(0,red-dt*1.9)
 if(!free&&!inZone()){guide();notice-=dt;$('msg').style.opacity=notice>0?1:0;$('danger').style.opacity=red;return}
 if(respawn<=0&&down+drones.filter(o=>o.visible).length<goal){
 let o=drones.find(o=>!o.visible);if(o)summon(o);respawn=1.05}
 blast.visible=stun>2.4;if(blast.visible)blast.scale.setScalar((3-stun)*95)
 for(let o of drones)if(o.visible){
 let u=o.userData,k=u.kind,p=C.position
 u.flash=Math.max(0,u.flash-dt)
 u.models[k].scale.setScalar(1+u.flash*1.25)
 u.hpLine.material.color.set(stun>0?0x55eeff:colors[k])
 let t=clock*(k===1?2.4:1.3)+u.phase
 if(stun<=0){
 o.position.copy(u.base);o.position.x+=Math.sin(t)*(k===1?3:1.2);o.position.y+=Math.cos(t)*.77;o.position.z+=Math.sin(t*.7)
 o.lookAt(p);o.rotateZ(.14*Math.sin(t));u.timer-=dt
 }
 let hidden=obstruct(o.position,p);u.hidden=hidden?u.hidden+dt:0
 if((free||wave!==4)&&(o.position.distanceTo(p)>40||u.hidden>2.1))placeEnemy(o,true)
 u.warn.visible=!free&&u.timer<.65&&stun<=0
 if(u.warn.visible&&!u.warned){tone(420,780,.19,.09);u.warned=true}
 if(!u.warn.visible)u.warned=false
 if(u.warn.visible)u.warn.scale.setScalar(2.2+u.timer*2)
 if(!free&&u.timer<=0&&!hidden&&stun<=0){launch(o);u.timer=(k===3?1.45:4.3-wave*.34)+Math.random()*.72}
 }
 for(let b of bolts)if(b.visible){
 let prev=b.position.clone();b.position.addScaledVector(b.v,dt);b.life-=dt;b.lookAt(C.position)
 if(b.life<0||obstruct(prev,b.position)){b.visible=false;continue}
 if(b.position.distanceTo(C.position)<1){
 b.visible=false;if(red>.3)continue
 hp=Math.max(0,hp-12);comboTime=0;shake=.054;red=1;tone(240,46,.35,.47,'sawtooth')
 if(hp<=0){ended=true;pauseGame();break}
 }}
 $('danger').style.opacity=red
 $('life').textContent='生命 '+hp+' / '+maxHP+'　•　'+points+' 分'
 $('pulse').textContent='潮汐 '+(charge===100?'就绪':charge+'%')+' [E]'
 $('pulse').classList.toggle('ready',charge===100)
 notice-=dt;$('msg').style.opacity=notice>0?1:0
}

function shoot(){
shot=rate;shake=Math.max(.008,shake);fireSound();C.updateMatrixWorld();ray.setFromCamera(zero,C)
let dir=ray.ray.direction,range=dir.y<0?Math.min(190,-C.position.y/dir.y):190,target,piece
if(dir.y<0)for(let t=.15;t<range;t+=.18){
let x=C.position.x+t*dir.x,z=C.position.z+t*dir.z
if(C.position.y+t*dir.y<=heightAt(x,z)){range=t;break}}
for(let g of nearby){
if(!g.alive)continue
let dx=g.x-C.position.x,dz=g.z-C.position.z
if(Math.abs(dx*dir.z-dz*dir.x)>g.r+1)continue
for(let p of g.parts)if(p.alive&&ray.ray.intersectBox(p.box,point)){
let d=point.distanceTo(C.position);if(d<range){range=d;target=g;piece=p}}}
for(let o of drones)if(o.visible){
let d=ray.ray.intersectSphere(new T.Sphere(o.position,o.userData.radius),point)
if(d&&d.distanceTo(C.position)<range){range=d.distanceTo(C.position);target=o}}
let hit=ray.ray.at(range,new V())
if(target){
if(target.isGroup)hurt(target,damage)
else{
feedback(false);tone(target.type==='车'?1750:380,80,.195,.33,'noise')
let g=target;burst(hit,piece.col,18)
if(g.type==='门'&&g.sign){
 if(piece.box.getSize(tmp).y<2.5&&piece.box.getSize(tmp).x<16&&piece.pos.y<2.45){removePart(piece);refresh(true)}
 return}
removePart(piece)
if(g.sign&&g.type!=='门')g.sign.visible=false
if(g.type!=='楼'||!g.parts[0].alive||!g.parts.some(p=>p.alive&&p.m===towers)){
boom();shake=.04;g.parts.forEach(removePart);total++;g.alive=false}
else if(piece.m===towers){
for(let q of g.parts)if(q.alive&&q.pos.y>piece.pos.y){
q.pos.y-=3.6;q.box.translate(new V(0,-3.6,0))
q.m.getMatrixAt(q.i,obj.matrix);obj.matrix.elements[13]-=3.6;q.m.setMatrixAt(q.i,obj.matrix)}}
refresh(true)
}}
else if(range<190){hit.y=heightAt(hit.x,hit.z);if(Math.abs(bank(hit.x,hit.z))<5.8&&Math.abs(lateral(hit.x,hit.z))>6.5){burst(hit,0x87ceeb);return}burst(hit,0x454453);let mark=detail(S,hit.x,hit.y+.025,hit.z,2.5,.04,2.5,0x242432,new T.CylinderGeometry(.5,.5,1,9));particles.push(mark);if(particles.length>120){let m=particles.shift();S.remove(m);m.geometry.dispose();m.material.dispose()}}
}
function pauseGame(win=false){
playing=false;holding=false;keys={};stick=[0,0];if(document.pointerLockElement)document.exitPointerLock()
$('menu').style.display='flex';$('hud').style.display='none';$('reset').hidden=false
$('mode').hidden=true;$('place').hidden=!free||choosing||ended;$('perks').hidden=!choosing
$('start').hidden=choosing||ended;$('start').textContent='继续游戏'
$('desc').textContent=(win?'巡防成功！':ended?'巡防失败':'已暂停')+'　击败 '+kills+' 个　得分 '+points+'　拆毁 '+total+' 件'
if(ended){tone(win?520:260,win?1040:65,.68,.38);$('reset').textContent='再来一局'}
}
function resumeGame(){
enableAudio()
let fresh=!started;playing=true;$('menu').style.display='none';$('hud').style.display='block'
if(fresh){free=$('mode').value==='free';if(!free){travel(4);yaw=checkpoints[0].yaw;pitch=.08}wave=1;begin()}
started=true
if(matchMedia('(pointer:fine)').matches)try{canvas.requestPointerLock?.()?.catch(()=>{})}catch{}
}
$('start').onclick=resumeGame
$('reset').onclick=()=>location.reload()
$('audio').onclick=()=>{sound=!sound;$('audio').textContent='声音　'+(sound?'开':'关');if(sound)enableAudio();else if(bus)bus.gain.value=0}
$('pulse').onclick=pulse
$('perks').onclick=e=>{
if(!choosing||!e.target.dataset.buff)return
let buff=e.target.dataset.buff
if(buff==='power')damage++
if(buff==='speed')rate*=.72
if(buff==='hp'){maxHP+=50;hp+=50}
hp=Math.min(maxHP,hp+25);wave++;choosing=false;navigate();resumeGame()}
$('mode').onchange=()=>{let f=$('mode').value==='free';$('place').hidden=!f
if(!f){$('place').value='4';travel(4)}
$('desc').textContent=f?'自由探索周浦，怪物不会反击。':'从东南二村沿周市路推进，在咸塘港桥上击败龙舟。'}
$('pause').onclick=()=>pauseGame()
onkeydown=e=>{keys[e.code]=true;if(e.code==='KeyE'&&!e.repeat)pulse();if(e.code==='KeyM'&&!e.repeat)$('audio').click();if(playing&&['KeyP','Escape'].includes(e.code))pauseGame()}
onkeyup=e=>keys[e.code]=false
onblur=()=>{if(playing)pauseGame()}
document.onpointerlockchange=()=>{if(playing&&!document.pointerLockElement)pauseGame()}
let touch,tx,ty
function aim(x,y){yaw-=x;pitch=Math.max(-1.32,Math.min(1.35,pitch-y))}
canvas.onpointerdown=e=>{if(!playing)return;if(sound&&ac?.state==='suspended')ac.resume();if(e.pointerType==='touch'){touch=e.pointerId;tx=e.clientX;ty=e.clientY}else{holding=true;if(shot<=0)shoot()}}
onpointermove=e=>{if(!playing)return;if(e.pointerType==='mouse')aim(e.movementX*.0025,e.movementY*.0025);else if(e.pointerId===touch){aim((e.clientX-tx)*.005,(e.clientY-ty)*.005);tx=e.clientX;ty=e.clientY}}
onpointerup=e=>{if(e.pointerType==='mouse')holding=false;if(touch===e.pointerId)touch=null}
$('fire').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);holding=true;if(playing&&shot<=0)shoot()}
$('fire').onlostpointercapture=()=>holding=false
$('pad').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId)}
$('pad').onpointermove=e=>{let b=e.target.getBoundingClientRect();if(e.target.hasPointerCapture(e.pointerId))stick=[(e.clientX-b.x-44)/33,(e.clientY-b.y-44)/33]}
$('pad').onlostpointercapture=()=>stick=[0,0]
function move(dt){
let p=C.position,u=(+!!keys.KeyD)-(!!keys.KeyA)+stick[0],v=(+!!keys.KeyS)-(!!keys.KeyW)+stick[1],speed=dt*14/Math.max(1,Math.hypot(u,v))
function clear(x,z){return !blocked(x,z)&&!nearby.some(g=>g.alive&&Math.abs(g.x-x)<g.r+.4&&Math.abs(g.z-z)<g.r+.4&&g.parts.some(q=>{let b=q.box;return q.alive&&b.max.y>p.y-2&&b.min.y<p.y+.1&&x>b.min.x-.28&&x<b.max.x+.28&&z>b.min.z-.28&&z<b.max.z+.28}))}
let x=p.x+(u*Math.cos(yaw)+v*Math.sin(yaw))*speed,z=p.z+(v*Math.cos(yaw)-u*Math.sin(yaw))*speed
if(x>bounds[0]&&x<bounds[2]&&clear(x,p.z))p.x=x
if(z>bounds[1]&&z<bounds[3]&&clear(p.x,z))p.z=z
let ground=heightAt(p.x,p.z)+2.2
if(keys.Space&&p.y<=ground+.04)vy=8
vy-=dt*21;p.y=Math.max(ground,p.y+vy*dt);if(p.y===ground)vy=0
}
function radar(){
refresh()
let c=$('map').getContext('2d'),{x,z}=C.position
c.fillStyle='#10192c';c.fillRect(0,0,300,300);c.save();c.translate(150,150);c.scale(1.6,1.6);c.translate(-x,-z)
c.strokeStyle='#2d9fb0';c.lineWidth=11;c.beginPath();for(let [a,b] of canal)c.lineTo(a,b);c.stroke()
let street='周浦镇',min=35
for(let s of lines){if(Math.abs(s.a-x)>s.l+110||Math.abs(s.b-z)>s.l+110)continue
let d=dist(s,x,z);if(d>110)continue
if(s.n&&d<min){street=s.n;min=d}
c.strokeStyle='#667289';c.lineWidth=s.w;c.beginPath();c.moveTo(s.a,s.b);c.lineTo(s.a+s.dx,s.b+s.dz);c.stroke()}
c.strokeStyle='#fff0ad';c.lineWidth=8;c.beginPath();c.moveTo(286,119);c.lineTo(306,114);c.stroke()
if(Math.abs(span(x,z))<20&&Math.abs(lateral(x,z))<7)street='祝家港路 · 咸塘港'
if(started&&!free){
 c.strokeStyle='#58ffe2';c.lineWidth=1.45;c.setLineDash([3,3]);c.beginPath()
 c.moveTo(x,z);for(let a of checkpoints.slice(wave-1))c.lineTo(a.x,a.z);c.stroke();c.setLineDash([])
 c.strokeStyle='#ffdf44';c.lineWidth=2;c.beginPath();c.arc(here().x,here().z,here().r,0,7);c.stroke()}
for(let o of drones)if(o.visible){c.fillStyle='#ff482a';c.beginPath();c.arc(o.position.x,o.position.z,4,0,7);c.fill()}
for(let p of places){
let d=Math.hypot(x-p.x,z-p.z)
if(d<22)street=p.name
if(d<85){c.fillStyle='#ffdc44';c.fillRect(p.x-3,p.z-3,6,6);c.font='bold 10px sans-serif';c.textAlign='center';c.lineWidth=2;c.strokeStyle='#172138';c.strokeText(p.name,p.x,p.z-7);c.fillText(p.name,p.x,p.z-7)}}
c.restore();c.save();c.translate(150,150);c.rotate(-yaw);c.fillStyle='#ffda35';c.beginPath();c.moveTo(0,-18);c.lineTo(12,12);c.lineTo(0,6);c.lineTo(-12,12);c.fill();c.restore()
$('street').textContent=street;$('stat').innerHTML=free?'自由探索　击败 '+kills+'　拆毁 '+total:wave===4?'咸塘龙舟　<b>'+drones[0].userData.hp+' / 32</b>':here().name+'　击败 <b>'+down+' / '+goal+'</b>'
}
let last=0,next=0
function frame(ms){
let dt=Math.min(.05,(ms-last)/1000);last=ms
if(playing||!started){
if(hitStop>0){hitStop-=dt;dt*=.12}clock+=dt
if(playing){move(dt);if(ms>next){radar();next=ms+180}}
C.rotation.set(playing?pitch:.13,yaw,0,'YXZ');sky.position.copy(C.position)
if(playing){combat(dt);shot-=dt;if(playing&&holding&&shot<=0)shoot()}
marker-=dt;if(marker<=0){$('cross').textContent='+';$('cross').style.color='white'}
shake*=Math.exp(-dt*19);C.rotation.x+=shake*Math.sin(clock*126);C.rotation.z=shake*Math.cos(clock*141)*.51
gun.visible=playing;flash.visible=shot>rate-.05;let kick=Math.max(0,shot/rate)
gun.position.z=-.59+kick*kick*.115;gun.rotation.x=kick*kick*.17
for(let m of sparks)if(m.visible){m.life-=dt;m.v.y-=23*dt;m.position.addScaledVector(m.v,dt);m.rotation.x+=dt*6;m.rotation.z+=dt*4;if(m.life<0||m.position.y<0)m.visible=false}
ripple.value=clock;district.visible=Math.hypot(C.position.x-296,C.position.z-110)<300
R.render(S,C)}
requestAnimationFrame(frame)}
$('place').value='4';travel(4);frame(0)

function travel(index){
if(started&&!free)return
let p=places[index]
C.position.set(p?p.x:-4,2.2,p?p.z:1)
yaw=p?Math.atan2(-p.u,-p.v):-1.4;pitch=p ? .15 : .04;vy=0
if(index===8){C.position.set(317,2.26,111);yaw=1.826;pitch=.035}
if(started){for(let b of bolts)b.visible=false;for(let o of drones)if(o.visible)placeEnemy(o,true)}
refresh(true);radar();next=0
}
$('place').onchange=e=>{travel(Number(e.target.value));$('desc').textContent=e.target.selectedIndex?'已选择 '+(places[Number(e.target.value)]?.name||'祝家港路 · 咸塘港')+' · 暂停可切换地点':'从周浦站出发，自由探索街区。'}
