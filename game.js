const T=THREE,V=T.Vector3,$=id=>document.getElementById(id),S=new T.Scene,C=new T.PerspectiveCamera(70,1,.06,430),R=new T.WebGLRenderer({antialias:true}),canvas=R.domElement
document.body.prepend(canvas);S.add(C);C.rotation.order='YXZ'
function resize(){R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.fov=Math.max(70,Math.min(106,2*Math.atan(.61/C.aspect)*180/Math.PI));C.updateProjectionMatrix()}
resize();onresize=resize
S.fog=new T.FogExp2(0xeec3a0,.0094)
S.add(new T.HemisphereLight(0xb8daff,0xb7afaa,1.31))
let light=new T.DirectionalLight(0xffbb79,3.25);light.position.set(6,7,4);S.add(light)
let sky=new T.Mesh(new T.SphereGeometry(380,40,30),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);}
float fb(vec2 p){float s=0.;float w=.5;for(int i=0;i<6;i++){s+=noise(p)*w;p=mat2(1.68,-1.19,1.19,1.68)*p+8.;w*=.51;}return s;}
void main(){
 vec3 d=normalize(v);float h=max(0.,d.y);float r=distance(d,normalize(vec3(.29,.135,1.)));
 vec3 col=mix(vec3(1.,.48,.24),vec3(.088,.27,.37),smoothstep(.0,.45,h));col=mix(col,vec3(.014,.065,.125),smoothstep(.35,.92,h));
 vec2 q=d.xz/(h+.075)*1.3;float c=fb(q);float mask=smoothstep(.35,.69,c)*smoothstep(.01,.17,h);
 vec3 cloud=mix(vec3(1.,.58,.33),vec3(.056,.092,.132),smoothstep(.40,.69,c)+.23*h);
 col=mix(col,cloud,mask*.83);col+=vec3(1.,.45,.18)*exp(-r*4.8)+vec3(1.,.71,.33)*exp(-r*15.)+vec3(1.,.96,.74)*(1.-smoothstep(.03,.032,r));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}
`}))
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
// Broken highlights along the paving and a soft sunset glint on the canal road.
asphalt.onBeforeCompile=roadFinish
function roadFinish(shader){
 shader.vertexShader='varying vec3 pavement;\n'+shader.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\npavement=(modelMatrix*vec4(transformed,1.)).xyz;')
 shader.fragmentShader='varying vec3 pavement;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 e=normalize(pavement-cameraPosition);
 float wet=smoothstep(.04,.14,texture2D(map, vMapUv*.165).r);
 float ray=pow(max(0.,dot(e.xz,normalize(vec2(.29,1.)))),28.);
 float shine=pow(1.-abs(e.y),7.);
 outgoingLight=mix(outgoingLight,vec3(.085,.14,.18)+vec3(.94,.44,.18)*ray,shine*(.18+wet*.47));
 #include <opaque_fragment>`)
}
const bridge=axis(bridgeX,bridgeZ,.255)
function roadDeck(o,len,width,y,tilt=0,rail=false){
let m=asphalt.clone();m.onBeforeCompile=roadFinish;m.map=asphalt.map.clone();m.map.repeat.set(len/4,width/4);m.map.needsUpdate=true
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
vec3 col=mix(vec3(.008,.046,.061),vec3(.085,.26,.32),pow(1.-abs(eye.y),4.)*.85+a*.17);
float line=pow(max(0.,dot(normalize(eye.xz),normalize(vec2(-.29,-1.)))),10.);
col+=vec3(1.,.48,.14)*(smoothstep(.57,1.28,a)*(.12+.9*line)+.16*line);
col+=vec3(.65,.77,.8)*smoothstep(1.08,1.42,a);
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

const lampGold=new T.MeshBasicMaterial({color:0xffd186}),rust=new T.MeshStandardMaterial({color:0x872519,roughness:.46}),slate=new T.MeshStandardMaterial({color:0x132933}),brass=new T.MeshStandardMaterial({color:0xd99d4b,metalness:.33}),porcelain=new T.MeshStandardMaterial({color:0xd4cec0}),wood=new T.MeshStandardMaterial({color:0x52372e})
const litRed=new T.MeshBasicMaterial({color:0xf64b20}),bulb=new T.SphereGeometry(.5,18,14)
const haloMap=tex(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#ffd495aa');g.addColorStop(.22,'#ff742944');g.addColorStop(1,'#ff6b1500');c.fillStyle=g;c.fillRect(0,0,128,128)})
function halo(parent,x,y,z,size){
 let o=new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 o.position.set(x,y,z);o.scale.setScalar(size);parent.add(o)}
function lantern(parent,x,y,z){
 box(parent,x,y,z,.62,.75,.62,litRed,0,bulb)
 for(let s of [-1,1]){
 box(parent,x,y+s*.36,z,.38,.087,.38,brass)
 box(parent,x,y+s*.28,z,.472,.026,.472,lampGold)}
 for(let k=0;k<6;k++){let t=k*Math.PI/3
 box(parent,x+Math.cos(t)*.305,y,z+Math.sin(t)*.305,.012,.47,.012,brass)}
 box(parent,x,y-.55,z,.081,.36,.081,rust);halo(parent,x,y,z,2.6)}
let sidewalks=axis(312.25,62.9,.233)
for(let side of [-1,1]){
 for(let j=-39;j<40;j+=1.25){
 box(sidewalks,side*4.04,.119,j,.21,.15,1.22,porcelain)
 box(sidewalks,side*5.1,.14,j,.34,.025,1.22,brass)}
 for(let j=-37;j<=38;j+=15){
 let x=side*5.28
 box(sidewalks,x,2.84,j,1,5.7,1,slate,0,pole)
 box(sidewalks,x,.42,j,.25,.84,.25,slate)
 box(sidewalks,x,4.18,j,.22,.12,.22,brass)
 box(sidewalks,x-side*.65,5.69,j,1.5,.083,.11,slate)
 box(sidewalks,x-side*1.23,5.58,j,.64,.092,.36,lampGold)
 box(sidewalks,x-side*.64,5.26,j,.032,.85,.032,slate)
 lantern(sidewalks,x-side*.64,4.71,j)
 if(j<36)for(let h of [5.4,5.65])taper(sidewalks,[[x,h,j],[x-.14,h-.53,j+7.5],[x,h,j+15]],[.019,.018,.019],slate)
 }}
for(let s of [-1,1])for(let j of [-9,9]){
 box(bridge,j,4.49,s*6.13,.083,2.3,.083,slate)
 box(bridge,j,5.53,s*5.77,.11,.085,1,slate)
 lantern(bridge,j,5,s*5.5)}
const shops=[]
for(let [i,words] of ['周浦茶社','鲜花小铺','江南面馆','旧书社','糕团店','小上海照相馆'].entries()){
 let z=53+i*8.05,x=297.3+z*.236+10.7
 let o=axis(x,z,-1.339)
 shops.push(o);o.userData.shop=true;let ink=[slate,rust,wood][i%3]
 box(o,0,2,0,8.01,4,5.5,slate)
 box(o,0,3.41,2.83,7.99,1.04,.28,ink)
 box(o,0,4.03,0,8.06,.2,6.31,slate)
 box(o,0,2.81,3.36,7.98,.14,1.54,ink)
 for(let k=0;k<17;k++)box(o,-3.76+k*.47,2.71,4.09,.45,.2,.1,k%2?ink:porcelain)
 let sign=tex(1024,144,c=>{c.fillStyle=['#143f44','#9e3523','#503329'][i%3];c.fillRect(0,0,1024,144);c.strokeStyle='#ebbf78';c.lineWidth=3;c.strokeRect(7,7,1010,130);c.fillStyle='#ffe4a9';c.font='900 88px "Songti SC",serif';c.textAlign='center';c.fillText(words.split('').join('  '),512,104)})
 box(o,0,3.4,3,7.85,1,.04,new T.MeshBasicMaterial({map:sign}))
 for(let k=-3;k<=3;k++){
 box(o,k*1.08,1.4,2.81,1.02,2.67,.06,k===0?wood:slate)
 box(o,k*1.08,2.42,2.87,.97,.21,.055,lampGold)
 box(o,k*1.08,1.32,2.87,.92,1.87,.04,k%2?iron:wood)
 box(o,k*1.08,1.72,2.91,.87,.07,.03,brass)
 box(o,k*1.08-.51,1.36,2.93,.067,2.72,.092,wood)
 }
 for(let s of [-1,1]){box(o,s*3.88,1.3,3.89,.12,2.67,.12,slate);lantern(o,s*3.27,2.18,3.68)}
}

const planter=new T.MeshStandardMaterial({color:0x736354}),shrubGeom=new T.IcosahedronGeometry(.5,1)
const shrubs=[0x3a6343,0x476b3e,0x667232,0x718341,0x30543f].map(color=>new T.MeshStandardMaterial({color,roughness:.88}))
function garden(o,x,y,z,span){
 box(o,x,y+.18,z,1,.36,span,planter)
 box(o,x,y+.39,z,1.1,.09,span+.1,concrete)
 for(let k=-span/2+.3;k<span/2;k+=.24){
 let t=Math.abs(Math.cos(42*k+z))
 box(o,x+Math.sin(k*18)*.18,y+.55,z+k,.86,.42+t*.57,.86,shrubs[Math.floor(t*4.99)],k,shrubGeom)
 }}
for(let a of [-1,1]){
 for(let z of [-32,-12,7,25,33])garden(sidewalks,a*5.91,.09,z,3.8)
 for(let x of [-6,6]){
 box(bridge,x,2.29,a*6,.39,.64,.49,concrete)
 box(bridge,x,2.7,a*6,.42,.13,.52,brass)}
 for(let j=0;j<5;j++){
 let x=(j*4.4-8.8)
 box(bridge,x,2.15,a*4.96,.2,.12,.055,lampGold)
 }
}
for(let z of [64,78,90,131,142,152]){
 let x=320-bank(320,z)
 for(let a of [-1,1]){let o=axis(x+a*7.8,z,.16);garden(o,0,0,0,5.5)}
}
for(let z of [-12,13,32]){
 for(let j of [-1,1]){
 box(sidewalks,j*3.54,.07,z,.45,.025,.9,slate)
 for(let k=0;k<8;k++)box(sidewalks,j*3.54,.09,z-.4+k*.11,.45,.012,.04,iron)
 }}
for(let j=-4;j<=4;j++)box(sidewalks,j*.85,.077,-14,.45,.018,2.98,white)
for(let j of [1,-1]){
 box(sidewalks,1.9*j,.073,-19,.12,.014,2.5,white)
 for(let k of [1,-1])box(sidewalks,1.9*j+.17*k,.076,-19-j*1.13,.11,.016,.9,white).rotation.y=-j*k*.45
}
for(let z of [-19,16,36]){
 const x=6.8
 {
 for(let k of [0,.14,.28,.42])box(sidewalks,x,.66,z+k-.22,2.3,.075,.12,wood)
 for(let a of [-1,1])box(sidewalks,x+a*.9,.35,z,.075,.64,.51,slate)
 }}
// Side cladding and illuminated paper shades.
for(let o of shops){
 for(let side of [-1,1]){
 box(o,side*4.018,1.9,.4,.081,3.72,4.8,wood)
 for(let j=-6;j<=6;j++)box(o,side*4.09,1.9,j*.354+.39,.081,3.74,.083,brass)}
 for(let j=-3;j<=3;j++){
 box(o,j*1.08,1.27,2.95,.84,1.7,.012,iron)
 for(let k=0;k<4;k++){
 box(o,j*1.08,1.97-k*.25,2.98,.82,.035,.022,brass)
 box(o,j*1.08-.32+k*.21,1.62,2.99,.03,.77,.03,wood)}
 }
}

// Retain each storefront as an independent destructible object.
for(let shop of shops){
 let sets=new Map()
 for(let part of shop.children)if(part.geometry===cube){
 if(!sets.has(part.material))sets.set(part.material,[]);sets.get(part.material).push(part)}
 for(let [material,pieces] of sets)if(pieces.length>1){
 let instances=new T.InstancedMesh(cube,material,pieces.length);instances.castShadow=instances.receiveShadow=true
 pieces.forEach((part,i)=>{part.updateMatrix();instances.setMatrixAt(i,part.matrix);part.removeFromParent()})
 shop.add(instances)}
}
// Batch repeated railings and masonry by material.
district.updateMatrixWorld(true)
let batches=new Map()
district.traverse(o=>{if((o.geometry!==cube&&o.geometry!==shrubGeom)||o.parent.userData.shop||o.isInstancedMesh)return
if(!batches.has(o.material))batches.set(o.material,[])
batches.get(o.material).push(o)})
for(let [mat,items] of batches){
if(items.length<3)continue
let mesh=new T.InstancedMesh(items[0].geometry,mat,items.length);mesh.castShadow=mesh.receiveShadow=true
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
g.spec={w,d,num,style,mall};let tint=pick([0xbbc8ce,0xe7cec2,0xc2c9cd,0xfff5e4,0xd5cdc4])
if(style>=0)tint=[0xe4ceb5,0xe2c9ab,0xf1d2a8,0xdcc7b2,0xd6b799,0xe4bea8,0xefdcc0,0xe6cdb9][style]
for(let i=0;i<num;i++)part(g,0,1.8+i*3.6,0,w,3.6,d,mall?0xffdbc3:tint,towers)
part(g,0,num*3.6+.32,0,w+.6,.65,d+.6,0x414a62)
if(num>7||mall)part(g,0,num*3.6+1.45,0,w*.36,2,d*.42,0x718097)
part(g,0,3,0,w+.4,.68,d+.4,pick([0x785144,0x49576a,0x937258]))
return g}
function label(g,str,x,y,z,width,bg,rot=-Math.PI/2){
let m=new T.Mesh(new T.PlaneGeometry(width,width*.24),new T.MeshBasicMaterial({map:tex(768,184,c=>{c.fillStyle=bg;c.fillRect(0,0,768,184);let shade=c.createLinearGradient(0,0,0,184);shade.addColorStop(0,'#0a131977');shade.addColorStop(1,'#0006');c.fillStyle=shade;c.fillRect(0,0,768,184);c.strokeStyle='#f1c387';c.lineWidth=3;c.strokeRect(8,8,752,168);c.fillStyle='#ffdfad';c.textAlign='center';c.font='900 94px "Songti SC",serif';c.fillText(str,384,123,728)}),side:T.DoubleSide}))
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
function tree(x,z){let g=group(x,z,1.3,'树');part(g,0,2,0,.5,4,.5,0x513e35);part(g,0,4.65,0,3,2.8,3,pick([0x778941,0x497558,0xa39f4e]));part(g,0,6,0,2,1.3,2,0x91a451)}
car(14,4,-.02);car(29,-9,.15)
// Keep far districts as seeds. Instantiate a tile once and retain destruction.
const tiles=new Map()
function queueAt(x,z,build,...args){
 const key=Math.floor(x/96)+','+Math.floor(z/96)
 if(!tiles.has(key))tiles.set(key,[])
 tiles.get(key).push([x,z,rand(),build,args])
}
function expandAround(pos){
 const save=seed
 for(let i=Math.floor((pos.x-280)/96);i<=Math.floor((pos.x+280)/96);i++)
 for(let j=Math.floor((pos.z-280)/96);j<=Math.floor((pos.z+280)/96);j++){
  let k=i+','+j,items=tiles.get(k)
  if(!items)continue
  for(let [x,z,r,fn,args] of items){seed=Math.round(r*2147483647);fn(x,z,...args)}
  tiles.delete(k)
 }
 seed=save
}
for(let s of lines){
if(s.n||s.w<7)continue
for(let t=0;t<s.l;t+=16){
let u=s.dx/s.l,v=s.dz/s.l,x=s.a+t*u,z=s.b+t*v,key=Math.round(x/13)+','+Math.round(z/13)
if(corridor(x,z,3)||reserved(x,z,5)||used.has(key)||Math.hypot(x,z)<34)continue
used.add(key)
if(rand()<.28)queueAt(x-v*2,z+u*2,car,-Math.atan2(v,u))
if(rand()<.65)queueAt(x+v*(s.w/2+1),z-u*(s.w/2+1),tree)
}}
let roadmask=surface.image.getContext('2d').getImageData(0,0,4096,2780).data
for(let x=-660;x<2040;x+=23)for(let z=-730;z<1060;z+=23){
if(corridor(x,z,11)||Math.hypot(x,z)<24||reserved(x,z,11)||(x>6&&x<71&&z<0&&z>-51)||rand()<.24)continue
let ok=true,near=false
for(let a of [-8,0,8])for(let b of [-8,0,8]){
let i=4*(Math.floor((z+b-Z)*2780/H)*4096+Math.floor((x+a-X)*4096/W))
if(roadmask[i]!=119)ok=false}
if(ok)queueAt(x,z,tower,11+rand()*6,10+rand()*7,2+Math.floor(rand()**2*9))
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
for(let shop of shops){
 let g=group(shop.position.x,shop.position.z,5.5,'店')
 g.shop=shop;part(g,0,1.95,0,5.72,3.9,7.95,0x472e25,blocks,-1.339)}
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
let orange=0x973420,dark=0x112733,metal=0xd2a358,glow=0x68ecdf
function detail(parent,x,y,z,w,h,d,col,geo=rounded){
let o=new T.Mesh(geo,col===glow||col===0xff3211?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,roughness:.55,metalness:.22}));parent.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);return o}
let drones=[]
function drone(){let o=new T.Group();S.add(o);drones.push(o)}
let gun=new T.Group();C.add(gun);gun.position.set(.32,-.32,-.59);gun.rotation.y=.13;gun.scale.setScalar(.46)
detail(gun,0,0,0,.29,.27,.64,dark);detail(gun,0,.02,-.36,.24,.2,.55,metal)
for(let i=0;i<5;i++)detail(gun,0,.02,-.23-.08*i,.265,.23,.044,i%2?glow:dark)
detail(gun,0,.12,.07,.275,.092,.39,orange);detail(gun,0,.174,.08,.15,.025,.24,dark)
for(let i=0;i<4;i++)detail(gun,0,.19,.02+i*.045,.1,.009,.02,glow)
for(let i of [-1,1])detail(gun,i*.15,0,0,.05,.21,.53,orange)
for(let j of [-1,1]){
 for(let k=0;k<8;k++)detail(gun,j*.18,.015,.16-k*.046,.027,.12,.019,k===0?metal:dark)
 detail(gun,j*.137,.066,-.034,.034,.16,.042,metal)
 detail(gun,j*.116,.125,-.078,.018,.023,.41,metal)}
detail(gun,0,.012,.328,.25,.19,.03,metal)
detail(gun,0,.012,.35,.226,.16,.025,dark)
for(let k=0;k<3;k++)detail(gun,0,k*.035-.022,.367,.135-k*.024,.009,.011,glow)
let flash=detail(gun,0,0,-.72,.25,.25,.32,glow,new T.OctahedronGeometry())
let particles=[],sparks=Array.from({length:220},()=>{let m=detail(S,0,0,0,1,1,1,orange);m.visible=false;return m}),si=0
function burst(p,col,n=12){
for(let j=0;j<n;j++){let m=sparks[si++%sparks.length];m.visible=true;m.position.copy(p);m.material.color.set(j%3?col:0xffbf18);m.scale.setScalar(.07+Math.random()*.42);m.v=new V(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(16);m.life=.36+Math.random()*.56}}
let playing=false,started=false,kills=0,total=0,keys={},yaw=-1.4,pitch=.04,vy=0,shot=0,holding=false,sound=true,ac,nearby=[],stick=[0,0],clock=0
C.position.set(-4,2.5,1)
for(let i=0;i<4;i++)drone()
if(typeof Image!=='undefined'){
new T.TextureLoader().load('tiles.webp',t=>{
 t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true
 towers.material.map=t
 if(towers.localBatch)towers.localBatch.material.map=t
 R.shadowMap.needsUpdate=true
},undefined,()=>{/* Keep the built-in facade on slow or unavailable networks. */})}
const trim=batch(42000,null),roof=batch(1800,null)
let wedge=new T.Shape()
wedge.moveTo(-.5,0);wedge.lineTo(0,1);wedge.lineTo(.5,0);wedge.closePath()
roof.geometry=new T.ExtrudeGeometry(wedge,{depth:1,bevelEnabled:false}).translate(0,0,-.5).rotateY(Math.PI/2)
function facade(g){
const {w,d,num,style,mall}=g.spec
let range=Math.hypot(g.x-C.position.x,g.z-C.position.z)
if(range>145)return
let fine=range<55,mid=range<90,low=num<=7&&!mall&&style!==3
let stone=0xe5d8c4,rail=0x3a4956,glass=0x234253,base=style===4?0x693c33:0x4e5357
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
add(side*(w/2+.12),y+1.43,k*d*.25,.33,.18,d*.21,stone)
add(side*(w/2+.05),y+2.87,k*d*.25,.19,.1,d*.2,stone)}
if(fine){
for(let k=-5;k<=5;k++)add(x+k*w*.024,y+1.06,d/2+1.58,.04,1.03,.035,rail)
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
// Leaf sprays in radial clusters keep individual branches visible against the sky.
let verts=[],normals=[],uvs=[],idx=[]
for(let k=0;k<64;k++){
 let y=1-2*(k+.5)/64,r=Math.sqrt(1-y*y),ang=k*2.399
 let n=new V(Math.sin(ang)*r,y,Math.cos(ang)*r),center=n.clone().multiplyScalar(.39+.255*Math.sin(ang*4))
 let side=new V(Math.cos(ang),.21*Math.sin(k),-Math.sin(ang)).normalize().multiplyScalar(.26+.058*Math.sin(k))
 let up=new V().crossVectors(side,n).normalize().multiplyScalar(.26)
 for(let [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
 let q=center.clone().addScaledVector(side,u*2-1).addScaledVector(up,v*2-1)
 verts.push(q.x,q.y,q.z);normals.push(n.x,n.y,n.z);uvs.push(u,v)}
 let i=k*4;idx.push(i,i+2,i+1,i,i+3,i+2)
}
foliage.geometry=new T.BufferGeometry()
for(let [n,v,num] of [['position',verts,3],['normal',normals,3],['uv',uvs,2]])foliage.geometry.setAttribute(n,new T.Float32BufferAttribute(v,num))
foliage.geometry.setIndex(idx)
let leaves=tex(512,512,c=>{
for(let j=0;j<355;j++){
let angle=Math.random()*6.28,rr=226*Math.pow(Math.random(),.74)
let x=256+rr*Math.cos(angle),y=256+rr*Math.sin(angle)
c.fillStyle='hsl(79,18%,'+(45+Math.random()*54)+'%)'
c.beginPath();c.ellipse(x,y,12+Math.random()*18,6+Math.random()*8,Math.random()*Math.PI,0,7);c.fill()}})
foliage.material.map=leaves;foliage.material.alphaTest=.29;foliage.material.side=T.DoubleSide
const trunks=batch(4000,null);trunks.geometry=new T.CylinderGeometry(.22,.44,1,10)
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
if(mesh===trunks&&Math.hypot(g.x-C.position.x,g.z-C.position.z)<72){
 for(let i=0;i<6;i++){
 let a=i*2.4+p.i
 obj.position.set(p.pos.x+.61*Math.cos(a),3.34+.18*i,p.pos.z+.61*Math.sin(a))
 obj.quaternion.setFromUnitVectors(new V(0,1,0),new V(Math.cos(a),1.6,Math.sin(a)).normalize())
 obj.scale.set(.23,2.6,.23);obj.updateMatrix();mesh.setMatrixAt(mesh.count,obj.matrix);mesh.setColorAt(mesh.count++,color.set(p.col))
 }}
if(mesh===foliage&&Math.hypot(g.x-C.position.x,g.z-C.position.z)<75){
for(let k=0;k<7;k++){let a=k*2.4+p.i
obj.position.copy(p.pos).add(new V(Math.cos(a)*b.x*.59,Math.sin(a*3)*1.13,Math.sin(a)*b.x*.59))
obj.scale.setScalar(b.x*(.37+k*.05));obj.rotation.set(a,k,a*.4);obj.updateMatrix()
mesh.setMatrixAt(mesh.count,obj.matrix);mesh.setColorAt(mesh.count++,color.set(p.col).multiplyScalar(.86+.08*k))}}
}
}
let lastCenter=new V(9999,0,0)
for(let m of [blocks,towers]){S.remove(m);m.localBatch=batch(16000,m.material.map)}
function refresh(force=false){
if(!force&&lastCenter.distanceTo(C.position)<10)return
lastCenter.copy(C.position)
light.position.copy(C.position).add(new V(39,44,69));light.target.position.copy(C.position);R.shadowMap.needsUpdate=true
expandAround(C.position)
nearby=groups.filter(g=>g.alive&&(g.x-C.position.x)**2+(g.z-C.position.z)**2<270**2)
trim.count=roof.count=foliage.count=trunks.count=cabins.count=bodies.count=tires.count=0
nearby.sort((a,b)=>(a.x-C.position.x)**2+(a.z-C.position.z)**2-(b.x-C.position.x)**2-(b.z-C.position.z)**2)
for(let g of nearby)if(g.spec)facade(g);else if(g.type==="树"||g.type==="车")props(g)
for(let m of [trim,roof,foliage,trunks,cabins,bodies,tires]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
for(let m of [blocks,towers])m.localBatch.count=0
for(let g of nearby)for(let p of g.parts)if(p.alive&&!p.alt&&!g.shop){
let m=p.m,b=m.localBatch,i=b.count++
m.getMatrixAt(p.i,obj.matrix);b.setMatrixAt(i,obj.matrix)
m.getColorAt(p.i,color);b.setColorAt(i,color)}
for(let m of [blocks,towers]){let b=m.localBatch;b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true}
}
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
// Curved, tapered profiles for horns, fins, whiskers and decorative ribs.
function taper(parent,points,radii,material,sides=9){
 const path=new T.CatmullRomCurve3(points.map(p=>new V(...p))),n=(points.length-1)*5
 const geo=new T.TubeGeometry(path,n,1,sides,false),pos=geo.attributes.position
 for(let j=0;j<=n;j++){
 let p=path.getPointAt(j/n),f=j/n*(radii.length-1),i=Math.min(radii.length-2,Math.floor(f)),r=T.MathUtils.lerp(radii[i],radii[i+1],f-i)
 for(let k=0;k<=sides;k++){
 let l=j*(sides+1)+k,v=new V().fromBufferAttribute(pos,l).sub(p).multiplyScalar(r).add(p)
 pos.setXYZ(l,v.x,v.y,v.z)
 }}
 geo.computeVertexNormals();let mesh=new T.Mesh(geo,material);parent.add(mesh);return mesh
}
function guardian(a){
 let paint=(color,metalness=.32,roughness=.32)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const gilt=paint(0xffb74b,.6,.24),jade=paint(0x0e4450,.58),red=paint(0xc3281b,.41),ash=paint(0x161623),ivory=paint(0xffe7aa,.18),aqua=new T.MeshBasicMaterial({color:0x7efff8}),coral=paint(0x701516)
 const sphere=new T.SphereGeometry(1,24,18)
 function egg(m,x,y,z,w,h,d,angle=0,tilt=0){let o=new T.Mesh(sphere,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(tilt,0,angle);a.add(o);return o}
 function curve(m,pts,r){return taper(a,pts,r,m)}
 for(let j=0;j<11;j++){
 let t=j/10,x=Math.sin(t*5)*1.95,y=Math.sin(t*6)*.8-.18,z=-j*.52-.4,r=1-t*.65
 egg(jade,x,y,z,r,r*.92,r*.85)
 egg(gilt,x,y,z+.14,r*1.016,r*.937,.13)
 curve(red,[[x,y+r*.8,z],[x,y+r*1.35,z-.18],[x,y+r*1.6,z-.7]],[.21*r,.12*r,.004])
 }
 egg(red,0,.15,0,1.02,.85,1.16)
 egg(ash,0,-.35,1.07,.79,.46,.77)
 egg(red,0,-.71,1.06,.79,.24,.92,0,-.07)
 egg(gilt,0,-.59,1.11,.8,.106,.91)
 egg(coral,0,-.47,1.25,.66,.11,.7)
 egg(red,0,.06,1.26,.79,.33,.76)
 egg(gilt,0,-.08,1.28,.81,.15,.77)
 egg(red,0,.13,1.52,.76,.27,.57)
 for(let j of [-1,1]){
 const arc=(m,p,r)=>curve(m,p.map(([x,y,z])=>[x*j,y,z]),r)
 arc(gilt,[[.48,.65,-.24],[.65,1.16,-.62],[1.25,1.55,-1],[1.45,1.99,-1.44],[1.41,2.23,-1.72]],[.21,.18,.105,.072,.002])
 arc(gilt,[[.79,1.29,-.76],[.87,1.69,-.87],[.79,1.99,-.97]],[.13,.07,.002])
 arc(ivory,[[1.16,1.53,-1],[1.58,1.62,-1.19],[1.82,1.86,-1.3]],[.095,.066,.003])
 for(let k=0;k<6;k++){
 let y=.84-k*.236
 arc(gilt,[[.74,y*.6+.13,.58],[1.11,y+.15,.22],[1.45,y*1.48+.11,-.42],[1.69-k*.04,y*1.71,-1.05]],[.02,.042,.03,.001])
 arc(k%2?gilt:red,[[.64,y*.6,.54],[1.08,y,.12],[1.45,y*1.48,-.54],[1.7-k*.04,y*1.71,-1.05]],[.16,.234,.13,.004])
 }
 egg(jade,j*.89,-.02,.28,.27,.54,.55,j*.24)
 egg(gilt,j*.87,-.04,.49,.25,.33,.39)
 egg(ash,j*.49,.39,.89,.402,.26,.29,j*.34)
 egg(aqua,j*.5,.38,1.104,.234,.136,.138,j*.35)
 egg(jade,j*.49,.38,1.238,.024,.107,.018,j*.12)
 let gleam=new T.Sprite(new T.SpriteMaterial({map:haloMap,color:0x49edff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 gleam.position.set(j*.49,.38,1.33);gleam.scale.setScalar(1.4);a.add(gleam)
 for(let k=0;k<7;k++){
 let y=.22-k*.082
 arc(gilt,[[.77,y,.76],[.94,y+.08,.66],[1.12,y+.18,.47]],[.014,.026,.003])}
 arc(gilt,[[.11,.45,1.26],[.45,.58,1.22],[.83,.76,.9],[1.27,1.12,.3]],[.104,.123,.097,.01])
 arc(red,[[.12,.59,1.19],[.52,.74,1.03],[.97,.96,.58],[1.13,1.34,.18]],[.134,.17,.13,.003])
 egg(gilt,j*.32,.235,1.99,.206,.137,.106,j*.45)
 egg(ash,j*.32,.235,2.054,.145,.086,.073,j*.45)
 for(let h=0;h<4;h++){
 let x=.19+h*.137,z=1.99-h*.085
 arc(ivory,[[x,-.09,z],[x+.012,-.21,z+.017],[x+.04,h===3?-.55:-.31,z-.06]],[h===3?.1:.06,.05,.002])
 }
 arc(ivory,[[.64,-.53,1.69],[.68,-.33,1.76],[.67,-.24,1.82]],[.08,.047,.001])
 arc(gilt,[[.55,.1,1.83],[1.02,.01,1.65],[1.69,.42,1.11],[2.29,.4,.63],[2.64,.02,.24],[3.1,.21,-.5]],[.045,.033,.029,.018,.011,.001])
 arc(red,[[.42,-.74,1.11],[.55,-1.13,.93],[.83,-1.39,.23]],[.17,.128,.001])
 }
 for(let i=0;i<4;i++)egg(gilt,0,.64+i*.115,1.12-i*.27,.23,.13,.26,0,-.4)
 egg(aqua,0,.91,.74,.104,.19,.12)
 curve(gilt,[[0,-.74,1.59],[0,-1.1,1.53],[0,-1.48,1.04]],[.19,.11,.001])
}

function sculpt(o,k){
 let a=new T.Group();o.add(a)
 function bit(x,y,z,w,h,d,c,geo=rounded){return detail(a,x,y,z,w,h,d,c,geo)}
 function orb(x,y,z,w,h,d,c){return bit(x,y,z,w,h,d,c,ball)}
 let c=colors[k],gold=0xffbe30
 if(k===0){
 orb(0,0,0,2.25,2,2,c)
 for(let h of [-.72,-.51,0,.51,.72]){
 let w=Math.sqrt(1-h*h)
 bit(0,h,0,2.25*w,.01,2*w,gold,new T.CylinderGeometry(.51,.51,2.6,36))}
 for(let side of [-1,1])bit(0,side*1.12,0,1.04,.095,1.04,dark,new T.CylinderGeometry(.43,.55,1,32))
 halo(a,0,0,0,4.2)
 for(let j=0;j<8;j++){let t=j*Math.PI/4;bit(0,0,0,2.28,2.05,1,gold,ringGeo).rotation.y=t}
 for(let j of [-1,1])bit(0,j*.96,0,.9,.22,.9,gold)
 for(let j=-1;j<=1;j++)bit(j*.18,-1.37,0,.09,.7,.09,c)
 }else if(k===1){
 orb(0,0,0,1.7,1.58,3,0x128fba)
 for(let i=0;i<5;i++){
 let v=1.66*Math.sqrt(1-Math.pow(i*.17,2))
 bit(0,0,-i*.255,v,v*.94,.8,i%2?gold:glow,ringGeo)}
 for(let j of [-1,1]){
 bit(j*1.13,0,-.17,1.6,.21,1.1,c,new T.OctahedronGeometry(.65)).rotation.z=j*.3
 bit(0,j*.47,-1.58,.35,1,.62,c).rotation.x=-j*.56}
 bit(0,.8,-.23,.16,.76,.77,c).rotation.x=-.42
 }else if(k===2){
 orb(0,0,0,2,1.87,2,0x371d54)
 for(let j=0;j<4;j++){
 let t=j*1.57;orb(Math.cos(t)*1.1,Math.sin(t)*1.1,0,.85,.85,.96,[0x1cecff,c,gold,0x30283a][j])}
 for(let j=-2;j<3;j++)orb(j*.32,-.84,0,.3,.6+.58*Math.abs(Math.sin(j+1)),.4,c)
 }else{guardian(a);return a}
 for(let j of [-1,1]){
 let z=k===1?1.37:1
 orb(j*.36,.17,z,.56,.52,.43,dark);orb(j*.36,.18,z+.2,.24,.23,.14,glow)}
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
 u.models.forEach((m,i)=>m.visible=i===k);o.scale.setScalar(k===3?1.95:1);o.visible=true;u.warn.visible=false;u.hpLine.visible=!free&&k!==3;u.hpLine.scale.x=2;placeEnemy(o,front)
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
 let u=o.userData;u.hp-=n*(blessed?3:1);u.flash=.1;feedback(u.hp<=0);burst(o.position,colors[u.kind],u.hp<=0?32:7)
 u.hpLine.visible=u.kind!==3;u.hpLine.scale.x=Math.max(.01,2*u.hp/u.max)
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
// 理事长 · 灯笼亮起时可领取一次赐福
let blessed=false,wards=0,chair=null
function makeChair(){
 const o=new T.Group(),ink=0x201937,trim=0xdca956
 S.add(o)
 const cone=(y,top,base,h,col)=>detail(o,0,y,0,1,1,1,col,new T.CylinderGeometry(top,base,h,32))
 cone(1.04,.28,.47,1.48,ink)
 cone(.32,.47,.47,.045,trim)
 cone(1.26,.36,.365,.09,trim)
 detail(o,0,1.95,0,.49,.55,.46,0x121022,ball)
 cone(2.13,.12,.63,.22,ink)
 cone(2.02,.63,.63,.033,trim)
 cone(2.24,.04,.13,.06,trim)
 for(let s of [-1,1]){
  detail(o,s*.19,.2,0,.22,.38,.32,ink)
  detail(o,s*.37,1.41,0,.26,.78,.35,ink).rotation.z=s*.29
  detail(o,s*.47,1.08,0,.27,.08,.36,trim).rotation.z=s*.29
  detail(o,s*.1,1.93,.22,.105,.034,.03,glow,ball)
  detail(o,s*.1,1.58,.28,.04,.46,.04,trim).rotation.z=-s*.47
 }
 detail(o,0,1.36,.36,.12,.12,.04,glow).rotation.z=.785
 detail(o,.57,.98,.15,.04,.3,.04,trim)
 detail(o,.57,.79,.15,.28,.38,.28,glow,ball)
 for(let y of [.62,.96])detail(o,.57,y,.15,.21,.045,.21,trim)
 detail(o,.57,.51,.15,.04,.22,.04,trim)
 const circle=new T.Mesh(new T.RingGeometry(1.25,1.31,64),new T.MeshBasicMaterial({color:0xc399ff,side:T.DoubleSide}))
 circle.rotation.x=-Math.PI/2;circle.position.y=.08;o.add(circle)
 const map=tex(512,156,c=>{
  c.fillStyle='#201334ed';c.fillRect(6,6,500,144)
  c.strokeStyle='#e4b973';c.lineWidth=4;c.strokeRect(9,9,494,138)
  c.textAlign='center';c.fillStyle='#ffdf98';c.font='bold 68px sans-serif';c.fillText('理事长',256,77)
  c.fillStyle='#eee1ff';c.font='38px sans-serif';c.fillText('靠近获得赐福',256,129)
 })
 const label=new T.Sprite(new T.SpriteMaterial({map}));label.scale.set(3.5,1.07,1);o.add(label);o.userData.label=label
 return o
}
function positionChair(){
 if(blessed)return
 if(!chair)chair=makeChair()
 let z=55+Math.random()*40,x=297.36+.236*z+(Math.random()<.5?-3.5:3.5)
 if(free){
  for(let a of [.32,-.32,0,1,-1,2,-2,Math.PI]){
   x=C.position.x-9*Math.sin(yaw+a);z=C.position.z-9*Math.cos(yaw+a)
   if(clearPosition(x,z))break
  }
 }
 chair.position.set(x,heightAt(x,z)+.06,z)
 next=0
}
function giftHUD(){
 $('chairGift').hidden=false
 $('chairGift').textContent='✦ 理事长赐福　伤害 ×3'+(wards?'　护盾 ×'+wards:'')
}
function meetChair(){
 if(!chair||blessed)return
 let dx=C.position.x-chair.position.x,dz=C.position.z-chair.position.z
 chair.rotation.y=Math.atan2(dx,dz)
 chair.userData.label.position.y=3.05+.08*Math.sin(clock*3)
 if(Math.hypot(dx,dz)>3.6)return
 blessed=true;wards=5;hp=maxHP;charge=100;chair.visible=false;next=0
 giftHUD();updateVitals();tell('理事长：「去吧，咸塘的风会护着你。」',3)
 burst(chair.position.clone().add(new V(0,1.6,0)),0xffd881,28)
 ;[440,554,659,880].forEach((f,i)=>tone(f,f,.52,.26,'sine',i*.105))
}
function updateVitals(){
 $('life').innerHTML='<span><strong>+ '+hp+'</strong> / '+maxHP+'</span><span>'+points+' 分</span>'
 $('hpFill').style.width=100*hp/maxHP+'%'
 $('pulse').style.setProperty('--charge',charge+'%');$('power').textContent='潮汐 '+(charge===100?'就绪':charge+'%')+(matchMedia('(pointer:coarse)').matches?'':' [E]')
 $('pulse').classList.toggle('ready',charge===100)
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
 o.lookAt(p);if(k===3)o.rotateY(.36*Math.sin(t*.82)+.14);o.rotateZ(.14*Math.sin(t));u.timer-=dt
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
 if(wards>0){wards--;giftHUD();tone(820,480,.24,.32);tell(wards?'护盾抵挡了一次攻击':'护盾已耗尽',.85);continue}
 hp=Math.max(0,hp-12);comboTime=0;shake=.054;red=1;tone(240,46,.35,.47,'sawtooth')
 if(hp<=0){ended=true;pauseGame();break}
 }}
 $('danger').style.opacity=red
 updateVitals()
 notice-=dt;$('msg').style.opacity=notice>0?1:0
}

function shoot(assisted=null){
shot=rate;shake=Math.max(.008,shake);fireSound();C.updateMatrixWorld();ray.setFromCamera(zero,C)
if(assisted)ray.ray.direction.subVectors(assisted.position,C.position).normalize()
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
if(g.shop)g.shop.visible=false;boom();shake=.04;g.parts.forEach(removePart);total++;g.alive=false}
else if(piece.m===towers){
for(let q of g.parts)if(q.alive&&q.pos.y>piece.pos.y){
q.pos.y-=3.6;q.box.translate(new V(0,-3.6,0))
q.m.getMatrixAt(q.i,obj.matrix);obj.matrix.elements[13]-=3.6;q.m.setMatrixAt(q.i,obj.matrix)}}
refresh(true)
}}
else if(range<190){hit.y=heightAt(hit.x,hit.z);if(Math.abs(bank(hit.x,hit.z))<5.8&&Math.abs(lateral(hit.x,hit.z))>6.5){burst(hit,0x87ceeb);return}burst(hit,0x454453);let mark=detail(S,hit.x,hit.y+.025,hit.z,2.5,.04,2.5,0x242432,new T.CylinderGeometry(.5,.5,1,9));particles.push(mark);if(particles.length>120){let m=particles.shift();S.remove(m);m.geometry.dispose();m.material.dispose()}}
}
function pauseGame(win=false){
$('menu').classList.add('paused')
$('town').setAttribute('data-wave',String(wave))
playing=false;holding=false;keys={};touch=fireId=null;resetPad();$('focusRing').hidden=true;if(document.pointerLockElement)document.exitPointerLock()
$('menu').style.display='flex';$('hud').style.display='none';$('reset').hidden=false
$('tabs').hidden=true;$('mode').hidden=true;$('place').hidden=!free||choosing||ended;$('perks').hidden=!choosing
$('start').hidden=choosing||ended;$('start').textContent='继续游戏'
$('desc').textContent=(win?'巡防成功！':ended?'巡防失败':'已暂停')+'　击败 '+kills+' 个　得分 '+points+'　拆毁 '+total+' 件'
if(ended){tone(win?520:260,win?1040:65,.68,.38);$('reset').textContent='再来一局'}
}
function resumeGame(){
enableAudio()
let fresh=!started;playing=true;$('menu').style.display='none';$('hud').style.display='block'
if(fresh){free=$('mode').value==='free';if(!free){travel(4);yaw=checkpoints[0].yaw;pitch=.08}wave=1;begin()}
if(fresh){positionChair();if(mobile)setAssist(free?1:2)}
started=true
if(matchMedia('(pointer:fine)').matches&&navigator.userActivation?.isActive)try{canvas.requestPointerLock?.()?.catch(()=>{})}catch{}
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
$('desc').innerHTML=f?'自由探索周浦，怪物不会反击。':'从东南二村出发，沿周市路向南。<br>在祝家港路口右转，上桥迎战咸塘龙舟。'}
function modeSwitch(v){
 $('menu').classList.toggle('exploring',v==='free')
 $('mode').value=v;$('mode').onchange()
 $('patrol').classList.toggle('active',v==='guard');$('explore').classList.toggle('active',v==='free')
 $('start').lastChild.nodeValue=v==='guard'?'开始巡防':'进入街区'}
$('patrol').onclick=()=>modeSwitch('guard')
$('explore').onclick=()=>modeSwitch('free')
$('pause').onclick=()=>pauseGame()
onkeydown=e=>{keys[e.code]=true;if(e.code==='KeyE'&&!e.repeat)pulse();if(e.code==='KeyM'&&!e.repeat)$('audio').click();if(playing&&['KeyP','Escape'].includes(e.code))pauseGame()}
onkeyup=e=>keys[e.code]=false
onblur=()=>{if(playing)pauseGame()}
document.onpointerlockchange=()=>{if(playing&&!document.pointerLockElement)pauseGame()}
const mobile=matchMedia('(pointer:coarse)').matches
let assist=0,touch=null,padId=null,fireId=null,tx,ty,fx,fy
const screenPoint=new V()
function setAssist(mode){
 assist=mode
 $('assist').textContent=['手动射击','辅助瞄准','自动开火'][mode]
 $('assist').dataset.mode=mode
 $('focusRing').hidden=true
}
$('assist').onclick=()=>setAssist((assist+2)%3)
function mobileTarget(){
 if(!assist||!inZone())return null
 C.updateMatrixWorld()
 let best=null,score=Infinity
 for(let enemy of drones){
  if(!enemy.visible||enemy.userData.hidden>0)continue
  const p=screenPoint.copy(enemy.position).project(C)
  if(p.z<0||p.z>1||Math.abs(p.x)>.94||Math.abs(p.y)>.92)continue
  const d=Math.hypot(p.x*C.aspect,p.y)
  if(d>(assist===2?.85:.52)||d>=score||obstruct(C.position,enemy.position))continue
  best=enemy;score=d
 }
 return best
}
function touchCombat(){
 const enemy=mobileTarget(),ring=$('focusRing')
 ring.hidden=!enemy
 if(enemy){
  const p=screenPoint.copy(enemy.position).project(C)
  ring.style.left=(1+p.x)*50+'%';ring.style.top=(1-p.y)*50+'%'
 }
 if(shot<=0&&(holding||enemy&&assist===2))shoot(enemy)
}
function aim(x,y){yaw-=x;pitch=Math.max(-1.32,Math.min(1.35,pitch-y))}
function swipe(x,y){
 const scale=2.6/Math.min(620,Math.max(360,innerWidth))
 aim(x*scale,y*scale*.66)
}
canvas.onpointerdown=e=>{
 if(!playing)return
 if(sound&&ac?.state==='suspended')ac.resume()
 if(e.pointerType==='touch'){
  if(touch!==null)return
  touch=e.pointerId;tx=e.clientX;ty=e.clientY;canvas.setPointerCapture(touch)
 }else{
  if(e.pointerType==='mouse'&&!document.pointerLockElement)try{canvas.requestPointerLock?.()?.catch(()=>{})}catch{}
  holding=true;if(shot<=0)shoot()
 }
}
onpointermove=e=>{
 if(!playing)return
 if(e.pointerId===fireId){swipe(e.clientX-fx,e.clientY-fy);fx=e.clientX;fy=e.clientY}
 else if(e.pointerType==='mouse')aim(e.movementX*.0025,e.movementY*.0025)
 else if(e.pointerId===touch){swipe(e.clientX-tx,e.clientY-ty);tx=e.clientX;ty=e.clientY}
}
function resetPad(){
 padId=null;stick=[0,0];$('pad').style.setProperty('--sx','0px');$('pad').style.setProperty('--sy','0px')
}
function releaseControl(e){
 if(e.pointerType==='mouse')holding=false
 if(touch===e.pointerId)touch=null
 if(fireId===e.pointerId){holding=false;fireId=null}
 if(padId===e.pointerId)resetPad()
}
onpointerup=releaseControl
window.onpointercancel=window.onlostpointercapture=releaseControl
$('fire').onpointerdown=e=>{
 if(!playing||fireId!==null)return
 fireId=e.pointerId;fx=e.clientX;fy=e.clientY;e.currentTarget.setPointerCapture(fireId)
 holding=true;if(shot<=0)shoot(mobileTarget())
}
function steer(e){
 if(e.pointerId!==padId)return
 let pad=$('pad'),b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2
 let radius=b.width*.32,d=Math.hypot(x,y),power=Math.min(1,Math.max(0,(d/radius-.16)/.84))
 stick=d?[x/d*power,y/d*power]:[0,0]
 pad.style.setProperty('--sx',stick[0]*radius+'px');pad.style.setProperty('--sy',stick[1]*radius+'px')
}
$('pad').onpointerdown=e=>{
 if(!playing||padId!==null)return
 padId=e.pointerId;e.currentTarget.setPointerCapture(padId);steer(e)
}
$('pad').onpointermove=steer
function clearPosition(x,z){let p=C.position;return !blocked(x,z)&&!nearby.some(g=>g.alive&&Math.abs(g.x-x)<g.r+.4&&Math.abs(g.z-z)<g.r+.4&&g.parts.some(q=>{let b=q.box;return q.alive&&b.max.y>p.y-2&&b.min.y<p.y+.1&&x>b.min.x-.28&&x<b.max.x+.28&&z>b.min.z-.28&&z<b.max.z+.28}))}
function move(dt){
let p=C.position,u=(+!!keys.KeyD)-(!!keys.KeyA)+stick[0],v=(+!!keys.KeyS)-(!!keys.KeyW)+stick[1],speed=dt*14/Math.max(1,Math.hypot(u,v))

let x=p.x+(u*Math.cos(yaw)+v*Math.sin(yaw))*speed,z=p.z+(v*Math.cos(yaw)-u*Math.sin(yaw))*speed
if(x>bounds[0]&&x<bounds[2]&&clearPosition(x,p.z))p.x=x
if(z>bounds[1]&&z<bounds[3]&&clearPosition(p.x,z))p.z=z
let ground=heightAt(p.x,p.z)+2.2
if(keys.Space&&p.y<=ground+.04)vy=8
vy-=dt*21;p.y=Math.max(ground,p.y+vy*dt);if(p.y===ground)vy=0
}
function radar(){
refresh()
let c=$('map').getContext('2d'),{x,z}=C.position
c.fillStyle='#0d242a';c.fillRect(0,0,300,300);c.save();c.translate(150,150);c.scale(1.6,1.6);c.translate(-x,-z)
c.strokeStyle='#2d9fb0';c.lineWidth=11;c.beginPath();for(let [a,b] of canal)c.lineTo(a,b);c.stroke()
let street='周浦镇',min=35
for(let s of lines){if(Math.abs(s.a-x)>s.l+110||Math.abs(s.b-z)>s.l+110)continue
let d=dist(s,x,z);if(d>110)continue
if(s.n&&d<min){street=s.n;min=d}
c.strokeStyle='#517073';c.lineWidth=s.w;c.beginPath();c.moveTo(s.a,s.b);c.lineTo(s.a+s.dx,s.b+s.dz);c.stroke()}
c.strokeStyle='#fff0ad';c.lineWidth=8;c.beginPath();c.moveTo(286,119);c.lineTo(306,114);c.stroke()
if(Math.abs(span(x,z))<20&&Math.abs(lateral(x,z))<7)street='祝家港路 · 咸塘港'
c.fillStyle='#8caaac47'
for(let g of nearby)if(g.alive&&g.spec&&Math.abs(g.x-x)<100&&Math.abs(g.z-z)<100)c.fillRect(g.x-g.spec.w/2,g.z-g.spec.d/2,g.spec.w,g.spec.d)
if(started&&!free){
 c.strokeStyle='#58ffe2';c.lineWidth=1.45;c.setLineDash([3,3]);c.beginPath()
 c.moveTo(x,z);for(let a of checkpoints.slice(wave-1))c.lineTo(a.x,a.z);c.stroke();c.setLineDash([])
 c.strokeStyle='#ffdf44';c.lineWidth=2;c.beginPath();c.arc(here().x,here().z,here().r,0,7);c.stroke()}
for(let o of drones)if(o.visible){c.fillStyle='#ff482a';c.beginPath();c.arc(o.position.x,o.position.z,4,0,7);c.fill()}
for(let p of places){
let d=Math.hypot(x-p.x,z-p.z)
if(d<22)street=p.name
if(d<85){c.fillStyle='#ffdf9b';c.fillRect(p.x-3,p.z-3,6,6);c.font='bold 10px sans-serif';c.textAlign='center';c.lineWidth=2;c.strokeStyle='#172138';c.strokeText(p.name,p.x,p.z-7);c.fillText(p.name,p.x,p.z-7)}}
if(chair&&!blessed){
 let p=chair.position;c.save();c.translate(p.x,p.z)
 c.fillStyle='#632b98';c.strokeStyle='#ffdc9a';c.lineWidth=1.4;c.beginPath();c.arc(0,0,9,0,7);c.fill();c.stroke()
 c.font='bold 15px sans-serif';c.textAlign='center';c.fillStyle='white';c.fillText('?',0,5);c.restore()
}
c.restore();c.save();c.translate(150,150);c.rotate(-yaw);c.fillStyle='#ffce82';c.beginPath();c.moveTo(0,-18);c.lineTo(12,12);c.lineTo(0,6);c.lineTo(-12,12);c.fill();c.restore()
$('street').textContent=street;$('stat').innerHTML=free?'自由探索　击败 '+kills+'　拆毁 '+total:wave===4?'咸塘龙舟　<b>'+drones[0].userData.hp+' / 32</b>':here().name+'　击败 <b>'+down+' / '+goal+'</b>'
}
let last=0,next=0
function frame(ms){
let dt=Math.min(.05,(ms-last)/1000);last=ms
if(!playing){requestAnimationFrame(frame);return}
if(playing||!started){
if(hitStop>0){hitStop-=dt;dt*=.12}clock+=dt
if(playing){move(dt);meetChair();if(ms>next){radar();next=ms+180}}
C.rotation.set(playing?pitch:.13,yaw,0,'YXZ');sky.position.copy(C.position)
if(playing){combat(dt);shot-=dt;if(playing&&mobile)touchCombat();else if(playing&&holding&&shot<=0)shoot()}
marker-=dt;if(marker<=0){$('cross').textContent='';$('cross').style.color='white'}
shake*=Math.exp(-dt*19);C.rotation.x+=shake*Math.sin(clock*126);C.rotation.z=shake*Math.cos(clock*141)*.51
gun.visible=playing;gun.position.x=C.aspect<.85?.235:.32;gun.position.y=C.aspect<.85?-.44:-.32;flash.visible=shot>rate-.05;let kick=Math.max(0,shot/rate)
gun.position.z=-.59+kick*kick*.115;gun.rotation.x=kick*kick*.17
for(let m of sparks)if(m.visible){m.life-=dt;m.v.y-=23*dt;m.position.addScaledVector(m.v,dt);m.rotation.x+=dt*6;m.rotation.z+=dt*4;if(m.life<0||m.position.y<0)m.visible=false}
ripple.value=clock;district.visible=Math.hypot(C.position.x-296,C.position.z-110)<300
R.render(S,C);if(!window.worldPainted){window.worldPainted=true;performance.mark('worldPainted')}}
requestAnimationFrame(frame)}
travel(Number($('place').value));frame(0)

function travel(index){
if(started&&!free)return
let p=places[index]
C.position.set(p?p.x:-4,2.2,p?p.z:1)
yaw=p?Math.atan2(-p.u,-p.v):-1.4;pitch=p ? .15 : .04;vy=0
if(index===8){C.position.set(317,2.26,111);yaw=1.826;pitch=.035}
if(started){for(let b of bolts)b.visible=false;for(let o of drones)if(o.visible)placeEnemy(o,true)}
refresh(true);if(started&&free)positionChair();radar();next=0
}
$('place').onchange=e=>{travel(Number(e.target.value));$('desc').textContent=e.target.selectedIndex?'已选择 '+(places[Number(e.target.value)]?.name||'祝家港路 · 咸塘港')+' · 暂停可切换地点':'从周浦站出发，自由探索街区。'}

if(typeof document!=='undefined'&&document.body.dataset){
 sound=document.body.dataset.silent!=='yes'
 window.townReady=true
 performance.mark('townReady')
 $('start').disabled=false
 $('loadNote').hidden=true
 if(document.body.dataset.action==='listen')testAudio()
 if(document.body.dataset.action==='start')resumeGame()
}
