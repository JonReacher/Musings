(()=>{var ld=0,oh=1,cd=2;var ah=1,hd=2,Fn=3,ii=0,Ct=1,St=2,oi=0,Hi=1,Qi=2,lh=3,ch=4,ud=5,Mi=100,dd=101,fd=102,pd=103,md=104,gd=200,xd=201,vd=202,yd=203,Sa=204,wa=205,_d=206,bd=207,Md=208,Sd=209,wd=210,Td=211,Ed=212,Ad=213,Cd=214,ja=0,Qa=1,el=2,Wi=3,tl=4,nl=5,il=6,rl=7,go=0,Rd=1,Id=2,ai=0,Pd=1,Ld=2,Dd=3,Ud=4,Nd=5,kd=6,Fd=7;var hh=300,er=301,tr=302,sl=303,ol=304,xo=306,Nn=1e3,bi=1001,kr=1002,on=1003,Bd=1004;var vo=1005;var Tn=1006,al=1007;var Ci=1008;var Bn=1009,uh=1010,dh=1011,jr=1012,ll=1013,Ri=1014,On=1015,Qr=1016,cl=1017,hl=1018,es=1020,fh=35902,ph=1021,mh=1022,fn=1023,gh=1024,xh=1025,Fr=1026,ts=1027,vh=1028,ul=1029,yh=1030,dl=1031;var fl=1033,yo=33776,_o=33777,bo=33778,Mo=33779,pl=35840,ml=35841,gl=35842,xl=35843,vl=36196,yl=37492,_l=37496,bl=37808,Ml=37809,Sl=37810,wl=37811,Tl=37812,El=37813,Al=37814,Cl=37815,Rl=37816,Il=37817,Pl=37818,Ll=37819,Dl=37820,Ul=37821,So=36492,Nl=36494,kl=36495,_h=36283,Fl=36284,Bl=36285,Ol=36286;var Fs=2300,Ta=2301,Ma=2302,$c=2400,Zc=2401,Jc=2402;var Od=3200,zd=3201;var zl=0,Vd=1,li="",ht="srgb",Xi="srgb-linear",Bs="linear",lt="srgb";var Gi=7680;var Kc=519,Gd=512,Hd=513,Wd=514,bh=515,Xd=516,qd=517,Yd=518,$d=519,Ea=35044;var Mh="300 es",Dn=2e3,Os=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=1234567,Ds=Math.PI/180,Br=180/Math.PI;function Un(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Sh(i,e){return(i%e+e)%e}function tm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function nm(i,e,t){return i!==e?(t-i)/(e-i):0}function Us(i,e,t){return(1-t)*i+t*e}function im(i,e,t,n){return Us(i,e,1-Math.exp(-t*n))}function rm(i,e=1){return e-Math.abs(Sh(i,e*2)-e)}function sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function am(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lm(i,e){return i+Math.random()*(e-i)}function cm(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(Ru=i);let e=Ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function um(i){return i*Ds}function dm(i){return i*Br}function fm(i){return(i&i-1)===0&&i!==0}function pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),p=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wh={DEG2RAD:Ds,RAD2DEG:Br,generateUUID:Un,clamp:Ze,euclideanModulo:Sh,mapLinear:tm,inverseLerp:nm,lerp:Us,damp:im,pingpong:rm,smoothstep:sm,smootherstep:om,randInt:am,randFloat:lm,randFloatSpread:cm,seededRandom:hm,degToRad:um,radToDeg:dm,isPowerOfTwo:fm,ceilPowerOfTwo:pm,floorPowerOfTwo:mm,setQuaternionFromProperEuler:gm,normalize:ot,denormalize:wn},_e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],x=r[0],m=r[3],d=r[6],b=r[1],v=r[4],_=r[7],C=r[2],T=r[5],R=r[8];return s[0]=o*x+a*b+l*C,s[3]=o*m+a*v+l*T,s[6]=o*d+a*_+l*R,s[1]=c*x+h*b+u*C,s[4]=c*m+h*v+u*T,s[7]=c*d+h*_+u*R,s[2]=p*x+f*b+g*C,s[5]=p*m+f*v+g*T,s[8]=p*d+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*s,f=c*s-o*l,g=t*u+n*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=p*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new We;function Th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=Or("canvas");return i.style.display="block",i}var Iu={};function wo(i){i in Iu||(Iu[i]=!0,console.warn(i))}function Jd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Kd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Pu=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=ni(r.r),r.g=ni(r.g),r.b=ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?Bs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:e,whitePoint:n,transfer:Bs,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),i}var Qe=xm();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=Or("canvas")),vr.width=e.width,vr.height=e.height;let r=vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ni(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vm=0,zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Mc(r[o].image)):s.push(Mc(r[o]))}else s=Mc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ym=0,Ht=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,r=bi,s=Tn,o=Ci,a=fn,l=Bn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Un(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=hh;Ht.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,C=(d+1)/2,T=(h+p)/4,R=(u+x)/4,I=(g+m)/4;return v>_&&v>C?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=T/n,s=R/n):_>C?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=I/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=R/s,r=I/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(p-h)/b,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ht(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zs=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==p||c!==f||h!==g){let m=1-a,d=l*p+c*f+h*g+u*x,b=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,d*b);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let _=a*b;if(l=l*m+p*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],p=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*f-c*p,e[t+1]=l*g+h*p+c*u-a*f,e[t+2]=c*g+h*f+a*p-l*u,e[t+3]=h*g-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),p=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new U,Du=new si,ln=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(s,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),Zo.subVectors(this.max,Ss),yr.subVectors(e.a,Ss),_r.subVectors(e.b,Ss),br.subVectors(e.c,Ss),mi.subVectors(_r,yr),gi.subVectors(br,_r),Bi.subVectors(yr,br);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Bi.z,Bi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Bi.z,0,-Bi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Bi.y,Bi.x,0];return!wc(t,yr,_r,br,Zo)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,yr,_r,br,Zo))?!1:(Jo.crossVectors(mi,gi),t=[Jo.x,Jo.y,Jo.z],wc(t,yr,_r,br,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jn=[new U,new U,new U,new U,new U,new U,new U,new U],bn=new U,$o=new ln,yr=new U,_r=new U,br=new U,mi=new U,gi=new U,Bi=new U,Ss=new U,Zo=new U,Jo=new U,Oi=new U;function wc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Oi.fromArray(i,s);let a=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _m=new ln,ws=new U,Tc=new U,Si=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_m.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ws,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Tc)),this.expandByPoint(ws.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new U,Ec=new U,Ko=new U,xi=new U,Ac=new U,jo=new U,Cc=new U,Vr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ec.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(Ec);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ko),a=xi.dot(this.direction),l=-xi.dot(Ko),c=xi.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=s*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+p*(p+2*l)+c);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ec).addScaledVector(Ko,p),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),r=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,r,s){Ac.subVectors(t,e),jo.subVectors(n,e),Cc.crossVectors(Ac,jo);let o=this.direction.dot(Cc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,e);let l=a*this.direction.dot(jo.crossVectors(xi,jo));if(l<0)return null;let c=a*this.direction.dot(Ac.cross(xi));if(c<0||l+c>o)return null;let h=-a*xi.dot(Cc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,p,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,p,f,g,x,m)}set(e,t,n,r,s,o,a,l,c,h,u,p,f,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=p-x*c,t[9]=-a*l,t[2]=x-p*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,g=c*h,x=c*u;t[0]=p+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,g=c*h,x=c*u;t[0]=p-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=p*c+x,t[1]=l*u,t[5]=x*c+p,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-p*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=p-x*u}else if(e.order==="XZY"){let p=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Mm)}lookAt(e,t,n){let r=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),vi.crossVectors(n,Zt),vi.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),vi.crossVectors(n,Zt)),vi.normalize(),Qo.crossVectors(Zt,vi),r[0]=vi.x,r[4]=Qo.x,r[8]=Zt.x,r[1]=vi.y,r[5]=Qo.y,r[9]=Zt.y,r[2]=vi.z,r[6]=Qo.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],b=n[3],v=n[7],_=n[11],C=n[15],T=r[0],R=r[4],I=r[8],M=r[12],y=r[1],E=r[5],L=r[9],D=r[13],V=r[2],Z=r[6],X=r[10],W=r[14],N=r[3],K=r[7],ee=r[11],G=r[15];return s[0]=o*T+a*y+l*V+c*N,s[4]=o*R+a*E+l*Z+c*K,s[8]=o*I+a*L+l*X+c*ee,s[12]=o*M+a*D+l*W+c*G,s[1]=h*T+u*y+p*V+f*N,s[5]=h*R+u*E+p*Z+f*K,s[9]=h*I+u*L+p*X+f*ee,s[13]=h*M+u*D+p*W+f*G,s[2]=g*T+x*y+m*V+d*N,s[6]=g*R+x*E+m*Z+d*K,s[10]=g*I+x*L+m*X+d*ee,s[14]=g*M+x*D+m*W+d*G,s[3]=b*T+v*y+_*V+C*N,s[7]=b*R+v*E+_*Z+C*K,s[11]=b*I+v*L+_*X+C*ee,s[15]=b*M+v*D+_*W+C*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*u-r*c*u-s*a*p+n*c*p+r*a*f-n*l*f)+x*(+t*l*f-t*c*p+s*o*p-r*o*f+r*c*h-s*l*h)+m*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+d*(-r*a*h-t*l*u+t*a*p+r*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],g=e[12],x=e[13],m=e[14],d=e[15],b=u*m*c-x*p*c+x*l*f-a*m*f-u*l*d+a*p*d,v=g*p*c-h*m*c-g*l*f+o*m*f+h*l*d-o*p*d,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*d+o*u*d,C=g*u*l-h*x*l-g*a*p+o*x*p+h*a*m-o*u*m,T=t*b+n*v+r*_+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=b*R,e[1]=(x*p*s-u*m*s-x*r*f+n*m*f+u*r*d-n*p*d)*R,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*d+n*l*d)*R,e[3]=(u*l*s-a*p*s-u*r*c+n*p*c+a*r*f-n*l*f)*R,e[4]=v*R,e[5]=(h*m*s-g*p*s+g*r*f-t*m*f-h*r*d+t*p*d)*R,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*R,e[7]=(o*p*s-h*l*s+h*r*c-t*p*c-o*r*f+t*l*f)*R,e[8]=_*R,e[9]=(g*u*s-h*x*s-g*n*f+t*x*f+h*n*d-t*u*d)*R,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*d+t*a*d)*R,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*R,e[12]=C*R,e[13]=(h*x*r-g*u*r+g*n*p-t*x*p-h*n*m+t*u*m)*R,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*p+t*a*p)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,p=s*c,f=s*h,g=s*u,x=o*h,m=o*u,d=a*u,b=l*c,v=l*h,_=l*u,C=n.x,T=n.y,R=n.z;return r[0]=(1-(x+d))*C,r[1]=(f+_)*C,r[2]=(g-v)*C,r[3]=0,r[4]=(f-_)*T,r[5]=(1-(p+d))*T,r[6]=(m+b)*T,r[7]=0,r[8]=(g+v)*R,r[9]=(m-b)*R,r[10]=(1-(p+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Mr.set(r[0],r[1],r[2]).length(),o=Mr.set(r[4],r[5],r[6]).length(),a=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Mn.copy(this);let c=1/s,h=1/o,u=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Dn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),f,g;if(a===Dn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Os)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Dn){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),p=(t+e)*c,f=(n+r)*h,g,x;if(a===Dn)g=(o+s)*u,x=-2*u;else if(a===Os)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new U,Mn=new ut,bm=new U(0,0,0),Mm=new U(1,1,1),vi=new U,Qo=new U,Zt=new U,Uu=new ut,Nu=new si,cn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,ku=new U,Sr=new si,jn=new ut,ea=new U,Ts=new U,wm=new U,Tm=new si,Fu=new U(1,0,0),Bu=new U(0,1,0),Ou=new U(0,0,1),zu={type:"added"},Em={type:"removed"},wr={type:"childadded",child:null},Rc={type:"childremoved",child:null},Lt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new cn,n=new si,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new We}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ts,ea,this.up):jn.lookAt(ea,Ts,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(jn),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),wr.child=e,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Lt.DEFAULT_UP=new U(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new U,Qn=new U,Ic=new U,ei=new U,Tr=new U,Er=new U,Vu=new U,Pc=new U,Lc=new U,Dc=new U,Uc=new at,Nc=new at,kc=new at,ti=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sn.subVectors(e,t),r.cross(Sn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Sn.subVectors(r,t),Qn.subVectors(n,t),Ic.subVectors(e,t);let o=Sn.dot(Sn),a=Sn.dot(Qn),l=Sn.dot(Ic),c=Qn.dot(Qn),h=Qn.dot(Ic),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Uc.setScalar(0),Nc.setScalar(0),kc.setScalar(0),Uc.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Uc,s.x),o.addScaledVector(Nc,s.y),o.addScaledVector(kc,s.z),o}static isFrontFacing(e,t,n,r){return Sn.subVectors(n,t),Qn.subVectors(e,t),Sn.cross(Qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Sn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Tr.subVectors(r,n),Er.subVectors(s,n),Pc.subVectors(e,n);let l=Tr.dot(Pc),c=Er.dot(Pc);if(l<=0&&c<=0)return t.copy(n);Lc.subVectors(e,r);let h=Tr.dot(Lc),u=Er.dot(Lc);if(h>=0&&u<=h)return t.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Tr,o);Dc.subVectors(e,s);let f=Tr.dot(Dc),g=Er.dot(Dc);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Er,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Vu.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Vu,a);let d=1/(m+x+p);return o=x*d,a=p*d,t.copy(n).addScaledVector(Tr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=Sh(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Fc(o,s,e+1/3),this.g=Fc(o,s,e),this.b=Fc(o,s,e-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,t=ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Qe.fromWorkingColorSpace(Ft.copy(this),e),Math.round(Ze(Ft.r*255,0,255))*65536+Math.round(Ze(Ft.g*255,0,255))*256+Math.round(Ze(Ft.b*255,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ft.copy(this),t);let n=Ft.r,r=Ft.g,s=Ft.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=ht){Qe.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,r=Ft.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(ta);let n=Us(yi.h,ta.h,t),r=Us(yi.s,ta.s,t),s=Us(yi.l,ta.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Ne;Ne.NAMES=Qd;var Am=0,hn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Hi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=wa,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ct=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new U,na=new _e,Cm=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ea&&(e.usage=this.usage),e}};var Gs=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rm=0,sn=new ut,Bc=new Lt,Ar=new U,Jt=new ln,Es=new ln,Et=new U,tt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(Jt.min,Es.min),Jt.expandByPoint(Et),Et.addVectors(Jt.max,Es.max),Jt.expandByPoint(Et)):(Jt.expandByPoint(Es.min),Jt.expandByPoint(Es.max))}Jt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Et.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(e,c),Et.add(Ar)),r=Math.max(r,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new U,l[I]=new U;let c=new U,h=new U,u=new U,p=new _e,f=new _e,g=new _e,x=new U,m=new U;function d(I,M,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),p.fromBufferAttribute(s,I),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(p),g.sub(p);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[I].add(x),a[M].add(x),a[y].add(x),l[I].add(m),l[M].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,M=b.length;I<M;++I){let y=b[I],E=y.start,L=y.count;for(let D=E,V=E+L;D<V;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new U,_=new U,C=new U,T=new U;function R(I){C.fromBufferAttribute(r,I),T.copy(C);let M=a[I];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(T,M);let E=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,E)}for(let I=0,M=b.length;I<M;++I){let y=b[I],E=y.start,L=y.count;for(let D=E,V=E+L;D<V;D+=3)R(e.getX(D+0)),R(e.getX(D+1)),R(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new Bt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gu=new ut,zi=new Vr,ia=new Si,Hu=new U,ra=new U,sa=new U,oa=new U,Oc=new U,aa=new U,Wu=new U,la=new U,Ke=class extends Lt{constructor(e=new tt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){aa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Oc.fromBufferAttribute(u,e),o?aa.addScaledVector(Oc,h):aa.addScaledVector(Oc.sub(t),h))}t.add(aa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(ia.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ia,Hu)===null||zi.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(Gu.copy(s).invert(),zi.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,C=v;_<C;_+=3){let T=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);r=ca(this,d,e,n,c,h,u,T,R,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let b=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=ca(this,o,e,n,c,h,u,b,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,C=v;_<C;_+=3){let T=_,R=_+1,I=_+2;r=ca(this,d,e,n,c,h,u,T,R,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let b=m,v=m+1,_=m+2;r=ca(this,o,e,n,c,h,u,b,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Im(i,e,t,n,r,s,o,a){let l;if(e.side===Ct?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ii,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,ra),i.getVertexPosition(l,sa),i.getVertexPosition(c,oa);let h=Im(i,e,t,n,ra,sa,oa,Wu);if(h){let u=new U;ti.getBarycoord(Wu,ra,sa,oa,u),r&&(h.uv=ti.getInterpolatedAttribute(r,a,l,c,u,new _e)),s&&(h.uv1=ti.getInterpolatedAttribute(s,a,l,c,u,new _e)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new U,materialIndex:0};ti.getNormal(ra,sa,oa,p.normal),h.face=p,h.barycoord=u}return h}var un=class i extends tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function g(x,m,d,b,v,_,C,T,R,I,M){let y=_/R,E=C/I,L=_/2,D=C/2,V=T/2,Z=R+1,X=I+1,W=0,N=0,K=new U;for(let ee=0;ee<X;ee++){let G=ee*E-D;for(let ue=0;ue<Z;ue++){let ge=ue*y-L;K[x]=ge*b,K[m]=G*v,K[d]=V,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[d]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(ue/R),u.push(1-ee/I),W+=1}}for(let ee=0;ee<I;ee++)for(let G=0;G<R;G++){let ue=p+G+Z*ee,ge=p+G+Z*(ee+1),H=p+(G+1)+Z*(ee+1),te=p+(G+1)+Z*ee;l.push(ue,ge,te),l.push(ge,H,te),N+=6}a.addGroup(f,N,M),f+=N,p+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let r in n)e[r]=n[r]}return e}function Pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var ef={clone:nr,merge:Ot},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ws=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new U,Xu=new _e,qu=new _e,Pt=class extends Ws{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,qu),t.subVectors(qu,Xu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Rr=1,Ia=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt(Cr,Rr,e,t);r.layers=this.layers,this.add(r);let s=new Pt(Cr,Rr,e,t);s.layers=this.layers,this.add(s);let o=new Pt(Cr,Rr,e,t);o.layers=this.layers,this.add(o);let a=new Pt(Cr,Rr,e,t);a.layers=this.layers,this.add(a);let l=new Pt(Cr,Rr,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Cr,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xs=class extends Ht{constructor(e=[],t=er,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Xs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new un(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:oi});s.uniforms.tEquirect.value=t;let o=new Ke(r,s),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Tn),new Ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},At=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qi=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gt=new U,Hr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wi=class extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ir,As=new U,Pr=new U,Lr=new U,Dr=new _e,Cs=new _e,tf=new ut,ha=new U,Rs=new U,ua=new U,Yu=new _e,zc=new _e,$u=new _e,$i=class extends Lt{constructor(e=new wi){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qs(t,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Hr(n,3,0,!1)),Ir.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new _e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),tf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Lr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;da(ha.set(-.5,-.5,0),Lr,o,Pr,r,s),da(Rs.set(.5,-.5,0),Lr,o,Pr,r,s),da(ua.set(.5,.5,0),Lr,o,Pr,r,s),Yu.set(0,0),zc.set(1,0),$u.set(1,1);let a=e.ray.intersectTriangle(ha,Rs,ua,!1,As);if(a===null&&(da(Rs.set(-.5,.5,0),Lr,o,Pr,r,s),zc.set(0,1),a=e.ray.intersectTriangle(ha,ua,Rs,!1,As),a===null))return;let l=e.ray.origin.distanceTo(As);l<e.near||l>e.far||t.push({distance:l,point:As.clone(),uv:ti.getInterpolation(As,ha,Rs,ua,Yu,zc,$u,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function da(i,e,t,n,r,s){Dr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Cs.x=s*Dr.x-r*Dr.y,Cs.y=r*Dr.x+s*Dr.y):Cs.copy(Dr),i.copy(e),i.x+=Cs.x,i.y+=Cs.y,i.applyMatrix4(tf)}var Vc=new U,Nm=new U,km=new We,Ln=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vc.subVectors(n,t).cross(Nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),r=this.coplanarPoint(Vc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Si,fa=new U,Wr=class{constructor(e=new Ln,t=new Ln,n=new Ln,r=new Ln,s=new Ln,o=new Ln){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],p=r[7],f=r[8],g=r[9],x=r[10],m=r[11],d=r[12],b=r[13],v=r[14],_=r[15];if(n[0].setComponents(l-s,p-c,m-f,_-d).normalize(),n[1].setComponents(l+s,p+c,m+f,_+d).normalize(),n[2].setComponents(l+o,p+h,m+g,_+b).normalize(),n[3].setComponents(l-o,p-h,m-g,_-b).normalize(),n[4].setComponents(l-a,p-u,m-x,_-v).normalize(),t===Dn)n[5].setComponents(l+a,p+u,m+x,_+v).normalize();else if(t===Os)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fa.x=r.normal.x>0?e.max.x:e.min.x,fa.y=r.normal.y>0?e.max.y:e.min.y,fa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xr=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},La=new U,Da=new U,Zu=new ut,Is=new Vr,pa=new Si,Gc=new U,Ju=new U,Ua=class extends Lt{constructor(e=new tt,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)La.fromBufferAttribute(t,r-1),Da.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=La.distanceTo(Da);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;Zu.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Zu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let d=h.getX(x),b=h.getX(x+1),v=ma(this,e,Is,l,d,b,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),d=ma(this,e,Is,l,x,m,g-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let d=ma(this,e,Is,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=ma(this,e,Is,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ma(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(La.fromBufferAttribute(a,r),Da.fromBufferAttribute(a,s),t.distanceSqToSegment(La,Da,Gc,Ju)>n)return;Gc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gc);if(!(c<e.near||c>e.far))return{distance:c,point:Ju.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ku=new U,ju=new U,Ys=class extends Ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ku.fromBufferAttribute(t,r),ju.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ku.distanceTo(ju);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zi=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qu=new ut,jc=new Vr,ga=new Si,xa=new U,qr=class extends Lt{constructor(e=new tt,t=new Zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ga.radius+=s,e.ray.intersectsSphere(ga)===!1)return;Qu.copy(r).invert(),jc.copy(e.ray).applyMatrix4(Qu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,x=f;g<x;g++){let m=c.getX(g);xa.fromBufferAttribute(u,m),ed(xa,m,l,r,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,x=f;g<x;g++)xa.fromBufferAttribute(u,g),ed(xa,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ed(i,e,t,n,r,s,o){let a=jc.distanceSqToPoint(i);if(a<t){let l=new U;jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var kn=class extends Ht{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Ht{constructor(e,t,n=Ri,r,s,o,a=on,l=on,c,h=Fr){if(h!==Fr&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,f=(o-h)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new _e:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],s=[],o=[],a=new U,l=new ut;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ze(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Kt{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends Yr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let p=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var va=new U,Hc=new Ah,Wc=new Ah,Xc=new Ah,$r=class extends Kt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(va.subVectors(r[0],r[1]).add(r[0]),c=va);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(va.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,m),Wc.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,m),Xc.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Wc.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Xc.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Hc.calc(l),Wc.calc(l),Xc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Fm(i,e){let t=1-i;return t*t*e}function Bm(i,e){return 2*(1-i)*i*e}function Om(i,e){return i*i*e}function Ns(i,e,t,n){return Fm(i,e)+Bm(i,t)+Om(i,n)}function zm(i,e){let t=1-i;return t*t*t*e}function Vm(i,e){let t=1-i;return 3*t*t*i*e}function Gm(i,e){return 3*(1-i)*i*i*e}function Hm(i,e){return i*i*i*e}function ks(i,e,t,n,r){return zm(i,e)+Vm(i,t)+Gm(i,n)+Hm(i,r)}var Zs=class extends Kt{constructor(e=new _e,t=new _e,n=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new _e){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,r.x,s.x,o.x,a.x),ks(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends Kt{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,r.x,s.x,o.x,a.x),ks(e,r.y,s.y,o.y,a.y),ks(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Js=class extends Kt{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Kt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends Kt{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ns(e,r.x,s.x,o.x),Ns(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends Kt{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ns(e,r.x,s.x,o.x),Ns(e,r.y,s.y,o.y),Ns(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(td(a,l.x,c.x,h.x,u.x),td(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new _e().fromArray(r))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:$r,CubicBezierCurve:Zs,CubicBezierCurve3:ka,EllipseCurve:Yr,LineCurve:Js,LineCurve3:Fa,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:js,SplineCurve:Qs}),Oa=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ba[r.type]().fromJSON(r))}return this}},eo=class extends Oa{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Js(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ks(this.currentPoint.clone(),new _e(e,t),new _e(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Zs(this.currentPoint.clone(),new _e(e,t),new _e(n,r),new _e(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Yr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},to=class i extends tt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ze(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,p=new _e,f=new U,g=new U,x=new U,m=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let b=0;b<=t;b++){let v=n+b*h*r,_=Math.sin(v),C=Math.cos(v);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*C,o.push(u.x,u.y,u.z),p.x=b/t,p.y=T/(e.length-1),a.push(p.x,p.y);let R=l[3*T+0]*_,I=l[3*T+1],M=l[3*T+0]*C;c.push(R,I,M)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let _=v+b*e.length,C=_,T=_+e.length,R=_+e.length+1,I=_+1;s.push(C,T,I),s.push(R,I,T)}this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("uv",new Fe(a,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var no=class i extends tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new U,h=new _e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class i extends tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],f=[],g=0,x=[],m=n/2,d=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(f,2));function b(){let _=new U,C=new U,T=0,R=(t-e)/n;for(let I=0;I<=s;I++){let M=[],y=I/s,E=y*(t-e)+e;for(let L=0;L<=r;L++){let D=L/r,V=D*l+a,Z=Math.sin(V),X=Math.cos(V);C.x=E*Z,C.y=-y*n+m,C.z=E*X,u.push(C.x,C.y,C.z),_.set(Z,R,X).normalize(),p.push(_.x,_.y,_.z),f.push(D,1-y),M.push(g++)}x.push(M)}for(let I=0;I<r;I++)for(let M=0;M<s;M++){let y=x[M][I],E=x[M+1][I],L=x[M+1][I+1],D=x[M][I+1];(e>0||M!==0)&&(h.push(y,E,D),T+=3),(t>0||M!==s-1)&&(h.push(E,L,D),T+=3)}c.addGroup(d,T,0),d+=T}function v(_){let C=g,T=new _e,R=new U,I=0,M=_===!0?e:t,y=_===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*y,0),p.push(0,y,0),f.push(.5,.5),g++;let E=g;for(let L=0;L<=r;L++){let V=L/r*l+a,Z=Math.cos(V),X=Math.sin(V);R.x=M*X,R.y=m*y,R.z=M*Z,u.push(R.x,R.y,R.z),p.push(0,y,0),T.x=Z*.5+.5,T.y=X*.5*y+.5,f.push(T.x,T.y),g++}for(let L=0;L<r;L++){let D=C+L,V=E+L;_===!0?h.push(V,V+1,D):h.push(V+1,V,D),I+=3}c.addGroup(d,I,_===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var io=class i extends tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(s.slice(),3)),this.setAttribute("uv",new Fe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new U,_=new U,C=new U;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],_),f(t[T+2],C),l(v,_,C,b)}function l(b,v,_,C){let T=C+1,R=[];for(let I=0;I<=T;I++){R[I]=[];let M=b.clone().lerp(_,I/T),y=v.clone().lerp(_,I/T),E=T-I;for(let L=0;L<=E;L++)L===0&&I===T?R[I][L]=M:R[I][L]=M.clone().lerp(y,L/E)}for(let I=0;I<T;I++)for(let M=0;M<2*(T-I)-1;M++){let y=Math.floor(M/2);M%2===0?(p(R[I][y+1]),p(R[I+1][y]),p(R[I][y])):(p(R[I][y+1]),p(R[I+1][y+1]),p(R[I+1][y]))}}function c(b){let v=new U;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(b),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let b=new U;for(let v=0;v<s.length;v+=3){b.x=s[v+0],b.y=s[v+1],b.z=s[v+2];let _=m(b)/2/Math.PI+.5,C=d(b)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let v=o[b+0],_=o[b+2],C=o[b+4],T=Math.max(v,_,C),R=Math.min(v,_,C);T>.9&&R<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function p(b){s.push(b.x,b.y,b.z)}function f(b,v){let _=b*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let b=new U,v=new U,_=new U,C=new U,T=new _e,R=new _e,I=new _e;for(let M=0,y=0;M<s.length;M+=9,y+=6){b.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),C.copy(b).add(v).add(_).divideScalar(3);let E=m(C);x(T,y+0,b,E),x(R,y+2,v,E),x(I,y+4,_,E)}}function x(b,v,_,C){C<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ro=class i extends io{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zr=class extends eo{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new eo().fromJSON(r))}return this}};function Wm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=nf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Zm(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=t;p<r;p+=t){let f=i[p],g=i[p+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return so(s,o,t,a,l,c,0),o}function nf(i,e,t,n,r){let s;if(r===og(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=nd(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=nd(o/n|0,i[o],i[o+1],s);return s&&Jr(s,s.next)&&(ao(s),s=s.next),s}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jr(t,t.next)||xt(t.prev,t,t.next)===0)){if(ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function so(i,e,t,n,r,s,o){if(!i)return;!o&&s&&eg(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?qm(i,n,r,s):Xm(i)){e.push(l.i,i.i,c.i),ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ym(Ji(i),e),so(i,e,t,n,r,s,2)):o===2&&$m(i,e,t,n,r,s):so(Ji(i),e,t,n,r,s,1);break}}}function Xm(i){let e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),p=Math.max(r,s,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&Ls(r,a,s,l,o,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qm(i,e,t,n){let r=i.prev,s=i,o=i.next;if(xt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,p=o.y,f=Math.min(a,l,c),g=Math.min(h,u,p),x=Math.max(a,l,c),m=Math.max(h,u,p),d=Qc(f,g,e,t,n),b=Qc(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=d&&_&&_.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ls(a,h,l,u,c,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ls(a,h,l,u,c,p,_.x,_.y)&&xt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ls(a,h,l,u,c,p,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ls(a,h,l,u,c,p,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ym(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Jr(n,r)&&sf(n,t,t.next,r)&&oo(n,r)&&oo(r,n)&&(e.push(n.i,t.i,r.i),ao(t),ao(t.next),t=i=r),t=t.next}while(t!==i);return Ji(t)}function $m(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ig(o,a)){let l=of(o,a);o=Ji(o,o.next),l=Ji(l,l.next),so(o,e,t,n,r,s,0),so(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Zm(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(ng(c))}r.sort(Jm);for(let s=0;s<r.length;s++)t=Km(r[s],t);return t}function Jm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Km(i,e){let t=jm(i,e);if(!t)return e;let n=of(t,i);return Ji(n,n.next),Ji(t,t.next)}function jm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&rf(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);oo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Qm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Qm(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function eg(i,e,t,n){let r=i;do r.z===0&&(r.z=Qc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,tg(r)}function tg(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Qc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ng(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ls(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&rf(i,e,t,n,r,s,o,a)}function ig(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rg(i,e)&&(oo(i,e)&&oo(e,i)&&sg(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||Jr(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function sf(i,e,t,n){let r=_a(xt(i,e,t)),s=_a(xt(i,e,n)),o=_a(xt(t,n,i)),a=_a(xt(t,n,e));return!!(r!==s&&o!==a||r===0&&ya(i,t,e)||s===0&&ya(i,n,e)||o===0&&ya(t,i,n)||a===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function rg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function oo(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function sg(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function of(i,e){let t=eh(i.i,i.x,i.y),n=eh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function nd(i,e,t,n){let r=eh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var th=class{static triangulate(e,t,n=2){return Wm(e,t,n)}},Nr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];id(e),rd(n,e);let o=e.length;t.forEach(id);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,rd(n,t[l]);let a=th.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var lo=class i extends tt{constructor(e=new Zr([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ag,v,_=!1,C,T,R,I;d&&(v=d.getSpacedPoints(h),_=!0,p=!1,C=d.computeFrenetFrames(h,!1),T=new U,R=new U,I=new U),p||(m=0,f=0,g=0,x=0);let M=a.extractPoints(c),y=M.shape,E=M.holes;if(!Nr.isClockWise(y)){y=y.reverse();for(let oe=0,ae=E.length;oe<ae;oe++){let O=E[oe];Nr.isClockWise(O)&&(E[oe]=O.reverse())}}function D(oe){let O=10000000000000001e-36,F=oe[0];for(let k=1;k<=oe.length;k++){let w=k%oe.length,S=oe[w],B=S.x-F.x,Y=S.y-F.y,Q=B*B+Y*Y,j=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(F.x),Math.abs(F.y)),ye=O*j*j;if(Q<=ye){oe.splice(w,1),k--;continue}F=S}}D(y),E.forEach(D);let V=E.length,Z=y;for(let oe=0;oe<V;oe++){let ae=E[oe];y=y.concat(ae)}function X(oe,ae,O){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ae,O)}let W=y.length;function N(oe,ae,O){let F,k,w,S=oe.x-ae.x,B=oe.y-ae.y,Y=O.x-oe.x,Q=O.y-oe.y,j=S*S+B*B,ye=S*Q-B*Y;if(Math.abs(ye)>Number.EPSILON){let me=Math.sqrt(j),Me=Math.sqrt(Y*Y+Q*Q),Be=ae.x-B/me,pe=ae.y+S/me,Te=O.x-Q/Me,De=O.y+Y/Me,Ue=((Te-Be)*Q-(De-pe)*Y)/(S*Q-B*Y);F=Be+S*Ue-oe.x,k=pe+B*Ue-oe.y;let we=F*F+k*k;if(we<=2)return new _e(F,k);w=Math.sqrt(we/2)}else{let me=!1;S>Number.EPSILON?Y>Number.EPSILON&&(me=!0):S<-Number.EPSILON?Y<-Number.EPSILON&&(me=!0):Math.sign(B)===Math.sign(Q)&&(me=!0),me?(F=-B,k=S,w=Math.sqrt(j)):(F=S,k=B,w=Math.sqrt(j/2))}return new _e(F/w,k/w)}let K=[];for(let oe=0,ae=Z.length,O=ae-1,F=oe+1;oe<ae;oe++,O++,F++)O===ae&&(O=0),F===ae&&(F=0),K[oe]=N(Z[oe],Z[O],Z[F]);let ee=[],G,ue=K.concat();for(let oe=0,ae=V;oe<ae;oe++){let O=E[oe];G=[];for(let F=0,k=O.length,w=k-1,S=F+1;F<k;F++,w++,S++)w===k&&(w=0),S===k&&(S=0),G[F]=N(O[F],O[w],O[S]);ee.push(G),ue=ue.concat(G)}let ge=[],H=[];for(let oe=0;oe<m;oe++){let ae=oe/m,O=f*Math.cos(ae*Math.PI/2),F=g*Math.sin(ae*Math.PI/2)+x;for(let k=0,w=Z.length;k<w;k++){let S=X(Z[k],K[k],F);ve(S.x,S.y,-O),ae==0&&ge.push(S)}for(let k=0,w=V;k<w;k++){let S=E[k];G=ee[k];let B=[];for(let Y=0,Q=S.length;Y<Q;Y++){let j=X(S[Y],G[Y],F);ve(j.x,j.y,-O),ae==0&&B.push(j)}ae==0&&H.push(B)}}let te=Nr.triangulateShape(ge,H),xe=te.length,de=g+x;for(let oe=0;oe<W;oe++){let ae=p?X(y[oe],ue[oe],de):y[oe];_?(R.copy(C.normals[0]).multiplyScalar(ae.x),T.copy(C.binormals[0]).multiplyScalar(ae.y),I.copy(v[0]).add(R).add(T),ve(I.x,I.y,I.z)):ve(ae.x,ae.y,0)}for(let oe=1;oe<=h;oe++)for(let ae=0;ae<W;ae++){let O=p?X(y[ae],ue[ae],de):y[ae];_?(R.copy(C.normals[oe]).multiplyScalar(O.x),T.copy(C.binormals[oe]).multiplyScalar(O.y),I.copy(v[oe]).add(R).add(T),ve(I.x,I.y,I.z)):ve(O.x,O.y,u/h*oe)}for(let oe=m-1;oe>=0;oe--){let ae=oe/m,O=f*Math.cos(ae*Math.PI/2),F=g*Math.sin(ae*Math.PI/2)+x;for(let k=0,w=Z.length;k<w;k++){let S=X(Z[k],K[k],F);ve(S.x,S.y,u+O)}for(let k=0,w=E.length;k<w;k++){let S=E[k];G=ee[k];for(let B=0,Y=S.length;B<Y;B++){let Q=X(S[B],G[B],F);_?ve(Q.x,Q.y+v[h-1].y,v[h-1].x+O):ve(Q.x,Q.y,u+O)}}}z(),se();function z(){let oe=r.length/3;if(p){let ae=0,O=W*ae;for(let F=0;F<xe;F++){let k=te[F];ce(k[2]+O,k[1]+O,k[0]+O)}ae=h+m*2,O=W*ae;for(let F=0;F<xe;F++){let k=te[F];ce(k[0]+O,k[1]+O,k[2]+O)}}else{for(let ae=0;ae<xe;ae++){let O=te[ae];ce(O[2],O[1],O[0])}for(let ae=0;ae<xe;ae++){let O=te[ae];ce(O[0]+W*h,O[1]+W*h,O[2]+W*h)}}n.addGroup(oe,r.length/3-oe,0)}function se(){let oe=r.length/3,ae=0;re(Z,ae),ae+=Z.length;for(let O=0,F=E.length;O<F;O++){let k=E[O];re(k,ae),ae+=k.length}n.addGroup(oe,r.length/3-oe,1)}function re(oe,ae){let O=oe.length;for(;--O>=0;){let F=O,k=O-1;k<0&&(k=oe.length-1);for(let w=0,S=h+m*2;w<S;w++){let B=W*w,Y=W*(w+1),Q=ae+F+B,j=ae+k+B,ye=ae+k+Y,me=ae+F+Y;he(Q,j,ye,me)}}}function ve(oe,ae,O){l.push(oe),l.push(ae),l.push(O)}function ce(oe,ae,O){P(oe),P(ae),P(O);let F=r.length/3,k=b.generateTopUV(n,r,F-3,F-2,F-1);ze(k[0]),ze(k[1]),ze(k[2])}function he(oe,ae,O,F){P(oe),P(ae),P(F),P(ae),P(O),P(F);let k=r.length/3,w=b.generateSideWallUV(n,r,k-6,k-3,k-2,k-1);ze(w[0]),ze(w[1]),ze(w[3]),ze(w[1]),ze(w[2]),ze(w[3])}function P(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function ze(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ba[r.type]().fromJSON(r)),new i(n,e.options)}},ag={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new _e(s,o),new _e(a,l),new _e(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[r*3],f=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _e(o,1-l),new _e(c,1-u),new _e(p,1-g),new _e(x,1-d)]:[new _e(a,1-l),new _e(h,1-u),new _e(f,1-g),new _e(m,1-d)]}};function lg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var co=class i extends io{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ut=class i extends tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,p=t/l,f=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let b=d*p-o;for(let v=0;v<c;v++){let _=v*u-s;g.push(_,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let v=b+c*d,_=b+c*(d+1),C=b+1+c*(d+1),T=b+1+c*d;f.push(v,_,T),f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var jt=class i extends tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,p=new U,f=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let b=[],v=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let T=C/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(r+T*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(T+_,1-v),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){let v=h[d][b+1],_=h[d][b],C=h[d+1][b],T=h[d+1][b+1];(d!==0||o>0)&&f.push(v,_,T),(d!==n-1||l<Math.PI)&&f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xt=class i extends tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new U,u=new U,p=new U;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,d=(r+1)*(f-1)+g,b=(r+1)*f+g;o.push(x,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ho=class i extends tt{constructor(e=new js(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new _e,h=new U,u=[],p=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(f,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),b(),d()}function m(v){h=e.getPointAt(v/t,h);let _=o.normals[v],C=o.binormals[v];for(let T=0;T<=r;T++){let R=T/r*Math.PI*2,I=Math.sin(R),M=-Math.cos(R);l.x=M*_.x+I*C.x,l.y=M*_.y+I*C.y,l.z=M*_.z+I*C.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=t;v++)for(let _=1;_<=r;_++){let C=(r+1)*(v-1)+(_-1),T=(r+1)*v+(_-1),R=(r+1)*v+_,I=(r+1)*(v-1)+_;g.push(C,T,I),g.push(T,R,I)}}function b(){for(let v=0;v<=t;v++)for(let _=0;_<=r;_++)c.x=v/t,c.y=_/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var uo=class extends hn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var En=class extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},za=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Ki{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:s=e,a=2*t-n;break;case Jc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:o=e,l=2*n-t;break;case Jc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,b=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let C=0;C!==a;++C)s[C]=d*o[h+C]+b*o[c+C]+v*o[l+C]+_*o[u+C];return s}},Ha=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==a;++p)s[p]=o[c+p]*u+o[l+p]*h;return s}},Wa=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&cg(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ma,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[p+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=Ta;var Ti=class extends Qt{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Fs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};Xa.prototype.ValueTypeName="color";var qa=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)si.slerpFlat(s,0,o,c-a,o,c,l);return s}},fo=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Qt{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Fs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};$a.prototype.ValueTypeName="vector";var nh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Za=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},af=new Za,Kr=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=class extends Kr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=nh.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Or("img");function l(){h(),nh.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var dn=class extends Kr{constructor(e){super(e)}load(e,t,n,r){let s=new Ht,o=new Ja(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},po=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},mo=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qc=new ut,sd=new U,od=new U,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ad=new ut,Ps=new U,Yc=new U,rh=class extends ih{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ps),Yc.copy(n.position),Yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yc),n.updateMatrixWorld(),r.makeTranslation(-Ps.x,-Ps.y,-Ps.z),ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad)}},ji=class extends po{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ai=class extends Ws{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ka=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Ch="\\[\\]\\.:\\/",hg=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",ug="[^"+Ch.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",Rh),fg=/(WCOD+)?/.source.replace("WCOD",ug),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),gg=new RegExp("^"+dg+fg+pg+mg+"$"),xg=["material","materials","bones","map"],sh=class{constructor(e,t,n){let r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);xg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=sh;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);function Ih(i,e,t,n){let r=vg(n);switch(t){case ph:return i*e;case gh:return i*e;case xh:return i*e*2;case vh:return i*e/r.components*r.byteLength;case ul:return i*e/r.components*r.byteLength;case yh:return i*e*2/r.components*r.byteLength;case dl:return i*e*2/r.components*r.byteLength;case mh:return i*e*3/r.components*r.byteLength;case fn:return i*e*4/r.components*r.byteLength;case fl:return i*e*4/r.components*r.byteLength;case yo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case vl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case Nl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _h:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vg(i){switch(i){case Bn:case uh:return{byteLength:1,components:1};case jr:case dh:case Qr:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Ri:case ll:case On:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function Pf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,Ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pg=`#ifdef USE_AOMAP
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
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Zg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Tg,alphahash_pars_fragment:Eg,alphamap_fragment:Ag,alphamap_pars_fragment:Cg,alphatest_fragment:Rg,alphatest_pars_fragment:Ig,aomap_fragment:Pg,aomap_pars_fragment:Lg,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Ng,beginnormal_vertex:kg,bsdfs:Fg,iridescence_fragment:Bg,bumpmap_pars_fragment:Og,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Hg,color_fragment:Wg,color_pars_fragment:Xg,color_pars_vertex:qg,color_vertex:Yg,common:$g,cube_uv_reflection_fragment:Zg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:r0,envmap_pars_fragment:s0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:v0,lights_toon_pars_fragment:y0,lights_phong_fragment:_0,lights_phong_pars_fragment:b0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:E0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:I0,map_fragment:P0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:U0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:k0,morphinstance_vertex:F0,morphcolor_vertex:B0,morphnormal_vertex:O0,morphtarget_pars_vertex:z0,morphtarget_vertex:V0,normal_fragment_begin:G0,normal_fragment_maps:H0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:K0,opaque_fragment:j0,packing:Q0,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:rx,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:ax,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:dx,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:vx,transmission_pars_fragment:yx,uv_pars_fragment:_x,uv_pars_vertex:bx,uv_vertex:Mx,worldpos_vertex:Sx,background_vert:wx,background_frag:Tx,backgroundCube_vert:Ex,backgroundCube_frag:Ax,cube_vert:Cx,cube_frag:Rx,depth_vert:Ix,depth_frag:Px,distanceRGBA_vert:Lx,distanceRGBA_frag:Dx,equirect_vert:Ux,equirect_frag:Nx,linedashed_vert:kx,linedashed_frag:Fx,meshbasic_vert:Bx,meshbasic_frag:Ox,meshlambert_vert:zx,meshlambert_frag:Vx,meshmatcap_vert:Gx,meshmatcap_frag:Hx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:$x,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:Kx,points_vert:jx,points_frag:Qx,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},Se={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},zn={basic:{uniforms:Ot([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ot([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ot([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ot([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ot([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ot([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ot([Se.points,Se.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ot([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ot([Se.common,Se.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ot([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ot([Se.sprite,Se.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ot([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ot([Se.lights,Se.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};zn.physical={uniforms:Ot([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Vl={r:0,b:0,g:0},ir=new cn,rv=new ut;function sv(i,e,t,n,r,s,o){let a=new Ne(0),l=s===!0?0:1,c,h,u=null,p=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,C=g(v);C===null?d(a,l):C&&C.isColor&&(d(C,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let C=g(_);C&&(C.isCubeTexture||C.mapping===xo)?(h===void 0&&(h=new Ke(new un(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:nr(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ir.copy(_.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(ir)),h.material.toneMapped=Qe.getTransfer(C.colorSpace)!==lt,(u!==C||p!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,p=C.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ke(new Ut(2,2),new Wt({name:"BackgroundMaterial",uniforms:nr(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(C.colorSpace)!==lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||p!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,p=C.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,_){v.getRGB(Vl,Eh(i)),n.buffers.color.setClear(Vl.r,Vl.g,Vl.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:x,addToRenderList:m,dispose:b}}function ov(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(y,E,L,D,V){let Z=!1,X=u(D,L,E);s!==X&&(s=X,c(s.object)),Z=f(y,D,L,V),Z&&g(y,D,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(y,E,L,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,E,L){let D=L.wireframe===!0,V=n[y.id];V===void 0&&(V={},n[y.id]=V);let Z=V[E.id];Z===void 0&&(Z={},V[E.id]=Z);let X=Z[D];return X===void 0&&(X=p(l()),Z[D]=X),X}function p(y){let E=[],L=[],D=[];for(let V=0;V<t;V++)E[V]=0,L[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:D,object:y,attributes:{},index:null}}function f(y,E,L,D){let V=s.attributes,Z=E.attributes,X=0,W=L.getAttributes();for(let N in W)if(W[N].location>=0){let ee=V[N],G=Z[N];if(G===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),ee===void 0||ee.attribute!==G||G&&ee.data!==G.data)return!0;X++}return s.attributesNum!==X||s.index!==D}function g(y,E,L,D){let V={},Z=E.attributes,X=0,W=L.getAttributes();for(let N in W)if(W[N].location>=0){let ee=Z[N];ee===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor));let G={};G.attribute=ee,ee&&ee.data&&(G.data=ee.data),V[N]=G,X++}s.attributes=V,s.attributesNum=X,s.index=D}function x(){let y=s.newAttributes;for(let E=0,L=y.length;E<L;E++)y[E]=0}function m(y){d(y,0)}function d(y,E){let L=s.newAttributes,D=s.enabledAttributes,V=s.attributeDivisors;L[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),V[y]!==E&&(i.vertexAttribDivisor(y,E),V[y]=E)}function b(){let y=s.newAttributes,E=s.enabledAttributes;for(let L=0,D=E.length;L<D;L++)E[L]!==y[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function v(y,E,L,D,V,Z,X){X===!0?i.vertexAttribIPointer(y,E,L,V,Z):i.vertexAttribPointer(y,E,L,D,V,Z)}function _(y,E,L,D){x();let V=D.attributes,Z=L.getAttributes(),X=E.defaultAttributeValues;for(let W in Z){let N=Z[W];if(N.location>=0){let K=V[W];if(K===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let ee=K.normalized,G=K.itemSize,ue=e.get(K);if(ue===void 0)continue;let ge=ue.buffer,H=ue.type,te=ue.bytesPerElement,xe=H===i.INT||H===i.UNSIGNED_INT||K.gpuType===ll;if(K.isInterleavedBufferAttribute){let de=K.data,z=de.stride,se=K.offset;if(de.isInstancedInterleavedBuffer){for(let re=0;re<N.locationSize;re++)d(N.location+re,de.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let re=0;re<N.locationSize;re++)m(N.location+re);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let re=0;re<N.locationSize;re++)v(N.location+re,G/N.locationSize,H,ee,z*te,(se+G/N.locationSize*re)*te,xe)}else{if(K.isInstancedBufferAttribute){for(let de=0;de<N.locationSize;de++)d(N.location+de,K.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<N.locationSize;de++)m(N.location+de);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let de=0;de<N.locationSize;de++)v(N.location+de,G/N.locationSize,H,ee,G*te,G/N.locationSize*de*te,xe)}}else if(X!==void 0){let ee=X[W];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(N.location,ee);break;case 3:i.vertexAttrib3fv(N.location,ee);break;case 4:i.vertexAttrib4fv(N.location,ee);break;default:i.vertexAttrib1fv(N.location,ee)}}}}b()}function C(){I();for(let y in n){let E=n[y];for(let L in E){let D=E[L];for(let V in D)h(D[V].object),delete D[V];delete E[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let L in E){let D=E[L];for(let V in D)h(D[V].object),delete D[V];delete E[L]}delete n[y.id]}function R(y){for(let E in n){let L=n[E];if(L[y.id]===void 0)continue;let D=L[y.id];for(let V in D)h(D[V].object),delete D[V];delete L[y.id]}}function I(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function av(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===Qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function cv(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Ln,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||r;return r=p,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:n,v=b*4,_=d.clippingState||null;l.value=_,_=h(g,p,v,f);for(let C=0;C!==v;++C)_[C]=t[C];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=f+x*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function hv(i){let e=new WeakMap;function t(o,a){return a===sl?o.mapping=er:a===ol&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sl||a===ol)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var is=4,lf=[.125,.215,.35,.446,.526,.582],or=20,Ph=new Ai,cf=new Ne,Lh=null,Dh=0,Uh=0,Nh=!1,sr=(1+Math.sqrt(5))/2,ns=1/sr,hf=[new U(-sr,ns,0),new U(sr,ns,0),new U(-ns,0,sr),new U(ns,0,sr),new U(0,sr,-ns),new U(0,sr,ns),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],uv=new U,Wl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=uv}=s;Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Dh,Uh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,Gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===er||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Qr,format:fn,colorSpace:Xi,depthBuffer:!1},r=uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dv(s)),this._blurMaterial=fv(s,e,t)}return r}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,n,r,s){let l=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(cf),u.toneMapping=ai,u.autoClear=!1;let g=new ct({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),x=new Ke(new un,g),m=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,m=!0):(g.color.copy(cf),m=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let _=this._cubeSize;Gl(r,v*_,b>2?_:0,_,_),u.setRenderTarget(r),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=p,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===er||e.mapping===tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Gl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=hf[(r-s-1)%hf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ke(this._lodPlanes[r],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*or-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):or;m>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let d=[],b=0;for(let R=0;R<or;++R){let I=R/x,M=Math.exp(-I*I/2);d.push(M),R===0?b+=M:R<m&&(b+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/b;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let _=this._sizeLods[r],C=3*_*(r>v-is?r-v+is:0),T=4*(this._cubeSize-_);Gl(t,C,T,3*_,2*_),l.setRenderTarget(t),l.render(u,Ph)}};function dv(i){let e=[],t=[],n=[],r=i,s=i-is+1+lf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-is?l=lf[o-i+is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,d=1,b=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(d*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,I=T>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];b.set(M,x*g*T),v.set(p,m*g*T);let y=[T,T,T,T,T,T];_.set(y,d*g*T)}let C=new tt;C.setAttribute("position",new Bt(b,x)),C.setAttribute("uv",new Bt(v,m)),C.setAttribute("faceIndex",new Bt(_,d)),e.push(C),r>is&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uf(i,e,t){let n=new an(i,e,t);return n.texture.mapping=xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function fv(i,e,t){let n=new Float32Array(or),r=new U(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function df(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function ff(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function pv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sl||l===ol,h=l===er||l===tr;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Wl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Wl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&wo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function gv(i,e,t,n){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(e.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,_=b.length;v<_;v+=3){let C=b[v+0],T=b[v+1],R=b[v+2];p.push(C,T,T,R,R,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let C=v+0,T=v+1,R=v+2;p.push(C,T,T,R,R,C)}}else return;let m=new(Th(p)?Hs:Gs)(p,1);m.version=x;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function h(u){let p=s.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xv(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,s,p*o),t.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,p*o,g),t.update(f,n,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];t.update(m,n,1)}function u(p,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,x,0,g);let d=0;for(let b=0;b<g;b++)d+=f[b]*x[b];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function yv(i,e,t){let n=new WeakMap,r=new at;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*C*4*u),R=new zs(T,_,C,u);R.type=On,R.needsUpdate=!0;let I=v*4;for(let y=0;y<u;y++){let E=m[y],L=d[y],D=b[y],V=_*C*4*y;for(let Z=0;Z<E.count;Z++){let X=Z*I;f===!0&&(r.fromBufferAttribute(E,Z),T[V+X+0]=r.x,T[V+X+1]=r.y,T[V+X+2]=r.z,T[V+X+3]=0),g===!0&&(r.fromBufferAttribute(L,Z),T[V+X+4]=r.x,T[V+X+5]=r.y,T[V+X+6]=r.z,T[V+X+7]=0),x===!0&&(r.fromBufferAttribute(D,Z),T[V+X+8]=r.x,T[V+X+9]=r.y,T[V+X+10]=r.z,T[V+X+11]=D.itemSize===4?r.w:1)}}p={count:u,texture:R,size:new _e(_,C)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function _v(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Lf=new Ht,pf=new $s(1,1),Df=new zs,Uf=new Ra,Nf=new Xs,mf=[],gf=[],xf=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=mf[r];if(s===void 0&&(s=new Float32Array(r),mf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xl(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),Tt(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),Tt(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),Tt(t,n)}}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function kv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(pf.compareFunction=bh,s=pf):s=Lf,t.setTexture2D(e||s,r)}function Fv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Uf,r)}function Bv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Nf,r)}function Ov(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Df,r)}function zv(i){switch(i){case 5126:return bv;case 35664:return Mv;case 35665:return Sv;case 35666:return wv;case 35674:return Tv;case 35675:return Ev;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Vv(i,e){i.uniform1fv(this.addr,e)}function Gv(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function Hv(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function Wv(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function Xv(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qv(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yv(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function Zv(i,e){i.uniform2iv(this.addr,e)}function Jv(i,e){i.uniform3iv(this.addr,e)}function Kv(i,e){i.uniform4iv(this.addr,e)}function jv(i,e){i.uniform1uiv(this.addr,e)}function Qv(i,e){i.uniform2uiv(this.addr,e)}function ey(i,e){i.uniform3uiv(this.addr,e)}function ty(i,e){i.uniform4uiv(this.addr,e)}function ny(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Lf,s[o])}function iy(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Uf,s[o])}function ry(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Nf,s[o])}function sy(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Df,s[o])}function oy(i){switch(i){case 5126:return Vv;case 35664:return Gv;case 35665:return Hv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return $v;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return jv;case 36294:return Qv;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return sy}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oy(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function _f(i,e){i.seq.push(e),i.map[e.id]=e}function ay(i,e,t){let n=i.name,r=n.length;for(kh.lastIndex=0;;){let s=kh.exec(n),o=kh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){_f(t,c===void 0?new Fh(a,i,e):new Bh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Oh(a),_f(t,u)),t=u}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ay(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ly=37297,cy=0;function hy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mf=new We;function uy(i){Qe._getMatrix(Mf,Qe.workingColorSpace,i);let e=`mat3( ${Mf.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Bs:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+hy(i.getShaderSource(e),o)}else return r}function dy(i,e){let t=uy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fy(i,e){let t;switch(e){case Pd:t="Linear";break;case Ld:t="Reinhard";break;case Dd:t="Cineon";break;case Ud:t="ACESFilmic";break;case kd:t="AgX";break;case Fd:t="Neutral";break;case Nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hl=new U;function py(){Qe.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function gy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function To(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(vy,_y)}var yy=new Map;function _y(i,e){let t=Ye[e];if(t===void 0){let n=yy.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(by,My)}function My(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Sy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function wy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case tr:e="ENVMAP_TYPE_CUBE";break;case xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ty(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(e="ENVMAP_MODE_REFRACTION"),e}function Ey(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case go:e="ENVMAP_BLENDING_MULTIPLY";break;case Rd:e="ENVMAP_BLENDING_MIX";break;case Id:e="ENVMAP_BLENDING_ADD";break}return e}function Ay(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Sy(t),c=wy(t),h=Ty(t),u=Ey(t),p=Ay(t),f=my(t),g=gy(s),x=r.createProgram(),m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(To).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(To).join(`
`),d.length>0&&(d+=`
`)):(m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),d=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ai?fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,dy("linearToOutputTexel",t.outputColorSpace),py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),o=zh(o),o=wf(o,t),o=Tf(o,t),a=zh(a),a=wf(a,t),a=Tf(a,t),o=Ef(o),a=Ef(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=b+m+o,_=b+d+a,C=bf(r,r.VERTEX_SHADER,v),T=bf(r,r.FRAGMENT_SHADER,_);r.attachShader(x,C),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(E){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x).trim(),D=r.getShaderInfoLog(C).trim(),V=r.getShaderInfoLog(T).trim(),Z=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,C,T);else{let W=Sf(r,C,"vertex"),N=Sf(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+W+`
`+N)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||V==="")&&(X=!1);X&&(E.diagnostics={runnable:Z,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:V,prefix:d}})}r.deleteShader(C),r.deleteShader(T),I=new rs(r,x),M=xy(r,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,ly)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var Ry=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}};function Iy(i,e,t,n,r,s,o){let a=new Vs,l=new Vh,c=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,E,L,D){let V=L.fog,Z=D.geometry,X=M.isMeshStandardMaterial?L.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),N=W&&W.mapping===xo?W.image.height:null,K=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,G=ee!==void 0?ee.length:0,ue=0;Z.morphAttributes.position!==void 0&&(ue=1),Z.morphAttributes.normal!==void 0&&(ue=2),Z.morphAttributes.color!==void 0&&(ue=3);let ge,H,te,xe;if(K){let st=zn[K];ge=st.vertexShader,H=st.fragmentShader}else ge=M.vertexShader,H=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),xe=l.getFragmentShaderID(M);let de=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),se=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,ve=!!M.map,ce=!!M.matcap,he=!!W,P=!!M.aoMap,ze=!!M.lightMap,oe=!!M.bumpMap,ae=!!M.normalMap,O=!!M.displacementMap,F=!!M.emissiveMap,k=!!M.metalnessMap,w=!!M.roughnessMap,S=M.anisotropy>0,B=M.clearcoat>0,Y=M.dispersion>0,Q=M.iridescence>0,j=M.sheen>0,ye=M.transmission>0,me=S&&!!M.anisotropyMap,Me=B&&!!M.clearcoatMap,Be=B&&!!M.clearcoatNormalMap,pe=B&&!!M.clearcoatRoughnessMap,Te=Q&&!!M.iridescenceMap,De=Q&&!!M.iridescenceThicknessMap,Ue=j&&!!M.sheenColorMap,we=j&&!!M.sheenRoughnessMap,$e=!!M.specularMap,qe=!!M.specularColorMap,dt=!!M.specularIntensityMap,q=ye&&!!M.transmissionMap,Ae=ye&&!!M.thicknessMap,le=!!M.gradientMap,fe=!!M.alphaMap,Re=M.alphaTest>0,Ce=!!M.alphaHash,Xe=!!M.extensions,vt=ai;M.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Nt={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:H,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:se,instancingColor:se&&D.instanceColor!==null,instancingMorph:se&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Xi,alphaToCoverage:!!M.alphaToCoverage,map:ve,matcap:ce,envMap:he,envMapMode:he&&W.mapping,envMapCubeUVHeight:N,aoMap:P,lightMap:ze,bumpMap:oe,normalMap:ae,displacementMap:p&&O,emissiveMap:F,normalMapObjectSpace:ae&&M.normalMapType===Vd,normalMapTangentSpace:ae&&M.normalMapType===zl,metalnessMap:k,roughnessMap:w,anisotropy:S,anisotropyMap:me,clearcoat:B,clearcoatMap:Me,clearcoatNormalMap:Be,clearcoatRoughnessMap:pe,dispersion:Y,iridescence:Q,iridescenceMap:Te,iridescenceThicknessMap:De,sheen:j,sheenColorMap:Ue,sheenRoughnessMap:we,specularMap:$e,specularColorMap:qe,specularIntensityMap:dt,transmission:ye,transmissionMap:q,thicknessMap:Ae,gradientMap:le,opaque:M.transparent===!1&&M.blending===Hi&&M.alphaToCoverage===!1,alphaMap:fe,alphaTest:Re,alphaHash:Ce,combine:M.combine,mapUv:ve&&x(M.map.channel),aoMapUv:P&&x(M.aoMap.channel),lightMapUv:ze&&x(M.lightMap.channel),bumpMapUv:oe&&x(M.bumpMap.channel),normalMapUv:ae&&x(M.normalMap.channel),displacementMapUv:O&&x(M.displacementMap.channel),emissiveMapUv:F&&x(M.emissiveMap.channel),metalnessMapUv:k&&x(M.metalnessMap.channel),roughnessMapUv:w&&x(M.roughnessMap.channel),anisotropyMapUv:me&&x(M.anisotropyMap.channel),clearcoatMapUv:Me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Be&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(M.sheenRoughnessMap.channel),specularMapUv:$e&&x(M.specularMap.channel),specularColorMapUv:qe&&x(M.specularColorMap.channel),specularIntensityMapUv:dt&&x(M.specularIntensityMap.channel),transmissionMapUv:q&&x(M.transmissionMap.channel),thicknessMapUv:Ae&&x(M.thicknessMap.channel),alphaMapUv:fe&&x(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ae||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Z.attributes.uv&&(ve||fe),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:z,skinning:D.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ue,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:ve&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:F&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===St,flipSided:M.side===Ct,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&M.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)y.push(E),y.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(y,M),v(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],E;if(y){let L=zn[y];E=ef.clone(L.uniforms)}else E=M.uniforms;return E}function C(M,y){let E;for(let L=0,D=h.length;L<D;L++){let V=h[L];if(V.cacheKey===y){E=V,++E.usedTimes;break}}return E===void 0&&(E=new Cy(i,y,M,s),h.push(E)),E}function T(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:I}}function Py(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ly(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,p,f,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,p,f,g,x,m){let d=o(u,p,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?r.push(d):t.push(d)}function l(u,p,f,g,x,m){let d=o(u,p,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,p){t.length>1&&t.sort(u||Ly),n.length>1&&n.sort(p||Cf),r.length>1&&r.sort(p||Cf)}function h(){for(let u=e,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Dy(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Rf,i.set(n,[o])):r>=s.length?(o=new Rf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Ny(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ky=0;function Fy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function By(i){let e=new Uy,t=Ny(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let r=new U,s=new ut,o=new ut;function a(c){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,b=0,v=0,_=0,C=0,T=0,R=0;c.sort(Fy);for(let M=0,y=c.length;M<y;M++){let E=c[M],L=E.color,D=E.intensity,V=E.distance,Z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*D,u+=L.g*D,p+=L.b*D;else if(E.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(E.sh.coefficients[X],D);R++}else if(E.isDirectionalLight){let X=e.get(E);if(X.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,N=t.get(E);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=E.shadow.matrix,b++}n.directional[f]=X,f++}else if(E.isSpotLight){let X=e.get(E);X.position.setFromMatrixPosition(E.matrixWorld),X.color.copy(L).multiplyScalar(D),X.distance=V,X.coneCos=Math.cos(E.angle),X.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),X.decay=E.decay,n.spot[x]=X;let W=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,W.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=W.matrix,E.castShadow){let N=t.get(E);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=Z,_++}x++}else if(E.isRectAreaLight){let X=e.get(E);X.color.copy(L).multiplyScalar(D),X.halfWidth.set(E.width*.5,0,0),X.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=X,m++}else if(E.isPointLight){let X=e.get(E);if(X.color.copy(E.color).multiplyScalar(E.intensity),X.distance=E.distance,X.decay=E.decay,E.castShadow){let W=E.shadow,N=t.get(E);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=E.shadow.matrix,v++}n.point[g]=X,g++}else if(E.isHemisphereLight){let X=e.get(E);X.skyColor.copy(E.color).multiplyScalar(D),X.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==C||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=C,I.numLightProbes=R,n.version=ky++)}function l(c,h){let u=0,p=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let v=c[d];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function If(i){let e=new By(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Oy(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new If(i),e.set(r,[a])):s>=o.length?(a=new If(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`;function Gy(i,e,t){let n=new Wr,r=new _e,s=new _e,o=new at,a=new za({depthPacking:zd}),l=new Va,c={},h=t.maxTextureSize,u={[ii]:Ct,[Ct]:ii,[St]:St},p=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:zy,fragmentShader:Vy}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let d=this.type;this.render=function(T,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(oi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=d!==Fn&&this.type===Fn,V=d===Fn&&this.type!==Fn;for(let Z=0,X=T.length;Z<X;Z++){let W=T[Z],N=W.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let K=N.getFrameExtents();if(r.multiply(K),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,N.mapSize.y=s.y)),N.map===null||D===!0||V===!0){let G=this.type!==Fn?{minFilter:on,magFilter:on}:{};N.map!==null&&N.map.dispose(),N.map=new an(r.x,r.y,G),N.map.texture.name=W.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let ee=N.getViewportCount();for(let G=0;G<ee;G++){let ue=N.getViewport(G);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),L.viewport(o),N.updateMatrices(W,G),n=N.getFrustum(),_(R,I,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===Fn&&b(N,I),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,E)};function b(T,R){let I=e.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new an(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,p,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,f,x,null)}function v(T,R,I,M){let y=null,E=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)y=E;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=y.uuid,D=R.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let Z=V[D];Z===void 0&&(Z=y.clone(),V[D]=Z,R.addEventListener("dispose",C)),y=Z}if(y.visible=R.visible,y.wireframe=R.wireframe,M===Fn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=I}return y}function _(T,R,I,M,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Fn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let D=e.update(T),V=T.material;if(Array.isArray(V)){let Z=D.groups;for(let X=0,W=Z.length;X<W;X++){let N=Z[X],K=V[N.materialIndex];if(K&&K.visible){let ee=v(T,K,M,y);T.onBeforeShadow(i,T,R,I,D,ee,N),i.renderBufferDirect(I,null,D,ee,T,N),T.onAfterShadow(i,T,R,I,D,ee,N)}}}else if(V.visible){let Z=v(T,V,M,y);T.onBeforeShadow(i,T,R,I,D,Z,null),i.renderBufferDirect(I,null,D,Z,T,null),T.onAfterShadow(i,T,R,I,D,Z,null)}}let L=T.children;for(let D=0,V=L.length;D<V;D++)_(L[D],R,I,M,y)}function C(T){T.target.removeEventListener("dispose",C);for(let I in c){let M=c[I],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Hy={[ja]:Qa,[el]:il,[tl]:rl,[Wi]:nl,[Qa]:ja,[il]:el,[rl]:tl,[nl]:Wi};function Wy(i,e){function t(){let q=!1,Ae=new at,le=null,fe=new at(0,0,0,0);return{setMask:function(Re){le!==Re&&!q&&(i.colorMask(Re,Re,Re,Re),le=Re)},setLocked:function(Re){q=Re},setClear:function(Re,Ce,Xe,vt,Nt){Nt===!0&&(Re*=vt,Ce*=vt,Xe*=vt),Ae.set(Re,Ce,Xe,vt),fe.equals(Ae)===!1&&(i.clearColor(Re,Ce,Xe,vt),fe.copy(Ae))},reset:function(){q=!1,le=null,fe.set(-1,0,0,0)}}}function n(){let q=!1,Ae=!1,le=null,fe=null,Re=null;return{setReversed:function(Ce){if(Ae!==Ce){let Xe=e.get("EXT_clip_control");Ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Ae=Ce;let vt=Re;Re=null,this.setClear(vt)}},getReversed:function(){return Ae},setTest:function(Ce){Ce?de(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(Ce){le!==Ce&&!q&&(i.depthMask(Ce),le=Ce)},setFunc:function(Ce){if(Ae&&(Ce=Hy[Ce]),fe!==Ce){switch(Ce){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Ce}},setLocked:function(Ce){q=Ce},setClear:function(Ce){Re!==Ce&&(Ae&&(Ce=1-Ce),i.clearDepth(Ce),Re=Ce)},reset:function(){q=!1,le=null,fe=null,Re=null,Ae=!1}}}function r(){let q=!1,Ae=null,le=null,fe=null,Re=null,Ce=null,Xe=null,vt=null,Nt=null;return{setTest:function(st){q||(st?de(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(st){Ae!==st&&!q&&(i.stencilMask(st),Ae=st)},setFunc:function(st,yn,Zn){(le!==st||fe!==yn||Re!==Zn)&&(i.stencilFunc(st,yn,Zn),le=st,fe=yn,Re=Zn)},setOp:function(st,yn,Zn){(Ce!==st||Xe!==yn||vt!==Zn)&&(i.stencilOp(st,yn,Zn),Ce=st,Xe=yn,vt=Zn)},setLocked:function(st){q=st},setClear:function(st){Nt!==st&&(i.clearStencil(st),Nt=st)},reset:function(){q=!1,Ae=null,le=null,fe=null,Re=null,Ce=null,Xe=null,vt=null,Nt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,b=null,v=null,_=null,C=null,T=null,R=new Ne(0,0,0),I=0,M=!1,y=null,E=null,L=null,D=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),X=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),X=W>=2);let K=null,ee={},G=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),ge=new at().fromArray(G),H=new at().fromArray(ue);function te(q,Ae,le,fe){let Re=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(q,Ce),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<le;Xe++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(Ae+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Ce}let xe={};xe[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(Wi),oe(!1),ae(oh),de(i.CULL_FACE),P(oi);function de(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function z(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function se(q,Ae){return u[q]!==Ae?(i.bindFramebuffer(q,Ae),u[q]=Ae,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ae),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function re(q,Ae){let le=f,fe=!1;if(q){le=p.get(Ae),le===void 0&&(le=[],p.set(Ae,le));let Re=q.textures;if(le.length!==Re.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Xe=Re.length;Ce<Xe;Ce++)le[Ce]=i.COLOR_ATTACHMENT0+Ce;le.length=Re.length,fe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,fe=!0);fe&&i.drawBuffers(le)}function ve(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let ce={[Mi]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[fd]:i.FUNC_REVERSE_SUBTRACT};ce[pd]=i.MIN,ce[md]=i.MAX;let he={[gd]:i.ZERO,[xd]:i.ONE,[vd]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[_d]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function P(q,Ae,le,fe,Re,Ce,Xe,vt,Nt,st){if(q===oi){x===!0&&(z(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),q!==ud){if(q!==m||st!==M){if((d!==Mi||_!==Mi)&&(i.blendEquation(i.FUNC_ADD),d=Mi,_=Mi),st)switch(q){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}b=null,v=null,C=null,T=null,R.set(0,0,0),I=0,m=q,M=st}return}Re=Re||Ae,Ce=Ce||le,Xe=Xe||fe,(Ae!==d||Re!==_)&&(i.blendEquationSeparate(ce[Ae],ce[Re]),d=Ae,_=Re),(le!==b||fe!==v||Ce!==C||Xe!==T)&&(i.blendFuncSeparate(he[le],he[fe],he[Ce],he[Xe]),b=le,v=fe,C=Ce,T=Xe),(vt.equals(R)===!1||Nt!==I)&&(i.blendColor(vt.r,vt.g,vt.b,Nt),R.copy(vt),I=Nt),m=q,M=!1}function ze(q,Ae){q.side===St?z(i.CULL_FACE):de(i.CULL_FACE);let le=q.side===Ct;Ae&&(le=!le),oe(le),q.blending===Hi&&q.transparent===!1?P(oi):P(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);let fe=q.stencilWrite;a.setTest(fe),fe&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),F(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(q){y!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),y=q)}function ae(q){q!==ld?(de(i.CULL_FACE),q!==E&&(q===oh?i.cullFace(i.BACK):q===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),E=q}function O(q){q!==L&&(X&&i.lineWidth(q),L=q)}function F(q,Ae,le){q?(de(i.POLYGON_OFFSET_FILL),(D!==Ae||V!==le)&&(i.polygonOffset(Ae,le),D=Ae,V=le)):z(i.POLYGON_OFFSET_FILL)}function k(q){q?de(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function w(q){q===void 0&&(q=i.TEXTURE0+Z-1),K!==q&&(i.activeTexture(q),K=q)}function S(q,Ae,le){le===void 0&&(K===null?le=i.TEXTURE0+Z-1:le=K);let fe=ee[le];fe===void 0&&(fe={type:void 0,texture:void 0},ee[le]=fe),(fe.type!==q||fe.texture!==Ae)&&(K!==le&&(i.activeTexture(le),K=le),i.bindTexture(q,Ae||xe[q]),fe.type=q,fe.texture=Ae)}function B(){let q=ee[K];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Y(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Te(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ue(q){ge.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ge.copy(q))}function we(q){H.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),H.copy(q))}function $e(q,Ae){let le=c.get(Ae);le===void 0&&(le=new WeakMap,c.set(Ae,le));let fe=le.get(q);fe===void 0&&(fe=i.getUniformBlockIndex(Ae,q.name),le.set(q,fe))}function qe(q,Ae){let fe=c.get(Ae).get(q);l.get(Ae)!==fe&&(i.uniformBlockBinding(Ae,fe,q.__bindingPointIndex),l.set(Ae,fe))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ee={},u={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,b=null,v=null,_=null,C=null,T=null,R=new Ne(0,0,0),I=0,M=!1,y=null,E=null,L=null,D=null,V=null,ge.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:de,disable:z,bindFramebuffer:se,drawBuffers:re,useProgram:ve,setBlending:P,setMaterial:ze,setFlipSided:oe,setCullFace:ae,setLineWidth:O,setPolygonOffset:F,setScissorTest:k,activeTexture:w,bindTexture:S,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:Te,texImage3D:De,updateUBOMapping:$e,uniformBlockBinding:qe,texStorage2D:Be,texStorage3D:pe,texSubImage2D:j,texSubImage3D:ye,compressedTexSubImage2D:me,compressedTexSubImage3D:Me,scissor:Ue,viewport:we,reset:dt}}function Xy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return f?new OffscreenCanvas(w,S):Or("canvas")}function x(w,S,B){let Y=1,Q=k(w);if((Q.width>B||Q.height>B)&&(Y=B/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let j=Math.floor(Y*Q.width),ye=Math.floor(Y*Q.height);u===void 0&&(u=g(j,ye));let me=S?g(j,ye):u;return me.width=j,me.height=ye,me.getContext("2d").drawImage(w,0,0,j,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+ye+")."),me}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,S,B,Y,Q=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=S;if(S===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),S===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),S===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){let ye=Q?Bs:Qe.getTransfer(Y);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=ye===lt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(w,S){let B;return w?S===null||S===Ri||S===es?B=i.DEPTH24_STENCIL8:S===On?B=i.DEPTH32F_STENCIL8:S===jr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===es?B=i.DEPTH_COMPONENT24:S===On?B=i.DEPTH_COMPONENT32F:S===jr&&(B=i.DEPTH_COMPONENT16),B}function C(w,S){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==on&&w.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&h.delete(S)}function R(w){let S=w.target;S.removeEventListener("dispose",R),y(S)}function I(w){let S=n.get(w);if(S.__webglInit===void 0)return;let B=w.source,Y=p.get(B);if(Y){let Q=Y[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(w),Object.keys(Y).length===0&&p.delete(B)}n.remove(w)}function M(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let B=w.source,Y=p.get(B);delete Y[S.__cacheKey],o.memory.textures--}function y(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let Q=0;Q<S.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=w.textures;for(let Y=0,Q=B.length;Y<Q;Y++){let j=n.get(B[Y]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(w)}let E=0;function L(){E=0}function D(){let w=E;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),E+=1,w}function V(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function Z(w,S){let B=n.get(w);if(w.isVideoTexture&&O(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(B,w,S);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function X(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){H(B,w,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function W(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){H(B,w,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function N(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){te(B,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let K={[Nn]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},ee={[on]:i.NEAREST,[Bd]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},G={[Gd]:i.NEVER,[$d]:i.ALWAYS,[Hd]:i.LESS,[bh]:i.LEQUAL,[Wd]:i.EQUAL,[Yd]:i.GEQUAL,[Xd]:i.GREATER,[qd]:i.NOTEQUAL};function ue(w,S){if(S.type===On&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===al||S.magFilter===vo||S.magFilter===Ci||S.minFilter===Tn||S.minFilter===al||S.minFilter===vo||S.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,K[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ee[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ee[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,G[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==vo&&S.minFilter!==Ci||S.type===On&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ge(w,S){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let Y=S.source,Q=p.get(Y);Q===void 0&&(Q={},p.set(Y,Q));let j=V(S);if(j!==w.__cacheKey){Q[j]===void 0&&(Q[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[j].usedTimes++;let ye=Q[w.__cacheKey];ye!==void 0&&(Q[w.__cacheKey].usedTimes--,ye.usedTimes===0&&M(S)),w.__cacheKey=j,w.__webglTexture=Q[j].texture}return B}function H(w,S,B){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=ge(w,S),j=S.source;t.bindTexture(Y,w.__webglTexture,i.TEXTURE0+B);let ye=n.get(j);if(j.version!==ye.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let me=Qe.getPrimaries(Qe.workingColorSpace),Me=S.colorSpace===li?null:Qe.getPrimaries(S.colorSpace),Be=S.colorSpace===li||me===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let pe=x(S.image,!1,r.maxTextureSize);pe=F(S,pe);let Te=s.convert(S.format,S.colorSpace),De=s.convert(S.type),Ue=v(S.internalFormat,Te,De,S.colorSpace,S.isVideoTexture);ue(Y,S);let we,$e=S.mipmaps,qe=S.isVideoTexture!==!0,dt=ye.__version===void 0||Q===!0,q=j.dataReady,Ae=C(S,pe);if(S.isDepthTexture)Ue=_(S.format===ts,S.type),dt&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Ue,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ue,pe.width,pe.height,0,Te,De,null));else if(S.isDataTexture)if($e.length>0){qe&&dt&&t.texStorage2D(i.TEXTURE_2D,Ae,Ue,$e[0].width,$e[0].height);for(let le=0,fe=$e.length;le<fe;le++)we=$e[le],qe?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,we.width,we.height,Te,De,we.data):t.texImage2D(i.TEXTURE_2D,le,Ue,we.width,we.height,0,Te,De,we.data);S.generateMipmaps=!1}else qe?(dt&&t.texStorage2D(i.TEXTURE_2D,Ae,Ue,pe.width,pe.height),q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,Te,De,pe.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,pe.width,pe.height,0,Te,De,pe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qe&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ue,$e[0].width,$e[0].height,pe.depth);for(let le=0,fe=$e.length;le<fe;le++)if(we=$e[le],S.format!==fn)if(Te!==null)if(qe){if(q)if(S.layerUpdates.size>0){let Re=Ih(we.width,we.height,S.format,S.type);for(let Ce of S.layerUpdates){let Xe=we.data.subarray(Ce*Re/we.data.BYTES_PER_ELEMENT,(Ce+1)*Re/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ce,we.width,we.height,1,Te,Xe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,pe.depth,Te,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ue,we.width,we.height,pe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,pe.depth,Te,De,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ue,we.width,we.height,pe.depth,0,Te,De,we.data)}else{qe&&dt&&t.texStorage2D(i.TEXTURE_2D,Ae,Ue,$e[0].width,$e[0].height);for(let le=0,fe=$e.length;le<fe;le++)we=$e[le],S.format!==fn?Te!==null?qe?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ue,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,we.width,we.height,Te,De,we.data):t.texImage2D(i.TEXTURE_2D,le,Ue,we.width,we.height,0,Te,De,we.data)}else if(S.isDataArrayTexture)if(qe){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ue,pe.width,pe.height,pe.depth),q)if(S.layerUpdates.size>0){let le=Ih(pe.width,pe.height,S.format,S.type);for(let fe of S.layerUpdates){let Re=pe.data.subarray(fe*le/pe.data.BYTES_PER_ELEMENT,(fe+1)*le/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,pe.width,pe.height,1,Te,De,Re)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,De,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,pe.width,pe.height,pe.depth,0,Te,De,pe.data);else if(S.isData3DTexture)qe?(dt&&t.texStorage3D(i.TEXTURE_3D,Ae,Ue,pe.width,pe.height,pe.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,De,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,pe.width,pe.height,pe.depth,0,Te,De,pe.data);else if(S.isFramebufferTexture){if(dt)if(qe)t.texStorage2D(i.TEXTURE_2D,Ae,Ue,pe.width,pe.height);else{let le=pe.width,fe=pe.height;for(let Re=0;Re<Ae;Re++)t.texImage2D(i.TEXTURE_2D,Re,Ue,le,fe,0,Te,De,null),le>>=1,fe>>=1}}else if($e.length>0){if(qe&&dt){let le=k($e[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ue,le.width,le.height)}for(let le=0,fe=$e.length;le<fe;le++)we=$e[le],qe?q&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Te,De,we):t.texImage2D(i.TEXTURE_2D,le,Ue,Te,De,we);S.generateMipmaps=!1}else if(qe){if(dt){let le=k(pe);t.texStorage2D(i.TEXTURE_2D,Ae,Ue,le.width,le.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,De,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Te,De,pe);m(S)&&d(Y),ye.__version=j.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function te(w,S,B){if(S.image.length!==6)return;let Y=ge(w,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let j=n.get(Q);if(Q.version!==j.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let ye=Qe.getPrimaries(Qe.workingColorSpace),me=S.colorSpace===li?null:Qe.getPrimaries(S.colorSpace),Me=S.colorSpace===li||ye===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Be=S.isCompressedTexture||S.image[0].isCompressedTexture,pe=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let fe=0;fe<6;fe++)!Be&&!pe?Te[fe]=x(S.image[fe],!0,r.maxCubemapSize):Te[fe]=pe?S.image[fe].image:S.image[fe],Te[fe]=F(S,Te[fe]);let De=Te[0],Ue=s.convert(S.format,S.colorSpace),we=s.convert(S.type),$e=v(S.internalFormat,Ue,we,S.colorSpace),qe=S.isVideoTexture!==!0,dt=j.__version===void 0||Y===!0,q=Q.dataReady,Ae=C(S,De);ue(i.TEXTURE_CUBE_MAP,S);let le;if(Be){qe&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,$e,De.width,De.height);for(let fe=0;fe<6;fe++){le=Te[fe].mipmaps;for(let Re=0;Re<le.length;Re++){let Ce=le[Re];S.format!==fn?Ue!==null?qe?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re,0,0,Ce.width,Ce.height,Ue,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re,$e,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re,0,0,Ce.width,Ce.height,Ue,we,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re,$e,Ce.width,Ce.height,0,Ue,we,Ce.data)}}}else{if(le=S.mipmaps,qe&&dt){le.length>0&&Ae++;let fe=k(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,$e,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(pe){qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Te[fe].width,Te[fe].height,Ue,we,Te[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,$e,Te[fe].width,Te[fe].height,0,Ue,we,Te[fe].data);for(let Re=0;Re<le.length;Re++){let Xe=le[Re].image[fe].image;qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re+1,0,0,Xe.width,Xe.height,Ue,we,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re+1,$e,Xe.width,Xe.height,0,Ue,we,Xe.data)}}else{qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ue,we,Te[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,$e,Ue,we,Te[fe]);for(let Re=0;Re<le.length;Re++){let Ce=le[Re];qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re+1,0,0,Ue,we,Ce.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re+1,$e,Ue,we,Ce.image[fe])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),j.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function xe(w,S,B,Y,Q,j){let ye=s.convert(B.format,B.colorSpace),me=s.convert(B.type),Me=v(B.internalFormat,ye,me,B.colorSpace),Be=n.get(S),pe=n.get(B);if(pe.__renderTarget=S,!Be.__hasExternalTextures){let Te=Math.max(1,S.width>>j),De=Math.max(1,S.height>>j);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,Me,Te,De,S.depth,0,ye,me,null):t.texImage2D(Q,j,Me,Te,De,0,ye,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,pe.__webglTexture,0,oe(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,pe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(w,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let Y=S.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,j=_(S.stencilBuffer,Q),ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=oe(S);ae(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,j,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,w)}else{let Y=S.textures;for(let Q=0;Q<Y.length;Q++){let j=Y[Q],ye=s.convert(j.format,j.colorSpace),me=s.convert(j.type),Me=v(j.internalFormat,ye,me,j.colorSpace),Be=oe(S);B&&ae(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Me,S.width,S.height):ae(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Me,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let Q=Y.__webglTexture,j=oe(S);if(S.depthTexture.format===Fr)ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===ts)ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function se(w){let S=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Y}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");z(S.__webglFramebuffer,w)}else if(B){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),de(S.__webglDepthbuffer[Y],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),de(S.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(w,S,B){let Y=n.get(w);S!==void 0&&xe(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&se(w)}function ve(w){let S=w.texture,B=n.get(w),Y=n.get(S);w.addEventListener("dispose",R);let Q=w.textures,j=w.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),j){B.__webglFramebuffer=[];for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[me]=[];for(let Me=0;Me<S.mipmaps.length;Me++)B.__webglFramebuffer[me][Me]=i.createFramebuffer()}else B.__webglFramebuffer[me]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)B.__webglFramebuffer[me]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ye)for(let me=0,Me=Q.length;me<Me;me++){let Be=n.get(Q[me]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ae(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let me=0;me<Q.length;me++){let Me=Q[me];B.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[me]);let Be=s.convert(Me.format,Me.colorSpace),pe=s.convert(Me.type),Te=v(Me.internalFormat,Be,pe,Me.colorSpace,w.isXRRenderTarget===!0),De=oe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,B.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),de(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ue(i.TEXTURE_CUBE_MAP,S);for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)xe(B.__webglFramebuffer[me][Me],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Me);else xe(B.__webglFramebuffer[me],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let me=0,Me=Q.length;me<Me;me++){let Be=Q[me],pe=n.get(Be);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),ue(i.TEXTURE_2D,Be),xe(B.__webglFramebuffer,w,Be,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(Be)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Y.__webglTexture),ue(me,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)xe(B.__webglFramebuffer[Me],w,S,i.COLOR_ATTACHMENT0,me,Me);else xe(B.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,me,0);m(S)&&d(me),t.unbindTexture()}w.depthBuffer&&se(w)}function ce(w){let S=w.textures;for(let B=0,Y=S.length;B<Y;B++){let Q=S[B];if(m(Q)){let j=b(w),ye=n.get(Q).__webglTexture;t.bindTexture(j,ye),d(j),t.unbindTexture()}}}let he=[],P=[];function ze(w){if(w.samples>0){if(ae(w)===!1){let S=w.textures,B=w.width,Y=w.height,Q=i.COLOR_BUFFER_BIT,j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(w),me=S.length>1;if(me)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Me]);let Be=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,Q,i.NEAREST),l===!0&&(he.length=0,P.length=0,he.push(i.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(he.push(j),P.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Me]);let Be=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function oe(w){return Math.min(r.maxSamples,w.samples)}function ae(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function O(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function F(w,S){let B=w.colorSpace,Y=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Xi&&B!==li&&(Qe.getTransfer(B)===lt?(Y!==fn||Q!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function k(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=W,this.setTextureCube=N,this.rebindTextures=re,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ae}function qy(i,e){function t(n,r=li){let s,o=Qe.getTransfer(r);if(n===Bn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.BYTE;if(n===dh)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Qr)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===fn)return i.RGBA;if(n===gh)return i.LUMINANCE;if(n===xh)return i.LUMINANCE_ALPHA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===yo||n===_o||n===bo||n===Mo)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===_l)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vl||n===yl)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_l)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===Nl||n===kl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===So)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===Fl||n===Bl||n===Ol)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===So)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$y=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Ht,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:Yy,fragmentShader:$y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends ri{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,x=new Hh,m=t.getContextAttributes(),d=null,b=null,v=[],_=[],C=new _e,T=null,R=new Pt;R.viewport=new at;let I=new Pt;I.viewport=new at;let M=[R,I],y=new Ka,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let te=v[H];return te===void 0&&(te=new Gr,v[H]=te),te.getTargetRaySpace()},this.getControllerGrip=function(H){let te=v[H];return te===void 0&&(te=new Gr,v[H]=te),te.getGripSpace()},this.getHand=function(H){let te=v[H];return te===void 0&&(te=new Gr,v[H]=te),te.getHandSpace()};function D(H){let te=_.indexOf(H.inputSource);if(te===-1)return;let xe=v[te];xe!==void 0&&(xe.update(H.inputSource,H.frame,c||o),xe.dispatchEvent({type:H.type,data:H.inputSource}))}function V(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Z);for(let H=0;H<v.length;H++){let te=_[H];te!==null&&(_[H]=null,v[H].disconnect(te))}E=null,L=null,x.reset(),e.setRenderTarget(d),f=null,p=null,u=null,r=null,b=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,de=null,z=null;m.depth&&(z=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?ts:Fr,de=m.stencil?es:Ri);let se={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:s};u=new XRWebGLBinding(r,t),p=u.createProjectionLayer(se),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new an(p.textureWidth,p.textureHeight,{format:fn,type:Bn,depthTexture:new $s(p.textureWidth,p.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new an(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(H){for(let te=0;te<H.removed.length;te++){let xe=H.removed[te],de=_.indexOf(xe);de>=0&&(_[de]=null,v[de].disconnect(xe))}for(let te=0;te<H.added.length;te++){let xe=H.added[te],de=_.indexOf(xe);if(de===-1){for(let se=0;se<v.length;se++)if(se>=_.length){_.push(xe),de=se;break}else if(_[se]===null){_[se]=xe,de=se;break}if(de===-1)break}let z=v[de];z&&z.connect(xe)}}let X=new U,W=new U;function N(H,te,xe){X.setFromMatrixPosition(te.matrixWorld),W.setFromMatrixPosition(xe.matrixWorld);let de=X.distanceTo(W),z=te.projectionMatrix.elements,se=xe.projectionMatrix.elements,re=z[14]/(z[10]-1),ve=z[14]/(z[10]+1),ce=(z[9]+1)/z[5],he=(z[9]-1)/z[5],P=(z[8]-1)/z[0],ze=(se[8]+1)/se[0],oe=re*P,ae=re*ze,O=de/(-P+ze),F=O*-P;if(te.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(F),H.translateZ(O),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),z[10]===-1)H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let k=re+O,w=ve+O,S=oe-F,B=ae+(de-F),Y=ce*ve/w*k,Q=he*ve/w*k;H.projectionMatrix.makePerspective(S,B,Y,Q,k,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function K(H,te){te===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(te.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let te=H.near,xe=H.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),y.near=I.near=R.near=te,y.far=I.far=R.far=xe,(E!==y.near||L!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,L=y.far),R.layers.mask=H.layers.mask|2,I.layers.mask=H.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;let de=H.parent,z=y.cameras;K(y,de);for(let se=0;se<z.length;se++)K(z[se],de);z.length===2?N(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),ee(H,y,de)};function ee(H,te,xe){xe===null?H.matrix.copy(te.matrixWorld):(H.matrix.copy(xe.matrixWorld),H.matrix.invert(),H.matrix.multiply(te.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Br*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let G=null;function ue(H,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let de=!1;xe.length!==y.cameras.length&&(y.cameras.length=0,de=!0);for(let re=0;re<xe.length;re++){let ve=xe[re],ce=null;if(f!==null)ce=f.getViewport(ve);else{let P=u.getViewSubImage(p,ve);ce=P.viewport,re===0&&(e.setRenderTargetTextures(b,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(b))}let he=M[re];he===void 0&&(he=new Pt,he.layers.enable(re),he.viewport=new at,M[re]=he),he.matrix.fromArray(ve.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ve.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ce.x,ce.y,ce.width,ce.height),re===0&&(y.matrix.copy(he.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),de===!0&&y.cameras.push(he)}let z=r.enabledFeatures;if(z&&z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let re=u.getDepthInformation(xe[0]);re&&re.isValid&&re.texture&&x.init(e,re,r.renderState)}}for(let xe=0;xe<v.length;xe++){let de=_[xe],z=v[xe];de!==null&&z!==void 0&&z.update(de,te,c||o)}G&&G(H,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let ge=new Pf;ge.setAnimationLoop(ue),this.setAnimationLoop=function(H){G=H},this.dispose=function(){}}},rr=new cn,Zy=new ut;function Jy(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Eh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,b,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ct&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ct&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,rr.copy(_),rr.x*=-1,rr.y*=-1,rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),m.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(rr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ct&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ky(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let _=v.program;n.uniformBlockBinding(b,_)}function c(b,v){let _=r[b.id];_===void 0&&(g(b),_=h(b),r[b.id]=_,b.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(b,C);let T=e.render.frame;s[b.id]!==T&&(p(b),s[b.id]=T)}function h(b){let v=u();b.__bindingPointIndex=v;let _=i.createBuffer(),C=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let v=r[b.id],_=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=_.length;T<R;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,y=I.length;M<y;M++){let E=I[M];if(f(E,T,M,C)===!0){let L=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],V=0;for(let Z=0;Z<D.length;Z++){let X=D[Z],W=x(X);typeof X=="number"||typeof X=="boolean"?(E.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,L+V,E.__data)):X.isMatrix3?(E.__data[0]=X.elements[0],E.__data[1]=X.elements[1],E.__data[2]=X.elements[2],E.__data[3]=0,E.__data[4]=X.elements[3],E.__data[5]=X.elements[4],E.__data[6]=X.elements[5],E.__data[7]=0,E.__data[8]=X.elements[6],E.__data[9]=X.elements[7],E.__data[10]=X.elements[8],E.__data[11]=0):(X.toArray(E.__data,V),V+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,v,_,C){let T=b.value,R=v+"_"+_;if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:C[R]=T.clone(),!0;{let I=C[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return C[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(b){let v=b.uniforms,_=0,C=16;for(let R=0,I=v.length;R<I;R++){let M=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,E=M.length;y<E;y++){let L=M[y],D=Array.isArray(L.value)?L.value:[L.value];for(let V=0,Z=D.length;V<Z;V++){let X=D[V],W=x(X),N=_%C,K=N%W.boundary,ee=N+K;_+=K,ee!==0&&C-ee<W.storage&&(_+=C-ee),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=W.storage}}}let T=_%C;return T>0&&(_+=C-T),b.__size=_,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var ss=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1;this._outputColorSpace=ht;let T=0,R=0,I=null,M=-1,y=null,E=new at,L=new at,D=null,V=new Ne(0),Z=0,X=t.width,W=t.height,N=1,K=null,ee=null,G=new at(0,0,X,W),ue=new at(0,0,X,W),ge=!1,H=new Wr,te=!1,xe=!1,de=new ut,z=new ut,se=new U,re=new at,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function he(){return I===null?N:1}let P=n;function ze(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),P===null){let $="webgl2";if(P=ze($,A),P===null)throw ze($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let oe,ae,O,F,k,w,S,B,Y,Q,j,ye,me,Me,Be,pe,Te,De,Ue,we,$e,qe,dt,q;function Ae(){oe=new mv(P),oe.init(),qe=new qy(P,oe),ae=new lv(P,oe,e,qe),O=new Wy(P,oe),ae.reverseDepthBuffer&&p&&O.buffers.depth.setReversed(!0),F=new vv(P),k=new Py,w=new Xy(P,oe,O,k,ae,qe,F),S=new hv(_),B=new pv(_),Y=new wg(P),dt=new ov(P,Y),Q=new gv(P,Y,F,dt),j=new _v(P,Q,Y,F),Ue=new yv(P,ae,w),pe=new cv(k),ye=new Iy(_,S,B,oe,ae,dt,pe),me=new Jy(_,k),Me=new Dy,Be=new Oy(oe),De=new sv(_,S,B,O,j,f,l),Te=new Gy(_,j,ae),q=new Ky(P,F,ae,O),we=new av(P,oe,F),$e=new xv(P,oe,F),F.programs=ye.programs,_.capabilities=ae,_.extensions=oe,_.properties=k,_.renderLists=Me,_.shadowMap=Te,_.state=O,_.info=F}Ae();let le=new Wh(_,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(X,W,!1))},this.getSize=function(A){return A.set(X,W)},this.setSize=function(A,$,ne=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,W=$,t.width=Math.floor(A*N),t.height=Math.floor($*N),ne===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(X*N,W*N).floor()},this.setDrawingBufferSize=function(A,$,ne){X=A,W=$,N=ne,t.width=Math.floor(A*ne),t.height=Math.floor($*ne),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(G)},this.setViewport=function(A,$,ne,ie){A.isVector4?G.set(A.x,A.y,A.z,A.w):G.set(A,$,ne,ie),O.viewport(E.copy(G).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,$,ne,ie){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,$,ne,ie),O.scissor(L.copy(ue).multiplyScalar(N).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(A){O.setScissorTest(ge=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){ee=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ne=!0){let ie=0;if(A){let J=!1;if(I!==null){let be=I.texture.format;J=be===fl||be===dl||be===ul}if(J){let be=I.texture.type,Ee=be===Bn||be===Ri||be===jr||be===es||be===cl||be===hl,Ie=De.getClearColor(),Pe=De.getClearAlpha(),Ge=Ie.r,Ve=Ie.g,ke=Ie.b;Ee?(g[0]=Ge,g[1]=Ve,g[2]=ke,g[3]=Pe,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ge,x[1]=Ve,x[2]=ke,x[3]=Pe,P.clearBufferiv(P.COLOR,0,x))}else ie|=P.COLOR_BUFFER_BIT}$&&(ie|=P.DEPTH_BUFFER_BIT),ne&&(ie|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),De.dispose(),Me.dispose(),Be.dispose(),k.dispose(),S.dispose(),B.dispose(),j.dispose(),dt.dispose(),q.dispose(),ye.dispose(),le.dispose(),le.removeEventListener("sessionstart",Mu),le.removeEventListener("sessionend",Su),ki.stop()};function fe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=F.autoReset,$=Te.enabled,ne=Te.autoUpdate,ie=Te.needsUpdate,J=Te.type;Ae(),F.autoReset=A,Te.enabled=$,Te.autoUpdate=ne,Te.needsUpdate=ie,Te.type=J}function Ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){let $=A.target;$.removeEventListener("dispose",Xe),vt($)}function vt(A){Nt(A),k.remove(A)}function Nt(A){let $=k.get(A).programs;$!==void 0&&($.forEach(function(ne){ye.releaseProgram(ne)}),A.isShaderMaterial&&ye.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ne,ie,J,be){$===null&&($=ve);let Ee=J.isMesh&&J.matrixWorld.determinant()<0,Ie=Zp(A,$,ne,ie,J);O.setMaterial(ie,Ee);let Pe=ne.index,Ge=1;if(ie.wireframe===!0){if(Pe=Q.getWireframeAttribute(ne),Pe===void 0)return;Ge=2}let Ve=ne.drawRange,ke=ne.attributes.position,je=Ve.start*Ge,nt=(Ve.start+Ve.count)*Ge;be!==null&&(je=Math.max(je,be.start*Ge),nt=Math.min(nt,(be.start+be.count)*Ge)),Pe!==null?(je=Math.max(je,0),nt=Math.min(nt,Pe.count)):ke!=null&&(je=Math.max(je,0),nt=Math.min(nt,ke.count));let _t=nt-je;if(_t<0||_t===1/0)return;dt.setup(J,ie,Ie,ne,Pe);let yt,et=we;if(Pe!==null&&(yt=Y.get(Pe),et=$e,et.setIndex(yt)),J.isMesh)ie.wireframe===!0?(O.setLineWidth(ie.wireframeLinewidth*he()),et.setMode(P.LINES)):et.setMode(P.TRIANGLES);else if(J.isLine){let Oe=ie.linewidth;Oe===void 0&&(Oe=1),O.setLineWidth(Oe*he()),J.isLineSegments?et.setMode(P.LINES):J.isLineLoop?et.setMode(P.LINE_LOOP):et.setMode(P.LINE_STRIP)}else J.isPoints?et.setMode(P.POINTS):J.isSprite&&et.setMode(P.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))et.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Oe=J._multiDrawStarts,It=J._multiDrawCounts,it=J._multiDrawCount,_n=Pe?Y.get(Pe).bytesPerElement:1,xr=k.get(ie).currentProgram.getUniforms();for(let $t=0;$t<it;$t++)xr.setValue(P,"_gl_DrawID",$t),et.render(Oe[$t]/_n,It[$t])}else if(J.isInstancedMesh)et.renderInstances(je,_t,J.count);else if(ne.isInstancedBufferGeometry){let Oe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,It=Math.min(ne.instanceCount,Oe);et.renderInstances(je,_t,It)}else et.render(je,_t)};function st(A,$,ne){A.transparent===!0&&A.side===St&&A.forceSinglePass===!1?(A.side=Ct,A.needsUpdate=!0,Yo(A,$,ne),A.side=ii,A.needsUpdate=!0,Yo(A,$,ne),A.side=St):Yo(A,$,ne)}this.compile=function(A,$,ne=null){ne===null&&(ne=A),d=Be.get(ne),d.init($),v.push(d),ne.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),A!==ne&&A.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let ie=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let be=J.material;if(be)if(Array.isArray(be))for(let Ee=0;Ee<be.length;Ee++){let Ie=be[Ee];st(Ie,ne,J),ie.add(Ie)}else st(be,ne,J),ie.add(be)}),d=v.pop(),ie},this.compileAsync=function(A,$,ne=null){let ie=this.compile(A,$,ne);return new Promise(J=>{function be(){if(ie.forEach(function(Ee){k.get(Ee).currentProgram.isReady()&&ie.delete(Ee)}),ie.size===0){J(A);return}setTimeout(be,10)}oe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let yn=null;function Zn(A){yn&&yn(A)}function Mu(){ki.stop()}function Su(){ki.start()}let ki=new Pf;ki.setAnimationLoop(Zn),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(A){yn=A,le.setAnimationLoop(A),A===null?ki.stop():ki.start()},le.addEventListener("sessionstart",Mu),le.addEventListener("sessionend",Su),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera($),$=le.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,$,I),d=Be.get(A,v.length),d.init($),v.push(d),z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H.setFromProjectionMatrix(z),xe=this.localClippingEnabled,te=pe.init(this.clippingPlanes,xe),m=Me.get(A,b.length),m.init(),b.push(m),le.enabled===!0&&le.isPresenting===!0){let be=_.xr.getDepthSensingMesh();be!==null&&yc(be,$,-1/0,_.sortObjects)}yc(A,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,ee),ce=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ce&&De.addToRenderList(m,A),this.info.render.frame++,te===!0&&pe.beginShadows();let ne=d.state.shadowsArray;Te.render(ne,A,$),te===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,J=m.transmissive;if(d.setupLights(),$.isArrayCamera){let be=$.cameras;if(J.length>0)for(let Ee=0,Ie=be.length;Ee<Ie;Ee++){let Pe=be[Ee];Tu(ie,J,A,Pe)}ce&&De.render(A);for(let Ee=0,Ie=be.length;Ee<Ie;Ee++){let Pe=be[Ee];wu(m,A,Pe,Pe.viewport)}}else J.length>0&&Tu(ie,J,A,$),ce&&De.render(A),wu(m,A,$);I!==null&&R===0&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(_,A,$),dt.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(d=v[v.length-1],te===!0&&pe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function yc(A,$,ne,ie){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||H.intersectsSprite(A)){ie&&re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z);let Ee=j.update(A),Ie=A.material;Ie.visible&&m.push(A,Ee,Ie,ne,re.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||H.intersectsObject(A))){let Ee=j.update(A),Ie=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),re.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),re.copy(Ee.boundingSphere.center)),re.applyMatrix4(A.matrixWorld).applyMatrix4(z)),Array.isArray(Ie)){let Pe=Ee.groups;for(let Ge=0,Ve=Pe.length;Ge<Ve;Ge++){let ke=Pe[Ge],je=Ie[ke.materialIndex];je&&je.visible&&m.push(A,Ee,je,ne,re.z,ke)}}else Ie.visible&&m.push(A,Ee,Ie,ne,re.z,null)}}let be=A.children;for(let Ee=0,Ie=be.length;Ee<Ie;Ee++)yc(be[Ee],$,ne,ie)}function wu(A,$,ne,ie){let J=A.opaque,be=A.transmissive,Ee=A.transparent;d.setupLightsView(ne),te===!0&&pe.setGlobalState(_.clippingPlanes,ne),ie&&O.viewport(E.copy(ie)),J.length>0&&qo(J,$,ne),be.length>0&&qo(be,$,ne),Ee.length>0&&qo(Ee,$,ne),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Tu(A,$,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ie.id]===void 0&&(d.state.transmissionRenderTarget[ie.id]=new an(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Qr:Bn,minFilter:Ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let be=d.state.transmissionRenderTarget[ie.id],Ee=ie.viewport||E;be.setSize(Ee.z*_.transmissionResolutionScale,Ee.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget();_.setRenderTarget(be),_.getClearColor(V),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),ce&&De.render(ne);let Pe=_.toneMapping;_.toneMapping=ai;let Ge=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),d.setupLightsView(ie),te===!0&&pe.setGlobalState(_.clippingPlanes,ie),qo(A,ne,ie),w.updateMultisampleRenderTarget(be),w.updateRenderTargetMipmap(be),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ke=0,je=$.length;ke<je;ke++){let nt=$[ke],_t=nt.object,yt=nt.geometry,et=nt.material,Oe=nt.group;if(et.side===St&&_t.layers.test(ie.layers)){let It=et.side;et.side=Ct,et.needsUpdate=!0,Eu(_t,ne,ie,yt,et,Oe),et.side=It,et.needsUpdate=!0,Ve=!0}}Ve===!0&&(w.updateMultisampleRenderTarget(be),w.updateRenderTargetMipmap(be))}_.setRenderTarget(Ie),_.setClearColor(V,Z),Ge!==void 0&&(ie.viewport=Ge),_.toneMapping=Pe}function qo(A,$,ne){let ie=$.isScene===!0?$.overrideMaterial:null;for(let J=0,be=A.length;J<be;J++){let Ee=A[J],Ie=Ee.object,Pe=Ee.geometry,Ge=Ee.group,Ve=Ee.material;Ve.allowOverride===!0&&ie!==null&&(Ve=ie),Ie.layers.test(ne.layers)&&Eu(Ie,$,ne,Pe,Ve,Ge)}}function Eu(A,$,ne,ie,J,be){A.onBeforeRender(_,$,ne,ie,J,be),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(_,$,ne,ie,A,be),J.transparent===!0&&J.side===St&&J.forceSinglePass===!1?(J.side=Ct,J.needsUpdate=!0,_.renderBufferDirect(ne,$,ie,J,A,be),J.side=ii,J.needsUpdate=!0,_.renderBufferDirect(ne,$,ie,J,A,be),J.side=St):_.renderBufferDirect(ne,$,ie,J,A,be),A.onAfterRender(_,$,ne,ie,J,be)}function Yo(A,$,ne){$.isScene!==!0&&($=ve);let ie=k.get(A),J=d.state.lights,be=d.state.shadowsArray,Ee=J.state.version,Ie=ye.getParameters(A,J.state,be,$,ne),Pe=ye.getProgramCacheKey(Ie),Ge=ie.programs;ie.environment=A.isMeshStandardMaterial?$.environment:null,ie.fog=$.fog,ie.envMap=(A.isMeshStandardMaterial?B:S).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Xe),Ge=new Map,ie.programs=Ge);let Ve=Ge.get(Pe);if(Ve!==void 0){if(ie.currentProgram===Ve&&ie.lightsStateVersion===Ee)return Cu(A,Ie),Ve}else Ie.uniforms=ye.getUniforms(A),A.onBeforeCompile(Ie,_),Ve=ye.acquireProgram(Ie,Pe),Ge.set(Pe,Ve),ie.uniforms=Ie.uniforms;let ke=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=pe.uniform),Cu(A,Ie),ie.needsLights=Kp(A),ie.lightsStateVersion=Ee,ie.needsLights&&(ke.ambientLightColor.value=J.state.ambient,ke.lightProbe.value=J.state.probe,ke.directionalLights.value=J.state.directional,ke.directionalLightShadows.value=J.state.directionalShadow,ke.spotLights.value=J.state.spot,ke.spotLightShadows.value=J.state.spotShadow,ke.rectAreaLights.value=J.state.rectArea,ke.ltc_1.value=J.state.rectAreaLTC1,ke.ltc_2.value=J.state.rectAreaLTC2,ke.pointLights.value=J.state.point,ke.pointLightShadows.value=J.state.pointShadow,ke.hemisphereLights.value=J.state.hemi,ke.directionalShadowMap.value=J.state.directionalShadowMap,ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ke.spotShadowMap.value=J.state.spotShadowMap,ke.spotLightMatrix.value=J.state.spotLightMatrix,ke.spotLightMap.value=J.state.spotLightMap,ke.pointShadowMap.value=J.state.pointShadowMap,ke.pointShadowMatrix.value=J.state.pointShadowMatrix),ie.currentProgram=Ve,ie.uniformsList=null,Ve}function Au(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=rs.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Cu(A,$){let ne=k.get(A);ne.outputColorSpace=$.outputColorSpace,ne.batching=$.batching,ne.batchingColor=$.batchingColor,ne.instancing=$.instancing,ne.instancingColor=$.instancingColor,ne.instancingMorph=$.instancingMorph,ne.skinning=$.skinning,ne.morphTargets=$.morphTargets,ne.morphNormals=$.morphNormals,ne.morphColors=$.morphColors,ne.morphTargetsCount=$.morphTargetsCount,ne.numClippingPlanes=$.numClippingPlanes,ne.numIntersection=$.numClipIntersection,ne.vertexAlphas=$.vertexAlphas,ne.vertexTangents=$.vertexTangents,ne.toneMapping=$.toneMapping}function Zp(A,$,ne,ie,J){$.isScene!==!0&&($=ve),w.resetTextureUnits();let be=$.fog,Ee=ie.isMeshStandardMaterial?$.environment:null,Ie=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Xi,Pe=(ie.isMeshStandardMaterial?B:S).get(ie.envMap||Ee),Ge=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ve=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ke=!!ne.morphAttributes.position,je=!!ne.morphAttributes.normal,nt=!!ne.morphAttributes.color,_t=ai;ie.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_t=_.toneMapping);let yt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,et=yt!==void 0?yt.length:0,Oe=k.get(ie),It=d.state.lights;if(te===!0&&(xe===!0||A!==y)){let Vt=A===y&&ie.id===M;pe.setState(ie,A,Vt)}let it=!1;ie.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==It.state.version||Oe.outputColorSpace!==Ie||J.isBatchedMesh&&Oe.batching===!1||!J.isBatchedMesh&&Oe.batching===!0||J.isBatchedMesh&&Oe.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Oe.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Oe.instancing===!1||!J.isInstancedMesh&&Oe.instancing===!0||J.isSkinnedMesh&&Oe.skinning===!1||!J.isSkinnedMesh&&Oe.skinning===!0||J.isInstancedMesh&&Oe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Oe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Oe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Oe.instancingMorph===!1&&J.morphTexture!==null||Oe.envMap!==Pe||ie.fog===!0&&Oe.fog!==be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==Ve||Oe.morphTargets!==ke||Oe.morphNormals!==je||Oe.morphColors!==nt||Oe.toneMapping!==_t||Oe.morphTargetsCount!==et)&&(it=!0):(it=!0,Oe.__version=ie.version);let _n=Oe.currentProgram;it===!0&&(_n=Yo(ie,$,J));let xr=!1,$t=!1,Ms=!1,mt=_n.getUniforms(),nn=Oe.uniforms;if(O.useProgram(_n.program)&&(xr=!0,$t=!0,Ms=!0),ie.id!==M&&(M=ie.id,$t=!0),xr||y!==A){O.buffers.depth.getReversed()?(de.copy(A.projectionMatrix),Kd(de),jd(de),mt.setValue(P,"projectionMatrix",de)):mt.setValue(P,"projectionMatrix",A.projectionMatrix),mt.setValue(P,"viewMatrix",A.matrixWorldInverse);let Yt=mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(P,se.setFromMatrixPosition(A.matrixWorld)),ae.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&mt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,$t=!0,Ms=!0)}if(J.isSkinnedMesh){mt.setOptional(P,J,"bindMatrix"),mt.setOptional(P,J,"bindMatrixInverse");let Vt=J.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),mt.setValue(P,"boneTexture",Vt.boneTexture,w))}J.isBatchedMesh&&(mt.setOptional(P,J,"batchingTexture"),mt.setValue(P,"batchingTexture",J._matricesTexture,w),mt.setOptional(P,J,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",J._indirectTexture,w),mt.setOptional(P,J,"batchingColorTexture"),J._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",J._colorsTexture,w));let rn=ne.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Ue.update(J,ne,_n),($t||Oe.receiveShadow!==J.receiveShadow)&&(Oe.receiveShadow=J.receiveShadow,mt.setValue(P,"receiveShadow",J.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(nn.envMap.value=Pe,nn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&$.environment!==null&&(nn.envMapIntensity.value=$.environmentIntensity),$t&&(mt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&Jp(nn,Ms),be&&ie.fog===!0&&me.refreshFogUniforms(nn,be),me.refreshMaterialUniforms(nn,ie,N,W,d.state.transmissionRenderTarget[A.id]),rs.upload(P,Au(Oe),nn,w)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(rs.upload(P,Au(Oe),nn,w),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&mt.setValue(P,"center",J.center),mt.setValue(P,"modelViewMatrix",J.modelViewMatrix),mt.setValue(P,"normalMatrix",J.normalMatrix),mt.setValue(P,"modelMatrix",J.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Vt=ie.uniformsGroups;for(let Yt=0,_c=Vt.length;Yt<_c;Yt++){let Fi=Vt[Yt];q.update(Fi,_n),q.bind(Fi,_n)}}return _n}function Jp(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Kp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,$,ne){let ie=k.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),k.get(A.texture).__webglTexture=$,k.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ne=k.get(A);ne.__webglFramebuffer=$,ne.__useDefaultFramebuffer=$===void 0};let jp=P.createFramebuffer();this.setRenderTarget=function(A,$=0,ne=0){I=A,T=$,R=ne;let ie=!0,J=null,be=!1,Ee=!1;if(A){let Pe=k.get(A);if(Pe.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(P.FRAMEBUFFER,null),ie=!1;else if(Pe.__webglFramebuffer===void 0)w.setupRenderTarget(A);else if(Pe.__hasExternalTextures)w.rebindTextures(A,k.get(A.texture).__webglTexture,k.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(Pe.__boundDepthTexture!==ke){if(ke!==null&&k.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);let Ve=k.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[$])?J=Ve[$][ne]:J=Ve[$],be=!0):A.samples>0&&w.useMultisampledRTT(A)===!1?J=k.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[ne]:J=Ve,E.copy(A.viewport),L.copy(A.scissor),D=A.scissorTest}else E.copy(G).multiplyScalar(N).floor(),L.copy(ue).multiplyScalar(N).floor(),D=ge;if(ne!==0&&(J=jp),O.bindFramebuffer(P.FRAMEBUFFER,J)&&ie&&O.drawBuffers(A,J),O.viewport(E),O.scissor(L),O.setScissorTest(D),be){let Pe=k.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe.__webglTexture,ne)}else if(Ee){let Pe=k.get(A.texture),Ge=$;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.__webglTexture,ne,Ge)}else if(A!==null&&ne!==0){let Pe=k.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pe.__webglTexture,ne)}M=-1},this.readRenderTargetPixels=function(A,$,ne,ie,J,be,Ee){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ie=Ie[Ee]),Ie){O.bindFramebuffer(P.FRAMEBUFFER,Ie);try{let Pe=A.texture,Ge=Pe.format,Ve=Pe.type;if(!ae.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-ie&&ne>=0&&ne<=A.height-J&&P.readPixels($,ne,ie,J,qe.convert(Ge),qe.convert(Ve),be)}finally{let Pe=I!==null?k.get(I).__webglFramebuffer:null;O.bindFramebuffer(P.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,$,ne,ie,J,be,Ee){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ie=Ie[Ee]),Ie)if($>=0&&$<=A.width-ie&&ne>=0&&ne<=A.height-J){O.bindFramebuffer(P.FRAMEBUFFER,Ie);let Pe=A.texture,Ge=Pe.format,Ve=Pe.type;if(!ae.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels($,ne,ie,J,qe.convert(Ge),qe.convert(Ve),0);let je=I!==null?k.get(I).__webglFramebuffer:null;O.bindFramebuffer(P.FRAMEBUFFER,je);let nt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Jd(P,nt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.deleteBuffer(ke),P.deleteSync(nt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ne=0){let ie=Math.pow(2,-ne),J=Math.floor(A.image.width*ie),be=Math.floor(A.image.height*ie),Ee=$!==null?$.x:0,Ie=$!==null?$.y:0;w.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,ne,0,0,Ee,Ie,J,be),O.unbindTexture()};let Qp=P.createFramebuffer(),em=P.createFramebuffer();this.copyTextureToTexture=function(A,$,ne=null,ie=null,J=0,be=null){be===null&&(J!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=J,J=0):be=0);let Ee,Ie,Pe,Ge,Ve,ke,je,nt,_t,yt=A.isCompressedTexture?A.mipmaps[be]:A.image;if(ne!==null)Ee=ne.max.x-ne.min.x,Ie=ne.max.y-ne.min.y,Pe=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,Ve=ne.min.y,ke=ne.isBox3?ne.min.z:0;else{let rn=Math.pow(2,-J);Ee=Math.floor(yt.width*rn),Ie=Math.floor(yt.height*rn),A.isDataArrayTexture?Pe=yt.depth:A.isData3DTexture?Pe=Math.floor(yt.depth*rn):Pe=1,Ge=0,Ve=0,ke=0}ie!==null?(je=ie.x,nt=ie.y,_t=ie.z):(je=0,nt=0,_t=0);let et=qe.convert($.format),Oe=qe.convert($.type),It;$.isData3DTexture?(w.setTexture3D($,0),It=P.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(w.setTexture2DArray($,0),It=P.TEXTURE_2D_ARRAY):(w.setTexture2D($,0),It=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,$.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,$.unpackAlignment);let it=P.getParameter(P.UNPACK_ROW_LENGTH),_n=P.getParameter(P.UNPACK_IMAGE_HEIGHT),xr=P.getParameter(P.UNPACK_SKIP_PIXELS),$t=P.getParameter(P.UNPACK_SKIP_ROWS),Ms=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,yt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ke);let mt=A.isDataArrayTexture||A.isData3DTexture,nn=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let rn=k.get(A),Vt=k.get($),Yt=k.get(rn.__renderTarget),_c=k.get(Vt.__renderTarget);O.bindFramebuffer(P.READ_FRAMEBUFFER,Yt.__webglFramebuffer),O.bindFramebuffer(P.DRAW_FRAMEBUFFER,_c.__webglFramebuffer);for(let Fi=0;Fi<Pe;Fi++)mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,k.get(A).__webglTexture,J,ke+Fi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,k.get($).__webglTexture,be,_t+Fi)),P.blitFramebuffer(Ge,Ve,Ee,Ie,je,nt,Ee,Ie,P.DEPTH_BUFFER_BIT,P.NEAREST);O.bindFramebuffer(P.READ_FRAMEBUFFER,null),O.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||k.has(A)){let rn=k.get(A),Vt=k.get($);O.bindFramebuffer(P.READ_FRAMEBUFFER,Qp),O.bindFramebuffer(P.DRAW_FRAMEBUFFER,em);for(let Yt=0;Yt<Pe;Yt++)mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,rn.__webglTexture,J,ke+Yt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,rn.__webglTexture,J),nn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,be,_t+Yt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,be),J!==0?P.blitFramebuffer(Ge,Ve,Ee,Ie,je,nt,Ee,Ie,P.COLOR_BUFFER_BIT,P.NEAREST):nn?P.copyTexSubImage3D(It,be,je,nt,_t+Yt,Ge,Ve,Ee,Ie):P.copyTexSubImage2D(It,be,je,nt,Ge,Ve,Ee,Ie);O.bindFramebuffer(P.READ_FRAMEBUFFER,null),O.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else nn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(It,be,je,nt,_t,Ee,Ie,Pe,et,Oe,yt.data):$.isCompressedArrayTexture?P.compressedTexSubImage3D(It,be,je,nt,_t,Ee,Ie,Pe,et,yt.data):P.texSubImage3D(It,be,je,nt,_t,Ee,Ie,Pe,et,Oe,yt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,be,je,nt,Ee,Ie,et,Oe,yt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,be,je,nt,yt.width,yt.height,et,yt.data):P.texSubImage2D(P.TEXTURE_2D,be,je,nt,Ee,Ie,et,Oe,yt);P.pixelStorei(P.UNPACK_ROW_LENGTH,it),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_n),P.pixelStorei(P.UNPACK_SKIP_PIXELS,xr),P.pixelStorei(P.UNPACK_SKIP_ROWS,$t),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ms),be===0&&$.generateMipmaps&&P.generateMipmap(It),O.unbindTexture()},this.copyTextureToTexture3D=function(A,$,ne=null,ie=null,J=0){return wo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,$,ne,ie,J)},this.initRenderTarget=function(A){k.get(A).__webglFramebuffer===void 0&&w.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?w.setTextureCube(A,0):A.isData3DTexture?w.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?w.setTexture2DArray(A,0):w.setTexture2D(A,0),O.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,O.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var as=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],Zl={value:0},lr=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];as.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(i=>i.split(" ").map(e=>e.split(",").map(Number))));function jy(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=e.createImageData(1024,1024),n=77;function r(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new kn(i);return s.wrapS=s.wrapT=Nn,s.anisotropy=4,s}var Of={value:jy()},zf={value:0};function hi(i,e=0){return new Wt({side:St,uniforms:{age:zf,tint:{value:new Ne(i)},sun:Zl,mode:{value:e},wear:Of},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var Gn=hi(12237238),Yh=hi(16052713),Qy=hi(4407364),Jl=hi(2631207,1),ci=hi(12699598),Ao=hi(16119284),e_=hi(5657684),gt=new At;function Ii(i,e,t=0,n=0,r=0){let s=new Ke(i,e);return s.position.set(t,n,r),gt.add(s),s}function t_(i,e,t){Ii(new ho(new $r(i.map(n=>new U(...n))),i.length*5,e,7,!1),t)}function Vf(i,e,t,n,r,s){Ii(new Xt(n,r,9,52),s,i,e,t)}function n_(i,e,t,n,r,s,o){Ii(new jt(1,32,16),o,i,e,t).scale.set(n,r,s)}var i_=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],r_=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]],$h=[];for(let i of[-1,1])for(let e=0;e<7;e++){let t=[];for(let r=0;r<4;r++)for(let[s,o]of[[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]){let[a,l]=i_[r+s],[c,h]=r_[e+o];t.push(a,c*l,h*i*l)}let n=new tt;n.setAttribute("position",new Fe(t,3)),n.computeVertexNormals(),$h.push(Ii(n,[Ao,ci,Ao,e_,Ao,ci,Ao][e]))}Ao.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("vec3 N=",`float ridge=p.x< -1.55?1.-.03*(p.x+2.39)/.84:p.x<3.58?.97-.35*(p.x+1.55)/5.13:p.x<4.34?.62-.19*(p.x-3.58)/.76:.43*(5.-p.x)/.66;
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(.32*ridge-abs(p.y)<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`)};var ql=gt.children.length;function Zh(i,e,t=0,n=0,r=!1){let s=new to(i.map(([a,l])=>new _e(l,a)),80),o=Ii(s,e,t,0,n);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}Zh([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],Jl);var Gf=[];for(let i=0;i<=880;i++){let e=i/880,t=-4.4+e*1.87,n=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(n*3.7);Gf.push(t+s*.135,o*Math.cos(n),o*Math.sin(n))}}function Hf(i,e,t){let n=new tt,r=[];for(let s=e;s<i.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);n.setAttribute("position",new Fe(i,3)),n.setIndex(r),n.computeVertexNormals(),Ii(n,t)}Hf(Gf,11,Jl);for(let i of[-4.395,-2.536])Zh([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],Gn,i);var Co=gt.children.length,Wf=i=>-2.37+.205*i*i,Xf=i=>.096+.134*Math.exp(-i*i*3.1)+.038*Math.pow(i/1.58,12),qf=[];for(let i=-90;i<=90;i++){let e=i*1.58/90,t=Xf(e),n=Math.min(1,(90-Math.abs(i))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);qf.push(Wf(e)+t*o(Math.cos(s))*n,e,(t*.62+.048)*o(Math.sin(s))*n)}}Hf(qf,49,Gn);for(let i of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let n=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[Wf(n+o)+s,n+o,i*(Xf(n+o)*.62+.048)]);t_(r,.005,Qy)}var Yl=gt.children.length;Zh([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],Gn,-4.7,0,!0);var $l=document.createElement("canvas");$l.width=$l.height=512;var Jh=new kn($l);Jh.colorSpace=ht;for(let i of[-1,1]){Vf(-4.7,0,.22*i,.219,.013,Yh);let e=Ii(new no(.209,64),new ct({map:Jh}),-4.7,0,.232*i);e.rotation.y=i===1?0:Math.PI,e.rotation.z=.53*i}var Vn=gt.children.slice(),ar=hi(14854744),qh=hi(7480350,1),kf=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],Ff=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],s_=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],Bf=Vn[Co].geometry.attributes.position.array.slice(),o_=$h.map(i=>i.geometry.attributes.position.array.slice());function ls(i,e,t="",n=0,r=[1,1,1,1],s=0){zf.value=n;let[o,a,l,c=1]=r,h=s===3,u=!s||h;for(;gt.children.length>Vn.length;){let x=gt.children.at(-1);gt.remove(x),x.geometry.dispose()}for(let[x,m]of Vn.entries())m.visible=u,m.userData.slot=x<ql?0:x<Co?2:x<Yl?1:3;if(Jl.uniforms.tint.value.set(kf[(u?l:a)-1]),Gn.uniforms.tint.value.set(Ff[a-1]),ar.uniforms.tint.value.set(Ff[(u?c:l)-1]),qh.uniforms.tint.value.set(kf[l-1]),u){let x=h?-1.36:0;$h.forEach((v,_)=>{let C=v.geometry.attributes.position,T=o_[_];for(let R=0;R<C.count;R++){let I=T[R*3],M=(I+2.39)/7.39,y=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][o-1],E=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][o-1],L=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][o-1];C.setXYZ(R,I,T[R*3+1]*(y+L*M*M)+E*M*M,T[R*3+2])}C.needsUpdate=!0,v.geometry.computeVertexNormals(),v.geometry.computeBoundingSphere(),v.scale.set(h?.81:1,h?1.36:1,1),v.position.x=h?.93:0});let m=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][a-1],d=Vn[Co],b=d.geometry.attributes.position;for(let v=0;v<b.count;v++){let _=Bf[v*3+1];b.setX(v,Bf[v*3]+.205*_*_*(m-1))}b.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere();for(let v of Vn.slice(Co,Yl))v.visible=v===d||a===1,v.position.x=-x,v.scale.y=(h?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][a-1];for(let v of Vn.slice(ql,Co))v===Vn[ql]||v===Vn[ql+1]?(v.scale.x=h?1.21:1,v.position.x=h?1.9:0):(v.userData.home??=v.position.x,v.position.x=v.userData.home+(h?v.userData.home<-3?1:1.36:0));for(let v of Vn.slice(Yl))v.position.x=h?-3.7:-4.7,v.scale.y=.94+c*.06,v.material=v===Vn[Yl]?ar:v.material;for(let v=1;v<=l%4;v++){let _=(h?-2.3:-3.43)+(v-(l%4+1)/2)*.28;Vf(_,0,0,.2,.018,Yh),gt.children.at(-1).rotation.y=1.57,gt.children.at(-1).userData.slot=2}if(a>1)for(let v of[-1,1])n_(-2.37+.51*m-x,v*d.scale.y*1.56,0,.15,.13,.14,ar),gt.children.at(-1).userData.slot=1}else a_(s,o,a,l);ci.uniforms.tint.value.set([s_[o-1],6583689,11971220][i]),ci.uniforms.mode.value=[0,2,3][i];let p=$l.getContext("2d");p.drawImage(Of.value.image,0,0,512,512);let f=p.createLinearGradient(0,0,300,510);f.addColorStop(0,"#09090bed"),f.addColorStop(.47,"#413c36e0"),f.addColorStop(1,"#100f0ef2"),p.fillStyle=f,p.fillRect(0,0,512,512),p.save(),p.beginPath(),p.arc(256,256,235,0,7),p.strokeStyle="#a39680",p.lineWidth=3,p.stroke();for(let x=1;x<r[3];x++)p.beginPath(),p.arc(256,256,235-x*6,0,7),p.stroke();p.translate(256,t?193:256);let g=t?3.24:4.48;p.scale(g,g),p.beginPath(),as[e].forEach(([x,m])=>p.lineTo(x-50,m-50)),p.shadowColor="#000",p.shadowOffsetY=5,p.shadowBlur=4,p.lineJoin="round",p.strokeStyle="#e4d6bf",p.lineWidth=4,p.stroke(),p.fillStyle="#eee2cc",p.font="bold 31px Georgia,serif",p.textAlign="center",p.fillText(t,0,61,87),p.restore(),Jh.needsUpdate=!0}lr.push("Delta","Lozenge","Gate");as.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function a_(i,e,t,n){let r=i===2,s=r?2.24:3.94;function o(u,p,f,g,x,m=0){let d=Ii(u,p,f,g,m);return d.userData.slot=x,d}function a(u,p,f,g,x=1){let m=o(new Dt(p,p,f,32),g,u,0,x);return m.rotation.z=1.571,m}function l(u,p,f,g,x=0,m=0){return o(new co(f,1),g,u,p,x,m)}function c(u,p,f,g=0){let x=new Zr(u.map(([m,d])=>new _e(m,d)));return o(new lo(x,{depth:.14,bevelThickness:.07,bevelSize:.062,bevelSegments:3}),p,0,0,f,g-.07)}let h=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,h,s+4.82,Jl),a(-4.79,h+.055,.27,Gn);for(let u=0;u<t+1;u++)a(-4.38+u*.29,h+.018,.056,Gn);for(let u of[-1.76,s-.18])a(u,h+.065,.21,Gn);if(r){let u=.35+e%5*.08;if(c([[2,0],[2.69,u],[3.42,u*.81],[4.89,0],[3.42,-u*.81],[2.69,-u]],ci,0),c([[2.2,0],[2.87,u*.28],[4.37,0],[2.87,-u*.28]],Gn,0,.126),e>5)for(let f of[-1,1])c([[2.26,0],[2.08,f*.91],[2.7,f*.59]],ci,0);let p=.86+.13*n;c([[1.95,-.1],[1.19,-.1],[1.13,-p],[1.51,-p+.34],[1.94,-p-.06]],qh,2),l(1.56,-.57,.18,ar,2,.144)}else{for(let u=0;u<7+n;u++){let p=a(-1.39+u*.165,h+.035,.149,qh,2);p.rotation.z+=.07}for(let u of[-1.52,-1.39+(7+n)*.165])a(u,h+.07,.1,ar,2);if(i===1){let u=1.1+.14*((e-1)%5);for(let p of e>5?[1,-1]:[1]){let f=[[3.07,0],[4.13,0],[4.35,u*.62],[4.86,u],[4.3,u+.19],[3.52,u+.28],[2.59,u],[2.19,u-.23],[3.04,u-.48],[3.32,.49]];c(f.map(([g,x])=>[g,x*p]),ci,0),c([[4.58,u],[3.52,u+.15],[2.61,u-.11],[3.55,u-.04]].map(([g,x])=>[g,x*p]),Yh,0,.133)}a(3.63,.325,1.13,Gn,0),l(3.62,0,.24,ar,0,.29)}else{l(3.46,0,.83,ci).scale.x=1.35;for(let u=0;u<e+4;u++){let p=c([[2.44,.18],[2.72,.95],[3.57,e>5?1.35:.99],[4.16,.92],[4.48,.2]],u%2?ci:Gn,0);p.rotation.x=u*Math.PI*2/(e+4)}l(4.59,0,.32,ar)}}}var Eo=new Map;function Yf(i,e,t,n=-1){let r=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,n]);if(Eo.has(r))return Eo.get(r);let s=n===-2;ls(t.f||0,t.m??16,t.initials,t.wear||0,s?t.parts.map(v=>v||1):t.parts,t.type),gt.position.set(0,0,0),gt.scale.setScalar(1),gt.rotation.set(s?0:.18,0,n<0?-.48:n===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),gt.updateMatrixWorld(!0);let o=new ln;for(let v of gt.children)n>=0&&v.userData.slot!==n&&(v.visible=!1),v.visible&&o.expandByObject(v),s&&!t.parts[v.userData.slot]&&(v.visible=!1);let a=o.getCenter(new U),l=o.getSize(new U),c=s?1280:224,h=s?720:128,u=Math.max(l.x/c,l.y/h)*.59,p=new Ai(-c*u,c*u,h*u,-h*u,.1,120);p.position.set(a.x,a.y,50);let f=new an(c,h,{samples:2});f.texture.colorSpace=ht;let g=new Uint8Array(c*h*4);i.setRenderTarget(f),i.render(e,p),i.readRenderTargetPixels(f,0,0,c,h,g),i.setRenderTarget(null),f.dispose();let x=document.createElement("canvas");x.width=c,x.height=h;let m=x.getContext("2d"),d=m.createImageData(c,h);for(let v=0;v<h;v++)d.data.set(g.subarray(v*c*4,(v+1)*c*4),(h-v-1)*c*4);if(s)for(let v=0;v<d.data.length;v+=4)d.data[v]=228,d.data[v+1]=201,d.data[v+2]=148;m.putImageData(d,0,0);let b=x.toDataURL();return Eo.size>260&&Eo.clear(),Eo.set(r,b),b}var Hn=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Kh=i=>Hn.filter(e=>i>=e.skill).length-1,l_=[["Last Crossing","Captain Mara",2,"My brother retires from the river guard at dusk. Give him something to remember the water by.","He turned it over twice to find your mark. I told him whose it was."],["The Watch Bell","Warden Nera",1,"Mara sent me. Our bell keeper has stood the night watch for forty winters. I want a piece as dark as his sky.","He wants your sign sketched into the watch book. A little immortality for you both."],["First Light","Quartermaster Iven",0,"The river guard speaks well of you. Give our standard bearer something as bright as the first frost.","I have written your name in the garrison ledger. The next order is yours."],["Tide Line","Quartermaster Iven",2,"Another favor. The fleet is coming home. Can you capture the color of mist on the estuary?","The admiral asked where she might find you. Expect a letter under blue wax."],["A Quiet Sea","Admiral Sella",1,"I saw your work on the quay. I need a gift for a friend who sailed by starlight.","Your work will cross the sea tonight. I have kept an impression of your seal."],["The Winter Hall","Guildmaster Roan",0,"The admiral has nominated you for our winter exhibition. Send a piece that will catch the light of a hundred candles.","Three patrons asked for your address. One wore the royal livery."],["The Orchard","Lady Enid",2,"I saw your work at the guild. I want the soft gray of the orchard where my sister and I played.","My sister knew the place at once. She will take it to court in spring."],["Vigil","Royal Steward",1,"The king noticed your mark at supper. His household requests a piece in the colors of the midnight vigil.","His Majesty kept the case open long after the household retired."],["The King\u2019s Oath","King Edric",0,"A river captain told me where your story began. Bring me a piece bright enough for the oath hall. Let it bear your sign.","I have seen this sign in the watch book. Now it stands beside my name in the royal register."],["Salt and Silver","Harbormaster Fen",0,"The lighthouse keepers pooled their wages for a retirement gift. Could you give it the shine of their beacon?","The old keeper held it up to the lamp. For a moment there were two lights in the tower."],["The Reed Beds","Captain Mara",2,"My brother sent his thanks. Now my daughter takes the river oath. Can you echo the gray reeds of her childhood?","She asked to see both marks side by side. She wants to learn your trade one day."],["The Long Road","Envoy Merel",1,"I leave by moonrise. A dark blue finish would suit the colors of the northern court.","The border lord knew your shop by reputation. He asked for a letter of introduction."],["The Mirror Hall","Chancellor Orren",0,"We have rebuilt the hall after the floods. Give us something that reflects the silver of the windows.","The townsfolk voted to put your work at the entrance."],["Morning Ferry","Ferryman Asa",2,"They say you take orders from common folk too. My father wants a keepsake the color of the river fog.","He kept making excuses to show the passengers. Nobody minded the delay."],["The Eclipse","Lady Enid",1,"A gift for the astronomer who taught me the names of the stars. Something deep as the night between them.","She sent me a chart of the heavens with a little sketch of your seal in the margin."],["Snowfall","Guildmaster Roan",0,"The apprentices are studying reflections this winter. Show them how bright a piece can be.","One young smith stayed until closing time to sketch it. I remember you doing the same."]],c_=[0,1,2,3,5,7,10,14,20,2,0,8,12,0,10,7];function jh(i,e,t=!1,n=0){let r=i<8?i:e>=15&&!t?8:9+(i-8-Number(t))%7,s=c_[r];if(n<s)return{locked:!0,required:s,title:"Patron introduction",client:"",finish:0,brief:"",reply:"",fee:0};let[o,a,l,c,h]=l_[r];return{locked:!1,required:s,title:o,client:a,finish:l,brief:c,reply:h,fee:15+Kh(e)*10}}function $f(i,e){let t=jh(i.count,i.skill,i.royal,i.shop?.shift?.rep??0);if(t.locked)throw Error("Insufficient renown");if(!i.signature)throw Error("Choose a signature first");let n=t.fee+(t.finish===i.finish?5:0),r=e?2:1,s={...i.signature,f:i.finish,title:t.title,client:t.client,paid:n,gain:r};return{...i,royal:i.royal||t.client==="King Edric",skill:i.skill+r,silver:i.silver+n,count:i.count+1,finish:0,archive:[s,...i.archive]}}var Zf=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],Jf=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],eu=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],Kf=eu,jf=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],Qh=Array.from({length:10},(i,e)=>e+2+" bands"),Qf=eu,h_=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],u_=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],d_=eu,f_=Array.from({length:10},(i,e)=>e+5+" flutes"),p_=[[Zf,Jf,Kf,jf],[h_,Qh,Qf],[u_,Qh,d_],[Zf,Jf,Kf,jf],[f_,Qh,Qf]];function ui(i,e,t){return p_[i]?.[e]?.[t-1]||""}var en=["Rough","Common","Fine","Masterwork"],Kl=[.65,1,1.4,2],m_=[100,30,70,10,50],ep=(i,e)=>m_[i]+(e-1)*15,tu=(i,e)=>[10,7,9,6,8][i]*(1+(e-1)/4),cr=(i,e,t)=>Math.round([85,31,65,19,47][i]*(1+(e-1)*.65)*Kl[t]),nu=(i,e)=>i<e?0:Math.min(3,1+Math.floor((i-e)/25));function Cn(i,e,t=Math.random()){let n=nu(i,e);return{normal:n,q:Math.max(0,Math.min(3,n+(t<.1?-1:t>=.9?1:0))),target:e}}function pn(i){return en.map((e,t)=>i.filter(n=>n===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function jl(i){return'<div class="assay"><b>'+i+'</b><div><i style="height:'+i/1.8+'%"></i><em style="bottom:'+i/1.8+'%"></em></div><small>Skill</small></div>'}function tp(i){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(i)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function mn(i){return i.lots??=Array.from({length:11},()=>[]),[...i.stock,...i.shift?.goods||[0,0]].forEach((t,n)=>{let r=i.lots[n];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),i.lots}function Pi(i,e,t,n){mn(i)[e].fill(n,-t)}function Ql(i,e,t,n){let r=mn(i)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+Kl[o]*n,0))}var Rt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],qt=["Sword","Axe","Polearm","Dagger","Mace"],Wn=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],g_=[1,2,3,4,5],Li=i=>(i-1)%5+1;function cs(i){for(;i.parts.length<Wn.length;)i.parts.push(Wn[i.parts.length].map(()=>[1]));return i}var np=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function hs(){return{day:1,stamina:100,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Wn.map(i=>i.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var ec=i=>25+i.end*25,Je=i=>Math.min(ec(i),Math.floor(i.xp/10)),iu=i=>2+Math.floor(Je(i)/15)-i.end,hr=i=>i.practice>0&&Je(i)>=5,ur=i=>i.assistant?Math.floor(i.helperXP/10):Je(i),tc=i=>i.assistant?i.energy:i.stamina,Ro=(i,e)=>ur(i)>=125?e/2:e;function Io(i,e,t,n=!1,r=1/0){if(i.assistant&&!n)return i.energy<e?"":(i.energy-=e,i.helperXP+=t,"Mira +"+t+" XP");if(i.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(ec(i),r)*10-i.xp,Math.round(t*.5*(1+i.end*.1))));return i.stamina-=e,i.xp+=s,s?"+"+s+" Smithing XP":Je(i)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function ru(i){let e=ur(i);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function ip(i,e){let[[t,n],[r,s],o]=ru(i)[e];if(ur(i)<o||i.stock[t]<n||e&&!i.stock[1])return"";let a=Io(i,Ro(i,10),10+e*2,!1,30+o);return a?(i.stock[t]-=n,i.stock[r]+=s,e&&i.stock[1]--,e===7&&i.stock[3]++,a+" \xB7 +"+s+" "+Rt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function dr(i,e){let[t]=i.items.splice(e,1);return(t===i.equipped||t.id&&t.id===i.equipped)&&(i.equipped=null),t}function rp(i,e){let t=i.items[e];if(!t||!i.stock[1])return"";let n=Io(i,Ro(i,16),14+t.tier*4,!1,20+10*t.tier);if(!n)return"";dr(i,e),i.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);i.stock[r]+=2,n+=" \xB7 +2 "+Rt[r];let s=i.parts[t.type];function o(){let a=s.flatMap((p,f)=>g_.map((g,x)=>[f,x+1]).filter(([,g])=>!p.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(p=>p[1])),c=a.filter(p=>p[1]<=Math.max(l,t.tier)),[h,u]=c[Math.floor(Math.random()*c.length)];return s[h].push(u),s[h].sort()," \xB7 Learned "+ui(t.type,h,u)+" "+qt[t.type]+" "+Wn[t.type][h]}return t.tier>1&&(n+=o()),Math.random()<(ur(i)>=75?.4:.2)&&(n+=o()),n}function nc(i,e){let t=Math.max(...e.map(Li)),n=ep(i,t),[r,s,o,a=1]=e.map(l=>Li(l)+(l>5?.5:0));return{tier:t,d:n,mat:t+3,stats:[12+i*3+r*5,48+s*3+o-r,36+o*4+a,45+i*19+r*4+s,(1+(r+s+i)*.15).toFixed(2),28+a*3+o*2+s]}}var fr=20;function sp(i,e,t,n,r){let{tier:s,d:o,mat:a,stats:l}=nc(e,t),c=Je(i);if(c<o||!hr(i)||!i.stock[1]||i.stock[a]<2||t.length!==Wn[e].length||!t.every((x,m)=>ui(e,m,x)&&i.parts[e][m].includes(Li(x)))||!n)return"";let h=Io(i,fr,28+s*7,!0,o+50);if(!h)return"";i.stock[1]--,i.stock[a]-=2;let u=r??Cn(c,o).q,p=en[u],f=[.88,.43,.14,.03][u],g=cr(e,s,u);return i.items.unshift({id:++i.serial,type:e,tier:s,name:p+" "+qt[e],quality:p,wear:f,value:g,stats:l,parts:[...t],...n}),h}var op=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(i,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;var ic=4,ap=15,Rn=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],lp=[35,51,96,210],Di=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function zt(i){i.assistant=!1,mn(i);let e=i.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};return!e.visitsStarted&&Je(i)>=30&&(e.visitsStarted=!0,di(i).length||e.orders.push({id:0})),e}var su=[0,2,5,10];function Po(i,e){return Je(i)>=30&&i.shift.rep>=su[e]&&(e!==3||i.shift.relations[2]>0)}var di=i=>i.shift.orders.filter(e=>e.due||Po(i,e.id));function Lo(i){if(Je(i)<30)return"First visitors at Smithing 30";let e=su.findIndex((t,n)=>n>0&&!Po(i,n));return e<0?"All visitor ranks unlocked":Di[e][1]+" \xB7 "+su[e]+" renown"+(e===3&&i.shift.relations[2]<=0?" and merchant trust":"")}var ou=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function cp(i,e){let t=i.shop,n=zt(t),r=ou[e];if(!r||t.stamina>=100||i.silver<r.price||n.meals?.[e]===t.day)return"";let s=Math.min(r.gain,100-t.stamina);return i.silver-=r.price,t.stamina+=s,(n.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function rc(i){let e=Je(i),t=[[5,"Choose your mark"],[10,"First dagger"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[75,"More discoveries"],[100,"First sword"],[125,"Lower refining costs"],[160,"Tier V swords"],[210,"Masterwork Tier V swords"]].find(([n])=>e<n);return e>=25+i.end*25?"Raise Endurance in Perks to keep learning":t?t[1]+" at Smithing "+t[0]:"Next goal \xB7 Earn "+(i.shift.rep+1)+" renown"}function us(i){let e=Math.floor(zt(i).minute),t=Math.floor(e/60);return[t,e%60].map(n=>String(n).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function hp(i){let e=i.shop,t=zt(e),n=t.minute<420?420-t.minute:1860-t.minute;sc(i,n/ap),t.minute=420,e.energy=e.stamina=100}function qn(i,e,t=!1){return Math.round(e*10*(i.shift?.tools?.9:1)*(1-Math.min(.2,(t?i.helperXP/10:Je(i))*.002)))/10}function sc(i,e){let t=i.shop,n=zt(t);for(n.minute+=e*ap;n.minute>=1440;){if(n.minute-=1440,t.day++,t.helper){n.debt+=ic;let o=Math.min(n.debt,i.silver);i.silver-=o,n.debt-=o,n.message="Mira received "+o+" silver. Balance due "+n.debt}let r=new Set;n.orders=n.orders.filter(o=>o.due&&o.due<=t.day?(r.add(o.id),n.rep=Math.max(0,n.rep-1),n.relations[o.id]--,n.message=Di[o.id][0]+" left disappointed. \u22121 renown",!1):!0);let s=[3,2,1,0].find(o=>!r.has(o)&&!n.orders.some(a=>a.id===o)&&Po(t,o));Je(t)>=30&&s!=null&&di(t).length<3&&n.orders.push({id:s})}for(;e>0&&n.queue.length;){let r=n.queue[0],s=Math.min(r.left,e);if(e-=s,r.left-=s,r.left>0)break;let o=Rn[r.id];r.id===3?t.stock[0]+=r.output:r.id===2?t.stock[1]+=r.output:n.goods[r.id]+=r.output;let a=Cn(Math.floor(t.helperXP/10),[0,5,0,0][r.id]).q;Pi(t,[9,10,1,0][r.id],r.output,a),t.helperXP+=o.xp,n.queue.shift(),n.message="Mira finished "+en[a]+" \xB7 "+r.output+" "+o.name+" \xB7 +"+o.xp+" XP"}}function au(i,e,t){let n=zt(i),r=Rn[e],s=e===2?0:2;if(!r||!i.helper||n.debt||!Number.isInteger(t)||t<1||t>10||i.energy<t*r.energy||i.stock[s]<t*r.ore)return!1;i.energy-=t*r.energy,i.stock[s]-=t*r.ore;for(let o=0;o<t;o++)n.queue.push({id:e,left:qn(i,r.seconds,!0),output:e===2&&i.helperXP>=100?4:r.count});return!0}function lu(i,e){return i.items.filter(t=>t.id&&t.quality&&t.quality!=="Rough"&&(e===2?t.type===3:t.type===0&&t.parts?.[1]===2)).sort((t,n)=>t.value-n.value)}function up(i,e){let t=i.shop,n=zt(t),r=e.id,[s,,,o,,a]=Di[r];if(!n.orders.includes(e)||!(e.due>t.day))return"";if(r<2){if(n.goods[r]<o)return"";n.goods[r]-=o}else{let l=lu(t,r).slice(0,o);if(l.length<o)return"";t.items=t.items.filter(c=>!l.includes(c)),l.some(c=>c.id===t.equipped)&&(t.equipped=null)}return i.silver+=e.pay,n.rep+=a,n.relations[r]++,n.orders.splice(n.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var Xn=null;function Do(i,e,t,n,r,s=[]){if(Xn)return;let o=e==="Until morning";Xn=i;let a=document.createElement("dialog");a.id="working",a.oncancel=g=>g.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?op:tp(e))+'<div id="temper"></div>');let l=-1,c=document.querySelector("#drawing .assay em");s.length&&!c&&a.insertAdjacentHTML("beforeend",jl(s[0].target));let h=c||a.querySelector("em");document.body.append(a),a.showModal();let u=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let p=-1,f=setInterval(()=>{let g=(performance.now()-u)/1e3;if(s.length){let _=t/s.length,C=Math.min(s.length-1,Math.floor(g/_)),T=s[C],R=g-C*_,I=C*100+Math.floor(R);if(I!==l){l=I;let M=R>=_-1,y=M?(T.q-T.normal)*12:R<1?0:Math.round((Math.random()-.5)*10);h.style.bottom=Math.max(1,Math.min(99,(T.target+y)/1.8))+"%",a.querySelector("#temper").textContent=C+1+" / "+s.length+" \xB7 "+(M?en[T.q]:"Nominal "+en[T.normal])}}if(!o&&Math.floor(g*1.6)!==p&&(p=Math.floor(g*1.6),n(/Refining|Salvage/i.test(e)?85+Math.random()*45:p%2?460:290)),a.querySelector("progress").value=g/t,a.querySelector("p").textContent=Math.max(0,t-g).toFixed(1)+" seconds remaining",g<t)return;clearInterval(f),a.close(),a.remove(),Xn=null;let x=[...i.stock],m=i.xp,d=i.serial;if(r(),o){n(530);return}let b=i.stock.map((_,C)=>_===x[C]?"":(_>x[C]?"+":"")+(_-x[C])+" "+Rt[C]).filter(Boolean),v=document.createElement("div");v.className="receipt",v.textContent=[i.serial!==d?i.items[0].name:e,...b,"+"+(i.xp-m)+" XP"].join(" \xB7 "),document.body.append(v),setTimeout(()=>v.remove(),3200),n(730)},80)}var oc=i=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function Uo(i,e,t){let n=Rn[e],r=zt(i),s=t*n.count,o=t*n.energy,a=t*n.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&i.stamina>=o&&i.stock[2]>=a,c=r.orders.find(h=>h.id===e&&h.due);return{j:n,qty:s,energy:o,ore:a,make:l,seconds:t*qn(i,n.seconds),stock:r.goods[e],sale:r.goods[e]>=s?Ql(i,9+e,s,n.price/n.count):0,order:c?Di[e][0]+" \xB7 "+r.goods[e]+" / "+Di[e][3]+" \xB7 Due day "+(c.due-1):""}}function dp(i,e,t,n=!1){let{make:r,j:s,ore:o,energy:a,qty:l}=Uo(i,e,t);if(!r)return"";let c=Array.from({length:t},()=>n?1:Cn(Je(i),e*5).q),h=Io(i,a,t*s.xp,!0,s.mastery);if(!h)return"";i.stock[2]-=o;for(let u of c)i.shift.goods[e]+=s.count,Pi(i,e+9,s.count,u);return e||(i.practice+=t),h+" \xB7 "+pn(c)+" \xB7 Added "+l+" "+s.name}function fp(i,e,t){let n=i.shop,{qty:r,sale:s}=Uo(n,e,t);return!s||!Number.isInteger(t)||t<1?"":(n.shift.goods[e]-=r,mn(n),i.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function pp(i,e,t,n,r,s){let{j:o,qty:a,energy:l,ore:c,make:h,seconds:u,stock:p,sale:f,order:g}=Uo(i,e,t),x=!r||!e&&t===1&&!p,m=r?p?"Sell the ten nails, then exit to choose your mark.":"Make ten nails, then sell them separately.":n?h?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+oc(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${Rn.slice(0,2).map((d,b)=>`<button data-good="${b}" class="${e===b?"lit":""}" ${r&&b?"disabled":""}>${oc(b)}${d.name} \xB7 ${i.shift.goods[b]}</button>`).join("")}</div>
 <p>${g||m}</p><div class="eyebrow">Batches <span>${o.count} per batch</span></div><div class="toolBatch">${Array.from({length:10},(d,b)=>`<button data-batches="${b+1}" class="${t===b+1?"lit":""}" ${r&&b?"disabled":""}>${b+1}</button>`).join("")}</div>
 <p>${a} ${o.name.toLowerCase()} \xB7 ${c} iron ore \xB7 ${l} stamina<br>Trains to Smithing ${o.mastery} \xB7 Common sale \xB7 ${o.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${p}</div><p>${pn(mn(i)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${f?"":"disabled"}>Sell ${a}${f?" \xB7 "+f+" silver":""}</button></div>`,purchase:`<div role="status">${s||(r||!n||!h?m:c+" iron ore \xB7 "+l+" stamina \xB7 ~"+o.price*t+" silver")}</div><button id="makeTools" ${n&&h&&x?"":"disabled"}>Make ${a} ${o.name} \xB7 ${u.toFixed(1)}s</button>`,ore:c}}var rt=i=>document.getElementById(i),ac=["I","II","III","IV","V"],mp="makers-free-forge-1",ko=i=>Wn[i].map(()=>1),No=(i,e=ko(i))=>({type:i,parts:e,m:16});function x_(){let i=hs();return i.practice=1,i.end=8,i.xp=2200,i.items=[],i.stock.fill(24),i.parts.forEach(e=>e.forEach(t=>t.push(2,3,4,5))),{shop:i,silver:0,signature:{m:3,initials:"RG"}}}function ds(i){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][i]+'">'+(i===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function gp(i,e,t,n,r,s,o,a,l){let c;try{c=JSON.parse(localStorage.getItem(mp))}catch{}c??=x_(),c.shop.end=8,c.shop.xp=2200;let h=rt("atelier"),u=document.querySelector("section"),p=document.querySelector("main"),f=!1,g=0,x=1,m=0,d=1,b=!1,v=!1,_=0,C=0,T=0,R=0,I="",M=qt.map((X,W)=>ko(W).fill(0)),y=()=>b?c:i;function E(){if(!b)return e();try{localStorage.setItem(mp,JSON.stringify(c))}catch{I="Session only \xB7 storage unavailable"}}function L(){h.hidden||(window.scrollTo(0,0),u.style.visibility="",h.hidden=!0,p.prepend(u),rt("parts").hidden=!1,rt("bench").classList.add("active"),rt("free").classList.remove("active"),document.body.classList.remove("designing"))}let D=(X,W=-1)=>'<img alt="" src="'+n(X,W)+'">';function V(X=!0,W=!1,N=-1){f=N>=0,g=f?N:0,x=1,d=1,M=qt.map((K,ee)=>ko(ee).fill(0)),_=C=0,b=X,v=W,T=R=0,I="",cs(y().shop),document.exitPointerLock?.(),rt("shop").hidden=!0,p.hidden=!0,h.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),rt("bench").classList.remove("active"),rt("free").classList.add("active"),rt("display").prepend(u),rt("parts").hidden=!0,a(),Z()}function Z(){let X=y(),W=X.shop,N=M[_],K=nc(_,N.map(ce=>ce||1)),ee=b?f?220:K.d+m:Je(W),G=W.items[T],ue=v?G:{...No(_,N),...X.signature},ge=N.some((ce,he)=>ce&&!W.parts[_][he].includes(Li(ce))),H=nu(ee,K.d),te=tu(_,K.tier)*d,xe=N.includes(0)?"Select "+Wn[_].filter((ce,he)=>!N[he]).join(", "):!b&&rt("shop").dataset.station!=="3"?"Visit Forge to craft":hr(W)?X.signature?ee<K.d?"Requires Smithing "+K.d:ge?"Learn this tier at Smelt":W.stamina<fr*d?"Rest to recover stamina":W.stock[1]<d?"Need charcoal":W.stock[K.mat]<2*d?"Need "+2*d+" "+Rt[K.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(rt("aTop").innerHTML="<div><small>"+(b?"Free Forge \xB7 Separate save":"River Gate \xB7 Career")+'</small><b id="forgeSkill">'+(b?"Smithing "+ee+" \xB7 Practice":"Smithing "+ee)+"</b><strong>"+X.silver+" silver</strong><span>"+W.stamina+' stamina</span></div><div><button id="blueprint" class="'+(v?"":"lit")+'">Design</button><button id="stock" class="'+(v?"lit":"")+'">Stock \xB7 '+W.items.length+'</button><button id="leave">Exit \xD7</button></div>',rt("families").innerHTML=qt.map((ce,he)=>'<button data-family="'+he+'" class="'+(!f&&!v&&_===he?"lit":"")+'">'+D(No(he))+"<span>"+ce+"</span></button>").join(""),rt("families").innerHTML+='<button id="toolsFamily" class="'+(f?"lit":"")+'">'+oc(1)+"<span>Tools</span></button>",l.active&&!b){let ce=l.stage===2;h.querySelectorAll("#families button, #blueprint, #stock").forEach(he=>he.disabled=ce||he.id==="toolsFamily"||he.dataset.family>0)}if(f){if(!b&&l.active&&l.stage!==2){rt("catalog").innerHTML="<p>Batch sold. Exit the forge and choose your maker\u2019s mark.</p>",rt("purchase").innerHTML='<div role="status">'+I+'</div><button id="toolsDone">Return to the workshop</button>';return}let ce=pp(W,g,x,b||rt("shop").dataset.station==="3",!b&&l.active,I);u.style.visibility="hidden",rt("drawing")?.remove(),rt("display").insertAdjacentHTML("beforeend",ce.drawing),rt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(g?"Horseshoes":"Nails")+"</h2>",rt("stores").innerHTML=Rt.map((he,P)=>'<div title="'+he+'" class="'+(P!==2?"":W.stock[P]<ce.ore?"short":"used")+'">'+ds(P)+"<b>"+W.stock[P]+(P===2?" <em>\u2212"+ce.ore+"</em>":"")+"</b><span>"+he+"</span></div>").join(""),rt("catalog").innerHTML=ce.list,rt("purchase").innerHTML=ce.purchase+(b?'<button id="refill">Replenish practice supplies & stamina</button>':"");return}rt("captionA").innerHTML="<small>"+(v?G?"In stock \xB7 Tier "+ac[G.tier-1]:"Stockroom":"Design \xB7 "+N.filter(Boolean).length+" / "+N.length+" parts")+"</small><h2>"+(v?G?.name||"Empty rack":qt[_]+(N[0]?" \xB7 "+ui(_,0,N[0]):""))+"</h2>",rt("stores").innerHTML=Rt.map((ce,he)=>{let P=v?0:he===1?d:he===K.mat?2*d:0;return'<div title="'+ce+'" class="'+(P?W.stock[he]<P?"short":"used":"")+'">'+ds(he)+"<b>"+W.stock[he]+(P?" <em>\u2212"+P+"</em>":"")+"</b><span>"+ce+"</span></div>"}).join("");let de=ue?.parts||ko(ue?.type||0),z=v?G?.stats:K.stats,se=rt("catalog"),re=se.scrollTop,ve=Wn[_];se.innerHTML=v?'<div class="eyebrow">Workshop inventory <span>'+W.items.length+" pieces</span></div>"+(W.items.map((ce,he)=>'<button class="stockRow '+(he===T?"lit":"")+'" data-stock="'+he+'">'+D(ce)+"<div>"+ce.name+"<span>Tier "+ac[ce.tier-1]+(ce.id?" \xB7 \u2116 "+ce.id:" \xB7 Salvage")+"</span></div><b>"+(ce.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):'<div class="eyebrow">Choose a part <span>'+ve.length+' parts</span></div><div class="slotbar">'+ve.map((ce,he)=>'<button data-slot="'+he+'" class="'+(C===he?"lit":"")+'">'+ce+"<span>"+(ui(_,he,N[he])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...ac].map((ce,he)=>'<button data-tier="'+he+'" class="'+(R===he?"lit":"")+'">'+ce+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(ce=>!R||Li(ce)===R).map(ce=>{let he=ko(_);he[C]=ce;let P=W.parts[_][C].includes(Li(ce));return'<button class="'+(N[C]===ce?"lit":"")+'" data-pattern="'+ce+'" aria-label="'+ui(_,C,ce)+" "+ve[C]+(P?"":" locked")+'"><i>'+ac[Li(ce)-1]+"</i>"+D(No(_,he),C)+"<span>"+ui(_,C,ce)+(P?"":" \xB7 Locked")+"</span></button>"}).join("")+"</div>",se.innerHTML+=(v&&G?.parts?"<p>"+de.map((ce,he)=>Wn[G.type][he]+" \u2014 "+ui(G.type,he,ce)).join(" \xB7 ")+"</p>":"")+(z?'<div class="eyebrow">'+(v?"Appraisal":"Smithing "+ee+" / Difficulty "+K.d)+"<span>"+(v?G.quality:ee<K.d?"Locked":en[H]+" \xB7 "+cr(_,K.tier,H)+" silver")+'</span></div><div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((ce,he)=>"<div>"+ce+" <b>"+Number((+z[he]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*z[he]/[65,75,70,150,4,70][he])+'%"></div></div></div>').join("")+"</div>":""),b&&!v&&se.insertAdjacentHTML("beforeend",'<div class="eyebrow">Practice skill \xB7 '+ee+'</div><div class="tierbar">'+[0,25,50].map(ce=>'<button data-bonus="'+ce+'" class="'+(ce===m?"lit":"")+'">'+(ce?"+"+ce:"Required")+"</button>").join("")+"</div>"),se.scrollTop=re,rt("purchase").innerHTML='<div role="status">'+(I||(v?G?"After sale \xB7 "+(X.silver+(G.value||5))+" silver":"Choose Design to begin":xe||2*d+" "+Rt[K.mat]+" \xB7 "+d+" charcoal \xB7 "+fr*d+" stamina \xB7 ~"+d*cr(_,K.tier,H)+" silver"))+"</div>"+(v?G?'<div class="sale">'+(G.id&&G.type===0&&!b?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(G.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<div class="quantity">'+[1,2,3,4,5].map(ce=>'<button data-count="'+ce+'" class="'+(ce===d?"lit":"")+'">\xD7'+ce+"</button>").join("")+'<button id="makeA" '+(xe?"disabled":"")+">Forge "+qt[_]+" \xB7 "+te+"s</button></div>")+(b?'<button id="refill">Replenish practice supplies & stamina</button>':""),u.style.visibility=v&&ue?"visible":"hidden",rt("drawing")?.remove(),v?t(ue||No(_)):rt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+jl(N.some(Boolean)?K.d:0)+(N.some(Boolean)?D(No(_,N),-2):"")+"</div>")}return h.addEventListener("click",X=>{let W=X.target.closest("button");if(!W||W.disabled||Xn||W.closest("section"))return;let N=W.dataset,K=y().shop;if(I="",W.id==="leave"||W.id==="toolsDone"){r();return}if(W.id==="commission"){let ee=K.items[T];L(),s(ee);return}if(W.id==="toolsFamily"&&(f=!0,v=!1,x=1),N.good!=null&&(g=+N.good,x=1),N.batches&&(x=+N.batches),W.id==="makeTools"&&!Xn&&!W.disabled){let ee=Uo(K,g,x);if(!ee.make||!b&&rt("shop").dataset.station!=="3")return;Do(K,ee.qty+" "+ee.j.name,ee.seconds,o,()=>{I=dp(K,g,x,!b&&l.active),E(),Z()});return}if(W.id==="sellTools"&&(I=fp(y(),g,x),E(),o(740)),(W.id==="blueprint"||W.id==="newA")&&(v=!1),(["blueprint","newA","stock"].includes(W.id)||N.family!=null)&&(f=!1),W.id==="stock"&&(T=0,v=!0),N.family!=null&&(_=+N.family,R=C=0,v=!1),N.slot!=null&&(C=+N.slot,R=0),N.count&&(d=+N.count),N.bonus!=null&&(m=+N.bonus),N.pattern!=null){M[_][C]=+N.pattern;let ee=M[_].indexOf(0);ee>=0&&(C=ee,R=0)}if(N.tier!=null&&(R=+N.tier),N.stock!=null&&(T=+N.stock),W.id==="makeA"){if(W.disabled)return;let ee=nc(_,M[_]),G=tu(_,ee.tier),ue=Array.from({length:d},()=>Cn(b?ee.d+m:Je(K),ee.d));Do(K,qt[_],G*d,o,()=>{let ge=K.xp;for(let H of ue)sp(K,_,M[_],y().signature,H.q);v=!0,T=0,I=pn(ue.map(H=>H.q))+" \xB7 +"+(K.xp-ge)+" XP",M.forEach(H=>H.fill(0)),C=R=0,d=1,o(620),E(),a(),Z(),window.scrollTo(0,0)},ue);return}if(W.id==="sellA"&&K.items[T]){let ee=dr(K,T);y().silver+=ee.value||5,I="Sold "+ee.name+" \xB7 +"+(ee.value||5)+" silver",T=Math.max(0,Math.min(T,K.items.length-1)),o(800),E()}W.id==="refill"&&b&&(K.stock.fill(24),K.stamina=100,I="Practice supplies restored",E()),N.pattern==null&&N.tier==null&&(rt("catalog").scrollTop=0),v&&["makeA","stock"].includes(W.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(N.family!=null||N.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(W.id))&&a(),Z()}),document.addEventListener("keydown",X=>{!Xn&&!h.hidden&&X.key==="Escape"&&!document.querySelector("dialog").open&&r()}),{open:V,close:L,image:D,refresh(){!h.hidden&&!b&&Z()}}}var v_=[...Rn.slice(0,2).map(i=>[i.count+" "+i.name,...Kl.map(e=>Math.round(e*i.price))]),...[3,1,4,2,0].map(i=>[qt[i],...en.map((e,t)=>cr(i,1,t))])],cu="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...v_].map((i,e)=>i.map((t,n)=>`<text x="${[54,320,440,551,642][n]}" text-anchor="${n?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function xp(i){let e=new dn().load(cu);e.colorSpace=ht;let t=new Ke(new Ut(1.23,1.53),new ct({map:e,color:15258288}));t.rotation.y=Math.PI/2,t.position.set(-5.02,1.95,-1.98),i.add(t);let n=(l,c,h,u,p)=>{let f=new Ke(l,new En({color:c}));return f.position.set(h,u,p),i.add(f),f},r=new ji(16764551,1.9,2.25);r.position.set(-3.83,1.81,.34),i.add(r);let s=11700549;for(let l=0;l<5;l++){let c=.49+l*.57;for(let h of[1.52,2.12])n(new Dt(.024,.024,.21,10),s,4.88,h,c).rotation.z=Math.PI/2}let o=(l,c,h,u,p)=>n(new Dt(l,c,h,24),u,-4.55,p,.23);o(.104,.075,.155,10703920,1.01),o(.093,.093,.01,2691081,1.088),n(new Xt(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,n(new Dt(.227,.18,.048,32),12884321,-4.55,.96,.78),n(new jt(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),n(new Dt(.106,.106,.07,3),16766081,-4.435,1.02,.83);let a=Array.from({length:3},(l,c)=>{let h=n(new jt(.026,8,6),16772559,-4.55,1.13,.23);return h.material.transparent=!0,h.material.depthWrite=!1,h});return l=>a.forEach((c,h)=>{let u=(l*.57+h/3)%1;c.position.y=1.13+u*.28,c.position.z=.23+.04*Math.sin(7*u+h),c.scale.set(.6,1+u,.7),c.material.opacity=.21*(1-u)})}function lc(i,e){return i.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,n)=>n.value-t.value||n.id-t.id).slice(0,5)}function vp(i,e,t){let n="",r=new At;return i.add(r),s=>{let o=lc(s,!1),a=lc(s,!0),l=JSON.stringify([o,a]);if(n===l)return;n=l,r.traverse(h=>{h.isMesh&&(h.geometry.dispose(),h.material.map&&h.material.map.dispose(),h.material.dispose())}),r.clear();function c(h,u,p){let{frame:f,size:g}=hu(h,e,t);f.scale.setScalar(Math.min((p?.65:1.48)/g.x,(p?.36:.49)/g.y)),p?(f.rotation.set(-Math.PI/2,0,Math.PI/2),f.position.set(2.95+u*.39,.96+g.z*f.scale.x/2,2.9)):(f.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),f.position.set(4.78,1.84,.49+u*.57)),r.add(f)}o.forEach((h,u)=>c(h,u,!1)),a.forEach((h,u)=>c(h,u,!0))}}function hu(i,e,t){t(i.f||0,i.m??16,i.initials||"",i.wear||0,i.parts,i.type);let n=new At,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let h=l.material.map.image,u=document.createElement("canvas");u.width=h.width,u.height=h.height,u.getContext("2d").drawImage(h,0,0),c.material.map=new kn(u),c.material.map.colorSpace=ht}r.set(l.material,c.material)}n.add(c)}let s=new ln().setFromObject(n),o=s.getSize(new U);n.position.copy(s.getCenter(new U)).negate();let a=new At;return a.add(n),{frame:a,size:o}}var y_=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 100 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each batch taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],__='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+y_.map(([i,e,t,n],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+ds(i).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(n||"")+"</text></g>").join("")+"</g></svg>",uu="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(__);function yp(i){let e=new dn().load(uu);e.colorSpace=ht;let t=new Ke(new Ut(1.12,1.63),new ct({map:e,color:14272421}));t.rotation.y=Math.PI/2,t.position.set(-5.03,1.77,1.85),i.add(t)}var b_=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;"),_p=i=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i===1?"#aaa092":"#56321f"}" d="${i<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][i]}" d="M12 28L16 ${12+i*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function bp(i,e,t,n,r,s){let o=i.shop,a=1,l="";function c(){let f=zt(o);return'<hr><small>BATCH SIZE</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,n(7)},!0,"qty"+g,"link")).join("")+"</div>"+Rn.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+(qn(o,g.seconds,!0)*a).toFixed(1)+"s \xB7 wage included",()=>{au(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!f.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,d=a*g.ore,b=a*g.energy,v=a*(x===2&&Je(o)>=10?4:g.count),_=a*qn(o,g.seconds),C=Ql(o,x+9,v,g.price/g.count),T=o.stock[m]>=d;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:f.goods[x])+' in stock</b><div class="by">'+pn(mn(o)[x===2?1:x+9])+"</div><p>"+d+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+b+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+(qn(o,g.seconds,!0)*a).toFixed(1)+"s + queue \xB7 wage included",()=>{au(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},T&&o.energy>=b&&!f.debt,"assign"+x):"")+(x<2?e("Sell "+v+" \xB7 "+C+" silver",()=>{f.goods[x]-=v,i.silver+=C,t("Stock sold")},f.goods[x]>=v,"goods"+x):"")}).join("")}function h(){let f=zt(o);return _p(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+ic+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(o.helper?(f.debt?e("Pay arrears \xB7 "+f.debt,()=>{i.silver-=f.debt,f.debt=0,t("Wages settled")},i.silver>=f.debt):"")+'<p id="queue">'+du(o)+"</p>":"<p>Hire at Trade for 30 silver.</p>")+'<div class="by">'+f.message+"</div>"+c()}function u(f=null,g=e){let x=zt(o);return!f&&!di(o).length?"<p>"+(Je(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Lo(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>n(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(f?"":Lo(o)+"<br>")+x.message+"</p>"+(f?[f]:di(o)).map(m=>{let d=m.id,[b,v,_,C,T,R]=Di[d],I=lu(o,d),M=d<2?x.goods[d]:I.length,y=m.pay??lp[d]+Math.max(0,x.relations[d])*2;return"<hr>"+_p(d)+"<b>"+b+"</b><p>"+v+" \xB7 Trust "+x.relations[d]+'</p><p style="clear:both"><i>\u201C'+_+"\u201D</i></p><b>"+Math.min(C,M)+" / "+C+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][d]+"</b><p>"+y+" silver \xB7 +"+R+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):T+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(d<2?'<p class="by">Forge \u2192 Tools \u2192 '+Rn[d].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(d>=2?" \xB7 "+I.slice(0,C).map(E=>"#"+E.id).join(", "):""),()=>t(up(i,m)),M>=C,"deliver"+d):g("Accept order",()=>{!Po(o,d)||!x.orders.includes(m)||m.due||(m.due=o.day+T,m.pay=y,t(b+" expects delivery"))},!0,"accept"+d)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[d]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+d,"link"))}).join("")+(f?"":e("Walk to Forge \u2192 Tools",s)+e("Production & staff \u2192",()=>n(7)))}function p(){let f=zt(o),g="makers-slots-09",x=[];try{x=JSON.parse(localStorage.getItem(g)||"[]")}catch{return"<p>Save library unavailable</p>"}function m(b){try{localStorage.setItem(g,JSON.stringify(x)),t(b)}catch{t("Storage full \xB7 save failed")}}function d(b){return{name:b,date:Date.now(),data:{...structuredClone(i),version:12}}}return"<p>Morning at 07:00 \xB7 Stamina restored. Mira works during the hours you skip."+(o.helper?" Wages "+ic+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{hp(i),t("Day "+o.day+" \xB7 "+f.message)}),!0,"sleep","primary")+e("Save game",()=>{l="save",n(4)},!0,"saveGame")+e("Load game",()=>{l="load",n(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>{let b=prompt("Save name")?.trim().slice(0,48);if(!b)return;let v=x.findIndex(_=>_.name===b);v>=0&&!confirm("Overwrite "+b+"?")||(x[v<0?x.length:v]=d(b),m("Game saved"))},!0,"newSave"):"")+(l?x.map((b,v)=>{let _=b.data.shop;return"<hr><b>"+b_(b.name)+"</b><p>"+new Date(b.date).toLocaleString()+"<br>Day "+_.day+" \xB7 "+us(_)+"<br>Smithing "+Je(_)+" \xB7 "+b.data.silver+" silver \xB7 Renown "+_.shift.rep+"<br>"+(_.shift.tools?"Improved":"Rented")+" bench \xB7 "+(_.helper?"Mira employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>{if(confirm((l==="save"?"Overwrite ":"Restore and replace current progress with ")+b.name+"?"))if(l==="save")x[v]=d(b.name),m("Overwritten");else try{localStorage.setItem("makers-career-v2",JSON.stringify(b.data)),i.loading=!0,location.reload()}catch{t("Load failed")}},!0,"slot"+v)+e("Delete",()=>{confirm("Delete "+b.name+"?")&&(x.splice(v,1),m("Deleted"))},!0,"delete"+v,"link")}).join("")||"<p>No named saves yet.</p>":"")}return{staff:h,orders:u,bed:p}}var du=i=>i.shift.queue.length?"Finish in "+Math.ceil(i.shift.queue.reduce((e,t)=>e+t.left,0))+"s \xB7 "+i.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+Rn[e.id].name+" "+Math.ceil(e.left)+"s").join(" / "):"Available for work";var fs=[-3.7,1.45,6.5,-3.7,8.64];function Mp(i,e,t,n,r,s,o){let a=new At,l=new At;a.position.set(fs[0],0,fs[2]),i.add(a,e),a.add(l);let c=15051591,h=9579812,u=6385795,p=6502174,f=2365976;function g(G,ue,ge,H,te,xe=l){let de=G.attributes.normal,z=[];for(let re=0;re<de.count;re++){let ve=de.getX(re),ce=de.getY(re),he=de.getZ(re),P=Math.max(0,-.66*ve+.55*ce+.5*he),ze=ue===u||ue===c?Math.max(0,-.4*ve+.25*ce+.88*he)**20:0,oe=new Ne(ue).multiplyScalar(.38+.84*P).addScalar(ze*.32);z.push(...oe.toArray())}G.setAttribute("color",new Fe(z,3));let se=new Ke(G,new ct({vertexColors:!0}));return se.position.set(ge,H,te),xe.add(se),se}let x=(G,ue,ge,...H)=>g(new un(G,ue,ge),...H),m=(G,ue,ge,...H)=>g(new Dt(G,ue,ge,16),...H);for(let G of[-.78,.78])x(1.06,.13,.13,p,0,.07,0,a).rotation.y=G;x(.15,1.64,.14,p,0,.84,0),x(1.43,.11,.11,p,0,1.39,0),m(.32,.23,.78,h,0,1.12,0).scale.z=.74;for(let G of[.79,.74,.84,1.46,1.49])m(G>1?.33:.26,G>1?.33:.26,.024,c,0,G,0).scale.z=.78;m(.19,.21,.29,c,0,1.55,0);let d=[],b=[];for(let G=0;G<480;G++){let ue=G*2.4,ge=new Ne([15253352,10578470,16178056][G%3]),H=.08+.13*Math.random(),te=G%2?1:-1,xe=.21*Math.cos(ue),de=.14*Math.sin(ue);G<220?d.push(xe,.82,de,xe*1.28,.8-H,de*1.3):G<420?d.push(te*.59,1.39+xe*.5,de*.7,te*(.64+H),1.35+xe*.76,de):d.push(xe*.6,1.56,de,xe*1.26,1.56-H,de*1.5),b.push(...ge.toArray(),...ge.toArray())}let v=new tt;v.setAttribute("position",new Fe(d,3)),v.setAttribute("color",new Fe(b,3)),l.add(new Ys(v,new Xr({vertexColors:!0})));for(let G of[-1,1]){m(.13,.13,.38,11698237,G*.484,1.39,0).rotation.z=1.57;for(let ue of[.58,.61,.64])m(.139,.139,.024,p,G*ue,1.39,0).rotation.z=1.57;g(new jt(.19,12,6,0,6.29,0,1.8),u,G*.346,1.394,0),m(.19,.19,.024,c,G*.346,1.36,0)}m(.206,.23,.37,u,0,1.805,0),m(.08,.211,.075,u,0,2.026,0);for(let G of[1.63,1.98])m(.225,.235,.026,c,0,G,0);x(.33,.055,.085,f,0,1.854,.176),x(.033,.32,.034,c,0,1.8,.221);for(let G of[-.12,-.08,-.04,.04,.08,.12])x(.016,.067,.024,f,G,1.734,Math.sqrt(.225**2-G*G));for(let G=0;G<8;G++)g(new jt(.056+G*.004,8,5),h,-G*.033,2.07+.131*Math.sin(G*.52),0);let _=(G,ue,ge)=>m(G,G,.026,ue,0,1.155,ge).rotateX(Math.PI/2);_(.221,c,.235),_(.198,h,.253),_(.135,16770474,.269),_(.084,h,.285);let C=g(new Xt(.135,.009,6,40),c,0,1.155,.313);C.visible=!1;let T=new At;l.add(T);for(let G=0;G<24;G++)x(.009,.065,.01,c,0,0,0,T);T.visible=!1;let R=document.createElement("div");R.id="trial",R.hidden=!0,R.innerHTML='<div><strong></strong><output aria-live="polite"></output></div><footer><button id="cycle">Next item</button><button class="primary" id="swing">Swing \xB7 Space</button><button id="leaveTrial">Leave</button></footer>',t.append(R);let I=G=>R.querySelector("#"+G),M=R.querySelector("output"),y=new At;e.add(y);let E=[],L=0,D=null,V=!1,Z=0,X=0;function W(){y.traverse(G=>{G.isMesh&&(G.geometry.dispose(),G.material.map?.dispose(),G.material.dispose())}),y.clear(),l.rotation.set(0,0,0),T.visible=!1,D=null,V=!1}function N(){W();let G=E[L];if(I("cycle").hidden=E.length<2,I("swing").hidden=!G,C.visible=!!G,R.querySelector("strong").textContent=G?G.name+" \xB7 Tier "+G.tier+" \xB7 #"+G.id:"The straw knight",M.textContent=G?"Swing when the gold ring meets the ivory circle":"Forge a piece and bring it here to test.",!G)return;let{frame:ue,size:ge}=hu(G,n,r),H=G.type===3?.51:.74;ue.scale.setScalar(H/ge.x),ue.position.x=H*.34,y.add(ue)}function K(){W(),R.hidden=!0,t.classList.remove("testing"),C.visible=!1,E=[]}function ee(){D!==null||!E.length||(D=performance.now(),Z=1-Math.abs(X),o(205))}return I("leaveTrial").onclick=K,I("swing").onclick=ee,I("cycle").onclick=()=>{D===null&&(L=(L+1)%E.length,N())},{get active(){return!R.hidden},leave:K,swing:ee,enter(){let G=s();G&&(E=G.items.filter(ue=>ue.id&&ue.parts),L=Math.max(0,E.findIndex(ue=>ue.id===G.equipped)),R.hidden=!1,t.classList.add("testing"),N())},update(G){if(R.hidden||!E.length)return;X=Math.sin(G*.0038),C.scale.setScalar(1+X*.57),C.material.color.setScalar(Math.abs(X)<.2?4:1.65);let ue=D===null?0:Math.max(0,(G-D)/900),ge=Math.sin(Math.PI*Math.min(1,ue))**2;if(y.position.set(Math.min(.31,.24*e.aspect)-ge*.51,-.285+.21*ge,-.76-.12*ge),y.rotation.set(.08,-.18,1.48+1.39*ge,"YXZ"),ue>=.32&&!V){V=!0;let H=E[L],te=10*H.tier+3*Math.max(0,en.indexOf(H.quality));M.textContent=(Z>.8?"Perfect":Z>.4?"Solid":"Glancing")+" strike \xB7 "+Math.round(te*(1+Z))+" points",o(Z>.8?680:333)}if(V){let H=Math.min(1,(ue-.32)/.68);l.rotation.x=-.15*Math.sin(H*8)*(1-H)**2,T.visible=!0,T.children.forEach((te,xe)=>{te.position.set(Math.sin(xe*7)*H*.8,1.15+H*(1.5+Math.cos(xe*7))-2.4*H*H,.32+H*(xe%6)*.16),te.rotation.z=xe+H*7,te.scale.setScalar(1-H)})}ue>=1&&(D=null,V=!1,T.visible=!1)}}}function M_(i){let e=i.createBuffer(1,Math.ceil(i.sampleRate*.32),i.sampleRate),t=e.getChannelData(0),n=.065+Math.random()*.055,r=0,s=0,o=0,a=0,l=f=>1-Math.exp(-Math.PI*2*f/i.sampleRate),c=l(174+Math.random()*68),h=l(126),u=l(1250);for(let f=0;f<t.length;f++){let g=f/i.sampleRate,x=Math.random()*2-1;r+=(x-r)*c,s+=(r-s)*h,o+=(x-o)*u;let m=(1-Math.exp(-g*74))*Math.exp(-g*17),d=Math.exp(-(((g-n)/.054)**2)),b=Math.min(1,g/.01,(t.length-f-1)/(.045*i.sampleRate));t[f]=b*(s*(m*2.5+.53*d)+(o-r)*(.028*d+.012*m)),a=Math.max(a,Math.abs(t[f]))}let p=(.0015+Math.random()*5e-4)/a;for(let f=0;f<t.length;f++)t[f]*=p;return e}function Sp(i){let e,t,n,r=0,s=.28,o=0,a=[],l,c,h=6;function u(){if(!i()||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext;let g=e.createBuffer(1,e.sampleRate*7,e.sampleRate),x=g.getChannelData(0),m=e.createBuffer(1,g.length,e.sampleRate),d=m.getChannelData(0),b=0,v=0;for(let I=0;I<x.length;I++){let M=Math.random()*2-1;Math.random()<69e-6&&(v=.25+Math.random()*.62),v*=.993,b=b*.975+M*.025,d[I]=b,x[I]=M*(.011+v)}function _(I){let M=e.createBufferSource();M.buffer=I,M.loop=!0;let y=e.createGain();return y.gain.value=0,M.connect(y),y.connect(e.destination),M.start(),y}t=_(g),n=_(m);for(let I=0;I<10;I++)a.push(M_(e));l=e.createGain(),l.gain.value=0,l.connect(e.destination),c=e.createBuffer(1,e.sampleRate,e.sampleRate);let C=c.getChannelData(0),T=0,R=0;for(let I=0;I<C.length;I++){let M=I/e.sampleRate,y=M<.49?M:M-.49,E=(M<.49?107:91)+32*Math.sin(y*10)-48*y+3*Math.sin(94*y);T+=Math.PI*2*E/e.sampleRate,R=.81*R+.19*(Math.random()*2-1);let L=Math.sin(Math.PI*Math.min(1,y/.34))**2,D=.13*Math.sin(T*2)+.21*Math.sin(T*4)+.08*Math.sin(T*5);C[I]=L*(D*(.36+.64*Math.max(0,Math.sin(T)))+R*.34)}}function p(g=0,x=0){e&&n.gain.setTargetAtTime(i()&&!document.hidden?x:0,e.currentTime,.11),e&&(!g||!i()||document.hidden)&&l.gain.setTargetAtTime(0,e.currentTime,.04),e&&t.gain.setTargetAtTime(i()&&!document.hidden?g:0,e.currentTime,.065)}document.addEventListener("visibilitychange",()=>p());function f(g,x){if(!e||(p(.045+.38/(1+g),.064*Math.max(0,Math.min(1,(3.4-g)/1.8))**2),!i()||document.hidden))return;if(l.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(g-4)*.006)),e.currentTime,.16),e.currentTime>=h&&g>7.5){let d=e.createBufferSource();d.buffer=c,d.playbackRate.value=.79+Math.random()*.29,d.connect(l),d.start(),h=e.currentTime+23+Math.random()*26}if(!x||(s+=x,s<.81)||(s%=.81,e.currentTime<r))return;let m=e.createBufferSource();m.buffer=a[o++%a.length],m.playbackRate.value=.96+.08*Math.random(),m.connect(e.destination),m.start(),r=e.currentTime+.18}return{start:u,volume:p,update:f}}function wp({shadow:i,box:e,cyl:t,timber:n,beam:r,oak:s,metal:o,iron:a,brick:l,brass:c,lump:h,rand:u}){let p=Math.PI;function f(x,m){i(x,m,3.6,1.95);for(let d of[-1,1]){for(let b of[-1,1])e(x+.96*d,.43,m+b*.31,.125,.86,.125,n,r,.01),i(x+.96*d,m+b*.31,.51,.51);e(x,.73,m+d*.32,2.16,.17,.09,n,r),e(x+.96*d,.28,m,.1,.12,.81)}e(x,.22,m,2.11,.1,.11);for(let d=-2;d<=2;d++)e(x,.87,m+d*.193,2.32,.125,.19,n,s,.009);for(let d of[-1,1])t(x+.96*d,.74,m+.38,.025,.025,.04,o,a,p/2)}function g(x,m,d=1){i(x,m,1.46*d,1.46*d),t(x,.23*d,m,.434*d,.369*d,.46*d,n,r,0,0,14),t(x,.69*d,m,.37*d,.434*d,.46*d,n,s,0,0,14);for(let b of[.09,.36,.57,.84]){let v=(b>.2&&b<.7?.438:.398)*d;t(x,b*d,m,v,v,.062*d,o,a,0,0,14)}t(x,.923*d,m,.357*d,.357*d,.02,n,r)}f(-3.25,-3.65),f(3.25,-3.65),g(-4.45,-2.74),g(-4.34,-1.78,.84),f(3.73,2.9),e(3.73,.942,2.9,2.21,.014,.85,l,6104348);for(let x of[2.5,3.3])e(3.73,.952,x,2.2,.006,.014,o,c);for(let x of[1.52,2.12])e(4.99,x,1.63,.1,.125,2.95,n,r);e(-4.57,.87,.54,.78,.125,1.24,n,s);for(let x of[-4.83,-4.31])for(let m of[.04,1.05])e(x,.42,m,.09,.85,.09,n,r);e(-4.57,.65,.54,.75,.15,1.13,n,r);for(let x=0;x<4;x++)for(let m=0;m<5-x;m++){let d=-4.1+m*.19+x*.09,b=-3.53+u()*.15;t(d,1.02+x*.16,b,.097,.094,.67,n,r,p/2,0,9),t(d,1.02+x*.16,b+.338,.082,.082,.01,n,13345139,p/2,0,9)}for(let x of[-1,1])e(-2.76+x*.38,1.06,-3.61,.049,.26,.74),e(-2.76,1.06,-3.61+x*.36,.8,.26,.045);for(let x=0;x<35;x++)h(-3.03+u()*.54,1.19+u()*.1,-3.87+u()*.51,.104,.113,.098,l,u()<.5?3289907:6841185);for(let x of[-3.98,-3.74])for(let m=0;m<3;m++)e(-3.05,1.92+m*.33,-4.17,2.12,.137,.081,n,r);for(let x=0;x<7;x++){let m=-3.96+x*.282,d=1.95+u()*.25;t(m,d,-4.03,.022,.025,.7,n,s),e(m,d+.31,-4.03,.216,.131,.12,o,a,.015),t(m,2.25,-4.07,.015,.015,.19,o,c,p/2)}}function Bo(i){return()=>(i=i*16807%2147483647,i/2147483647)}function Fo(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new kn(n);return r.wrapS=r.wrapT=Nn,r.anisotropy=4,r}function Tp(){let i=Bo(321),e=Float32Array.from({length:65536},()=>i()-.5);function t(f,g,x){f*=x,g*=x;let m=Math.floor(f),d=Math.floor(g),b=m&x-1,v=m+1&x-1,_=(d&x-1)*256,C=(d+1&x-1)*256;return f-=m,g-=d,f=f*f*(3-2*f),g=g*g*(3-2*g),(e[b+_]*(1-f)+e[v+_]*f)*(1-g)+(e[b+C]*(1-f)+e[v+C]*f)*g}let n=f=>Fo(512,512,g=>{let x=g.createImageData(512,512);for(let m=0;m<512*512;m++){let d=m%512/512,b=(m>>9)/512,v=t(d,b,4)*.4+t(d,b,8)*.3+t(d,b,16)*.19,_=t(d,b,32)*.2+t(d,b,64)*.16+t(d,b,128)*.22,C=.68+v+_+t(d,b,256)*.27+(i()-.5)*.27;if(f){let R=b+.058*v+.004*_,I=t(d/16,R,128)*.45+t(d/32,R,256)*.26;C=.64+I+.17*Math.sin(R*490+I*9)+.38*_+v*.63+(i()-.5)*.16}let T=C*255;x.data.set([T,T,T,255],m*4)}g.putImageData(x,0,0);for(let m=0;m<3300;m++){g.strokeStyle=i()<.5?"#140d0744":"#fff5dc27",g.lineWidth=i()*1.4;let d=i()*512,b=i()*512;g.beginPath(),g.moveTo(d,b),g.lineTo(d+(f?80:4)*i(),b+(i()-.5)*3),g.stroke()}}),r=n(!1),s=n(!0),o=new En({map:s,vertexColors:!0}),a=new En({map:r,vertexColors:!0}),l=new uo({map:r,vertexColors:!0,specular:10064008,shininess:27}),c=new En({vertexColors:!0}),h=new ct({vertexColors:!0}),u=Fo(128,128,f=>{let g=f.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#000f"),g.addColorStop(.46,"#000b"),g.addColorStop(1,"#0000"),f.fillStyle=g,f.fillRect(0,0,128,128)}),p=Fo(128,128,f=>{let g=f.createRadialGradient(64,64,0,64,64,64);for(let[x,m]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])g.addColorStop(x,"rgba(255,255,255,"+m+")");f.fillStyle=g,f.fillRect(0,0,128,128)});return{timber:o,brick:a,metal:l,flat:c,lit:h,shade:u,glow:p}}function Ep(i,e,t,n){let r={value:0},s=new Wt({transparent:!0,depthWrite:!1,blending:Qi,side:St,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=q*vec2(9.,3.);p.y-=time*2.7;
 p.x+=q.y*(n(p*.8)-.5)*3.;
 float f=n(p)*.54+.29*n(p*2.8)+.12*n(p*6.)+.05*n(p*15.);
 float d=(f-q.y*.74-.07-.35*pow(abs(q.x-.5)*2.,4.))*2.;
 vec3 col=vec3(smoothstep(-.09,.24,d),smoothstep(.1,.77,d),smoothstep(.44,.94,d)*.73);
 gl_FragColor=vec4(col,smoothstep(.0,.04,q.y)*smoothstep(.51,.39,abs(q.x-.5)));}
 `});for(let o=0;o<3;o++){let a=new Ke(new Ut(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,n+o*.19),a.rotation.y=(o-1)*.37,i.add(a)}return r}function Ap(i,e,t){let n=Bo(117),r=Math.PI*2,s=Math.PI,o=new dn().load("textures/vale.png");o.colorSpace=ht,o.wrapS=kr,o.repeat.x=4;let a=new Ke(new Dt(48,48,25,96,1,!0),new ct({map:o,side:Ct,fog:!1}));a.renderOrder=12,a.position.y=2.1,i.add(a);let l=new Ke(new jt(63,32,24),new ct({color:11121076,side:Ct,fog:!1}));l.renderOrder=13,i.add(l);let c=new dn().load("textures/oak.png");c.colorSpace=ht;for(let[M,y,E]of[[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){let L=new Ke(new Ut(E,E),new ct({map:c,transparent:!1,alphaTest:.44,side:St,color:14341311}));L.renderOrder=9,L.position.set(M,E*.47,y),L.rotation.y=Math.atan2(-M,4-y),i.add(L)}let h=Fo(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function y(E,L,D,V,Z,X,W=0){M.save(),M.translate(E,L),M.rotate(W),M.filter="blur("+X+"px)",M.fillStyle="rgba(0,0,0,"+Z+")",M.fillRect(-D/2,-V/2,D,V),M.restore()}y(0,1,10.7,10,.42,5),y(-1.32,2.83,10.7,8.6,.38,2);for(let E of[-4.8,-1.68,1.68,4.8])y(E-.51,5.52,.22,3.35,.52,1,.38);for(let E of[-1,1])y(E*3.13-.22,4.74,3.6,.93,.61,2),y(E*7.58,7.86,.63,7,.72,3),y(E*4.92,0,.68,9,.62,4);y(4.04,7.58,2.34,2.62,.65,4,-.38),y(4.38,7.1,2.2,1.22,.83,4,-.36),y(0,11.8,16,.81,.76,3);for(let[E,L]of[[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]])y(E-.8,L+1.37,8.6,7,.74,7),y(E,L,8.4,5.6,.52,4);for(let E=0;E<550;E++){let L=n()*26-13,D=n()*27-13;Math.abs(L)<5||Math.abs(L)<7&&D>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(L,D,n()*.88,n()*.4,0,0,r),M.fill())}}),u=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]})),p=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null],f=U,g=new f(.56,.79,.24).normalize(),x=new f,m=0;function d(M,y,E){return new f(M*Math.cos(m)+E*Math.sin(m)+x.x,y,-M*Math.sin(m)+E*Math.cos(m)+x.z)}function b(M,y,E,L,D,V,Z=1,X=1,W=1){let N=u[M],K=new f().crossVectors(L.clone().sub(E),V.clone().sub(E)).normalize(),ee=.24+.92*Math.max(0,K.dot(g))+.1*K.y,G=new Ne(y).multiplyScalar(ee*(M===2?1:.81+n()*.32)),ue=n()*.8;for(let ge of[0,1,2,0,2,3]){let H=[E,L,D,V][ge],te=(ge>1?W:1)*(.6+.4*Math.min(1,Math.max(0,H.y*3)));N.p.push(H.x,H.y,H.z),N.uv.push(ue+(ge===1||ge===2?Z:0),ge>1?X:0),N.c.push(G.r*te,G.g*te,G.b*te)}}function v(M,y,E,L,D=5){let V=y.clone().sub(M).normalize(),Z=new f().crossVectors(V,Math.abs(V.y)>.92?new f(0,0,1):new f(0,1,0)).normalize(),X=new f().crossVectors(V,Z),W=N=>Z.clone().multiplyScalar(E*Math.cos(r*N/D)).addScaledVector(X,E*Math.sin(r*N/D));for(let N=0;N<D;N++){let K=W(N),ee=W(N+1);b(0,L,M.clone().add(K),M.clone().add(ee),y.clone().add(ee),y.clone().add(K),E*2.5,M.distanceTo(y)*.86)}}function _(M,y,E,L,D=1){x.set(M,0,y),m=L;let V=Math.round(E/.51),Z=E/V;for(let X=0;X<=V;X++){let W=X===0||X===V,N=D+.065+n()*.17,K=d(X*Z,-.08,0),ee=d(X*Z+n()*.13-.065,N,n()*.04);v(K,ee,W?.085:.043,9860183),v(ee,ee.clone().add(new f(.008,.05,0)),W?.066:.031,12231556)}for(let X=0;X<Math.floor(D/.065);X++){let W;for(let N=0;N<=V*2;N++){let K=d(N*Z/2,.044+X*.065+.021*Math.sin(N*.7+X*.26)+n()*.012,.069*Math.cos(N*s/2+X*s)+n()*.015);W&&v(W,K,.026+n()*.012,[11242086,9728341,7691850,10389102][X%4],4),W=K}}}_(-5,4.29,3.52,0,1.13),_(1.48,4.29,3.52,0,1.13),_(-7.6,4.31,2.6,0),_(5,4.31,2.6,0),_(7.6,4.3,7.26,-s/2,.86),_(-7.6,4.3,7.26,-s/2,.86),_(-7.6,11.56,15.2,0,.89),_(5.08,-4.22,4.27,-s/2,.86),_(-1,-7.2,9,0,.83);let C=[];function T(M,y,E,L,D){x.set(M,0,y),m=E;let V=6508609,Z=2.25+D,X=(K,ee,G,ue,ge,H,te=.074)=>v(d(K,ee,G),d(ue,ge,H),te,V,6);for(let K=0;K<4;K++){m=E+K*s/2;let ee=K%2?2.09:L,G=K%2?L:2.09,ue=(ge,H,te,xe,de,z,se,re=1)=>b(z,se,d(ge,te,de),d(H,te,de),d(H,xe,de),d(ge,xe,de),(H-ge)*.48,(xe-te)*.48,re);ue(-ee,ee,0,.46,G,3,8747370),ue(-ee,ee,.46,Z,G,1,13747365,.32);for(let ge of[-ee,-ee*.46,ee*.46,ee])X(ge,.15,G+.01,ge+.03,Z,G);for(let ge of[.42,Z-.19])X(-ee,ge,G+.01,ee,ge,G+.01);for(let ge of[-1,1])X(ee*ge,.54,G+.015,(ee-.77)*ge,Z-.3,G+.015,.05);if(K%2===0){let ge=K===0?-.62:.66;for(let te=0;te<7;te++)ue(ge-.53+te*.154,ge-.374+te*.154,.02,1.9,G+.079,0,7230008);for(let te of[.32,1.57,1.93])X(ge-.56,te,G+.115,ge+.56,te,G+.115,.044);for(let te of[-1,1])X(ge+te*.56,.02,G+.105,ge+te*.56,1.96,G+.105);let H=ge<0?1.1:-1.1;ue(H-.43,H+.43,.94,1.73,G+.104,4,1972498);for(let te=-2;te<=2;te++)X(H+te*.15,.94,G+.149,H+te*.15,1.73,G+.149,.021);for(let te of[.91,1.75])X(H-.51,te,G+.158,H+.51,te,G+.158,.058)}}m=E;let W=(K,ee,G)=>d(K,Z-.12+G*2.67+.054*Math.cos(K*1.6)+.03*Math.sin(ee*4),ee);for(let K of[-1,1]){let ee=W(-(L+.51),2.72*K,0),G=W(L+.51,2.72*K,0),ue=W(1.41-L,0,1),ge=W(L-1.41,0,1);for(let[H,te,xe,de]of K===1?[[ee,G,ge,ue],[G,W(L+.51,-2.72,0),ge,ge]]:[[G,ee,ue,ge],[ee,W(-L-.51,2.72,0),ue,ue]]){let re=function(ve,ce){let he=H.clone().lerp(te,ve).lerp(de.clone().lerp(xe,ve),ce);return he.y+=.24-.117*Math.sin(s*ce)+.035*Math.sin(he.x*4+he.z*2)*(1-ce),he},z=H.distanceTo(te),se=Math.ceil(z*3);for(let ve=0;ve<se;ve++){let ce=ve/se,he=(ve+1)/se,P=re(ce,0),ze=re(he,0);for(let O=0;O<5;O++){let F=O/5,k=(O+1)/5,w=re(ce,F),S=re(he,F),B=re(he,k),Y=re(ce,k),Q=u[2],j=Q.uv.length;b(2,O===4?11509884:11379854,w,S,B,Y);for(let ye of[w,S,B,w,B,Y])Q.uv[j++]=((ye.x-H.x)*(te.x-H.x)+(ye.z-H.z)*(te.z-H.z))/z*.46,Q.uv[j++]=.08+.73*(ye===w||ye===S?F:k)}let oe=P.clone(),ae=ze.clone();oe.y-=.29,ae.y-=.29,b(2,7098420,oe,ae,ze,P,.16,.15);for(let O=0;O<13;O++){let F=n(),k=P.clone().lerp(ze,F),w=k.clone();w.y-=.19+n()*.21,w.x+=n()*.09-.045,w.z+=n()*.09-.045,b(4,11046240,w,w,k.clone().lerp(ze,.143),k)}}v(H.clone().add(new f(0,.26,0)),de.clone().add(new f(0,.26,0)),.046,7820597)}}v(W(1.41-L,0,1).add(new f(0,.23,0)),W(L-1.41,0,1).add(new f(0,.23,0)),.158,10588270,8);let N=d(L*.35,Z+3.02,.48);v(d(L*.35,Z+1.24,.48),N,.18,7360571,8),C.push(N)}T(-3,16,s+.07,3.52,.12),T(5.4,16.1,s-.11,3.08,0),T(-11.85,6,1.45,3.3,.32),T(12.4,6,-1.46,3.66,.16),T(12.75,-4,-1.62,3.69,.02),T(4.1,-12,.09,4,.17),T(-5.22,-12.6,-.19,3.51,.04),x.set(0,0,0),m=0;for(let M=0;M<42;M++){let y=-5.46+M*.26,E=3.86+.037*Math.cos(M*.81);b(2,10453843,d(y,E,5.22),d(y+.27,E,5.22),d(y+.27,4.31,5.11),d(y,4.31,5.11),.147,.34);for(let L=0;L<13;L++){let D=y+n()*.26,V=d(D,E-.043-n()*.185,5.244);b(4,8874045,V,V,d(D+.026,E+.05,5.23),d(D,E+.05,5.23))}}x.set(4.46,0,7.07),m=-.36;for(let M of[-1,1]){let y=M*.91,E=d(y,.62,0);for(let L=0;L<24;L++){let D=(V,Z)=>d(y,.62+Z*Math.cos(V*r/24),Z*Math.sin(V*r/24));v(D(L,.574),D(L+1,.574),.058,9069115),v(D(L,.624),D(L+1,.624),.017,3683638),L%2===0&&v(E,D(L,.57),.034,11371090)}v(d(y-.19,.62,0),d(y+.19,.62,0),.12,8872003,8),v(d(y*.66,.68,-1.01),d(y*.66,.147,2.19),.057,7360822);for(let L=0;L<5;L++){let D=.64+.133*L,V=M*(.538+L*.048);b(0,9596753,d(V,D,-.92),d(V,D,1.05),d(V+M*.04,D+.113,1.05),d(V+M*.04,D+.113,-.92),.88,.09),L<4&&b(0,9596494,d(-.565,D,M*.928),d(.565,D,M*.928),d(.62,D+.116,M*.928),d(-.62,D+.116,M*.928),.8,.08)}for(let L of[-.79,.79])v(d(.5*M,.53,L),d(.778*M,1.4,L),.046,7624254)}b(0,7951667,d(-.57,.61,-1),d(-.57,.61,1),d(.57,.61,1),d(.57,.61,-1)),v(d(-.94,.62,0),d(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let y=n()*28-14,E=n()*26-13;if(!(Math.abs(y)<5.28&&E<4.21&&E>-4.83)&&(Math.abs(E-4.48)<.63&&Math.abs(y)>1.58||Math.abs(Math.abs(y)-7.6)<.57||Math.abs(E-11.56)<.81||Math.abs(y)>8||E<-6.8||E>11.2||E>5&&Math.abs(y)>3.4&&n()<.24)){let L=.06+n()**2*.32;for(let D=0;D<8;D++){let V=new f(y+n()*.16,-.01,E+n()*.17),Z=V.clone().add(new f(.016+n()*.017,0,.014)),X=V.clone().add(new f(n()*.38-.14,L*(.54+n()*.78),n()*.27-.11));b(4,[7694389,7629108,10454337,6314029][D%4],V,Z,X,X,1,1,2.05)}}}let R=e("brown_mud_02Diffuse");u.forEach((M,y)=>{let E=new tt;for(let[D,V,Z]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])E.setAttribute(D,new Fe(V,Z));let L=new ct({vertexColors:!0,map:p[y],side:St});y<4&&(L.customProgramCacheKey=()=>"weather"+y,L.onBeforeCompile=D=>{D.uniforms.grit={value:R},D.vertexShader=`varying vec3 wPos;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),D.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+D.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${y===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${y===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),i.add(new Ke(E,L))});let I=C.flatMap((M,y)=>Array.from({length:12},(E,L)=>{let D=new $i(new wi({map:t,transparent:!0,depthWrite:!1,color:12695461}));return i.add(D),{p:M,k:y,i:L,o:D}}));return{shade:h,update(M){for(let{p:y,k:E,i:L,o:D}of I){let V=(L/12+M*.14+E*.13)%1;D.position.copy(y).add(new f(V*V*2+Math.sin(L+M)*.09,V*3.1,.11*Math.cos(L*M))),D.scale.setScalar(.86+3.61*V),D.material.opacity=.56*(1-V)}}}}function Cp({scene:i,software:e,timber:t,glow:n,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,h=new dn;function u(R){let I=h.load("textures/"+R+".jpg");return I.wrapS=I.wrapT=Nn,I.anisotropy=e?1:6,I}t.map=u("rough_woodDiffuse");let p=new En({map:u("old_stone_wallDiffuse"),vertexColors:!0}),f=Ap(i,u,n),g=u("brown_mud_02Diffuse"),x=u("sparse_grassDiffuse");g.colorSpace=x.colorSpace=ht;let m=u("dirt_floorDiffuse"),d=u("dirt_floornor_gl");m.colorSpace=ht,m.repeat.set(13,13),d.repeat.copy(m.repeat);let b=new Ut(64,64,144,144);b.rotateX(-c/2);let v=b.attributes.position,_=[];for(let R=0;R<v.count;R++){let I=v.getX(R),M=v.getZ(R),y=Math.max(Math.min((I-1.75)*2,(-M-3.6)*1.1),Math.min((I-4)*1.2,(-M+.42)*2)),E=wh.smoothstep(Math.max(y,M-3.9,Math.abs(I)-5,-M-4),-1.25,1.25),L=Math.exp(-.83*I*I-.52*(M+2.48)**2),D=.64+.16*Math.sin(3*I+M)*Math.cos(2*M)+r()*.16-L*.42,V=Math.exp(-.44*I*I-.46*(M+2.74)**2);_.push(D*(.169+E*.59)+V*.74,D*(.146+E*.66)+V*.22,D*(.133+E*.71)+V*.06),v.setY(R,-.006+r()*.009+E*.004*Math.sin(4*M+I))}b.computeVertexNormals(),b.setAttribute("color",new Fe(_,3));let C=new ct({vertexColors:!0,map:m});C.onBeforeCompile=R=>{R.uniforms.grain={value:d},R.uniforms.sod={value:x},R.uniforms.mud={value:g},R.uniforms.ao={value:f.shade},R.fragmentShader=`uniform sampler2D grain,mud,sod,ao;
`+R.fragmentShader.replace("#include <map_fragment>",`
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
 vec3 grainN=texture2D(grain,vMapUv).rgb*2.-1.;
 diffuseColor.rgb*=clamp(1.+1.52*grainN.x+1.74*grainN.y,.17,1.96);
 `)};let T=new Ke(b,C);T.renderOrder=4,i.add(T);for(let R=0;R<780;R++){let I=r()*10-5,M=r()*8.7-4.35;if(!(Math.abs(I)<2.8&&Math.abs(M)<2.8&&r()<.88))if(r()<.48)s(I,.006,M,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let y=.009+r()**3*.055;a(I,.003,M,y,y*.45,y*.71,l,r()<.65?6837056:3156261)}}return{yard:f,rubble:p}}var Oo=new U;function gn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Oo.copy(e),Oo[n]=0,Oo.normalize();let c=.5*o/(o+a),h=1-Oo.angleTo(i)/l;return Math.sign(Oo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var cc=class extends un{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,g=new U,x=.5/r;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),p[d+0]=gn(g,l,"z","y",s,n),p[d+1]=1-gn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),p[d+0]=1-gn(g,l,"z","y",s,n),p[d+1]=1-gn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),p[d+0]=1-gn(g,l,"x","z",s,e),p[d+1]=gn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),p[d+0]=1-gn(g,l,"x","z",s,e),p[d+1]=1-gn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),p[d+0]=1-gn(g,l,"x","y",s,e),p[d+1]=1-gn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),p[d+0]=gn(g,l,"x","y",s,e),p[d+1]=1-gn(g,l,"y","x",s,t);break}}};function Ip(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new tt,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Rp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let g=Rp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Rp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Bt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<t;g++){let x=h.getComponent(p,g);a.setComponent(p+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function Pp({scene:i,software:e,piece:t,metal:n,iron:r,cyl:s,lit:o,box:a,halo:l,light:c,batches:h,streetStone:u,streetWood:p}){let f=Math.PI,g=U;function x(d,b,v){for(let _=b+.23;_<3.42;_+=.114)t(new Xt(.047,.009,5,10).scale(.73,1.6,1),n,r,d,_,v,0,_%.228<.114?0:f/2);s(d,b,v,.106,.106,.298,o,16763498);for(let _=0;_<6;_++)a(d+.112*Math.sin(_*f/3),b,v+.112*Math.cos(_*f/3),.018,.341,.018,n);s(d,b+.205,v,.052,.175,.131),s(d,b-.167,v,.142,.119,.058),l(d,b,v,.99,16755277,.53),c(d,b,v,16753232,1.64,4)}x(-2.33,2.34,-2.96),x(-1.87,2.54,3.26),i.add(new mo(12898011,11375226,.345)),c(3.59,2.2,-4.75,15791359,6.8,6),c(5.46,2.51,-1.18,14281727,6.21,6),c(0,2.24,5.43,16768420,10.6,6),c(-1.4,2.7,.7,16758132,1.32,4.8);let m=i.children.filter(d=>d.isPointLight);for(let[d,b]of h){let v=Ip(b);if(d===u||d===p){let{position:C,normal:T,color:R}=v.attributes;for(let I=0;I<C.count;I++){let M=.46+.35*Math.min(1,C.getY(I)*.52)+.16*T.getZ(I)+.19*T.getY(I);R.setXYZ(I,M*R.getX(I),M*R.getY(I),M*R.getZ(I))}}b.forEach(C=>C.dispose());let _=d;if(e&&!d.isMeshBasicMaterial){let{position:C,normal:T,color:R}=v.attributes,I=new g,M=new g,y=new g;for(let E=0;E<C.count;E++){I.fromBufferAttribute(C,E),M.fromBufferAttribute(T,E);let L=.06+.009*M.y,D=.052+.018*M.y,V=.048+.031*M.y;for(let Z of m){y.subVectors(Z.position,I);let X=y.length();if(X>=Z.distance)continue;let W=Math.max(0,M.dot(y)/X),N=Z.intensity*W*(1-(X/Z.distance)**4)**2/(f*Math.max(.05,X**1.65));L+=Z.color.r*N,D+=Z.color.g*N,V+=Z.color.b*N}R.setXYZ(E,L*R.getX(E),D*R.getY(E),V*R.getZ(E))}d.map&&(d.map.anisotropy=1),_=new ct({map:d.map,vertexColors:!0})}i.add(new Ke(v,_))}}function Lp(i,e=!1){let t=Bo(587),n=Math.PI,{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:h}=Tp(),u=14394748,p=10253138,f=8880505,g=4736840,x=10778957,m=new Map;function d(z,se,re,ve,ce,he,P=0,ze=0,oe=0){let ae=z.index?z.toNonIndexed():z,{position:O,normal:F,uv:k}=ae.attributes,w=new Ne(re),S=[],B=t(),Y=t(),Q=se===r;for(let j=0;j<O.count;j++){let ye=O.getX(j),me=O.getY(j),Me=O.getZ(j),Be=Math.abs(F.getY(j))>.65,pe=Math.abs(F.getX(j))>.65,Te=Q&&z.parameters?.height>z.parameters?.width,De=pe?Me:ye,Ue=Be?Me:me;k.setXY(j,B+(Q?(Te?De:Ue)*.69:De*.41),Y+(Q?(Te?Ue:De)*.37:Ue*.41)),S.push(w.r,w.g,w.b)}ae.setAttribute("color",new Fe(S,3)),ae.rotateZ(oe),ae.rotateX(P),ae.rotateY(ze),ae.translate(ve,ce,he),m.has(se)||m.set(se,[]),m.get(se).push(ae)}function b(z,se,re,ve,ce,he,P=r,ze=u,oe=0,ae=0,O=0,F=0){d(oe&&!(e&&P===s&&oe<=.025)?new cc(ve,ce,he,1,oe):new un(ve,ce,he),P,ze,z,se,re,F,ae,O)}function v(z,se,re,ve,ce,he,P=o,ze=g,oe=0,ae=0,O=16){d(new Dt(ve,ce,he,O),P,ze,z,se,re,oe,0,ae)}function _(z,se,re,ve,ce,he,P=s,ze=f){d(new ro(1,0).scale(ve,ce,he),P,ze,z,se,re,0,t()*6,t()*.4)}function C(z,se,re,ve,ce,he,P=0){let ze=new Ke(new Ut(ce,he),new ct({map:z,side:St,transparent:!0,depthWrite:!1}));return ze.position.set(se,re,ve),ze.rotation.y=P,i.add(ze),ze}function T(z,se,re,ve,ce=.012,he=.91){let P=C(c,z,ce,se,re,ve);P.rotation.x=-n/2,P.material.opacity=he}function R(z,se,re,ve,ce,he){let P=new $i(new wi({map:h,color:ce,opacity:he,depthWrite:!1,blending:Qi}));return P.position.set(z,se,re),P.scale.setScalar(ve),i.add(P),P}function I(z,se,re,ve,ce,he){let P=new ji(ve,ce,he,1.65);return P.position.set(z,se,re),i.add(P),P}let{yard:M,rubble:y}=Cp({scene:i,software:e,timber:r,glow:h,rand:t,box:b,flat:a,lump:_,brick:s}),E=[9985332,10053956,8606775,7557431,10713430],L=()=>E[Math.floor(t()*E.length)];for(let z of[-1,1]){for(let se=0;se<36;se++){let re=(se-17.5)*.29;if(z===1||re>1.66)continue;let ve=3.55+t()*.11;b(re,ve/2-.04,z*(4.46+t()*.034),.289,ve,.089,r,L(),0,0,(t()-.5)*.002)}for(let se=0;se<31;se++){let re=(se-15)*.29;z===1&&re<.04||b(z*(5.14+t()*.036),1.76,re,.29,3.65,.088,r,L(),0,n/2)}for(let se of[-5,-1.74,1.74,5])b(se,1.79,z*4.29,.222,3.65,.24,r,p,.009),b(se,.145,z*4.29,.285,.31,.295,s,f,.025);for(let se of[-4.25,-.07,4.25])b(z*5,1.8,se,.235,3.65,.24,r,p,.014),b(z*4.52,2.92,se,.147,1.67,.169,r,p,.008,0,z*.79);b(0,3.38,z*4.25,10.4,.26,.25,r,p),b(z*5,3.38,0,.25,.26,9,r,p),b(-1.67,.24,-4.32,6.56,.14,.12,r,p),z<0&&T(0,z*4.34,17,2.45),T(4.8*z,0,2,12)}for(let z=-12;z<=12;z++)b(z*.46,3.74,0,.455,.1,10.32,r,L(),0,0,0,-.044);for(let z of[-4.25,-2,0,2,4.25])b(0,3.375+.044*z,z,10.4,.216,.22,r,p,.01);for(let z=-5;z<=5;z++)b(z,3.58,0,.13,.167,10.18,r,p,0,0,0,-.044);b(0,.37,-3.63,2.35,.76,1.51,y,11241584),b(0,1.44,-4.075,2.35,1.59,.56,y,5260867),b(0,.745,-3.53,2.43,.138,1.56,s,4800053,.024);for(let z of[-1.066,1.066])b(z,1.375,-3.635,.208,1.192,1.275,y,7690051),b(z,1.475,-3.03,.074,1.38,.074,o,g);let D=new Dt(.39,1,1.08,4,1,!1,n/4);D.scale(1.92,1,1.21),d(D,o,3550504,0,2.63,-3.62),b(0,2.073,-3.62,2.77,.149,1.763,o,g,.019),b(0,3.418,-3.62,1.06,.77,.685,o,2695972);for(let z=-1.27;z<1.34;z+=.19)v(z,2.072,-2.73,.018,.018,.034,o,8880506,n/2,0,8);for(let z=0;z<110;z++){let se=t()*1.86-.93,re=-2.88-t()*.47;_(se,.82+t()*.07,re,.1,.069,.081,t()<.32?l:s,t()<.5?14958344:4726806)}let V=Ep(i,0,.81,-3.26),Z=I(0,1.26,-2.78,16742438,8,6),X=R(0,1.18,-2.7,3.6,16737557,.58);T(0,-3.04,5,2.4),wp({shadow:T,box:b,cyl:v,timber:r,beam:p,oak:u,metal:o,iron:g,brick:s,brass:x,lump:_,rand:t});let W=-1.72,N=.46;T(W,N,2.2,1.8),v(W,.325,N,.38,.444,.65,r,p,0,0,13);for(let z of[.095,.58])v(W,z,N,z<.4?.46:.404,z<.4?.46:.404,.054);b(W,.69,N,.68,.126,.361,o,g,.024),b(W,.812,N,.378,.23,.29,o,g,.03),b(W,.953,N,.832,.179,.338,o,5855321,.028),b(W,1.055,N,.876,.065,.342,o,11183521,.012),v(W-.62,.975,N,.017,.145,.473,o,7367783,0,n/2),b(W+.45,.93,N,.25,.134,.282,o,g,.02),b(W+.12,1.105,N+.12,.066,.056,.58,r,u,.012,-.53),b(W+.22,1.158,N-.057,.32,.138,.136,o,6380629,.016,-.53);for(let z=0;z<5;z++)for(let se=0;se<5-z;se++)v(-4.5+se*.38+z*.19,.19+z*.33,3.51,.19,.19,1+t()*.21,r,u,n/2,0,10);b(0,2.86,4.49,1.16,.57,.088,r,9657912,.012);for(let z of[-.442,.442]){b(z,3.21,4.459,.045,.36,.048,o,g);for(let se of[2.67,3.05])v(z,se,4.55,.024,.022,.04,o,9799028,n/2)}G(0,2.875,4.553,.19,0),T(4.21,1.12,2.52,3.6),b(4.29,.392,1.12,1.32,.19,2.31,r,p,.027);for(let z of[-1,1])for(let se of[-1,1])b(4.29+z*.598,.34,1.12+se*1.08,.126,.681,.126,r,u,.019);b(4.29,.552,1.12,1.21,.231,2.17,s,14796193,.087),b(4.29,.696,.421,.94,.222,.491,s,15126954,.1,.062),b(4.29,.652,1.52,1.237,.125,1.374,s,6702388,.04);for(let z of[1.01,1.07,1.98,2.04])b(4.29,.715,z,1.212,.013,.032,s,8873282);let K=new ct({map:r.map,vertexColors:!0}),ee=new ct({map:y.map,vertexColors:!0});i.background=new Ne(11381148),i.fog=new qi(11314065,.018);for(let[z,se,re]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){T(z,se,1.83,1.68,.023,.7),v(z,.55*re,se,re,.83*re,1.1*re,K,u),v(z,1.65*re,se,.83*re,re,1.1*re,K,p);for(let ve of[.24,1,1.95])v(z,ve*re,se,(ve===1?1.01:.89)*re,(ve===1?1.01:.89)*re,.06,l,4470834)}for(let z=0;z<5;z++){let se=2.37+z%3*.75,re=z<3?.332:.98;b(se,re,-8.43,.721,.635,.619,K,u);for(let ve of[-1,1])b(se,re+.269*ve,-8.1,.732,.073,.054,K,p);b(se,re,-8.086,.818,.067,.041,K,p,0,0,.658)}d(new Xt(.682,.05,7,44),K,p,3.42,.69,-7.93,.18);for(let z=0;z<7;z++)b(3.42,.69,-7.93,.034,1.39,.036,K,p,0,0,z*n/7,.18);v(3.42,.69,-7.93,.104,.104,.25,K,u,n/2),T(3.13,-8.47,4.3,2.26,.023,.8);for(let z=0;z<350;z++){let se=1.69+t()*8.04,re=-4.7-t()*3.92,ve=.023+t()**3*.086;_(se,.002,re,ve,ve*.49,ve*.695,ee,t()<.6?8546373:7693658)}for(let z=0;z<5;z++)d(new Xt(.162+z*.011,.011,6,22).scale(.79,1.82,1),r,15711864,-2.024,2.47,-3.993+z*.018,0,.21,z*.046);function G(z,se,re,ve,ce){let he=new Xt(ve,.024,6,26,n*1.52);he.scale(1,1.19,.48),he.rotateZ(n*.746+ce),d(he,o,9801866,z,se,re),v(z,se+ve*1.01,re-.03,.017,.017,.132,o,g,n/2);for(let P=0;P<7;P++){let ze=ce+n*(.84+.22*P);v(z+ve*Math.cos(ze),se+1.19*ve*Math.sin(ze),re+.014,.009,.009,.004,a,1380622,n/2,0,6)}}b(-3.01,2.73,-4.177,2.55,.203,.119,r,u);for(let z=0;z<6;z++)G(-4.02+z*.388,2.62,-4.044,.121+t()*.03,t()*.37-.18);for(let z of[-1.74,1.74])for(let se=0;se<2;se++)G(z,1.59+se*.39,-4.109,.127,t()*.27-.145);b(-1.54,.079,-.586,.66,.128,.512,r,u);for(let z of[-1,1])b(-1.54+z*.312,.18,-.586,.04,.19,.51,r,p),b(-1.54,.18,-.586+z*.24,.635,.19,.042,r,p);for(let z=0;z<47;z++){let se=-1.74+t()*.4,re=-.73+t()*.31,ve=.153+z*.0019;v(se,ve,re,.01,.001,.137,o,8617073,0,n/2,6),v(se-.065,ve,re,.02,.02,.011,o,11182743,0,n/2,6)}T(-1.54,-.61,1.03,.93);for(let z=0;z<1;z++)b(3.98,.982+z*.092,-3.78,.396,.088,.48,s,[7613985,2572346,p,8274468][z],.016,z*.113);for(let z of[-1,1]){b(3.17+z*.161,.954,-3.42,.31,.046,.432,a,15390384,.008,0,z*.062);for(let se=0;se<10;se++)b(3.17+z*.161,.988,-3.57+se*.033,.172+t()*.059,.003,.006,a,p)}v(2.61,1.279,-3.65,.022,.028,.68,o,x),v(2.61,.97,-3.65,.114,.165,.075,o,x),b(2.61,1.57,-3.65,.674,.027,.034,o,x);for(let z of[-1,1]){let se=2.61+z*.27;v(se,1.21,-3.65,.144,.083,.056,o,x);for(let re of[-1,1])b(se+.053*re,1.4,-3.65,.008,.361,.008,o,x,0,0,re*.32)}Pp({scene:i,software:e,piece:d,metal:o,iron:g,cyl:v,lit:l,box:b,halo:R,light:I,batches:m,streetStone:ee,streetWood:K});let ue=new tt,ge=[],H=[];for(let z=0;z<300;z++)ge.push(t()*8-4,t()*3.5,t()*7-3.5),H.push(.85,.65,.31);ue.setAttribute("position",new Fe(ge,3)),ue.setAttribute("color",new Fe(H,3));let te=new qr(ue,new Zi({size:.023,map:h,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));i.add(te);let xe=new tt,de=new Fe(new Float32Array(135),3);return xe.setAttribute("position",de),i.add(new qr(xe,new Zi({size:.016,color:16756039}))),z=>{M.update(z),V.value=z;let se=document.querySelector("#working:not(:has(.dawn))")?1:0;te.position.y=.13*Math.sin(z*.47);for(let re=0;re<45;re++){let ve=(z*(.5+.24*Math.cos(re))+re*.3351)%1;de.setXYZ(re,Math.cos(re*74)*.79+.065*Math.sin(z*3+re),.86+ve*(1+se*.6),-2.78-.14*Math.sin(re))}de.needsUpdate=!0,Z.intensity=7.8+se*(4+3*Math.sin(z*10))+.64*Math.sin(12*z)+.42*Math.sin(18.4*z),X.material.opacity=.56+.055*Math.sin(12*z)}}var pr=["Refine","Smelt","Trade","Forge","Rest"],ps="makers-practice-v1",Dp="makers-intro-v1";function Up(i){let e=!1,t,n=0,r=!1,s=i.shop;function o(g){Reflect.deleteProperty(s,"lots"),Reflect.deleteProperty(s,"shift"),Object.assign(s,g.shop),Object.assign(i,g,{shop:s})}function a(){try{return JSON.parse(localStorage.getItem(ps)||"null")}catch{return null}}function l(){try{return localStorage.setItem(ps,JSON.stringify({career:i,stage:n})),sessionStorage.setItem(ps,"playing"),!0}catch{return!1}}function c(){r=!0;try{localStorage.setItem(Dp,"yes")}catch{}}function h(g=!1){if(e)return;let x=g&&a();t=structuredClone(i),e=!0,n=x?x.stage:0,o(x?x.career:{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1,shop:hs()}),c(),l()}function u(){if(e){n<8&&l(),o(t),e=!1;try{sessionStorage.removeItem(ps),n===8&&localStorage.removeItem(ps)}catch{}}}try{r=!!localStorage.getItem(Dp),sessionStorage.getItem(ps)&&a()&&h(!0)}catch{}let p=[[0,"ref0","Make charcoal","Select the hardwood recipe. Watch the clock as you work. Each batch spends stamina, adds charcoal to your supplies and earns Smithing XP."],[1,"smelt0","Recover metal","Select the river watch relic. It leaves your inventory and gives you metal, experience and a new design."],[3,"openTools","Earn your first silver","Open Tools, make ten nails and sell the batch for 3 silver. This lesson grants Smithing 5. Exit when done. In career, keep batches in stock for orders."],[3,"stamp","Choose your signature","Select Choose your mark. Pick a symbol and trace the numbered points once. Future work will carry your signature."],[3,"craft","Finish your first piece","For this lesson only, borrow Smithing 100. Open the forge, choose all four parts and forge a sword. Choose Commission to inspect it."],[5,"inspect0","Inspect and deliver","Select Inspect to return to the finished piece. Choose a finish, then deliver it to Captain Mara."],[2,"buy0","Buy supplies","Buy four hardwood for 3 silver. Compare your stock and remaining balance before you buy."],[4,"sleep","End your shift","In career the bed also saves games. Rest advances wages and deadlines. This restores stamina and refreshes the free salvage at Trade."]];function f(){e&&(n===0&&s.stock[1]&&n++,n===1&&s.stock[4]>=2&&n++,n===2&&s.practice&&i.silver>=3&&(s.xp=Math.max(s.xp,50),n++),n===3&&i.signature&&n++,n===4&&(s.end=Math.max(4,s.end),s.xp=Math.max(1e3,s.xp)),n===4&&s.items.some(g=>g.id&&g.type===0)&&n++,n===5&&i.count&&n++,n===6&&s.stock[0]>=10&&n++,n===7&&s.day>1&&n++)}return{get active(){return e},get intro(){return!r},get resumable(){return a()?.stage<8},get stage(){return n},get task(){return p[n]},get total(){return p.length},start:h,leave:u,dismiss:c,save(){return f(),l()}}}var fu=[...pr,"Guild poster","Market rates","Coffee & food","Display","Straw knight"],hc=[[-3.23,1.45,-3.52,-3.22,-2.13],[0,1.85,-3.1,0,-1.62],[3.28,1.55,-3.62,3.28,-2.18],[-1.74,1.32,.46,-1.72,1.85],[4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12],fs],S_=[[-4.33,-3.07,6,7],[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],[-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],[-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],[-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]];function pu(i,e){let t=Math.abs(i)<4.56&&e>-3.78&&e<3.95,n=Math.abs(i)<1.2&&e>=3.9&&e<4.85,r=Math.abs(i)<7.26&&e>4.63&&e<11.22;return(t||n||r)&&!S_.some(([s,o,a,l])=>i>s-.22&&i<o+.22&&e>a-.22&&e<l+.22)}function w_(i,e,t,n){let s=[{x:i,z:e,prev:null}],o=new Set;for(let a=0;a<s.length;a++){let l=s[a];if(Math.hypot(l.x-t,l.z-n)<.15){let c=[{x:t,z:n}];for(let h=l;h.prev;h=h.prev)c.push(h);return c.reverse()}for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let u=l.x+.16*c,p=l.z+.16*h,f=Math.round(u/.16)*100+Math.round(p/.16);!o.has(f)&&pu(u,p)&&(o.add(f),s.push({x:u,z:p,prev:l}))}}return[]}function Np(i,e,t,n,r,s,o,a,l,c){i.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips">WASD to walk &nbsp; \xB7 &nbsp; Drag to look &nbsp; \xB7 &nbsp; E to interact &nbsp; \xB7 &nbsp; H to hide labels</div>';let h=O=>document.getElementById(O),u=h("walkCanvas"),p=h("use"),f=h("stick"),g=fu.map((O,F)=>{let k=document.createElement("button");return k.className="pin",k.id="walk"+F,k.textContent=O,k.onclick=()=>ce(F),h("places").append(k),k}),x,m,d,b,v,_,C,T=document.getElementById("scene").getContext("webgl2"),R=T?.getExtension("WEBGL_debug_renderer_info"),I=R&&/swiftshader|llvmpipe|software/i.test(T.getParameter(R.UNMASKED_RENDERER_WEBGL)),M=new U(-1.48,1.59,10.43),y=new U,E=0,L=-.202,D=-.058,V=0,Z=0,X=0,W=-1,N=[],K=-1,ee=0,G=0,ue=null,ge=!1,H=!0,te=new Set,xe=(O,F,k)=>Math.min(k,Math.max(F,O)),de=Sp(s);function z(){ge&&t()&&de.start()}document.addEventListener("pointerdown",z),document.addEventListener("keydown",z),h("sound").addEventListener("click",()=>{z(),de.volume()});function se(){if(!d||!u.clientWidth)return;let O=u.clientWidth,F=u.clientHeight;m.aspect=O/F,m.fov=xe(89-17*O/F,56,82),m.updateProjectionMatrix(),d.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((I?61e4:33e5)/(O*F)))),d.setSize(O,F,!1),H=!0}function re(){x=new Yi,x.background=new Ne(2365713),x.fog=new qi(3154204,.037),m=new Pt(64,1,.038,78),d=new ss({canvas:u,antialias:!I,powerPreference:"high-performance"}),b=Lp(x,I),yp(x),v=xp(x),_=vp(x,o,a),C=Mp(x,m,i,o,a,l,c),new ResizeObserver(se).observe(u),se()}function ve(){te.clear(),N=[],K=-1,ue=null,ee=G=0,f.firstElementChild.style.transform=""}function ce(O){if(!ge)return;r(),ve(),K=O;let[,,,F,k]=hc[O];N=w_(M.x,M.z,F,k),N.length||(K=-1,H=!0)}function he(O){if(ve(),document.pointerLockElement===u&&document.exitPointerLock(),O===9){if(!l())return;M.set(fs[3],1.59,fs[4]),L=0,D=-.115,H=!0,C.enter();return}e(O>=5?O+4:O)}function P(O,F){!ge||n()||(N=[],K=-1,L-=O*.0036,D=xe(D-F*.0036,-1.24,1.27),H=!0)}function ze(){W!==-1?he(W):p.dataset.station&&ce(+p.dataset.station)}p.onclick=ze;function oe(){W=-1;let O=1/0,F=u.clientWidth,k=u.clientHeight;for(let S=0;S<hc.length;S++){let[B,Y,Q]=hc[S],j=Math.hypot(B-M.x,Q-M.z);y.set(B,Y,Q).project(m);let ye=j<2.18,me=Math.abs(y.x)+j*.13;if(S===9&&!l()){g[S].hidden=!0;continue}ye&&y.z<1&&Math.abs(y.x)<1.18&&me<O&&(W=S,O=me);let Me=g[S];Me.hidden=M.z>5&&S!==0&&S!==1&&S!==9||S===9&&(M.z<4.6||!l())||y.z>1||y.z<0||Math.abs(y.x)>.94||y.y>.84||y.y<-.88||K>=0,Me.hidden||(Me.style.left=xe((y.x+1)*F/2,48,F-48)+"px",Me.style.top=xe((1-y.y)*k/2,70,k-96)+"px")}W>=0&&(g[W].hidden=!0);let w=g.filter(S=>!S.hidden);for(let S=0;S<w.length;S++)for(let B=0;B<S;B++){let Y=w[S],Q=w[B];Math.abs(parseFloat(Y.style.left)-parseFloat(Q.style.left))<106&&Math.abs(parseFloat(Y.style.top)-parseFloat(Q.style.top))<43&&(Y.style.top=parseFloat(Q.style.top)+46+"px")}p.hidden=K<0&&W<0,p.hidden||(p.textContent=K>=0?"Walking to "+fu[K]+"\u2026":"E  \xB7  "+fu[W]),p.disabled=K>=0}function ae(O){if(!ge)return;if(Z=requestAnimationFrame(ae),!t()){ve(),de.volume(),H=!0,V=O;return}let F=Math.max(0,Math.min(N.length?.42:.12,(O-V)/1e3));V=O;let k=me=>Number(te.has(me)),w=k("d")-k("a")+ee,S=k("s")-k("w")+G,B=M.x,Y=M.z,Q=!1,j=-1;if(I&&!C.active&&!H&&!N.length&&!te.size&&!ee&&!G&&O-E<(n()?800:160))return;if(E=O,!n()){let me=k("arrowright")-k("arrowleft"),Me=k("arrowdown")-k("arrowup");if((me||Me)&&P(me*F*500,Me*F*400),N.length){let Be=F*3.55;for(;N.length&&Be>0;){let we=N[0],$e=Math.hypot(we.x-M.x,we.z-M.z);$e<=Be?(M.x=we.x,M.z=we.z,Be-=$e,N.shift()):(M.x+=(we.x-M.x)*Be/$e,M.z+=(we.z-M.z)*Be/$e,Be=0)}let[pe,Te,De]=hc[K],Ue=Math.atan2(M.x-pe,M.z-De)-L;L+=Math.atan2(Math.sin(Ue),Math.cos(Ue))*Math.min(1,F*7),D+=(-.21-D)*Math.min(1,F*6),Q=!0,N.length||(j=K,L=Math.atan2(M.x-pe,M.z-De),D=[5,6].includes(j)?.1:j===7?-.4:j===8?-.04:-.26)}else if(w||S){let Be=F*(te.has("shift")?3.8:2.35)/Math.max(1,Math.hypot(w,S)),pe=M.x+(w*Math.cos(L)+S*Math.sin(L))*Be,Te=M.z+(S*Math.cos(L)-w*Math.sin(L))*Be;pu(pe,M.z)&&(M.x=pe),pu(M.x,Te)&&(M.z=Te),Q=!0}}let ye=Math.hypot(M.x-B,M.z-Y);Q&&(X+=ye*7.8),m.position.copy(M),m.position.y+=ye?.012*Math.sin(X):0,m.rotation.set(D,L,0,"YXZ"),m.updateMatrixWorld(),(Q||H||j>=0)&&(oe(),H=!1),j>=0&&(he(j),H=!0),de.update(Math.hypot(M.x,M.z+3.2),ye),b(O*.001),v(O*.001),C.update(O),d.render(x,m)}return document.addEventListener("keydown",O=>{if(document.getElementById("working")||!ge||!t()||O.altKey||O.ctrlKey||O.metaKey)return;let F=O.key.toLowerCase();if(C.active){F==="escape"&&C.leave(),F===" "&&(O.preventDefault(),O.repeat||C.swing());return}if(F==="h"&&!O.repeat&&!n()){i.classList.toggle("quiet");return}if(F==="j"&&!n()&&!O.repeat){he(-1);return}if(F==="escape"){ve(),r();return}n()||["INPUT","SELECT"].includes(O.target.tagName)||(F==="e"&&!O.repeat&&K<0&&W>=0&&ze(),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(F)&&(O.preventDefault(),te.add(F),K=-1,N=[],H=!0))}),window.addEventListener("keyup",O=>te.delete(O.key.toLowerCase())),window.addEventListener("blur",ve),u.onpointerdown=O=>{if(C.active){C.swing();return}if(n()){r();return}u.focus(),u.setPointerCapture(O.pointerId),ue={id:O.pointerId,x:O.clientX,y:O.clientY}},u.onpointermove=O=>{ue?.id!==O.pointerId||document.pointerLockElement===u||(P(O.clientX-ue.x,O.clientY-ue.y),ue.x=O.clientX,ue.y=O.clientY)},u.onlostpointercapture=()=>ue=null,u.ondblclick=()=>{!C.active&&!n()&&u.requestPointerLock?.()?.catch?.(()=>{})},document.addEventListener("mousemove",O=>{document.pointerLockElement===u&&P(O.movementX,O.movementY)}),f.onpointerdown=O=>{f.setPointerCapture(O.pointerId),N=[],K=-1,f.onpointermove(O)},f.onpointermove=O=>{if(!f.hasPointerCapture(O.pointerId))return;let F=f.getBoundingClientRect(),k=O.clientX-F.left-F.width/2,w=O.clientY-F.top-F.height/2,S=Math.max(28,Math.hypot(k,w));ee=k/S,G=w/S,f.firstElementChild.style.transform="translate("+ee*27+"px,"+G*27+"px)"},f.onlostpointercapture=()=>{ee=G=0,f.firstElementChild.style.transform=""},{go:ce,exhibit(O){_?.(O)},set(O){C?.leave(),ve(),de.volume(),cancelAnimationFrame(Z),ge=O,O?(d||re(),se(),H=!0,V=performance.now(),Z=requestAnimationFrame(ae)):document.pointerLockElement===u&&document.exitPointerLock()},pause(){C?.leave(),document.pointerLockElement===u&&document.exitPointerLock(),ve(),H=!0}}}function kp(i,e,t,n,r,s,o,a,l,c,h,u){let p=F=>document.getElementById(F),f=p("desk"),g=p("shop"),x=document.querySelector("main"),m=-1,d="",b=!1,v=()=>!g.hidden&&!document.querySelector("dialog[open]:not(#working)"),_=Np(p("world"),D,v,()=>b,T,l,gt,ls,()=>c.active?null:e,n);function C(F){_.go(F)}function T(){b=!1,g.classList.remove("reading"),_.pause()}p("log").onclick=()=>b?T():D(),new MutationObserver(()=>{g.hidden&&_.set(!1)}).observe(g,{attributes:!0,attributeFilter:["hidden"]});function R(){if(!c.task)return;let F=c.task[0];F===5?D(5):C(F)}function I(){let F=p("lesson");if(F.hidden=!c.active,f.querySelectorAll(".target").forEach(ye=>ye.classList.remove("target")),!c.active)return;if(!c.task){let ye="<small>TRAINING COMPLETE</small><p>You delivered Last Crossing, bought supplies and rested. Your practice balance is "+i.silver+' silver.</p><button class="primary finishLesson">Return to career</button>';F.innerHTML=ye,p("advice").innerHTML=ye,document.querySelectorAll(".finishLesson").forEach(me=>me.onclick=h);return}let[k,w,S,B]=c.task,Y=k===5?"Inventory":pr[k],Q="<small>FIRST SHIFT \xB7 "+(c.stage+1)+" / "+c.total+"</small>",j='<button class="route">'+(k===5?"Open ":"Walk to ")+Y+" \u2192</button>";F.innerHTML=Q+"<strong>"+S+"</strong>"+j,p("advice").innerHTML=Q+"<p>"+(m===k?B:"Next, "+S.toLowerCase()+".")+"</p>"+(m===k?"":j),document.querySelectorAll(".route").forEach(ye=>ye.onclick=R),f.querySelectorAll(".action,.primary,select,.row button").forEach(ye=>{ye.id!==w&&!ye.closest(".deskNav")&&!ye.id.startsWith("visit")&&(ye.disabled=!0)}),m===k&&p(w)&&(p(w).classList.add("target"),(w==="stamp"||w==="craft")&&p("designInfo")&&(p("designInfo").open=!1))}let M=new Map;function y(F,k,w=!0,S="",B="action"){let Y="act"+M.size;return M.set(Y,k),`<button data-act="${Y}" ${S?'id="'+S+'"':""} class="${B}" ${w?"":"disabled"}>${F}</button>`}let E=(F,k,w="")=>y(F,k,!0,w,"link"),L=1;function D(F=-1){L=1,_.pause(),b=!0,g.classList.add("reading"),m=F,d="",ae(),f.scrollTop=0}function V(F){F&&(d=F,t(),n(330+Je(e)*2),ae(),f.scrollTop=0)}function Z(){return'<hr><small>SUPPLIES</small><div class="bag">'+Rt.map((F,k)=>`<span><b>${e.stock[k]}</b> ${F}<div class="by">${pn(mn(e)[k])}</div></span>`).join("")+"</div>"}function X(){return e.stamina<10?[4,"Rest at the cot to recover stamina."]:e.stock[1]?!e.practice&&!e.stock[2]?[2,"Collect ore at the counter for your practice batch."]:e.practice?!hr(e)||e.stock[4]<2?e.items.length?[1,"Smelt a spare weapon for metal and designs."]:!e.stock[2]&&e.stock[3]<2?[2,"Collect iron ore at the counter."]:[0,"Refine ore and crude iron for more practice."]:Je(e)<10?[0,"Refine supplies to reach Smithing 10 for your first dagger."]:e.stamina<fr?[4,"Rest before starting a new piece."]:[3,"Visit the forge. Your highest available family depends on Smithing."]:[3,"Choose Forge \u2192 Tools and make a batch of nails."]:e.stock[0]>=2?[0,"Refine hardwood into charcoal."]:[2,"Collect hardwood from the trading counter."]}function W(){let[F,k]=X();return"<p>"+k+"</p>"+y("Walk to "+pr[F]+" \u2192",()=>C(F),!0,"next")}function N(){let F=o();return(c.active?"":'<div class="milestone">'+rc(e)+"<br>Renown "+e.shift.rep+" \xB7 "+Lo(e)+"</div>"+y(Je(e)<30&&!di(e).length?"Visitors arrive at Smithing 30":"Village orders \xB7 "+di(e).length,()=>D(8),!0,"orders")+y("Production & staff",()=>D(7),!0,"staff"))+(c.active?"":'<div class="two">'+y("Guild poster",()=>C(5),!0,"visitPoster")+y("Market rates",()=>C(6),!0,"visitMarket")+y("Coffee & food",()=>C(7),!0,"visitFood")+y("Display",()=>C(8),!0,"visitDisplay")+"</div>"+y("Yard \xB7 Straw knight",()=>C(9),!0,"visitKnight"))+"<small>RIVER GATE \xB7 DAY "+e.day+"</small><h1>The smithy</h1>"+(F.locked?"<p>Next patron at "+F.required+" renown</p>":hr(e)?"<p>Commission \xB7 "+F.title+'</p><div class="by">'+F.client+" awaits a sword \xB7 Smithing 100.</div>":'<p>Earn your place at the anvil before taking a commission.</p><div class="by">'+(e.practice?"\u2713":"\u25C7")+" Make nails &nbsp; \xB7 &nbsp; "+Math.min(5,Je(e))+" / 5 Smithing</div>")+"<hr><small>NEXT STEP</small>"+W()+('<hr><small>WALK TO</small><div class="two">'+pr.map((k,w)=>y(k,()=>C(w),!0,"visit"+w)).join("")+"</div>")+Z()}function K(){return'<div class="by">Smithing '+Je(e)+" \xB7 "+e.stamina+" stamina</div>"}let ee=(F,k,w)=>Do(e,F,k,n,w),G=bp(i,y,V,D,ee,()=>C(3));function ue(){if(!v()||Xn||c.active||Je(e)<30||document.hidden)return;let F=e.shift,k=di(e).find(Y=>!Y.due&&!Y.seen);if(!k||F.visitDay===e.day)return;_.pause();let w=document.createElement("dialog");w.id="visitor";let S={},B=(Y,Q,j,ye)=>(S[ye]=Q,'<button id="'+ye+'" class="'+(ye.startsWith("accept")?"primary":"sub")+'">'+Y+"</button>");w.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+G.orders(k,B)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(w),w.onclose=()=>w.remove(),w.onclick=Y=>{let Q=Y.target.id;(Q==="later"||S[Q])&&(w.close(),w.remove(),S[Q]&&(D(8),S[Q]()))},w.showModal(),k.seen=!0,F.visitDay=e.day,t(),n(580)}function ge(){return"<p>One serving of each per day. Stamina stops at 100.</p>"+ou.map((F,k)=>{let w=e.shift.meals?.[k]===e.day;return y(F.name+" \xB7 "+F.price+' silver<div class="by">'+(w?"Back tomorrow":"+"+F.gain+" stamina")+"</div>",()=>V(cp(i,k)),!w&&e.stamina<100&&i.silver>=F.price,"meal"+k)}).join("")+y("Return to work",T)}function H(){return[!1,!0].map(F=>"<small>"+(F?"Dagger table":"Wall rack")+"</small>"+(lc(e.items,F).map(k=>'<p class="stockLine">'+u.image(k)+k.name+" \xB7 #"+k.id+" \xB7 "+k.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+y("Inspect stock",()=>u.open(!1,!0))}let te=performance.now(),xe=0;function de(){p("log").textContent="Day "+e.day+" \xB7 "+us(e)+" \xB7 Journal",p("world").style.filter="brightness("+(e.shift.minute<360||e.shift.minute>=1260?.57:e.shift.minute>=1020?.8:1)+")",p("deskTime")&&(p("deskTime").textContent="D"+e.day+" \xB7 "+us(e).slice(0,5)),p("queue")&&(p("queue").textContent=du(e))}setInterval(()=>{let F=performance.now(),k=(F-te)/1e3;te=F;let w=zt(e);if(i.loading||ue(),i.loading||document.querySelector("#working .dawn")||document.hidden||Xn!==e&&!w.queue.length)return;let S=w.queue.length,B=e.day;if(sc(i,k),(B!==e.day||S!==w.queue.length||F-xe>1e3)&&(xe=F,t(),g.hidden&&(B!==e.day||S!==w.queue.length)&&u.refresh(),!g.hidden&&(B!==e.day||S!==w.queue.length))){let Y=f.querySelector(".scrollDesk")?.scrollTop||0;ae(),f.querySelector(".scrollDesk").scrollTop=Y}de()},200),window.addEventListener("pagehide",()=>{!i.loading&&e.shift?.queue.length&&t()});function z(){return c.active?"":'<small>Batch size</small><div class="row">'+Array.from({length:10},(F,k)=>y((L===k+1?"\u25C6":"")+(k+1),()=>{L=k+1,ae()},!0,"batch"+(k+1),"link")).join("")+"</div>"}function se(){return K()+z()+ru(e).map(([[F,k],[w,S],B],Y)=>{let Q=Ro(e,10)*L,j=qn(e,Y?Y<4?3.5:5:2.5)*L,ye=ur(e)>=B&&e.stock[F]>=k*L&&(!Y||e.stock[1]>=L)&&tc(e)>=Q;return y(k*L+" "+Rt[F]+" \u2192 "+S*L+" "+Rt[w]+(Y===7?" + "+L+" crude iron":"")+'<div class="by">'+(ur(e)<B?"Requires Smithing "+B:(Y?L+" charcoal \xB7 ":"")+Q+" stamina \xB7 "+j.toFixed(1)+"s")+"</div>",()=>ee("Refining "+Rt[w],j,()=>{let me=[],Me=e.xp;for(let Be=0;Be<L;Be++){let pe=Cn(Je(e),B).q;if(!ip(e,Y))break;Pi(e,w,S,pe),Y===7&&Pi(e,3,1,pe),me.push(pe)}V(pn(me)+" \xB7 +"+(e.xp-Me)+" XP \xB7 "+S*me.length+" "+Rt[w])}),ye,"ref"+Y)}).join("")+Z()}function re(){return K()+z()+"<p>Choose the first piece. The batch consumes the listed pieces in order.</p>"+(e.items.map((F,k)=>{let w=e.items.slice(k,k+L),S=w.reduce((Y,Q)=>Y+qn(e,3+Q.tier*.55),0),B=Ro(e,16)*L;return y(w.map(Y=>Y.name+(Y.id?" #"+Y.id:"")).join(" + ")+'<div class="by">'+L+" charcoal \xB7 "+B+" stamina \xB7 "+S.toFixed(1)+"s</div>",()=>ee("Salvage \xB7 "+F.name,S,()=>{let Y=[],Q=[];for(let j of w){let ye=Cn(Je(e),j.tier*5).q,me=rp(e,k);if(!me)break;Y.push(ye),Q.push(me),Pi(e,j.id?3+j.tier:Math.max(4,j.tier+2),2,ye)}V(pn(Y)+" \xB7 "+Q.join(" / "))}),w.length===L&&e.stock[1]>=L&&tc(e)>=B,"smelt"+k)}).join("")||"<p>No salvage. Visit Trade.</p>")+Z()}function ve(F){let k=i.silver-F;return k<0?-k+" silver short":k+" silver left"}function ce(){return(!c.active&&!e.shift.tools?y("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{i.silver-=45,e.shift.tools=!0,V("Bench improved")},i.silver>=45):"")+(c.active?"":y("Sell from stock \u2192",()=>u.open(!1,!0),!0,"tradeStudio"))+y("Collect salvage \xB7 Free daily",()=>{let F=(e.day-1)%qt.length,k=Math.min(5,2+Math.floor(Je(e)/20));e.items.push({type:F,tier:k,name:"Salvaged "+qt[F]}),e.stock[0]+=4,e.stock[2]+=2,e.lootDay=e.day,V("+4 hardwood \xB7 +2 ore \xB7 "+qt[F])},e.lootDay!==e.day,"loot")+[0,2,1].map(F=>{let k=[3,5,4][F];return y("Buy 4 "+Rt[F]+" \xB7 "+k+' silver<div class="by">'+e.stock[F]+" in stock \xB7 "+ve(k)+"</div>",()=>{i.silver-=k,c.active||sc(i,1),e.stock[F]+=4,V("Bought 4 "+Rt[F]+" \xB7 \u2212"+k+" silver")},i.silver>=k,"buy"+F)}).join("")+(e.helper?"<p>Mira \xB7 "+e.energy+" stamina</p>":y('Hire Mira \xB7 30 silver<div class="by">'+ve(30)+"</div>",()=>{i.silver-=30,e.helper=!0,V("Mira hired \xB7 Open Production to assign work")},i.silver>=30,"hire"))+Z()}function he(){if(c.active&&i.signature)return y("Open the forge \xB7 choose four parts",()=>u.open(!1),!0,"craft","primary");let F=c.active?"":y("Open forge \u2192",()=>u.open(!1),!0,"forgeStudio","primary"),k=y("Tools \xB7 Nails & horseshoes",()=>u.open(!1,!1,0),!0,"openTools")+(c.active?"":y("Production & staff",()=>D(7)));return hr(e)?(i.signature?"":y("Choose your mark",s,!0,"stamp","primary"))+F+k+Z():F+k+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"+Z()}function P(){return c.active?"<p>Sleep until morning. Restore both workers to 100 stamina and refresh salvage.</p>"+y("Rest until day "+(e.day+1),()=>ee("Until morning",3,()=>{e.day++,e.shift.minute=420,e.stamina=e.energy=100,V("A new day \xB7 Stamina restored")}),!0,"sleep","primary")+Z():G.bed()}function ze(){return(c.active?"":y(e.shift.goods[0]+" nails \xB7 "+e.shift.goods[1]+" horseshoes \u2192",()=>D(7)))+(c.active?"":y("Browse stock in 3D \u2192",()=>u.open(!1,!0),!0,"stockStudio","primary"))+(e.items.map((F,k)=>'<p class="stockLine">'+(c.active?"":u.image(F))+F.name+" \xB7 Tier "+F.tier+(F.id===e.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(F.id&&!F.type?E("Inspect",()=>r(F),"inspect"+k):"")+(F.id?E(F.id===e.equipped?"Unequip":"Equip",()=>{e.equipped=e.equipped===F.id?null:F.id,V("Loadout updated")}):"")+E("Sell \xB7 "+(F.value||5),()=>{dr(e,k),i.silver+=F.value||5,V("Sold "+F.name)},"sell"+k)+E("Smelt \u2192",()=>C(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")+Z()}function oe(){return"<p>"+rc(e)+"</p><p>Endurance "+e.end+" \xB7 +"+e.end*10+"% XP<br>Learning limit "+ec(e)+" \xB7 "+e.xp+" XP</p>"+y("Raise Endurance \xB7 "+iu(e)+" points",()=>{e.end++,V("Learning limit raised")},iu(e)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'+np.map(([F,k,w])=>"<p>"+(Je(e)>=F?"\u2713 ":"")+F+" \xB7 "+k+'</p><div class="by">'+w+"</div>").join("")+(e.helper?"<p>Mira \xB7 Smithing "+Math.floor(e.helperXP/10)+" \xB7 "+e.energy+" stamina</p>":"")}function ae(){M.clear(),zt(e),de(),g.hidden||_.exhibit(e.items),g.dataset.station=String(m),p("meters").innerHTML=E("Smithing "+Je(e)+" \u203A",()=>D(6),"skills")+'<span>Stamina <span class="bar"><div style="width:'+e.stamina+'%"></div></span>'+e.stamina+"</span><span>"+i.silver+" silver</span>"+E("Inventory ("+e.items.length+")",()=>D(5),"bag");let F='<div id="funds"><b id="balance">'+i.silver+" silver</b><span>"+e.stamina+' stamina</span><span id="deskTime">D'+e.day+" \xB7 "+us(e).slice(0,5)+"</span>"+y("\xD7 Close",T,!0,"shut","link")+"</div>",k=m<0?"":"<small>DAY "+e.day+" \xB7 SMITHING "+Je(e)+" \xB7 "+e.xp+" XP</small><h1>"+[...pr,"Inventory","Perks","Production","Village orders","Guild poster","Market rates","Coffee & food","Finest stock"][m]+"</h1>",w=m<0?N():[se,re,ce,he,P,ze,oe,G.staff,G.orders,()=>'<img style="width:100%" src="'+uu+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+cu+'" alt="Market rates by quality in silver">',ge,H][m](),S='<div class="resources">'+Rt.map((B,Y)=>'<span title="'+B+" \xB7 "+pn(mn(e)[Y])+'">'+ds(Y)+e.stock[Y]+"</span>").join("")+"</div>";p("purse")?.remove(),g.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Je(e)<30?"Visitors at Smithing 30 \xB7 "+Je(e)+" / 30":rc(e))+"</div>"+S+"</div>"),f.innerHTML=F+S+'<div class="scrollDesk"><div class="row deskNav">'+E("Overview",()=>D())+E("Inventory",()=>D(5))+E("Perks",()=>D(6))+(i.signature&&!c.active?E("Mark",s):"")+"</div><hr>"+k+(a()?"":"<p>Session only \xB7 Storage unavailable</p>")+(d?'<div role="status" id="notice">'+d+"</div>":"")+'<div id="advice"></div>'+(m>=0&&m<=3&&(m===3?e.stamina:tc(e))<fr?y("Low stamina \xB7 Walk to rest",()=>C(4)):"")+w+"</div>",document.querySelectorAll("#shop [data-act]").forEach(B=>B.onclick=M.get(B.dataset.act)),I()}function O(F=!1){let k=g.hidden;g.hidden=!1,x.hidden=!0,d="",T(),_.set(!0),F&&(m=-1),k&&m>=0&&!(c.active&&c.stage>=6)?D(m):ae()}return O}var Le=i=>document.getElementById(i),vn=Le("scene"),xn=Le("panel"),pi=document.querySelector("dialog"),Fp=document.querySelector("article"),gu=new Yi,uc=new Ai(-6,6,4,-4,.1,1e4);uc.position.z=5e3;gu.add(gt);var pc=new ss({canvas:vn,alpha:!0,antialias:!0});pc.setPixelRatio(Math.min(devicePixelRatio,2));var In=1,mc=.095,gc=0,Yn,tn,Bp,mr,xu=0,xs=0,gr=0,Op=0,gs=new Map;function Ui(){gt.rotation.set(mc,gc,Bp,"ZYX"),gt.scale.setScalar(mr*In);let i=new U(xu,0,0).applyQuaternion(gt.quaternion).multiplyScalar(-mr*In);gt.position.set(i.x+xs,i.y+gr+tn*.015,0),pc.render(gu,uc),Le("zoom").textContent=Math.round(In*100)+"%",Le("hint").textContent=In>1?"Drag to pan":"Drag to rotate"}function xc(i,e){In=e,xu=i,xs=gr=gc=0,mc=.095,Ui()}function $n(){Zl.value=0,Le("light").value=0,xc(0,1)}function vu(){if(!vn.clientWidth)return;Yn=vn.clientWidth,tn=vn.clientHeight;let i=!Le("atelier").hidden,e=i&&[1,2,4].includes(Op),t=i?Math.max(0,tn-(e?185:155))*(e?.43:.72):tn*.59,n=e?Math.min(Yn*.78,Math.max(tn-110,80)*2.35):Yn*.83;Bp=-Math.atan2(t,n),mr=Math.hypot(t,n)/10,pc.setSize(Yn,tn,!1),Object.assign(uc,{left:-Yn/2,right:Yn/2,top:tn/2,bottom:-tn/2}),uc.updateProjectionMatrix(),Ui()}new ResizeObserver(vu).observe(vn);function Go(i,e=Yn/2,t=tn*.485){let n=Math.max(1,Math.min(10,In*i));xs=(xs-e+Yn/2)*n/In+e-Yn/2,gr=(gr+t-tn*.485)*n/In-t+tn*.485,In=n,n===1&&(xu=xs=gr=0),Ui()}Le("minus").onclick=()=>Go(.8);Le("plus").onclick=()=>Go(1.25);Le("reset").onclick=$n;Le("blade").onclick=()=>xc(1.1,2.55);Le("hilt").onclick=()=>{let i=Math.min(2.4,(tn-165)/mr/3.38,Yn/mr/4.35);xc(-3.21,i),gr=.39*mr*i,Ui()};Le("seal").onclick=()=>xc(-4.7,Math.min(7,tn/mr*.88));Le("light").oninput=i=>{Zl.value=i.target.value*.016,Ui()};vn.onwheel=i=>{i.preventDefault(),Go(Math.exp(-i.deltaY*.0016),i.offsetX,i.offsetY)};vn.ondblclick=i=>In>1?$n():Go(3,i.offsetX,i.offsetY);vn.onpointerdown=i=>{vn.setPointerCapture(i.pointerId),gs.set(i.pointerId,i)};vn.onlostpointercapture=i=>gs.delete(i.pointerId);vn.onpointermove=i=>{let e=gs.get(i.pointerId);if(!e)return;gs.set(i.pointerId,i);let t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(gs.size===2){let r=[...gs.values()].find(o=>o!==i),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));Go(s(i)/s(e),(r.offsetX+i.offsetX)/2,(r.offsetY+i.offsetY)/2)}else In>1&&!i.shiftKey?(xs+=t,gr-=n):(mc+=n*.014,gc+=t*.008);Ui()};vn.onkeydown=i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),gc+=i.key==="ArrowRight"?.15:i.key==="ArrowLeft"?-.15:0,mc+=i.key==="ArrowUp"?.15:i.key==="ArrowDown"?-.15:0,Ui())};var ms,Vo=!0;function Ni(i=470){if(!Vo||!window.AudioContext)return;ms??=new AudioContext;let e=ms.createOscillator(),t=ms.createGain();e.frequency.value=i,e.connect(t),t.connect(ms.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,ms.currentTime+.7),e.start(),e.stop(ms.currentTime+.71)}function zp(){Le("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(Vo?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}zp();Le("sound").onclick=()=>{Vo=!Vo,zp(),Ni()};var zo=["Moonsteel","Midnight","River mist"],T_=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function vc(i){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+as[i].join(" L")+'"/></svg>'}var Vp="makers-career-v2",He={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1},vs=!0;try{let i=localStorage.getItem(Vp);i?(He=JSON.parse(i),!He.version&&!localStorage.getItem("makers-before-09")&&localStorage.setItem("makers-before-09",i)):He.archive=JSON.parse(localStorage.getItem("makers-v1")||"[]").map(({m:e,f:t,initials:n})=>({m:e,f:t,initials:n||""}))}catch{vs=!1}function Ho(){if(He.version=12,Mt.active){vs=Mt.save();return}try{localStorage.setItem(Vp,JSON.stringify(He)),vs=!0}catch{vs=!1}}var fi=()=>Kh(He.skill),yu=()=>jh(He.count,He.skill,He.royal,Pn.shift?.rep??0),mu=i=>lr[i.m]+(i.initials?" \xB7 "+i.initials:"");function _s(i){ls(i.f,i.m,i.initials,i.wear??(ft?.wear||0),i.parts||ft?.parts),Ui()}function bs(i){Fp.innerHTML=i,pi.showModal()}Le("close").onclick=()=>pi.close();Le("bench").onclick=()=>ys();Le("help").onclick=()=>bs(`<small>WORKSHOP GUIDE</small><h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD, drag to look and press E near a station. Double-click for mouse look and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Select Training for a guided practice shift. Refine charcoal, smelt the spare weapons, then make nails at Forge. Reach Smithing 5 to create a weapon. Rest at the cot. Visit Trade for free salvage each day.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>Free Forge opens all five families in a separate save. Pick a part, compare styles and choose Forge. Stock lets you inspect or sell your pieces. In career play, visit Forge for the design gallery and Trade to sell. Progress is stored in this browser.</p>`);function dc(){let i=fi(),e=Hn[i+1];return`<button id="career"><span>${Hn[i].name} \u203A</span><span>${He.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(He.skill-Hn[i].skill)/(e.skill-Hn[i].skill):100}%"></div></div>
 <div class="by stats">${He.skill} guild points \xB7 ${e?e.skill-He.skill+" to "+e.name:"All marks unlocked"}</div>
 ${vs?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function Gp(){bs("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+He.skill+" guild points \xB7 "+He.count+" delivered \xB7 "+He.silver+" silver</p>"+Hn.map((i,e)=>`
 <div class="tier ${e>fi()?"locked":""}"><div class="label">${i.name}<span>${i.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${i.marks.map(t=>vc(t)).join("")}</div></div>`).join("")+"<p>Deliver for 1 guild point or complete the guild trial for 2. The king\u2019s commission opens at Master after the royal steward\u2019s order.</p>")}function fc(){Le("career").onclick=Gp}function Wo(){if(!ft)return ys();if(!He.signature)return _u();let i=yu();if(i.locked){xn.innerHTML=dc()+"<h1>"+ft.name+"</h1><p>Renown "+Pn.shift.rep+" / "+i.required+' \xB7 Complete village orders to unlock the next patron.</p><button class="primary" id="keepPiece">Keep in stock</button>',Le("keepPiece").onclick=ys,fc(),_s(ft);return}xn.innerHTML=dc()+(Mt.active?'<div class="coach"><small>FIRST SHIFT \xB7 6 / 8</small><p>Drag to rotate and scroll or pinch to zoom. Choose River mist for the 5 silver bonus, then select Deliver.</p></div>':"")+`<small>${ft.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(He.count+1).padStart(2,"0")}</small><h1>${i.title}</h1>
 <p>\u201C${i.brief}\u201D</p><div class="by">\u2014 ${i.client}</div>
 <div class="label">Finish<span>${zo[He.finish]}</span></div><div class="row">${T_.map((e,t)=>`<button title="${zo[t]}" aria-pressed="${t===He.finish}" class="metal choice ${t===He.finish?"selected":""}" style="background:linear-gradient(130deg,${e})"></button>`).join("")}</div>
 <div class="by bonus">+5 silver for ${zo[i.finish]}${i.finish===He.finish?" \u2713":""}</div>
 <button id="edit">${vc(ft.m)}<span>${mu(ft)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${i.fee+(Mt.active?0:ft.value||0)+(i.finish===He.finish?5:0)} silver</button>
 <button id="trial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,fc(),xn.querySelectorAll(".metal").forEach((e,t)=>e.onclick=()=>{He.finish=t,ft.f=t,Ho(),Ni(),Wo(),xn.querySelectorAll(".metal")[t].focus()}),Le("edit").onclick=ys,Le("deliver").onclick=()=>Hp(!1),Le("trial").hidden=Mt.active,Le("trial").onclick=A_,Mt.active&&(He.finish===i.finish?Le("deliver"):xn.querySelectorAll(".metal")[i.finish]).classList.add("target"),_s({...ft,f:He.finish})}function _u(){ft=null,bu(),$n();let i={...He.signature||{m:16,initials:""}},e=fi(),t=Hn.slice(0,e+1).flatMap(r=>r.marks);xn.innerHTML=dc()+(Mt.active?'<div class="coach"><small>FIRST SHIFT \xB7 4 / 8</small><p>Choose a symbol below. Select Set maker\u2019s mark, then trace the points or use the step button.</p></div>':"")+`<small>SMITH\u2019S SIGNATURE</small><h1>${He.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${He.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${lr[r]}" class="choice">${vc(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${He.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${He.signature?"Keep current mark":"View skill unlocks"}</button>`,fc();function n(){Le("symbol").textContent=lr[i.m],xn.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===i.m),r.setAttribute("aria-pressed",String(t[s]===i.m))}),_s({...i,f:0,wear:Math.max(0,1-Je(Pn)/28)})}xn.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{i.m=t[s],Ni(),n(),Le("seal").click()}),e&&(Le("letters").value=i.initials,Le("letters").oninput=r=>{i.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=i.initials,n(),Le("seal").click()}),Le("sign").onclick=()=>E_(i),Le("cancel").onclick=He.signature?()=>{$n(),Wo()}:Gp,n()}Le("library").onclick=()=>{let i=He.archive;bs("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(i.length?i.map((e,t)=>`<button class="entry">${vc(e.m)}<div>${e.title||"Prototype"} \xB7 #${i.length-t}<div class="by">${zo[e.f]} \xB7 ${mu(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>")),Fp.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{pi.close(),ft=null,bu(),$n();let n=i[t];_s(n),xn.innerHTML=`<small>COLLECTION \xB7 #${i.length-t}</small><h1>${n.title||"Prototype"}</h1><p>${n.client||"From your original workshop"}</p><div class="by">${n.quality||""}</div>
 <div class="divider"></div><p>${zo[n.f]} \xB7 ${mu(n)}</p>${n.paid?`<p>${n.paid} silver \xB7 +${n.gain} guild points</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,Le("back").onclick=Le("bench").onclick})};function Hp(i){let e=fi(),t=yu();if(t.locked||!ft||!Pn.items.includes(ft))return;dr(Pn,Pn.items.indexOf(ft));let n=Mt.active?0:ft.value||0,r=$f(He,i);Mt.active||Pn.shift.rep++,r.silver+=n,r.archive[0].paid+=n,r.archive[0]={...ft,...r.archive[0],m:ft.m,initials:ft.initials},Object.assign(He,r),ft=null,Ho(),Ni(780);let s=He.archive[0];$n(),_s(s),xn.innerHTML=dc()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${t.reply}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${s.paid} silver &nbsp; \xB7 &nbsp; +${s.gain} guild points</p>
 ${e<fi()?`<button class="promotion" id="upgrade">Promoted to ${Hn[fi()].name}<br><span>${Hn[fi()].marks.length} new symbols \xB7 ${fi()} initial${fi()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,fc(),Le("upgrade")&&(Le("upgrade").onclick=_u),Le("back").onclick=Wo}function E_(i){let e=as[i.m],t=0;bs("<small>YOUR SIGNATURE</small><h2>"+lr[i.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let n=Le("trace");function r(){n.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Le("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Ni(350+t*45),++t<e.length)return r();He.signature={...i},Ho(),pi.close(),$n(),Wo()}Le("step").onclick=s,n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=n.getBoundingClientRect(),[c,h]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-h)<8&&s()}r()}function A_(){let i={...ft,f:He.finish};$n();let e=[i,{...i,m:(i.m+1)%lr.length},{...i,f:(i.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}xn.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=xn.querySelectorAll(".choice"),n;t.forEach((r,s)=>r.onclick=()=>{n=s,t.forEach(o=>o.classList.toggle("selected",o===r)),_s(e[s]),Le("note").textContent=""}),Le("leave").onclick=Le("bench").onclick,t[0].click(),Le("pick").onclick=()=>{if(e[n]!==i){Ni(170),Le("note").textContent="Look again. The "+(e[n].m===i.m?"finish":"mark")+" is different.";return}Hp(!0)}}var Pn=He.shop??=hs(),ft=null;function bu(){Xo.close(),Le("shop").hidden=!0,document.querySelector("main").hidden=!1,vu()}function Wp(i){ft=i,He.finish=i.f||0,bu(),$n(),Wo()}cs(Pn);var Mt=Up(He);cs(Pn);var Xo=gp(He,Ho,i=>{Op=i.type,ls(i.f||0,i.m??16,i.initials,i.wear||0,i.parts,i.type),vu()},(i,e)=>Yf(pc,gu,i,e),ys,Wp,Ni,$n,Mt);Le("free").onclick=()=>{ft=null,Xo.open()};var Xp=kp(He,Pn,Ho,Ni,Wp,_u,yu,()=>vs,()=>Vo,Mt,Yp,Xo);function ys(){Xo.close(),ft=null,Xp()}function qp(i,e=!1){Xo.close(),pi.close(),ft=null,i?Mt.start(e):Mt.leave(),Le("learn").textContent=Mt.active?"End training":"Training",cs(Pn),Xp(!0)}function Yp(){qp(!1)}function $p(){if(document.exitPointerLock?.(),Mt.active){bs('<small>FIRST SHIFT</small><h2>Leave training?</h2><p>Your career is unchanged. You can resume this practice shift from Training.</p><button class="primary" id="stay">Keep learning</button><button id="exitLesson" class="sub">Return to career</button>'),Le("stay").onclick=()=>pi.close(),Le("exitLesson").onclick=Yp;return}bs(`<small>RIVER GATE \xB7 TRAINING</small><h2>Your first shift</h2>
 <p>Captain Mara needs a retirement gift. Learn the shop, earn your first silver and deliver her order in eight guided steps.</p>
 <div class="basics"><b>Move</b><span>WASD or the touch stick</span><b>Look</b><span>Drag or swipe across the yard</span><b>Work</b><span>Press E nearby, or select a station to walk there.</span><b>Journal</b><span>Press J for routes to all five stations.</span></div>
 <p class="by">Practice has its own save. Your career and silver stay untouched.</p>
 <button class="primary" id="beginLesson">${Mt.resumable?"Resume training":"Start training"} \u2192</button>
 <button class="sub" id="trialForge">Free Forge \xB7 Try every design</button><button class="sub" id="skip">Go to my workshop</button>`),Le("beginLesson").onclick=()=>qp(!0,!0),Le("trialForge").onclick=()=>{pi.close(),Le("free").click()},Le("skip").onclick=()=>{Mt.dismiss(),pi.close()}}Le("learn").onclick=$p;Le("learn").textContent=Mt.active?"End training":"Training";pi.addEventListener("close",()=>Mt.dismiss());ys();Mt.intro&&$p();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
