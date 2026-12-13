(()=>{var Yf=0,nu=1,$f=2;var iu=1,Zf=2,ii=3,zn=0,Bt=1,bt=2,Li=0,yr=1,Di=2,ru=3,su=4,Kf=5,Ki=100,jf=101,Jf=102,Qf=103,ep=104,tp=200,np=201,ip=202,rp=203,gl=204,xl=205,sp=206,op=207,ap=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,zl=0,Hl=1,Vl=2,_r=3,Gl=4,Wl=5,Xl=6,ql=7,Yl=0,pp=1,mp=2,Ni=0,gp=1,xp=2,vp=3,yp=4,_p=5,bp=6,Mp=7,Vh="attached",Sp="detached",ou=300,kr=301,Fr=302,Ls=303,$l=304,aa=306,kt=1e3,Kn=1001,ji=1002,Vt=1003,Zl=1004;var Or=1005;var nn=1006,Ds=1007;var Gn=1008;var ri=1009,au=1010,lu=1011,Ns=1012,Kl=1013,nr=1014,Tn=1015,Ui=1016,jl=1017,Jl=1018,Us=1020,cu=35902,hu=1021,uu=1022,rn=1023,du=1024,fu=1025,bs=1026,ks=1027,Ql=1028,ec=1029,pu=1030,tc=1031;var nc=1033,la=33776,ca=33777,ha=33778,ua=33779,ic=35840,rc=35841,sc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,xc=37815,vc=37816,yc=37817,_c=37818,bc=37819,Mc=37820,Sc=37821,da=36492,wc=36494,Tc=36495,mu=36283,Ac=36284,Ec=36285,Rc=36286;var br=2300,Mr=2301,ml=2302,Gh=2400,Wh=2401,Xh=2402,wp=2500;var gu=0,fa=1,Fs=2,Tp=3200,Ap=3201;var Cc=0,Ep=1,ki="",Qe="srgb",Gt="srgb-linear",Ao="linear",pt="srgb";var vr=7680;var qh=519,Rp=512,Cp=513,Ip=514,xu=515,Pp=516,Lp=517,Dp=518,Np=519,vl=35044;var vu="300 es",jn=2e3,Eo=2001;var Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=1234567,Mo=Math.PI/180,Sr=180/Math.PI;function Sn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function yu(i,e){return(i%e+e)%e}function og(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ag(i,e,t){return i!==e?(t-i)/(e-i):0}function So(i,e,t){return(1-t)*i+t*e}function lg(i,e,t,n){return So(i,e,1-Math.exp(-t*n))}function cg(i,e=1){return e-Math.abs(yu(i,e*2)-e)}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fg(i,e){return i+Math.random()*(e-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(sf=i);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(i){return i*Mo}function xg(i){return i*Sr}function vg(i){return(i&i-1)===0&&i!==0}function yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _g(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var si={DEG2RAD:Mo,RAD2DEG:Sr,generateUUID:Sn,clamp:Ze,euclideanModulo:yu,mapLinear:og,inverseLerp:ag,lerp:So,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:dg,randFloat:fg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:vg,ceilPowerOfTwo:yg,floorPowerOfTwo:_g,setQuaternionFromProperEuler:bg,normalize:dt,denormalize:Bn},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=r[0],m=r[3],d=r[6],y=r[1],v=r[4],_=r[7],E=r[2],T=r[5],L=r[8];return s[0]=o*x+a*y+l*E,s[3]=o*m+a*v+l*T,s[6]=o*d+a*_+l*L,s[1]=c*x+h*y+u*E,s[4]=c*m+h*v+u*T,s[7]=c*d+h*_+u*L,s[2]=f*x+p*y+g*E,s[5]=f*m+p*v+g*T,s[8]=f*d+p*_+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,g=t*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fh.makeScale(e,t)),this}rotate(e){return this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Ye;function _u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=Ms("canvas");return i.style.display="block",i}var of={};function pa(i){i in of||(of[i]=!0,console.warn(i))}function kp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Fp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Op(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var af=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=ys(r.r),r.g=ys(r.g),r.b=ys(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?Ao:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gt]:{primaries:e,whitePoint:n,transfer:Ao,toXYZ:af,fromXYZ:lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:af,fromXYZ:lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var nt=Mg();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=Ms("canvas")),ns.width=e.width,ns.height=e.height;let r=ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ti(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,Ss=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ph(r[o].image)):s.push(ph(r[o]))}else s=ph(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wg=0,Pt=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,r=Kn,s=nn,o=Gn,a=rn,l=ri,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Sn(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case ji:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case ji:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=ou;Pt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,E=(d+1)/2,T=(h+f)/4,L=(u+x)/4,P=(g+m)/4;return v>_&&v>E?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=T/n,s=L/n):_>E?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=P/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=L/s,r=P/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Pt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ro=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let E=Math.sqrt(v),T=Math.atan2(E,d*y);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let _=a*y;if(l=l*m+f*_,c=c*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new N,cf=new ln,Wt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(s,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),za.subVectors(this.max,co),is.subVectors(e.a,co),rs.subVectors(e.b,co),ss.subVectors(e.c,co),Wi.subVectors(rs,is),Xi.subVectors(ss,rs),pr.subVectors(is,ss);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-pr.z,pr.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,pr.z,0,-pr.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-pr.y,pr.x,0];return!gh(t,is,rs,ss,za)||(t=[1,0,0,0,1,0,0,0,1],!gh(t,is,rs,ss,za))?!1:(Ha.crossVectors(Wi,Xi),t=[Ha.x,Ha.y,Ha.z],gh(t,is,rs,ss,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new N,new N,new N,new N,new N,new N,new N,new N],kn=new N,Ba=new Wt,is=new N,rs=new N,ss=new N,Wi=new N,Xi=new N,pr=new N,co=new N,za=new N,Ha=new N,mr=new N;function gh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){mr.fromArray(i,s);let a=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tg=new Wt,ho=new N,xh=new N,cn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ho,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(xh)),this.expandByPoint(ho.copy(e.center).sub(xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new N,vh=new N,Va=new N,qi=new N,yh=new N,Ga=new N,_h=new N,wr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vh.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(vh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=qi.dot(this.direction),l=-qi.dot(Va),c=qi.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vh).addScaledVector(Va,f),p}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),r=xi.dot(xi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,r,s){yh.subVectors(t,e),Ga.subVectors(n,e),_h.crossVectors(yh,Ga);let o=this.direction.dot(_h),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,e);let l=a*this.direction.dot(Ga.crossVectors(qi,Ga));if(l<0)return null;let c=a*this.direction.dot(yh.cross(qi));if(c<0||l+c>o)return null;let h=-a*qi.dot(_h);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,m)}set(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/os.setFromMatrixColumn(e,0).length(),s=1/os.setFromMatrixColumn(e,1).length(),o=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Eg)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Yi.crossVectors(n,mn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Yi.crossVectors(n,mn)),Yi.normalize(),Wa.crossVectors(mn,Yi),r[0]=Yi.x,r[4]=Wa.x,r[8]=mn.x,r[1]=Yi.y,r[5]=Wa.y,r[9]=mn.y,r[2]=Yi.z,r[6]=Wa.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],v=n[7],_=n[11],E=n[15],T=r[0],L=r[4],P=r[8],M=r[12],b=r[1],A=r[5],I=r[9],D=r[13],B=r[2],V=r[6],H=r[10],X=r[14],O=r[3],j=r[7],Q=r[11],ne=r[15];return s[0]=o*T+a*b+l*B+c*O,s[4]=o*L+a*A+l*V+c*j,s[8]=o*P+a*I+l*H+c*Q,s[12]=o*M+a*D+l*X+c*ne,s[1]=h*T+u*b+f*B+p*O,s[5]=h*L+u*A+f*V+p*j,s[9]=h*P+u*I+f*H+p*Q,s[13]=h*M+u*D+f*X+p*ne,s[2]=g*T+x*b+m*B+d*O,s[6]=g*L+x*A+m*V+d*j,s[10]=g*P+x*I+m*H+d*Q,s[14]=g*M+x*D+m*X+d*ne,s[3]=y*T+v*b+_*B+E*O,s[7]=y*L+v*A+_*V+E*j,s[11]=y*P+v*I+_*H+E*Q,s[15]=y*M+v*D+_*X+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*p-n*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+m*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+d*(-r*a*h-t*l*u+t*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,v=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,_=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=t*y+n*v+r*_+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/T;return e[0]=y*L,e[1]=(x*f*s-u*m*s-x*r*p+n*m*p+u*r*d-n*f*d)*L,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*d+n*l*d)*L,e[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*p-n*l*p)*L,e[4]=v*L,e[5]=(h*m*s-g*f*s+g*r*p-t*m*p-h*r*d+t*f*d)*L,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*L,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*p+t*l*p)*L,e[8]=_*L,e[9]=(g*u*s-h*x*s-g*n*p+t*x*p+h*n*d-t*u*d)*L,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*d+t*a*d)*L,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*p-t*a*p)*L,e[12]=E*L,e[13]=(h*x*r-g*u*r+g*n*f-t*x*f-h*n*m+t*u*m)*L,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*L,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*f+t*a*f)*L,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,g=s*u,x=o*h,m=o*u,d=a*u,y=l*c,v=l*h,_=l*u,E=n.x,T=n.y,L=n.z;return r[0]=(1-(x+d))*E,r[1]=(p+_)*E,r[2]=(g-v)*E,r[3]=0,r[4]=(p-_)*T,r[5]=(1-(f+d))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(g+v)*L,r[9]=(m-y)*L,r[10]=(1-(f+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=os.set(r[0],r[1],r[2]).length(),o=os.set(r[4],r[5],r[6]).length(),a=os.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);let c=1/s,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=jn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===jn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Eo)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=jn){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),f=(t+e)*c,p=(n+r)*h,g,x;if(a===jn)g=(o+s)*u,x=-2*u;else if(a===Eo)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new N,Fn=new Xe,Ag=new N(0,0,0),Eg=new N(1,1,1),Yi=new N,Wa=new N,mn=new N,hf=new Xe,uf=new ln,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,df=new N,as=new ln,vi=new Xe,Xa=new N,uo=new N,Cg=new N,Ig=new ln,ff=new N(1,0,0),pf=new N(0,1,0),mf=new N(0,0,1),gf={type:"added"},Pg={type:"removed"},ls={type:"childadded",child:null},bh={type:"childremoved",child:null},xt=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new hn,n=new ln,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ye}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(uo,Xa,this.up):vi.lookAt(Xa,uo,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),as.setFromRotationMatrix(vi),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pg),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};xt.DEFAULT_UP=new N(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new N,yi=new N,Mh=new N,_i=new N,cs=new N,hs=new N,xf=new N,Sh=new N,wh=new N,Th=new N,Ah=new at,Eh=new at,Rh=new at,Mi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){On.subVectors(r,t),yi.subVectors(n,t),Mh.subVectors(e,t);let o=On.dot(On),a=On.dot(yi),l=On.dot(Mh),c=yi.dot(yi),h=yi.dot(Mh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ah.setScalar(0),Eh.setScalar(0),Rh.setScalar(0),Ah.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,n),Rh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ah,s.x),o.addScaledVector(Eh,s.y),o.addScaledVector(Rh,s.z),o}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),yi.subVectors(e,t),On.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),On.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;cs.subVectors(r,n),hs.subVectors(s,n),Sh.subVectors(e,n);let l=cs.dot(Sh),c=hs.dot(Sh);if(l<=0&&c<=0)return t.copy(n);wh.subVectors(e,r);let h=cs.dot(wh),u=hs.dot(wh);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cs,o);Th.subVectors(e,s);let p=cs.dot(Th),g=hs.dot(Th);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return xf.subVectors(s,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(xf,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=yu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ch(o,s,e+1/3),this.g=Ch(o,s,e),this.b=Ch(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let n=Bp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return nt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Ze(Zt.r*255,0,255))*65536+Math.round(Ze(Zt.g*255,0,255))*256+Math.round(Ze(Zt.b*255,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Zt.copy(this),t);let n=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Qe){nt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,r=Zt.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(qa);let n=So($i.h,qa.h,t),r=So($i.s,qa.s,t),s=So($i.l,qa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new De;De.NAMES=Bp;var Lg=0,Kt=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=yr,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rt=class extends Kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Si=Dg();function Dg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Ng(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ze(i,-65504,65504),Si.floatView[0]=i;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function Ug(i){let e=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(i&1023)]+Si.exponentTable[e],Si.floatView[0]}var Io=class{static toHalfFloat(e){return Ng(e)}static fromHalfFloat(e){return Ug(e)}},At=new N,Ya=new de,kg=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var Po=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lo=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fg=0,Mn=new Xe,Ih=new xt,us=new N,gn=new Wt,fo=new Wt,Ut=new N,it=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?Lo:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(gn.min,fo.min),gn.expandByPoint(Ut),Ut.addVectors(gn.max,fo.max),gn.expandByPoint(Ut)):(gn.expandByPoint(fo.min),gn.expandByPoint(fo.max))}gn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ut.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(e,c),Ut.add(us)),r=Math.max(r,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let c=new N,h=new N,u=new N,f=new de,p=new de,g=new de,x=new N,m=new N;function d(P,M,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(x),a[M].add(x),a[b].add(x),l[P].add(m),l[M].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,M=y.length;P<M;++P){let b=y[P],A=b.start,I=b.count;for(let D=A,B=A+I;D<B;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new N,_=new N,E=new N,T=new N;function L(P){E.fromBufferAttribute(r,P),T.copy(E);let M=a[P];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(T,M);let A=_.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,A)}for(let P=0,M=y.length;P<M;++P){let b=y[P],A=b.start,I=b.count;for(let D=A,B=A+I;D<B;D+=3)L(e.getX(D+0)),L(e.getX(D+1)),L(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new Xe,gr=new wr,$a=new cn,yf=new N,Za=new N,Ka=new N,ja=new N,Ph=new N,Ja=new N,_f=new N,Qa=new N,Ge=class extends xt{constructor(e=new it,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ph.fromBufferAttribute(u,e),o?Ja.addScaledVector(Ph,h):Ja.addScaledVector(Ph.sub(t),h))}t.add(Ja)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),gr.copy(e.ray).recast(e.near),!($a.containsPoint(gr.origin)===!1&&(gr.intersectSphere($a,yf)===null||gr.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(vf.copy(s).invert(),gr.copy(e.ray).applyMatrix4(vf),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,E=v;_<E;_+=3){let T=a.getX(_),L=a.getX(_+1),P=a.getX(_+2);r=el(this,d,e,n,c,h,u,T,L,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=el(this,o,e,n,c,h,u,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,E=v;_<E;_+=3){let T=_,L=_+1,P=_+2;r=el(this,d,e,n,c,h,u,T,L,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,v=m+1,_=m+2;r=el(this,o,e,n,c,h,u,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Og(i,e,t,n,r,s,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===zn,a),l===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:i}}function el(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Za),i.getVertexPosition(l,Ka),i.getVertexPosition(c,ja);let h=Og(i,e,t,n,Za,Ka,ja,_f);if(h){let u=new N;Mi.getBarycoord(_f,Za,Ka,ja,u),r&&(h.uv=Mi.getInterpolatedAttribute(r,a,l,c,u,new de)),s&&(h.uv1=Mi.getInterpolatedAttribute(s,a,l,c,u,new de)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Mi.getNormal(Za,Ka,ja,f.normal),h.face=f,h.barycoord=u}return h}var Xt=class i extends it{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function g(x,m,d,y,v,_,E,T,L,P,M){let b=_/L,A=E/P,I=_/2,D=E/2,B=T/2,V=L+1,H=P+1,X=0,O=0,j=new N;for(let Q=0;Q<H;Q++){let ne=Q*A-D;for(let pe=0;pe<V;pe++){let ve=pe*b-I;j[x]=ve*y,j[m]=ne*v,j[d]=B,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[d]=T>0?1:-1,h.push(j.x,j.y,j.z),u.push(pe/L),u.push(1-Q/P),X+=1}}for(let Q=0;Q<P;Q++)for(let ne=0;ne<L;ne++){let pe=f+ne+V*Q,ve=f+ne+V*(Q+1),G=f+(ne+1)+V*(Q+1),ee=f+(ne+1)+V*Q;l.push(pe,ve,ee),l.push(ve,G,ee),O+=6}a.addGroup(p,O,M),p+=O,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let r in n)e[r]=n[r]}return e}function Bg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var zp={clone:Br,merge:jt},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Do=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new N,bf=new de,Mf=new de,Et=class extends Do{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,bf,Mf),t.subVectors(Mf,bf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,fs=1,Ml=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Et(ds,fs,e,t);r.layers=this.layers,this.add(r);let s=new Et(ds,fs,e,t);s.layers=this.layers,this.add(s);let o=new Et(ds,fs,e,t);o.layers=this.layers,this.add(o);let a=new Et(ds,fs,e,t);a.layers=this.layers,this.add(a);let l=new Et(ds,fs,e,t);l.layers=this.layers,this.add(l);let c=new Et(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends Pt{constructor(e=[],t=kr,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sl=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new No(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new Lt({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Li});s.uniforms.tEquirect.value=t;let o=new Ge(r,s),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=nn),new Ml(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ft=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ar=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new N,Ji=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qi=class extends Kt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ps,po=new N,ms=new N,gs=new N,xs=new de,mo=new de,Hp=new Xe,tl=new N,go=new N,nl=new N,Sf=new de,Lh=new de,wf=new de,Rr=class extends xt{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Er(t,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Ji(n,3,0,!1)),ps.setAttribute("uv",new Ji(n,2,3,!1))}this.geometry=ps,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;il(tl.set(-.5,-.5,0),gs,o,ms,r,s),il(go.set(.5,-.5,0),gs,o,ms,r,s),il(nl.set(.5,.5,0),gs,o,ms,r,s),Sf.set(0,0),Lh.set(1,0),wf.set(1,1);let a=e.ray.intersectTriangle(tl,go,nl,!1,po);if(a===null&&(il(go.set(-.5,.5,0),gs,o,ms,r,s),Lh.set(0,1),a=e.ray.intersectTriangle(tl,nl,go,!1,po),a===null))return;let l=e.ray.origin.distanceTo(po);l<e.near||l>e.far||t.push({distance:l,point:po.clone(),uv:Mi.getInterpolation(po,tl,go,nl,Sf,Lh,wf,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function il(i,e,t,n,r,s){xs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(mo.x=s*xs.x-r*xs.y,mo.y=r*xs.x+s*xs.y):mo.copy(xs),i.copy(e),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4(Hp)}var Tf=new N,Af=new at,Ef=new at,Gg=new N,Rf=new Xe,rl=new N,Dh=new cn,Cf=new Xe,Nh=new wr,Uo=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dh.copy(this.boundingSphere),Dh.applyMatrix4(r),e.ray.intersectsSphere(Dh)!==!1&&(Cf.copy(r).invert(),Nh.copy(e.ray).applyMatrix4(Cf),!(this.boundingBox!==null&&Nh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Af.fromBufferAttribute(r.attributes.skinIndex,e),Ef.fromBufferAttribute(r.attributes.skinWeight,e),Tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Ef.getComponent(s);if(o!==0){let a=Af.getComponent(s);Rf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Gg.copy(Tf).applyMatrix4(Rf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ts=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends Pt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Vt,h=Vt,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},If=new Xe,Wg=new Xe,ko=class i{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Wg;If.multiplyMatrices(a,t[s]),If.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cr(t,e,e,rn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ts),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},er=class extends wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new Xe,Pf=new Xe,sl=[],Lf=new Wt,Xg=new Xe,xo=new Ge,vo=new cn,Fo=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Lf.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),vo.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),e.ray.intersectsSphere(vo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,vs),Pf.multiplyMatrices(n,vs),xo.matrixWorld=Pf,xo.raycast(e,sl);for(let o=0,a=sl.length;o<a;o++){let l=sl[o];l.instanceId=s,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(r*this.count),r,this.count,Ql,Tn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uh=new N,qg=new N,Yg=new Ye,Zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Uh.subVectors(n,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yg.getNormalMatrix(e),r=this.coplanarPoint(Uh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new cn,ol=new N,As=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,o=new Zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],d=r[12],y=r[13],v=r[14],_=r[15];if(n[0].setComponents(l-s,f-c,m-p,_-d).normalize(),n[1].setComponents(l+s,f+c,m+p,_+d).normalize(),n[2].setComponents(l+o,f+h,m+g,_+y).normalize(),n[3].setComponents(l-o,f-h,m-g,_-y).normalize(),n[4].setComponents(l-a,f-u,m-x,_-v).normalize(),t===jn)n[5].setComponents(l+a,f+u,m+x,_+v).normalize();else if(t===Eo)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ol.x=r.normal.x>0?e.max.x:e.min.x,ol.y=r.normal.y>0?e.max.y:e.min.y,ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Es=class extends Kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new N,Tl=new N,Df=new Xe,yo=new wr,al=new cn,kh=new N,Nf=new N,Ir=class extends xt{constructor(e=new it,t=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)wl.fromBufferAttribute(t,r-1),Tl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=wl.distanceTo(Tl);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=s,e.ray.intersectsSphere(al)===!1)return;Df.copy(r).invert(),yo.copy(e.ray).applyMatrix4(Df);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),y=h.getX(x+1),v=ll(this,e,yo,l,d,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=ll(this,e,yo,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=ll(this,e,yo,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=ll(this,e,yo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ll(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(wl.fromBufferAttribute(a,r),Tl.fromBufferAttribute(a,s),t.distanceSqToSegment(wl,Tl,kh,Nf)>n)return;kh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kh);if(!(c<e.near||c>e.far))return{distance:c,point:Nf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Uf=new N,kf=new N,Oo=class extends Ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Uf.fromBufferAttribute(t,r),kf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Uf.distanceTo(kf);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bo=class extends Ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hn=class extends Kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ff=new Xe,Yh=new wr,cl=new cn,hl=new N,Jn=class extends xt{constructor(e=new it,t=new Hn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=s,e.ray.intersectsSphere(cl)===!1)return;Ff.copy(r).invert(),Yh.copy(e.ray).applyMatrix4(Ff);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);hl.fromBufferAttribute(u,m),Of(hl,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)hl.fromBufferAttribute(u,g),Of(hl,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Of(i,e,t,n,r,s,o){let a=Yh.distanceSqToPoint(i);if(a<t){let l=new N;Yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wn=class extends Pt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pr=class extends Pt{constructor(e,t,n=nr,r,s,o,a=Vt,l=Vt,c,h=bs){if(h!==bs&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,p=(o-h)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,r=[],s=[],o=[],a=new N,l=new Xe;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ze(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rs=class extends xn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends Rs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ul=new N,Fh=new Mu,Oh=new Mu,Bh=new Mu,Cs=class extends xn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new N){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(ul.subVectors(r[0],r[1]).add(r[0]),c=ul);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ul.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ul),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Fh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Oh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Bh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Fh.calc(l),Oh.calc(l),Bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function $g(i,e){let t=1-i;return t*t*e}function Zg(i,e){return 2*(1-i)*i*e}function Kg(i,e){return i*i*e}function wo(i,e,t,n){return $g(i,e)+Zg(i,t)+Kg(i,n)}function jg(i,e){let t=1-i;return t*t*t*e}function Jg(i,e){let t=1-i;return 3*t*t*i*e}function Qg(i,e){return 3*(1-i)*i*i*e}function ex(i,e){return i*i*i*e}function To(i,e,t,n,r){return jg(i,e)+Jg(i,t)+Qg(i,n)+ex(i,r)}var zo=class extends xn{constructor(e=new de,t=new de,n=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new de){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(To(e,r.x,s.x,o.x,a.x),To(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends xn{constructor(e=new N,t=new N,n=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new N){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(To(e,r.x,s.x,o.x,a.x),To(e,r.y,s.y,o.y,a.y),To(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends xn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends xn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends xn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wo(e,r.x,s.x,o.x),wo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends xn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wo(e,r.x,s.x,o.x),wo(e,r.y,s.y,o.y),wo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Bf(a,l.x,c.x,h.x,u.x),Bf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Cs,CubicBezierCurve:zo,CubicBezierCurve3:El,EllipseCurve:Rs,LineCurve:Ho,LineCurve3:Rl,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Go,SplineCurve:Wo}),Il=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Cl[r.type]().fromJSON(r))}return this}},Xo=class extends Il{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ho(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Vo(this.currentPoint.clone(),new de(e,t),new de(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new zo(this.currentPoint.clone(),new de(e,t),new de(n,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Rs(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class i extends it{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ze(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,f=new de,p=new N,g=new N,x=new N,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*h*r,_=Math.sin(v),E=Math.cos(v);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*E,o.push(u.x,u.y,u.z),f.x=y/t,f.y=T/(e.length-1),a.push(f.x,f.y);let L=l[3*T+0]*_,P=l[3*T+1],M=l[3*T+0]*E;c.push(L,P,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,E=_,T=_+e.length,L=_+e.length+1,P=_+1;s.push(E,T,P),s.push(L,P,T)}this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("uv",new Fe(a,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var qo=class i extends it{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new N,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends it{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(p,2));function y(){let _=new N,E=new N,T=0,L=(t-e)/n;for(let P=0;P<=s;P++){let M=[],b=P/s,A=b*(t-e)+e;for(let I=0;I<=r;I++){let D=I/r,B=D*l+a,V=Math.sin(B),H=Math.cos(B);E.x=A*V,E.y=-b*n+m,E.z=A*H,u.push(E.x,E.y,E.z),_.set(V,L,H).normalize(),f.push(_.x,_.y,_.z),p.push(D,1-b),M.push(g++)}x.push(M)}for(let P=0;P<r;P++)for(let M=0;M<s;M++){let b=x[M][P],A=x[M+1][P],I=x[M+1][P+1],D=x[M][P+1];(e>0||M!==0)&&(h.push(b,A,D),T+=3),(t>0||M!==s-1)&&(h.push(A,I,D),T+=3)}c.addGroup(d,T,0),d+=T}function v(_){let E=g,T=new de,L=new N,P=0,M=_===!0?e:t,b=_===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;let A=g;for(let I=0;I<=r;I++){let B=I/r*l+a,V=Math.cos(B),H=Math.sin(B);L.x=M*H,L.y=m*b,L.z=M*V,u.push(L.x,L.y,L.z),f.push(0,b,0),T.x=V*.5+.5,T.y=H*.5*b+.5,p.push(T.x,T.y),g++}for(let I=0;I<r;I++){let D=E+I,B=A+I;_===!0?h.push(B,B+1,D):h.push(B+1,B,D),P+=3}c.addGroup(d,P,_===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yo=class i extends it{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(s.slice(),3)),this.setAttribute("uv",new Fe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new N,_=new N,E=new N;for(let T=0;T<t.length;T+=3)p(t[T+0],v),p(t[T+1],_),p(t[T+2],E),l(v,_,E,y)}function l(y,v,_,E){let T=E+1,L=[];for(let P=0;P<=T;P++){L[P]=[];let M=y.clone().lerp(_,P/T),b=v.clone().lerp(_,P/T),A=T-P;for(let I=0;I<=A;I++)I===0&&P===T?L[P][I]=M:L[P][I]=M.clone().lerp(b,I/A)}for(let P=0;P<T;P++)for(let M=0;M<2*(T-P)-1;M++){let b=Math.floor(M/2);M%2===0?(f(L[P][b+1]),f(L[P+1][b]),f(L[P][b])):(f(L[P][b+1]),f(L[P+1][b+1]),f(L[P+1][b]))}}function c(y){let v=new N;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let y=new N;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,E=d(y)/Math.PI+.5;o.push(_,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],E=o[y+4],T=Math.max(v,_,E),L=Math.min(v,_,E);T>.9&&L<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new N,v=new N,_=new N,E=new N,T=new de,L=new de,P=new de;for(let M=0,b=0;M<s.length;M+=9,b+=6){y.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(o[b+0],o[b+1]),L.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),E.copy(y).add(v).add(_).divideScalar(3);let A=m(E);x(T,b+0,y,A),x(L,b+2,v,A),x(P,b+4,_,A)}}function x(y,v,_,E){E<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},$o=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var tr=class extends Xo{constructor(e){super(e),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Xo().fromJSON(r))}return this}};function tx(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Vp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=ox(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Zo(s,o,t,a,l,c,0),o}function Vp(i,e,t,n,r){let s;if(r===xx(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=zf(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=zf(o/n|0,i[o],i[o+1],s);return s&&Is(s,s.next)&&(jo(s),s=s.next),s}function Lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Is(t,t.next)||_t(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zo(i,e,t,n,r,s,o){if(!i)return;!o&&s&&ux(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?ix(i,n,r,s):nx(i)){e.push(l.i,i.i,c.i),jo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rx(Lr(i),e),Zo(i,e,t,n,r,s,2)):o===2&&sx(i,e,t,n,r,s):Zo(Lr(i),e,t,n,r,s,1);break}}}function nx(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&bo(r,a,s,l,o,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ix(i,e,t,n){let r=i.prev,s=i,o=i.next;if(_t(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),d=$h(p,g,e,t,n),y=$h(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=d&&_&&_.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&bo(a,h,l,u,c,f,v.x,v.y)&&_t(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&bo(a,h,l,u,c,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&bo(a,h,l,u,c,f,v.x,v.y)&&_t(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&bo(a,h,l,u,c,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rx(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Is(n,r)&&Wp(n,t,t.next,r)&&Ko(n,r)&&Ko(r,n)&&(e.push(n.i,t.i,r.i),jo(t),jo(t.next),t=i=r),t=t.next}while(t!==i);return Lr(t)}function sx(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&px(o,a)){let l=Xp(o,a);o=Lr(o,o.next),l=Lr(l,l.next),Zo(o,e,t,n,r,s,0),Zo(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function ox(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Vp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(fx(c))}r.sort(ax);for(let s=0;s<r.length;s++)t=lx(r[s],t);return t}function ax(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function lx(i,e){let t=cx(i,e);if(!t)return e;let n=Xp(t,i);return Lr(n,n.next),Lr(t,t.next)}function cx(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Is(i,t))return t;do{if(Is(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gp(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Ko(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&hx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function hx(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function ux(i,e,t,n){let r=i;do r.z===0&&(r.z=$h(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,dx(r)}function dx(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function $h(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gp(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function bo(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Gp(i,e,t,n,r,s,o,a)}function px(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mx(i,e)&&(Ko(i,e)&&Ko(e,i)&&gx(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Is(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Is(i,e){return i.x===e.x&&i.y===e.y}function Wp(i,e,t,n){let r=fl(_t(i,e,t)),s=fl(_t(i,e,n)),o=fl(_t(t,n,i)),a=fl(_t(t,n,e));return!!(r!==s&&o!==a||r===0&&dl(i,t,e)||s===0&&dl(i,n,e)||o===0&&dl(t,i,n)||a===0&&dl(t,e,n))}function dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fl(i){return i>0?1:i<0?-1:0}function mx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ko(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function gx(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xp(i,e){let t=Zh(i.i,i.x,i.y),n=Zh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function zf(i,e,t,n){let r=Zh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xx(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Kh=class{static triangulate(e,t,n=2){return tx(e,t,n)}},_s=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Hf(e),Vf(n,e);let o=e.length;t.forEach(Hf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Vf(n,t[l]);let a=Kh.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Hf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jo=class i extends it{constructor(e=new tr([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:vx,v,_=!1,E,T,L,P;d&&(v=d.getSpacedPoints(h),_=!0,f=!1,E=d.computeFrenetFrames(h,!1),T=new N,L=new N,P=new N),f||(m=0,p=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,A=M.holes;if(!_s.isClockWise(b)){b=b.reverse();for(let $=0,ie=A.length;$<ie;$++){let J=A[$];_s.isClockWise(J)&&(A[$]=J.reverse())}}function D($){let J=10000000000000001e-36,z=$[0];for(let F=1;F<=$.length;F++){let w=F%$.length,S=$[w],k=S.x-z.x,q=S.y-z.y,K=k*k+q*q,te=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(z.x),Math.abs(z.y)),me=J*te*te;if(K<=me){$.splice(w,1),F--;continue}z=S}}D(b),A.forEach(D);let B=A.length,V=b;for(let $=0;$<B;$++){let ie=A[$];b=b.concat(ie)}function H($,ie,J){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ie,J)}let X=b.length;function O($,ie,J){let z,F,w,S=$.x-ie.x,k=$.y-ie.y,q=J.x-$.x,K=J.y-$.y,te=S*S+k*k,me=S*K-k*q;if(Math.abs(me)>Number.EPSILON){let ue=Math.sqrt(te),ye=Math.sqrt(q*q+K*K),ze=ie.x-k/ue,le=ie.y+S/ue,Me=J.x-K/ye,Le=J.y+q/ye,Ue=((Me-ze)*K-(Le-le)*q)/(S*K-k*q);z=ze+S*Ue-$.x,F=le+k*Ue-$.y;let Te=z*z+F*F;if(Te<=2)return new de(z,F);w=Math.sqrt(Te/2)}else{let ue=!1;S>Number.EPSILON?q>Number.EPSILON&&(ue=!0):S<-Number.EPSILON?q<-Number.EPSILON&&(ue=!0):Math.sign(k)===Math.sign(K)&&(ue=!0),ue?(z=-k,F=S,w=Math.sqrt(te)):(z=S,F=k,w=Math.sqrt(te/2))}return new de(z/w,F/w)}let j=[];for(let $=0,ie=V.length,J=ie-1,z=$+1;$<ie;$++,J++,z++)J===ie&&(J=0),z===ie&&(z=0),j[$]=O(V[$],V[J],V[z]);let Q=[],ne,pe=j.concat();for(let $=0,ie=B;$<ie;$++){let J=A[$];ne=[];for(let z=0,F=J.length,w=F-1,S=z+1;z<F;z++,w++,S++)w===F&&(w=0),S===F&&(S=0),ne[z]=O(J[z],J[w],J[S]);Q.push(ne),pe=pe.concat(ne)}let ve=[],G=[];for(let $=0;$<m;$++){let ie=$/m,J=p*Math.cos(ie*Math.PI/2),z=g*Math.sin(ie*Math.PI/2)+x;for(let F=0,w=V.length;F<w;F++){let S=H(V[F],j[F],z);ke(S.x,S.y,-J),ie==0&&ve.push(S)}for(let F=0,w=B;F<w;F++){let S=A[F];ne=Q[F];let k=[];for(let q=0,K=S.length;q<K;q++){let te=H(S[q],ne[q],z);ke(te.x,te.y,-J),ie==0&&k.push(te)}ie==0&&G.push(k)}}let ee=_s.triangulateShape(ve,G),ge=ee.length,ae=g+x;for(let $=0;$<X;$++){let ie=f?H(b[$],pe[$],ae):b[$];_?(L.copy(E.normals[0]).multiplyScalar(ie.x),T.copy(E.binormals[0]).multiplyScalar(ie.y),P.copy(v[0]).add(L).add(T),ke(P.x,P.y,P.z)):ke(ie.x,ie.y,0)}for(let $=1;$<=h;$++)for(let ie=0;ie<X;ie++){let J=f?H(b[ie],pe[ie],ae):b[ie];_?(L.copy(E.normals[$]).multiplyScalar(J.x),T.copy(E.binormals[$]).multiplyScalar(J.y),P.copy(v[$]).add(L).add(T),ke(P.x,P.y,P.z)):ke(J.x,J.y,u/h*$)}for(let $=m-1;$>=0;$--){let ie=$/m,J=p*Math.cos(ie*Math.PI/2),z=g*Math.sin(ie*Math.PI/2)+x;for(let F=0,w=V.length;F<w;F++){let S=H(V[F],j[F],z);ke(S.x,S.y,u+J)}for(let F=0,w=A.length;F<w;F++){let S=A[F];ne=Q[F];for(let k=0,q=S.length;k<q;k++){let K=H(S[k],ne[k],z);_?ke(K.x,K.y+v[h-1].y,v[h-1].x+J):ke(K.x,K.y,u+J)}}}be(),Ie();function be(){let $=r.length/3;if(f){let ie=0,J=X*ie;for(let z=0;z<ge;z++){let F=ee[z];he(F[2]+J,F[1]+J,F[0]+J)}ie=h+m*2,J=X*ie;for(let z=0;z<ge;z++){let F=ee[z];he(F[0]+J,F[1]+J,F[2]+J)}}else{for(let ie=0;ie<ge;ie++){let J=ee[ie];he(J[2],J[1],J[0])}for(let ie=0;ie<ge;ie++){let J=ee[ie];he(J[0]+X*h,J[1]+X*h,J[2]+X*h)}}n.addGroup($,r.length/3-$,0)}function Ie(){let $=r.length/3,ie=0;_e(V,ie),ie+=V.length;for(let J=0,z=A.length;J<z;J++){let F=A[J];_e(F,ie),ie+=F.length}n.addGroup($,r.length/3-$,1)}function _e($,ie){let J=$.length;for(;--J>=0;){let z=J,F=J-1;F<0&&(F=$.length-1);for(let w=0,S=h+m*2;w<S;w++){let k=X*w,q=X*(w+1),K=ie+z+k,te=ie+F+k,me=ie+F+q,ue=ie+z+q;U(K,te,me,ue)}}}function ke($,ie,J){l.push($),l.push(ie),l.push(J)}function he($,ie,J){R($),R(ie),R(J);let z=r.length/3,F=y.generateTopUV(n,r,z-3,z-2,z-1);fe(F[0]),fe(F[1]),fe(F[2])}function U($,ie,J,z){R($),R(ie),R(z),R(ie),R(J),R(z);let F=r.length/3,w=y.generateSideWallUV(n,r,F-6,F-3,F-2,F-1);fe(w[0]),fe(w[1]),fe(w[3]),fe(w[1]),fe(w[2]),fe(w[3])}function R($){r.push(l[$*3+0]),r.push(l[$*3+1]),r.push(l[$*3+2])}function fe($){s.push($.x),s.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Cl[r.type]().fromJSON(r)),new i(n,e.options)}},vx={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new de(s,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(f,1-g),new de(x,1-d)]:[new de(a,1-l),new de(h,1-u),new de(p,1-g),new de(m,1-d)]}};function yx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Dr=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rt=class i extends it{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let v=0;v<c;v++){let _=v*u-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let v=y+c*d,_=y+c*(d+1),E=y+1+c*(d+1),T=y+1+c*d;p.push(v,_,T),p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var un=class i extends it{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],v=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(r+T*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-v),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let v=h[d][y+1],_=h[d][y],E=h[d+1][y],T=h[d+1][y+1];(d!==0||o>0)&&p.push(v,_,T),(d!==n-1||l<Math.PI)&&p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qt=class i extends it{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,y=(r+1)*p+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qo=class i extends it{constructor(e=new Go(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new de,h=new N,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(p,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),d()}function m(v){h=e.getPointAt(v/t,h);let _=o.normals[v],E=o.binormals[v];for(let T=0;T<=r;T++){let L=T/r*Math.PI*2,P=Math.sin(L),M=-Math.cos(L);l.x=M*_.x+P*E.x,l.y=M*_.y+P*E.y,l.z=M*_.z+P*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=t;v++)for(let _=1;_<=r;_++){let E=(r+1)*(v-1)+(_-1),T=(r+1)*v+(_-1),L=(r+1)*v+_,P=(r+1)*(v-1)+_;g.push(E,T,P),g.push(T,L,P)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=r;_++)c.x=v/t,c.y=_/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ct=class extends Kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nr=class extends Kt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pl=class extends Kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends Kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bx(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Gf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function qp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Ri=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends Ri{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:s=e,a=2*t-n;break;case Xh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:o=e,l=2*n-t;break;case Xh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==a;++E)s[E]=d*o[h+E]+y*o[c+E]+v*o[l+E]+_*o[u+E];return s}},Nl=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Ul=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pl(t,this.TimeBufferType),this.values=pl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pl(e.times,Array),values:pl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&_x(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ml,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Mr;var Ci=class extends fn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=br;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};ea.prototype.ValueTypeName="color";var Qn=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};Qn.prototype.ValueTypeName="number";var kl=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(s,0,o,c-a,o,c,l);return s}},ei=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};ei.prototype.ValueTypeName="quaternion";ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends fn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=br;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};ti.prototype.ValueTypeName="vector";var ta=class{constructor(e="",t=-1,n=[],r=wp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Sn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Sx(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(fn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=bx(l);l=Gf(l,1,h),c=Gf(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Qn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,x){if(p.length!==0){let m=[],d=[];qp(p,m,d,g),m.length!==0&&x.push(new u(f,m,d))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(let x in p){let m=[],d=[];for(let y=0;y!==f[g].morphTargets.length;++y){let v=f[g];m.push(v.time),d.push(v.morphTarget===x?1:0)}r.push(new Qn(".morphTargetInfluence["+x+"]",m,d))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(ti,p+".position",f,"pos",r),n(ei,p+".quaternion",f,"rot",r),n(ti,p+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Mx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qn;case"vector":case"vector2":case"vector3":case"vector4":return ti;case"color":return ea;case"quaternion":return ei;case"bool":case"boolean":return Ci;case"string":return Ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Sx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mx(i.type);if(i.times===void 0){let t=[],n=[];qp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Yp=new Fl,ni=class{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},jh=class extends Error{constructor(e,t){super(e),this.response=t}},Ps=class extends ni{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=wi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:r});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=bi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(d){y();function y(){u.read().then(({done:v,value:_})=>{if(v)d.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let T=0,L=h.length;T<L;T++){let P=h[T];P.onProgress&&P.onProgress(E)}d.enqueue(_),y()}},v=>{d.error(v)})}}});return new Response(m)}else throw new jh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{wi.add(e,c);let h=bi[e];delete bi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ol=class extends ni{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=wi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Ms("img");function l(){h(),wi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ot=class extends ni{constructor(e){super(e)}load(e,t,n,r){let s=new Pt,o=new Ol(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ur=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},na=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zh=new Xe,Wf=new N,Xf=new N,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jh=class extends ia{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Sr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ra=class extends Ur{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qf=new Xe,_o=new N,Hh=new N,Qh=class extends ia{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),r.makeTranslation(-_o.x,-_o.y,-_o.z),qf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf)}},Vn=class extends Ur{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vn=class extends Do{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends ia{constructor(){super(new vn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var oa=class extends ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=wi.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),wi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});wi.add(e,l),s.manager.itemStart(e)}};var Bl=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Su="\\[\\]\\.:\\/",wx=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",Tx="[^"+Su.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",wu),Ex=/(WCOD+)?/.source.replace("WCOD",Tx),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Ix=new RegExp("^"+Ax+Ex+Rx+Cx+"$"),Px=["material","materials","bones","map"],tu=class{constructor(e,t,n){let r=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wx,"")}static parseTrackName(e){let t=Ix.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Px.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=tu;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kb=new Float32Array(1);function Tu(i,e,t,n){let r=Lx(n);switch(t){case hu:return i*e;case du:return i*e;case fu:return i*e*2;case Ql:return i*e/r.components*r.byteLength;case ec:return i*e/r.components*r.byteLength;case pu:return i*e*2/r.components*r.byteLength;case tc:return i*e*2/r.components*r.byteLength;case uu:return i*e*3/r.components*r.byteLength;case rn:return i*e*4/r.components*r.byteLength;case nc:return i*e*4/r.components*r.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case ic:case sc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case da:case wc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mu:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ec:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lx(i){switch(i){case ri:case au:return{byteLength:1,components:1};case Ns:case lu:case Ui:return{byteLength:2,components:1};case jl:case Jl:return{byteLength:2,components:4};case nr:case Kl:case Tn:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function xm(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Nx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$x=`#ifdef USE_IRIDESCENCE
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
#endif`,Zx=`#ifdef USE_BUMPMAP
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rv=`#define PI 3.141592653589793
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
} // validated`,sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ov=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fv=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Ev=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lv=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Dv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Nv=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,My=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cy=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vy=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,Gy=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yy=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$y=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Zy=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Ky=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,jy=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Jy=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,Qy=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,e1=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,t1=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n1=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,i1=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,r1=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,s1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,o1=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,a1=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,l1=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,c1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,h1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,u1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,f1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,je={alphahash_fragment:Ux,alphahash_pars_fragment:kx,alphamap_fragment:Fx,alphamap_pars_fragment:Ox,alphatest_fragment:Bx,alphatest_pars_fragment:zx,aomap_fragment:Hx,aomap_pars_fragment:Vx,batching_pars_vertex:Gx,batching_vertex:Wx,begin_vertex:Xx,beginnormal_vertex:qx,bsdfs:Yx,iridescence_fragment:$x,bumpmap_pars_fragment:Zx,clipping_planes_fragment:Kx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:Jx,clipping_planes_vertex:Qx,color_fragment:ev,color_pars_fragment:tv,color_pars_vertex:nv,color_vertex:iv,common:rv,cube_uv_reflection_fragment:sv,defaultnormal_vertex:ov,displacementmap_pars_vertex:av,displacementmap_vertex:lv,emissivemap_fragment:cv,emissivemap_pars_fragment:hv,colorspace_fragment:uv,colorspace_pars_fragment:dv,envmap_fragment:fv,envmap_common_pars_fragment:pv,envmap_pars_fragment:mv,envmap_pars_vertex:gv,envmap_physical_pars_fragment:Ev,envmap_vertex:xv,fog_vertex:vv,fog_pars_vertex:yv,fog_fragment:_v,fog_pars_fragment:bv,gradientmap_pars_fragment:Mv,lightmap_pars_fragment:Sv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Tv,lights_pars_begin:Av,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Pv,lights_physical_fragment:Lv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Nv,lights_fragment_maps:Uv,lights_fragment_end:kv,logdepthbuf_fragment:Fv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:Bv,logdepthbuf_vertex:zv,map_fragment:Hv,map_pars_fragment:Vv,map_particle_fragment:Gv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Yv,morphcolor_vertex:$v,morphnormal_vertex:Zv,morphtarget_pars_vertex:Kv,morphtarget_vertex:jv,normal_fragment_begin:Jv,normal_fragment_maps:Qv,normal_pars_fragment:ey,normal_pars_vertex:ty,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:ry,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ay,opaque_fragment:ly,packing:cy,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:dy,dithering_pars_fragment:fy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:xy,shadowmap_vertex:vy,shadowmask_pars_fragment:yy,skinbase_vertex:_y,skinning_pars_vertex:by,skinning_vertex:My,skinnormal_vertex:Sy,specularmap_fragment:wy,specularmap_pars_fragment:Ty,tonemapping_fragment:Ay,tonemapping_pars_fragment:Ey,transmission_fragment:Ry,transmission_pars_fragment:Cy,uv_pars_fragment:Iy,uv_pars_vertex:Py,uv_vertex:Ly,worldpos_vertex:Dy,background_vert:Ny,background_frag:Uy,backgroundCube_vert:ky,backgroundCube_frag:Fy,cube_vert:Oy,cube_frag:By,depth_vert:zy,depth_frag:Hy,distanceRGBA_vert:Vy,distanceRGBA_frag:Gy,equirect_vert:Wy,equirect_frag:Xy,linedashed_vert:qy,linedashed_frag:Yy,meshbasic_vert:$y,meshbasic_frag:Zy,meshlambert_vert:Ky,meshlambert_frag:jy,meshmatcap_vert:Jy,meshmatcap_frag:Qy,meshnormal_vert:e1,meshnormal_frag:t1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:r1,meshphysical_frag:s1,meshtoon_vert:o1,meshtoon_frag:a1,points_vert:l1,points_frag:c1,shadow_vert:h1,shadow_frag:u1,sprite_vert:d1,sprite_frag:f1},we={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},oi={basic:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:jt([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:jt([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:jt([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:jt([we.common,we.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:jt([we.lights,we.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};oi.physical={uniforms:jt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ic={r:0,b:0,g:0},zr=new hn,p1=new Xe;function m1(i,e,t,n,r,s,o){let a=new De(0),l=s===!0?0:1,c,h,u=null,f=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,E=g(v);E===null?d(a,l):E&&E.isColor&&(d(E,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===aa)?(h===void 0&&(h=new Ge(new Xt(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Br(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),zr.copy(_.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(zr)),h.material.toneMapped=nt.getTransfer(E.colorSpace)!==pt,(u!==E||f!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ge(new Rt(2,2),new Lt({name:"BackgroundMaterial",uniforms:Br(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(E.colorSpace)!==pt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,_){v.getRGB(Ic,bu(i)),n.buffers.color.setClear(Ic.r,Ic.g,Ic.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:x,addToRenderList:m,dispose:y}}function g1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(b,A,I,D,B){let V=!1,H=u(D,I,A);s!==H&&(s=H,c(s.object)),V=p(b,D,I,B),V&&g(b,D,I,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(b,A,I,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,A,I){let D=I.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let V=B[A.id];V===void 0&&(V={},B[A.id]=V);let H=V[D];return H===void 0&&(H=f(l()),V[D]=H),H}function f(b){let A=[],I=[],D=[];for(let B=0;B<t;B++)A[B]=0,I[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:D,object:b,attributes:{},index:null}}function p(b,A,I,D){let B=s.attributes,V=A.attributes,H=0,X=I.getAttributes();for(let O in X)if(X[O].location>=0){let Q=B[O],ne=V[O];if(ne===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function g(b,A,I,D){let B={},V=A.attributes,H=0,X=I.getAttributes();for(let O in X)if(X[O].location>=0){let Q=V[O];Q===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),B[O]=ne,H++}s.attributes=B,s.attributesNum=H,s.index=D}function x(){let b=s.newAttributes;for(let A=0,I=b.length;A<I;A++)b[A]=0}function m(b){d(b,0)}function d(b,A){let I=s.newAttributes,D=s.enabledAttributes,B=s.attributeDivisors;I[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),B[b]!==A&&(i.vertexAttribDivisor(b,A),B[b]=A)}function y(){let b=s.newAttributes,A=s.enabledAttributes;for(let I=0,D=A.length;I<D;I++)A[I]!==b[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function v(b,A,I,D,B,V,H){H===!0?i.vertexAttribIPointer(b,A,I,B,V):i.vertexAttribPointer(b,A,I,D,B,V)}function _(b,A,I,D){x();let B=D.attributes,V=I.getAttributes(),H=A.defaultAttributeValues;for(let X in V){let O=V[X];if(O.location>=0){let j=B[X];if(j===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let Q=j.normalized,ne=j.itemSize,pe=e.get(j);if(pe===void 0)continue;let ve=pe.buffer,G=pe.type,ee=pe.bytesPerElement,ge=G===i.INT||G===i.UNSIGNED_INT||j.gpuType===Kl;if(j.isInterleavedBufferAttribute){let ae=j.data,be=ae.stride,Ie=j.offset;if(ae.isInstancedInterleavedBuffer){for(let _e=0;_e<O.locationSize;_e++)d(O.location+_e,ae.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let _e=0;_e<O.locationSize;_e++)m(O.location+_e);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let _e=0;_e<O.locationSize;_e++)v(O.location+_e,ne/O.locationSize,G,Q,be*ee,(Ie+ne/O.locationSize*_e)*ee,ge)}else{if(j.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)d(O.location+ae,j.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ae=0;ae<O.locationSize;ae++)m(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let ae=0;ae<O.locationSize;ae++)v(O.location+ae,ne/O.locationSize,G,Q,ne*ee,ne/O.locationSize*ae*ee,ge)}}else if(H!==void 0){let Q=H[X];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}y()}function E(){P();for(let b in n){let A=n[b];for(let I in A){let D=A[I];for(let B in D)h(D[B].object),delete D[B];delete A[I]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let I in A){let D=A[I];for(let B in D)h(D[B].object),delete D[B];delete A[I]}delete n[b.id]}function L(b){for(let A in n){let I=n[A];if(I[b.id]===void 0)continue;let D=I[b.id];for(let B in D)h(D[B].object),delete D[B];delete I[b.id]}}function P(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function x1(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function v1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==rn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let P=L===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ri&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Tn&&!P)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function y1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Zn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,v=y*4,_=d.clippingState||null;l.value=_,_=h(g,f,v,p);for(let E=0;E!==v;++E)_[E]=t[E];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function _1(i){let e=new WeakMap;function t(o,a){return a===Ls?o.mapping=kr:a===$l&&(o.mapping=Fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ls||a===$l)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Bs=4,$p=[.125,.215,.35,.446,.526,.582],Gr=20,Au=new vn,Zp=new De,Eu=null,Ru=0,Cu=0,Iu=!1,Vr=(1+Math.sqrt(5))/2,Os=1/Vr,Kp=[new N(-Vr,Os,0),new N(Vr,Os,0),new N(-Os,0,Vr),new N(Os,0,Vr),new N(0,Vr,-Os),new N(0,Vr,Os),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],b1=new N,Hs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=b1}=s;Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eu,Ru,Cu),this._renderer.xr.enabled=Iu,e.scissorTest=!1,Pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Ui,format:rn,colorSpace:Gt,depthBuffer:!1},r=jp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(s)),this._blurMaterial=S1(s,e,t)}return r}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,n,r,s){let l=new Et(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Zp),u.toneMapping=Ni,u.autoClear=!1;let g=new rt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),x=new Ge(new Xt,g),m=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,m=!0):(g.color.copy(Zp),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let _=this._cubeSize;Pc(r,v*_,y>2?_:0,_,_),u.setRenderTarget(r),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===kr||e.mapping===Fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Pc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Au)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kp[(r-s-1)%Kp.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Gr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Gr;m>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gr}`);let d=[],y=0;for(let L=0;L<Gr;++L){let P=L/x,M=Math.exp(-P*P/2);d.push(M),L===0?y+=M:L<m&&(y+=2*M)}for(let L=0;L<d.length;L++)d[L]=d[L]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[r],E=3*_*(r>v-Bs?r-v+Bs:0),T=4*(this._cubeSize-_);Pc(t,E,T,3*_,2*_),l.setRenderTarget(t),l.render(u,Au)}};function M1(i){let e=[],t=[],n=[],r=i,s=i-Bs+1+$p.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Bs?l=$p[o-i+Bs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let T=0;T<p;T++){let L=T%3*2/3-1,P=T>2?0:-1,M=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];y.set(M,x*g*T),v.set(f,m*g*T);let b=[T,T,T,T,T,T];_.set(b,d*g*T)}let E=new it;E.setAttribute("position",new wt(y,x)),E.setAttribute("uv",new wt(v,m)),E.setAttribute("faceIndex",new wt(_,d)),e.push(E),r>Bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jp(i,e,t){let n=new an(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function S1(i,e,t){let n=new Float32Array(Gr),r=new N(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Jp(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Qp(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ls||l===$l,h=l===kr||l===Fr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Hs(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Hs(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function T1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&pa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function A1(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let E=y[v+0],T=y[v+1],L=y[v+2];f.push(E,T,T,L,L,E)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let E=v+0,T=v+1,L=v+2;f.push(E,T,T,L,L,E)}}else return;let m=new(_u(f)?Lo:Po)(f,1);m.version=x;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function E1(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function R1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function C1(i,e,t){let n=new WeakMap,r=new at;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*E*4*u),L=new Ro(T,_,E,u);L.type=Tn,L.needsUpdate=!0;let P=v*4;for(let b=0;b<u;b++){let A=m[b],I=d[b],D=y[b],B=_*E*4*b;for(let V=0;V<A.count;V++){let H=V*P;p===!0&&(r.fromBufferAttribute(A,V),T[B+H+0]=r.x,T[B+H+1]=r.y,T[B+H+2]=r.z,T[B+H+3]=0),g===!0&&(r.fromBufferAttribute(I,V),T[B+H+4]=r.x,T[B+H+5]=r.y,T[B+H+6]=r.z,T[B+H+7]=0),x===!0&&(r.fromBufferAttribute(D,V),T[B+H+8]=r.x,T[B+H+9]=r.y,T[B+H+10]=r.z,T[B+H+11]=D.itemSize===4?r.w:1)}}f={count:u,texture:L,size:new de(_,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function I1(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var vm=new Pt,em=new Pr(1,1),ym=new Ro,_m=new bl,bm=new No,tm=[],nm=[],im=new Float32Array(16),rm=new Float32Array(9),sm=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=tm[r];if(s===void 0&&(s=new Float32Array(r),tm[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dc(i,e){let t=nm[e];t===void 0&&(t=new Int32Array(e),nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;sm.set(n),i.uniformMatrix2fv(this.addr,!1,sm),Nt(t,n)}}function k1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;rm.set(n),i.uniformMatrix3fv(this.addr,!1,rm),Nt(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;im.set(n),i.uniformMatrix4fv(this.addr,!1,im),Nt(t,n)}}function O1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(em.compareFunction=xu,s=em):s=vm,t.setTexture2D(e||s,r)}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_m,r)}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bm,r)}function Z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ym,r)}function K1(i){switch(i){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return k1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return G1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return Z1}}function j1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Q1(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function e_(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function t_(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n_(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i_(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function o_(i,e){i.uniform3iv(this.addr,e)}function a_(i,e){i.uniform4iv(this.addr,e)}function l_(i,e){i.uniform1uiv(this.addr,e)}function c_(i,e){i.uniform2uiv(this.addr,e)}function h_(i,e){i.uniform3uiv(this.addr,e)}function u_(i,e){i.uniform4uiv(this.addr,e)}function d_(i,e,t){let n=this.cache,r=e.length,s=Dc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||vm,s[o])}function f_(i,e,t){let n=this.cache,r=e.length,s=Dc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_m,s[o])}function p_(i,e,t){let n=this.cache,r=e.length,s=Dc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bm,s[o])}function m_(i,e,t){let n=this.cache,r=e.length,s=Dc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ym,s[o])}function g_(i){switch(i){case 5126:return j1;case 35664:return J1;case 35665:return Q1;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return r_;case 35667:case 35671:return s_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}},Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function om(i,e){i.seq.push(e),i.map[e.id]=e}function x_(i,e,t){let n=i.name,r=n.length;for(Pu.lastIndex=0;;){let s=Pu.exec(n),o=Pu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){om(t,c===void 0?new Lu(a,i,e):new Du(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Nu(a),om(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);x_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function am(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var v_=37297,y_=0;function __(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var lm=new Ye;function b_(i){nt._getMatrix(lm,nt.workingColorSpace,i);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Ao:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+__(i.getShaderSource(e),o)}else return r}function M_(i,e){let t=b_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function S_(i,e){let t;switch(e){case gp:t="Linear";break;case xp:t="Reinhard";break;case vp:t="Cineon";break;case yp:t="ACESFilmic";break;case bp:t="AgX";break;case Mp:t="Neutral";break;case _p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new N;function w_(){nt.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function A_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ma(i){return i!==""}function hm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function um(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(R_,I_)}var C_=new Map;function I_(i,e){let t=je[e];if(t===void 0){let n=C_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(i){return i.replace(P_,L_)}function L_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function N_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kr:case Fr:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fr&&(e="ENVMAP_MODE_REFRACTION"),e}function k_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yl:e="ENVMAP_BLENDING_MULTIPLY";break;case pp:e="ENVMAP_BLENDING_MIX";break;case mp:e="ENVMAP_BLENDING_ADD";break}return e}function F_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function O_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D_(t),c=N_(t),h=U_(t),u=k_(t),f=F_(t),p=T_(t),g=A_(s),x=r.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),d.length>0&&(d+=`
`)):(m=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),d=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?je.tonemapping_pars_fragment:"",t.toneMapping!==Ni?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),w_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=Uu(o),o=hm(o,t),o=um(o,t),a=Uu(a),a=hm(a,t),a=um(a,t),o=dm(o),a=dm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+m+o,_=y+d+a,E=am(r,r.VERTEX_SHADER,v),T=am(r,r.FRAGMENT_SHADER,_);r.attachShader(x,E),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(A){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(x).trim(),D=r.getShaderInfoLog(E).trim(),B=r.getShaderInfoLog(T).trim(),V=!0,H=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,T);else{let X=cm(r,E,"vertex"),O=cm(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+X+`
`+O)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||B==="")&&(H=!1);H&&(A.diagnostics={runnable:V,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:d}})}r.deleteShader(E),r.deleteShader(T),P=new zs(r,x),M=E_(r,x)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,v_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var B_=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function z_(i,e,t,n,r,s,o){let a=new Co,l=new ku,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,A,I,D){let B=I.fog,V=D.geometry,H=M.isMeshStandardMaterial?I.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),O=X&&X.mapping===aa?X.image.height:null,j=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=Q!==void 0?Q.length:0,pe=0;V.morphAttributes.position!==void 0&&(pe=1),V.morphAttributes.normal!==void 0&&(pe=2),V.morphAttributes.color!==void 0&&(pe=3);let ve,G,ee,ge;if(j){let ut=oi[j];ve=ut.vertexShader,G=ut.fragmentShader}else ve=M.vertexShader,G=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),ge=l.getFragmentShaderID(M);let ae=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,ke=!!M.map,he=!!M.matcap,U=!!X,R=!!M.aoMap,fe=!!M.lightMap,$=!!M.bumpMap,ie=!!M.normalMap,J=!!M.displacementMap,z=!!M.emissiveMap,F=!!M.metalnessMap,w=!!M.roughnessMap,S=M.anisotropy>0,k=M.clearcoat>0,q=M.dispersion>0,K=M.iridescence>0,te=M.sheen>0,me=M.transmission>0,ue=S&&!!M.anisotropyMap,ye=k&&!!M.clearcoatMap,ze=k&&!!M.clearcoatNormalMap,le=k&&!!M.clearcoatRoughnessMap,Me=K&&!!M.iridescenceMap,Le=K&&!!M.iridescenceThicknessMap,Ue=te&&!!M.sheenColorMap,Te=te&&!!M.sheenRoughnessMap,Ke=!!M.specularMap,He=!!M.specularColorMap,tt=!!M.specularIntensityMap,W=me&&!!M.transmissionMap,Se=me&&!!M.thicknessMap,oe=!!M.gradientMap,ce=!!M.alphaMap,Re=M.alphaTest>0,Ee=!!M.alphaHash,$e=!!M.extensions,Mt=Ni;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Yt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:ve,fragmentShader:G,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Gt,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:he,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:O,aoMap:R,lightMap:fe,bumpMap:$,normalMap:ie,displacementMap:f&&J,emissiveMap:z,normalMapObjectSpace:ie&&M.normalMapType===Ep,normalMapTangentSpace:ie&&M.normalMapType===Cc,metalnessMap:F,roughnessMap:w,anisotropy:S,anisotropyMap:ue,clearcoat:k,clearcoatMap:ye,clearcoatNormalMap:ze,clearcoatRoughnessMap:le,dispersion:q,iridescence:K,iridescenceMap:Me,iridescenceThicknessMap:Le,sheen:te,sheenColorMap:Ue,sheenRoughnessMap:Te,specularMap:Ke,specularColorMap:He,specularIntensityMap:tt,transmission:me,transmissionMap:W,thicknessMap:Se,gradientMap:oe,opaque:M.transparent===!1&&M.blending===yr&&M.alphaToCoverage===!1,alphaMap:ce,alphaTest:Re,alphaHash:Ee,combine:M.combine,mapUv:ke&&x(M.map.channel),aoMapUv:R&&x(M.aoMap.channel),lightMapUv:fe&&x(M.lightMap.channel),bumpMapUv:$&&x(M.bumpMap.channel),normalMapUv:ie&&x(M.normalMap.channel),displacementMapUv:J&&x(M.displacementMap.channel),emissiveMapUv:z&&x(M.emissiveMap.channel),metalnessMapUv:F&&x(M.metalnessMap.channel),roughnessMapUv:w&&x(M.roughnessMap.channel),anisotropyMapUv:ue&&x(M.anisotropyMap.channel),clearcoatMapUv:ye&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ze&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(M.sheenRoughnessMap.channel),specularMapUv:Ke&&x(M.specularMap.channel),specularColorMapUv:He&&x(M.specularColorMap.channel),specularIntensityMapUv:tt&&x(M.specularIntensityMap.channel),transmissionMapUv:W&&x(M.transmissionMap.channel),thicknessMapUv:Se&&x(M.thicknessMap.channel),alphaMapUv:ce&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ie||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(ke||ce),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:z&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bt,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$e&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&M.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)b.push(A),b.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],A;if(b){let I=oi[b];A=zp.clone(I.uniforms)}else A=M.uniforms;return A}function E(M,b){let A;for(let I=0,D=h.length;I<D;I++){let B=h[I];if(B.cacheKey===b){A=B,++A.usedTimes;break}}return A===void 0&&(A=new O_(i,b,M,s),h.push(A)),A}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function L(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:L,programs:h,dispose:P}}function H_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function V_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||V_),n.length>1&&n.sort(f||pm),r.length>1&&r.sort(f||pm)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function G_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new mm,i.set(n,[o])):r>=s.length?(o=new mm,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new De};break;case"SpotLight":t={position:new N,direction:new N,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $_(i){let e=new W_,t=X_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let r=new N,s=new Xe,o=new Xe;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,v=0,_=0,E=0,T=0,L=0;c.sort(Y_);for(let M=0,b=c.length;M<b;M++){let A=c[M],I=A.color,D=A.intensity,B=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],D);L++}else if(A.isDirectionalLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,O=t.get(A);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=A.shadow.matrix,y++}n.directional[p]=H,p++}else if(A.isSpotLight){let H=e.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(I).multiplyScalar(D),H.distance=B,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[x]=H;let X=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,X.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,A.castShadow){let O=t.get(A);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=V,_++}x++}else if(A.isRectAreaLight){let H=e.get(A);H.color.copy(I).multiplyScalar(D),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=H,m++}else if(A.isPointLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let X=A.shadow,O=t.get(A);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=H,g++}else if(A.isHemisphereLight){let H=e.get(A);H.skyColor.copy(A.color).multiplyScalar(D),H.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=L,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=L,n.version=q_++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let v=c[d];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function gm(i){let e=new $_(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Z_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new gm(i),e.set(r,[a])):s>=o.length?(a=new gm(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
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
}`;function J_(i,e,t){let n=new As,r=new de,s=new de,o=new at,a=new Pl({depthPacking:Ap}),l=new Ll,c={},h=t.maxTextureSize,u={[zn]:Bt,[Bt]:zn,[bt]:bt},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:K_,fragmentShader:j_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let d=this.type;this.render=function(T,L,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Li),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=d!==ii&&this.type===ii,B=d===ii&&this.type!==ii;for(let V=0,H=T.length;V<H;V++){let X=T[V],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let j=O.getFrameExtents();if(r.multiply(j),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,O.mapSize.y=s.y)),O.map===null||D===!0||B===!0){let ne=this.type!==ii?{minFilter:Vt,magFilter:Vt}:{};O.map!==null&&O.map.dispose(),O.map=new an(r.x,r.y,ne),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let Q=O.getViewportCount();for(let ne=0;ne<Q;ne++){let pe=O.getViewport(ne);o.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),I.viewport(o),O.updateMatrices(X,ne),n=O.getFrustum(),_(L,P,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===ii&&y(O,P),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,A)};function y(T,L){let P=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new an(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(L,null,P,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(L,null,P,p,x,null)}function v(T,L,P,M){let b=null,A=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)b=A;else if(b=P.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let I=b.uuid,D=L.uuid,B=c[I];B===void 0&&(B={},c[I]=B);let V=B[D];V===void 0&&(V=b.clone(),B[D]=V,L.addEventListener("dispose",E)),b=V}if(b.visible=L.visible,b.wireframe=L.wireframe,M===ii?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:u[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=P}return b}function _(T,L,P,M,b){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let D=e.update(T),B=T.material;if(Array.isArray(B)){let V=D.groups;for(let H=0,X=V.length;H<X;H++){let O=V[H],j=B[O.materialIndex];if(j&&j.visible){let Q=v(T,j,M,b);T.onBeforeShadow(i,T,L,P,D,Q,O),i.renderBufferDirect(P,null,D,Q,T,O),T.onAfterShadow(i,T,L,P,D,Q,O)}}}else if(B.visible){let V=v(T,B,M,b);T.onBeforeShadow(i,T,L,P,D,V,null),i.renderBufferDirect(P,null,D,V,T,null),T.onAfterShadow(i,T,L,P,D,V,null)}}let I=T.children;for(let D=0,B=I.length;D<B;D++)_(I[D],L,P,M,b)}function E(T){T.target.removeEventListener("dispose",E);for(let P in c){let M=c[P],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Q_={[zl]:Hl,[Vl]:Xl,[Gl]:ql,[_r]:Wl,[Hl]:zl,[Xl]:Vl,[ql]:Gl,[Wl]:_r};function eb(i,e){function t(){let W=!1,Se=new at,oe=null,ce=new at(0,0,0,0);return{setMask:function(Re){oe!==Re&&!W&&(i.colorMask(Re,Re,Re,Re),oe=Re)},setLocked:function(Re){W=Re},setClear:function(Re,Ee,$e,Mt,Yt){Yt===!0&&(Re*=Mt,Ee*=Mt,$e*=Mt),Se.set(Re,Ee,$e,Mt),ce.equals(Se)===!1&&(i.clearColor(Re,Ee,$e,Mt),ce.copy(Se))},reset:function(){W=!1,oe=null,ce.set(-1,0,0,0)}}}function n(){let W=!1,Se=!1,oe=null,ce=null,Re=null;return{setReversed:function(Ee){if(Se!==Ee){let $e=e.get("EXT_clip_control");Ee?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Se=Ee;let Mt=Re;Re=null,this.setClear(Mt)}},getReversed:function(){return Se},setTest:function(Ee){Ee?ae(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Ee){oe!==Ee&&!W&&(i.depthMask(Ee),oe=Ee)},setFunc:function(Ee){if(Se&&(Ee=Q_[Ee]),ce!==Ee){switch(Ee){case zl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Wl:i.depthFunc(i.GEQUAL);break;case Xl:i.depthFunc(i.GREATER);break;case ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ee}},setLocked:function(Ee){W=Ee},setClear:function(Ee){Re!==Ee&&(Se&&(Ee=1-Ee),i.clearDepth(Ee),Re=Ee)},reset:function(){W=!1,oe=null,ce=null,Re=null,Se=!1}}}function r(){let W=!1,Se=null,oe=null,ce=null,Re=null,Ee=null,$e=null,Mt=null,Yt=null;return{setTest:function(ut){W||(ut?ae(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ut){Se!==ut&&!W&&(i.stencilMask(ut),Se=ut)},setFunc:function(ut,Nn,mi){(oe!==ut||ce!==Nn||Re!==mi)&&(i.stencilFunc(ut,Nn,mi),oe=ut,ce=Nn,Re=mi)},setOp:function(ut,Nn,mi){(Ee!==ut||$e!==Nn||Mt!==mi)&&(i.stencilOp(ut,Nn,mi),Ee=ut,$e=Nn,Mt=mi)},setLocked:function(ut){W=ut},setClear:function(ut){Yt!==ut&&(i.clearStencil(ut),Yt=ut)},reset:function(){W=!1,Se=null,oe=null,ce=null,Re=null,Ee=null,$e=null,Mt=null,Yt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,v=null,_=null,E=null,T=null,L=new De(0,0,0),P=0,M=!1,b=null,A=null,I=null,D=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,X=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=X>=2);let j=null,Q={},ne=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ve=new at().fromArray(ne),G=new at().fromArray(pe);function ee(W,Se,oe,ce){let Re=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(W,Ee),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<oe;$e++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(Se+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Ee}let ge={};ge[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(_r),$(!1),ie(nu),ae(i.CULL_FACE),R(Li);function ae(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function be(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Ie(W,Se){return u[W]!==Se?(i.bindFramebuffer(W,Se),u[W]=Se,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function _e(W,Se){let oe=p,ce=!1;if(W){oe=f.get(Se),oe===void 0&&(oe=[],f.set(Se,oe));let Re=W.textures;if(oe.length!==Re.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,$e=Re.length;Ee<$e;Ee++)oe[Ee]=i.COLOR_ATTACHMENT0+Ee;oe.length=Re.length,ce=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ce=!0);ce&&i.drawBuffers(oe)}function ke(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let he={[Ki]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};he[Qf]=i.MIN,he[ep]=i.MAX;let U={[tp]:i.ZERO,[np]:i.ONE,[ip]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[sp]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function R(W,Se,oe,ce,Re,Ee,$e,Mt,Yt,ut){if(W===Li){x===!0&&(be(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),W!==Kf){if(W!==m||ut!==M){if((d!==Ki||_!==Ki)&&(i.blendEquation(i.FUNC_ADD),d=Ki,_=Ki),ut)switch(W){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,v=null,E=null,T=null,L.set(0,0,0),P=0,m=W,M=ut}return}Re=Re||Se,Ee=Ee||oe,$e=$e||ce,(Se!==d||Re!==_)&&(i.blendEquationSeparate(he[Se],he[Re]),d=Se,_=Re),(oe!==y||ce!==v||Ee!==E||$e!==T)&&(i.blendFuncSeparate(U[oe],U[ce],U[Ee],U[$e]),y=oe,v=ce,E=Ee,T=$e),(Mt.equals(L)===!1||Yt!==P)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Yt),L.copy(Mt),P=Yt),m=W,M=!1}function fe(W,Se){W.side===bt?be(i.CULL_FACE):ae(i.CULL_FACE);let oe=W.side===Bt;Se&&(oe=!oe),$(oe),W.blending===yr&&W.transparent===!1?R(Li):R(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let ce=W.stencilWrite;a.setTest(ce),ce&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),z(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(W){b!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),b=W)}function ie(W){W!==Yf?(ae(i.CULL_FACE),W!==A&&(W===nu?i.cullFace(i.BACK):W===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),A=W}function J(W){W!==I&&(H&&i.lineWidth(W),I=W)}function z(W,Se,oe){W?(ae(i.POLYGON_OFFSET_FILL),(D!==Se||B!==oe)&&(i.polygonOffset(Se,oe),D=Se,B=oe)):be(i.POLYGON_OFFSET_FILL)}function F(W){W?ae(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function w(W){W===void 0&&(W=i.TEXTURE0+V-1),j!==W&&(i.activeTexture(W),j=W)}function S(W,Se,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+V-1:oe=j);let ce=Q[oe];ce===void 0&&(ce={type:void 0,texture:void 0},Q[oe]=ce),(ce.type!==W||ce.texture!==Se)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(W,Se||ge[W]),ce.type=W,ce.texture=Se)}function k(){let W=Q[j];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function q(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(W){ve.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ve.copy(W))}function Te(W){G.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),G.copy(W))}function Ke(W,Se){let oe=c.get(Se);oe===void 0&&(oe=new WeakMap,c.set(Se,oe));let ce=oe.get(W);ce===void 0&&(ce=i.getUniformBlockIndex(Se,W.name),oe.set(W,ce))}function He(W,Se){let ce=c.get(Se).get(W);l.get(Se)!==ce&&(i.uniformBlockBinding(Se,ce,W.__bindingPointIndex),l.set(Se,ce))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,Q={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,v=null,_=null,E=null,T=null,L=new De(0,0,0),P=0,M=!1,b=null,A=null,I=null,D=null,B=null,ve.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:be,bindFramebuffer:Ie,drawBuffers:_e,useProgram:ke,setBlending:R,setMaterial:fe,setFlipSided:$,setCullFace:ie,setLineWidth:J,setPolygonOffset:z,setScissorTest:F,activeTexture:w,bindTexture:S,unbindTexture:k,compressedTexImage2D:q,compressedTexImage3D:K,texImage2D:Me,texImage3D:Le,updateUBOMapping:Ke,uniformBlockBinding:He,texStorage2D:ze,texStorage3D:le,texSubImage2D:te,texSubImage3D:me,compressedTexSubImage2D:ue,compressedTexSubImage3D:ye,scissor:Ue,viewport:Te,reset:tt}}function tb(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return p?new OffscreenCanvas(w,S):Ms("canvas")}function x(w,S,k){let q=1,K=F(w);if((K.width>k||K.height>k)&&(q=k/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let te=Math.floor(q*K.width),me=Math.floor(q*K.height);u===void 0&&(u=g(te,me));let ue=S?g(te,me):u;return ue.width=te,ue.height=me,ue.getContext("2d").drawImage(w,0,0,te,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+te+"x"+me+")."),ue}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,S,k,q,K=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let te=S;if(S===i.RED&&(k===i.FLOAT&&(te=i.R32F),k===i.HALF_FLOAT&&(te=i.R16F),k===i.UNSIGNED_BYTE&&(te=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.R8UI),k===i.UNSIGNED_SHORT&&(te=i.R16UI),k===i.UNSIGNED_INT&&(te=i.R32UI),k===i.BYTE&&(te=i.R8I),k===i.SHORT&&(te=i.R16I),k===i.INT&&(te=i.R32I)),S===i.RG&&(k===i.FLOAT&&(te=i.RG32F),k===i.HALF_FLOAT&&(te=i.RG16F),k===i.UNSIGNED_BYTE&&(te=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.RG8UI),k===i.UNSIGNED_SHORT&&(te=i.RG16UI),k===i.UNSIGNED_INT&&(te=i.RG32UI),k===i.BYTE&&(te=i.RG8I),k===i.SHORT&&(te=i.RG16I),k===i.INT&&(te=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.RGB8UI),k===i.UNSIGNED_SHORT&&(te=i.RGB16UI),k===i.UNSIGNED_INT&&(te=i.RGB32UI),k===i.BYTE&&(te=i.RGB8I),k===i.SHORT&&(te=i.RGB16I),k===i.INT&&(te=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),k===i.UNSIGNED_INT&&(te=i.RGBA32UI),k===i.BYTE&&(te=i.RGBA8I),k===i.SHORT&&(te=i.RGBA16I),k===i.INT&&(te=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),S===i.RGBA){let me=K?Ao:nt.getTransfer(q);k===i.FLOAT&&(te=i.RGBA32F),k===i.HALF_FLOAT&&(te=i.RGBA16F),k===i.UNSIGNED_BYTE&&(te=me===pt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(w,S){let k;return w?S===null||S===nr||S===Us?k=i.DEPTH24_STENCIL8:S===Tn?k=i.DEPTH32F_STENCIL8:S===Ns&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===nr||S===Us?k=i.DEPTH_COMPONENT24:S===Tn?k=i.DEPTH_COMPONENT32F:S===Ns&&(k=i.DEPTH_COMPONENT16),k}function E(w,S){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Vt&&w.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),P(S),S.isVideoTexture&&h.delete(S)}function L(w){let S=w.target;S.removeEventListener("dispose",L),b(S)}function P(w){let S=n.get(w);if(S.__webglInit===void 0)return;let k=w.source,q=f.get(k);if(q){let K=q[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(w),Object.keys(q).length===0&&f.delete(k)}n.remove(w)}function M(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let k=w.source,q=f.get(k);delete q[S.__cacheKey],o.memory.textures--}function b(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let K=0;K<S.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(S.__webglFramebuffer[q][K]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=w.textures;for(let q=0,K=k.length;q<K;q++){let te=n.get(k[q]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(k[q])}n.remove(w)}let A=0;function I(){A=0}function D(){let w=A;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),A+=1,w}function B(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function V(w,S){let k=n.get(w);if(w.isVideoTexture&&J(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,w,S);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function H(w,S){let k=n.get(w);if(w.version>0&&k.__version!==w.version){G(k,w,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function X(w,S){let k=n.get(w);if(w.version>0&&k.__version!==w.version){G(k,w,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function O(w,S){let k=n.get(w);if(w.version>0&&k.__version!==w.version){ee(k,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let j={[kt]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ji]:i.MIRRORED_REPEAT},Q={[Vt]:i.NEAREST,[Zl]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ds]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},ne={[Rp]:i.NEVER,[Np]:i.ALWAYS,[Cp]:i.LESS,[xu]:i.LEQUAL,[Ip]:i.EQUAL,[Dp]:i.GEQUAL,[Pp]:i.GREATER,[Lp]:i.NOTEQUAL};function pe(w,S){if(S.type===Tn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===nn||S.magFilter===Ds||S.magFilter===Or||S.magFilter===Gn||S.minFilter===nn||S.minFilter===Ds||S.minFilter===Or||S.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,j[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Q[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Q[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vt||S.minFilter!==Or&&S.minFilter!==Gn||S.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ve(w,S){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let q=S.source,K=f.get(q);K===void 0&&(K={},f.set(q,K));let te=B(S);if(te!==w.__cacheKey){K[te]===void 0&&(K[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),K[te].usedTimes++;let me=K[w.__cacheKey];me!==void 0&&(K[w.__cacheKey].usedTimes--,me.usedTimes===0&&M(S)),w.__cacheKey=te,w.__webglTexture=K[te].texture}return k}function G(w,S,k){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);let K=ve(w,S),te=S.source;t.bindTexture(q,w.__webglTexture,i.TEXTURE0+k);let me=n.get(te);if(te.version!==me.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let ue=nt.getPrimaries(nt.workingColorSpace),ye=S.colorSpace===ki?null:nt.getPrimaries(S.colorSpace),ze=S.colorSpace===ki||ue===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let le=x(S.image,!1,r.maxTextureSize);le=z(S,le);let Me=s.convert(S.format,S.colorSpace),Le=s.convert(S.type),Ue=v(S.internalFormat,Me,Le,S.colorSpace,S.isVideoTexture);pe(q,S);let Te,Ke=S.mipmaps,He=S.isVideoTexture!==!0,tt=me.__version===void 0||K===!0,W=te.dataReady,Se=E(S,le);if(S.isDepthTexture)Ue=_(S.format===ks,S.type),tt&&(He?t.texStorage2D(i.TEXTURE_2D,1,Ue,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Ue,le.width,le.height,0,Me,Le,null));else if(S.isDataTexture)if(Ke.length>0){He&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Ue,Ke[0].width,Ke[0].height);for(let oe=0,ce=Ke.length;oe<ce;oe++)Te=Ke[oe],He?W&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,Me,Le,Te.data):t.texImage2D(i.TEXTURE_2D,oe,Ue,Te.width,Te.height,0,Me,Le,Te.data);S.generateMipmaps=!1}else He?(tt&&t.texStorage2D(i.TEXTURE_2D,Se,Ue,le.width,le.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Me,Le,le.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,le.width,le.height,0,Me,Le,le.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){He&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ue,Ke[0].width,Ke[0].height,le.depth);for(let oe=0,ce=Ke.length;oe<ce;oe++)if(Te=Ke[oe],S.format!==rn)if(Me!==null)if(He){if(W)if(S.layerUpdates.size>0){let Re=Tu(Te.width,Te.height,S.format,S.type);for(let Ee of S.layerUpdates){let $e=Te.data.subarray(Ee*Re/Te.data.BYTES_PER_ELEMENT,(Ee+1)*Re/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ee,Te.width,Te.height,1,Me,$e)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Te.width,Te.height,le.depth,Me,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Ue,Te.width,Te.height,le.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Te.width,Te.height,le.depth,Me,Le,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Ue,Te.width,Te.height,le.depth,0,Me,Le,Te.data)}else{He&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Ue,Ke[0].width,Ke[0].height);for(let oe=0,ce=Ke.length;oe<ce;oe++)Te=Ke[oe],S.format!==rn?Me!==null?He?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,Me,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?W&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,Me,Le,Te.data):t.texImage2D(i.TEXTURE_2D,oe,Ue,Te.width,Te.height,0,Me,Le,Te.data)}else if(S.isDataArrayTexture)if(He){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ue,le.width,le.height,le.depth),W)if(S.layerUpdates.size>0){let oe=Tu(le.width,le.height,S.format,S.type);for(let ce of S.layerUpdates){let Re=le.data.subarray(ce*oe/le.data.BYTES_PER_ELEMENT,(ce+1)*oe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,le.width,le.height,1,Me,Le,Re)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,Le,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,le.width,le.height,le.depth,0,Me,Le,le.data);else if(S.isData3DTexture)He?(tt&&t.texStorage3D(i.TEXTURE_3D,Se,Ue,le.width,le.height,le.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,Le,le.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,le.width,le.height,le.depth,0,Me,Le,le.data);else if(S.isFramebufferTexture){if(tt)if(He)t.texStorage2D(i.TEXTURE_2D,Se,Ue,le.width,le.height);else{let oe=le.width,ce=le.height;for(let Re=0;Re<Se;Re++)t.texImage2D(i.TEXTURE_2D,Re,Ue,oe,ce,0,Me,Le,null),oe>>=1,ce>>=1}}else if(Ke.length>0){if(He&&tt){let oe=F(Ke[0]);t.texStorage2D(i.TEXTURE_2D,Se,Ue,oe.width,oe.height)}for(let oe=0,ce=Ke.length;oe<ce;oe++)Te=Ke[oe],He?W&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Me,Le,Te):t.texImage2D(i.TEXTURE_2D,oe,Ue,Me,Le,Te);S.generateMipmaps=!1}else if(He){if(tt){let oe=F(le);t.texStorage2D(i.TEXTURE_2D,Se,Ue,oe.width,oe.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Le,le)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Me,Le,le);m(S)&&d(q),me.__version=te.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ee(w,S,k){if(S.image.length!==6)return;let q=ve(w,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let te=n.get(K);if(K.version!==te.__version||q===!0){t.activeTexture(i.TEXTURE0+k);let me=nt.getPrimaries(nt.workingColorSpace),ue=S.colorSpace===ki?null:nt.getPrimaries(S.colorSpace),ye=S.colorSpace===ki||me===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ze=S.isCompressedTexture||S.image[0].isCompressedTexture,le=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let ce=0;ce<6;ce++)!ze&&!le?Me[ce]=x(S.image[ce],!0,r.maxCubemapSize):Me[ce]=le?S.image[ce].image:S.image[ce],Me[ce]=z(S,Me[ce]);let Le=Me[0],Ue=s.convert(S.format,S.colorSpace),Te=s.convert(S.type),Ke=v(S.internalFormat,Ue,Te,S.colorSpace),He=S.isVideoTexture!==!0,tt=te.__version===void 0||q===!0,W=K.dataReady,Se=E(S,Le);pe(i.TEXTURE_CUBE_MAP,S);let oe;if(ze){He&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ke,Le.width,Le.height);for(let ce=0;ce<6;ce++){oe=Me[ce].mipmaps;for(let Re=0;Re<oe.length;Re++){let Ee=oe[Re];S.format!==rn?Ue!==null?He?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,Ee.width,Ee.height,Ue,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,Ee.width,Ee.height,Ue,Te,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Ke,Ee.width,Ee.height,0,Ue,Te,Ee.data)}}}else{if(oe=S.mipmaps,He&&tt){oe.length>0&&Se++;let ce=F(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ke,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(le){He?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Me[ce].width,Me[ce].height,Ue,Te,Me[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,Me[ce].width,Me[ce].height,0,Ue,Te,Me[ce].data);for(let Re=0;Re<oe.length;Re++){let $e=oe[Re].image[ce].image;He?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,$e.width,$e.height,Ue,Te,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Ke,$e.width,$e.height,0,Ue,Te,$e.data)}}else{He?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ue,Te,Me[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,Ue,Te,Me[ce]);for(let Re=0;Re<oe.length;Re++){let Ee=oe[Re];He?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,Ue,Te,Ee.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Ke,Ue,Te,Ee.image[ce])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),te.__version=K.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ge(w,S,k,q,K,te){let me=s.convert(k.format,k.colorSpace),ue=s.convert(k.type),ye=v(k.internalFormat,me,ue,k.colorSpace),ze=n.get(S),le=n.get(k);if(le.__renderTarget=S,!ze.__hasExternalTextures){let Me=Math.max(1,S.width>>te),Le=Math.max(1,S.height>>te);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,te,ye,Me,Le,S.depth,0,me,ue,null):t.texImage2D(K,te,ye,Me,Le,0,me,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,le.__webglTexture,0,$(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,le.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(w,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let q=S.depthTexture,K=q&&q.isDepthTexture?q.type:null,te=_(S.stencilBuffer,K),me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=$(S);ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,te,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,w)}else{let q=S.textures;for(let K=0;K<q.length;K++){let te=q[K],me=s.convert(te.format,te.colorSpace),ue=s.convert(te.type),ye=v(te.internalFormat,me,ue,te.colorSpace),ze=$(S);k&&ie(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ye,S.width,S.height):ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,ye,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ye,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let K=q.__webglTexture,te=$(S);if(S.depthTexture.format===bs)ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(S.depthTexture.format===ks)ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ie(w){let S=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=q}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");be(S.__webglFramebuffer,w)}else if(k){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),ae(S.__webglDepthbuffer[q],w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ae(S.__webglDepthbuffer,w,!1);else{let q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(w,S,k){let q=n.get(w);S!==void 0&&ge(q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ie(w)}function ke(w){let S=w.texture,k=n.get(w),q=n.get(S);w.addEventListener("dispose",L);let K=w.textures,te=w.isWebGLCubeRenderTarget===!0,me=K.length>1;if(me||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,o.memory.textures++),te){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let ye=0;ye<S.mipmaps.length;ye++)k.__webglFramebuffer[ue][ye]=i.createFramebuffer()}else k.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(me)for(let ue=0,ye=K.length;ue<ye;ue++){let ze=n.get(K[ue]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ie(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<K.length;ue++){let ye=K[ue];k.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);let ze=s.convert(ye.format,ye.colorSpace),le=s.convert(ye.type),Me=v(ye.internalFormat,ze,le,ye.colorSpace,w.isXRRenderTarget===!0),Le=$(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),pe(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)ge(k.__webglFramebuffer[ue][ye],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye);else ge(k.__webglFramebuffer[ue],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ue=0,ye=K.length;ue<ye;ue++){let ze=K[ue],le=n.get(ze);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),pe(i.TEXTURE_2D,ze),ge(k.__webglFramebuffer,w,ze,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),m(ze)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,q.__webglTexture),pe(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)ge(k.__webglFramebuffer[ye],w,S,i.COLOR_ATTACHMENT0,ue,ye);else ge(k.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,ue,0);m(S)&&d(ue),t.unbindTexture()}w.depthBuffer&&Ie(w)}function he(w){let S=w.textures;for(let k=0,q=S.length;k<q;k++){let K=S[k];if(m(K)){let te=y(w),me=n.get(K).__webglTexture;t.bindTexture(te,me),d(te),t.unbindTexture()}}}let U=[],R=[];function fe(w){if(w.samples>0){if(ie(w)===!1){let S=w.textures,k=w.width,q=w.height,K=i.COLOR_BUFFER_BIT,te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(w),ue=S.length>1;if(ue)for(let ye=0;ye<S.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ye=0;ye<S.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ye]);let ze=n.get(S[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,K,i.NEAREST),l===!0&&(U.length=0,R.length=0,U.push(i.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.resolveDepthBuffer===!1&&(U.push(te),R.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ye=0;ye<S.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,me.__webglColorRenderbuffer[ye]);let ze=n.get(S[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function $(w){return Math.min(r.maxSamples,w.samples)}function ie(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function J(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function z(w,S){let k=w.colorSpace,q=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Gt&&k!==ki&&(nt.getTransfer(k)===pt?(q!==rn||K!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function F(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=_e,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ie}function nb(i,e){function t(n,r=ki){let s,o=nt.getTransfer(r);if(n===ri)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.BYTE;if(n===lu)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===nr)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===rn)return i.RGBA;if(n===du)return i.LUMINANCE;if(n===fu)return i.LUMINANCE_ALPHA;if(n===bs)return i.DEPTH_COMPONENT;if(n===ks)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===pu)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===la)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===la)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===rc||n===sc||n===oc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ic)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ac||n===lc)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===bc||n===Mc||n===Sc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===hc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===wc||n===Tc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===da)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mu||n===Ac||n===Ec||n===Rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===da)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:ib,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Ai{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new Ou,m=t.getContextAttributes(),d=null,y=null,v=[],_=[],E=new de,T=null,L=new Et;L.viewport=new at;let P=new Et;P.viewport=new at;let M=[L,P],b=new Bl,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=v[G];return ee===void 0&&(ee=new ws,v[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=v[G];return ee===void 0&&(ee=new ws,v[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=v[G];return ee===void 0&&(ee=new ws,v[G]=ee),ee.getHandSpace()};function D(G){let ee=_.indexOf(G.inputSource);if(ee===-1)return;let ge=v[ee];ge!==void 0&&(ge.update(G.inputSource,G.frame,c||o),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",V);for(let G=0;G<v.length;G++){let ee=_[G];ee!==null&&(_[G]=null,v[G].disconnect(ee))}A=null,I=null,x.reset(),e.setRenderTarget(d),p=null,f=null,u=null,r=null,y=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",B),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ae=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?ks:bs,ae=m.stencil?Us:nr);let Ie={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new an(f.textureWidth,f.textureHeight,{format:rn,type:ri,depthTexture:new Pr(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new an(p.framebufferWidth,p.framebufferHeight,{format:rn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ve.setContext(r),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(G){for(let ee=0;ee<G.removed.length;ee++){let ge=G.removed[ee],ae=_.indexOf(ge);ae>=0&&(_[ae]=null,v[ae].disconnect(ge))}for(let ee=0;ee<G.added.length;ee++){let ge=G.added[ee],ae=_.indexOf(ge);if(ae===-1){for(let Ie=0;Ie<v.length;Ie++)if(Ie>=_.length){_.push(ge),ae=Ie;break}else if(_[Ie]===null){_[Ie]=ge,ae=Ie;break}if(ae===-1)break}let be=v[ae];be&&be.connect(ge)}}let H=new N,X=new N;function O(G,ee,ge){H.setFromMatrixPosition(ee.matrixWorld),X.setFromMatrixPosition(ge.matrixWorld);let ae=H.distanceTo(X),be=ee.projectionMatrix.elements,Ie=ge.projectionMatrix.elements,_e=be[14]/(be[10]-1),ke=be[14]/(be[10]+1),he=(be[9]+1)/be[5],U=(be[9]-1)/be[5],R=(be[8]-1)/be[0],fe=(Ie[8]+1)/Ie[0],$=_e*R,ie=_e*fe,J=ae/(-R+fe),z=J*-R;if(ee.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(z),G.translateZ(J),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),be[10]===-1)G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let F=_e+J,w=ke+J,S=$-z,k=ie+(ae-z),q=he*ke/w*F,K=U*ke/w*F;G.projectionMatrix.makePerspective(S,k,q,K,F,w),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function j(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let ee=G.near,ge=G.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(ge=x.depthFar)),b.near=P.near=L.near=ee,b.far=P.far=L.far=ge,(A!==b.near||I!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,I=b.far),L.layers.mask=G.layers.mask|2,P.layers.mask=G.layers.mask|4,b.layers.mask=L.layers.mask|P.layers.mask;let ae=G.parent,be=b.cameras;j(b,ae);for(let Ie=0;Ie<be.length;Ie++)j(be[Ie],ae);be.length===2?O(b,L,P):b.projectionMatrix.copy(L.projectionMatrix),Q(G,b,ae)};function Q(G,ee,ge){ge===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Sr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ne=null;function pe(G,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ae=!1;ge.length!==b.cameras.length&&(b.cameras.length=0,ae=!0);for(let _e=0;_e<ge.length;_e++){let ke=ge[_e],he=null;if(p!==null)he=p.getViewport(ke);else{let R=u.getViewSubImage(f,ke);he=R.viewport,_e===0&&(e.setRenderTargetTextures(y,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(y))}let U=M[_e];U===void 0&&(U=new Et,U.layers.enable(_e),U.viewport=new at,M[_e]=U),U.matrix.fromArray(ke.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(ke.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(he.x,he.y,he.width,he.height),_e===0&&(b.matrix.copy(U.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ae===!0&&b.cameras.push(U)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let _e=u.getDepthInformation(ge[0]);_e&&_e.isValid&&_e.texture&&x.init(e,_e,r.renderState)}}for(let ge=0;ge<v.length;ge++){let ae=_[ge],be=v[ge];ae!==null&&be!==void 0&&be.update(ae,ee,c||o)}ne&&ne(G,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ve=new xm;ve.setAnimationLoop(pe),this.setAnimationLoop=function(G){ne=G},this.dispose=function(){}}},Hr=new hn,sb=new Xe;function ob(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,bu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,y,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Bt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Bt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Hr.copy(_),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),m.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(Hr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ab(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=r[y.id];_===void 0&&(g(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let T=e.render.frame;s[y.id]!==T&&(f(y),s[y.id]=T)}function h(y){let v=u();y.__bindingPointIndex=v;let _=i.createBuffer(),E=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=r[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,L=_.length;T<L;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,b=P.length;M<b;M++){let A=P[M];if(p(A,T,M,E)===!0){let I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],B=0;for(let V=0;V<D.length;V++){let H=D[V],X=x(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+B,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,v,_,E){let T=y.value,L=v+"_"+_;if(E[L]===void 0)return typeof T=="number"||typeof T=="boolean"?E[L]=T:E[L]=T.clone(),!0;{let P=E[L];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[L]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,E=16;for(let L=0,P=v.length;L<P;L++){let M=Array.isArray(v[L])?v[L]:[v[L]];for(let b=0,A=M.length;b<A;b++){let I=M[b],D=Array.isArray(I.value)?I.value:[I.value];for(let B=0,V=D.length;B<V;B++){let H=D[B],X=x(H),O=_%E,j=O%X.boundary,Q=O+j;_+=j,Q!==0&&E-Q<X.storage&&(_+=E-Q),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=X.storage}}}let T=_%E;return T>0&&(_+=E-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Vs=class{constructor(e={}){let{canvas:t=Up(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Qe;let T=0,L=0,P=null,M=-1,b=null,A=new at,I=new at,D=null,B=new De(0),V=0,H=t.width,X=t.height,O=1,j=null,Q=null,ne=new at(0,0,H,X),pe=new at(0,0,H,X),ve=!1,G=new As,ee=!1,ge=!1,ae=new Xe,be=new Xe,Ie=new N,_e=new at,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function U(){return P===null?O:1}let R=n;function fe(C,Y){return t.getContext(C,Y)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),R===null){let Y="webgl2";if(R=fe(Y,C),R===null)throw fe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let $,ie,J,z,F,w,S,k,q,K,te,me,ue,ye,ze,le,Me,Le,Ue,Te,Ke,He,tt,W;function Se(){$=new T1(R),$.init(),He=new nb(R,$),ie=new v1(R,$,e,He),J=new eb(R,$),ie.reverseDepthBuffer&&f&&J.buffers.depth.setReversed(!0),z=new R1(R),F=new H_,w=new tb(R,$,J,F,ie,He,z),S=new _1(_),k=new w1(_),q=new Nx(R),tt=new g1(R,q),K=new A1(R,q,z,tt),te=new I1(R,K,q,z),Ue=new C1(R,ie,w),le=new y1(F),me=new z_(_,S,k,$,ie,tt,le),ue=new ob(_,F),ye=new G_,ze=new Z_($),Le=new m1(_,S,k,J,te,p,l),Me=new J_(_,te,ie),W=new ab(R,z,ie,J),Te=new x1(R,$,z),Ke=new E1(R,$,z),z.programs=me.programs,_.capabilities=ie,_.extensions=$,_.properties=F,_.renderLists=ye,_.shadowMap=Me,_.state=J,_.info=z}Se();let oe=new Bu(_,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=$.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(H,X,!1))},this.getSize=function(C){return C.set(H,X)},this.setSize=function(C,Y,re=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,X=Y,t.width=Math.floor(C*O),t.height=Math.floor(Y*O),re===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(H*O,X*O).floor()},this.setDrawingBufferSize=function(C,Y,re){H=C,X=Y,O=re,t.width=Math.floor(C*re),t.height=Math.floor(Y*re),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,Y,re,se){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,Y,re,se),J.viewport(A.copy(ne).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(pe)},this.setScissor=function(C,Y,re,se){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,Y,re,se),J.scissor(I.copy(pe).multiplyScalar(O).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(C){J.setScissorTest(ve=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,re=!0){let se=0;if(C){let Z=!1;if(P!==null){let xe=P.texture.format;Z=xe===nc||xe===tc||xe===ec}if(Z){let xe=P.texture.type,Ae=xe===ri||xe===nr||xe===Ns||xe===Us||xe===jl||xe===Jl,Ce=Le.getClearColor(),Pe=Le.getClearAlpha(),We=Ce.r,Ve=Ce.g,Oe=Ce.b;Ae?(g[0]=We,g[1]=Ve,g[2]=Oe,g[3]=Pe,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=We,x[1]=Ve,x[2]=Oe,x[3]=Pe,R.clearBufferiv(R.COLOR,0,x))}else se|=R.COLOR_BUFFER_BIT}Y&&(se|=R.DEPTH_BUFFER_BIT),re&&(se|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Le.dispose(),ye.dispose(),ze.dispose(),F.dispose(),S.dispose(),k.dispose(),te.dispose(),tt.dispose(),W.dispose(),me.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",jd),oe.removeEventListener("sessionend",Jd),dr.stop()};function ce(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=z.autoReset,Y=Me.enabled,re=Me.autoUpdate,se=Me.needsUpdate,Z=Me.type;Se(),z.autoReset=C,Me.enabled=Y,Me.autoUpdate=re,Me.needsUpdate=se,Me.type=Z}function Ee(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){let Y=C.target;Y.removeEventListener("dispose",$e),Mt(Y)}function Mt(C){Yt(C),F.remove(C)}function Yt(C){let Y=F.get(C).programs;Y!==void 0&&(Y.forEach(function(re){me.releaseProgram(re)}),C.isShaderMaterial&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,re,se,Z,xe){Y===null&&(Y=ke);let Ae=Z.isMesh&&Z.matrixWorld.determinant()<0,Ce=eg(C,Y,re,se,Z);J.setMaterial(se,Ae);let Pe=re.index,We=1;if(se.wireframe===!0){if(Pe=K.getWireframeAttribute(re),Pe===void 0)return;We=2}let Ve=re.drawRange,Oe=re.attributes.position,st=Ve.start*We,ct=(Ve.start+Ve.count)*We;xe!==null&&(st=Math.max(st,xe.start*We),ct=Math.min(ct,(xe.start+xe.count)*We)),Pe!==null?(st=Math.max(st,0),ct=Math.min(ct,Pe.count)):Oe!=null&&(st=Math.max(st,0),ct=Math.min(ct,Oe.count));let Tt=ct-st;if(Tt<0||Tt===1/0)return;tt.setup(Z,se,Ce,re,Pe);let St,ot=Te;if(Pe!==null&&(St=q.get(Pe),ot=Ke,ot.setIndex(St)),Z.isMesh)se.wireframe===!0?(J.setLineWidth(se.wireframeLinewidth*U()),ot.setMode(R.LINES)):ot.setMode(R.TRIANGLES);else if(Z.isLine){let Be=se.linewidth;Be===void 0&&(Be=1),J.setLineWidth(Be*U()),Z.isLineSegments?ot.setMode(R.LINES):Z.isLineLoop?ot.setMode(R.LINE_LOOP):ot.setMode(R.LINE_STRIP)}else Z.isPoints?ot.setMode(R.POINTS):Z.isSprite&&ot.setMode(R.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)pa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if($.get("WEBGL_multi_draw"))ot.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Be=Z._multiDrawStarts,Ht=Z._multiDrawCounts,ht=Z._multiDrawCount,Un=Pe?q.get(Pe).bytesPerElement:1,ts=F.get(se).currentProgram.getUniforms();for(let pn=0;pn<ht;pn++)ts.setValue(R,"_gl_DrawID",pn),ot.render(Be[pn]/Un,Ht[pn])}else if(Z.isInstancedMesh)ot.renderInstances(st,Tt,Z.count);else if(re.isInstancedBufferGeometry){let Be=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ht=Math.min(re.instanceCount,Be);ot.renderInstances(st,Tt,Ht)}else ot.render(st,Tt)};function ut(C,Y,re){C.transparent===!0&&C.side===bt&&C.forceSinglePass===!1?(C.side=Bt,C.needsUpdate=!0,Oa(C,Y,re),C.side=zn,C.needsUpdate=!0,Oa(C,Y,re),C.side=bt):Oa(C,Y,re)}this.compile=function(C,Y,re=null){re===null&&(re=C),d=ze.get(re),d.init(Y),v.push(d),re.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),C!==re&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let se=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){let Ce=xe[Ae];ut(Ce,re,Z),se.add(Ce)}else ut(xe,re,Z),se.add(xe)}),d=v.pop(),se},this.compileAsync=function(C,Y,re=null){let se=this.compile(C,Y,re);return new Promise(Z=>{function xe(){if(se.forEach(function(Ae){F.get(Ae).currentProgram.isReady()&&se.delete(Ae)}),se.size===0){Z(C);return}setTimeout(xe,10)}$.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Nn=null;function mi(C){Nn&&Nn(C)}function jd(){dr.stop()}function Jd(){dr.start()}let dr=new xm;dr.setAnimationLoop(mi),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(C){Nn=C,oe.setAnimationLoop(C),C===null?dr.stop():dr.start()},oe.addEventListener("sessionstart",jd),oe.addEventListener("sessionend",Jd),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Y,P),d=ze.get(C,v.length),d.init(Y),v.push(d),be.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G.setFromProjectionMatrix(be),ge=this.localClippingEnabled,ee=le.init(this.clippingPlanes,ge),m=ye.get(C,y.length),m.init(),y.push(m),oe.enabled===!0&&oe.isPresenting===!0){let xe=_.xr.getDepthSensingMesh();xe!==null&&uh(xe,Y,-1/0,_.sortObjects)}uh(C,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,Q),he=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,he&&Le.addToRenderList(m,C),this.info.render.frame++,ee===!0&&le.beginShadows();let re=d.state.shadowsArray;Me.render(re,C,Y),ee===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,Z=m.transmissive;if(d.setupLights(),Y.isArrayCamera){let xe=Y.cameras;if(Z.length>0)for(let Ae=0,Ce=xe.length;Ae<Ce;Ae++){let Pe=xe[Ae];ef(se,Z,C,Pe)}he&&Le.render(C);for(let Ae=0,Ce=xe.length;Ae<Ce;Ae++){let Pe=xe[Ae];Qd(m,C,Pe,Pe.viewport)}}else Z.length>0&&ef(se,Z,C,Y),he&&Le.render(C),Qd(m,C,Y);P!==null&&L===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(_,C,Y),tt.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(d=v[v.length-1],ee===!0&&le.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function uh(C,Y,re,se){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){se&&_e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(be);let Ae=te.update(C),Ce=C.material;Ce.visible&&m.push(C,Ae,Ce,re,_e.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){let Ae=te.update(C),Ce=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_e.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),_e.copy(Ae.boundingSphere.center)),_e.applyMatrix4(C.matrixWorld).applyMatrix4(be)),Array.isArray(Ce)){let Pe=Ae.groups;for(let We=0,Ve=Pe.length;We<Ve;We++){let Oe=Pe[We],st=Ce[Oe.materialIndex];st&&st.visible&&m.push(C,Ae,st,re,_e.z,Oe)}}else Ce.visible&&m.push(C,Ae,Ce,re,_e.z,null)}}let xe=C.children;for(let Ae=0,Ce=xe.length;Ae<Ce;Ae++)uh(xe[Ae],Y,re,se)}function Qd(C,Y,re,se){let Z=C.opaque,xe=C.transmissive,Ae=C.transparent;d.setupLightsView(re),ee===!0&&le.setGlobalState(_.clippingPlanes,re),se&&J.viewport(A.copy(se)),Z.length>0&&Fa(Z,Y,re),xe.length>0&&Fa(xe,Y,re),Ae.length>0&&Fa(Ae,Y,re),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function ef(C,Y,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[se.id]===void 0&&(d.state.transmissionRenderTarget[se.id]=new an(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Ui:ri,minFilter:Gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let xe=d.state.transmissionRenderTarget[se.id],Ae=se.viewport||A;xe.setSize(Ae.z*_.transmissionResolutionScale,Ae.w*_.transmissionResolutionScale);let Ce=_.getRenderTarget();_.setRenderTarget(xe),_.getClearColor(B),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),he&&Le.render(re);let Pe=_.toneMapping;_.toneMapping=Ni;let We=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),d.setupLightsView(se),ee===!0&&le.setGlobalState(_.clippingPlanes,se),Fa(C,re,se),w.updateMultisampleRenderTarget(xe),w.updateRenderTargetMipmap(xe),$.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Oe=0,st=Y.length;Oe<st;Oe++){let ct=Y[Oe],Tt=ct.object,St=ct.geometry,ot=ct.material,Be=ct.group;if(ot.side===bt&&Tt.layers.test(se.layers)){let Ht=ot.side;ot.side=Bt,ot.needsUpdate=!0,tf(Tt,re,se,St,ot,Be),ot.side=Ht,ot.needsUpdate=!0,Ve=!0}}Ve===!0&&(w.updateMultisampleRenderTarget(xe),w.updateRenderTargetMipmap(xe))}_.setRenderTarget(Ce),_.setClearColor(B,V),We!==void 0&&(se.viewport=We),_.toneMapping=Pe}function Fa(C,Y,re){let se=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,xe=C.length;Z<xe;Z++){let Ae=C[Z],Ce=Ae.object,Pe=Ae.geometry,We=Ae.group,Ve=Ae.material;Ve.allowOverride===!0&&se!==null&&(Ve=se),Ce.layers.test(re.layers)&&tf(Ce,Y,re,Pe,Ve,We)}}function tf(C,Y,re,se,Z,xe){C.onBeforeRender(_,Y,re,se,Z,xe),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(_,Y,re,se,C,xe),Z.transparent===!0&&Z.side===bt&&Z.forceSinglePass===!1?(Z.side=Bt,Z.needsUpdate=!0,_.renderBufferDirect(re,Y,se,Z,C,xe),Z.side=zn,Z.needsUpdate=!0,_.renderBufferDirect(re,Y,se,Z,C,xe),Z.side=bt):_.renderBufferDirect(re,Y,se,Z,C,xe),C.onAfterRender(_,Y,re,se,Z,xe)}function Oa(C,Y,re){Y.isScene!==!0&&(Y=ke);let se=F.get(C),Z=d.state.lights,xe=d.state.shadowsArray,Ae=Z.state.version,Ce=me.getParameters(C,Z.state,xe,Y,re),Pe=me.getProgramCacheKey(Ce),We=se.programs;se.environment=C.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(C.isMeshStandardMaterial?k:S).get(C.envMap||se.environment),se.envMapRotation=se.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",$e),We=new Map,se.programs=We);let Ve=We.get(Pe);if(Ve!==void 0){if(se.currentProgram===Ve&&se.lightsStateVersion===Ae)return rf(C,Ce),Ve}else Ce.uniforms=me.getUniforms(C),C.onBeforeCompile(Ce,_),Ve=me.acquireProgram(Ce,Pe),We.set(Pe,Ve),se.uniforms=Ce.uniforms;let Oe=se.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=le.uniform),rf(C,Ce),se.needsLights=ng(C),se.lightsStateVersion=Ae,se.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.lightProbe.value=Z.state.probe,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.directionalShadowMap.value=Z.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotShadowMap.value=Z.state.spotShadowMap,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMap.value=Z.state.pointShadowMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),se.currentProgram=Ve,se.uniformsList=null,Ve}function nf(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=zs.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function rf(C,Y){let re=F.get(C);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function eg(C,Y,re,se,Z){Y.isScene!==!0&&(Y=ke),w.resetTextureUnits();let xe=Y.fog,Ae=se.isMeshStandardMaterial?Y.environment:null,Ce=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gt,Pe=(se.isMeshStandardMaterial?k:S).get(se.envMap||Ae),We=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ve=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Oe=!!re.morphAttributes.position,st=!!re.morphAttributes.normal,ct=!!re.morphAttributes.color,Tt=Ni;se.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let St=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ot=St!==void 0?St.length:0,Be=F.get(se),Ht=d.state.lights;if(ee===!0&&(ge===!0||C!==b)){let en=C===b&&se.id===M;le.setState(se,C,en)}let ht=!1;se.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Ht.state.version||Be.outputColorSpace!==Ce||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==Pe||se.fog===!0&&Be.fog!==xe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==le.numPlanes||Be.numIntersection!==le.numIntersection)||Be.vertexAlphas!==We||Be.vertexTangents!==Ve||Be.morphTargets!==Oe||Be.morphNormals!==st||Be.morphColors!==ct||Be.toneMapping!==Tt||Be.morphTargetsCount!==ot)&&(ht=!0):(ht=!0,Be.__version=se.version);let Un=Be.currentProgram;ht===!0&&(Un=Oa(se,Y,Z));let ts=!1,pn=!1,lo=!1,vt=Un.getUniforms(),_n=Be.uniforms;if(J.useProgram(Un.program)&&(ts=!0,pn=!0,lo=!0),se.id!==M&&(M=se.id,pn=!0),ts||b!==C){J.buffers.depth.getReversed()?(ae.copy(C.projectionMatrix),Fp(ae),Op(ae),vt.setValue(R,"projectionMatrix",ae)):vt.setValue(R,"projectionMatrix",C.projectionMatrix),vt.setValue(R,"viewMatrix",C.matrixWorldInverse);let on=vt.map.cameraPosition;on!==void 0&&on.setValue(R,Ie.setFromMatrixPosition(C.matrixWorld)),ie.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&vt.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,pn=!0,lo=!0)}if(Z.isSkinnedMesh){vt.setOptional(R,Z,"bindMatrix"),vt.setOptional(R,Z,"bindMatrixInverse");let en=Z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),vt.setValue(R,"boneTexture",en.boneTexture,w))}Z.isBatchedMesh&&(vt.setOptional(R,Z,"batchingTexture"),vt.setValue(R,"batchingTexture",Z._matricesTexture,w),vt.setOptional(R,Z,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",Z._indirectTexture,w),vt.setOptional(R,Z,"batchingColorTexture"),Z._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",Z._colorsTexture,w));let bn=re.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Ue.update(Z,re,Un),(pn||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,vt.setValue(R,"receiveShadow",Z.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(_n.envMap.value=Pe,_n.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(_n.envMapIntensity.value=Y.environmentIntensity),pn&&(vt.setValue(R,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&tg(_n,lo),xe&&se.fog===!0&&ue.refreshFogUniforms(_n,xe),ue.refreshMaterialUniforms(_n,se,O,X,d.state.transmissionRenderTarget[C.id]),zs.upload(R,nf(Be),_n,w)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(zs.upload(R,nf(Be),_n,w),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&vt.setValue(R,"center",Z.center),vt.setValue(R,"modelViewMatrix",Z.modelViewMatrix),vt.setValue(R,"normalMatrix",Z.normalMatrix),vt.setValue(R,"modelMatrix",Z.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let en=se.uniformsGroups;for(let on=0,dh=en.length;on<dh;on++){let fr=en[on];W.update(fr,Un),W.bind(fr,Un)}}return Un}function tg(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function ng(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Y,re){let se=F.get(C);se.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),F.get(C.texture).__webglTexture=Y,F.get(C.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:re,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let re=F.get(C);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0};let ig=R.createFramebuffer();this.setRenderTarget=function(C,Y=0,re=0){P=C,T=Y,L=re;let se=!0,Z=null,xe=!1,Ae=!1;if(C){let Pe=F.get(C);if(Pe.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(R.FRAMEBUFFER,null),se=!1;else if(Pe.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(Pe.__hasExternalTextures)w.rebindTextures(C,F.get(C.texture).__webglTexture,F.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Oe=C.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&F.has(Oe)&&(C.width!==Oe.image.width||C.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);let Ve=F.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[Y])?Z=Ve[Y][re]:Z=Ve[Y],xe=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?Z=F.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?Z=Ve[re]:Z=Ve,A.copy(C.viewport),I.copy(C.scissor),D=C.scissorTest}else A.copy(ne).multiplyScalar(O).floor(),I.copy(pe).multiplyScalar(O).floor(),D=ve;if(re!==0&&(Z=ig),J.bindFramebuffer(R.FRAMEBUFFER,Z)&&se&&J.drawBuffers(C,Z),J.viewport(A),J.scissor(I),J.setScissorTest(D),xe){let Pe=F.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pe.__webglTexture,re)}else if(Ae){let Pe=F.get(C.texture),We=Y;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pe.__webglTexture,re,We)}else if(C!==null&&re!==0){let Pe=F.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pe.__webglTexture,re)}M=-1},this.readRenderTargetPixels=function(C,Y,re,se,Z,xe,Ae){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){J.bindFramebuffer(R.FRAMEBUFFER,Ce);try{let Pe=C.texture,We=Pe.format,Ve=Pe.type;if(!ie.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-se&&re>=0&&re<=C.height-Z&&R.readPixels(Y,re,se,Z,He.convert(We),He.convert(Ve),xe)}finally{let Pe=P!==null?F.get(P).__webglFramebuffer:null;J.bindFramebuffer(R.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(C,Y,re,se,Z,xe,Ae){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce)if(Y>=0&&Y<=C.width-se&&re>=0&&re<=C.height-Z){J.bindFramebuffer(R.FRAMEBUFFER,Ce);let Pe=C.texture,We=Pe.format,Ve=Pe.type;if(!ie.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Oe),R.bufferData(R.PIXEL_PACK_BUFFER,xe.byteLength,R.STREAM_READ),R.readPixels(Y,re,se,Z,He.convert(We),He.convert(Ve),0);let st=P!==null?F.get(P).__webglFramebuffer:null;J.bindFramebuffer(R.FRAMEBUFFER,st);let ct=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await kp(R,ct,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Oe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,xe),R.deleteBuffer(Oe),R.deleteSync(ct),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,re=0){let se=Math.pow(2,-re),Z=Math.floor(C.image.width*se),xe=Math.floor(C.image.height*se),Ae=Y!==null?Y.x:0,Ce=Y!==null?Y.y:0;w.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,re,0,0,Ae,Ce,Z,xe),J.unbindTexture()};let rg=R.createFramebuffer(),sg=R.createFramebuffer();this.copyTextureToTexture=function(C,Y,re=null,se=null,Z=0,xe=null){xe===null&&(Z!==0?(pa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Z,Z=0):xe=0);let Ae,Ce,Pe,We,Ve,Oe,st,ct,Tt,St=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(re!==null)Ae=re.max.x-re.min.x,Ce=re.max.y-re.min.y,Pe=re.isBox3?re.max.z-re.min.z:1,We=re.min.x,Ve=re.min.y,Oe=re.isBox3?re.min.z:0;else{let bn=Math.pow(2,-Z);Ae=Math.floor(St.width*bn),Ce=Math.floor(St.height*bn),C.isDataArrayTexture?Pe=St.depth:C.isData3DTexture?Pe=Math.floor(St.depth*bn):Pe=1,We=0,Ve=0,Oe=0}se!==null?(st=se.x,ct=se.y,Tt=se.z):(st=0,ct=0,Tt=0);let ot=He.convert(Y.format),Be=He.convert(Y.type),Ht;Y.isData3DTexture?(w.setTexture3D(Y,0),Ht=R.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(w.setTexture2DArray(Y,0),Ht=R.TEXTURE_2D_ARRAY):(w.setTexture2D(Y,0),Ht=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Y.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Y.unpackAlignment);let ht=R.getParameter(R.UNPACK_ROW_LENGTH),Un=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ts=R.getParameter(R.UNPACK_SKIP_PIXELS),pn=R.getParameter(R.UNPACK_SKIP_ROWS),lo=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,St.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,St.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ve),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Oe);let vt=C.isDataArrayTexture||C.isData3DTexture,_n=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let bn=F.get(C),en=F.get(Y),on=F.get(bn.__renderTarget),dh=F.get(en.__renderTarget);J.bindFramebuffer(R.READ_FRAMEBUFFER,on.__webglFramebuffer),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,dh.__webglFramebuffer);for(let fr=0;fr<Pe;fr++)vt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,F.get(C).__webglTexture,Z,Oe+fr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,F.get(Y).__webglTexture,xe,Tt+fr)),R.blitFramebuffer(We,Ve,Ae,Ce,st,ct,Ae,Ce,R.DEPTH_BUFFER_BIT,R.NEAREST);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||F.has(C)){let bn=F.get(C),en=F.get(Y);J.bindFramebuffer(R.READ_FRAMEBUFFER,rg),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,sg);for(let on=0;on<Pe;on++)vt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bn.__webglTexture,Z,Oe+on):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,bn.__webglTexture,Z),_n?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,xe,Tt+on):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,xe),Z!==0?R.blitFramebuffer(We,Ve,Ae,Ce,st,ct,Ae,Ce,R.COLOR_BUFFER_BIT,R.NEAREST):_n?R.copyTexSubImage3D(Ht,xe,st,ct,Tt+on,We,Ve,Ae,Ce):R.copyTexSubImage2D(Ht,xe,st,ct,We,Ve,Ae,Ce);J.bindFramebuffer(R.READ_FRAMEBUFFER,null),J.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else _n?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(Ht,xe,st,ct,Tt,Ae,Ce,Pe,ot,Be,St.data):Y.isCompressedArrayTexture?R.compressedTexSubImage3D(Ht,xe,st,ct,Tt,Ae,Ce,Pe,ot,St.data):R.texSubImage3D(Ht,xe,st,ct,Tt,Ae,Ce,Pe,ot,Be,St):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,xe,st,ct,Ae,Ce,ot,Be,St.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,xe,st,ct,St.width,St.height,ot,St.data):R.texSubImage2D(R.TEXTURE_2D,xe,st,ct,Ae,Ce,ot,Be,St);R.pixelStorei(R.UNPACK_ROW_LENGTH,ht),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Un),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ts),R.pixelStorei(R.UNPACK_SKIP_ROWS,pn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,lo),xe===0&&Y.generateMipmaps&&R.generateMipmap(Ht),J.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,re=null,se=null,Z=0){return pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,re,se,Z)},this.initRenderTarget=function(C){F.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),J.unbindTexture()},this.resetState=function(){T=0,L=0,P=null,J.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var lb=new vn(-1,1,1,-1,0,1),Hu=class extends it{constructor(){super(),this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}},cb=new Hu,Nc=class{constructor(e){this._mesh=new Ge(cb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vu="makers-workshop-graphics";function Uc(){try{return localStorage.getItem(Vu)||"auto"}catch{return"auto"}}function Mm(i){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,h=l?2.6:c?4.2:.065,u=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),f=a<.42?.22:.095,p=[h*.81+u+f,h+u*.24+f*.59,h*1.22+u*.04+f*.33,1];for(let g=0;g<4;g++)e[4*s+g]=Io.toHalfFloat(p[g])}let t=new Cr(e,256,128,rn,Ui);t.mapping=Ls,t.needsUpdate=!0;let n=new Hs(i),r=n.fromEquirectangular(t);return n.dispose(),t.dispose(),r.texture}function Sm(i,e){let t=new an(1,1,{type:Ui,depthTexture:new Pr(1,1)}),n=new de,r=new Nc(new Lt({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:n},clip:{value:new de(e.near,e.far)}},vertexShader:`
      varying vec2 st;
      void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D frame,depthMap;
      uniform vec2 pixel,clip;
      float distanceAt(vec2 p){
        return clip.x*clip.y/mix(clip.y,clip.x,texture2D(depthMap,p).r);
      }
      float contact(float delta){
        return smoothstep(.008,.06,delta)*(1.-smoothstep(.08,.42,abs(delta)));
      }
      void main(){
        float z=distanceAt(st);
        vec3 color=texture2D(frame,st).rgb;
        vec3 bloom=vec3(0.);
        float shade=0.;
        vec2 dir=vec2(1.,0.);
        for(int i=0;i<8;i++){
          float radius=(float(i)+1.)*.125;
          vec2 offset=dir*pixel*clamp(.075/max(z,.5)/pixel.y,3.,24.)*radius;
          float a=z-distanceAt(st+offset), b=z-distanceAt(st-offset);
          // Opposing samples cancel on sloping planes.
          shade+=contact(max(a,b))*smoothstep(.004,.045,a+b);
          vec3 tap=texture2D(frame,st+dir*pixel*radius*.023/pixel.y).rgb;
          bloom+=min(max(tap-vec3(.85),vec3(0.)),vec3(4.));
          dir=mat2(-.737,.676,-.676,-.737)*dir;
        }
        color*=1.-.057*shade;
        color+=.036*bloom;
        color*=1.19-.54*dot(st-.5,st-.5);
        color=max(color-.005,vec3(0.));
        color=color*(1.+color*.16)/(1.+color*.69);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));return s=>{let{width:o,height:a}=i.domElement;t.setSize(o,a),n.set(1/o,1/a),i.setRenderTarget(t),i.render(s,e),i.setRenderTarget(null),r.render(i)}}var Xs=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],Oc={value:0},Xr=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];Xs.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(i=>i.split(" ").map(e=>e.split(",").map(Number))));function hb(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=e.createImageData(1024,1024),n=77;function r(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new wn(i);return s.wrapS=s.wrapT=kt,s.anisotropy=4,s}var Im={value:hb()},Pm={value:0};function Fi(i,e=0){return new Lt({side:bt,uniforms:{age:Pm,tint:{value:new De(i)},sun:Oc,mode:{value:e},wear:Im},vertexShader:`varying vec3 n,p;void main(){
n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n,p;uniform vec3 tint;uniform float sun,mode,age;uniform sampler2D wear;
float band(float x,float w){return exp(-x*x*w);}
void main(){
vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
vec2 uv=(p.xy+p.z*vec2(.23,.71));
float a=texture2D(wear,uv*.54).r-.5;
float b=texture2D(wear,uv*.145).r-.5;
float c=texture2D(wear,uv*.046).r-.5;
float scuff=a+.52*b+.28*c;
vec3 R=reflect(vec3(0.,0.,-1.),N);
float x=R.y+.28*R.x+sun*.62+p.x*.114+p.y*.18+.12*scuff+.007*sin(p.x*18.);
float v=.024+.047*(1.+N.y)+.18*band(x+.1,8.)+1.08*band(x-.54,29.)+.8*band(x+.87,33.)+.74*band(x-.87,95.)+.9*band(x+.43,280.);
v+=1.1*band(x-.31,890.)+.55*band(x+1.28,47.);
float fire=band(x+.65,280.)*.88+band(x-1.07,95.)*.56+.32*pow(abs(R.x),6.);
if(mode==2.)v*=.82+.14*sin(p.y*380.+sin(p.x*21.));
if(mode==3.)v*=.86+.21*sin(p.y*185.+sin(p.x*6.+sin(p.y*39.))*4.);
vec3 col=tint*v*max(.12,1.+scuff*1.25)+vec3(1.,.31,.07)*fire;
if(mode==1.)col=tint*(.32+.82*max(.0,N.y+.4))*(1.+scuff*2.9)+vec3(.11,.12,.13)*band(x-.45,13.)*(.45+scuff*2.)+vec3(.11,.033,.008)*fire;
float tarnish=clamp(.45+2.2*c+1.2*b+.14*sin(p.x*27.+sin(p.y*44.)),0.,1.);
vec3 patina=mix(vec3(.103,.095,.085),vec3(.042,.021,.012),tarnish);
if(mode!=1.)col=mix(col,(patina+.22*col)*(1.+scuff*1.9),age);
gl_FragColor=vec4(max(col,vec3(0.)),1.);
#include <colorspace_fragment>
}`})}var An=Fi(12237238),Ws=Fi(16052713),ub=Fi(4407364),Bc=Fi(2631207,1),En=Fi(12699598),rr=Fi(16119284),db=Fi(5657684),yt=new ft;function sr(i,e,t=0,n=0,r=0){let s=new Ge(i,e);return s.position.set(t,n,r),yt.add(s),s}function fb(i,e,t){sr(new Qo(new Cs(i.map(n=>new N(...n))),i.length*5,e,7,!1),t)}function Lm(i,e,t,n,r,s){sr(new qt(n,r,9,52),s,i,e,t)}function pb(i,e,t,n,r,s,o){sr(new un(1,32,16),o,i,e,t).scale.set(n,r,s)}var Gu=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],wm=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function Wu(i){let e=new it,t=[];for(let n=2;n<i.length;n+=2)t.push(n-2,n,n-1,n-1,n,n+1);return e.setAttribute("position",new Fe(i.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var qu=[];for(let i of[-1,1])for(let e=0;e<7;e++)qu.push(sr(new it,[rr,En,rr,db,rr,En,rr][e]));var Tm=0;function Dm(i,e=!1){let t=e?-i:i;if(t===Tm)return;let n=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][i-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][i-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][i-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[Gu[0],[-2.02,1-.03*.37/.84],...Gu.slice(1)]:Gu;qu.forEach((a,l)=>{let c=l%7,h=l<7?-1:1,u=[],f=[];for(let[p,g]of o){let x=(p+2.39)/7.39,m=r*(i===8?x*x*(4*x-3):x*x),d=g*(n+s*x*x),y=e?si.lerp(Math.min(.48,d),d,si.smoothstep(p,-2.39,-2.02)):d;for(let[v,_]of[wm[c],wm[c+1]])u.push([p,m+v*y,_*h*g]),f.push((.32-Math.abs(v))*y,0)}if(a.geometry.dispose(),r)a.geometry=Wu(u);else{let p=Wu(u);p.setAttribute("uv",new Fe(f,2)),a.geometry=p.toNonIndexed(),a.geometry.computeVertexNormals(),p.dispose()}r&&a.geometry.setAttribute("uv",new Fe(f,2))}),Tm=t}rr.vertexShader=`varying float margin;
`+rr.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");rr.fragmentShader=`varying float margin;
`+rr.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);Dm(1);var Am=yt.children.length;function Yu(i,e,t=0,n=0,r=!1){let s=new Ei(i.map(([a,l])=>new de(l,a)),80),o=sr(s,e,t,0,n);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}Yu([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],Bc);var Nm=[];for(let i=0;i<=880;i++){let e=i/880,t=-4.4+e*1.87,n=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(n*3.7);Nm.push(t+s*.135,o*Math.cos(n),o*Math.sin(n))}}function Um(i,e,t){let n=new it,r=[];for(let s=e;s<i.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);n.setAttribute("position",new Fe(i,3)),n.setIndex(r),n.computeVertexNormals(),sr(n,t)}Um(Nm,11,Bc);for(let i of[-4.395,-2.536])Yu([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],An,i);var xa=yt.children.length,km=i=>-2.37+.205*i*i,Fm=i=>.096+.134*Math.exp(-i*i*3.1)+.038*Math.pow(i/1.58,12),Om=[];for(let i=-90;i<=90;i++){let e=i*1.58/90,t=Fm(e),n=Math.min(1,(90-Math.abs(i))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Om.push(km(e)+t*o(Math.cos(s))*n,e,(t*.62+.048)*o(Math.sin(s))*n)}}Um(Om,49,An);for(let i of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let n=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[km(n+o)+s,n+o,i*(Fm(n+o)*.62+.048)]);fb(r,.005,ub)}var kc=yt.children.length;Yu([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],An,-4.7,0,!0);var Fc=document.createElement("canvas");Fc.width=Fc.height=512;var $u=new wn(Fc);$u.colorSpace=Qe;for(let i of[-1,1]){Lm(-4.7,0,.22*i,.219,.013,Ws);let e=sr(new qo(.209,64),new rt({map:$u}),-4.7,0,.232*i);e.rotation.y=i===1?0:Math.PI,e.rotation.z=.53*i}var ir=yt.children.slice(),Wr=Fi(14854744),Xu=Fi(7480350,1),Em=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],Rm=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],mb=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],Cm=ir[xa].geometry.attributes.position.array.slice();function qs(i,e,t="",n=0,r=[1,1,1,1],s=0){Pm.value=n;let[o,a,l,c=1]=r,h=s===3,u=!s||h;for(;yt.children.length>ir.length;){let x=yt.children.at(-1);yt.remove(x),x.geometry.dispose()}for(let[x,m]of ir.entries())m.visible=u,m.userData.slot=x<Am?0:x<xa?2:x<kc?1:3;if(Bc.uniforms.tint.value.set(Em[(u?l:a)-1]),An.uniforms.tint.value.set(Rm[a-1]),Wr.uniforms.tint.value.set(Rm[(u?c:l)-1]),Xu.uniforms.tint.value.set(Em[l-1]),u){let x=h?-1.36:0;Dm(o,h);for(let b of qu)b.scale.set(h?.81:1,h?1.36:1,1),b.position.x=h?.93:0;let m=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][a-1],d=ir[xa],y=d.geometry.attributes.position;for(let b=0;b<y.count;b++){let A=Cm[b*3+1];y.setX(b,Cm[b*3]+.205*A*A*(m-1))}y.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere();for(let b of ir.slice(xa,kc))b.visible=b===d||a===1,b.position.x=-x,b.scale.y=(h?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][a-1];let v=-4.395+(h?1:0),_=-2.665-x,E=(_-v)/(-2.395+4.395),[T,L,P,M]=ir.slice(Am,xa);T.scale.y=E,L.scale.x=E,T.position.x=L.position.x=v+4.395*E,P.position.x=v,M.position.x=_;for(let b of ir.slice(kc))b.position.x=h?-3.7:-4.7,b.scale.y=.94+c*.06,b.material=b===ir[kc]?Wr:b.material;for(let b=1;b<=l%4;b++){let A=(_+v)/2+(b-(l%4+1)/2)*.28;Lm(A,0,0,.2,.018,Ws),yt.children.at(-1).rotation.y=1.57,yt.children.at(-1).userData.slot=2}if(a>1)for(let b of[-1,1])pb(-2.37+.51*m-x,b*d.scale.y*1.56,0,.15,.13,.14,Wr),yt.children.at(-1).userData.slot=1}else gb(s,o,a,l);En.uniforms.tint.value.set([mb[o-1],6583689,11971220][i]),En.uniforms.mode.value=[0,2,3][i];let f=Fc.getContext("2d");f.drawImage(Im.value.image,0,0,512,512);let p=f.createLinearGradient(0,0,300,510);p.addColorStop(0,"#09090bed"),p.addColorStop(.47,"#413c36e0"),p.addColorStop(1,"#100f0ef2"),f.fillStyle=p,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let x=1;x<r[3];x++)f.beginPath(),f.arc(256,256,235-x*6,0,7),f.stroke();f.translate(256,t?193:256);let g=t?3.24:4.48;f.scale(g,g),f.beginPath(),Xs[e].forEach(([x,m])=>f.lineTo(x-50,m-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),$u.needsUpdate=!0}Xr.push("Delta","Lozenge","Gate");Xs.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function gb(i,e,t,n){let r=i===2,s=r?2.24:3.94;function o(p,g,x,m,d,y=0){let v=sr(p,g,x,m,y);return v.userData.slot=d,v}function a(p,g,x,m,d=1){let y=o(new Ft(g,g,x,32),m,p,0,d);return y.rotation.z=1.571,y}function l(p,g,x,m,d=0,y=0){return o(new Dr(x,1),m,p,g,d,y)}function c(p,g,x,m=0){let d=new tr(p.map(([y,v])=>new de(y,v)));return o(new Jo(d,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,m-.012)}let h=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,h,s+4.82,Bc),a(-4.79,h+.055,.27,An);for(let p=0;p<t+1;p++)a(-4.38+p*.29,h+.018,.056,An);for(let p of[-1.76,s-.18])a(p,h+.065,.21,An);function u(p,g,x,m=0){let d=Array.from({length:65},(y,v)=>p(v/64));for(let y of[-1,1])for(let v=0;v<x.length;v++){let _=[];for(let[E,T,L,P,M]of d)for(let[b,A]of[g[v],g[v+1]])_.push([E+(L-E)*b,T+(P-T)*b,y*M*A]);o(Wu(_),x[v],0,0,0).rotation.x=m}}function f(p,g,x,m,d){let y=1-d;return p*y**3+3*g*y*y*d+3*x*y*d*d+m*d**3}if(r){let p=.35+e%5*.08;for(let x of[-1,1])u(m=>{let d=2.08+2.81*m,y=Math.sin(Math.PI*m**.72);return[d,0,d,x*p*y,.15*(1-m**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[An,En,Ws]),e>5&&u(m=>{let d=2.08+.69*m;return[d,0,d-.24*(1-m),x*(.94-.71*m**.55),.084*Math.sin(Math.PI*m)]},[[0,0],[.45,1],[.87,.43],[1,0]],[En,En,Ws]);a(2.13,h+.086,.19,An,0);let g=.86+.13*n;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],Xu,2),l(1.56,-.57,.18,Wr,2,.02)}else{for(let p=0;p<7+n;p++){let g=a(-1.39+p*.165,h+.035,.149,Xu,2);g.rotation.z+=.07}for(let p of[-1.52,-1.39+(7+n)*.165])a(p,h+.07,.1,Wr,2);if(i===1){let p=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])u(x=>{let m=Math.abs(2*x-1),d=x<.5?1.54:1.34,y=x<.5?p-.35:p-.09,v=3.61+Math.sign(x-.5)*f(0,.89,.21,d,m),_=.05+(y-.05)*m*m*(3-2*m),E=f(2.07,2.81,4.24,4.95,x),T=f(p-.35,p+.46,p+.48,p-.09,x);return[v,_*g,E,T*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[En,En,An,Ws]);a(3.61,h+.057,1.12,An,0);for(let g of[-1,1])l(3.61,0,.128,Wr,0,g*(h+.037)).scale.z=.53}else{l(3.46,0,.7,En).scale.x=1.53;for(let p=0;p<e+4;p++)u(g=>{let x=2.38+2.16*g,m=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*m**.58,.1*m]},[[0,0],[.43,1],[.89,.66],[1,0]],[En,p%2?En:An,Ws],p*Math.PI*2/(e+4));l(4.59,0,.32,Wr)}}}var ga=new Map;function Bm(i,e,t,n=-1){let r=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,n]);if(ga.has(r))return ga.get(r);let s=n===-2;qs(t.f||0,t.m??16,t.initials,t.wear||0,s?t.parts.map(v=>v||1):t.parts,t.type),yt.position.set(0,0,0),yt.scale.setScalar(1),yt.rotation.set(s?0:.18,0,n<0?-.48:n===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),yt.updateMatrixWorld(!0);let o=new Wt;for(let v of yt.children)n>=0&&v.userData.slot!==n&&(v.visible=!1),v.visible&&o.expandByObject(v),s&&!t.parts[v.userData.slot]&&(v.visible=!1);let a=o.getCenter(new N),l=o.getSize(new N),c=s?1280:224,h=s?720:128,u=Math.max(l.x/c,l.y/h)*.59,f=new vn(-c*u,c*u,h*u,-h*u,.1,120);f.position.set(a.x,a.y,50);let p=new an(c,h,{samples:2});p.texture.colorSpace=Qe;let g=new Uint8Array(c*h*4);i.setRenderTarget(p),i.render(e,f),i.readRenderTargetPixels(p,0,0,c,h,g),i.setRenderTarget(null),p.dispose();let x=document.createElement("canvas");x.width=c,x.height=h;let m=x.getContext("2d"),d=m.createImageData(c,h);for(let v=0;v<h;v++)d.data.set(g.subarray(v*c*4,(v+1)*c*4),(h-v-1)*c*4);if(s)for(let v=0;v<d.data.length;v+=4)d.data[v]=228,d.data[v+1]=201,d.data[v+2]=148;m.putImageData(d,0,0);let y=x.toDataURL();return ga.size>260&&ga.clear(),ga.set(r,y),y}var ai=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Zu=i=>ai.filter(e=>i>=e.skill).length-1,xb=[["Last Crossing","Captain Mara",2,"My brother retires from the river guard at dusk. Give him something to remember the water by.","He turned it over twice to find your mark. I told him whose it was."],["The Watch Bell","Warden Nera",1,"Mara sent me. Our bell keeper has stood the night watch for forty winters. I want a piece as dark as his sky.","He wants your sign sketched into the watch book. A little immortality for you both."],["First Light","Quartermaster Iven",0,"The river guard speaks well of you. Give our standard bearer something as bright as the first frost.","I have written your name in the garrison ledger. The next order is yours."],["Tide Line","Quartermaster Iven",2,"Another favor. The fleet is coming home. Can you capture the color of mist on the estuary?","The admiral asked where she might find you. Expect a letter under blue wax."],["A Quiet Sea","Admiral Sella",1,"I saw your work on the quay. I need a gift for a friend who sailed by starlight.","Your work will cross the sea tonight. I have kept an impression of your seal."],["The Winter Hall","Guildmaster Roan",0,"The admiral has nominated you for our winter exhibition. Send a piece that will catch the light of a hundred candles.","Three patrons asked for your address. One wore the royal livery."],["The Orchard","Lady Enid",2,"I saw your work at the guild. I want the soft gray of the orchard where my sister and I played.","My sister knew the place at once. She will take it to court in spring."],["Vigil","Royal Steward",1,"The king noticed your mark at supper. His household requests a piece in the colors of the midnight vigil.","His Majesty kept the case open long after the household retired."],["The King\u2019s Oath","King Edric",0,"A river captain told me where your story began. Bring me a piece bright enough for the oath hall. Let it bear your sign.","I have seen this sign in the watch book. Now it stands beside my name in the royal register."],["Salt and Silver","Harbormaster Fen",0,"The lighthouse keepers pooled their wages for a retirement gift. Could you give it the shine of their beacon?","The old keeper held it up to the lamp. For a moment there were two lights in the tower."],["The Reed Beds","Captain Mara",2,"My brother sent his thanks. Now my daughter takes the river oath. Can you echo the gray reeds of her childhood?","She asked to see both marks side by side. She wants to learn your trade one day."],["The Long Road","Envoy Merel",1,"I leave by moonrise. A dark blue finish would suit the colors of the northern court.","The border lord knew your shop by reputation. He asked for a letter of introduction."],["The Mirror Hall","Chancellor Orren",0,"We have rebuilt the hall after the floods. Give us something that reflects the silver of the windows.","The townsfolk voted to put your work at the entrance."],["Morning Ferry","Ferryman Asa",2,"They say you take orders from common folk too. My father wants a keepsake the color of the river fog.","He kept making excuses to show the passengers. Nobody minded the delay."],["The Eclipse","Lady Enid",1,"A gift for the astronomer who taught me the names of the stars. Something deep as the night between them.","She sent me a chart of the heavens with a little sketch of your seal in the margin."],["Snowfall","Guildmaster Roan",0,"The apprentices are studying reflections this winter. Show them how bright a piece can be.","One young smith stayed until closing time to sketch it. I remember you doing the same."]],vb=[0,1,2,3,5,7,10,14,20,2,0,8,12,0,10,7];function Ku(i,e,t=!1,n=0){let r=i<8?i:e>=15&&!t?8:9+(i-8-Number(t))%7,s=vb[r];if(n<s)return{locked:!0,required:s,title:"Patron introduction",client:"",finish:0,brief:"",reply:"",fee:0};let[o,a,l,c,h]=xb[r];return{locked:!1,required:s,title:o,client:a,finish:l,brief:c,reply:h,fee:15+Zu(e)*10}}function zm(i,e){let t=Ku(i.count,i.skill,i.royal,i.shop?.shift?.rep??0);if(t.locked)throw Error("Insufficient renown");if(!i.signature)throw Error("Choose a signature first");let n=t.fee+(t.finish===i.finish?5:0),r=e?2:1,s={...i.signature,f:i.finish,title:t.title,client:t.client,paid:n,gain:r};return{...i,royal:i.royal||t.client==="King Edric",skill:i.skill+r,silver:i.silver+n,count:i.count+1,finish:0,archive:[s,...i.archive]}}var Rn=["Rough","Common","Fine","Masterwork"],zc=[.65,1,1.4,2],yb=[100,30,70,10,50],Hm=(i,e)=>yb[i]+(e-1)*15,ju=(i,e)=>[10,7,9,6,8][i]*(1+(e-1)/4),qr=(i,e,t)=>Math.round([85,31,65,19,47][i]*(1+(e-1)*.65)*zc[t]),Hc=(i,e)=>i<e?0:Math.min(3,1+Math.floor((i-e)/25));function Oi(i,e,t=Math.random()){let n=Hc(i,e);return{normal:n,q:Math.max(0,Math.min(3,n+(t<.1?-1:t>=.9?1:0))),target:e}}function li(i){return Rn.map((e,t)=>i.filter(n=>n===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function Vm(i){return'<div class="assay"><b>'+i+'</b><div><i style="height:'+i/1.8+'%"></i><em style="bottom:'+i/1.8+'%"></em></div><small>Skill</small></div>'}function Gm(i){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(i)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function Cn(i){return i.lots??=Array.from({length:11},()=>[]),[...i.stock,...i.shift?.goods||[0,0]].forEach((t,n)=>{let r=i.lots[n];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),i.lots}function or(i,e,t,n){Cn(i)[e].fill(n,-t)}function Vc(i,e,t,n){let r=Cn(i)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+zc[o]*n,0))}var _b=4400,va=52,Ju=68;function Wm(i){let e=Math.min(1,Math.max(0,i/_b));return 100*e*(.3+.7*e)}function bb(i,e){let t=Math.max(va-i,i-Ju),n=t<=0?0:t<=7?1:t<=15?2:t<=25?3:4;return{label:["Excellent","Good","Fair","Poor","Critical failure"][n],grade:Math.max(0,e-[0,0,1,2,3][n]),factor:[1,.92,.85,.6,0][n],pitch:[784,587,440,262,110][n]}}function Xm(i,e,t,n,r,s){let o=document.createElement("dialog");o.id="heat",o.onkeydown=y=>{y.repeat&&y.key==="Enter"&&y.preventDefault()},o.oncancel=y=>y.preventDefault(),o.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><i></i><strong>\u25B2</strong></div>
    <p role="status">Drag to inspect \xB7 Max ${Rn[t]}<br>Quench in the gold band. A wide miss loses the batch.</p>
    <button class="primary" autofocus>Heat Treat</button>`;let a=o.querySelector(".metalView"),l=o.querySelector("strong"),c=o.querySelector("button"),h=o.querySelector("p"),u=o.querySelector("h2"),f=i.parentElement;a.append(i),i.style.visibility="visible",o.style.setProperty("--ideal",va+"%"),o.style.setProperty("--span",Ju-va+"%"),document.body.append(o),o.showModal();let p,g;function x(y){l.style.left=y+"%",a.style.setProperty("--heat",String(y/100))}function m(y){cancelAnimationFrame(g),x(y);let v=bb(y,t),_=y<va;u.textContent=v.label+(v.factor?" \xB7 "+Rn[v.grade]:" \xB7 Batch lost"),h.textContent=(y>=100?"Time ran out":y<va||y>Ju?_?"Too early":"Too late":"Right on target")+" \xB7 "+r(v),a.classList.add("cooled"),n(v.pitch),setTimeout(()=>n(v.pitch*(v.factor?1.5:.75)),130),c.textContent=v.factor?"View Stock":"Return to Design",c.onclick=()=>{f.prepend(i),o.close(),o.remove(),s()}}function d(){let y=Wm(performance.now()-p);if(y>=100)return m(100);x(y),g=requestAnimationFrame(d)}c.onclick=()=>{u.textContent=e+" \xB7 Heating",h.innerHTML="The arrow speeds up.<br>Quench inside the gold band.",c.textContent="Quench",n(196),p=performance.now(),c.onclick=()=>m(Wm(performance.now()-p)),d()}}var qm=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],Ym=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],ed=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],$m=ed,Zm=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],Qu=Array.from({length:10},(i,e)=>e+2+" bands"),Km=ed,Mb=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],Sb=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],wb=ed,Tb=Array.from({length:10},(i,e)=>e+5+" flutes"),Ab=[[qm,Ym,$m,Zm],[Mb,Qu,Km],[Sb,Qu,wb],[qm,Ym,$m,Zm],[Tb,Qu,Km]];function Bi(i,e,t){return Ab[i]?.[e]?.[t-1]||""}var zt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],Jt=["Sword","Axe","Polearm","Dagger","Mace"],ci=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],Eb=[1,2,3,4,5],ar=i=>(i-1)%5+1;function Ys(i){for(;i.parts.length<ci.length;)i.parts.push(ci[i.parts.length].map(()=>[1]));return i}var jm=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function $s(){return{day:1,stamina:100,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:ci.map(i=>i.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var Gc=i=>25+i.end*25,Je=i=>Math.min(Gc(i),Math.floor(i.xp/10)),td=i=>2+Math.floor(Je(i)/15)-i.end,Yr=i=>i.practice>0&&Je(i)>=5,$r=i=>i.assistant?Math.floor(i.helperXP/10):Je(i),Wc=i=>i.assistant?i.energy:i.stamina,ya=(i,e)=>$r(i)>=125?e/2:e;function _a(i,e,t,n=!1,r=1/0){if(i.assistant&&!n)return i.energy<e?"":(i.energy-=e,i.helperXP+=t,"Mira +"+t+" XP");if(i.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(Gc(i),r)*10-i.xp,Math.round(t*.5*(1+i.end*.1))));return i.stamina-=e,i.xp+=s,s?"+"+s+" Smithing XP":Je(i)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function nd(i){let e=$r(i);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function Jm(i,e){let[[t,n],[r,s],o]=nd(i)[e];if($r(i)<o||i.stock[t]<n||e&&!i.stock[1])return"";let a=_a(i,ya(i,10),10+e*2,!1,30+o);return a?(i.stock[t]-=n,i.stock[r]+=s,e&&i.stock[1]--,e===7&&i.stock[3]++,a+" \xB7 +"+s+" "+zt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function Zr(i,e){let[t]=i.items.splice(e,1);return(t===i.equipped||t.id&&t.id===i.equipped)&&(i.equipped=null),t}function Qm(i,e){let t=i.items[e];if(!t||!i.stock[1])return"";let n=_a(i,ya(i,16),14+t.tier*4,!1,20+10*t.tier);if(!n)return"";Zr(i,e),i.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);i.stock[r]+=2,n+=" \xB7 +2 "+zt[r];let s=i.parts[t.type];function o(){let a=s.flatMap((f,p)=>Eb.map((g,x)=>[p,x+1]).filter(([,g])=>!f.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(f=>f[1])),c=a.filter(f=>f[1]<=Math.max(l,t.tier)),[h,u]=c[Math.floor(Math.random()*c.length)];return s[h].push(u),s[h].sort()," \xB7 Learned "+Bi(t.type,h,u)+" "+Jt[t.type]+" "+ci[t.type][h]}return t.tier>1&&(n+=o()),Math.random()<($r(i)>=75?.4:.2)&&(n+=o()),n}function Xc(i,e){let t=Math.max(...e.map(ar)),n=Hm(i,t),[r,s,o,a=1]=e.map(l=>ar(l)+(l>5?.5:0));return{tier:t,d:n,mat:t+3,stats:[12+i*3+r*5,48+s*3+o-r,36+o*4+a,45+i*19+r*4+s,(1+(r+s+i)*.15).toFixed(2),28+a*3+o*2+s]}}var Kr=20;function e0(i,e,t,n,r,s=1){let{tier:o,d:a,mat:l,stats:c}=Xc(e,t),h=Je(i);if(h<a||!Yr(i)||!i.stock[1]||i.stock[l]<2||t.length!==ci[e].length||!t.every((m,d)=>Bi(e,d,m)&&i.parts[e][d].includes(ar(m)))||!n)return"";let u=_a(i,Kr,28+o*7,!0,a+50);if(!u)return"";if(i.stock[1]--,i.stock[l]-=2,!s)return u;let f=r??Oi(h,a).q,p=Rn[f],g=Math.min(1,[.88,.43,.14,.03][f]+(1-s)*.25),x=Math.round(qr(e,o,f)*s);return i.items.unshift({id:++i.serial,type:e,tier:o,name:p+" "+Jt[e],quality:p,wear:g,value:x,stats:c,parts:[...t],...n}),u}var t0=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(i,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;var qc=4,n0=15,Xn=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],i0=[35,51,96,210],lr=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function Qt(i){i.assistant=!1,Cn(i);let e=i.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};return!e.visitsStarted&&Je(i)>=30&&(e.visitsStarted=!0,zi(i).length||e.orders.push({id:0})),e}var id=[0,2,5,10];function ba(i,e){return Je(i)>=30&&i.shift.rep>=id[e]&&(e!==3||i.shift.relations[2]>0)}var zi=i=>i.shift.orders.filter(e=>e.due||ba(i,e.id));function Ma(i){if(Je(i)<30)return"First visitors at Smithing 30";let e=id.findIndex((t,n)=>n>0&&!ba(i,n));return e<0?"All visitor ranks unlocked":lr[e][1]+" \xB7 "+id[e]+" renown"+(e===3&&i.shift.relations[2]<=0?" and merchant trust":"")}var rd=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function r0(i,e){let t=i.shop,n=Qt(t),r=rd[e];if(!r||t.stamina>=100||i.silver<r.price||n.meals?.[e]===t.day)return"";let s=Math.min(r.gain,100-t.stamina);return i.silver-=r.price,t.stamina+=s,(n.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Yc(i){let e=Je(i),t=[[5,"Choose your mark"],[10,"First dagger"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[75,"More discoveries"],[100,"First sword"],[125,"Lower refining costs"],[160,"Tier V swords"],[210,"Masterwork Tier V swords"]].find(([n])=>e<n);return e>=25+i.end*25?"Raise Endurance in Perks to keep learning":t?t[1]+" at Smithing "+t[0]:"Next goal \xB7 Earn "+(i.shift.rep+1)+" renown"}function Zs(i){let e=Math.floor(Qt(i).minute),t=Math.floor(e/60);return[t,e%60].map(n=>String(n).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function s0(i){let e=i.shop,t=Qt(e),n=t.minute<420?420-t.minute:1860-t.minute;$c(i,n/n0),t.minute=420,e.energy=e.stamina=100}function hi(i,e,t=!1){return Math.round(e*10*(i.shift?.tools?.9:1)*(1-Math.min(.2,(t?i.helperXP/10:Je(i))*.002)))/10}function $c(i,e){let t=i.shop,n=Qt(t);for(n.minute+=e*n0;n.minute>=1440;){if(n.minute-=1440,t.day++,t.helper){n.debt+=qc;let o=Math.min(n.debt,i.silver);i.silver-=o,n.debt-=o,n.message="Mira received "+o+" silver. Balance due "+n.debt}let r=new Set;n.orders=n.orders.filter(o=>o.due&&o.due<=t.day?(r.add(o.id),n.rep=Math.max(0,n.rep-1),n.relations[o.id]--,n.message=lr[o.id][0]+" left disappointed. \u22121 renown",!1):!0);let s=[3,2,1,0].find(o=>!r.has(o)&&!n.orders.some(a=>a.id===o)&&ba(t,o));Je(t)>=30&&s!=null&&zi(t).length<3&&n.orders.push({id:s})}for(;e>0&&n.queue.length;){let r=n.queue[0],s=Math.min(r.left,e);if(e-=s,r.left-=s,r.left>0)break;let o=Xn[r.id];r.id===3?t.stock[0]+=r.output:r.id===2?t.stock[1]+=r.output:n.goods[r.id]+=r.output;let a=Oi(Math.floor(t.helperXP/10),[0,5,0,0][r.id]).q;or(t,[9,10,1,0][r.id],r.output,a),t.helperXP+=o.xp,n.queue.shift(),n.message="Mira finished "+Rn[a]+" \xB7 "+r.output+" "+o.name+" \xB7 +"+o.xp+" XP"}}function sd(i,e,t){let n=Qt(i),r=Xn[e],s=e===2?0:2;if(!r||!i.helper||n.debt||!Number.isInteger(t)||t<1||t>10||i.energy<t*r.energy||i.stock[s]<t*r.ore)return!1;i.energy-=t*r.energy,i.stock[s]-=t*r.ore;for(let o=0;o<t;o++)n.queue.push({id:e,left:hi(i,r.seconds,!0),output:e===2&&i.helperXP>=100?4:r.count});return!0}function od(i,e){return i.items.filter(t=>t.id&&t.quality&&t.quality!=="Rough"&&(e===2?t.type===3:t.type===0&&t.parts?.[1]===2)).sort((t,n)=>t.value-n.value)}function o0(i,e){let t=i.shop,n=Qt(t),r=e.id,[s,,,o,,a]=lr[r];if(!n.orders.includes(e)||!(e.due>t.day))return"";if(r<2){if(n.goods[r]<o)return"";n.goods[r]-=o}else{let l=od(t,r).slice(0,o);if(l.length<o)return"";t.items=t.items.filter(c=>!l.includes(c)),l.some(c=>c.id===t.equipped)&&(t.equipped=null)}return i.silver+=e.pay,n.rep+=a,n.relations[r]++,n.orders.splice(n.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var Wn=null;function Sa(i,e,t,n,r,s=!1){if(Wn)return;let o=e==="Until morning";Wn=i;let a=document.createElement("dialog");a.id="working",a.oncancel=u=>u.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?t0:Gm(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,h=setInterval(()=>{let u=(performance.now()-l)/1e3;if(!o&&Math.floor(u*1.6)!==c&&(c=Math.floor(u*1.6),n(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=u/t,a.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;if(clearInterval(h),a.close(),a.remove(),s){r(()=>{Wn=null});return}Wn=null;let f=[...i.stock],p=i.xp,g=i.serial;if(r(),o){n(530);return}let x=i.stock.map((d,y)=>d===f[y]?"":(d>f[y]?"+":"")+(d-f[y])+" "+zt[y]).filter(Boolean),m=document.createElement("div");m.className="receipt",m.textContent=[i.serial!==g?i.items[0].name:e,...x,"+"+(i.xp-p)+" XP"].join(" \xB7 "),document.body.append(m),setTimeout(()=>m.remove(),3200),n(730)},80)}var Zc=i=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function wa(i,e,t){let n=Xn[e],r=Qt(i),s=t*n.count,o=t*n.energy,a=t*n.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&i.stamina>=o&&i.stock[2]>=a,c=r.orders.find(h=>h.id===e&&h.due);return{j:n,qty:s,energy:o,ore:a,make:l,seconds:t*hi(i,n.seconds),stock:r.goods[e],sale:r.goods[e]>=s?Vc(i,9+e,s,n.price/n.count):0,order:c?lr[e][0]+" \xB7 "+r.goods[e]+" / "+lr[e][3]+" \xB7 Due day "+(c.due-1):""}}function a0(i,e,t,n=!1){let{make:r,j:s,ore:o,energy:a,qty:l}=wa(i,e,t);if(!r)return"";let c=Array.from({length:t},()=>n?1:Oi(Je(i),e*5).q),h=_a(i,a,t*s.xp,!0,s.mastery);if(!h)return"";i.stock[2]-=o;for(let u of c)i.shift.goods[e]+=s.count,or(i,e+9,s.count,u);return e||(i.practice+=t),h+" \xB7 "+li(c)+" \xB7 Added "+l+" "+s.name}function l0(i,e,t){let n=i.shop,{qty:r,sale:s}=wa(n,e,t);return!s||!Number.isInteger(t)||t<1?"":(n.shift.goods[e]-=r,Cn(n),i.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function c0(i,e,t,n,r,s){let{j:o,qty:a,energy:l,ore:c,make:h,seconds:u,stock:f,sale:p,order:g}=wa(i,e,t),x=!r||!e&&t===1&&!f,m=r?f?"Sell the ten nails, then exit to choose your mark.":"Make ten nails, then sell them separately.":n?h?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+Zc(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${Xn.slice(0,2).map((d,y)=>`<button data-good="${y}" class="${e===y?"lit":""}" ${r&&y?"disabled":""}>${Zc(y)}${d.name} \xB7 ${i.shift.goods[y]}</button>`).join("")}</div>
 <p>${g||m}</p><div class="eyebrow">Batches <span>${o.count} per batch</span></div><div class="toolBatch">${Array.from({length:10},(d,y)=>`<button data-batches="${y+1}" class="${t===y+1?"lit":""}" ${r&&y?"disabled":""}>${y+1}</button>`).join("")}</div>
 <p>${a} ${o.name.toLowerCase()} \xB7 ${c} iron ore \xB7 ${l} stamina<br>Trains to Smithing ${o.mastery} \xB7 Common sale \xB7 ${o.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${f}</div><p>${li(Cn(i)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${p?"":"disabled"}>Sell ${a}${p?" \xB7 "+p+" silver":""}</button></div>`,purchase:`<div role="status">${s||(r||!n||!h?m:c+" iron ore \xB7 "+l+" stamina \xB7 ~"+o.price*t+" silver")}</div><button id="makeTools" ${n&&h&&x?"":"disabled"}>Make ${a} ${o.name} \xB7 ${u.toFixed(1)}s</button>`,ore:c}}var lt=i=>document.getElementById(i),Kc=["I","II","III","IV","V"],h0="makers-free-forge-1",Ta=i=>ci[i].map(()=>1),Ks=(i,e=Ta(i))=>({type:i,parts:e,m:16});function Rb(){let i=$s();return i.practice=1,i.end=8,i.xp=2200,i.items=[],i.stock.fill(24),i.parts.forEach(e=>e.forEach(t=>t.push(2,3,4,5))),{shop:i,silver:0,signature:{m:3,initials:"RG"}}}function js(i){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][i]+'">'+(i===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function u0(i,e,t,n,r,s,o,a,l){let c;try{c=JSON.parse(localStorage.getItem(h0))}catch{}c??=Rb(),c.shop.end=8,c.shop.xp=2200;let h=lt("atelier"),u=document.querySelector("section"),f=document.querySelector("main"),p=!1,g=0,x=1,m=0,d=1,y=!1,v=!1,_=0,E=0,T=0,L=0,P="",M=Jt.map((H,X)=>Ta(X).fill(0)),b=()=>y?c:i;function A(){if(!y)return e();try{localStorage.setItem(h0,JSON.stringify(c))}catch{P="Session only \xB7 storage unavailable"}}function I(){h.hidden||(window.scrollTo(0,0),u.style.visibility="",h.hidden=!0,f.prepend(u),lt("parts").hidden=!1,lt("bench").classList.add("active"),lt("free").classList.remove("active"),document.body.classList.remove("designing"))}let D=(H,X=-1)=>'<img alt="" src="'+n(H,X)+'">';function B(H=!0,X=!1,O=-1){p=O>=0,g=p?O:0,x=1,d=1,M=Jt.map((j,Q)=>Ta(Q).fill(0)),_=E=0,y=H,v=X,T=L=0,P="",Ys(b().shop),document.exitPointerLock?.(),lt("shop").hidden=!0,f.hidden=!0,h.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),lt("bench").classList.remove("active"),lt("free").classList.add("active"),lt("display").prepend(u),lt("parts").hidden=!0,a(),V()}function V(){let H=b(),X=H.shop,O=M[_],j=Xc(_,O.map(he=>he||1)),Q=y?p?220:j.d+m:Je(X),ne=X.items[T],pe=v?ne:{...Ks(_,O),...H.signature},ve=O.some((he,U)=>he&&!X.parts[_][U].includes(ar(he))),G=Hc(Q,j.d),ee=ju(_,j.tier)*d,ge=O.includes(0)?"Select "+ci[_].filter((he,U)=>!O[U]).join(", "):!y&&lt("shop").dataset.station!=="3"?"Visit Forge to craft":Yr(X)?H.signature?Q<j.d?"Requires Smithing "+j.d:ve?"Learn this tier at Smelt":X.stamina<Kr*d?"Rest to recover stamina":X.stock[1]<d?"Need charcoal":X.stock[j.mat]<2*d?"Need "+2*d+" "+zt[j.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(lt("aTop").innerHTML="<div><small>"+(y?"Free Forge \xB7 Separate save":"River Gate \xB7 Career")+'</small><b id="forgeSkill">'+(y?"Smithing "+Q+" \xB7 Practice":"Smithing "+Q)+"</b><strong>"+H.silver+" silver</strong><span>"+X.stamina+' stamina</span></div><div><button id="blueprint" class="'+(v?"":"lit")+'">Design</button><button id="stock" class="'+(v?"lit":"")+'">Stock \xB7 '+X.items.length+'</button><button id="leave">Exit \xD7</button></div>',lt("families").innerHTML=Jt.map((he,U)=>'<button data-family="'+U+'" class="'+(!p&&!v&&_===U?"lit":"")+'">'+D(Ks(U))+"<span>"+he+"</span></button>").join(""),lt("families").innerHTML+='<button id="toolsFamily" class="'+(p?"lit":"")+'">'+Zc(1)+"<span>Tools</span></button>",l.active&&!y){let he=l.stage===2;h.querySelectorAll("#families button, #blueprint, #stock").forEach(U=>U.disabled=he||U.id==="toolsFamily"||U.dataset.family>0)}if(p){if(!y&&l.active&&l.stage!==2){lt("catalog").innerHTML="<p>Batch sold. Exit the forge and choose your maker\u2019s mark.</p>",lt("purchase").innerHTML='<div role="status">'+P+'</div><button id="toolsDone">Return to the workshop</button>';return}let he=c0(X,g,x,y||lt("shop").dataset.station==="3",!y&&l.active,P);u.style.visibility="hidden",lt("drawing")?.remove(),lt("display").insertAdjacentHTML("beforeend",he.drawing),lt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(g?"Horseshoes":"Nails")+"</h2>",lt("stores").innerHTML=zt.map((U,R)=>'<div title="'+U+'" class="'+(R!==2?"":X.stock[R]<he.ore?"short":"used")+'">'+js(R)+"<b>"+X.stock[R]+(R===2?" <em>\u2212"+he.ore+"</em>":"")+"</b><span>"+U+"</span></div>").join(""),lt("catalog").innerHTML=he.list,lt("purchase").innerHTML=he.purchase+(y?'<button id="refill">Replenish practice supplies & stamina</button>':"");return}lt("captionA").innerHTML="<small>"+(v?ne?"In stock \xB7 Tier "+Kc[ne.tier-1]:"Stockroom":"Design \xB7 "+O.filter(Boolean).length+" / "+O.length+" parts")+"</small><h2>"+(v?ne?.name||"Empty rack":Jt[_]+(O[0]?" \xB7 "+Bi(_,0,O[0]):""))+"</h2>",lt("stores").innerHTML=zt.map((he,U)=>{let R=v?0:U===1?d:U===j.mat?2*d:0;return'<div title="'+he+'" class="'+(R?X.stock[U]<R?"short":"used":"")+'">'+js(U)+"<b>"+X.stock[U]+(R?" <em>\u2212"+R+"</em>":"")+"</b><span>"+he+"</span></div>"}).join("");let ae=pe?.parts||Ta(pe?.type||0),be=v?ne?.stats:j.stats,Ie=lt("catalog"),_e=Ie.scrollTop,ke=ci[_];Ie.innerHTML=v?'<div class="eyebrow">Workshop inventory <span>'+X.items.length+" pieces</span></div>"+(X.items.map((he,U)=>'<button class="stockRow '+(U===T?"lit":"")+'" data-stock="'+U+'">'+D(he)+"<div>"+he.name+"<span>Tier "+Kc[he.tier-1]+(he.id?" \xB7 \u2116 "+he.id:" \xB7 Salvage")+"</span></div><b>"+(he.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):'<div class="eyebrow">Choose a part <span>'+ke.length+' parts</span></div><div class="slotbar">'+ke.map((he,U)=>'<button data-slot="'+U+'" class="'+(E===U?"lit":"")+'">'+he+"<span>"+(Bi(_,U,O[U])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Kc].map((he,U)=>'<button data-tier="'+U+'" class="'+(L===U?"lit":"")+'">'+he+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(he=>!L||ar(he)===L).map(he=>{let U=Ta(_);U[E]=he;let R=X.parts[_][E].includes(ar(he));return'<button class="'+(O[E]===he?"lit":"")+'" data-pattern="'+he+'" aria-label="'+Bi(_,E,he)+" "+ke[E]+(R?"":" locked")+'"><i>'+Kc[ar(he)-1]+"</i>"+D(Ks(_,U),E)+"<span>"+Bi(_,E,he)+(R?"":" \xB7 Locked")+"</span></button>"}).join("")+"</div>",Ie.innerHTML+=(v&&ne?.parts?"<p>"+ae.map((he,U)=>ci[ne.type][U]+" \u2014 "+Bi(ne.type,U,he)).join(" \xB7 ")+"</p>":"")+(be?'<div class="eyebrow">'+(v?"Appraisal":"Smithing "+Q+" / Difficulty "+j.d)+"<span>"+(v?ne.quality:Q<j.d?"Locked":"Max \xB7 "+Rn[G]+" \xB7 "+qr(_,j.tier,G)+" silver")+'</span></div><div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((he,U)=>"<div>"+he+" <b>"+Number((+be[U]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*be[U]/[65,75,70,150,4,70][U])+'%"></div></div></div>').join("")+"</div>":""),y&&!v&&Ie.insertAdjacentHTML("beforeend",'<div class="eyebrow">Practice skill \xB7 '+Q+'</div><div class="tierbar">'+[0,25,50].map(he=>'<button data-bonus="'+he+'" class="'+(he===m?"lit":"")+'">'+(he?"+"+he:"Required")+"</button>").join("")+"</div>"),Ie.scrollTop=_e,lt("purchase").innerHTML='<div role="status">'+(P||(v?ne?"After sale \xB7 "+(H.silver+(ne.value||5))+" silver":"Choose Design to begin":ge||2*d+" "+zt[j.mat]+" \xB7 "+d+" charcoal \xB7 "+Kr*d+" stamina \xB7 ~"+d*qr(_,j.tier,G)+" silver"))+"</div>"+(v?ne?'<div class="sale">'+(ne.id&&ne.type===0&&!y?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(ne.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<div class="quantity">'+[1,2,3,4,5].map(he=>'<button data-count="'+he+'" class="'+(he===d?"lit":"")+'">\xD7'+he+"</button>").join("")+'<button id="makeA" '+(ge?"disabled":"")+">Forge "+Jt[_]+" \xB7 "+ee+"s</button></div>")+(y?'<button id="refill">Replenish practice supplies & stamina</button>':""),u.style.visibility=v&&pe?"visible":"hidden",lt("drawing")?.remove(),v?t(pe||Ks(_)):lt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+Vm(O.some(Boolean)?j.d:0)+(O.some(Boolean)?D(Ks(_,O),-2):"")+"</div>")}return h.addEventListener("click",H=>{let X=H.target.closest("button");if(!X||X.disabled||Wn||X.closest("section"))return;let O=X.dataset,j=b().shop;if(P="",X.id==="leave"||X.id==="toolsDone"){r();return}if(X.id==="commission"){let Q=j.items[T];I(),s(Q);return}if(X.id==="toolsFamily"&&(p=!0,v=!1,x=1),O.good!=null&&(g=+O.good,x=1),O.batches&&(x=+O.batches),X.id==="makeTools"&&!Wn&&!X.disabled){let Q=wa(j,g,x);if(!Q.make||!y&&lt("shop").dataset.station!=="3")return;Sa(j,Q.qty+" "+Q.j.name,Q.seconds,o,()=>{P=a0(j,g,x,!y&&l.active),A(),V()});return}if(X.id==="sellTools"&&(P=l0(b(),g,x),A(),o(740)),(X.id==="blueprint"||X.id==="newA")&&(v=!1),(["blueprint","newA","stock"].includes(X.id)||O.family!=null)&&(p=!1),X.id==="stock"&&(T=0,v=!0),O.family!=null&&(_=+O.family,L=E=0,v=!1),O.slot!=null&&(E=+O.slot,L=0),O.count&&(d=+O.count),O.bonus!=null&&(m=+O.bonus),O.pattern!=null){M[_][E]=+O.pattern;let Q=M[_].indexOf(0);Q>=0&&(E=Q,L=0)}if(O.tier!=null&&(L=+O.tier),O.stock!=null&&(T=+O.stock),X.id==="makeA"){if(X.disabled)return;let Q=Xc(_,M[_]),ne=ju(_,Q.tier),pe=Hc(y?Q.d+m:Je(j),Q.d);Sa(j,Jt[_],ne*d,o,ve=>{a(),Xm(u,d+" \xD7 "+Jt[_],pe,o,G=>{let ee=j.xp;for(let ge=0;ge<d;ge++)e0(j,_,M[_],b().signature,G.grade,G.factor);return v=!!G.factor,T=0,P=(v?d+" \xD7 "+j.items[0].name+" \xB7 "+d*j.items[0].value+" silver":"Materials spent")+" \xB7 +"+(j.xp-ee)+" XP",A(),P},()=>{ve(),v&&(M.forEach(G=>G.fill(0)),E=L=0,d=1),a(),V(),window.scrollTo(0,0)}),t({...Ks(_,M[_]),...b().signature,wear:.65})},!0);return}if(X.id==="sellA"&&j.items[T]){let Q=Zr(j,T);b().silver+=Q.value||5,P="Sold "+Q.name+" \xB7 +"+(Q.value||5)+" silver",T=Math.max(0,Math.min(T,j.items.length-1)),o(800),A()}X.id==="refill"&&y&&(j.stock.fill(24),j.stamina=100,P="Practice supplies restored",A()),O.pattern==null&&O.tier==null&&(lt("catalog").scrollTop=0),v&&["makeA","stock"].includes(X.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(O.family!=null||O.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(X.id))&&a(),V()}),document.addEventListener("keydown",H=>{!Wn&&!h.hidden&&H.key==="Escape"&&!document.querySelector("dialog").open&&r()}),{open:B,close:I,image:D,refresh(){!h.hidden&&!y&&!lt("heat")&&V()}}}var Cb=[...Xn.slice(0,2).map(i=>[i.count+" "+i.name,...zc.map(e=>Math.round(e*i.price))]),...[3,1,4,2,0].map(i=>[Jt[i],...Rn.map((e,t)=>qr(i,1,t))])],ad="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...Cb].map((i,e)=>i.map((t,n)=>`<text x="${[54,320,440,551,642][n]}" text-anchor="${n?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function d0(i){let e=new Ot().load(ad);e.colorSpace=Qe;let t=new Ge(new Rt(1.23,1.53),new rt({map:e,color:15258288}));t.rotation.y=Math.PI/2,t.position.set(-5.02,1.95,-1.98),i.add(t);let n=(l,c,h,u,f)=>{let p=new Ge(l,new Nr({color:c}));return p.position.set(h,u,f),i.add(p),p},r=new Vn(16764551,1.9,2.25);r.position.set(-3.83,1.81,.34),i.add(r);let s=11700549;for(let l=0;l<5;l++){let c=.49+l*.57;for(let h of[1.52,2.12])n(new Ft(.024,.024,.21,10),s,4.88,h,c).rotation.z=Math.PI/2}let o=(l,c,h,u,f)=>n(new Ft(l,c,h,24),u,-4.55,f,.23);o(.104,.075,.155,10703920,1.01),o(.093,.093,.01,2691081,1.088),n(new qt(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,n(new Ft(.227,.18,.048,32),12884321,-4.55,.96,.78),n(new un(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),n(new Ft(.106,.106,.07,3),16766081,-4.435,1.02,.83);let a=Array.from({length:3},(l,c)=>{let h=n(new un(.026,8,6),16772559,-4.55,1.13,.23);return h.material.transparent=!0,h.material.depthWrite=!1,h});return l=>a.forEach((c,h)=>{let u=(l*.57+h/3)%1;c.position.y=1.13+u*.28,c.position.z=.23+.04*Math.sin(7*u+h),c.scale.set(.6,1+u,.7),c.material.opacity=.21*(1-u)})}function jc(i,e){return i.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,n)=>n.value-t.value||n.id-t.id).slice(0,5)}function f0(i,e,t){let n="",r=new ft;return i.add(r),s=>{let o=jc(s,!1),a=jc(s,!0),l=JSON.stringify([o,a]);if(n===l)return;n=l,r.traverse(h=>{h.isMesh&&(h.geometry.dispose(),h.material.map&&h.material.map.dispose(),h.material.dispose())}),r.clear();function c(h,u,f){let{frame:p,size:g}=ld(h,e,t);p.scale.setScalar(Math.min((f?.65:1.48)/g.x,(f?.36:.49)/g.y)),f?(p.rotation.set(-Math.PI/2,0,Math.PI/2),p.position.set(2.95+u*.39,.96+g.z*p.scale.x/2,2.9)):(p.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),p.position.set(4.78,1.84,.49+u*.57)),r.add(p)}o.forEach((h,u)=>c(h,u,!1)),a.forEach((h,u)=>c(h,u,!0))}}function ld(i,e,t){t(i.f||0,i.m??16,i.initials||"",i.wear||0,i.parts,i.type);let n=new ft,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let h=l.material.map.image,u=document.createElement("canvas");u.width=h.width,u.height=h.height,u.getContext("2d").drawImage(h,0,0),c.material.map=new wn(u),c.material.map.colorSpace=Qe}r.set(l.material,c.material)}n.add(c)}let s=new Wt().setFromObject(n),o=s.getSize(new N);n.position.copy(s.getCenter(new N)).negate();let a=new ft;return a.add(n),{frame:a,size:o}}var Ib=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 100 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each batch taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],Pb='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+Ib.map(([i,e,t,n],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+js(i).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(n||"")+"</text></g>").join("")+"</g></svg>",cd="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Pb);function p0(i){let e=new Ot().load(cd);e.colorSpace=Qe;let t=new Ge(new Rt(1.12,1.63),new rt({map:e,color:14272421}));t.rotation.y=Math.PI/2,t.position.set(-5.03,1.77,1.85),i.add(t)}var Lb=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;"),m0=i=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i===1?"#aaa092":"#56321f"}" d="${i<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][i]}" d="M12 28L16 ${12+i*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function g0(i,e,t,n,r,s){let o=i.shop,a=1,l="";function c(){let p=Qt(o);return'<hr><small>BATCH SIZE</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,n(7)},!0,"qty"+g,"link")).join("")+"</div>"+Xn.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+(hi(o,g.seconds,!0)*a).toFixed(1)+"s \xB7 wage included",()=>{sd(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!p.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,d=a*g.ore,y=a*g.energy,v=a*(x===2&&Je(o)>=10?4:g.count),_=a*hi(o,g.seconds),E=x<2?Vc(o,x+9,v,g.price/g.count):0,T=o.stock[m]>=d;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:p.goods[x])+' in stock</b><div class="by">'+li(Cn(o)[x===2?1:x+9])+"</div><p>"+d+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+y+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+(hi(o,g.seconds,!0)*a).toFixed(1)+"s + queue \xB7 wage included",()=>{sd(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},T&&o.energy>=y&&!p.debt,"assign"+x):"")+(x<2?e("Sell "+v+" \xB7 "+E+" silver",()=>{p.goods[x]-=v,i.silver+=E,t("Stock sold")},p.goods[x]>=v,"goods"+x):"")}).join("")}function h(){let p=Qt(o);return m0(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+qc+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(o.helper?(p.debt?e("Pay arrears \xB7 "+p.debt,()=>{i.silver-=p.debt,p.debt=0,t("Wages settled")},i.silver>=p.debt):"")+'<p id="queue">'+hd(o)+"</p>":"<p>Hire at Trade for 30 silver.</p>")+'<div class="by">'+p.message+"</div>"+c()}function u(p=null,g=e){let x=Qt(o);return!p&&!zi(o).length?"<p>"+(Je(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Ma(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>n(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(p?"":Ma(o)+"<br>")+x.message+"</p>"+(p?[p]:zi(o)).map(m=>{let d=m.id,[y,v,_,E,T,L]=lr[d],P=od(o,d),M=d<2?x.goods[d]:P.length,b=m.pay??i0[d]+Math.max(0,x.relations[d])*2;return"<hr>"+m0(d)+"<b>"+y+"</b><p>"+v+" \xB7 Trust "+x.relations[d]+'</p><p style="clear:both"><i>\u201C'+_+"\u201D</i></p><b>"+Math.min(E,M)+" / "+E+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][d]+"</b><p>"+b+" silver \xB7 +"+L+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):T+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(d<2?'<p class="by">Forge \u2192 Tools \u2192 '+Xn[d].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(d>=2?" \xB7 "+P.slice(0,E).map(A=>"#"+A.id).join(", "):""),()=>t(o0(i,m)),M>=E,"deliver"+d):g("Accept order",()=>{!ba(o,d)||!x.orders.includes(m)||m.due||(m.due=o.day+T,m.pay=b,t(y+" expects delivery"))},!0,"accept"+d)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[d]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+d,"link"))}).join("")+(p?"":e("Walk to Forge \u2192 Tools",s)+e("Production & staff \u2192",()=>n(7)))}function f(){let p=Qt(o),g="makers-slots-09",x=[];try{x=JSON.parse(localStorage.getItem(g)||"[]")}catch{return"<p>Save library unavailable</p>"}function m(y){try{localStorage.setItem(g,JSON.stringify(x)),t(y)}catch{t("Storage full \xB7 save failed")}}function d(y){return{name:y,date:Date.now(),data:{...structuredClone(i),version:12}}}return"<p>Morning at 07:00 \xB7 Stamina restored. Mira works during the hours you skip."+(o.helper?" Wages "+qc+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{s0(i),t("Day "+o.day+" \xB7 "+p.message)}),!0,"sleep","primary")+e("Save game",()=>{l="save",n(4)},!0,"saveGame")+e("Load game",()=>{l="load",n(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>{let y=prompt("Save name")?.trim().slice(0,48);if(!y)return;let v=x.findIndex(_=>_.name===y);v>=0&&!confirm("Overwrite "+y+"?")||(x[v<0?x.length:v]=d(y),m("Game saved"))},!0,"newSave"):"")+(l?x.map((y,v)=>{let _=y.data.shop;return"<hr><b>"+Lb(y.name)+"</b><p>"+new Date(y.date).toLocaleString()+"<br>Day "+_.day+" \xB7 "+Zs(_)+"<br>Smithing "+Je(_)+" \xB7 "+y.data.silver+" silver \xB7 Renown "+_.shift.rep+"<br>"+(_.shift.tools?"Improved":"Rented")+" bench \xB7 "+(_.helper?"Mira employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>{if(confirm((l==="save"?"Overwrite ":"Restore and replace current progress with ")+y.name+"?"))if(l==="save")x[v]=d(y.name),m("Overwritten");else try{localStorage.setItem("makers-career-v2",JSON.stringify(y.data)),i.loading=!0,location.reload()}catch{t("Load failed")}},!0,"slot"+v)+e("Delete",()=>{confirm("Delete "+y.name+"?")&&(x.splice(v,1),m("Deleted"))},!0,"delete"+v,"link")}).join("")||"<p>No named saves yet.</p>":"")}return{staff:h,orders:u,bed:f}}var hd=i=>i.shift.queue.length?"Finish in "+Math.ceil(i.shift.queue.reduce((e,t)=>e+t.left,0))+"s \xB7 "+i.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+Xn[e.id].name+" "+Math.ceil(e.left)+"s").join(" / "):"Available for work";function Jc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new it,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=x0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let g=x0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function x0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function ud(i,e){if(e===gu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fs||e===fa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Fs)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ui(i,e,t,n=0,r=0,s=0){let o=new Ge(e,t);return o.position.set(n,r,s),i.add(o),o}var di=i=>new Ct({color:i,roughness:.85}),Db=new un(1,16,12);function qn(i,e,t,n,r,s,o,a){let l=ui(i,Db,e,t,n,r);return l.scale.set(s,o,a),l}function Aa(i,e,t,n,r,s=n){return ui(i,new Ft(n,s,r,32),e,0,t)}function v0(i){let e=new Map;for(let t of i.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let n=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(n.index?n.toNonIndexed():n)}i.clear();for(let[t,n]of e)ui(i,Jc(n),t)}function y0(i){let e=new ft;i.add(e);let t=di(11832161),n=di(5647131),r=di(16307343),s=di(3152917);t.map=new Ot().load("textures/oak.png"),t.map.colorSpace=Qe;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new wn(o);l.wrapS=l.wrapT=kt,l.repeat.set(4,2);let c=x=>new Ct({color:x,map:l,bumpMap:l,bumpScale:.002}),h=c(15185525),u=c(11615017),f=di(13535546);for(let x of[-1,1])ui(i,new Xt(1,.12,.14),t,0,.06).rotation.y=x*.8;ui(e,new Xt(.15,1.68,.16),t,0,.84),ui(e,new Xt(1.55,.12,.12),t,0,1.36);function p(x,m,d,y){let v=new Ei(m.map(([E,T])=>new de(E,T)),64),_=v.attributes.position;for(let E=0;E<_.count;E++){let T=Math.atan2(_.getX(E),_.getZ(E)),L=_.getY(E),P=1+.019*Math.sin(T*15+L*6)+.012*Math.cos(T*23-L*11);_.setXYZ(E,_.getX(E)*P,L+.006*Math.sin(T*7),_.getZ(E)*P*y)}v.computeVertexNormals(),ui(e,v,x,0,d)}p(h,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),p(u,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),p(h,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])Aa(e,u,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])Aa(e,n,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[m,d,y,v]of[[.485,.132,.34,h],[.37,.159,.15,u],[.44,.162,.025,f],[.604,.14,.059,n],[.645,.143,.014,r]]){let _=Aa(e,v,1.36,d,y);_.position.x=x*m,_.rotation.z=Math.PI/2}for(let m of[-1,1]){qn(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=m*.76;for(let d=0;d<8;d++)qn(e,r,x*(.182+d*.01),1.13+d*.038,.208+d*.0018,.004,.018,.006).rotation.z=m*.9}}for(let x=-4;x<=4;x++)qn(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,m,d]of[[.219,.274,n],[.184,.287,h],[.082,.3,u]])ui(e,new Xt(x,x,.022),d,0,1.278,m).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let m=-4;m<=4;m++){let d=(x+.5)*Math.PI/2;qn(e,r,.099*Math.cos(d)-m*.021*Math.sin(d),1.278+.099*Math.sin(d)+m*.021*Math.cos(d),.288,.003,.007,.003).rotation.z=d}let g=[f,r,di(9984032)];for(let x=0;x<360;x++){let m=x*2.4,d=x%2?1:-1,y=.065+Math.random()*.13,v=new Ft(.001,.004,y,4);x<180?ui(e,v,g[x%3],.21*Math.sin(m),.79-y*.34,.15*Math.cos(m)).rotation.z=.4*Math.sin(m):ui(e,v,g[x%3],d*(.64+y*.36),1.36+.109*Math.sin(m),.102*Math.cos(m)).rotation.z=-d*(1.64+.32*Math.sin(m))}return v0(e),e}function _0(i){let e=di(7288866),t=di(3480852),n=di(10771761),r=di(14064464);qn(i,e,0,-.035,0,.072,.045,.062);let s=[];for(let c=0;c<4;c++){let h=new ft;i.add(h),s.push(h),h.position.set(.048-c*.032,-.029,.034);let u=.018-c*8e-4;qn(h,e,0,.021,0,u,.039,.022),qn(h,n,0,.049,-.018,u,.021,.035).rotation.x=.27,qn(h,e,0,.033,-.044,u,.028,.017).rotation.x=-.45}qn(i,e,.051,-.005,-.038,.031,.055,.032).rotation.z=-.5,qn(i,n,.035,.038,-.049,.037,.021,.02).rotation.z=.25;let o=new ft;i.parent.add(o),Aa(o,e,-.31,.058,.59,.101);for(let[c,h,u,f]of[[-.077,.075,.072,n],[-.045,.077,.012,t],[-.112,.078,.015,t],[-.222,.085,.056,t],[-.198,.087,.008,n]])Aa(o,f,c,h,u);for(let c of[-.08,-.22])for(let h=0;h<10;h++)qn(o,r,.08*Math.sin(h*.628),c,.08*Math.cos(h*.628),.007,.007,.007);v0(o);let a=new N(0,-1,0),l=new N;return c=>{o.position.copy(i.position),l.set(.47,-.52,-.17).sub(o.position),o.scale.y=l.length()/.58,o.quaternion.setFromUnitVectors(a,l.normalize()),s.forEach((h,u)=>h.rotation.x=(1-c)*(.09+u*.038))}}var Js=[-3.7,1.45,6.5,-3.7,8.12],dd=[{name:"Sweep",duration:760,side:1,lift:0},{name:"Rise",duration:850,side:-1,lift:-1},{name:"Drop",duration:940,side:0,lift:1}];function b0(i,e,t,n,r,s,o){let a=new ft,l=new ft,c=new ft,h=new ft;a.position.set(Js[0],0,Js[2]),i.add(a,e),e.add(l),l.add(c),c.add(h);let u=new Vn(16770508,2.3,2.7);u.position.set(-.4,1.87,1.34),a.add(u);let f=y0(a),p=_0(c);l.visible=!1;let g=new ft;a.add(g);let x=new Xt(.005,.047,.006),m=new un(.007,5,4),d=new rt({color:16768928}),y=new rt({color:13273149});for(let G=0;G<42;G++)g.add(new Ge(G%3?x:m,G%2?d:y));g.visible=!1;let v=document.createElement("div");v.id="trial",v.hidden=!0,v.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep \xB7 Space</button><button id="rise">Rise \xB7 R</button><button id="drop">Drop \xB7 F</button><button id="leaveTrial">Leave</button></footer>`,t.append(v);let _=G=>v.querySelector("#"+G),E=v.querySelector("output"),T=v.querySelector("progress"),L=["swing","rise","drop"].map(_),P=[],M=0,b=0,A=0,I=null,D=!1,B=dd[0],V=0;function H(){h.traverse(G=>{G.isMesh&&(G.geometry.dispose(),G.material.map?.image instanceof HTMLCanvasElement&&G.material.map.dispose(),G.material.dispose())}),h.clear(),f.rotation.set(0,0,0),g.visible=l.visible=!1,I=null,D=!1}function X(){T.value=b,v.querySelector("b").textContent=Math.round(b/3*100)+"%"}function O(){H();let G=P[M];if(b=0,X(),_("cycle").hidden=P.length<2,L.forEach(be=>be.hidden=!G),v.querySelector(".assessment").hidden=!G,v.querySelector("strong").textContent=G?G.name+" \xB7 Tier "+G.tier+" \xB7 #"+G.id:"The straw knight",E.textContent=G?"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!G)return;let{frame:ee,size:ge}=ld(G,n,r),ae=[.83,.71,1,.53,.72][G.type]??.78;ee.scale.setScalar(ae/ge.x),ee.position.x=ae*[.35,.29,.19,.27,.29][G.type],A=ee.position.x+ae*.47,h.add(ee),V=performance.now(),l.visible=!0}function j(){H(),v.hidden=!0,t.classList.remove("testing"),P=[]}function Q(G=0){I!==null||!P.length||(b===3&&(b=0,X()),B=dd[G],I=performance.now(),D=!1,E.textContent=B.name+"\u2026",o(!1,G))}_("leaveTrial").onclick=j,L.forEach((G,ee)=>G.onclick=()=>Q(ee)),_("cycle").onclick=()=>{P.length&&(M=(M+1)%P.length,O())};let ne=G=>si.smoothstep(G,0,1),pe=new ln,ve=new hn;return{get active(){return!v.hidden},leave:j,swing:Q,enter(){let G=s();G&&(P=G.items.filter(ee=>ee.id&&ee.parts),M=Math.max(0,P.findIndex(ee=>ee.id===G.equipped)),v.hidden=!1,t.classList.add("testing"),O())},update(G){if(v.hidden||!P.length)return;let{duration:ee,side:ge,lift:ae,name:be}=B,Ie=I===null?0:Math.max(0,(G-I)/ee),_e=ne(Ie/.22)*(1-ne((Ie-.22)/.2)),ke=ne((Ie-.22)/.2)*(1-ne((Ie-.45)/.55)),he=Math.sin(Math.PI*ne((Ie-.42)/.53)),U=G*.0023,R=ne((G-V)/360),fe=Math.min(.31,.31*e.aspect);if(c.position.set(fe+.006*Math.sin(U)+ge*.14*_e,-.162+.009*Math.cos(U)+ae*.21*_e,-.72+.07*_e),c.position.lerp(new N(.035,-.086,A-1.34),ke),c.position.x-=he*.14*ge,c.position.y-=he*.12*ae+.32*(1-R),c.rotation.set(.04,.32+.02*Math.cos(U),1.54+.025*Math.sin(U)+_e*(ae*.65-ge*.46),"YXZ"),pe.setFromEuler(ve.set(0,1.62+he*ge*.32,-ae*he*.31,"YXZ")),c.quaternion.slerp(pe,ke),p(.3+.65*(_e+ke)+.05*Math.sin(U)),Ie>=.42&&!D&&(D=!0,b++,X(),E.textContent=b===3?"Assessment complete \xB7 "+P[M].quality+" \xB7 Test again anytime":be+" strike \xB7 Assessment in progress\u2026",o(!0,dd.indexOf(B))),D){let $=Math.min(1,(Ie-.42)/.58),ie=Math.sin($*10)*(1-$)**2;f.rotation.set(-.105*ie,-ge*.16*ie,ge*.042*ie),g.visible=$<1,g.children.forEach((J,z)=>{J.position.set($*(.55*Math.sin(z*7)-ge*.22),1.28+$*(.98+Math.cos(z*7)-ae*.26)-1.64*$*$,.32+$*(z%7)*.093),J.rotation.set($*11,z,z+$*9),J.scale.setScalar(1-$)})}Ie>=1&&(I=null,D=!1)}}}function Nb(i){let e=i.createBuffer(1,Math.ceil(i.sampleRate*.32),i.sampleRate),t=e.getChannelData(0),n=.065+Math.random()*.055,r=0,s=0,o=0,a=0,l=p=>1-Math.exp(-Math.PI*2*p/i.sampleRate),c=l(174+Math.random()*68),h=l(126),u=l(1250);for(let p=0;p<t.length;p++){let g=p/i.sampleRate,x=Math.random()*2-1;r+=(x-r)*c,s+=(r-s)*h,o+=(x-o)*u;let m=(1-Math.exp(-g*74))*Math.exp(-g*17),d=Math.exp(-(((g-n)/.054)**2)),y=Math.min(1,g/.01,(t.length-p-1)/(.045*i.sampleRate));t[p]=y*(s*(m*2.5+.53*d)+(o-r)*(.028*d+.012*m)),a=Math.max(a,Math.abs(t[p]))}let f=(.0015+Math.random()*5e-4)/a;for(let p=0;p<t.length;p++)t[p]*=f;return e}function M0(i){let e,t,n,r=0,s=.28,o=0,a,l,c,h=18,u=9,f=[],p,g,x=6;function m(){if(!i()||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext;let _=e.createBuffer(1,e.sampleRate*7,e.sampleRate),E=_.getChannelData(0),T=e.createBuffer(1,_.length,e.sampleRate),L=T.getChannelData(0),P=0,M=0;for(let V=0;V<E.length;V++){let H=Math.random()*2-1;Math.random()<69e-6&&(M=.25+Math.random()*.62),M*=.993,P=P*.975+H*.025,L[V]=P,E[V]=H*(.011+M)}a=e.createStereoPanner(),a.connect(e.destination),l=e.createStereoPanner(),l.connect(e.destination);function b(V,H=a){let X=e.createBufferSource();X.buffer=V,X.loop=!0;let O=e.createGain();return O.gain.value=0,X.connect(O),O.connect(H),X.start(),O}t=b(_),n=b(T);let A=e.createBiquadFilter();A.type="lowpass",A.frequency.value=510,A.Q.value=1.4,A.connect(l),c=b(T,A);for(let V=0;V<10;V++)f.push(Nb(e));p=e.createGain(),p.gain.value=0,p.connect(l),g=e.createBuffer(1,e.sampleRate,e.sampleRate);let I=g.getChannelData(0),D=0,B=0;for(let V=0;V<I.length;V++){let H=V/e.sampleRate,X=H<.49?H:H-.49,O=(H<.49?107:91)+32*Math.sin(X*10)-48*X+3*Math.sin(94*X);D+=Math.PI*2*O/e.sampleRate,B=.81*B+.19*(Math.random()*2-1);let j=Math.sin(Math.PI*Math.min(1,X/.34))**2,Q=.13*Math.sin(D*2)+.21*Math.sin(D*4)+.08*Math.sin(D*5);I[V]=j*(Q*(.36+.64*Math.max(0,Math.sin(D)))+B*.34)}}function d(_=0,E=0){e&&(!_||!i()||document.hidden)&&c.gain.setTargetAtTime(0,e.currentTime,.08),e&&n.gain.setTargetAtTime(i()&&!document.hidden?E:0,e.currentTime,.11),e&&(!_||!i()||document.hidden)&&p.gain.setTargetAtTime(0,e.currentTime,.04),e&&t.gain.setTargetAtTime(i()&&!document.hidden?_:0,e.currentTime,.065)}document.addEventListener("visibilitychange",()=>d());function y(_,E,T,L,P){if(!e||(d(.045+.38/(1+_),.064*Math.max(0,Math.min(1,(3.4-_)/1.8))**2),!i()||document.hidden))return;let M=e.currentTime;function b(I,D,B){I.pan.setTargetAtTime(.81*(D*Math.cos(P)-B*Math.sin(P))/Math.max(1,Math.hypot(D,B)),M,.12)}if(b(a,-T,-3.2-L),b(l,5-T,-2-L),c.gain.setTargetAtTime((.016+.008*Math.sin(M*.48)+.005*Math.sin(M*.79))/(1+.13*Math.hypot(5-T,-2-L)),M,.32),M>h){for(let[I,D,B]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let V=e.createOscillator(),H=e.createGain();V.frequency.value=I,H.gain.setValueAtTime(0,M),H.gain.linearRampToValueAtTime(D,M+.022),H.gain.exponentialRampToValueAtTime(1e-4,M+B),V.connect(H),H.connect(p),V.start(M),V.stop(M+B)}h=M+62+Math.random()*48}if(M>u){let I=e.createOscillator(),D=e.createGain();I.type="triangle",I.frequency.setValueAtTime(172,M),I.frequency.exponentialRampToValueAtTime(99+Math.random()*28,M+.41),D.gain.setValueAtTime(0,M),D.gain.linearRampToValueAtTime(.045,M+.11),D.gain.linearRampToValueAtTime(0,M+.49),I.connect(D),D.connect(t),I.start(),I.stop(M+.51),u=M+15+Math.random()*27}if(p.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(_-4)*.006)),e.currentTime,.16),e.currentTime>=x&&_>7.5){let I=e.createBufferSource();I.buffer=g,I.playbackRate.value=.79+Math.random()*.29,I.connect(p),I.start(),x=e.currentTime+23+Math.random()*26}if(!E||(s+=E,s<.81)||(s%=.81,e.currentTime<r))return;let A=e.createBufferSource();A.buffer=f[o++%f.length],A.playbackRate.value=.96+.08*Math.random(),A.connect(e.destination),A.start(),r=e.currentTime+.18}function v(_,E){if(m(),!e||!i())return;let T=e.createBuffer(1,Math.ceil(e.sampleRate*.35),e.sampleRate),L=T.getChannelData(0),P=0;for(let b=0;b<L.length;b++){let A=b/e.sampleRate;P+=.23*(Math.random()*2-1-P);let I=Math.sin((104-E*11)*6.28*A+3*(1-Math.exp(-80*A)));L[b]=_?(I*.22+P*.45)*Math.exp(-21*A):P*.18*Math.sin(A*9)**2}let M=e.createBufferSource();M.buffer=T,M.playbackRate.value=1.1-E*.1,M.connect(e.destination),M.start()}return{start:m,volume:d,update:y,trial:v}}var Qc=class extends ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Pi.extractUrlBase(e);o=Pi.resolveURL(c,this.path)}else o=Pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ps(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===E0){try{o[et.KHR_BINARY_GLTF]=new Nd(e)}catch(u){r&&r(u);return}s=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Hd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new xd;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ud(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new kd;break;case et.KHR_MESH_QUANTIZATION:o[u]=new Fd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Ub(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gd=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new De(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new sa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vn(h),c.distance=u;break;case"spot":c=new ra(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},xd=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return rt}extendParams(e,t,n){let r=[];e.color=new De(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Qe))}return Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Qe)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(a[0],a[1],a[2],Gt),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ad=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Qe)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Id=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ld=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,r.mode,r.filter),p})})}else return null}},Dd=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let x=new Xe,m=new N,d=new ln,y=new N(1,1,1),v=new Fo(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,d,y));for(let _ in l)if(_==="_COLOR_0"){let E=l[_];v.instanceColor=new er(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);xt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},E0="glTF",Ea=12,S0={JSON:1313821514,BIN:5130562},Nd=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==E0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ea,s=new DataView(e,Ea),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===S0.JSON){let c=new Uint8Array(e,Ea+o,a);this.content=n.decode(c)}else if(l===S0.BIN){let c=Ea+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ud=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Bd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Bd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Qs[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,Gt,f)})})}},kd=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fd=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},eh=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=r-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,x=g-c,m=-2*p+3*f,d=p-f,y=1-m,v=d-f+u;for(let _=0;_!==a;_++){let E=o[x+_+a],T=o[x+_+l]*h,L=o[g+_+a],P=o[g+_]*h;s[_]=y*E+v*T+m*L+d*P}return s}},kb=new ln,Od=class extends eh{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return kb.fromArray(s).normalize().toArray(s),s}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},w0={9728:Vt,9729:nn,9984:Zl,9985:Ds,9986:Or,9987:Gn},T0={33071:Kn,33648:ji,10497:kt},fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fb={CUBICSPLINE:void 0,LINEAR:Mr,STEP:br},pd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ob(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),i.DefaultMaterial}function jr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Bb(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function zb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hb(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+md(t.attributes):e=i.indices+":"+md(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+md(i.targets[n]);return e}function md(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Gb=new Xe,Hd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Ot(this.options.manager):this.textureLoader=new oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ps(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return jr(s,a,r),Hi(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Pi.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=fd[r.type],a=Qs[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new wt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=fd[r.type],c=Qs[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==u){let d=Math.floor(f/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,v=t.cache.get(y);v||(x=new c(a,d*p,r.count*p/h),v=new Er(x,p/h),t.cache.add(y,v)),m=new Ji(v,l,f%p/h,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),m=new wt(x,l,g);if(r.sparse!==void 0){let d=fd.SCALAR,y=Qs[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,E=new y(o[1],v,r.sparse.count*d),T=new c(o[2],_,r.sparse.count*l);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let L=0,P=E.length;L<P;L++){let M=E[L];if(m.setX(M,T[L*l]),l>=2&&m.setY(M,T[L*l+1]),l>=3&&m.setZ(M,T[L*l+2]),l>=4&&m.setW(M,T[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=w0[f.magFilter]||nn,h.minFilter=w0[f.minFilter]||Gn,h.wrapS=T0[f.wrapS]||kt,h.wrapT=T0[f.wrapT]||kt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==nn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Pt(x);m.needsUpdate=!0,f(m)}),t.load(Pi.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Hi(u,o),u.userData.mimeType=o.mimeType||Vb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Hn,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Es,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ct}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let u=r[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Gt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Qe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=bt);let h=s.alphaMode||pd.OPAQUE;if(h===pd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===pd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new de(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==rt){let u=s.emissiveFactor;a.emissive=new De().setRGB(u[0],u[1],u[2],Gt)}return s.emissiveTexture!==void 0&&o!==rt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Qe)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Hi(u,s),t.associations.set(u,{materials:e}),s.extensions&&jr(r,u,s),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return A0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Hb(c),u=r[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=A0(new it,c,t),r[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Ob(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],d,y=c[p];if(m.mode===In.TRIANGLES||m.mode===In.TRIANGLE_STRIP||m.mode===In.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new Uo(x,y):new Ge(x,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===In.TRIANGLE_STRIP?d.geometry=ud(d.geometry,fa):m.mode===In.TRIANGLE_FAN&&(d.geometry=ud(d.geometry,Fs));else if(m.mode===In.LINES)d=new Oo(x,y);else if(m.mode===In.LINE_STRIP)d=new Ir(x,y);else if(m.mode===In.LINE_LOOP)d=new Bo(x,y);else if(m.mode===In.POINTS)d=new Jn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&zb(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Hi(d,s),m.extensions&&jr(r,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&jr(r,u[0],s),u[0];let f=new ft;s.extensions&&jr(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(si.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new vn(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Xe;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ko(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let p=r.channels[u],g=r.samplers[p.sampler],x=p.target,m=x.node,d=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],x=u[3],m=u[4],d=[];for(let y=0,v=f.length;y<v;y++){let _=f[y],E=p[y],T=g[y],L=x[y],P=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,E,T,L,P);if(M)for(let b=0;b<M.length;b++)d.push(M[b])}return new ta(s,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Gb)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Ts:c.length>1?h=new ft:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Hi(h,s),s.extensions&&jr(n,h,s),s.matrix!==void 0){let u=new Xe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new ft;n.name&&(s.name=r.createUniqueName(n.name)),Hi(s,n),n.extensions&&jr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of r.associations)(f instanceof Kt||f instanceof Pt)&&u.set(f,p);return h.traverse(f=>{let p=r.associations.get(f);p!=null&&u.set(f,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];cr[s.path]===cr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(cr[s.path]){case cr.weights:c=Qn;break;case cr.rotation:c=ei;break;case cr.translation:case cr.scale:c=ti;break;default:n.itemSize===1?c=Qn:c=ti;break}let h=r.interpolation!==void 0?Fb[r.interpolation]:Mr,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+cr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zd(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof ei?Od:eh;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wb(i,e,t){let n=e.attributes,r=new Wt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=zd(Qs[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new N,l=new N;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=zd(Qs[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new cn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function A0(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Bd[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return nt.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Hi(i,e),Wb(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Bb(i,e.targets,t):i})}function R0(i,e,t){let n=new Ot;function r(c){let h=n.load("textures/"+c+".jpg");return h.wrapS=h.wrapT=kt,h.anisotropy=4,h}t.normalMap=r("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=r("wood_rough"),t.bumpMap=null;let s=r("rock_ao");s.channel=0;let o=new Ct({vertexColors:!0,map:r("rock_diff"),normalMap:r("rock_nor_gl"),roughnessMap:r("rock_rough"),aoMap:s,aoMapIntensity:.86});o.map.colorSpace=Qe;let a=new Ct({vertexColors:!0,roughness:.44}),l=new Ct({vertexColors:!0,roughness:1,bumpMap:o.map,bumpScale:.002});new Qc().load("textures/workshop.glb",({scene:c})=>{c.traverse(h=>{h instanceof Ge&&(h.material=h.name==="Gritstone"?o:h.name==="Clay"?a:l)}),i.add(c),e.visible=!1},void 0,()=>console.warn("Workshop masonry unavailable, retaining iron hood"))}function C0({box:i,cyl:e,piece:t,timber:n,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:h,lit:u,halo:f}){let p=Math.PI;for(let m of[-1,1]){for(let d of[-4.24,4.26])for(let y of[m*1.74,m*5]){let v=Math.abs(y)>3?-m:m;i(y+v*.54,2.85,d,.168,1.42,.156,n,o,.014,0,-v*.79),i(y,3.34,d,.154,.149,.39,n,a,.012);for(let _ of[2.48,3.26])e(y,_,d,.027,.027,.29,n,a,p/2,0,9)}for(let d of[2])i(m*4.94,1.69,d,.185,3.39,.17,n,o,.012),i(m*4.51,2.82,d,.16,1.36,.14,n,o,.012,0,m*.78);for(let d=0;d<8;d++)i(m*(1.99+d*.178),1.21,4.47,.173,2.34,.081,n,d%3?o:a,.008);for(let d of[.42,1.98]){i(m*2.56,d,4.53,1.48,.104,.052,r,s,.009),e(m*1.82,d,4.52,.048,.048,.25);for(let y=0;y<6;y++)e(m*(1.99+.223*y),d,4.57,.023,.023,.036,r,8615015,p/2,0,8)}if(i(m*2.61,1.18,4.54,.124,1.86,.058,n,o,.009,0,-m*.72),m<0)for(let d of[1.08,2.96])i(3.36,d,-4.29,3.31,.155,.28,n,o,.013),i(5,d,-2.14,.28,.155,4.12,n,o,.013);i(3.33+m*.87,2.01,-4.29,.093,1.87,.14,n,o,.008),i(5,2.01,-2.12+m*.96,.13,1.87,.105,n,o,.009)}for(let m=0;m<17;m++){let d=1.92+m*.18;i(d,2.69,-4.26,.023,.48,.029,r,s,0,0,m%2?.39:-.39)}i(3.35,2.46,-4.29,3.28,.067,.13,n,o);for(let m of[1.52,2.12]){i(4.78,m,1.64,.42,.118,2.91,n,a,.012);for(let d of[.44,2.78])i(4.81,m-.18,d,.067,.41,.088,n,o,.007,0,-.81)}let g=new Rt(1.74,1.38,36,26),x=g.attributes.position;for(let m=0;m<x.count;m++){let d=x.getX(m),y=x.getY(m),v=Math.max(0,Math.abs(d)-.56);x.setXYZ(m,Math.sign(d)*(Math.min(.56,Math.abs(d))+.09*Math.sin(v*5))+.009*Math.cos(27*y),.74-v*.84+.015*Math.sin(21*d+2*Math.sin(y*5))+.007*Math.sin(39*y+5*d),-y+.022*Math.sin(9*d))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!h){for(let m of[-1,1]){let d=m*1.52,y=-2.04;for(let v=0;v<12;v++)t(new qt(.041,.009,5,12).scale(.78,1.55,1),r,s,d,3.17-v*.102,y,0,v%2?1.48:.14);t(new qt(.081,.014,7,18,4.85),r,s,d,1.905,y,0,.33,1.57)}for(let m of[-1,1]){for(let d=0;d<4;d++)i(4.11,.09+d*.119,2.9+m*.29,.92,.11,.04,n,o,.006),i(4.11+m*.44,.09+d*.119,2.9,.05,.11,.56,n,a,.006);for(let d of[-1,1]){i(4.11+m*.39,.27,2.9+d*.323,.076,.53,.038,n,a,.006);for(let y of[.09,.45])e(4.11+m*.39,y,2.9+d*.345,.014,.014,.014,r,s,p/2,0,7)}}for(let m=0;m<18;m++)t(new qt(.221+m*.003,.013,5,28),n,m%2?a:o,3.59,.027+m*.023,-3.45,p/2);for(let m=0;m<16;m++){let d=m*p/8;i(3.59+.25*Math.sin(d),.22,-3.45+.25*Math.cos(d),.016,.44,.019,n,a,0,d,0,.13)}for(let m of[3.92,4.05,4.17]){let d=.11+c()*.14;e(m,.94+d/2,-3.4,.033,.041,d,l,16505244),e(m,.965+d,-3.4,.001,.014,.057,u,16767107),f(m,.965+d,-3.4,.24,16758360,.46)}}}function I0(i,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new Ge(new Rt(1,1),new Lt({side:bt,transparent:!0,depthWrite:!1,blending:Di,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
       void main(){
         v=uv;
         vec3 p=vec3(origin+(uv.x-.5)*width*(2.-uv.y)-2.4*(1.-uv.y),.04+2.84*uv.y,-.62-3.59*uv.y);
         fade=smoothstep(.0,.8,abs(dot(cameraPosition-p,normalize(vec3(0.,3.59,2.84)))));
         gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
       }`,fragmentShader:`varying vec2 v; varying float fade; uniform float time;
       void main(){
         float a=sin(3.14159*v.x)*smoothstep(0.,.62,v.y)*(1.-smoothstep(.92,1.,v.y));
         a*=.82+.11*sin(39.*v.x)+.07*sin(11.*v.x+time*.42);
         gl_FragColor=vec4(.74,.82,1.,.069*a*fade);
       }`}));l.frustumCulled=!1,i.add(l)}let n=new it,r=new Fe(new Float32Array(72),3);n.setAttribute("position",r);let s=new Jn(n,new Hn({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,i.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function P0({shadow:i,piece:e,software:t,box:n,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:h,brass:u,lump:f,rand:p}){let g=Math.PI;function x(d,y){i(d,y,3.6,1.95);for(let v of[-1,1]){for(let _ of[-1,1])n(d+.96*v,.43,y+_*.31,.125,.86,.125,s,o,.01),i(d+.96*v,y+_*.31,.51,.51);n(d,.73,y+v*.32,2.16,.17,.09,s,o),n(d+.96*v,.28,y,.1,.12,.81)}for(let v of[-1,1]){n(d+.731*v,.52,y,.082,.76,.094,s,o,.009,0,v*.72);for(let _=-2;_<=2;_++)r(d+.96*v,.932,y+_*.193,.013,.014,.005,l,c,0,0,8)}n(d,.22,y,2.11,.1,.11);for(let v=-2;v<=2;v++)n(d,.87,y+v*.193,2.32,.125,.19,s,a,.009);for(let v of[-1,1])r(d+.96*v,.74,y+.38,.025,.025,.04,l,c,g/2)}function m(d,y,v=1){if(i(d,y,1.46*v,1.46*v),!t){for(let _=0;_<20;_++){let E=new tr;E.moveTo(.36,0),E.bezierCurveTo(.45,.28,.45,.64,.36,.92),E.lineTo(.336,.92),E.bezierCurveTo(.426,.64,.426,.28,.336,0),E.closePath();let T=E.getPoints(5).map(P=>P.multiplyScalar(v)),L=new Ei(T,2,_*g/10,g/10-.006);e(L,s,[10777161,12158553,9856061,9066292,11631700][_%5],d,0,y)}for(let[_,E]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(d,_*v,y,(E+.011)*v,(E+.011)*v,.048*v,l,c,0,0,40);for(let T=0;T<10;T++)e(new Dr(.014*v),l,8681063,d+v*(E+.01)*Math.cos(.628*T),_*v,y+v*(E+.01)*Math.sin(.628*T))}for(let _=-3;_<=3;_++)n(d+_*.095*v,.91*v,y,.093*v,.029*v,2*v*Math.sqrt(.335**2-(_*.095)**2),s,o,.004);return}r(d,.23*v,y,.434*v,.369*v,.46*v,s,o,0,0,14),r(d,.69*v,y,.37*v,.434*v,.46*v,s,a,0,0,14);for(let _ of[.09,.36,.57,.84]){let E=(_>.2&&_<.7?.438:.398)*v;r(d,_*v,y,E,E,.062*v,l,c,0,0,14)}r(d,.923*v,y,.357*v,.357*v,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),m(-4.45,-2.74),m(-4.34,-1.78,.84),x(3.73,2.9),n(3.73,.942,2.9,2.21,.014,.85,h,6104348);for(let d of[2.5,3.3])n(3.73,.952,d,2.2,.006,.014,l,u);for(let d of[1.52,2.12])n(4.99,d,1.63,.1,.125,2.95,s,o);n(-4.57,.87,.54,.78,.125,1.24,s,a);for(let d of[-4.83,-4.31])for(let y of[.04,1.05])n(d,.42,y,.09,.85,.09,s,o);n(-4.57,.65,.54,.75,.15,1.13,s,o);for(let d=0;d<4;d++)for(let y=0;y<5-d;y++){let v=-4.1+y*.19+d*.09,_=-3.53+p()*.15;r(v,1.02+d*.16,_,.097,.094,.67,s,o,g/2,0,9),r(v,1.02+d*.16,_+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let d of[-1,1])n(-2.76+d*.38,1.06,-3.61,.049,.26,.74),n(-2.76,1.06,-3.61+d*.36,.8,.26,.045);for(let d=0;d<35;d++)f(-3.03+p()*.54,1.19+p()*.1,-3.87+p()*.51,.104,.113,.098,h,p()<.5?3289907:6841185);for(let d=0;d<3;d++)n(-3.05,1.92+d*.33,-4.17,2.12,.137,.081,s,o);for(let d=0;d<7;d++){let y=-3.96+d*.282,v=1.95+p()*.25;r(y,v,-4.03,.022,.025,.7,s,a),n(y,v+.31,-4.03,.216,.131,.12,l,c,.015),r(y,2.25,-4.07,.015,.015,.19,l,u,g/2)}}function Ca(i){return()=>(i=i*16807%2147483647,i/2147483647)}function Ra(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new wn(n);return r.wrapS=r.wrapT=kt,r.anisotropy=4,r}function L0(){let i=Ca(321),e=Float32Array.from({length:65536},()=>i()-.5);function t(u,f,p){u*=p,f*=p;let g=Math.floor(u),x=Math.floor(f),m=g&p-1,d=g+1&p-1,y=(x&p-1)*256,v=(x+1&p-1)*256;return u-=g,f-=x,u=u*u*(3-2*u),f=f*f*(3-2*f),(e[m+y]*(1-u)+e[d+y]*u)*(1-f)+(e[m+v]*(1-u)+e[d+v]*u)*f}let n=Ra(512,512,u=>{let f=u.createImageData(512,512);for(let p=0;p<512*512;p++){let g=p%512/512,x=(p>>9)/512,m=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,d=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,v=(.68+m+d+t(g,x,256)*.27+(i()-.5)*.27)*255;f.data.set([v,v,v,255],p*4)}u.putImageData(f,0,0);for(let p=0;p<3300;p++){u.strokeStyle=i()<.5?"#140d0744":"#fff5dc27",u.lineWidth=i()*1.4;let g=i()*512,x=i()*512;u.beginPath(),u.moveTo(g,x),u.lineTo(g+4*i(),x+(i()-.5)*3),u.stroke()}}),r=new Ct({roughness:.84,vertexColors:!0}),s=new Ct({map:n,bumpMap:n,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new Ct({bumpMap:n,bumpScale:.0015,roughnessMap:n,roughness:.69,metalness:.74,vertexColors:!0}),a=new Nr({vertexColors:!0}),l=new rt({vertexColors:!0}),c=Ra(128,128,u=>{let f=u.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"#000f"),f.addColorStop(.46,"#000b"),f.addColorStop(1,"#0000"),u.fillStyle=f,u.fillRect(0,0,128,128)}),h=Ra(128,128,u=>{let f=u.createRadialGradient(64,64,0,64,64,64);for(let[p,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])f.addColorStop(p,"rgba(255,255,255,"+g+")");u.fillStyle=f,u.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:h}}function D0(i,e,t,n){let r={value:0},s=new Lt({transparent:!0,depthWrite:!1,blending:Di,side:bt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=q*vec2(9.,3.);p.y-=time*2.7;
 p.x+=q.y*(n(p*.8)-.5)*3.+.22*sin(time*3.+q.y*6.);
 p+=.23*vec2(n(p*2.3+time),n(p*3.1-time));
 p.y+=.18*sin(3.*p.x+time);
 float f=n(p)*.54+.29*n(p*2.8)+.12*n(p*6.)+.05*n(p*15.);
 float d=(f-q.y*.74-.07-.35*pow(abs(q.x-.5)*2.,4.))*2.;
 vec3 col=vec3(smoothstep(-.09,.24,d),smoothstep(.1,.77,d),smoothstep(.44,.94,d)*.73);
 gl_FragColor=vec4(col,smoothstep(.0,.04,q.y)*(1.-smoothstep(.39,.51,abs(q.x-.5))));}
 `});for(let o=0;o<3;o++){let a=new Ge(new Rt(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,n+o*.19),a.rotation.y=(o-1)*.37,i.add(a)}return r}function N0(i,e,t){let n=Ca(117),r=Math.PI*2,s=Math.PI,o=new Ot().load("textures/vale.png");o.colorSpace=Qe,o.wrapS=ji,o.repeat.x=4;let a=new Ge(new Ft(48,48,25,96,1,!0),new rt({map:o,side:Bt,fog:!1}));a.renderOrder=12,a.position.y=2.1,i.add(a);let l=new Ge(new un(63,32,24),new rt({color:11121076,side:Bt,fog:!1}));l.renderOrder=13,i.add(l);let c=new Ot().load("textures/oak.png");c.colorSpace=Qe;for(let[M,b,A]of[[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){let I=new Ge(new Rt(A,A),new rt({map:c,transparent:!1,alphaTest:.44,side:bt,color:14341311}));I.renderOrder=9,I.position.set(M,A*.47,b),I.rotation.y=Math.atan2(-M,4-b),i.add(I)}let h=Ra(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function b(A,I,D,B,V,H,X=0){M.save(),M.translate(A,I),M.rotate(X),M.filter="blur("+H+"px)",M.fillStyle="rgba(0,0,0,"+V+")",M.fillRect(-D/2,-B/2,D,B),M.restore()}b(0,1,10.7,10,.42,5),b(-1.32,2.83,10.7,8.6,.38,2);for(let A of[-4.8,-1.68,1.68,4.8])b(A-.51,5.52,.22,3.35,.52,1,.38);for(let A of[-1,1])b(A*3.13-.22,4.74,3.6,.93,.61,2),b(A*7.58,7.86,.63,7,.72,3),b(A*4.92,0,.68,9,.62,4);b(4.04,7.58,2.34,2.62,.65,4,-.38),b(4.38,7.1,2.2,1.22,.83,4,-.36),b(0,11.8,16,.81,.76,3);for(let[A,I]of[[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]])b(A-.8,I+1.37,8.6,7,.74,7),b(A,I,8.4,5.6,.52,4);for(let A=0;A<550;A++){let I=n()*26-13,D=n()*27-13;Math.abs(I)<5||Math.abs(I)<7&&D>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(I,D,n()*.88,n()*.4,0,0,r),M.fill())}}),u=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]})),f=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null],p=N,g=new p(.56,.79,.24).normalize(),x=new p,m=0;function d(M,b,A){return new p(M*Math.cos(m)+A*Math.sin(m)+x.x,b,-M*Math.sin(m)+A*Math.cos(m)+x.z)}function y(M,b,A,I,D,B,V=1,H=1,X=1){let O=u[M],j=new p().crossVectors(I.clone().sub(A),B.clone().sub(A)).normalize(),Q=.24+.92*Math.max(0,j.dot(g))+.1*j.y,ne=new De(b).multiplyScalar(Q*(M===2?1:.81+n()*.32)),pe=n()*.8;for(let ve of[0,1,2,0,2,3]){let G=[A,I,D,B][ve],ee=(ve>1?X:1)*(.6+.4*Math.min(1,Math.max(0,G.y*3)));O.p.push(G.x,G.y,G.z),O.uv.push(pe+(ve===1||ve===2?V:0),ve>1?H:0),O.c.push(ne.r*ee,ne.g*ee,ne.b*ee)}}function v(M,b,A,I,D=5){let B=b.clone().sub(M).normalize(),V=new p().crossVectors(B,Math.abs(B.y)>.92?new p(0,0,1):new p(0,1,0)).normalize(),H=new p().crossVectors(B,V),X=O=>V.clone().multiplyScalar(A*Math.cos(r*O/D)).addScaledVector(H,A*Math.sin(r*O/D));for(let O=0;O<D;O++){let j=X(O),Q=X(O+1);y(0,I,M.clone().add(j),M.clone().add(Q),b.clone().add(Q),b.clone().add(j),A*2.5,M.distanceTo(b)*.86)}}function _(M,b,A,I,D=1){x.set(M,0,b),m=I;let B=Math.round(A/.51),V=A/B;for(let H=0;H<=B;H++){let X=H===0||H===B,O=D+.065+n()*.17,j=d(H*V,-.08,0),Q=d(H*V+n()*.13-.065,O,n()*.04);v(j,Q,X?.085:.043,9860183),v(Q,Q.clone().add(new p(.008,.05,0)),X?.066:.031,12231556)}for(let H=0;H<Math.floor(D/.065);H++){let X;for(let O=0;O<=B*2;O++){let j=d(O*V/2,.044+H*.065+.021*Math.sin(O*.7+H*.26)+n()*.012,.069*Math.cos(O*s/2+H*s)+n()*.015);X&&v(X,j,.026+n()*.012,[11242086,9728341,7691850,10389102][H%4],4),X=j}}}_(-5,4.29,3.52,0,1.13),_(1.48,4.29,3.52,0,1.13),_(-7.6,4.31,2.6,0),_(5,4.31,2.6,0),_(7.6,4.3,7.26,-s/2,.86),_(-7.6,4.3,7.26,-s/2,.86),_(-7.6,11.56,15.2,0,.89),_(5.08,-4.22,4.27,-s/2,.86),_(-1,-7.2,9,0,.83);let E=[];function T(M,b,A,I,D){x.set(M,0,b),m=A;let B=6508609,V=2.25+D,H=(j,Q,ne,pe,ve,G,ee=.074)=>v(d(j,Q,ne),d(pe,ve,G),ee,B,6);for(let j=0;j<4;j++){m=A+j*s/2;let Q=j%2?2.09:I,ne=j%2?I:2.09,pe=(ve,G,ee,ge,ae,be,Ie,_e=1)=>y(be,Ie,d(ve,ee,ae),d(G,ee,ae),d(G,ge,ae),d(ve,ge,ae),(G-ve)*.48,(ge-ee)*.48,_e);pe(-Q,Q,0,.46,ne,3,8747370),pe(-Q,Q,.46,V,ne,1,13747365,.32);for(let ve of[-Q,-Q*.46,Q*.46,Q])H(ve,.15,ne+.01,ve+.03,V,ne);for(let ve of[.42,V-.19])H(-Q,ve,ne+.01,Q,ve,ne+.01);for(let ve of[-1,1])H(Q*ve,.54,ne+.015,(Q-.77)*ve,V-.3,ne+.015,.05);if(j%2===0){let ve=j===0?-.62:.66;for(let ee=0;ee<7;ee++)pe(ve-.53+ee*.154,ve-.374+ee*.154,.02,1.9,ne+.079,0,7230008);for(let ee of[.32,1.57,1.93])H(ve-.56,ee,ne+.115,ve+.56,ee,ne+.115,.044);for(let ee of[-1,1])H(ve+ee*.56,.02,ne+.105,ve+ee*.56,1.96,ne+.105);let G=ve<0?1.1:-1.1;pe(G-.43,G+.43,.94,1.73,ne+.104,4,1972498);for(let ee=-2;ee<=2;ee++)H(G+ee*.15,.94,ne+.149,G+ee*.15,1.73,ne+.149,.021);for(let ee of[.91,1.75])H(G-.51,ee,ne+.158,G+.51,ee,ne+.158,.058)}}m=A;let X=(j,Q,ne)=>d(j,V-.12+ne*2.67+.054*Math.cos(j*1.6)+.03*Math.sin(Q*4),Q);for(let j of[-1,1]){let Q=X(-(I+.51),2.72*j,0),ne=X(I+.51,2.72*j,0),pe=X(1.41-I,0,1),ve=X(I-1.41,0,1);for(let[G,ee,ge,ae]of j===1?[[Q,ne,ve,pe],[ne,X(I+.51,-2.72,0),ve,ve]]:[[ne,Q,pe,ve],[Q,X(-I-.51,2.72,0),pe,pe]]){let _e=function(ke,he){let U=G.clone().lerp(ee,ke).lerp(ae.clone().lerp(ge,ke),he);return U.y+=.24-.117*Math.sin(s*he)+.035*Math.sin(U.x*4+U.z*2)*(1-he),U},be=G.distanceTo(ee),Ie=Math.ceil(be*3);for(let ke=0;ke<Ie;ke++){let he=ke/Ie,U=(ke+1)/Ie,R=_e(he,0),fe=_e(U,0);for(let J=0;J<5;J++){let z=J/5,F=(J+1)/5,w=_e(he,z),S=_e(U,z),k=_e(U,F),q=_e(he,F),K=u[2],te=K.uv.length;y(2,J===4?11509884:11379854,w,S,k,q);for(let me of[w,S,k,w,k,q])K.uv[te++]=((me.x-G.x)*(ee.x-G.x)+(me.z-G.z)*(ee.z-G.z))/be*.46,K.uv[te++]=.08+.73*(me===w||me===S?z:F)}let $=R.clone(),ie=fe.clone();$.y-=.29,ie.y-=.29,y(2,7098420,$,ie,fe,R,.16,.15);for(let J=0;J<13;J++){let z=n(),F=R.clone().lerp(fe,z),w=F.clone();w.y-=.19+n()*.21,w.x+=n()*.09-.045,w.z+=n()*.09-.045,y(4,11046240,w,w,F.clone().lerp(fe,.143),F)}}v(G.clone().add(new p(0,.26,0)),ae.clone().add(new p(0,.26,0)),.046,7820597)}}v(X(1.41-I,0,1).add(new p(0,.23,0)),X(I-1.41,0,1).add(new p(0,.23,0)),.158,10588270,8);let O=d(I*.35,V+3.02,.48);v(d(I*.35,V+1.24,.48),O,.18,7360571,8),E.push(O)}T(-3,16,s+.07,3.52,.12),T(5.4,16.1,s-.11,3.08,0),T(-11.85,6,1.45,3.3,.32),T(12.4,6,-1.46,3.66,.16),T(12.75,-4,-1.62,3.69,.02),T(4.1,-12,.09,4,.17),T(-5.22,-12.6,-.19,3.51,.04),x.set(0,0,0),m=0;for(let M=0;M<42;M++){let b=-5.46+M*.26,A=3.86+.037*Math.cos(M*.81);y(2,10453843,d(b,A,5.22),d(b+.27,A,5.22),d(b+.27,4.31,5.11),d(b,4.31,5.11),.147,.34);for(let I=0;I<13;I++){let D=b+n()*.26,B=d(D,A-.043-n()*.185,5.244);y(4,8874045,B,B,d(D+.026,A+.05,5.23),d(D,A+.05,5.23))}}x.set(4.46,0,7.07),m=-.36;for(let M of[-1,1]){let b=M*.91,A=d(b,.62,0);for(let I=0;I<24;I++){let D=(B,V)=>d(b,.62+V*Math.cos(B*r/24),V*Math.sin(B*r/24));v(D(I,.574),D(I+1,.574),.058,9069115),v(D(I,.624),D(I+1,.624),.017,3683638),I%2===0&&v(A,D(I,.57),.034,11371090)}v(d(b-.19,.62,0),d(b+.19,.62,0),.12,8872003,8),v(d(b*.66,.68,-1.01),d(b*.66,.147,2.19),.057,7360822);for(let I=0;I<5;I++){let D=.64+.133*I,B=M*(.538+I*.048);y(0,9596753,d(B,D,-.92),d(B,D,1.05),d(B+M*.04,D+.113,1.05),d(B+M*.04,D+.113,-.92),.88,.09),I<4&&y(0,9596494,d(-.565,D,M*.928),d(.565,D,M*.928),d(.62,D+.116,M*.928),d(-.62,D+.116,M*.928),.8,.08)}for(let I of[-.79,.79])v(d(.5*M,.53,I),d(.778*M,1.4,I),.046,7624254)}y(0,7951667,d(-.57,.61,-1),d(-.57,.61,1),d(.57,.61,1),d(.57,.61,-1)),v(d(-.94,.62,0),d(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let b=n()*28-14,A=n()*26-13;if(!(Math.abs(b)<5.28&&A<4.21&&A>-4.83)&&(Math.abs(A-4.48)<.63&&Math.abs(b)>1.58||Math.abs(Math.abs(b)-7.6)<.57||Math.abs(A-11.56)<.81||Math.abs(b)>8||A<-6.8||A>11.2||A>5&&Math.abs(b)>3.4&&n()<.24)){let I=.06+n()**2*.32;for(let D=0;D<8;D++){let B=new p(b+n()*.16,-.01,A+n()*.17),V=B.clone().add(new p(.016+n()*.017,0,.014)),H=B.clone().add(new p(n()*.38-.14,I*(.54+n()*.78),n()*.27-.11));y(4,[7694389,7629108,10454337,6314029][D%4],B,V,H,H,1,1,2.05)}}}let L=e("brown_mud_02Diffuse");u.forEach((M,b)=>{let A=new it;for(let[D,B,V]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])A.setAttribute(D,new Fe(B,V));let I=new rt({vertexColors:!0,map:f[b],side:bt});b<4&&(I.customProgramCacheKey=()=>"weather"+b,I.onBeforeCompile=D=>{D.uniforms.grit={value:L},D.vertexShader=`varying vec3 wPos;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),D.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+D.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${b===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${b===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),i.add(new Ge(A,I))});let P=E.flatMap((M,b)=>Array.from({length:12},(A,I)=>{let D=new Rr(new Qi({map:t,transparent:!0,depthWrite:!1,color:12695461}));return i.add(D),{p:M,k:b,i:I,o:D}}));return{shade:h,update(M){for(let{p:b,k:A,i:I,o:D}of P){let B=(I/12+M*.14+A*.13)%1;D.position.copy(b).add(new p(B*B*2+Math.sin(I+M)*.09,B*3.1,.11*Math.cos(I*M))),D.scale.setScalar(.86+3.61*B),D.material.opacity=.56*(1-B)}}}}function U0({scene:i,software:e,timber:t,glow:n,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,h=new Ot;function u(P){let M=h.load("textures/"+P+".jpg");return M.wrapS=M.wrapT=kt,M.anisotropy=e?1:6,M}t.map=u("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let f=new Ct({roughness:.94,map:u("old_stone_wallDiffuse"),vertexColors:!0});f.bumpMap=f.map,f.bumpScale=.009;let p=N0(i,u,n),g=u("brown_mud_02Diffuse"),x=u("sparse_grassDiffuse");g.colorSpace=x.colorSpace=Qe;let m=u("dirt_floorDiffuse"),d=u("dirt_floornor_gl");m.colorSpace=Qe,m.repeat.set(13,13),d.repeat.copy(m.repeat);let y=new Rt(64,64,144,144);y.rotateX(-c/2);let v=y.attributes.position,_=[];for(let P=0;P<v.count;P++){let M=v.getX(P),b=v.getZ(P),A=Math.max(Math.min((M-1.75)*2,(-b-3.6)*1.1),Math.min((M-4)*1.2,(-b+.42)*2)),I=si.smoothstep(Math.max(A,b-3.9,Math.abs(M)-5,-b-4),-1.25,1.25),D=Math.exp(-.83*M*M-.52*(b+2.48)**2),B=.64+.16*Math.sin(3*M+b)*Math.cos(2*b)+r()*.16-D*.42,V=Math.exp(-.44*M*M-.46*(b+2.74)**2);_.push(B*(.169+I*.59)+V*.74,B*(.146+I*.66)+V*.22,B*(.133+I*.71)+V*.06),v.setY(P,-.006+r()*.009+I*.004*Math.sin(4*b+M))}y.computeVertexNormals(),y.setAttribute("color",new Fe(_,3));let E=new rt({vertexColors:!0,map:m}),T={value:1};E.onBeforeCompile=P=>{P.uniforms.hearthLight=T,P.uniforms.grain={value:d},P.uniforms.sod={value:x},P.uniforms.mud={value:g},P.uniforms.ao={value:p.shade},P.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+P.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 vec2 uv=vMapUv/13.;
 vec2 w=(uv-.5)*vec2(64.,-64.);
 vec3 wet=texture2D(mud,vMapUv*.84).rgb;
 vec3 lawn=texture2D(sod,vMapUv*1.4).rgb;
 float path=abs(w.x+sin(w.y*.47)*.55);
 float verge=max(smoothstep(1.5,5.8,path+wet.r*9.)*smoothstep(4.,5.,w.y),smoothstep(7.,10.,max(abs(w.x),abs(w.y))));
 float lane=max(w.y-3.,max(-w.y-4.,abs(w.x)-5.));
 vec3 marks=texture2D(ao,uv).rgb;
 float rut=1.-smoothstep(.03,.19,abs(path-.76)+.12*wet.r);
 vec3 outdoor=mix(wet*2.24+vec3(.058,.046,.037),lawn*1.85+vec3(.041,.026,.012),verge);
 outdoor*=1.-.32*rut;
 float pool=smoothstep(.04,.085,wet.g)*smoothstep(.3,.76,rut);
 outdoor+=vec3(.19,.2,.22)*pool;
 outdoor*=.82+.18*sin(26.*wet.g+1.14*w.x+1.02*w.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,outdoor,smoothstep(-.84,1.71,lane));
 diffuseColor.rgb*=mix(vec3(1.),marks,smoothstep(-.64,.9,lane));
 vec2 hearth=w-vec2(0.,-2.74);
 diffuseColor.rgb*=1.+(hearthLight-1.)*exp(-.38*dot(hearth,hearth))*vec3(1.,.73,.42);
 vec3 grainN=texture2D(grain,vMapUv).rgb*2.-1.;
 diffuseColor.rgb*=clamp(1.+1.52*grainN.x+1.74*grainN.y,.17,1.96);
 `)};let L=new Ge(y,E);L.renderOrder=4,i.add(L);for(let P=0;P<780;P++){let M=r()*10-5,b=r()*8.7-4.35;if(!(Math.abs(M)<2.8&&Math.abs(b)<2.8&&r()<.88))if(r()<.48)s(M,.006,b,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let A=.009+r()**3*.055;a(M,.003,b,A,A*.45,A*.71,l,r()<.65?6837056:3156261)}}return{yard:p,rubble:f,hearthLight:T}}var Ia=new N;function Pn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ia.copy(e),Ia[n]=0,Ia.normalize();let c=.5*o/(o+a),h=1-Ia.angleTo(i)/l;return Math.sign(Ia[t])===1?h*c:a/(o+a)+c+c*(1-h)}var th=class extends Xt{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new N,x=.5/r;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Pn(g,l,"z","y",s,n),f[d+1]=1-Pn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[d+0]=1-Pn(g,l,"z","y",s,n),f[d+1]=1-Pn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[d+0]=1-Pn(g,l,"x","z",s,e),f[d+1]=Pn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[d+0]=1-Pn(g,l,"x","z",s,e),f[d+1]=1-Pn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[d+0]=1-Pn(g,l,"x","y",s,e),f[d+1]=1-Pn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[d+0]=Pn(g,l,"x","y",s,e),f[d+1]=1-Pn(g,l,"y","x",s,t);break}}};function k0({scene:i,fallback:e,hoodIron:t,software:n,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:h,light:u,batches:f,streetStone:p,streetWood:g}){let x=Math.PI,m=N;function d(_,E,T){for(let L=E+.23;L<3.42;L+=.114)r(new qt(.047,.009,5,10).scale(.73,1.6,1),s,o,_,L,T,0,L%.228<.114?0:x/2);a(_,E,T,.106,.106,.298,l,16763498);for(let L=0;L<6;L++)c(_+.112*Math.sin(L*x/3),E,T+.112*Math.cos(L*x/3),.018,.341,.018,s);a(_,E+.205,T,.052,.175,.131),a(_,E-.167,T,.142,.119,.058),h(_,E,T,.99,16755277,.53),u(_,E,T,16753232,1.64,4)}d(-2.33,2.34,-2.96),d(-1.87,2.54,3.26),i.add(new na(12179455,14194018,.46)),u(3.59,2.2,-4.75,12902911,10.8,7),u(5.46,2.51,-1.18,12902911,9.8,7),u(0,2.24,5.43,16772559,17,7),u(-1.4,2.7,.7,16758132,1.32,4.8);let y=i.children.filter(_=>_.isPointLight),v={value:0};for(let[_,E]of f){let T=Jc(E);if(_===p||_===g){let{position:M,normal:b,color:A}=T.attributes;for(let I=0;I<M.count;I++){let D=.46+.35*Math.min(1,M.getY(I)*.52)+.16*b.getZ(I)+.19*b.getY(I);A.setXYZ(I,D*A.getX(I),D*A.getY(I),D*A.getZ(I))}}E.forEach(M=>M.dispose());let L=_;if(n&&!_.isMeshBasicMaterial){let{position:M,normal:b,color:A}=T.attributes,I=new m,D=new m,B=new m;for(let V=0;V<M.count;V++){I.fromBufferAttribute(M,V),D.fromBufferAttribute(b,V);let H=.078+.004*D.y,X=.073+.035*D.y,O=.079+.057*D.y;for(let j of y){B.subVectors(j.position,I);let Q=B.length();if(Q>=j.distance)continue;let ne=Math.max(0,D.dot(B)/Q),pe=j.intensity*ne*(1-(Q/j.distance)**4)**2/(x*Math.max(.05,Q**1.65));H+=j.color.r*pe,X+=j.color.g*pe,O+=j.color.b*pe}A.setXYZ(V,H*A.getX(V),X*A.getY(V),O*A.getZ(V))}_.map&&(_.map.anisotropy=1),L=new rt({map:_.map,vertexColors:!0})}n&&!_.isMeshBasicMaterial&&(L.onBeforeCompile=M=>{M.uniforms.pulse=v,M.vertexShader=`uniform float pulse;
`+M.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(_===t?e:i).add(new Ge(T,L))}return v}function F0(i,e=!1){let t=Ca(587),n=Math.PI,{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:h}=L0(),u=14394748,f=10253138,p=8880505,g=4736840,x=10778957,m=new Map;function d(U,R,fe,$,ie,J,z=0,F=0,w=0){let S=U.index?U.toNonIndexed():U,{position:k,normal:q,uv:K}=S.attributes,te=new De(fe),me=[],ue=t(),ye=t(),ze=R===r;for(let le=0;le<k.count;le++){let Me=k.getX(le),Le=k.getY(le),Ue=k.getZ(le),Te=Math.abs(q.getY(le))>.65,Ke=Math.abs(q.getX(le))>.65,He=U.parameters,tt=ze&&He?.depth>Math.max(He.width,He.height),W=ze&&He?.height>He?.width,Se=Ke?Ue:Me,oe=Te?Ue:Le;K.setXY(le,ue+(ze?(tt?Ke?Le:Me:W?Se:oe)*.69:Se*.41),ye+(ze?(tt?Ue:W?oe:Se)*.37:oe*.41)),me.push(te.r,te.g,te.b)}S.setAttribute("color",new Fe(me,3)),S.rotateZ(w),S.rotateX(z),S.rotateY(F),S.translate($,ie,J),m.has(R)||m.set(R,[]),m.get(R).push(S)}function y(U,R,fe,$,ie,J,z=r,F=u,w=0,S=0,k=0,q=0){d(w&&!(e&&z===s&&w<=.025)?new th($,ie,J,1,w):new Xt($,ie,J),z,F,U,R,fe,q,S,k)}function v(U,R,fe,$,ie,J,z=o,F=g,w=0,S=0,k=16){d(new Ft($,ie,J,k),z,F,U,R,fe,w,0,S)}function _(U,R,fe,$,ie,J,z=s,F=p){d(new $o(1,0).scale($,ie,J),z,F,U,R,fe,0,t()*6,t()*.4)}function E(U,R,fe,$,ie,J,z=0){let F=new Ge(new Rt(ie,J),new rt({map:U,side:bt,transparent:!0,depthWrite:!1}));return F.position.set(R,fe,$),F.rotation.y=z,i.add(F),F}function T(U,R,fe,$,ie=.012,J=.91){let z=E(c,U,ie,R,fe,$);z.rotation.x=-n/2,z.material.opacity=J}function L(U,R,fe,$,ie,J){let z=new Rr(new Qi({map:h,color:ie,opacity:J,depthWrite:!1,blending:Di}));return z.position.set(U,R,fe),z.scale.setScalar($),i.add(z),z}function P(U,R,fe,$,ie,J){let z=new Vn($,ie,J,1.65);return z.position.set(U,R,fe),i.add(z),z}let{yard:M,rubble:b,hearthLight:A}=U0({scene:i,software:e,timber:r,glow:h,rand:t,box:y,flat:a,lump:_,brick:s}),I=[9985332,10053956,8606775,7557431,10713430],D=()=>I[Math.floor(t()*I.length)];for(let U of[-1,1]){for(let R=0;R<36;R++){let fe=(R-17.5)*.29;if(U===1||fe>1.66)continue;let $=3.55+t()*.11;y(fe,$/2-.04,U*(4.46+t()*.034),.289,$,.089,r,D(),0,0,(t()-.5)*.002)}for(let R=0;R<31;R++){let fe=(R-15)*.29;U===1&&fe<.04||y(U*(5.14+t()*.036),1.76,fe,.29,3.65,.088,r,D(),0,n/2)}for(let R of[-5,-1.74,1.74,5])y(R,1.79,U*4.29,.222,3.65,.24,r,f,.009),T(R,U*4.29,1.05,1.17),U>0&&T(R-.24,3.46,.76,3.4,.013,.48),y(R,.145,U*4.29,.285,.31,.295,s,p,.025);for(let R of[-4.25,-.07,4.25])y(U*5,1.8,R,.235,3.65,.24,r,f,.014),y(U*4.52,2.92,R,.147,1.67,.169,r,f,.008,0,U*.79);y(0,3.38,U*4.25,10.4,.26,.25,r,f),y(U*5,3.38,0,.25,.26,9,r,f),y(-1.67,.24,-4.32,6.56,.14,.12,r,f),U<0&&T(0,U*4.34,17,2.45),T(4.8*U,0,2,12)}for(let U=-12;U<=12;U++)y(U*.46,3.74,0,.455,.1,10.32,r,D(),0,0,0,-.044);for(let U of[-4.25,-2,0,2,4.25])y(0,3.375+.044*U,U,10.4,.216,.22,r,f,.01);for(let U=-5;U<=5;U++)y(U,3.58,0,.13,.167,10.18,r,f,0,0,0,-.044);y(0,.37,-3.63,2.35,.76,1.51,b,6771781),y(0,1.44,-4.075,2.35,1.59,.42,b,2300952),y(0,.745,-3.53,2.68,.138,1.67,s,4800053,.024);for(let U of[-1.066,1.066])y(U,1.375,-3.635,.208,1.192,1.275,b,7690051),y(U,1.475,-3.03,.074,1.38,.074,o,g);let B=new ft,V=o.clone();i.add(B),e||R0(i,B,r),C0({box:y,cyl:v,piece:d,timber:r,metal:o,iron:g,beam:f,oak:u,brick:s,rand:t,software:e,lit:l,halo:L});let H=new Ft(.39,1,1.08,4,1,!1,n/4);H.scale(1.92,1,1.21),d(H,V,3550504,0,2.63,-3.62),y(0,2.073,-3.62,2.77,.149,1.763,V,g,.019),y(0,3.418,-3.62,1.06,.77,.685,V,2695972);for(let U=-1.27;U<1.34;U+=.19)v(U,2.072,-2.73,.018,.018,.034,V,8880506,n/2,0,8);for(let U=0;U<110;U++){let R=t()*1.86-.93,fe=-2.88-t()*.47;_(R,.82+t()*.07,fe,.1,.069,.081,t()<.32?l:s,t()<.5?14958344:4726806)}for(let U=0;U<90;U++){let R=t()*1.65-.825,fe=-3.42+t()*.48;_(R,.865+t()*.035,fe,.057,.024,.044,l,t()<.28?16759367:13184004)}if(!e)for(let U=0;U<150;U++){let R=(t()-.5)*2.83,fe=-2.69+t()**2*1.38,$=Math.abs(R)<1.47&&fe<-1.84?.037:.005,ie=.009+t()**4*.044;_(R,$,fe,ie,.45*ie,.74*ie,s,t()<.28?11183258:2762274)}let X=e?null:I0(i,h),O=D0(i,0,.81,-3.26),j=P(0,1.26,-2.78,16742438,8,6),Q=L(0,1.18,-2.7,3.6,16737557,.58);T(0,-3.04,5,2.4),P0({piece:d,software:e,shadow:T,box:y,cyl:v,timber:r,beam:f,oak:u,metal:o,iron:g,brick:s,brass:x,lump:_,rand:t});let ne=-1.72,pe=.46;T(ne,pe,2.2,1.8),T(ne-.36,pe-.24,1.86,1.23,.013,.62),v(ne,.325,pe,.38,.444,.65,r,f,0,0,13);for(let U of[.095,.58])v(ne,U,pe,U<.4?.46:.404,U<.4?.46:.404,.054);y(ne,.69,pe,.68,.126,.361,o,g,.024),y(ne,.812,pe,.378,.23,.29,o,g,.03),y(ne,.953,pe,.832,.179,.338,o,5855321,.028),y(ne,1.055,pe,.876,.065,.342,o,11183521,.012),v(ne-.62,.975,pe,.017,.145,.473,o,7367783,0,n/2),y(ne+.45,.93,pe,.25,.134,.282,o,g,.02),y(ne+.12,1.105,pe+.12,.066,.056,.58,r,u,.012,-.53),y(ne+.22,1.158,pe-.057,.32,.138,.136,o,6380629,.016,-.53);for(let U=0;U<5;U++)for(let R=0;R<5-U;R++)v(-4.5+R*.38+U*.19,.19+U*.33,3.51,.19,.19,1+t()*.21,r,u,n/2,0,10);y(0,2.86,4.49,1.16,.57,.088,r,9657912,.012);for(let U of[-.442,.442]){y(U,3.21,4.459,.045,.36,.048,o,g);for(let R of[2.67,3.05])v(U,R,4.55,.024,.022,.04,o,9799028,n/2)}ee(0,2.875,4.553,.19,0),T(4.21,1.12,2.52,3.6),y(4.29,.392,1.12,1.32,.19,2.31,r,f,.027);for(let U of[-1,1])for(let R of[-1,1])y(4.29+U*.598,.34,1.12+R*1.08,.126,.681,.126,r,u,.019);y(4.29,.552,1.12,1.21,.231,2.17,s,14796193,.087),y(4.29,.696,.421,.94,.222,.491,s,15126954,.1,.062),y(4.29,.652,1.52,1.237,.125,1.374,s,6702388,.04);let ve=new rt({map:r.map,vertexColors:!0}),G=new rt({map:b.map,vertexColors:!0});i.background=new De(11381148),i.fog=new Tr(9602163,.017);for(let[U,R,fe]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){T(U,R,1.83,1.68,.023,.7),v(U,.55*fe,R,fe,.83*fe,1.1*fe,ve,u),v(U,1.65*fe,R,.83*fe,fe,1.1*fe,ve,f);for(let $ of[.24,1,1.95])v(U,$*fe,R,($===1?1.01:.89)*fe,($===1?1.01:.89)*fe,.06,l,4470834)}for(let U=0;U<5;U++){let R=2.37+U%3*.75,fe=U<3?.332:.98;y(R,fe,-8.43,.721,.635,.619,ve,u);for(let $ of[-1,1])y(R,fe+.269*$,-8.1,.732,.073,.054,ve,f);y(R,fe,-8.086,.818,.067,.041,ve,f,0,0,.658)}d(new qt(.682,.05,7,44),ve,f,3.42,.69,-7.93,.18);for(let U=0;U<7;U++)y(3.42,.69,-7.93,.034,1.39,.036,ve,f,0,0,U*n/7,.18);v(3.42,.69,-7.93,.104,.104,.25,ve,u,n/2),T(3.13,-8.47,4.3,2.26,.023,.8);for(let U=0;U<350;U++){let R=1.69+t()*8.04,fe=-4.7-t()*3.92,$=.023+t()**3*.086;_(R,.002,fe,$,$*.49,$*.695,G,t()<.6?8546373:7693658)}for(let U=0;U<5;U++)d(new qt(.162+U*.011,.011,6,22).scale(.79,1.82,1),r,15711864,-2.024,2.47,-3.993+U*.018,0,.21,U*.046);function ee(U,R,fe,$,ie){let J=new qt($,.024,6,26,n*1.52);J.scale(1,1.19,.48),J.rotateZ(n*.746+ie),d(J,o,9801866,U,R,fe),v(U,R+$*1.01,fe-.03,.017,.017,.132,o,g,n/2);for(let z=0;z<7;z++){let F=ie+n*(.84+.22*z);v(U+$*Math.cos(F),R+1.19*$*Math.sin(F),fe+.014,.009,.009,.004,a,1380622,n/2,0,6)}}y(-3.01,2.73,-4.177,2.55,.203,.119,r,u);for(let U=0;U<6;U++)ee(-4.02+U*.388,2.62,-4.044,.121+t()*.03,t()*.37-.18);for(let U of[-1.74,1.74])for(let R=0;R<2;R++)ee(U,1.59+R*.39,-4.109,.127,t()*.27-.145);y(-1.54,.079,-.586,.66,.128,.512,r,u);for(let U of[-1,1])y(-1.54+U*.312,.18,-.586,.04,.19,.51,r,f),y(-1.54,.18,-.586+U*.24,.635,.19,.042,r,f);for(let U=0;U<47;U++){let R=-1.74+t()*.4,fe=-.73+t()*.31,$=.153+U*.0019;v(R,$,fe,.01,.001,.137,o,8617073,0,n/2,6),v(R-.065,$,fe,.02,.02,.011,o,11182743,0,n/2,6)}T(-1.54,-.61,1.03,.93);for(let U=0;U<1;U++)y(3.98,.982+U*.092,-3.78,.396,.088,.48,s,[7613985,2572346,f,8274468][U],.016,U*.113);for(let U of[-1,1]){y(3.17+U*.161,.954,-3.42,.31,.046,.432,a,15390384,.008,0,U*.062);for(let R=0;R<10;R++)y(3.17+U*.161,.988,-3.57+R*.033,.172+t()*.059,.003,.006,a,f)}v(2.61,1.279,-3.65,.022,.028,.68,o,x),v(2.61,.97,-3.65,.114,.165,.075,o,x),y(2.61,1.57,-3.65,.674,.027,.034,o,x);for(let U of[-1,1]){let R=2.61+U*.27;v(R,1.21,-3.65,.144,.083,.056,o,x);for(let fe of[-1,1])y(R+.053*fe,1.4,-3.65,.008,.361,.008,o,x,0,0,fe*.32)}let ge=k0({fallback:B,hoodIron:V,scene:i,software:e,piece:d,metal:o,iron:g,cyl:v,lit:l,box:y,halo:L,light:P,batches:m,streetStone:G,streetWood:ve}),ae=new it,be=[],Ie=[];for(let U=0;U<300;U++)be.push(t()*8-4,t()*3.5,t()*7-3.5),Ie.push(.85,.65,.31);ae.setAttribute("position",new Fe(be,3)),ae.setAttribute("color",new Fe(Ie,3));let _e=new Jn(ae,new Hn({size:.023,map:h,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));i.add(_e);let ke=new it,he=new Fe(new Float32Array(135),3);return ke.setAttribute("position",he),i.add(new Jn(ke,new Hn({size:.016,color:16756039}))),U=>{X?.(U),M.update(U),O.value=U;let R=document.querySelector("#working:not(:has(.dawn))")?1:0;_e.position.y=.13*Math.sin(U*.47);for(let fe=0;fe<45;fe++){let $=(U*(.5+.24*Math.cos(fe))+fe*.3351)%1;he.setXYZ(fe,Math.cos(fe*74)*.79+.065*Math.sin(U*3+fe),.86+$*(1+R*.6),-2.78-.14*Math.sin(fe))}he.needsUpdate=!0,j.intensity=10.8+R*(4+3*Math.sin(U*10))+.64*Math.sin(12*U)+.42*Math.sin(18.4*U),j.intensity+=.88*Math.sin(6.3*U+Math.sin(4.9*U)),ge.value=j.intensity/8-1,A.value=j.intensity/9,Q.material.opacity=.56+.055*Math.sin(12*U)}}var Jr=["Refine","Smelt","Trade","Forge","Rest"],eo="makers-practice-v1",O0="makers-intro-v1";function B0(i){let e=!1,t,n=0,r=!1,s=i.shop;function o(g){Reflect.deleteProperty(s,"lots"),Reflect.deleteProperty(s,"shift"),Object.assign(s,g.shop),Object.assign(i,g,{shop:s})}function a(){try{return JSON.parse(localStorage.getItem(eo)||"null")}catch{return null}}function l(){try{return localStorage.setItem(eo,JSON.stringify({career:i,stage:n})),sessionStorage.setItem(eo,"playing"),!0}catch{return!1}}function c(){r=!0;try{localStorage.setItem(O0,"yes")}catch{}}function h(g=!1){if(e)return;let x=g&&a();t=structuredClone(i),e=!0,n=x?x.stage:0,o(x?x.career:{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1,shop:$s()}),c(),l()}function u(){if(e){n<8&&l(),o(t),e=!1;try{sessionStorage.removeItem(eo),n===8&&localStorage.removeItem(eo)}catch{}}}try{r=!!localStorage.getItem(O0),sessionStorage.getItem(eo)&&a()&&h(!0)}catch{}let f=[[0,"ref0","Make charcoal","Select the hardwood recipe. Watch the clock as you work. Each batch spends stamina, adds charcoal to your supplies and earns Smithing XP."],[1,"smelt0","Recover metal","Select the river watch relic. It leaves your inventory and gives you metal, experience and a new design."],[3,"openTools","Earn your first silver","Open Tools, make ten nails and sell the batch for 3 silver. This lesson grants Smithing 5. Exit when done. In career, keep batches in stock for orders."],[3,"stamp","Choose your signature","Select Choose your mark. Pick a symbol and trace the numbered points once. Future work will carry your signature."],[3,"craft","Finish your first piece","For this lesson only, borrow Smithing 100. Open the forge, choose all four parts and forge a sword. Choose Commission to inspect it."],[5,"inspect0","Inspect and deliver","Select Inspect to return to the finished piece. Choose a finish, then deliver it to Captain Mara."],[2,"buy0","Buy supplies","Buy four hardwood for 3 silver. Compare your stock and remaining balance before you buy."],[4,"sleep","End your shift","In career the bed also saves games. Rest advances wages and deadlines. This restores stamina and refreshes the free salvage at Trade."]];function p(){e&&(n===0&&s.stock[1]&&n++,n===1&&s.stock[4]>=2&&n++,n===2&&s.practice&&i.silver>=3&&(s.xp=Math.max(s.xp,50),n++),n===3&&i.signature&&n++,n===4&&(s.end=Math.max(4,s.end),s.xp=Math.max(1e3,s.xp)),n===4&&s.items.some(g=>g.id&&g.type===0)&&n++,n===5&&i.count&&n++,n===6&&s.stock[0]>=10&&n++,n===7&&s.day>1&&n++)}return{get active(){return e},get intro(){return!r},get resumable(){return a()?.stage<8},get stage(){return n},get task(){return f[n]},get total(){return f.length},start:h,leave:u,dismiss:c,save(){return p(),l()}}}var Vd=[...Jr,"Guild poster","Market rates","Coffee & food","Display","Straw knight"],nh=[[-3.23,1.45,-3.52,-3.22,-2.13],[0,1.85,-3.1,0,-1.62],[3.28,1.55,-3.62,3.28,-2.18],[-1.74,1.32,.46,-1.72,1.85],[4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12],Js],Xb=[[-4.33,-3.07,6,7],[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],[-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],[-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],[-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]];function Gd(i,e){let t=Math.abs(i)<4.56&&e>-3.78&&e<3.95,n=Math.abs(i)<1.2&&e>=3.9&&e<4.85,r=Math.abs(i)<7.26&&e>4.63&&e<11.22;return(t||n||r)&&!Xb.some(([s,o,a,l])=>i>s-.22&&i<o+.22&&e>a-.22&&e<l+.22)}function qb(i,e,t,n){let s=[{x:i,z:e,prev:null}],o=new Set;for(let a=0;a<s.length;a++){let l=s[a];if(Math.hypot(l.x-t,l.z-n)<.15){let c=[{x:t,z:n}];for(let h=l;h.prev;h=h.prev)c.push(h);return c.reverse()}for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=l.x+.16*c,f=l.z+.16*h,p=Math.round(u/.16)*100+Math.round(f/.16);!o.has(p)&&Gd(u,f)&&(o.add(p),s.push({x:u,z:f,prev:l}))}}return[]}function z0(i,e,t,n,r,s,o,a,l){i.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips">WASD to walk &nbsp; \xB7 &nbsp; Drag to look &nbsp; \xB7 &nbsp; E to interact &nbsp; \xB7 &nbsp; H to hide labels</div>';let c=w=>document.getElementById(w),h=c("walkCanvas"),u=c("use"),f=c("stick"),p=Vd.map((w,S)=>{let k=document.createElement("button");return k.className="pin",k.id="walk"+S,k.textContent=w,k.onclick=()=>fe(S),c("places").append(k),k}),g,x,m,d,y,v,_,E=document.getElementById("scene").getContext("webgl2"),T=E?.getExtension("WEBGL_debug_renderer_info"),L=Uc(),P=!1,M,b=T&&/swiftshader|llvmpipe|software/i.test(E.getParameter(T.UNMASKED_RENDERER_WEBGL)),A=L==="low"||L==="auto"&&b,I=new N(-1.48,1.59,10.43),D=new N,B=0,V=-.202,H=-.058,X=0,O=0,j=0,Q=-1,ne=[],pe=-1,ve=0,G=0,ee=null,ge=!1,ae=!0,be=new Set,Ie=(w,S,k)=>Math.min(k,Math.max(S,w)),_e=M0(s);function ke(){ge&&t()&&_e.start()}document.addEventListener("pointerdown",ke),document.addEventListener("keydown",ke),c("sound").addEventListener("click",()=>{ke(),_e.volume()});function he(){if(!m||!h.clientWidth)return;let w=h.clientWidth,S=h.clientHeight;x.aspect=w/S,x.fov=Ie(89-17*w/S,56,82),x.updateProjectionMatrix(),m.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((A?61e4:P?33e5:165e4)/(w*S)))),m.setSize(w,S,!1),ae=!0}function U(){g=new Ar,g.background=new De(2365713),g.fog=new Tr(3154204,.037),x=new Et(64,1,.038,78),m=new Vs({canvas:h,antialias:!A,powerPreference:"high-performance"});let w=m.extensions.has("EXT_color_buffer_float");P=!!(w&&!A&&(L==="high"||L==="auto"&&!matchMedia("(pointer: coarse)").matches)),w&&!A&&(g.environment=Mm(m),g.environmentIntensity=.22),M=P?Sm(m,x):S=>m.render(S,x),d=F0(g,A),p0(g),y=d0(g),v=f0(g,o,a),_=b0(g,x,i,o,a,l,_e.trial),new ResizeObserver(he).observe(h),he()}function R(){be.clear(),ne=[],pe=-1,ee=null,ve=G=0,f.firstElementChild.style.transform=""}function fe(w){if(!ge)return;r(),R(),pe=w;let[,,,S,k]=nh[w];ne=qb(I.x,I.z,S,k),ne.length||(pe=-1,ae=!0)}function $(w){if(R(),document.pointerLockElement===h&&document.exitPointerLock(),w===9){if(!l())return;I.set(Js[3],1.59,Js[4]),V=0,H=-.18,ae=!0,_.enter();return}e(w>=5?w+4:w)}function ie(w,S){!ge||n()||(ne=[],pe=-1,V-=w*.0036,H=Ie(H-S*.0036,-1.24,1.27),ae=!0)}function J(){Q!==-1?$(Q):u.dataset.station&&fe(+u.dataset.station)}u.onclick=J;function z(){Q=-1;let w=1/0,S=h.clientWidth,k=h.clientHeight;for(let K=0;K<nh.length;K++){let[te,me,ue]=nh[K],ye=Math.hypot(te-I.x,ue-I.z);D.set(te,me,ue).project(x);let ze=ye<2.18,le=Math.abs(D.x)+ye*.13;if(K===9&&!l()){p[K].hidden=!0;continue}ze&&D.z<1&&Math.abs(D.x)<1.18&&le<w&&(Q=K,w=le);let Me=p[K];Me.hidden=I.z>5&&K!==0&&K!==1&&K!==9||K===9&&(I.z<4.6||!l())||D.z>1||D.z<0||Math.abs(D.x)>.94||D.y>.84||D.y<-.88||pe>=0,Me.hidden||(Me.style.left=Ie((D.x+1)*S/2,48,S-48)+"px",Me.style.top=Ie((1-D.y)*k/2,70,k-96)+"px")}Q>=0&&(p[Q].hidden=!0);let q=p.filter(K=>!K.hidden);for(let K=0;K<q.length;K++)for(let te=0;te<K;te++){let me=q[K],ue=q[te];Math.abs(parseFloat(me.style.left)-parseFloat(ue.style.left))<106&&Math.abs(parseFloat(me.style.top)-parseFloat(ue.style.top))<43&&(me.style.top=parseFloat(ue.style.top)+46+"px")}u.hidden=pe<0&&Q<0,u.hidden||(u.textContent=pe>=0?"Walking to "+Vd[pe]+"\u2026":"E  \xB7  "+Vd[Q]),u.disabled=pe>=0}function F(w){if(!ge)return;if(O=requestAnimationFrame(F),!t()){R(),_e.volume(),ae=!0,X=w;return}let S=Math.max(0,Math.min(ne.length?.42:.12,(w-X)/1e3));X=w;let k=le=>Number(be.has(le)),q=k("d")-k("a")+ve,K=k("s")-k("w")+G,te=I.x,me=I.z,ue=!1,ye=-1;if(A&&!_.active&&!ae&&!ne.length&&!be.size&&!ve&&!G&&w-B<(n()?800:160))return;if(B=w,!n()){let le=k("arrowright")-k("arrowleft"),Me=k("arrowdown")-k("arrowup");if((le||Me)&&ie(le*S*500,Me*S*400),ne.length){let Le=S*3.55;for(;ne.length&&Le>0;){let tt=ne[0],W=Math.hypot(tt.x-I.x,tt.z-I.z);W<=Le?(I.x=tt.x,I.z=tt.z,Le-=W,ne.shift()):(I.x+=(tt.x-I.x)*Le/W,I.z+=(tt.z-I.z)*Le/W,Le=0)}let[Ue,Te,Ke]=nh[pe],He=Math.atan2(I.x-Ue,I.z-Ke)-V;V+=Math.atan2(Math.sin(He),Math.cos(He))*Math.min(1,S*7),H+=(-.21-H)*Math.min(1,S*6),ue=!0,ne.length||(ye=pe,V=Math.atan2(I.x-Ue,I.z-Ke),H=[5,6].includes(ye)?.1:ye===7?-.4:ye===8?-.04:-.26)}else if(q||K){let Le=S*(be.has("shift")?3.8:2.35)/Math.max(1,Math.hypot(q,K)),Ue=I.x+(q*Math.cos(V)+K*Math.sin(V))*Le,Te=I.z+(K*Math.cos(V)-q*Math.sin(V))*Le;Gd(Ue,I.z)&&(I.x=Ue),Gd(I.x,Te)&&(I.z=Te),ue=!0}}let ze=Math.hypot(I.x-te,I.z-me);ue&&(j+=ze*7.8),x.position.copy(I),x.position.y+=ze?.012*Math.sin(j):0,x.rotation.set(H,V,0,"YXZ"),x.updateMatrixWorld(),(ue||ae||ye>=0)&&(z(),ae=!1),ye>=0&&($(ye),ae=!0),_e.update(Math.hypot(I.x,I.z+3.2),ze,I.x,I.z,V),d(w*.001),y(w*.001),_.update(w),M(g)}return document.addEventListener("keydown",w=>{if(document.getElementById("working")||!ge||!t()||w.altKey||w.ctrlKey||w.metaKey)return;let S=w.key.toLowerCase();if(_.active){S==="escape"&&_.leave();let k=[" ","r","f"].indexOf(S);k>=0&&(w.preventDefault(),w.repeat||_.swing(k));return}if(S==="h"&&!w.repeat&&!n()){i.classList.toggle("quiet");return}if(S==="j"&&!n()&&!w.repeat){$(-1);return}if(S==="escape"){R(),r();return}n()||["INPUT","SELECT"].includes(w.target.tagName)||(S==="e"&&!w.repeat&&pe<0&&Q>=0&&J(),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(S)&&(w.preventDefault(),be.add(S),pe=-1,ne=[],ae=!0))}),window.addEventListener("keyup",w=>be.delete(w.key.toLowerCase())),window.addEventListener("blur",R),h.oncontextmenu=w=>{_.active&&w.preventDefault()},h.onpointerdown=w=>{if(_.active){_.swing(w.button===2?1:w.button===1?2:0);return}if(n()){r();return}h.focus(),h.setPointerCapture(w.pointerId),ee={id:w.pointerId,x:w.clientX,y:w.clientY}},h.onpointermove=w=>{ee?.id!==w.pointerId||document.pointerLockElement===h||(ie(w.clientX-ee.x,w.clientY-ee.y),ee.x=w.clientX,ee.y=w.clientY)},h.onlostpointercapture=()=>ee=null,h.ondblclick=()=>{!_.active&&!n()&&h.requestPointerLock?.()?.catch?.(()=>{})},document.addEventListener("mousemove",w=>{document.pointerLockElement===h&&ie(w.movementX,w.movementY)}),f.onpointerdown=w=>{f.setPointerCapture(w.pointerId),ne=[],pe=-1,f.onpointermove(w)},f.onpointermove=w=>{if(!f.hasPointerCapture(w.pointerId))return;let S=f.getBoundingClientRect(),k=w.clientX-S.left-S.width/2,q=w.clientY-S.top-S.height/2,K=Math.max(28,Math.hypot(k,q));ve=k/K,G=q/K,f.firstElementChild.style.transform="translate("+ve*27+"px,"+G*27+"px)"},f.onlostpointercapture=()=>{ve=G=0,f.firstElementChild.style.transform=""},{go:fe,exhibit(w){v?.(w)},set(w){_?.leave(),R(),_e.volume(),cancelAnimationFrame(O),ge=w,w?(m||U(),he(),ae=!0,X=performance.now(),O=requestAnimationFrame(F)):document.pointerLockElement===h&&document.exitPointerLock()},pause(){_?.leave(),document.pointerLockElement===h&&document.exitPointerLock(),R(),ae=!0}}}function H0(i,e,t,n,r,s,o,a,l,c,h,u){let f=z=>document.getElementById(z),p=f("desk"),g=f("shop"),x=document.querySelector("main"),m=-1,d="",y=!1,v=()=>!g.hidden&&!document.querySelector("dialog[open]:not(#working)"),_=z0(f("world"),D,v,()=>y,T,l,yt,qs,()=>c.active?null:e);function E(z){_.go(z)}function T(){y=!1,g.classList.remove("reading"),_.pause()}f("log").onclick=()=>y?T():D(),new MutationObserver(()=>{g.hidden&&_.set(!1)}).observe(g,{attributes:!0,attributeFilter:["hidden"]});function L(){if(!c.task)return;let z=c.task[0];z===5?D(5):E(z)}function P(){let z=f("lesson");if(z.hidden=!c.active,p.querySelectorAll(".target").forEach(me=>me.classList.remove("target")),!c.active)return;if(!c.task){let me="<small>TRAINING COMPLETE</small><p>You delivered Last Crossing, bought supplies and rested. Your practice balance is "+i.silver+' silver.</p><button class="primary finishLesson">Return to career</button>';z.innerHTML=me,f("advice").innerHTML=me,document.querySelectorAll(".finishLesson").forEach(ue=>ue.onclick=h);return}let[F,w,S,k]=c.task,q=F===5?"Inventory":Jr[F],K="<small>FIRST SHIFT \xB7 "+(c.stage+1)+" / "+c.total+"</small>",te='<button class="route">'+(F===5?"Open ":"Walk to ")+q+" \u2192</button>";z.innerHTML=K+"<strong>"+S+"</strong>"+te,f("advice").innerHTML=K+"<p>"+(m===F?k:"Next, "+S.toLowerCase()+".")+"</p>"+(m===F?"":te),document.querySelectorAll(".route").forEach(me=>me.onclick=L),p.querySelectorAll(".action,.primary,select,.row button").forEach(me=>{me.id!==w&&!me.closest(".deskNav")&&!me.id.startsWith("visit")&&(me.disabled=!0)}),m===F&&f(w)&&(f(w).classList.add("target"),(w==="stamp"||w==="craft")&&f("designInfo")&&(f("designInfo").open=!1))}let M=new Map;function b(z,F,w=!0,S="",k="action"){let q="act"+M.size;return M.set(q,F),`<button data-act="${q}" ${S?'id="'+S+'"':""} class="${k}" ${w?"":"disabled"}>${z}</button>`}let A=(z,F,w="")=>b(z,F,!0,w,"link"),I=1;function D(z=-1){I=1,_.pause(),y=!0,g.classList.add("reading"),m=z,d="",ie(),p.scrollTop=0}function B(z){z&&(d=z,t(),n(330+Je(e)*2),ie(),p.scrollTop=0)}function V(){return'<hr><small>SUPPLIES</small><div class="bag">'+zt.map((z,F)=>`<span><b>${e.stock[F]}</b> ${z}<div class="by">${li(Cn(e)[F])}</div></span>`).join("")+"</div>"}function H(){return e.stamina<10?[4,"Rest at the cot to recover stamina."]:e.stock[1]?!e.practice&&!e.stock[2]?[2,"Collect ore at the counter for your practice batch."]:e.practice?!Yr(e)||e.stock[4]<2?e.items.length?[1,"Smelt a spare weapon for metal and designs."]:!e.stock[2]&&e.stock[3]<2?[2,"Collect iron ore at the counter."]:[0,"Refine ore and crude iron for more practice."]:Je(e)<10?[0,"Refine supplies to reach Smithing 10 for your first dagger."]:e.stamina<Kr?[4,"Rest before starting a new piece."]:[3,"Visit the forge. Your highest available family depends on Smithing."]:[3,"Choose Forge \u2192 Tools and make a batch of nails."]:e.stock[0]>=2?[0,"Refine hardwood into charcoal."]:[2,"Collect hardwood from the trading counter."]}function X(){let[z,F]=H();return"<p>"+F+"</p>"+b("Walk to "+Jr[z]+" \u2192",()=>E(z),!0,"next")}function O(){let z=o();return(c.active?"":'<div class="milestone">'+Yc(e)+"<br>Renown "+e.shift.rep+" \xB7 "+Ma(e)+"</div>"+b(Je(e)<30&&!zi(e).length?"Visitors arrive at Smithing 30":"Village orders \xB7 "+zi(e).length,()=>D(8),!0,"orders")+b("Production & staff",()=>D(7),!0,"staff"))+(c.active?"":'<div class="two">'+b("Guild poster",()=>E(5),!0,"visitPoster")+b("Market rates",()=>E(6),!0,"visitMarket")+b("Coffee & food",()=>E(7),!0,"visitFood")+b("Display",()=>E(8),!0,"visitDisplay")+"</div>"+b("Yard \xB7 Straw knight",()=>E(9),!0,"visitKnight"))+"<small>RIVER GATE \xB7 DAY "+e.day+"</small><h1>The smithy</h1>"+(z.locked?"<p>Next patron at "+z.required+" renown</p>":Yr(e)?"<p>Commission \xB7 "+z.title+'</p><div class="by">'+z.client+" awaits a sword \xB7 Smithing 100.</div>":'<p>Earn your place at the anvil before taking a commission.</p><div class="by">'+(e.practice?"\u2713":"\u25C7")+" Make nails &nbsp; \xB7 &nbsp; "+Math.min(5,Je(e))+" / 5 Smithing</div>")+"<hr><small>NEXT STEP</small>"+X()+('<hr><small>WALK TO</small><div class="two">'+Jr.map((F,w)=>b(F,()=>E(w),!0,"visit"+w)).join("")+"</div>")+V()}function j(){return'<div class="by">Smithing '+Je(e)+" \xB7 "+e.stamina+" stamina</div>"}let Q=(z,F,w)=>Sa(e,z,F,n,w),ne=g0(i,b,B,D,Q,()=>E(3));function pe(){if(!v()||Wn||c.active||Je(e)<30||document.hidden)return;let z=e.shift,F=zi(e).find(q=>!q.due&&!q.seen);if(!F||z.visitDay===e.day)return;_.pause();let w=document.createElement("dialog");w.id="visitor";let S={},k=(q,K,te,me)=>(S[me]=K,'<button id="'+me+'" class="'+(me.startsWith("accept")?"primary":"sub")+'">'+q+"</button>");w.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+ne.orders(F,k)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(w),w.onclose=()=>w.remove(),w.onclick=q=>{let K=q.target.id;(K==="later"||S[K])&&(w.close(),w.remove(),S[K]&&(D(8),S[K]()))},w.showModal(),F.seen=!0,z.visitDay=e.day,t(),n(580)}function ve(){return"<p>One serving of each per day. Stamina stops at 100.</p>"+rd.map((z,F)=>{let w=e.shift.meals?.[F]===e.day;return b(z.name+" \xB7 "+z.price+' silver<div class="by">'+(w?"Back tomorrow":"+"+z.gain+" stamina")+"</div>",()=>B(r0(i,F)),!w&&e.stamina<100&&i.silver>=z.price,"meal"+F)}).join("")+b("Return to work",T)}function G(){return[!1,!0].map(z=>"<small>"+(z?"Dagger table":"Wall rack")+"</small>"+(jc(e.items,z).map(F=>'<p class="stockLine">'+u.image(F)+F.name+" \xB7 #"+F.id+" \xB7 "+F.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+b("Inspect stock",()=>u.open(!1,!0))}let ee=performance.now(),ge=0;function ae(){f("log").textContent="Day "+e.day+" \xB7 "+Zs(e)+" \xB7 Journal",f("world").style.filter="brightness("+(e.shift.minute<360||e.shift.minute>=1260?.57:e.shift.minute>=1020?.8:1)+")",f("deskTime")&&(f("deskTime").textContent="D"+e.day+" \xB7 "+Zs(e).slice(0,5)),f("queue")&&(f("queue").textContent=hd(e))}setInterval(()=>{let z=performance.now(),F=(z-ee)/1e3;ee=z;let w=Qt(e);if(i.loading||pe(),i.loading||document.querySelector("#working .dawn")||document.hidden||Wn!==e&&!w.queue.length)return;let S=w.queue.length,k=e.day;if($c(i,F),(k!==e.day||S!==w.queue.length||z-ge>1e3)&&(ge=z,t(),g.hidden&&(k!==e.day||S!==w.queue.length)&&u.refresh(),!g.hidden&&(k!==e.day||S!==w.queue.length))){let q=p.querySelector(".scrollDesk")?.scrollTop||0;ie(),p.querySelector(".scrollDesk").scrollTop=q}ae()},200),window.addEventListener("pagehide",()=>{!i.loading&&e.shift?.queue.length&&t()});function be(){return c.active?"":'<small>Batch size</small><div class="row">'+Array.from({length:10},(z,F)=>b((I===F+1?"\u25C6":"")+(F+1),()=>{I=F+1,ie()},!0,"batch"+(F+1),"link")).join("")+"</div>"}function Ie(){return j()+be()+nd(e).map(([[z,F],[w,S],k],q)=>{let K=ya(e,10)*I,te=hi(e,q?q<4?3.5:5:2.5)*I,me=$r(e)>=k&&e.stock[z]>=F*I&&(!q||e.stock[1]>=I)&&Wc(e)>=K;return b(F*I+" "+zt[z]+" \u2192 "+S*I+" "+zt[w]+(q===7?" + "+I+" crude iron":"")+'<div class="by">'+($r(e)<k?"Requires Smithing "+k:(q?I+" charcoal \xB7 ":"")+K+" stamina \xB7 "+te.toFixed(1)+"s")+"</div>",()=>Q("Refining "+zt[w],te,()=>{let ue=[],ye=e.xp;for(let ze=0;ze<I;ze++){let le=Oi(Je(e),k).q;if(!Jm(e,q))break;or(e,w,S,le),q===7&&or(e,3,1,le),ue.push(le)}B(li(ue)+" \xB7 +"+(e.xp-ye)+" XP \xB7 "+S*ue.length+" "+zt[w])}),me,"ref"+q)}).join("")+V()}function _e(){return j()+be()+"<p>Choose the first piece. The batch consumes the listed pieces in order.</p>"+(e.items.map((z,F)=>{let w=e.items.slice(F,F+I),S=w.reduce((q,K)=>q+hi(e,3+K.tier*.55),0),k=ya(e,16)*I;return b(w.map(q=>q.name+(q.id?" #"+q.id:"")).join(" + ")+'<div class="by">'+I+" charcoal \xB7 "+k+" stamina \xB7 "+S.toFixed(1)+"s</div>",()=>Q("Salvage \xB7 "+z.name,S,()=>{let q=[],K=[];for(let te of w){let me=Oi(Je(e),te.tier*5).q,ue=Qm(e,F);if(!ue)break;q.push(me),K.push(ue),or(e,te.id?3+te.tier:Math.max(4,te.tier+2),2,me)}B(li(q)+" \xB7 "+K.join(" / "))}),w.length===I&&e.stock[1]>=I&&Wc(e)>=k,"smelt"+F)}).join("")||"<p>No salvage. Visit Trade.</p>")+V()}function ke(z){let F=i.silver-z;return F<0?-F+" silver short":F+" silver left"}function he(){return(!c.active&&!e.shift.tools?b("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{i.silver-=45,e.shift.tools=!0,B("Bench improved")},i.silver>=45):"")+(c.active?"":b("Sell from stock \u2192",()=>u.open(!1,!0),!0,"tradeStudio"))+b("Collect salvage \xB7 Free daily",()=>{let z=(e.day-1)%Jt.length,F=Math.min(5,2+Math.floor(Je(e)/20));e.items.push({type:z,tier:F,name:"Salvaged "+Jt[z]}),e.stock[0]+=4,e.stock[2]+=2,e.lootDay=e.day,B("+4 hardwood \xB7 +2 ore \xB7 "+Jt[z])},e.lootDay!==e.day,"loot")+[0,2,1].map(z=>{let F=[3,5,4][z];return b("Buy 4 "+zt[z]+" \xB7 "+F+' silver<div class="by">'+e.stock[z]+" in stock \xB7 "+ke(F)+"</div>",()=>{i.silver-=F,c.active||$c(i,1),e.stock[z]+=4,B("Bought 4 "+zt[z]+" \xB7 \u2212"+F+" silver")},i.silver>=F,"buy"+z)}).join("")+(e.helper?"<p>Mira \xB7 "+e.energy+" stamina</p>":b('Hire Mira \xB7 30 silver<div class="by">'+ke(30)+"</div>",()=>{i.silver-=30,e.helper=!0,B("Mira hired \xB7 Open Production to assign work")},i.silver>=30,"hire"))+V()}function U(){if(c.active&&i.signature)return b("Open the forge \xB7 choose four parts",()=>u.open(!1),!0,"craft","primary");let z=c.active?"":b("Open forge \u2192",()=>u.open(!1),!0,"forgeStudio","primary"),F=b("Tools \xB7 Nails & horseshoes",()=>u.open(!1,!1,0),!0,"openTools")+(c.active?"":b("Production & staff",()=>D(7)));return Yr(e)?(i.signature?"":b("Choose your mark",s,!0,"stamp","primary"))+z+F+V():z+F+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"+V()}function R(){return c.active?"<p>Sleep until morning. Restore both workers to 100 stamina and refresh salvage.</p>"+b("Rest until day "+(e.day+1),()=>Q("Until morning",3,()=>{e.day++,e.shift.minute=420,e.stamina=e.energy=100,B("A new day \xB7 Stamina restored")}),!0,"sleep","primary")+V():ne.bed()}function fe(){return(c.active?"":b(e.shift.goods[0]+" nails \xB7 "+e.shift.goods[1]+" horseshoes \u2192",()=>D(7)))+(c.active?"":b("Browse stock in 3D \u2192",()=>u.open(!1,!0),!0,"stockStudio","primary"))+(e.items.map((z,F)=>'<p class="stockLine">'+(c.active?"":u.image(z))+z.name+" \xB7 Tier "+z.tier+(z.id===e.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(z.id&&!z.type?A("Inspect",()=>r(z),"inspect"+F):"")+(z.id?A(z.id===e.equipped?"Unequip":"Equip",()=>{e.equipped=e.equipped===z.id?null:z.id,B("Loadout updated")}):"")+A("Sell \xB7 "+(z.value||5),()=>{Zr(e,F),i.silver+=z.value||5,B("Sold "+z.name)},"sell"+F)+A("Smelt \u2192",()=>E(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")+V()}function $(){return"<p>"+Yc(e)+"</p><p>Endurance "+e.end+" \xB7 +"+e.end*10+"% XP<br>Learning limit "+Gc(e)+" \xB7 "+e.xp+" XP</p>"+b("Raise Endurance \xB7 "+td(e)+" points",()=>{e.end++,B("Learning limit raised")},td(e)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'+jm.map(([z,F,w])=>"<p>"+(Je(e)>=z?"\u2713 ":"")+z+" \xB7 "+F+'</p><div class="by">'+w+"</div>").join("")+(e.helper?"<p>Mira \xB7 Smithing "+Math.floor(e.helperXP/10)+" \xB7 "+e.energy+" stamina</p>":"")}function ie(){M.clear(),Qt(e),ae(),g.hidden||_.exhibit(e.items),g.dataset.station=String(m),f("meters").innerHTML=A("Smithing "+Je(e)+" \u203A",()=>D(6),"skills")+'<span>Stamina <span class="bar"><div style="width:'+e.stamina+'%"></div></span>'+e.stamina+"</span><span>"+i.silver+" silver</span>"+A("Inventory ("+e.items.length+")",()=>D(5),"bag");let z='<div id="funds"><b id="balance">'+i.silver+" silver</b><span>"+e.stamina+' stamina</span><span id="deskTime">D'+e.day+" \xB7 "+Zs(e).slice(0,5)+"</span>"+b("\xD7 Close",T,!0,"shut","link")+"</div>",F=m<0?"":"<small>DAY "+e.day+" \xB7 SMITHING "+Je(e)+" \xB7 "+e.xp+" XP</small><h1>"+[...Jr,"Inventory","Perks","Production","Village orders","Guild poster","Market rates","Coffee & food","Finest stock"][m]+"</h1>",w=m<0?O():[Ie,_e,he,U,R,fe,$,ne.staff,ne.orders,()=>'<img style="width:100%" src="'+cd+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+ad+'" alt="Market rates by quality in silver">',ve,G][m](),S='<div class="resources">'+zt.map((k,q)=>'<span title="'+k+" \xB7 "+li(Cn(e)[q])+'">'+js(q)+e.stock[q]+"</span>").join("")+"</div>";f("purse")?.remove(),g.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Je(e)<30?"Visitors at Smithing 30 \xB7 "+Je(e)+" / 30":Yc(e))+"</div>"+S+"</div>"),p.innerHTML=z+S+'<div class="scrollDesk"><div class="row deskNav">'+A("Overview",()=>D())+A("Inventory",()=>D(5))+A("Perks",()=>D(6))+(i.signature&&!c.active?A("Mark",s):"")+"</div><hr>"+F+(a()?"":"<p>Session only \xB7 Storage unavailable</p>")+(d?'<div role="status" id="notice">'+d+"</div>":"")+'<div id="advice"></div>'+(m>=0&&m<=3&&(m===3?e.stamina:Wc(e))<Kr?b("Low stamina \xB7 Walk to rest",()=>E(4)):"")+w+"</div>",document.querySelectorAll("#shop [data-act]").forEach(k=>k.onclick=M.get(k.dataset.act)),P()}function J(z=!1){let F=g.hidden;g.hidden=!1,x.hidden=!0,d="",T(),_.set(!0),z&&(m=-1),F&&m>=0&&!(c.active&&c.stage>=6)?D(m):ie()}return J}var Ne=i=>document.getElementById(i),Dn=Ne("scene"),Ln=Ne("panel"),Gi=document.querySelector("dialog"),V0=document.querySelector("article"),Xd=new Ar,ih=new vn(-6,6,4,-4,.1,1e4);ih.position.z=5e3;Xd.add(yt);var oh=new Vs({canvas:Dn,alpha:!0,antialias:!0});oh.setPixelRatio(Math.min(devicePixelRatio,2));var Yn=1,ah=.095,lh=0,fi,yn,G0,Qr,qd=0,io=0,es=0,W0=0,no=new Map;function hr(){yt.rotation.set(ah,lh,G0,"ZYX"),yt.scale.setScalar(Qr*Yn);let i=new N(qd,0,0).applyQuaternion(yt.quaternion).multiplyScalar(-Qr*Yn);yt.position.set(i.x+io,i.y+es+yn*.015,0),oh.render(Xd,ih),Ne("zoom").textContent=Math.round(Yn*100)+"%",Ne("hint").textContent=Yn>1?"Drag to pan":"Drag to rotate"}function ch(i,e){Yn=e,qd=i,io=es=lh=0,ah=.095,hr()}function pi(){Oc.value=0,Ne("light").value=0,ch(0,1)}function Yd(){if(!Dn.clientWidth)return;fi=Dn.clientWidth,yn=Dn.clientHeight;let i=!Ne("atelier").hidden&&!Ne("heat"),e=i&&[1,2,4].includes(W0),t=i?Math.max(0,yn-(e?185:155))*(e?.43:.72):yn*.59,n=e?Math.min(fi*.78,Math.max(yn-110,80)*2.35):fi*.83;G0=-Math.atan2(t,n),Qr=Math.hypot(t,n)/10,oh.setSize(fi,yn,!1),Object.assign(ih,{left:-fi/2,right:fi/2,top:yn/2,bottom:-yn/2}),ih.updateProjectionMatrix(),hr()}new ResizeObserver(Yd).observe(Dn);function Da(i,e=fi/2,t=yn*.485){let n=Math.max(1,Math.min(10,Yn*i));io=(io-e+fi/2)*n/Yn+e-fi/2,es=(es+t-yn*.485)*n/Yn-t+yn*.485,Yn=n,n===1&&(qd=io=es=0),hr()}Ne("minus").onclick=()=>Da(.8);Ne("plus").onclick=()=>Da(1.25);Ne("reset").onclick=pi;Ne("blade").onclick=()=>ch(1.1,2.55);Ne("hilt").onclick=()=>{let i=Math.min(2.4,(yn-165)/Qr/3.38,fi/Qr/4.35);ch(-3.21,i),es=.39*Qr*i,hr()};Ne("seal").onclick=()=>ch(-4.7,Math.min(7,yn/Qr*.88));Ne("light").oninput=i=>{Oc.value=i.target.value*.016,hr()};Dn.onwheel=i=>{i.preventDefault(),Da(Math.exp(-i.deltaY*.0016),i.offsetX,i.offsetY)};Dn.ondblclick=i=>Yn>1?pi():Da(3,i.offsetX,i.offsetY);Dn.onpointerdown=i=>{Dn.setPointerCapture(i.pointerId),no.set(i.pointerId,i)};Dn.onlostpointercapture=i=>no.delete(i.pointerId);Dn.onpointermove=i=>{let e=no.get(i.pointerId);if(!e)return;no.set(i.pointerId,i);let t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(no.size===2){let r=[...no.values()].find(o=>o!==i),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));Da(s(i)/s(e),(r.offsetX+i.offsetX)/2,(r.offsetY+i.offsetY)/2)}else Yn>1&&!i.shiftKey?(io+=t,es-=n):(ah+=n*.014,lh+=t*.008);hr()};Dn.onkeydown=i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),lh+=i.key==="ArrowRight"?.15:i.key==="ArrowLeft"?-.15:0,ah+=i.key==="ArrowUp"?.15:i.key==="ArrowDown"?-.15:0,hr())};var to,La=!0;function ur(i=470){if(!La||!window.AudioContext)return;to??=new AudioContext;let e=to.createOscillator(),t=to.createGain();e.frequency.value=i,e.connect(t),t.connect(to.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,to.currentTime+.7),e.start(),e.stop(to.currentTime+.71)}function X0(){Ne("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(La?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}X0();Ne("sound").onclick=()=>{La=!La,X0(),ur()};var Pa=["Moonsteel","Midnight","River mist"],Yb=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function hh(i){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+Xs[i].join(" L")+'"/></svg>'}var q0="makers-career-v2",qe={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1},ro=!0;try{let i=localStorage.getItem(q0);i?(qe=JSON.parse(i),!qe.version&&!localStorage.getItem("makers-before-09")&&localStorage.setItem("makers-before-09",i)):qe.archive=JSON.parse(localStorage.getItem("makers-v1")||"[]").map(({m:e,f:t,initials:n})=>({m:e,f:t,initials:n||""}))}catch{ro=!1}function Na(){if(qe.version=12,It.active){ro=It.save();return}try{localStorage.setItem(q0,JSON.stringify(qe)),ro=!0}catch{ro=!1}}var Vi=()=>Zu(qe.skill),$d=()=>Ku(qe.count,qe.skill,qe.royal,$n.shift?.rep??0),Wd=i=>Xr[i.m]+(i.initials?" \xB7 "+i.initials:"");function oo(i){qs(i.f,i.m,i.initials,i.wear??(gt?.wear||0),i.parts||gt?.parts),hr()}function ao(i){V0.innerHTML=i,Gi.showModal()}Ne("close").onclick=()=>Gi.close();Ne("bench").onclick=()=>so();Ne("help").onclick=()=>{ao(`<small>WORKSHOP GUIDE</small>
<p><label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label> <span id="graphicsStatus"></span></p><h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD, drag to look and press E near a station. Double-click for mouse look and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Select Training for a guided practice shift. Refine charcoal, smelt the spare weapons, then make nails at Forge. Reach Smithing 5 to create a weapon. Rest at the cot. Visit Trade for free salvage each day.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>Free Forge opens all five families in a separate save. Pick a part, compare styles and choose Forge. Stock lets you inspect or sell your pieces. In career play, visit Forge for the design gallery and Trade to sell. Progress is stored in this browser.</p>`);let i=Ne("graphics");i.value=Uc(),i.onchange=()=>{try{localStorage.setItem(Vu,i.value),Ne("graphicsStatus").textContent="Applies on reload."}catch{Ne("graphicsStatus").textContent="Storage unavailable."}}};function rh(){let i=Vi(),e=ai[i+1];return`<button id="career"><span>${ai[i].name} \u203A</span><span>${qe.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(qe.skill-ai[i].skill)/(e.skill-ai[i].skill):100}%"></div></div>
 <div class="by stats">${qe.skill} guild points \xB7 ${e?e.skill-qe.skill+" to "+e.name:"All marks unlocked"}</div>
 ${ro?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function Y0(){ao("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+qe.skill+" guild points \xB7 "+qe.count+" delivered \xB7 "+qe.silver+" silver</p>"+ai.map((i,e)=>`
 <div class="tier ${e>Vi()?"locked":""}"><div class="label">${i.name}<span>${i.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${i.marks.map(t=>hh(t)).join("")}</div></div>`).join("")+"<p>Deliver for 1 guild point or complete the guild trial for 2. The king\u2019s commission opens at Master after the royal steward\u2019s order.</p>")}function sh(){Ne("career").onclick=Y0}function Ua(){if(!gt)return so();if(!qe.signature)return Zd();let i=$d();if(i.locked){Ln.innerHTML=rh()+"<h1>"+gt.name+"</h1><p>Renown "+$n.shift.rep+" / "+i.required+' \xB7 Complete village orders to unlock the next patron.</p><button class="primary" id="keepPiece">Keep in stock</button>',Ne("keepPiece").onclick=so,sh(),oo(gt);return}Ln.innerHTML=rh()+(It.active?'<div class="coach"><small>FIRST SHIFT \xB7 6 / 8</small><p>Drag to rotate and scroll or pinch to zoom. Choose River mist for the 5 silver bonus, then select Deliver.</p></div>':"")+`<small>${gt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(qe.count+1).padStart(2,"0")}</small><h1>${i.title}</h1>
 <p>\u201C${i.brief}\u201D</p><div class="by">\u2014 ${i.client}</div>
 <div class="label">Finish<span>${Pa[qe.finish]}</span></div><div class="row">${Yb.map((e,t)=>`<button title="${Pa[t]}" aria-pressed="${t===qe.finish}" class="metal choice ${t===qe.finish?"selected":""}" style="background:linear-gradient(130deg,${e})"></button>`).join("")}</div>
 <div class="by bonus">+5 silver for ${Pa[i.finish]}${i.finish===qe.finish?" \u2713":""}</div>
 <button id="edit">${hh(gt.m)}<span>${Wd(gt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${i.fee+(It.active?0:gt.value||0)+(i.finish===qe.finish?5:0)} silver</button>
 <button id="trial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,sh(),Ln.querySelectorAll(".metal").forEach((e,t)=>e.onclick=()=>{qe.finish=t,gt.f=t,Na(),ur(),Ua(),Ln.querySelectorAll(".metal")[t].focus()}),Ne("edit").onclick=so,Ne("deliver").onclick=()=>$0(!1),Ne("trial").hidden=It.active,Ne("trial").onclick=Zb,It.active&&(qe.finish===i.finish?Ne("deliver"):Ln.querySelectorAll(".metal")[i.finish]).classList.add("target"),oo({...gt,f:qe.finish})}function Zd(){gt=null,Kd(),pi();let i={...qe.signature||{m:16,initials:""}},e=Vi(),t=ai.slice(0,e+1).flatMap(r=>r.marks);Ln.innerHTML=rh()+(It.active?'<div class="coach"><small>FIRST SHIFT \xB7 4 / 8</small><p>Choose a symbol below. Select Set maker\u2019s mark, then trace the points or use the step button.</p></div>':"")+`<small>SMITH\u2019S SIGNATURE</small><h1>${qe.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${qe.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${Xr[r]}" class="choice">${hh(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${qe.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${qe.signature?"Keep current mark":"View skill unlocks"}</button>`,sh();function n(){Ne("symbol").textContent=Xr[i.m],Ln.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===i.m),r.setAttribute("aria-pressed",String(t[s]===i.m))}),oo({...i,f:0,wear:Math.max(0,1-Je($n)/28)})}Ln.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{i.m=t[s],ur(),n(),Ne("seal").click()}),e&&(Ne("letters").value=i.initials,Ne("letters").oninput=r=>{i.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=i.initials,n(),Ne("seal").click()}),Ne("sign").onclick=()=>$b(i),Ne("cancel").onclick=qe.signature?()=>{pi(),Ua()}:Y0,n()}Ne("library").onclick=()=>{let i=qe.archive;ao("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(i.length?i.map((e,t)=>`<button class="entry">${hh(e.m)}<div>${e.title||"Prototype"} \xB7 #${i.length-t}<div class="by">${Pa[e.f]} \xB7 ${Wd(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>")),V0.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Gi.close(),gt=null,Kd(),pi();let n=i[t];oo(n),Ln.innerHTML=`<small>COLLECTION \xB7 #${i.length-t}</small><h1>${n.title||"Prototype"}</h1><p>${n.client||"From your original workshop"}</p><div class="by">${n.quality||""}</div>
 <div class="divider"></div><p>${Pa[n.f]} \xB7 ${Wd(n)}</p>${n.paid?`<p>${n.paid} silver \xB7 +${n.gain} guild points</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,Ne("back").onclick=Ne("bench").onclick})};function $0(i){let e=Vi(),t=$d();if(t.locked||!gt||!$n.items.includes(gt))return;Zr($n,$n.items.indexOf(gt));let n=It.active?0:gt.value||0,r=zm(qe,i);It.active||$n.shift.rep++,r.silver+=n,r.archive[0].paid+=n,r.archive[0]={...gt,...r.archive[0],m:gt.m,initials:gt.initials},Object.assign(qe,r),gt=null,Na(),ur(780);let s=qe.archive[0];pi(),oo(s),Ln.innerHTML=rh()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${t.reply}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${s.paid} silver &nbsp; \xB7 &nbsp; +${s.gain} guild points</p>
 ${e<Vi()?`<button class="promotion" id="upgrade">Promoted to ${ai[Vi()].name}<br><span>${ai[Vi()].marks.length} new symbols \xB7 ${Vi()} initial${Vi()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,sh(),Ne("upgrade")&&(Ne("upgrade").onclick=Zd),Ne("back").onclick=Ua}function $b(i){let e=Xs[i.m],t=0;ao("<small>YOUR SIGNATURE</small><h2>"+Xr[i.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let n=Ne("trace");function r(){n.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Ne("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(ur(350+t*45),++t<e.length)return r();qe.signature={...i},Na(),Gi.close(),pi(),Ua()}Ne("step").onclick=s,n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=n.getBoundingClientRect(),[c,h]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-h)<8&&s()}r()}function Zb(){let i={...gt,f:qe.finish};pi();let e=[i,{...i,m:(i.m+1)%Xr.length},{...i,f:(i.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}Ln.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=Ln.querySelectorAll(".choice"),n;t.forEach((r,s)=>r.onclick=()=>{n=s,t.forEach(o=>o.classList.toggle("selected",o===r)),oo(e[s]),Ne("note").textContent=""}),Ne("leave").onclick=Ne("bench").onclick,t[0].click(),Ne("pick").onclick=()=>{if(e[n]!==i){ur(170),Ne("note").textContent="Look again. The "+(e[n].m===i.m?"finish":"mark")+" is different.";return}$0(!0)}}var $n=qe.shop??=$s(),gt=null;function Kd(){ka.close(),Ne("shop").hidden=!0,document.querySelector("main").hidden=!1,Yd()}function Z0(i){gt=i,qe.finish=i.f||0,Kd(),pi(),Ua()}Ys($n);var It=B0(qe);Ys($n);var ka=u0(qe,Na,i=>{W0=i.type,qs(i.f||0,i.m??16,i.initials,i.wear||0,i.parts,i.type),Yd()},(i,e)=>Bm(oh,Xd,i,e),so,Z0,ur,pi,It);Ne("free").onclick=()=>{gt=null,ka.open()};var K0=H0(qe,$n,Na,ur,Z0,Zd,$d,()=>ro,()=>La,It,J0,ka);function so(){ka.close(),gt=null,K0()}function j0(i,e=!1){ka.close(),Gi.close(),gt=null,i?It.start(e):It.leave(),Ne("learn").textContent=It.active?"End training":"Training",Ys($n),K0(!0)}function J0(){j0(!1)}function Q0(){if(document.exitPointerLock?.(),It.active){ao('<small>FIRST SHIFT</small><h2>Leave training?</h2><p>Your career is unchanged. You can resume this practice shift from Training.</p><button class="primary" id="stay">Keep learning</button><button id="exitLesson" class="sub">Return to career</button>'),Ne("stay").onclick=()=>Gi.close(),Ne("exitLesson").onclick=J0;return}ao(`<small>RIVER GATE \xB7 TRAINING</small><h2>Your first shift</h2>
 <p>Captain Mara needs a retirement gift. Learn the shop, earn your first silver and deliver her order in eight guided steps.</p>
 <div class="basics"><b>Move</b><span>WASD or the touch stick</span><b>Look</b><span>Drag or swipe across the yard</span><b>Work</b><span>Press E nearby, or select a station to walk there.</span><b>Journal</b><span>Press J for routes to all five stations.</span></div>
 <p class="by">Practice has its own save. Your career and silver stay untouched.</p>
 <button class="primary" id="beginLesson">${It.resumable?"Resume training":"Start training"} \u2192</button>
 <button class="sub" id="trialForge">Free Forge \xB7 Try every design</button><button class="sub" id="skip">Go to my workshop</button>`),Ne("beginLesson").onclick=()=>j0(!0,!0),Ne("trialForge").onclick=()=>{Gi.close(),Ne("free").click()},Ne("skip").onclick=()=>{It.dismiss(),Gi.close()}}Ne("learn").onclick=Q0;Ne("learn").textContent=It.active?"End training":"Training";Gi.addEventListener("close",()=>It.dismiss());so();It.intro&&Q0();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
