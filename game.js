const T=THREE,V=T.Vector3,$=id=>document.getElementById(id),S=new T.Scene,C=new T.PerspectiveCamera(70,1,.06,430),R=new T.WebGLRenderer({antialias:true}),canvas=R.domElement
document.body.prepend(canvas);S.add(C);C.rotation.order='YXZ'
function resize(){R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}
resize();onresize=resize
S.fog=new T.FogExp2(0xffbfac,.009)
S.add(new T.HemisphereLight(0xfff4ff,0x958bcb,1.75))
let light=new T.DirectionalLight(0xffcf90,2.35);light.position.set(6,7,4);S.add(light)
let sky=new T.Mesh(new T.SphereGeometry(380,40,30),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);float h=max(0.,d.y);float r=distance(d,normalize(vec3(1.,.21,.04)));vec3 col=mix(vec3(1.,.56,.36),vec3(.16,.33,.66),smoothstep(.0,.58,h));col=mix(col,vec3(.045,.12,.36),smoothstep(.5,1.,h));col+=vec3(1.,.47,.12)*exp(-r*6.)+vec3(1.,.94,.6)*(1.-smoothstep(.09,.092,r));gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}))
S.add(sky)
function tex(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
let seed=842,rand=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rand()*a.length)]
const bounds=[-670,-740,2040,1060],W=2800,H=1900,X=-700,Z=-800,lines=[]
roads.push(["周市路",9,[[284.9,-50.2],[299,-7],[305.8,41.8],[328,105]]])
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
surface.anisotropy=4
let floor=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:surface}));floor.rotation.x=-Math.PI/2;floor.position.set(X+W/2,0,Z+H/2);S.add(floor)
const cube=new T.BoxGeometry(),obj=new T.Object3D(),color=new T.Color()
function batch(max,map){let m=new T.InstancedMesh(cube,new T.MeshLambertMaterial({map}),max);m.count=0;m.frustumCulled=false;S.add(m);return m}
let blocks=batch(120000,null),towers=batch(85000,tex(256,64,c=>{
c.fillStyle='#fffaf2';c.fillRect(0,0,256,64)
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
m.position.set(x,y,z);m.rotation.y=rot;S.add(m);g.sign=m;signs.push(m);m.userData.owner=g}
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
piece(0,.76,0,4.6,1,2,col);piece(0,1.49,0,2.65,.72,1.88,0x203451);piece(0,1.9,0,2.75,.14,1.91,col)
for(let a of [-1.5,1.5])for(let b of [-1,1])piece(a,.46,b,.85,.87,.32,0x171b29)
for(let b of [-.98,.98]){
piece(0,1.49,b,.13,.72,.06,col);piece(1.27,1.49,b,.11,.72,.06,col)
piece(-1.12,1.3,b*1.16,.34,.15,.28,col)}
piece(-2.32,.63,0,.07,.24,1.1,0x1b2633)
piece(2.32,.7,0,.055,.22,.62,0x3564af)
for(let b of [-.68,.68])piece(2.32,.98,b,.08,.22,.51,0xcc1924)
for(let b of [-.67,.67])piece(-2.31,.94,b,.09,.3,.47,0xfff9bb)}
function tree(x,z){let g=group(x,z,1.3,'树');part(g,0,2,0,.5,4,.5,0x734147);part(g,0,4,0,3,2.8,3,pick([0x27958a,0x247975,0xe56942]));part(g,0,5.6,0,2,1.3,2,0x429180)}
car(14,4,-.02);car(29,-9,.15)
for(let s of lines){
if(s.n||s.w<7)continue
for(let t=0;t<s.l;t+=16){
let u=s.dx/s.l,v=s.dz/s.l,x=s.a+t*u,z=s.b+t*v,key=Math.round(x/13)+','+Math.round(z/13)
if(reserved(x,z,5)||used.has(key)||Math.hypot(x,z)<34)continue
used.add(key)
if(rand()<.28)car(x-v*2,z+u*2,-Math.atan2(v,u))
if(rand()<.65)tree(x+v*(s.w/2+1),z-u*(s.w/2+1))
}}
let roadmask=surface.image.getContext('2d').getImageData(0,0,4096,2780).data
for(let x=-660;x<2040;x+=23)for(let z=-730;z<1060;z+=23){
if(Math.hypot(x,z)<24||reserved(x,z,11)||(x>6&&x<71&&z<0&&z>-51)||rand()<.24)continue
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
let [gx,gz]=at(12,0),gate=group(gx,gz,23,'门')
for(let side of [-1,1]){
part(gate,side*7*v,2.6,-side*7*u,1.4,5.2,1.4,0xffdbad)
part(gate,side*7*v,5.4,-side*7*u,1.75,.4,1.75,bg)
if(!shop){
tree(...at(16,side*10));tree(...at(23,side*10))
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
label(gate,name,gx-u*.72,5,gz-v*.72,12,bg,rot)
}
if(shop){
let g=tower(...at(22,0),13,21,h,false,3)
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
[[23,-17,5],[23,17,5],[43,-17,5],[43,17,5]],
[[23,-17,6],[25,16,6],[45,-17,6],[45,16,6]],
[[23,-16,6],[27,16,6],[45,-16,6]],
[[25,-16,6],[22,16,6],[45,16,6],[45,-16,6]]]
for(let [a,b,f] of layouts[i]){
let width=f>7?14:18
tower(...at(a,b),width,11,f,false,i)
}
car(...at(31,4),u?0:Math.PI/2)
}
}
roadmask=null
let orange=0xff5615,dark=0x16243a,metal=0xb2c4d6,glow=0x6dffff
function detail(parent,x,y,z,w,h,d,col,geo=cube){
let o=new T.Mesh(geo,col===glow||col===0xff3211?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,roughness:.55,metalness:.22}));parent.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);return o}
let drones=[]
function drone(){
let o=new T.Group();S.add(o);drones.push(o);o.userData.blades=[]
detail(o,0,0,0,1.65,.79,1.15,dark)
detail(o,0,.4,0,1.39,.2,1,orange)
detail(o,0,0,.6,1.1,.46,.14,0x0c101b)
detail(o,0,0,.69,.75,.17,.04,0xff3211)
for(let a of [-1,1]){
detail(o,a*.78,.07,0,.4,.85,1.29,orange)
detail(o,a*.7,-.55,0,.15,.49,.25,dark).rotation.z=a*.35
for(let b of [-1,1]){
detail(o,a*1.28,.18,b*.68,1.38,.19,.24,metal).rotation.y=-a*b*.5
let x=a*1.87,z=b*.99
detail(o,x,.24,z,1,1,1,dark,new T.TorusGeometry(.69,.115,6,20)).rotation.x=Math.PI/2
detail(o,x,.16,z,1,1,1,glow,new T.TorusGeometry(.69,.035,5,20)).rotation.x=Math.PI/2
detail(o,x,.29,z,.32,.48,.32,orange)
o.userData.blades.push(detail(o,x,.55,z,1.52,.05,.14,dark))
}}
return o}
let gun=new T.Group();C.add(gun);gun.position.set(.32,-.29,-.59);gun.rotation.y=.13;gun.scale.setScalar(.72)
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
function beep(f){
if(!sound||!ac)return
let o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);o.type='sawtooth';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(32,ac.currentTime+.17);g.gain.value=.075;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.2);o.start();o.stop(ac.currentTime+.22)}
function spawn(o,a=yaw+(Math.random()-.5)*1.9,r=10+Math.random()*18){
o.userData.base=new V(C.position.x-Math.sin(a)*r,5+Math.random()*5,C.position.z-Math.cos(a)*r);o.position.copy(o.userData.base)}
C.position.set(-4,2.5,1)
for(let i=0;i<4;i++){let d=drone();spawn(d,yaw+[.46,-.15,.08,-.58][i],[8,26,41,21][i]);if(!i)d.userData.base.y=4.1}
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
foliage.geometry=new T.IcosahedronGeometry(.68,0)
const tires=batch(8000,null)
tires.geometry=new T.CylinderGeometry(.5,.5,1,12).rotateX(Math.PI/2)
function props(g){
for(let p of g.parts){
let b=p.box.getSize(new V())
let mesh=g.type==='树'&&b.x>1?foliage:g.type==='车'&&b.z===.32?tires:null
if(g.type==='车'&&Math.abs(b.z-.32)<.001)mesh=tires
if(!mesh)continue
p.alt=true;let j=mesh.count++
p.m.getMatrixAt(p.i,obj.matrix);mesh.setMatrixAt(j,obj.matrix);mesh.setColorAt(j,color.set(p.col))}
}
let lastCenter=new V(9999,0,0)
for(let m of [blocks,towers]){S.remove(m);m.localBatch=batch(16000,m.material.map)}
function refresh(force=false){
if(!force&&lastCenter.distanceTo(C.position)<10)return
lastCenter.copy(C.position)
nearby=groups.filter(g=>g.alive&&(g.x-C.position.x)**2+(g.z-C.position.z)**2<270**2)
trim.count=roof.count=foliage.count=tires.count=0
nearby.sort((a,b)=>(a.x-C.position.x)**2+(a.z-C.position.z)**2-(b.x-C.position.x)**2-(b.z-C.position.z)**2)
for(let g of nearby)if(g.spec)facade(g);else if(g.type==="树"||g.type==="车")props(g)
for(let m of [trim,roof,foliage,tires]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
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
function shoot(){
shot=.145;beep(490);C.updateMatrixWorld();ray.setFromCamera(zero,C)
let dir=ray.ray.direction,range=dir.y<0?Math.min(190,-C.position.y/dir.y):190,target,piece
for(let g of nearby){
if(!g.alive)continue
let dx=g.x-C.position.x,dz=g.z-C.position.z
if(Math.abs(dx*dir.z-dz*dir.x)>g.r+1)continue
for(let p of g.parts)if(p.alive&&ray.ray.intersectBox(p.box,point)){
let d=point.distanceTo(C.position);if(d<range){range=d;target=g;piece=p}}}
for(let o of drones){
let d=ray.ray.intersectSphere(new T.Sphere(o.position,1.45),point)
if(d&&d.distanceTo(C.position)<range){range=d.distanceTo(C.position);target=o}}
let hit=ray.ray.at(range,new V())
if(target){
$('cross').style.color='#ff622c';beep(120)
if(target.isGroup){burst(target.position,orange,42);kills++;spawn(target);if(kills===12)pauseGame(true)}
else{
let g=target;burst(hit,piece.col,18);removePart(piece)
if(g.sign)g.sign.visible=false
if(g.type!=='楼'||!g.parts[0].alive||!g.parts.some(p=>p.alive&&p.m===towers)){
g.parts.forEach(removePart);total++;g.alive=false}
else if(piece.m===towers){
for(let q of g.parts)if(q.alive&&q.pos.y>piece.pos.y){
q.pos.y-=3.6;q.box.translate(new V(0,-3.6,0))
q.m.getMatrixAt(q.i,obj.matrix);obj.matrix.elements[13]-=3.6;q.m.setMatrixAt(q.i,obj.matrix)}}
refresh(true)
}}
else if(range<190){burst(hit,0x454453);let mark=detail(S,hit.x,.025,hit.z,2.5,.04,2.5,0x242432,new T.CylinderGeometry(.5,.5,1,9));particles.push(mark);if(particles.length>120){let m=particles.shift();S.remove(m);m.geometry.dispose();m.material.dispose()}}
}
function pauseGame(win=false){
playing=false;holding=false;keys={};stick=[0,0];document.exitPointerLock?.();$('menu').style.display='flex';$('hud').style.display='none';$('reset').hidden=false;$('start').textContent=win?'继续探索':'继续游戏';$('desc').textContent=(win?'挑战完成！':'已暂停')+'　击落 '+kills+' 架　拆毁 '+total+' 件'}
$('start').onclick=()=>{
started=playing=true;$('menu').style.display='none';$('hud').style.display='block'
if(!ac&&window.AudioContext)ac=new AudioContext();ac?.resume()
if(matchMedia('(pointer:fine)').matches)try{canvas.requestPointerLock?.()?.catch(()=>{})}catch{}
}
$('reset').onclick=()=>location.reload()
$('audio').onclick=()=>{$('audio').textContent='声音　'+((sound=!sound)?'开':'关')}
$('pause').onclick=()=>pauseGame()
onkeydown=e=>{keys[e.code]=true;if(playing&&['KeyP','Escape'].includes(e.code))pauseGame()}
onkeyup=e=>keys[e.code]=false
onblur=()=>{if(playing)pauseGame()}
document.onpointerlockchange=()=>{if(playing&&!document.pointerLockElement)pauseGame()}
let touch,tx,ty
function aim(x,y){yaw-=x;pitch=Math.max(-1.32,Math.min(1.35,pitch-y))}
canvas.onpointerdown=e=>{if(!playing)return;if(e.pointerType==='touch'){touch=e.pointerId;tx=e.clientX;ty=e.clientY}else holding=true}
onpointermove=e=>{if(!playing)return;if(e.pointerType==='mouse')aim(e.movementX*.0025,e.movementY*.0025);else if(e.pointerId===touch){aim((e.clientX-tx)*.005,(e.clientY-ty)*.005);tx=e.clientX;ty=e.clientY}}
onpointerup=e=>{if(e.pointerType==='mouse')holding=false;if(touch===e.pointerId)touch=null}
$('fire').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);holding=true}
$('fire').onlostpointercapture=()=>holding=false
$('pad').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId)}
$('pad').onpointermove=e=>{let b=e.target.getBoundingClientRect();if(e.target.hasPointerCapture(e.pointerId))stick=[(e.clientX-b.x-44)/33,(e.clientY-b.y-44)/33]}
$('pad').onlostpointercapture=()=>stick=[0,0]
function move(dt){
let p=C.position,u=(+!!keys.KeyD)-(!!keys.KeyA)+stick[0],v=(+!!keys.KeyS)-(!!keys.KeyW)+stick[1],speed=dt*14/Math.max(1,Math.hypot(u,v))
function clear(x,z){return !nearby.some(g=>g.alive&&Math.abs(g.x-x)<g.r+.4&&Math.abs(g.z-z)<g.r+.4&&g.parts.some(q=>{let b=q.box;return q.alive&&b.max.y>p.y-2&&b.min.y<p.y+.1&&x>b.min.x-.28&&x<b.max.x+.28&&z>b.min.z-.28&&z<b.max.z+.28}))}
let x=p.x+(u*Math.cos(yaw)+v*Math.sin(yaw))*speed,z=p.z+(v*Math.cos(yaw)-u*Math.sin(yaw))*speed
if(x>bounds[0]&&x<bounds[2]&&clear(x,p.z))p.x=x
if(z>bounds[1]&&z<bounds[3]&&clear(p.x,z))p.z=z
if(keys.Space&&p.y<=2.2)vy=8
vy-=dt*21;p.y=Math.max(2.2,p.y+vy*dt)
}
function radar(){
refresh()
let c=$('map').getContext('2d'),{x,z}=C.position
c.fillStyle='#10192c';c.fillRect(0,0,300,300);c.save();c.translate(150,150);c.scale(1.6,1.6);c.translate(-x,-z)
let street='周浦镇',min=35
for(let s of lines){if(Math.abs(s.a-x)>s.l+110||Math.abs(s.b-z)>s.l+110)continue
let d=dist(s,x,z);if(d>110)continue
if(s.n&&d<min){street=s.n;min=d}
c.strokeStyle='#667289';c.lineWidth=s.w;c.beginPath();c.moveTo(s.a,s.b);c.lineTo(s.a+s.dx,s.b+s.dz);c.stroke()}
for(let o of drones){c.fillStyle='#ff482a';c.beginPath();c.arc(o.position.x,o.position.z,4,0,7);c.fill()}
for(let p of places){
let d=Math.hypot(x-p.x,z-p.z)
if(d<42)street=p.name
if(d<85){c.fillStyle='#ffdc44';c.fillRect(p.x-3,p.z-3,6,6);c.font='bold 10px sans-serif';c.textAlign='center';c.lineWidth=2;c.strokeStyle='#172138';c.strokeText(p.name,p.x,p.z-7);c.fillText(p.name,p.x,p.z-7)}}
c.restore();c.save();c.translate(150,150);c.rotate(-yaw);c.fillStyle='#ffda35';c.beginPath();c.moveTo(0,-18);c.lineTo(12,12);c.lineTo(0,6);c.lineTo(-12,12);c.fill();c.restore()
$('street').textContent=street;$('stat').innerHTML='击落 <b>'+kills+(kills<12?' / 12':'')+'</b>　拆毁 <b>'+total+'</b>'
}
let last=0,next=0
function frame(ms){
let dt=Math.min(.05,(ms-last)/1000);last=ms
if(playing||!started){
clock+=dt
if(playing){move(dt);if(ms>next){radar();next=ms+180}}
C.rotation.set(playing?pitch:.13,yaw,0,'YXZ');sky.position.copy(C.position)
drones.forEach((o,i)=>{
let p=o.userData.base;if(p.distanceTo(C.position)>55)spawn(o)
o.position.copy(p);o.position.y+=.48*Math.sin(clock*2+i);o.position.z+=Math.sin(clock*.82+i)*(playing?2:.43);o.lookAt(C.position);o.rotateZ(.12*Math.sin(clock+i));o.userData.blades.forEach(b=>b.rotation.y+=dt*27)
})
shot-=dt;if(playing&&holding&&shot<=0)shoot()
if(shot<.055)$('cross').style.color='white'
gun.visible=playing;flash.visible=shot>.09;gun.position.z=-.59+Math.max(0,shot)*.65
for(let m of sparks)if(m.visible){m.life-=dt;m.v.y-=23*dt;m.position.addScaledVector(m.v,dt);m.rotation.x+=dt*6;m.rotation.z+=dt*4;if(m.life<0||m.position.y<0)m.visible=false}
R.render(S,C)}
requestAnimationFrame(frame)}
$('place').value='4';travel(4);frame(0)

function travel(index){
let p=places[index]
C.position.set(p?p.x:-4,2.2,p?p.z:1)
yaw=p?Math.atan2(-p.u,-p.v):-1.4;pitch=p ? .15 : .04;vy=0
drones.forEach((o,i)=>spawn(o,yaw+[.48,-.49,-.27,.29][i],12+i*4))
refresh(true);radar();next=0
}
$('place').onchange=e=>{travel(Number(e.target.value));$('desc').textContent=e.target.selectedIndex?'已选择 '+places[Number(e.target.value)].name+' · 暂停可切换地点':'从周浦站出发，自由探索街区。'}
