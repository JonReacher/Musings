(()=>{var jf=0,ru=1,Jf=2;var su=1,Qf=2,si=3,Hn=0,Bt=1,bt=2,Pi=0,yr=1,Li=2,ou=3,au=4,ep=5,Zi=100,tp=101,np=102,ip=103,rp=104,sp=200,op=201,ap=202,lp=203,xl=204,vl=205,cp=206,hp=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,xp=214,Vl=0,Hl=1,Gl=2,_r=3,Wl=4,Xl=5,ql=6,Yl=7,$l=0,vp=1,yp=2,Di=0,_p=1,bp=2,Mp=3,Sp=4,wp=5,Tp=6,Ap=7,Wh="attached",Ep="detached",lu=300,kr=301,Fr=302,Ds=303,Zl=304,la=306,Pt=1e3,Jn=1001,Ki=1002,Ht=1003,Kl=1004;var Or=1005;var nn=1006,Ns=1007;var Xn=1008;var oi=1009,cu=1010,hu=1011,Us=1012,jl=1013,nr=1014,An=1015,Ni=1016,Jl=1017,Ql=1018,ks=1020,uu=35902,du=1021,fu=1022,sn=1023,pu=1024,mu=1025,Ss=1026,Fs=1027,ec=1028,tc=1029,gu=1030,nc=1031;var ic=1033,ca=33776,ha=33777,ua=33778,da=33779,rc=35840,sc=35841,oc=35842,ac=35843,lc=36196,cc=37492,hc=37496,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,xc=37814,vc=37815,yc=37816,_c=37817,bc=37818,Mc=37819,Sc=37820,wc=37821,fa=36492,Tc=36494,Ac=36495,xu=36283,Ec=36284,Rc=36285,Cc=36286;var br=2300,Mr=2301,gl=2302,Xh=2400,qh=2401,Yh=2402,Rp=2500;var vu=0,pa=1,Os=2,Cp=3200,Ip=3201;var Ic=0,Pp=1,Ui="",et="srgb",Gt="srgb-linear",Eo="linear",pt="srgb";var vr=7680;var $h=519,Lp=512,Dp=513,Np=514,yu=515,Up=516,kp=517,Fp=518,Op=519,yl=35044;var _u="300 es",Qn=2e3,Ro=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,So=Math.PI/180,Sr=180/Math.PI;function Tn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function bu(i,e){return(i%e+e)%e}function hg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ug(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function dg(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function fg(i,e=1){return e-Math.abs(bu(i,e*2)-e)}function pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xg(i,e){return i+Math.random()*(e-i)}function vg(i){return i*(.5-Math.random())}function yg(i){i!==void 0&&(cf=i);let e=cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _g(i){return i*So}function bg(i){return i*Sr}function Mg(i){return(i&i-1)===0&&i!==0}function Sg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var En={DEG2RAD:So,RAD2DEG:Sr,generateUUID:Tn,clamp:Ke,euclideanModulo:bu,mapLinear:hg,inverseLerp:ug,lerp:wo,damp:dg,pingpong:fg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:xg,randFloatSpread:vg,seededRandom:yg,degToRad:_g,radToDeg:bg,isPowerOfTwo:Mg,ceilPowerOfTwo:Sg,floorPowerOfTwo:wg,setQuaternionFromProperEuler:Tg,normalize:ft,denormalize:Vn},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=r[0],m=r[3],d=r[6],v=r[1],y=r[4],_=r[7],A=r[2],T=r[5],P=r[8];return s[0]=o*x+a*v+l*A,s[3]=o*m+a*y+l*T,s[6]=o*d+a*_+l*P,s[1]=c*x+h*v+u*A,s[4]=c*m+h*y+u*T,s[7]=c*d+h*_+u*P,s[2]=f*x+p*v+g*A,s[5]=f*m+p*y+g*T,s[8]=f*d+p*_+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,g=t*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mh.makeScale(e,t)),this}rotate(e){return this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mh=new $e;function Mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=ws("canvas");return i.style.display="block",i}var hf={};function ma(i){i in hf||(hf[i]=!0,console.warn(i))}function zp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Vp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var uf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ag(){let i={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=bs(r.r),r.g=bs(r.g),r.b=bs(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ui?Eo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gt]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:et},outputColorSpaceConfig:{drawingBufferColorSpace:et}},[et]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:et}}}),i}var nt=Ag();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,_l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=ws("canvas")),rs.width=e.width,rs.height=e.height;let r=rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=wi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,Ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gh(r[o].image)):s.push(gh(r[o]))}else s=gh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rg=0,Lt=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,r=Jn,s=nn,o=Xn,a=sn,l=oi,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Tn(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pt:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ki:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pt:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ki:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=lu;Lt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,A=(d+1)/2,T=(h+f)/4,P=(u+x)/4,L=(g+m)/4;return y>_&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=P/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=L/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=P/s,r=L/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Lt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Co=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let A=Math.sqrt(y),T=Math.atan2(A,d*v);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let _=a*v;if(l=l*m+f*_,c=c*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new k,ff=new rn,Wt=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Va.subVectors(this.max,ho),ss.subVectors(e.a,ho),os.subVectors(e.b,ho),as.subVectors(e.c,ho),Gi.subVectors(os,ss),Wi.subVectors(as,os),pr.subVectors(ss,as);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-pr.z,pr.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,pr.z,0,-pr.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-pr.y,pr.x,0];return!vh(t,ss,os,as,Va)||(t=[1,0,0,0,1,0,0,0,1],!vh(t,ss,os,as,Va))?!1:(Ha.crossVectors(Gi,Wi),t=[Ha.x,Ha.y,Ha.z],vh(t,ss,os,as,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new k,new k,new k,new k,new k,new k,new k,new k],On=new k,za=new Wt,ss=new k,os=new k,as=new k,Gi=new k,Wi=new k,pr=new k,ho=new k,Va=new k,Ha=new k,mr=new k;function vh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){mr.fromArray(i,s);let a=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Cg=new Wt,uo=new k,yh=new k,cn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(uo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(yh)),this.expandByPoint(uo.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new k,_h=new k,Ga=new k,Xi=new k,bh=new k,Wa=new k,Mh=new k,wr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_h.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(_h);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ga),a=Xi.dot(this.direction),l=-Xi.dot(Ga),c=Xi.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_h).addScaledVector(Ga,f),p}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),r=gi.dot(gi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,r,s){bh.subVectors(t,e),Wa.subVectors(n,e),Mh.crossVectors(bh,Wa);let o=this.direction.dot(Mh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(Wa.crossVectors(Xi,Wa));if(l<0)return null;let c=a*this.direction.dot(bh.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(Mh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,m)}set(e,t,n,r,s,o,a,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Pg)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),qi.crossVectors(n,gn),qi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),qi.crossVectors(n,gn)),qi.normalize(),Xa.crossVectors(gn,qi),r[0]=qi.x,r[4]=Xa.x,r[8]=gn.x,r[1]=qi.y,r[5]=Xa.y,r[9]=gn.y,r[2]=qi.z,r[6]=Xa.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],v=n[3],y=n[7],_=n[11],A=n[15],T=r[0],P=r[4],L=r[8],M=r[12],b=r[1],E=r[5],N=r[9],I=r[13],F=r[2],G=r[6],z=r[10],W=r[14],V=r[3],j=r[7],ee=r[11],te=r[15];return s[0]=o*T+a*b+l*F+c*V,s[4]=o*P+a*E+l*G+c*j,s[8]=o*L+a*N+l*z+c*ee,s[12]=o*M+a*I+l*W+c*te,s[1]=h*T+u*b+f*F+p*V,s[5]=h*P+u*E+f*G+p*j,s[9]=h*L+u*N+f*z+p*ee,s[13]=h*M+u*I+f*W+p*te,s[2]=g*T+x*b+m*F+d*V,s[6]=g*P+x*E+m*G+d*j,s[10]=g*L+x*N+m*z+d*ee,s[14]=g*M+x*I+m*W+d*te,s[3]=v*T+y*b+_*F+A*V,s[7]=v*P+y*E+_*G+A*j,s[11]=v*L+y*N+_*z+A*ee,s[15]=v*M+y*I+_*W+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*p-n*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+m*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+d*(-r*a*h-t*l*u+t*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,y=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,_=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,A=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=t*v+n*y+r*_+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=v*P,e[1]=(x*f*s-u*m*s-x*r*p+n*m*p+u*r*d-n*f*d)*P,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*d+n*l*d)*P,e[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*p-n*l*p)*P,e[4]=y*P,e[5]=(h*m*s-g*f*s+g*r*p-t*m*p-h*r*d+t*f*d)*P,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*P,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*p+t*l*p)*P,e[8]=_*P,e[9]=(g*u*s-h*x*s-g*n*p+t*x*p+h*n*d-t*u*d)*P,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*d+t*a*d)*P,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*p-t*a*p)*P,e[12]=A*P,e[13]=(h*x*r-g*u*r+g*n*f-t*x*f-h*n*m+t*u*m)*P,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*P,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*f+t*a*f)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,g=s*u,x=o*h,m=o*u,d=a*u,v=l*c,y=l*h,_=l*u,A=n.x,T=n.y,P=n.z;return r[0]=(1-(x+d))*A,r[1]=(p+_)*A,r[2]=(g-y)*A,r[3]=0,r[4]=(p-_)*T,r[5]=(1-(f+d))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+y)*P,r[9]=(m-v)*P,r[10]=(1-(f+x))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ls.set(r[0],r[1],r[2]).length(),o=ls.set(r[4],r[5],r[6]).length(),a=ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bn.copy(this);let c=1/s,h=1/o,u=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Qn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===Qn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ro)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Qn){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),f=(t+e)*c,p=(n+r)*h,g,x;if(a===Qn)g=(o+s)*u,x=-2*u;else if(a===Ro)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new k,Bn=new qe,Ig=new k(0,0,0),Pg=new k(1,1,1),qi=new k,Xa=new k,gn=new k,pf=new qe,mf=new rn,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lg=0,gf=new k,cs=new rn,xi=new qe,qa=new k,fo=new k,Dg=new k,Ng=new rn,xf=new k(1,0,0),vf=new k(0,1,0),yf=new k(0,0,1),_f={type:"added"},Ug={type:"removed"},hs={type:"childadded",child:null},Sh={type:"childremoved",child:null},xt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new hn,n=new rn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new $e}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(fo,qa,this.up):xi.lookAt(qa,fo,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(xi),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_f),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_f),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,Dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,Ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};xt.DEFAULT_UP=new k(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new k,vi=new k,wh=new k,yi=new k,us=new k,ds=new k,bf=new k,Th=new k,Ah=new k,Eh=new k,Rh=new at,Ch=new at,Ih=new at,bi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),vi.subVectors(n,t),wh.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(vi),l=zn.dot(wh),c=vi.dot(vi),h=vi.dot(wh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Rh.setScalar(0),Ch.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ch.fromBufferAttribute(e,n),Ih.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Rh,s.x),o.addScaledVector(Ch,s.y),o.addScaledVector(Ih,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),vi.subVectors(e,t),zn.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),zn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;us.subVectors(r,n),ds.subVectors(s,n),Th.subVectors(e,n);let l=us.dot(Th),c=ds.dot(Th);if(l<=0&&c<=0)return t.copy(n);Ah.subVectors(e,r);let h=us.dot(Ah),u=ds.dot(Ah);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(us,o);Eh.subVectors(e,s);let p=us.dot(Eh),g=ds.dot(Eh);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ds,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return bf.subVectors(s,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(bf,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function Ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=bu(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ph(o,s,e+1/3),this.g=Ph(o,s,e),this.b=Ph(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let n=Gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return nt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Ke(Zt.r*255,0,255))*65536+Math.round(Ke(Zt.g*255,0,255))*256+Math.round(Ke(Zt.b*255,0,255))}getHexString(e=et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Zt.copy(this),t);let n=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=et){nt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,r=Zt.b;return e!==et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Ya);let n=wo(Yi.h,Ya.h,t),r=wo(Yi.s,Ya.s,t),s=wo(Yi.l,Ya.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ue;Ue.NAMES=Gp;var kg=0,Kt=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=yr,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},it=class extends Kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mi=Fg();function Fg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Og(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ke(i,-65504,65504),Mi.floatView[0]=i;let e=Mi.uint32View[0],t=e>>23&511;return Mi.baseTable[t]+((e&8388607)>>Mi.shiftTable[t])}function Bg(i){let e=i>>10;return Mi.uint32View[0]=Mi.mantissaTable[Mi.offsetTable[e]+(i&1023)]+Mi.exponentTable[e],Mi.floatView[0]}var Po=class{static toHalfFloat(e){return Og(e)}static fromHalfFloat(e){return Bg(e)}},Et=new k,$a=new pe,zg=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yl&&(e.usage=this.usage),e}};var Lo=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vg=0,wn=new qe,Lh=new xt,fs=new k,xn=new Wt,po=new Wt,kt=new k,Je=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?Do:Lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];po.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(xn.min,po.min),xn.expandByPoint(kt),kt.addVectors(xn.max,po.max),xn.expandByPoint(kt)):(xn.expandByPoint(po.min),xn.expandByPoint(po.max))}xn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),kt.add(fs)),r=Math.max(r,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new k,l[L]=new k;let c=new k,h=new k,u=new k,f=new pe,p=new pe,g=new pe,x=new k,m=new k;function d(L,M,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(E),a[L].add(x),a[M].add(x),a[b].add(x),l[L].add(m),l[M].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,M=v.length;L<M;++L){let b=v[L],E=b.start,N=b.count;for(let I=E,F=E+N;I<F;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new k,_=new k,A=new k,T=new k;function P(L){A.fromBufferAttribute(r,L),T.copy(A);let M=a[L];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),_.crossVectors(T,M);let E=_.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,E)}for(let L=0,M=v.length;L<M;++L){let b=v[L],E=b.start,N=b.count;for(let I=E,F=E+N;I<F;I+=3)P(e.getX(I+0)),P(e.getX(I+1)),P(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mf=new qe,gr=new wr,Za=new cn,Sf=new k,Ka=new k,ja=new k,Ja=new k,Dh=new k,Qa=new k,wf=new k,el=new k,We=class extends xt{constructor(e=new Je,t=new it){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Dh.fromBufferAttribute(u,e),o?Qa.addScaledVector(Dh,h):Qa.addScaledVector(Dh.sub(t),h))}t.add(Qa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),gr.copy(e.ray).recast(e.near),!(Za.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Za,Sf)===null||gr.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(Mf.copy(s).invert(),gr.copy(e.ray).applyMatrix4(Mf),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,A=y;_<A;_+=3){let T=a.getX(_),P=a.getX(_+1),L=a.getX(_+2);r=tl(this,d,e,n,c,h,u,T,P,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);r=tl(this,o,e,n,c,h,u,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,A=y;_<A;_+=3){let T=_,P=_+1,L=_+2;r=tl(this,d,e,n,c,h,u,T,P,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,_=m+2;r=tl(this,o,e,n,c,h,u,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hg(i,e,t,n,r,s,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Hn,a),l===null)return null;el.copy(a),el.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:i}}function tl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ka),i.getVertexPosition(l,ja),i.getVertexPosition(c,Ja);let h=Hg(i,e,t,n,Ka,ja,Ja,wf);if(h){let u=new k;bi.getBarycoord(wf,Ka,ja,Ja,u),r&&(h.uv=bi.getInterpolatedAttribute(r,a,l,c,u,new pe)),s&&(h.uv1=bi.getInterpolatedAttribute(s,a,l,c,u,new pe)),o&&(h.normal=bi.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};bi.getNormal(Ka,ja,Ja,f.normal),h.face=f,h.barycoord=u}return h}var Xt=class i extends Je{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function g(x,m,d,v,y,_,A,T,P,L,M){let b=_/P,E=A/L,N=_/2,I=A/2,F=T/2,G=P+1,z=L+1,W=0,V=0,j=new k;for(let ee=0;ee<z;ee++){let te=ee*E-I;for(let me=0;me<G;me++){let ge=me*b-N;j[x]=ge*v,j[m]=te*y,j[d]=F,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[d]=T>0?1:-1,h.push(j.x,j.y,j.z),u.push(me/P),u.push(1-ee/L),W+=1}}for(let ee=0;ee<L;ee++)for(let te=0;te<P;te++){let me=f+te+G*ee,ge=f+te+G*(ee+1),J=f+(te+1)+G*(ee+1),re=f+(te+1)+G*ee;l.push(me,ge,re),l.push(ge,J,re),V+=6}a.addGroup(p,V,M),p+=V,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let r in n)e[r]=n[r]}return e}function Gg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Wp={clone:Br,merge:jt},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new k,Tf=new pe,Af=new pe,Rt=class extends No{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,Sl=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rt(ps,ms,e,t);r.layers=this.layers,this.add(r);let s=new Rt(ps,ms,e,t);s.layers=this.layers,this.add(s);let o=new Rt(ps,ms,e,t);o.layers=this.layers,this.add(o);let a=new Rt(ps,ms,e,t);a.layers=this.layers,this.add(a);let l=new Rt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Rt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Uo=class extends Lt{constructor(e=[],t=kr,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Uo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Pi});s.uniforms.tEquirect.value=t;let o=new We(r,s),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=nn),new Sl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},lt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ar=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yl,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new k,ji=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ji=class extends Kt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,mo=new k,xs=new k,vs=new k,ys=new pe,go=new pe,Xp=new qe,nl=new k,xo=new k,il=new k,Ef=new pe,Nh=new pe,Rf=new pe,Rr=class extends xt{constructor(e=new Ji){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Er(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new ji(n,3,0,!1)),gs.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Xp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-vs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;rl(nl.set(-.5,-.5,0),vs,o,xs,r,s),rl(xo.set(.5,-.5,0),vs,o,xs,r,s),rl(il.set(.5,.5,0),vs,o,xs,r,s),Ef.set(0,0),Nh.set(1,0),Rf.set(1,1);let a=e.ray.intersectTriangle(nl,xo,il,!1,mo);if(a===null&&(rl(xo.set(-.5,.5,0),vs,o,xs,r,s),Nh.set(0,1),a=e.ray.intersectTriangle(nl,il,xo,!1,mo),a===null))return;let l=e.ray.origin.distanceTo(mo);l<e.near||l>e.far||t.push({distance:l,point:mo.clone(),uv:bi.getInterpolation(mo,nl,xo,il,Ef,Nh,Rf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function rl(i,e,t,n,r,s){ys.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(go.x=s*ys.x-r*ys.y,go.y=r*ys.x+s*ys.y):go.copy(ys),i.copy(e),i.x+=go.x,i.y+=go.y,i.applyMatrix4(Xp)}var Cf=new k,If=new at,Pf=new at,Yg=new k,Lf=new qe,sl=new k,Uh=new cn,Df=new qe,kh=new wr,ko=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sl),this.boundingBox.expandByPoint(sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sl),this.boundingSphere.expandByPoint(sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uh.copy(this.boundingSphere),Uh.applyMatrix4(r),e.ray.intersectsSphere(Uh)!==!1&&(Df.copy(r).invert(),kh.copy(e.ray).applyMatrix4(Df),!(this.boundingBox!==null&&kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;If.fromBufferAttribute(r.attributes.skinIndex,e),Pf.fromBufferAttribute(r.attributes.skinWeight,e),Cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Pf.getComponent(s);if(o!==0){let a=If.getComponent(s);Lf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yg.copy(Cf).applyMatrix4(Lf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Es=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends Lt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Ht,h=Ht,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nf=new qe,$g=new qe,Fo=class i{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:$g;Nf.multiplyMatrices(a,t[s]),Nf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cr(t,e,e,sn,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Es),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Qi=class extends Tt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new qe,Uf=new qe,ol=[],kf=new Wt,Zg=new qe,vo=new We,yo=new cn,Oo=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),kf.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),yo.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),Uf.multiplyMatrices(n,_s),vo.matrixWorld=Uf,vo.raycast(e,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=s,l.object=this,t.push(l)}ol.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(r*this.count),r,this.count,ec,An));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fh=new k,Kg=new k,jg=new $e,jn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Fh.subVectors(n,t).cross(Kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jg.getNormalMatrix(e),r=this.coplanarPoint(Fh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new cn,al=new k,Rs=class{constructor(e=new jn,t=new jn,n=new jn,r=new jn,s=new jn,o=new jn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],d=r[12],v=r[13],y=r[14],_=r[15];if(n[0].setComponents(l-s,f-c,m-p,_-d).normalize(),n[1].setComponents(l+s,f+c,m+p,_+d).normalize(),n[2].setComponents(l+o,f+h,m+g,_+v).normalize(),n[3].setComponents(l-o,f-h,m-g,_-v).normalize(),n[4].setComponents(l-a,f-u,m-x,_-y).normalize(),t===Qn)n[5].setComponents(l+a,f+u,m+x,_+y).normalize();else if(t===Ro)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(al.x=r.normal.x>0?e.max.x:e.min.x,al.y=r.normal.y>0?e.max.y:e.min.y,al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cs=class extends Kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tl=new k,Al=new k,Ff=new qe,_o=new wr,ll=new cn,Oh=new k,Of=new k,Ir=class extends xt{constructor(e=new Je,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Tl.fromBufferAttribute(t,r-1),Al.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Tl.distanceTo(Al);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),ll.radius+=s,e.ray.intersectsSphere(ll)===!1)return;Ff.copy(r).invert(),_o.copy(e.ray).applyMatrix4(Ff);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),v=h.getX(x+1),y=cl(this,e,_o,l,d,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=cl(this,e,_o,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=cl(this,e,_o,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=cl(this,e,_o,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function cl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Tl.fromBufferAttribute(a,r),Al.fromBufferAttribute(a,s),t.distanceSqToSegment(Tl,Al,Oh,Of)>n)return;Oh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oh);if(!(c<e.near||c>e.far))return{distance:c,point:Of.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Bf=new k,zf=new k,Bo=class extends Ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Bf.fromBufferAttribute(t,r),zf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Bf.distanceTo(zf);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends Ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gn=class extends Kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new qe,Zh=new wr,hl=new cn,ul=new k,ei=class extends xt{constructor(e=new Je,t=new Gn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),hl.radius+=s,e.ray.intersectsSphere(hl)===!1)return;Vf.copy(r).invert(),Zh.copy(e.ray).applyMatrix4(Vf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);ul.fromBufferAttribute(u,m),Hf(ul,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)ul.fromBufferAttribute(u,g),Hf(ul,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hf(i,e,t,n,r,s,o){let a=Zh.distanceSqToPoint(i);if(a<t){let l=new k;Zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vn=class extends Lt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pr=class extends Lt{constructor(e,t,n=nr,r,s,o,a=Ht,l=Ht,c,h=Ss){if(h!==Ss&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,p=(o-h)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new pe:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],o=[],a=new k,l=new qe;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ke(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Is=class extends yn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends Is{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var dl=new k,Bh=new wu,zh=new wu,Vh=new wu,er=class extends yn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(dl.subVectors(r[0],r[1]).add(r[0]),c=dl);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(dl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=dl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Bh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),zh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Vh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bh.calc(l),zh.calc(l),Vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Jg(i,e){let t=1-i;return t*t*e}function Qg(i,e){return 2*(1-i)*i*e}function ex(i,e){return i*i*e}function To(i,e,t,n){return Jg(i,e)+Qg(i,t)+ex(i,n)}function tx(i,e){let t=1-i;return t*t*t*e}function nx(i,e){let t=1-i;return 3*t*t*i*e}function ix(i,e){return 3*(1-i)*i*i*e}function rx(i,e){return i*i*i*e}function Ao(i,e,t,n,r){return tx(i,e)+nx(i,t)+ix(i,n)+rx(i,r)}var Vo=class extends yn{constructor(e=new pe,t=new pe,n=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ao(e,r.x,s.x,o.x,a.x),Ao(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends yn{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ao(e,r.x,s.x,o.x,a.x),Ao(e,r.y,s.y,o.y,a.y),Ao(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends yn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends yn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends yn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(To(e,r.x,s.x,o.x),To(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends yn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(To(e,r.x,s.x,o.x),To(e,r.y,s.y,o.y),To(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Gf(a,l.x,c.x,h.x,u.x),Gf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:er,CubicBezierCurve:Vo,CubicBezierCurve3:Rl,EllipseCurve:Is,LineCurve:Ho,LineCurve3:Cl,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Wo,SplineCurve:Xo}),Pl=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Il[r.type]().fromJSON(r))}return this}},qo=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ho(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Go(this.currentPoint.clone(),new pe(e,t),new pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Vo(this.currentPoint.clone(),new pe(e,t),new pe(n,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Is(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ai=class i extends Je{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ke(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new k,f=new pe,p=new k,g=new k,x=new k,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*r,_=Math.sin(y),A=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*A,o.push(u.x,u.y,u.z),f.x=v/t,f.y=T/(e.length-1),a.push(f.x,f.y);let P=l[3*T+0]*_,L=l[3*T+1],M=l[3*T+0]*A;c.push(P,L,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,A=_,T=_+e.length,P=_+e.length+1,L=_+1;s.push(A,T,L),s.push(P,L,T)}this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yo=class i extends Je{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new k,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends Je{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2));function v(){let _=new k,A=new k,T=0,P=(t-e)/n;for(let L=0;L<=s;L++){let M=[],b=L/s,E=b*(t-e)+e;for(let N=0;N<=r;N++){let I=N/r,F=I*l+a,G=Math.sin(F),z=Math.cos(F);A.x=E*G,A.y=-b*n+m,A.z=E*z,u.push(A.x,A.y,A.z),_.set(G,P,z).normalize(),f.push(_.x,_.y,_.z),p.push(I,1-b),M.push(g++)}x.push(M)}for(let L=0;L<r;L++)for(let M=0;M<s;M++){let b=x[M][L],E=x[M+1][L],N=x[M+1][L+1],I=x[M][L+1];(e>0||M!==0)&&(h.push(b,E,I),T+=3),(t>0||M!==s-1)&&(h.push(E,N,I),T+=3)}c.addGroup(d,T,0),d+=T}function y(_){let A=g,T=new pe,P=new k,L=0,M=_===!0?e:t,b=_===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;let E=g;for(let N=0;N<=r;N++){let F=N/r*l+a,G=Math.cos(F),z=Math.sin(F);P.x=M*z,P.y=m*b,P.z=M*G,u.push(P.x,P.y,P.z),f.push(0,b,0),T.x=G*.5+.5,T.y=z*.5*b+.5,p.push(T.x,T.y),g++}for(let N=0;N<r;N++){let I=A+N,F=E+N;_===!0?h.push(F,F+1,I):h.push(F+1,F,I),L+=3}c.addGroup(d,L,_===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $o=class i extends Je{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new k,_=new k,A=new k;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],_),p(t[T+2],A),l(y,_,A,v)}function l(v,y,_,A){let T=A+1,P=[];for(let L=0;L<=T;L++){P[L]=[];let M=v.clone().lerp(_,L/T),b=y.clone().lerp(_,L/T),E=T-L;for(let N=0;N<=E;N++)N===0&&L===T?P[L][N]=M:P[L][N]=M.clone().lerp(b,N/E)}for(let L=0;L<T;L++)for(let M=0;M<2*(T-L)-1;M++){let b=Math.floor(M/2);M%2===0?(f(P[L][b+1]),f(P[L+1][b]),f(P[L][b])):(f(P[L][b+1]),f(P[L+1][b+1]),f(P[L+1][b]))}}function c(v){let y=new k;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(v),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){let v=new k;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let _=m(v)/2/Math.PI+.5,A=d(v)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],A=o[v+4],T=Math.max(y,_,A),P=Math.min(y,_,A);T>.9&&P<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let v=new k,y=new k,_=new k,A=new k,T=new pe,P=new pe,L=new pe;for(let M=0,b=0;M<s.length;M+=9,b+=6){v.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),A.copy(v).add(y).add(_).divideScalar(3);let E=m(A);x(T,b+0,v,E),x(P,b+2,y,E),x(L,b+4,_,E)}}function x(v,y,_,A){A<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Zo=class i extends $o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var tr=class extends qo{constructor(e){super(e),this.uuid=Tn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new qo().fromJSON(r))}return this}};function sx(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=qp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=hx(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ko(s,o,t,a,l,c,0),o}function qp(i,e,t,n,r){let s;if(r===bx(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Wf(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Wf(o/n|0,i[o],i[o+1],s);return s&&Ps(s,s.next)&&(Jo(s),s=s.next),s}function Lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ps(t,t.next)||_t(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ko(i,e,t,n,r,s,o){if(!i)return;!o&&s&&mx(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?ax(i,n,r,s):ox(i)){e.push(l.i,i.i,c.i),Jo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lx(Lr(i),e),Ko(i,e,t,n,r,s,2)):o===2&&cx(i,e,t,n,r,s):Ko(Lr(i),e,t,n,r,s,1);break}}}function ox(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Mo(r,a,s,l,o,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ax(i,e,t,n){let r=i.prev,s=i,o=i.next;if(_t(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),d=Kh(p,g,e,t,n),v=Kh(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Mo(a,h,l,u,c,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Mo(a,h,l,u,c,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Mo(a,h,l,u,c,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Mo(a,h,l,u,c,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function lx(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ps(n,r)&&$p(n,t,t.next,r)&&jo(n,r)&&jo(r,n)&&(e.push(n.i,t.i,r.i),Jo(t),Jo(t.next),t=i=r),t=t.next}while(t!==i);return Lr(t)}function cx(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vx(o,a)){let l=Zp(o,a);o=Lr(o,o.next),l=Lr(l,l.next),Ko(o,e,t,n,r,s,0),Ko(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function hx(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=qp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(xx(c))}r.sort(ux);for(let s=0;s<r.length;s++)t=dx(r[s],t);return t}function ux(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function dx(i,e){let t=fx(i,e);if(!t)return e;let n=Zp(t,i);return Lr(n,n.next),Lr(t,t.next)}function fx(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ps(i,t))return t;do{if(Ps(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yp(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);jo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&px(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function px(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function mx(i,e,t,n){let r=i;do r.z===0&&(r.z=Kh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,gx(r)}function gx(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Kh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yp(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Mo(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Yp(i,e,t,n,r,s,o,a)}function vx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yx(i,e)&&(jo(i,e)&&jo(e,i)&&_x(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Ps(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ps(i,e){return i.x===e.x&&i.y===e.y}function $p(i,e,t,n){let r=pl(_t(i,e,t)),s=pl(_t(i,e,n)),o=pl(_t(t,n,i)),a=pl(_t(t,n,e));return!!(r!==s&&o!==a||r===0&&fl(i,t,e)||s===0&&fl(i,n,e)||o===0&&fl(t,i,n)||a===0&&fl(t,e,n))}function fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pl(i){return i>0?1:i<0?-1:0}function yx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$p(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jo(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function _x(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zp(i,e){let t=jh(i.i,i.x,i.y),n=jh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Wf(i,e,t,n){let r=jh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bx(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Jh=class{static triangulate(e,t,n=2){return sx(e,t,n)}},Ms=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Xf(e),qf(n,e);let o=e.length;t.forEach(Xf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,qf(n,t[l]);let a=Jh.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Xf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qo=class i extends Je{constructor(e=new tr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Oe(r,3)),this.setAttribute("uv",new Oe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Mx,y,_=!1,A,T,P,L;d&&(y=d.getSpacedPoints(h),_=!0,f=!1,A=d.computeFrenetFrames(h,!1),T=new k,P=new k,L=new k),f||(m=0,p=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,E=M.holes;if(!Ms.isClockWise(b)){b=b.reverse();for(let Z=0,ne=E.length;Z<ne;Z++){let Q=E[Z];Ms.isClockWise(Q)&&(E[Z]=Q.reverse())}}function I(Z){let Q=10000000000000001e-36,O=Z[0];for(let B=1;B<=Z.length;B++){let w=B%Z.length,S=Z[w],D=S.x-O.x,H=S.y-O.y,q=D*D+H*H,K=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(O.x),Math.abs(O.y)),ae=Q*K*K;if(q<=ae){Z.splice(w,1),B--;continue}O=S}}I(b),E.forEach(I);let F=E.length,G=b;for(let Z=0;Z<F;Z++){let ne=E[Z];b=b.concat(ne)}function z(Z,ne,Q){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ne,Q)}let W=b.length;function V(Z,ne,Q){let O,B,w,S=Z.x-ne.x,D=Z.y-ne.y,H=Q.x-Z.x,q=Q.y-Z.y,K=S*S+D*D,ae=S*q-D*H;if(Math.abs(ae)>Number.EPSILON){let fe=Math.sqrt(K),Se=Math.sqrt(H*H+q*q),Fe=ne.x-D/fe,ce=ne.y+S/fe,Te=Q.x-q/Se,Ce=Q.y+H/Se,_e=((Te-Fe)*q-(Ce-ce)*H)/(S*q-D*H);O=Fe+S*_e-Z.x,B=ce+D*_e-Z.y;let ye=O*O+B*B;if(ye<=2)return new pe(O,B);w=Math.sqrt(ye/2)}else{let fe=!1;S>Number.EPSILON?H>Number.EPSILON&&(fe=!0):S<-Number.EPSILON?H<-Number.EPSILON&&(fe=!0):Math.sign(D)===Math.sign(q)&&(fe=!0),fe?(O=-D,B=S,w=Math.sqrt(K)):(O=S,B=D,w=Math.sqrt(K/2))}return new pe(O/w,B/w)}let j=[];for(let Z=0,ne=G.length,Q=ne-1,O=Z+1;Z<ne;Z++,Q++,O++)Q===ne&&(Q=0),O===ne&&(O=0),j[Z]=V(G[Z],G[Q],G[O]);let ee=[],te,me=j.concat();for(let Z=0,ne=F;Z<ne;Z++){let Q=E[Z];te=[];for(let O=0,B=Q.length,w=B-1,S=O+1;O<B;O++,w++,S++)w===B&&(w=0),S===B&&(S=0),te[O]=V(Q[O],Q[w],Q[S]);ee.push(te),me=me.concat(te)}let ge=[],J=[];for(let Z=0;Z<m;Z++){let ne=Z/m,Q=p*Math.cos(ne*Math.PI/2),O=g*Math.sin(ne*Math.PI/2)+x;for(let B=0,w=G.length;B<w;B++){let S=z(G[B],j[B],O);Ne(S.x,S.y,-Q),ne==0&&ge.push(S)}for(let B=0,w=F;B<w;B++){let S=E[B];te=ee[B];let D=[];for(let H=0,q=S.length;H<q;H++){let K=z(S[H],te[H],O);Ne(K.x,K.y,-Q),ne==0&&D.push(K)}ne==0&&J.push(D)}}let re=Ms.triangulateShape(ge,J),xe=re.length,de=g+x;for(let Z=0;Z<W;Z++){let ne=f?z(b[Z],me[Z],de):b[Z];_?(P.copy(A.normals[0]).multiplyScalar(ne.x),T.copy(A.binormals[0]).multiplyScalar(ne.y),L.copy(y[0]).add(P).add(T),Ne(L.x,L.y,L.z)):Ne(ne.x,ne.y,0)}for(let Z=1;Z<=h;Z++)for(let ne=0;ne<W;ne++){let Q=f?z(b[ne],me[ne],de):b[ne];_?(P.copy(A.normals[Z]).multiplyScalar(Q.x),T.copy(A.binormals[Z]).multiplyScalar(Q.y),L.copy(y[Z]).add(P).add(T),Ne(L.x,L.y,L.z)):Ne(Q.x,Q.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let ne=Z/m,Q=p*Math.cos(ne*Math.PI/2),O=g*Math.sin(ne*Math.PI/2)+x;for(let B=0,w=G.length;B<w;B++){let S=z(G[B],j[B],O);Ne(S.x,S.y,u+Q)}for(let B=0,w=E.length;B<w;B++){let S=E[B];te=ee[B];for(let D=0,H=S.length;D<H;D++){let q=z(S[D],te[D],O);_?Ne(q.x,q.y+y[h-1].y,y[h-1].x+Q):Ne(q.x,q.y,u+Q)}}}be(),Pe();function be(){let Z=r.length/3;if(f){let ne=0,Q=W*ne;for(let O=0;O<xe;O++){let B=re[O];ue(B[2]+Q,B[1]+Q,B[0]+Q)}ne=h+m*2,Q=W*ne;for(let O=0;O<xe;O++){let B=re[O];ue(B[0]+Q,B[1]+Q,B[2]+Q)}}else{for(let ne=0;ne<xe;ne++){let Q=re[ne];ue(Q[2],Q[1],Q[0])}for(let ne=0;ne<xe;ne++){let Q=re[ne];ue(Q[0]+W*h,Q[1]+W*h,Q[2]+W*h)}}n.addGroup(Z,r.length/3-Z,0)}function Pe(){let Z=r.length/3,ne=0;we(G,ne),ne+=G.length;for(let Q=0,O=E.length;Q<O;Q++){let B=E[Q];we(B,ne),ne+=B.length}n.addGroup(Z,r.length/3-Z,1)}function we(Z,ne){let Q=Z.length;for(;--Q>=0;){let O=Q,B=Q-1;B<0&&(B=Z.length-1);for(let w=0,S=h+m*2;w<S;w++){let D=W*w,H=W*(w+1),q=ne+O+D,K=ne+B+D,ae=ne+B+H,fe=ne+O+H;U(q,K,ae,fe)}}}function Ne(Z,ne,Q){l.push(Z),l.push(ne),l.push(Q)}function ue(Z,ne,Q){R(Z),R(ne),R(Q);let O=r.length/3,B=v.generateTopUV(n,r,O-3,O-2,O-1);le(B[0]),le(B[1]),le(B[2])}function U(Z,ne,Q,O){R(Z),R(ne),R(O),R(ne),R(Q),R(O);let B=r.length/3,w=v.generateSideWallUV(n,r,B-6,B-3,B-2,B-1);le(w[0]),le(w[1]),le(w[3]),le(w[1]),le(w[2]),le(w[3])}function R(Z){r.push(l[Z*3+0]),r.push(l[Z*3+1]),r.push(l[Z*3+2])}function le(Z){s.push(Z.x),s.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Il[r.type]().fromJSON(r)),new i(n,e.options)}},Mx={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-u),new pe(f,1-g),new pe(x,1-d)]:[new pe(a,1-l),new pe(h,1-u),new pe(p,1-g),new pe(m,1-d)]}};function Sx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Dr=class i extends $o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ct=class i extends Je{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let v=d*f-o;for(let y=0;y<c;y++){let _=y*u-s;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,_=v+c*(d+1),A=v+1+c*(d+1),T=v+1+c*d;p.push(y,_,T),p.push(_,A,T)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var un=class i extends Je{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+T*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let y=h[d][v+1],_=h[d][v],A=h[d+1][v],T=h[d+1][v+1];(d!==0||o>0)&&p.push(y,_,T),(d!==n-1||l<Math.PI)&&p.push(_,A,T)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qt=class i extends Je{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new k,u=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,v=(r+1)*p+g;o.push(x,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ea=class i extends Je{constructor(e=new Wo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new pe,h=new k,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),v(),d()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],A=o.binormals[y];for(let T=0;T<=r;T++){let P=T/r*Math.PI*2,L=Math.sin(P),M=-Math.cos(P);l.x=M*_.x+L*A.x,l.y=M*_.y+L*A.y,l.z=M*_.z+L*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let _=1;_<=r;_++){let A=(r+1)*(y-1)+(_-1),T=(r+1)*y+(_-1),P=(r+1)*y+_,L=(r+1)*(y-1)+_;g.push(A,T,L),g.push(T,P,L)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=r;_++)c.x=y/t,c.y=_/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wt=class extends Kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nr=class extends Kt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ll=class extends Kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends Kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ml(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tx(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Yf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function Kp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Ei=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends Ei{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:s=e,a=2*t-n;break;case Yh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=e,l=2*n-t;break;case Yh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let A=0;A!==a;++A)s[A]=d*o[h+A]+v*o[c+A]+y*o[l+A]+_*o[u+A];return s}},Ul=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},kl=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ml(t,this.TimeBufferType),this.values=ml(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ml(e.times,Array),values:ml(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&wx(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Mr;var Ri=class extends fn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=br;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};ta.prototype.ValueTypeName="color";var ti=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};ti.prototype.ValueTypeName="number";var Fl=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ni=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends fn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=br;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};ii.prototype.ValueTypeName="vector";var na=class{constructor(e="",t=-1,n=[],r=Rp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ex(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(fn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=Tx(l);l=Yf(l,1,h),c=Yf(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ti(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,x){if(p.length!==0){let m=[],d=[];Kp(p,m,d,g),m.length!==0&&x.push(new u(f,m,d))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(let x in p){let m=[],d=[];for(let v=0;v!==f[g].morphTargets.length;++v){let y=f[g];m.push(y.time),d.push(y.morphTarget===x?1:0)}r.push(new ti(".morphTargetInfluence["+x+"]",m,d))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(ii,p+".position",f,"pos",r),n(ni,p+".quaternion",f,"rot",r),n(ii,p+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ax(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ti;case"vector":case"vector2":case"vector3":case"vector4":return ii;case"color":return ta;case"quaternion":return ni;case"bool":case"boolean":return Ri;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ex(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ax(i.type);if(i.times===void 0){let t=[],n=[];Kp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ol=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},jp=new Ol,ri=class{constructor(e){this.manager=e!==void 0?e:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var _i={},Qh=class extends Error{constructor(e,t){super(e),this.response=t}},Ls=class extends ri{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Si.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:r});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=_i[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(d){v();function v(){u.read().then(({done:y,value:_})=>{if(y)d.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let T=0,P=h.length;T<P;T++){let L=h[T];L.onProgress&&L.onProgress(A)}d.enqueue(_),v()}},y=>{d.error(y)})}}});return new Response(m)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Si.add(e,c);let h=_i[e];delete _i[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=_i[e];if(h===void 0)throw this.manager.itemError(e),c;delete _i[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Bl=class extends ri{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Si.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ws("img");function l(){h(),Si.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ot=class extends ri{constructor(e){super(e)}load(e,t,n,r){let s=new Lt,o=new Bl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ur=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ia=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hh=new qe,$f=new k,Zf=new k,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),Hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eu=class extends ra{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Sr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sa=class extends Ur{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kf=new qe,bo=new k,Gh=new k,tu=class extends ra{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),bo.setFromMatrixPosition(e.matrixWorld),n.position.copy(bo),Gh.copy(n.position),Gh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gh),n.updateMatrixWorld(),r.makeTranslation(-bo.x,-bo.y,-bo.z),Kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf)}},Wn=class extends Ur{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_n=class extends No{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends ra{constructor(){super(new _n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var aa=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Si.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Si.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Si.add(e,l),s.manager.itemStart(e)}};var zl=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Tu="\\[\\]\\.:\\/",Rx=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",Cx="[^"+Tu.replace("\\.","")+"]",Ix=/((?:WC+[\/:])*)/.source.replace("WC",Au),Px=/(WCOD+)?/.source.replace("WCOD",Cx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),Nx=new RegExp("^"+Ix+Px+Lx+Dx+"$"),Ux=["material","materials","bones","map"],iu=class{constructor(e,t,n){let r=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ux.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=iu;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tM=new Float32Array(1);function Eu(i,e,t,n){let r=kx(n);switch(t){case du:return i*e;case pu:return i*e;case mu:return i*e*2;case ec:return i*e/r.components*r.byteLength;case tc:return i*e/r.components*r.byteLength;case gu:return i*e*2/r.components*r.byteLength;case nc:return i*e*2/r.components*r.byteLength;case fu:return i*e*3/r.components*r.byteLength;case sn:return i*e*4/r.components*r.byteLength;case ic:return i*e*4/r.components*r.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case ac:return Math.max(i,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(i,8)*Math.max(e,8)/2;case lc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fa:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xu:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kx(i){switch(i){case oi:case cu:return{byteLength:1,components:1};case Us:case hu:case Ni:return{byteLength:2,components:1};case Jl:case Ql:return{byteLength:2,components:4};case nr:case jl:case An:return{byteLength:4,components:1};case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function bm(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ox(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zx=`#ifdef USE_ALPHAHASH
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
#endif`,Vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,$x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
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
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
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
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,F1=`struct PhysicalMaterial {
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
}`,O1=`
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`uniform float scale;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,sy=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Bx,alphahash_pars_fragment:zx,alphamap_fragment:Vx,alphamap_pars_fragment:Hx,alphatest_fragment:Gx,alphatest_pars_fragment:Wx,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:Yx,batching_vertex:$x,begin_vertex:Zx,beginnormal_vertex:Kx,bsdfs:jx,iridescence_fragment:Jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:e1,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:r1,color_pars_fragment:s1,color_pars_vertex:o1,color_vertex:a1,common:l1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:h1,displacementmap_pars_vertex:u1,displacementmap_vertex:d1,emissivemap_fragment:f1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:x1,envmap_common_pars_fragment:v1,envmap_pars_fragment:y1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:P1,envmap_vertex:b1,fog_vertex:M1,fog_pars_vertex:S1,fog_fragment:w1,fog_pars_fragment:T1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:E1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:C1,lights_pars_begin:I1,lights_toon_fragment:L1,lights_toon_pars_fragment:D1,lights_phong_fragment:N1,lights_phong_pars_fragment:U1,lights_physical_fragment:k1,lights_physical_pars_fragment:F1,lights_fragment_begin:O1,lights_fragment_maps:B1,lights_fragment_end:z1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:H1,logdepthbuf_pars_vertex:G1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:$1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:K1,morphinstance_vertex:j1,morphcolor_vertex:J1,morphnormal_vertex:Q1,morphtarget_pars_vertex:ev,morphtarget_vertex:tv,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:rv,normal_pars_vertex:sv,normal_vertex:ov,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:dv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:xv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:bv,shadowmap_vertex:Mv,shadowmask_pars_fragment:Sv,skinbase_vertex:wv,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Ev,specularmap_fragment:Rv,specularmap_pars_fragment:Cv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Pv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:Nv,uv_pars_vertex:Uv,uv_vertex:kv,worldpos_vertex:Fv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:zv,backgroundCube_frag:Vv,cube_vert:Hv,cube_frag:Gv,depth_vert:Wv,depth_frag:Xv,distanceRGBA_vert:qv,distanceRGBA_frag:Yv,equirect_vert:$v,equirect_frag:Zv,linedashed_vert:Kv,linedashed_frag:jv,meshbasic_vert:Jv,meshbasic_frag:Qv,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:ry,meshnormal_frag:sy,meshphong_vert:oy,meshphong_frag:ay,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},Ae={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ai={basic:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:jt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:jt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ue(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:jt([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:jt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:jt([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:jt([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:jt([Ae.common,Ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:jt([Ae.lights,Ae.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ai.physical={uniforms:jt([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Pc={r:0,b:0,g:0},zr=new hn,vy=new qe;function yy(i,e,t,n,r,s,o){let a=new Ue(0),l=s===!0?0:1,c,h,u=null,f=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,A=g(y);A===null?d(a,l):A&&A.isColor&&(d(A,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===la)?(h===void 0&&(h=new We(new Xt(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Br(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),zr.copy(_.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(zr)),h.material.toneMapped=nt.getTransfer(A.colorSpace)!==pt,(u!==A||f!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new We(new Ct(2,2),new Dt({name:"BackgroundMaterial",uniforms:Br(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(A.colorSpace)!==pt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,_){y.getRGB(Pc,Su(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:m,dispose:v}}function _y(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(b,E,N,I,F){let G=!1,z=u(I,N,E);s!==z&&(s=z,c(s.object)),G=p(b,I,N,F),G&&g(b,I,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(b,E,N,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,E,N){let I=N.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let G=F[E.id];G===void 0&&(G={},F[E.id]=G);let z=G[I];return z===void 0&&(z=f(l()),G[I]=z),z}function f(b){let E=[],N=[],I=[];for(let F=0;F<t;F++)E[F]=0,N[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:I,object:b,attributes:{},index:null}}function p(b,E,N,I){let F=s.attributes,G=E.attributes,z=0,W=N.getAttributes();for(let V in W)if(W[V].location>=0){let ee=F[V],te=G[V];if(te===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),ee===void 0||ee.attribute!==te||te&&ee.data!==te.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function g(b,E,N,I){let F={},G=E.attributes,z=0,W=N.getAttributes();for(let V in W)if(W[V].location>=0){let ee=G[V];ee===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor));let te={};te.attribute=ee,ee&&ee.data&&(te.data=ee.data),F[V]=te,z++}s.attributes=F,s.attributesNum=z,s.index=I}function x(){let b=s.newAttributes;for(let E=0,N=b.length;E<N;E++)b[E]=0}function m(b){d(b,0)}function d(b,E){let N=s.newAttributes,I=s.enabledAttributes,F=s.attributeDivisors;N[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),F[b]!==E&&(i.vertexAttribDivisor(b,E),F[b]=E)}function v(){let b=s.newAttributes,E=s.enabledAttributes;for(let N=0,I=E.length;N<I;N++)E[N]!==b[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function y(b,E,N,I,F,G,z){z===!0?i.vertexAttribIPointer(b,E,N,F,G):i.vertexAttribPointer(b,E,N,I,F,G)}function _(b,E,N,I){x();let F=I.attributes,G=N.getAttributes(),z=E.defaultAttributeValues;for(let W in G){let V=G[W];if(V.location>=0){let j=F[W];if(j===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let ee=j.normalized,te=j.itemSize,me=e.get(j);if(me===void 0)continue;let ge=me.buffer,J=me.type,re=me.bytesPerElement,xe=J===i.INT||J===i.UNSIGNED_INT||j.gpuType===jl;if(j.isInterleavedBufferAttribute){let de=j.data,be=de.stride,Pe=j.offset;if(de.isInstancedInterleavedBuffer){for(let we=0;we<V.locationSize;we++)d(V.location+we,de.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let we=0;we<V.locationSize;we++)m(V.location+we);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let we=0;we<V.locationSize;we++)y(V.location+we,te/V.locationSize,J,ee,be*re,(Pe+te/V.locationSize*we)*re,xe)}else{if(j.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)d(V.location+de,j.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let de=0;de<V.locationSize;de++)m(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let de=0;de<V.locationSize;de++)y(V.location+de,te/V.locationSize,J,ee,te*re,te/V.locationSize*de*re,xe)}}else if(z!==void 0){let ee=z[W];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(V.location,ee);break;case 3:i.vertexAttrib3fv(V.location,ee);break;case 4:i.vertexAttrib4fv(V.location,ee);break;default:i.vertexAttrib1fv(V.location,ee)}}}}v()}function A(){L();for(let b in n){let E=n[b];for(let N in E){let I=E[N];for(let F in I)h(I[F].object),delete I[F];delete E[N]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let N in E){let I=E[N];for(let F in I)h(I[F].object),delete I[F];delete E[N]}delete n[b.id]}function P(b){for(let E in n){let N=n[E];if(N[b.id]===void 0)continue;let I=N[b.id];for(let F in I)h(I[F].object),delete I[F];delete N[b.id]}}function L(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function by(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function My(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==sn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==oi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==An&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function Sy(i){let e=this,t=null,n=0,r=!1,s=!1,o=new jn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,y=v*4,_=d.clippingState||null;l.value=_,_=h(g,f,y,p);for(let A=0;A!==y;++A)_[A]=t[A];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function wy(i){let e=new WeakMap;function t(o,a){return a===Ds?o.mapping=kr:a===Zl&&(o.mapping=Fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ds||a===Zl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var zs=4,Jp=[.125,.215,.35,.446,.526,.582],Gr=20,Ru=new _n,Qp=new Ue,Cu=null,Iu=0,Pu=0,Lu=!1,Hr=(1+Math.sqrt(5))/2,Bs=1/Hr,em=[new k(-Hr,Bs,0),new k(Hr,Bs,0),new k(-Bs,0,Hr),new k(Bs,0,Hr),new k(0,Hr,-Bs),new k(0,Hr,Bs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ty=new k,Hs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ty}=s;Cu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cu,Iu,Pu),this._renderer.xr.enabled=Lu,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Ni,format:sn,colorSpace:Gt,depthBuffer:!1},r=tm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ay(s)),this._blurMaterial=Ey(s,e,t)}return r}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Ru)}_sceneToCubeUV(e,t,n,r,s){let l=new Rt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Qp),u.toneMapping=Di,u.autoClear=!1;let g=new it({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),x=new We(new Xt,g),m=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,m=!0):(g.color.copy(Qp),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let _=this._cubeSize;Lc(r,y*_,v>2?_:0,_,_),u.setRenderTarget(r),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===kr||e.mapping===Fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Lc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ru)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=em[(r-s-1)%em.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Gr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Gr;m>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gr}`);let d=[],v=0;for(let P=0;P<Gr;++P){let L=P/x,M=Math.exp(-L*L/2);d.push(M),P===0?v+=M:P<m&&(v+=2*M)}for(let P=0;P<d.length;P++)d[P]=d[P]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[r],A=3*_*(r>y-zs?r-y+zs:0),T=4*(this._cubeSize-_);Lc(t,A,T,3*_,2*_),l.setRenderTarget(t),l.render(u,Ru)}};function Ay(i){let e=[],t=[],n=[],r=i,s=i-zs+1+Jp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-zs?l=Jp[o-i+zs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let T=0;T<p;T++){let P=T%3*2/3-1,L=T>2?0:-1,M=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];v.set(M,x*g*T),y.set(f,m*g*T);let b=[T,T,T,T,T,T];_.set(b,d*g*T)}let A=new Je;A.setAttribute("position",new Tt(v,x)),A.setAttribute("uv",new Tt(y,m)),A.setAttribute("faceIndex",new Tt(_,d)),e.push(A),r>zs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tm(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ey(i,e,t){let n=new Float32Array(Gr),r=new k(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function nm(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function im(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function Ry(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ds||l===Zl,h=l===kr||l===Fr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Hs(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Hs(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Cy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ma("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Iy(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let A=v[y+0],T=v[y+1],P=v[y+2];f.push(A,T,T,P,P,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let A=y+0,T=y+1,P=y+2;f.push(A,T,T,P,P,A)}}else return;let m=new(Mu(f)?Do:Lo)(f,1);m.version=x;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Py(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*x[v];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ly(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Dy(i,e,t){let n=new WeakMap,r=new at;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*u),P=new Co(T,_,A,u);P.type=An,P.needsUpdate=!0;let L=y*4;for(let b=0;b<u;b++){let E=m[b],N=d[b],I=v[b],F=_*A*4*b;for(let G=0;G<E.count;G++){let z=G*L;p===!0&&(r.fromBufferAttribute(E,G),T[F+z+0]=r.x,T[F+z+1]=r.y,T[F+z+2]=r.z,T[F+z+3]=0),g===!0&&(r.fromBufferAttribute(N,G),T[F+z+4]=r.x,T[F+z+5]=r.y,T[F+z+6]=r.z,T[F+z+7]=0),x===!0&&(r.fromBufferAttribute(I,G),T[F+z+8]=r.x,T[F+z+9]=r.y,T[F+z+10]=r.z,T[F+z+11]=I.itemSize===4?r.w:1)}}f={count:u,texture:P,size:new pe(_,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ny(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Mm=new Lt,rm=new Pr(1,1),Sm=new Co,wm=new Ml,Tm=new Uo,sm=[],om=[],am=new Float32Array(16),lm=new Float32Array(9),cm=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sm[r];if(s===void 0&&(s=new Float32Array(r),sm[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=om[e];t===void 0&&(t=new Int32Array(e),om[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function By(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;cm.set(n),i.uniformMatrix2fv(this.addr,!1,cm),Ut(t,n)}}function zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;lm.set(n),i.uniformMatrix3fv(this.addr,!1,lm),Ut(t,n)}}function Vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;am.set(n),i.uniformMatrix4fv(this.addr,!1,am),Ut(t,n)}}function Hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Ky(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rm.compareFunction=yu,s=rm):s=Mm,t.setTexture2D(e||s,r)}function jy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||wm,r)}function Jy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Tm,r)}function Qy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Sm,r)}function e_(i){switch(i){case 5126:return Uy;case 35664:return ky;case 35665:return Fy;case 35666:return Oy;case 35674:return By;case 35675:return zy;case 35676:return Vy;case 5124:case 35670:return Hy;case 35667:case 35671:return Gy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return Yy;case 36295:return $y;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function t_(i,e){i.uniform1fv(this.addr,e)}function n_(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function i_(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function r_(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function s_(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function o_(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function a_(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function l_(i,e){i.uniform1iv(this.addr,e)}function c_(i,e){i.uniform2iv(this.addr,e)}function h_(i,e){i.uniform3iv(this.addr,e)}function u_(i,e){i.uniform4iv(this.addr,e)}function d_(i,e){i.uniform1uiv(this.addr,e)}function f_(i,e){i.uniform2uiv(this.addr,e)}function p_(i,e){i.uniform3uiv(this.addr,e)}function m_(i,e){i.uniform4uiv(this.addr,e)}function g_(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Mm,s[o])}function x_(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wm,s[o])}function v_(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Tm,s[o])}function y_(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Sm,s[o])}function __(i){switch(i){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return r_;case 35674:return s_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}var Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e_(t.type)}},Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=__(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function hm(i,e){i.seq.push(e),i.map[e.id]=e}function b_(i,e,t){let n=i.name,r=n.length;for(Du.lastIndex=0;;){let s=Du.exec(n),o=Du.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){hm(t,c===void 0?new Nu(a,i,e):new Uu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ku(a),hm(t,u)),t=u}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);b_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var M_=37297,S_=0;function w_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dm=new $e;function T_(i){nt._getMatrix(dm,nt.workingColorSpace,i);let e=`mat3( ${dm.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+w_(i.getShaderSource(e),o)}else return r}function A_(i,e){let t=T_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E_(i,e){let t;switch(e){case _p:t="Linear";break;case bp:t="Reinhard";break;case Mp:t="Cineon";break;case Sp:t="ACESFilmic";break;case Tp:t="AgX";break;case Ap:t="Neutral";break;case wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new k;function R_(){nt.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function I_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ga(i){return i!==""}function pm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(i){return i.replace(L_,N_)}var D_=new Map;function N_(i,e){let t=je[e];if(t===void 0){let n=D_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fu(t)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(i){return i.replace(U_,k_)}function k_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function F_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function O_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kr:case Fr:e="ENVMAP_TYPE_CUBE";break;case la:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fr&&(e="ENVMAP_MODE_REFRACTION"),e}function z_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $l:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function V_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=F_(t),c=O_(t),h=B_(t),u=z_(t),f=V_(t),p=C_(t),g=I_(s),x=r.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),d.length>0&&(d+=`
`)):(m=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),d=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?je.tonemapping_pars_fragment:"",t.toneMapping!==Di?E_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=Fu(o),o=pm(o,t),o=mm(o,t),a=Fu(a),a=pm(a,t),a=mm(a,t),o=gm(o),a=gm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+m+o,_=v+d+a,A=um(r,r.VERTEX_SHADER,y),T=um(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function P(E){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(x).trim(),I=r.getShaderInfoLog(A).trim(),F=r.getShaderInfoLog(T).trim(),G=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,T);else{let W=fm(r,A,"vertex"),V=fm(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+W+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||F==="")&&(z=!1);z&&(E.diagnostics={runnable:G,programLog:N,vertexShader:{log:I,prefix:m},fragmentShader:{log:F,prefix:d}})}r.deleteShader(A),r.deleteShader(T),L=new Vs(r,x),M=P_(r,x)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,M_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var G_=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bu(e),t.set(e,n)),n}},Bu=class{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}};function W_(i,e,t,n,r,s,o){let a=new Io,l=new Ou,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,E,N,I){let F=N.fog,G=I.geometry,z=M.isMeshStandardMaterial?N.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),V=W&&W.mapping===la?W.image.height:null,j=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=ee!==void 0?ee.length:0,me=0;G.morphAttributes.position!==void 0&&(me=1),G.morphAttributes.normal!==void 0&&(me=2),G.morphAttributes.color!==void 0&&(me=3);let ge,J,re,xe;if(j){let dt=ai[j];ge=dt.vertexShader,J=dt.fragmentShader}else ge=M.vertexShader,J=M.fragmentShader,l.update(M),re=l.getVertexShaderID(M),xe=l.getFragmentShaderID(M);let de=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,Ne=!!M.map,ue=!!M.matcap,U=!!W,R=!!M.aoMap,le=!!M.lightMap,Z=!!M.bumpMap,ne=!!M.normalMap,Q=!!M.displacementMap,O=!!M.emissiveMap,B=!!M.metalnessMap,w=!!M.roughnessMap,S=M.anisotropy>0,D=M.clearcoat>0,H=M.dispersion>0,q=M.iridescence>0,K=M.sheen>0,ae=M.transmission>0,fe=S&&!!M.anisotropyMap,Se=D&&!!M.clearcoatMap,Fe=D&&!!M.clearcoatNormalMap,ce=D&&!!M.clearcoatRoughnessMap,Te=q&&!!M.iridescenceMap,Ce=q&&!!M.iridescenceThicknessMap,_e=K&&!!M.sheenColorMap,ye=K&&!!M.sheenRoughnessMap,He=!!M.specularMap,Be=!!M.specularColorMap,st=!!M.specularIntensityMap,X=ae&&!!M.transmissionMap,Me=ae&&!!M.thicknessMap,oe=!!M.gradientMap,he=!!M.alphaMap,Ie=M.alphaTest>0,Re=!!M.alphaHash,Ze=!!M.extensions,Mt=Di;M.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Yt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:J,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Gt,alphaToCoverage:!!M.alphaToCoverage,map:Ne,matcap:ue,envMap:U,envMapMode:U&&W.mapping,envMapCubeUVHeight:V,aoMap:R,lightMap:le,bumpMap:Z,normalMap:ne,displacementMap:f&&Q,emissiveMap:O,normalMapObjectSpace:ne&&M.normalMapType===Pp,normalMapTangentSpace:ne&&M.normalMapType===Ic,metalnessMap:B,roughnessMap:w,anisotropy:S,anisotropyMap:fe,clearcoat:D,clearcoatMap:Se,clearcoatNormalMap:Fe,clearcoatRoughnessMap:ce,dispersion:H,iridescence:q,iridescenceMap:Te,iridescenceThicknessMap:Ce,sheen:K,sheenColorMap:_e,sheenRoughnessMap:ye,specularMap:He,specularColorMap:Be,specularIntensityMap:st,transmission:ae,transmissionMap:X,thicknessMap:Me,gradientMap:oe,opaque:M.transparent===!1&&M.blending===yr&&M.alphaToCoverage===!1,alphaMap:he,alphaTest:Ie,alphaHash:Re,combine:M.combine,mapUv:Ne&&x(M.map.channel),aoMapUv:R&&x(M.aoMap.channel),lightMapUv:le&&x(M.lightMap.channel),bumpMapUv:Z&&x(M.bumpMap.channel),normalMapUv:ne&&x(M.normalMap.channel),displacementMapUv:Q&&x(M.displacementMap.channel),emissiveMapUv:O&&x(M.emissiveMap.channel),metalnessMapUv:B&&x(M.metalnessMap.channel),roughnessMapUv:w&&x(M.roughnessMap.channel),anisotropyMapUv:fe&&x(M.anisotropyMap.channel),clearcoatMapUv:Se&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(M.sheenRoughnessMap.channel),specularMapUv:He&&x(M.specularMap.channel),specularColorMapUv:Be&&x(M.specularColorMap.channel),specularIntensityMapUv:st&&x(M.specularIntensityMap.channel),transmissionMapUv:X&&x(M.transmissionMap.channel),thicknessMapUv:Me&&x(M.thicknessMap.channel),alphaMapUv:he&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ne||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Ne||he),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Ne&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:O&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bt,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],E;if(b){let N=ai[b];E=Wp.clone(N.uniforms)}else E=M.uniforms;return E}function A(M,b){let E;for(let N=0,I=h.length;N<I;N++){let F=h[N];if(F.cacheKey===b){E=F,++E.usedTimes;break}}return E===void 0&&(E=new H_(i,b,M,s),h.push(E)),E}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:L}}function X_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ym(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||q_),n.length>1&&n.sort(f||vm),r.length>1&&r.sort(f||vm)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Y_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new ym,i.set(n,[o])):r>=s.length?(o=new ym,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ue};break;case"SpotLight":t={position:new k,direction:new k,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K_=0;function j_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J_(i){let e=new $_,t=Z_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new qe,o=new qe;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,y=0,_=0,A=0,T=0,P=0;c.sort(j_);for(let M=0,b=c.length;M<b;M++){let E=c[M],N=E.color,I=E.intensity,F=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*I,u+=N.g*I,f+=N.b*I;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],I);P++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,V=t.get(E);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=E.shadow.matrix,v++}n.directional[p]=z,p++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(N).multiplyScalar(I),z.distance=F,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[x]=z;let W=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,W.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=W.matrix,E.castShadow){let V=t.get(E);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=G,_++}x++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(N).multiplyScalar(I),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=z,m++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let W=E.shadow,V=t.get(E);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=z,g++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(I),z.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==A||L.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=A,L.numLightProbes=P,n.version=K_++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function _m(i){let e=new J_(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Q_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new _m(i),e.set(r,[a])):s>=o.length?(a=new _m(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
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
}`;function nb(i,e,t){let n=new Rs,r=new pe,s=new pe,o=new at,a=new Ll({depthPacking:Ip}),l=new Dl,c={},h=t.maxTextureSize,u={[Hn]:Bt,[Bt]:Hn,[bt]:bt},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:eb,fragmentShader:tb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let d=this.type;this.render=function(T,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Pi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=d!==si&&this.type===si,F=d===si&&this.type!==si;for(let G=0,z=T.length;G<z;G++){let W=T[G],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let j=V.getFrameExtents();if(r.multiply(j),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,V.mapSize.y=s.y)),V.map===null||I===!0||F===!0){let te=this.type!==si?{minFilter:Ht,magFilter:Ht}:{};V.map!==null&&V.map.dispose(),V.map=new ln(r.x,r.y,te),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ee=V.getViewportCount();for(let te=0;te<ee;te++){let me=V.getViewport(te);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),N.viewport(o),V.updateMatrices(W,te),n=V.getFrustum(),_(P,L,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===si&&v(V,L),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,E)};function v(T,P){let L=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,L,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,L,p,x,null)}function y(T,P,L,M){let b=null,E=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)b=E;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let N=b.uuid,I=P.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let G=F[I];G===void 0&&(G=b.clone(),F[I]=G,P.addEventListener("dispose",A)),b=G}if(b.visible=P.visible,b.wireframe=P.wireframe,M===si?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=i.properties.get(b);N.light=L}return b}function _(T,P,L,M,b){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let I=e.update(T),F=T.material;if(Array.isArray(F)){let G=I.groups;for(let z=0,W=G.length;z<W;z++){let V=G[z],j=F[V.materialIndex];if(j&&j.visible){let ee=y(T,j,M,b);T.onBeforeShadow(i,T,P,L,I,ee,V),i.renderBufferDirect(L,null,I,ee,T,V),T.onAfterShadow(i,T,P,L,I,ee,V)}}}else if(F.visible){let G=y(T,F,M,b);T.onBeforeShadow(i,T,P,L,I,G,null),i.renderBufferDirect(L,null,I,G,T,null),T.onAfterShadow(i,T,P,L,I,G,null)}}let N=T.children;for(let I=0,F=N.length;I<F;I++)_(N[I],P,L,M,b)}function A(T){T.target.removeEventListener("dispose",A);for(let L in c){let M=c[L],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var ib={[Vl]:Hl,[Gl]:ql,[Wl]:Yl,[_r]:Xl,[Hl]:Vl,[ql]:Gl,[Yl]:Wl,[Xl]:_r};function rb(i,e){function t(){let X=!1,Me=new at,oe=null,he=new at(0,0,0,0);return{setMask:function(Ie){oe!==Ie&&!X&&(i.colorMask(Ie,Ie,Ie,Ie),oe=Ie)},setLocked:function(Ie){X=Ie},setClear:function(Ie,Re,Ze,Mt,Yt){Yt===!0&&(Ie*=Mt,Re*=Mt,Ze*=Mt),Me.set(Ie,Re,Ze,Mt),he.equals(Me)===!1&&(i.clearColor(Ie,Re,Ze,Mt),he.copy(Me))},reset:function(){X=!1,oe=null,he.set(-1,0,0,0)}}}function n(){let X=!1,Me=!1,oe=null,he=null,Ie=null;return{setReversed:function(Re){if(Me!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Me=Re;let Mt=Ie;Ie=null,this.setClear(Mt)}},getReversed:function(){return Me},setTest:function(Re){Re?de(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Re){oe!==Re&&!X&&(i.depthMask(Re),oe=Re)},setFunc:function(Re){if(Me&&(Re=ib[Re]),he!==Re){switch(Re){case Vl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case Gl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Wl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Re}},setLocked:function(Re){X=Re},setClear:function(Re){Ie!==Re&&(Me&&(Re=1-Re),i.clearDepth(Re),Ie=Re)},reset:function(){X=!1,oe=null,he=null,Ie=null,Me=!1}}}function r(){let X=!1,Me=null,oe=null,he=null,Ie=null,Re=null,Ze=null,Mt=null,Yt=null;return{setTest:function(dt){X||(dt?de(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(dt){Me!==dt&&!X&&(i.stencilMask(dt),Me=dt)},setFunc:function(dt,kn,pi){(oe!==dt||he!==kn||Ie!==pi)&&(i.stencilFunc(dt,kn,pi),oe=dt,he=kn,Ie=pi)},setOp:function(dt,kn,pi){(Re!==dt||Ze!==kn||Mt!==pi)&&(i.stencilOp(dt,kn,pi),Re=dt,Ze=kn,Mt=pi)},setLocked:function(dt){X=dt},setClear:function(dt){Yt!==dt&&(i.clearStencil(dt),Yt=dt)},reset:function(){X=!1,Me=null,oe=null,he=null,Ie=null,Re=null,Ze=null,Mt=null,Yt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,A=null,T=null,P=new Ue(0,0,0),L=0,M=!1,b=null,E=null,N=null,I=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=W>=2);let j=null,ee={},te=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),ge=new at().fromArray(te),J=new at().fromArray(me);function re(X,Me,oe,he){let Ie=new Uint8Array(4),Re=i.createTexture();i.bindTexture(X,Re),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<oe;Ze++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(Me+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Re}let xe={};xe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(_r),Z(!1),ne(ru),de(i.CULL_FACE),R(Pi);function de(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function be(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Pe(X,Me){return u[X]!==Me?(i.bindFramebuffer(X,Me),u[X]=Me,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function we(X,Me){let oe=p,he=!1;if(X){oe=f.get(Me),oe===void 0&&(oe=[],f.set(Me,oe));let Ie=X.textures;if(oe.length!==Ie.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ze=Ie.length;Re<Ze;Re++)oe[Re]=i.COLOR_ATTACHMENT0+Re;oe.length=Ie.length,he=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,he=!0);he&&i.drawBuffers(oe)}function Ne(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let ue={[Zi]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};ue[ip]=i.MIN,ue[rp]=i.MAX;let U={[sp]:i.ZERO,[op]:i.ONE,[ap]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function R(X,Me,oe,he,Ie,Re,Ze,Mt,Yt,dt){if(X===Pi){x===!0&&(be(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),X!==ep){if(X!==m||dt!==M){if((d!==Zi||_!==Zi)&&(i.blendEquation(i.FUNC_ADD),d=Zi,_=Zi),dt)switch(X){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,y=null,A=null,T=null,P.set(0,0,0),L=0,m=X,M=dt}return}Ie=Ie||Me,Re=Re||oe,Ze=Ze||he,(Me!==d||Ie!==_)&&(i.blendEquationSeparate(ue[Me],ue[Ie]),d=Me,_=Ie),(oe!==v||he!==y||Re!==A||Ze!==T)&&(i.blendFuncSeparate(U[oe],U[he],U[Re],U[Ze]),v=oe,y=he,A=Re,T=Ze),(Mt.equals(P)===!1||Yt!==L)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Yt),P.copy(Mt),L=Yt),m=X,M=!1}function le(X,Me){X.side===bt?be(i.CULL_FACE):de(i.CULL_FACE);let oe=X.side===Bt;Me&&(oe=!oe),Z(oe),X.blending===yr&&X.transparent===!1?R(Pi):R(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let he=X.stencilWrite;a.setTest(he),he&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),O(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(X){b!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),b=X)}function ne(X){X!==jf?(de(i.CULL_FACE),X!==E&&(X===ru?i.cullFace(i.BACK):X===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),E=X}function Q(X){X!==N&&(z&&i.lineWidth(X),N=X)}function O(X,Me,oe){X?(de(i.POLYGON_OFFSET_FILL),(I!==Me||F!==oe)&&(i.polygonOffset(Me,oe),I=Me,F=oe)):be(i.POLYGON_OFFSET_FILL)}function B(X){X?de(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function w(X){X===void 0&&(X=i.TEXTURE0+G-1),j!==X&&(i.activeTexture(X),j=X)}function S(X,Me,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+G-1:oe=j);let he=ee[oe];he===void 0&&(he={type:void 0,texture:void 0},ee[oe]=he),(he.type!==X||he.texture!==Me)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(X,Me||xe[X]),he.type=X,he.texture=Me)}function D(){let X=ee[j];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function H(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(X){ge.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),ge.copy(X))}function ye(X){J.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function He(X,Me){let oe=c.get(Me);oe===void 0&&(oe=new WeakMap,c.set(Me,oe));let he=oe.get(X);he===void 0&&(he=i.getUniformBlockIndex(Me,X.name),oe.set(X,he))}function Be(X,Me){let he=c.get(Me).get(X);l.get(Me)!==he&&(i.uniformBlockBinding(Me,he,X.__bindingPointIndex),l.set(Me,he))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ee={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,A=null,T=null,P=new Ue(0,0,0),L=0,M=!1,b=null,E=null,N=null,I=null,F=null,ge.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:de,disable:be,bindFramebuffer:Pe,drawBuffers:we,useProgram:Ne,setBlending:R,setMaterial:le,setFlipSided:Z,setCullFace:ne,setLineWidth:Q,setPolygonOffset:O,setScissorTest:B,activeTexture:w,bindTexture:S,unbindTexture:D,compressedTexImage2D:H,compressedTexImage3D:q,texImage2D:Te,texImage3D:Ce,updateUBOMapping:He,uniformBlockBinding:Be,texStorage2D:Fe,texStorage3D:ce,texSubImage2D:K,texSubImage3D:ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:Se,scissor:_e,viewport:ye,reset:st}}function sb(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return p?new OffscreenCanvas(w,S):ws("canvas")}function x(w,S,D){let H=1,q=B(w);if((q.width>D||q.height>D)&&(H=D/Math.max(q.width,q.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let K=Math.floor(H*q.width),ae=Math.floor(H*q.height);u===void 0&&(u=g(K,ae));let fe=S?g(K,ae):u;return fe.width=K,fe.height=ae,fe.getContext("2d").drawImage(w,0,0,K,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+K+"x"+ae+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,S,D,H,q=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K=S;if(S===i.RED&&(D===i.FLOAT&&(K=i.R32F),D===i.HALF_FLOAT&&(K=i.R16F),D===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.R8UI),D===i.UNSIGNED_SHORT&&(K=i.R16UI),D===i.UNSIGNED_INT&&(K=i.R32UI),D===i.BYTE&&(K=i.R8I),D===i.SHORT&&(K=i.R16I),D===i.INT&&(K=i.R32I)),S===i.RG&&(D===i.FLOAT&&(K=i.RG32F),D===i.HALF_FLOAT&&(K=i.RG16F),D===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.RG8UI),D===i.UNSIGNED_SHORT&&(K=i.RG16UI),D===i.UNSIGNED_INT&&(K=i.RG32UI),D===i.BYTE&&(K=i.RG8I),D===i.SHORT&&(K=i.RG16I),D===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.RGB8UI),D===i.UNSIGNED_SHORT&&(K=i.RGB16UI),D===i.UNSIGNED_INT&&(K=i.RGB32UI),D===i.BYTE&&(K=i.RGB8I),D===i.SHORT&&(K=i.RGB16I),D===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),D===i.UNSIGNED_INT&&(K=i.RGBA32UI),D===i.BYTE&&(K=i.RGBA8I),D===i.SHORT&&(K=i.RGBA16I),D===i.INT&&(K=i.RGBA32I)),S===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){let ae=q?Eo:nt.getTransfer(H);D===i.FLOAT&&(K=i.RGBA32F),D===i.HALF_FLOAT&&(K=i.RGBA16F),D===i.UNSIGNED_BYTE&&(K=ae===pt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(w,S){let D;return w?S===null||S===nr||S===ks?D=i.DEPTH24_STENCIL8:S===An?D=i.DEPTH32F_STENCIL8:S===Us&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===nr||S===ks?D=i.DEPTH_COMPONENT24:S===An?D=i.DEPTH_COMPONENT32F:S===Us&&(D=i.DEPTH_COMPONENT16),D}function A(w,S){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ht&&w.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),L(S),S.isVideoTexture&&h.delete(S)}function P(w){let S=w.target;S.removeEventListener("dispose",P),b(S)}function L(w){let S=n.get(w);if(S.__webglInit===void 0)return;let D=w.source,H=f.get(D);if(H){let q=H[S.__cacheKey];q.usedTimes--,q.usedTimes===0&&M(w),Object.keys(H).length===0&&f.delete(D)}n.remove(w)}function M(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let D=w.source,H=f.get(D);delete H[S.__cacheKey],o.memory.textures--}function b(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(S.__webglFramebuffer[H]))for(let q=0;q<S.__webglFramebuffer[H].length;q++)i.deleteFramebuffer(S.__webglFramebuffer[H][q]);else i.deleteFramebuffer(S.__webglFramebuffer[H]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[H])}else{if(Array.isArray(S.__webglFramebuffer))for(let H=0;H<S.__webglFramebuffer.length;H++)i.deleteFramebuffer(S.__webglFramebuffer[H]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let H=0;H<S.__webglColorRenderbuffer.length;H++)S.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[H]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let D=w.textures;for(let H=0,q=D.length;H<q;H++){let K=n.get(D[H]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(D[H])}n.remove(w)}let E=0;function N(){E=0}function I(){let w=E;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),E+=1,w}function F(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function G(w,S){let D=n.get(w);if(w.isVideoTexture&&Q(w),w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){let H=w.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(D,w,S);return}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+S)}function z(w,S){let D=n.get(w);if(w.version>0&&D.__version!==w.version){J(D,w,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+S)}function W(w,S){let D=n.get(w);if(w.version>0&&D.__version!==w.version){J(D,w,S);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+S)}function V(w,S){let D=n.get(w);if(w.version>0&&D.__version!==w.version){re(D,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+S)}let j={[Pt]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Ki]:i.MIRRORED_REPEAT},ee={[Ht]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ns]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},te={[Lp]:i.NEVER,[Op]:i.ALWAYS,[Dp]:i.LESS,[yu]:i.LEQUAL,[Np]:i.EQUAL,[Fp]:i.GEQUAL,[Up]:i.GREATER,[kp]:i.NOTEQUAL};function me(w,S){if(S.type===An&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===nn||S.magFilter===Ns||S.magFilter===Or||S.magFilter===Xn||S.minFilter===nn||S.minFilter===Ns||S.minFilter===Or||S.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,j[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ee[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ee[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ht||S.minFilter!==Or&&S.minFilter!==Xn||S.type===An&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ge(w,S){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let H=S.source,q=f.get(H);q===void 0&&(q={},f.set(H,q));let K=F(S);if(K!==w.__cacheKey){q[K]===void 0&&(q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),q[K].usedTimes++;let ae=q[w.__cacheKey];ae!==void 0&&(q[w.__cacheKey].usedTimes--,ae.usedTimes===0&&M(S)),w.__cacheKey=K,w.__webglTexture=q[K].texture}return D}function J(w,S,D){let H=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(H=i.TEXTURE_3D);let q=ge(w,S),K=S.source;t.bindTexture(H,w.__webglTexture,i.TEXTURE0+D);let ae=n.get(K);if(K.version!==ae.__version||q===!0){t.activeTexture(i.TEXTURE0+D);let fe=nt.getPrimaries(nt.workingColorSpace),Se=S.colorSpace===Ui?null:nt.getPrimaries(S.colorSpace),Fe=S.colorSpace===Ui||fe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ce=x(S.image,!1,r.maxTextureSize);ce=O(S,ce);let Te=s.convert(S.format,S.colorSpace),Ce=s.convert(S.type),_e=y(S.internalFormat,Te,Ce,S.colorSpace,S.isVideoTexture);me(H,S);let ye,He=S.mipmaps,Be=S.isVideoTexture!==!0,st=ae.__version===void 0||q===!0,X=K.dataReady,Me=A(S,ce);if(S.isDepthTexture)_e=_(S.format===Fs,S.type),st&&(Be?t.texStorage2D(i.TEXTURE_2D,1,_e,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,_e,ce.width,ce.height,0,Te,Ce,null));else if(S.isDataTexture)if(He.length>0){Be&&st&&t.texStorage2D(i.TEXTURE_2D,Me,_e,He[0].width,He[0].height);for(let oe=0,he=He.length;oe<he;oe++)ye=He[oe],Be?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye.width,ye.height,Te,Ce,ye.data):t.texImage2D(i.TEXTURE_2D,oe,_e,ye.width,ye.height,0,Te,Ce,ye.data);S.generateMipmaps=!1}else Be?(st&&t.texStorage2D(i.TEXTURE_2D,Me,_e,ce.width,ce.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Te,Ce,ce.data)):t.texImage2D(i.TEXTURE_2D,0,_e,ce.width,ce.height,0,Te,Ce,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Be&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,_e,He[0].width,He[0].height,ce.depth);for(let oe=0,he=He.length;oe<he;oe++)if(ye=He[oe],S.format!==sn)if(Te!==null)if(Be){if(X)if(S.layerUpdates.size>0){let Ie=Eu(ye.width,ye.height,S.format,S.type);for(let Re of S.layerUpdates){let Ze=ye.data.subarray(Re*Ie/ye.data.BYTES_PER_ELEMENT,(Re+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Re,ye.width,ye.height,1,Te,Ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,ce.depth,Te,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,_e,ye.width,ye.height,ce.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,ce.depth,Te,Ce,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,_e,ye.width,ye.height,ce.depth,0,Te,Ce,ye.data)}else{Be&&st&&t.texStorage2D(i.TEXTURE_2D,Me,_e,He[0].width,He[0].height);for(let oe=0,he=He.length;oe<he;oe++)ye=He[oe],S.format!==sn?Te!==null?Be?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,ye.width,ye.height,Te,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,_e,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye.width,ye.height,Te,Ce,ye.data):t.texImage2D(i.TEXTURE_2D,oe,_e,ye.width,ye.height,0,Te,Ce,ye.data)}else if(S.isDataArrayTexture)if(Be){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,_e,ce.width,ce.height,ce.depth),X)if(S.layerUpdates.size>0){let oe=Eu(ce.width,ce.height,S.format,S.type);for(let he of S.layerUpdates){let Ie=ce.data.subarray(he*oe/ce.data.BYTES_PER_ELEMENT,(he+1)*oe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ce.width,ce.height,1,Te,Ce,Ie)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Te,Ce,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,ce.width,ce.height,ce.depth,0,Te,Ce,ce.data);else if(S.isData3DTexture)Be?(st&&t.texStorage3D(i.TEXTURE_3D,Me,_e,ce.width,ce.height,ce.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Te,Ce,ce.data)):t.texImage3D(i.TEXTURE_3D,0,_e,ce.width,ce.height,ce.depth,0,Te,Ce,ce.data);else if(S.isFramebufferTexture){if(st)if(Be)t.texStorage2D(i.TEXTURE_2D,Me,_e,ce.width,ce.height);else{let oe=ce.width,he=ce.height;for(let Ie=0;Ie<Me;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,_e,oe,he,0,Te,Ce,null),oe>>=1,he>>=1}}else if(He.length>0){if(Be&&st){let oe=B(He[0]);t.texStorage2D(i.TEXTURE_2D,Me,_e,oe.width,oe.height)}for(let oe=0,he=He.length;oe<he;oe++)ye=He[oe],Be?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Te,Ce,ye):t.texImage2D(i.TEXTURE_2D,oe,_e,Te,Ce,ye);S.generateMipmaps=!1}else if(Be){if(st){let oe=B(ce);t.texStorage2D(i.TEXTURE_2D,Me,_e,oe.width,oe.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ce,ce)}else t.texImage2D(i.TEXTURE_2D,0,_e,Te,Ce,ce);m(S)&&d(H),ae.__version=K.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function re(w,S,D){if(S.image.length!==6)return;let H=ge(w,S),q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+D);let K=n.get(q);if(q.version!==K.__version||H===!0){t.activeTexture(i.TEXTURE0+D);let ae=nt.getPrimaries(nt.workingColorSpace),fe=S.colorSpace===Ui?null:nt.getPrimaries(S.colorSpace),Se=S.colorSpace===Ui||ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Fe=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!Fe&&!ce?Te[he]=x(S.image[he],!0,r.maxCubemapSize):Te[he]=ce?S.image[he].image:S.image[he],Te[he]=O(S,Te[he]);let Ce=Te[0],_e=s.convert(S.format,S.colorSpace),ye=s.convert(S.type),He=y(S.internalFormat,_e,ye,S.colorSpace),Be=S.isVideoTexture!==!0,st=K.__version===void 0||H===!0,X=q.dataReady,Me=A(S,Ce);me(i.TEXTURE_CUBE_MAP,S);let oe;if(Fe){Be&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,Ce.width,Ce.height);for(let he=0;he<6;he++){oe=Te[he].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){let Re=oe[Ie];S.format!==sn?_e!==null?Be?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,0,0,Re.width,Re.height,_e,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,0,0,Re.width,Re.height,_e,ye,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,He,Re.width,Re.height,0,_e,ye,Re.data)}}}else{if(oe=S.mipmaps,Be&&st){oe.length>0&&Me++;let he=B(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,he.width,he.height)}for(let he=0;he<6;he++)if(ce){Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,_e,ye,Te[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,He,Te[he].width,Te[he].height,0,_e,ye,Te[he].data);for(let Ie=0;Ie<oe.length;Ie++){let Ze=oe[Ie].image[he].image;Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,0,0,Ze.width,Ze.height,_e,ye,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,He,Ze.width,Ze.height,0,_e,ye,Ze.data)}}else{Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,_e,ye,Te[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,He,_e,ye,Te[he]);for(let Ie=0;Ie<oe.length;Ie++){let Re=oe[Ie];Be?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,0,0,_e,ye,Re.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,He,_e,ye,Re.image[he])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),K.__version=q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function xe(w,S,D,H,q,K){let ae=s.convert(D.format,D.colorSpace),fe=s.convert(D.type),Se=y(D.internalFormat,ae,fe,D.colorSpace),Fe=n.get(S),ce=n.get(D);if(ce.__renderTarget=S,!Fe.__hasExternalTextures){let Te=Math.max(1,S.width>>K),Ce=Math.max(1,S.height>>K);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,K,Se,Te,Ce,S.depth,0,ae,fe,null):t.texImage2D(q,K,Se,Te,Ce,0,ae,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,q,ce.__webglTexture,0,Z(S)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,q,ce.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(w,S,D){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let H=S.depthTexture,q=H&&H.isDepthTexture?H.type:null,K=_(S.stencilBuffer,q),ae=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=Z(S);ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,S.width,S.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,w)}else{let H=S.textures;for(let q=0;q<H.length;q++){let K=H[q],ae=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),Se=y(K.internalFormat,ae,fe,K.colorSpace),Fe=Z(S);D&&ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Se,S.width,S.height):ne(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(S.depthTexture);H.__renderTarget=S,(!H.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let q=H.__webglTexture,K=Z(S);if(S.depthTexture.format===Ss)ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(S.depthTexture.format===Fs)ne(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Pe(w){let S=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let H=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),H){let q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,H.removeEventListener("dispose",q)};H.addEventListener("dispose",q),S.__depthDisposeCallback=q}S.__boundDepthTexture=H}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");be(S.__webglFramebuffer,w)}else if(D){S.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[H]),S.__webglDepthbuffer[H]===void 0)S.__webglDepthbuffer[H]=i.createRenderbuffer(),de(S.__webglDepthbuffer[H],w,!1);else{let q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),de(S.__webglDepthbuffer,w,!1);else{let H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(w,S,D){let H=n.get(w);S!==void 0&&xe(H.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Pe(w)}function Ne(w){let S=w.texture,D=n.get(w),H=n.get(S);w.addEventListener("dispose",P);let q=w.textures,K=w.isWebGLCubeRenderTarget===!0,ae=q.length>1;if(ae||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=S.version,o.memory.textures++),K){D.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer[fe]=[];for(let Se=0;Se<S.mipmaps.length;Se++)D.__webglFramebuffer[fe][Se]=i.createFramebuffer()}else D.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)D.__webglFramebuffer[fe]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ae)for(let fe=0,Se=q.length;fe<Se;fe++){let Fe=n.get(q[fe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ne(w)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let fe=0;fe<q.length;fe++){let Se=q[fe];D.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[fe]);let Fe=s.convert(Se.format,Se.colorSpace),ce=s.convert(Se.type),Te=y(Se.internalFormat,Fe,ce,Se.colorSpace,w.isXRRenderTarget===!0),Ce=Z(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,D.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),de(D.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),me(i.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)xe(D.__webglFramebuffer[fe][Se],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se);else xe(D.__webglFramebuffer[fe],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let fe=0,Se=q.length;fe<Se;fe++){let Fe=q[fe],ce=n.get(Fe);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),me(i.TEXTURE_2D,Fe),xe(D.__webglFramebuffer,w,Fe,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),m(Fe)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,H.__webglTexture),me(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)xe(D.__webglFramebuffer[Se],w,S,i.COLOR_ATTACHMENT0,fe,Se);else xe(D.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,fe,0);m(S)&&d(fe),t.unbindTexture()}w.depthBuffer&&Pe(w)}function ue(w){let S=w.textures;for(let D=0,H=S.length;D<H;D++){let q=S[D];if(m(q)){let K=v(w),ae=n.get(q).__webglTexture;t.bindTexture(K,ae),d(K),t.unbindTexture()}}}let U=[],R=[];function le(w){if(w.samples>0){if(ne(w)===!1){let S=w.textures,D=w.width,H=w.height,q=i.COLOR_BUFFER_BIT,K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(w),fe=S.length>1;if(fe)for(let Se=0;Se<S.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Se]);let Fe=n.get(S[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,D,H,0,0,D,H,q,i.NEAREST),l===!0&&(U.length=0,R.length=0,U.push(i.COLOR_ATTACHMENT0+Se),w.depthBuffer&&w.resolveDepthBuffer===!1&&(U.push(K),R.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Se=0;Se<S.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Se]);let Fe=n.get(S[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Z(w){return Math.min(r.maxSamples,w.samples)}function ne(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Q(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function O(w,S){let D=w.colorSpace,H=w.format,q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==Gt&&D!==Ui&&(nt.getTransfer(D)===pt?(H!==sn||q!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),S}function B(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=we,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ne}function ob(i,e){function t(n,r=Ui){let s,o=nt.getTransfer(r);if(n===oi)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===nr)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===fu)return i.RGB;if(n===sn)return i.RGBA;if(n===pu)return i.LUMINANCE;if(n===mu)return i.LUMINANCE_ALPHA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===gu)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ca)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ca)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===sc||n===oc||n===ac)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===rc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===hc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===lc||n===cc)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===bc||n===Mc||n===Sc||n===wc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===uc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===Tc||n===Ac)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===fa)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xu||n===Ec||n===Rc||n===Cc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Lt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:ab,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Ti{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new zu,m=t.getContextAttributes(),d=null,v=null,y=[],_=[],A=new pe,T=null,P=new Rt;P.viewport=new at;let L=new Rt;L.viewport=new at;let M=[P,L],b=new zl,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let re=y[J];return re===void 0&&(re=new As,y[J]=re),re.getTargetRaySpace()},this.getControllerGrip=function(J){let re=y[J];return re===void 0&&(re=new As,y[J]=re),re.getGripSpace()},this.getHand=function(J){let re=y[J];return re===void 0&&(re=new As,y[J]=re),re.getHandSpace()};function I(J){let re=_.indexOf(J.inputSource);if(re===-1)return;let xe=y[re];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||o),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",G);for(let J=0;J<y.length;J++){let re=_[J];re!==null&&(_[J]=null,y[J].disconnect(re))}E=null,N=null,x.reset(),e.setRenderTarget(d),p=null,f=null,u=null,r=null,v=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",F),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,de=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?Fs:Ss,de=m.stencil?ks:nr);let Pe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ln(f.textureWidth,f.textureHeight,{format:sn,type:oi,depthTexture:new Pr(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ln(p.framebufferWidth,p.framebufferHeight,{format:sn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(J){for(let re=0;re<J.removed.length;re++){let xe=J.removed[re],de=_.indexOf(xe);de>=0&&(_[de]=null,y[de].disconnect(xe))}for(let re=0;re<J.added.length;re++){let xe=J.added[re],de=_.indexOf(xe);if(de===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=_.length){_.push(xe),de=Pe;break}else if(_[Pe]===null){_[Pe]=xe,de=Pe;break}if(de===-1)break}let be=y[de];be&&be.connect(xe)}}let z=new k,W=new k;function V(J,re,xe){z.setFromMatrixPosition(re.matrixWorld),W.setFromMatrixPosition(xe.matrixWorld);let de=z.distanceTo(W),be=re.projectionMatrix.elements,Pe=xe.projectionMatrix.elements,we=be[14]/(be[10]-1),Ne=be[14]/(be[10]+1),ue=(be[9]+1)/be[5],U=(be[9]-1)/be[5],R=(be[8]-1)/be[0],le=(Pe[8]+1)/Pe[0],Z=we*R,ne=we*le,Q=de/(-R+le),O=Q*-R;if(re.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(O),J.translateZ(Q),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),be[10]===-1)J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let B=we+Q,w=Ne+Q,S=Z-O,D=ne+(de-O),H=ue*Ne/w*B,q=U*Ne/w*B;J.projectionMatrix.makePerspective(S,D,H,q,B,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,re){re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let re=J.near,xe=J.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),b.near=L.near=P.near=re,b.far=L.far=P.far=xe,(E!==b.near||N!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,N=b.far),P.layers.mask=J.layers.mask|2,L.layers.mask=J.layers.mask|4,b.layers.mask=P.layers.mask|L.layers.mask;let de=J.parent,be=b.cameras;j(b,de);for(let Pe=0;Pe<be.length;Pe++)j(be[Pe],de);be.length===2?V(b,P,L):b.projectionMatrix.copy(P.projectionMatrix),ee(J,b,de)};function ee(J,re,xe){xe===null?J.matrix.copy(re.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let te=null;function me(J,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let de=!1;xe.length!==b.cameras.length&&(b.cameras.length=0,de=!0);for(let we=0;we<xe.length;we++){let Ne=xe[we],ue=null;if(p!==null)ue=p.getViewport(Ne);else{let R=u.getViewSubImage(f,Ne);ue=R.viewport,we===0&&(e.setRenderTargetTextures(v,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(v))}let U=M[we];U===void 0&&(U=new Rt,U.layers.enable(we),U.viewport=new at,M[we]=U),U.matrix.fromArray(Ne.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Ne.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(ue.x,ue.y,ue.width,ue.height),we===0&&(b.matrix.copy(U.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),de===!0&&b.cameras.push(U)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let we=u.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&x.init(e,we,r.renderState)}}for(let xe=0;xe<y.length;xe++){let de=_[xe],be=y[xe];de!==null&&be!==void 0&&be.update(de,re,c||o)}te&&te(J,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ge=new bm;ge.setAnimationLoop(me),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},Vr=new hn,cb=new qe;function hb(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Su(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Bt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Bt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Vr.copy(_),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(Vr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ub(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=r[v.id];_===void 0&&(g(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(v,A);let T=e.render.frame;s[v.id]!==T&&(f(v),s[v.id]=T)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),A=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=r[v.id],_=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,P=_.length;T<P;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,b=L.length;M<b;M++){let E=L[M];if(p(E,T,M,A)===!0){let N=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],F=0;for(let G=0;G<I.length;G++){let z=I[G],W=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+F,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,_,A){let T=v.value,P=y+"_"+_;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{let L=A[P];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return A[P]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(v){let y=v.uniforms,_=0,A=16;for(let P=0,L=y.length;P<L;P++){let M=Array.isArray(y[P])?y[P]:[y[P]];for(let b=0,E=M.length;b<E;b++){let N=M[b],I=Array.isArray(N.value)?N.value:[N.value];for(let F=0,G=I.length;F<G;F++){let z=I[F],W=x(z),V=_%A,j=V%W.boundary,ee=V+j;_+=j,ee!==0&&A-ee<W.storage&&(_+=A-ee),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=W.storage}}}let T=_%A;return T>0&&(_+=A-T),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Gs=class{constructor(e={}){let{canvas:t=Bp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=et;let T=0,P=0,L=null,M=-1,b=null,E=new at,N=new at,I=null,F=new Ue(0),G=0,z=t.width,W=t.height,V=1,j=null,ee=null,te=new at(0,0,z,W),me=new at(0,0,z,W),ge=!1,J=new Rs,re=!1,xe=!1,de=new qe,be=new qe,Pe=new k,we=new at,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function U(){return L===null?V:1}let R=n;function le(C,Y){return t.getContext(C,Y)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Re,!1),R===null){let Y="webgl2";if(R=le(Y,C),R===null)throw le(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Z,ne,Q,O,B,w,S,D,H,q,K,ae,fe,Se,Fe,ce,Te,Ce,_e,ye,He,Be,st,X;function Me(){Z=new Cy(R),Z.init(),Be=new ob(R,Z),ne=new My(R,Z,e,Be),Q=new rb(R,Z),ne.reverseDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),O=new Ly(R),B=new X_,w=new sb(R,Z,Q,B,ne,Be,O),S=new wy(_),D=new Ry(_),H=new Ox(R),st=new _y(R,H),q=new Iy(R,H,O,st),K=new Ny(R,q,H,O),_e=new Dy(R,ne,w),ce=new Sy(B),ae=new W_(_,S,D,Z,ne,st,ce),fe=new hb(_,B),Se=new Y_,Fe=new Q_(Z),Ce=new yy(_,S,D,Q,K,p,l),Te=new nb(_,K,ne),X=new ub(R,O,ne,Q),ye=new by(R,Z,O),He=new Py(R,Z,O),O.programs=ae.programs,_.capabilities=ne,_.extensions=Z,_.properties=B,_.renderLists=Se,_.shadowMap=Te,_.state=Q,_.info=O}Me();let oe=new Vu(_,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(z,W,!1))},this.getSize=function(C){return C.set(z,W)},this.setSize=function(C,Y,ie=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,W=Y,t.width=Math.floor(C*V),t.height=Math.floor(Y*V),ie===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(z*V,W*V).floor()},this.setDrawingBufferSize=function(C,Y,ie){z=C,W=Y,V=ie,t.width=Math.floor(C*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(te)},this.setViewport=function(C,Y,ie,se){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,Y,ie,se),Q.viewport(E.copy(te).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,Y,ie,se){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,Y,ie,se),Q.scissor(N.copy(me).multiplyScalar(V).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(C){Q.setScissorTest(ge=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){ee=C},this.getClearColor=function(C){return C.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,ie=!0){let se=0;if(C){let $=!1;if(L!==null){let ve=L.texture.format;$=ve===ic||ve===nc||ve===tc}if($){let ve=L.texture.type,Ee=ve===oi||ve===nr||ve===Us||ve===ks||ve===Jl||ve===Ql,Le=Ce.getClearColor(),De=Ce.getClearAlpha(),Xe=Le.r,Ge=Le.g,ze=Le.b;Ee?(g[0]=Xe,g[1]=Ge,g[2]=ze,g[3]=De,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Xe,x[1]=Ge,x[2]=ze,x[3]=De,R.clearBufferiv(R.COLOR,0,x))}else se|=R.COLOR_BUFFER_BIT}Y&&(se|=R.DEPTH_BUFFER_BIT),ie&&(se|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ce.dispose(),Se.dispose(),Fe.dispose(),B.dispose(),S.dispose(),D.dispose(),K.dispose(),st.dispose(),X.dispose(),ae.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",tf),oe.removeEventListener("sessionend",nf),dr.stop()};function he(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=O.autoReset,Y=Te.enabled,ie=Te.autoUpdate,se=Te.needsUpdate,$=Te.type;Me(),O.autoReset=C,Te.enabled=Y,Te.autoUpdate=ie,Te.needsUpdate=se,Te.type=$}function Re(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ze(C){let Y=C.target;Y.removeEventListener("dispose",Ze),Mt(Y)}function Mt(C){Yt(C),B.remove(C)}function Yt(C){let Y=B.get(C).programs;Y!==void 0&&(Y.forEach(function(ie){ae.releaseProgram(ie)}),C.isShaderMaterial&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ie,se,$,ve){Y===null&&(Y=Ne);let Ee=$.isMesh&&$.matrixWorld.determinant()<0,Le=rg(C,Y,ie,se,$);Q.setMaterial(se,Ee);let De=ie.index,Xe=1;if(se.wireframe===!0){if(De=q.getWireframeAttribute(ie),De===void 0)return;Xe=2}let Ge=ie.drawRange,ze=ie.attributes.position,rt=Ge.start*Xe,ht=(Ge.start+Ge.count)*Xe;ve!==null&&(rt=Math.max(rt,ve.start*Xe),ht=Math.min(ht,(ve.start+ve.count)*Xe)),De!==null?(rt=Math.max(rt,0),ht=Math.min(ht,De.count)):ze!=null&&(rt=Math.max(rt,0),ht=Math.min(ht,ze.count));let At=ht-rt;if(At<0||At===1/0)return;st.setup($,se,Le,ie,De);let St,ot=ye;if(De!==null&&(St=H.get(De),ot=He,ot.setIndex(St)),$.isMesh)se.wireframe===!0?(Q.setLineWidth(se.wireframeLinewidth*U()),ot.setMode(R.LINES)):ot.setMode(R.TRIANGLES);else if($.isLine){let Ve=se.linewidth;Ve===void 0&&(Ve=1),Q.setLineWidth(Ve*U()),$.isLineSegments?ot.setMode(R.LINES):$.isLineLoop?ot.setMode(R.LINE_LOOP):ot.setMode(R.LINE_STRIP)}else $.isPoints?ot.setMode(R.POINTS):$.isSprite&&ot.setMode(R.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ma("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))ot.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ve=$._multiDrawStarts,Vt=$._multiDrawCounts,ut=$._multiDrawCount,Fn=De?H.get(De).bytesPerElement:1,is=B.get(se).currentProgram.getUniforms();for(let mn=0;mn<ut;mn++)is.setValue(R,"_gl_DrawID",mn),ot.render(Ve[mn]/Fn,Vt[mn])}else if($.isInstancedMesh)ot.renderInstances(rt,At,$.count);else if(ie.isInstancedBufferGeometry){let Ve=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Vt=Math.min(ie.instanceCount,Ve);ot.renderInstances(rt,At,Vt)}else ot.render(rt,At)};function dt(C,Y,ie){C.transparent===!0&&C.side===bt&&C.forceSinglePass===!1?(C.side=Bt,C.needsUpdate=!0,Ba(C,Y,ie),C.side=Hn,C.needsUpdate=!0,Ba(C,Y,ie),C.side=bt):Ba(C,Y,ie)}this.compile=function(C,Y,ie=null){ie===null&&(ie=C),d=Fe.get(ie),d.init(Y),y.push(d),ie.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),C!==ie&&C.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let se=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ve=$.material;if(ve)if(Array.isArray(ve))for(let Ee=0;Ee<ve.length;Ee++){let Le=ve[Ee];dt(Le,ie,$),se.add(Le)}else dt(ve,ie,$),se.add(ve)}),d=y.pop(),se},this.compileAsync=function(C,Y,ie=null){let se=this.compile(C,Y,ie);return new Promise($=>{function ve(){if(se.forEach(function(Ee){B.get(Ee).currentProgram.isReady()&&se.delete(Ee)}),se.size===0){$(C);return}setTimeout(ve,10)}Z.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let kn=null;function pi(C){kn&&kn(C)}function tf(){dr.stop()}function nf(){dr.start()}let dr=new bm;dr.setAnimationLoop(pi),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(C){kn=C,oe.setAnimationLoop(C),C===null?dr.stop():dr.start()},oe.addEventListener("sessionstart",tf),oe.addEventListener("sessionend",nf),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Y,L),d=Fe.get(C,y.length),d.init(Y),y.push(d),be.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(be),xe=this.localClippingEnabled,re=ce.init(this.clippingPlanes,xe),m=Se.get(C,v.length),m.init(),v.push(m),oe.enabled===!0&&oe.isPresenting===!0){let ve=_.xr.getDepthSensingMesh();ve!==null&&fh(ve,Y,-1/0,_.sortObjects)}fh(C,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,ee),ue=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ue&&Ce.addToRenderList(m,C),this.info.render.frame++,re===!0&&ce.beginShadows();let ie=d.state.shadowsArray;Te.render(ie,C,Y),re===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,$=m.transmissive;if(d.setupLights(),Y.isArrayCamera){let ve=Y.cameras;if($.length>0)for(let Ee=0,Le=ve.length;Ee<Le;Ee++){let De=ve[Ee];sf(se,$,C,De)}ue&&Ce.render(C);for(let Ee=0,Le=ve.length;Ee<Le;Ee++){let De=ve[Ee];rf(m,C,De,De.viewport)}}else $.length>0&&sf(se,$,C,Y),ue&&Ce.render(C),rf(m,C,Y);L!==null&&P===0&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(_,C,Y),st.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],re===!0&&ce.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function fh(C,Y,ie,se){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){se&&we.setFromMatrixPosition(C.matrixWorld).applyMatrix4(be);let Ee=K.update(C),Le=C.material;Le.visible&&m.push(C,Ee,Le,ie,we.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){let Ee=K.update(C),Le=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),we.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),we.copy(Ee.boundingSphere.center)),we.applyMatrix4(C.matrixWorld).applyMatrix4(be)),Array.isArray(Le)){let De=Ee.groups;for(let Xe=0,Ge=De.length;Xe<Ge;Xe++){let ze=De[Xe],rt=Le[ze.materialIndex];rt&&rt.visible&&m.push(C,Ee,rt,ie,we.z,ze)}}else Le.visible&&m.push(C,Ee,Le,ie,we.z,null)}}let ve=C.children;for(let Ee=0,Le=ve.length;Ee<Le;Ee++)fh(ve[Ee],Y,ie,se)}function rf(C,Y,ie,se){let $=C.opaque,ve=C.transmissive,Ee=C.transparent;d.setupLightsView(ie),re===!0&&ce.setGlobalState(_.clippingPlanes,ie),se&&Q.viewport(E.copy(se)),$.length>0&&Oa($,Y,ie),ve.length>0&&Oa(ve,Y,ie),Ee.length>0&&Oa(Ee,Y,ie),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function sf(C,Y,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[se.id]===void 0&&(d.state.transmissionRenderTarget[se.id]=new ln(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Ni:oi,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ve=d.state.transmissionRenderTarget[se.id],Ee=se.viewport||E;ve.setSize(Ee.z*_.transmissionResolutionScale,Ee.w*_.transmissionResolutionScale);let Le=_.getRenderTarget();_.setRenderTarget(ve),_.getClearColor(F),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),ue&&Ce.render(ie);let De=_.toneMapping;_.toneMapping=Di;let Xe=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),d.setupLightsView(se),re===!0&&ce.setGlobalState(_.clippingPlanes,se),Oa(C,ie,se),w.updateMultisampleRenderTarget(ve),w.updateRenderTargetMipmap(ve),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ze=0,rt=Y.length;ze<rt;ze++){let ht=Y[ze],At=ht.object,St=ht.geometry,ot=ht.material,Ve=ht.group;if(ot.side===bt&&At.layers.test(se.layers)){let Vt=ot.side;ot.side=Bt,ot.needsUpdate=!0,of(At,ie,se,St,ot,Ve),ot.side=Vt,ot.needsUpdate=!0,Ge=!0}}Ge===!0&&(w.updateMultisampleRenderTarget(ve),w.updateRenderTargetMipmap(ve))}_.setRenderTarget(Le),_.setClearColor(F,G),Xe!==void 0&&(se.viewport=Xe),_.toneMapping=De}function Oa(C,Y,ie){let se=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,ve=C.length;$<ve;$++){let Ee=C[$],Le=Ee.object,De=Ee.geometry,Xe=Ee.group,Ge=Ee.material;Ge.allowOverride===!0&&se!==null&&(Ge=se),Le.layers.test(ie.layers)&&of(Le,Y,ie,De,Ge,Xe)}}function of(C,Y,ie,se,$,ve){C.onBeforeRender(_,Y,ie,se,$,ve),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(_,Y,ie,se,C,ve),$.transparent===!0&&$.side===bt&&$.forceSinglePass===!1?($.side=Bt,$.needsUpdate=!0,_.renderBufferDirect(ie,Y,se,$,C,ve),$.side=Hn,$.needsUpdate=!0,_.renderBufferDirect(ie,Y,se,$,C,ve),$.side=bt):_.renderBufferDirect(ie,Y,se,$,C,ve),C.onAfterRender(_,Y,ie,se,$,ve)}function Ba(C,Y,ie){Y.isScene!==!0&&(Y=Ne);let se=B.get(C),$=d.state.lights,ve=d.state.shadowsArray,Ee=$.state.version,Le=ae.getParameters(C,$.state,ve,Y,ie),De=ae.getProgramCacheKey(Le),Xe=se.programs;se.environment=C.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(C.isMeshStandardMaterial?D:S).get(C.envMap||se.environment),se.envMapRotation=se.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",Ze),Xe=new Map,se.programs=Xe);let Ge=Xe.get(De);if(Ge!==void 0){if(se.currentProgram===Ge&&se.lightsStateVersion===Ee)return lf(C,Le),Ge}else Le.uniforms=ae.getUniforms(C),C.onBeforeCompile(Le,_),Ge=ae.acquireProgram(Le,De),Xe.set(De,Ge),se.uniforms=Le.uniforms;let ze=se.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=ce.uniform),lf(C,Le),se.needsLights=og(C),se.lightsStateVersion=Ee,se.needsLights&&(ze.ambientLightColor.value=$.state.ambient,ze.lightProbe.value=$.state.probe,ze.directionalLights.value=$.state.directional,ze.directionalLightShadows.value=$.state.directionalShadow,ze.spotLights.value=$.state.spot,ze.spotLightShadows.value=$.state.spotShadow,ze.rectAreaLights.value=$.state.rectArea,ze.ltc_1.value=$.state.rectAreaLTC1,ze.ltc_2.value=$.state.rectAreaLTC2,ze.pointLights.value=$.state.point,ze.pointLightShadows.value=$.state.pointShadow,ze.hemisphereLights.value=$.state.hemi,ze.directionalShadowMap.value=$.state.directionalShadowMap,ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ze.spotShadowMap.value=$.state.spotShadowMap,ze.spotLightMatrix.value=$.state.spotLightMatrix,ze.spotLightMap.value=$.state.spotLightMap,ze.pointShadowMap.value=$.state.pointShadowMap,ze.pointShadowMatrix.value=$.state.pointShadowMatrix),se.currentProgram=Ge,se.uniformsList=null,Ge}function af(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Vs.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function lf(C,Y){let ie=B.get(C);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function rg(C,Y,ie,se,$){Y.isScene!==!0&&(Y=Ne),w.resetTextureUnits();let ve=Y.fog,Ee=se.isMeshStandardMaterial?Y.environment:null,Le=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Gt,De=(se.isMeshStandardMaterial?D:S).get(se.envMap||Ee),Xe=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ge=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ze=!!ie.morphAttributes.position,rt=!!ie.morphAttributes.normal,ht=!!ie.morphAttributes.color,At=Di;se.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(At=_.toneMapping);let St=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ot=St!==void 0?St.length:0,Ve=B.get(se),Vt=d.state.lights;if(re===!0&&(xe===!0||C!==b)){let en=C===b&&se.id===M;ce.setState(se,C,en)}let ut=!1;se.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Vt.state.version||Ve.outputColorSpace!==Le||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==De||se.fog===!0&&Ve.fog!==ve||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ce.numPlanes||Ve.numIntersection!==ce.numIntersection)||Ve.vertexAlphas!==Xe||Ve.vertexTangents!==Ge||Ve.morphTargets!==ze||Ve.morphNormals!==rt||Ve.morphColors!==ht||Ve.toneMapping!==At||Ve.morphTargetsCount!==ot)&&(ut=!0):(ut=!0,Ve.__version=se.version);let Fn=Ve.currentProgram;ut===!0&&(Fn=Ba(se,Y,$));let is=!1,mn=!1,co=!1,vt=Fn.getUniforms(),Mn=Ve.uniforms;if(Q.useProgram(Fn.program)&&(is=!0,mn=!0,co=!0),se.id!==M&&(M=se.id,mn=!0),is||b!==C){Q.buffers.depth.getReversed()?(de.copy(C.projectionMatrix),Vp(de),Hp(de),vt.setValue(R,"projectionMatrix",de)):vt.setValue(R,"projectionMatrix",C.projectionMatrix),vt.setValue(R,"viewMatrix",C.matrixWorldInverse);let an=vt.map.cameraPosition;an!==void 0&&an.setValue(R,Pe.setFromMatrixPosition(C.matrixWorld)),ne.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&vt.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,mn=!0,co=!0)}if($.isSkinnedMesh){vt.setOptional(R,$,"bindMatrix"),vt.setOptional(R,$,"bindMatrixInverse");let en=$.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),vt.setValue(R,"boneTexture",en.boneTexture,w))}$.isBatchedMesh&&(vt.setOptional(R,$,"batchingTexture"),vt.setValue(R,"batchingTexture",$._matricesTexture,w),vt.setOptional(R,$,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",$._indirectTexture,w),vt.setOptional(R,$,"batchingColorTexture"),$._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",$._colorsTexture,w));let Sn=ie.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&_e.update($,ie,Fn),(mn||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,vt.setValue(R,"receiveShadow",$.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Mn.envMap.value=De,Mn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(Mn.envMapIntensity.value=Y.environmentIntensity),mn&&(vt.setValue(R,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&sg(Mn,co),ve&&se.fog===!0&&fe.refreshFogUniforms(Mn,ve),fe.refreshMaterialUniforms(Mn,se,V,W,d.state.transmissionRenderTarget[C.id]),Vs.upload(R,af(Ve),Mn,w)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Vs.upload(R,af(Ve),Mn,w),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&vt.setValue(R,"center",$.center),vt.setValue(R,"modelViewMatrix",$.modelViewMatrix),vt.setValue(R,"normalMatrix",$.normalMatrix),vt.setValue(R,"modelMatrix",$.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let en=se.uniformsGroups;for(let an=0,ph=en.length;an<ph;an++){let fr=en[an];X.update(fr,Fn),X.bind(fr,Fn)}}return Fn}function sg(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function og(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,Y,ie){let se=B.get(C);se.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),B.get(C.texture).__webglTexture=Y,B.get(C.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ie,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let ie=B.get(C);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0};let ag=R.createFramebuffer();this.setRenderTarget=function(C,Y=0,ie=0){L=C,T=Y,P=ie;let se=!0,$=null,ve=!1,Ee=!1;if(C){let De=B.get(C);if(De.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(R.FRAMEBUFFER,null),se=!1;else if(De.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(De.__hasExternalTextures)w.rebindTextures(C,B.get(C.texture).__webglTexture,B.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(De.__boundDepthTexture!==ze){if(ze!==null&&B.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}let Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ee=!0);let Ge=B.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[Y])?$=Ge[Y][ie]:$=Ge[Y],ve=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?$=B.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?$=Ge[ie]:$=Ge,E.copy(C.viewport),N.copy(C.scissor),I=C.scissorTest}else E.copy(te).multiplyScalar(V).floor(),N.copy(me).multiplyScalar(V).floor(),I=ge;if(ie!==0&&($=ag),Q.bindFramebuffer(R.FRAMEBUFFER,$)&&se&&Q.drawBuffers(C,$),Q.viewport(E),Q.scissor(N),Q.setScissorTest(I),ve){let De=B.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,ie)}else if(Ee){let De=B.get(C.texture),Xe=Y;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,De.__webglTexture,ie,Xe)}else if(C!==null&&ie!==0){let De=B.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,De.__webglTexture,ie)}M=-1},this.readRenderTargetPixels=function(C,Y,ie,se,$,ve,Ee){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=B.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){Q.bindFramebuffer(R.FRAMEBUFFER,Le);try{let De=C.texture,Xe=De.format,Ge=De.type;if(!ne.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-se&&ie>=0&&ie<=C.height-$&&R.readPixels(Y,ie,se,$,Be.convert(Xe),Be.convert(Ge),ve)}finally{let De=L!==null?B.get(L).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ie,se,$,ve,Ee){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=B.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le)if(Y>=0&&Y<=C.width-se&&ie>=0&&ie<=C.height-$){Q.bindFramebuffer(R.FRAMEBUFFER,Le);let De=C.texture,Xe=De.format,Ge=De.type;if(!ne.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ze),R.bufferData(R.PIXEL_PACK_BUFFER,ve.byteLength,R.STREAM_READ),R.readPixels(Y,ie,se,$,Be.convert(Xe),Be.convert(Ge),0);let rt=L!==null?B.get(L).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,rt);let ht=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await zp(R,ht,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ze),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ve),R.deleteBuffer(ze),R.deleteSync(ht),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,ie=0){let se=Math.pow(2,-ie),$=Math.floor(C.image.width*se),ve=Math.floor(C.image.height*se),Ee=Y!==null?Y.x:0,Le=Y!==null?Y.y:0;w.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,ie,0,0,Ee,Le,$,ve),Q.unbindTexture()};let lg=R.createFramebuffer(),cg=R.createFramebuffer();this.copyTextureToTexture=function(C,Y,ie=null,se=null,$=0,ve=null){ve===null&&($!==0?(ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=$,$=0):ve=0);let Ee,Le,De,Xe,Ge,ze,rt,ht,At,St=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(ie!==null)Ee=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,Xe=ie.min.x,Ge=ie.min.y,ze=ie.isBox3?ie.min.z:0;else{let Sn=Math.pow(2,-$);Ee=Math.floor(St.width*Sn),Le=Math.floor(St.height*Sn),C.isDataArrayTexture?De=St.depth:C.isData3DTexture?De=Math.floor(St.depth*Sn):De=1,Xe=0,Ge=0,ze=0}se!==null?(rt=se.x,ht=se.y,At=se.z):(rt=0,ht=0,At=0);let ot=Be.convert(Y.format),Ve=Be.convert(Y.type),Vt;Y.isData3DTexture?(w.setTexture3D(Y,0),Vt=R.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(w.setTexture2DArray(Y,0),Vt=R.TEXTURE_2D_ARRAY):(w.setTexture2D(Y,0),Vt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Y.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Y.unpackAlignment);let ut=R.getParameter(R.UNPACK_ROW_LENGTH),Fn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),is=R.getParameter(R.UNPACK_SKIP_PIXELS),mn=R.getParameter(R.UNPACK_SKIP_ROWS),co=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,St.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,St.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xe),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ge),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ze);let vt=C.isDataArrayTexture||C.isData3DTexture,Mn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let Sn=B.get(C),en=B.get(Y),an=B.get(Sn.__renderTarget),ph=B.get(en.__renderTarget);Q.bindFramebuffer(R.READ_FRAMEBUFFER,an.__webglFramebuffer),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,ph.__webglFramebuffer);for(let fr=0;fr<De;fr++)vt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(C).__webglTexture,$,ze+fr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(Y).__webglTexture,ve,At+fr)),R.blitFramebuffer(Xe,Ge,Ee,Le,rt,ht,Ee,Le,R.DEPTH_BUFFER_BIT,R.NEAREST);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||B.has(C)){let Sn=B.get(C),en=B.get(Y);Q.bindFramebuffer(R.READ_FRAMEBUFFER,lg),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,cg);for(let an=0;an<De;an++)vt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Sn.__webglTexture,$,ze+an):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Sn.__webglTexture,$),Mn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,ve,At+an):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,ve),$!==0?R.blitFramebuffer(Xe,Ge,Ee,Le,rt,ht,Ee,Le,R.COLOR_BUFFER_BIT,R.NEAREST):Mn?R.copyTexSubImage3D(Vt,ve,rt,ht,At+an,Xe,Ge,Ee,Le):R.copyTexSubImage2D(Vt,ve,rt,ht,Xe,Ge,Ee,Le);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Mn?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(Vt,ve,rt,ht,At,Ee,Le,De,ot,Ve,St.data):Y.isCompressedArrayTexture?R.compressedTexSubImage3D(Vt,ve,rt,ht,At,Ee,Le,De,ot,St.data):R.texSubImage3D(Vt,ve,rt,ht,At,Ee,Le,De,ot,Ve,St):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ve,rt,ht,Ee,Le,ot,Ve,St.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ve,rt,ht,St.width,St.height,ot,St.data):R.texSubImage2D(R.TEXTURE_2D,ve,rt,ht,Ee,Le,ot,Ve,St);R.pixelStorei(R.UNPACK_ROW_LENGTH,ut),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,is),R.pixelStorei(R.UNPACK_SKIP_ROWS,mn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,co),ve===0&&Y.generateMipmaps&&R.generateMipmap(Vt),Q.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,ie=null,se=null,$=0){return ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,ie,se,$)},this.initRenderTarget=function(C){B.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){T=0,P=0,L=null,Q.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var db=new _n(-1,1,1,-1,0,1),Gu=class extends Je{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}},fb=new Gu,Uc=class{constructor(e){this._mesh=new We(fb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,db)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wu="makers-workshop-graphics";function kc(){try{return localStorage.getItem(Wu)||"auto"}catch{return"auto"}}function Am(i){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,h=l?2.6:c?4.2:.065,u=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),f=a<.42?.22:.095,p=[h*.81+u+f,h+u*.24+f*.59,h*1.22+u*.04+f*.33,1];for(let g=0;g<4;g++)e[4*s+g]=Po.toHalfFloat(p[g])}let t=new Cr(e,256,128,sn,Ni);t.mapping=Ds,t.needsUpdate=!0;let n=new Hs(i),r=n.fromEquirectangular(t);return n.dispose(),t.dispose(),r.texture}function Em(i,e){let t=new ln(1,1,{type:Ni,depthTexture:new Pr(1,1)}),n=new pe,r=new Uc(new Dt({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:n},clip:{value:new pe(e.near,e.far)}},vertexShader:`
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
      }`}));return s=>{let{width:o,height:a}=i.domElement;t.setSize(o,a),n.set(1/o,1/a),i.setRenderTarget(t),i.render(s,e),i.setRenderTarget(null),r.render(i)}}var qs=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],Bc={value:0},Xr=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];qs.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(i=>i.split(" ").map(e=>e.split(",").map(Number))));function pb(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=e.createImageData(1024,1024),n=77;function r(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new vn(i);return s.wrapS=s.wrapT=Pt,s.anisotropy=4,s}var Nm={value:pb()},Um={value:0};function ki(i,e=0){return new Dt({side:bt,uniforms:{age:Um,tint:{value:new Ue(i)},sun:Bc,mode:{value:e},wear:Nm},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var Rn=ki(12237238),Xs=ki(16052713),mb=ki(4407364),zc=ki(2631207,1),Cn=ki(12699598),rr=ki(16119284),gb=ki(5657684),yt=new lt;function sr(i,e,t=0,n=0,r=0){let s=new We(i,e);return s.position.set(t,n,r),yt.add(s),s}function xb(i,e,t){sr(new ea(new er(i.map(n=>new k(...n))),i.length*5,e,7,!1),t)}function km(i,e,t,n,r,s){sr(new qt(n,r,9,52),s,i,e,t)}function vb(i,e,t,n,r,s,o){sr(new un(1,32,16),o,i,e,t).scale.set(n,r,s)}var Xu=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],Rm=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function qu(i){let e=new Je,t=[];for(let n=2;n<i.length;n+=2)t.push(n-2,n,n-1,n-1,n,n+1);return e.setAttribute("position",new Oe(i.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var $u=[];for(let i of[-1,1])for(let e=0;e<7;e++)$u.push(sr(new Je,[rr,Cn,rr,gb,rr,Cn,rr][e]));var Cm=0;function Fm(i,e=!1){let t=e?-i:i;if(t===Cm)return;let n=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][i-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][i-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][i-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[Xu[0],[-2.02,1-.03*.37/.84],...Xu.slice(1)]:Xu;$u.forEach((a,l)=>{let c=l%7,h=l<7?-1:1,u=[],f=[];for(let[p,g]of o){let x=(p+2.39)/7.39,m=r*(i===8?x*x*(4*x-3):x*x),d=g*(n+s*x*x),v=e?En.lerp(Math.min(.48,d),d,En.smoothstep(p,-2.39,-2.02)):d;for(let[y,_]of[Rm[c],Rm[c+1]])u.push([p,m+y*v,_*h*g]),f.push((.32-Math.abs(y))*v,0)}if(a.geometry.dispose(),r)a.geometry=qu(u);else{let p=qu(u);p.setAttribute("uv",new Oe(f,2)),a.geometry=p.toNonIndexed(),a.geometry.computeVertexNormals(),p.dispose()}r&&a.geometry.setAttribute("uv",new Oe(f,2))}),Cm=t}rr.vertexShader=`varying float margin;
`+rr.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");rr.fragmentShader=`varying float margin;
`+rr.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);Fm(1);var Im=yt.children.length;function Zu(i,e,t=0,n=0,r=!1){let s=new Ai(i.map(([a,l])=>new pe(l,a)),80),o=sr(s,e,t,0,n);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}Zu([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],zc);var Om=[];for(let i=0;i<=880;i++){let e=i/880,t=-4.4+e*1.87,n=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(n*3.7);Om.push(t+s*.135,o*Math.cos(n),o*Math.sin(n))}}function Bm(i,e,t){let n=new Je,r=[];for(let s=e;s<i.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);n.setAttribute("position",new Oe(i,3)),n.setIndex(r),n.computeVertexNormals(),sr(n,t)}Bm(Om,11,zc);for(let i of[-4.395,-2.536])Zu([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],Rn,i);var va=yt.children.length,zm=i=>-2.37+.205*i*i,Vm=i=>.096+.134*Math.exp(-i*i*3.1)+.038*Math.pow(i/1.58,12),Hm=[];for(let i=-90;i<=90;i++){let e=i*1.58/90,t=Vm(e),n=Math.min(1,(90-Math.abs(i))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Hm.push(zm(e)+t*o(Math.cos(s))*n,e,(t*.62+.048)*o(Math.sin(s))*n)}}Bm(Hm,49,Rn);for(let i of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let n=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[zm(n+o)+s,n+o,i*(Vm(n+o)*.62+.048)]);xb(r,.005,mb)}var Fc=yt.children.length;Zu([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],Rn,-4.7,0,!0);var Oc=document.createElement("canvas");Oc.width=Oc.height=512;var Ku=new vn(Oc);Ku.colorSpace=et;for(let i of[-1,1]){km(-4.7,0,.22*i,.219,.013,Xs);let e=sr(new Yo(.209,64),new it({map:Ku}),-4.7,0,.232*i);e.rotation.y=i===1?0:Math.PI,e.rotation.z=.53*i}var ir=yt.children.slice(),Wr=ki(14854744),Yu=ki(7480350,1),Pm=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],Lm=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],yb=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],Dm=ir[va].geometry.attributes.position.array.slice();function Ys(i,e,t="",n=0,r=[1,1,1,1],s=0){Um.value=n;let[o,a,l,c=1]=r,h=s===3,u=!s||h;for(;yt.children.length>ir.length;){let x=yt.children.at(-1);yt.remove(x),x.geometry.dispose()}for(let[x,m]of ir.entries())m.visible=u,m.userData.slot=x<Im?0:x<va?2:x<Fc?1:3;if(zc.uniforms.tint.value.set(Pm[(u?l:a)-1]),Rn.uniforms.tint.value.set(Lm[a-1]),Wr.uniforms.tint.value.set(Lm[(u?c:l)-1]),Yu.uniforms.tint.value.set(Pm[l-1]),u){let x=h?-1.36:0;Fm(o,h);for(let b of $u)b.scale.set(h?.81:1,h?1.36:1,1),b.position.x=h?.93:0;let m=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][a-1],d=ir[va],v=d.geometry.attributes.position;for(let b=0;b<v.count;b++){let E=Dm[b*3+1];v.setX(b,Dm[b*3]+.205*E*E*(m-1))}v.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere();for(let b of ir.slice(va,Fc))b.visible=b===d||a===1,b.position.x=-x,b.scale.y=(h?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][a-1];let y=-4.395+(h?1:0),_=-2.665-x,A=(_-y)/(-2.395+4.395),[T,P,L,M]=ir.slice(Im,va);T.scale.y=A,P.scale.x=A,T.position.x=P.position.x=y+4.395*A,L.position.x=y,M.position.x=_;for(let b of ir.slice(Fc))b.position.x=h?-3.7:-4.7,b.scale.y=.94+c*.06,b.material=b===ir[Fc]?Wr:b.material;for(let b=1;b<=l%4;b++){let E=(_+y)/2+(b-(l%4+1)/2)*.28;km(E,0,0,.2,.018,Xs),yt.children.at(-1).rotation.y=1.57,yt.children.at(-1).userData.slot=2}if(a>1)for(let b of[-1,1])vb(-2.37+.51*m-x,b*d.scale.y*1.56,0,.15,.13,.14,Wr),yt.children.at(-1).userData.slot=1}else _b(s,o,a,l);Cn.uniforms.tint.value.set([yb[o-1],6583689,11971220][i]),Cn.uniforms.mode.value=[0,2,3][i];let f=Oc.getContext("2d");f.drawImage(Nm.value.image,0,0,512,512);let p=f.createLinearGradient(0,0,300,510);p.addColorStop(0,"#09090bed"),p.addColorStop(.47,"#413c36e0"),p.addColorStop(1,"#100f0ef2"),f.fillStyle=p,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let x=1;x<r[3];x++)f.beginPath(),f.arc(256,256,235-x*6,0,7),f.stroke();f.translate(256,t?193:256);let g=t?3.24:4.48;f.scale(g,g),f.beginPath(),qs[e].forEach(([x,m])=>f.lineTo(x-50,m-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),Ku.needsUpdate=!0}Xr.push("Delta","Lozenge","Gate");qs.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function _b(i,e,t,n){let r=i===2,s=r?2.24:3.94;function o(p,g,x,m,d,v=0){let y=sr(p,g,x,m,v);return y.userData.slot=d,y}function a(p,g,x,m,d=1){let v=o(new Ft(g,g,x,32),m,p,0,d);return v.rotation.z=1.571,v}function l(p,g,x,m,d=0,v=0){return o(new Dr(x,1),m,p,g,d,v)}function c(p,g,x,m=0){let d=new tr(p.map(([v,y])=>new pe(v,y)));return o(new Qo(d,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,m-.012)}let h=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,h,s+4.82,zc),a(-4.79,h+.055,.27,Rn);for(let p=0;p<t+1;p++)a(-4.38+p*.29,h+.018,.056,Rn);for(let p of[-1.76,s-.18])a(p,h+.065,.21,Rn);function u(p,g,x,m=0){let d=Array.from({length:65},(v,y)=>p(y/64));for(let v of[-1,1])for(let y=0;y<x.length;y++){let _=[];for(let[A,T,P,L,M]of d)for(let[b,E]of[g[y],g[y+1]])_.push([A+(P-A)*b,T+(L-T)*b,v*M*E]);o(qu(_),x[y],0,0,0).rotation.x=m}}function f(p,g,x,m,d){let v=1-d;return p*v**3+3*g*v*v*d+3*x*v*d*d+m*d**3}if(r){let p=.35+e%5*.08;for(let x of[-1,1])u(m=>{let d=2.08+2.81*m,v=Math.sin(Math.PI*m**.72);return[d,0,d,x*p*v,.15*(1-m**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[Rn,Cn,Xs]),e>5&&u(m=>{let d=2.08+.69*m;return[d,0,d-.24*(1-m),x*(.94-.71*m**.55),.084*Math.sin(Math.PI*m)]},[[0,0],[.45,1],[.87,.43],[1,0]],[Cn,Cn,Xs]);a(2.13,h+.086,.19,Rn,0);let g=.86+.13*n;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],Yu,2),l(1.56,-.57,.18,Wr,2,.02)}else{for(let p=0;p<7+n;p++){let g=a(-1.39+p*.165,h+.035,.149,Yu,2);g.rotation.z+=.07}for(let p of[-1.52,-1.39+(7+n)*.165])a(p,h+.07,.1,Wr,2);if(i===1){let p=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])u(x=>{let m=Math.abs(2*x-1),d=x<.5?1.54:1.34,v=x<.5?p-.35:p-.09,y=3.61+Math.sign(x-.5)*f(0,.89,.21,d,m),_=.05+(v-.05)*m*m*(3-2*m),A=f(2.07,2.81,4.24,4.95,x),T=f(p-.35,p+.46,p+.48,p-.09,x);return[y,_*g,A,T*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[Cn,Cn,Rn,Xs]);a(3.61,h+.057,1.12,Rn,0);for(let g of[-1,1])l(3.61,0,.128,Wr,0,g*(h+.037)).scale.z=.53}else{l(3.46,0,.7,Cn).scale.x=1.53;for(let p=0;p<e+4;p++)u(g=>{let x=2.38+2.16*g,m=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*m**.58,.1*m]},[[0,0],[.43,1],[.89,.66],[1,0]],[Cn,p%2?Cn:Rn,Xs],p*Math.PI*2/(e+4));l(4.59,0,.32,Wr)}}}var xa=new Map;function Gm(i,e,t,n=-1){let r=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,n]);if(xa.has(r))return xa.get(r);let s=n===-2;Ys(t.f||0,t.m??16,t.initials,t.wear||0,s?t.parts.map(y=>y||1):t.parts,t.type),yt.position.set(0,0,0),yt.scale.setScalar(1),yt.rotation.set(s?0:.18,0,n<0?-.48:n===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),yt.updateMatrixWorld(!0);let o=new Wt;for(let y of yt.children)n>=0&&y.userData.slot!==n&&(y.visible=!1),y.visible&&o.expandByObject(y),s&&!t.parts[y.userData.slot]&&(y.visible=!1);let a=o.getCenter(new k),l=o.getSize(new k),c=s?1280:224,h=s?720:128,u=Math.max(l.x/c,l.y/h)*.59,f=new _n(-c*u,c*u,h*u,-h*u,.1,120);f.position.set(a.x,a.y,50);let p=new ln(c,h,{samples:2});p.texture.colorSpace=et;let g=new Uint8Array(c*h*4);i.setRenderTarget(p),i.render(e,f),i.readRenderTargetPixels(p,0,0,c,h,g),i.setRenderTarget(null),p.dispose();let x=document.createElement("canvas");x.width=c,x.height=h;let m=x.getContext("2d"),d=m.createImageData(c,h);for(let y=0;y<h;y++)d.data.set(g.subarray(y*c*4,(y+1)*c*4),(h-y-1)*c*4);if(s)for(let y=0;y<d.data.length;y+=4)d.data[y]=228,d.data[y+1]=201,d.data[y+2]=148;m.putImageData(d,0,0);let v=x.toDataURL();return xa.size>260&&xa.clear(),xa.set(r,v),v}var li=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],ju=i=>li.filter(e=>i>=e.skill).length-1,bb=[["Last Crossing","Captain Mara",2,"My brother retires from the river guard at dusk. Give him something to remember the water by.","He turned it over twice to find your mark. I told him whose it was."],["The Watch Bell","Warden Nera",1,"Mara sent me. Our bell keeper has stood the night watch for forty winters. I want a piece as dark as his sky.","He wants your sign sketched into the watch book. A little immortality for you both."],["First Light","Quartermaster Iven",0,"The river guard speaks well of you. Give our standard bearer something as bright as the first frost.","I have written your name in the garrison ledger. The next order is yours."],["Tide Line","Quartermaster Iven",2,"Another favor. The fleet is coming home. Can you capture the color of mist on the estuary?","The admiral asked where she might find you. Expect a letter under blue wax."],["A Quiet Sea","Admiral Sella",1,"I saw your work on the quay. I need a gift for a friend who sailed by starlight.","Your work will cross the sea tonight. I have kept an impression of your seal."],["The Winter Hall","Guildmaster Roan",0,"The admiral has nominated you for our winter exhibition. Send a piece that will catch the light of a hundred candles.","Three patrons asked for your address. One wore the royal livery."],["The Orchard","Lady Enid",2,"I saw your work at the guild. I want the soft gray of the orchard where my sister and I played.","My sister knew the place at once. She will take it to court in spring."],["Vigil","Royal Steward",1,"The king noticed your mark at supper. His household requests a piece in the colors of the midnight vigil.","His Majesty kept the case open long after the household retired."],["The King\u2019s Oath","King Edric",0,"A river captain told me where your story began. Bring me a piece bright enough for the oath hall. Let it bear your sign.","I have seen this sign in the watch book. Now it stands beside my name in the royal register."],["Salt and Silver","Harbormaster Fen",0,"The lighthouse keepers pooled their wages for a retirement gift. Could you give it the shine of their beacon?","The old keeper held it up to the lamp. For a moment there were two lights in the tower."],["The Reed Beds","Captain Mara",2,"My brother sent his thanks. Now my daughter takes the river oath. Can you echo the gray reeds of her childhood?","She asked to see both marks side by side. She wants to learn your trade one day."],["The Long Road","Envoy Merel",1,"I leave by moonrise. A dark blue finish would suit the colors of the northern court.","The border lord knew your shop by reputation. He asked for a letter of introduction."],["The Mirror Hall","Chancellor Orren",0,"We have rebuilt the hall after the floods. Give us something that reflects the silver of the windows.","The townsfolk voted to put your work at the entrance."],["Morning Ferry","Ferryman Asa",2,"They say you take orders from common folk too. My father wants a keepsake the color of the river fog.","He kept making excuses to show the passengers. Nobody minded the delay."],["The Eclipse","Lady Enid",1,"A gift for the astronomer who taught me the names of the stars. Something deep as the night between them.","She sent me a chart of the heavens with a little sketch of your seal in the margin."],["Snowfall","Guildmaster Roan",0,"The apprentices are studying reflections this winter. Show them how bright a piece can be.","One young smith stayed until closing time to sketch it. I remember you doing the same."]],Mb=[0,1,2,3,5,7,10,14,20,2,0,8,12,0,10,7];function Ju(i,e,t=!1,n=0){let r=i<8?i:e>=15&&!t?8:9+(i-8-Number(t))%7,s=Mb[r];if(n<s)return{locked:!0,required:s,title:"Patron introduction",client:"",finish:0,brief:"",reply:"",fee:0};let[o,a,l,c,h]=bb[r];return{locked:!1,required:s,title:o,client:a,finish:l,brief:c,reply:h,fee:15+ju(e)*10}}function Wm(i,e){let t=Ju(i.count,i.skill,i.royal,i.shop?.shift?.rep??0);if(t.locked)throw Error("Insufficient renown");if(!i.signature)throw Error("Choose a signature first");let n=t.fee+(t.finish===i.finish?5:0),r=e?2:1,s={...i.signature,f:i.finish,title:t.title,client:t.client,paid:n,gain:r};return{...i,royal:i.royal||t.client==="King Edric",skill:i.skill+r,silver:i.silver+n,count:i.count+1,finish:0,archive:[s,...i.archive]}}function $s(i){return[1,2,3].includes(i?.trialHits)?i.trialHits:0}function Vc(i){let e=$s(i);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var In=["Rough","Common","Fine","Masterwork"],Hc=[.65,1,1.4,2],Sb=[100,30,70,10,50],Xm=(i,e)=>Sb[i]+(e-1)*15,Qu=(i,e)=>[10,7,9,6,8][i]*(1+(e-1)/4),qr=(i,e,t)=>Math.round([85,31,65,19,47][i]*(1+(e-1)*.65)*Hc[t]),Gc=(i,e)=>i<e?0:Math.min(3,1+Math.floor((i-e)/25));function Fi(i,e,t=Math.random()){let n=Gc(i,e);return{normal:n,q:Math.max(0,Math.min(3,n+(t<.1?-1:t>=.9?1:0))),target:e}}function ci(i){return In.map((e,t)=>i.filter(n=>n===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function qm(i){return'<div class="assay"><b>'+i+'</b><div><i style="height:'+i/1.8+'%"></i><em style="bottom:'+i/1.8+'%"></em></div><small>Skill</small></div>'}function Ym(i){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(i)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function Pn(i){return i.lots??=Array.from({length:11},()=>[]),[...i.stock,...i.shift?.goods||[0,0]].forEach((t,n)=>{let r=i.lots[n];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),i.lots}function or(i,e,t,n){Pn(i)[e].fill(n,-t)}function Wc(i,e,t,n){let r=Pn(i)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+Hc[o]*n,0))}var wb=4400,ya=52,ed=68;function $m(i){let e=Math.min(1,Math.max(0,i/wb));return 100*e*(.3+.7*e)}function Tb(i,e){let t=Math.max(ya-i,i-ed),n=t<=0?0:t<=7?1:t<=15?2:t<=25?3:4;return{label:["Excellent","Good","Fair","Poor","Critical failure"][n],grade:Math.max(0,e-[0,0,1,2,3][n]),factor:[1,.92,.85,.6,0][n],pitch:[784,587,440,262,110][n]}}function Zm(i,e,t,n,r,s){let o=document.createElement("dialog");o.id="heat",o.onkeydown=v=>{v.repeat&&v.key==="Enter"&&v.preventDefault()},o.oncancel=v=>v.preventDefault(),o.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><i></i><strong>\u25B2</strong></div>
    <p role="status">Drag to inspect \xB7 Max ${In[t]}<br>Quench in the gold band. A wide miss loses the batch.</p>
    <button class="primary" autofocus>Heat Treat</button>`;let a=o.querySelector(".metalView"),l=o.querySelector("strong"),c=o.querySelector("button"),h=o.querySelector("p"),u=o.querySelector("h2"),f=i.parentElement;a.append(i),i.style.visibility="visible",o.style.setProperty("--ideal",ya+"%"),o.style.setProperty("--span",ed-ya+"%"),document.body.append(o),o.showModal();let p,g;function x(v){l.style.left=v+"%",a.style.setProperty("--heat",String(v/100))}function m(v){cancelAnimationFrame(g),x(v);let y=Tb(v,t),_=v<ya;u.textContent=y.label+(y.factor?" \xB7 "+In[y.grade]:" \xB7 Batch lost"),h.textContent=(v>=100?"Time ran out":v<ya||v>ed?_?"Too early":"Too late":"Right on target")+" \xB7 "+r(y),a.classList.add("cooled"),n(y.pitch),setTimeout(()=>n(y.pitch*(y.factor?1.5:.75)),130),c.textContent=y.factor?"View Stock":"Return to Design",c.onclick=()=>{f.prepend(i),o.close(),o.remove(),s()}}function d(){let v=$m(performance.now()-p);if(v>=100)return m(100);x(v),g=requestAnimationFrame(d)}c.onclick=()=>{u.textContent=e+" \xB7 Heating",h.innerHTML="The arrow speeds up.<br>Quench inside the gold band.",c.textContent="Quench",n(196),p=performance.now(),c.onclick=()=>m($m(performance.now()-p)),d()}}var Km=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],jm=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],nd=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],Jm=nd,Qm=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],td=Array.from({length:10},(i,e)=>e+2+" bands"),e0=nd,Ab=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],Eb=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],Rb=nd,Cb=Array.from({length:10},(i,e)=>e+5+" flutes"),Ib=[[Km,jm,Jm,Qm],[Ab,td,e0],[Eb,td,Rb],[Km,jm,Jm,Qm],[Cb,td,e0]];function Oi(i,e,t){return Ib[i]?.[e]?.[t-1]||""}var zt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],Jt=["Sword","Axe","Polearm","Dagger","Mace"],hi=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],Pb=[1,2,3,4,5],ar=i=>(i-1)%5+1;function Zs(i){for(;i.parts.length<hi.length;)i.parts.push(hi[i.parts.length].map(()=>[1]));return i}var t0=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function Ks(){return{day:1,stamina:100,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:hi.map(i=>i.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var Xc=i=>25+i.end*25,Qe=i=>Math.min(Xc(i),Math.floor(i.xp/10)),id=i=>2+Math.floor(Qe(i)/15)-i.end,Yr=i=>i.practice>0&&Qe(i)>=5,$r=i=>i.assistant?Math.floor(i.helperXP/10):Qe(i),qc=i=>i.assistant?i.energy:i.stamina,_a=(i,e)=>$r(i)>=125?e/2:e;function ba(i,e,t,n=!1,r=1/0){if(i.assistant&&!n)return i.energy<e?"":(i.energy-=e,i.helperXP+=t,"Mira +"+t+" XP");if(i.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(Xc(i),r)*10-i.xp,Math.round(t*.5*(1+i.end*.1))));return i.stamina-=e,i.xp+=s,s?"+"+s+" Smithing XP":Qe(i)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function rd(i){let e=$r(i);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function n0(i,e){let[[t,n],[r,s],o]=rd(i)[e];if($r(i)<o||i.stock[t]<n||e&&!i.stock[1])return"";let a=ba(i,_a(i,10),10+e*2,!1,30+o);return a?(i.stock[t]-=n,i.stock[r]+=s,e&&i.stock[1]--,e===7&&i.stock[3]++,a+" \xB7 +"+s+" "+zt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function Zr(i,e){let[t]=i.items.splice(e,1);return(t===i.equipped||t.id&&t.id===i.equipped)&&(i.equipped=null),t}function i0(i,e){let t=i.items[e];if(!t||!i.stock[1])return"";let n=ba(i,_a(i,16),14+t.tier*4,!1,20+10*t.tier);if(!n)return"";Zr(i,e),i.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);i.stock[r]+=2,n+=" \xB7 +2 "+zt[r];let s=i.parts[t.type];function o(){let a=s.flatMap((f,p)=>Pb.map((g,x)=>[p,x+1]).filter(([,g])=>!f.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(f=>f[1])),c=a.filter(f=>f[1]<=Math.max(l,t.tier)),[h,u]=c[Math.floor(Math.random()*c.length)];return s[h].push(u),s[h].sort()," \xB7 Learned "+Oi(t.type,h,u)+" "+Jt[t.type]+" "+hi[t.type][h]}return t.tier>1&&(n+=o()),Math.random()<($r(i)>=75?.4:.2)&&(n+=o()),n}function Yc(i,e){let t=Math.max(...e.map(ar)),n=Xm(i,t),[r,s,o,a=1]=e.map(l=>ar(l)+(l>5?.5:0));return{tier:t,d:n,mat:t+3,stats:[12+i*3+r*5,48+s*3+o-r,36+o*4+a,45+i*19+r*4+s,(1+(r+s+i)*.15).toFixed(2),28+a*3+o*2+s]}}var Kr=20;function r0(i,e,t,n,r,s=1){let{tier:o,d:a,mat:l,stats:c}=Yc(e,t),h=Qe(i);if(h<a||!Yr(i)||!i.stock[1]||i.stock[l]<2||t.length!==hi[e].length||!t.every((m,d)=>Oi(e,d,m)&&i.parts[e][d].includes(ar(m)))||!n)return"";let u=ba(i,Kr,28+o*7,!0,a+50);if(!u)return"";if(i.stock[1]--,i.stock[l]-=2,!s)return u;let f=r??Fi(h,a).q,p=In[f],g=Math.min(1,[.88,.43,.14,.03][f]+(1-s)*.25),x=Math.round(qr(e,o,f)*s);return i.items.unshift({id:++i.serial,type:e,tier:o,name:p+" "+Jt[e],quality:p,wear:g,value:x,stats:c,parts:[...t],...n}),u}var s0=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(i,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;var $c=4,o0=15,Yn=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],a0=[35,51,96,210],lr=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function Qt(i){i.assistant=!1,Pn(i);let e=i.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};return!e.visitsStarted&&Qe(i)>=30&&(e.visitsStarted=!0,Bi(i).length||e.orders.push({id:0})),e}var sd=[0,2,5,10];function Ma(i,e){return Qe(i)>=30&&i.shift.rep>=sd[e]&&(e!==3||i.shift.relations[2]>0)}var Bi=i=>i.shift.orders.filter(e=>e.due||Ma(i,e.id));function Sa(i){if(Qe(i)<30)return"First visitors at Smithing 30";let e=sd.findIndex((t,n)=>n>0&&!Ma(i,n));return e<0?"All visitor ranks unlocked":lr[e][1]+" \xB7 "+sd[e]+" renown"+(e===3&&i.shift.relations[2]<=0?" and merchant trust":"")}var od=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function l0(i,e){let t=i.shop,n=Qt(t),r=od[e];if(!r||t.stamina>=100||i.silver<r.price||n.meals?.[e]===t.day)return"";let s=Math.min(r.gain,100-t.stamina);return i.silver-=r.price,t.stamina+=s,(n.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Zc(i){let e=Qe(i),t=[[5,"Choose your mark"],[10,"First dagger"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[75,"More discoveries"],[100,"First sword"],[125,"Lower refining costs"],[160,"Tier V swords"],[210,"Masterwork Tier V swords"]].find(([n])=>e<n);return e>=25+i.end*25?"Raise Endurance in Perks to keep learning":t?t[1]+" at Smithing "+t[0]:"Next goal \xB7 Earn "+(i.shift.rep+1)+" renown"}function js(i){let e=Math.floor(Qt(i).minute),t=Math.floor(e/60);return[t,e%60].map(n=>String(n).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function c0(i){let e=i.shop,t=Qt(e),n=t.minute<420?420-t.minute:1860-t.minute;Kc(i,n/o0),t.minute=420,e.energy=e.stamina=100}function ui(i,e,t=!1){return Math.round(e*10*(i.shift?.tools?.9:1)*(1-Math.min(.2,(t?i.helperXP/10:Qe(i))*.002)))/10}function Kc(i,e){let t=i.shop,n=Qt(t);for(n.minute+=e*o0;n.minute>=1440;){if(n.minute-=1440,t.day++,t.helper){n.debt+=$c;let o=Math.min(n.debt,i.silver);i.silver-=o,n.debt-=o,n.message="Mira received "+o+" silver. Balance due "+n.debt}let r=new Set;n.orders=n.orders.filter(o=>o.due&&o.due<=t.day?(r.add(o.id),n.rep=Math.max(0,n.rep-1),n.relations[o.id]--,n.message=lr[o.id][0]+" left disappointed. \u22121 renown",!1):!0);let s=[3,2,1,0].find(o=>!r.has(o)&&!n.orders.some(a=>a.id===o)&&Ma(t,o));Qe(t)>=30&&s!=null&&Bi(t).length<3&&n.orders.push({id:s})}for(;e>0&&n.queue.length;){let r=n.queue[0],s=Math.min(r.left,e);if(e-=s,r.left-=s,r.left>0)break;let o=Yn[r.id];r.id===3?t.stock[0]+=r.output:r.id===2?t.stock[1]+=r.output:n.goods[r.id]+=r.output;let a=Fi(Math.floor(t.helperXP/10),[0,5,0,0][r.id]).q;or(t,[9,10,1,0][r.id],r.output,a),t.helperXP+=o.xp,n.queue.shift(),n.message="Mira finished "+In[a]+" \xB7 "+r.output+" "+o.name+" \xB7 +"+o.xp+" XP"}}function ad(i,e,t){let n=Qt(i),r=Yn[e],s=e===2?0:2;if(!r||!i.helper||n.debt||!Number.isInteger(t)||t<1||t>10||i.energy<t*r.energy||i.stock[s]<t*r.ore)return!1;i.energy-=t*r.energy,i.stock[s]-=t*r.ore;for(let o=0;o<t;o++)n.queue.push({id:e,left:ui(i,r.seconds,!0),output:e===2&&i.helperXP>=100?4:r.count});return!0}function ld(i,e){return i.items.filter(t=>t.id&&t.quality&&t.quality!=="Rough"&&(e===2?t.type===3:t.type===0&&t.parts?.[1]===2)).sort((t,n)=>t.value-n.value)}function h0(i,e){let t=i.shop,n=Qt(t),r=e.id,[s,,,o,,a]=lr[r];if(!n.orders.includes(e)||!(e.due>t.day))return"";if(r<2){if(n.goods[r]<o)return"";n.goods[r]-=o}else{let l=ld(t,r).slice(0,o);if(l.length<o)return"";t.items=t.items.filter(c=>!l.includes(c)),l.some(c=>c.id===t.equipped)&&(t.equipped=null)}return i.silver+=e.pay,n.rep+=a,n.relations[r]++,n.orders.splice(n.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var qn=null;function wa(i,e,t,n,r,s=!1){if(qn)return;let o=e==="Until morning";qn=i;let a=document.createElement("dialog");a.id="working",a.oncancel=u=>u.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?s0:Ym(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,h=setInterval(()=>{let u=(performance.now()-l)/1e3;if(!o&&Math.floor(u*1.6)!==c&&(c=Math.floor(u*1.6),n(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=u/t,a.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;if(clearInterval(h),a.close(),a.remove(),s){r(()=>{qn=null});return}qn=null;let f=[...i.stock],p=i.xp,g=i.serial;if(r(),o){n(530);return}let x=i.stock.map((d,v)=>d===f[v]?"":(d>f[v]?"+":"")+(d-f[v])+" "+zt[v]).filter(Boolean),m=document.createElement("div");m.className="receipt",m.textContent=[i.serial!==g?i.items[0].name:e,...x,"+"+(i.xp-p)+" XP"].join(" \xB7 "),document.body.append(m),setTimeout(()=>m.remove(),3200),n(730)},80)}var jc=i=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function Ta(i,e,t){let n=Yn[e],r=Qt(i),s=t*n.count,o=t*n.energy,a=t*n.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&i.stamina>=o&&i.stock[2]>=a,c=r.orders.find(h=>h.id===e&&h.due);return{j:n,qty:s,energy:o,ore:a,make:l,seconds:t*ui(i,n.seconds),stock:r.goods[e],sale:r.goods[e]>=s?Wc(i,9+e,s,n.price/n.count):0,order:c?lr[e][0]+" \xB7 "+r.goods[e]+" / "+lr[e][3]+" \xB7 Due day "+(c.due-1):""}}function u0(i,e,t,n=!1){let{make:r,j:s,ore:o,energy:a,qty:l}=Ta(i,e,t);if(!r)return"";let c=Array.from({length:t},()=>n?1:Fi(Qe(i),e*5).q),h=ba(i,a,t*s.xp,!0,s.mastery);if(!h)return"";i.stock[2]-=o;for(let u of c)i.shift.goods[e]+=s.count,or(i,e+9,s.count,u);return e||(i.practice+=t),h+" \xB7 "+ci(c)+" \xB7 Added "+l+" "+s.name}function d0(i,e,t){let n=i.shop,{qty:r,sale:s}=Ta(n,e,t);return!s||!Number.isInteger(t)||t<1?"":(n.shift.goods[e]-=r,Pn(n),i.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function f0(i,e,t,n,r,s){let{j:o,qty:a,energy:l,ore:c,make:h,seconds:u,stock:f,sale:p,order:g}=Ta(i,e,t),x=!r||!e&&t===1&&!f,m=r?f?"Sell the ten nails, then exit to choose your mark.":"Make ten nails, then sell them separately.":n?h?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+jc(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${Yn.slice(0,2).map((d,v)=>`<button data-good="${v}" class="${e===v?"lit":""}" ${r&&v?"disabled":""}>${jc(v)}${d.name} \xB7 ${i.shift.goods[v]}</button>`).join("")}</div>
 <p>${g||m}</p><div class="eyebrow">Batches <span>${o.count} per batch</span></div><div class="toolBatch">${Array.from({length:10},(d,v)=>`<button data-batches="${v+1}" class="${t===v+1?"lit":""}" ${r&&v?"disabled":""}>${v+1}</button>`).join("")}</div>
 <p>${a} ${o.name.toLowerCase()} \xB7 ${c} iron ore \xB7 ${l} stamina<br>Trains to Smithing ${o.mastery} \xB7 Common sale \xB7 ${o.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${f}</div><p>${ci(Pn(i)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${p?"":"disabled"}>Sell ${a}${p?" \xB7 "+p+" silver":""}</button></div>`,purchase:`<div role="status">${s||(r||!n||!h?m:c+" iron ore \xB7 "+l+" stamina \xB7 ~"+o.price*t+" silver")}</div><button id="makeTools" ${n&&h&&x?"":"disabled"}>Make ${a} ${o.name} \xB7 ${u.toFixed(1)}s</button>`,ore:c}}var ct=i=>document.getElementById(i),Jc=["I","II","III","IV","V"],p0="makers-free-forge-1",Aa=i=>hi[i].map(()=>1),Js=(i,e=Aa(i))=>({type:i,parts:e,m:16});function Lb(){let i=Ks();return i.practice=1,i.end=8,i.xp=2200,i.items=[],i.stock.fill(24),i.parts.forEach(e=>e.forEach(t=>t.push(2,3,4,5))),{shop:i,silver:0,signature:{m:3,initials:"RG"}}}function Qs(i){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][i]+'">'+(i===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function m0(i,e,t,n,r,s,o,a,l){let c;try{c=JSON.parse(localStorage.getItem(p0))}catch{}c??=Lb(),c.shop.end=8,c.shop.xp=2200;let h=ct("atelier"),u=document.querySelector("section"),f=document.querySelector("main"),p=!1,g=0,x=1,m=0,d=1,v=!1,y=!1,_=0,A=0,T=0,P=0,L="",M=Jt.map((z,W)=>Aa(W).fill(0)),b=()=>v?c:i;function E(){if(!v)return e();try{localStorage.setItem(p0,JSON.stringify(c))}catch{L="Session only \xB7 storage unavailable"}}function N(){h.hidden||(window.scrollTo(0,0),u.style.visibility="",h.hidden=!0,f.prepend(u),ct("parts").hidden=!1,ct("bench").classList.add("active"),ct("free").classList.remove("active"),document.body.classList.remove("designing"))}let I=(z,W=-1)=>'<img alt="" src="'+n(z,W)+'">';function F(z=!0,W=!1,V=-1){p=V>=0,g=p?V:0,x=1,d=1,M=Jt.map((j,ee)=>Aa(ee).fill(0)),_=A=0,v=z,y=W,T=P=0,L="",Zs(b().shop),document.exitPointerLock?.(),ct("shop").hidden=!0,f.hidden=!0,h.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),ct("bench").classList.remove("active"),ct("free").classList.add("active"),ct("display").prepend(u),ct("parts").hidden=!0,a(),G()}function G(){let z=b(),W=z.shop,V=M[_],j=Yc(_,V.map(ue=>ue||1)),ee=v?p?220:j.d+m:Qe(W),te=W.items[T],me=y?te:{...Js(_,V),...z.signature},ge=V.some((ue,U)=>ue&&!W.parts[_][U].includes(ar(ue))),J=Gc(ee,j.d),re=Qu(_,j.tier)*d,xe=V.includes(0)?"Select "+hi[_].filter((ue,U)=>!V[U]).join(", "):!v&&ct("shop").dataset.station!=="3"?"Visit Forge to craft":Yr(W)?z.signature?ee<j.d?"Requires Smithing "+j.d:ge?"Learn this tier at Smelt":W.stamina<Kr*d?"Rest to recover stamina":W.stock[1]<d?"Need charcoal":W.stock[j.mat]<2*d?"Need "+2*d+" "+zt[j.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(ct("aTop").innerHTML="<div><small>"+(v?"Free Forge \xB7 Separate save":"River Gate \xB7 Career")+'</small><b id="forgeSkill">'+(v?"Smithing "+ee+" \xB7 Practice":"Smithing "+ee)+"</b><strong>"+z.silver+" silver</strong><span>"+W.stamina+' stamina</span></div><div><button id="blueprint" class="'+(y?"":"lit")+'">Design</button><button id="stock" class="'+(y?"lit":"")+'">Stock \xB7 '+W.items.length+'</button><button id="leave">Exit \xD7</button></div>',ct("families").innerHTML=Jt.map((ue,U)=>'<button data-family="'+U+'" class="'+(!p&&!y&&_===U?"lit":"")+'">'+I(Js(U))+"<span>"+ue+"</span></button>").join(""),ct("families").innerHTML+='<button id="toolsFamily" class="'+(p?"lit":"")+'">'+jc(1)+"<span>Tools</span></button>",l.active&&!v){let ue=l.stage===2;h.querySelectorAll("#families button, #blueprint, #stock").forEach(U=>U.disabled=ue||U.id==="toolsFamily"||U.dataset.family>0)}if(p){if(!v&&l.active&&l.stage!==2){ct("catalog").innerHTML="<p>Batch sold. Exit the forge and choose your maker\u2019s mark.</p>",ct("purchase").innerHTML='<div role="status">'+L+'</div><button id="toolsDone">Return to the workshop</button>';return}let ue=f0(W,g,x,v||ct("shop").dataset.station==="3",!v&&l.active,L);u.style.visibility="hidden",ct("drawing")?.remove(),ct("display").insertAdjacentHTML("beforeend",ue.drawing),ct("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(g?"Horseshoes":"Nails")+"</h2>",ct("stores").innerHTML=zt.map((U,R)=>'<div title="'+U+'" class="'+(R!==2?"":W.stock[R]<ue.ore?"short":"used")+'">'+Qs(R)+"<b>"+W.stock[R]+(R===2?" <em>\u2212"+ue.ore+"</em>":"")+"</b><span>"+U+"</span></div>").join(""),ct("catalog").innerHTML=ue.list,ct("purchase").innerHTML=ue.purchase+(v?'<button id="refill">Replenish practice supplies & stamina</button>':"");return}ct("captionA").innerHTML="<small>"+(y?te?"In stock \xB7 Tier "+Jc[te.tier-1]:"Stockroom":"Design \xB7 "+V.filter(Boolean).length+" / "+V.length+" parts")+"</small><h2>"+(y?te?.name||"Empty rack":Jt[_]+(V[0]?" \xB7 "+Oi(_,0,V[0]):""))+"</h2>",ct("stores").innerHTML=zt.map((ue,U)=>{let R=y?0:U===1?d:U===j.mat?2*d:0;return'<div title="'+ue+'" class="'+(R?W.stock[U]<R?"short":"used":"")+'">'+Qs(U)+"<b>"+W.stock[U]+(R?" <em>\u2212"+R+"</em>":"")+"</b><span>"+ue+"</span></div>"}).join("");let de=me?.parts||Aa(me?.type||0),be=y?te?.stats:j.stats,Pe=ct("catalog"),we=Pe.scrollTop,Ne=hi[_];Pe.innerHTML=y?'<div class="eyebrow">Workshop inventory <span>'+W.items.length+" pieces</span></div>"+(W.items.map((ue,U)=>'<button class="stockRow '+(U===T?"lit":"")+'" data-stock="'+U+'">'+I(ue)+"<div>"+ue.name+"<span>Tier "+Jc[ue.tier-1]+(ue.id?" \xB7 \u2116 "+ue.id+(!v&&ue.parts?" \xB7 "+Vc(ue):""):" \xB7 Salvage")+"</span></div><b>"+(ue.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):'<div class="eyebrow">Choose a part <span>'+Ne.length+' parts</span></div><div class="slotbar">'+Ne.map((ue,U)=>'<button data-slot="'+U+'" class="'+(A===U?"lit":"")+'">'+ue+"<span>"+(Oi(_,U,V[U])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Jc].map((ue,U)=>'<button data-tier="'+U+'" class="'+(P===U?"lit":"")+'">'+ue+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(ue=>!P||ar(ue)===P).map(ue=>{let U=Aa(_);U[A]=ue;let R=W.parts[_][A].includes(ar(ue));return'<button class="'+(V[A]===ue?"lit":"")+'" data-pattern="'+ue+'" aria-label="'+Oi(_,A,ue)+" "+Ne[A]+(R?"":" locked")+'"><i>'+Jc[ar(ue)-1]+"</i>"+I(Js(_,U),A)+"<span>"+Oi(_,A,ue)+(R?"":" \xB7 Locked")+"</span></button>"}).join("")+"</div>",Pe.innerHTML+=(y&&te?.parts?"<p>"+de.map((ue,U)=>hi[te.type][U]+" \u2014 "+Oi(te.type,U,ue)).join(" \xB7 ")+"</p>":"")+(be?'<div class="eyebrow">'+(y?"Appraisal":"Smithing "+ee+" / Difficulty "+j.d)+"<span>"+(y?te.quality:ee<j.d?"Locked":"Max \xB7 "+In[J]+" \xB7 "+qr(_,j.tier,J)+" silver")+'</span></div><div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((ue,U)=>"<div>"+ue+" <b>"+Number((+be[U]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*be[U]/[65,75,70,150,4,70][U])+'%"></div></div></div>').join("")+"</div>":""),v&&!y&&Pe.insertAdjacentHTML("beforeend",'<div class="eyebrow">Practice skill \xB7 '+ee+'</div><div class="tierbar">'+[0,25,50].map(ue=>'<button data-bonus="'+ue+'" class="'+(ue===m?"lit":"")+'">'+(ue?"+"+ue:"Required")+"</button>").join("")+"</div>"),Pe.scrollTop=we,ct("purchase").innerHTML='<div role="status">'+(L||(y?te?"After sale \xB7 "+(z.silver+(te.value||5))+" silver":"Choose Design to begin":xe||2*d+" "+zt[j.mat]+" \xB7 "+d+" charcoal \xB7 "+Kr*d+" stamina \xB7 ~"+d*qr(_,j.tier,J)+" silver"))+"</div>"+(y?te?'<div class="sale">'+(te.id&&te.type===0&&!v?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(te.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<div class="quantity">'+[1,2,3,4,5].map(ue=>'<button data-count="'+ue+'" class="'+(ue===d?"lit":"")+'">\xD7'+ue+"</button>").join("")+'<button id="makeA" '+(xe?"disabled":"")+">Forge "+Jt[_]+" \xB7 "+re+"s</button></div>")+(v?'<button id="refill">Replenish practice supplies & stamina</button>':""),u.style.visibility=y&&me?"visible":"hidden",ct("drawing")?.remove(),y?t(me||Js(_)):ct("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+qm(V.some(Boolean)?j.d:0)+(V.some(Boolean)?I(Js(_,V),-2):"")+"</div>")}return h.addEventListener("click",z=>{let W=z.target.closest("button");if(!W||W.disabled||qn||W.closest("section"))return;let V=W.dataset,j=b().shop;if(L="",W.id==="leave"||W.id==="toolsDone"){r();return}if(W.id==="commission"){let ee=j.items[T];N(),s(ee);return}if(W.id==="toolsFamily"&&(p=!0,y=!1,x=1),V.good!=null&&(g=+V.good,x=1),V.batches&&(x=+V.batches),W.id==="makeTools"&&!qn&&!W.disabled){let ee=Ta(j,g,x);if(!ee.make||!v&&ct("shop").dataset.station!=="3")return;wa(j,ee.qty+" "+ee.j.name,ee.seconds,o,()=>{L=u0(j,g,x,!v&&l.active),E(),G()});return}if(W.id==="sellTools"&&(L=d0(b(),g,x),E(),o(740)),(W.id==="blueprint"||W.id==="newA")&&(y=!1),(["blueprint","newA","stock"].includes(W.id)||V.family!=null)&&(p=!1),W.id==="stock"&&(T=0,y=!0),V.family!=null&&(_=+V.family,P=A=0,y=!1),V.slot!=null&&(A=+V.slot,P=0),V.count&&(d=+V.count),V.bonus!=null&&(m=+V.bonus),V.pattern!=null){M[_][A]=+V.pattern;let ee=M[_].indexOf(0);ee>=0&&(A=ee,P=0)}if(V.tier!=null&&(P=+V.tier),V.stock!=null&&(T=+V.stock),W.id==="makeA"){if(W.disabled)return;let ee=Yc(_,M[_]),te=Qu(_,ee.tier),me=Gc(v?ee.d+m:Qe(j),ee.d);wa(j,Jt[_],te*d,o,ge=>{a(),Zm(u,d+" \xD7 "+Jt[_],me,o,J=>{let re=j.xp;for(let xe=0;xe<d;xe++)r0(j,_,M[_],b().signature,J.grade,J.factor);return y=!!J.factor,T=0,L=(y?d+" \xD7 "+j.items[0].name+" \xB7 "+d*j.items[0].value+" silver":"Materials spent")+" \xB7 +"+(j.xp-re)+" XP",E(),L},()=>{ge(),y&&(M.forEach(J=>J.fill(0)),A=P=0,d=1),a(),G(),window.scrollTo(0,0)}),t({...Js(_,M[_]),...b().signature,wear:.65})},!0);return}if(W.id==="sellA"&&j.items[T]){let ee=Zr(j,T);b().silver+=ee.value||5,L="Sold "+ee.name+" \xB7 +"+(ee.value||5)+" silver",T=Math.max(0,Math.min(T,j.items.length-1)),o(800),E()}W.id==="refill"&&v&&(j.stock.fill(24),j.stamina=100,L="Practice supplies restored",E()),V.pattern==null&&V.tier==null&&(ct("catalog").scrollTop=0),y&&["makeA","stock"].includes(W.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(V.family!=null||V.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(W.id))&&a(),G()}),document.addEventListener("keydown",z=>{!qn&&!h.hidden&&z.key==="Escape"&&!document.querySelector("dialog").open&&r()}),{open:F,close:N,image:I,refresh(){!h.hidden&&!v&&!ct("heat")&&G()}}}var Db=[...Yn.slice(0,2).map(i=>[i.count+" "+i.name,...Hc.map(e=>Math.round(e*i.price))]),...[3,1,4,2,0].map(i=>[Jt[i],...In.map((e,t)=>qr(i,1,t))])],cd="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...Db].map((i,e)=>i.map((t,n)=>`<text x="${[54,320,440,551,642][n]}" text-anchor="${n?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function g0(i){let e=new Ot().load(cd);e.colorSpace=et;let t=new We(new Ct(1.23,1.53),new it({map:e,color:15258288}));t.rotation.y=Math.PI/2,t.position.set(-5.02,1.95,-1.98),i.add(t);let n=(l,c,h,u,f)=>{let p=new We(l,new Nr({color:c}));return p.position.set(h,u,f),i.add(p),p},r=new Wn(16764551,1.9,2.25);r.position.set(-3.83,1.81,.34),i.add(r);let s=11700549;for(let l=0;l<5;l++){let c=.49+l*.57;for(let h of[1.52,2.12])n(new Ft(.024,.024,.21,10),s,4.88,h,c).rotation.z=Math.PI/2}let o=(l,c,h,u,f)=>n(new Ft(l,c,h,24),u,-4.55,f,.23);o(.104,.075,.155,10703920,1.01),o(.093,.093,.01,2691081,1.088),n(new qt(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,n(new Ft(.227,.18,.048,32),12884321,-4.55,.96,.78),n(new un(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),n(new Ft(.106,.106,.07,3),16766081,-4.435,1.02,.83);let a=Array.from({length:3},(l,c)=>{let h=n(new un(.026,8,6),16772559,-4.55,1.13,.23);return h.material.transparent=!0,h.material.depthWrite=!1,h});return l=>a.forEach((c,h)=>{let u=(l*.57+h/3)%1;c.position.y=1.13+u*.28,c.position.z=.23+.04*Math.sin(7*u+h),c.scale.set(.6,1+u,.7),c.material.opacity=.21*(1-u)})}function Qc(i,e){return i.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,n)=>n.value-t.value||n.id-t.id).slice(0,5)}function x0(i,e,t){let n="",r=new lt;return i.add(r),s=>{let o=Qc(s,!1),a=Qc(s,!0),l=JSON.stringify([o,a]);if(n===l)return;n=l,r.traverse(h=>{h.isMesh&&(h.geometry.dispose(),h.material.map&&h.material.map.dispose(),h.material.dispose())}),r.clear();function c(h,u,f){let{frame:p,size:g}=hd(h,e,t);p.scale.setScalar(Math.min((f?.65:1.48)/g.x,(f?.36:.49)/g.y)),f?(p.rotation.set(-Math.PI/2,0,Math.PI/2),p.position.set(2.95+u*.39,.96+g.z*p.scale.x/2,2.9)):(p.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),p.position.set(4.78,1.84,.49+u*.57)),r.add(p)}o.forEach((h,u)=>c(h,u,!1)),a.forEach((h,u)=>c(h,u,!0))}}function hd(i,e,t){t(i.f||0,i.m??16,i.initials||"",i.wear||0,i.parts,i.type);let n=new lt,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let h=l.material.map.image,u=document.createElement("canvas");u.width=h.width,u.height=h.height,u.getContext("2d").drawImage(h,0,0),c.material.map=new vn(u),c.material.map.colorSpace=et}r.set(l.material,c.material)}n.add(c)}let s=new Wt().setFromObject(n),o=s.getSize(new k);n.position.copy(s.getCenter(new k)).negate();let a=new lt;return a.add(n),{frame:a,size:o}}var Nb=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 100 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each batch taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],Ub='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+Nb.map(([i,e,t,n],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+Qs(i).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(n||"")+"</text></g>").join("")+"</g></svg>",ud="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Ub);function v0(i){let e=new Ot().load(ud);e.colorSpace=et;let t=new We(new Ct(1.12,1.63),new it({map:e,color:14272421}));t.rotation.y=Math.PI/2,t.position.set(-5.03,1.77,1.85),i.add(t)}var kb=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;"),y0=i=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i===1?"#aaa092":"#56321f"}" d="${i<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][i]}" d="M12 28L16 ${12+i*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function _0(i,e,t,n,r,s){let o=i.shop,a=1,l="";function c(){let p=Qt(o);return'<hr><small>BATCH SIZE</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,n(7)},!0,"qty"+g,"link")).join("")+"</div>"+Yn.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+(ui(o,g.seconds,!0)*a).toFixed(1)+"s \xB7 wage included",()=>{ad(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!p.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,d=a*g.ore,v=a*g.energy,y=a*(x===2&&Qe(o)>=10?4:g.count),_=a*ui(o,g.seconds),A=x<2?Wc(o,x+9,y,g.price/g.count):0,T=o.stock[m]>=d;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:p.goods[x])+' in stock</b><div class="by">'+ci(Pn(o)[x===2?1:x+9])+"</div><p>"+d+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+v+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+(ui(o,g.seconds,!0)*a).toFixed(1)+"s + queue \xB7 wage included",()=>{ad(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},T&&o.energy>=v&&!p.debt,"assign"+x):"")+(x<2?e("Sell "+y+" \xB7 "+A+" silver",()=>{p.goods[x]-=y,i.silver+=A,t("Stock sold")},p.goods[x]>=y,"goods"+x):"")}).join("")}function h(){let p=Qt(o);return y0(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+$c+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(o.helper?(p.debt?e("Pay arrears \xB7 "+p.debt,()=>{i.silver-=p.debt,p.debt=0,t("Wages settled")},i.silver>=p.debt):"")+'<p id="queue">'+dd(o)+"</p>":"<p>Hire at Trade for 30 silver.</p>")+'<div class="by">'+p.message+"</div>"+c()}function u(p=null,g=e){let x=Qt(o);return!p&&!Bi(o).length?"<p>"+(Qe(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Sa(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>n(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(p?"":Sa(o)+"<br>")+x.message+"</p>"+(p?[p]:Bi(o)).map(m=>{let d=m.id,[v,y,_,A,T,P]=lr[d],L=ld(o,d),M=d<2?x.goods[d]:L.length,b=m.pay??a0[d]+Math.max(0,x.relations[d])*2;return"<hr>"+y0(d)+"<b>"+v+"</b><p>"+y+" \xB7 Trust "+x.relations[d]+'</p><p style="clear:both"><i>\u201C'+_+"\u201D</i></p><b>"+Math.min(A,M)+" / "+A+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][d]+"</b><p>"+b+" silver \xB7 +"+P+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):T+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(d<2?'<p class="by">Forge \u2192 Tools \u2192 '+Yn[d].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(d>=2?" \xB7 "+L.slice(0,A).map(E=>"#"+E.id).join(", "):""),()=>t(h0(i,m)),M>=A,"deliver"+d):g("Accept order",()=>{!Ma(o,d)||!x.orders.includes(m)||m.due||(m.due=o.day+T,m.pay=b,t(v+" expects delivery"))},!0,"accept"+d)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[d]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+d,"link"))}).join("")+(p?"":e("Walk to Forge \u2192 Tools",s)+e("Production & staff \u2192",()=>n(7)))}function f(){let p=Qt(o),g="makers-slots-09",x=[];try{x=JSON.parse(localStorage.getItem(g)||"[]")}catch{return"<p>Save library unavailable</p>"}function m(v){try{localStorage.setItem(g,JSON.stringify(x)),t(v)}catch{t("Storage full \xB7 save failed")}}function d(v){return{name:v,date:Date.now(),data:{...structuredClone(i),version:12}}}return"<p>Morning at 07:00 \xB7 Stamina restored. Mira works during the hours you skip."+(o.helper?" Wages "+$c+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{c0(i),t("Day "+o.day+" \xB7 "+p.message)}),!0,"sleep","primary")+e("Save game",()=>{l="save",n(4)},!0,"saveGame")+e("Load game",()=>{l="load",n(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>{let v=prompt("Save name")?.trim().slice(0,48);if(!v)return;let y=x.findIndex(_=>_.name===v);y>=0&&!confirm("Overwrite "+v+"?")||(x[y<0?x.length:y]=d(v),m("Game saved"))},!0,"newSave"):"")+(l?x.map((v,y)=>{let _=v.data.shop;return"<hr><b>"+kb(v.name)+"</b><p>"+new Date(v.date).toLocaleString()+"<br>Day "+_.day+" \xB7 "+js(_)+"<br>Smithing "+Qe(_)+" \xB7 "+v.data.silver+" silver \xB7 Renown "+_.shift.rep+"<br>"+(_.shift.tools?"Improved":"Rented")+" bench \xB7 "+(_.helper?"Mira employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>{if(confirm((l==="save"?"Overwrite ":"Restore and replace current progress with ")+v.name+"?"))if(l==="save")x[y]=d(v.name),m("Overwritten");else try{localStorage.setItem("makers-career-v2",JSON.stringify(v.data)),i.loading=!0,location.reload()}catch{t("Load failed")}},!0,"slot"+y)+e("Delete",()=>{confirm("Delete "+v.name+"?")&&(x.splice(y,1),m("Deleted"))},!0,"delete"+y,"link")}).join("")||"<p>No named saves yet.</p>":"")}return{staff:h,orders:u,bed:f}}var dd=i=>i.shift.queue.length?"Finish in "+Math.ceil(i.shift.queue.reduce((e,t)=>e+t.left,0))+"s \xB7 "+i.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+Yn[e.id].name+" "+Math.ceil(e.left)+"s").join(" / "):"Available for work";function eh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Je,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=b0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let g=b0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function b0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function fd(i,e){if(e===vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Os||e===pa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Os)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function $n(i,e,t,n=0,r=0,s=0){let o=new We(e,t);return o.position.set(n,r,s),i.add(o),o}var jr=i=>new wt({color:i,roughness:.85}),Fb=new un(1,16,12);function Jr(i,e,t,n,r,s,o,a){let l=$n(i,Fb,e,t,n,r);return l.scale.set(s,o,a),l}function Ea(i,e,t,n,r,s=n){return $n(i,new Ft(n,s,r,32),e,0,t)}function md(i){let e=new Map;for(let t of i.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let n=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(n.index?n.toNonIndexed():n)}i.clear();for(let[t,n]of e)$n(i,eh(n),t)}function M0(i){let e=new lt;i.add(e);let t=jr(11832161),n=jr(5647131),r=jr(16307343),s=jr(3152917);t.map=new Ot().load("textures/oak.png"),t.map.colorSpace=et;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new vn(o);l.wrapS=l.wrapT=Pt,l.repeat.set(4,2);let c=x=>new wt({color:x,map:l,bumpMap:l,bumpScale:.002}),h=c(15185525),u=c(11615017),f=jr(13535546);for(let x of[-1,1])$n(i,new Xt(1,.12,.14),t,0,.06).rotation.y=x*.8;$n(e,new Xt(.15,1.68,.16),t,0,.84),$n(e,new Xt(1.55,.12,.12),t,0,1.36);function p(x,m,d,v){let y=new Ai(m.map(([A,T])=>new pe(A,T)),64),_=y.attributes.position;for(let A=0;A<_.count;A++){let T=Math.atan2(_.getX(A),_.getZ(A)),P=_.getY(A),L=1+.019*Math.sin(T*15+P*6)+.012*Math.cos(T*23-P*11);_.setXYZ(A,_.getX(A)*L,P+.006*Math.sin(T*7),_.getZ(A)*L*v)}y.computeVertexNormals(),$n(e,y,x,0,d)}p(h,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),p(u,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),p(h,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])Ea(e,u,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])Ea(e,n,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[m,d,v,y]of[[.485,.132,.34,h],[.37,.159,.15,u],[.44,.162,.025,f],[.604,.14,.059,n],[.645,.143,.014,r]]){let _=Ea(e,y,1.36,d,v);_.position.x=x*m,_.rotation.z=Math.PI/2}for(let m of[-1,1]){Jr(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=m*.76;for(let d=0;d<8;d++)Jr(e,r,x*(.182+d*.01),1.13+d*.038,.208+d*.0018,.004,.018,.006).rotation.z=m*.9}}for(let x=-4;x<=4;x++)Jr(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,m,d]of[[.219,.274,n],[.184,.287,h],[.082,.3,u]])$n(e,new Xt(x,x,.022),d,0,1.278,m).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let m=-4;m<=4;m++){let d=(x+.5)*Math.PI/2;Jr(e,r,.099*Math.cos(d)-m*.021*Math.sin(d),1.278+.099*Math.sin(d)+m*.021*Math.cos(d),.288,.003,.007,.003).rotation.z=d}let g=[f,r,jr(9984032)];for(let x=0;x<360;x++){let m=x*2.4,d=x%2?1:-1,v=.065+Math.random()*.13,y=new Ft(.001,.004,v,4);x<180?$n(e,y,g[x%3],.21*Math.sin(m),.79-v*.34,.15*Math.cos(m)).rotation.z=.4*Math.sin(m):$n(e,y,g[x%3],d*(.64+v*.36),1.36+.109*Math.sin(m),.102*Math.cos(m)).rotation.z=-d*(1.64+.32*Math.sin(m))}return md(e),e}var S0=24;function pd(i,e,t,n=[]){let r=new er(t.map(([m,d,v])=>new k(m,d,v)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=S0,h=(t.length-1)*6,u=new k(1,0,0),f=new k,p=new k,g=m=>Math.sign(m)*Math.abs(m)**.76;for(let m=0;m<=h;m++){let d=m/h,v=r.getPoint(d),y=r.getTangent(Math.min(d,1-12/h));p.crossVectors(y,u).normalize(),f.crossVectors(p,y).normalize();let _=Math.min(Math.floor(m/6),t.length-2),A=P=>En.lerp(t[_][P],t[_+1][P],m/6-_),T=0;for(let P of n)T+=Math.exp(-(((d-P)*h/1.15)**2));for(let P=0;P<c;P++){let L=P*2*Math.PI/c,M=g(Math.cos(L)),b=g(Math.sin(L)),E=v.clone().addScaledVector(f,M*A(3)*(1-.06*T)).addScaledVector(p,b*A(4)*(1-.11*T));s.push(E.x/1e3,E.y/1e3,E.z/1e3);let N=(1-.49*Math.abs(M)**6)*(1-.42*T)*(.65+.35*Math.min(1,d*5));if(l.push(N,N,N),a.push(P/c,d*1.8),m<h){let I=m*c+P,F=m*c+(P+1)%c;o.push(I,F,I+c,F,F+c,I+c)}}}let x=new Je;return x.setAttribute("position",new Oe(s,3)),x.setAttribute("uv",new Oe(a,2)),x.setAttribute("color",new Oe(l,3)),x.setIndex(o),x.computeVertexNormals(),$n(i,x,e)}function Ob(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=913;for(let s=0;s<t.data.length;s+=4){n=Math.imul(n,1664525)+1013904223>>>0;let o=135+(n>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new vn(i);return r.wrapS=r.wrapT=Pt,r.anisotropy=4,r}function w0(i){let e=Ob(),t=(m,d=!1)=>new wt({color:m,vertexColors:d,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),n=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new wt({color:13014866,metalness:.6,roughness:.42}),c=jr(13738858);pd(i,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let h=[];for(let m=0;m<4;m++){let d=new lt;i.add(d),h.push(d),d.position.set([.043,.013,-.016,-.043][m],-.029,.026);let v=[15.2,15.6,14.6,12.8][m],y=[1,1.04,.985,.9][m];d.scale.set(1,y,y);let _=pd(d,n,[[0,-22,-9,1,1],[0,-12,2,v,19],[0,4,10,v,18],[0,22,12,v,16],[0,42,10,v,16],[0,56,3,v,15],[0,63,-12,v*.97,14],[0,65,-29,v*.94,14],[0,59,-47,v*.93,13],[0,45,-58,v*.89,13],[0,32,-61,v*.78,11],[0,25,-61,v*.52,7],[0,22,-61,v*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),A=new lt;d.add(A);let T=_.geometry.attributes.position,P=L=>new k().fromBufferAttribute(T,L*S0+20);for(let L=12;L<47;L+=3){let M=P(L),b=P(L+1).sub(P(L-1));Jr(A,c,M.x,M.y,M.z,75e-5,b.length()*.44,75e-5).quaternion.setFromUnitVectors(new k(0,1,0),b.normalize())}md(A)}let u=new lt;i.add(u),u.position.set(.025,-.04,-.016),pd(u,n,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let f=new lt;i.parent.add(f),Ea(f,a,-.67,.045,1.32,.113);for(let[m,d,v,y]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])Ea(f,y,m,d,v);for(let m=0;m<48;m++){let d=m*Math.PI/24;for(let v of[-.041,-.125])Jr(f,c,.063*Math.sin(d),v,.063*Math.cos(d),.0027,85e-5,.0011).rotation.y=d;if(m%6===0)for(let[v,y,_]of[[.066,.0075,o],[.067,.0056,l]])Jr(f,_,v*Math.sin(d),-.082,v*Math.cos(d),y,y,.0026).rotation.y=d}md(f);let p=new k(0,-1,0),g=new k,x=new k(-.022,-.053,.031);return m=>{f.position.copy(x).applyQuaternion(i.quaternion).add(i.position),g.set(.47,-.52,-.17).sub(f.position),f.quaternion.setFromUnitVectors(p,g.normalize()),h.forEach((d,v)=>d.rotation.x=(1-m)*(.055+v*.025)),u.rotation.x=.09*(1-m)}}var pn=[-3.7,1.45,6.5,-3.7,8.12],gd=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function T0(i,e,t,n,r,s,o,a){let l=new lt,c=new lt,h=new lt,u=new lt;l.position.set(pn[0],0,pn[2]),i.add(l,e),e.add(c),c.add(h),h.add(u);let f=new Wn(16770508,2.3,2.7);f.position.set(-.4,1.87,1.34),l.add(f);let p=M0(l),g=w0(h);c.visible=!1;let x=new lt;l.add(x);let m=new Xt(.005,.047,.006),d=new un(.007,5,4),v=new it({color:16768928}),y=new it({color:13273149});for(let U=0;U<42;U++)x.add(new We(U%3?m:d,U%2?v:y));x.visible=!1;let _=document.createElement("div");_.id="trial",_.hidden=!0,_.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep \xB7 Space</button><button id="rise">Rise \xB7 R</button><button id="drop">Drop \xB7 F</button><button id="leaveTrial">Leave</button></footer>`,t.append(_);let A=U=>_.querySelector("#"+U),T=_.querySelector("output"),P=_.querySelector("progress"),L=_.querySelector(".range"),M=()=>"Assessment complete \xB7 "+I[F].quality+" \xB7 Practice freely",b=!1,E=null,N=["swing","rise","drop"].map(A),I=[],F=0,G=0,z=0,W=null,V=!1,j=gd[0],ee=0;function te(){u.traverse(U=>{U.isMesh&&(U.geometry.dispose(),U.material.map?.image instanceof HTMLCanvasElement&&U.material.map.dispose(),U.material.dispose())}),u.clear(),E=null,b=!1,p.position.y=0,p.scale.y=1,p.rotation.set(0,0,0),x.visible=c.visible=!1,W=null,N.forEach(U=>U.classList.remove("acting")),_.ariaBusy="false",V=!1}function me(){P.value=G,_.querySelector(".assessment").classList.toggle("complete",G===3),_.querySelector("label").textContent=G===3?"\u2713 Tested":"Testing progress",_.querySelector("b").textContent=Math.round(G/3*100)+"%"}function ge(){te();let U=I[F];if(G=$s(U),L.textContent="",me(),A("cycle").hidden=I.length<2,N.forEach(ne=>ne.hidden=!U),_.querySelector(".assessment").hidden=!U,_.querySelector("strong").textContent=U?U.name+" \xB7 Tier "+U.tier+" \xB7 #"+U.id:"The straw knight",T.textContent=U?G===3?M():G?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!U)return;let{frame:R,size:le}=hd(U,n,r),Z=[.83,.71,1,.53,.72][U.type]??.78;R.scale.setScalar(Z/le.x),R.position.x=Z*[.35,.29,.19,.27,.29][U.type],z=R.position.x+Z*.47,u.add(R),ee=performance.now(),c.visible=!0}function J(){te(),_.hidden=!0,t.classList.remove("testing"),I=[]}function re(U=0){if(I.length){if(W!==null){b&&(E=U);return}E=null,j=gd[U],W=performance.now(),N.forEach((R,le)=>R.classList.toggle("acting",le===U)),_.ariaBusy="true",V=!1,G<3&&(T.textContent=j.name+"\u2026"),o(!1,U)}}A("leaveTrial").onclick=J,N.forEach((U,R)=>U.onclick=()=>re(R)),A("cycle").onclick=()=>{I.length&&(F=(F+1)%I.length,ge())};let xe=U=>En.smoothstep(U,0,1),de=new k,be=new k,Pe=new k,we=new rn,Ne=new rn,ue=new hn;return{get active(){return!_.hidden},leave:J,swing:re,enter(U){let R=s();R&&(I=R.items.filter(le=>le.id&&le.parts),F=Math.max(0,I.findIndex(le=>le.id===(U??R.equipped))),_.hidden=!1,t.classList.add("testing"),ge())},update(U){if(_.hidden||!I.length)return;let{duration:R,side:le,lift:Z,name:ne,impact:Q,ready:O,touch:B,finish:w}=j,S=Math.hypot(e.position.x-pn[0],e.position.z-pn[2]),D=S<=1.74+z*.32,H=(D?"In range":"Move closer")+" \xB7 "+S.toFixed(1)+" m \xB7 "+(matchMedia("(pointer:coarse)").matches?"Drag stick":"WASD")+" to move";L.textContent!==H&&(L.textContent=H),L.classList.toggle("far",!D);let q=W===null?0:Math.min(1,Math.max(0,(U-W)/R));if(!b&&q>=Q)if(b=!0,W=U-Q*R,q=Q,V=D,V){let _e=G===2;G<3&&(I[F].trialHits=++G,a(),me()),T.textContent=G===3?M():ne+" strike \xB7 Assessment in progress\u2026",o(!0,gd.indexOf(j),_e)}else T.textContent=G===3?M():"Out of range \xB7 Move closer";let K=U*.0023,ae=xe((U-ee)/360),fe=Math.min(.31,.31*e.aspect);h.position.set(fe+.006*Math.sin(K),-.162+.009*Math.cos(K),-.72),h.rotation.set(.04,.32+.02*Math.cos(K),1.54+.025*Math.sin(K),"YXZ");let Se=xe(q/(Q-.18)),Fe=xe((q-Q+.18)/.18),ce=xe((q-Q-.045)/.205),Te=xe((q-Q-.25)/(.75-Q)),Ce=Se*(1-Te);if(Ce>0){let _e=Math.min(1,e.aspect+.18);de.set(O[0]*_e,O[1],O[2]),Ne.setFromEuler(ue.set(O[3],O[4],O[5],"YXZ")),we.setFromEuler(ue.set(B[0],B[1],B[2],"YXZ")),Pe.set(pn[0],1.28,pn[2]+.31),e.worldToLocal(Pe),Pe.z=Math.max(Pe.z,-(1.43+z*.32)),be.set(-z,0,0).applyQuaternion(we),de.lerp(Pe.add(be),Fe),Ne.slerp(we,Fe),Pe.set(w[0]*_e,w[1],w[2]),de.lerp(Pe,ce),Ne.slerp(we.setFromEuler(ue.set(w[3],w[4],w[5],"YXZ")),ce),h.position.lerp(de,Ce),h.quaternion.slerp(Ne,Ce)}if(h.position.y-=.32*(1-ae)*(1-Ce),g(.3+.65*Ce+.05*Math.sin(K)),V){let _e=Math.min(1,(q-Q)/(1-Q)),ye=Math.sin(_e*10)*(1-_e)**2;p.rotation.set(-(.1+.06*Z)*ye,-le*.26*ye,le*.085*ye),p.position.y=-Z*.12*ye,p.scale.y=1-Math.max(Z,0)*.045*ye,h.position.z+=.08*ye,x.visible=_e<1,x.children.forEach((He,Be)=>{He.position.set(_e*(.55*Math.sin(Be*7)-le*.47),1.28+_e*(.98+Math.cos(Be*7)-Z*.68)-1.64*_e*_e,.32+_e*(Be%7)*.093),He.rotation.set(_e*11,Be,Be+_e*9),He.scale.setScalar(1-_e)})}q>=1&&(W=null,N.forEach(_e=>_e.classList.remove("acting")),_.ariaBusy="false",V=b=!1,E!==null&&re(E))}}}function Bb(i){let e=i.createBuffer(1,Math.ceil(i.sampleRate*.32),i.sampleRate),t=e.getChannelData(0),n=.065+Math.random()*.055,r=0,s=0,o=0,a=0,l=p=>1-Math.exp(-Math.PI*2*p/i.sampleRate),c=l(174+Math.random()*68),h=l(126),u=l(1250);for(let p=0;p<t.length;p++){let g=p/i.sampleRate,x=Math.random()*2-1;r+=(x-r)*c,s+=(r-s)*h,o+=(x-o)*u;let m=(1-Math.exp(-g*74))*Math.exp(-g*17),d=Math.exp(-(((g-n)/.054)**2)),v=Math.min(1,g/.01,(t.length-p-1)/(.045*i.sampleRate));t[p]=v*(s*(m*2.5+.53*d)+(o-r)*(.028*d+.012*m)),a=Math.max(a,Math.abs(t[p]))}let f=(.0015+Math.random()*5e-4)/a;for(let p=0;p<t.length;p++)t[p]*=f;return e}function A0(i){let e,t,n,r=0,s=.28,o=0,a,l,c,h=18,u=9,f=[],p,g,x=6;function m(){if(!i()||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext;let _=e.createBuffer(1,e.sampleRate*7,e.sampleRate),A=_.getChannelData(0),T=e.createBuffer(1,_.length,e.sampleRate),P=T.getChannelData(0),L=0,M=0;for(let G=0;G<A.length;G++){let z=Math.random()*2-1;Math.random()<69e-6&&(M=.25+Math.random()*.62),M*=.993,L=L*.975+z*.025,P[G]=L,A[G]=z*(.011+M)}a=e.createStereoPanner(),a.connect(e.destination),l=e.createStereoPanner(),l.connect(e.destination);function b(G,z=a){let W=e.createBufferSource();W.buffer=G,W.loop=!0;let V=e.createGain();return V.gain.value=0,W.connect(V),V.connect(z),W.start(),V}t=b(_),n=b(T);let E=e.createBiquadFilter();E.type="lowpass",E.frequency.value=510,E.Q.value=1.4,E.connect(l),c=b(T,E);for(let G=0;G<10;G++)f.push(Bb(e));p=e.createGain(),p.gain.value=0,p.connect(l),g=e.createBuffer(1,e.sampleRate,e.sampleRate);let N=g.getChannelData(0),I=0,F=0;for(let G=0;G<N.length;G++){let z=G/e.sampleRate,W=z<.49?z:z-.49,V=(z<.49?107:91)+32*Math.sin(W*10)-48*W+3*Math.sin(94*W);I+=Math.PI*2*V/e.sampleRate,F=.81*F+.19*(Math.random()*2-1);let j=Math.sin(Math.PI*Math.min(1,W/.34))**2,ee=.13*Math.sin(I*2)+.21*Math.sin(I*4)+.08*Math.sin(I*5);N[G]=j*(ee*(.36+.64*Math.max(0,Math.sin(I)))+F*.34)}}function d(_=0,A=0){e&&(!_||!i()||document.hidden)&&c.gain.setTargetAtTime(0,e.currentTime,.08),e&&n.gain.setTargetAtTime(i()&&!document.hidden?A:0,e.currentTime,.11),e&&(!_||!i()||document.hidden)&&p.gain.setTargetAtTime(0,e.currentTime,.04),e&&t.gain.setTargetAtTime(i()&&!document.hidden?_:0,e.currentTime,.065)}document.addEventListener("visibilitychange",()=>d());function v(_,A,T,P,L){if(!e||(d(.045+.38/(1+_),.064*Math.max(0,Math.min(1,(3.4-_)/1.8))**2),!i()||document.hidden))return;let M=e.currentTime;function b(N,I,F){N.pan.setTargetAtTime(.81*(I*Math.cos(L)-F*Math.sin(L))/Math.max(1,Math.hypot(I,F)),M,.12)}if(b(a,-T,-3.2-P),b(l,5-T,-2-P),c.gain.setTargetAtTime((.016+.008*Math.sin(M*.48)+.005*Math.sin(M*.79))/(1+.13*Math.hypot(5-T,-2-P)),M,.32),M>h){for(let[N,I,F]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let G=e.createOscillator(),z=e.createGain();G.frequency.value=N,z.gain.setValueAtTime(0,M),z.gain.linearRampToValueAtTime(I,M+.022),z.gain.exponentialRampToValueAtTime(1e-4,M+F),G.connect(z),z.connect(p),G.start(M),G.stop(M+F)}h=M+62+Math.random()*48}if(M>u){let N=e.createOscillator(),I=e.createGain();N.type="triangle",N.frequency.setValueAtTime(172,M),N.frequency.exponentialRampToValueAtTime(99+Math.random()*28,M+.41),I.gain.setValueAtTime(0,M),I.gain.linearRampToValueAtTime(.045,M+.11),I.gain.linearRampToValueAtTime(0,M+.49),N.connect(I),I.connect(t),N.start(),N.stop(M+.51),u=M+15+Math.random()*27}if(p.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(_-4)*.006)),e.currentTime,.16),e.currentTime>=x&&_>7.5){let N=e.createBufferSource();N.buffer=g,N.playbackRate.value=.79+Math.random()*.29,N.connect(p),N.start(),x=e.currentTime+23+Math.random()*26}if(!A||(s+=A,s<.81)||(s%=.81,e.currentTime<r))return;let E=e.createBufferSource();E.buffer=f[o++%f.length],E.playbackRate.value=.96+.08*Math.random(),E.connect(e.destination),E.start(),r=e.currentTime+.18}function y(_,A,T=!1){if(m(),!e||!i())return;let P=e.createBuffer(1,Math.ceil(e.sampleRate*.35),e.sampleRate),L=P.getChannelData(0),M=0;for(let E=0;E<L.length;E++){let N=E/e.sampleRate;M+=.23*(Math.random()*2-1-M);let I=Math.sin((104-A*11)*6.28*N+3*(1-Math.exp(-80*N)));L[E]=_?(I*.22+M*.45)*Math.exp(-21*N):M*.18*Math.sin(N*9)**2}let b=e.createBufferSource();if(b.buffer=P,b.playbackRate.value=1.1-A*.1,b.connect(e.destination),b.start(),T)for(let[E,N]of[392,493.88,587.33].entries()){let I=e.createOscillator(),F=e.createGain(),G=e.currentTime+.09+E*.08;I.frequency.value=N,F.gain.setValueAtTime(0,G),F.gain.linearRampToValueAtTime(.042,G+.012),F.gain.exponentialRampToValueAtTime(1e-4,G+.7),I.connect(F).connect(e.destination),I.start(G),I.stop(G+.71)}}return{start:m,volume:d,update:v,trial:y}}var th=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Fd(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ii.extractUrlBase(e);o=Ii.resolveURL(c,this.path)}else o=Ii.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ls(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===P0){try{o[tt.KHR_BINARY_GLTF]=new Od(e)}catch(u){r&&r(u);return}s=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new bd;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Bd(s,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new zd;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new Vd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function zb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_d=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new oa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wn(h),c.distance=u;break;case"spot":c=new sa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},bd=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return it}extendParams(e,t,n){let r=[];e.color=new Ue(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,et))}return Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,et)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Gt),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,et)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Nd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ud=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kd=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,r.mode,r.filter),p})})}else return null}},Fd=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Ln.TRIANGLES&&c.mode!==Ln.TRIANGLE_STRIP&&c.mode!==Ln.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let x=new qe,m=new k,d=new rn,v=new k(1,1,1),y=new Oo(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,d,v));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];y.instanceColor=new Qi(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);xt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},P0="glTF",Ra=12,E0={JSON:1313821514,BIN:5130562},Od=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==P0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ra,s=new DataView(e,Ra),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===E0.JSON){let c=new Uint8Array(e,Ra+o,a);this.content=n.decode(c)}else if(l===E0.BIN){let c=Ra+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Gd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Gd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=eo[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,Gt,f)})})}},zd=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vd=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},nh=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=r-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,x=g-c,m=-2*p+3*f,d=p-f,v=1-m,y=d-f+u;for(let _=0;_!==a;_++){let A=o[x+_+a],T=o[x+_+l]*h,P=o[g+_+a],L=o[g+_]*h;s[_]=v*A+y*T+m*P+d*L}return s}},Vb=new rn,Hd=class extends nh{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Vb.fromArray(s).normalize().toArray(s),s}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},R0={9728:Ht,9729:nn,9984:Kl,9985:Ns,9986:Or,9987:Xn},C0={33071:Jn,33648:Ki,10497:Pt},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hb={CUBICSPLINE:void 0,LINEAR:Mr,STEP:br},vd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),i.DefaultMaterial}function Qr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wb(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Xb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qb(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yd(t.attributes):e=i.indices+":"+yd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+yd(i.targets[n]);return e}function yd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $b=new qe,Xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Ot(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ls(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Qr(s,a,r),zi(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Ii.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=xd[r.type],a=eo[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Tt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=xd[r.type],c=eo[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==u){let d=Math.floor(f/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,y=t.cache.get(v);y||(x=new c(a,d*p,r.count*p/h),y=new Er(x,p/h),t.cache.add(v,y)),m=new ji(y,l,f%p/h,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),m=new Tt(x,l,g);if(r.sparse!==void 0){let d=xd.SCALAR,v=eo[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,A=new v(o[1],y,r.sparse.count*d),T=new c(o[2],_,r.sparse.count*l);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,L=A.length;P<L;P++){let M=A[P];if(m.setX(M,T[P*l]),l>=2&&m.setY(M,T[P*l+1]),l>=3&&m.setZ(M,T[P*l+2]),l>=4&&m.setW(M,T[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=R0[f.magFilter]||nn,h.minFilter=R0[f.minFilter]||Xn,h.wrapS=C0[f.wrapS]||Pt,h.wrapT=C0[f.wrapT]||Pt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==nn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Lt(x);m.needsUpdate=!0,f(m)}),t.load(Ii.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),zi(u,o),u.userData.mimeType=o.mimeType||Yb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Gn,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Cs,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=r[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Gt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,et)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=bt);let h=s.alphaMode||vd.OPAQUE;if(h===vd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==it&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new pe(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==it&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==it){let u=s.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],Gt)}return s.emissiveTexture!==void 0&&o!==it&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,et)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),zi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Qr(r,u,s),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return I0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=qb(c),u=r[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=I0(new Je,c,t),r[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Gb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],d,v=c[p];if(m.mode===Ln.TRIANGLES||m.mode===Ln.TRIANGLE_STRIP||m.mode===Ln.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new ko(x,v):new We(x,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Ln.TRIANGLE_STRIP?d.geometry=fd(d.geometry,pa):m.mode===Ln.TRIANGLE_FAN&&(d.geometry=fd(d.geometry,Os));else if(m.mode===Ln.LINES)d=new Bo(x,v);else if(m.mode===Ln.LINE_STRIP)d=new Ir(x,v);else if(m.mode===Ln.LINE_LOOP)d=new zo(x,v);else if(m.mode===Ln.POINTS)d=new ei(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Xb(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),zi(d,s),m.extensions&&Qr(r,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Qr(r,u[0],s),u[0];let f=new lt;s.extensions&&Qr(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(En.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new _n(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new qe;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fo(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let p=r.channels[u],g=r.samplers[p.sampler],x=p.target,m=x.node,d=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],x=u[3],m=u[4],d=[];for(let v=0,y=f.length;v<y;v++){let _=f[v],A=p[v],T=g[v],P=x[v],L=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,A,T,P,L);if(M)for(let b=0;b<M.length;b++)d.push(M[b])}return new na(s,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,$b)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Es:c.length>1?h=new lt:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),zi(h,s),s.extensions&&Qr(n,h,s),s.matrix!==void 0){let u=new qe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new lt;n.name&&(s.name=r.createUniqueName(n.name)),zi(s,n),n.extensions&&Qr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of r.associations)(f instanceof Kt||f instanceof Lt)&&u.set(f,p);return h.traverse(f=>{let p=r.associations.get(f);p!=null&&u.set(f,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];cr[s.path]===cr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(cr[s.path]){case cr.weights:c=ti;break;case cr.rotation:c=ni;break;case cr.translation:case cr.scale:c=ii;break;default:n.itemSize===1?c=ti:c=ii;break}let h=r.interpolation!==void 0?Hb[r.interpolation]:Mr,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+cr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wd(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof ni?Hd:nh;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zb(i,e,t){let n=e.attributes,r=new Wt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),a.normalized){let h=Wd(eo[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new k,l=new k;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=Wd(eo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new cn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function I0(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Gd[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return nt.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),zi(i,e),Zb(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Wb(i,e.targets,t):i})}function L0(i,e,t){let n=new Ot;function r(c){let h=n.load("textures/"+c+".jpg");return h.wrapS=h.wrapT=Pt,h.anisotropy=4,h}t.normalMap=r("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=r("wood_rough"),t.bumpMap=null;let s=r("rock_ao");s.channel=0;let o=new wt({vertexColors:!0,map:r("rock_diff"),normalMap:r("rock_nor_gl"),roughnessMap:r("rock_rough"),aoMap:s,aoMapIntensity:.86});o.map.colorSpace=et;let a=new wt({vertexColors:!0,roughness:.44}),l=new wt({vertexColors:!0,roughness:1,bumpMap:o.map,bumpScale:.002});new th().load("textures/workshop.glb",({scene:c})=>{c.traverse(h=>{h instanceof We&&(h.material=h.name==="Gritstone"?o:h.name==="Clay"?a:l)}),i.add(c),e.visible=!1},void 0,()=>console.warn("Workshop masonry unavailable, retaining iron hood"))}function D0({box:i,cyl:e,piece:t,timber:n,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:h,lit:u,halo:f}){let p=Math.PI;for(let m of[-1,1]){for(let d of[-4.24,4.26])for(let v of[m*1.74,m*5]){let y=Math.abs(v)>3?-m:m;i(v+y*.54,2.85,d,.168,1.42,.156,n,o,.014,0,-y*.79),i(v,3.34,d,.154,.149,.39,n,a,.012);for(let _ of[2.48,3.26])e(v,_,d,.027,.027,.29,n,a,p/2,0,9)}for(let d of[2])i(m*4.94,1.69,d,.185,3.39,.17,n,o,.012),i(m*4.51,2.82,d,.16,1.36,.14,n,o,.012,0,m*.78);for(let d=0;d<8;d++)i(m*(1.99+d*.178),1.21,4.47,.173,2.34,.081,n,d%3?o:a,.008);for(let d of[.42,1.98]){i(m*2.56,d,4.53,1.48,.104,.052,r,s,.009),e(m*1.82,d,4.52,.048,.048,.25);for(let v=0;v<6;v++)e(m*(1.99+.223*v),d,4.57,.023,.023,.036,r,8615015,p/2,0,8)}if(i(m*2.61,1.18,4.54,.124,1.86,.058,n,o,.009,0,-m*.72),m<0)for(let d of[1.08,2.96])i(3.36,d,-4.29,3.31,.155,.28,n,o,.013),i(5,d,-2.14,.28,.155,4.12,n,o,.013);i(3.33+m*.87,2.01,-4.29,.093,1.87,.14,n,o,.008),i(5,2.01,-2.12+m*.96,.13,1.87,.105,n,o,.009)}for(let m=0;m<17;m++){let d=1.92+m*.18;i(d,2.69,-4.26,.023,.48,.029,r,s,0,0,m%2?.39:-.39)}i(3.35,2.46,-4.29,3.28,.067,.13,n,o);for(let m of[1.52,2.12]){i(4.78,m,1.64,.42,.118,2.91,n,a,.012);for(let d of[.44,2.78])i(4.81,m-.18,d,.067,.41,.088,n,o,.007,0,-.81)}let g=new Ct(1.74,1.38,36,26),x=g.attributes.position;for(let m=0;m<x.count;m++){let d=x.getX(m),v=x.getY(m),y=Math.max(0,Math.abs(d)-.56);x.setXYZ(m,Math.sign(d)*(Math.min(.56,Math.abs(d))+.09*Math.sin(y*5))+.009*Math.cos(27*v),.74-y*.84+.015*Math.sin(21*d+2*Math.sin(v*5))+.007*Math.sin(39*v+5*d),-v+.022*Math.sin(9*d))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!h){for(let m of[-1,1]){let d=m*1.52,v=-2.04;for(let y=0;y<12;y++)t(new qt(.041,.009,5,12).scale(.78,1.55,1),r,s,d,3.17-y*.102,v,0,y%2?1.48:.14);t(new qt(.081,.014,7,18,4.85),r,s,d,1.905,v,0,.33,1.57)}for(let m of[-1,1]){for(let d=0;d<4;d++)i(4.11,.09+d*.119,2.9+m*.29,.92,.11,.04,n,o,.006),i(4.11+m*.44,.09+d*.119,2.9,.05,.11,.56,n,a,.006);for(let d of[-1,1]){i(4.11+m*.39,.27,2.9+d*.323,.076,.53,.038,n,a,.006);for(let v of[.09,.45])e(4.11+m*.39,v,2.9+d*.345,.014,.014,.014,r,s,p/2,0,7)}}for(let m=0;m<18;m++)t(new qt(.221+m*.003,.013,5,28),n,m%2?a:o,3.59,.027+m*.023,-3.45,p/2);for(let m=0;m<16;m++){let d=m*p/8;i(3.59+.25*Math.sin(d),.22,-3.45+.25*Math.cos(d),.016,.44,.019,n,a,0,d,0,.13)}for(let m of[3.92,4.05,4.17]){let d=.11+c()*.14;e(m,.94+d/2,-3.4,.033,.041,d,l,16505244),e(m,.965+d,-3.4,.001,.014,.057,u,16767107),f(m,.965+d,-3.4,.24,16758360,.46)}}}function N0(i,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new We(new Ct(1,1),new Dt({side:bt,transparent:!0,depthWrite:!1,blending:Li,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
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
       }`}));l.frustumCulled=!1,i.add(l)}let n=new Je,r=new Oe(new Float32Array(72),3);n.setAttribute("position",r);let s=new ei(n,new Gn({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,i.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function U0({shadow:i,piece:e,software:t,box:n,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:h,brass:u,lump:f,rand:p}){let g=Math.PI;function x(d,v){i(d,v,3.6,1.95);for(let y of[-1,1]){for(let _ of[-1,1])n(d+.96*y,.43,v+_*.31,.125,.86,.125,s,o,.01),i(d+.96*y,v+_*.31,.51,.51);n(d,.73,v+y*.32,2.16,.17,.09,s,o),n(d+.96*y,.28,v,.1,.12,.81)}for(let y of[-1,1]){n(d+.731*y,.52,v,.082,.76,.094,s,o,.009,0,y*.72);for(let _=-2;_<=2;_++)r(d+.96*y,.932,v+_*.193,.013,.014,.005,l,c,0,0,8)}n(d,.22,v,2.11,.1,.11);for(let y=-2;y<=2;y++)n(d,.87,v+y*.193,2.32,.125,.19,s,a,.009);for(let y of[-1,1])r(d+.96*y,.74,v+.38,.025,.025,.04,l,c,g/2)}function m(d,v,y=1){if(i(d,v,1.46*y,1.46*y),!t){for(let _=0;_<20;_++){let A=new tr;A.moveTo(.36,0),A.bezierCurveTo(.45,.28,.45,.64,.36,.92),A.lineTo(.336,.92),A.bezierCurveTo(.426,.64,.426,.28,.336,0),A.closePath();let T=A.getPoints(5).map(L=>L.multiplyScalar(y)),P=new Ai(T,2,_*g/10,g/10-.006);e(P,s,[10777161,12158553,9856061,9066292,11631700][_%5],d,0,v)}for(let[_,A]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(d,_*y,v,(A+.011)*y,(A+.011)*y,.048*y,l,c,0,0,40);for(let T=0;T<10;T++)e(new Dr(.014*y),l,8681063,d+y*(A+.01)*Math.cos(.628*T),_*y,v+y*(A+.01)*Math.sin(.628*T))}for(let _=-3;_<=3;_++)n(d+_*.095*y,.91*y,v,.093*y,.029*y,2*y*Math.sqrt(.335**2-(_*.095)**2),s,o,.004);return}r(d,.23*y,v,.434*y,.369*y,.46*y,s,o,0,0,14),r(d,.69*y,v,.37*y,.434*y,.46*y,s,a,0,0,14);for(let _ of[.09,.36,.57,.84]){let A=(_>.2&&_<.7?.438:.398)*y;r(d,_*y,v,A,A,.062*y,l,c,0,0,14)}r(d,.923*y,v,.357*y,.357*y,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),m(-4.45,-2.74),m(-4.34,-1.78,.84),x(3.73,2.9),n(3.73,.942,2.9,2.21,.014,.85,h,6104348);for(let d of[2.5,3.3])n(3.73,.952,d,2.2,.006,.014,l,u);for(let d of[1.52,2.12])n(4.99,d,1.63,.1,.125,2.95,s,o);n(-4.57,.87,.54,.78,.125,1.24,s,a);for(let d of[-4.83,-4.31])for(let v of[.04,1.05])n(d,.42,v,.09,.85,.09,s,o);n(-4.57,.65,.54,.75,.15,1.13,s,o);for(let d=0;d<4;d++)for(let v=0;v<5-d;v++){let y=-4.1+v*.19+d*.09,_=-3.53+p()*.15;r(y,1.02+d*.16,_,.097,.094,.67,s,o,g/2,0,9),r(y,1.02+d*.16,_+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let d of[-1,1])n(-2.76+d*.38,1.06,-3.61,.049,.26,.74),n(-2.76,1.06,-3.61+d*.36,.8,.26,.045);for(let d=0;d<35;d++)f(-3.03+p()*.54,1.19+p()*.1,-3.87+p()*.51,.104,.113,.098,h,p()<.5?3289907:6841185);for(let d=0;d<3;d++)n(-3.05,1.92+d*.33,-4.17,2.12,.137,.081,s,o);for(let d=0;d<7;d++){let v=-3.96+d*.282,y=1.95+p()*.25;r(v,y,-4.03,.022,.025,.7,s,a),n(v,y+.31,-4.03,.216,.131,.12,l,c,.015),r(v,2.25,-4.07,.015,.015,.19,l,u,g/2)}}function Ia(i){return()=>(i=i*16807%2147483647,i/2147483647)}function Ca(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new vn(n);return r.wrapS=r.wrapT=Pt,r.anisotropy=4,r}function k0(){let i=Ia(321),e=Float32Array.from({length:65536},()=>i()-.5);function t(u,f,p){u*=p,f*=p;let g=Math.floor(u),x=Math.floor(f),m=g&p-1,d=g+1&p-1,v=(x&p-1)*256,y=(x+1&p-1)*256;return u-=g,f-=x,u=u*u*(3-2*u),f=f*f*(3-2*f),(e[m+v]*(1-u)+e[d+v]*u)*(1-f)+(e[m+y]*(1-u)+e[d+y]*u)*f}let n=Ca(512,512,u=>{let f=u.createImageData(512,512);for(let p=0;p<512*512;p++){let g=p%512/512,x=(p>>9)/512,m=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,d=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,y=(.68+m+d+t(g,x,256)*.27+(i()-.5)*.27)*255;f.data.set([y,y,y,255],p*4)}u.putImageData(f,0,0);for(let p=0;p<3300;p++){u.strokeStyle=i()<.5?"#140d0744":"#fff5dc27",u.lineWidth=i()*1.4;let g=i()*512,x=i()*512;u.beginPath(),u.moveTo(g,x),u.lineTo(g+4*i(),x+(i()-.5)*3),u.stroke()}}),r=new wt({roughness:.84,vertexColors:!0}),s=new wt({map:n,bumpMap:n,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new wt({bumpMap:n,bumpScale:.0015,roughnessMap:n,roughness:.69,metalness:.74,vertexColors:!0}),a=new Nr({vertexColors:!0}),l=new it({vertexColors:!0}),c=Ca(128,128,u=>{let f=u.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"#000f"),f.addColorStop(.46,"#000b"),f.addColorStop(1,"#0000"),u.fillStyle=f,u.fillRect(0,0,128,128)}),h=Ca(128,128,u=>{let f=u.createRadialGradient(64,64,0,64,64,64);for(let[p,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])f.addColorStop(p,"rgba(255,255,255,"+g+")");u.fillStyle=f,u.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:h}}function F0(i,e,t,n){let r={value:0},s=new Dt({transparent:!0,depthWrite:!1,blending:Li,side:bt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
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
 `});for(let o=0;o<3;o++){let a=new We(new Ct(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,n+o*.19),a.rotation.y=(o-1)*.37,i.add(a)}return r}function O0(i,e,t){let n=Ia(117),r=Math.PI*2,s=Math.PI,o=new Ot().load("textures/vale.png");o.colorSpace=et,o.wrapS=Ki,o.repeat.x=4;let a=new We(new Ft(48,48,25,96,1,!0),new it({map:o,side:Bt,fog:!1}));a.renderOrder=12,a.position.y=2.1,i.add(a);let l=new We(new un(63,32,24),new it({color:11121076,side:Bt,fog:!1}));l.renderOrder=13,i.add(l);let c=new Ot().load("textures/oak.png");c.colorSpace=et;for(let[M,b,E]of[[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){let N=new We(new Ct(E,E),new it({map:c,transparent:!1,alphaTest:.44,side:bt,color:14341311}));N.renderOrder=9,N.position.set(M,E*.47,b),N.rotation.y=Math.atan2(-M,4-b),i.add(N)}let h=Ca(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function b(E,N,I,F,G,z,W=0){M.save(),M.translate(E,N),M.rotate(W),M.filter="blur("+z+"px)",M.fillStyle="rgba(0,0,0,"+G+")",M.fillRect(-I/2,-F/2,I,F),M.restore()}b(0,1,10.7,10,.42,5),b(-1.32,2.83,10.7,8.6,.38,2);for(let E of[-4.8,-1.68,1.68,4.8])b(E-.51,5.52,.22,3.35,.52,1,.38);for(let E of[-1,1])b(E*3.13-.22,4.74,3.6,.93,.61,2),b(E*7.58,7.86,.63,7,.72,3),b(E*4.92,0,.68,9,.62,4);b(4.04,7.58,2.34,2.62,.65,4,-.38),b(4.38,7.1,2.2,1.22,.83,4,-.36),b(0,11.8,16,.81,.76,3);for(let[E,N]of[[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]])b(E-.8,N+1.37,8.6,7,.74,7),b(E,N,8.4,5.6,.52,4);for(let E=0;E<550;E++){let N=n()*26-13,I=n()*27-13;Math.abs(N)<5||Math.abs(N)<7&&I>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(N,I,n()*.88,n()*.4,0,0,r),M.fill())}}),u=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]})),f=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null],p=k,g=new p(.56,.79,.24).normalize(),x=new p,m=0;function d(M,b,E){return new p(M*Math.cos(m)+E*Math.sin(m)+x.x,b,-M*Math.sin(m)+E*Math.cos(m)+x.z)}function v(M,b,E,N,I,F,G=1,z=1,W=1){let V=u[M],j=new p().crossVectors(N.clone().sub(E),F.clone().sub(E)).normalize(),ee=.24+.92*Math.max(0,j.dot(g))+.1*j.y,te=new Ue(b).multiplyScalar(ee*(M===2?1:.81+n()*.32)),me=n()*.8;for(let ge of[0,1,2,0,2,3]){let J=[E,N,I,F][ge],re=(ge>1?W:1)*(.6+.4*Math.min(1,Math.max(0,J.y*3)));V.p.push(J.x,J.y,J.z),V.uv.push(me+(ge===1||ge===2?G:0),ge>1?z:0),V.c.push(te.r*re,te.g*re,te.b*re)}}function y(M,b,E,N,I=5){let F=b.clone().sub(M).normalize(),G=new p().crossVectors(F,Math.abs(F.y)>.92?new p(0,0,1):new p(0,1,0)).normalize(),z=new p().crossVectors(F,G),W=V=>G.clone().multiplyScalar(E*Math.cos(r*V/I)).addScaledVector(z,E*Math.sin(r*V/I));for(let V=0;V<I;V++){let j=W(V),ee=W(V+1);v(0,N,M.clone().add(j),M.clone().add(ee),b.clone().add(ee),b.clone().add(j),E*2.5,M.distanceTo(b)*.86)}}function _(M,b,E,N,I=1){x.set(M,0,b),m=N;let F=Math.round(E/.51),G=E/F;for(let z=0;z<=F;z++){let W=z===0||z===F,V=I+.065+n()*.17,j=d(z*G,-.08,0),ee=d(z*G+n()*.13-.065,V,n()*.04);y(j,ee,W?.085:.043,9860183),y(ee,ee.clone().add(new p(.008,.05,0)),W?.066:.031,12231556)}for(let z=0;z<Math.floor(I/.065);z++){let W;for(let V=0;V<=F*2;V++){let j=d(V*G/2,.044+z*.065+.021*Math.sin(V*.7+z*.26)+n()*.012,.069*Math.cos(V*s/2+z*s)+n()*.015);W&&y(W,j,.026+n()*.012,[11242086,9728341,7691850,10389102][z%4],4),W=j}}}_(-5,4.29,3.52,0,1.13),_(1.48,4.29,3.52,0,1.13),_(-7.6,4.31,2.6,0),_(5,4.31,2.6,0),_(7.6,4.3,7.26,-s/2,.86),_(-7.6,4.3,7.26,-s/2,.86),_(-7.6,11.56,15.2,0,.89),_(5.08,-4.22,4.27,-s/2,.86),_(-1,-7.2,9,0,.83);let A=[];function T(M,b,E,N,I){x.set(M,0,b),m=E;let F=6508609,G=2.25+I,z=(j,ee,te,me,ge,J,re=.074)=>y(d(j,ee,te),d(me,ge,J),re,F,6);for(let j=0;j<4;j++){m=E+j*s/2;let ee=j%2?2.09:N,te=j%2?N:2.09,me=(ge,J,re,xe,de,be,Pe,we=1)=>v(be,Pe,d(ge,re,de),d(J,re,de),d(J,xe,de),d(ge,xe,de),(J-ge)*.48,(xe-re)*.48,we);me(-ee,ee,0,.46,te,3,8747370),me(-ee,ee,.46,G,te,1,13747365,.32);for(let ge of[-ee,-ee*.46,ee*.46,ee])z(ge,.15,te+.01,ge+.03,G,te);for(let ge of[.42,G-.19])z(-ee,ge,te+.01,ee,ge,te+.01);for(let ge of[-1,1])z(ee*ge,.54,te+.015,(ee-.77)*ge,G-.3,te+.015,.05);if(j%2===0){let ge=j===0?-.62:.66;for(let re=0;re<7;re++)me(ge-.53+re*.154,ge-.374+re*.154,.02,1.9,te+.079,0,7230008);for(let re of[.32,1.57,1.93])z(ge-.56,re,te+.115,ge+.56,re,te+.115,.044);for(let re of[-1,1])z(ge+re*.56,.02,te+.105,ge+re*.56,1.96,te+.105);let J=ge<0?1.1:-1.1;me(J-.43,J+.43,.94,1.73,te+.104,4,1972498);for(let re=-2;re<=2;re++)z(J+re*.15,.94,te+.149,J+re*.15,1.73,te+.149,.021);for(let re of[.91,1.75])z(J-.51,re,te+.158,J+.51,re,te+.158,.058)}}m=E;let W=(j,ee,te)=>d(j,G-.12+te*2.67+.054*Math.cos(j*1.6)+.03*Math.sin(ee*4),ee);for(let j of[-1,1]){let ee=W(-(N+.51),2.72*j,0),te=W(N+.51,2.72*j,0),me=W(1.41-N,0,1),ge=W(N-1.41,0,1);for(let[J,re,xe,de]of j===1?[[ee,te,ge,me],[te,W(N+.51,-2.72,0),ge,ge]]:[[te,ee,me,ge],[ee,W(-N-.51,2.72,0),me,me]]){let we=function(Ne,ue){let U=J.clone().lerp(re,Ne).lerp(de.clone().lerp(xe,Ne),ue);return U.y+=.24-.117*Math.sin(s*ue)+.035*Math.sin(U.x*4+U.z*2)*(1-ue),U},be=J.distanceTo(re),Pe=Math.ceil(be*3);for(let Ne=0;Ne<Pe;Ne++){let ue=Ne/Pe,U=(Ne+1)/Pe,R=we(ue,0),le=we(U,0);for(let Q=0;Q<5;Q++){let O=Q/5,B=(Q+1)/5,w=we(ue,O),S=we(U,O),D=we(U,B),H=we(ue,B),q=u[2],K=q.uv.length;v(2,Q===4?11509884:11379854,w,S,D,H);for(let ae of[w,S,D,w,D,H])q.uv[K++]=((ae.x-J.x)*(re.x-J.x)+(ae.z-J.z)*(re.z-J.z))/be*.46,q.uv[K++]=.08+.73*(ae===w||ae===S?O:B)}let Z=R.clone(),ne=le.clone();Z.y-=.29,ne.y-=.29,v(2,7098420,Z,ne,le,R,.16,.15);for(let Q=0;Q<13;Q++){let O=n(),B=R.clone().lerp(le,O),w=B.clone();w.y-=.19+n()*.21,w.x+=n()*.09-.045,w.z+=n()*.09-.045,v(4,11046240,w,w,B.clone().lerp(le,.143),B)}}y(J.clone().add(new p(0,.26,0)),de.clone().add(new p(0,.26,0)),.046,7820597)}}y(W(1.41-N,0,1).add(new p(0,.23,0)),W(N-1.41,0,1).add(new p(0,.23,0)),.158,10588270,8);let V=d(N*.35,G+3.02,.48);y(d(N*.35,G+1.24,.48),V,.18,7360571,8),A.push(V)}T(-3,16,s+.07,3.52,.12),T(5.4,16.1,s-.11,3.08,0),T(-11.85,6,1.45,3.3,.32),T(12.4,6,-1.46,3.66,.16),T(12.75,-4,-1.62,3.69,.02),T(4.1,-12,.09,4,.17),T(-5.22,-12.6,-.19,3.51,.04),x.set(0,0,0),m=0;for(let M=0;M<42;M++){let b=-5.46+M*.26,E=3.86+.037*Math.cos(M*.81);v(2,10453843,d(b,E,5.22),d(b+.27,E,5.22),d(b+.27,4.31,5.11),d(b,4.31,5.11),.147,.34);for(let N=0;N<13;N++){let I=b+n()*.26,F=d(I,E-.043-n()*.185,5.244);v(4,8874045,F,F,d(I+.026,E+.05,5.23),d(I,E+.05,5.23))}}x.set(4.46,0,7.07),m=-.36;for(let M of[-1,1]){let b=M*.91,E=d(b,.62,0);for(let N=0;N<24;N++){let I=(F,G)=>d(b,.62+G*Math.cos(F*r/24),G*Math.sin(F*r/24));y(I(N,.574),I(N+1,.574),.058,9069115),y(I(N,.624),I(N+1,.624),.017,3683638),N%2===0&&y(E,I(N,.57),.034,11371090)}y(d(b-.19,.62,0),d(b+.19,.62,0),.12,8872003,8),y(d(b*.66,.68,-1.01),d(b*.66,.147,2.19),.057,7360822);for(let N=0;N<5;N++){let I=.64+.133*N,F=M*(.538+N*.048);v(0,9596753,d(F,I,-.92),d(F,I,1.05),d(F+M*.04,I+.113,1.05),d(F+M*.04,I+.113,-.92),.88,.09),N<4&&v(0,9596494,d(-.565,I,M*.928),d(.565,I,M*.928),d(.62,I+.116,M*.928),d(-.62,I+.116,M*.928),.8,.08)}for(let N of[-.79,.79])y(d(.5*M,.53,N),d(.778*M,1.4,N),.046,7624254)}v(0,7951667,d(-.57,.61,-1),d(-.57,.61,1),d(.57,.61,1),d(.57,.61,-1)),y(d(-.94,.62,0),d(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let b=n()*28-14,E=n()*26-13;if(!(Math.abs(b)<5.28&&E<4.21&&E>-4.83)&&(Math.abs(E-4.48)<.63&&Math.abs(b)>1.58||Math.abs(Math.abs(b)-7.6)<.57||Math.abs(E-11.56)<.81||Math.abs(b)>8||E<-6.8||E>11.2||E>5&&Math.abs(b)>3.4&&n()<.24)){let N=.06+n()**2*.32;for(let I=0;I<8;I++){let F=new p(b+n()*.16,-.01,E+n()*.17),G=F.clone().add(new p(.016+n()*.017,0,.014)),z=F.clone().add(new p(n()*.38-.14,N*(.54+n()*.78),n()*.27-.11));v(4,[7694389,7629108,10454337,6314029][I%4],F,G,z,z,1,1,2.05)}}}let P=e("brown_mud_02Diffuse");u.forEach((M,b)=>{let E=new Je;for(let[I,F,G]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])E.setAttribute(I,new Oe(F,G));let N=new it({vertexColors:!0,map:f[b],side:bt});b<4&&(N.customProgramCacheKey=()=>"weather"+b,N.onBeforeCompile=I=>{I.uniforms.grit={value:P},I.vertexShader=`varying vec3 wPos;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),I.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+I.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${b===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${b===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),i.add(new We(E,N))});let L=A.flatMap((M,b)=>Array.from({length:12},(E,N)=>{let I=new Rr(new Ji({map:t,transparent:!0,depthWrite:!1,color:12695461}));return i.add(I),{p:M,k:b,i:N,o:I}}));return{shade:h,update(M){for(let{p:b,k:E,i:N,o:I}of L){let F=(N/12+M*.14+E*.13)%1;I.position.copy(b).add(new p(F*F*2+Math.sin(N+M)*.09,F*3.1,.11*Math.cos(N*M))),I.scale.setScalar(.86+3.61*F),I.material.opacity=.56*(1-F)}}}}function B0({scene:i,software:e,timber:t,glow:n,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,h=new Ot;function u(L){let M=h.load("textures/"+L+".jpg");return M.wrapS=M.wrapT=Pt,M.anisotropy=e?1:6,M}t.map=u("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let f=new wt({roughness:.94,map:u("old_stone_wallDiffuse"),vertexColors:!0});f.bumpMap=f.map,f.bumpScale=.009;let p=O0(i,u,n),g=u("brown_mud_02Diffuse"),x=u("sparse_grassDiffuse");g.colorSpace=x.colorSpace=et;let m=u("dirt_floorDiffuse"),d=u("dirt_floornor_gl");m.colorSpace=et,m.repeat.set(13,13),d.repeat.copy(m.repeat);let v=new Ct(64,64,144,144);v.rotateX(-c/2);let y=v.attributes.position,_=[];for(let L=0;L<y.count;L++){let M=y.getX(L),b=y.getZ(L),E=Math.max(Math.min((M-1.75)*2,(-b-3.6)*1.1),Math.min((M-4)*1.2,(-b+.42)*2)),N=En.smoothstep(Math.max(E,b-3.9,Math.abs(M)-5,-b-4),-1.25,1.25),I=Math.exp(-.83*M*M-.52*(b+2.48)**2),F=.64+.16*Math.sin(3*M+b)*Math.cos(2*b)+r()*.16-I*.42,G=Math.exp(-.44*M*M-.46*(b+2.74)**2);_.push(F*(.169+N*.59)+G*.74,F*(.146+N*.66)+G*.22,F*(.133+N*.71)+G*.06),y.setY(L,-.006+r()*.009+N*.004*Math.sin(4*b+M))}v.computeVertexNormals(),v.setAttribute("color",new Oe(_,3));let A=new it({vertexColors:!0,map:m}),T={value:1};A.onBeforeCompile=L=>{L.uniforms.hearthLight=T,L.uniforms.grain={value:d},L.uniforms.sod={value:x},L.uniforms.mud={value:g},L.uniforms.ao={value:p.shade},L.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+L.fragmentShader.replace("#include <map_fragment>",`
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
 `)};let P=new We(v,A);P.renderOrder=4,i.add(P);for(let L=0;L<780;L++){let M=r()*10-5,b=r()*8.7-4.35;if(!(Math.abs(M)<2.8&&Math.abs(b)<2.8&&r()<.88))if(r()<.48)s(M,.006,b,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let E=.009+r()**3*.055;a(M,.003,b,E,E*.45,E*.71,l,r()<.65?6837056:3156261)}}return{yard:p,rubble:f,hearthLight:T}}var Pa=new k;function Dn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Pa.copy(e),Pa[n]=0,Pa.normalize();let c=.5*o/(o+a),h=1-Pa.angleTo(i)/l;return Math.sign(Pa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ih=class extends Xt{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new k,x=.5/r;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Dn(g,l,"z","y",s,n),f[d+1]=1-Dn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[d+0]=1-Dn(g,l,"z","y",s,n),f[d+1]=1-Dn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[d+0]=1-Dn(g,l,"x","z",s,e),f[d+1]=Dn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[d+0]=1-Dn(g,l,"x","z",s,e),f[d+1]=1-Dn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[d+0]=1-Dn(g,l,"x","y",s,e),f[d+1]=1-Dn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[d+0]=Dn(g,l,"x","y",s,e),f[d+1]=1-Dn(g,l,"y","x",s,t);break}}};function z0({scene:i,fallback:e,hoodIron:t,software:n,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:h,light:u,batches:f,streetStone:p,streetWood:g}){let x=Math.PI,m=k;function d(_,A,T){for(let P=A+.23;P<3.42;P+=.114)r(new qt(.047,.009,5,10).scale(.73,1.6,1),s,o,_,P,T,0,P%.228<.114?0:x/2);a(_,A,T,.106,.106,.298,l,16763498);for(let P=0;P<6;P++)c(_+.112*Math.sin(P*x/3),A,T+.112*Math.cos(P*x/3),.018,.341,.018,s);a(_,A+.205,T,.052,.175,.131),a(_,A-.167,T,.142,.119,.058),h(_,A,T,.99,16755277,.53),u(_,A,T,16753232,1.64,4)}d(-2.33,2.34,-2.96),d(-1.87,2.54,3.26),i.add(new ia(12179455,14194018,.46)),u(3.59,2.2,-4.75,12902911,10.8,7),u(5.46,2.51,-1.18,12902911,9.8,7),u(0,2.24,5.43,16772559,17,7),u(-1.4,2.7,.7,16758132,1.32,4.8);let v=i.children.filter(_=>_.isPointLight),y={value:0};for(let[_,A]of f){let T=eh(A);if(_===p||_===g){let{position:M,normal:b,color:E}=T.attributes;for(let N=0;N<M.count;N++){let I=.46+.35*Math.min(1,M.getY(N)*.52)+.16*b.getZ(N)+.19*b.getY(N);E.setXYZ(N,I*E.getX(N),I*E.getY(N),I*E.getZ(N))}}A.forEach(M=>M.dispose());let P=_;if(n&&!_.isMeshBasicMaterial){let{position:M,normal:b,color:E}=T.attributes,N=new m,I=new m,F=new m;for(let G=0;G<M.count;G++){N.fromBufferAttribute(M,G),I.fromBufferAttribute(b,G);let z=.078+.004*I.y,W=.073+.035*I.y,V=.079+.057*I.y;for(let j of v){F.subVectors(j.position,N);let ee=F.length();if(ee>=j.distance)continue;let te=Math.max(0,I.dot(F)/ee),me=j.intensity*te*(1-(ee/j.distance)**4)**2/(x*Math.max(.05,ee**1.65));z+=j.color.r*me,W+=j.color.g*me,V+=j.color.b*me}E.setXYZ(G,z*E.getX(G),W*E.getY(G),V*E.getZ(G))}_.map&&(_.map.anisotropy=1),P=new it({map:_.map,vertexColors:!0})}n&&!_.isMeshBasicMaterial&&(P.onBeforeCompile=M=>{M.uniforms.pulse=y,M.vertexShader=`uniform float pulse;
`+M.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(_===t?e:i).add(new We(T,P))}return y}function V0(i,e=!1){let t=Ia(587),n=Math.PI,{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:h}=k0(),u=14394748,f=10253138,p=8880505,g=4736840,x=10778957,m=new Map;function d(U,R,le,Z,ne,Q,O=0,B=0,w=0){let S=U.index?U.toNonIndexed():U,{position:D,normal:H,uv:q}=S.attributes,K=new Ue(le),ae=[],fe=t(),Se=t(),Fe=R===r;for(let ce=0;ce<D.count;ce++){let Te=D.getX(ce),Ce=D.getY(ce),_e=D.getZ(ce),ye=Math.abs(H.getY(ce))>.65,He=Math.abs(H.getX(ce))>.65,Be=U.parameters,st=Fe&&Be?.depth>Math.max(Be.width,Be.height),X=Fe&&Be?.height>Be?.width,Me=He?_e:Te,oe=ye?_e:Ce;q.setXY(ce,fe+(Fe?(st?He?Ce:Te:X?Me:oe)*.69:Me*.41),Se+(Fe?(st?_e:X?oe:Me)*.37:oe*.41)),ae.push(K.r,K.g,K.b)}S.setAttribute("color",new Oe(ae,3)),S.rotateZ(w),S.rotateX(O),S.rotateY(B),S.translate(Z,ne,Q),m.has(R)||m.set(R,[]),m.get(R).push(S)}function v(U,R,le,Z,ne,Q,O=r,B=u,w=0,S=0,D=0,H=0){d(w&&!(e&&O===s&&w<=.025)?new ih(Z,ne,Q,1,w):new Xt(Z,ne,Q),O,B,U,R,le,H,S,D)}function y(U,R,le,Z,ne,Q,O=o,B=g,w=0,S=0,D=16){d(new Ft(Z,ne,Q,D),O,B,U,R,le,w,0,S)}function _(U,R,le,Z,ne,Q,O=s,B=p){d(new Zo(1,0).scale(Z,ne,Q),O,B,U,R,le,0,t()*6,t()*.4)}function A(U,R,le,Z,ne,Q,O=0){let B=new We(new Ct(ne,Q),new it({map:U,side:bt,transparent:!0,depthWrite:!1}));return B.position.set(R,le,Z),B.rotation.y=O,i.add(B),B}function T(U,R,le,Z,ne=.012,Q=.91){let O=A(c,U,ne,R,le,Z);O.rotation.x=-n/2,O.material.opacity=Q}function P(U,R,le,Z,ne,Q){let O=new Rr(new Ji({map:h,color:ne,opacity:Q,depthWrite:!1,blending:Li}));return O.position.set(U,R,le),O.scale.setScalar(Z),i.add(O),O}function L(U,R,le,Z,ne,Q){let O=new Wn(Z,ne,Q,1.65);return O.position.set(U,R,le),i.add(O),O}let{yard:M,rubble:b,hearthLight:E}=B0({scene:i,software:e,timber:r,glow:h,rand:t,box:v,flat:a,lump:_,brick:s}),N=[9985332,10053956,8606775,7557431,10713430],I=()=>N[Math.floor(t()*N.length)];for(let U of[-1,1]){for(let R=0;R<36;R++){let le=(R-17.5)*.29;if(U===1||le>1.66)continue;let Z=3.55+t()*.11;v(le,Z/2-.04,U*(4.46+t()*.034),.289,Z,.089,r,I(),0,0,(t()-.5)*.002)}for(let R=0;R<31;R++){let le=(R-15)*.29;U===1&&le<.04||v(U*(5.14+t()*.036),1.76,le,.29,3.65,.088,r,I(),0,n/2)}for(let R of[-5,-1.74,1.74,5])v(R,1.79,U*4.29,.222,3.65,.24,r,f,.009),T(R,U*4.29,1.05,1.17),U>0&&T(R-.24,3.46,.76,3.4,.013,.48),v(R,.145,U*4.29,.285,.31,.295,s,p,.025);for(let R of[-4.25,-.07,4.25])v(U*5,1.8,R,.235,3.65,.24,r,f,.014),v(U*4.52,2.92,R,.147,1.67,.169,r,f,.008,0,U*.79);v(0,3.38,U*4.25,10.4,.26,.25,r,f),v(U*5,3.38,0,.25,.26,9,r,f),v(-1.67,.24,-4.32,6.56,.14,.12,r,f),U<0&&T(0,U*4.34,17,2.45),T(4.8*U,0,2,12)}for(let U=-12;U<=12;U++)v(U*.46,3.74,0,.455,.1,10.32,r,I(),0,0,0,-.044);for(let U of[-4.25,-2,0,2,4.25])v(0,3.375+.044*U,U,10.4,.216,.22,r,f,.01);for(let U=-5;U<=5;U++)v(U,3.58,0,.13,.167,10.18,r,f,0,0,0,-.044);v(0,.37,-3.63,2.35,.76,1.51,b,6771781),v(0,1.44,-4.075,2.35,1.59,.42,b,2300952),v(0,.745,-3.53,2.68,.138,1.67,s,4800053,.024);for(let U of[-1.066,1.066])v(U,1.375,-3.635,.208,1.192,1.275,b,7690051),v(U,1.475,-3.03,.074,1.38,.074,o,g);let F=new lt,G=o.clone();i.add(F),e||L0(i,F,r),D0({box:v,cyl:y,piece:d,timber:r,metal:o,iron:g,beam:f,oak:u,brick:s,rand:t,software:e,lit:l,halo:P});let z=new Ft(.39,1,1.08,4,1,!1,n/4);z.scale(1.92,1,1.21),d(z,G,3550504,0,2.63,-3.62),v(0,2.073,-3.62,2.77,.149,1.763,G,g,.019),v(0,3.418,-3.62,1.06,.77,.685,G,2695972);for(let U=-1.27;U<1.34;U+=.19)y(U,2.072,-2.73,.018,.018,.034,G,8880506,n/2,0,8);for(let U=0;U<110;U++){let R=t()*1.86-.93,le=-2.88-t()*.47;_(R,.82+t()*.07,le,.1,.069,.081,t()<.32?l:s,t()<.5?14958344:4726806)}for(let U=0;U<90;U++){let R=t()*1.65-.825,le=-3.42+t()*.48;_(R,.865+t()*.035,le,.057,.024,.044,l,t()<.28?16759367:13184004)}if(!e)for(let U=0;U<150;U++){let R=(t()-.5)*2.83,le=-2.69+t()**2*1.38,Z=Math.abs(R)<1.47&&le<-1.84?.037:.005,ne=.009+t()**4*.044;_(R,Z,le,ne,.45*ne,.74*ne,s,t()<.28?11183258:2762274)}let W=e?null:N0(i,h),V=F0(i,0,.81,-3.26),j=L(0,1.26,-2.78,16742438,8,6),ee=P(0,1.18,-2.7,3.6,16737557,.58);T(0,-3.04,5,2.4),U0({piece:d,software:e,shadow:T,box:v,cyl:y,timber:r,beam:f,oak:u,metal:o,iron:g,brick:s,brass:x,lump:_,rand:t});let te=-1.72,me=.46;T(te,me,2.2,1.8),T(te-.36,me-.24,1.86,1.23,.013,.62),y(te,.325,me,.38,.444,.65,r,f,0,0,13);for(let U of[.095,.58])y(te,U,me,U<.4?.46:.404,U<.4?.46:.404,.054);v(te,.69,me,.68,.126,.361,o,g,.024),v(te,.812,me,.378,.23,.29,o,g,.03),v(te,.953,me,.832,.179,.338,o,5855321,.028),v(te,1.055,me,.876,.065,.342,o,11183521,.012),y(te-.62,.975,me,.017,.145,.473,o,7367783,0,n/2),v(te+.45,.93,me,.25,.134,.282,o,g,.02),v(te+.12,1.105,me+.12,.066,.056,.58,r,u,.012,-.53),v(te+.22,1.158,me-.057,.32,.138,.136,o,6380629,.016,-.53);for(let U=0;U<5;U++)for(let R=0;R<5-U;R++)y(-4.5+R*.38+U*.19,.19+U*.33,3.51,.19,.19,1+t()*.21,r,u,n/2,0,10);v(0,2.86,4.49,1.16,.57,.088,r,9657912,.012);for(let U of[-.442,.442]){v(U,3.21,4.459,.045,.36,.048,o,g);for(let R of[2.67,3.05])y(U,R,4.55,.024,.022,.04,o,9799028,n/2)}re(0,2.875,4.553,.19,0),T(4.21,1.12,2.52,3.6),v(4.29,.392,1.12,1.32,.19,2.31,r,f,.027);for(let U of[-1,1])for(let R of[-1,1])v(4.29+U*.598,.34,1.12+R*1.08,.126,.681,.126,r,u,.019);v(4.29,.552,1.12,1.21,.231,2.17,s,14796193,.087),v(4.29,.696,.421,.94,.222,.491,s,15126954,.1,.062),v(4.29,.652,1.52,1.237,.125,1.374,s,6702388,.04);let ge=new it({map:r.map,vertexColors:!0}),J=new it({map:b.map,vertexColors:!0});i.background=new Ue(11381148),i.fog=new Tr(9602163,.017);for(let[U,R,le]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){T(U,R,1.83,1.68,.023,.7),y(U,.55*le,R,le,.83*le,1.1*le,ge,u),y(U,1.65*le,R,.83*le,le,1.1*le,ge,f);for(let Z of[.24,1,1.95])y(U,Z*le,R,(Z===1?1.01:.89)*le,(Z===1?1.01:.89)*le,.06,l,4470834)}for(let U=0;U<5;U++){let R=2.37+U%3*.75,le=U<3?.332:.98;v(R,le,-8.43,.721,.635,.619,ge,u);for(let Z of[-1,1])v(R,le+.269*Z,-8.1,.732,.073,.054,ge,f);v(R,le,-8.086,.818,.067,.041,ge,f,0,0,.658)}d(new qt(.682,.05,7,44),ge,f,3.42,.69,-7.93,.18);for(let U=0;U<7;U++)v(3.42,.69,-7.93,.034,1.39,.036,ge,f,0,0,U*n/7,.18);y(3.42,.69,-7.93,.104,.104,.25,ge,u,n/2),T(3.13,-8.47,4.3,2.26,.023,.8);for(let U=0;U<350;U++){let R=1.69+t()*8.04,le=-4.7-t()*3.92,Z=.023+t()**3*.086;_(R,.002,le,Z,Z*.49,Z*.695,J,t()<.6?8546373:7693658)}for(let U=0;U<5;U++)d(new qt(.162+U*.011,.011,6,22).scale(.79,1.82,1),r,15711864,-2.024,2.47,-3.993+U*.018,0,.21,U*.046);function re(U,R,le,Z,ne){let Q=new qt(Z,.024,6,26,n*1.52);Q.scale(1,1.19,.48),Q.rotateZ(n*.746+ne),d(Q,o,9801866,U,R,le),y(U,R+Z*1.01,le-.03,.017,.017,.132,o,g,n/2);for(let O=0;O<7;O++){let B=ne+n*(.84+.22*O);y(U+Z*Math.cos(B),R+1.19*Z*Math.sin(B),le+.014,.009,.009,.004,a,1380622,n/2,0,6)}}v(-3.01,2.73,-4.177,2.55,.203,.119,r,u);for(let U=0;U<6;U++)re(-4.02+U*.388,2.62,-4.044,.121+t()*.03,t()*.37-.18);for(let U of[-1.74,1.74])for(let R=0;R<2;R++)re(U,1.59+R*.39,-4.109,.127,t()*.27-.145);v(-1.54,.079,-.586,.66,.128,.512,r,u);for(let U of[-1,1])v(-1.54+U*.312,.18,-.586,.04,.19,.51,r,f),v(-1.54,.18,-.586+U*.24,.635,.19,.042,r,f);for(let U=0;U<47;U++){let R=-1.74+t()*.4,le=-.73+t()*.31,Z=.153+U*.0019;y(R,Z,le,.01,.001,.137,o,8617073,0,n/2,6),y(R-.065,Z,le,.02,.02,.011,o,11182743,0,n/2,6)}T(-1.54,-.61,1.03,.93);for(let U=0;U<1;U++)v(3.98,.982+U*.092,-3.78,.396,.088,.48,s,[7613985,2572346,f,8274468][U],.016,U*.113);for(let U of[-1,1]){v(3.17+U*.161,.954,-3.42,.31,.046,.432,a,15390384,.008,0,U*.062);for(let R=0;R<10;R++)v(3.17+U*.161,.988,-3.57+R*.033,.172+t()*.059,.003,.006,a,f)}y(2.61,1.279,-3.65,.022,.028,.68,o,x),y(2.61,.97,-3.65,.114,.165,.075,o,x),v(2.61,1.57,-3.65,.674,.027,.034,o,x);for(let U of[-1,1]){let R=2.61+U*.27;y(R,1.21,-3.65,.144,.083,.056,o,x);for(let le of[-1,1])v(R+.053*le,1.4,-3.65,.008,.361,.008,o,x,0,0,le*.32)}let xe=z0({fallback:F,hoodIron:G,scene:i,software:e,piece:d,metal:o,iron:g,cyl:y,lit:l,box:v,halo:P,light:L,batches:m,streetStone:J,streetWood:ge}),de=new Je,be=[],Pe=[];for(let U=0;U<300;U++)be.push(t()*8-4,t()*3.5,t()*7-3.5),Pe.push(.85,.65,.31);de.setAttribute("position",new Oe(be,3)),de.setAttribute("color",new Oe(Pe,3));let we=new ei(de,new Gn({size:.023,map:h,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));i.add(we);let Ne=new Je,ue=new Oe(new Float32Array(135),3);return Ne.setAttribute("position",ue),i.add(new ei(Ne,new Gn({size:.016,color:16756039}))),U=>{W?.(U),M.update(U),V.value=U;let R=document.querySelector("#working:not(:has(.dawn))")?1:0;we.position.y=.13*Math.sin(U*.47);for(let le=0;le<45;le++){let Z=(U*(.5+.24*Math.cos(le))+le*.3351)%1;ue.setXYZ(le,Math.cos(le*74)*.79+.065*Math.sin(U*3+le),.86+Z*(1+R*.6),-2.78-.14*Math.sin(le))}ue.needsUpdate=!0,j.intensity=10.8+R*(4+3*Math.sin(U*10))+.64*Math.sin(12*U)+.42*Math.sin(18.4*U),j.intensity+=.88*Math.sin(6.3*U+Math.sin(4.9*U)),xe.value=j.intensity/8-1,E.value=j.intensity/9,ee.material.opacity=.56+.055*Math.sin(12*U)}}var es=["Refine","Smelt","Trade","Forge","Rest"],to="makers-practice-v1",H0="makers-intro-v1";function G0(i){let e=!1,t,n=0,r=!1,s=i.shop;function o(g){Reflect.deleteProperty(s,"lots"),Reflect.deleteProperty(s,"shift"),Object.assign(s,g.shop),Object.assign(i,g,{shop:s})}function a(){try{return JSON.parse(localStorage.getItem(to)||"null")}catch{return null}}function l(){try{return localStorage.setItem(to,JSON.stringify({career:i,stage:n})),sessionStorage.setItem(to,"playing"),!0}catch{return!1}}function c(){r=!0;try{localStorage.setItem(H0,"yes")}catch{}}function h(g=!1){if(e)return;let x=g&&a();t=structuredClone(i),e=!0,n=x?x.stage:0,o(x?x.career:{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1,shop:Ks()}),c(),l()}function u(){if(e){n<8&&l(),o(t),e=!1;try{sessionStorage.removeItem(to),n===8&&localStorage.removeItem(to)}catch{}}}try{r=!!localStorage.getItem(H0),sessionStorage.getItem(to)&&a()&&h(!0)}catch{}let f=[[0,"ref0","Make charcoal","Select the hardwood recipe. Watch the clock as you work. Each batch spends stamina, adds charcoal to your supplies and earns Smithing XP."],[1,"smelt0","Recover metal","Select the river watch relic. It leaves your inventory and gives you metal, experience and a new design."],[3,"openTools","Earn your first silver","Open Tools, make ten nails and sell the batch for 3 silver. This lesson grants Smithing 5. Exit when done. In career, keep batches in stock for orders."],[3,"stamp","Choose your signature","Select Choose your mark. Pick a symbol and trace the numbered points once. Future work will carry your signature."],[3,"craft","Finish your first piece","For this lesson only, borrow Smithing 100. Open the forge, choose all four parts and forge a sword. Choose Commission to inspect it."],[5,"inspect0","Inspect and deliver","Select Inspect to return to the finished piece. Choose a finish, then deliver it to Captain Mara."],[2,"buy0","Buy supplies","Buy four hardwood for 3 silver. Compare your stock and remaining balance before you buy."],[4,"sleep","End your shift","In career the bed also saves games. Rest advances wages and deadlines. This restores stamina and refreshes the free salvage at Trade."]];function p(){e&&(n===0&&s.stock[1]&&n++,n===1&&s.stock[4]>=2&&n++,n===2&&s.practice&&i.silver>=3&&(s.xp=Math.max(s.xp,50),n++),n===3&&i.signature&&n++,n===4&&(s.end=Math.max(4,s.end),s.xp=Math.max(1e3,s.xp)),n===4&&s.items.some(g=>g.id&&g.type===0)&&n++,n===5&&i.count&&n++,n===6&&s.stock[0]>=10&&n++,n===7&&s.day>1&&n++)}return{get active(){return e},get intro(){return!r},get resumable(){return a()?.stage<8},get stage(){return n},get task(){return f[n]},get total(){return f.length},start:h,leave:u,dismiss:c,save(){return p(),l()}}}var qd=[...es,"Guild poster","Market rates","Coffee & food","Display","Straw knight"],rh=[[-3.23,1.45,-3.52,-3.22,-2.13],[0,1.85,-3.1,0,-1.62],[3.28,1.55,-3.62,3.28,-2.18],[-1.74,1.32,.46,-1.72,1.85],[4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12],pn],Kb=[[-4.33,-3.07,6,7],[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],[-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],[-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],[-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]];function Yd(i,e){let t=Math.abs(i)<4.56&&e>-3.78&&e<3.95,n=Math.abs(i)<1.2&&e>=3.9&&e<4.85,r=Math.abs(i)<7.26&&e>4.63&&e<11.22;return(t||n||r)&&!Kb.some(([s,o,a,l])=>i>s-.22&&i<o+.22&&e>a-.22&&e<l+.22)}function jb(i,e,t,n){let s=[{x:i,z:e,prev:null}],o=new Set;for(let a=0;a<s.length;a++){let l=s[a];if(Math.hypot(l.x-t,l.z-n)<.15){let c=[{x:t,z:n}];for(let h=l;h.prev;h=h.prev)c.push(h);return c.reverse()}for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=l.x+.16*c,f=l.z+.16*h,p=Math.round(u/.16)*100+Math.round(f/.16);!o.has(p)&&Yd(u,f)&&(o.add(p),s.push({x:u,z:f,prev:l}))}}return[]}function W0(i,e,t,n,r,s,o,a,l,c){i.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips">WASD to walk &nbsp; \xB7 &nbsp; Drag to look &nbsp; \xB7 &nbsp; E to interact &nbsp; \xB7 &nbsp; H to hide labels</div>';let h=D=>document.getElementById(D),u=h("walkCanvas"),f=h("use"),p=h("stick"),g=qd.map((D,H)=>{let q=document.createElement("button");return q.className="pin",q.id="walk"+H,q.textContent=D,q.onclick=()=>ne(H),h("places").append(q),q}),x,m,d,v,y,_,A,T=document.getElementById("scene").getContext("webgl2"),P=T?.getExtension("WEBGL_debug_renderer_info"),L=kc(),M=!1,b,E=P&&/swiftshader|llvmpipe|software/i.test(T.getParameter(P.UNMASKED_RENDERER_WEBGL)),N=L==="low"||L==="auto"&&E,I=new k(-1.48,1.59,10.43),F=new k,G=0,z=-.202,W=-.058,V=0,j=0,ee=0,te=-1,me=[],ge=-1,J=0,re=0,xe=null,de=!1,be=!0,Pe=new Set,we=(D,H,q)=>Math.min(q,Math.max(H,D)),Ne=A0(s);function ue(){de&&t()&&Ne.start()}document.addEventListener("pointerdown",ue),document.addEventListener("keydown",ue),h("sound").addEventListener("click",()=>{ue(),Ne.volume()});function U(){if(!d||!u.clientWidth)return;let D=u.clientWidth,H=u.clientHeight;m.aspect=D/H,m.fov=we(89-17*D/H,56,82),m.updateProjectionMatrix(),d.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((N?61e4:M?33e5:165e4)/(D*H)))),d.setSize(D,H,!1),be=!0}function R(){x=new Ar,x.background=new Ue(2365713),x.fog=new Tr(3154204,.037),m=new Rt(64,1,.038,78),d=new Gs({canvas:u,antialias:!N,powerPreference:"high-performance"});let D=d.extensions.has("EXT_color_buffer_float");M=!!(D&&!N&&(L==="high"||L==="auto"&&!matchMedia("(pointer: coarse)").matches)),D&&!N&&(x.environment=Am(d),x.environmentIntensity=.22),b=M?Em(d,m):H=>d.render(H,m),v=V0(x,N),v0(x),y=g0(x),_=x0(x,o,a),A=T0(x,m,i,o,a,l,Ne.trial,c),new ResizeObserver(U).observe(u),U()}function le(){Pe.clear(),me=[],ge=-1,xe=null,J=re=0,p.firstElementChild.style.transform=""}let Z;function ne(D,H=void 0){if(!de)return;r(),le(),ge=D,Z=H;let[,,,q,K]=rh[D];me=jb(I.x,I.z,q,K),me.length||(ge=-1,be=!0)}function Q(D){if(le(),document.pointerLockElement===u&&document.exitPointerLock(),D===9){if(!l())return;I.set(pn[3],1.59,pn[4]),z=0,W=-.18,be=!0,A.enter(Z),Z=void 0;return}e(D>=5?D+4:D)}function O(D,H){!de||n()||(me=[],ge=-1,z-=D*.0036,W=we(W-H*.0036,-1.24,1.27),be=!0)}function B(){te!==-1?Q(te):f.dataset.station&&ne(+f.dataset.station)}f.onclick=B;function w(){te=-1;let D=1/0,H=u.clientWidth,q=u.clientHeight;for(let ae=0;ae<rh.length;ae++){let[fe,Se,Fe]=rh[ae],ce=Math.hypot(fe-I.x,Fe-I.z);F.set(fe,Se,Fe).project(m);let Te=ce<2.18,Ce=Math.abs(F.x)+ce*.13;if(ae===9&&!l()){g[ae].hidden=!0;continue}Te&&F.z<1&&Math.abs(F.x)<1.18&&Ce<D&&(te=ae,D=Ce);let _e=g[ae];_e.hidden=I.z>5&&ae!==0&&ae!==1&&ae!==9||ae===9&&(I.z<4.6||!l())||F.z>1||F.z<0||Math.abs(F.x)>.94||F.y>.84||F.y<-.88||ge>=0,_e.hidden||(_e.style.left=we((F.x+1)*H/2,48,H-48)+"px",_e.style.top=we((1-F.y)*q/2,70,q-96)+"px")}te>=0&&(g[te].hidden=!0);let K=g.filter(ae=>!ae.hidden);for(let ae=0;ae<K.length;ae++)for(let fe=0;fe<ae;fe++){let Se=K[ae],Fe=K[fe];Math.abs(parseFloat(Se.style.left)-parseFloat(Fe.style.left))<106&&Math.abs(parseFloat(Se.style.top)-parseFloat(Fe.style.top))<43&&(Se.style.top=parseFloat(Fe.style.top)+46+"px")}f.hidden=ge<0&&te<0,f.hidden||(f.textContent=ge>=0?"Walking to "+qd[ge]+"\u2026":"E  \xB7  "+qd[te]),f.disabled=ge>=0}function S(D){if(!de)return;if(j=requestAnimationFrame(S),!t()){le(),Ne.volume(),be=!0,V=D;return}let H=Math.max(0,Math.min(me.length?.42:.12,(D-V)/1e3));V=D;let q=Ce=>Number(Pe.has(Ce)),K=q("d")-q("a")+J,ae=q("s")-q("w")+re,fe=I.x,Se=I.z,Fe=!1,ce=-1;if(N&&!A.active&&!be&&!me.length&&!Pe.size&&!J&&!re&&D-G<(n()?800:160))return;if(G=D,A.active){K+=q("arrowright")-q("arrowleft"),ae+=q("arrowdown")-q("arrowup");let Ce=H*(Pe.has("shift")?2.15:1.35)/Math.max(1,Math.hypot(K,ae)),_e=we(Math.hypot(I.x-pn[0],I.z-pn[2])+ae*Ce,1.41,3.25);z=we(z+K*Ce/_e,-.78,.78),I.x=pn[0]+_e*Math.sin(z),I.z=pn[2]+_e*Math.cos(z),W=-Math.atan2(.29,_e),Fe=!!(K||ae)}else if(!n()){let Ce=q("arrowright")-q("arrowleft"),_e=q("arrowdown")-q("arrowup");if((Ce||_e)&&O(Ce*H*500,_e*H*400),me.length){let ye=H*3.55;for(;me.length&&ye>0;){let Me=me[0],oe=Math.hypot(Me.x-I.x,Me.z-I.z);oe<=ye?(I.x=Me.x,I.z=Me.z,ye-=oe,me.shift()):(I.x+=(Me.x-I.x)*ye/oe,I.z+=(Me.z-I.z)*ye/oe,ye=0)}let[He,Be,st]=rh[ge],X=Math.atan2(I.x-He,I.z-st)-z;z+=Math.atan2(Math.sin(X),Math.cos(X))*Math.min(1,H*7),W+=(-.21-W)*Math.min(1,H*6),Fe=!0,me.length||(ce=ge,z=Math.atan2(I.x-He,I.z-st),W=[5,6].includes(ce)?.1:ce===7?-.4:ce===8?-.04:-.26)}else if(K||ae){let ye=H*(Pe.has("shift")?3.8:2.35)/Math.max(1,Math.hypot(K,ae)),He=I.x+(K*Math.cos(z)+ae*Math.sin(z))*ye,Be=I.z+(ae*Math.cos(z)-K*Math.sin(z))*ye;Yd(He,I.z)&&(I.x=He),Yd(I.x,Be)&&(I.z=Be),Fe=!0}}let Te=Math.hypot(I.x-fe,I.z-Se);Fe&&(ee+=Te*7.8),m.position.copy(I),m.position.y+=Te?.012*Math.sin(ee):0,m.rotation.set(W,z,0,"YXZ"),m.updateMatrixWorld(),(Fe||be||ce>=0)&&(w(),be=!1),ce>=0&&(Q(ce),be=!0),Ne.update(Math.hypot(I.x,I.z+3.2),Te,I.x,I.z,z),v(D*.001),y(D*.001),A.update(D),b(x)}return document.addEventListener("keydown",D=>{if(document.getElementById("working")||!de||!t()||D.altKey||D.ctrlKey||D.metaKey)return;let H=D.key.toLowerCase();if(A.active){H==="escape"&&(le(),A.leave(),be=!0),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(H)&&(D.preventDefault(),Pe.add(H));let q=[" ","r","f"].indexOf(H);q>=0&&(D.preventDefault(),D.repeat||A.swing(q));return}if(H==="h"&&!D.repeat&&!n()){i.classList.toggle("quiet");return}if(H==="j"&&!n()&&!D.repeat){Q(-1);return}if(H==="escape"){le(),r();return}n()||["INPUT","SELECT"].includes(D.target.tagName)||(H==="e"&&!D.repeat&&ge<0&&te>=0&&B(),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(H)&&(D.preventDefault(),Pe.add(H),ge=-1,me=[],be=!0))}),window.addEventListener("keyup",D=>Pe.delete(D.key.toLowerCase())),window.addEventListener("blur",le),u.oncontextmenu=D=>{A.active&&D.preventDefault()},u.onpointerdown=D=>{if(A.active){A.swing(D.button===2?1:D.button===1?2:0);return}if(n()){r();return}u.focus(),u.setPointerCapture(D.pointerId),xe={id:D.pointerId,x:D.clientX,y:D.clientY}},u.onpointermove=D=>{xe?.id!==D.pointerId||document.pointerLockElement===u||(O(D.clientX-xe.x,D.clientY-xe.y),xe.x=D.clientX,xe.y=D.clientY)},u.onlostpointercapture=()=>xe=null,u.ondblclick=()=>{!A.active&&!n()&&u.requestPointerLock?.()?.catch?.(()=>{})},document.addEventListener("mousemove",D=>{document.pointerLockElement===u&&O(D.movementX,D.movementY)}),p.onpointerdown=D=>{p.setPointerCapture(D.pointerId),me=[],ge=-1,p.onpointermove(D)},p.onpointermove=D=>{if(!p.hasPointerCapture(D.pointerId))return;let H=p.getBoundingClientRect(),q=D.clientX-H.left-H.width/2,K=D.clientY-H.top-H.height/2,ae=Math.max(28,Math.hypot(q,K));J=q/ae,re=K/ae,p.firstElementChild.style.transform="translate("+J*27+"px,"+re*27+"px)"},p.onlostpointercapture=()=>{J=re=0,p.firstElementChild.style.transform=""},{go:ne,exhibit(D){_?.(D)},set(D){A?.leave(),le(),Ne.volume(),cancelAnimationFrame(j),de=D,D?(d||R(),U(),be=!0,V=performance.now(),j=requestAnimationFrame(S)):document.pointerLockElement===u&&document.exitPointerLock()},pause(){A?.leave(),document.pointerLockElement===u&&document.exitPointerLock(),le(),be=!0}}}function X0(i,e,t,n,r,s,o,a,l,c,h,u){let f=O=>document.getElementById(O),p=f("desk"),g=f("shop"),x=document.querySelector("main"),m=-1,d="",v=!1,y=()=>!g.hidden&&!document.querySelector("dialog[open]:not(#working)"),_=W0(f("world"),I,y,()=>v,T,l,yt,Ys,()=>c.active?null:e,t);function A(O){_.go(O)}function T(){v=!1,g.classList.remove("reading"),_.pause()}f("log").onclick=()=>v?T():I(),new MutationObserver(()=>{g.hidden&&_.set(!1)}).observe(g,{attributes:!0,attributeFilter:["hidden"]});function P(){if(!c.task)return;let O=c.task[0];O===5?I(5):A(O)}function L(){let O=f("lesson");if(O.hidden=!c.active,p.querySelectorAll(".target").forEach(ae=>ae.classList.remove("target")),!c.active)return;if(!c.task){let ae="<small>TRAINING COMPLETE</small><p>You delivered Last Crossing, bought supplies and rested. Your practice balance is "+i.silver+' silver.</p><button class="primary finishLesson">Return to career</button>';O.innerHTML=ae,f("advice").innerHTML=ae,document.querySelectorAll(".finishLesson").forEach(fe=>fe.onclick=h);return}let[B,w,S,D]=c.task,H=B===5?"Inventory":es[B],q="<small>FIRST SHIFT \xB7 "+(c.stage+1)+" / "+c.total+"</small>",K='<button class="route">'+(B===5?"Open ":"Walk to ")+H+" \u2192</button>";O.innerHTML=q+"<strong>"+S+"</strong>"+K,f("advice").innerHTML=q+"<p>"+(m===B?D:"Next, "+S.toLowerCase()+".")+"</p>"+(m===B?"":K),document.querySelectorAll(".route").forEach(ae=>ae.onclick=P),p.querySelectorAll(".action,.primary,select,.row button").forEach(ae=>{ae.id!==w&&!ae.closest(".deskNav")&&!ae.id.startsWith("visit")&&(ae.disabled=!0)}),m===B&&f(w)&&(f(w).classList.add("target"),(w==="stamp"||w==="craft")&&f("designInfo")&&(f("designInfo").open=!1))}let M=new Map;function b(O,B,w=!0,S="",D="action"){let H="act"+M.size;return M.set(H,B),`<button data-act="${H}" ${S?'id="'+S+'"':""} class="${D}" ${w?"":"disabled"}>${O}</button>`}let E=(O,B,w="")=>b(O,B,!0,w,"link"),N=1;function I(O=-1){N=1,_.pause(),v=!0,g.classList.add("reading"),m=O,d="",ne(),p.scrollTop=0}function F(O){O&&(d=O,t(),n(330+Qe(e)*2),ne(),p.scrollTop=0)}function G(){return'<hr><small>SUPPLIES</small><div class="bag">'+zt.map((O,B)=>`<span><b>${e.stock[B]}</b> ${O}<div class="by">${ci(Pn(e)[B])}</div></span>`).join("")+"</div>"}function z(){return e.stamina<10?[4,"Rest at the cot to recover stamina."]:e.stock[1]?!e.practice&&!e.stock[2]?[2,"Collect ore at the counter for your practice batch."]:e.practice?!Yr(e)||e.stock[4]<2?e.items.length?[1,"Smelt a spare weapon for metal and designs."]:!e.stock[2]&&e.stock[3]<2?[2,"Collect iron ore at the counter."]:[0,"Refine ore and crude iron for more practice."]:Qe(e)<10?[0,"Refine supplies to reach Smithing 10 for your first dagger."]:e.stamina<Kr?[4,"Rest before starting a new piece."]:[3,"Visit the forge. Your highest available family depends on Smithing."]:[3,"Choose Forge \u2192 Tools and make a batch of nails."]:e.stock[0]>=2?[0,"Refine hardwood into charcoal."]:[2,"Collect hardwood from the trading counter."]}function W(){let[O,B]=z();return"<p>"+B+"</p>"+b("Walk to "+es[O]+" \u2192",()=>A(O),!0,"next")}function V(){let O=o();return(c.active?"":'<div class="milestone">'+Zc(e)+"<br>Renown "+e.shift.rep+" \xB7 "+Sa(e)+"</div>"+b(Qe(e)<30&&!Bi(e).length?"Visitors arrive at Smithing 30":"Village orders \xB7 "+Bi(e).length,()=>I(8),!0,"orders")+b("Production & staff",()=>I(7),!0,"staff"))+(c.active?"":'<div class="two">'+b("Guild poster",()=>A(5),!0,"visitPoster")+b("Market rates",()=>A(6),!0,"visitMarket")+b("Coffee & food",()=>A(7),!0,"visitFood")+b("Display",()=>A(8),!0,"visitDisplay")+"</div>"+b("Yard \xB7 Straw knight",()=>A(9),!0,"visitKnight"))+"<small>RIVER GATE \xB7 DAY "+e.day+"</small><h1>The smithy</h1>"+(O.locked?"<p>Next patron at "+O.required+" renown</p>":Yr(e)?"<p>Commission \xB7 "+O.title+'</p><div class="by">'+O.client+" awaits a sword \xB7 Smithing 100.</div>":'<p>Earn your place at the anvil before taking a commission.</p><div class="by">'+(e.practice?"\u2713":"\u25C7")+" Make nails &nbsp; \xB7 &nbsp; "+Math.min(5,Qe(e))+" / 5 Smithing</div>")+"<hr><small>NEXT STEP</small>"+W()+('<hr><small>WALK TO</small><div class="two">'+es.map((B,w)=>b(B,()=>A(w),!0,"visit"+w)).join("")+"</div>")+G()}function j(){return'<div class="by">Smithing '+Qe(e)+" \xB7 "+e.stamina+" stamina</div>"}let ee=(O,B,w)=>wa(e,O,B,n,w),te=_0(i,b,F,I,ee,()=>A(3));function me(){if(!y()||qn||c.active||Qe(e)<30||document.hidden)return;let O=e.shift,B=Bi(e).find(H=>!H.due&&!H.seen);if(!B||O.visitDay===e.day)return;_.pause();let w=document.createElement("dialog");w.id="visitor";let S={},D=(H,q,K,ae)=>(S[ae]=q,'<button id="'+ae+'" class="'+(ae.startsWith("accept")?"primary":"sub")+'">'+H+"</button>");w.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+te.orders(B,D)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(w),w.onclose=()=>w.remove(),w.onclick=H=>{let q=H.target.id;(q==="later"||S[q])&&(w.close(),w.remove(),S[q]&&(I(8),S[q]()))},w.showModal(),B.seen=!0,O.visitDay=e.day,t(),n(580)}function ge(){return"<p>One serving of each per day. Stamina stops at 100.</p>"+od.map((O,B)=>{let w=e.shift.meals?.[B]===e.day;return b(O.name+" \xB7 "+O.price+' silver<div class="by">'+(w?"Back tomorrow":"+"+O.gain+" stamina")+"</div>",()=>F(l0(i,B)),!w&&e.stamina<100&&i.silver>=O.price,"meal"+B)}).join("")+b("Return to work",T)}function J(){return[!1,!0].map(O=>"<small>"+(O?"Dagger table":"Wall rack")+"</small>"+(Qc(e.items,O).map(B=>'<p class="stockLine">'+u.image(B)+B.name+" \xB7 #"+B.id+" \xB7 "+B.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+b("Inspect stock",()=>u.open(!1,!0))}let re=performance.now(),xe=0;function de(){f("log").textContent="Day "+e.day+" \xB7 "+js(e)+" \xB7 Journal",f("world").style.filter="brightness("+(e.shift.minute<360||e.shift.minute>=1260?.57:e.shift.minute>=1020?.8:1)+")",f("deskTime")&&(f("deskTime").textContent="D"+e.day+" \xB7 "+js(e).slice(0,5)),f("queue")&&(f("queue").textContent=dd(e))}setInterval(()=>{let O=performance.now(),B=(O-re)/1e3;re=O;let w=Qt(e);if(i.loading||me(),i.loading||document.querySelector("#working .dawn")||document.hidden||qn!==e&&!w.queue.length)return;let S=w.queue.length,D=e.day;if(Kc(i,B),(D!==e.day||S!==w.queue.length||O-xe>1e3)&&(xe=O,t(),g.hidden&&(D!==e.day||S!==w.queue.length)&&u.refresh(),!g.hidden&&(D!==e.day||S!==w.queue.length))){let H=p.querySelector(".scrollDesk")?.scrollTop||0;ne(),p.querySelector(".scrollDesk").scrollTop=H}de()},200),window.addEventListener("pagehide",()=>{!i.loading&&e.shift?.queue.length&&t()});function be(){return c.active?"":'<small>Batch size</small><div class="row">'+Array.from({length:10},(O,B)=>b((N===B+1?"\u25C6":"")+(B+1),()=>{N=B+1,ne()},!0,"batch"+(B+1),"link")).join("")+"</div>"}function Pe(){return j()+be()+rd(e).map(([[O,B],[w,S],D],H)=>{let q=_a(e,10)*N,K=ui(e,H?H<4?3.5:5:2.5)*N,ae=$r(e)>=D&&e.stock[O]>=B*N&&(!H||e.stock[1]>=N)&&qc(e)>=q;return b(B*N+" "+zt[O]+" \u2192 "+S*N+" "+zt[w]+(H===7?" + "+N+" crude iron":"")+'<div class="by">'+($r(e)<D?"Requires Smithing "+D:(H?N+" charcoal \xB7 ":"")+q+" stamina \xB7 "+K.toFixed(1)+"s")+"</div>",()=>ee("Refining "+zt[w],K,()=>{let fe=[],Se=e.xp;for(let Fe=0;Fe<N;Fe++){let ce=Fi(Qe(e),D).q;if(!n0(e,H))break;or(e,w,S,ce),H===7&&or(e,3,1,ce),fe.push(ce)}F(ci(fe)+" \xB7 +"+(e.xp-Se)+" XP \xB7 "+S*fe.length+" "+zt[w])}),ae,"ref"+H)}).join("")+G()}function we(){return j()+be()+"<p>Choose the first piece. The batch consumes the listed pieces in order.</p>"+(e.items.map((O,B)=>{let w=e.items.slice(B,B+N),S=w.reduce((H,q)=>H+ui(e,3+q.tier*.55),0),D=_a(e,16)*N;return b(w.map(H=>H.name+(H.id?" #"+H.id:"")).join(" + ")+'<div class="by">'+N+" charcoal \xB7 "+D+" stamina \xB7 "+S.toFixed(1)+"s</div>",()=>ee("Salvage \xB7 "+O.name,S,()=>{let H=[],q=[];for(let K of w){let ae=Fi(Qe(e),K.tier*5).q,fe=i0(e,B);if(!fe)break;H.push(ae),q.push(fe),or(e,K.id?3+K.tier:Math.max(4,K.tier+2),2,ae)}F(ci(H)+" \xB7 "+q.join(" / "))}),w.length===N&&e.stock[1]>=N&&qc(e)>=D,"smelt"+B)}).join("")||"<p>No salvage. Visit Trade.</p>")+G()}function Ne(O){let B=i.silver-O;return B<0?-B+" silver short":B+" silver left"}function ue(){return(!c.active&&!e.shift.tools?b("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{i.silver-=45,e.shift.tools=!0,F("Bench improved")},i.silver>=45):"")+(c.active?"":b("Sell from stock \u2192",()=>u.open(!1,!0),!0,"tradeStudio"))+b("Collect salvage \xB7 Free daily",()=>{let O=(e.day-1)%Jt.length,B=Math.min(5,2+Math.floor(Qe(e)/20));e.items.push({type:O,tier:B,name:"Salvaged "+Jt[O]}),e.stock[0]+=4,e.stock[2]+=2,e.lootDay=e.day,F("+4 hardwood \xB7 +2 ore \xB7 "+Jt[O])},e.lootDay!==e.day,"loot")+[0,2,1].map(O=>{let B=[3,5,4][O];return b("Buy 4 "+zt[O]+" \xB7 "+B+' silver<div class="by">'+e.stock[O]+" in stock \xB7 "+Ne(B)+"</div>",()=>{i.silver-=B,c.active||Kc(i,1),e.stock[O]+=4,F("Bought 4 "+zt[O]+" \xB7 \u2212"+B+" silver")},i.silver>=B,"buy"+O)}).join("")+(e.helper?"<p>Mira \xB7 "+e.energy+" stamina</p>":b('Hire Mira \xB7 30 silver<div class="by">'+Ne(30)+"</div>",()=>{i.silver-=30,e.helper=!0,F("Mira hired \xB7 Open Production to assign work")},i.silver>=30,"hire"))+G()}function U(){if(c.active&&i.signature)return b("Open the forge \xB7 choose four parts",()=>u.open(!1),!0,"craft","primary");let O=c.active?"":b("Open forge \u2192",()=>u.open(!1),!0,"forgeStudio","primary"),B=b("Tools \xB7 Nails & horseshoes",()=>u.open(!1,!1,0),!0,"openTools")+(c.active?"":b("Production & staff",()=>I(7)));return Yr(e)?(i.signature?"":b("Choose your mark",s,!0,"stamp","primary"))+O+B+G():O+B+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"+G()}function R(){return c.active?"<p>Sleep until morning. Restore both workers to 100 stamina and refresh salvage.</p>"+b("Rest until day "+(e.day+1),()=>ee("Until morning",3,()=>{e.day++,e.shift.minute=420,e.stamina=e.energy=100,F("A new day \xB7 Stamina restored")}),!0,"sleep","primary")+G():te.bed()}function le(){return(c.active?"":b(e.shift.goods[0]+" nails \xB7 "+e.shift.goods[1]+" horseshoes \u2192",()=>I(7)))+(c.active?"":b("Browse stock in 3D \u2192",()=>u.open(!1,!0),!0,"stockStudio","primary"))+(e.items.map((O,B)=>'<p class="stockLine">'+(c.active?"":u.image(O))+O.name+" \xB7 Tier "+O.tier+(O.id&&O.parts&&!c.active?" \xB7 #"+O.id+' <b class="testStatus">'+Vc(O)+"</b>":"")+(O.id===e.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(O.id&&O.parts&&!c.active?E($s(O)===3?"Practice":$s(O)?"Continue test":"Test",()=>_.go(9,O.id),"testPiece"+O.id):"")+(O.id&&!O.type?E("Inspect",()=>r(O),"inspect"+B):"")+(O.id?E(O.id===e.equipped?"Unequip":"Equip",()=>{e.equipped=e.equipped===O.id?null:O.id,F("Loadout updated")}):"")+E("Sell \xB7 "+(O.value||5),()=>{Zr(e,B),i.silver+=O.value||5,F("Sold "+O.name)},"sell"+B)+E("Smelt \u2192",()=>A(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")+G()}function Z(){return"<p>"+Zc(e)+"</p><p>Endurance "+e.end+" \xB7 +"+e.end*10+"% XP<br>Learning limit "+Xc(e)+" \xB7 "+e.xp+" XP</p>"+b("Raise Endurance \xB7 "+id(e)+" points",()=>{e.end++,F("Learning limit raised")},id(e)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'+t0.map(([O,B,w])=>"<p>"+(Qe(e)>=O?"\u2713 ":"")+O+" \xB7 "+B+'</p><div class="by">'+w+"</div>").join("")+(e.helper?"<p>Mira \xB7 Smithing "+Math.floor(e.helperXP/10)+" \xB7 "+e.energy+" stamina</p>":"")}function ne(){M.clear(),Qt(e),de(),g.hidden||_.exhibit(e.items),g.dataset.station=String(m),f("meters").innerHTML=E("Smithing "+Qe(e)+" \u203A",()=>I(6),"skills")+'<span>Stamina <span class="bar"><div style="width:'+e.stamina+'%"></div></span>'+e.stamina+"</span><span>"+i.silver+" silver</span>"+E("Inventory ("+e.items.length+")",()=>I(5),"bag");let O='<div id="funds"><b id="balance">'+i.silver+" silver</b><span>"+e.stamina+' stamina</span><span id="deskTime">D'+e.day+" \xB7 "+js(e).slice(0,5)+"</span>"+b("\xD7 Close",T,!0,"shut","link")+"</div>",B=m<0?"":"<small>DAY "+e.day+" \xB7 SMITHING "+Qe(e)+" \xB7 "+e.xp+" XP</small><h1>"+[...es,"Inventory","Perks","Production","Village orders","Guild poster","Market rates","Coffee & food","Finest stock"][m]+"</h1>",w=m<0?V():[Pe,we,ue,U,R,le,Z,te.staff,te.orders,()=>'<img style="width:100%" src="'+ud+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+cd+'" alt="Market rates by quality in silver">',ge,J][m](),S='<div class="resources">'+zt.map((D,H)=>'<span title="'+D+" \xB7 "+ci(Pn(e)[H])+'">'+Qs(H)+e.stock[H]+"</span>").join("")+"</div>";f("purse")?.remove(),g.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Qe(e)<30?"Visitors at Smithing 30 \xB7 "+Qe(e)+" / 30":Zc(e))+"</div>"+S+"</div>"),p.innerHTML=O+S+'<div class="scrollDesk"><div class="row deskNav">'+E("Overview",()=>I())+E("Inventory",()=>I(5))+E("Perks",()=>I(6))+(i.signature&&!c.active?E("Mark",s):"")+"</div><hr>"+B+(a()?"":"<p>Session only \xB7 Storage unavailable</p>")+(d?'<div role="status" id="notice">'+d+"</div>":"")+'<div id="advice"></div>'+(m>=0&&m<=3&&(m===3?e.stamina:qc(e))<Kr?b("Low stamina \xB7 Walk to rest",()=>A(4)):"")+w+"</div>",document.querySelectorAll("#shop [data-act]").forEach(D=>D.onclick=M.get(D.dataset.act)),L()}function Q(O=!1){let B=g.hidden;g.hidden=!1,x.hidden=!0,d="",T(),_.set(!0),O&&(m=-1),B&&m>=0&&!(c.active&&c.stage>=6)?I(m):ne()}return Q}var ke=i=>document.getElementById(i),Un=ke("scene"),Nn=ke("panel"),Hi=document.querySelector("dialog"),q0=document.querySelector("article"),Zd=new Ar,sh=new _n(-6,6,4,-4,.1,1e4);sh.position.z=5e3;Zd.add(yt);var lh=new Gs({canvas:Un,alpha:!0,antialias:!0});lh.setPixelRatio(Math.min(devicePixelRatio,2));var Zn=1,ch=.095,hh=0,di,bn,Y0,ts,Kd=0,ro=0,ns=0,$0=0,io=new Map;function hr(){yt.rotation.set(ch,hh,Y0,"ZYX"),yt.scale.setScalar(ts*Zn);let i=new k(Kd,0,0).applyQuaternion(yt.quaternion).multiplyScalar(-ts*Zn);yt.position.set(i.x+ro,i.y+ns+bn*.015,0),lh.render(Zd,sh),ke("zoom").textContent=Math.round(Zn*100)+"%",ke("hint").textContent=Zn>1?"Drag to pan":"Drag to rotate"}function uh(i,e){Zn=e,Kd=i,ro=ns=hh=0,ch=.095,hr()}function fi(){Bc.value=0,ke("light").value=0,uh(0,1)}function jd(){if(!Un.clientWidth)return;di=Un.clientWidth,bn=Un.clientHeight;let i=!ke("atelier").hidden&&!ke("heat"),e=i&&[1,2,4].includes($0),t=i?Math.max(0,bn-(e?185:155))*(e?.43:.72):bn*.59,n=e?Math.min(di*.78,Math.max(bn-110,80)*2.35):di*.83;Y0=-Math.atan2(t,n),ts=Math.hypot(t,n)/10,lh.setSize(di,bn,!1),Object.assign(sh,{left:-di/2,right:di/2,top:bn/2,bottom:-bn/2}),sh.updateProjectionMatrix(),hr()}new ResizeObserver(jd).observe(Un);function Na(i,e=di/2,t=bn*.485){let n=Math.max(1,Math.min(10,Zn*i));ro=(ro-e+di/2)*n/Zn+e-di/2,ns=(ns+t-bn*.485)*n/Zn-t+bn*.485,Zn=n,n===1&&(Kd=ro=ns=0),hr()}ke("minus").onclick=()=>Na(.8);ke("plus").onclick=()=>Na(1.25);ke("reset").onclick=fi;ke("blade").onclick=()=>uh(1.1,2.55);ke("hilt").onclick=()=>{let i=Math.min(2.4,(bn-165)/ts/3.38,di/ts/4.35);uh(-3.21,i),ns=.39*ts*i,hr()};ke("seal").onclick=()=>uh(-4.7,Math.min(7,bn/ts*.88));ke("light").oninput=i=>{Bc.value=i.target.value*.016,hr()};Un.onwheel=i=>{i.preventDefault(),Na(Math.exp(-i.deltaY*.0016),i.offsetX,i.offsetY)};Un.ondblclick=i=>Zn>1?fi():Na(3,i.offsetX,i.offsetY);Un.onpointerdown=i=>{Un.setPointerCapture(i.pointerId),io.set(i.pointerId,i)};Un.onlostpointercapture=i=>io.delete(i.pointerId);Un.onpointermove=i=>{let e=io.get(i.pointerId);if(!e)return;io.set(i.pointerId,i);let t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(io.size===2){let r=[...io.values()].find(o=>o!==i),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));Na(s(i)/s(e),(r.offsetX+i.offsetX)/2,(r.offsetY+i.offsetY)/2)}else Zn>1&&!i.shiftKey?(ro+=t,ns-=n):(ch+=n*.014,hh+=t*.008);hr()};Un.onkeydown=i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),hh+=i.key==="ArrowRight"?.15:i.key==="ArrowLeft"?-.15:0,ch+=i.key==="ArrowUp"?.15:i.key==="ArrowDown"?-.15:0,hr())};var no,Da=!0;function ur(i=470){if(!Da||!window.AudioContext)return;no??=new AudioContext;let e=no.createOscillator(),t=no.createGain();e.frequency.value=i,e.connect(t),t.connect(no.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,no.currentTime+.7),e.start(),e.stop(no.currentTime+.71)}function Z0(){ke("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(Da?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}Z0();ke("sound").onclick=()=>{Da=!Da,Z0(),ur()};var La=["Moonsteel","Midnight","River mist"],Jb=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function dh(i){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+qs[i].join(" L")+'"/></svg>'}var K0="makers-career-v2",Ye={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1},so=!0;try{let i=localStorage.getItem(K0);i?(Ye=JSON.parse(i),!Ye.version&&!localStorage.getItem("makers-before-09")&&localStorage.setItem("makers-before-09",i)):Ye.archive=JSON.parse(localStorage.getItem("makers-v1")||"[]").map(({m:e,f:t,initials:n})=>({m:e,f:t,initials:n||""}))}catch{so=!1}function Ua(){if(Ye.version=12,It.active){so=It.save();return}try{localStorage.setItem(K0,JSON.stringify(Ye)),so=!0}catch{so=!1}}var Vi=()=>ju(Ye.skill),Jd=()=>Ju(Ye.count,Ye.skill,Ye.royal,Kn.shift?.rep??0),$d=i=>Xr[i.m]+(i.initials?" \xB7 "+i.initials:"");function ao(i){Ys(i.f,i.m,i.initials,i.wear??(gt?.wear||0),i.parts||gt?.parts),hr()}function lo(i){q0.innerHTML=i,Hi.showModal()}ke("close").onclick=()=>Hi.close();ke("bench").onclick=()=>oo();ke("help").onclick=()=>{lo(`<small>WORKSHOP GUIDE</small>
<p><label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label> <span id="graphicsStatus"></span></p><h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD, drag to look and press E near a station. Double-click for mouse look and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Select Training for a guided practice shift. Refine charcoal, smelt the spare weapons, then make nails at Forge. Reach Smithing 5 to create a weapon. Rest at the cot. Visit Trade for free salvage each day.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>Free Forge opens all five families in a separate save. Pick a part, compare styles and choose Forge. Stock lets you inspect or sell your pieces. In career play, visit Forge for the design gallery and Trade to sell. Progress is stored in this browser.</p>`);let i=ke("graphics");i.value=kc(),i.onchange=()=>{try{localStorage.setItem(Wu,i.value),ke("graphicsStatus").textContent="Applies on reload."}catch{ke("graphicsStatus").textContent="Storage unavailable."}}};function oh(){let i=Vi(),e=li[i+1];return`<button id="career"><span>${li[i].name} \u203A</span><span>${Ye.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(Ye.skill-li[i].skill)/(e.skill-li[i].skill):100}%"></div></div>
 <div class="by stats">${Ye.skill} guild points \xB7 ${e?e.skill-Ye.skill+" to "+e.name:"All marks unlocked"}</div>
 ${so?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function j0(){lo("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+Ye.skill+" guild points \xB7 "+Ye.count+" delivered \xB7 "+Ye.silver+" silver</p>"+li.map((i,e)=>`
 <div class="tier ${e>Vi()?"locked":""}"><div class="label">${i.name}<span>${i.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${i.marks.map(t=>dh(t)).join("")}</div></div>`).join("")+"<p>Deliver for 1 guild point or complete the guild trial for 2. The king\u2019s commission opens at Master after the royal steward\u2019s order.</p>")}function ah(){ke("career").onclick=j0}function ka(){if(!gt)return oo();if(!Ye.signature)return Qd();let i=Jd();if(i.locked){Nn.innerHTML=oh()+"<h1>"+gt.name+"</h1><p>Renown "+Kn.shift.rep+" / "+i.required+' \xB7 Complete village orders to unlock the next patron.</p><button class="primary" id="keepPiece">Keep in stock</button>',ke("keepPiece").onclick=oo,ah(),ao(gt);return}Nn.innerHTML=oh()+(It.active?'<div class="coach"><small>FIRST SHIFT \xB7 6 / 8</small><p>Drag to rotate and scroll or pinch to zoom. Choose River mist for the 5 silver bonus, then select Deliver.</p></div>':"")+`<small>${gt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(Ye.count+1).padStart(2,"0")}</small><h1>${i.title}</h1>
 <p>\u201C${i.brief}\u201D</p><div class="by">\u2014 ${i.client}</div>
 <div class="label">Finish<span>${La[Ye.finish]}</span></div><div class="row">${Jb.map((e,t)=>`<button title="${La[t]}" aria-pressed="${t===Ye.finish}" class="metal choice ${t===Ye.finish?"selected":""}" style="background:linear-gradient(130deg,${e})"></button>`).join("")}</div>
 <div class="by bonus">+5 silver for ${La[i.finish]}${i.finish===Ye.finish?" \u2713":""}</div>
 <button id="edit">${dh(gt.m)}<span>${$d(gt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${i.fee+(It.active?0:gt.value||0)+(i.finish===Ye.finish?5:0)} silver</button>
 <button id="trial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,ah(),Nn.querySelectorAll(".metal").forEach((e,t)=>e.onclick=()=>{Ye.finish=t,gt.f=t,Ua(),ur(),ka(),Nn.querySelectorAll(".metal")[t].focus()}),ke("edit").onclick=oo,ke("deliver").onclick=()=>J0(!1),ke("trial").hidden=It.active,ke("trial").onclick=eM,It.active&&(Ye.finish===i.finish?ke("deliver"):Nn.querySelectorAll(".metal")[i.finish]).classList.add("target"),ao({...gt,f:Ye.finish})}function Qd(){gt=null,ef(),fi();let i={...Ye.signature||{m:16,initials:""}},e=Vi(),t=li.slice(0,e+1).flatMap(r=>r.marks);Nn.innerHTML=oh()+(It.active?'<div class="coach"><small>FIRST SHIFT \xB7 4 / 8</small><p>Choose a symbol below. Select Set maker\u2019s mark, then trace the points or use the step button.</p></div>':"")+`<small>SMITH\u2019S SIGNATURE</small><h1>${Ye.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${Ye.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${Xr[r]}" class="choice">${dh(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${Ye.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${Ye.signature?"Keep current mark":"View skill unlocks"}</button>`,ah();function n(){ke("symbol").textContent=Xr[i.m],Nn.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===i.m),r.setAttribute("aria-pressed",String(t[s]===i.m))}),ao({...i,f:0,wear:Math.max(0,1-Qe(Kn)/28)})}Nn.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{i.m=t[s],ur(),n(),ke("seal").click()}),e&&(ke("letters").value=i.initials,ke("letters").oninput=r=>{i.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=i.initials,n(),ke("seal").click()}),ke("sign").onclick=()=>Qb(i),ke("cancel").onclick=Ye.signature?()=>{fi(),ka()}:j0,n()}ke("library").onclick=()=>{let i=Ye.archive;lo("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(i.length?i.map((e,t)=>`<button class="entry">${dh(e.m)}<div>${e.title||"Prototype"} \xB7 #${i.length-t}<div class="by">${La[e.f]} \xB7 ${$d(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>")),q0.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Hi.close(),gt=null,ef(),fi();let n=i[t];ao(n),Nn.innerHTML=`<small>COLLECTION \xB7 #${i.length-t}</small><h1>${n.title||"Prototype"}</h1><p>${n.client||"From your original workshop"}</p><div class="by">${n.quality||""}</div>
 <div class="divider"></div><p>${La[n.f]} \xB7 ${$d(n)}</p>${n.paid?`<p>${n.paid} silver \xB7 +${n.gain} guild points</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,ke("back").onclick=ke("bench").onclick})};function J0(i){let e=Vi(),t=Jd();if(t.locked||!gt||!Kn.items.includes(gt))return;Zr(Kn,Kn.items.indexOf(gt));let n=It.active?0:gt.value||0,r=Wm(Ye,i);It.active||Kn.shift.rep++,r.silver+=n,r.archive[0].paid+=n,r.archive[0]={...gt,...r.archive[0],m:gt.m,initials:gt.initials},Object.assign(Ye,r),gt=null,Ua(),ur(780);let s=Ye.archive[0];fi(),ao(s),Nn.innerHTML=oh()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${t.reply}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${s.paid} silver &nbsp; \xB7 &nbsp; +${s.gain} guild points</p>
 ${e<Vi()?`<button class="promotion" id="upgrade">Promoted to ${li[Vi()].name}<br><span>${li[Vi()].marks.length} new symbols \xB7 ${Vi()} initial${Vi()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,ah(),ke("upgrade")&&(ke("upgrade").onclick=Qd),ke("back").onclick=ka}function Qb(i){let e=qs[i.m],t=0;lo("<small>YOUR SIGNATURE</small><h2>"+Xr[i.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let n=ke("trace");function r(){n.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",ke("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(ur(350+t*45),++t<e.length)return r();Ye.signature={...i},Ua(),Hi.close(),fi(),ka()}ke("step").onclick=s,n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=n.getBoundingClientRect(),[c,h]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-h)<8&&s()}r()}function eM(){let i={...gt,f:Ye.finish};fi();let e=[i,{...i,m:(i.m+1)%Xr.length},{...i,f:(i.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}Nn.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=Nn.querySelectorAll(".choice"),n;t.forEach((r,s)=>r.onclick=()=>{n=s,t.forEach(o=>o.classList.toggle("selected",o===r)),ao(e[s]),ke("note").textContent=""}),ke("leave").onclick=ke("bench").onclick,t[0].click(),ke("pick").onclick=()=>{if(e[n]!==i){ur(170),ke("note").textContent="Look again. The "+(e[n].m===i.m?"finish":"mark")+" is different.";return}J0(!0)}}var Kn=Ye.shop??=Ks(),gt=null;function ef(){Fa.close(),ke("shop").hidden=!0,document.querySelector("main").hidden=!1,jd()}function Q0(i){gt=i,Ye.finish=i.f||0,ef(),fi(),ka()}Zs(Kn);var It=G0(Ye);Zs(Kn);var Fa=m0(Ye,Ua,i=>{$0=i.type,Ys(i.f||0,i.m??16,i.initials,i.wear||0,i.parts,i.type),jd()},(i,e)=>Gm(lh,Zd,i,e),oo,Q0,ur,fi,It);ke("free").onclick=()=>{gt=null,Fa.open()};var eg=X0(Ye,Kn,Ua,ur,Q0,Qd,Jd,()=>so,()=>Da,It,ng,Fa);function oo(){Fa.close(),gt=null,eg()}function tg(i,e=!1){Fa.close(),Hi.close(),gt=null,i?It.start(e):It.leave(),ke("learn").textContent=It.active?"End training":"Training",Zs(Kn),eg(!0)}function ng(){tg(!1)}function ig(){if(document.exitPointerLock?.(),It.active){lo('<small>FIRST SHIFT</small><h2>Leave training?</h2><p>Your career is unchanged. You can resume this practice shift from Training.</p><button class="primary" id="stay">Keep learning</button><button id="exitLesson" class="sub">Return to career</button>'),ke("stay").onclick=()=>Hi.close(),ke("exitLesson").onclick=ng;return}lo(`<small>RIVER GATE \xB7 TRAINING</small><h2>Your first shift</h2>
 <p>Captain Mara needs a retirement gift. Learn the shop, earn your first silver and deliver her order in eight guided steps.</p>
 <div class="basics"><b>Move</b><span>WASD or the touch stick</span><b>Look</b><span>Drag or swipe across the yard</span><b>Work</b><span>Press E nearby, or select a station to walk there.</span><b>Journal</b><span>Press J for routes to all five stations.</span></div>
 <p class="by">Practice has its own save. Your career and silver stay untouched.</p>
 <button class="primary" id="beginLesson">${It.resumable?"Resume training":"Start training"} \u2192</button>
 <button class="sub" id="trialForge">Free Forge \xB7 Try every design</button><button class="sub" id="skip">Go to my workshop</button>`),ke("beginLesson").onclick=()=>tg(!0,!0),ke("trialForge").onclick=()=>{Hi.close(),ke("free").click()},ke("skip").onclick=()=>{It.dismiss(),Hi.close()}}ke("learn").onclick=ig;ke("learn").textContent=It.active?"End training":"Training";Hi.addEventListener("close",()=>It.dismiss());oo();It.intro&&ig();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
