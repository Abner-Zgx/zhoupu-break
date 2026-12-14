(()=>{/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Il="160";var Nf=0,Rh=1,Hf=2;var uA=1,Dl=2,Nn=3,bn=0,Ot=1,Vt=2;var ri=0,Cs=1,Br=2,Uh=3,Lh=4,kf=5,bi=100,zf=101,Yf=102,Fh=103,Oh=104,Vf=200,Wf=201,Kf=202,Jf=203,kc=204,zc=205,qf=206,Xf=207,Zf=208,jf=209,$f=210,ed=211,td=212,nd=213,id=214,sd=0,rd=1,od=2,Oo=3,ad=4,cd=5,ld=6,hd=7,Rl=0,ud=1,Ad=2,oi=0,fd=1,dd=2,pd=3,gd=4,md=5,Bd=6;var AA=300,Qs=301,bs=302,Yc=303,Vc=304,Ca=306,Er=1e3,dn=1001,Wc=1002,zt=1003,Ph=1004;var cc=1005;var rn=1006,Ed=1007;var wr=1008;var ai=1009,wd=1010,Md=1011,Ul=1012,fA=1013,ii=1014,si=1015,Mr=1016,dA=1017,pA=1018,Di=1020,xd=1021,pn=1023,yd=1024,vd=1025,Ri=1026,Ts=1027,Cd=1028,gA=1029,Sd=1030,mA=1031,BA=1033,lc=33776,hc=33777,uc=33778,Ac=33779,Gh=35840,Nh=35841,Hh=35842,kh=35843,EA=36196,zh=37492,Yh=37496,Vh=37808,Wh=37809,Kh=37810,Jh=37811,qh=37812,Xh=37813,Zh=37814,jh=37815,$h=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,fc=36492,ru=36494,ou=36495,_d=36283,au=36284,cu=36285,lu=36286;var Po=2300,Go=2301,dc=2302,hu=2400,uu=2401,Au=2402;var wA=3e3,Ui=3001,Qd=3200,bd=3201,Ll=0,Td=1,on="",Bt="srgb",zn="srgb-linear",Fl="display-p3",Sa="display-p3-linear",No="linear",it="srgb",Ho="rec709",ko="p3";var ts=7680;var fu=519,Id=512,Dd=513,Rd=514,MA=515,Ud=516,Ld=517,Fd=518,Od=519,Kc=35044;var du="300 es",Jc=1035,kn=2e3,zo=2001,ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pu=1234567,ur=Math.PI/180,xr=180/Math.PI;function Qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Ol(n,e){return(n%e+e)%e}function Pd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Gd(n,e,t){return n!==e?(t-n)/(e-n):0}function Ar(n,e,t){return(1-t)*n+t*e}function Nd(n,e,t,i){return Ar(n,e,1-Math.exp(-t*i))}function Hd(n,e=1){return e-Math.abs(Ol(n,e*2)-e)}function kd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function zd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vd(n,e){return n+Math.random()*(e-n)}function Wd(n){return n*(.5-Math.random())}function Kd(n){n!==void 0&&(pu=n);let e=pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jd(n){return n*ur}function qd(n){return n*xr}function qc(n){return(n&n-1)===0&&n!==0}function Xd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zd(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),A=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*A,o*l);break;case"YZY":n.set(c*A,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*A,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xA={DEG2RAD:ur,RAD2DEG:xr,generateUUID:Qn,clamp:It,euclideanModulo:Ol,mapLinear:Pd,inverseLerp:Gd,lerp:Ar,damp:Nd,pingpong:Hd,smoothstep:kd,smootherstep:zd,randInt:Yd,randFloat:Vd,randFloatSpread:Wd,seededRandom:Kd,degToRad:Jd,radToDeg:qd,isPowerOfTwo:qc,ceilPowerOfTwo:Xd,floorPowerOfTwo:Yo,setQuaternionFromProperEuler:Zd,normalize:je,denormalize:_n},ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],A=i[2],d=i[5],g=i[8],B=s[0],p=s[3],f=s[6],w=s[1],m=s[4],x=s[7],_=s[2],S=s[5],Q=s[8];return r[0]=a*B+o*w+c*_,r[3]=a*p+o*m+c*S,r[6]=a*f+o*x+c*Q,r[1]=l*B+h*w+u*_,r[4]=l*p+h*m+u*S,r[7]=l*f+h*x+u*Q,r[2]=A*B+d*w+g*_,r[5]=A*p+d*m+g*S,r[8]=A*f+d*x+g*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,A=o*c-h*r,d=l*r-a*c,g=t*u+i*A+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/g;return e[0]=u*B,e[1]=(s*l-h*i)*B,e[2]=(o*i-s*a)*B,e[3]=A*B,e[4]=(h*t-s*c)*B,e[5]=(s*r-o*t)*B,e[6]=d*B,e[7]=(i*c-l*t)*B,e[8]=(a*t-i*r)*B,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Ve;function yA(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){let n=yr("canvas");return n.style.display="block",n}var gu={};function fr(n){n in gu||(gu[n]=!0,console.warn(n))}var mu=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bu=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oo={[zn]:{transfer:No,primaries:Ho,toReference:n=>n,fromReference:n=>n},[Bt]:{transfer:it,primaries:Ho,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Sa]:{transfer:No,primaries:ko,toReference:n=>n.applyMatrix3(Bu),fromReference:n=>n.applyMatrix3(mu)},[Fl]:{transfer:it,primaries:ko,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Bu),fromReference:n=>n.applyMatrix3(mu).convertLinearToSRGB()}},$d=new Set([zn,Sa]),$e={enabled:!0,_workingColorSpace:zn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!$d.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=oo[e].toReference,s=oo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return oo[n].primaries},getTransfer:function(n){return n===on?No:oo[n].transfer}};function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ns,Vo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ns===void 0&&(ns=yr("canvas")),ns.width=e.width,ns.height=e.height;let i=ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mc(s[a].image)):r.push(mc(s[a]))}else r=mc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,en=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=dn,s=dn,r=rn,a=wr,o=pn,c=ai,l=n.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Qn(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ui?Bt:on),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==AA)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Bt?Ui:wA}set encoding(e){fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ui?Bt:on}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=AA;en.DEFAULT_ANISOTROPY=1;var _t=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],A=c[1],d=c[5],g=c[9],B=c[2],p=c[6],f=c[10];if(Math.abs(h-A)<.01&&Math.abs(u-B)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+A)<.1&&Math.abs(u+B)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(l+1)/2,x=(d+1)/2,_=(f+1)/2,S=(h+A)/4,Q=(u+B)/4,L=(g+p)/4;return m>x&&m>_?m<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(m),s=S/i,r=Q/i):x>_?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=L/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=Q/r,s=L/r),this.set(i,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(u-B)*(u-B)+(A-h)*(A-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-B)/w,this.z=(A-h)/w,this.w=Math.acos((l+d+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends ci{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(fr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ui?Bt:on),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ko=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zc=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],A=r[a+0],d=r[a+1],g=r[a+2],B=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=A,e[t+1]=d,e[t+2]=g,e[t+3]=B;return}if(u!==B||c!==A||l!==d||h!==g){let p=1-o,f=c*A+l*d+h*g+u*B,w=f>=0?1:-1,m=1-f*f;if(m>Number.EPSILON){let _=Math.sqrt(m),S=Math.atan2(_,f*w);p=Math.sin(p*S)/_,o=Math.sin(o*S)/_}let x=o*w;if(c=c*p+A*x,l=l*p+d*x,h=h*p+g*x,u=u*p+B*x,p===1-o){let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],A=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*A,e[t+1]=c*g+h*A+l*u-o*d,e[t+2]=l*g+h*d+o*A-c*u,e[t+3]=h*g-o*u-c*A-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),A=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=A*h*u+l*d*g,this._y=l*d*u-A*h*g,this._z=l*h*g+A*d*u,this._w=l*h*u-A*d*g;break;case"YXZ":this._x=A*h*u+l*d*g,this._y=l*d*u-A*h*g,this._z=l*h*g-A*d*u,this._w=l*h*u+A*d*g;break;case"ZXY":this._x=A*h*u-l*d*g,this._y=l*d*u+A*h*g,this._z=l*h*g+A*d*u,this._w=l*h*u-A*d*g;break;case"ZYX":this._x=A*h*u-l*d*g,this._y=l*d*u+A*h*g,this._z=l*h*g-A*d*u,this._w=l*h*u+A*d*g;break;case"YZX":this._x=A*h*u+l*d*g,this._y=l*d*u+A*h*g,this._z=l*h*g-A*d*u,this._w=l*h*u-A*d*g;break;case"XZY":this._x=A*h*u-l*d*g,this._y=l*d*u-A*h*g,this._z=l*h*g+A*d*u,this._w=l*h*u+A*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],A=i+o+u;if(A>0){let d=.5/Math.sqrt(A+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,A=Math.sin(t*h)/l;return this._w=a*u+this._w*A,this._x=i*u+this._x*A,this._y=s*u+this._y*A,this._z=r*u+this._z*A,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new I,Eu=new li,gn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),co.subVectors(this.max,nr),is.subVectors(e.a,nr),ss.subVectors(e.b,nr),rs.subVectors(e.c,nr),jn.subVectors(ss,is),$n.subVectors(rs,ss),vi.subVectors(is,rs);let t=[0,-jn.z,jn.y,0,-$n.z,$n.y,0,-vi.z,vi.y,jn.z,0,-jn.x,$n.z,0,-$n.x,vi.z,0,-vi.x,-jn.y,jn.x,0,-$n.y,$n.x,0,-vi.y,vi.x,0];return!Ec(t,is,ss,rs,co)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,is,ss,rs,co))?!1:(lo.crossVectors(jn,$n),t=[lo.x,lo.y,lo.z],Ec(t,is,ss,rs,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ln=[new I,new I,new I,new I,new I,new I,new I,new I],un=new I,ao=new gn,is=new I,ss=new I,rs=new I,jn=new I,$n=new I,vi=new I,nr=new I,co=new I,lo=new I,Ci=new I;function Ec(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ci.fromArray(n,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),h=i.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var np=new gn,ir=new I,wc=new I,Vn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):np.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(wc)),this.expandByPoint(ir.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new I,Mc=new I,ho=new I,ei=new I,xc=new I,uo=new I,yc=new I,Is=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=ei.dot(this.direction),c=-ei.dot(ho),l=ei.lengthSq(),h=Math.abs(1-a*a),u,A,d,g;if(h>0)if(u=a*c-o,A=a*o-c,g=r*h,u>=0)if(A>=-g)if(A<=g){let B=1/h;u*=B,A*=B,d=u*(u+a*A+2*o)+A*(a*u+A+2*c)+l}else A=r,u=Math.max(0,-(a*A+o)),d=-u*u+A*(A+2*c)+l;else A=-r,u=Math.max(0,-(a*A+o)),d=-u*u+A*(A+2*c)+l;else A<=-g?(u=Math.max(0,-(-a*r+o)),A=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+A*(A+2*c)+l):A<=g?(u=0,A=Math.min(Math.max(-r,-c),r),d=A*(A+2*c)+l):(u=Math.max(0,-(a*r+o)),A=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+A*(A+2*c)+l);else A=a>0?-r:r,u=Math.max(0,-(a*A+o)),d=-u*u+A*(A+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mc).addScaledVector(ho,A),d}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);let i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,A=this.origin;return l>=0?(i=(e.min.x-A.x)*l,s=(e.max.x-A.x)*l):(i=(e.max.x-A.x)*l,s=(e.min.x-A.x)*l),h>=0?(r=(e.min.y-A.y)*h,a=(e.max.y-A.y)*h):(r=(e.max.y-A.y)*h,a=(e.min.y-A.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-A.z)*u,c=(e.max.z-A.z)*u):(o=(e.max.z-A.z)*u,c=(e.min.z-A.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,i,s,r){xc.subVectors(t,e),uo.subVectors(i,e),yc.crossVectors(xc,uo);let a=this.direction.dot(yc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);let c=o*this.direction.dot(uo.crossVectors(ei,uo));if(c<0)return null;let l=o*this.direction.dot(xc.cross(ei));if(l<0||c+l>a)return null;let h=-o*ei.dot(yc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,A,d,g,B,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,A,d,g,B,p)}set(e,t,i,s,r,a,o,c,l,h,u,A,d,g,B,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=A,f[3]=d,f[7]=g,f[11]=B,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let A=a*h,d=a*u,g=o*h,B=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=A-B*l,t[9]=-o*c,t[2]=B-A*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let A=c*h,d=c*u,g=l*h,B=l*u;t[0]=A+B*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=B+A*o,t[10]=a*c}else if(e.order==="ZXY"){let A=c*h,d=c*u,g=l*h,B=l*u;t[0]=A-B*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=B-A*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let A=a*h,d=a*u,g=o*h,B=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=A*l+B,t[1]=c*u,t[5]=B*l+A,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let A=a*c,d=a*l,g=o*c,B=o*l;t[0]=c*h,t[4]=B-A*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=A-B*u}else if(e.order==="XZY"){let A=a*c,d=a*l,g=o*c,B=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=A*u+B,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=B*u+A}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,i){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ti.crossVectors(i,jt),ti.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ti.crossVectors(i,jt)),ti.normalize(),Ao.crossVectors(jt,ti),s[0]=ti.x,s[4]=Ao.x,s[8]=jt.x,s[1]=ti.y,s[5]=Ao.y,s[9]=jt.y,s[2]=ti.z,s[6]=Ao.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],A=i[9],d=i[13],g=i[2],B=i[6],p=i[10],f=i[14],w=i[3],m=i[7],x=i[11],_=i[15],S=s[0],Q=s[4],L=s[8],M=s[12],C=s[1],F=s[5],z=s[9],ne=s[13],D=s[2],O=s[6],H=s[10],J=s[14],K=s[3],Y=s[7],$=s[11],ee=s[15];return r[0]=a*S+o*C+c*D+l*K,r[4]=a*Q+o*F+c*O+l*Y,r[8]=a*L+o*z+c*H+l*$,r[12]=a*M+o*ne+c*J+l*ee,r[1]=h*S+u*C+A*D+d*K,r[5]=h*Q+u*F+A*O+d*Y,r[9]=h*L+u*z+A*H+d*$,r[13]=h*M+u*ne+A*J+d*ee,r[2]=g*S+B*C+p*D+f*K,r[6]=g*Q+B*F+p*O+f*Y,r[10]=g*L+B*z+p*H+f*$,r[14]=g*M+B*ne+p*J+f*ee,r[3]=w*S+m*C+x*D+_*K,r[7]=w*Q+m*F+x*O+_*Y,r[11]=w*L+m*z+x*H+_*$,r[15]=w*M+m*ne+x*J+_*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],A=e[10],d=e[14],g=e[3],B=e[7],p=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*o*A+i*l*A+s*o*d-i*c*d)+B*(+t*c*d-t*l*A+r*a*A-s*a*d+s*l*h-r*c*h)+p*(+t*l*u-t*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+f*(-s*o*h-t*c*u+t*o*A+s*a*u-i*a*A+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],A=e[10],d=e[11],g=e[12],B=e[13],p=e[14],f=e[15],w=u*p*l-B*A*l+B*c*d-o*p*d-u*c*f+o*A*f,m=g*A*l-h*p*l-g*c*d+a*p*d+h*c*f-a*A*f,x=h*B*l-g*u*l+g*o*d-a*B*d-h*o*f+a*u*f,_=g*u*c-h*B*c-g*o*A+a*B*A+h*o*p-a*u*p,S=t*w+i*m+s*x+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/S;return e[0]=w*Q,e[1]=(B*A*r-u*p*r-B*s*d+i*p*d+u*s*f-i*A*f)*Q,e[2]=(o*p*r-B*c*r+B*s*l-i*p*l-o*s*f+i*c*f)*Q,e[3]=(u*c*r-o*A*r-u*s*l+i*A*l+o*s*d-i*c*d)*Q,e[4]=m*Q,e[5]=(h*p*r-g*A*r+g*s*d-t*p*d-h*s*f+t*A*f)*Q,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*f-t*c*f)*Q,e[7]=(a*A*r-h*c*r+h*s*l-t*A*l-a*s*d+t*c*d)*Q,e[8]=x*Q,e[9]=(g*u*r-h*B*r-g*i*d+t*B*d+h*i*f-t*u*f)*Q,e[10]=(a*B*r-g*o*r+g*i*l-t*B*l-a*i*f+t*o*f)*Q,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*d-t*o*d)*Q,e[12]=_*Q,e[13]=(h*B*s-g*u*s+g*i*A-t*B*A-h*i*p+t*u*p)*Q,e[14]=(g*o*s-a*B*s-g*i*c+t*B*c+a*i*p-t*o*p)*Q,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*A+t*o*A)*Q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,A=r*l,d=r*h,g=r*u,B=a*h,p=a*u,f=o*u,w=c*l,m=c*h,x=c*u,_=i.x,S=i.y,Q=i.z;return s[0]=(1-(B+f))*_,s[1]=(d+x)*_,s[2]=(g-m)*_,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(A+f))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(g+m)*Q,s[9]=(p-w)*Q,s[10]=(1-(A+B))*Q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let l=1/r,h=1/a,u=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=kn){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),A=(i+s)/(i-s),d,g;if(o===kn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===zo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=A,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=kn){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),A=(t+e)*l,d=(i+s)*h,g,B;if(o===kn)g=(a+r)*u,B=-2*u;else if(o===zo)g=r*u,B=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-A,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=B,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},os=new I,An=new rt,ip=new I(0,0,0),sp=new I(1,1,1),ti=new I,Ao=new I,jt=new I,wu=new rt,Mu=new li,Jo=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],A=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(A,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(A,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(A,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jo.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,xu=new I,as=new li,On=new rt,fo=new I,sr=new I,op=new I,ap=new li,yu=new I(1,0,0),vu=new I(0,1,0),Cu=new I(0,0,1),cp={type:"added"},lp={type:"removed"},Qt=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Jo,i=new li,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ve}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fo.copy(e):fo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(sr,fo,this.up):On.lookAt(fo,sr,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),as.setFromRotationMatrix(On),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(cp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),A=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),A.length>0&&(i.skeletons=A),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new I(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new I,Pn=new I,vc=new I,Gn=new I,cs=new I,ls=new I,Su=new I,Cc=new I,Sc=new I,_c=new I,po=!1,Ii=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fn.subVectors(s,t),Pn.subVectors(i,t),vc.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Pn),c=fn.dot(vc),l=Pn.dot(Pn),h=Pn.dot(vc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let A=1/u,d=(l*c-o*h)*A,g=(a*h-o*c)*A;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getUV(e,t,i,s,r,a,o,c){return po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),po=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(a,Gn.y),c.addScaledVector(o,Gn.z),c)}static isFrontFacing(e,t,i,s){return fn.subVectors(i,t),Pn.subVectors(e,t),fn.cross(Pn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),fn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),po=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,i),ls.subVectors(r,i),Cc.subVectors(e,i);let c=cs.dot(Cc),l=ls.dot(Cc);if(c<=0&&l<=0)return t.copy(i);Sc.subVectors(e,s);let h=cs.dot(Sc),u=ls.dot(Sc);if(h>=0&&u<=h)return t.copy(s);let A=c*u-h*l;if(A<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(cs,a);_c.subVectors(e,r);let d=cs.dot(_c),g=ls.dot(_c);if(g>=0&&d<=g)return t.copy(r);let B=d*l-c*g;if(B<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ls,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Su.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Su,o);let f=1/(p+B+A);return a=B*f,o=A*f,t.copy(i).addScaledVector(cs,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},go={h:0,s:0,l:0};function Qc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=Ol(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Qc(a,r,e+1/3),this.g=Qc(a,r,e),this.b=Qc(a,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let i=vA[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=gc(e.r),this.g=gc(e.g),this.b=gc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return $e.fromWorkingColorSpace(Ft.copy(this),e),Math.round(It(Ft.r*255,0,255))*65536+Math.round(It(Ft.g*255,0,255))*256+Math.round(It(Ft.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Ft.copy(this),t);let i=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Bt){$e.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,s=Ft.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(go);let i=Ar(ni.h,go.h,t),s=Ar(ni.s,go.s,t),r=Ar(ni.l,go.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new He;He.NAMES=vA;var hp=0,Wn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Cs,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=zc,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kc&&(i.blendSrc=this.blendSrc),this.blendDst!==zc&&(i.blendDst=this.blendDst),this.blendEquation!==bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Oo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mt=new I,mo=new ie,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kc&&(e.usage=this.usage),e}};var qo=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var up=0,sn=new rt,bc=new Qt,hs=new I,$t=new gn,rr=new gn,St=new I,bt=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yA(e)?Xo:qo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,i){return sn.makeTranslation(e,t,i),this.applyMatrix4(sn),this}scale(e,t,i){return sn.makeScale(e,t,i),this.applyMatrix4(sn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors($t.min,rr.min),$t.expandByPoint(St),St.addVectors($t.max,rr.max),$t.expandByPoint(St)):($t.expandByPoint(rr.min),$t.expandByPoint(rr.max))}$t.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)St.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(St));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)St.fromBufferAttribute(o,l),c&&(hs.fromBufferAttribute(e,l),St.add(hs)),s=Math.max(s,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let C=0;C<o;C++)l[C]=new I,h[C]=new I;let u=new I,A=new I,d=new I,g=new ie,B=new ie,p=new ie,f=new I,w=new I;function m(C,F,z){u.fromArray(s,C*3),A.fromArray(s,F*3),d.fromArray(s,z*3),g.fromArray(a,C*2),B.fromArray(a,F*2),p.fromArray(a,z*2),A.sub(u),d.sub(u),B.sub(g),p.sub(g);let ne=1/(B.x*p.y-p.x*B.y);isFinite(ne)&&(f.copy(A).multiplyScalar(p.y).addScaledVector(d,-B.y).multiplyScalar(ne),w.copy(d).multiplyScalar(B.x).addScaledVector(A,-p.x).multiplyScalar(ne),l[C].add(f),l[F].add(f),l[z].add(f),h[C].add(w),h[F].add(w),h[z].add(w))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let C=0,F=x.length;C<F;++C){let z=x[C],ne=z.start,D=z.count;for(let O=ne,H=ne+D;O<H;O+=3)m(i[O+0],i[O+1],i[O+2])}let _=new I,S=new I,Q=new I,L=new I;function M(C){Q.fromArray(r,C*3),L.copy(Q);let F=l[C];_.copy(F),_.sub(Q.multiplyScalar(Q.dot(F))).normalize(),S.crossVectors(L,F);let ne=S.dot(h[C])<0?-1:1;c[C*4]=_.x,c[C*4+1]=_.y,c[C*4+2]=_.z,c[C*4+3]=ne}for(let C=0,F=x.length;C<F;++C){let z=x[C],ne=z.start,D=z.count;for(let O=ne,H=ne+D;O<H;O+=3)M(i[O+0]),M(i[O+1]),M(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let A=0,d=i.count;A<d;A++)i.setXYZ(A,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let A=0,d=e.count;A<d;A+=3){let g=e.getX(A+0),B=e.getX(A+1),p=e.getX(A+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,B),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,B),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(B,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let A=0,d=t.count;A<d;A+=3)s.fromBufferAttribute(t,A+0),r.fromBufferAttribute(t,A+1),a.fromBufferAttribute(t,A+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(A+0,h.x,h.y,h.z),i.setXYZ(A+1,h.x,h.y,h.z),i.setXYZ(A+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,A=new l.constructor(c.length*h),d=0,g=0;for(let B=0,p=c.length;B<p;B++){o.isInterleavedBufferAttribute?d=c[B]*o.data.stride+o.offset:d=c[B]*h;for(let f=0;f<h;f++)A[g++]=l[d++]}return new Jt(A,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let A=l[h],d=e(A,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,A=l.length;u<A;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let A=0,d=u.length;A<d;A++)h.push(u[A].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_u=new rt,Si=new Is,Bo=new Vn,Qu=new I,us=new I,As=new I,fs=new I,Tc=new I,Eo=new I,wo=new ie,Mo=new ie,xo=new ie,bu=new I,Tu=new I,Iu=new I,yo=new I,vo=new I,st=class extends Qt{constructor(e=new bt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Tc.fromBufferAttribute(u,e),a?Eo.addScaledVector(Tc,h):Eo.addScaledVector(Tc.sub(t),h))}t.add(Eo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(Bo.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Bo,Qu)===null||Si.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),Si.copy(e.ray).applyMatrix4(_u),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,A=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,B=A.length;g<B;g++){let p=A[g],f=a[p.materialIndex],w=Math.max(p.start,d.start),m=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=w,_=m;x<_;x+=3){let S=o.getX(x),Q=o.getX(x+1),L=o.getX(x+2);s=Co(this,f,e,i,l,h,u,S,Q,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),B=Math.min(o.count,d.start+d.count);for(let p=g,f=B;p<f;p+=3){let w=o.getX(p),m=o.getX(p+1),x=o.getX(p+2);s=Co(this,a,e,i,l,h,u,w,m,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,B=A.length;g<B;g++){let p=A[g],f=a[p.materialIndex],w=Math.max(p.start,d.start),m=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=w,_=m;x<_;x+=3){let S=x,Q=x+1,L=x+2;s=Co(this,f,e,i,l,h,u,S,Q,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),B=Math.min(c.count,d.start+d.count);for(let p=g,f=B;p<f;p+=3){let w=p,m=p+1,x=p+2;s=Co(this,a,e,i,l,h,u,w,m,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ap(n,e,t,i,s,r,a,o){let c;if(e.side===Ot?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===bn,o),c===null)return null;vo.copy(o),vo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(vo);return l<t.near||l>t.far?null:{distance:l,point:vo.clone(),object:n}}function Co(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,us),n.getVertexPosition(c,As),n.getVertexPosition(l,fs);let h=Ap(n,e,t,i,us,As,fs,yo);if(h){s&&(wo.fromBufferAttribute(s,o),Mo.fromBufferAttribute(s,c),xo.fromBufferAttribute(s,l),h.uv=Ii.getInterpolation(yo,us,As,fs,wo,Mo,xo,new ie)),r&&(wo.fromBufferAttribute(r,o),Mo.fromBufferAttribute(r,c),xo.fromBufferAttribute(r,l),h.uv1=Ii.getInterpolation(yo,us,As,fs,wo,Mo,xo,new ie),h.uv2=h.uv1),a&&(bu.fromBufferAttribute(a,o),Tu.fromBufferAttribute(a,c),Iu.fromBufferAttribute(a,l),h.normal=Ii.getInterpolation(yo,us,As,fs,bu,Tu,Iu,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Ii.getNormal(us,As,fs,u.normal),h.face=u}return h}var hi=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],A=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function g(B,p,f,w,m,x,_,S,Q,L,M){let C=x/Q,F=_/L,z=x/2,ne=_/2,D=S/2,O=Q+1,H=L+1,J=0,K=0,Y=new I;for(let $=0;$<H;$++){let ee=$*F-ne;for(let fe=0;fe<O;fe++){let k=fe*C-z;Y[B]=k*w,Y[p]=ee*m,Y[f]=D,l.push(Y.x,Y.y,Y.z),Y[B]=0,Y[p]=0,Y[f]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(fe/Q),u.push(1-$/L),J+=1}}for(let $=0;$<L;$++)for(let ee=0;ee<Q;ee++){let fe=A+ee+O*$,k=A+ee+O*($+1),X=A+(ee+1)+O*($+1),de=A+(ee+1)+O*$;c.push(fe,k,de),c.push(k,X,de),K+=6}o.addGroup(d,K,M),d+=K,A+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function kt(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let s in i)e[s]=i[s]}return e}function fp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function CA(n){return n.getRenderTarget()===null?n.outputColorSpace:$e.workingColorSpace}var dp={clone:Ds,merge:kt},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Zo=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yt=class extends Zo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,ps=1,jc=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(ds,ps,e,t);s.layers=this.layers,this.add(s);let r=new Yt(ds,ps,e,t);r.layers=this.layers,this.add(r);let a=new Yt(ds,ps,e,t);a.layers=this.layers,this.add(a);let o=new Yt(ds,ps,e,t);o.layers=this.layers,this.add(o);let c=new Yt(ds,ps,e,t);c.layers=this.layers,this.add(c);let l=new Yt(ds,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),A=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let B=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=B,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,A,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jo=class extends en{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$c=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(fr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ui?Bt:on),this.texture=new jo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hi(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:ri});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===wr&&(t.minFilter=rn),new jc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ic=new I,mp=new I,Bp=new Ve,Hn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ic.subVectors(i,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ic),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bp.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new Vn,So=new I,Cr=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=kn){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],A=s[7],d=s[8],g=s[9],B=s[10],p=s[11],f=s[12],w=s[13],m=s[14],x=s[15];if(i[0].setComponents(c-r,A-l,p-d,x-f).normalize(),i[1].setComponents(c+r,A+l,p+d,x+f).normalize(),i[2].setComponents(c+a,A+h,p+g,x+w).normalize(),i[3].setComponents(c-a,A-h,p-g,x-w).normalize(),i[4].setComponents(c-o,A-u,p-B,x-m).normalize(),t===kn)i[5].setComponents(c+o,A+u,p+B,x+m).normalize();else if(t===zo)i[5].setComponents(o,u,B,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function SA(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ep(n,e){let t=e.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,A=l.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,A),l.onUploadCallback();let B;if(u instanceof Float32Array)B=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)B=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else B=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)B=n.SHORT;else if(u instanceof Uint32Array)B=n.UNSIGNED_INT;else if(u instanceof Int32Array)B=n.INT;else if(u instanceof Int8Array)B=n.BYTE;else if(u instanceof Uint8Array)B=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)B=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:B,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let A=h.array,d=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,l),d.count===-1&&g.length===0&&n.bufferSubData(u,0,A),g.length!==0){for(let B=0,p=g.length;B<p;B++){let f=g[B];t?n.bufferSubData(u,f.start*A.BYTES_PER_ELEMENT,A,f.start,f.count):n.bufferSubData(u,f.start*A.BYTES_PER_ELEMENT,A.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(u,d.offset*A.BYTES_PER_ELEMENT,A,d.offset,d.count):n.bufferSubData(u,d.offset*A.BYTES_PER_ELEMENT,A.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let A=i.get(l);(!A||A.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Rs=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,A=t/c,d=[],g=[],B=[],p=[];for(let f=0;f<h;f++){let w=f*A-a;for(let m=0;m<l;m++){let x=m*u-r;g.push(x,-w,0),B.push(0,0,1),p.push(m/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let m=w+l*f,x=w+l*(f+1),_=w+1+l*(f+1),S=w+1+l*f;d.push(m,x,S),d.push(x,_,S)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(B,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Up=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Eg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,_m=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ym=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ne={alphahash_fragment:wp,alphahash_pars_fragment:Mp,alphamap_fragment:xp,alphamap_pars_fragment:yp,alphatest_fragment:vp,alphatest_pars_fragment:Cp,aomap_fragment:Sp,aomap_pars_fragment:_p,batching_pars_vertex:Qp,batching_vertex:bp,begin_vertex:Tp,beginnormal_vertex:Ip,bsdfs:Dp,iridescence_fragment:Rp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Pp,color_fragment:Gp,color_pars_fragment:Np,color_pars_vertex:Hp,color_vertex:kp,common:zp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Kp,emissivemap_fragment:Jp,emissivemap_pars_fragment:qp,colorspace_fragment:Xp,colorspace_pars_fragment:Zp,envmap_fragment:jp,envmap_common_pars_fragment:$p,envmap_pars_fragment:eg,envmap_pars_vertex:tg,envmap_physical_pars_fragment:fg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_fragment:cg,lightmap_pars_fragment:lg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:Ag,lights_toon_fragment:dg,lights_toon_pars_fragment:pg,lights_phong_fragment:gg,lights_phong_pars_fragment:mg,lights_physical_fragment:Bg,lights_physical_pars_fragment:Eg,lights_fragment_begin:wg,lights_fragment_maps:Mg,lights_fragment_end:xg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Sg,map_fragment:_g,map_pars_fragment:Qg,map_particle_fragment:bg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Dg,morphcolor_vertex:Rg,morphnormal_vertex:Ug,morphtarget_pars_vertex:Lg,morphtarget_vertex:Fg,normal_fragment_begin:Og,normal_fragment_maps:Pg,normal_pars_fragment:Gg,normal_pars_vertex:Ng,normal_vertex:Hg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Wg,opaque_fragment:Kg,packing:Jg,premultiplied_alpha_fragment:qg,project_vertex:Xg,dithering_fragment:Zg,dithering_pars_fragment:jg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:cm,specularmap_fragment:lm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:Am,transmission_fragment:fm,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:gm,uv_vertex:mm,worldpos_vertex:Bm,background_vert:Em,background_frag:wm,backgroundCube_vert:Mm,backgroundCube_frag:xm,cube_vert:ym,cube_frag:vm,depth_vert:Cm,depth_frag:Sm,distanceRGBA_vert:_m,distanceRGBA_frag:Qm,equirect_vert:bm,equirect_frag:Tm,linedashed_vert:Im,linedashed_frag:Dm,meshbasic_vert:Rm,meshbasic_frag:Um,meshlambert_vert:Lm,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:Pm,meshnormal_vert:Gm,meshnormal_frag:Nm,meshphong_vert:Hm,meshphong_frag:km,meshphysical_vert:zm,meshphysical_frag:Ym,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Km,points_frag:Jm,shadow_vert:qm,shadow_frag:Xm,sprite_vert:Zm,sprite_frag:jm},le={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Sn={basic:{uniforms:kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new He(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:kt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:kt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new He(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:kt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:kt([le.points,le.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:kt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:kt([le.common,le.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:kt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:kt([le.sprite,le.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:kt([le.common,le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:kt([le.lights,le.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Sn.physical={uniforms:kt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var _o={r:0,b:0,g:0};function $m(n,e,t,i,s,r,a){let o=new He(0),c=r===!0?0:1,l,h,u=null,A=0,d=null;function g(p,f){let w=!1,m=f.isScene===!0?f.background:null;m&&m.isTexture&&(m=(f.backgroundBlurriness>0?t:e).get(m)),m===null?B(o,c):m&&m.isColor&&(B(m,1),w=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),m&&(m.isCubeTexture||m.mapping===Ca)?(h===void 0&&(h=new st(new hi(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ds(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,S,Q){this.matrixWorld.copyPosition(Q.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=$e.getTransfer(m.colorSpace)!==it,(u!==m||A!==m.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=m,A=m.version,d=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new st(new Rs(2,2),new an({name:"BackgroundMaterial",uniforms:Ds(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=$e.getTransfer(m.colorSpace)!==it,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||A!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,A=m.version,d=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function B(p,f){p.getRGB(_o,CA(n)),i.buffers.color.setClear(_o.r,_o.g,_o.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(p,f=1){o.set(p),c=f,B(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,B(o,c)},render:g}}function eB(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function u(D,O,H,J,K){let Y=!1;if(a){let $=B(J,H,O);l!==$&&(l=$,d(l.object)),Y=f(D,J,H,K),Y&&w(D,J,H,K)}else{let $=O.wireframe===!0;(l.geometry!==J.id||l.program!==H.id||l.wireframe!==$)&&(l.geometry=J.id,l.program=H.id,l.wireframe=$,Y=!0)}K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,L(D,O,H,J),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function A(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function B(D,O,H){let J=H.wireframe===!0,K=o[D.id];K===void 0&&(K={},o[D.id]=K);let Y=K[O.id];Y===void 0&&(Y={},K[O.id]=Y);let $=Y[J];return $===void 0&&($=p(A()),Y[J]=$),$}function p(D){let O=[],H=[],J=[];for(let K=0;K<s;K++)O[K]=0,H[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:J,object:D,attributes:{},index:null}}function f(D,O,H,J){let K=l.attributes,Y=O.attributes,$=0,ee=H.getAttributes();for(let fe in ee)if(ee[fe].location>=0){let X=K[fe],de=Y[fe];if(de===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),X===void 0||X.attribute!==de||de&&X.data!==de.data)return!0;$++}return l.attributesNum!==$||l.index!==J}function w(D,O,H,J){let K={},Y=O.attributes,$=0,ee=H.getAttributes();for(let fe in ee)if(ee[fe].location>=0){let X=Y[fe];X===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));let de={};de.attribute=X,X&&X.data&&(de.data=X.data),K[fe]=de,$++}l.attributes=K,l.attributesNum=$,l.index=J}function m(){let D=l.newAttributes;for(let O=0,H=D.length;O<H;O++)D[O]=0}function x(D){_(D,0)}function _(D,O){let H=l.newAttributes,J=l.enabledAttributes,K=l.attributeDivisors;H[D]=1,J[D]===0&&(n.enableVertexAttribArray(D),J[D]=1),K[D]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,O),K[D]=O)}function S(){let D=l.newAttributes,O=l.enabledAttributes;for(let H=0,J=O.length;H<J;H++)O[H]!==D[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function Q(D,O,H,J,K,Y,$){$===!0?n.vertexAttribIPointer(D,O,H,K,Y):n.vertexAttribPointer(D,O,H,J,K,Y)}function L(D,O,H,J){if(i.isWebGL2===!1&&(D.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let K=J.attributes,Y=H.getAttributes(),$=O.defaultAttributeValues;for(let ee in Y){let fe=Y[ee];if(fe.location>=0){let k=K[ee];if(k===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let X=k.normalized,de=k.itemSize,xe=t.get(k);if(xe===void 0)continue;let Be=xe.buffer,Te=xe.type,Le=xe.bytesPerElement,ye=i.isWebGL2===!0&&(Te===n.INT||Te===n.UNSIGNED_INT||k.gpuType===fA);if(k.isInterleavedBufferAttribute){let Re=k.data,b=Re.stride,oe=k.offset;if(Re.isInstancedInterleavedBuffer){for(let W=0;W<fe.locationSize;W++)_(fe.location+W,Re.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let W=0;W<fe.locationSize;W++)x(fe.location+W);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let W=0;W<fe.locationSize;W++)Q(fe.location+W,de/fe.locationSize,Te,X,b*Le,(oe+de/fe.locationSize*W)*Le,ye)}else{if(k.isInstancedBufferAttribute){for(let Re=0;Re<fe.locationSize;Re++)_(fe.location+Re,k.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Re=0;Re<fe.locationSize;Re++)x(fe.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Re=0;Re<fe.locationSize;Re++)Q(fe.location+Re,de/fe.locationSize,Te,X,de*Le,de/fe.locationSize*Re*Le,ye)}}else if($!==void 0){let X=$[ee];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(fe.location,X);break;case 3:n.vertexAttrib3fv(fe.location,X);break;case 4:n.vertexAttrib4fv(fe.location,X);break;default:n.vertexAttrib1fv(fe.location,X)}}}}S()}function M(){z();for(let D in o){let O=o[D];for(let H in O){let J=O[H];for(let K in J)g(J[K].object),delete J[K];delete O[H]}delete o[D]}}function C(D){if(o[D.id]===void 0)return;let O=o[D.id];for(let H in O){let J=O[H];for(let K in J)g(J[K].object),delete J[K];delete O[H]}delete o[D.id]}function F(D){for(let O in o){let H=o[O];if(H[D.id]===void 0)continue;let J=H[D.id];for(let K in J)g(J[K].object),delete J[K];delete H[D.id]}}function z(){ne(),h=!0,l!==c&&(l=c,d(l.object))}function ne(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:z,resetDefaultState:ne,dispose:M,releaseStatesOfGeometry:C,releaseStatesOfProgram:F,initAttributes:m,enableAttribute:x,disableUnusedAttributes:S}}function tB(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,A){if(A===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,A),t.update(u,r,A)}function l(h,u,A){if(A===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<A;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,A);let g=0;for(let B=0;B<A;B++)g+=u[B];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function nB(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(Q){if(Q==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),B=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),m=A>0,x=a||e.has("OES_texture_float"),_=m&&x,S=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:A,maxTextureSize:d,maxCubemapSize:g,maxAttributes:B,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:w,vertexTextures:m,floatFragmentTextures:x,floatVertexTextures:_,maxSamples:S}}function iB(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Hn,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,A){let d=u.length!==0||A||i!==0||s;return s=A,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,A){t=h(u,A,0)},this.setState=function(u,A,d){let g=u.clippingPlanes,B=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let w=r?0:i,m=w*4,x=f.clippingState||null;c.value=x,x=h(g,A,m,d);for(let _=0;_!==m;++_)x[_]=t[_];f.clippingState=x,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,A,d,g){let B=u!==null?u.length:0,p=null;if(B!==0){if(p=c.value,g!==!0||p===null){let f=d+B*4,w=A.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<f)&&(p=new Float32Array(f));for(let m=0,x=d;m!==B;++m,x+=4)a.copy(u[m]).applyMatrix4(w,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=B,e.numIntersection=0,p}}function sB(n){let e=new WeakMap;function t(a,o){return o===Yc?a.mapping=Qs:o===Vc&&(a.mapping=bs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yc||o===Vc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new $c(c.height/2);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $o=class extends Zo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xs=4,Du=[.125,.215,.35,.446,.526,.582],Ti=20,Dc=new $o,Ru=new He,Rc=null,Uc=0,Lc=0,Qi=(1+Math.sqrt(5))/2,gs=1/Qi,Uu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Qi,gs),new I(0,Qi,-gs),new I(gs,0,Qi),new I(-gs,0,Qi),new I(Qi,gs,0),new I(-Qi,gs,0)],ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Rc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Uc,Lc),e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Mr,format:pn,colorSpace:zn,depthBuffer:!1},s=Lu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rB(r)),this._blurMaterial=oB(r,e,t)}return s}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,i,s){let o=new Yt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,A=h.toneMapping;h.getClearColor(Ru),h.toneMapping=oi,h.autoClear=!1;let d=new Wt({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),g=new st(new hi,d),B=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,B=!0):(d.color.copy(Ru),B=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):w===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let m=this._cubeSize;Qo(s,w*m,f>2?m:0,m,m),h.setRenderTarget(s),B&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=A,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Qs||e.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Qo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Dc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uu[(s-1)%Uu.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[s],l),A=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ti-1),B=r/g,p=isFinite(r)?1+Math.floor(h*B):Ti;p>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ti}`);let f=[],w=0;for(let Q=0;Q<Ti;++Q){let L=Q/B,M=Math.exp(-L*L/2);f.push(M),Q===0?w+=M:Q<p&&(w+=2*M)}for(let Q=0;Q<f.length;Q++)f[Q]=f[Q]/w;A.envMap.value=e.texture,A.samples.value=p,A.weights.value=f,A.latitudinal.value=a==="latitudinal",o&&(A.poleAxis.value=o);let{_lodMax:m}=this;A.dTheta.value=g,A.mipInt.value=m-i;let x=this._sizeLods[s],_=3*x*(s>m-xs?s-m+xs:0),S=4*(this._cubeSize-x);Qo(t,_,S,3*x,2*x),c.setRenderTarget(t),c.render(u,Dc)}};function rB(n){let e=[],t=[],i=[],s=n,r=n-xs+1+Du.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-xs?c=Du[a-n+xs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,A=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,B=3,p=2,f=1,w=new Float32Array(B*g*d),m=new Float32Array(p*g*d),x=new Float32Array(f*g*d);for(let S=0;S<d;S++){let Q=S%3*2/3-1,L=S>2?0:-1,M=[Q,L,0,Q+2/3,L,0,Q+2/3,L+1,0,Q,L,0,Q+2/3,L+1,0,Q,L+1,0];w.set(M,B*g*S),m.set(A,p*g*S);let C=[S,S,S,S,S,S];x.set(C,f*g*S)}let _=new bt;_.setAttribute("position",new Jt(w,B)),_.setAttribute("uv",new Jt(m,p)),_.setAttribute("faceIndex",new Jt(x,f)),e.push(_),s>xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lu(n,e,t){let i=new Yn(n,e,t);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function oB(n,e,t){let i=new Float32Array(Ti),s=new I(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Fu(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Ou(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Pl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function aB(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Yc||c===Vc,h=c===Qs||c===bs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new ea(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new ea(n));let A=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,A),o.addEventListener("dispose",r),A.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function cB(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lB(n,e,t,i){let s={},r=new WeakMap;function a(u){let A=u.target;A.index!==null&&e.remove(A.index);for(let g in A.attributes)e.remove(A.attributes[g]);for(let g in A.morphAttributes){let B=A.morphAttributes[g];for(let p=0,f=B.length;p<f;p++)e.remove(B[p])}A.removeEventListener("dispose",a),delete s[A.id];let d=r.get(A);d&&(e.remove(d),r.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function o(u,A){return s[A.id]===!0||(A.addEventListener("dispose",a),s[A.id]=!0,t.memory.geometries++),A}function c(u){let A=u.attributes;for(let g in A)e.update(A[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let B=d[g];for(let p=0,f=B.length;p<f;p++)e.update(B[p],n.ARRAY_BUFFER)}}function l(u){let A=[],d=u.index,g=u.attributes.position,B=0;if(d!==null){let w=d.array;B=d.version;for(let m=0,x=w.length;m<x;m+=3){let _=w[m+0],S=w[m+1],Q=w[m+2];A.push(_,S,S,Q,Q,_)}}else if(g!==void 0){let w=g.array;B=g.version;for(let m=0,x=w.length/3-1;m<x;m+=3){let _=m+0,S=m+1,Q=m+2;A.push(_,S,S,Q,Q,_)}}else return;let p=new(yA(A)?Xo:qo)(A,1);p.version=B;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let A=r.get(u);if(A){let d=u.index;d!==null&&A.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function hB(n,e,t,i){let s=i.isWebGL2,r;function a(d){r=d}let o,c;function l(d){o=d.type,c=d.bytesPerElement}function h(d,g){n.drawElements(r,g,o,d*c),t.update(g,r,1)}function u(d,g,B){if(B===0)return;let p,f;if(s)p=n,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,g,o,d*c,B),t.update(g,r,B)}function A(d,g,B){if(B===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<B;f++)this.render(d[f]/c,g[f]);else{p.multiDrawElementsWEBGL(r,g,0,o,d,0,B);let f=0;for(let w=0;w<B;w++)f+=g[w];t.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=A}function uB(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function AB(n,e){return n[0]-e[0]}function fB(n,e){return Math.abs(e[1])-Math.abs(n[1])}function dB(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new _t,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let A=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,B=r.get(h);if(B===void 0||B.count!==g){let D=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",D)};B!==void 0&&B.texture.dispose();let w=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],Q=h.morphAttributes.color||[],L=0;w===!0&&(L=1),m===!0&&(L=2),x===!0&&(L=3);let M=h.attributes.position.count*L,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let F=new Float32Array(M*C*4*g),z=new Ko(F,M,C,g);z.type=si,z.needsUpdate=!0;let ne=L*4;for(let O=0;O<g;O++){let H=_[O],J=S[O],K=Q[O],Y=M*C*4*O;for(let $=0;$<H.count;$++){let ee=$*ne;w===!0&&(a.fromBufferAttribute(H,$),F[Y+ee+0]=a.x,F[Y+ee+1]=a.y,F[Y+ee+2]=a.z,F[Y+ee+3]=0),m===!0&&(a.fromBufferAttribute(J,$),F[Y+ee+4]=a.x,F[Y+ee+5]=a.y,F[Y+ee+6]=a.z,F[Y+ee+7]=0),x===!0&&(a.fromBufferAttribute(K,$),F[Y+ee+8]=a.x,F[Y+ee+9]=a.y,F[Y+ee+10]=a.z,F[Y+ee+11]=K.itemSize===4?a.w:1)}}B={count:g,texture:z,size:new ie(M,C)},r.set(h,B),h.addEventListener("dispose",D)}let p=0;for(let w=0;w<A.length;w++)p+=A[w];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",A),u.getUniforms().setValue(n,"morphTargetsTexture",B.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",B.size)}else{let d=A===void 0?0:A.length,g=i[h.id];if(g===void 0||g.length!==d){g=[];for(let m=0;m<d;m++)g[m]=[m,0];i[h.id]=g}for(let m=0;m<d;m++){let x=g[m];x[0]=m,x[1]=A[m]}g.sort(fB);for(let m=0;m<8;m++)m<d&&g[m][1]?(o[m][0]=g[m][0],o[m][1]=g[m][1]):(o[m][0]=Number.MAX_SAFE_INTEGER,o[m][1]=0);o.sort(AB);let B=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let m=0;m<8;m++){let x=o[m],_=x[0],S=x[1];_!==Number.MAX_SAFE_INTEGER&&S?(B&&h.getAttribute("morphTarget"+m)!==B[_]&&h.setAttribute("morphTarget"+m,B[_]),p&&h.getAttribute("morphNormal"+m)!==p[_]&&h.setAttribute("morphNormal"+m,p[_]),s[m]=S,f+=S):(B&&h.hasAttribute("morphTarget"+m)===!0&&h.deleteAttribute("morphTarget"+m),p&&h.hasAttribute("morphNormal"+m)===!0&&h.deleteAttribute("morphNormal"+m),s[m]=0)}let w=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",w),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function pB(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let A=c.skeleton;s.get(A)!==l&&(A.update(),s.set(A,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var ta=class extends en{constructor(e,t,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:Ri,h!==Ri&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ri&&(i=ii),i===void 0&&h===Ts&&(i=Di),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zt,this.minFilter=c!==void 0?c:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_A=new en,QA=new ta(1,1);QA.compareFunction=MA;var bA=new Ko,TA=new Zc,IA=new jo,Pu=[],Gu=[],Nu=new Float32Array(16),Hu=new Float32Array(9),ku=new Float32Array(4);function Os(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _a(n,e){let t=Gu[e];t===void 0&&(t=new Int32Array(e),Gu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gB(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function BB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function EB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function wB(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;ku.set(i),n.uniformMatrix2fv(this.addr,!1,ku),wt(t,i)}}function MB(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Hu.set(i),n.uniformMatrix3fv(this.addr,!1,Hu),wt(t,i)}}function xB(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Nu.set(i),n.uniformMatrix4fv(this.addr,!1,Nu),wt(t,i)}}function yB(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function CB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function SB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function _B(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function QB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function bB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function TB(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function IB(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?QA:_A;t.setTexture2D(e||r,s)}function DB(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||TA,s)}function RB(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||IA,s)}function UB(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bA,s)}function LB(n){switch(n){case 5126:return gB;case 35664:return mB;case 35665:return BB;case 35666:return EB;case 35674:return wB;case 35675:return MB;case 35676:return xB;case 5124:case 35670:return yB;case 35667:case 35671:return vB;case 35668:case 35672:return CB;case 35669:case 35673:return SB;case 5125:return _B;case 36294:return QB;case 36295:return bB;case 36296:return TB;case 35678:case 36198:case 36298:case 36306:case 35682:return IB;case 35679:case 36299:case 36307:return DB;case 35680:case 36300:case 36308:case 36293:return RB;case 36289:case 36303:case 36311:case 36292:return UB}}function FB(n,e){n.uniform1fv(this.addr,e)}function OB(n,e){let t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function PB(n,e){let t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function GB(n,e){let t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function NB(n,e){let t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function HB(n,e){let t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kB(n,e){let t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zB(n,e){n.uniform1iv(this.addr,e)}function YB(n,e){n.uniform2iv(this.addr,e)}function VB(n,e){n.uniform3iv(this.addr,e)}function WB(n,e){n.uniform4iv(this.addr,e)}function KB(n,e){n.uniform1uiv(this.addr,e)}function JB(n,e){n.uniform2uiv(this.addr,e)}function qB(n,e){n.uniform3uiv(this.addr,e)}function XB(n,e){n.uniform4uiv(this.addr,e)}function ZB(n,e,t){let i=this.cache,s=e.length,r=_a(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||_A,r[a])}function jB(n,e,t){let i=this.cache,s=e.length,r=_a(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||TA,r[a])}function $B(n,e,t){let i=this.cache,s=e.length,r=_a(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||IA,r[a])}function eE(n,e,t){let i=this.cache,s=e.length,r=_a(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bA,r[a])}function tE(n){switch(n){case 5126:return FB;case 35664:return OB;case 35665:return PB;case 35666:return GB;case 35674:return NB;case 35675:return HB;case 35676:return kB;case 5124:case 35670:return zB;case 35667:case 35671:return YB;case 35668:case 35672:return VB;case 35669:case 35673:return WB;case 5125:return KB;case 36294:return JB;case 36295:return qB;case 36296:return XB;case 35678:case 36198:case 36298:case 36306:case 35682:return ZB;case 35679:case 36299:case 36307:return jB;case 35680:case 36300:case 36308:case 36293:return $B;case 36289:case 36303:case 36311:case 36292:return eE}}var el=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=LB(t.type)}},tl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tE(t.type)}},nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function zu(n,e){n.seq.push(e),n.map[e.id]=e}function nE(n,e,t){let i=n.name,s=i.length;for(Fc.lastIndex=0;;){let r=Fc.exec(i),a=Fc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zu(t,l===void 0?new el(o,n,e):new tl(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new nl(o),zu(t,u)),t=u}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);nE(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Yu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var iE=37297,sE=0;function rE(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function oE(n){let e=$e.getPrimaries($e.workingColorSpace),t=$e.getPrimaries(n),i;switch(e===t?i="":e===ko&&t===Ho?i="LinearDisplayP3ToLinearSRGB":e===Ho&&t===ko&&(i="LinearSRGBToLinearDisplayP3"),n){case zn:case Sa:return[i,"LinearTransferOETF"];case Bt:case Fl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Vu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+rE(n.getShaderSource(e),a)}else return s}function aE(n,e){let t=oE(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function cE(n,e){let t;switch(e){case fd:t="Linear";break;case dd:t="Reinhard";break;case pd:t="OptimizedCineon";break;case gd:t="ACESFilmic";break;case Bd:t="AgX";break;case md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function lE(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ys).join(`
`)}function hE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ys).join(`
`)}function uE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function AE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ys(n){return n!==""}function Wu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fE=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(n){return n.replace(fE,pE)}var dE=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function pE(n,e){let t=Ne[e];if(t===void 0){let i=dE.get(e);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return il(t)}var gE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(n){return n.replace(gE,mE)}function mE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function BE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uA?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Dl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function EE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qs:case bs:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wE(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bs:e="ENVMAP_MODE_REFRACTION";break}return e}function ME(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case Ad:e="ENVMAP_BLENDING_ADD";break}return e}function xE(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function yE(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=BE(t),l=EE(t),h=wE(t),u=ME(t),A=xE(t),d=t.isWebGL2?"":lE(t),g=hE(t),B=uE(r),p=s.createProgram(),f,w,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B].filter(ys).join(`
`),f.length>0&&(f+=`
`),w=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B].filter(ys).join(`
`),w.length>0&&(w+=`
`)):(f=[qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),w=[d,qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,B,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",A?"#define CUBEUV_TEXEL_WIDTH "+A.texelWidth:"",A?"#define CUBEUV_TEXEL_HEIGHT "+A.texelHeight:"",A?"#define CUBEUV_MAX_MIP "+A.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Ne.tonemapping_pars_fragment:"",t.toneMapping!==oi?cE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,aE("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),a=il(a),a=Wu(a,t),a=Ku(a,t),o=il(o),o=Wu(o,t),o=Ku(o,t),a=Ju(a),o=Ju(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,w=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let x=m+f+a,_=m+w+o,S=Yu(s,s.VERTEX_SHADER,x),Q=Yu(s,s.FRAGMENT_SHADER,_);s.attachShader(p,S),s.attachShader(p,Q),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(z){if(n.debug.checkShaderErrors){let ne=s.getProgramInfoLog(p).trim(),D=s.getShaderInfoLog(S).trim(),O=s.getShaderInfoLog(Q).trim(),H=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,Q);else{let K=Vu(s,S,"vertex"),Y=Vu(s,Q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ne+`
`+K+`
`+Y)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(D===""||O==="")&&(J=!1);J&&(z.diagnostics={runnable:H,programLog:ne,vertexShader:{log:D,prefix:f},fragmentShader:{log:O,prefix:w}})}s.deleteShader(S),s.deleteShader(Q),M=new _s(s,p),C=AE(s,p)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,iE)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=Q,this}var vE=0,sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rl(e),t.set(e,i)),i}},rl=class{constructor(e){this.id=vE++,this.code=e,this.usedTimes=0}};function CE(n,e,t,i,s,r,a){let o=new vr,c=new sl,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,A=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function B(M){return M===0?"uv":`uv${M}`}function p(M,C,F,z,ne){let D=z.fog,O=ne.geometry,H=M.isMeshStandardMaterial?z.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),K=J&&J.mapping===Ca?J.image.height:null,Y=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ee=$!==void 0?$.length:0,fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let k,X,de,xe;if(Y){let Gt=Sn[Y];k=Gt.vertexShader,X=Gt.fragmentShader}else k=M.vertexShader,X=M.fragmentShader,c.update(M),de=c.getVertexShaderID(M),xe=c.getFragmentShaderID(M);let Be=n.getRenderTarget(),Te=ne.isInstancedMesh===!0,Le=ne.isBatchedMesh===!0,ye=!!M.map,Re=!!M.matcap,b=!!J,oe=!!M.aoMap,W=!!M.lightMap,se=!!M.bumpMap,V=!!M.normalMap,Ce=!!M.displacementMap,pe=!!M.emissiveMap,y=!!M.metalnessMap,E=!!M.roughnessMap,U=M.anisotropy>0,te=M.clearcoat>0,Z=M.iridescence>0,q=M.sheen>0,Me=M.transmission>0,he=U&&!!M.anisotropyMap,Ee=te&&!!M.clearcoatMap,_e=te&&!!M.clearcoatNormalMap,Oe=te&&!!M.clearcoatRoughnessMap,j=Z&&!!M.iridescenceMap,qe=Z&&!!M.iridescenceThicknessMap,We=q&&!!M.sheenColorMap,Ue=q&&!!M.sheenRoughnessMap,Se=!!M.specularMap,we=!!M.specularColorMap,Ge=!!M.specularIntensityMap,Ze=Me&&!!M.transmissionMap,ft=Me&&!!M.thicknessMap,ze=!!M.gradientMap,ce=!!M.alphaMap,T=M.alphaTest>0,ue=!!M.alphaHash,Ae=!!M.extensions,Ie=!!O.attributes.uv1,Qe=!!O.attributes.uv2,et=!!O.attributes.uv3,tt=oi;return M.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(tt=n.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:k,fragmentShader:X,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Le,instancing:Te,instancingColor:Te&&ne.instanceColor!==null,supportsVertexTextures:A,outputColorSpace:Be===null?n.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:zn,map:ye,matcap:Re,envMap:b,envMapMode:b&&J.mapping,envMapCubeUVHeight:K,aoMap:oe,lightMap:W,bumpMap:se,normalMap:V,displacementMap:A&&Ce,emissiveMap:pe,normalMapObjectSpace:V&&M.normalMapType===Td,normalMapTangentSpace:V&&M.normalMapType===Ll,metalnessMap:y,roughnessMap:E,anisotropy:U,anisotropyMap:he,clearcoat:te,clearcoatMap:Ee,clearcoatNormalMap:_e,clearcoatRoughnessMap:Oe,iridescence:Z,iridescenceMap:j,iridescenceThicknessMap:qe,sheen:q,sheenColorMap:We,sheenRoughnessMap:Ue,specularMap:Se,specularColorMap:we,specularIntensityMap:Ge,transmission:Me,transmissionMap:Ze,thicknessMap:ft,gradientMap:ze,opaque:M.transparent===!1&&M.blending===Cs,alphaMap:ce,alphaTest:T,alphaHash:ue,combine:M.combine,mapUv:ye&&B(M.map.channel),aoMapUv:oe&&B(M.aoMap.channel),lightMapUv:W&&B(M.lightMap.channel),bumpMapUv:se&&B(M.bumpMap.channel),normalMapUv:V&&B(M.normalMap.channel),displacementMapUv:Ce&&B(M.displacementMap.channel),emissiveMapUv:pe&&B(M.emissiveMap.channel),metalnessMapUv:y&&B(M.metalnessMap.channel),roughnessMapUv:E&&B(M.roughnessMap.channel),anisotropyMapUv:he&&B(M.anisotropyMap.channel),clearcoatMapUv:Ee&&B(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&B(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&B(M.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&B(M.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&B(M.iridescenceThicknessMap.channel),sheenColorMapUv:We&&B(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&B(M.sheenRoughnessMap.channel),specularMapUv:Se&&B(M.specularMap.channel),specularColorMapUv:we&&B(M.specularColorMap.channel),specularIntensityMapUv:Ge&&B(M.specularIntensityMap.channel),transmissionMapUv:Ze&&B(M.transmissionMap.channel),thicknessMapUv:ft&&B(M.thicknessMap.channel),alphaMapUv:ce&&B(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(V||U),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ie,vertexUv2s:Qe,vertexUv3s:et,pointsUvs:ne.isPoints===!0&&!!O.attributes.uv&&(ye||ce),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ne.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Vt,flipSided:M.side===Ot,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Ae&&M.extensions.derivatives===!0,extensionFragDepth:Ae&&M.extensions.fragDepth===!0,extensionDrawBuffers:Ae&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ae&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)C.push(F),C.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(w(C,M),m(C,M),C.push(n.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function w(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapCubeUVHeight),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.morphAttributeCount),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function m(M,C){o.disableAll(),C.isWebGL2&&o.enable(0),C.supportsVertexTextures&&o.enable(1),C.instancing&&o.enable(2),C.instancingColor&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),C.batching&&o.enable(19),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.skinning&&o.enable(4),C.morphTargets&&o.enable(5),C.morphNormals&&o.enable(6),C.morphColors&&o.enable(7),C.premultipliedAlpha&&o.enable(8),C.shadowMapEnabled&&o.enable(9),C.useLegacyLights&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function x(M){let C=g[M.type],F;if(C){let z=Sn[C];F=dp.clone(z.uniforms)}else F=M.uniforms;return F}function _(M,C){let F;for(let z=0,ne=l.length;z<ne;z++){let D=l[z];if(D.cacheKey===C){F=D,++F.usedTimes;break}}return F===void 0&&(F=new yE(n,C,M,r),l.push(F)),F}function S(M){if(--M.usedTimes===0){let C=l.indexOf(M);l[C]=l[l.length-1],l.pop(),M.destroy()}}function Q(M){c.remove(M)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:_,releaseProgram:S,releaseShaderCache:Q,programs:l,dispose:L}}function SE(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function _E(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,A,d,g,B,p){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:A,material:d,groupOrder:g,renderOrder:u.renderOrder,z:B,group:p},n[e]=f):(f.id=u.id,f.object=u,f.geometry=A,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=B,f.group=p),e++,f}function o(u,A,d,g,B,p){let f=a(u,A,d,g,B,p);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function c(u,A,d,g,B,p){let f=a(u,A,d,g,B,p);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,A){t.length>1&&t.sort(u||_E),i.length>1&&i.sort(A||Xu),s.length>1&&s.sort(A||Xu)}function h(){for(let u=e,A=n.length;u<A;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function QE(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Zu,n.set(i,[a])):s>=r.length?(a=new Zu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function bE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new He};break;case"SpotLight":t={position:new I,direction:new I,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function TE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var IE=0;function DE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function RE(n,e){let t=new bE,i=TE(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new rt,o=new rt;function c(h,u){let A=0,d=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let B=0,p=0,f=0,w=0,m=0,x=0,_=0,S=0,Q=0,L=0,M=0;h.sort(DE);let C=u===!0?Math.PI:1;for(let z=0,ne=h.length;z<ne;z++){let D=h[z],O=D.color,H=D.intensity,J=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)A+=O.r*H*C,d+=O.g*H*C,g+=O.b*H*C;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(D.sh.coefficients[Y],H);M++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*C),D.castShadow){let $=D.shadow,ee=i.get(D);ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,s.directionalShadow[B]=ee,s.directionalShadowMap[B]=K,s.directionalShadowMatrix[B]=D.shadow.matrix,x++}s.directional[B]=Y,B++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(O).multiplyScalar(H*C),Y.distance=J,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,s.spot[f]=Y;let $=D.shadow;if(D.map&&(s.spotLightMap[Q]=D.map,Q++,$.updateMatrices(D),D.castShadow&&L++),s.spotLightMatrix[f]=$.matrix,D.castShadow){let ee=i.get(D);ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,s.spotShadow[f]=ee,s.spotShadowMap[f]=K,S++}f++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(O).multiplyScalar(H),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),s.rectArea[w]=Y,w++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*C),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let $=D.shadow,ee=i.get(D);ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,s.pointShadow[p]=ee,s.pointShadowMap[p]=K,s.pointShadowMatrix[p]=D.shadow.matrix,_++}s.point[p]=Y,p++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(H*C),Y.groundColor.copy(D.groundColor).multiplyScalar(H*C),s.hemi[m]=Y,m++}}w>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=le.LTC_FLOAT_1,s.rectAreaLTC2=le.LTC_FLOAT_2):(s.rectAreaLTC1=le.LTC_HALF_1,s.rectAreaLTC2=le.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=le.LTC_FLOAT_1,s.rectAreaLTC2=le.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=le.LTC_HALF_1,s.rectAreaLTC2=le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=A,s.ambient[1]=d,s.ambient[2]=g;let F=s.hash;(F.directionalLength!==B||F.pointLength!==p||F.spotLength!==f||F.rectAreaLength!==w||F.hemiLength!==m||F.numDirectionalShadows!==x||F.numPointShadows!==_||F.numSpotShadows!==S||F.numSpotMaps!==Q||F.numLightProbes!==M)&&(s.directional.length=B,s.spot.length=f,s.rectArea.length=w,s.point.length=p,s.hemi.length=m,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=_,s.pointShadowMap.length=_,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=_,s.spotLightMatrix.length=S+Q-L,s.spotLightMap.length=Q,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=M,F.directionalLength=B,F.pointLength=p,F.spotLength=f,F.rectAreaLength=w,F.hemiLength=m,F.numDirectionalShadows=x,F.numPointShadows=_,F.numSpotShadows=S,F.numSpotMaps=Q,F.numLightProbes=M,s.version=IE++)}function l(h,u){let A=0,d=0,g=0,B=0,p=0,f=u.matrixWorldInverse;for(let w=0,m=h.length;w<m;w++){let x=h[w];if(x.isDirectionalLight){let _=s.directional[A];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),A++}else if(x.isSpotLight){let _=s.spot[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),g++}else if(x.isRectAreaLight){let _=s.rectArea[B];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),o.identity(),a.copy(x.matrixWorld),a.premultiply(f),o.extractRotation(a),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),B++}else if(x.isPointLight){let _=s.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),d++}else if(x.isHemisphereLight){let _=s.hemi[p];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:s}}function ju(n,e){let t=new RE(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function c(u){t.setup(i,u)}function l(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function UE(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),c;return o===void 0?(c=new ju(n,e),t.set(r,[c])):a>=o.length?(c=new ju(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var ol=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function OE(n,e,t){let i=new Cr,s=new ie,r=new ie,a=new _t,o=new ol({depthPacking:bd}),c=new al,l={},h=t.maxTextureSize,u={[bn]:Ot,[Ot]:bn,[Vt]:Vt},A=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:LE,fragmentShader:FE}),d=A.clone();d.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let B=new st(g,A),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uA;let f=this.type;this.render=function(S,Q,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),z=n.state;z.setBlending(ri),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let ne=f!==Nn&&this.type===Nn,D=f===Nn&&this.type!==Nn;for(let O=0,H=S.length;O<H;O++){let J=S[O],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Y=K.getFrameExtents();if(s.multiply(Y),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,K.mapSize.y=r.y)),K.map===null||ne===!0||D===!0){let ee=this.type!==Nn?{minFilter:zt,magFilter:zt}:{};K.map!==null&&K.map.dispose(),K.map=new Yn(s.x,s.y,ee),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let $=K.getViewportCount();for(let ee=0;ee<$;ee++){let fe=K.getViewport(ee);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),z.viewport(a),K.updateMatrices(J,ee),i=K.getFrustum(),x(Q,L,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===Nn&&w(K,L),K.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(M,C,F)};function w(S,Q){let L=e.update(B);A.defines.VSM_SAMPLES!==S.blurSamples&&(A.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,A.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Yn(s.x,s.y)),A.uniforms.shadow_pass.value=S.map.texture,A.uniforms.resolution.value=S.mapSize,A.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(Q,null,L,A,B,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(Q,null,L,d,B,null)}function m(S,Q,L,M){let C=null,F=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=L.isPointLight===!0?c:o,n.localClippingEnabled&&Q.clipShadows===!0&&Array.isArray(Q.clippingPlanes)&&Q.clippingPlanes.length!==0||Q.displacementMap&&Q.displacementScale!==0||Q.alphaMap&&Q.alphaTest>0||Q.map&&Q.alphaTest>0){let z=C.uuid,ne=Q.uuid,D=l[z];D===void 0&&(D={},l[z]=D);let O=D[ne];O===void 0&&(O=C.clone(),D[ne]=O,Q.addEventListener("dispose",_)),C=O}if(C.visible=Q.visible,C.wireframe=Q.wireframe,M===Nn?C.side=Q.shadowSide!==null?Q.shadowSide:Q.side:C.side=Q.shadowSide!==null?Q.shadowSide:u[Q.side],C.alphaMap=Q.alphaMap,C.alphaTest=Q.alphaTest,C.map=Q.map,C.clipShadows=Q.clipShadows,C.clippingPlanes=Q.clippingPlanes,C.clipIntersection=Q.clipIntersection,C.displacementMap=Q.displacementMap,C.displacementScale=Q.displacementScale,C.displacementBias=Q.displacementBias,C.wireframeLinewidth=Q.wireframeLinewidth,C.linewidth=Q.linewidth,L.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=n.properties.get(C);z.light=L}return C}function x(S,Q,L,M,C){if(S.visible===!1)return;if(S.layers.test(Q.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Nn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let ne=e.update(S),D=S.material;if(Array.isArray(D)){let O=ne.groups;for(let H=0,J=O.length;H<J;H++){let K=O[H],Y=D[K.materialIndex];if(Y&&Y.visible){let $=m(S,Y,M,C);S.onBeforeShadow(n,S,Q,L,ne,$,K),n.renderBufferDirect(L,null,ne,$,S,K),S.onAfterShadow(n,S,Q,L,ne,$,K)}}}else if(D.visible){let O=m(S,D,M,C);S.onBeforeShadow(n,S,Q,L,ne,O,null),n.renderBufferDirect(L,null,ne,O,S,null),S.onAfterShadow(n,S,Q,L,ne,O,null)}}let z=S.children;for(let ne=0,D=z.length;ne<D;ne++)x(z[ne],Q,L,M,C)}function _(S){S.target.removeEventListener("dispose",_);for(let L in l){let M=l[L],C=S.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}function PE(n,e,t){let i=t.isWebGL2;function s(){let T=!1,ue=new _t,Ae=null,Ie=new _t(0,0,0,0);return{setMask:function(Qe){Ae!==Qe&&!T&&(n.colorMask(Qe,Qe,Qe,Qe),Ae=Qe)},setLocked:function(Qe){T=Qe},setClear:function(Qe,et,tt,vt,Gt){Gt===!0&&(Qe*=vt,et*=vt,tt*=vt),ue.set(Qe,et,tt,vt),Ie.equals(ue)===!1&&(n.clearColor(Qe,et,tt,vt),Ie.copy(ue))},reset:function(){T=!1,Ae=null,Ie.set(-1,0,0,0)}}}function r(){let T=!1,ue=null,Ae=null,Ie=null;return{setTest:function(Qe){Qe?Le(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(Qe){ue!==Qe&&!T&&(n.depthMask(Qe),ue=Qe)},setFunc:function(Qe){if(Ae!==Qe){switch(Qe){case sd:n.depthFunc(n.NEVER);break;case rd:n.depthFunc(n.ALWAYS);break;case od:n.depthFunc(n.LESS);break;case Oo:n.depthFunc(n.LEQUAL);break;case ad:n.depthFunc(n.EQUAL);break;case cd:n.depthFunc(n.GEQUAL);break;case ld:n.depthFunc(n.GREATER);break;case hd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Qe}},setLocked:function(Qe){T=Qe},setClear:function(Qe){Ie!==Qe&&(n.clearDepth(Qe),Ie=Qe)},reset:function(){T=!1,ue=null,Ae=null,Ie=null}}}function a(){let T=!1,ue=null,Ae=null,Ie=null,Qe=null,et=null,tt=null,vt=null,Gt=null;return{setTest:function(nt){T||(nt?Le(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(nt){ue!==nt&&!T&&(n.stencilMask(nt),ue=nt)},setFunc:function(nt,Nt,Cn){(Ae!==nt||Ie!==Nt||Qe!==Cn)&&(n.stencilFunc(nt,Nt,Cn),Ae=nt,Ie=Nt,Qe=Cn)},setOp:function(nt,Nt,Cn){(et!==nt||tt!==Nt||vt!==Cn)&&(n.stencilOp(nt,Nt,Cn),et=nt,tt=Nt,vt=Cn)},setLocked:function(nt){T=nt},setClear:function(nt){Gt!==nt&&(n.clearStencil(nt),Gt=nt)},reset:function(){T=!1,ue=null,Ae=null,Ie=null,Qe=null,et=null,tt=null,vt=null,Gt=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,A={},d={},g=new WeakMap,B=[],p=null,f=!1,w=null,m=null,x=null,_=null,S=null,Q=null,L=null,M=new He(0,0,0),C=0,F=!1,z=null,ne=null,D=null,O=null,H=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Y=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),K=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=Y>=2);let ee=null,fe={},k=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),de=new _t().fromArray(k),xe=new _t().fromArray(X);function Be(T,ue,Ae,Ie){let Qe=new Uint8Array(4),et=n.createTexture();n.bindTexture(T,et),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<Ae;tt++)i&&(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)?n.texImage3D(ue,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,Qe):n.texImage2D(ue+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Qe);return et}let Te={};Te[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Te[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Le(n.DEPTH_TEST),c.setFunc(Oo),pe(!1),y(Rh),Le(n.CULL_FACE),V(ri);function Le(T){A[T]!==!0&&(n.enable(T),A[T]=!0)}function ye(T){A[T]!==!1&&(n.disable(T),A[T]=!1)}function Re(T,ue){return d[T]!==ue?(n.bindFramebuffer(T,ue),d[T]=ue,i&&(T===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ue),T===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ue)),!0):!1}function b(T,ue){let Ae=B,Ie=!1;if(T)if(Ae=g.get(ue),Ae===void 0&&(Ae=[],g.set(ue,Ae)),T.isWebGLMultipleRenderTargets){let Qe=T.texture;if(Ae.length!==Qe.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let et=0,tt=Qe.length;et<tt;et++)Ae[et]=n.COLOR_ATTACHMENT0+et;Ae.length=Qe.length,Ie=!0}}else Ae[0]!==n.COLOR_ATTACHMENT0&&(Ae[0]=n.COLOR_ATTACHMENT0,Ie=!0);else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Ie=!0);Ie&&(t.isWebGL2?n.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function oe(T){return p!==T?(n.useProgram(T),p=T,!0):!1}let W={[bi]:n.FUNC_ADD,[zf]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};if(i)W[Fh]=n.MIN,W[Oh]=n.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(W[Fh]=T.MIN_EXT,W[Oh]=T.MAX_EXT)}let se={[Vf]:n.ZERO,[Wf]:n.ONE,[Kf]:n.SRC_COLOR,[kc]:n.SRC_ALPHA,[$f]:n.SRC_ALPHA_SATURATE,[Zf]:n.DST_COLOR,[qf]:n.DST_ALPHA,[Jf]:n.ONE_MINUS_SRC_COLOR,[zc]:n.ONE_MINUS_SRC_ALPHA,[jf]:n.ONE_MINUS_DST_COLOR,[Xf]:n.ONE_MINUS_DST_ALPHA,[ed]:n.CONSTANT_COLOR,[td]:n.ONE_MINUS_CONSTANT_COLOR,[nd]:n.CONSTANT_ALPHA,[id]:n.ONE_MINUS_CONSTANT_ALPHA};function V(T,ue,Ae,Ie,Qe,et,tt,vt,Gt,nt){if(T===ri){f===!0&&(ye(n.BLEND),f=!1);return}if(f===!1&&(Le(n.BLEND),f=!0),T!==kf){if(T!==w||nt!==F){if((m!==bi||S!==bi)&&(n.blendEquation(n.FUNC_ADD),m=bi,S=bi),nt)switch(T){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Br:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Br:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}x=null,_=null,Q=null,L=null,M.set(0,0,0),C=0,w=T,F=nt}return}Qe=Qe||ue,et=et||Ae,tt=tt||Ie,(ue!==m||Qe!==S)&&(n.blendEquationSeparate(W[ue],W[Qe]),m=ue,S=Qe),(Ae!==x||Ie!==_||et!==Q||tt!==L)&&(n.blendFuncSeparate(se[Ae],se[Ie],se[et],se[tt]),x=Ae,_=Ie,Q=et,L=tt),(vt.equals(M)===!1||Gt!==C)&&(n.blendColor(vt.r,vt.g,vt.b,Gt),M.copy(vt),C=Gt),w=T,F=!1}function Ce(T,ue){T.side===Vt?ye(n.CULL_FACE):Le(n.CULL_FACE);let Ae=T.side===Ot;ue&&(Ae=!Ae),pe(Ae),T.blending===Cs&&T.transparent===!1?V(ri):V(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),c.setFunc(T.depthFunc),c.setTest(T.depthTest),c.setMask(T.depthWrite),o.setMask(T.colorWrite);let Ie=T.stencilWrite;l.setTest(Ie),Ie&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),U(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Le(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(T){z!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),z=T)}function y(T){T!==Nf?(Le(n.CULL_FACE),T!==ne&&(T===Rh?n.cullFace(n.BACK):T===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),ne=T}function E(T){T!==D&&(K&&n.lineWidth(T),D=T)}function U(T,ue,Ae){T?(Le(n.POLYGON_OFFSET_FILL),(O!==ue||H!==Ae)&&(n.polygonOffset(ue,Ae),O=ue,H=Ae)):ye(n.POLYGON_OFFSET_FILL)}function te(T){T?Le(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Z(T){T===void 0&&(T=n.TEXTURE0+J-1),ee!==T&&(n.activeTexture(T),ee=T)}function q(T,ue,Ae){Ae===void 0&&(ee===null?Ae=n.TEXTURE0+J-1:Ae=ee);let Ie=fe[Ae];Ie===void 0&&(Ie={type:void 0,texture:void 0},fe[Ae]=Ie),(Ie.type!==T||Ie.texture!==ue)&&(ee!==Ae&&(n.activeTexture(Ae),ee=Ae),n.bindTexture(T,ue||Te[T]),Ie.type=T,Ie.texture=ue)}function Me(){let T=fe[ee];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function _e(){try{n.texSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Oe(){try{n.texSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function j(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function qe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function We(){try{n.texStorage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ue(){try{n.texStorage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function we(){try{n.texImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ge(T){de.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),de.copy(T))}function Ze(T){xe.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),xe.copy(T))}function ft(T,ue){let Ae=u.get(ue);Ae===void 0&&(Ae=new WeakMap,u.set(ue,Ae));let Ie=Ae.get(T);Ie===void 0&&(Ie=n.getUniformBlockIndex(ue,T.name),Ae.set(T,Ie))}function ze(T,ue){let Ie=u.get(ue).get(T);h.get(ue)!==Ie&&(n.uniformBlockBinding(ue,Ie,T.__bindingPointIndex),h.set(ue,Ie))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),A={},ee=null,fe={},d={},g=new WeakMap,B=[],p=null,f=!1,w=null,m=null,x=null,_=null,S=null,Q=null,L=null,M=new He(0,0,0),C=0,F=!1,z=null,ne=null,D=null,O=null,H=null,de.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Le,disable:ye,bindFramebuffer:Re,drawBuffers:b,useProgram:oe,setBlending:V,setMaterial:Ce,setFlipSided:pe,setCullFace:y,setLineWidth:E,setPolygonOffset:U,setScissorTest:te,activeTexture:Z,bindTexture:q,unbindTexture:Me,compressedTexImage2D:he,compressedTexImage3D:Ee,texImage2D:Se,texImage3D:we,updateUBOMapping:ft,uniformBlockBinding:ze,texStorage2D:We,texStorage3D:Ue,texSubImage2D:_e,texSubImage3D:Oe,compressedTexSubImage2D:j,compressedTexSubImage3D:qe,scissor:Ge,viewport:Ze,reset:ce}}function GE(n,e,t,i,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,A=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,E){return d?new OffscreenCanvas(y,E):yr("canvas")}function B(y,E,U,te){let Z=1;if((y.width>te||y.height>te)&&(Z=te/Math.max(y.width,y.height)),Z<1||E===!0)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap){let q=E?Yo:Math.floor,Me=q(Z*y.width),he=q(Z*y.height);u===void 0&&(u=g(Me,he));let Ee=U?g(Me,he):u;return Ee.width=Me,Ee.height=he,Ee.getContext("2d").drawImage(y,0,0,Me,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+Me+"x"+he+")."),Ee}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),y;return y}function p(y){return qc(y.width)&&qc(y.height)}function f(y){return o?!1:y.wrapS!==dn||y.wrapT!==dn||y.minFilter!==zt&&y.minFilter!==rn}function w(y,E){return y.generateMipmaps&&E&&y.minFilter!==zt&&y.minFilter!==rn}function m(y){n.generateMipmap(y)}function x(y,E,U,te,Z=!1){if(o===!1)return E;if(y!==null){if(n[y]!==void 0)return n[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let q=E;if(E===n.RED&&(U===n.FLOAT&&(q=n.R32F),U===n.HALF_FLOAT&&(q=n.R16F),U===n.UNSIGNED_BYTE&&(q=n.R8)),E===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(q=n.R8UI),U===n.UNSIGNED_SHORT&&(q=n.R16UI),U===n.UNSIGNED_INT&&(q=n.R32UI),U===n.BYTE&&(q=n.R8I),U===n.SHORT&&(q=n.R16I),U===n.INT&&(q=n.R32I)),E===n.RG&&(U===n.FLOAT&&(q=n.RG32F),U===n.HALF_FLOAT&&(q=n.RG16F),U===n.UNSIGNED_BYTE&&(q=n.RG8)),E===n.RGBA){let Me=Z?No:$e.getTransfer(te);U===n.FLOAT&&(q=n.RGBA32F),U===n.HALF_FLOAT&&(q=n.RGBA16F),U===n.UNSIGNED_BYTE&&(q=Me===it?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(y,E,U){return w(y,U)===!0||y.isFramebufferTexture&&y.minFilter!==zt&&y.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?E.mipmaps.length:1}function S(y){return y===zt||y===Ph||y===cc?n.NEAREST:n.LINEAR}function Q(y){let E=y.target;E.removeEventListener("dispose",Q),M(E),E.isVideoTexture&&h.delete(E)}function L(y){let E=y.target;E.removeEventListener("dispose",L),F(E)}function M(y){let E=i.get(y);if(E.__webglInit===void 0)return;let U=y.source,te=A.get(U);if(te){let Z=te[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&C(y),Object.keys(te).length===0&&A.delete(U)}i.remove(y)}function C(y){let E=i.get(y);n.deleteTexture(E.__webglTexture);let U=y.source,te=A.get(U);delete te[E.__cacheKey],a.memory.textures--}function F(y){let E=y.texture,U=i.get(y),te=i.get(E);if(te.__webglTexture!==void 0&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),y.depthTexture&&y.depthTexture.dispose(),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(U.__webglFramebuffer[Z]))for(let q=0;q<U.__webglFramebuffer[Z].length;q++)n.deleteFramebuffer(U.__webglFramebuffer[Z][q]);else n.deleteFramebuffer(U.__webglFramebuffer[Z]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[Z])}else{if(Array.isArray(U.__webglFramebuffer))for(let Z=0;Z<U.__webglFramebuffer.length;Z++)n.deleteFramebuffer(U.__webglFramebuffer[Z]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let Z=0;Z<U.__webglColorRenderbuffer.length;Z++)U.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[Z]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(y.isWebGLMultipleRenderTargets)for(let Z=0,q=E.length;Z<q;Z++){let Me=i.get(E[Z]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(E[Z])}i.remove(E),i.remove(y)}let z=0;function ne(){z=0}function D(){let y=z;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),z+=1,y}function O(y){let E=[];return E.push(y.wrapS),E.push(y.wrapT),E.push(y.wrapR||0),E.push(y.magFilter),E.push(y.minFilter),E.push(y.anisotropy),E.push(y.internalFormat),E.push(y.format),E.push(y.type),E.push(y.generateMipmaps),E.push(y.premultiplyAlpha),E.push(y.flipY),E.push(y.unpackAlignment),E.push(y.colorSpace),E.join()}function H(y,E){let U=i.get(y);if(y.isVideoTexture&&Ce(y),y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){let te=y.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(U,y,E);return}}t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+E)}function J(y,E){let U=i.get(y);if(y.version>0&&U.__version!==y.version){de(U,y,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+E)}function K(y,E){let U=i.get(y);if(y.version>0&&U.__version!==y.version){de(U,y,E);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+E)}function Y(y,E){let U=i.get(y);if(y.version>0&&U.__version!==y.version){xe(U,y,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+E)}let $={[Er]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[Wc]:n.MIRRORED_REPEAT},ee={[zt]:n.NEAREST,[Ph]:n.NEAREST_MIPMAP_NEAREST,[cc]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Ed]:n.LINEAR_MIPMAP_NEAREST,[wr]:n.LINEAR_MIPMAP_LINEAR},fe={[Id]:n.NEVER,[Od]:n.ALWAYS,[Dd]:n.LESS,[MA]:n.LEQUAL,[Rd]:n.EQUAL,[Fd]:n.GEQUAL,[Ud]:n.GREATER,[Ld]:n.NOTEQUAL};function k(y,E,U){if(U?(n.texParameteri(y,n.TEXTURE_WRAP_S,$[E.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,$[E.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,$[E.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,ee[E.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,ee[E.minFilter])):(n.texParameteri(y,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(y,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==dn||E.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(y,n.TEXTURE_MAG_FILTER,S(E.magFilter)),n.texParameteri(y,n.TEXTURE_MIN_FILTER,S(E.minFilter)),E.minFilter!==zt&&E.minFilter!==rn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let te=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===zt||E.minFilter!==cc&&E.minFilter!==wr||E.type===si&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===Mr&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(y,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function X(y,E){let U=!1;y.__webglInit===void 0&&(y.__webglInit=!0,E.addEventListener("dispose",Q));let te=E.source,Z=A.get(te);Z===void 0&&(Z={},A.set(te,Z));let q=O(E);if(q!==y.__cacheKey){Z[q]===void 0&&(Z[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Z[q].usedTimes++;let Me=Z[y.__cacheKey];Me!==void 0&&(Z[y.__cacheKey].usedTimes--,Me.usedTimes===0&&C(E)),y.__cacheKey=q,y.__webglTexture=Z[q].texture}return U}function de(y,E,U){let te=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=n.TEXTURE_3D);let Z=X(y,E),q=E.source;t.bindTexture(te,y.__webglTexture,n.TEXTURE0+U);let Me=i.get(q);if(q.version!==Me.__version||Z===!0){t.activeTexture(n.TEXTURE0+U);let he=$e.getPrimaries($e.workingColorSpace),Ee=E.colorSpace===on?null:$e.getPrimaries(E.colorSpace),_e=E.colorSpace===on||he===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Oe=f(E)&&p(E.image)===!1,j=B(E.image,Oe,!1,s.maxTextureSize);j=pe(E,j);let qe=p(j)||o,We=r.convert(E.format,E.colorSpace),Ue=r.convert(E.type),Se=x(E.internalFormat,We,Ue,E.colorSpace,E.isVideoTexture);k(te,E,qe);let we,Ge=E.mipmaps,Ze=o&&E.isVideoTexture!==!0&&Se!==EA,ft=Me.__version===void 0||Z===!0,ze=_(E,j,qe);if(E.isDepthTexture)Se=n.DEPTH_COMPONENT,o?E.type===si?Se=n.DEPTH_COMPONENT32F:E.type===ii?Se=n.DEPTH_COMPONENT24:E.type===Di?Se=n.DEPTH24_STENCIL8:Se=n.DEPTH_COMPONENT16:E.type===si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ri&&Se===n.DEPTH_COMPONENT&&E.type!==Ul&&E.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=ii,Ue=r.convert(E.type)),E.format===Ts&&Se===n.DEPTH_COMPONENT&&(Se=n.DEPTH_STENCIL,E.type!==Di&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Di,Ue=r.convert(E.type))),ft&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,Se,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,Se,j.width,j.height,0,We,Ue,null));else if(E.isDataTexture)if(Ge.length>0&&qe){Ze&&ft&&t.texStorage2D(n.TEXTURE_2D,ze,Se,Ge[0].width,Ge[0].height);for(let ce=0,T=Ge.length;ce<T;ce++)we=Ge[ce],Ze?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,we.width,we.height,We,Ue,we.data):t.texImage2D(n.TEXTURE_2D,ce,Se,we.width,we.height,0,We,Ue,we.data);E.generateMipmaps=!1}else Ze?(ft&&t.texStorage2D(n.TEXTURE_2D,ze,Se,j.width,j.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,j.width,j.height,We,Ue,j.data)):t.texImage2D(n.TEXTURE_2D,0,Se,j.width,j.height,0,We,Ue,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ze&&ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Se,Ge[0].width,Ge[0].height,j.depth);for(let ce=0,T=Ge.length;ce<T;ce++)we=Ge[ce],E.format!==pn?We!==null?Ze?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,we.width,we.height,j.depth,We,we.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Se,we.width,we.height,j.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,we.width,we.height,j.depth,We,Ue,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Se,we.width,we.height,j.depth,0,We,Ue,we.data)}else{Ze&&ft&&t.texStorage2D(n.TEXTURE_2D,ze,Se,Ge[0].width,Ge[0].height);for(let ce=0,T=Ge.length;ce<T;ce++)we=Ge[ce],E.format!==pn?We!==null?Ze?t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,we.width,we.height,We,we.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Se,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,we.width,we.height,We,Ue,we.data):t.texImage2D(n.TEXTURE_2D,ce,Se,we.width,we.height,0,We,Ue,we.data)}else if(E.isDataArrayTexture)Ze?(ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Se,j.width,j.height,j.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,We,Ue,j.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,j.width,j.height,j.depth,0,We,Ue,j.data);else if(E.isData3DTexture)Ze?(ft&&t.texStorage3D(n.TEXTURE_3D,ze,Se,j.width,j.height,j.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,We,Ue,j.data)):t.texImage3D(n.TEXTURE_3D,0,Se,j.width,j.height,j.depth,0,We,Ue,j.data);else if(E.isFramebufferTexture){if(ft)if(Ze)t.texStorage2D(n.TEXTURE_2D,ze,Se,j.width,j.height);else{let ce=j.width,T=j.height;for(let ue=0;ue<ze;ue++)t.texImage2D(n.TEXTURE_2D,ue,Se,ce,T,0,We,Ue,null),ce>>=1,T>>=1}}else if(Ge.length>0&&qe){Ze&&ft&&t.texStorage2D(n.TEXTURE_2D,ze,Se,Ge[0].width,Ge[0].height);for(let ce=0,T=Ge.length;ce<T;ce++)we=Ge[ce],Ze?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,We,Ue,we):t.texImage2D(n.TEXTURE_2D,ce,Se,We,Ue,we);E.generateMipmaps=!1}else Ze?(ft&&t.texStorage2D(n.TEXTURE_2D,ze,Se,j.width,j.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,Ue,j)):t.texImage2D(n.TEXTURE_2D,0,Se,We,Ue,j);w(E,qe)&&m(te),Me.__version=q.version,E.onUpdate&&E.onUpdate(E)}y.__version=E.version}function xe(y,E,U){if(E.image.length!==6)return;let te=X(y,E),Z=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+U);let q=i.get(Z);if(Z.version!==q.__version||te===!0){t.activeTexture(n.TEXTURE0+U);let Me=$e.getPrimaries($e.workingColorSpace),he=E.colorSpace===on?null:$e.getPrimaries(E.colorSpace),Ee=E.colorSpace===on||Me===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let _e=E.isCompressedTexture||E.image[0].isCompressedTexture,Oe=E.image[0]&&E.image[0].isDataTexture,j=[];for(let ce=0;ce<6;ce++)!_e&&!Oe?j[ce]=B(E.image[ce],!1,!0,s.maxCubemapSize):j[ce]=Oe?E.image[ce].image:E.image[ce],j[ce]=pe(E,j[ce]);let qe=j[0],We=p(qe)||o,Ue=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),we=x(E.internalFormat,Ue,Se,E.colorSpace),Ge=o&&E.isVideoTexture!==!0,Ze=q.__version===void 0||te===!0,ft=_(E,qe,We);k(n.TEXTURE_CUBE_MAP,E,We);let ze;if(_e){Ge&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,we,qe.width,qe.height);for(let ce=0;ce<6;ce++){ze=j[ce].mipmaps;for(let T=0;T<ze.length;T++){let ue=ze[T];E.format!==pn?Ue!==null?Ge?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T,0,0,ue.width,ue.height,Ue,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T,we,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T,0,0,ue.width,ue.height,Ue,Se,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T,we,ue.width,ue.height,0,Ue,Se,ue.data)}}}else{ze=E.mipmaps,Ge&&Ze&&(ze.length>0&&ft++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,we,j[0].width,j[0].height));for(let ce=0;ce<6;ce++)if(Oe){Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,j[ce].width,j[ce].height,Ue,Se,j[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,we,j[ce].width,j[ce].height,0,Ue,Se,j[ce].data);for(let T=0;T<ze.length;T++){let Ae=ze[T].image[ce].image;Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T+1,0,0,Ae.width,Ae.height,Ue,Se,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T+1,we,Ae.width,Ae.height,0,Ue,Se,Ae.data)}}else{Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ue,Se,j[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,we,Ue,Se,j[ce]);for(let T=0;T<ze.length;T++){let ue=ze[T];Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T+1,0,0,Ue,Se,ue.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,T+1,we,Ue,Se,ue.image[ce])}}}w(E,We)&&m(n.TEXTURE_CUBE_MAP),q.__version=Z.version,E.onUpdate&&E.onUpdate(E)}y.__version=E.version}function Be(y,E,U,te,Z,q){let Me=r.convert(U.format,U.colorSpace),he=r.convert(U.type),Ee=x(U.internalFormat,Me,he,U.colorSpace);if(!i.get(E).__hasExternalTextures){let Oe=Math.max(1,E.width>>q),j=Math.max(1,E.height>>q);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,q,Ee,Oe,j,E.depth,0,Me,he,null):t.texImage2D(Z,q,Ee,Oe,j,0,Me,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),V(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Z,i.get(U).__webglTexture,0,se(E)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Z,i.get(U).__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(y,E,U){if(n.bindRenderbuffer(n.RENDERBUFFER,y),E.depthBuffer&&!E.stencilBuffer){let te=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(U||V(E)){let Z=E.depthTexture;Z&&Z.isDepthTexture&&(Z.type===si?te=n.DEPTH_COMPONENT32F:Z.type===ii&&(te=n.DEPTH_COMPONENT24));let q=se(E);V(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,q,te,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,q,te,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,te,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,y)}else if(E.depthBuffer&&E.stencilBuffer){let te=se(E);U&&V(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,n.DEPTH24_STENCIL8,E.width,E.height):V(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,y)}else{let te=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let Z=0;Z<te.length;Z++){let q=te[Z],Me=r.convert(q.format,q.colorSpace),he=r.convert(q.type),Ee=x(q.internalFormat,Me,he,q.colorSpace),_e=se(E);U&&V(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Ee,E.width,E.height):V(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,Ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(y,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let te=i.get(E.depthTexture).__webglTexture,Z=se(E);if(E.depthTexture.format===Ri)V(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(E.depthTexture.format===Ts)V(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ye(y){let E=i.get(y),U=y.isWebGLCubeRenderTarget===!0;if(y.depthTexture&&!E.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Le(E.__webglFramebuffer,y)}else if(U){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]=n.createRenderbuffer(),Te(E.__webglDepthbuffer[te],y,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Te(E.__webglDepthbuffer,y,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(y,E,U){let te=i.get(y);E!==void 0&&Be(te.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&ye(y)}function b(y){let E=y.texture,U=i.get(y),te=i.get(E);y.addEventListener("dispose",L),y.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=E.version,a.memory.textures++);let Z=y.isWebGLCubeRenderTarget===!0,q=y.isWebGLMultipleRenderTargets===!0,Me=p(y)||o;if(Z){U.__webglFramebuffer=[];for(let he=0;he<6;he++)if(o&&E.mipmaps&&E.mipmaps.length>0){U.__webglFramebuffer[he]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)U.__webglFramebuffer[he][Ee]=n.createFramebuffer()}else U.__webglFramebuffer[he]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){U.__webglFramebuffer=[];for(let he=0;he<E.mipmaps.length;he++)U.__webglFramebuffer[he]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(q)if(s.drawBuffers){let he=y.texture;for(let Ee=0,_e=he.length;Ee<_e;Ee++){let Oe=i.get(he[Ee]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&y.samples>0&&V(y)===!1){let he=q?E:[E];U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Ee=0;Ee<he.length;Ee++){let _e=he[Ee];U.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Ee]);let Oe=r.convert(_e.format,_e.colorSpace),j=r.convert(_e.type),qe=x(_e.internalFormat,Oe,j,_e.colorSpace,y.isXRRenderTarget===!0),We=se(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,qe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,U.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Te(U.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),k(n.TEXTURE_CUBE_MAP,E,Me);for(let he=0;he<6;he++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Be(U.__webglFramebuffer[he][Ee],y,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee);else Be(U.__webglFramebuffer[he],y,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);w(E,Me)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(q){let he=y.texture;for(let Ee=0,_e=he.length;Ee<_e;Ee++){let Oe=he[Ee],j=i.get(Oe);t.bindTexture(n.TEXTURE_2D,j.__webglTexture),k(n.TEXTURE_2D,Oe,Me),Be(U.__webglFramebuffer,y,Oe,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),w(Oe,Me)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(o?he=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(he,te.__webglTexture),k(he,E,Me),o&&E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Be(U.__webglFramebuffer[Ee],y,E,n.COLOR_ATTACHMENT0,he,Ee);else Be(U.__webglFramebuffer,y,E,n.COLOR_ATTACHMENT0,he,0);w(E,Me)&&m(he),t.unbindTexture()}y.depthBuffer&&ye(y)}function oe(y){let E=p(y)||o,U=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let te=0,Z=U.length;te<Z;te++){let q=U[te];if(w(q,E)){let Me=y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,he=i.get(q).__webglTexture;t.bindTexture(Me,he),m(Me),t.unbindTexture()}}}function W(y){if(o&&y.samples>0&&V(y)===!1){let E=y.isWebGLMultipleRenderTargets?y.texture:[y.texture],U=y.width,te=y.height,Z=n.COLOR_BUFFER_BIT,q=[],Me=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(y),Ee=y.isWebGLMultipleRenderTargets===!0;if(Ee)for(let _e=0;_e<E.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){q.push(n.COLOR_ATTACHMENT0+_e),y.depthBuffer&&q.push(Me);let Oe=he.__ignoreDepthValues!==void 0?he.__ignoreDepthValues:!1;if(Oe===!1&&(y.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),Ee&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[_e]),Oe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Me]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Me])),Ee){let j=i.get(E[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,U,te,0,0,U,te,Z,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let _e=0;_e<E.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,he.__webglColorRenderbuffer[_e]);let Oe=i.get(E[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}}function se(y){return Math.min(s.maxSamples,y.samples)}function V(y){let E=i.get(y);return o&&y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(y){let E=a.render.frame;h.get(y)!==E&&(h.set(y,E),y.update())}function pe(y,E){let U=y.colorSpace,te=y.format,Z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||y.format===Jc||U!==zn&&U!==on&&($e.getTransfer(U)===it?o===!1?e.has("EXT_sRGB")===!0&&te===pn?(y.format=Jc,y.minFilter=rn,y.generateMipmaps=!1):E=Vo.sRGBToLinear(E):(te!==pn||Z!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),E}this.allocateTextureUnit=D,this.resetTextureUnits=ne,this.setTexture2D=H,this.setTexture2DArray=J,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=Re,this.setupRenderTarget=b,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=V}function NE(n,e,t){let i=t.isWebGL2;function s(r,a=on){let o,c=$e.getTransfer(a);if(r===ai)return n.UNSIGNED_BYTE;if(r===dA)return n.UNSIGNED_SHORT_4_4_4_4;if(r===pA)return n.UNSIGNED_SHORT_5_5_5_1;if(r===wd)return n.BYTE;if(r===Md)return n.SHORT;if(r===Ul)return n.UNSIGNED_SHORT;if(r===fA)return n.INT;if(r===ii)return n.UNSIGNED_INT;if(r===si)return n.FLOAT;if(r===Mr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===xd)return n.ALPHA;if(r===pn)return n.RGBA;if(r===yd)return n.LUMINANCE;if(r===vd)return n.LUMINANCE_ALPHA;if(r===Ri)return n.DEPTH_COMPONENT;if(r===Ts)return n.DEPTH_STENCIL;if(r===Jc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Cd)return n.RED;if(r===gA)return n.RED_INTEGER;if(r===Sd)return n.RG;if(r===mA)return n.RG_INTEGER;if(r===BA)return n.RGBA_INTEGER;if(r===lc||r===hc||r===uc||r===Ac)if(c===it)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===lc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ac)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===lc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ac)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gh||r===Nh||r===Hh||r===kh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Gh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===EA)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zh||r===Yh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zh)return c===it?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Yh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vh||r===Wh||r===Kh||r===Jh||r===qh||r===Xh||r===Zh||r===jh||r===$h||r===eu||r===tu||r===nu||r===iu||r===su)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Vh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Kh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Jh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jh)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$h)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===eu)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===tu)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nu)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===iu)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===su)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fc||r===ru||r===ou)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===fc)return c===it?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ru)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ou)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_d||r===au||r===cu||r===lu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===fc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===au)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===cu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===lu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Di?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var cl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},HE={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let B of e.hand.values()){let p=t.getJointPose(B,i),f=this._getHandJoint(l,B);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],A=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&A>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&A<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(HE)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ll=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,A=null,d=null,g=null,B=t.getContextAttributes(),p=null,f=null,w=[],m=[],x=new ie,_=null,S=new Yt;S.layers.enable(1),S.viewport=new _t;let Q=new Yt;Q.layers.enable(2),Q.viewport=new _t;let L=[S,Q],M=new cl;M.layers.enable(1),M.layers.enable(2);let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let X=w[k];return X===void 0&&(X=new dr,w[k]=X),X.getTargetRaySpace()},this.getControllerGrip=function(k){let X=w[k];return X===void 0&&(X=new dr,w[k]=X),X.getGripSpace()},this.getHand=function(k){let X=w[k];return X===void 0&&(X=new dr,w[k]=X),X.getHandSpace()};function z(k){let X=m.indexOf(k.inputSource);if(X===-1)return;let de=w[X];de!==void 0&&(de.update(k.inputSource,k.frame,l||a),de.dispatchEvent({type:k.type,data:k.inputSource}))}function ne(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",D);for(let k=0;k<w.length;k++){let X=m[k];X!==null&&(m[k]=null,w[k].disconnect(X))}C=null,F=null,e.setRenderTarget(p),d=null,A=null,u=null,s=null,f=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return A!==null?A:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",D),B.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let X={antialias:s.renderState.layers===void 0?B.antialias:!0,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new Yn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:B.stencil})}else{let X=null,de=null,xe=null;B.depth&&(xe=B.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=B.stencil?Ts:Ri,de=B.stencil?Di:ii);let Be={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=new XRWebGLBinding(s,t),A=u.createProjectionLayer(Be),s.updateRenderState({layers:[A]}),e.setPixelRatio(1),e.setSize(A.textureWidth,A.textureHeight,!1),f=new Yn(A.textureWidth,A.textureHeight,{format:pn,type:ai,depthTexture:new ta(A.textureWidth,A.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:B.stencil,colorSpace:e.outputColorSpace,samples:B.antialias?4:0});let Te=e.properties.get(f);Te.__ignoreDepthValues=A.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(k){for(let X=0;X<k.removed.length;X++){let de=k.removed[X],xe=m.indexOf(de);xe>=0&&(m[xe]=null,w[xe].disconnect(de))}for(let X=0;X<k.added.length;X++){let de=k.added[X],xe=m.indexOf(de);if(xe===-1){for(let Te=0;Te<w.length;Te++)if(Te>=m.length){m.push(de),xe=Te;break}else if(m[Te]===null){m[Te]=de,xe=Te;break}if(xe===-1)break}let Be=w[xe];Be&&Be.connect(de)}}let O=new I,H=new I;function J(k,X,de){O.setFromMatrixPosition(X.matrixWorld),H.setFromMatrixPosition(de.matrixWorld);let xe=O.distanceTo(H),Be=X.projectionMatrix.elements,Te=de.projectionMatrix.elements,Le=Be[14]/(Be[10]-1),ye=Be[14]/(Be[10]+1),Re=(Be[9]+1)/Be[5],b=(Be[9]-1)/Be[5],oe=(Be[8]-1)/Be[0],W=(Te[8]+1)/Te[0],se=Le*oe,V=Le*W,Ce=xe/(-oe+W),pe=Ce*-oe;X.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(pe),k.translateZ(Ce),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let y=Le+Ce,E=ye+Ce,U=se-pe,te=V+(xe-pe),Z=Re*ye/E*y,q=b*ye/E*y;k.projectionMatrix.makePerspective(U,te,Z,q,y,E),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function K(k,X){X===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(X.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;M.near=Q.near=S.near=k.near,M.far=Q.far=S.far=k.far,(C!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,F=M.far);let X=k.parent,de=M.cameras;K(M,X);for(let xe=0;xe<de.length;xe++)K(de[xe],X);de.length===2?J(M,S,Q):M.projectionMatrix.copy(S.projectionMatrix),Y(k,M,X)};function Y(k,X,de){de===null?k.matrix.copy(X.matrixWorld):(k.matrix.copy(de.matrixWorld),k.matrix.invert(),k.matrix.multiply(X.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=xr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(A===null&&d===null))return c},this.setFoveation=function(k){c=k,A!==null&&(A.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)};let $=null;function ee(k,X){if(h=X.getViewerPose(l||a),g=X,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let xe=!1;de.length!==M.cameras.length&&(M.cameras.length=0,xe=!0);for(let Be=0;Be<de.length;Be++){let Te=de[Be],Le=null;if(d!==null)Le=d.getViewport(Te);else{let Re=u.getViewSubImage(A,Te);Le=Re.viewport,Be===0&&(e.setRenderTargetTextures(f,Re.colorTexture,A.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(f))}let ye=L[Be];ye===void 0&&(ye=new Yt,ye.layers.enable(Be),ye.viewport=new _t,L[Be]=ye),ye.matrix.fromArray(Te.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Te.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Le.x,Le.y,Le.width,Le.height),Be===0&&(M.matrix.copy(ye.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xe===!0&&M.cameras.push(ye)}}for(let de=0;de<w.length;de++){let xe=m[de],Be=w[de];xe!==null&&Be!==void 0&&Be.update(xe,X,l||a)}$&&$(k,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let fe=new SA;fe.setAnimationLoop(ee),this.setAnimationLoop=function(k){$=k},this.dispose=function(){}}};function kE(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,CA(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,w,m,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),A(p,f),f.isMeshPhysicalMaterial&&d(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),B(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,w,m):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ot&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ot&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let w=e.get(f).envMap;if(w&&(p.envMap.value=w,p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let m=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*m,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,w,m){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*w,p.scale.value=m*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function A(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,w){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function B(p,f){let w=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zE(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,m){let x=m.program;i.uniformBlockBinding(w,x)}function l(w,m){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",p));let _=m.program;i.updateUBOMapping(w,_);let S=e.render.frame;r[w.id]!==S&&(A(w),r[w.id]=S)}function h(w){let m=u();w.__bindingPointIndex=m;let x=n.createBuffer(),_=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,x),x}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function A(w){let m=s[w.id],x=w.uniforms,_=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let S=0,Q=x.length;S<Q;S++){let L=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,C=L.length;M<C;M++){let F=L[M];if(d(F,S,M,_)===!0){let z=F.__offset,ne=Array.isArray(F.value)?F.value:[F.value],D=0;for(let O=0;O<ne.length;O++){let H=ne[O],J=B(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,z+D,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,m,x,_){let S=w.value,Q=m+"_"+x;if(_[Q]===void 0)return typeof S=="number"||typeof S=="boolean"?_[Q]=S:_[Q]=S.clone(),!0;{let L=_[Q];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return _[Q]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function g(w){let m=w.uniforms,x=0,_=16;for(let Q=0,L=m.length;Q<L;Q++){let M=Array.isArray(m[Q])?m[Q]:[m[Q]];for(let C=0,F=M.length;C<F;C++){let z=M[C],ne=Array.isArray(z.value)?z.value:[z.value];for(let D=0,O=ne.length;D<O;D++){let H=ne[D],J=B(H),K=x%_;K!==0&&_-K<J.boundary&&(x+=_-K),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=J.storage}}}let S=x%_;return S>0&&(x+=_-S),w.__size=x,w.__cache={},this}function B(w){let m={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(m.boundary=4,m.storage=4):w.isVector2?(m.boundary=8,m.storage=8):w.isVector3||w.isColor?(m.boundary=16,m.storage=12):w.isVector4?(m.boundary=16,m.storage=16):w.isMatrix3?(m.boundary=48,m.storage=48):w.isMatrix4?(m.boundary=64,m.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),m}function p(w){let m=w.target;m.removeEventListener("dispose",p);let x=a.indexOf(m.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[m.id]),delete s[m.id],delete r[m.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Sr=class{constructor(e={}){let{canvas:t=jd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let A;i!==null?A=i.getContextAttributes().alpha:A=a;let d=new Uint32Array(4),g=new Int32Array(4),B=null,p=null,f=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this._useLegacyLights=!1,this.toneMapping=oi,this.toneMappingExposure=1;let m=this,x=!1,_=0,S=0,Q=null,L=-1,M=null,C=new _t,F=new _t,z=null,ne=new He(0),D=0,O=t.width,H=t.height,J=1,K=null,Y=null,$=new _t(0,0,O,H),ee=new _t(0,0,O,H),fe=!1,k=new Cr,X=!1,de=!1,xe=null,Be=new rt,Te=new ie,Le=new I,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Re(){return Q===null?J:1}let b=i;function oe(v,R){for(let G=0;G<v.length;G++){let N=v[G],P=t.getContext(N,R);if(P!==null)return P}return null}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",T,!1),t.addEventListener("webglcontextcreationerror",ue,!1),b===null){let R=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&R.shift(),b=oe(R,v),b===null)throw oe(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&b instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),b.getShaderPrecisionFormat===void 0&&(b.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let W,se,V,Ce,pe,y,E,U,te,Z,q,Me,he,Ee,_e,Oe,j,qe,We,Ue,Se,we,Ge,Ze;function ft(){W=new cB(b),se=new nB(b,W,e),W.init(se),we=new NE(b,W,se),V=new PE(b,W,se),Ce=new uB(b),pe=new SE,y=new GE(b,W,V,pe,se,we,Ce),E=new sB(m),U=new aB(m),te=new Ep(b,se),Ge=new eB(b,W,te,se),Z=new lB(b,te,Ce,Ge),q=new pB(b,Z,te,Ce),We=new dB(b,se,y),Oe=new iB(pe),Me=new CE(m,E,U,W,se,Ge,Oe),he=new kE(m,pe),Ee=new QE,_e=new UE(W,se),qe=new $m(m,E,U,V,q,A,c),j=new OE(m,q,se),Ze=new zE(b,Ce,se,V),Ue=new tB(b,W,Ce,se),Se=new hB(b,W,Ce,se),Ce.programs=Me.programs,m.capabilities=se,m.extensions=W,m.properties=pe,m.renderLists=Ee,m.shadowMap=j,m.state=V,m.info=Ce}ft();let ze=new ll(m,b);this.xr=ze,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let v=W.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=W.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(v){v!==void 0&&(J=v,this.setSize(O,H,!1))},this.getSize=function(v){return v.set(O,H)},this.setSize=function(v,R,G=!0){if(ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=v,H=R,t.width=Math.floor(v*J),t.height=Math.floor(R*J),G===!0&&(t.style.width=v+"px",t.style.height=R+"px"),this.setViewport(0,0,v,R)},this.getDrawingBufferSize=function(v){return v.set(O*J,H*J).floor()},this.setDrawingBufferSize=function(v,R,G){O=v,H=R,J=G,t.width=Math.floor(v*G),t.height=Math.floor(R*G),this.setViewport(0,0,v,R)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy($)},this.setViewport=function(v,R,G,N){v.isVector4?$.set(v.x,v.y,v.z,v.w):$.set(v,R,G,N),V.viewport(C.copy($).multiplyScalar(J).floor())},this.getScissor=function(v){return v.copy(ee)},this.setScissor=function(v,R,G,N){v.isVector4?ee.set(v.x,v.y,v.z,v.w):ee.set(v,R,G,N),V.scissor(F.copy(ee).multiplyScalar(J).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(v){V.setScissorTest(fe=v)},this.setOpaqueSort=function(v){K=v},this.setTransparentSort=function(v){Y=v},this.getClearColor=function(v){return v.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(v=!0,R=!0,G=!0){let N=0;if(v){let P=!1;if(Q!==null){let ge=Q.texture.format;P=ge===BA||ge===mA||ge===gA}if(P){let ge=Q.texture.type,ve=ge===ai||ge===ii||ge===Ul||ge===Di||ge===dA||ge===pA,be=qe.getClearColor(),De=qe.getClearAlpha(),ke=be.r,Fe=be.g,Pe=be.b;ve?(d[0]=ke,d[1]=Fe,d[2]=Pe,d[3]=De,b.clearBufferuiv(b.COLOR,0,d)):(g[0]=ke,g[1]=Fe,g[2]=Pe,g[3]=De,b.clearBufferiv(b.COLOR,0,g))}else N|=b.COLOR_BUFFER_BIT}R&&(N|=b.DEPTH_BUFFER_BIT),G&&(N|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",T,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ee.dispose(),_e.dispose(),pe.dispose(),E.dispose(),U.dispose(),q.dispose(),Ge.dispose(),Ze.dispose(),Me.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Gt),ze.removeEventListener("sessionend",nt),xe&&(xe.dispose(),xe=null),Nt.stop()};function ce(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function T(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let v=Ce.autoReset,R=j.enabled,G=j.autoUpdate,N=j.needsUpdate,P=j.type;ft(),Ce.autoReset=v,j.enabled=R,j.autoUpdate=G,j.needsUpdate=N,j.type=P}function ue(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ae(v){let R=v.target;R.removeEventListener("dispose",Ae),Ie(R)}function Ie(v){Qe(v),pe.remove(v)}function Qe(v){let R=pe.get(v).programs;R!==void 0&&(R.forEach(function(G){Me.releaseProgram(G)}),v.isShaderMaterial&&Me.releaseShaderCache(v))}this.renderBufferDirect=function(v,R,G,N,P,ge){R===null&&(R=ye);let ve=P.isMesh&&P.matrixWorld.determinant()<0,be=Ff(v,R,G,N,P);V.setMaterial(N,ve);let De=G.index,ke=1;if(N.wireframe===!0){if(De=Z.getWireframeAttribute(G),De===void 0)return;ke=2}let Fe=G.drawRange,Pe=G.attributes.position,pt=Fe.start*ke,Zt=(Fe.start+Fe.count)*ke;ge!==null&&(pt=Math.max(pt,ge.start*ke),Zt=Math.min(Zt,(ge.start+ge.count)*ke)),De!==null?(pt=Math.max(pt,0),Zt=Math.min(Zt,De.count)):Pe!=null&&(pt=Math.max(pt,0),Zt=Math.min(Zt,Pe.count));let Ct=Zt-pt;if(Ct<0||Ct===1/0)return;Ge.setup(P,N,be,G,De);let Un,ht=Ue;if(De!==null&&(Un=te.get(De),ht=Se,ht.setIndex(Un)),P.isMesh)N.wireframe===!0?(V.setLineWidth(N.wireframeLinewidth*Re()),ht.setMode(b.LINES)):ht.setMode(b.TRIANGLES);else if(P.isLine){let Ye=N.linewidth;Ye===void 0&&(Ye=1),V.setLineWidth(Ye*Re()),P.isLineSegments?ht.setMode(b.LINES):P.isLineLoop?ht.setMode(b.LINE_LOOP):ht.setMode(b.LINE_STRIP)}else P.isPoints?ht.setMode(b.POINTS):P.isSprite&&ht.setMode(b.TRIANGLES);if(P.isBatchedMesh)ht.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else if(P.isInstancedMesh)ht.renderInstances(pt,Ct,P.count);else if(G.isInstancedBufferGeometry){let Ye=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,sc=Math.min(G.instanceCount,Ye);ht.renderInstances(pt,Ct,sc)}else ht.render(pt,Ct)};function et(v,R,G){v.transparent===!0&&v.side===Vt&&v.forceSinglePass===!1?(v.side=Ot,v.needsUpdate=!0,ro(v,R,G),v.side=bn,v.needsUpdate=!0,ro(v,R,G),v.side=Vt):ro(v,R,G)}this.compile=function(v,R,G=null){G===null&&(G=v),p=_e.get(G),p.init(),w.push(p),G.traverseVisible(function(P){P.isLight&&P.layers.test(R.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),v!==G&&v.traverseVisible(function(P){P.isLight&&P.layers.test(R.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),p.setupLights(m._useLegacyLights);let N=new Set;return v.traverse(function(P){let ge=P.material;if(ge)if(Array.isArray(ge))for(let ve=0;ve<ge.length;ve++){let be=ge[ve];et(be,G,P),N.add(be)}else et(ge,G,P),N.add(ge)}),w.pop(),p=null,N},this.compileAsync=function(v,R,G=null){let N=this.compile(v,R,G);return new Promise(P=>{function ge(){if(N.forEach(function(ve){pe.get(ve).currentProgram.isReady()&&N.delete(ve)}),N.size===0){P(v);return}setTimeout(ge,10)}W.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let tt=null;function vt(v){tt&&tt(v)}function Gt(){Nt.stop()}function nt(){Nt.start()}let Nt=new SA;Nt.setAnimationLoop(vt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(v){tt=v,ze.setAnimationLoop(v),v===null?Nt.stop():Nt.start()},ze.addEventListener("sessionstart",Gt),ze.addEventListener("sessionend",nt),this.render=function(v,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(R),R=ze.getCamera()),v.isScene===!0&&v.onBeforeRender(m,v,R,Q),p=_e.get(v,w.length),p.init(),w.push(p),Be.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),k.setFromProjectionMatrix(Be),de=this.localClippingEnabled,X=Oe.init(this.clippingPlanes,de),B=Ee.get(v,f.length),B.init(),f.push(B),Cn(v,R,0,m.sortObjects),B.finish(),m.sortObjects===!0&&B.sort(K,Y),this.info.render.frame++,X===!0&&Oe.beginShadows();let G=p.state.shadowsArray;if(j.render(G,v,R),X===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),qe.render(B,v),p.setupLights(m._useLegacyLights),R.isArrayCamera){let N=R.cameras;for(let P=0,ge=N.length;P<ge;P++){let ve=N[P];_h(B,v,ve,ve.viewport)}}else _h(B,v,R);Q!==null&&(y.updateMultisampleRenderTarget(Q),y.updateRenderTargetMipmap(Q)),v.isScene===!0&&v.onAfterRender(m,v,R),Ge.resetDefaultState(),L=-1,M=null,w.pop(),w.length>0?p=w[w.length-1]:p=null,f.pop(),f.length>0?B=f[f.length-1]:B=null};function Cn(v,R,G,N){if(v.visible===!1)return;if(v.layers.test(R.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(R);else if(v.isLight)p.pushLight(v),v.castShadow&&p.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||k.intersectsSprite(v)){N&&Le.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Be);let ve=q.update(v),be=v.material;be.visible&&B.push(v,ve,be,G,Le.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||k.intersectsObject(v))){let ve=q.update(v),be=v.material;if(N&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Le.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Le.copy(ve.boundingSphere.center)),Le.applyMatrix4(v.matrixWorld).applyMatrix4(Be)),Array.isArray(be)){let De=ve.groups;for(let ke=0,Fe=De.length;ke<Fe;ke++){let Pe=De[ke],pt=be[Pe.materialIndex];pt&&pt.visible&&B.push(v,ve,pt,G,Le.z,Pe)}}else be.visible&&B.push(v,ve,be,G,Le.z,null)}}let ge=v.children;for(let ve=0,be=ge.length;ve<be;ve++)Cn(ge[ve],R,G,N)}function _h(v,R,G,N){let P=v.opaque,ge=v.transmissive,ve=v.transparent;p.setupLightsView(G),X===!0&&Oe.setGlobalState(m.clippingPlanes,G),ge.length>0&&Lf(P,ge,R,G),N&&V.viewport(C.copy(N)),P.length>0&&so(P,R,G),ge.length>0&&so(ge,R,G),ve.length>0&&so(ve,R,G),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Lf(v,R,G,N){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let ge=se.isWebGL2;xe===null&&(xe=new Yn(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")?Mr:ai,minFilter:wr,samples:ge?4:0})),m.getDrawingBufferSize(Te),ge?xe.setSize(Te.x,Te.y):xe.setSize(Yo(Te.x),Yo(Te.y));let ve=m.getRenderTarget();m.setRenderTarget(xe),m.getClearColor(ne),D=m.getClearAlpha(),D<1&&m.setClearColor(16777215,.5),m.clear();let be=m.toneMapping;m.toneMapping=oi,so(v,G,N),y.updateMultisampleRenderTarget(xe),y.updateRenderTargetMipmap(xe);let De=!1;for(let ke=0,Fe=R.length;ke<Fe;ke++){let Pe=R[ke],pt=Pe.object,Zt=Pe.geometry,Ct=Pe.material,Un=Pe.group;if(Ct.side===Vt&&pt.layers.test(N.layers)){let ht=Ct.side;Ct.side=Ot,Ct.needsUpdate=!0,Qh(pt,G,N,Zt,Ct,Un),Ct.side=ht,Ct.needsUpdate=!0,De=!0}}De===!0&&(y.updateMultisampleRenderTarget(xe),y.updateRenderTargetMipmap(xe)),m.setRenderTarget(ve),m.setClearColor(ne,D),m.toneMapping=be}function so(v,R,G){let N=R.isScene===!0?R.overrideMaterial:null;for(let P=0,ge=v.length;P<ge;P++){let ve=v[P],be=ve.object,De=ve.geometry,ke=N===null?ve.material:N,Fe=ve.group;be.layers.test(G.layers)&&Qh(be,R,G,De,ke,Fe)}}function Qh(v,R,G,N,P,ge){v.onBeforeRender(m,R,G,N,P,ge),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),P.onBeforeRender(m,R,G,N,v,ge),P.transparent===!0&&P.side===Vt&&P.forceSinglePass===!1?(P.side=Ot,P.needsUpdate=!0,m.renderBufferDirect(G,R,N,P,v,ge),P.side=bn,P.needsUpdate=!0,m.renderBufferDirect(G,R,N,P,v,ge),P.side=Vt):m.renderBufferDirect(G,R,N,P,v,ge),v.onAfterRender(m,R,G,N,P,ge)}function ro(v,R,G){R.isScene!==!0&&(R=ye);let N=pe.get(v),P=p.state.lights,ge=p.state.shadowsArray,ve=P.state.version,be=Me.getParameters(v,P.state,ge,R,G),De=Me.getProgramCacheKey(be),ke=N.programs;N.environment=v.isMeshStandardMaterial?R.environment:null,N.fog=R.fog,N.envMap=(v.isMeshStandardMaterial?U:E).get(v.envMap||N.environment),ke===void 0&&(v.addEventListener("dispose",Ae),ke=new Map,N.programs=ke);let Fe=ke.get(De);if(Fe!==void 0){if(N.currentProgram===Fe&&N.lightsStateVersion===ve)return Th(v,be),Fe}else be.uniforms=Me.getUniforms(v),v.onBuild(G,be,m),v.onBeforeCompile(be,m),Fe=Me.acquireProgram(be,De),ke.set(De,Fe),N.uniforms=be.uniforms;let Pe=N.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Pe.clippingPlanes=Oe.uniform),Th(v,be),N.needsLights=Pf(v),N.lightsStateVersion=ve,N.needsLights&&(Pe.ambientLightColor.value=P.state.ambient,Pe.lightProbe.value=P.state.probe,Pe.directionalLights.value=P.state.directional,Pe.directionalLightShadows.value=P.state.directionalShadow,Pe.spotLights.value=P.state.spot,Pe.spotLightShadows.value=P.state.spotShadow,Pe.rectAreaLights.value=P.state.rectArea,Pe.ltc_1.value=P.state.rectAreaLTC1,Pe.ltc_2.value=P.state.rectAreaLTC2,Pe.pointLights.value=P.state.point,Pe.pointLightShadows.value=P.state.pointShadow,Pe.hemisphereLights.value=P.state.hemi,Pe.directionalShadowMap.value=P.state.directionalShadowMap,Pe.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Pe.spotShadowMap.value=P.state.spotShadowMap,Pe.spotLightMatrix.value=P.state.spotLightMatrix,Pe.spotLightMap.value=P.state.spotLightMap,Pe.pointShadowMap.value=P.state.pointShadowMap,Pe.pointShadowMatrix.value=P.state.pointShadowMatrix),N.currentProgram=Fe,N.uniformsList=null,Fe}function bh(v){if(v.uniformsList===null){let R=v.currentProgram.getUniforms();v.uniformsList=_s.seqWithValue(R.seq,v.uniforms)}return v.uniformsList}function Th(v,R){let G=pe.get(v);G.outputColorSpace=R.outputColorSpace,G.batching=R.batching,G.instancing=R.instancing,G.instancingColor=R.instancingColor,G.skinning=R.skinning,G.morphTargets=R.morphTargets,G.morphNormals=R.morphNormals,G.morphColors=R.morphColors,G.morphTargetsCount=R.morphTargetsCount,G.numClippingPlanes=R.numClippingPlanes,G.numIntersection=R.numClipIntersection,G.vertexAlphas=R.vertexAlphas,G.vertexTangents=R.vertexTangents,G.toneMapping=R.toneMapping}function Ff(v,R,G,N,P){R.isScene!==!0&&(R=ye),y.resetTextureUnits();let ge=R.fog,ve=N.isMeshStandardMaterial?R.environment:null,be=Q===null?m.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:zn,De=(N.isMeshStandardMaterial?U:E).get(N.envMap||ve),ke=N.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Fe=!!G.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Pe=!!G.morphAttributes.position,pt=!!G.morphAttributes.normal,Zt=!!G.morphAttributes.color,Ct=oi;N.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ct=m.toneMapping);let Un=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ht=Un!==void 0?Un.length:0,Ye=pe.get(N),sc=p.state.lights;if(X===!0&&(de===!0||v!==M)){let nn=v===M&&N.id===L;Oe.setState(N,v,nn)}let dt=!1;N.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==sc.state.version||Ye.outputColorSpace!==be||P.isBatchedMesh&&Ye.batching===!1||!P.isBatchedMesh&&Ye.batching===!0||P.isInstancedMesh&&Ye.instancing===!1||!P.isInstancedMesh&&Ye.instancing===!0||P.isSkinnedMesh&&Ye.skinning===!1||!P.isSkinnedMesh&&Ye.skinning===!0||P.isInstancedMesh&&Ye.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Ye.instancingColor===!1&&P.instanceColor!==null||Ye.envMap!==De||N.fog===!0&&Ye.fog!==ge||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Oe.numPlanes||Ye.numIntersection!==Oe.numIntersection)||Ye.vertexAlphas!==ke||Ye.vertexTangents!==Fe||Ye.morphTargets!==Pe||Ye.morphNormals!==pt||Ye.morphColors!==Zt||Ye.toneMapping!==Ct||se.isWebGL2===!0&&Ye.morphTargetsCount!==ht)&&(dt=!0):(dt=!0,Ye.__version=N.version);let xi=Ye.currentProgram;dt===!0&&(xi=ro(N,R,P));let Ih=!1,tr=!1,rc=!1,Ut=xi.getUniforms(),yi=Ye.uniforms;if(V.useProgram(xi.program)&&(Ih=!0,tr=!0,rc=!0),N.id!==L&&(L=N.id,tr=!0),Ih||M!==v){Ut.setValue(b,"projectionMatrix",v.projectionMatrix),Ut.setValue(b,"viewMatrix",v.matrixWorldInverse);let nn=Ut.map.cameraPosition;nn!==void 0&&nn.setValue(b,Le.setFromMatrixPosition(v.matrixWorld)),se.logarithmicDepthBuffer&&Ut.setValue(b,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Ut.setValue(b,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,tr=!0,rc=!0)}if(P.isSkinnedMesh){Ut.setOptional(b,P,"bindMatrix"),Ut.setOptional(b,P,"bindMatrixInverse");let nn=P.skeleton;nn&&(se.floatVertexTextures?(nn.boneTexture===null&&nn.computeBoneTexture(),Ut.setValue(b,"boneTexture",nn.boneTexture,y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}P.isBatchedMesh&&(Ut.setOptional(b,P,"batchingTexture"),Ut.setValue(b,"batchingTexture",P._matricesTexture,y));let oc=G.morphAttributes;if((oc.position!==void 0||oc.normal!==void 0||oc.color!==void 0&&se.isWebGL2===!0)&&We.update(P,G,xi),(tr||Ye.receiveShadow!==P.receiveShadow)&&(Ye.receiveShadow=P.receiveShadow,Ut.setValue(b,"receiveShadow",P.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(yi.envMap.value=De,yi.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),tr&&(Ut.setValue(b,"toneMappingExposure",m.toneMappingExposure),Ye.needsLights&&Of(yi,rc),ge&&N.fog===!0&&he.refreshFogUniforms(yi,ge),he.refreshMaterialUniforms(yi,N,J,H,xe),_s.upload(b,bh(Ye),yi,y)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(_s.upload(b,bh(Ye),yi,y),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Ut.setValue(b,"center",P.center),Ut.setValue(b,"modelViewMatrix",P.modelViewMatrix),Ut.setValue(b,"normalMatrix",P.normalMatrix),Ut.setValue(b,"modelMatrix",P.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let nn=N.uniformsGroups;for(let ac=0,Gf=nn.length;ac<Gf;ac++)if(se.isWebGL2){let Dh=nn[ac];Ze.update(Dh,xi),Ze.bind(Dh,xi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return xi}function Of(v,R){v.ambientLightColor.needsUpdate=R,v.lightProbe.needsUpdate=R,v.directionalLights.needsUpdate=R,v.directionalLightShadows.needsUpdate=R,v.pointLights.needsUpdate=R,v.pointLightShadows.needsUpdate=R,v.spotLights.needsUpdate=R,v.spotLightShadows.needsUpdate=R,v.rectAreaLights.needsUpdate=R,v.hemisphereLights.needsUpdate=R}function Pf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,R,G){pe.get(v.texture).__webglTexture=R,pe.get(v.depthTexture).__webglTexture=G;let N=pe.get(v);N.__hasExternalTextures=!0,N.__hasExternalTextures&&(N.__autoAllocateDepthBuffer=G===void 0,N.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(v,R){let G=pe.get(v);G.__webglFramebuffer=R,G.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(v,R=0,G=0){Q=v,_=R,S=G;let N=!0,P=null,ge=!1,ve=!1;if(v){let De=pe.get(v);De.__useDefaultFramebuffer!==void 0?(V.bindFramebuffer(b.FRAMEBUFFER,null),N=!1):De.__webglFramebuffer===void 0?y.setupRenderTarget(v):De.__hasExternalTextures&&y.rebindTextures(v,pe.get(v.texture).__webglTexture,pe.get(v.depthTexture).__webglTexture);let ke=v.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ve=!0);let Fe=pe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Fe[R])?P=Fe[R][G]:P=Fe[R],ge=!0):se.isWebGL2&&v.samples>0&&y.useMultisampledRTT(v)===!1?P=pe.get(v).__webglMultisampledFramebuffer:Array.isArray(Fe)?P=Fe[G]:P=Fe,C.copy(v.viewport),F.copy(v.scissor),z=v.scissorTest}else C.copy($).multiplyScalar(J).floor(),F.copy(ee).multiplyScalar(J).floor(),z=fe;if(V.bindFramebuffer(b.FRAMEBUFFER,P)&&se.drawBuffers&&N&&V.drawBuffers(v,P),V.viewport(C),V.scissor(F),V.setScissorTest(z),ge){let De=pe.get(v.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+R,De.__webglTexture,G)}else if(ve){let De=pe.get(v.texture),ke=R||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,De.__webglTexture,G||0,ke)}L=-1},this.readRenderTargetPixels=function(v,R,G,N,P,ge,ve){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=pe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){V.bindFramebuffer(b.FRAMEBUFFER,be);try{let De=v.texture,ke=De.format,Fe=De.type;if(ke!==pn&&we.convert(ke)!==b.getParameter(b.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Pe=Fe===Mr&&(W.has("EXT_color_buffer_half_float")||se.isWebGL2&&W.has("EXT_color_buffer_float"));if(Fe!==ai&&we.convert(Fe)!==b.getParameter(b.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===si&&(se.isWebGL2||W.has("OES_texture_float")||W.has("WEBGL_color_buffer_float")))&&!Pe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=v.width-N&&G>=0&&G<=v.height-P&&b.readPixels(R,G,N,P,we.convert(ke),we.convert(Fe),ge)}finally{let De=Q!==null?pe.get(Q).__webglFramebuffer:null;V.bindFramebuffer(b.FRAMEBUFFER,De)}}},this.copyFramebufferToTexture=function(v,R,G=0){let N=Math.pow(2,-G),P=Math.floor(R.image.width*N),ge=Math.floor(R.image.height*N);y.setTexture2D(R,0),b.copyTexSubImage2D(b.TEXTURE_2D,G,0,0,v.x,v.y,P,ge),V.unbindTexture()},this.copyTextureToTexture=function(v,R,G,N=0){let P=R.image.width,ge=R.image.height,ve=we.convert(G.format),be=we.convert(G.type);y.setTexture2D(G,0),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,G.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,G.unpackAlignment),R.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,N,v.x,v.y,P,ge,ve,be,R.image.data):R.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,N,v.x,v.y,R.mipmaps[0].width,R.mipmaps[0].height,ve,R.mipmaps[0].data):b.texSubImage2D(b.TEXTURE_2D,N,v.x,v.y,ve,be,R.image),N===0&&G.generateMipmaps&&b.generateMipmap(b.TEXTURE_2D),V.unbindTexture()},this.copyTextureToTexture3D=function(v,R,G,N,P=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ge=v.max.x-v.min.x+1,ve=v.max.y-v.min.y+1,be=v.max.z-v.min.z+1,De=we.convert(N.format),ke=we.convert(N.type),Fe;if(N.isData3DTexture)y.setTexture3D(N,0),Fe=b.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)y.setTexture2DArray(N,0),Fe=b.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,N.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,N.unpackAlignment);let Pe=b.getParameter(b.UNPACK_ROW_LENGTH),pt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Zt=b.getParameter(b.UNPACK_SKIP_PIXELS),Ct=b.getParameter(b.UNPACK_SKIP_ROWS),Un=b.getParameter(b.UNPACK_SKIP_IMAGES),ht=G.isCompressedTexture?G.mipmaps[P]:G.image;b.pixelStorei(b.UNPACK_ROW_LENGTH,ht.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ht.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,v.min.x),b.pixelStorei(b.UNPACK_SKIP_ROWS,v.min.y),b.pixelStorei(b.UNPACK_SKIP_IMAGES,v.min.z),G.isDataTexture||G.isData3DTexture?b.texSubImage3D(Fe,P,R.x,R.y,R.z,ge,ve,be,De,ke,ht.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),b.compressedTexSubImage3D(Fe,P,R.x,R.y,R.z,ge,ve,be,De,ht.data)):b.texSubImage3D(Fe,P,R.x,R.y,R.z,ge,ve,be,De,ke,ht),b.pixelStorei(b.UNPACK_ROW_LENGTH,Pe),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,pt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Zt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ct),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Un),P===0&&N.generateMipmaps&&b.generateMipmap(Fe),V.unbindTexture()},this.initTexture=function(v){v.isCubeTexture?y.setTextureCube(v,0):v.isData3DTexture?y.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?y.setTexture2DArray(v,0):y.setTexture2D(v,0),V.unbindTexture()},this.resetState=function(){_=0,S=0,Q=null,V.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Fl?"display-p3":"srgb",t.unpackColorSpace=$e.workingColorSpace===Sa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Bt?Ui:wA}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ui?Bt:zn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},hl=class extends Sr{};hl.prototype.isWebGL1Renderer=!0;var na=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ia=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ul=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new I,sa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Li=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,or=new I,Bs=new I,Es=new I,ws=new ie,ar=new ie,DA=new rt,bo=new I,cr=new I,To=new I,$u=new ie,Oc=new ie,eA=new ie,Us=class extends Qt{constructor(e=new Li){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ul(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new sa(i,3,0,!1)),ms.setAttribute("uv",new sa(i,2,3,!1))}this.geometry=ms,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),DA.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Es.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Io(bo.set(-.5,-.5,0),Es,a,Bs,s,r),Io(cr.set(.5,-.5,0),Es,a,Bs,s,r),Io(To.set(.5,.5,0),Es,a,Bs,s,r),$u.set(0,0),Oc.set(1,0),eA.set(1,1);let o=e.ray.intersectTriangle(bo,cr,To,!1,or);if(o===null&&(Io(cr.set(-.5,.5,0),Es,a,Bs,s,r),Oc.set(0,1),o=e.ray.intersectTriangle(bo,To,cr,!1,or),o===null))return;let c=e.ray.origin.distanceTo(or);c<e.near||c>e.far||t.push({distance:c,point:or.clone(),uv:Ii.getInterpolation(or,bo,cr,To,$u,Oc,eA,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Io(n,e,t,i,s,r){ws.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ar.x=r*ws.x-s*ws.y,ar.y=s*ws.x+r*ws.y):ar.copy(ws),n.copy(e),n.x+=ar.x,n.y+=ar.y,n.applyMatrix4(DA)}var ra=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new rt,tA=new rt,Do=[],nA=new gn,YE=new rt,lr=new st,hr=new Vn,Ls=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,YE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),nA.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(nA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),hr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),tA.multiplyMatrices(i,Ms),lr.matrixWorld=tA,lr.raycast(e,Do);for(let a=0,o=Do.length;a<o;a++){let c=Do[a];c.instanceId=r,c.object=this,t.push(c)}Do.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oa=class extends en{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],A=i[s+1]-h,d=(a-h)/A;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ie:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,c=new rt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),A=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),A<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(It(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(It(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends cn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new ie,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),A=c-this.aX,d=l-this.aY;c=A*h-d*u+this.aX,l=A*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends _r{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let A=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;A*=h,d*=h,s(a,o,A,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ro=new I,Pc=new Gl,Gc=new Gl,Nc=new Gl,Qr=class extends cn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),l=Ro);let u=s[o%r],A=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),B=Math.pow(u.distanceToSquared(A),d),p=Math.pow(A.distanceToSquared(h),d);B<1e-4&&(B=1),g<1e-4&&(g=B),p<1e-4&&(p=B),Pc.initNonuniformCatmullRom(l.x,u.x,A.x,h.x,g,B,p),Gc.initNonuniformCatmullRom(l.y,u.y,A.y,h.y,g,B,p),Nc.initNonuniformCatmullRom(l.z,u.z,A.z,h.z,g,B,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,u.x,A.x,h.x,this.tension),Gc.initCatmullRom(l.y,u.y,A.y,h.y,this.tension),Nc.initCatmullRom(l.z,u.z,A.z,h.z,this.tension));return i.set(Pc.calc(c),Gc.calc(c),Nc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function iA(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function VE(n,e){let t=1-n;return t*t*e}function WE(n,e){return 2*(1-n)*n*e}function KE(n,e){return n*n*e}function pr(n,e,t,i){return VE(n,e)+WE(n,t)+KE(n,i)}function JE(n,e){let t=1-n;return t*t*t*e}function qE(n,e){let t=1-n;return 3*t*t*n*e}function XE(n,e){return 3*(1-n)*n*n*e}function ZE(n,e){return n*n*n*e}function gr(n,e,t,i,s){return JE(n,e)+qE(n,t)+XE(n,i)+ZE(n,s)}var aa=class extends cn{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends cn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y),gr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends cn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends cn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends cn{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(pr(e,s.x,r.x,a.x),pr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends cn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(pr(e,s.x,r.x,a.x),pr(e,s.y,r.y,a.y),pr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(iA(o,c.x,l.x,h.x,u.x),iA(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Qr,CubicBezierCurve:aa,CubicBezierCurve3:fl,EllipseCurve:_r,LineCurve:ca,LineCurve3:dl,QuadraticBezierCurve:la,QuadraticBezierCurve3:ha,SplineCurve:ua}),pl=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Aa[s.type]().fromJSON(s))}return this}},fa=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ca(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new la(this.currentPoint.clone(),new ie(e,t),new ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new aa(this.currentPoint.clone(),new ie(e,t),new ie(i,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ua(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new _r(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var mn=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],A=[],d=[],g=0,B=[],p=i/2,f=0;w(),a===!1&&(e>0&&m(!0),t>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(A,3)),this.setAttribute("uv",new Je(d,2));function w(){let x=new I,_=new I,S=0,Q=(t-e)/i;for(let L=0;L<=r;L++){let M=[],C=L/r,F=C*(t-e)+e;for(let z=0;z<=s;z++){let ne=z/s,D=ne*c+o,O=Math.sin(D),H=Math.cos(D);_.x=F*O,_.y=-C*i+p,_.z=F*H,u.push(_.x,_.y,_.z),x.set(O,Q,H).normalize(),A.push(x.x,x.y,x.z),d.push(ne,1-C),M.push(g++)}B.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let C=B[M][L],F=B[M+1][L],z=B[M+1][L+1],ne=B[M][L+1];h.push(C,F,ne),h.push(F,z,ne),S+=6}l.addGroup(f,S,0),f+=S}function m(x){let _=g,S=new ie,Q=new I,L=0,M=x===!0?e:t,C=x===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*C,0),A.push(0,C,0),d.push(.5,.5),g++;let F=g;for(let z=0;z<=s;z++){let D=z/s*c+o,O=Math.cos(D),H=Math.sin(D);Q.x=M*H,Q.y=p*C,Q.z=M*O,u.push(Q.x,Q.y,Q.z),A.push(0,C,0),S.x=O*.5+.5,S.y=H*.5*C+.5,d.push(S.x,S.y),g++}for(let z=0;z<s;z++){let ne=_+z,D=F+z;x===!0?h.push(D,D+1,ne):h.push(D+1,D,ne),L+=3}l.addGroup(f,L,x===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},da=class n extends mn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pa=class n extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let m=new I,x=new I,_=new I;for(let S=0;S<t.length;S+=3)d(t[S+0],m),d(t[S+1],x),d(t[S+2],_),c(m,x,_,w)}function c(w,m,x,_){let S=_+1,Q=[];for(let L=0;L<=S;L++){Q[L]=[];let M=w.clone().lerp(x,L/S),C=m.clone().lerp(x,L/S),F=S-L;for(let z=0;z<=F;z++)z===0&&L===S?Q[L][z]=M:Q[L][z]=M.clone().lerp(C,z/F)}for(let L=0;L<S;L++)for(let M=0;M<2*(S-L)-1;M++){let C=Math.floor(M/2);M%2===0?(A(Q[L][C+1]),A(Q[L+1][C]),A(Q[L][C])):(A(Q[L][C+1]),A(Q[L+1][C+1]),A(Q[L+1][C]))}}function l(w){let m=new I;for(let x=0;x<r.length;x+=3)m.x=r[x+0],m.y=r[x+1],m.z=r[x+2],m.normalize().multiplyScalar(w),r[x+0]=m.x,r[x+1]=m.y,r[x+2]=m.z}function h(){let w=new I;for(let m=0;m<r.length;m+=3){w.x=r[m+0],w.y=r[m+1],w.z=r[m+2];let x=p(w)/2/Math.PI+.5,_=f(w)/Math.PI+.5;a.push(x,1-_)}g(),u()}function u(){for(let w=0;w<a.length;w+=6){let m=a[w+0],x=a[w+2],_=a[w+4],S=Math.max(m,x,_),Q=Math.min(m,x,_);S>.9&&Q<.1&&(m<.2&&(a[w+0]+=1),x<.2&&(a[w+2]+=1),_<.2&&(a[w+4]+=1))}}function A(w){r.push(w.x,w.y,w.z)}function d(w,m){let x=w*3;m.x=e[x+0],m.y=e[x+1],m.z=e[x+2]}function g(){let w=new I,m=new I,x=new I,_=new I,S=new ie,Q=new ie,L=new ie;for(let M=0,C=0;M<r.length;M+=9,C+=6){w.set(r[M+0],r[M+1],r[M+2]),m.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),S.set(a[C+0],a[C+1]),Q.set(a[C+2],a[C+3]),L.set(a[C+4],a[C+5]),_.copy(w).add(m).add(x).divideScalar(3);let F=p(_);B(S,C+0,w,F),B(Q,C+2,m,F),B(L,C+4,x,F)}}function B(w,m,x,_){_<0&&w.x===1&&(a[m]=w.x-1),x.x===0&&x.z===0&&(a[m]=_/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function f(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var br=class extends fa{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new fa().fromJSON(s))}return this}},jE={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=RA(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,A,d;if(i&&(r=i0(n,e,r,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let g=t;g<s;g+=t)u=n[g],A=n[g+1],u<o&&(o=u),A<c&&(c=A),u>l&&(l=u),A>h&&(h=A);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Tr(r,a,t,o,c,d,0),a}};function RA(n,e,t,i,s){let r,a;if(s===d0(n,e,t,i)>0)for(r=e;r<t;r+=i)a=sA(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=sA(r,n[r],n[r+1],a);return a&&Qa(a,a.next)&&(Dr(a),a=a.next),a}function Fi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qa(t,t.next)||ut(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Tr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&c0(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?e0(n,i,s,r):$E(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Dr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=t0(Fi(n),e,t),Tr(n,e,t,i,s,r,2)):a===2&&n0(n,e,t,i,s,r):Tr(Fi(n),e,t,i,s,r,1);break}}}function $E(n){let e=n.prev,t=n,i=n.next;if(ut(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,A=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=A&&g.y>=u&&g.y<=d&&vs(s,o,r,c,a,l,g.x,g.y)&&ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(ut(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,A=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<u?h<A?h:A:u<A?u:A,B=o>c?o>l?o:l:c>l?c:l,p=h>u?h>A?h:A:u>A?u:A,f=gl(d,g,e,t,i),w=gl(B,p,e,t,i),m=n.prevZ,x=n.nextZ;for(;m&&m.z>=f&&x&&x.z<=w;){if(m.x>=d&&m.x<=B&&m.y>=g&&m.y<=p&&m!==s&&m!==a&&vs(o,h,c,u,l,A,m.x,m.y)&&ut(m.prev,m,m.next)>=0||(m=m.prevZ,x.x>=d&&x.x<=B&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&vs(o,h,c,u,l,A,x.x,x.y)&&ut(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;m&&m.z>=f;){if(m.x>=d&&m.x<=B&&m.y>=g&&m.y<=p&&m!==s&&m!==a&&vs(o,h,c,u,l,A,m.x,m.y)&&ut(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;x&&x.z<=w;){if(x.x>=d&&x.x<=B&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&vs(o,h,c,u,l,A,x.x,x.y)&&ut(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function t0(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Qa(s,r)&&UA(s,i,i.next,r)&&Ir(s,r)&&Ir(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Dr(i),Dr(i.next),i=n=r),i=i.next}while(i!==n);return Fi(i)}function n0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let c=LA(a,o);a=Fi(a,a.next),c=Fi(c,c.next),Tr(a,e,t,i,s,r,0),Tr(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function i0(n,e,t,i){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=RA(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(h0(l));for(s.sort(s0),r=0;r<s.length;r++)t=r0(s[r],t);return t}function s0(n,e){return n.x-e.x}function r0(n,e){let t=o0(n,e);if(!t)return e;let i=LA(t,n);return Fi(i,i.next),Fi(t,t.next)}function o0(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let A=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(A<=r&&A>i&&(i=A,s=t.x<t.next.x?t:t.next,A===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&vs(a<l?r:i,a,c,l,a<l?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Ir(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&a0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function a0(n,e){return ut(n.prev,n,e.prev)<0&&ut(e.next,n,n.next)<0}function c0(n,e,t,i){let s=n;do s.z===0&&(s.z=gl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,l0(s)}function l0(n){let e,t,i,s,r,a,o,c,l=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<l&&(o++,i=i.nextZ,!!i);e++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(a>1);return n}function gl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function h0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function vs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function u0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!A0(n,e)&&(Ir(n,e)&&Ir(e,n)&&f0(n,e)&&(ut(n.prev,n,e.prev)||ut(n,e.prev,e))||Qa(n,e)&&ut(n.prev,n,n.next)>0&&ut(e.prev,e,e.next)>0)}function ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qa(n,e){return n.x===e.x&&n.y===e.y}function UA(n,e,t,i){let s=Lo(ut(n,e,t)),r=Lo(ut(n,e,i)),a=Lo(ut(t,i,n)),o=Lo(ut(t,i,e));return!!(s!==r&&a!==o||s===0&&Uo(n,t,e)||r===0&&Uo(n,i,e)||a===0&&Uo(t,n,i)||o===0&&Uo(t,e,i))}function Uo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Lo(n){return n>0?1:n<0?-1:0}function A0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&UA(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ir(n,e){return ut(n.prev,n,n.next)<0?ut(n,e,n.next)>=0&&ut(n,n.prev,e)>=0:ut(n,e,n.prev)<0||ut(n,n.next,e)<0}function f0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function LA(n,e){let t=new ml(n.i,n.x,n.y),i=new ml(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function sA(n,e,t,i){let s=new ml(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ml(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var mr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];rA(e),oA(i,e);let a=e.length;t.forEach(rA);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,oA(i,t[c]);let o=jE.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function rA(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function oA(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ga=class n extends bt{constructor(e=new br([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,A=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,B=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:p0,m,x=!1,_,S,Q,L;f&&(m=f.getSpacedPoints(h),x=!0,A=!1,_=f.computeFrenetFrames(h,!1),S=new I,Q=new I,L=new I),A||(p=0,d=0,g=0,B=0);let M=o.extractPoints(l),C=M.shape,F=M.holes;if(!mr.isClockWise(C)){C=C.reverse();for(let b=0,oe=F.length;b<oe;b++){let W=F[b];mr.isClockWise(W)&&(F[b]=W.reverse())}}let ne=mr.triangulateShape(C,F),D=C;for(let b=0,oe=F.length;b<oe;b++){let W=F[b];C=C.concat(W)}function O(b,oe,W){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),b.clone().addScaledVector(oe,W)}let H=C.length,J=ne.length;function K(b,oe,W){let se,V,Ce,pe=b.x-oe.x,y=b.y-oe.y,E=W.x-b.x,U=W.y-b.y,te=pe*pe+y*y,Z=pe*U-y*E;if(Math.abs(Z)>Number.EPSILON){let q=Math.sqrt(te),Me=Math.sqrt(E*E+U*U),he=oe.x-y/q,Ee=oe.y+pe/q,_e=W.x-U/Me,Oe=W.y+E/Me,j=((_e-he)*U-(Oe-Ee)*E)/(pe*U-y*E);se=he+pe*j-b.x,V=Ee+y*j-b.y;let qe=se*se+V*V;if(qe<=2)return new ie(se,V);Ce=Math.sqrt(qe/2)}else{let q=!1;pe>Number.EPSILON?E>Number.EPSILON&&(q=!0):pe<-Number.EPSILON?E<-Number.EPSILON&&(q=!0):Math.sign(y)===Math.sign(U)&&(q=!0),q?(se=-y,V=pe,Ce=Math.sqrt(te)):(se=pe,V=y,Ce=Math.sqrt(te/2))}return new ie(se/Ce,V/Ce)}let Y=[];for(let b=0,oe=D.length,W=oe-1,se=b+1;b<oe;b++,W++,se++)W===oe&&(W=0),se===oe&&(se=0),Y[b]=K(D[b],D[W],D[se]);let $=[],ee,fe=Y.concat();for(let b=0,oe=F.length;b<oe;b++){let W=F[b];ee=[];for(let se=0,V=W.length,Ce=V-1,pe=se+1;se<V;se++,Ce++,pe++)Ce===V&&(Ce=0),pe===V&&(pe=0),ee[se]=K(W[se],W[Ce],W[pe]);$.push(ee),fe=fe.concat(ee)}for(let b=0;b<p;b++){let oe=b/p,W=d*Math.cos(oe*Math.PI/2),se=g*Math.sin(oe*Math.PI/2)+B;for(let V=0,Ce=D.length;V<Ce;V++){let pe=O(D[V],Y[V],se);Be(pe.x,pe.y,-W)}for(let V=0,Ce=F.length;V<Ce;V++){let pe=F[V];ee=$[V];for(let y=0,E=pe.length;y<E;y++){let U=O(pe[y],ee[y],se);Be(U.x,U.y,-W)}}}let k=g+B;for(let b=0;b<H;b++){let oe=A?O(C[b],fe[b],k):C[b];x?(Q.copy(_.normals[0]).multiplyScalar(oe.x),S.copy(_.binormals[0]).multiplyScalar(oe.y),L.copy(m[0]).add(Q).add(S),Be(L.x,L.y,L.z)):Be(oe.x,oe.y,0)}for(let b=1;b<=h;b++)for(let oe=0;oe<H;oe++){let W=A?O(C[oe],fe[oe],k):C[oe];x?(Q.copy(_.normals[b]).multiplyScalar(W.x),S.copy(_.binormals[b]).multiplyScalar(W.y),L.copy(m[b]).add(Q).add(S),Be(L.x,L.y,L.z)):Be(W.x,W.y,u/h*b)}for(let b=p-1;b>=0;b--){let oe=b/p,W=d*Math.cos(oe*Math.PI/2),se=g*Math.sin(oe*Math.PI/2)+B;for(let V=0,Ce=D.length;V<Ce;V++){let pe=O(D[V],Y[V],se);Be(pe.x,pe.y,u+W)}for(let V=0,Ce=F.length;V<Ce;V++){let pe=F[V];ee=$[V];for(let y=0,E=pe.length;y<E;y++){let U=O(pe[y],ee[y],se);x?Be(U.x,U.y+m[h-1].y,m[h-1].x+W):Be(U.x,U.y,u+W)}}}X(),de();function X(){let b=s.length/3;if(A){let oe=0,W=H*oe;for(let se=0;se<J;se++){let V=ne[se];Te(V[2]+W,V[1]+W,V[0]+W)}oe=h+p*2,W=H*oe;for(let se=0;se<J;se++){let V=ne[se];Te(V[0]+W,V[1]+W,V[2]+W)}}else{for(let oe=0;oe<J;oe++){let W=ne[oe];Te(W[2],W[1],W[0])}for(let oe=0;oe<J;oe++){let W=ne[oe];Te(W[0]+H*h,W[1]+H*h,W[2]+H*h)}}i.addGroup(b,s.length/3-b,0)}function de(){let b=s.length/3,oe=0;xe(D,oe),oe+=D.length;for(let W=0,se=F.length;W<se;W++){let V=F[W];xe(V,oe),oe+=V.length}i.addGroup(b,s.length/3-b,1)}function xe(b,oe){let W=b.length;for(;--W>=0;){let se=W,V=W-1;V<0&&(V=b.length-1);for(let Ce=0,pe=h+p*2;Ce<pe;Ce++){let y=H*Ce,E=H*(Ce+1),U=oe+se+y,te=oe+V+y,Z=oe+V+E,q=oe+se+E;Le(U,te,Z,q)}}}function Be(b,oe,W){c.push(b),c.push(oe),c.push(W)}function Te(b,oe,W){ye(b),ye(oe),ye(W);let se=s.length/3,V=w.generateTopUV(i,s,se-3,se-2,se-1);Re(V[0]),Re(V[1]),Re(V[2])}function Le(b,oe,W,se){ye(b),ye(oe),ye(se),ye(oe),ye(W),ye(se);let V=s.length/3,Ce=w.generateSideWallUV(i,s,V-6,V-3,V-2,V-1);Re(Ce[0]),Re(Ce[1]),Re(Ce[3]),Re(Ce[1]),Re(Ce[2]),Re(Ce[3])}function ye(b){s.push(c[b*3+0]),s.push(c[b*3+1]),s.push(c[b*3+2])}function Re(b){r.push(b.x),r.push(b.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return g0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Aa[s.type]().fromJSON(s)),new n(i,e.options)}},p0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,c),new ie(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],A=e[s*3],d=e[s*3+1],g=e[s*3+2],B=e[r*3],p=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ie(a,1-c),new ie(l,1-u),new ie(A,1-g),new ie(B,1-f)]:[new ie(o,1-c),new ie(h,1-u),new ie(d,1-g),new ie(p,1-f)]}};function g0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ma=class n extends pa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Rr=class n extends pa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ur=class n extends bt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,A=(t-e)/s,d=new I,g=new ie;for(let B=0;B<=s;B++){for(let p=0;p<=i;p++){let f=r+p/i*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=A}for(let B=0;B<s;B++){let p=B*(i+1);for(let f=0;f<i;f++){let w=f+p,m=w,x=w+i+1,_=w+i+2,S=w+1;o.push(m,x,S),o.push(x,_,S)}}this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Oi=class n extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,A=new I,d=[],g=[],B=[],p=[];for(let f=0;f<=i;f++){let w=[],m=f/i,x=0;f===0&&a===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let S=_/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+m*o),u.y=e*Math.cos(a+m*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+m*o),g.push(u.x,u.y,u.z),A.copy(u).normalize(),B.push(A.x,A.y,A.z),p.push(S+x,1-m),w.push(l++)}h.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){let m=h[f][w+1],x=h[f][w],_=h[f+1][w],S=h[f+1][w+1];(f!==0||a>0)&&d.push(m,x,S),(f!==i-1||c<Math.PI)&&d.push(x,_,S)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(B,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ba=class n extends bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,u=new I,A=new I;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let B=g/s*r,p=d/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(B),u.y=(e+t*Math.cos(p))*Math.sin(B),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(B),h.y=e*Math.sin(B),A.subVectors(u,h).normalize(),c.push(A.x,A.y,A.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let B=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,w=(s+1)*d+g;a.push(B,p,w),a.push(p,f,w)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ea=class n extends bt{constructor(e=new ha(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new ie,h=new I,u=[],A=[],d=[],g=[];B(),this.setIndex(g),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(A,3)),this.setAttribute("uv",new Je(d,2));function B(){for(let m=0;m<t;m++)p(m);p(r===!1?t:0),w(),f()}function p(m){h=e.getPointAt(m/t,h);let x=a.normals[m],_=a.binormals[m];for(let S=0;S<=s;S++){let Q=S/s*Math.PI*2,L=Math.sin(Q),M=-Math.cos(Q);c.x=M*x.x+L*_.x,c.y=M*x.y+L*_.y,c.z=M*x.z+L*_.z,c.normalize(),A.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let m=1;m<=t;m++)for(let x=1;x<=s;x++){let _=(s+1)*(m-1)+(x-1),S=(s+1)*m+(x-1),Q=(s+1)*m+x,L=(s+1)*(m-1)+x;g.push(_,S,L),g.push(S,Q,L)}}function w(){for(let m=0;m<=t;m++)for(let x=0;x<=s;x++)l.x=m/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Dt=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lr=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Fo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function m0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uu:r=e,o=2*t-i;break;case Au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case uu:a=e,c=2*i-t;break;case Au:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,A=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),B=g*g,p=B*g,f=-A*p+2*A*B-A*g,w=(1+A)*p+(-1.5-2*A)*B+(-.5+A)*g+1,m=(-1-d)*p+(1.5+d)*B+.5*g,x=d*p-d*B;for(let _=0;_!==o;++_)r[_]=f*a[h+_]+w*a[l+_]+m*a[c+_]+x*a[u+_];return r}},El=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let A=0;A!==o;++A)r[A]=a[l+A]*u+a[c+A]*h;return r}},wl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&m0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,A=u-i,d=u+i;for(let g=0;g!==i;++g){let B=t[u+g];if(B!==t[A+g]||B!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,A=a*i;for(let d=0;d!==i;++d)t[A+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Go;var Pi=class extends Bn{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Po;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Bn{};Ml.prototype.ValueTypeName="color";var xl=class extends Bn{};xl.prototype.ValueTypeName="number";var yl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)li.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fr=class extends Bn{InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.DefaultInterpolation=Go;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Bn{};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Po;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Bn{};vl.prototype.ValueTypeName="vector";var aA={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Cl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,A=l.length;u<A;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},B0=new Cl,Or=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sl=class extends Or{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=aA.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=yr("img");function c(){h(),aA.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var wa=class extends Or{constructor(e){super(e)}load(e,t,i,s){let r=new en,a=new Sl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ma=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},xa=class extends Ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hc=new rt,cA=new I,lA=new I,_l=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;cA.setFromMatrixPosition(e.matrixWorld),t.position.copy(cA),lA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lA),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ql=class extends _l{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nl="\\[\\]\\.:\\/",E0=new RegExp("["+Nl+"]","g"),Hl="[^"+Nl+"]",w0="[^"+Nl.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",Hl),x0=/(WCOD+)?/.source.replace("WCOD",w0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),C0=new RegExp("^"+M0+x0+y0+v0+"$"),S0=["material","materials","bones","map"],bl=class{constructor(e,t,i){let s=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=bl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aw=new Float32Array(1);var va=class{constructor(e,t,i=0,s=1/0){this.ray=new Is(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Tl(e,this,i,t),i.sort(hA),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Tl(e[s],this,i,t);return i.sort(hA),i}};function hA(n,e){return n.distance-e.distance}function Tl(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Tl(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);var HA=function(e,t){let i=atob(e),s=0,r=[];function a(){let o=0,c=0,l;do l=i.charCodeAt(s++),o|=(l&127)<<c,c+=7;while(l&128);return o&1?-(o+1)/2:o/2}for(;s<i.length;){let o=t[a()],c=a(),l=a(),h=[],u=0,A=0;for(let d=0;d<l;d++)u+=a(),A+=a(),h.push([u/10,A/10]);r.push([o,c,h])}return r}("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",["\u6893\u5EB7\u6CB3","\u540C\u6C7E\u6CFE","","\u9648\u6751\u6E2F","\u9648\u6625\u6E2F","\u4E2D\u5FC3\u6CB3","\u5916\u73AF\u5357\u6CB3","\u5468\u6D66\u6E2F","\u7ACB\u6C11\u6CB3","\u82CF\u6C11\u6CB3","\u4E1C\u98CE\u6CB3","\u53CB\u8C0A\u6CB3","\u519C\u9769\u6CB3","\u8054\u661F\u6CB3","\u6C88\u5E84\u5858","\u4E09\u9C81\u6CB3","\u590D\u5174\u6E2F","\u8001\u59DA\u5BB6\u6D5C","\u7816\u6EE9\u6E2F","\u76D0\u8239\u6E2F","\u8425\u623F\u90E8\u961F\u6CB3","\u54B8\u5858\u6E2F","\u66F2\u9F99\u6E2F","\u5F90\u5BB6\u5B85\u6CB3","\u516B\u7076\u6E2F","\u516D\u7076\u6E2F","\u4E94\u7076\u6E2F","\u533B\u836F\u6E2F","\u5317\u6A2A\u6CB3","\u5F20\u5BB6\u6865\u6E2F","\u5448\u7965\u6E2F","\u5730\u529B\u6E2F","\u5468\u5BB6\u6D5C","\u897F\u6A2A\u6CA5\u6E2F","\u5468\u5317\u4E8C\u6CB3","\u5DDD\u8FEA\u5357\u6CB3","\u5DDD\u8FEA\u897F\u6CB3","\u96F7\u9E23\u5C71\u6F02\u6D41","\u674E\u6C9F","\u4FDD\u5357\u8857","\u5174\u897F\u8857","\u8D44\u8BAF\u8DEF","\u7EAF\u4F51\u8857","\u5174\u4E1C\u8857","\u540C\u798F\u6865","\u73AF\u6865\u8DEF","\u9690\u79D8\u6C34\u5E18\u6BBF\u6311\u6218\u9053","\u63A2\u7D22\u6B65\u884C\u9053","\u5DE1\u6E38\u8DEF\u7EBF","\u8FEA\u58EB\u5C3C\u5EA6\u5047\u533A\u7EFF\u9053","\u7C73\u5947\u5927\u9053","\u56DE\u58F0\u6D1E\u6311\u6218\u9053","\u53E4\u8FF9\u9057\u5740\u6311\u6218\u9053","\u7EF3\u7D22\u6311\u6218\u9053","\u79C0\u6CBF\u897F\u8DEF","\u5EB7\u6EAA\u8DEF","\u79C0\u9F99\u8DEF","\u5EB7\u610F\u8DEF","\u5EB7\u51CC\u8DEF","\u5EB7\u9882\u8DEF","\u6D66\u4E09\u8DEF","\u897F\u6CF0\u6797\u8DEF","\u6797\u9E23\u8DEF","\u6893\u5EB7\u8DEF","\u7ACB\u5EFA\u8DEF","\u4E0A\u5357\u8DEF","\u4E1C\u4F73\u8DEF","\u82CF\u53EC\u8DEF","\u52E4\u52B3\u8DEF","\u8054\u661F\u8DEF","\u8054\u6052\u8DEF","\u5929\u9065\u8DEF","\u79E6\u88D5\u4F2F\u8DEF","\u793C\u56ED\u8DEF","\u4F51\u897F\u8857","\u987E\u5BB6\u5830\u8DEF","\u9F50\u548C\u8DEF","\u79E6\u548C\u8DEF","1155\u5F04","\u5341\u4E5D\u5C0A","\u4E5D\u652F\u5F04","\u6E05\u548C\u8DEF","\u5143\u548C\u8DEF","\u660E\u548C\u8DEF","\u5341\u652F\u5F04","\u695A\u548C\u8DEF","\u6C49\u548C\u8DEF","\u519B\u6C11\u516C\u8DEF","\u534E\u548C\u5927\u8857","\u6052\u6CB3\u4E2D\u8DEF","\u79C0\u6C88\u8DEF","\u6587\u548C\u8857","\u5468\u5EB7\u8DEF","\u5173\u5CB3\u897F\u8DEF","\u5468\u5E02\u8DEF","\u6893\u8425\u8DEF","\u97F5\u6D66\u8DEF","\u79C0\u6D77\u8DEF","\u5FB7\u6D66\u8DEF","\u897F\u5927\u8857","\u5468\u6D66\u897F\u5927\u8857","\u5EFA\u97F5\u8DEF","\u7E41\u8363\u8DEF","\u6C88\u6A2A\u8DEF","\u6C88\u5E84\u8DEF","\u9646\u8C08\u8DEF","\u8C08\u9E64\u8DEF","\u6C88\u94B1\u8DEF","1168\u5F045\u652F\u5F04","1168\u5F047\u652F\u5F04","1168\u5F043\u652F\u5F04","1168\u5F046\u652F\u5F04","\u7FE0\u5EAD","1258\u5F04","\u4E00\u652F\u5F04","\u4E03\u652F\u5F04","\u4E8C\u652F\u5F04","\u56DB\u652F\u5F04","\u71D5\u548C\u8DEF","\u5B8B\u548C\u8DEF","\u5510\u548C\u8DEF","\u516B\u652F\u5F04","\u4E09\u652F\u5F04","\u4E94\u652F\u5F04","\u516D\u652F\u5F04","\u5EB7\u5F18\u8DEF","\u5EB7\u6CBF\u8DEF","\u7F57\u6865\u8DEF","\u5DDD\u5468\u516C\u8DEF","\u5173\u5CB3\u8DEF","\u6587\u5EB7\u8DEF","\u5468\u6CF0\u5317\u8DEF","\u7E41\u8363\u4E1C\u8DEF","\u5C0F\u6CA5\u6E2F\u8DEF","\u745E\u6D66\u8DEF","\u745E\u610F\u8DEF","\u745E\u548C\u8DEF","\u745E\u5EFA\u8DEF","\u745E\u5B89\u8DEF","\u745E\u9633\u8DEF","\u7ECF\u4E8C\u8DEF","\u5468\u8FBE\u8DEF","\u745E\u798F\u8DEF","\u97F5\u6D9B\u8DEF","\u9E64\u6C99\u8DEF","\u9E64\u9A70\u8DEF","\u9E64\u97F5\u8DEF","\u9E64\u4EAD\u8DEF","\u9E64\u6D01\u8DEF","\u9E64\u6CE2\u8DEF","\u9E64\u6C38\u8DEF","\u745E\u6D66\u8DEF\u4E94\u7076\u6E2F\u6865","\u53E0\u6865\u8DEF","\u7BAD\u6865\u8DEF","\u521B\u4E1A\u8DEF","\u671B\u6625\u82B1\u8DEF","\u5468\u79C0\u5317\u8DEF","\u5EB7\u5A01\u8DEF","\u5929\u96C4\u8DEF","\u8299\u84C9\u82B1\u8DEF","\u7425\u73C0\u8DEF","\u5468\u79C0\u8DEF","\u5468\u9633\u8DEF","\u534A\u590F\u8DEF","\u7D2B\u840D\u8DEF","\u84DD\u975B\u8DEF","\u5468\u6CF0\u8DEF","\u9752\u9EDB\u8DEF","\u7F57\u5C71\u5357\u8DEF","\u822A\u660C\u8DEF","\u822A\u6625\u8DEF","\u9E64\u6D9F\u8DEF","\u826F\u8679\u8DEF","\u50A8\u5899\u8DEF","\u79C0\u6CBF\u8DEF","\u82D7\u6865\u8DEF","\u6C94\u65B0\u8DEF","\u7A91\u58A9\u8DEF","\u9646\u74E6\u8DEF","\u9646\u5317\u8DEF","\u6C34\u95E8\u8DEF","\u826F\u8000\u8DEF","\u9E7F\u6D82\u8DEF","\u65D7\u6746\u8DEF","\u68CB\u74E6\u8DEF","\u74E6\u5C51\u652F\u8DEF","\u632F\u5174\u8DEF","\u5317\u5E84\u8DEF","\u4E2D\u5FC3\u6751\u5927\u9053","\u6C38\u6CF0\u8DEF","\u79C0\u5EB7\u8DEF","\u5EB7\u67F3\u8DEF","\u5EB7\u6865\u8DEF","\u4E1C\u6CF0\u6797\u8DEF","\u6E21\u6865\u8DEF","\u6A2A\u6865\u8DEF","\u7ACB\u8DC3\u8DEF","\u6C5F\u6708\u4E1C\u8DEF","\u6C5F\u6708\u8DEF","\u6C47\u9A70\u8DEF","\u8054\u822A\u8DEF","\u53EC\u697C\u8DEF","\u53F6\u5BB6\u6865\u8DEF","\u5EB7\u5B89\u8DEF","\u5EB7\u6C88\u516C\u8DEF","\u5468\u795D\u516C\u8DEF","\u6C88\u6885\u8DEF","\u5468\u4E1C\u8DEF","\u5468\u56ED\u8DEF","\u5EB7\u4EBA\u8DEF","\u5EB7\u8FBE\u8DEF","\u795D\u5BB6\u6E2F\u8DEF","\u6C88\u6885\u4E1C\u8DEF","\u5468\u4E1C\u5357\u8DEF","\u822A\u745E\u8DEF","\u9E64\u6D9B\u8DEF","\u9E64\u96F7\u8DEF","\u9E64\u6052\u8DEF","\u53E4\u535A\u8DEF","\u65B0\u6C83\u8DEF","\u53E4\u7FE0\u8DEF","\u5947\u5999\u8DEF","\u7533\u8FEA\u897F\u8DEF","\u751F\u6001\u56ED\u8DEF","\u661F\u6C99\u8DEF","\u5EFA\u8BBE\u8DEF","\u6768\u9AD8\u5357\u8DEF","\u6797\u6D77\u516C\u8DEF","\u5916\u73AF\u9AD8\u901F","\u7533\u5609\u6E56\u9AD8\u901F","\u6CAA\u5949\u9AD8\u901F","\u5EA6\u5047\u533A\u9AD8\u67B6\u8DEF","\u8FEA\u58EB\u5C3C\u5927\u9053","\u6CAA\u82A6\u9AD8\u901F","\u5EB7\u68A7\u8DEF","\u9526\u7EE3\u8DEF","\u79C0\u6D66\u8DEF","\u79C0\u6D66\u897F\u8DEF","\u5E74\u5BB6\u6D5C\u8DEF","\u4E1C\u660E\u8DEF","\u6C88\u675C\u516C\u8DEF","\u4E07\u82B3\u8DEF","\u5468\u9093\u516C\u8DEF","\u5E74\u5BB6\u6D5C\u4E1C\u8DEF","\u5EB7\u65B0\u516C\u8DEF","\u822A\u57CE\u8DEF","\u6CAA\u5357\u8DEF","\u6CAA\u5357\u516C\u8DEF","\u4E0B\u76D0\u516C\u8DEF","\u7533\u6C5F\u5357\u8DEF"]),ot=I,ae=n=>document.getElementById(n),gt=new ia,re=new Yt(70,1,.06,430),Jn=new Sr({antialias:!0}),Hr=Jn.domElement;document.body.prepend(Hr);gt.add(re);re.rotation.order="YXZ";function kA(){Jn.setPixelRatio(Math.min(devicePixelRatio,1.6)),Jn.setSize(innerWidth,innerHeight),re.aspect=innerWidth/innerHeight,re.fov=Math.max(70,Math.min(106,2*Math.atan(.61/re.aspect)*180/Math.PI)),re.updateProjectionMatrix()}kA();onresize=kA;gt.fog=new na(15647648,.0094);gt.add(new xa(12114687,12038058,1.31));var xn=new ya(16759673,3.25);xn.position.set(6,7,4);gt.add(xn);var zA=new st(new Oi(380,40,30),new an({side:Ot,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
`}));gt.add(zA);function Zn(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new oa(i);return s.colorSpace=Bt,s}var kr=842,ui=()=>(kr=kr*16807%2147483647)/2147483647,Da=n=>n[Math.floor(ui()*n.length)],ba=[-670,-740,2040,1060],Jr=2800,qr=1900,Ra=-700,Ua=-800,Va=[];HA.push(["\u5468\u5E02\u8DEF",9,[[284.9,-50.2],[294.8,-4.8],[300.3,16.3],[302.5,21.8],[323,108.7]]]);var ah=Zn(4096,2780,n=>{n.scale(4096/Jr,2780/qr),n.translate(-Ra,-Ua),n.fillStyle="#777985",n.fillRect(Ra,Ua,Jr,qr),n.lineJoin=n.lineCap="round";for(let[e,t,i]of HA){n.beginPath();let s;for(let[r,a]of i){if(n.lineTo(r,a),s&&t){let[o,c]=s,l=r-o,h=a-c,u=Math.hypot(l,h);u&&Va.push({a:o,b:c,dx:l,dz:h,l:u,n:e,w:t})}s=[r,a]}for(let[r,a]of t?[[t+3,"#b9acaa"],[t,"#414859"]]:[[6,"#488fa1"]])n.lineWidth=r,n.strokeStyle=a,n.stroke();t>=10&&(n.lineWidth=.25,n.strokeStyle="#ffd174",n.setLineDash([3,2]),n.stroke(),n.setLineDash([]))}for(let e=0;e<9;e++)n.fillStyle="#eee6dc",n.fillRect(10,-9+e*1.8,4,1)});ah.anisotropy=12;var Wa=new st(new Rs(Jr,qr),new Lr({map:ah}));Wa.rotation.x=-Math.PI/2;Wa.position.set(Ra+Jr/2,0,Ua+qr/2);gt.add(Wa);Jn.shadowMap.enabled=!0;Jn.shadowMap.type=Dl;Jn.shadowMap.autoUpdate=!1;xn.castShadow=!0;gt.add(xn.target);Wa.receiveShadow=!0;xn.shadow.mapSize.set(2048,2048);Object.assign(xn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:195});xn.shadow.camera.updateProjectionMatrix();xn.shadow.normalBias=.037;xn.shadow.bias=-13e-5;var Xr=new hi,Xe=new Qt,ki=new He;function Rn(n,e){let t=new Ls(Xr,new Lr({map:e}),n);return t.castShadow=t.receiveShadow=!0,t.count=0,t.frustumCulled=!1,gt.add(t),t}var zi=[[273.5,18.5],[274.8,38.5],[281.4,77],[286.4,99.4],[289.3,106],[297.4,119],[300.5,130.9],[302.5,152.9],[302.9,161.3],[303.4,173.8],[304.9,182.2],[307.8,188.1]],Ka=295.9,Ja=116.45,ch=Math.cos(.255),lh=Math.sin(.255);function js(n,e){return(n-Ka)*ch-(e-Ja)*lh}function $i(n,e){return(e-Ja)*ch+(n-Ka)*lh}function no(n,e){for(let t=1;t<zi.length;t++){let[i,s]=zi[t-1],[r,a]=zi[t];if(e>=s&&e<=a)return n-i-(r-i)*(e-s)/(a-s)}return 999}function Ks(n,e){let t=Math.abs(js(n,e));return Math.abs($i(n,e))<6.6&&t<21?.085+1.85*Math.min(1,(21-t)/11):.055}function Q0(n,e){let t=Math.abs(js(n,e)),i=Math.abs($i(n,e));return Math.abs(no(n,e))<6.1&&i>5.9||t<18&&i>=5.95&&i<6.7}function YA(n,e,t){return Math.abs(no(n,e))<7+t||Math.abs(js(n,e))<24+t&&Math.abs($i(n,e))<8+t||e>0&&e<112&&Math.abs(n-297-e*.236)<6+t}var es=new Kt;gt.add(es);function VA(n,e){let t=Zn(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let s=i.getImageData(0,0,512,512);for(let r=0;r<s.data.length;r+=4){let a=(Math.random()+Math.random()-1)*e;for(let o=0;o<3;o++)s.data[r+o]+=a}i.putImageData(s,0,0)});return t.wrapS=t.wrapT=Er,t.anisotropy=8,t}var Kl=new Dt({map:VA("#555b60",32),roughness:.92}),pi=new Dt({map:VA("#b8b5a9",24)}),yn=new Dt({color:3163990,metalness:.34,roughness:.4}),qn=new Dt({color:16051938}),b0=new Dt({color:16170053});function me(n,e,t,i,s,r,a,o,c=0,l=Xr){let h=new st(l,o);return h.position.set(e,t,i),h.scale.set(s,r,a),h.rotation.z=c,h.castShadow=h.receiveShadow=!0,n.add(h),h}function vn(n,e,t){let i=new Kt;return i.position.set(n,0,e),i.rotation.y=t,es.add(i),i}Kl.onBeforeCompile=WA;function WA(n){n.vertexShader=`varying vec3 pavement;
`+n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pavement=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=`varying vec3 pavement;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 e=normalize(pavement-cameraPosition);
 float wet=smoothstep(.04,.14,texture2D(map, vMapUv*.165).r);
 float ray=pow(max(0.,dot(e.xz,normalize(vec2(.29,1.)))),28.);
 float shine=pow(1.-abs(e.y),7.);
 outgoingLight=mix(outgoingLight,vec3(.085,.14,.18)+vec3(.94,.44,.18)*ray,shine*(.18+wet*.47));
 #include <opaque_fragment>`)}var En=vn(Ka,Ja,.255);function hh(n,e,t,i,s=0,r=!1){let a=Kl.clone();a.onBeforeCompile=WA,a.map=Kl.map.clone(),a.map.repeat.set(e/4,t/4),a.map.needsUpdate=!0,me(n,0,i-.26,0,e,.52,t,a,s);for(let o of[-1,1]){if(me(n,0,i+.019,o*.13,e,.024,.095,b0,s),me(n,0,i+.016,o*(t/2-1.72),e,.02,.12,qn,s),me(n,0,i+.061,o*(t/2-.77),e,.14,1.54,pi,s),!r)continue;let c=o*(t/2-.3);me(n,0,i+.24,c,e,.3,.42,pi,s);for(let l of[.48,1.17,1.36])me(n,0,i+l,c,e,.078,.09,l>1.3?qn:yn,s);for(let l=0;l<e;l+=.31){let h=l-e/2,u=l%2.48<.305;me(n,h,i+.81+h*Math.tan(s),c,u?.15:.034,u?1.19:.72,u?.17:.038,yn)}}}hh(En,20,13,1.935,0,!0);for(let n of[-1,1]){let e=vn(Ka+ch*n*15.5,Ja-lh*n*15.5,.255);hh(e,11.17,13,1.01,-n*Math.atan(1.85/11),!0),me(e,0,-.41,0,11.1,2.24,12.86,pi,-n*Math.atan(1.85/11)),me(En,n*8.25,.75,0,1.05,1.5,12.6,pi);for(let t of[-6.15,6.15])me(En,n*10,2.62,t,.62,1.63,.62,pi),me(En,n*10,3.47,t,.77,.12,.77,yn),me(En,n*10,3.61,t,.45,.23,.45,qn)}function uh(n,e,t,i,s){let r=t-n,a=i-e,o=vn((n+t)/2,(e+i)/2,-Math.atan2(a,r));hh(o,Math.hypot(r,a),s,.055)}uh(302.5,21.8,322,104,11);uh(316.2,111.1,355.1,98.8,13);uh(274.9,121.9,231,130,13);var T0=vn(323,108.7,.29);for(let n=-4;n<=4;n++)me(T0,n,.086,-6.9,.54,.022,2.8,qn);var KA={value:0},I0=new an({uniforms:{time:KA},side:Vt,vertexShader:"varying vec3 v;void main(){vec4 p=modelMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
}`});for(let n=1;n<zi.length;n++){let[e,t]=zi[n-1],[i,s]=zi[n],r=i-e,a=s-t,o=new bt;o.setAttribute("position",new Je([e-5.8,.045,t,e+5.8,.045,t,i-5.8,.045,s,i+5.8,.045,s],3)),o.setIndex([0,1,2,1,3,2]),es.add(new st(o,I0));let c=vn((i+e)/2,(s+t)/2,-Math.atan2(a,r)),l=Math.hypot(r,a);for(let h of[-1,1]){let u=vn((i+e)/2+h*5.8,(s+t)/2,-Math.atan2(a,r));if(me(u,0,.28,0,l+.15,.55,.48,pi),me(u,0,.61,0,l+.18,.14,.62,qn),Math.abs($i(u.position.x,u.position.z))>10){for(let A of[.91,1.19])me(u,0,A,0,l,.048,.066,yn);for(let A=-l/2;A<l/2;A+=1.7)me(u,A,.96,0,.092,.7,.092,yn)}}}var Ah=new mn(.053,.095,1,16);for(let[n,e]of[[311,32],[307,63],[323,83],[315,103],[333,112],[314,118],[274,129],[254,119]]){let t=vn(n,e,.25);me(t,0,3.1,0,1,6.2,1,yn,0,Ah),me(t,.71,6.24,0,1.56,.09,.1,yn,.18),me(t,1.5,6.35,0,1,.16,.48,qn)}function qa(n,e,t,i){let s=vn(n,e,i);me(s,0,1.8,0,1,3.6,1,yn,0,Ah);let r=Zn(768,192,a=>{a.fillStyle="#fafafa",a.fillRect(0,0,768,192),a.fillStyle="#126193",a.fillRect(6,6,756,180),a.fillStyle="white",a.textAlign="center",a.font="bold 106px sans-serif",a.fillText(t,384,133)});me(s,0,3.53,0,4,.99,.08,new Wt({map:r}))}qa(316,103,"\u795D \u5BB6 \u6E2F \u8DEF",Math.PI+.24);qa(329,101,"\u5468 \u5E02 \u8DEF",-1.34);qa(309,106.9,"\u54B8 \u5858 \u6E2F",Math.PI/2+.25);var Xa=new Wt({color:16765318}),JA=new Dt({color:8856857,roughness:.46}),qt=new Dt({color:1255731}),wi=new Dt({color:14261579,metalness:.33}),qA=new Dt({color:13946560}),Ni=new Dt({color:5388078}),D0=new Wt({color:16141088}),R0=new Oi(.5,18,14),XA=Zn(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#ffd495aa"),e.addColorStop(.22,"#ff742944"),e.addColorStop(1,"#ff6b1500"),n.fillStyle=e,n.fillRect(0,0,128,128)});function ZA(n,e,t,i,s){let r=new Us(new Li({map:XA,transparent:!0,blending:Br,depthWrite:!1}));r.position.set(e,t,i),r.scale.setScalar(s),n.add(r)}function fh(n,e,t,i){me(n,e,t,i,.62,.75,.62,D0,0,R0);for(let s of[-1,1])me(n,e,t+s*.36,i,.38,.087,.38,wi),me(n,e,t+s*.28,i,.472,.026,.472,Xa);for(let s=0;s<6;s++){let r=s*Math.PI/3;me(n,e+Math.cos(r)*.305,t,i+Math.sin(r)*.305,.012,.47,.012,wi)}me(n,e,t-.55,i,.081,.36,.081,JA),ZA(n,e,t,i,2.6)}var Tt=vn(312.25,62.9,.233);for(let n of[-1,1]){for(let e=-39;e<40;e+=1.25)me(Tt,n*4.04,.119,e,.21,.15,1.22,qA),me(Tt,n*5.1,.14,e,.34,.025,1.22,wi);for(let e=-37;e<=38;e+=15){let t=n*5.28;if(me(Tt,t,2.84,e,1,5.7,1,qt,0,Ah),me(Tt,t,.42,e,.25,.84,.25,qt),me(Tt,t,4.18,e,.22,.12,.22,wi),me(Tt,t-n*.65,5.69,e,1.5,.083,.11,qt),me(Tt,t-n*1.23,5.58,e,.64,.092,.36,Xa),me(Tt,t-n*.64,5.26,e,.032,.85,.032,qt),fh(Tt,t-n*.64,4.71,e),e<36)for(let i of[5.4,5.65])df(Tt,[[t,i,e],[t-.14,i-.53,e+7.5],[t,i,e+15]],[.019,.018,.019],qt)}}for(let n of[-1,1])for(let e of[-9,9])me(En,e,4.49,n*6.13,.083,2.3,.083,qt),me(En,e,5.53,n*5.77,.11,.085,1,qt),fh(En,e,5,n*5.5);var Za=[];for(let[n,e]of["\u5468\u6D66\u8336\u793E","\u9C9C\u82B1\u5C0F\u94FA","\u6C5F\u5357\u9762\u9986","\u65E7\u4E66\u793E","\u7CD5\u56E2\u5E97","\u5C0F\u4E0A\u6D77\u7167\u76F8\u9986"].entries()){let t=53+n*8.05,i=297.3+t*.236+10.7,s=vn(i,t,-1.339);Za.push(s),s.userData.shop=!0;let r=[qt,JA,Ni][n%3];me(s,0,2,0,8.01,4,5.5,qt),me(s,0,3.41,2.83,7.99,1.04,.28,r),me(s,0,4.03,0,8.06,.2,6.31,qt),me(s,0,2.81,3.36,7.98,.14,1.54,r);for(let o=0;o<17;o++)me(s,-3.76+o*.47,2.71,4.09,.45,.2,.1,o%2?r:qA);let a=Zn(1024,144,o=>{o.fillStyle=["#143f44","#9e3523","#503329"][n%3],o.fillRect(0,0,1024,144),o.strokeStyle="#ebbf78",o.lineWidth=3,o.strokeRect(7,7,1010,130),o.fillStyle="#ffe4a9",o.font='900 88px "Songti SC",serif',o.textAlign="center",o.fillText(e.split("").join("  "),512,104)});me(s,0,3.4,3,7.85,1,.04,new Wt({map:a}));for(let o=-3;o<=3;o++)me(s,o*1.08,1.4,2.81,1.02,2.67,.06,o===0?Ni:qt),me(s,o*1.08,2.42,2.87,.97,.21,.055,Xa),me(s,o*1.08,1.32,2.87,.92,1.87,.04,o%2?yn:Ni),me(s,o*1.08,1.72,2.91,.87,.07,.03,wi),me(s,o*1.08-.51,1.36,2.93,.067,2.72,.092,Ni);for(let o of[-1,1])me(s,o*3.88,1.3,3.89,.12,2.67,.12,qt),fh(s,o*3.27,2.18,3.68)}var U0=new Dt({color:7562068}),jA=new ma(.5,1),L0=[3826499,4680510,6713906,7439169,3167295].map(n=>new Dt({color:n,roughness:.88}));function $A(n,e,t,i,s){me(n,e,t+.18,i,1,.36,s,U0),me(n,e,t+.39,i,1.1,.09,s+.1,pi);for(let r=-s/2+.3;r<s/2;r+=.24){let a=Math.abs(Math.cos(42*r+i));me(n,e+Math.sin(r*18)*.18,t+.55,i+r,.86,.42+a*.57,.86,L0[Math.floor(a*4.99)],r,jA)}}for(let n of[-1,1]){for(let e of[-32,-12,7,25,33])$A(Tt,n*5.91,.09,e,3.8);for(let e of[-6,6])me(En,e,2.29,n*6,.39,.64,.49,pi),me(En,e,2.7,n*6,.42,.13,.52,wi);for(let e=0;e<5;e++){let t=e*4.4-8.8;me(En,t,2.15,n*4.96,.2,.12,.055,Xa)}}for(let n of[64,78,90,131,142,152]){let e=320-no(320,n);for(let t of[-1,1]){let i=vn(e+t*7.8,n,.16);$A(i,0,0,0,5.5)}}for(let n of[-12,13,32])for(let e of[-1,1]){me(Tt,e*3.54,.07,n,.45,.025,.9,qt);for(let t=0;t<8;t++)me(Tt,e*3.54,.09,n-.4+t*.11,.45,.012,.04,yn)}for(let n=-4;n<=4;n++)me(Tt,n*.85,.077,-14,.45,.018,2.98,qn);for(let n of[1,-1]){me(Tt,1.9*n,.073,-19,.12,.014,2.5,qn);for(let e of[1,-1])me(Tt,1.9*n+.17*e,.076,-19-n*1.13,.11,.016,.9,qn).rotation.y=-n*e*.45}for(let n of[-19,16,36]){for(let t of[0,.14,.28,.42])me(Tt,6.8,.66,n+t-.22,2.3,.075,.12,Ni);for(let t of[-1,1])me(Tt,6.8+t*.9,.35,n,.075,.64,.51,qt)}for(let n of Za){for(let e of[-1,1]){me(n,e*4.018,1.9,.4,.081,3.72,4.8,Ni);for(let t=-6;t<=6;t++)me(n,e*4.09,1.9,t*.354+.39,.081,3.74,.083,wi)}for(let e=-3;e<=3;e++){me(n,e*1.08,1.27,2.95,.84,1.7,.012,yn);for(let t=0;t<4;t++)me(n,e*1.08,1.97-t*.25,2.98,.82,.035,.022,wi),me(n,e*1.08-.32+t*.21,1.62,2.99,.03,.77,.03,Ni)}}for(let n of Za){let e=new Map;for(let t of n.children)t.geometry===Xr&&(e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t));for(let[t,i]of e)if(i.length>1){let s=new Ls(Xr,t,i.length);s.castShadow=s.receiveShadow=!0,i.forEach((r,a)=>{r.updateMatrix(),s.setMatrixAt(a,r.matrix),r.removeFromParent()}),n.add(s)}}es.updateMatrixWorld(!0);var Ta=new Map;es.traverse(n=>{n.geometry!==Xr&&n.geometry!==jA||n.parent.userData.shop||n.isInstancedMesh||(Ta.has(n.material)||Ta.set(n.material,[]),Ta.get(n.material).push(n))});for(let[n,e]of Ta){if(e.length<3)continue;let t=new Ls(e[0].geometry,n,e.length);t.castShadow=t.receiveShadow=!0,e.forEach((i,s)=>{t.setMatrixAt(s,i.matrixWorld),i.removeFromParent()}),es.add(t)}var Js=Rn(12e4,null),In=Rn(85e3,Zn(1024,256,n=>{n.scale(4,4),n.fillStyle="#fffaf2",n.fillRect(0,0,256,64);for(let e=0;e<64;e+=3)n.fillStyle="#ebe6e0",n.fillRect(0,e,256,.44);for(let e=0;e<4;e++){let t=e*64+12;n.fillStyle="#ae9f96",n.fillRect(t-2,9,44,38),n.fillStyle="#fefefe",n.fillRect(t,11,40,36);for(let i=0;i<3;i++)n.fillStyle=(e+i)%5?"#406084":"#ffcc88",n.fillRect(t+2+i*13,13,11,31),n.fillStyle="#243750",n.fillRect(t+2+i*13,13,11,6);n.fillStyle="#b7ada4",n.fillRect(t-3,47,46,3)}n.fillStyle="#e2dcd5",n.fillRect(0,61,256,3)})),ef=[];var F0=[];function $s(n,e,t,i){let s={x:n,z:e,r:t,type:i,parts:[],alive:!0};return ef.push(s),s}function Mt(n,e,t,i,s,r,a,o,c=Js,l=0){let h=c.count++;Xe.position.set(n.x+e,t,n.z+i),Xe.scale.set(s,r,a),Xe.rotation.set(0,l,0),Xe.updateMatrix(),c.setMatrixAt(h,Xe.matrix),c.setColorAt(h,ki.set(o));let u=new gn().setFromCenterAndSize(Xe.position,Xe.scale);n.parts.push({i:h,m:c,box:u,pos:Xe.position.clone(),col:o,alive:!0})}function La(n,e,t,i,s,r=!1,a=-1){let o=$s(n,e,Math.hypot(t,i)/2,"\u697C");o.spec={w:t,d:i,num:s,style:a,mall:r};let c=Da([12306638,15191746,12765645,16774628,14011844]);a>=0&&(c=[14995125,14862763,15848104,14469042,14071705,14991016,15719616,15125945][a]);for(let l=0;l<s;l++)Mt(o,0,1.8+l*3.6,0,t,3.6,i,r?16767939:c,In);return Mt(o,0,s*3.6+.32,0,t+.6,.65,i+.6,4278882),(s>7||r)&&Mt(o,0,s*3.6+1.45,0,t*.36,2,i*.42,7438487),Mt(o,0,3,0,t+.4,.68,i+.4,Da([7885124,4806506,9663064])),o}function Fa(n,e,t,i,s,r,a,o=-Math.PI/2){let c=new st(new Rs(r,r*.24),new Wt({map:Zn(768,184,l=>{l.fillStyle=a,l.fillRect(0,0,768,184);let h=l.createLinearGradient(0,0,0,184);h.addColorStop(0,"#0a131977"),h.addColorStop(1,"#0006"),l.fillStyle=h,l.fillRect(0,0,768,184),l.strokeStyle="#f1c387",l.lineWidth=3,l.strokeRect(8,8,752,168),l.fillStyle="#ffdfad",l.textAlign="center",l.font='900 94px "Songti SC",serif',l.fillText(e,384,123,728)}),side:Vt}));c.position.set(t,i,s),c.rotation.y=o,c.material.polygonOffset=!0,c.material.polygonOffsetFactor=-2,gt.add(c),n.sign=c,F0.push(c),c.userData.owner=n}var O0=La(38,-28,39,24,4,!0);Fa(O0,"\u4E07 \u8FBE \u5E7F \u573A",18.25,11,-28,22,"#c63234");var dh=$s(12,-14,4,"\u7AD9");Mt(dh,0,1.7,0,5,3.4,7,2573411);Mt(dh,0,3.6,0,5.5,.4,7.6,16758568);Fa(dh,"18  \u5468\u6D66\u7AD9",9.43,3,-14,7,"#b77919");function Ia(n,e,t){let i=Math.max(0,Math.min(1,((e-n.a)*n.dx+(t-n.b)*n.dz)/n.l**2));return Math.hypot(n.a+i*n.dx-e,n.b+i*n.dz-t)}var Xn=[["\u7EFF\u5730\u666F\u6C47\u4F73\u82D1","\u6A2A\u6865\u8DEF",1590,2085,0,1,"#217061",10],["\u660E\u5929\u534E\u57CE","\u7E41\u8363\u8DEF",1990,2360,0,1,"#9e5234",13],["\u7F8E\u6797\u5C0F\u57CE","\u6CAA\u5357\u516C\u8DEF",1010,1210,-1,0,"#375786",7],["\u8363\u6D66\u5370\u52A1","\u5EB7\u6C88\u516C\u8DEF",1880,1080,1,0,"#c43324",2],["\u4E1C\u5357\u4E8C\u6751","\u5468\u5E02\u8DEF",2420,1590,-1,0,"#925236",5],["\u91D1\u7530\u82B1\u56ED","\u5468\u4E1C\u8DEF",2940,1480,1,0,"#a07924",6],["\u6587\u99A8\u56ED","\u5DDD\u5468\u516C\u8DEF",2380,545,0,1,"#426e76",6],["\u4E3D\u90FD\u82D1","\u5468\u5E02\u8DEF",2240,1050,1,0,"#764777",8]].map(([n,e,t,i,s,r,a,o],c)=>{t=(t-1030)*.22,i=(i-1400)*.22;let l=Va.filter(h=>h.n===e).sort((h,u)=>Ia(h,t,i)-Ia(u,t,i))[0];if(l&&Ia(l,t,i)<28){let h=Math.max(0,Math.min(1,((t-l.a)*l.dx+(i-l.b)*l.dz)/l.l**2));t=l.a+h*l.dx,i=l.b+h*l.dz}return{name:n,road:e,x:t,z:i,u:s,v:r,bg:a,h:o,i:c}});function tf(n,e,t=0){return Xn.some(i=>{let s=n-i.x,r=e-i.z,a=s*i.u+r*i.v;return a>-5-t&&a<(i.i===3?30:55)+t&&Math.abs(s*i.v-r*i.u)<(i.i===3?14:26)+t})}var FA=new Set;function ja(n,e,t){let i=$s(n,e,2.8,"\u8F66"),s=Da([16732195,16758045,1623771,15526890]);function r(a,o,c,l,h,u,A){Mt(i,a*Math.cos(t)+c*Math.sin(t),o,c*Math.cos(t)-a*Math.sin(t),l,h,u,A,Js,t)}r(0,.76,0,4.6,1,2,s),r(0,1.49,0,2.65,.72,1.88,2110545),r(.22,1.85,0,2.35,.095,1.65,s);for(let a of[-1.5,1.5])for(let o of[-1,1])r(a,.46,o,.85,.87,.32,1514281);for(let a of[-.98,.98])r(0,1.49,a,.13,.72,.06,s),r(1.27,1.49,a,.11,.72,.06,s),r(-1.12,1.3,a*1.16,.34,.15,.28,s);r(-2.32,.63,0,.07,.24,1.1,1779251),r(2.32,.7,0,.055,.22,.62,3499183);for(let a of[-.68,.68])r(2.32,.98,a,.08,.22,.51,13375780);for(let a of[-.67,.67])r(-2.31,.94,a,.09,.3,.47,16775611)}function Oa(n,e){let t=$s(n,e,1.3,"\u6811");Mt(t,0,2,0,.5,4,.5,5324341),Mt(t,0,4.65,0,3,2.8,3,Da([7833921,4814168,10723150])),Mt(t,0,6,0,2,1.3,2,9544785)}ja(14,4,-.02);ja(29,-9,.15);var zr=new Map;function Jl(n,e,t,...i){let s=Math.floor(n/96)+","+Math.floor(e/96);zr.has(s)||zr.set(s,[]),zr.get(s).push([n,e,ui(),t,i])}function P0(n){let e=kr;for(let t=Math.floor((n.x-280)/96);t<=Math.floor((n.x+280)/96);t++)for(let i=Math.floor((n.z-280)/96);i<=Math.floor((n.z+280)/96);i++){let s=t+","+i,r=zr.get(s);if(r){for(let[a,o,c,l,h]of r)kr=Math.round(c*2147483647),l(a,o,...h);zr.delete(s)}}kr=e}for(let n of Va)if(!(n.n||n.w<7))for(let e=0;e<n.l;e+=16){let t=n.dx/n.l,i=n.dz/n.l,s=n.a+e*t,r=n.b+e*i,a=Math.round(s/13)+","+Math.round(r/13);YA(s,r,3)||tf(s,r,5)||FA.has(a)||Math.hypot(s,r)<34||(FA.add(a),ui()<.28&&Jl(s-i*2,r+t*2,ja,-Math.atan2(i,t)),ui()<.65&&Jl(s+i*(n.w/2+1),r-t*(n.w/2+1),Oa))}var nf=ah.image.getContext("2d").getImageData(0,0,4096,2780).data;for(let n=-660;n<2040;n+=23)for(let e=-730;e<1060;e+=23){if(YA(n,e,11)||Math.hypot(n,e)<24||tf(n,e,11)||n>6&&n<71&&e<0&&e>-51||ui()<.24)continue;let t=!0,i=!1;for(let s of[-8,0,8])for(let r of[-8,0,8]){let a=4*(Math.floor((e+r-Ua)*2780/qr)*4096+Math.floor((n+s-Ra)*4096/Jr));nf[a]!=119&&(t=!1)}t&&Jl(n,e,La,11+ui()*6,10+ui()*7,2+Math.floor(ui()**2*9))}for(let{x:n,z:e,u:t,v:i,name:s,bg:r,h:a,i:o}of Xn){let c=o===3,l=Math.atan2(-t,-i),h=(u,A)=>[n+u*t+A*i,e+u*i-A*t];if(!c){let[u,A]=h(o===4?8:12,0),d=$s(u,A,23,"\u95E8");for(let B of[-1,1])if(Mt(d,B*7*i,2.6,-B*7*t,1.4,5.2,1.4,16767917),Mt(d,B*7*i,5.4,-B*7*t,1.75,.4,1.75,r),!c){let p=function(f,w,m,x,_,S){Mt(d,B*f*i,w,-B*f*t,t?_:m,x,t?m:_,S)};o!==4&&Oa(...h(16,B*10)),o!==4&&Oa(...h(23,B*10)),p(7,.52,1.87,1.04,1.85,4802643),p(7,3.1,1.63,.19,1.66,14332789),p(7,5.77,.96,.47,.96,16771755);for(let f=0;f<26;f++)p(8+f*.55,1.2,.083,2.36,.11,2439495);for(let f of[.38,2.16])p(15,f,14.6,.11,.14,3160384);p(15,.22,14.6,.44,.56,9603459)}Mt(d,0,5,0,t?1.4:15,2.9,t?15:1.4,r),Fa(d,s,u-t*.79,5,A-i*.79,12,r,l);let g=new st(d.sign.geometry,d.sign.material);g.position.set(u+t*.79,5,A+i*.79),g.rotation.y=l+Math.PI,gt.add(g),d.sign.material.side=bn}if(c){let u=La(...h(22,0),13,21,a,!1,3);qa(n+9,e+6,"\u8363\u6D66\u5370\u52A1",-Math.PI/2);for(let A=-4;A<=4;A++)Mt(u,-6.56,1.42,A*2.22,.12,2.8,2.14,2638945),Mt(u,-6.7,1.42,A*2.22+1.07,.19,2.8,.1,13419965);Mt(u,-7.25,3.19,0,1.6,.22,20.5,9910306),Fa(u,"\u8363 \u6D66 \u5370 \u52A1",u.x-6.65,4.7,u.z,12,"#ab3926");for(let A=-2;A<=2;A++)Mt(u,-6.7,2.85,A*3,.5,.22,3,["#099bd7","#e01983","#ffdc22","#202433","#fff"][A+2])}else{let u=[[[23,-16,18],[25,16,21],[46,-16,21],[46,16,18]],[[23,-16,6],[23,16,6],[45,-15,16],[43,16,18]],[[24,-16,6],[25,16,6],[45,-15,11],[44,15,6]],[],[[15,-15,5],[12,19,5],[8,36,5]],[[23,-17,6],[25,16,6],[45,-17,6],[45,16,6]],[[23,-16,6],[27,16,6],[45,-16,6]],[[25,-16,6],[22,16,6],[45,16,6],[45,-16,6]]];for(let[A,d,g]of u[o]){let B=o===4?11:g>7?14:18;La(...h(A,d),B,11,g,!1,o)}ja(...h(o===4?17:31,o===4?6:4),t?0:Math.PI/2)}}for(let[n,e]of[[313,36],[315,49],[320,68],[324,87],[309,82],[311,93],[302,89],[299,79],[285,96],[281,83],[286,127],[289,142],[315,138],[315,149],[317,162],[280,137],[280,108],[342,110],[341,92]])Oa(n,e);for(let n of Za){let e=$s(n.position.x,n.position.z,5.5,"\u5E97");e.shop=n,Mt(e,0,1.95,0,5.72,3.9,7.95,4664869,Js,-1.339)}nf=null;function ph(n){let e=new hi(1,1,1,5,5,5),t=e.attributes.position,i=e.attributes.normal;for(let s=0;s<t.count;s++){let r=new ot().fromBufferAttribute(t,s);for(let c of["x","y","z"]){let l=Math.abs(r[c]);r[c]=Math.sign(r[c])*(l>.4?.5:l>.2?.5-n*.45:.5-n)}let a=r.clone().clampScalar(n-.5,.5-n),o=r.sub(a).normalize();a.addScaledVector(o,n),t.setXYZ(s,a.x,a.y,a.z),i.setXYZ(s,o.x,o.y,o.z)}return e}var sf=ph(.18),gh=9909280,Ki=1124147,Yr=13804376,tn=6876383;function Ke(n,e,t,i,s,r,a,o,c=sf){let l=new st(c,o===tn||o===16724497?new Wt({color:o}):new Dt({color:o,roughness:.55,metalness:.22}));return n.add(l),l.position.set(e,t,i),l.scale.set(s,r,a),l}var Xt=[];function G0(){let n=new Kt;gt.add(n),Xt.push(n)}var At=new Kt;re.add(At);At.position.set(.32,-.32,-.59);At.rotation.y=.13;At.scale.setScalar(.46);Ke(At,0,0,0,.29,.27,.64,Ki);Ke(At,0,.02,-.36,.24,.2,.55,Yr);for(let n=0;n<5;n++)Ke(At,0,.02,-.23-.08*n,.265,.23,.044,n%2?tn:Ki);Ke(At,0,.12,.07,.275,.092,.39,gh);Ke(At,0,.174,.08,.15,.025,.24,Ki);for(let n=0;n<4;n++)Ke(At,0,.19,.02+n*.045,.1,.009,.02,tn);for(let n of[-1,1])Ke(At,n*.15,0,0,.05,.21,.53,gh);for(let n of[-1,1]){for(let e=0;e<8;e++)Ke(At,n*.18,.015,.16-e*.046,.027,.12,.019,e===0?Yr:Ki);Ke(At,n*.137,.066,-.034,.034,.16,.042,Yr),Ke(At,n*.116,.125,-.078,.018,.023,.41,Yr)}Ke(At,0,.012,.328,.25,.19,.03,Yr);Ke(At,0,.012,.35,.226,.16,.025,Ki);for(let n=0;n<3;n++)Ke(At,0,n*.035-.022,.367,.135-n*.024,.009,.011,tn);var N0=Ke(At,0,0,-.72,.25,.25,.32,tn,new Rr),kl=[],ql=Array.from({length:220},()=>{let n=Ke(gt,0,0,0,1,1,1,gh);return n.visible=!1,n}),H0=0;function zs(n,e,t=12){for(let i=0;i<t;i++){let s=ql[H0++%ql.length];s.visible=!0,s.position.copy(n),s.material.color.set(i%3?e:16760600),s.scale.setScalar(.07+Math.random()*.42),s.v=new ot(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(16),s.life=.36+Math.random()*.56}}var xt=!1,Yi=!1,mh=0,Bh=0,hn={},Pt=-1.4,Mi=.04,Gr=0,Ai=0,Ji=!1,wn=!0,Rt,fi=[],gi=[0,0],Hi=0;re.position.set(-4,2.5,1);for(let n=0;n<4;n++)G0();typeof Image<"u"&&new wa().load("tiles.webp",n=>{n.anisotropy=8,n.colorSpace=Bt,n.needsUpdate=!0,In.material.map=n,In.localBatch&&(In.localBatch.material.map=n),Jn.shadowMap.needsUpdate=!0},void 0,()=>{});var Xl=Rn(42e3,null),Pa=Rn(1800,null),io=new br;io.moveTo(-.5,0);io.lineTo(0,1);io.lineTo(.5,0);io.closePath();Pa.geometry=new ga(io,{depth:1,bevelEnabled:!1}).translate(0,0,-.5).rotateY(Math.PI/2);function k0(n){let{w:e,d:t,num:i,style:s,mall:r}=n.spec,a=Math.hypot(n.x-re.position.x,n.z-re.position.z);if(a>145)return;let o=a<55,c=a<90,l=i<=7&&!r&&s!==3,h=15063236,u=3819862,A=2310739,d=s===4?6896691:5133143;function g(f,w,m,x,_,S,Q,L=Xl){L.count>=L.instanceMatrix.count||(Xe.position.set(n.x+f,w,n.z+m),Xe.rotation.set(0,0,0),Xe.scale.set(x,_,S),Xe.updateMatrix(),L.setMatrixAt(L.count,Xe.matrix),L.setColorAt(L.count++,ki.set(Q)))}let B=n.parts.filter(f=>f.alive&&f.m===In),p=3.6*B.length;if(n.parts[i].alive)if(l){if(g(0,p+.62,0,e+.95,2.35,t+1,[9653312,6121329,8735544][Math.abs(s)%3],Pa),g(0,p+2.95,0,e+1,.2,.24,d),o)for(let f of[-1,1])for(let w=1;w<10;w++)g(0,p+.72+w*.233,f*(t+1)*.5*(1-w/10),e+.96,.1,.17,7355956)}else{for(let f of[-1,1])g(0,p+.83,f*t/2,e+.4,.82,.22,h),g(f*e/2,p+.83,0,.24,.82,t,h);g(-e*.22,p+1.55,0,.12,3,.12,u)}if(c){for(let f of B){let w=f.pos.y-1.8;for(let m of[-1,1]){let x=m*e*.25;g(x,w+1.6,t/2+.45,e*.26,3.2,.94,A),g(x,w+.35,t/2+.76,e*.29,.35,1.62,h),g(x,w+1,t/2+1.48,e*.28,1,.13,l?d:A),g(x,w+1.55,t/2+1.48,e*.29,.11,.16,u);for(let _ of[-1,1])g(m*(e/2-.2),w+1.8,_*t*.49,.54,3.6,.58,l?h:d);for(let _ of[-1,1])g(m*(e/2+.12),w+1.43,_*t*.25,.33,.18,t*.21,h),g(m*(e/2+.05),w+2.87,_*t*.25,.19,.1,t*.2,h);if(o){for(let _=-5;_<=5;_++)g(x+_*e*.024,w+1.06,t/2+1.58,.04,1.03,.035,u);for(let _=-2;_<=2;_++)g(x+_*e*.06,w+2,t/2+.95,.07,2.48,.1,h);for(let _ of[-1,1])g(x+_*e*.137,w+1.8,t/2+.8,.15,3.6,1.5,h),g(x,w+.83,_*(t/2+.12),e*.18,.14,.33,h);g(m*(e/2+.29),w+1.15,0,.62,.7,1.15,12762288),g(m*(e/2+.62),w+1.15,0,.04,.49,.75,u),g(m*(e/2+.11),w+1.8,-t*.41,.13,3.62,.13,12235434)}}g(0,w+1.8,-t/2-.65,e*.19,3.61,1.35,d),g(0,w+1.82,-t/2-1.35,e*.12,1.7,.08,A)}for(let f of[-1,1]){g(0,1.33,f*(t/2+1.41),2.3,2.7,.15,u),g(0,2.88,f*(t/2+1.42),3.5,.26,2.7,h);for(let w of[-1,1])g(w*.53,1.5,f*(t/2+1.52),.91,1.9,.1,A);for(let w=0;w<3;w++)g(0,.08+w*.15,f*(t/2+1.96-w*.23),3.1,.16,1.3-w*.25,d)}}}var Dn=Rn(12e3,null),rf=[],of=[],af=[],cf=[];for(let n=0;n<64;n++){let e=1-2*(n+.5)/64,t=Math.sqrt(1-e*e),i=n*2.399,s=new ot(Math.sin(i)*t,e,Math.cos(i)*t),r=s.clone().multiplyScalar(.39+.255*Math.sin(i*4)),a=new ot(Math.cos(i),.21*Math.sin(n),-Math.sin(i)).normalize().multiplyScalar(.26+.058*Math.sin(n)),o=new ot().crossVectors(a,s).normalize().multiplyScalar(.26);for(let[l,h]of[[0,0],[1,0],[1,1],[0,1]]){let u=r.clone().addScaledVector(a,l*2-1).addScaledVector(o,h*2-1);rf.push(u.x,u.y,u.z),of.push(s.x,s.y,s.z),af.push(l,h)}let c=n*4;cf.push(c,c+2,c+1,c,c+3,c+2)}Dn.geometry=new bt;for(let[n,e,t]of[["position",rf,3],["normal",of,3],["uv",af,2]])Dn.geometry.setAttribute(n,new Je(e,t));Dn.geometry.setIndex(cf);var z0=Zn(512,512,n=>{for(let e=0;e<355;e++){let t=Math.random()*6.28,i=226*Math.pow(Math.random(),.74),s=256+i*Math.cos(t),r=256+i*Math.sin(t);n.fillStyle="hsl(79,18%,"+(45+Math.random()*54)+"%)",n.beginPath(),n.ellipse(s,r,12+Math.random()*18,6+Math.random()*8,Math.random()*Math.PI,0,7),n.fill()}});Dn.material.map=z0;Dn.material.alphaTest=.29;Dn.material.side=Vt;var Zr=Rn(4e3,null);Zr.geometry=new mn(.22,.44,1,10);var Ga=Rn(2e3,null),qs=Rn(2e3,null);Ga.geometry=ph(.22);qs.geometry=ph(.17);var Ps=qs.geometry.attributes.position;for(let n=0;n<Ps.count;n++){let e=Ps.getY(n)+.5;Ps.setX(n,Ps.getX(n)*(1.27-e*.4)+.09*e),Ps.setZ(n,Ps.getZ(n)*(1-.12*e))}qs.geometry.computeVertexNormals();var jr=Rn(8e3,null);jr.geometry=new mn(.5,.5,1,12).rotateX(Math.PI/2);function Y0(n){for(let e of n.parts){let t=e.box.getSize(new ot),i=n.type==="\u6811"?t.x>1?Dn:Zr:n.type==="\u8F66"&&t.z===.32?jr:null;if(n.type==="\u8F66"&&Math.abs(t.z-.32)<.001&&(i=jr),n.type==="\u8F66"&&Math.hypot(n.x-re.position.x,n.z-re.position.z)<95&&(t.x>4?i=Ga:t.x>2.5&&t.y>.5&&(i=qs)),!i){e.alt=!1;continue}e.alt=!0;let s=i.count++;if(e.m.getMatrixAt(e.i,Xe.matrix),i.setMatrixAt(s,Xe.matrix),i.setColorAt(s,ki.set(e.col)),i===Zr&&Math.hypot(n.x-re.position.x,n.z-re.position.z)<72)for(let r=0;r<6;r++){let a=r*2.4+e.i;Xe.position.set(e.pos.x+.61*Math.cos(a),3.34+.18*r,e.pos.z+.61*Math.sin(a)),Xe.quaternion.setFromUnitVectors(new ot(0,1,0),new ot(Math.cos(a),1.6,Math.sin(a)).normalize()),Xe.scale.set(.23,2.6,.23),Xe.updateMatrix(),i.setMatrixAt(i.count,Xe.matrix),i.setColorAt(i.count++,ki.set(e.col))}if(i===Dn&&Math.hypot(n.x-re.position.x,n.z-re.position.z)<75)for(let r=0;r<7;r++){let a=r*2.4+e.i;Xe.position.copy(e.pos).add(new ot(Math.cos(a)*t.x*.59,Math.sin(a*3)*1.13,Math.sin(a)*t.x*.59)),Xe.scale.setScalar(t.x*(.37+r*.05)),Xe.rotation.set(a,r,a*.4),Xe.updateMatrix(),i.setMatrixAt(i.count,Xe.matrix),i.setColorAt(i.count++,ki.set(e.col).multiplyScalar(.86+.08*r))}}}var OA=new ot(9999,0,0);for(let n of[Js,In])gt.remove(n),n.localBatch=Rn(16e3,n.material.map);function Na(n=!1){if(!(!n&&OA.distanceTo(re.position)<10)){OA.copy(re.position),xn.position.copy(re.position).add(new ot(39,44,69)),xn.target.position.copy(re.position),Jn.shadowMap.needsUpdate=!0,P0(re.position),fi=ef.filter(e=>e.alive&&(e.x-re.position.x)**2+(e.z-re.position.z)**2<270**2),Xl.count=Pa.count=Dn.count=Zr.count=qs.count=Ga.count=jr.count=0,fi.sort((e,t)=>(e.x-re.position.x)**2+(e.z-re.position.z)**2-(t.x-re.position.x)**2-(t.z-re.position.z)**2);for(let e of fi)e.spec?k0(e):(e.type==="\u6811"||e.type==="\u8F66")&&Y0(e);for(let e of[Xl,Pa,Dn,Zr,qs,Ga,jr])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);for(let e of[Js,In])e.localBatch.count=0;for(let e of fi)for(let t of e.parts)if(t.alive&&!t.alt&&!e.shop){let i=t.m,s=i.localBatch,r=s.count++;i.getMatrixAt(t.i,Xe.matrix),s.setMatrixAt(r,Xe.matrix),i.getColorAt(t.i,ki),s.setColorAt(r,ki)}for(let e of[Js,In]){let t=e.localBatch;t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}}var Gs=new va,V0=new ie,zl=new ot,W0=new rt().makeScale(0,0,0);function Yl(n){n.alive&&(n.alive=!1,n.m.setMatrixAt(n.i,W0),n.m.instanceMatrix.needsUpdate=!0,zs(n.pos,n.col,8))}var mi,Vl=0,Wl=0,K0=0,Hs,Zl=new Map;function Eh(n=!0){if(wn)try{if(!Rt||Rt.state==="closed"){Rt=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Zl.clear(),mi=Rt.createGain(),Hs=Rt.createAnalyser(),Hs.fftSize=16384;let e=Rt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=8,e.attack.value=.001,mi.connect(e);let t=Rt.createWaveShaper();t.curve=Float32Array.from({length:4097},(i,s)=>Math.tanh((s/2048-1)*1.16)),e.connect(t),t.connect(Hs),Hs.connect(Rt.destination)}mi.gain.value=.78,Rt.resume().then(()=>{wn&&n&&(lt(510,740,.24,.27),lt(960,1050,.29,.22,"sine",.13))}).catch(jl)}catch{jl()}}function jl(){ae("audio").textContent="\u97F3\u9891\u672A\u542F\u7528 \xB7 \u91CD\u8BD5",wn=!1}function lt(n,e,t,i,s="sine",r=0){if(!wn||!mi)return;Rt.state!=="running"&&Rt.resume().catch(jl);let a=[n,e,t,i,s].join("/"),o=Zl.get(a);if(!o){let l=Rt.sampleRate,h=Math.ceil(t*l);o=Rt.createBuffer(1,h,l);let u=o.getChannelData(0),A=0,d=0;for(let g=0;g<h;g++){let B=g/h,p=n*Math.pow(e/n,B);A=(A+p/l)%1;let f=Math.sin(A*Math.PI*2);s==="noise"&&(d+=(Math.random()*2-1-d)*(1-Math.exp(-6.28*p/l)),f=d*1.9),s==="triangle"&&(f=1-4*Math.abs(A-.5)),s==="sawtooth"&&(f=A*2-1),u[g]=i*f*Math.min(1,g/(l*.003))*Math.pow(1-B,2.4)}Zl.set(a,o)}let c=Rt.createBufferSource();c.buffer=o,c.connect(mi),c.onended=()=>c.disconnect(),c.start(r?Rt.currentTime+r:0)}function lf(){lt(215,43,.19,.49),lt(4700,160,.17,.47,"noise"),lt(1150,150,.145,.17,"triangle")}function hf(){lt(1450,610,.19,.28,"triangle"),lt(3700,320,.21,.38,"noise"),lt(245,70,.23,.34)}function uf(){if(wn=!0,ae("audio").textContent="\u58F0\u97F3\u3000\u5F00",Eh(!1),!mi)return;lf(),setTimeout(hf,330),setTimeout(()=>$a(.65),720);let n=new Float32Array(Hs.fftSize),e=0;ae("listen").textContent="\u8BD5\u542C\u4E2D\u2026";let t=setInterval(()=>{Hs.getFloatTimeDomainData(n);for(let i of n)e=Math.max(e,Math.abs(i))},22);setTimeout(()=>{clearInterval(t),ae("listen").textContent=e>.001?"\u5DF2\u6D4B\u5230\u97F3\u9891 \xB7 \u91CD\u542C":"\u672A\u6D4B\u5230\u58F0\u97F3 \xB7 \u91CD\u8BD5"},1500)}ae("listen").onclick=uf;function $a(n=1){lt(152,26,.42,.65*n),lt(2900,80,.57,.63*n,"noise")}function J0(n){if(Vl-=n,Wl-=n,Vl<=0){let e=K0++%16;Vl=at?.39:.275;let t=[110,130.81,98,146.83][e>>2];e%4||lt(t,t,.88,.09,"triangle"),e%2===0&&lt(115,38,.14,at?.04:.16),e%4===2&&lt(3500,750,.12,.065,"noise"),[0,3,6,9,10,14].includes(e)&&lt(t*4,t*4,.33,.06)}Wl<0&&(hn.KeyW||hn.KeyS||hn.KeyA||hn.KeyD||gi[0]||gi[1])&&re.position.y<Ks(re.position.x,re.position.z)+2.26&&(Wl=.265,lt(670,130,.14,.22,"noise"),lt(130,70,.1,.12))}var at=!1,yt=0,Mn=100,Xs=100,wh=0,Pr=0,Ha=0,Tn=0,Zs=0,ec=0,ks=!1,Ys=!1,Af=1,ka=.15,Bi=0,Ns=0,$l=0,Kn=0,eh=0,Vr=0,Nr=0,ff=["\u5C0F\u4E0A\u6D77\u706F\u7B3C\u602A","\u54B8\u5858\u6E2F\u98DE\u9C7C","\u56DB\u8272\u58A8\u56E2","\u54B8\u5858\u9F99\u821F"],Mh=[16733486,2289134,16602818,16760355],Wr=new Oi(.5,20,12),$r=new Ba(.5,.036,8,40);function df(n,e,t,i,s=9){let r=new Qr(e.map(h=>new ot(...h))),a=(e.length-1)*5,o=new Ea(r,a,1,s,!1),c=o.attributes.position;for(let h=0;h<=a;h++){let u=r.getPointAt(h/a),A=h/a*(t.length-1),d=Math.min(t.length-2,Math.floor(A)),g=xA.lerp(t[d],t[d+1],A-d);for(let B=0;B<=s;B++){let p=h*(s+1)+B,f=new ot().fromBufferAttribute(c,p).sub(u).multiplyScalar(g).add(u);c.setXYZ(p,f.x,f.y,f.z)}}o.computeVertexNormals();let l=new st(o,i);return n.add(l),l}function q0(n){let e=(A,d=.32,g=.32)=>new Dt({color:A,metalness:d,roughness:g}),t=e(16758603,.6,.24),i=e(934992,.58),s=e(12789787,.41),r=e(1447459),a=e(16770986,.18),o=new Wt({color:8323064}),c=e(7345430),l=new Oi(1,24,18);function h(A,d,g,B,p,f,w,m=0,x=0){let _=new st(l,A);return _.position.set(d,g,B),_.scale.set(p,f,w),_.rotation.set(x,0,m),n.add(_),_}function u(A,d,g){return df(n,d,g,A)}for(let A=0;A<11;A++){let d=A/10,g=Math.sin(d*5)*1.95,B=Math.sin(d*6)*.8-.18,p=-A*.52-.4,f=1-d*.65;h(i,g,B,p,f,f*.92,f*.85),h(t,g,B,p+.14,f*1.016,f*.937,.13),u(s,[[g,B+f*.8,p],[g,B+f*1.35,p-.18],[g,B+f*1.6,p-.7]],[.21*f,.12*f,.004])}h(s,0,.15,0,1.02,.85,1.16),h(r,0,-.35,1.07,.79,.46,.77),h(s,0,-.71,1.06,.79,.24,.92,0,-.07),h(t,0,-.59,1.11,.8,.106,.91),h(c,0,-.47,1.25,.66,.11,.7),h(s,0,.06,1.26,.79,.33,.76),h(t,0,-.08,1.28,.81,.15,.77),h(s,0,.13,1.52,.76,.27,.57);for(let A of[-1,1]){let d=(B,p,f)=>u(B,p.map(([w,m,x])=>[w*A,m,x]),f);d(t,[[.48,.65,-.24],[.65,1.16,-.62],[1.25,1.55,-1],[1.45,1.99,-1.44],[1.41,2.23,-1.72]],[.21,.18,.105,.072,.002]),d(t,[[.79,1.29,-.76],[.87,1.69,-.87],[.79,1.99,-.97]],[.13,.07,.002]),d(a,[[1.16,1.53,-1],[1.58,1.62,-1.19],[1.82,1.86,-1.3]],[.095,.066,.003]);for(let B=0;B<6;B++){let p=.84-B*.236;d(t,[[.74,p*.6+.13,.58],[1.11,p+.15,.22],[1.45,p*1.48+.11,-.42],[1.69-B*.04,p*1.71,-1.05]],[.02,.042,.03,.001]),d(B%2?t:s,[[.64,p*.6,.54],[1.08,p,.12],[1.45,p*1.48,-.54],[1.7-B*.04,p*1.71,-1.05]],[.16,.234,.13,.004])}h(i,A*.89,-.02,.28,.27,.54,.55,A*.24),h(t,A*.87,-.04,.49,.25,.33,.39),h(r,A*.49,.39,.89,.402,.26,.29,A*.34),h(o,A*.5,.38,1.104,.234,.136,.138,A*.35),h(i,A*.49,.38,1.238,.024,.107,.018,A*.12);let g=new Us(new Li({map:XA,color:4845055,transparent:!0,blending:Br,depthWrite:!1}));g.position.set(A*.49,.38,1.33),g.scale.setScalar(1.4),n.add(g);for(let B=0;B<7;B++){let p=.22-B*.082;d(t,[[.77,p,.76],[.94,p+.08,.66],[1.12,p+.18,.47]],[.014,.026,.003])}d(t,[[.11,.45,1.26],[.45,.58,1.22],[.83,.76,.9],[1.27,1.12,.3]],[.104,.123,.097,.01]),d(s,[[.12,.59,1.19],[.52,.74,1.03],[.97,.96,.58],[1.13,1.34,.18]],[.134,.17,.13,.003]),h(t,A*.32,.235,1.99,.206,.137,.106,A*.45),h(r,A*.32,.235,2.054,.145,.086,.073,A*.45);for(let B=0;B<4;B++){let p=.19+B*.137,f=1.99-B*.085;d(a,[[p,-.09,f],[p+.012,-.21,f+.017],[p+.04,B===3?-.55:-.31,f-.06]],[B===3?.1:.06,.05,.002])}d(a,[[.64,-.53,1.69],[.68,-.33,1.76],[.67,-.24,1.82]],[.08,.047,.001]),d(t,[[.55,.1,1.83],[1.02,.01,1.65],[1.69,.42,1.11],[2.29,.4,.63],[2.64,.02,.24],[3.1,.21,-.5]],[.045,.033,.029,.018,.011,.001]),d(s,[[.42,-.74,1.11],[.55,-1.13,.93],[.83,-1.39,.23]],[.17,.128,.001])}for(let A=0;A<4;A++)h(t,0,.64+A*.115,1.12-A*.27,.23,.13,.26,0,-.4);h(o,0,.91,.74,.104,.19,.12),u(t,[[0,-.74,1.59],[0,-1.1,1.53],[0,-1.48,1.04]],[.19,.11,.001])}function X0(n,e){let t=new Kt;n.add(t);function i(o,c,l,h,u,A,d,g=sf){return Ke(t,o,c,l,h,u,A,d,g)}function s(o,c,l,h,u,A,d){return i(o,c,l,h,u,A,d,Wr)}let r=Mh[e],a=16760368;if(e===0){s(0,0,0,2.25,2,2,r);for(let o of[-.72,-.51,0,.51,.72]){let c=Math.sqrt(1-o*o);i(0,o,0,2.25*c,.01,2*c,a,new mn(.51,.51,2.6,36))}for(let o of[-1,1])i(0,o*1.12,0,1.04,.095,1.04,Ki,new mn(.43,.55,1,32));ZA(t,0,0,0,4.2);for(let o=0;o<8;o++){let c=o*Math.PI/4;i(0,0,0,2.28,2.05,1,a,$r).rotation.y=c}for(let o of[-1,1])i(0,o*.96,0,.9,.22,.9,a);for(let o=-1;o<=1;o++)i(o*.18,-1.37,0,.09,.7,.09,r)}else if(e===1){s(0,0,0,1.7,1.58,3,1216442);for(let o=0;o<5;o++){let c=1.66*Math.sqrt(1-Math.pow(o*.17,2));i(0,0,-o*.255,c,c*.94,.8,o%2?a:tn,$r)}for(let o of[-1,1])i(o*1.13,0,-.17,1.6,.21,1.1,r,new Rr(.65)).rotation.z=o*.3,i(0,o*.47,-1.58,.35,1,.62,r).rotation.x=-o*.56;i(0,.8,-.23,.16,.76,.77,r).rotation.x=-.42}else if(e===2){s(0,0,0,2,1.87,2,3611988);for(let o=0;o<4;o++){let c=o*1.57;s(Math.cos(c)*1.1,Math.sin(c)*1.1,0,.85,.85,.96,[1895679,r,a,3156026][o])}for(let o=-2;o<3;o++)s(o*.32,-.84,0,.3,.6+.58*Math.abs(Math.sin(o+1)),.4,r)}else return q0(t),t;for(let o of[-1,1]){let c=e===1?1.37:1;s(o*.36,.17,c,.56,.52,.43,Ki),s(o*.36,.18,c+.2,.24,.23,.14,tn)}return t}var er=[],Ei=Ke(gt,0,0,0,1,1,1,tn,$r);Ei.visible=!1;function Z0(n){n.clear();let e=n.userData={models:ff.map((t,i)=>X0(n,i)),base:new ot,active:!1};e.hpLine=Ke(n,0,1.96,0,2,.1,.12,tn),e.warn=Ke(n,0,0,1.52,2,2,2,16724497,$r),n.visible=!1}for(let n of Xt)Z0(n);for(let n=0;n<42;n++){let e=Ke(gt,0,0,0,.66,.66,.66,16724497,Wr);e.visible=!1,e.v=new ot,er.push(e);let t=Ke(e,0,0,0,1.65,1.65,1.65,tn,$r)}var PA=new Is,j0=new ot;function za(n,e){let t=n.distanceTo(e);PA.set(n,j0.subVectors(e,n).normalize());for(let i of fi)if(!(!i.alive||Math.abs(i.x-n.x)>t+i.r||Math.abs(i.z-n.z)>t+i.r)){for(let s of i.parts)if(s.alive&&PA.intersectBox(s.box,Ya)&&Ya.distanceTo(n)<t-.05)return!0}return!1}var Ya=new ot,xh=[{name:"\u4E1C\u5357\u4E8C\u6751",x:Xn[4].x,z:Xn[4].z,r:9,yaw:-2.91},{name:"\u5468\u5E02\u8DEF",x:315,z:75,r:7,yaw:-2.91},{name:"\u795D\u5BB6\u6E2F\u8DEF\u53E3",x:323,z:108.7,r:7,yaw:1.83},{name:"\u54B8\u5858\u6E2F\u6865\u9762",x:303,z:114.6,r:4.6,yaw:1.83}],Kr=!1,qi=new Kt;gt.add(qi);qi.visible=!1;var pf=new st(new Ur(2.6,2.85,64),new Wt({color:1441755,side:Vt}));pf.rotation.x=-Math.PI/2;qi.add(pf);var yh=new st(new da(.7,1.1,6),new Wt({color:1376204}));yh.rotation.z=Math.PI;qi.add(yh);function di(){return xh[Math.max(0,yt-1)]}function gf(){let n=di();return Math.hypot(re.position.x-n.x,re.position.z-n.z)}function tc(){return at?!0:Kr?!1:yt===4?Math.abs(js(re.position.x,re.position.z))<=10&&Math.abs($i(re.position.x,re.position.z))<6:gf()<17}function $0(){let n=di();Kr=!0,Ch(),Vr=1/0,Zs=0,Kn=0,Ei.visible=!1,qi.position.set(n.x,Ks(n.x,n.z)+.12,n.z),qi.visible=!0,Pt=Math.atan2(re.position.x-n.x,re.position.z-n.z),Mi=.02,Xi("\u8FDB\u5165\u9752\u8272\u5149\u5708\uFF0C\u524D\u5F80"+n.name,1.7),ji=0}function ew(){let n=di(),e=n.x-re.position.x,t=n.z-re.position.z,i=gf(),s=Pt-Math.atan2(-e,-t);ae("stat").innerHTML='<span style="display:inline-block;transform:rotate('+s+'rad)">\u2B06</span>\u3000'+(Kr?"\u524D\u5F80":"\u8FD4\u56DE")+n.name+"\u3000<b>"+Math.ceil(i)+" m</b>",yh.position.y=2.5+Math.sin(Hi*3)*.3,Kr&&i<=n.r&&(yt!==4||Math.abs(js(re.position.x,re.position.z))<10)&&(Kr=!1,qi.visible=!1,Pt=n.yaw,Mi=.14,Bf(),ji=0)}function vh(n,e=!1){let t=n.userData,i=re.position;if(!at&&yt===4){t.base.set(290,6.45,118),n.position.copy(t.base),t.timer=2.2,t.phase=0,t.hidden=0;return}for(let s=0;s<28;s++){let r=at?Pt+(Math.random()-.5)*(e?1.28:5.9):di().yaw+(Math.random()-.5)*(s<20?.95:3),a=at?10+Math.random()*15:8+Math.random()*10;if(t.base.set(i.x-a*Math.sin(r),i.y+1.8+Math.random()*4,i.z-a*Math.cos(r)),!za(i,t.base)&&!Xt.some(o=>o!==n&&o.visible&&o.position.distanceTo(t.base)<4))break;s===27&&t.base.copy(i).add(new ot(0,6,-2))}n.position.copy(t.base),t.timer=2+Math.random()*2.4,t.phase=Math.random()*6,t.hidden=0}function mf(n,e=!1){let t=n.userData,i=yt===4&&!at?3:Math.random()<.42?Math.abs(no(re.position.x,re.position.z))<32?1:re.position.distanceTo(new ot(Xn[3].x,2,Xn[3].z))<45?2:0:Math.floor(Math.random()*3);t.kind=i,t.hp=t.max=[2,2,3,32][i],t.radius=i===3?2.8:1.26,t.flash=0,t.models.forEach((s,r)=>s.visible=r===i),n.scale.setScalar(i===3?1.95:1),n.visible=!0,t.warn.visible=!1,t.hpLine.visible=!at&&i!==3,t.hpLine.scale.x=2,vh(n,e)}function Xi(n,e=2){ae("msg").textContent=n,Nr=e}function Ch(){for(let n of Xt)n.visible=!1;for(let n of er)n.visible=!1}function Bf(){Ch(),Zs=0,ec=at?1/0:[5,8,11,1][yt-1],Vr=.95;let n=at?3:yt===4?1:yt+1;for(let e=0;e<n;e++)mf(Xt[e],e===0);Xi(at?"\u81EA\u7531\u63A2\u7D22 \xB7 \u654C\u4EBA\u4E0D\u4F1A\u53CD\u51FB":yt===4?"\u9996\u9886\u51FA\u73B0 \xB7 \u54B8\u5858\u9F99\u821F":"\u7B2C "+yt+" \u6CE2 \xB7 \u8EB2\u5F00\u7EA2\u8272\u5149\u7403",2.7)}function Ef(n){hf(),$l=n?.23:.12,Bi=n?.046:.018,eh=n?.052:.018,ae("cross").textContent="\xD7",ae("cross").style.color=n?"#ffcf30":"#fff",lt(n?880:530,n?1470:720,.12,.25,"triangle")}function wf(n,e){if(!tc())return;let t=n.userData;t.hp-=e*(eo?3:1),t.flash=.1,Ef(t.hp<=0),zs(n.position,Mh[t.kind],t.hp<=0?32:7),t.hpLine.visible=t.kind!==3,t.hpLine.scale.x=Math.max(.01,2*t.hp/t.max),!(t.hp>0)&&(n.visible=!1,$a(.76),mh++,Zs++,Pr=Ha>0?Math.min(8,Pr+1):1,Ha=3.6,wh+=100*Pr,Tn=Math.min(100,Tn+20),Mn=Math.min(Xs,Mn+3),Xi(ff[t.kind]+"  +"+100*Pr+"\u3000\u8FDE\u51FB \xD7"+Pr,1.25),!at&&Zs===ec&&(Ch(),yt===4?(ks=!0,Zi(!0)):(Ys=!0,Zi(),ae("desc").textContent="\u7B2C "+yt+" \u6CE2\u5B8C\u6210 \xB7 \u9009\u4E00\u9879\u5F3A\u5316\uFF0C\u6062\u590D 25 \u70B9\u751F\u547D")))}function Mf(){if(!(!xt||!tc())){if(Tn<100){Xi("\u518D\u51FB\u8D25 "+Math.ceil((100-Tn)/20)+" \u4E2A\u654C\u4EBA\u5145\u80FD",1);return}Tn=0,Kn=3,$a(),Ei.position.copy(re.position),Ei.position.y-=1.4,Ei.rotation.x=-Math.PI/2;for(let n of er)n.visible=!1;for(let n of Xt)n.visible&&wf(n,2);xt&&Xi("\u6F6E\u6C50\u8109\u51B2 \xB7 \u5168\u573A\u51BB\u7ED3 3 \u79D2")}}function tw(n){let e=n.userData;for(let t of e.kind===3?[-.21,0,.21]:e.kind===2?[-.1,.1]:[0]){let i=er.find(s=>!s.visible);if(!i)return;i.visible=!0,i.position.copy(n.position),i.v.subVectors(re.position,n.position).normalize().applyAxisAngle(new ot(0,1,0),t).multiplyScalar(e.kind===1?10:8),i.life=5}lt(640,105,.27,.2,"triangle")}var eo=!1,Vs=0,ln=null;function nw(){let n=new Kt,e=2103607,t=14461270;gt.add(n);let i=(o,c,l,h,u)=>Ke(n,0,o,0,1,1,1,u,new mn(c,l,h,32));i(1.04,.28,.47,1.48,e),i(.32,.47,.47,.045,t),i(1.26,.36,.365,.09,t),Ke(n,0,1.95,0,.49,.55,.46,1183778,Wr),i(2.13,.12,.63,.22,e),i(2.02,.63,.63,.033,t),i(2.24,.04,.13,.06,t);for(let o of[-1,1])Ke(n,o*.19,.2,0,.22,.38,.32,e),Ke(n,o*.37,1.41,0,.26,.78,.35,e).rotation.z=o*.29,Ke(n,o*.47,1.08,0,.27,.08,.36,t).rotation.z=o*.29,Ke(n,o*.1,1.93,.22,.105,.034,.03,tn,Wr),Ke(n,o*.1,1.58,.28,.04,.46,.04,t).rotation.z=-o*.47;Ke(n,0,1.36,.36,.12,.12,.04,tn).rotation.z=.785,Ke(n,.57,.98,.15,.04,.3,.04,t),Ke(n,.57,.79,.15,.28,.38,.28,tn,Wr);for(let o of[.62,.96])Ke(n,.57,o,.15,.21,.045,.21,t);Ke(n,.57,.51,.15,.04,.22,.04,t);let s=new st(new Ur(1.25,1.31,64),new Wt({color:12818943,side:Vt}));s.rotation.x=-Math.PI/2,s.position.y=.08,n.add(s);let r=Zn(512,156,o=>{o.fillStyle="#201334ed",o.fillRect(6,6,500,144),o.strokeStyle="#e4b973",o.lineWidth=4,o.strokeRect(9,9,494,138),o.textAlign="center",o.fillStyle="#ffdf98",o.font="bold 68px sans-serif",o.fillText("\u7406\u4E8B\u957F",256,77),o.fillStyle="#eee1ff",o.font="38px sans-serif",o.fillText("\u9760\u8FD1\u83B7\u5F97\u8D50\u798F",256,129)}),a=new Us(new Li({map:r}));return a.scale.set(3.5,1.07,1),n.add(a),n.userData.label=a,n}function xf(){if(eo)return;ln||(ln=nw());let n=55+Math.random()*40,e=297.36+.236*n+(Math.random()<.5?-3.5:3.5);if(at){for(let t of[.32,-.32,0,1,-1,2,-2,Math.PI])if(e=re.position.x-9*Math.sin(Pt+t),n=re.position.z-9*Math.cos(Pt+t),rh(e,n))break}ln.position.set(e,Ks(e,n)+.06,n),ji=0}function yf(){ae("chairGift").hidden=!1,ae("chairGift").textContent="\u2726 \u7406\u4E8B\u957F\u8D50\u798F\u3000\u4F24\u5BB3 \xD73"+(Vs?"\u3000\u62A4\u76FE \xD7"+Vs:"")}function iw(){if(!ln||eo)return;let n=re.position.x-ln.position.x,e=re.position.z-ln.position.z;ln.rotation.y=Math.atan2(n,e),ln.userData.label.position.y=3.05+.08*Math.sin(Hi*3),!(Math.hypot(n,e)>3.6)&&(eo=!0,Vs=5,Mn=Xs,Tn=100,ln.visible=!1,ji=0,yf(),vf(),Xi("\u7406\u4E8B\u957F\uFF1A\u300C\u53BB\u5427\uFF0C\u54B8\u5858\u7684\u98CE\u4F1A\u62A4\u7740\u4F60\u3002\u300D",3),zs(ln.position.clone().add(new ot(0,1.6,0)),16767105,28),[440,554,659,880].forEach((t,i)=>lt(t,t,.52,.26,"sine",i*.105)))}function vf(){ae("life").innerHTML="<span><strong>+ "+Mn+"</strong> / "+Xs+"</span><span>"+wh+" \u5206</span>",ae("hpFill").style.width=100*Mn/Xs+"%",ae("pulse").style.setProperty("--charge",Tn+"%"),ae("power").textContent="\u6F6E\u6C50 "+(Tn===100?"\u5C31\u7EEA":Tn+"%")+(matchMedia("(pointer:coarse)").matches?"":" [E]"),ae("pulse").classList.toggle("ready",Tn===100)}function sw(n){if(J0(n),Kn-=n,Ha-=n,Vr-=n,Ns=Math.max(0,Ns-n*1.9),!at&&!tc()){ew(),Nr-=n,ae("msg").style.opacity=Nr>0?1:0,ae("danger").style.opacity=Ns;return}if(Vr<=0&&Zs+Xt.filter(e=>e.visible).length<ec){let e=Xt.find(t=>!t.visible);e&&mf(e),Vr=1.05}Ei.visible=Kn>2.4,Ei.visible&&Ei.scale.setScalar((3-Kn)*95);for(let e of Xt)if(e.visible){let t=e.userData,i=t.kind,s=re.position;t.flash=Math.max(0,t.flash-n),t.models[i].scale.setScalar(1+t.flash*1.25),t.hpLine.material.color.set(Kn>0?5631743:Mh[i]);let r=Hi*(i===1?2.4:1.3)+t.phase;Kn<=0&&(e.position.copy(t.base),e.position.x+=Math.sin(r)*(i===1?3:1.2),e.position.y+=Math.cos(r)*.77,e.position.z+=Math.sin(r*.7),e.lookAt(s),i===3&&e.rotateY(.36*Math.sin(r*.82)+.14),e.rotateZ(.14*Math.sin(r)),t.timer-=n);let a=za(e.position,s);t.hidden=a?t.hidden+n:0,(at||yt!==4)&&(e.position.distanceTo(s)>40||t.hidden>2.1)&&vh(e,!0),t.warn.visible=!at&&t.timer<.65&&Kn<=0,t.warn.visible&&!t.warned&&(lt(420,780,.19,.09),t.warned=!0),t.warn.visible||(t.warned=!1),t.warn.visible&&t.warn.scale.setScalar(2.2+t.timer*2),!at&&t.timer<=0&&!a&&Kn<=0&&(tw(e),t.timer=(i===3?1.45:4.3-yt*.34)+Math.random()*.72)}for(let e of er)if(e.visible){let t=e.position.clone();if(e.position.addScaledVector(e.v,n),e.life-=n,e.lookAt(re.position),e.life<0||za(t,e.position)){e.visible=!1;continue}if(e.position.distanceTo(re.position)<1){if(e.visible=!1,Ns>.3)continue;if(Vs>0){Vs--,yf(),lt(820,480,.24,.32),Xi(Vs?"\u62A4\u76FE\u62B5\u6321\u4E86\u4E00\u6B21\u653B\u51FB":"\u62A4\u76FE\u5DF2\u8017\u5C3D",.85);continue}if(Mn=Math.max(0,Mn-12),Ha=0,Bi=.054,Ns=1,lt(240,46,.35,.47,"sawtooth"),Mn<=0){ks=!0,Zi();break}}}ae("danger").style.opacity=Ns,vf(),Nr-=n,ae("msg").style.opacity=Nr>0?1:0}function nc(n=null){Ai=ka,Bi=Math.max(.008,Bi),lf(),re.updateMatrixWorld(),Gs.setFromCamera(V0,re),n&&Gs.ray.direction.subVectors(n.position,re.position).normalize();let e=Gs.ray.direction,t=e.y<0?Math.min(190,-re.position.y/e.y):190,i,s;if(e.y<0)for(let a=.15;a<t;a+=.18){let o=re.position.x+a*e.x,c=re.position.z+a*e.z;if(re.position.y+a*e.y<=Ks(o,c)){t=a;break}}for(let a of fi){if(!a.alive)continue;let o=a.x-re.position.x,c=a.z-re.position.z;if(!(Math.abs(o*e.z-c*e.x)>a.r+1)){for(let l of a.parts)if(l.alive&&Gs.ray.intersectBox(l.box,zl)){let h=zl.distanceTo(re.position);h<t&&(t=h,i=a,s=l)}}}for(let a of Xt)if(a.visible){let o=Gs.ray.intersectSphere(new Vn(a.position,a.userData.radius),zl);o&&o.distanceTo(re.position)<t&&(t=o.distanceTo(re.position),i=a)}let r=Gs.ray.at(t,new ot);if(i)if(i.isGroup)wf(i,Af);else{Ef(!1),lt(i.type==="\u8F66"?1750:380,80,.195,.33,"noise");let a=i;if(zs(r,s.col,18),a.type==="\u95E8"&&a.sign){s.box.getSize(Ya).y<2.5&&s.box.getSize(Ya).x<16&&s.pos.y<2.45&&(Yl(s),Na(!0));return}if(Yl(s),a.sign&&a.type!=="\u95E8"&&(a.sign.visible=!1),a.type!=="\u697C"||!a.parts[0].alive||!a.parts.some(o=>o.alive&&o.m===In))a.shop&&(a.shop.visible=!1),$a(),Bi=.04,a.parts.forEach(Yl),Bh++,a.alive=!1;else if(s.m===In)for(let o of a.parts)o.alive&&o.pos.y>s.pos.y&&(o.pos.y-=3.6,o.box.translate(new ot(0,-3.6,0)),o.m.getMatrixAt(o.i,Xe.matrix),Xe.matrix.elements[13]-=3.6,o.m.setMatrixAt(o.i,Xe.matrix));Na(!0)}else if(t<190){if(r.y=Ks(r.x,r.z),Math.abs(no(r.x,r.z))<5.8&&Math.abs($i(r.x,r.z))>6.5){zs(r,8900331);return}zs(r,4539475);let a=Ke(gt,r.x,r.y+.025,r.z,2.5,.04,2.5,2368562,new mn(.5,.5,1,9));if(kl.push(a),kl.length>120){let o=kl.shift();gt.remove(o),o.geometry.dispose(),o.material.dispose()}}}function Zi(n=!1){ae("menu").classList.add("paused"),ae("town").setAttribute("data-wave",String(yt)),xt=!1,Ji=!1,hn={},Vi=Wi=null,If(),ae("focusRing").hidden=!0,document.pointerLockElement&&document.exitPointerLock(),ae("menu").style.display="flex",ae("hud").style.display="none",ae("reset").hidden=!1,ae("tabs").hidden=!0,ae("mode").hidden=!0,ae("place").hidden=!at||Ys||ks,ae("perks").hidden=!Ys,ae("start").hidden=Ys||ks,ae("start").textContent="\u7EE7\u7EED\u6E38\u620F",ae("desc").textContent=(n?"\u5DE1\u9632\u6210\u529F\uFF01":ks?"\u5DE1\u9632\u5931\u8D25":"\u5DF2\u6682\u505C")+"\u3000\u51FB\u8D25 "+mh+" \u4E2A\u3000\u5F97\u5206 "+wh+"\u3000\u62C6\u6BC1 "+Bh+" \u4EF6",ks&&(lt(n?520:260,n?1040:65,.68,.38),ae("reset").textContent="\u518D\u6765\u4E00\u5C40")}function Sh(){Eh();let n=!Yi;if(xt=!0,ae("menu").style.display="none",ae("hud").style.display="block",n&&(at=ae("mode").value==="free",at||(ic(4),Pt=xh[0].yaw,Mi=.08),yt=1,Bf()),n&&(xf(),Sf&&Qf(at?1:2)),Yi=!0,matchMedia("(pointer:fine)").matches&&navigator.userActivation?.isActive)try{Hr.requestPointerLock?.()?.catch(()=>{})}catch{}}ae("start").onclick=Sh;ae("reset").onclick=()=>location.reload();ae("audio").onclick=()=>{wn=!wn,ae("audio").textContent="\u58F0\u97F3\u3000"+(wn?"\u5F00":"\u5173"),wn?Eh():mi&&(mi.gain.value=0)};ae("pulse").onclick=Mf;ae("perks").onclick=n=>{if(!Ys||!n.target.dataset.buff)return;let e=n.target.dataset.buff;e==="power"&&Af++,e==="speed"&&(ka*=.72),e==="hp"&&(Xs+=50,Mn+=50),Mn=Math.min(Xs,Mn+25),yt++,Ys=!1,$0(),Sh()};ae("mode").onchange=()=>{let n=ae("mode").value==="free";ae("place").hidden=!n,n||(ae("place").value="4",ic(4)),ae("desc").innerHTML=n?"\u81EA\u7531\u63A2\u7D22\u5468\u6D66\uFF0C\u602A\u7269\u4E0D\u4F1A\u53CD\u51FB\u3002":"\u4ECE\u4E1C\u5357\u4E8C\u6751\u51FA\u53D1\uFF0C\u6CBF\u5468\u5E02\u8DEF\u5411\u5357\u3002<br>\u5728\u795D\u5BB6\u6E2F\u8DEF\u53E3\u53F3\u8F6C\uFF0C\u4E0A\u6865\u8FCE\u6218\u54B8\u5858\u9F99\u821F\u3002"};function Cf(n){ae("menu").classList.toggle("exploring",n==="free"),ae("mode").value=n,ae("mode").onchange(),ae("patrol").classList.toggle("active",n==="guard"),ae("explore").classList.toggle("active",n==="free"),ae("start").lastChild.nodeValue=n==="guard"?"\u5F00\u59CB\u5DE1\u9632":"\u8FDB\u5165\u8857\u533A"}ae("patrol").onclick=()=>Cf("guard");ae("explore").onclick=()=>Cf("free");ae("pause").onclick=()=>Zi();onkeydown=n=>{hn[n.code]=!0,n.code==="KeyE"&&!n.repeat&&Mf(),n.code==="KeyM"&&!n.repeat&&ae("audio").click(),xt&&["KeyP","Escape"].includes(n.code)&&Zi()};onkeyup=n=>hn[n.code]=!1;onblur=()=>{xt&&Zi()};document.onpointerlockchange=()=>{xt&&!document.pointerLockElement&&Zi()};var Sf=matchMedia("(pointer:coarse)").matches,to=0,Vi=null,Ws=null,Wi=null,th,nh,ih,sh,_f=new ot;function Qf(n){to=n,ae("assist").textContent=["\u624B\u52A8\u5C04\u51FB","\u8F85\u52A9\u7784\u51C6","\u81EA\u52A8\u5F00\u706B"][n],ae("assist").dataset.mode=n,ae("focusRing").hidden=!0}ae("assist").onclick=()=>Qf((to+2)%3);function bf(){if(!to||!tc())return null;re.updateMatrixWorld();let n=null,e=1/0;for(let t of Xt){if(!t.visible||t.userData.hidden>0)continue;let i=_f.copy(t.position).project(re);if(i.z<0||i.z>1||Math.abs(i.x)>.94||Math.abs(i.y)>.92)continue;let s=Math.hypot(i.x*re.aspect,i.y);s>(to===2?.85:.52)||s>=e||za(re.position,t.position)||(n=t,e=s)}return n}function rw(){let n=bf(),e=ae("focusRing");if(e.hidden=!n,n){let t=_f.copy(n.position).project(re);e.style.left=(1+t.x)*50+"%",e.style.top=(1-t.y)*50+"%"}Ai<=0&&(Ji||n&&to===2)&&nc(n)}function Tf(n,e){Pt-=n,Mi=Math.max(-1.32,Math.min(1.35,Mi-e))}function GA(n,e){let t=2.6/Math.min(620,Math.max(360,innerWidth));Tf(n*t,e*t*.66)}Hr.onpointerdown=n=>{if(xt)if(wn&&Rt?.state==="suspended"&&Rt.resume(),n.pointerType==="touch"){if(Vi!==null)return;Vi=n.pointerId,th=n.clientX,nh=n.clientY,Hr.setPointerCapture(Vi)}else{if(n.pointerType==="mouse"&&!document.pointerLockElement)try{Hr.requestPointerLock?.()?.catch(()=>{})}catch{}Ji=!0,Ai<=0&&nc()}};onpointermove=n=>{xt&&(n.pointerId===Wi?(GA(n.clientX-ih,n.clientY-sh),ih=n.clientX,sh=n.clientY):n.pointerType==="mouse"?Tf(n.movementX*.0025,n.movementY*.0025):n.pointerId===Vi&&(GA(n.clientX-th,n.clientY-nh),th=n.clientX,nh=n.clientY))};function If(){Ws=null,gi=[0,0],ae("pad").style.setProperty("--sx","0px"),ae("pad").style.setProperty("--sy","0px")}function Df(n){n.pointerType==="mouse"&&(Ji=!1),Vi===n.pointerId&&(Vi=null),Wi===n.pointerId&&(Ji=!1,Wi=null),Ws===n.pointerId&&If()}onpointerup=Df;window.onpointercancel=window.onlostpointercapture=Df;ae("fire").onpointerdown=n=>{!xt||Wi!==null||(Wi=n.pointerId,ih=n.clientX,sh=n.clientY,n.currentTarget.setPointerCapture(Wi),Ji=!0,Ai<=0&&nc(bf()))};function Rf(n){if(n.pointerId!==Ws)return;let e=ae("pad"),t=e.getBoundingClientRect(),i=n.clientX-t.left-t.width/2,s=n.clientY-t.top-t.height/2,r=t.width*.32,a=Math.hypot(i,s),o=Math.min(1,Math.max(0,(a/r-.16)/.84));gi=a?[i/a*o,s/a*o]:[0,0],e.style.setProperty("--sx",gi[0]*r+"px"),e.style.setProperty("--sy",gi[1]*r+"px")}ae("pad").onpointerdown=n=>{!xt||Ws!==null||(Ws=n.pointerId,n.currentTarget.setPointerCapture(Ws),Rf(n))};ae("pad").onpointermove=Rf;function rh(n,e){let t=re.position;return!Q0(n,e)&&!fi.some(i=>i.alive&&Math.abs(i.x-n)<i.r+.4&&Math.abs(i.z-e)<i.r+.4&&i.parts.some(s=>{let r=s.box;return s.alive&&r.max.y>t.y-2&&r.min.y<t.y+.1&&n>r.min.x-.28&&n<r.max.x+.28&&e>r.min.z-.28&&e<r.max.z+.28}))}function ow(n){let e=re.position,t=+!!hn.KeyD-!!hn.KeyA+gi[0],i=+!!hn.KeyS-!!hn.KeyW+gi[1],s=n*14/Math.max(1,Math.hypot(t,i)),r=e.x+(t*Math.cos(Pt)+i*Math.sin(Pt))*s,a=e.z+(i*Math.cos(Pt)-t*Math.sin(Pt))*s;r>ba[0]&&r<ba[2]&&rh(r,e.z)&&(e.x=r),a>ba[1]&&a<ba[3]&&rh(e.x,a)&&(e.z=a);let o=Ks(e.x,e.z)+2.2;hn.Space&&e.y<=o+.04&&(Gr=8),Gr-=n*21,e.y=Math.max(o,e.y+Gr*n),e.y===o&&(Gr=0)}function Uf(){Na();let n=ae("map").getContext("2d"),{x:e,z:t}=re.position;n.fillStyle="#0d242a",n.fillRect(0,0,300,300),n.save(),n.translate(150,150),n.scale(1.6,1.6),n.translate(-e,-t),n.strokeStyle="#2d9fb0",n.lineWidth=11,n.beginPath();for(let[r,a]of zi)n.lineTo(r,a);n.stroke();let i="\u5468\u6D66\u9547",s=35;for(let r of Va){if(Math.abs(r.a-e)>r.l+110||Math.abs(r.b-t)>r.l+110)continue;let a=Ia(r,e,t);a>110||(r.n&&a<s&&(i=r.n,s=a),n.strokeStyle="#517073",n.lineWidth=r.w,n.beginPath(),n.moveTo(r.a,r.b),n.lineTo(r.a+r.dx,r.b+r.dz),n.stroke())}n.strokeStyle="#fff0ad",n.lineWidth=8,n.beginPath(),n.moveTo(286,119),n.lineTo(306,114),n.stroke(),Math.abs(js(e,t))<20&&Math.abs($i(e,t))<7&&(i="\u795D\u5BB6\u6E2F\u8DEF \xB7 \u54B8\u5858\u6E2F"),n.fillStyle="#8caaac47";for(let r of fi)r.alive&&r.spec&&Math.abs(r.x-e)<100&&Math.abs(r.z-t)<100&&n.fillRect(r.x-r.spec.w/2,r.z-r.spec.d/2,r.spec.w,r.spec.d);if(Yi&&!at){n.strokeStyle="#58ffe2",n.lineWidth=1.45,n.setLineDash([3,3]),n.beginPath(),n.moveTo(e,t);for(let r of xh.slice(yt-1))n.lineTo(r.x,r.z);n.stroke(),n.setLineDash([]),n.strokeStyle="#ffdf44",n.lineWidth=2,n.beginPath(),n.arc(di().x,di().z,di().r,0,7),n.stroke()}for(let r of Xt)r.visible&&(n.fillStyle="#ff482a",n.beginPath(),n.arc(r.position.x,r.position.z,4,0,7),n.fill());for(let r of Xn){let a=Math.hypot(e-r.x,t-r.z);a<22&&(i=r.name),a<85&&(n.fillStyle="#ffdf9b",n.fillRect(r.x-3,r.z-3,6,6),n.font="bold 10px sans-serif",n.textAlign="center",n.lineWidth=2,n.strokeStyle="#172138",n.strokeText(r.name,r.x,r.z-7),n.fillText(r.name,r.x,r.z-7))}if(ln&&!eo){let r=ln.position;n.save(),n.translate(r.x,r.z),n.fillStyle="#632b98",n.strokeStyle="#ffdc9a",n.lineWidth=1.4,n.beginPath(),n.arc(0,0,9,0,7),n.fill(),n.stroke(),n.font="bold 15px sans-serif",n.textAlign="center",n.fillStyle="white",n.fillText("?",0,5),n.restore()}n.restore(),n.save(),n.translate(150,150),n.rotate(-Pt),n.fillStyle="#ffce82",n.beginPath(),n.moveTo(0,-18),n.lineTo(12,12),n.lineTo(0,6),n.lineTo(-12,12),n.fill(),n.restore(),ae("street").textContent=i,ae("stat").innerHTML=at?"\u81EA\u7531\u63A2\u7D22\u3000\u51FB\u8D25 "+mh+"\u3000\u62C6\u6BC1 "+Bh:yt===4?"\u54B8\u5858\u9F99\u821F\u3000<b>"+Xt[0].userData.hp+" / 32</b>":di().name+"\u3000\u51FB\u8D25 <b>"+Zs+" / "+ec+"</b>"}var NA=0,ji=0;function oh(n){let e=Math.min(.05,(n-NA)/1e3);if(NA=n,!xt){requestAnimationFrame(oh);return}if(xt||!Yi){eh>0&&(eh-=e,e*=.12),Hi+=e,xt&&(ow(e),iw(),n>ji&&(Uf(),ji=n+180)),re.rotation.set(xt?Mi:.13,Pt,0,"YXZ"),zA.position.copy(re.position),xt&&(sw(e),Ai-=e,xt&&Sf?rw():xt&&Ji&&Ai<=0&&nc()),$l-=e,$l<=0&&(ae("cross").textContent="",ae("cross").style.color="white"),Bi*=Math.exp(-e*19),re.rotation.x+=Bi*Math.sin(Hi*126),re.rotation.z=Bi*Math.cos(Hi*141)*.51,At.visible=xt,At.position.x=re.aspect<.85?.235:.32,At.position.y=re.aspect<.85?-.44:-.32,N0.visible=Ai>ka-.05;let t=Math.max(0,Ai/ka);At.position.z=-.59+t*t*.115,At.rotation.x=t*t*.17;for(let i of ql)i.visible&&(i.life-=e,i.v.y-=23*e,i.position.addScaledVector(i.v,e),i.rotation.x+=e*6,i.rotation.z+=e*4,(i.life<0||i.position.y<0)&&(i.visible=!1));KA.value=Hi,es.visible=Math.hypot(re.position.x-296,re.position.z-110)<300,Jn.render(gt,re),window.worldPainted||(window.worldPainted=!0,performance.mark("worldPainted"))}requestAnimationFrame(oh)}ic(Number(ae("place").value));oh(0);function ic(n){if(Yi&&!at)return;let e=Xn[n];if(re.position.set(e?e.x:-4,2.2,e?e.z:1),Pt=e?Math.atan2(-e.u,-e.v):-1.4,Mi=e?.15:.04,Gr=0,n===8&&(re.position.set(317,2.26,111),Pt=1.826,Mi=.035),Yi){for(let t of er)t.visible=!1;for(let t of Xt)t.visible&&vh(t,!0)}Na(!0),Yi&&at&&xf(),Uf(),ji=0}ae("place").onchange=n=>{ic(Number(n.target.value)),ae("desc").textContent=n.target.selectedIndex?"\u5DF2\u9009\u62E9 "+(Xn[Number(n.target.value)]?.name||"\u795D\u5BB6\u6E2F\u8DEF \xB7 \u54B8\u5858\u6E2F")+" \xB7 \u6682\u505C\u53EF\u5207\u6362\u5730\u70B9":"\u4ECE\u5468\u6D66\u7AD9\u51FA\u53D1\uFF0C\u81EA\u7531\u63A2\u7D22\u8857\u533A\u3002"};typeof document<"u"&&document.body.dataset&&(wn=document.body.dataset.silent!=="yes",window.townReady=!0,performance.mark("townReady"),ae("start").disabled=!1,ae("loadNote").hidden=!0,document.body.dataset.action==="listen"&&uf(),document.body.dataset.action==="start"&&Sh());})();
