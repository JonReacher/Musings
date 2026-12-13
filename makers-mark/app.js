(()=>{var Ou=0,Gc=1,zu=2;var Hc=1,Vu=2,Dn=3,Kn=0,At=1,bt=2,ei=0,Bi=1,$i=2,Wc=3,Xc=4,Gu=5,gi=100,Hu=101,Wu=102,Xu=103,qu=104,Yu=200,Zu=201,$u=202,Ju=203,da=204,fa=205,Ku=206,ju=207,Qu=208,ed=209,td=210,nd=211,id=212,rd=213,sd=214,Ba=0,Oa=1,za=2,Oi=3,Va=4,Ga=5,Ha=6,Wa=7,lo=0,od=1,ad=2,ti=0,ld=1,cd=2,hd=3,ud=4,dd=5,fd=6,pd=7;var qc=300,Ji=301,Ki=302,Xa=303,qa=304,co=306,Rn=1e3,mi=1001,Ur=1002,on=1003,md=1004;var ho=1005;var bn=1006,Ya=1007;var bi=1008;var Un=1009,Yc=1010,Zc=1011,Zr=1012,Za=1013,Mi=1014,Nn=1015,$r=1016,$a=1017,Ja=1018,Jr=1020,$c=35902,Jc=1021,Kc=1022,dn=1023,jc=1024,Qc=1025,Nr=1026,Kr=1027,eh=1028,Ka=1029,th=1030,ja=1031;var Qa=1033,uo=33776,fo=33777,po=33778,mo=33779,el=35840,tl=35841,nl=35842,il=35843,rl=36196,sl=37492,ol=37496,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,yl=37820,_l=37821,go=36492,bl=36494,Ml=36495,nh=36283,Sl=36284,wl=36285,Tl=36286;var Is=2300,pa=2301,ua=2302,Ic=2400,Pc=2401,Lc=2402;var gd=3200,xd=3201;var El=0,vd=1,ni="",ct="srgb",zi="srgb-linear",Ps="linear",at="srgb";var ki=7680;var Dc=519,yd=512,_d=513,bd=514,ih=515,Md=516,Sd=517,wd=518,Td=519,ma=35044;var rh="300 es",An=2e3,Ls=2001;var jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,Es=Math.PI/180,Fr=180/Math.PI;function Cn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function _p(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function bp(i,e,t){return i!==e?(t-i)/(e-i):0}function As(i,e,t){return(1-t)*i+t*e}function Mp(i,e,t,n){return As(i,e,1-Math.exp(-t*n))}function Sp(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ap(i,e){return i+Math.random()*(e-i)}function Cp(i){return i*(.5-Math.random())}function Rp(i){i!==void 0&&(hu=i);let e=hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ip(i){return i*Es}function Pp(i){return i*Fr}function Lp(i){return(i&i-1)===0&&i!==0}function Dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Np(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),u=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oh={DEG2RAD:Es,RAD2DEG:Fr,generateUUID:Cn,clamp:$e,euclideanModulo:sh,mapLinear:_p,inverseLerp:bp,lerp:As,damp:Mp,pingpong:Sp,smoothstep:wp,smootherstep:Tp,randInt:Ep,randFloat:Ap,randFloatSpread:Cp,seededRandom:Rp,degToRad:Ip,radToDeg:Pp,isPowerOfTwo:Lp,ceilPowerOfTwo:Dp,floorPowerOfTwo:Up,setQuaternionFromProperEuler:Np,normalize:st,denormalize:_n},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],v=r[0],g=r[3],p=r[6],S=r[1],x=r[4],y=r[7],P=r[2],E=r[5],I=r[8];return s[0]=o*v+a*S+l*P,s[3]=o*g+a*x+l*E,s[6]=o*p+a*y+l*I,s[1]=c*v+h*S+d*P,s[4]=c*g+h*x+d*E,s[7]=c*p+h*y+d*I,s[2]=f*v+u*S+m*P,s[5]=f*g+u*x+m*E,s[8]=f*p+u*y+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*s,u=c*s-o*l,m=t*d+n*f+r*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(r*c-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new qe;function ah(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=kr("canvas");return i.style.display="block",i}var uu={};function xo(i){i in uu||(uu[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Cd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var du=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===at&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ni?Ps:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:e,whitePoint:n,transfer:at,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),i}var Qe=Fp();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=kr("canvas")),gr.width=e.width,gr.height=e.height;let r=gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Jn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,Br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sc(r[o].image)):s.push(sc(r[o]))}else s=sc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,Vt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,r=mi,s=bn,o=bi,a=dn,l=Un,c=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Cn(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=qc;Vt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(u+1)/2,P=(p+1)/2,E=(h+f)/4,I=(d+v)/4,U=(m+g)/4;return x>y&&x>P?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=E/n,s=I/n):y>P?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=U/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=I/s,r=U/s),this.set(n,r,s,t),this}let S=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends jn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Vt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ds=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],f=s[o+0],u=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=m,e[t+3]=v;return}if(d!==v||l!==f||c!==u||h!==m){let g=1-a,p=l*f+c*u+h*m+d*v,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),E=Math.atan2(P,p*S);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P}let y=a*S;if(l=l*g+f*y,c=c*g+u*y,h=h*g+m*y,d=d*g+v*y,g===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[o],f=s[o+1],u=s[o+2],m=s[o+3];return e[t]=a*m+h*d+l*u-c*f,e[t+1]=l*m+h*f+c*d-a*u,e[t+2]=c*m+h*u+a*f-l*d,e[t+3]=h*m-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),d=a(s/2),f=l(n/2),u=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-r)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-c)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new F,pu=new Qn,ln=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(s,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),zo.subVectors(this.max,xs),xr.subVectors(e.a,xs),vr.subVectors(e.b,xs),yr.subVectors(e.c,xs),ci.subVectors(vr,xr),hi.subVectors(yr,vr),Di.subVectors(xr,yr);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Di.z,Di.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Di.z,0,-Di.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Di.y,Di.x,0];return!ac(t,xr,vr,yr,zo)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,xr,vr,yr,zo))?!1:(Vo.crossVectors(ci,hi),t=[Vo.x,Vo.y,Vo.z],ac(t,xr,vr,yr,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new F,new F,new F,new F,new F,new F,new F,new F],xn=new F,Oo=new ln,xr=new F,vr=new F,yr=new F,ci=new F,hi=new F,Di=new F,xs=new F,zo=new F,Vo=new F,Ui=new F;function ac(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ui.fromArray(i,s);let a=r.x*Math.abs(Ui.x)+r.y*Math.abs(Ui.y)+r.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Op=new ln,vs=new F,lc=new F,Vi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Op.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(lc)),this.expandByPoint(vs.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new F,cc=new F,Go=new F,ui=new F,hc=new F,Ho=new F,uc=new F,Us=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cc.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(cc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=ui.dot(this.direction),l=-ui.dot(Go),c=ui.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=s*h,d>=0)if(f>=-m)if(f<=m){let v=1/h;d*=v,f*=v,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(cc).addScaledVector(Go,f),u}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),r=Xn.dot(Xn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,r,s){hc.subVectors(t,e),Ho.subVectors(n,e),uc.crossVectors(hc,Ho);let o=this.direction.dot(uc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let l=a*this.direction.dot(Ho.crossVectors(ui,Ho));if(l<0)return null;let c=a*this.direction.dot(hc.cross(ui));if(c<0||l+c>o)return null;let h=-a*ui.dot(uc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,r,s,o,a,l,c,h,d,f,u,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,d,f,u,m,v,g)}set(e,t,n,r,s,o,a,l,c,h,d,f,u,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),s=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*h,u=o*d,m=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,m=c*h,v=c*d;t[0]=f+v*a,t[4]=m*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,m=c*h,v=c*d;t[0]=f-v*a,t[4]=-o*d,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,m=a*h,v=a*d;t[0]=l*h,t[4]=m*c-u,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=u*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-f*d,t[8]=m*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+m,t[10]=f-v*d}else if(e.order==="XZY"){let f=o*l,u=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=o*h,t[9]=u*d-m,t[2]=m*d-u,t[6]=a*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Vp)}lookAt(e,t,n){let r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),di.crossVectors(n,$t),di.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),di.crossVectors(n,$t)),di.normalize(),Wo.crossVectors($t,di),r[0]=di.x,r[4]=Wo.x,r[8]=$t.x,r[1]=di.y,r[5]=Wo.y,r[9]=$t.y,r[2]=di.z,r[6]=Wo.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],x=n[7],y=n[11],P=n[15],E=r[0],I=r[4],U=r[8],M=r[12],_=r[1],C=r[5],N=r[9],D=r[13],k=r[2],H=r[6],V=r[10],K=r[14],X=r[3],oe=r[7],ae=r[11],le=r[15];return s[0]=o*E+a*_+l*k+c*X,s[4]=o*I+a*C+l*H+c*oe,s[8]=o*U+a*N+l*V+c*ae,s[12]=o*M+a*D+l*K+c*le,s[1]=h*E+d*_+f*k+u*X,s[5]=h*I+d*C+f*H+u*oe,s[9]=h*U+d*N+f*V+u*ae,s[13]=h*M+d*D+f*K+u*le,s[2]=m*E+v*_+g*k+p*X,s[6]=m*I+v*C+g*H+p*oe,s[10]=m*U+v*N+g*V+p*ae,s[14]=m*M+v*D+g*K+p*le,s[3]=S*E+x*_+y*k+P*X,s[7]=S*I+x*C+y*H+P*oe,s[11]=S*U+x*N+y*V+P*ae,s[15]=S*M+x*D+y*K+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*d-r*c*d-s*a*f+n*c*f+r*a*u-n*l*u)+v*(+t*l*u-t*c*f+s*o*f-r*o*u+r*c*h-s*l*h)+g*(+t*c*d-t*a*u-s*o*d+n*o*u+s*a*h-n*c*h)+p*(-r*a*h-t*l*d+t*a*f+r*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],m=e[12],v=e[13],g=e[14],p=e[15],S=d*g*c-v*f*c+v*l*u-a*g*u-d*l*p+a*f*p,x=m*f*c-h*g*c-m*l*u+o*g*u+h*l*p-o*f*p,y=h*v*c-m*d*c+m*a*u-o*v*u-h*a*p+o*d*p,P=m*d*l-h*v*l-m*a*f+o*v*f+h*a*g-o*d*g,E=t*S+n*x+r*y+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=S*I,e[1]=(v*f*s-d*g*s-v*r*u+n*g*u+d*r*p-n*f*p)*I,e[2]=(a*g*s-v*l*s+v*r*c-n*g*c-a*r*p+n*l*p)*I,e[3]=(d*l*s-a*f*s-d*r*c+n*f*c+a*r*u-n*l*u)*I,e[4]=x*I,e[5]=(h*g*s-m*f*s+m*r*u-t*g*u-h*r*p+t*f*p)*I,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*p-t*l*p)*I,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*u+t*l*u)*I,e[8]=y*I,e[9]=(m*d*s-h*v*s-m*n*u+t*v*u+h*n*p-t*d*p)*I,e[10]=(o*v*s-m*a*s+m*n*c-t*v*c-o*n*p+t*a*p)*I,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*u-t*a*u)*I,e[12]=P*I,e[13]=(h*v*r-m*d*r+m*n*f-t*v*f-h*n*g+t*d*g)*I,e[14]=(m*a*r-o*v*r-m*n*l+t*v*l+o*n*g-t*a*g)*I,e[15]=(o*d*r-h*a*r+h*n*l-t*d*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,f=s*c,u=s*h,m=s*d,v=o*h,g=o*d,p=a*d,S=l*c,x=l*h,y=l*d,P=n.x,E=n.y,I=n.z;return r[0]=(1-(v+p))*P,r[1]=(u+y)*P,r[2]=(m-x)*P,r[3]=0,r[4]=(u-y)*E,r[5]=(1-(f+p))*E,r[6]=(g+S)*E,r[7]=0,r[8]=(m+x)*I,r[9]=(g-S)*I,r[10]=(1-(f+v))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),a=_r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],vn.copy(this);let c=1/s,h=1/o,d=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,t.setFromRotationMatrix(vn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=An){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),u,m;if(a===An)u=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ls)u=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=An){let l=this.elements,c=1/(t-e),h=1/(n-r),d=1/(o-s),f=(t+e)*c,u=(n+r)*h,m,v;if(a===An)m=(o+s)*d,v=-2*d;else if(a===Ls)m=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new F,vn=new ht,zp=new F(0,0,0),Vp=new F(1,1,1),di=new F,Wo=new F,$t=new F,mu=new ht,gu=new Qn,cn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,xu=new F,br=new Qn,qn=new ht,Xo=new F,ys=new F,Hp=new F,Wp=new Qn,vu=new F(1,0,0),yu=new F(0,1,0),_u=new F(0,0,1),bu={type:"added"},Xp={type:"removed"},Mr={type:"childadded",child:null},dc={type:"childremoved",child:null},Nt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new cn,n=new Qn,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xo.copy(e):Xo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(ys,Xo,this.up):qn.lookAt(Xo,ys,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),br.setFromRotationMatrix(qn),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new F(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new F,Yn=new F,fc=new F,Zn=new F,Sr=new F,wr=new F,Mu=new F,pc=new F,mc=new F,gc=new F,xc=new ot,vc=new ot,yc=new ot,$n=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yn.subVectors(e,t),r.cross(yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){yn.subVectors(r,t),Yn.subVectors(n,t),fc.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(Yn),l=yn.dot(fc),c=Yn.dot(Yn),h=Yn.dot(fc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-u-m,m,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return xc.setScalar(0),vc.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xc,s.x),o.addScaledVector(vc,s.y),o.addScaledVector(yc,s.z),o}static isFrontFacing(e,t,n,r){return yn.subVectors(n,t),Yn.subVectors(e,t),yn.cross(Yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),yn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Sr.subVectors(r,n),wr.subVectors(s,n),pc.subVectors(e,n);let l=Sr.dot(pc),c=wr.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,r);let h=Sr.dot(mc),d=wr.dot(mc);if(h>=0&&d<=h)return t.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Sr,o);gc.subVectors(e,s);let u=Sr.dot(gc),m=wr.dot(gc);if(m>=0&&u<=m)return t.copy(s);let v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(wr,a);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return Mu.subVectors(s,r),a=(d-h)/(d-h+(u-m)),t.copy(r).addScaledVector(Mu,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Sr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},qo={h:0,s:0,l:0};function _c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=sh(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=_c(o,s,e+1/3),this.g=_c(o,s,e),this.b=_c(o,s,e-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,t=ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=Id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return Qe.fromWorkingColorSpace(Dt.copy(this),e),Math.round($e(Dt.r*255,0,255))*65536+Math.round($e(Dt.g*255,0,255))*256+Math.round($e(Dt.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,r=Dt.g,s=Dt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=ct){Qe.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,r=Dt.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(qo);let n=As(fi.h,qo.h,t),r=As(fi.s,qo.s,t),s=As(fi.l,qo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Oe;Oe.NAMES=Id;var qp=0,Mn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=Bi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pt=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new F,Yo=new fe,Yp=0,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}};var Fs=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zp=0,sn=new ht,bc=new Nt,Tr=new F,Jt=new ln,_s=new ln,Et=new F,lt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?ks:Fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(Jt.min,_s.min),Jt.expandByPoint(Et),Et.addVectors(Jt.max,_s.max),Jt.expandByPoint(Et)):(Jt.expandByPoint(_s.min),Jt.expandByPoint(_s.max))}Jt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Et.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),Et.add(Tr)),r=Math.max(r,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new F,l[U]=new F;let c=new F,h=new F,d=new F,f=new fe,u=new fe,m=new fe,v=new F,g=new F;function p(U,M,_){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,_),f.fromBufferAttribute(s,U),u.fromBufferAttribute(s,M),m.fromBufferAttribute(s,_),h.sub(c),d.sub(c),u.sub(f),m.sub(f);let C=1/(u.x*m.y-m.x*u.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(C),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(C),a[U].add(v),a[M].add(v),a[_].add(v),l[U].add(g),l[M].add(g),l[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,M=S.length;U<M;++U){let _=S[U],C=_.start,N=_.count;for(let D=C,k=C+N;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new F,y=new F,P=new F,E=new F;function I(U){P.fromBufferAttribute(r,U),E.copy(P);let M=a[U];x.copy(M),x.sub(P.multiplyScalar(P.dot(M))).normalize(),y.crossVectors(E,M);let C=y.dot(l[U])<0?-1:1;o.setXYZW(U,x.x,x.y,x.z,C)}for(let U=0,M=S.length;U<M;++U){let _=S[U],C=_.start,N=_.count;for(let D=C,k=C+N;D<k;D+=3)I(e.getX(D+0)),I(e.getX(D+1)),I(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new Ut(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new ht,Ni=new Us,Zo=new Vi,wu=new F,$o=new F,Jo=new F,Ko=new F,Mc=new F,jo=new F,Tu=new F,Qo=new F,rt=class extends Nt{constructor(e=new lt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){jo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(Mc.fromBufferAttribute(d,e),o?jo.addScaledVector(Mc,h):jo.addScaledVector(Mc.sub(t),h))}t.add(jo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Ni.copy(e.ray).recast(e.near),!(Zo.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Zo,wu)===null||Ni.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Su.copy(s).invert(),Ni.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,u.start),x=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=S,P=x;y<P;y+=3){let E=a.getX(y),I=a.getX(y+1),U=a.getX(y+2);r=ea(this,p,e,n,c,h,d,E,I,U),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){let S=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);r=ea(this,o,e,n,c,h,d,S,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,u.start),x=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=S,P=x;y<P;y+=3){let E=y,I=y+1,U=y+2;r=ea(this,p,e,n,c,h,d,E,I,U),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){let S=g,x=g+1,y=g+2;r=ea(this,o,e,n,c,h,d,S,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function $p(i,e,t,n,r,s,o,a){let l;if(e.side===At?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Kn,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:i}}function ea(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,$o),i.getVertexPosition(l,Jo),i.getVertexPosition(c,Ko);let h=$p(i,e,t,n,$o,Jo,Ko,Tu);if(h){let d=new F;$n.getBarycoord(Tu,$o,Jo,Ko,d),r&&(h.uv=$n.getInterpolatedAttribute(r,a,l,c,d,new fe)),s&&(h.uv1=$n.getInterpolatedAttribute(s,a,l,c,d,new fe)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};$n.getNormal($o,Jo,Ko,f.normal),h.face=f,h.barycoord=d}return h}var In=class i extends lt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2));function m(v,g,p,S,x,y,P,E,I,U,M){let _=y/I,C=P/U,N=y/2,D=P/2,k=E/2,H=I+1,V=U+1,K=0,X=0,oe=new F;for(let ae=0;ae<V;ae++){let le=ae*C-D;for(let Ae=0;Ae<H;Ae++){let _e=Ae*_-N;oe[v]=_e*S,oe[g]=le*x,oe[p]=k,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[p]=E>0?1:-1,h.push(oe.x,oe.y,oe.z),d.push(Ae/I),d.push(1-ae/U),K+=1}}for(let ae=0;ae<U;ae++)for(let le=0;le<I;le++){let Ae=f+le+H*ae,_e=f+le+H*(ae+1),$=f+(le+1)+H*(ae+1),ne=f+(le+1)+H*ae;l.push(Ae,_e,ne),l.push(_e,$,ne),X+=6}a.addGroup(u,X,M),u+=X,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let r in n)e[r]=n[r]}return e}function Jp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Pd={clone:ji,merge:kt},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bs=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new F,Eu=new fe,Au=new fe,It=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Eu,Au),t.subVectors(Au,Eu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Ar=1,ya=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(Er,Ar,e,t);r.layers=this.layers,this.add(r);let s=new It(Er,Ar,e,t);s.layers=this.layers,this.add(s);let o=new It(Er,Ar,e,t);o.layers=this.layers,this.add(o);let a=new It(Er,Ar,e,t);a.layers=this.layers,this.add(a);let l=new It(Er,Ar,e,t);l.layers=this.layers,this.add(l);let c=new It(Er,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Os=class extends Vt{constructor(e=[],t=Ji,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Os(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new In(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:ei});s.uniforms.tEquirect.value=t;let o=new rt(r,s),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=bn),new ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Kt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gi=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new F,zr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xi=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,bs=new F,Rr=new F,Ir=new F,Pr=new fe,Ms=new fe,Ld=new ht,ta=new F,Ss=new F,na=new F,Cu=new fe,Sc=new fe,Ru=new fe,Wi=class extends Nt{constructor(e=new xi){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zs(t,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new zr(n,3,0,!1)),Cr.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Ir.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;ia(ta.set(-.5,-.5,0),Ir,o,Rr,r,s),ia(Ss.set(.5,-.5,0),Ir,o,Rr,r,s),ia(na.set(.5,.5,0),Ir,o,Rr,r,s),Cu.set(0,0),Sc.set(1,0),Ru.set(1,1);let a=e.ray.intersectTriangle(ta,Ss,na,!1,bs);if(a===null&&(ia(Ss.set(-.5,.5,0),Ir,o,Rr,r,s),Sc.set(0,1),a=e.ray.intersectTriangle(ta,na,Ss,!1,bs),a===null))return;let l=e.ray.origin.distanceTo(bs);l<e.near||l>e.far||t.push({distance:l,point:bs.clone(),uv:$n.getInterpolation(bs,ta,Ss,na,Cu,Sc,Ru,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ia(i,e,t,n,r,s){Pr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ms.x=s*Pr.x-r*Pr.y,Ms.y=r*Pr.x+s*Pr.y):Ms.copy(Pr),i.copy(e),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(Ld)}var wc=new F,em=new F,tm=new qe,En=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wc.subVectors(n,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tm.getNormalMatrix(e),r=this.coplanarPoint(wc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Vi,ra=new F,Vr=class{constructor(e=new En,t=new En,n=new En,r=new En,s=new En,o=new En){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],d=r[6],f=r[7],u=r[8],m=r[9],v=r[10],g=r[11],p=r[12],S=r[13],x=r[14],y=r[15];if(n[0].setComponents(l-s,f-c,g-u,y-p).normalize(),n[1].setComponents(l+s,f+c,g+u,y+p).normalize(),n[2].setComponents(l+o,f+h,g+m,y+S).normalize(),n[3].setComponents(l-o,f-h,g-m,y-S).normalize(),n[4].setComponents(l-a,f-d,g-v,y-x).normalize(),t===An)n[5].setComponents(l+a,f+d,g+v,y+x).normalize();else if(t===Ls)n[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xi=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new ht,Uc=new Us,sa=new Vi,oa=new F,Gr=class extends Nt{constructor(e=new lt,t=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),sa.radius+=s,e.ray.intersectsSphere(sa)===!1)return;Iu.copy(r).invert(),Uc.copy(e.ray).applyMatrix4(Iu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,v=u;m<v;m++){let g=c.getX(m);oa.fromBufferAttribute(d,g),Pu(oa,g,l,r,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,v=u;m<v;m++)oa.fromBufferAttribute(d,m),Pu(oa,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pu(i,e,t,n,r,s,o){let a=Uc.distanceSqToPoint(i);if(a<t){let l=new F;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pn=class extends Vt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vs=class extends Vt{constructor(e,t,n=Mi,r,s,o,a=on,l=on,c,h=Nr){if(h!==Nr&&h!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,u=(o-h)/f;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new fe:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],o=[],a=new F,l=new ht;for(let u=0;u<=e;u++){let m=u/e;r[u]=this.getTangentAt(m,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($e(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos($e(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],u*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hr=class extends jt{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ba=class extends Hr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,r(o,a,f,u)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var aa=new F,Tc=new ch,Ec=new ch,Ac=new ch,Wr=class extends jt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(aa.subVectors(r[0],r[1]).add(r[0]),c=aa);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(aa.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Tc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,v,g),Ec.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,v,g),Ac.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ec.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ac.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Tc.calc(l),Ec.calc(l),Ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function nm(i,e){let t=1-i;return t*t*e}function im(i,e){return 2*(1-i)*i*e}function rm(i,e){return i*i*e}function Cs(i,e,t,n){return nm(i,e)+im(i,t)+rm(i,n)}function sm(i,e){let t=1-i;return t*t*t*e}function om(i,e){let t=1-i;return 3*t*t*i*e}function am(i,e){return 3*(1-i)*i*i*e}function lm(i,e){return i*i*i*e}function Rs(i,e,t,n,r){return sm(i,e)+om(i,t)+am(i,n)+lm(i,r)}var Gs=class extends jt{constructor(e=new fe,t=new fe,n=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new fe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends jt{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y),Rs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hs=class extends jt{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends jt{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends jt{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends jt{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y),Cs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Lu(a,l.x,c.x,h.x,d.x),Lu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new fe().fromArray(r))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:Wr,CubicBezierCurve:Gs,CubicBezierCurve3:Ma,EllipseCurve:Hr,LineCurve:Hs,LineCurve3:Sa,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:Xs,SplineCurve:qs}),Ta=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new wa[r.type]().fromJSON(r))}return this}},Ys=class extends Ta{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Hs(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ws(this.currentPoint.clone(),new fe(e,t),new fe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Gs(this.currentPoint.clone(),new fe(e,t),new fe(n,r),new fe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Hr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zs=class i extends lt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=$e(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,d=new F,f=new fe,u=new F,m=new F,v=new F,g=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,u.x=p*1,u.y=-g,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(m)}for(let S=0;S<=t;S++){let x=n+S*h*r,y=Math.sin(x),P=Math.cos(x);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*y,d.y=e[E].y,d.z=e[E].x*P,o.push(d.x,d.y,d.z),f.x=S/t,f.y=E/(e.length-1),a.push(f.x,f.y);let I=l[3*E+0]*y,U=l[3*E+1],M=l[3*E+0]*P;c.push(I,U,M)}}for(let S=0;S<t;S++)for(let x=0;x<e.length-1;x++){let y=x+S*e.length,P=y,E=y+e.length,I=y+e.length+1,U=y+1;s.push(P,E,U),s.push(I,U,E)}this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $s=class i extends lt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new F,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*r;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class i extends lt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],u=[],m=0,v=[],g=n/2,p=0;S(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(u,2));function S(){let y=new F,P=new F,E=0,I=(t-e)/n;for(let U=0;U<=s;U++){let M=[],_=U/s,C=_*(t-e)+e;for(let N=0;N<=r;N++){let D=N/r,k=D*l+a,H=Math.sin(k),V=Math.cos(k);P.x=C*H,P.y=-_*n+g,P.z=C*V,d.push(P.x,P.y,P.z),y.set(H,I,V).normalize(),f.push(y.x,y.y,y.z),u.push(D,1-_),M.push(m++)}v.push(M)}for(let U=0;U<r;U++)for(let M=0;M<s;M++){let _=v[M][U],C=v[M+1][U],N=v[M+1][U+1],D=v[M][U+1];(e>0||M!==0)&&(h.push(_,C,D),E+=3),(t>0||M!==s-1)&&(h.push(C,N,D),E+=3)}c.addGroup(p,E,0),p+=E}function x(y){let P=m,E=new fe,I=new F,U=0,M=y===!0?e:t,_=y===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,g*_,0),f.push(0,_,0),u.push(.5,.5),m++;let C=m;for(let N=0;N<=r;N++){let k=N/r*l+a,H=Math.cos(k),V=Math.sin(k);I.x=M*V,I.y=g*_,I.z=M*H,d.push(I.x,I.y,I.z),f.push(0,_,0),E.x=H*.5+.5,E.y=V*.5*_+.5,u.push(E.x,E.y),m++}for(let N=0;N<r;N++){let D=P+N,k=C+N;y===!0?h.push(k,k+1,D):h.push(k+1,k,D),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Js=class i extends lt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(s.slice(),3)),this.setAttribute("uv",new He(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let x=new F,y=new F,P=new F;for(let E=0;E<t.length;E+=3)u(t[E+0],x),u(t[E+1],y),u(t[E+2],P),l(x,y,P,S)}function l(S,x,y,P){let E=P+1,I=[];for(let U=0;U<=E;U++){I[U]=[];let M=S.clone().lerp(y,U/E),_=x.clone().lerp(y,U/E),C=E-U;for(let N=0;N<=C;N++)N===0&&U===E?I[U][N]=M:I[U][N]=M.clone().lerp(_,N/C)}for(let U=0;U<E;U++)for(let M=0;M<2*(E-U)-1;M++){let _=Math.floor(M/2);M%2===0?(f(I[U][_+1]),f(I[U+1][_]),f(I[U][_])):(f(I[U][_+1]),f(I[U+1][_+1]),f(I[U+1][_]))}}function c(S){let x=new F;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(S),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){let S=new F;for(let x=0;x<s.length;x+=3){S.x=s[x+0],S.y=s[x+1],S.z=s[x+2];let y=g(S)/2/Math.PI+.5,P=p(S)/Math.PI+.5;o.push(y,1-P)}m(),d()}function d(){for(let S=0;S<o.length;S+=6){let x=o[S+0],y=o[S+2],P=o[S+4],E=Math.max(x,y,P),I=Math.min(x,y,P);E>.9&&I<.1&&(x<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function u(S,x){let y=S*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){let S=new F,x=new F,y=new F,P=new F,E=new fe,I=new fe,U=new fe;for(let M=0,_=0;M<s.length;M+=9,_+=6){S.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),E.set(o[_+0],o[_+1]),I.set(o[_+2],o[_+3]),U.set(o[_+4],o[_+5]),P.copy(S).add(x).add(y).divideScalar(3);let C=g(P);v(E,_+0,S,C),v(I,_+2,x,C),v(U,_+4,y,C)}}function v(S,x,y,P){P<0&&S.x===1&&(o[x]=S.x-1),y.x===0&&y.z===0&&(o[x]=P/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ks=class i extends Js{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xr=class extends Ys{constructor(e){super(e),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ys().fromJSON(r))}return this}};function cm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Dd(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=pm(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=t;f<r;f+=t){let u=i[f],m=i[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return js(s,o,t,a,l,c,0),o}function Dd(i,e,t,n,r){let s;if(r===Tm(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Du(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Du(o/n|0,i[o],i[o+1],s);return s&&qr(s,s.next)&&(eo(s),s=s.next),s}function qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||xt(t.prev,t,t.next)===0)){if(eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(i,e,t,n,r,s,o){if(!i)return;!o&&s&&ym(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?um(i,n,r,s):hm(i)){e.push(l.i,i.i,c.i),eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=dm(qi(i),e),js(i,e,t,n,r,s,2)):o===2&&fm(i,e,t,n,r,s):js(qi(i),e,t,n,r,s,1);break}}}function hm(i){let e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),d=Math.min(a,l,c),f=Math.max(r,s,o),u=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&Ts(r,a,s,l,o,c,m.x,m.y)&&xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function um(i,e,t,n){let r=i.prev,s=i,o=i.next;if(xt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,d=s.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),v=Math.max(a,l,c),g=Math.max(h,d,f),p=Nc(u,m,e,t,n),S=Nc(v,g,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=S;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&Ts(a,h,l,d,c,f,x.x,x.y)&&xt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Ts(a,h,l,d,c,f,y.x,y.y)&&xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&Ts(a,h,l,d,c,f,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=S;){if(y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Ts(a,h,l,d,c,f,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dm(i,e){let t=i;do{let n=t.prev,r=t.next.next;!qr(n,r)&&Nd(n,t,t.next,r)&&Qs(n,r)&&Qs(r,n)&&(e.push(n.i,t.i,r.i),eo(t),eo(t.next),t=i=r),t=t.next}while(t!==i);return qi(t)}function fm(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mm(o,a)){let l=Fd(o,a);o=qi(o,o.next),l=qi(l,l.next),js(o,e,t,n,r,s,0),js(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function pm(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Dd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(bm(c))}r.sort(mm);for(let s=0;s<r.length;s++)t=gm(r[s],t);return t}function mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function gm(i,e){let t=xm(i,e);if(!t)return e;let n=Fd(t,i);return qi(n,n.next),qi(t,t.next)}function xm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(qr(i,t))return t;do{if(qr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ud(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);Qs(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&vm(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function vm(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function ym(i,e,t,n){let r=i;do r.z===0&&(r.z=Nc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,_m(r)}function _m(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Nc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ud(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ts(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Ud(i,e,t,n,r,s,o,a)}function Mm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sm(i,e)&&(Qs(i,e)&&Qs(e,i)&&wm(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||qr(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qr(i,e){return i.x===e.x&&i.y===e.y}function Nd(i,e,t,n){let r=ca(xt(i,e,t)),s=ca(xt(i,e,n)),o=ca(xt(t,n,i)),a=ca(xt(t,n,e));return!!(r!==s&&o!==a||r===0&&la(i,t,e)||s===0&&la(i,n,e)||o===0&&la(t,i,n)||a===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ca(i){return i>0?1:i<0?-1:0}function Sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qs(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function wm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fd(i,e){let t=Fc(i.i,i.x,i.y),n=Fc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Du(i,e,t,n){let r=Fc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var kc=class{static triangulate(e,t,n=2){return cm(e,t,n)}},Dr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Uu(e),Nu(n,e);let o=e.length;t.forEach(Uu);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Nu(n,t[l]);let a=kc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var to=class i extends lt{constructor(e=new Xr([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new He(r,3)),this.setAttribute("uv",new He(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Em,x,y=!1,P,E,I,U;p&&(x=p.getSpacedPoints(h),y=!0,f=!1,P=p.computeFrenetFrames(h,!1),E=new F,I=new F,U=new F),f||(g=0,u=0,m=0,v=0);let M=a.extractPoints(c),_=M.shape,C=M.holes;if(!Dr.isClockWise(_)){_=_.reverse();for(let J=0,ee=C.length;J<ee;J++){let j=C[J];Dr.isClockWise(j)&&(C[J]=j.reverse())}}function D(J){let j=10000000000000001e-36,G=J[0];for(let z=1;z<=J.length;z++){let T=z%J.length,b=J[T],O=b.x-G.x,w=b.y-G.y,R=O*O+w*w,L=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(G.x),Math.abs(G.y)),Z=j*L*L;if(R<=Z){J.splice(T,1),z--;continue}G=b}}D(_),C.forEach(D);let k=C.length,H=_;for(let J=0;J<k;J++){let ee=C[J];_=_.concat(ee)}function V(J,ee,j){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ee,j)}let K=_.length;function X(J,ee,j){let G,z,T,b=J.x-ee.x,O=J.y-ee.y,w=j.x-J.x,R=j.y-J.y,L=b*b+O*O,Z=b*R-O*w;if(Math.abs(Z)>Number.EPSILON){let re=Math.sqrt(L),de=Math.sqrt(w*w+R*R),xe=ee.x-O/re,se=ee.y+b/re,me=j.x-R/de,Re=j.y+w/de,Ie=((me-xe)*R-(Re-se)*w)/(b*R-O*w);G=xe+b*Ie-J.x,z=se+O*Ie-J.y;let we=G*G+z*z;if(we<=2)return new fe(G,z);T=Math.sqrt(we/2)}else{let re=!1;b>Number.EPSILON?w>Number.EPSILON&&(re=!0):b<-Number.EPSILON?w<-Number.EPSILON&&(re=!0):Math.sign(O)===Math.sign(R)&&(re=!0),re?(G=-O,z=b,T=Math.sqrt(L)):(G=b,z=O,T=Math.sqrt(L/2))}return new fe(G/T,z/T)}let oe=[];for(let J=0,ee=H.length,j=ee-1,G=J+1;J<ee;J++,j++,G++)j===ee&&(j=0),G===ee&&(G=0),oe[J]=X(H[J],H[j],H[G]);let ae=[],le,Ae=oe.concat();for(let J=0,ee=k;J<ee;J++){let j=C[J];le=[];for(let G=0,z=j.length,T=z-1,b=G+1;G<z;G++,T++,b++)T===z&&(T=0),b===z&&(b=0),le[G]=X(j[G],j[T],j[b]);ae.push(le),Ae=Ae.concat(le)}let _e=[],$=[];for(let J=0;J<g;J++){let ee=J/g,j=u*Math.cos(ee*Math.PI/2),G=m*Math.sin(ee*Math.PI/2)+v;for(let z=0,T=H.length;z<T;z++){let b=V(H[z],oe[z],G);Ue(b.x,b.y,-j),ee==0&&_e.push(b)}for(let z=0,T=k;z<T;z++){let b=C[z];le=ae[z];let O=[];for(let w=0,R=b.length;w<R;w++){let L=V(b[w],le[w],G);Ue(L.x,L.y,-j),ee==0&&O.push(L)}ee==0&&$.push(O)}}let ne=Dr.triangulateShape(_e,$),ye=ne.length,pe=m+v;for(let J=0;J<K;J++){let ee=f?V(_[J],Ae[J],pe):_[J];y?(I.copy(P.normals[0]).multiplyScalar(ee.x),E.copy(P.binormals[0]).multiplyScalar(ee.y),U.copy(x[0]).add(I).add(E),Ue(U.x,U.y,U.z)):Ue(ee.x,ee.y,0)}for(let J=1;J<=h;J++)for(let ee=0;ee<K;ee++){let j=f?V(_[ee],Ae[ee],pe):_[ee];y?(I.copy(P.normals[J]).multiplyScalar(j.x),E.copy(P.binormals[J]).multiplyScalar(j.y),U.copy(x[J]).add(I).add(E),Ue(U.x,U.y,U.z)):Ue(j.x,j.y,d/h*J)}for(let J=g-1;J>=0;J--){let ee=J/g,j=u*Math.cos(ee*Math.PI/2),G=m*Math.sin(ee*Math.PI/2)+v;for(let z=0,T=H.length;z<T;z++){let b=V(H[z],oe[z],G);Ue(b.x,b.y,d+j)}for(let z=0,T=C.length;z<T;z++){let b=C[z];le=ae[z];for(let O=0,w=b.length;O<w;O++){let R=V(b[O],le[O],G);y?Ue(R.x,R.y+x[h-1].y,x[h-1].x+j):Ue(R.x,R.y,d+j)}}}he(),ve();function he(){let J=r.length/3;if(f){let ee=0,j=K*ee;for(let G=0;G<ye;G++){let z=ne[G];Fe(z[2]+j,z[1]+j,z[0]+j)}ee=h+g*2,j=K*ee;for(let G=0;G<ye;G++){let z=ne[G];Fe(z[0]+j,z[1]+j,z[2]+j)}}else{for(let ee=0;ee<ye;ee++){let j=ne[ee];Fe(j[2],j[1],j[0])}for(let ee=0;ee<ye;ee++){let j=ne[ee];Fe(j[0]+K*h,j[1]+K*h,j[2]+K*h)}}n.addGroup(J,r.length/3-J,0)}function ve(){let J=r.length/3,ee=0;be(H,ee),ee+=H.length;for(let j=0,G=C.length;j<G;j++){let z=C[j];be(z,ee),ee+=z.length}n.addGroup(J,r.length/3-J,1)}function be(J,ee){let j=J.length;for(;--j>=0;){let G=j,z=j-1;z<0&&(z=J.length-1);for(let T=0,b=h+g*2;T<b;T++){let O=K*T,w=K*(T+1),R=ee+G+O,L=ee+z+O,Z=ee+z+w,re=ee+G+w;De(R,L,Z,re)}}}function Ue(J,ee,j){l.push(J),l.push(ee),l.push(j)}function Fe(J,ee,j){B(J),B(ee),B(j);let G=r.length/3,z=S.generateTopUV(n,r,G-3,G-2,G-1);ue(z[0]),ue(z[1]),ue(z[2])}function De(J,ee,j,G){B(J),B(ee),B(G),B(ee),B(j),B(G);let z=r.length/3,T=S.generateSideWallUV(n,r,z-6,z-3,z-2,z-1);ue(T[0]),ue(T[1]),ue(T[3]),ue(T[1]),ue(T[2]),ue(T[3])}function B(J){r.push(l[J*3+0]),r.push(l[J*3+1]),r.push(l[J*3+2])}function ue(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Am(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wa[r.type]().fromJSON(r)),new i(n,e.options)}},Em={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new fe(s,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[r*3],u=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-d),new fe(f,1-m),new fe(v,1-p)]:[new fe(a,1-l),new fe(h,1-d),new fe(u,1-m),new fe(g,1-p)]}};function Am(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var no=class i extends Js{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ft=class i extends lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,d=e/a,f=t/l,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let S=p*f-o;for(let x=0;x<c;x++){let y=x*d-s;m.push(y,-S,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let x=S+c*p,y=S+c*(p+1),P=S+1+c*(p+1),E=S+1+c*p;u.push(x,y,E),u.push(y,P,E)}this.setIndex(u),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ln=class i extends lt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,f=new F,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let S=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let E=P/t;d.x=-e*Math.cos(r+E*s)*Math.sin(o+x*a),d.y=e*Math.cos(o+x*a),d.z=e*Math.sin(r+E*s)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(E+y,1-x),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let x=h[p][S+1],y=h[p][S],P=h[p+1][S],E=h[p+1][S+1];(p!==0||o>0)&&u.push(x,y,E),(p!==n-1||l<Math.PI)&&u.push(y,P,E)}this.setIndex(u),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hn=class i extends lt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new F,d=new F,f=new F;for(let u=0;u<=n;u++)for(let m=0;m<=r;m++){let v=m/r*s,g=u/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/r),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=r;m++){let v=(r+1)*u+m-1,g=(r+1)*(u-1)+m-1,p=(r+1)*(u-1)+m,S=(r+1)*u+m;o.push(v,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var io=class i extends lt{constructor(e=new Xs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new fe,h=new F,d=[],f=[],u=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(u,2));function v(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),S(),p()}function g(x){h=e.getPointAt(x/t,h);let y=o.normals[x],P=o.binormals[x];for(let E=0;E<=r;E++){let I=E/r*Math.PI*2,U=Math.sin(I),M=-Math.cos(I);l.x=M*y.x+U*P.x,l.y=M*y.y+U*P.y,l.z=M*y.z+U*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){let P=(r+1)*(x-1)+(y-1),E=(r+1)*x+(y-1),I=(r+1)*x+y,U=(r+1)*(x-1)+y;m.push(P,E,U),m.push(E,I,U)}}function S(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)c.x=x/t,c.y=y/r,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ro=class extends Mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sn=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ha(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Yi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:s=e,a=2*t-n;break;case Lc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:o=e,l=2*n-t;break;case Lc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,S=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-u)*g+(1.5+u)*v+.5*m,y=u*g-u*v;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+S*o[c+P]+x*o[l+P]+y*o[d+P];return s}},Ra=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),d=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*h;return s}},Ia=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Cm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ua,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let v=t[d+m];if(v!==t[f+m]||v!==t[u+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=pa;var vi=class extends Qt{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Is;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="color";var La=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};La.prototype.ValueTypeName="number";var Da=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Qn.slerpFlat(s,0,o,c-a,o,c,l);return s}},so=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Qt{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Is;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Qt{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName="vector";var Bc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Na=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},kd=new Na,Yr=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends Yr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Bc.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=kr("img");function l(){h(),Bc.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var un=class extends Yr{constructor(e){super(e)}load(e,t,n,r){let s=new Vt,o=new Fa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},oo=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ao=class extends oo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cc=new ht,Fu=new F,ku=new F,Oc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bu=new ht,ws=new F,Rc=new F,zc=class extends Oc{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(ws),Rc.copy(n.position),Rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rc),n.updateMatrixWorld(),r.makeTranslation(-ws.x,-ws.y,-ws.z),Bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu)}},Zi=class extends oo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_i=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ka=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var hh="\\[\\]\\.:\\/",Rm=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",Im="[^"+hh.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",uh),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),Nm=new RegExp("^"+Pm+Lm+Dm+Um+"$"),Fm=["material","materials","bones","map"],Vc=class{constructor(e,t,n){let r=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Fm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Vc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);function dh(i,e,t,n){let r=km(n);switch(t){case Jc:return i*e;case jc:return i*e;case Qc:return i*e*2;case eh:return i*e/r.components*r.byteLength;case Ka:return i*e/r.components*r.byteLength;case th:return i*e*2/r.components*r.byteLength;case ja:return i*e*2/r.components*r.byteLength;case Kc:return i*e*3/r.components*r.byteLength;case dn:return i*e*4/r.components*r.byteLength;case Qa:return i*e*4/r.components*r.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case rl:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case go:case bl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nh:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(i){switch(i){case Un:case Yc:return{byteLength:1,components:1};case Zr:case Zc:case $r:return{byteLength:2,components:1};case $a:case Ja:return{byteLength:2,components:4};case Mi:case Za:case Nn:return{byteLength:4,components:1};case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function lf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Hm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],v=d[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let v=d[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ig=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fg=`#define PI 3.141592653589793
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
} // validated`,pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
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
}`,Hg=`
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,f0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,sx=`#define LAMBERT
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,ux=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Wm,alphahash_pars_fragment:Xm,alphamap_fragment:qm,alphamap_pars_fragment:Ym,alphatest_fragment:Zm,alphatest_pars_fragment:$m,aomap_fragment:Jm,aomap_pars_fragment:Km,batching_pars_vertex:jm,batching_vertex:Qm,begin_vertex:eg,beginnormal_vertex:tg,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:rg,clipping_planes_fragment:sg,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:ag,clipping_planes_vertex:lg,color_fragment:cg,color_pars_fragment:hg,color_pars_vertex:ug,color_vertex:dg,common:fg,cube_uv_reflection_fragment:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:xg,emissivemap_fragment:vg,emissivemap_pars_fragment:yg,colorspace_fragment:_g,colorspace_pars_fragment:bg,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:wg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Fg,envmap_vertex:Eg,fog_vertex:Ag,fog_pars_vertex:Cg,fog_fragment:Rg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Ng,lights_toon_fragment:kg,lights_toon_pars_fragment:Bg,lights_phong_fragment:Og,lights_phong_pars_fragment:zg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Hg,lights_fragment_maps:Wg,lights_fragment_end:Xg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:$g,map_fragment:Jg,map_pars_fragment:Kg,map_particle_fragment:jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:e0,metalnessmap_pars_fragment:t0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:r0,morphtarget_pars_vertex:s0,morphtarget_vertex:o0,normal_fragment_begin:a0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:f0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:v0,premultiplied_alpha_fragment:y0,project_vertex:_0,dithering_fragment:b0,dithering_pars_fragment:M0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:E0,shadowmap_vertex:A0,shadowmask_pars_fragment:C0,skinbase_vertex:R0,skinning_pars_vertex:I0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:U0,tonemapping_fragment:N0,tonemapping_pars_fragment:F0,transmission_fragment:k0,transmission_pars_fragment:B0,uv_pars_fragment:O0,uv_pars_vertex:z0,uv_vertex:V0,worldpos_vertex:G0,background_vert:H0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:Y0,cube_frag:Z0,depth_vert:$0,depth_frag:J0,distanceRGBA_vert:K0,distanceRGBA_frag:j0,equirect_vert:Q0,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:rx,meshlambert_vert:sx,meshlambert_frag:ox,meshmatcap_vert:ax,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:hx,meshphong_vert:ux,meshphong_frag:dx,meshphysical_vert:fx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:xx,points_frag:vx,shadow_vert:yx,shadow_frag:_x,sprite_vert:bx,sprite_frag:Mx},Se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Fn={basic:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:kt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:kt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:kt([Se.points,Se.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:kt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:kt([Se.common,Se.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:kt([Se.sprite,Se.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:kt([Se.common,Se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:kt([Se.lights,Se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Fn.physical={uniforms:kt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Al={r:0,b:0,g:0},Qi=new cn,Sx=new ht;function wx(i,e,t,n,r,s,o){let a=new Oe(0),l=s===!0?0:1,c,h,d=null,f=0,u=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,P=m(x);P===null?p(a,l):P&&P.isColor&&(p(P,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,y){let P=m(y);P&&(P.isCubeTexture||P.mapping===co)?(h===void 0&&(h=new rt(new In(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:ji(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Qi)),h.material.toneMapped=Qe.getTransfer(P.colorSpace)!==at,(d!==P||f!==P.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,f=P.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new rt(new Ft(2,2),new Gt({name:"BackgroundMaterial",uniforms:ji(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(P.colorSpace)!==at,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=P,f=P.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Al,lh(i)),n.buffers.color.setClear(Al.r,Al.g,Al.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g,dispose:S}}function Tx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,C,N,D,k){let H=!1,V=d(D,N,C);s!==V&&(s=V,c(s.object)),H=u(_,D,N,k),H&&m(_,D,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(_,C,N,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,C,N){let D=N.wireframe===!0,k=n[_.id];k===void 0&&(k={},n[_.id]=k);let H=k[C.id];H===void 0&&(H={},k[C.id]=H);let V=H[D];return V===void 0&&(V=f(l()),H[D]=V),V}function f(_){let C=[],N=[],D=[];for(let k=0;k<t;k++)C[k]=0,N[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:D,object:_,attributes:{},index:null}}function u(_,C,N,D){let k=s.attributes,H=C.attributes,V=0,K=N.getAttributes();for(let X in K)if(K[X].location>=0){let ae=k[X],le=H[X];if(le===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),ae===void 0||ae.attribute!==le||le&&ae.data!==le.data)return!0;V++}return s.attributesNum!==V||s.index!==D}function m(_,C,N,D){let k={},H=C.attributes,V=0,K=N.getAttributes();for(let X in K)if(K[X].location>=0){let ae=H[X];ae===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor));let le={};le.attribute=ae,ae&&ae.data&&(le.data=ae.data),k[X]=le,V++}s.attributes=k,s.attributesNum=V,s.index=D}function v(){let _=s.newAttributes;for(let C=0,N=_.length;C<N;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){let N=s.newAttributes,D=s.enabledAttributes,k=s.attributeDivisors;N[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),k[_]!==C&&(i.vertexAttribDivisor(_,C),k[_]=C)}function S(){let _=s.newAttributes,C=s.enabledAttributes;for(let N=0,D=C.length;N<D;N++)C[N]!==_[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function x(_,C,N,D,k,H,V){V===!0?i.vertexAttribIPointer(_,C,N,k,H):i.vertexAttribPointer(_,C,N,D,k,H)}function y(_,C,N,D){v();let k=D.attributes,H=N.getAttributes(),V=C.defaultAttributeValues;for(let K in H){let X=H[K];if(X.location>=0){let oe=k[K];if(oe===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor)),oe!==void 0){let ae=oe.normalized,le=oe.itemSize,Ae=e.get(oe);if(Ae===void 0)continue;let _e=Ae.buffer,$=Ae.type,ne=Ae.bytesPerElement,ye=$===i.INT||$===i.UNSIGNED_INT||oe.gpuType===Za;if(oe.isInterleavedBufferAttribute){let pe=oe.data,he=pe.stride,ve=oe.offset;if(pe.isInstancedInterleavedBuffer){for(let be=0;be<X.locationSize;be++)p(X.location+be,pe.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let be=0;be<X.locationSize;be++)g(X.location+be);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let be=0;be<X.locationSize;be++)x(X.location+be,le/X.locationSize,$,ae,he*ne,(ve+le/X.locationSize*be)*ne,ye)}else{if(oe.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)p(X.location+pe,oe.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let pe=0;pe<X.locationSize;pe++)g(X.location+pe);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let pe=0;pe<X.locationSize;pe++)x(X.location+pe,le/X.locationSize,$,ae,le*ne,le/X.locationSize*pe*ne,ye)}}else if(V!==void 0){let ae=V[K];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(X.location,ae);break;case 3:i.vertexAttrib3fv(X.location,ae);break;case 4:i.vertexAttrib4fv(X.location,ae);break;default:i.vertexAttrib1fv(X.location,ae)}}}}S()}function P(){U();for(let _ in n){let C=n[_];for(let N in C){let D=C[N];for(let k in D)h(D[k].object),delete D[k];delete C[N]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let N in C){let D=C[N];for(let k in D)h(D[k].object),delete D[k];delete C[N]}delete n[_.id]}function I(_){for(let C in n){let N=n[C];if(N[_.id]===void 0)continue;let D=N[_.id];for(let k in D)h(D[k].object),delete D[k];delete N[_.id]}}function U(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function Ex(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];t.update(u,n,1)}function l(c,h,d,f){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ax(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==dn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===$r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Nn&&!U)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:P,maxSamples:E}}function Cx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new En,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||r;return r=f,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let S=s?0:n,x=S*4,y=p.clippingState||null;l.value=y,y=h(m,f,x,u);for(let P=0;P!==x;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=u+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=u;x!==v;++x,y+=4)o.copy(d[x]).applyMatrix4(S,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Rx(i){let e=new WeakMap;function t(o,a){return a===Xa?o.mapping=Ji:a===qa&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xa||a===qa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _a(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Qr=4,Bd=[.125,.215,.35,.446,.526,.582],nr=20,fh=new _i,Od=new Oe,ph=null,mh=0,gh=0,xh=!1,tr=(1+Math.sqrt(5))/2,jr=1/tr,zd=[new F(-tr,jr,0),new F(tr,jr,0),new F(-jr,0,tr),new F(jr,0,tr),new F(0,tr,-jr),new F(0,tr,jr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ix=new F,Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ix}=s;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=xh,e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:$r,format:dn,colorSpace:zi,depthBuffer:!1},r=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Px(s)),this._blurMaterial=Lx(s,e,t)}return r}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,fh)}_sceneToCubeUV(e,t,n,r,s){let l=new It(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Od),d.toneMapping=ti,d.autoClear=!1;let m=new pt({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),v=new rt(new In,m),g=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Od),g=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));let y=this._cubeSize;Cl(r,x*y,S>2?y:0,y,y),d.setRenderTarget(r),g&&d.render(v,l),d.render(e,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=u,d.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ji||e.mapping===Ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Cl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zd[(r-s-1)%zd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new rt(this._lodPlanes[r],c),f=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*nr-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):nr;g>nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let p=[],S=0;for(let I=0;I<nr;++I){let U=I/v,M=Math.exp(-U*U/2);p.push(M),I===0?S+=M:I<g&&(S+=2*M)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let y=this._sizeLods[r],P=3*y*(r>x-Qr?r-x+Qr:0),E=4*(this._cubeSize-y);Cl(t,P,E,3*y,2*y),l.setRenderTarget(t),l.render(d,fh)}};function Px(i){let e=[],t=[],n=[],r=i,s=i-Qr+1+Bd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Qr?l=Bd[o-i+Qr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*u),x=new Float32Array(g*m*u),y=new Float32Array(p*m*u);for(let E=0;E<u;E++){let I=E%3*2/3-1,U=E>2?0:-1,M=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];S.set(M,v*m*E),x.set(f,g*m*E);let _=[E,E,E,E,E,E];y.set(_,p*m*E)}let P=new lt;P.setAttribute("position",new Ut(S,v)),P.setAttribute("uv",new Ut(x,g)),P.setAttribute("faceIndex",new Ut(y,p)),e.push(P),r>Qr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vd(i,e,t){let n=new an(i,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Lx(i,e,t){let n=new Float32Array(nr),r=new F(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Gd(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Hd(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function Dx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xa||l===qa,h=l===Ji||l===Ki;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Il(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&r(u)?(t===null&&(t=new Il(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ux(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&xo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Nx(i,e,t,n){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let u=s.get(f);u&&(e.remove(u),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let u in f)e.update(f[u],i.ARRAY_BUFFER)}function c(d){let f=[],u=d.index,m=d.attributes.position,v=0;if(u!==null){let S=u.array;v=u.version;for(let x=0,y=S.length;x<y;x+=3){let P=S[x+0],E=S[x+1],I=S[x+2];f.push(P,E,E,I,I,P)}}else if(m!==void 0){let S=m.array;v=m.version;for(let x=0,y=S.length/3-1;x<y;x+=3){let P=x+0,E=x+1,I=x+2;f.push(P,E,E,I,I,P)}}else return;let g=new(ah(f)?ks:Fs)(f,1);g.version=v;let p=s.get(d);p&&e.remove(p),s.set(d,g)}function h(d){let f=s.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Fx(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,s,f*o),t.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,s,f*o,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];t.update(g,n,1)}function d(f,u,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,s,f,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=u[S]*v[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function kx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Bx(i,e,t){let n=new WeakMap,r=new ot;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],x=0;u===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*P*4*d),I=new Ds(E,y,P,d);I.type=Nn,I.needsUpdate=!0;let U=x*4;for(let _=0;_<d;_++){let C=g[_],N=p[_],D=S[_],k=y*P*4*_;for(let H=0;H<C.count;H++){let V=H*U;u===!0&&(r.fromBufferAttribute(C,H),E[k+V+0]=r.x,E[k+V+1]=r.y,E[k+V+2]=r.z,E[k+V+3]=0),m===!0&&(r.fromBufferAttribute(N,H),E[k+V+4]=r.x,E[k+V+5]=r.y,E[k+V+6]=r.z,E[k+V+7]=0),v===!0&&(r.fromBufferAttribute(D,H),E[k+V+8]=r.x,E[k+V+9]=r.y,E[k+V+10]=r.z,E[k+V+11]=D.itemSize===4?r.w:1)}}f={count:d,texture:I,size:new fe(y,P)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ox(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var cf=new Vt,Wd=new Vs(1,1),hf=new Ds,uf=new va,df=new Os,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),$d=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Xd[r];if(s===void 0&&(s=new Float32Array(r),Xd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pl(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;$d.set(n),i.uniformMatrix2fv(this.addr,!1,$d),St(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),St(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),St(t,n)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function Kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Wd.compareFunction=ih,s=Wd):s=cf,t.setTexture2D(e||s,r)}function nv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||uf,r)}function iv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||df,r)}function rv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||hf,r)}function sv(i){switch(i){case 5126:return zx;case 35664:return Vx;case 35665:return Gx;case 35666:return Hx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return rv}}function ov(i,e){i.uniform1fv(this.addr,e)}function av(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function lv(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function cv(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function hv(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uv(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dv(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fv(i,e){i.uniform1iv(this.addr,e)}function pv(i,e){i.uniform2iv(this.addr,e)}function mv(i,e){i.uniform3iv(this.addr,e)}function gv(i,e){i.uniform4iv(this.addr,e)}function xv(i,e){i.uniform1uiv(this.addr,e)}function vv(i,e){i.uniform2uiv(this.addr,e)}function yv(i,e){i.uniform3uiv(this.addr,e)}function _v(i,e){i.uniform4uiv(this.addr,e)}function bv(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||cf,s[o])}function Mv(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||uf,s[o])}function Sv(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||df,s[o])}function wv(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||hf,s[o])}function Tv(i){switch(i){case 5126:return ov;case 35664:return av;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return vv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return wv}}var yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,e){i.seq.push(e),i.map[e.id]=e}function Ev(i,e,t){let n=i.name,r=n.length;for(vh.lastIndex=0;;){let s=vh.exec(n),o=vh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Jd(t,c===void 0?new yh(a,i,e):new _h(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new bh(a),Jd(t,d)),t=d}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ev(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Av=37297,Cv=0;function Rv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jd=new qe;function Iv(i){Qe._getMatrix(jd,Qe.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Ps:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Rv(i.getShaderSource(e),o)}else return r}function Pv(i,e){let t=Iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lv(i,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="Cineon";break;case ud:t="ACESFilmic";break;case fd:t="AgX";break;case pd:t="Neutral";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new F;function Dv(){Qe.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function Nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vo(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(kv,Ov)}var Bv=new Map;function Ov(i,e){let t=Ye[e];if(t===void 0){let n=Bv.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mh(t)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(zv,Vv)}function Vv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Gv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Ki:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ki&&(e="ENVMAP_MODE_REFRACTION"),e}function Xv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lo:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function qv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Yv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gv(t),c=Hv(t),h=Wv(t),d=Xv(t),f=qv(t),u=Uv(t),m=Nv(s),v=r.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vo).join(`
`),p.length>0&&(p+=`
`)):(g=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ti?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Pv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),o=Mh(o),o=ef(o,t),o=tf(o,t),a=Mh(a),a=ef(a,t),a=tf(a,t),o=nf(o),a=nf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=S+g+o,y=S+p+a,P=Kd(r,r.VERTEX_SHADER,x),E=Kd(r,r.FRAGMENT_SHADER,y);r.attachShader(v,P),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function I(C){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(P).trim(),k=r.getShaderInfoLog(E).trim(),H=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,P,E);else{let K=Qd(r,P,"vertex"),X=Qd(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+K+`
`+X)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||k==="")&&(V=!1);V&&(C.diagnostics={runnable:H,programLog:N,vertexShader:{log:D,prefix:g},fragmentShader:{log:k,prefix:p}})}r.deleteShader(P),r.deleteShader(E),U=new es(r,v),M=Fv(r,v)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Av)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}var Zv=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};function $v(i,e,t,n,r,s,o){let a=new Ns,l=new Sh,c=new Set,h=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,u=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,_,C,N,D){let k=N.fog,H=D.geometry,V=M.isMeshStandardMaterial?N.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),X=K&&K.mapping===co?K.image.height:null,oe=m[M.type];M.precision!==null&&(u=r.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,le=ae!==void 0?ae.length:0,Ae=0;H.morphAttributes.position!==void 0&&(Ae=1),H.morphAttributes.normal!==void 0&&(Ae=2),H.morphAttributes.color!==void 0&&(Ae=3);let _e,$,ne,ye;if(oe){let et=Fn[oe];_e=et.vertexShader,$=et.fragmentShader}else _e=M.vertexShader,$=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),ye=l.getFragmentShaderID(M);let pe=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ve=D.isInstancedMesh===!0,be=D.isBatchedMesh===!0,Ue=!!M.map,Fe=!!M.matcap,De=!!K,B=!!M.aoMap,ue=!!M.lightMap,J=!!M.bumpMap,ee=!!M.normalMap,j=!!M.displacementMap,G=!!M.emissiveMap,z=!!M.metalnessMap,T=!!M.roughnessMap,b=M.anisotropy>0,O=M.clearcoat>0,w=M.dispersion>0,R=M.iridescence>0,L=M.sheen>0,Z=M.transmission>0,re=b&&!!M.anisotropyMap,de=O&&!!M.clearcoatMap,xe=O&&!!M.clearcoatNormalMap,se=O&&!!M.clearcoatRoughnessMap,me=R&&!!M.iridescenceMap,Re=R&&!!M.iridescenceThicknessMap,Ie=L&&!!M.sheenColorMap,we=L&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,ze=!!M.specularColorMap,Ke=!!M.specularIntensityMap,W=Z&&!!M.transmissionMap,Me=Z&&!!M.thicknessMap,ie=!!M.gradientMap,ce=!!M.alphaMap,Ce=M.alphaTest>0,Te=!!M.alphaHash,We=!!M.extensions,dt=ti;M.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Tt={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:$,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:be,batchingColor:be&&D._colorsTexture!==null,instancing:ve,instancingColor:ve&&D.instanceColor!==null,instancingMorph:ve&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:zi,alphaToCoverage:!!M.alphaToCoverage,map:Ue,matcap:Fe,envMap:De,envMapMode:De&&K.mapping,envMapCubeUVHeight:X,aoMap:B,lightMap:ue,bumpMap:J,normalMap:ee,displacementMap:f&&j,emissiveMap:G,normalMapObjectSpace:ee&&M.normalMapType===vd,normalMapTangentSpace:ee&&M.normalMapType===El,metalnessMap:z,roughnessMap:T,anisotropy:b,anisotropyMap:re,clearcoat:O,clearcoatMap:de,clearcoatNormalMap:xe,clearcoatRoughnessMap:se,dispersion:w,iridescence:R,iridescenceMap:me,iridescenceThicknessMap:Re,sheen:L,sheenColorMap:Ie,sheenRoughnessMap:we,specularMap:Ze,specularColorMap:ze,specularIntensityMap:Ke,transmission:Z,transmissionMap:W,thicknessMap:Me,gradientMap:ie,opaque:M.transparent===!1&&M.blending===Bi&&M.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ce,alphaHash:Te,combine:M.combine,mapUv:Ue&&v(M.map.channel),aoMapUv:B&&v(M.aoMap.channel),lightMapUv:ue&&v(M.lightMap.channel),bumpMapUv:J&&v(M.bumpMap.channel),normalMapUv:ee&&v(M.normalMap.channel),displacementMapUv:j&&v(M.displacementMap.channel),emissiveMapUv:G&&v(M.emissiveMap.channel),metalnessMapUv:z&&v(M.metalnessMap.channel),roughnessMapUv:T&&v(M.roughnessMap.channel),anisotropyMapUv:re&&v(M.anisotropyMap.channel),clearcoatMapUv:de&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(M.sheenRoughnessMap.channel),specularMapUv:Ze&&v(M.specularMap.channel),specularColorMapUv:ze&&v(M.specularColorMap.channel),specularIntensityMapUv:Ke&&v(M.specularIntensityMap.channel),transmissionMapUv:W&&v(M.transmissionMap.channel),thicknessMapUv:Me&&v(M.thicknessMap.channel),alphaMapUv:ce&&v(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Ue||ce),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:he,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ae,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Ue&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===at,decodeVideoTextureEmissive:G&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===at,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bt,flipSided:M.side===At,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:We&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)_.push(C),_.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(S(_,M),x(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function x(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let _=m[M.type],C;if(_){let N=Fn[_];C=Pd.clone(N.uniforms)}else C=M.uniforms;return C}function P(M,_){let C;for(let N=0,D=h.length;N<D;N++){let k=h[N];if(k.cacheKey===_){C=k,++C.usedTimes;break}}return C===void 0&&(C=new Yv(i,_,M,s),h.push(C)),C}function E(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function I(M){l.remove(M)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:U}}function Jv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function of(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,f,u,m,v,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),e++,p}function a(d,f,u,m,v,g){let p=o(d,f,u,m,v,g);u.transmission>0?n.push(p):u.transparent===!0?r.push(p):t.push(p)}function l(d,f,u,m,v,g){let p=o(d,f,u,m,v,g);u.transmission>0?n.unshift(p):u.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||Kv),n.length>1&&n.sort(f||sf),r.length>1&&r.sort(f||sf)}function h(){for(let d=e,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function jv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new of,i.set(n,[o])):r>=s.length?(o=new of,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Oe};break;case"SpotLight":t={position:new F,direction:new F,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ty=0;function ny(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iy(i){let e=new Qv,t=ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let r=new F,s=new ht,o=new ht;function a(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,S=0,x=0,y=0,P=0,E=0,I=0;c.sort(ny);for(let M=0,_=c.length;M<_;M++){let C=c[M],N=C.color,D=C.intensity,k=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*D,d+=N.g*D,f+=N.b*D;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],D);I++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,X=t.get(C);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=H,n.directionalShadowMatrix[u]=C.shadow.matrix,S++}n.directional[u]=V,u++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(N).multiplyScalar(D),V.distance=k,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[v]=V;let K=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,K.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=H,y++}v++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(N).multiplyScalar(D),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let K=C.shadow,X=t.get(C);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=C.shadow.matrix,x++}n.point[m]=V,m++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(D),V.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==u||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==x||U.numSpotShadows!==y||U.numSpotMaps!==P||U.numLightProbes!==I)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,U.directionalLength=u,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=x,U.numSpotShadows=y,U.numSpotMaps=P,U.numLightProbes=I,n.version=ty++)}function l(c,h){let d=0,f=0,u=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let x=c[p];if(x.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(x.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),u++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function af(i){let e=new iy(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ry(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new af(i),e.set(r,[a])):s>=o.length?(a=new af(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`;function ay(i,e,t){let n=new Vr,r=new fe,s=new fe,o=new ot,a=new Ea({depthPacking:xd}),l=new Aa,c={},h=t.maxTextureSize,d={[Kn]:At,[At]:Kn,[bt]:bt},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:sy,fragmentShader:oy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(E,I,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ei),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==Dn&&this.type===Dn,k=p===Dn&&this.type!==Dn;for(let H=0,V=E.length;H<V;H++){let K=E[H],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let oe=X.getFrameExtents();if(r.multiply(oe),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/oe.x),r.x=s.x*oe.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/oe.y),r.y=s.y*oe.y,X.mapSize.y=s.y)),X.map===null||D===!0||k===!0){let le=this.type!==Dn?{minFilter:on,magFilter:on}:{};X.map!==null&&X.map.dispose(),X.map=new an(r.x,r.y,le),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ae=X.getViewportCount();for(let le=0;le<ae;le++){let Ae=X.getViewport(le);o.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),N.viewport(o),X.updateMatrices(K,le),n=X.getFrustum(),y(I,U,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===Dn&&S(X,U),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,C)};function S(E,I){let U=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new an(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,U,f,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,U,u,v,null)}function x(E,I,U,M){let _=null,C=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)_=C;else if(_=U.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let N=_.uuid,D=I.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let H=k[D];H===void 0&&(H=_.clone(),k[D]=H,I.addEventListener("dispose",P)),_=H}if(_.visible=I.visible,_.wireframe=I.wireframe,M===Dn?_.side=I.shadowSide!==null?I.shadowSide:I.side:_.side=I.shadowSide!==null?I.shadowSide:d[I.side],_.alphaMap=I.alphaMap,_.alphaTest=I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=U}return _}function y(E,I,U,M,_){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Dn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let D=e.update(E),k=E.material;if(Array.isArray(k)){let H=D.groups;for(let V=0,K=H.length;V<K;V++){let X=H[V],oe=k[X.materialIndex];if(oe&&oe.visible){let ae=x(E,oe,M,_);E.onBeforeShadow(i,E,I,U,D,ae,X),i.renderBufferDirect(U,null,D,ae,E,X),E.onAfterShadow(i,E,I,U,D,ae,X)}}}else if(k.visible){let H=x(E,k,M,_);E.onBeforeShadow(i,E,I,U,D,H,null),i.renderBufferDirect(U,null,D,H,E,null),E.onAfterShadow(i,E,I,U,D,H,null)}}let N=E.children;for(let D=0,k=N.length;D<k;D++)y(N[D],I,U,M,_)}function P(E){E.target.removeEventListener("dispose",P);for(let U in c){let M=c[U],_=E.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var ly={[Ba]:Oa,[za]:Ha,[Va]:Wa,[Oi]:Ga,[Oa]:Ba,[Ha]:za,[Wa]:Va,[Ga]:Oi};function cy(i,e){function t(){let W=!1,Me=new ot,ie=null,ce=new ot(0,0,0,0);return{setMask:function(Ce){ie!==Ce&&!W&&(i.colorMask(Ce,Ce,Ce,Ce),ie=Ce)},setLocked:function(Ce){W=Ce},setClear:function(Ce,Te,We,dt,Tt){Tt===!0&&(Ce*=dt,Te*=dt,We*=dt),Me.set(Ce,Te,We,dt),ce.equals(Me)===!1&&(i.clearColor(Ce,Te,We,dt),ce.copy(Me))},reset:function(){W=!1,ie=null,ce.set(-1,0,0,0)}}}function n(){let W=!1,Me=!1,ie=null,ce=null,Ce=null;return{setReversed:function(Te){if(Me!==Te){let We=e.get("EXT_clip_control");Te?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Me=Te;let dt=Ce;Ce=null,this.setClear(dt)}},getReversed:function(){return Me},setTest:function(Te){Te?pe(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(Te){ie!==Te&&!W&&(i.depthMask(Te),ie=Te)},setFunc:function(Te){if(Me&&(Te=ly[Te]),ce!==Te){switch(Te){case Ba:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Te}},setLocked:function(Te){W=Te},setClear:function(Te){Ce!==Te&&(Me&&(Te=1-Te),i.clearDepth(Te),Ce=Te)},reset:function(){W=!1,ie=null,ce=null,Ce=null,Me=!1}}}function r(){let W=!1,Me=null,ie=null,ce=null,Ce=null,Te=null,We=null,dt=null,Tt=null;return{setTest:function(et){W||(et?pe(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(et){Me!==et&&!W&&(i.stencilMask(et),Me=et)},setFunc:function(et,Bt,Yt){(ie!==et||ce!==Bt||Ce!==Yt)&&(i.stencilFunc(et,Bt,Yt),ie=et,ce=Bt,Ce=Yt)},setOp:function(et,Bt,Yt){(Te!==et||We!==Bt||dt!==Yt)&&(i.stencilOp(et,Bt,Yt),Te=et,We=Bt,dt=Yt)},setLocked:function(et){W=et},setClear:function(et){Tt!==et&&(i.clearStencil(et),Tt=et)},reset:function(){W=!1,Me=null,ie=null,ce=null,Ce=null,Te=null,We=null,dt=null,Tt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,S=null,x=null,y=null,P=null,E=null,I=new Oe(0,0,0),U=0,M=!1,_=null,C=null,N=null,D=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=K>=2);let oe=null,ae={},le=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),_e=new ot().fromArray(le),$=new ot().fromArray(Ae);function ne(W,Me,ie,ce){let Ce=new Uint8Array(4),Te=i.createTexture();i.bindTexture(W,Te),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ie;We++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Me+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Te}let ye={};ye[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(Oi),J(!1),ee(Gc),pe(i.CULL_FACE),B(ei);function pe(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function he(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function ve(W,Me){return d[W]!==Me?(i.bindFramebuffer(W,Me),d[W]=Me,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Me),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function be(W,Me){let ie=u,ce=!1;if(W){ie=f.get(Me),ie===void 0&&(ie=[],f.set(Me,ie));let Ce=W.textures;if(ie.length!==Ce.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,We=Ce.length;Te<We;Te++)ie[Te]=i.COLOR_ATTACHMENT0+Te;ie.length=Ce.length,ce=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ie)}function Ue(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let Fe={[gi]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};Fe[Xu]=i.MIN,Fe[qu]=i.MAX;let De={[Yu]:i.ZERO,[Zu]:i.ONE,[$u]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function B(W,Me,ie,ce,Ce,Te,We,dt,Tt,et){if(W===ei){v===!0&&(he(i.BLEND),v=!1);return}if(v===!1&&(pe(i.BLEND),v=!0),W!==Gu){if(W!==g||et!==M){if((p!==gi||y!==gi)&&(i.blendEquation(i.FUNC_ADD),p=gi,y=gi),et)switch(W){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}S=null,x=null,P=null,E=null,I.set(0,0,0),U=0,g=W,M=et}return}Ce=Ce||Me,Te=Te||ie,We=We||ce,(Me!==p||Ce!==y)&&(i.blendEquationSeparate(Fe[Me],Fe[Ce]),p=Me,y=Ce),(ie!==S||ce!==x||Te!==P||We!==E)&&(i.blendFuncSeparate(De[ie],De[ce],De[Te],De[We]),S=ie,x=ce,P=Te,E=We),(dt.equals(I)===!1||Tt!==U)&&(i.blendColor(dt.r,dt.g,dt.b,Tt),I.copy(dt),U=Tt),g=W,M=!1}function ue(W,Me){W.side===bt?he(i.CULL_FACE):pe(i.CULL_FACE);let ie=W.side===At;Me&&(ie=!ie),J(ie),W.blending===Bi&&W.transparent===!1?B(ei):B(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let ce=W.stencilWrite;a.setTest(ce),ce&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),G(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(W){_!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),_=W)}function ee(W){W!==Ou?(pe(i.CULL_FACE),W!==C&&(W===Gc?i.cullFace(i.BACK):W===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),C=W}function j(W){W!==N&&(V&&i.lineWidth(W),N=W)}function G(W,Me,ie){W?(pe(i.POLYGON_OFFSET_FILL),(D!==Me||k!==ie)&&(i.polygonOffset(Me,ie),D=Me,k=ie)):he(i.POLYGON_OFFSET_FILL)}function z(W){W?pe(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function T(W){W===void 0&&(W=i.TEXTURE0+H-1),oe!==W&&(i.activeTexture(W),oe=W)}function b(W,Me,ie){ie===void 0&&(oe===null?ie=i.TEXTURE0+H-1:ie=oe);let ce=ae[ie];ce===void 0&&(ce={type:void 0,texture:void 0},ae[ie]=ce),(ce.type!==W||ce.texture!==Me)&&(oe!==ie&&(i.activeTexture(ie),oe=ie),i.bindTexture(W,Me||ye[W]),ce.type=W,ce.texture=Me)}function O(){let W=ae[oe];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function L(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function se(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(W){_e.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),_e.copy(W))}function we(W){$.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),$.copy(W))}function Ze(W,Me){let ie=c.get(Me);ie===void 0&&(ie=new WeakMap,c.set(Me,ie));let ce=ie.get(W);ce===void 0&&(ce=i.getUniformBlockIndex(Me,W.name),ie.set(W,ce))}function ze(W,Me){let ce=c.get(Me).get(W);l.get(Me)!==ce&&(i.uniformBlockBinding(Me,ce,W.__bindingPointIndex),l.set(Me,ce))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,ae={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,S=null,x=null,y=null,P=null,E=null,I=new Oe(0,0,0),U=0,M=!1,_=null,C=null,N=null,D=null,k=null,_e.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:he,bindFramebuffer:ve,drawBuffers:be,useProgram:Ue,setBlending:B,setMaterial:ue,setFlipSided:J,setCullFace:ee,setLineWidth:j,setPolygonOffset:G,setScissorTest:z,activeTexture:T,bindTexture:b,unbindTexture:O,compressedTexImage2D:w,compressedTexImage3D:R,texImage2D:me,texImage3D:Re,updateUBOMapping:Ze,uniformBlockBinding:ze,texStorage2D:xe,texStorage3D:se,texSubImage2D:L,texSubImage3D:Z,compressedTexSubImage2D:re,compressedTexSubImage3D:de,scissor:Ie,viewport:we,reset:Ke}}function hy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,b){return u?new OffscreenCanvas(T,b):kr("canvas")}function v(T,b,O){let w=1,R=z(T);if((R.width>O||R.height>O)&&(w=O/Math.max(R.width,R.height)),w<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let L=Math.floor(w*R.width),Z=Math.floor(w*R.height);d===void 0&&(d=m(L,Z));let re=b?m(L,Z):d;return re.width=L,re.height=Z,re.getContext("2d").drawImage(T,0,0,L,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+L+"x"+Z+")."),re}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,b,O,w,R=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let L=b;if(b===i.RED&&(O===i.FLOAT&&(L=i.R32F),O===i.HALF_FLOAT&&(L=i.R16F),O===i.UNSIGNED_BYTE&&(L=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.R8UI),O===i.UNSIGNED_SHORT&&(L=i.R16UI),O===i.UNSIGNED_INT&&(L=i.R32UI),O===i.BYTE&&(L=i.R8I),O===i.SHORT&&(L=i.R16I),O===i.INT&&(L=i.R32I)),b===i.RG&&(O===i.FLOAT&&(L=i.RG32F),O===i.HALF_FLOAT&&(L=i.RG16F),O===i.UNSIGNED_BYTE&&(L=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.RG8UI),O===i.UNSIGNED_SHORT&&(L=i.RG16UI),O===i.UNSIGNED_INT&&(L=i.RG32UI),O===i.BYTE&&(L=i.RG8I),O===i.SHORT&&(L=i.RG16I),O===i.INT&&(L=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.RGB8UI),O===i.UNSIGNED_SHORT&&(L=i.RGB16UI),O===i.UNSIGNED_INT&&(L=i.RGB32UI),O===i.BYTE&&(L=i.RGB8I),O===i.SHORT&&(L=i.RGB16I),O===i.INT&&(L=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),O===i.UNSIGNED_INT&&(L=i.RGBA32UI),O===i.BYTE&&(L=i.RGBA8I),O===i.SHORT&&(L=i.RGBA16I),O===i.INT&&(L=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),b===i.RGBA){let Z=R?Ps:Qe.getTransfer(w);O===i.FLOAT&&(L=i.RGBA32F),O===i.HALF_FLOAT&&(L=i.RGBA16F),O===i.UNSIGNED_BYTE&&(L=Z===at?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&e.get("EXT_color_buffer_float"),L}function y(T,b){let O;return T?b===null||b===Mi||b===Jr?O=i.DEPTH24_STENCIL8:b===Nn?O=i.DEPTH32F_STENCIL8:b===Zr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===Jr?O=i.DEPTH_COMPONENT24:b===Nn?O=i.DEPTH_COMPONENT32F:b===Zr&&(O=i.DEPTH_COMPONENT16),O}function P(T,b){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==on&&T.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function E(T){let b=T.target;b.removeEventListener("dispose",E),U(b),b.isVideoTexture&&h.delete(b)}function I(T){let b=T.target;b.removeEventListener("dispose",I),_(b)}function U(T){let b=n.get(T);if(b.__webglInit===void 0)return;let O=T.source,w=f.get(O);if(w){let R=w[b.__cacheKey];R.usedTimes--,R.usedTimes===0&&M(T),Object.keys(w).length===0&&f.delete(O)}n.remove(T)}function M(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let O=T.source,w=f.get(O);delete w[b.__cacheKey],o.memory.textures--}function _(T){let b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(b.__webglFramebuffer[w]))for(let R=0;R<b.__webglFramebuffer[w].length;R++)i.deleteFramebuffer(b.__webglFramebuffer[w][R]);else i.deleteFramebuffer(b.__webglFramebuffer[w]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[w])}else{if(Array.isArray(b.__webglFramebuffer))for(let w=0;w<b.__webglFramebuffer.length;w++)i.deleteFramebuffer(b.__webglFramebuffer[w]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let w=0;w<b.__webglColorRenderbuffer.length;w++)b.__webglColorRenderbuffer[w]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[w]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=T.textures;for(let w=0,R=O.length;w<R;w++){let L=n.get(O[w]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),o.memory.textures--),n.remove(O[w])}n.remove(T)}let C=0;function N(){C=0}function D(){let T=C;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),C+=1,T}function k(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function H(T,b){let O=n.get(T);if(T.isVideoTexture&&j(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let w=T.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,T,b);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function V(T,b){let O=n.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function K(T,b){let O=n.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,b);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function X(T,b){let O=n.get(T);if(T.version>0&&O.__version!==T.version){ne(O,T,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}let oe={[Rn]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},ae={[on]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},le={[yd]:i.NEVER,[Td]:i.ALWAYS,[_d]:i.LESS,[ih]:i.LEQUAL,[bd]:i.EQUAL,[wd]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function Ae(T,b){if(b.type===Nn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===bn||b.magFilter===Ya||b.magFilter===ho||b.magFilter===bi||b.minFilter===bn||b.minFilter===Ya||b.minFilter===ho||b.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ae[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ae[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==ho&&b.minFilter!==bi||b.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _e(T,b){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",E));let w=b.source,R=f.get(w);R===void 0&&(R={},f.set(w,R));let L=k(b);if(L!==T.__cacheKey){R[L]===void 0&&(R[L]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),R[L].usedTimes++;let Z=R[T.__cacheKey];Z!==void 0&&(R[T.__cacheKey].usedTimes--,Z.usedTimes===0&&M(b)),T.__cacheKey=L,T.__webglTexture=R[L].texture}return O}function $(T,b,O){let w=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(w=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(w=i.TEXTURE_3D);let R=_e(T,b),L=b.source;t.bindTexture(w,T.__webglTexture,i.TEXTURE0+O);let Z=n.get(L);if(L.version!==Z.__version||R===!0){t.activeTexture(i.TEXTURE0+O);let re=Qe.getPrimaries(Qe.workingColorSpace),de=b.colorSpace===ni?null:Qe.getPrimaries(b.colorSpace),xe=b.colorSpace===ni||re===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let se=v(b.image,!1,r.maxTextureSize);se=G(b,se);let me=s.convert(b.format,b.colorSpace),Re=s.convert(b.type),Ie=x(b.internalFormat,me,Re,b.colorSpace,b.isVideoTexture);Ae(w,b);let we,Ze=b.mipmaps,ze=b.isVideoTexture!==!0,Ke=Z.__version===void 0||R===!0,W=L.dataReady,Me=P(b,se);if(b.isDepthTexture)Ie=y(b.format===Kr,b.type),Ke&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Ie,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,me,Re,null));else if(b.isDataTexture)if(Ze.length>0){ze&&Ke&&t.texStorage2D(i.TEXTURE_2D,Me,Ie,Ze[0].width,Ze[0].height);for(let ie=0,ce=Ze.length;ie<ce;ie++)we=Ze[ie],ze?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,we.width,we.height,me,Re,we.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,we.width,we.height,0,me,Re,we.data);b.generateMipmaps=!1}else ze?(Ke&&t.texStorage2D(i.TEXTURE_2D,Me,Ie,se.width,se.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,me,Re,se.data)):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,me,Re,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ze&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ie,Ze[0].width,Ze[0].height,se.depth);for(let ie=0,ce=Ze.length;ie<ce;ie++)if(we=Ze[ie],b.format!==dn)if(me!==null)if(ze){if(W)if(b.layerUpdates.size>0){let Ce=dh(we.width,we.height,b.format,b.type);for(let Te of b.layerUpdates){let We=we.data.subarray(Te*Ce/we.data.BYTES_PER_ELEMENT,(Te+1)*Ce/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Te,we.width,we.height,1,me,We)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,we.width,we.height,se.depth,me,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,we.width,we.height,se.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,we.width,we.height,se.depth,me,Re,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,we.width,we.height,se.depth,0,me,Re,we.data)}else{ze&&Ke&&t.texStorage2D(i.TEXTURE_2D,Me,Ie,Ze[0].width,Ze[0].height);for(let ie=0,ce=Ze.length;ie<ce;ie++)we=Ze[ie],b.format!==dn?me!==null?ze?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,we.width,we.height,me,we.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ie,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,we.width,we.height,me,Re,we.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,we.width,we.height,0,me,Re,we.data)}else if(b.isDataArrayTexture)if(ze){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ie,se.width,se.height,se.depth),W)if(b.layerUpdates.size>0){let ie=dh(se.width,se.height,b.format,b.type);for(let ce of b.layerUpdates){let Ce=se.data.subarray(ce*ie/se.data.BYTES_PER_ELEMENT,(ce+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,se.width,se.height,1,me,Re,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,Re,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,me,Re,se.data);else if(b.isData3DTexture)ze?(Ke&&t.texStorage3D(i.TEXTURE_3D,Me,Ie,se.width,se.height,se.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,Re,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,me,Re,se.data);else if(b.isFramebufferTexture){if(Ke)if(ze)t.texStorage2D(i.TEXTURE_2D,Me,Ie,se.width,se.height);else{let ie=se.width,ce=se.height;for(let Ce=0;Ce<Me;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ie,ie,ce,0,me,Re,null),ie>>=1,ce>>=1}}else if(Ze.length>0){if(ze&&Ke){let ie=z(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Me,Ie,ie.width,ie.height)}for(let ie=0,ce=Ze.length;ie<ce;ie++)we=Ze[ie],ze?W&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,me,Re,we):t.texImage2D(i.TEXTURE_2D,ie,Ie,me,Re,we);b.generateMipmaps=!1}else if(ze){if(Ke){let ie=z(se);t.texStorage2D(i.TEXTURE_2D,Me,Ie,ie.width,ie.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Re,se)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,Re,se);g(b)&&p(w),Z.__version=L.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ne(T,b,O){if(b.image.length!==6)return;let w=_e(T,b),R=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let L=n.get(R);if(R.version!==L.__version||w===!0){t.activeTexture(i.TEXTURE0+O);let Z=Qe.getPrimaries(Qe.workingColorSpace),re=b.colorSpace===ni?null:Qe.getPrimaries(b.colorSpace),de=b.colorSpace===ni||Z===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let xe=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,me=[];for(let ce=0;ce<6;ce++)!xe&&!se?me[ce]=v(b.image[ce],!0,r.maxCubemapSize):me[ce]=se?b.image[ce].image:b.image[ce],me[ce]=G(b,me[ce]);let Re=me[0],Ie=s.convert(b.format,b.colorSpace),we=s.convert(b.type),Ze=x(b.internalFormat,Ie,we,b.colorSpace),ze=b.isVideoTexture!==!0,Ke=L.__version===void 0||w===!0,W=R.dataReady,Me=P(b,Re);Ae(i.TEXTURE_CUBE_MAP,b);let ie;if(xe){ze&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ze,Re.width,Re.height);for(let ce=0;ce<6;ce++){ie=me[ce].mipmaps;for(let Ce=0;Ce<ie.length;Ce++){let Te=ie[Ce];b.format!==dn?Ie!==null?ze?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,Te.width,Te.height,Ie,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,Ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,0,0,Te.width,Te.height,Ie,we,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce,Ze,Te.width,Te.height,0,Ie,we,Te.data)}}}else{if(ie=b.mipmaps,ze&&Ke){ie.length>0&&Me++;let ce=z(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ze,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(se){ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,me[ce].width,me[ce].height,Ie,we,me[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ze,me[ce].width,me[ce].height,0,Ie,we,me[ce].data);for(let Ce=0;Ce<ie.length;Ce++){let We=ie[Ce].image[ce].image;ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,We.width,We.height,Ie,we,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,Ze,We.width,We.height,0,Ie,we,We.data)}}else{ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ie,we,me[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ze,Ie,we,me[ce]);for(let Ce=0;Ce<ie.length;Ce++){let Te=ie[Ce];ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,0,0,Ie,we,Te.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce+1,Ze,Ie,we,Te.image[ce])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),L.__version=R.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ye(T,b,O,w,R,L){let Z=s.convert(O.format,O.colorSpace),re=s.convert(O.type),de=x(O.internalFormat,Z,re,O.colorSpace),xe=n.get(b),se=n.get(O);if(se.__renderTarget=b,!xe.__hasExternalTextures){let me=Math.max(1,b.width>>L),Re=Math.max(1,b.height>>L);R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?t.texImage3D(R,L,de,me,Re,b.depth,0,Z,re,null):t.texImage2D(R,L,de,me,Re,0,Z,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ee(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,w,R,se.__webglTexture,0,J(b)):(R===i.TEXTURE_2D||R>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,w,R,se.__webglTexture,L),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(T,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let w=b.depthTexture,R=w&&w.isDepthTexture?w.type:null,L=y(b.stencilBuffer,R),Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=J(b);ee(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,L,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,L,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,L,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,T)}else{let w=b.textures;for(let R=0;R<w.length;R++){let L=w[R],Z=s.convert(L.format,L.colorSpace),re=s.convert(L.type),de=x(L.internalFormat,Z,re,L.colorSpace),xe=J(b);O&&ee(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,de,b.width,b.height):ee(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,de,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,de,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let w=n.get(b.depthTexture);w.__renderTarget=b,(!w.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);let R=w.__webglTexture,L=J(b);if(b.depthTexture.format===Nr)ee(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0);else if(b.depthTexture.format===Kr)ee(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0);else throw new Error("Unknown depthTexture format")}function ve(T){let b=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let w=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),w){let R=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,w.removeEventListener("dispose",R)};w.addEventListener("dispose",R),b.__depthDisposeCallback=R}b.__boundDepthTexture=w}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");he(b.__webglFramebuffer,T)}else if(O){b.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[w]),b.__webglDepthbuffer[w]===void 0)b.__webglDepthbuffer[w]=i.createRenderbuffer(),pe(b.__webglDepthbuffer[w],T,!1);else{let R=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=b.__webglDepthbuffer[w];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,L)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pe(b.__webglDepthbuffer,T,!1);else{let w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,w,i.RENDERBUFFER,R)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(T,b,O){let w=n.get(T);b!==void 0&&ye(w.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ve(T)}function Ue(T){let b=T.texture,O=n.get(T),w=n.get(b);T.addEventListener("dispose",I);let R=T.textures,L=T.isWebGLCubeRenderTarget===!0,Z=R.length>1;if(Z||(w.__webglTexture===void 0&&(w.__webglTexture=i.createTexture()),w.__version=b.version,o.memory.textures++),L){O.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[re]=[];for(let de=0;de<b.mipmaps.length;de++)O.__webglFramebuffer[re][de]=i.createFramebuffer()}else O.__webglFramebuffer[re]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)O.__webglFramebuffer[re]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Z)for(let re=0,de=R.length;re<de;re++){let xe=n.get(R[re]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ee(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let re=0;re<R.length;re++){let de=R[re];O.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let xe=s.convert(de.format,de.colorSpace),se=s.convert(de.type),me=x(de.internalFormat,xe,se,de.colorSpace,T.isXRRenderTarget===!0),Re=J(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,O.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ye(O.__webglFramebuffer[re][de],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,de);else ye(O.__webglFramebuffer[re],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Z){for(let re=0,de=R.length;re<de;re++){let xe=R[re],se=n.get(xe);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Ae(i.TEXTURE_2D,xe),ye(O.__webglFramebuffer,T,xe,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),g(xe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,w.__webglTexture),Ae(re,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ye(O.__webglFramebuffer[de],T,b,i.COLOR_ATTACHMENT0,re,de);else ye(O.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,re,0);g(b)&&p(re),t.unbindTexture()}T.depthBuffer&&ve(T)}function Fe(T){let b=T.textures;for(let O=0,w=b.length;O<w;O++){let R=b[O];if(g(R)){let L=S(T),Z=n.get(R).__webglTexture;t.bindTexture(L,Z),p(L),t.unbindTexture()}}}let De=[],B=[];function ue(T){if(T.samples>0){if(ee(T)===!1){let b=T.textures,O=T.width,w=T.height,R=i.COLOR_BUFFER_BIT,L=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(T),re=b.length>1;if(re)for(let de=0;de<b.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let de=0;de<b.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(R|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(R|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[de]);let xe=n.get(b[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,O,w,0,0,O,w,R,i.NEAREST),l===!0&&(De.length=0,B.length=0,De.push(i.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.resolveDepthBuffer===!1&&(De.push(L),B.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let de=0;de<b.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Z.__webglColorRenderbuffer[de]);let xe=n.get(b[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function J(T){return Math.min(r.maxSamples,T.samples)}function ee(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function j(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function G(T,b){let O=T.colorSpace,w=T.format,R=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==zi&&O!==ni&&(Qe.getTransfer(O)===at?(w!==dn||R!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function z(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=be,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ee}function uy(i,e){function t(n,r=ni){let s,o=Qe.getTransfer(r);if(n===Un)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===dn)return i.RGBA;if(n===jc)return i.LUMINANCE;if(n===Qc)return i.LUMINANCE_ALPHA;if(n===Nr)return i.DEPTH_COMPONENT;if(n===Kr)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===th)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===sl||n===ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rl||n===sl)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ol)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===al)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===bl||n===Ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===go)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===Sl||n===wl||n===Tl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===go)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Vt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,v=new Th,g=t.getContextAttributes(),p=null,S=null,x=[],y=[],P=new fe,E=null,I=new It;I.viewport=new ot;let U=new It;U.viewport=new ot;let M=[I,U],_=new ka,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=x[$];return ne===void 0&&(ne=new Or,x[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=x[$];return ne===void 0&&(ne=new Or,x[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=x[$];return ne===void 0&&(ne=new Or,x[$]=ne),ne.getHandSpace()};function D($){let ne=y.indexOf($.inputSource);if(ne===-1)return;let ye=x[ne];ye!==void 0&&(ye.update($.inputSource,$.frame,c||o),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",H);for(let $=0;$<x.length;$++){let ne=y[$];ne!==null&&(y[$]=null,x[$].disconnect(ne))}C=null,N=null,v.reset(),e.setRenderTarget(p),u=null,f=null,d=null,r=null,S=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",k),r.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,pe=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?Kr:Nr,pe=g.stencil?Jr:Mi);let ve={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new an(f.textureWidth,f.textureHeight,{format:dn,type:Un,depthTexture:new Vs(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new an(u.framebufferWidth,u.framebufferHeight,{format:dn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H($){for(let ne=0;ne<$.removed.length;ne++){let ye=$.removed[ne],pe=y.indexOf(ye);pe>=0&&(y[pe]=null,x[pe].disconnect(ye))}for(let ne=0;ne<$.added.length;ne++){let ye=$.added[ne],pe=y.indexOf(ye);if(pe===-1){for(let ve=0;ve<x.length;ve++)if(ve>=y.length){y.push(ye),pe=ve;break}else if(y[ve]===null){y[ve]=ye,pe=ve;break}if(pe===-1)break}let he=x[pe];he&&he.connect(ye)}}let V=new F,K=new F;function X($,ne,ye){V.setFromMatrixPosition(ne.matrixWorld),K.setFromMatrixPosition(ye.matrixWorld);let pe=V.distanceTo(K),he=ne.projectionMatrix.elements,ve=ye.projectionMatrix.elements,be=he[14]/(he[10]-1),Ue=he[14]/(he[10]+1),Fe=(he[9]+1)/he[5],De=(he[9]-1)/he[5],B=(he[8]-1)/he[0],ue=(ve[8]+1)/ve[0],J=be*B,ee=be*ue,j=pe/(-B+ue),G=j*-B;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(G),$.translateZ(j),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),he[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let z=be+j,T=Ue+j,b=J-G,O=ee+(pe-G),w=Fe*Ue/T*z,R=De*Ue/T*z;$.projectionMatrix.makePerspective(b,O,w,R,z,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function oe($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ne=$.near,ye=$.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),_.near=U.near=I.near=ne,_.far=U.far=I.far=ye,(C!==_.near||N!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,N=_.far),I.layers.mask=$.layers.mask|2,U.layers.mask=$.layers.mask|4,_.layers.mask=I.layers.mask|U.layers.mask;let pe=$.parent,he=_.cameras;oe(_,pe);for(let ve=0;ve<he.length;ve++)oe(he[ve],pe);he.length===2?X(_,I,U):_.projectionMatrix.copy(I.projectionMatrix),ae($,_,pe)};function ae($,ne,ye){ye===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let le=null;function Ae($,ne){if(h=ne.getViewerPose(c||o),m=ne,h!==null){let ye=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let pe=!1;ye.length!==_.cameras.length&&(_.cameras.length=0,pe=!0);for(let be=0;be<ye.length;be++){let Ue=ye[be],Fe=null;if(u!==null)Fe=u.getViewport(Ue);else{let B=d.getViewSubImage(f,Ue);Fe=B.viewport,be===0&&(e.setRenderTargetTextures(S,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(S))}let De=M[be];De===void 0&&(De=new It,De.layers.enable(be),De.viewport=new ot,M[be]=De),De.matrix.fromArray(Ue.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ue.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),be===0&&(_.matrix.copy(De.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),pe===!0&&_.cameras.push(De)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){let be=d.getDepthInformation(ye[0]);be&&be.isValid&&be.texture&&v.init(e,be,r.renderState)}}for(let ye=0;ye<x.length;ye++){let pe=y[ye],he=x[ye];pe!==null&&he!==void 0&&he.update(pe,ne,c||o)}le&&le($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let _e=new lf;_e.setAnimationLoop(Ae),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},er=new cn,py=new ht;function my(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,lh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,S,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===At&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===At&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),x=S.envMap,y=S.envMapRotation;x&&(g.envMap.value=x,er.copy(y),er.x*=-1,er.y*=-1,er.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(er)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===At&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function gy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){let y=x.program;n.uniformBlockBinding(S,y)}function c(S,x){let y=r[S.id];y===void 0&&(m(S),y=h(S),r[S.id]=y,S.addEventListener("dispose",g));let P=x.program;n.updateUBOMapping(S,P);let E=e.render.frame;s[S.id]!==E&&(f(S),s[S.id]=E)}function h(S){let x=d();S.__bindingPointIndex=x;let y=i.createBuffer(),P=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let x=r[S.id],y=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,I=y.length;E<I;E++){let U=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,_=U.length;M<_;M++){let C=U[M];if(u(C,E,M,P)===!0){let N=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],k=0;for(let H=0;H<D.length;H++){let V=D[H],K=v(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,N+k,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,x,y,P){let E=S.value,I=x+"_"+y;if(P[I]===void 0)return typeof E=="number"||typeof E=="boolean"?P[I]=E:P[I]=E.clone(),!0;{let U=P[I];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return P[I]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function m(S){let x=S.uniforms,y=0,P=16;for(let I=0,U=x.length;I<U;I++){let M=Array.isArray(x[I])?x[I]:[x[I]];for(let _=0,C=M.length;_<C;_++){let N=M[_],D=Array.isArray(N.value)?N.value:[N.value];for(let k=0,H=D.length;k<H;k++){let V=D[k],K=v(V),X=y%P,oe=X%K.boundary,ae=X+oe;y+=oe,ae!==0&&P-ae<K.storage&&(y+=P-ae),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=K.storage}}}let E=y%P;return E>0&&(y+=P-E),S.__size=y,S.__cache={},this}function v(S){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function g(S){let x=S.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ts=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1;this._outputColorSpace=ct;let E=0,I=0,U=null,M=-1,_=null,C=new ot,N=new ot,D=null,k=new Oe(0),H=0,V=t.width,K=t.height,X=1,oe=null,ae=null,le=new ot(0,0,V,K),Ae=new ot(0,0,V,K),_e=!1,$=new Vr,ne=!1,ye=!1,pe=new ht,he=new ht,ve=new F,be=new ot,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function De(){return U===null?X:1}let B=n;function ue(A,q){return t.getContext(A,q)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Te,!1),B===null){let q="webgl2";if(B=ue(q,A),B===null)throw ue(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let J,ee,j,G,z,T,b,O,w,R,L,Z,re,de,xe,se,me,Re,Ie,we,Ze,ze,Ke,W;function Me(){J=new Ux(B),J.init(),ze=new uy(B,J),ee=new Ax(B,J,e,ze),j=new cy(B,J),ee.reverseDepthBuffer&&f&&j.buffers.depth.setReversed(!0),G=new kx(B),z=new Jv,T=new hy(B,J,j,z,ee,ze,G),b=new Rx(y),O=new Dx(y),w=new Hm(B),Ke=new Tx(B,w),R=new Nx(B,w,G,Ke),L=new Ox(B,R,w,G),Ie=new Bx(B,ee,T),se=new Cx(z),Z=new $v(y,b,O,J,ee,Ke,se),re=new my(y,z),de=new jv,xe=new ry(J),Re=new wx(y,b,O,j,L,u,l),me=new ay(y,L,ee),W=new gy(B,G,ee,j),we=new Ex(B,J,G),Ze=new Fx(B,J,G),G.programs=Z.programs,y.capabilities=ee,y.extensions=J,y.properties=z,y.renderLists=de,y.shadowMap=me,y.state=j,y.info=G}Me();let ie=new Eh(y,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=J.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=J.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(V,K,!1))},this.getSize=function(A){return A.set(V,K)},this.setSize=function(A,q,Q=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,K=q,t.width=Math.floor(A*X),t.height=Math.floor(q*X),Q===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(V*X,K*X).floor()},this.setDrawingBufferSize=function(A,q,Q){V=A,K=q,X=Q,t.width=Math.floor(A*Q),t.height=Math.floor(q*Q),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(le)},this.setViewport=function(A,q,Q,te){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,q,Q,te),j.viewport(C.copy(le).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy(Ae)},this.setScissor=function(A,q,Q,te){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,q,Q,te),j.scissor(N.copy(Ae).multiplyScalar(X).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(A){j.setScissorTest(_e=A)},this.setOpaqueSort=function(A){oe=A},this.setTransparentSort=function(A){ae=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,Q=!0){let te=0;if(A){let Y=!1;if(U!==null){let ge=U.texture.format;Y=ge===Qa||ge===ja||ge===Ka}if(Y){let ge=U.texture.type,Ee=ge===Un||ge===Mi||ge===Zr||ge===Jr||ge===$a||ge===Ja,Pe=Re.getClearColor(),Le=Re.getClearAlpha(),Ge=Pe.r,Ve=Pe.g,ke=Pe.b;Ee?(m[0]=Ge,m[1]=Ve,m[2]=ke,m[3]=Le,B.clearBufferuiv(B.COLOR,0,m)):(v[0]=Ge,v[1]=Ve,v[2]=ke,v[3]=Le,B.clearBufferiv(B.COLOR,0,v))}else te|=B.COLOR_BUFFER_BIT}q&&(te|=B.DEPTH_BUFFER_BIT),Q&&(te|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Re.dispose(),de.dispose(),xe.dispose(),z.dispose(),b.dispose(),O.dispose(),L.dispose(),Ke.dispose(),W.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",iu),ie.removeEventListener("sessionend",ru),Pi.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=G.autoReset,q=me.enabled,Q=me.autoUpdate,te=me.needsUpdate,Y=me.type;Me(),G.autoReset=A,me.enabled=q,me.autoUpdate=Q,me.needsUpdate=te,me.type=Y}function Te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){let q=A.target;q.removeEventListener("dispose",We),dt(q)}function dt(A){Tt(A),z.remove(A)}function Tt(A){let q=z.get(A).programs;q!==void 0&&(q.forEach(function(Q){Z.releaseProgram(Q)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,Q,te,Y,ge){q===null&&(q=Ue);let Ee=Y.isMesh&&Y.matrixWorld.determinant()<0,Pe=pp(A,q,Q,te,Y);j.setMaterial(te,Ee);let Le=Q.index,Ge=1;if(te.wireframe===!0){if(Le=R.getWireframeAttribute(Q),Le===void 0)return;Ge=2}let Ve=Q.drawRange,ke=Q.attributes.position,je=Ve.start*Ge,nt=(Ve.start+Ve.count)*Ge;ge!==null&&(je=Math.max(je,ge.start*Ge),nt=Math.min(nt,(ge.start+ge.count)*Ge)),Le!==null?(je=Math.max(je,0),nt=Math.min(nt,Le.count)):ke!=null&&(je=Math.max(je,0),nt=Math.min(nt,ke.count));let yt=nt-je;if(yt<0||yt===1/0)return;Ke.setup(Y,te,Pe,Q,Le);let vt,tt=we;if(Le!==null&&(vt=w.get(Le),tt=Ze,tt.setIndex(vt)),Y.isMesh)te.wireframe===!0?(j.setLineWidth(te.wireframeLinewidth*De()),tt.setMode(B.LINES)):tt.setMode(B.TRIANGLES);else if(Y.isLine){let Be=te.linewidth;Be===void 0&&(Be=1),j.setLineWidth(Be*De()),Y.isLineSegments?tt.setMode(B.LINES):Y.isLineLoop?tt.setMode(B.LINE_LOOP):tt.setMode(B.LINE_STRIP)}else Y.isPoints?tt.setMode(B.POINTS):Y.isSprite&&tt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))tt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Be=Y._multiDrawStarts,Rt=Y._multiDrawCounts,it=Y._multiDrawCount,gn=Le?w.get(Le).bytesPerElement:1,mr=z.get(te).currentProgram.getUniforms();for(let Zt=0;Zt<it;Zt++)mr.setValue(B,"_gl_DrawID",Zt),tt.render(Be[Zt]/gn,Rt[Zt])}else if(Y.isInstancedMesh)tt.renderInstances(je,yt,Y.count);else if(Q.isInstancedBufferGeometry){let Be=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Rt=Math.min(Q.instanceCount,Be);tt.renderInstances(je,yt,Rt)}else tt.render(je,yt)};function et(A,q,Q){A.transparent===!0&&A.side===bt&&A.forceSinglePass===!1?(A.side=At,A.needsUpdate=!0,Bo(A,q,Q),A.side=Kn,A.needsUpdate=!0,Bo(A,q,Q),A.side=bt):Bo(A,q,Q)}this.compile=function(A,q,Q=null){Q===null&&(Q=A),p=xe.get(Q),p.init(q),x.push(p),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),A!==Q&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let te=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ge=Y.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){let Pe=ge[Ee];et(Pe,Q,Y),te.add(Pe)}else et(ge,Q,Y),te.add(ge)}),p=x.pop(),te},this.compileAsync=function(A,q,Q=null){let te=this.compile(A,q,Q);return new Promise(Y=>{function ge(){if(te.forEach(function(Ee){z.get(Ee).currentProgram.isReady()&&te.delete(Ee)}),te.size===0){Y(A);return}setTimeout(ge,10)}J.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Bt=null;function Yt(A){Bt&&Bt(A)}function iu(){Pi.stop()}function ru(){Pi.start()}let Pi=new lf;Pi.setAnimationLoop(Yt),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(A){Bt=A,ie.setAnimationLoop(A),A===null?Pi.stop():Pi.start()},ie.addEventListener("sessionstart",iu),ie.addEventListener("sessionend",ru),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(q),q=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,q,U),p=xe.get(A,x.length),p.init(q),x.push(p),he.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$.setFromProjectionMatrix(he),ye=this.localClippingEnabled,ne=se.init(this.clippingPlanes,ye),g=de.get(A,S.length),g.init(),S.push(g),ie.enabled===!0&&ie.isPresenting===!0){let ge=y.xr.getDepthSensingMesh();ge!==null&&nc(ge,q,-1/0,y.sortObjects)}nc(A,q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(oe,ae),Fe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Fe&&Re.addToRenderList(g,A),this.info.render.frame++,ne===!0&&se.beginShadows();let Q=p.state.shadowsArray;me.render(Q,A,q),ne===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,Y=g.transmissive;if(p.setupLights(),q.isArrayCamera){let ge=q.cameras;if(Y.length>0)for(let Ee=0,Pe=ge.length;Ee<Pe;Ee++){let Le=ge[Ee];ou(te,Y,A,Le)}Fe&&Re.render(A);for(let Ee=0,Pe=ge.length;Ee<Pe;Ee++){let Le=ge[Ee];su(g,A,Le,Le.viewport)}}else Y.length>0&&ou(te,Y,A,q),Fe&&Re.render(A),su(g,A,q);U!==null&&I===0&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(y,A,q),Ke.resetDefaultState(),M=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],ne===!0&&se.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function nc(A,q,Q,te){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){te&&be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);let Ee=L.update(A),Pe=A.material;Pe.visible&&g.push(A,Ee,Pe,Q,be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){let Ee=L.update(A),Pe=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),be.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),be.copy(Ee.boundingSphere.center)),be.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(Pe)){let Le=Ee.groups;for(let Ge=0,Ve=Le.length;Ge<Ve;Ge++){let ke=Le[Ge],je=Pe[ke.materialIndex];je&&je.visible&&g.push(A,Ee,je,Q,be.z,ke)}}else Pe.visible&&g.push(A,Ee,Pe,Q,be.z,null)}}let ge=A.children;for(let Ee=0,Pe=ge.length;Ee<Pe;Ee++)nc(ge[Ee],q,Q,te)}function su(A,q,Q,te){let Y=A.opaque,ge=A.transmissive,Ee=A.transparent;p.setupLightsView(Q),ne===!0&&se.setGlobalState(y.clippingPlanes,Q),te&&j.viewport(C.copy(te)),Y.length>0&&ko(Y,q,Q),ge.length>0&&ko(ge,q,Q),Ee.length>0&&ko(Ee,q,Q),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ou(A,q,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new an(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?$r:Un,minFilter:bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ge=p.state.transmissionRenderTarget[te.id],Ee=te.viewport||C;ge.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);let Pe=y.getRenderTarget();y.setRenderTarget(ge),y.getClearColor(k),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Fe&&Re.render(Q);let Le=y.toneMapping;y.toneMapping=ti;let Ge=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),ne===!0&&se.setGlobalState(y.clippingPlanes,te),ko(A,Q,te),T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ke=0,je=q.length;ke<je;ke++){let nt=q[ke],yt=nt.object,vt=nt.geometry,tt=nt.material,Be=nt.group;if(tt.side===bt&&yt.layers.test(te.layers)){let Rt=tt.side;tt.side=At,tt.needsUpdate=!0,au(yt,Q,te,vt,tt,Be),tt.side=Rt,tt.needsUpdate=!0,Ve=!0}}Ve===!0&&(T.updateMultisampleRenderTarget(ge),T.updateRenderTargetMipmap(ge))}y.setRenderTarget(Pe),y.setClearColor(k,H),Ge!==void 0&&(te.viewport=Ge),y.toneMapping=Le}function ko(A,q,Q){let te=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ge=A.length;Y<ge;Y++){let Ee=A[Y],Pe=Ee.object,Le=Ee.geometry,Ge=Ee.group,Ve=Ee.material;Ve.allowOverride===!0&&te!==null&&(Ve=te),Pe.layers.test(Q.layers)&&au(Pe,q,Q,Le,Ve,Ge)}}function au(A,q,Q,te,Y,ge){A.onBeforeRender(y,q,Q,te,Y,ge),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(y,q,Q,te,A,ge),Y.transparent===!0&&Y.side===bt&&Y.forceSinglePass===!1?(Y.side=At,Y.needsUpdate=!0,y.renderBufferDirect(Q,q,te,Y,A,ge),Y.side=Kn,Y.needsUpdate=!0,y.renderBufferDirect(Q,q,te,Y,A,ge),Y.side=bt):y.renderBufferDirect(Q,q,te,Y,A,ge),A.onAfterRender(y,q,Q,te,Y,ge)}function Bo(A,q,Q){q.isScene!==!0&&(q=Ue);let te=z.get(A),Y=p.state.lights,ge=p.state.shadowsArray,Ee=Y.state.version,Pe=Z.getParameters(A,Y.state,ge,q,Q),Le=Z.getProgramCacheKey(Pe),Ge=te.programs;te.environment=A.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(A.isMeshStandardMaterial?O:b).get(A.envMap||te.environment),te.envMapRotation=te.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",We),Ge=new Map,te.programs=Ge);let Ve=Ge.get(Le);if(Ve!==void 0){if(te.currentProgram===Ve&&te.lightsStateVersion===Ee)return cu(A,Pe),Ve}else Pe.uniforms=Z.getUniforms(A),A.onBeforeCompile(Pe,y),Ve=Z.acquireProgram(Pe,Le),Ge.set(Le,Ve),te.uniforms=Pe.uniforms;let ke=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=se.uniform),cu(A,Pe),te.needsLights=gp(A),te.lightsStateVersion=Ee,te.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.directionalShadowMap.value=Y.state.directionalShadowMap,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotShadowMap.value=Y.state.spotShadowMap,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMap.value=Y.state.pointShadowMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=Ve,te.uniformsList=null,Ve}function lu(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=es.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function cu(A,q){let Q=z.get(A);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function pp(A,q,Q,te,Y){q.isScene!==!0&&(q=Ue),T.resetTextureUnits();let ge=q.fog,Ee=te.isMeshStandardMaterial?q.environment:null,Pe=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:zi,Le=(te.isMeshStandardMaterial?O:b).get(te.envMap||Ee),Ge=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ve=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ke=!!Q.morphAttributes.position,je=!!Q.morphAttributes.normal,nt=!!Q.morphAttributes.color,yt=ti;te.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(yt=y.toneMapping);let vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,tt=vt!==void 0?vt.length:0,Be=z.get(te),Rt=p.state.lights;if(ne===!0&&(ye===!0||A!==_)){let Ot=A===_&&te.id===M;se.setState(te,A,Ot)}let it=!1;te.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Rt.state.version||Be.outputColorSpace!==Pe||Y.isBatchedMesh&&Be.batching===!1||!Y.isBatchedMesh&&Be.batching===!0||Y.isBatchedMesh&&Be.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Be.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Be.instancing===!1||!Y.isInstancedMesh&&Be.instancing===!0||Y.isSkinnedMesh&&Be.skinning===!1||!Y.isSkinnedMesh&&Be.skinning===!0||Y.isInstancedMesh&&Be.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Be.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Be.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Be.instancingMorph===!1&&Y.morphTexture!==null||Be.envMap!==Le||te.fog===!0&&Be.fog!==ge||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==se.numPlanes||Be.numIntersection!==se.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==Ve||Be.morphTargets!==ke||Be.morphNormals!==je||Be.morphColors!==nt||Be.toneMapping!==yt||Be.morphTargetsCount!==tt)&&(it=!0):(it=!0,Be.__version=te.version);let gn=Be.currentProgram;it===!0&&(gn=Bo(te,q,Y));let mr=!1,Zt=!1,gs=!1,ft=gn.getUniforms(),nn=Be.uniforms;if(j.useProgram(gn.program)&&(mr=!0,Zt=!0,gs=!0),te.id!==M&&(M=te.id,Zt=!0),mr||_!==A){j.buffers.depth.getReversed()?(pe.copy(A.projectionMatrix),Cd(pe),Rd(pe),ft.setValue(B,"projectionMatrix",pe)):ft.setValue(B,"projectionMatrix",A.projectionMatrix),ft.setValue(B,"viewMatrix",A.matrixWorldInverse);let Xt=ft.map.cameraPosition;Xt!==void 0&&Xt.setValue(B,ve.setFromMatrixPosition(A.matrixWorld)),ee.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&ft.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Zt=!0,gs=!0)}if(Y.isSkinnedMesh){ft.setOptional(B,Y,"bindMatrix"),ft.setOptional(B,Y,"bindMatrixInverse");let Ot=Y.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),ft.setValue(B,"boneTexture",Ot.boneTexture,T))}Y.isBatchedMesh&&(ft.setOptional(B,Y,"batchingTexture"),ft.setValue(B,"batchingTexture",Y._matricesTexture,T),ft.setOptional(B,Y,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",Y._indirectTexture,T),ft.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",Y._colorsTexture,T));let rn=Q.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Ie.update(Y,Q,gn),(Zt||Be.receiveShadow!==Y.receiveShadow)&&(Be.receiveShadow=Y.receiveShadow,ft.setValue(B,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(nn.envMap.value=Le,nn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&q.environment!==null&&(nn.envMapIntensity.value=q.environmentIntensity),Zt&&(ft.setValue(B,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&mp(nn,gs),ge&&te.fog===!0&&re.refreshFogUniforms(nn,ge),re.refreshMaterialUniforms(nn,te,X,K,p.state.transmissionRenderTarget[A.id]),es.upload(B,lu(Be),nn,T)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(es.upload(B,lu(Be),nn,T),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&ft.setValue(B,"center",Y.center),ft.setValue(B,"modelViewMatrix",Y.modelViewMatrix),ft.setValue(B,"normalMatrix",Y.normalMatrix),ft.setValue(B,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Ot=te.uniformsGroups;for(let Xt=0,ic=Ot.length;Xt<ic;Xt++){let Li=Ot[Xt];W.update(Li,gn),W.bind(Li,gn)}}return gn}function mp(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function gp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,q,Q){let te=z.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),z.get(A.texture).__webglTexture=q,z.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let Q=z.get(A);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0};let xp=B.createFramebuffer();this.setRenderTarget=function(A,q=0,Q=0){U=A,E=q,I=Q;let te=!0,Y=null,ge=!1,Ee=!1;if(A){let Le=z.get(A);if(Le.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(B.FRAMEBUFFER,null),te=!1;else if(Le.__webglFramebuffer===void 0)T.setupRenderTarget(A);else if(Le.__hasExternalTextures)T.rebindTextures(A,z.get(A.texture).__webglTexture,z.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(Le.__boundDepthTexture!==ke){if(ke!==null&&z.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);let Ve=z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[q])?Y=Ve[q][Q]:Y=Ve[q],ge=!0):A.samples>0&&T.useMultisampledRTT(A)===!1?Y=z.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?Y=Ve[Q]:Y=Ve,C.copy(A.viewport),N.copy(A.scissor),D=A.scissorTest}else C.copy(le).multiplyScalar(X).floor(),N.copy(Ae).multiplyScalar(X).floor(),D=_e;if(Q!==0&&(Y=xp),j.bindFramebuffer(B.FRAMEBUFFER,Y)&&te&&j.drawBuffers(A,Y),j.viewport(C),j.scissor(N),j.setScissorTest(D),ge){let Le=z.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,Q)}else if(Ee){let Le=z.get(A.texture),Ge=q;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.__webglTexture,Q,Ge)}else if(A!==null&&Q!==0){let Le=z.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Le.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(A,q,Q,te,Y,ge,Ee){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){j.bindFramebuffer(B.FRAMEBUFFER,Pe);try{let Le=A.texture,Ge=Le.format,Ve=Le.type;if(!ee.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-te&&Q>=0&&Q<=A.height-Y&&B.readPixels(q,Q,te,Y,ze.convert(Ge),ze.convert(Ve),ge)}finally{let Le=U!==null?z.get(U).__webglFramebuffer:null;j.bindFramebuffer(B.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,q,Q,te,Y,ge,Ee){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(q>=0&&q<=A.width-te&&Q>=0&&Q<=A.height-Y){j.bindFramebuffer(B.FRAMEBUFFER,Pe);let Le=A.texture,Ge=Le.format,Ve=Le.type;if(!ee.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(q,Q,te,Y,ze.convert(Ge),ze.convert(Ve),0);let je=U!==null?z.get(U).__webglFramebuffer:null;j.bindFramebuffer(B.FRAMEBUFFER,je);let nt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ad(B,nt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.deleteBuffer(ke),B.deleteSync(nt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,Q=0){let te=Math.pow(2,-Q),Y=Math.floor(A.image.width*te),ge=Math.floor(A.image.height*te),Ee=q!==null?q.x:0,Pe=q!==null?q.y:0;T.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ee,Pe,Y,ge),j.unbindTexture()};let vp=B.createFramebuffer(),yp=B.createFramebuffer();this.copyTextureToTexture=function(A,q,Q=null,te=null,Y=0,ge=null){ge===null&&(Y!==0?(xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=Y,Y=0):ge=0);let Ee,Pe,Le,Ge,Ve,ke,je,nt,yt,vt=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(Q!==null)Ee=Q.max.x-Q.min.x,Pe=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,Ve=Q.min.y,ke=Q.isBox3?Q.min.z:0;else{let rn=Math.pow(2,-Y);Ee=Math.floor(vt.width*rn),Pe=Math.floor(vt.height*rn),A.isDataArrayTexture?Le=vt.depth:A.isData3DTexture?Le=Math.floor(vt.depth*rn):Le=1,Ge=0,Ve=0,ke=0}te!==null?(je=te.x,nt=te.y,yt=te.z):(je=0,nt=0,yt=0);let tt=ze.convert(q.format),Be=ze.convert(q.type),Rt;q.isData3DTexture?(T.setTexture3D(q,0),Rt=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(T.setTexture2DArray(q,0),Rt=B.TEXTURE_2D_ARRAY):(T.setTexture2D(q,0),Rt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let it=B.getParameter(B.UNPACK_ROW_LENGTH),gn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),mr=B.getParameter(B.UNPACK_SKIP_PIXELS),Zt=B.getParameter(B.UNPACK_SKIP_ROWS),gs=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,vt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ve),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ke);let ft=A.isDataArrayTexture||A.isData3DTexture,nn=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let rn=z.get(A),Ot=z.get(q),Xt=z.get(rn.__renderTarget),ic=z.get(Ot.__renderTarget);j.bindFramebuffer(B.READ_FRAMEBUFFER,Xt.__webglFramebuffer),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,ic.__webglFramebuffer);for(let Li=0;Li<Le;Li++)ft&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,z.get(A).__webglTexture,Y,ke+Li),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,z.get(q).__webglTexture,ge,yt+Li)),B.blitFramebuffer(Ge,Ve,Ee,Pe,je,nt,Ee,Pe,B.DEPTH_BUFFER_BIT,B.NEAREST);j.bindFramebuffer(B.READ_FRAMEBUFFER,null),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||z.has(A)){let rn=z.get(A),Ot=z.get(q);j.bindFramebuffer(B.READ_FRAMEBUFFER,vp),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,yp);for(let Xt=0;Xt<Le;Xt++)ft?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,Y,ke+Xt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,Y),nn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,ge,yt+Xt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,ge),Y!==0?B.blitFramebuffer(Ge,Ve,Ee,Pe,je,nt,Ee,Pe,B.COLOR_BUFFER_BIT,B.NEAREST):nn?B.copyTexSubImage3D(Rt,ge,je,nt,yt+Xt,Ge,Ve,Ee,Pe):B.copyTexSubImage2D(Rt,ge,je,nt,Ge,Ve,Ee,Pe);j.bindFramebuffer(B.READ_FRAMEBUFFER,null),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else nn?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Rt,ge,je,nt,yt,Ee,Pe,Le,tt,Be,vt.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,ge,je,nt,yt,Ee,Pe,Le,tt,vt.data):B.texSubImage3D(Rt,ge,je,nt,yt,Ee,Pe,Le,tt,Be,vt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,je,nt,Ee,Pe,tt,Be,vt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,je,nt,vt.width,vt.height,tt,vt.data):B.texSubImage2D(B.TEXTURE_2D,ge,je,nt,Ee,Pe,tt,Be,vt);B.pixelStorei(B.UNPACK_ROW_LENGTH,it),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,mr),B.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,gs),ge===0&&q.generateMipmaps&&B.generateMipmap(Rt),j.unbindTexture()},this.copyTextureToTexture3D=function(A,q,Q=null,te=null,Y=0){return xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,q,Q,te,Y)},this.initRenderTarget=function(A){z.get(A).__webglFramebuffer===void 0&&T.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){E=0,I=0,U=null,j.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var is=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],Nl={value:0},rr=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];is.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(i=>i.split(" ").map(e=>e.split(",").map(Number))));function xy(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=e.createImageData(1024,1024),n=77;function r(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new Pn(i);return s.wrapS=s.wrapT=Rn,s.anisotropy=4,s}var gf={value:xy()},xf={value:0};function ri(i,e=0){return new Gt({side:bt,uniforms:{age:xf,tint:{value:new Oe(i)},sun:Nl,mode:{value:e},wear:gf},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var Bn=ri(12237238),Rh=ri(16052713),vy=ri(4407364),Fl=ri(2631207,1),ii=ri(12699598),_o=ri(16119284),yy=ri(5657684),mt=new Kt;function wi(i,e,t=0,n=0,r=0){let s=new rt(i,e);return s.position.set(t,n,r),mt.add(s),s}function _y(i,e,t){wi(new io(new Wr(i.map(n=>new F(...n))),i.length*5,e,7,!1),t)}function vf(i,e,t,n,r,s){wi(new hn(n,r,9,52),s,i,e,t)}function by(i,e,t,n,r,s,o){wi(new Ln(1,32,16),o,i,e,t).scale.set(n,r,s)}var My=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],Sy=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]],Ih=[];for(let i of[-1,1])for(let e=0;e<7;e++){let t=[];for(let r=0;r<4;r++)for(let[s,o]of[[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]){let[a,l]=My[r+s],[c,h]=Sy[e+o];t.push(a,c*l,h*i*l)}let n=new lt;n.setAttribute("position",new He(t,3)),n.computeVertexNormals(),Ih.push(wi(n,[_o,ii,_o,yy,_o,ii,_o][e]))}_o.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("vec3 N=",`float ridge=p.x< -1.55?1.-.03*(p.x+2.39)/.84:p.x<3.58?.97-.35*(p.x+1.55)/5.13:p.x<4.34?.62-.19*(p.x-3.58)/.76:.43*(5.-p.x)/.66;
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(.32*ridge-abs(p.y)<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`)};var Ll=mt.children.length;function Ph(i,e,t=0,n=0,r=!1){let s=new Zs(i.map(([a,l])=>new fe(l,a)),80),o=wi(s,e,t,0,n);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}Ph([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],Fl);var yf=[];for(let i=0;i<=880;i++){let e=i/880,t=-4.4+e*1.87,n=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(n*3.7);yf.push(t+s*.135,o*Math.cos(n),o*Math.sin(n))}}function _f(i,e,t){let n=new lt,r=[];for(let s=e;s<i.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);n.setAttribute("position",new He(i,3)),n.setIndex(r),n.computeVertexNormals(),wi(n,t)}_f(yf,11,Fl);for(let i of[-4.395,-2.536])Ph([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],Bn,i);var bo=mt.children.length,bf=i=>-2.37+.205*i*i,Mf=i=>.096+.134*Math.exp(-i*i*3.1)+.038*Math.pow(i/1.58,12),Sf=[];for(let i=-90;i<=90;i++){let e=i*1.58/90,t=Mf(e),n=Math.min(1,(90-Math.abs(i))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Sf.push(bf(e)+t*o(Math.cos(s))*n,e,(t*.62+.048)*o(Math.sin(s))*n)}}_f(Sf,49,Bn);for(let i of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let n=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[bf(n+o)+s,n+o,i*(Mf(n+o)*.62+.048)]);_y(r,.005,vy)}var Dl=mt.children.length;Ph([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],Bn,-4.7,0,!0);var Ul=document.createElement("canvas");Ul.width=Ul.height=512;var Lh=new Pn(Ul);Lh.colorSpace=ct;for(let i of[-1,1]){vf(-4.7,0,.22*i,.219,.013,Rh);let e=wi(new $s(.209,64),new pt({map:Lh}),-4.7,0,.232*i);e.rotation.y=i===1?0:Math.PI,e.rotation.z=.53*i}var kn=mt.children.slice(),ir=ri(14854744),Ch=ri(7480350,1),ff=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],pf=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],wy=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],mf=kn[bo].geometry.attributes.position.array.slice(),Ty=Ih.map(i=>i.geometry.attributes.position.array.slice());function rs(i,e,t="",n=0,r=[1,1,1,1],s=0){xf.value=n;let[o,a,l,c=1]=r,h=s===3,d=!s||h;for(;mt.children.length>kn.length;){let v=mt.children.at(-1);mt.remove(v),v.geometry.dispose()}for(let[v,g]of kn.entries())g.visible=d,g.userData.slot=v<Ll?0:v<bo?2:v<Dl?1:3;if(Fl.uniforms.tint.value.set(ff[(d?l:a)-1]),Bn.uniforms.tint.value.set(pf[a-1]),ir.uniforms.tint.value.set(pf[(d?c:l)-1]),Ch.uniforms.tint.value.set(ff[l-1]),d){let v=h?-1.36:0;Ih.forEach((x,y)=>{let P=x.geometry.attributes.position,E=Ty[y];for(let I=0;I<P.count;I++){let U=E[I*3],M=(U+2.39)/7.39,_=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][o-1],C=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][o-1],N=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][o-1];P.setXYZ(I,U,E[I*3+1]*(_+N*M*M)+C*M*M,E[I*3+2])}P.needsUpdate=!0,x.geometry.computeVertexNormals(),x.geometry.computeBoundingSphere(),x.scale.set(h?.81:1,h?1.36:1,1),x.position.x=h?.93:0});let g=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][a-1],p=kn[bo],S=p.geometry.attributes.position;for(let x=0;x<S.count;x++){let y=mf[x*3+1];S.setX(x,mf[x*3]+.205*y*y*(g-1))}S.needsUpdate=!0,p.geometry.computeVertexNormals(),p.geometry.computeBoundingSphere();for(let x of kn.slice(bo,Dl))x.visible=x===p||a===1,x.position.x=-v,x.scale.y=(h?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][a-1];for(let x of kn.slice(Ll,bo))x===kn[Ll]||x===kn[Ll+1]?(x.scale.x=h?1.21:1,x.position.x=h?1.9:0):(x.userData.home??=x.position.x,x.position.x=x.userData.home+(h?x.userData.home<-3?1:1.36:0));for(let x of kn.slice(Dl))x.position.x=h?-3.7:-4.7,x.scale.y=.94+c*.06,x.material=x===kn[Dl]?ir:x.material;for(let x=1;x<=l%4;x++){let y=(h?-2.3:-3.43)+(x-(l%4+1)/2)*.28;vf(y,0,0,.2,.018,Rh),mt.children.at(-1).rotation.y=1.57,mt.children.at(-1).userData.slot=2}if(a>1)for(let x of[-1,1])by(-2.37+.51*g-v,x*p.scale.y*1.56,0,.15,.13,.14,ir),mt.children.at(-1).userData.slot=1}else Ey(s,o,a,l);ii.uniforms.tint.value.set([wy[o-1],6583689,11971220][i]),ii.uniforms.mode.value=[0,2,3][i];let f=Ul.getContext("2d");f.drawImage(gf.value.image,0,0,512,512);let u=f.createLinearGradient(0,0,300,510);u.addColorStop(0,"#09090bed"),u.addColorStop(.47,"#413c36e0"),u.addColorStop(1,"#100f0ef2"),f.fillStyle=u,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let v=1;v<r[3];v++)f.beginPath(),f.arc(256,256,235-v*6,0,7),f.stroke();f.translate(256,t?193:256);let m=t?3.24:4.48;f.scale(m,m),f.beginPath(),is[e].forEach(([v,g])=>f.lineTo(v-50,g-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),Lh.needsUpdate=!0}rr.push("Delta","Lozenge","Gate");is.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function Ey(i,e,t,n){let r=i===2,s=r?2.24:3.94;function o(d,f,u,m,v,g=0){let p=wi(d,f,u,m,g);return p.userData.slot=v,p}function a(d,f,u,m,v=1){let g=o(new Ht(f,f,u,32),m,d,0,v);return g.rotation.z=1.571,g}function l(d,f,u,m,v=0,g=0){return o(new no(u,1),m,d,f,v,g)}function c(d,f,u,m=0){let v=new Xr(d.map(([g,p])=>new fe(g,p)));return o(new to(v,{depth:.14,bevelThickness:.07,bevelSize:.062,bevelSegments:3}),f,0,0,u,m-.07)}let h=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,h,s+4.82,Fl),a(-4.79,h+.055,.27,Bn);for(let d=0;d<t+1;d++)a(-4.38+d*.29,h+.018,.056,Bn);for(let d of[-1.76,s-.18])a(d,h+.065,.21,Bn);if(r){let d=.35+e%5*.08;if(c([[2,0],[2.69,d],[3.42,d*.81],[4.89,0],[3.42,-d*.81],[2.69,-d]],ii,0),c([[2.2,0],[2.87,d*.28],[4.37,0],[2.87,-d*.28]],Bn,0,.126),e>5)for(let u of[-1,1])c([[2.26,0],[2.08,u*.91],[2.7,u*.59]],ii,0);let f=.86+.13*n;c([[1.95,-.1],[1.19,-.1],[1.13,-f],[1.51,-f+.34],[1.94,-f-.06]],Ch,2),l(1.56,-.57,.18,ir,2,.144)}else{for(let d=0;d<7+n;d++){let f=a(-1.39+d*.165,h+.035,.149,Ch,2);f.rotation.z+=.07}for(let d of[-1.52,-1.39+(7+n)*.165])a(d,h+.07,.1,ir,2);if(i===1){let d=1.1+.14*((e-1)%5);for(let f of e>5?[1,-1]:[1]){let u=[[3.07,0],[4.13,0],[4.35,d*.62],[4.86,d],[4.3,d+.19],[3.52,d+.28],[2.59,d],[2.19,d-.23],[3.04,d-.48],[3.32,.49]];c(u.map(([m,v])=>[m,v*f]),ii,0),c([[4.58,d],[3.52,d+.15],[2.61,d-.11],[3.55,d-.04]].map(([m,v])=>[m,v*f]),Rh,0,.133)}a(3.63,.325,1.13,Bn,0),l(3.62,0,.24,ir,0,.29)}else{l(3.46,0,.83,ii).scale.x=1.35;for(let d=0;d<e+4;d++){let f=c([[2.44,.18],[2.72,.95],[3.57,e>5?1.35:.99],[4.16,.92],[4.48,.2]],d%2?ii:Bn,0);f.rotation.x=d*Math.PI*2/(e+4)}l(4.59,0,.32,ir)}}}var yo=new Map;function wf(i,e,t,n=-1){let r=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,n]);if(yo.has(r))return yo.get(r);let s=n===-2;rs(t.f||0,t.m??16,t.initials,t.wear||0,s?t.parts.map(x=>x||1):t.parts,t.type),mt.position.set(0,0,0),mt.scale.setScalar(1),mt.rotation.set(s?0:.18,0,n<0?-.48:n===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),mt.updateMatrixWorld(!0);let o=new ln;for(let x of mt.children)n>=0&&x.userData.slot!==n&&(x.visible=!1),x.visible&&o.expandByObject(x),s&&!t.parts[x.userData.slot]&&(x.visible=!1);let a=o.getCenter(new F),l=o.getSize(new F),c=s?1280:224,h=s?720:128,d=Math.max(l.x/c,l.y/h)*.59,f=new _i(-c*d,c*d,h*d,-h*d,.1,120);f.position.set(a.x,a.y,50);let u=new an(c,h,{samples:2});u.texture.colorSpace=ct;let m=new Uint8Array(c*h*4);i.setRenderTarget(u),i.render(e,f),i.readRenderTargetPixels(u,0,0,c,h,m),i.setRenderTarget(null),u.dispose();let v=document.createElement("canvas");v.width=c,v.height=h;let g=v.getContext("2d"),p=g.createImageData(c,h);for(let x=0;x<h;x++)p.data.set(m.subarray(x*c*4,(x+1)*c*4),(h-x-1)*c*4);if(s)for(let x=0;x<p.data.length;x+=4)p.data[x]=228,p.data[x+1]=201,p.data[x+2]=148;g.putImageData(p,0,0);let S=v.toDataURL();return yo.size>260&&yo.clear(),yo.set(r,S),S}var On=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Dh=i=>On.filter(e=>i>=e.skill).length-1,Ay=[["Last Crossing","Captain Mara",2,"My brother retires from the river guard at dusk. Give him something to remember the water by.","He turned it over twice to find your mark. I told him whose it was."],["The Watch Bell","Warden Nera",1,"Mara sent me. Our bell keeper has stood the night watch for forty winters. I want a piece as dark as his sky.","He wants your sign sketched into the watch book. A little immortality for you both."],["First Light","Quartermaster Iven",0,"The river guard speaks well of you. Give our standard bearer something as bright as the first frost.","I have written your name in the garrison ledger. The next order is yours."],["Tide Line","Quartermaster Iven",2,"Another favor. The fleet is coming home. Can you capture the color of mist on the estuary?","The admiral asked where she might find you. Expect a letter under blue wax."],["A Quiet Sea","Admiral Sella",1,"I saw your work on the quay. I need a gift for a friend who sailed by starlight.","Your work will cross the sea tonight. I have kept an impression of your seal."],["The Winter Hall","Guildmaster Roan",0,"The admiral has nominated you for our winter exhibition. Send a piece that will catch the light of a hundred candles.","Three patrons asked for your address. One wore the royal livery."],["The Orchard","Lady Enid",2,"I saw your work at the guild. I want the soft gray of the orchard where my sister and I played.","My sister knew the place at once. She will take it to court in spring."],["Vigil","Royal Steward",1,"The king noticed your mark at supper. His household requests a piece in the colors of the midnight vigil.","His Majesty kept the case open long after the household retired."],["The King\u2019s Oath","King Edric",0,"A river captain told me where your story began. Bring me a piece bright enough for the oath hall. Let it bear your sign.","I have seen this sign in the watch book. Now it stands beside my name in the royal register."],["Salt and Silver","Harbormaster Fen",0,"The lighthouse keepers pooled their wages for a retirement gift. Could you give it the shine of their beacon?","The old keeper held it up to the lamp. For a moment there were two lights in the tower."],["The Reed Beds","Captain Mara",2,"My brother sent his thanks. Now my daughter takes the river oath. Can you echo the gray reeds of her childhood?","She asked to see both marks side by side. She wants to learn your trade one day."],["The Long Road","Envoy Merel",1,"I leave by moonrise. A dark blue finish would suit the colors of the northern court.","The border lord knew your shop by reputation. He asked for a letter of introduction."],["The Mirror Hall","Chancellor Orren",0,"We have rebuilt the hall after the floods. Give us something that reflects the silver of the windows.","The townsfolk voted to put your work at the entrance."],["Morning Ferry","Ferryman Asa",2,"They say you take orders from common folk too. My father wants a keepsake the color of the river fog.","He kept making excuses to show the passengers. Nobody minded the delay."],["The Eclipse","Lady Enid",1,"A gift for the astronomer who taught me the names of the stars. Something deep as the night between them.","She sent me a chart of the heavens with a little sketch of your seal in the margin."],["Snowfall","Guildmaster Roan",0,"The apprentices are studying reflections this winter. Show them how bright a piece can be.","One young smith stayed until closing time to sketch it. I remember you doing the same."]];function Uh(i,e,t=!1){let n=i<8?i:e>=15&&!t?8:9+(i-8-Number(t))%7,[r,s,o,a,l]=Ay[n];return{title:r,client:s,finish:o,brief:a,reply:l,fee:15+Dh(e)*10}}function Tf(i,e){let t=Uh(i.count,i.skill,i.royal);if(!i.signature)throw Error("Choose a signature first");let n=t.fee+(t.finish===i.finish?5:0),r=e?2:1,s={...i.signature,f:i.finish,title:t.title,client:t.client,paid:n,gain:r};return{...i,royal:i.royal||t.client==="King Edric",skill:i.skill+r,silver:i.silver+n,count:i.count+1,finish:0,archive:[s,...i.archive]}}var en=["Rough","Common","Fine","Masterwork"],ss=[.65,1,1.4,2],Cy=[100,30,70,10,50],Ef=(i,e)=>Cy[i]+(e-1)*15,Nh=(i,e)=>[10,7,9,6,8][i]*(1+(e-1)/4),sr=(i,e,t)=>Math.round([85,31,65,19,47][i]*(1+(e-1)*.65)*ss[t]),Fh=(i,e)=>i<e?0:Math.min(3,1+Math.floor((i-e)/25));function fn(i,e,t=Math.random()){let n=Fh(i,e);return{normal:n,q:Math.max(0,Math.min(3,n+(t<.1?-1:t>=.9?1:0))),target:e}}function zn(i){return en.map((e,t)=>i.filter(n=>n===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function kl(i){return'<div class="assay"><b>'+i+'</b><div><i style="height:'+i/1.8+'%"></i><em style="bottom:'+i/1.8+'%"></em></div><small>Skill</small></div>'}function Af(i){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(i)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function si(i){return i.lots??=Array.from({length:11},()=>[]),[...i.stock,...i.shift?.goods||[0,0]].forEach((t,n)=>{let r=i.lots[n];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),i.lots}function Ti(i,e,t,n){si(i)[e].fill(n,-t)}function Cf(i,e,t,n){let r=si(i)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+ss[o]*n,0))}var Pt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],Wt=["Sword","Axe","Polearm","Dagger","Mace"],Vn=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],kh=["Plain","Reed","Hart","Gilded","Royal"],or=[...kh,"Ash","Willow","Raven","Ember","Regent"],Ei=i=>(i-1)%5+1;function os(i){for(;i.parts.length<Vn.length;)i.parts.push(Vn[i.parts.length].map(()=>[1]));return i}var Rf=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function as(){return{day:1,stamina:100,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Vn.map(i=>i.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var Bl=i=>25+i.end*25,Je=i=>Math.min(Bl(i),Math.floor(i.xp/10)),Bh=i=>2+Math.floor(Je(i)/15)-i.end,ar=i=>i.practice>0&&Je(i)>=5,lr=i=>i.assistant?Math.floor(i.helperXP/10):Je(i),Ol=i=>i.assistant?i.energy:i.stamina,Mo=(i,e)=>lr(i)>=125?e/2:e;function cr(i,e,t,n=!1){if(i.assistant&&!n)return i.energy<e?"":(i.energy-=e,i.helperXP+=t,"Mira +"+t+" XP");if(i.stamina<e)return"";let r=Math.min(Bl(i)*10-i.xp,Math.round(t*(1+i.end*.1)));return i.stamina-=e,i.xp+=r,"+"+r+" Smithing XP"}function Oh(i){let e=lr(i);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function If(i,e){let[[t,n],[r,s],o]=Oh(i)[e];if(lr(i)<o||i.stock[t]<n||e&&!i.stock[1])return"";let a=cr(i,Mo(i,10),10+e*2);return a?(i.stock[t]-=n,i.stock[r]+=s,e&&i.stock[1]--,e===7&&i.stock[3]++,a+" \xB7 +"+s+" "+Pt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function hr(i,e){let[t]=i.items.splice(e,1);return(t===i.equipped||t.id&&t.id===i.equipped)&&(i.equipped=null),t}function Pf(i,e){let t=i.items[e];if(!t||!i.stock[1])return"";let n=cr(i,Mo(i,16),14+t.tier*4);if(!n)return"";hr(i,e),i.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);i.stock[r]+=2,n+=" \xB7 +2 "+Pt[r];let s=i.parts[t.type];function o(){let a=s.flatMap((f,u)=>kh.map((m,v)=>[u,v+1]).filter(([,m])=>!f.includes(m)));if(!a.length)return"";let l=Math.min(...a.map(f=>f[1])),c=a.filter(f=>f[1]<=Math.max(l,t.tier)),[h,d]=c[Math.floor(Math.random()*c.length)];return s[h].push(d),s[h].sort()," \xB7 Learned "+kh[d-1]+" "+Wt[t.type]+" "+Vn[t.type][h]}return t.tier>1&&(n+=o()),Math.random()<(lr(i)>=75?.4:.2)&&(n+=o()),n}function zl(i,e){let t=Math.max(...e.map(Ei)),n=Ef(i,t),[r,s,o,a=1]=e.map(l=>Ei(l)+(l>5?.5:0));return{tier:t,d:n,mat:t+3,stats:[12+i*3+r*5,48+s*3+o-r,36+o*4+a,45+i*19+r*4+s,(1+(r+s+i)*.15).toFixed(2),28+a*3+o*2+s]}}function Lf(i,e,t,n,r){let{tier:s,d:o,mat:a,stats:l}=zl(e,t),c=Je(i);if(c<o||!ar(i)||!i.stock[1]||i.stock[a]<2||t.length!==Vn[e].length||!t.every((v,g)=>or[v-1]&&i.parts[e][g].includes(Ei(v)))||!n)return"";let h=cr(i,30,28+s*7,!0);if(!h)return"";i.stock[1]--,i.stock[a]-=2;let d=r??fn(c,o).q,f=en[d],u=[.88,.43,.14,.03][d],m=sr(e,s,d);return i.items.unshift({id:++i.serial,type:e,tier:s,name:f+" "+Wt[e],quality:f,wear:u,value:m,stats:l,parts:[...t],...n}),h}var Vl=4,Df=15,ur=[{name:"Nails",count:10,ore:1,energy:12,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:16,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],Uf=[35,51,96,210],Gl=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Reed guard for the oath taking.",1,4,8]];function qt(i){i.assistant=!1,si(i);let e=i.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};return!e.visitsStarted&&Je(i)>=30&&(e.visitsStarted=!0,e.orders.length||e.orders.push({id:0})),e}var ls=i=>i.shift.orders.filter(e=>e.due||Je(i)>=30),zh=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function Nf(i,e){let t=i.shop,n=qt(t),r=zh[e];if(!r||t.stamina>=100||i.silver<r.price||n.meals?.[e]===t.day)return"";let s=Math.min(r.gain,100-t.stamina);return i.silver-=r.price,t.stamina+=s,(n.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Hl(i){let e=Je(i),t=[[5,"Choose your mark"],[10,"First dagger"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[75,"More discoveries"],[100,"First sword"],[125,"Lower refining costs"],[160,"Tier V swords"],[210,"Masterwork Tier V swords"]].find(([n])=>e<n);return e>=25+i.end*25?"Raise Endurance in Perks to keep learning":t?t[1]+" at Smithing "+t[0]:"Next goal \xB7 Earn "+(i.shift.rep+1)+" reputation"}function cs(i){let e=Math.floor(qt(i).minute),t=Math.floor(e/60);return[t,e%60].map(n=>String(n).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function Ff(i){let e=i.shop,t=qt(e),n=t.minute<420?420-t.minute:1860-t.minute;Wl(i,n/Df),t.minute=420,e.energy=e.stamina=100}function oi(i,e,t=!1){return Math.round(e*10*(i.shift?.tools?.9:1)*(1-Math.min(.2,(t?i.helperXP/10:Je(i))*.002)))/10}function Wl(i,e){let t=i.shop,n=qt(t);for(n.minute+=e*Df;n.minute>=1440;){if(n.minute-=1440,t.day++,t.helper){n.debt+=Vl;let o=Math.min(n.debt,i.silver);i.silver-=o,n.debt-=o,n.message="Mira received "+o+" silver. Balance due "+n.debt}let r=new Set;n.orders=n.orders.filter(o=>o.due&&o.due<=t.day?(r.add(o.id),n.rep=Math.max(0,n.rep-1),n.relations[o.id]--,n.message=Gl[o.id][0]+" left disappointed. \u22121 reputation",!1):!0);let s=[3,2,1,0].find(o=>!r.has(o)&&!n.orders.some(a=>a.id===o)&&(o===3?n.rep>=5&&n.relations[2]>0:o===2?Je(t)>=10&&n.rep>=2:!0));Je(t)>=30&&s!=null&&n.orders.length<3&&n.orders.push({id:s})}for(;e>0&&n.queue.length;){let r=n.queue[0],s=Math.min(r.left,e);if(e-=s,r.left-=s,r.left>0)break;let o=ur[r.id];r.id===3?t.stock[0]+=r.output:r.id===2?t.stock[1]+=r.output:n.goods[r.id]+=r.output;let a=fn(Math.floor(t.helperXP/10),[0,5,0,0][r.id]).q;Ti(t,[9,10,1,0][r.id],r.output,a),t.helperXP+=o.xp,n.queue.shift(),n.message="Mira finished "+en[a]+" \xB7 "+r.output+" "+o.name+" \xB7 +"+o.xp+" XP"}}function Vh(i,e,t){let n=qt(i),r=ur[e],s=e===2?0:2;if(!r||!i.helper||n.debt||!Number.isInteger(t)||t<1||t>10||i.energy<t*r.energy||i.stock[s]<t*r.ore)return!1;i.energy-=t*r.energy,i.stock[s]-=t*r.ore;for(let o=0;o<t;o++)n.queue.push({id:e,left:oi(i,r.seconds,!0),output:e===2&&i.helperXP>=100?4:r.count});return!0}function Gh(i,e){return i.items.filter(t=>t.id&&t.quality&&t.quality!=="Rough"&&(e===2?t.type===3:t.type===0&&t.parts?.[1]===2)).sort((t,n)=>t.value-n.value)}function kf(i,e){let t=i.shop,n=qt(t),r=e.id,[s,,,o,,a]=Gl[r];if(!n.orders.includes(e)||!(e.due>t.day))return"";if(r<2){if(n.goods[r]<o)return"";n.goods[r]-=o}else{let l=Gh(t,r).slice(0,o);if(l.length<o)return"";t.items=t.items.filter(c=>!l.includes(c)),l.some(c=>c.id===t.equipped)&&(t.equipped=null)}return i.silver+=e.pay,n.rep+=a,n.relations[r]++,n.orders.splice(n.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" reputation"}var Ai=null;function Xl(i,e,t,n,r,s=[]){if(Ai)return;Ai=i;let o=document.createElement("dialog");o.id="working",o.oncancel=u=>u.preventDefault(),o.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o.querySelector("h2").textContent=e,o.querySelector("h2").insertAdjacentHTML("afterend",Af(e)+'<div id="temper"></div>');let a=-1,l=document.querySelector("#drawing .assay em");s.length&&!l&&o.insertAdjacentHTML("beforeend",kl(s[0].target));let c=l||o.querySelector("em");document.body.append(o),o.showModal();let h=performance.now();o.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",o.querySelector("progress").value=0;let d=-1,f=setInterval(()=>{let u=(performance.now()-h)/1e3;if(s.length){let x=t/s.length,y=Math.min(s.length-1,Math.floor(u/x)),P=s[y],E=u-y*x,I=y*100+Math.floor(E);if(I!==a){a=I;let U=E>=x-1,M=U?(P.q-P.normal)*12:E<1?0:Math.round((Math.random()-.5)*10);c.style.bottom=Math.max(1,Math.min(99,(P.target+M)/1.8))+"%",o.querySelector("#temper").textContent=y+1+" / "+s.length+" \xB7 "+(U?en[P.q]:"Nominal "+en[P.normal])}}if(Math.floor(u*1.6)!==d&&(d=Math.floor(u*1.6),n(/Refining|Salvage/i.test(e)?85+Math.random()*45:d%2?460:290)),o.querySelector("progress").value=u/t,o.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;clearInterval(f),o.close(),o.remove(),Ai=null;let m=[...i.stock],v=i.xp,g=i.serial;r();let p=i.stock.map((x,y)=>x===m[y]?"":(x>m[y]?"+":"")+(x-m[y])+" "+Pt[y]).filter(Boolean),S=document.createElement("div");S.className="receipt",S.textContent=[i.serial!==g?i.items[0].name:e,...p,"+"+(i.xp-v)+" XP"].join(" \xB7 "),document.body.append(S),setTimeout(()=>S.remove(),3200),n(730)},80)}var wt=i=>document.getElementById(i),ql=["I","II","III","IV","V"],Bf="makers-free-forge-1",wo=i=>Vn[i].map(()=>1),So=(i,e=wo(i))=>({type:i,parts:e,m:16});function Ry(){let i=as();return i.practice=1,i.end=8,i.xp=2200,i.items=[],i.stock.fill(24),i.parts.forEach(e=>e.forEach(t=>t.push(2,3,4,5))),{shop:i,silver:0,signature:{m:3,initials:"RG"}}}function To(i){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][i]+'">'+(i===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function Of(i,e,t,n,r,s,o,a){let l;try{l=JSON.parse(localStorage.getItem(Bf))}catch{}l??=Ry(),l.shop.end=8,l.shop.xp=2200;let c=wt("atelier"),h=document.querySelector("section"),d=document.querySelector("main"),f=0,u=1,m=!1,v=!1,g=0,p=0,S=0,x=0,y="",P=Wt.map((N,D)=>wo(D).fill(0)),E=()=>m?l:i;function I(){if(!m)return e();try{localStorage.setItem(Bf,JSON.stringify(l))}catch{y="Session only \xB7 storage unavailable"}}function U(){c.hidden||(window.scrollTo(0,0),h.style.visibility="",c.hidden=!0,d.prepend(h),wt("parts").hidden=!1,wt("bench").classList.add("active"),wt("free").classList.remove("active"),document.body.classList.remove("designing"))}let M=(N,D=-1)=>'<img alt="" src="'+n(N,D)+'">';function _(N=!0,D=!1){u=1,P=Wt.map((k,H)=>wo(H).fill(0)),g=p=0,m=N,v=D,S=x=0,y="",os(E().shop),document.exitPointerLock?.(),wt("shop").hidden=!0,d.hidden=!0,c.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),wt("bench").classList.remove("active"),wt("free").classList.add("active"),wt("display").prepend(h),wt("parts").hidden=!0,a(),C()}function C(){let N=E(),D=N.shop,k=P[g],H=zl(g,k.map(he=>he||1)),V=m?H.d+f:Je(D),K=D.items[S],X=v?K:{...So(g,k),...N.signature},oe=k.some((he,ve)=>he&&!D.parts[g][ve].includes(Ei(he))),ae=Fh(V,H.d),le=Nh(g,H.tier)*u,Ae=k.includes(0)?"Select "+Vn[g].filter((he,ve)=>!k[ve]).join(", "):!m&&wt("shop").dataset.station!=="3"?"Visit Forge to craft":ar(D)?N.signature?V<H.d?"Requires Smithing "+H.d:oe?"Learn this tier at Smelt":D.stamina<30*u?"Rest to recover stamina":D.stock[1]<u?"Need charcoal":D.stock[H.mat]<2*u?"Need "+2*u+" "+Pt[H.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";wt("aTop").innerHTML="<div><small>"+(m?"Free Forge \xB7 Separate save":"River Gate \xB7 Career")+'</small><b id="forgeSkill">'+(m?"Smithing "+V+" \xB7 Practice":"Smithing "+V)+"</b><strong>"+N.silver+" silver</strong><span>"+D.stamina+' stamina</span></div><div><button id="blueprint" class="'+(v?"":"lit")+'">Design</button><button id="stock" class="'+(v?"lit":"")+'">Stock \xB7 '+D.items.length+'</button><button id="leave">Exit \xD7</button></div>',wt("families").innerHTML=Wt.map((he,ve)=>'<button data-family="'+ve+'" class="'+(!v&&g===ve?"lit":"")+'">'+M(So(ve))+"<span>"+he+"</span></button>").join(""),wt("captionA").innerHTML="<small>"+(v?K?"In stock \xB7 Tier "+ql[K.tier-1]:"Stockroom":"Design \xB7 "+k.filter(Boolean).length+" / "+k.length+" parts")+"</small><h2>"+(v?K?.name||"Empty rack":(k[0]?or[k[0]-1]+" ":"")+Wt[g])+"</h2>",wt("stores").innerHTML=Pt.map((he,ve)=>{let be=v?0:ve===1?u:ve===H.mat?2*u:0;return'<div title="'+he+'" class="'+(be?D.stock[ve]<be?"short":"used":"")+'">'+To(ve)+"<b>"+D.stock[ve]+(be?" <em>\u2212"+be+"</em>":"")+"</b><span>"+he+"</span></div>"}).join("");let _e=X?.parts||wo(X?.type||0),$=v?K?.stats:H.stats,ne=wt("catalog"),ye=ne.scrollTop,pe=Vn[g];ne.innerHTML=v?'<div class="eyebrow">Workshop inventory <span>'+D.items.length+" pieces</span></div>"+(D.items.map((he,ve)=>'<button class="stockRow '+(ve===S?"lit":"")+'" data-stock="'+ve+'">'+M(he)+"<div>"+he.name+"<span>Tier "+ql[he.tier-1]+(he.id?" \xB7 \u2116 "+he.id:" \xB7 Salvage")+"</span></div><b>"+(he.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):'<div class="eyebrow">Choose a part <span>'+pe.length+' parts</span></div><div class="slotbar">'+pe.map((he,ve)=>'<button data-slot="'+ve+'" class="'+(p===ve?"lit":"")+'">'+he+"<span>"+(or[k[ve]-1]||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...ql].map((he,ve)=>'<button data-tier="'+ve+'" class="'+(x===ve?"lit":"")+'">'+he+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(he=>!x||Ei(he)===x).map(he=>{let ve=wo(g);ve[p]=he;let be=D.parts[g][p].includes(Ei(he));return'<button class="'+(k[p]===he?"lit":"")+'" data-pattern="'+he+'" aria-label="'+or[he-1]+" "+pe[p]+(be?"":" locked")+'"><i>'+ql[Ei(he)-1]+"</i>"+M(So(g,ve),p)+"<span>"+or[he-1]+(be?"":" \xB7 Locked")+"</span></button>"}).join("")+"</div>",ne.innerHTML+=(v&&K?.parts?"<p>"+_e.map((he,ve)=>or[he-1]+" "+Vn[K.type][ve]).join(" \xB7 ")+"</p>":"")+($?'<div class="eyebrow">'+(v?"Appraisal":"Smithing "+V+" / Difficulty "+H.d)+"<span>"+(v?K.quality:V<H.d?"Locked":en[ae]+" \xB7 "+sr(g,H.tier,ae)+" silver")+'</span></div><div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((he,ve)=>"<div>"+he+" <b>"+Number((+$[ve]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*$[ve]/[65,75,70,150,4,70][ve])+'%"></div></div></div>').join("")+"</div>":""),m&&!v&&ne.insertAdjacentHTML("beforeend",'<div class="eyebrow">Practice skill \xB7 '+V+'</div><div class="tierbar">'+[0,25,50].map(he=>'<button data-bonus="'+he+'" class="'+(he===f?"lit":"")+'">'+(he?"+"+he:"Required")+"</button>").join("")+"</div>"),ne.scrollTop=ye,wt("purchase").innerHTML='<div role="status">'+(y||(v?K?"After sale \xB7 "+(N.silver+(K.value||5))+" silver":"Choose Design to begin":Ae||2*u+" "+Pt[H.mat]+" \xB7 "+u+" charcoal \xB7 "+30*u+" stamina \xB7 ~"+u*sr(g,H.tier,ae)+" silver"))+"</div>"+(v?K?'<div class="sale">'+(K.id&&K.type===0&&!m?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(K.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<div class="quantity">'+[1,2,3].map(he=>'<button data-count="'+he+'" class="'+(he===u?"lit":"")+'">\xD7'+he+"</button>").join("")+'<button id="makeA" '+(Ae?"disabled":"")+">Forge "+Wt[g]+" \xB7 "+le+"s</button></div>")+(m?'<button id="refill">Replenish practice supplies & stamina</button>':""),h.style.visibility=v&&X?"visible":"hidden",wt("drawing")?.remove(),v?t(X||So(g)):wt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+kl(k.some(Boolean)?H.d:0)+(k.some(Boolean)?M(So(g,k),-2):"")+"</div>")}return c.addEventListener("click",N=>{let D=N.target.closest("button");if(!D||D.closest("section"))return;let k=D.dataset,H=E().shop;if(y="",D.id==="leave"){r();return}if(D.id==="commission"){let V=H.items[S];U(),s(V);return}if((D.id==="blueprint"||D.id==="newA")&&(v=!1),D.id==="stock"&&(S=0,v=!0),k.family!=null&&(g=+k.family,x=p=0,v=!1),k.slot!=null&&(p=+k.slot,x=0),k.count&&(u=+k.count),k.bonus!=null&&(f=+k.bonus),k.pattern!=null){P[g][p]=+k.pattern;let V=P[g].indexOf(0);V>=0&&(p=V,x=0)}if(k.tier!=null&&(x=+k.tier),k.stock!=null&&(S=+k.stock),D.id==="makeA"){if(D.disabled)return;let V=zl(g,P[g]),K=Nh(g,V.tier),X=Array.from({length:u},()=>fn(m?V.d+f:Je(H),V.d));Xl(H,Wt[g],K*u,o,()=>{let oe=H.xp;for(let ae of X)Lf(H,g,P[g],E().signature,ae.q);v=!0,S=0,y=zn(X.map(ae=>ae.q))+" \xB7 +"+(H.xp-oe)+" XP",P.forEach(ae=>ae.fill(0)),p=x=0,u=1,o(620),I(),a(),C(),window.scrollTo(0,0)},X);return}if(D.id==="sellA"&&H.items[S]){let V=hr(H,S);E().silver+=V.value||5,y="Sold "+V.name+" \xB7 +"+(V.value||5)+" silver",S=Math.max(0,Math.min(S,H.items.length-1)),o(800),I()}D.id==="refill"&&m&&(H.stock.fill(24),H.stamina=100,y="Practice supplies restored",I()),k.pattern==null&&k.tier==null&&(wt("catalog").scrollTop=0),v&&["makeA","stock"].includes(D.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(k.family!=null||k.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(D.id))&&a(),C()}),document.addEventListener("keydown",N=>{!Ai&&!c.hidden&&N.key==="Escape"&&!document.querySelector("dialog").open&&r()}),{open:_,close:U,image:M,refresh(){!c.hidden&&!m&&C()}}}var Iy=[...ur.slice(0,2).map(i=>[i.count+" "+i.name,...ss.map(e=>Math.round(e*i.price))]),...[3,1,4,2,0].map(i=>[Wt[i],...en.map((e,t)=>sr(i,1,t))])],Hh="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...Iy].map((i,e)=>i.map((t,n)=>`<text x="${[54,320,440,551,642][n]}" text-anchor="${n?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function zf(i){let e=new un().load(Hh);e.colorSpace=ct;let t=new rt(new Ft(1.23,1.53),new pt({map:e,color:15258288}));t.rotation.y=Math.PI/2,t.position.set(-5.02,1.95,-1.98),i.add(t);let n=(l,c,h,d,f)=>{let u=new rt(l,new Sn({color:c}));return u.position.set(h,d,f),i.add(u),u},r=new Zi(16764551,1.9,2.25);r.position.set(-3.83,1.81,.34),i.add(r);let s=11700549;for(let l=0;l<5;l++){let c=.49+l*.57;for(let h of[1.52,2.12])n(new Ht(.024,.024,.21,10),s,4.88,h,c).rotation.z=Math.PI/2}let o=(l,c,h,d,f)=>n(new Ht(l,c,h,24),d,-4.55,f,.23);o(.104,.075,.155,10703920,1.01),o(.093,.093,.01,2691081,1.088),n(new hn(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,n(new Ht(.227,.18,.048,32),12884321,-4.55,.96,.78),n(new Ln(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),n(new Ht(.106,.106,.07,3),16766081,-4.435,1.02,.83);let a=Array.from({length:3},(l,c)=>{let h=n(new Ln(.026,8,6),16772559,-4.55,1.13,.23);return h.material.transparent=!0,h.material.depthWrite=!1,h});return l=>a.forEach((c,h)=>{let d=(l*.57+h/3)%1;c.position.y=1.13+d*.28,c.position.z=.23+.04*Math.sin(7*d+h),c.scale.set(.6,1+d,.7),c.material.opacity=.21*(1-d)})}function Yl(i,e){return i.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,n)=>n.value-t.value||n.id-t.id).slice(0,5)}function Vf(i,e,t){let n="",r=new Kt;return i.add(r),s=>{let o=Yl(s,!1),a=Yl(s,!0),l=JSON.stringify([o,a]);if(n===l)return;n=l,r.traverse(h=>{h.isMesh&&(h.geometry.dispose(),h.material.map&&h.material.map.dispose(),h.material.dispose())}),r.clear();function c(h,d,f){t(h.f||0,h.m??16,h.initials||"",h.wear||0,h.parts,h.type);let u=new Kt,m=new Map;for(let S of e.children){if(!S.visible)continue;let x=S.clone();if(x.geometry=S.geometry.clone(),m.has(S.material))x.material=m.get(S.material);else{if(x.material=S.material.clone(),x.material.uniforms?.wear&&(x.material.uniforms.wear.value=S.material.uniforms.wear.value),S.material.map?.image instanceof HTMLCanvasElement){let y=S.material.map.image,P=document.createElement("canvas");P.width=y.width,P.height=y.height,P.getContext("2d").drawImage(y,0,0),x.material.map=new Pn(P),x.material.map.colorSpace=ct}m.set(S.material,x.material)}u.add(x)}let v=new ln().setFromObject(u),g=v.getSize(new F);u.position.copy(v.getCenter(new F)).negate();let p=new Kt;p.add(u),p.scale.setScalar(Math.min((f?.65:1.48)/g.x,(f?.36:.49)/g.y)),f?(p.rotation.set(-Math.PI/2,0,Math.PI/2),p.position.set(2.95+d*.39,.96+g.z*p.scale.x/2,2.9)):(p.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),p.position.set(4.78,1.84,.49+d*.57)),r.add(p)}o.forEach((h,d)=>c(h,d,!1)),a.forEach((h,d)=>c(h,d,!0))}}var Py=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 100 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each batch taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],Ly='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+Py.map(([i,e,t,n],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+To(i).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(n||"")+"</text></g>").join("")+"</g></svg>",Wh="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Ly);function Gf(i){let e=new un().load(Wh);e.colorSpace=ct;let t=new rt(new Ft(1.12,1.63),new pt({map:e,color:14272421}));t.rotation.y=Math.PI/2,t.position.set(-5.03,1.77,1.85),i.add(t)}var Dy=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;"),Hf=i=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i===1?"#aaa092":"#56321f"}" d="${i<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][i]}" d="M12 28L16 ${12+i*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function Wf(i,e,t,n,r){let s=i.shop,o=1,a="";function l(){let f=qt(s);return'<hr><small>BATCH SIZE</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(u=>e((u===o?"\u25C6 ":"")+u,()=>{o=u,n(7)},!0,"qty"+u,"link")).join("")+"</div>"+ur.map((u,m)=>{if(m===3)return s.helper?e("Mira \xB7 Gather "+o*2+" hardwood \xB7 "+o*u.energy+" stamina \xB7 "+(oi(s,u.seconds,!0)*o).toFixed(1)+"s \xB7 wage included",()=>{Vh(s,m,o)&&t("Mira left for the woodlot")},s.energy>=o*u.energy&&!f.debt,"assign3"):"";if(m===2&&!s.helper)return"";let v=m===2?0:2,g=o*u.ore,p=o*u.energy,S=o*(m===2&&Je(s)>=10?4:u.count),x=o*oi(s,u.seconds),y=Cf(s,m+9,S,u.price/u.count),P=s.stock[v]>=g;return"<hr><b>"+u.name+" \xB7 "+(m===2?s.stock[1]:f.goods[m])+' in stock</b><div class="by">'+zn(si(s)[m===2?1:m+9])+"</div><p>"+g+(v?" ore":" hardwood")+" of "+s.stock[v]+" \xB7 "+p+" stamina"+(u.price?" \xB7 Base sale "+o*u.price+" silver":"")+"</p>"+(m===2?"":e("Make "+S+" \xB7 "+x.toFixed(1)+"s",()=>r(S+" "+u.name,x,()=>{let E=Array.from({length:o},()=>fn(Je(s),m*5).q),I=cr(s,p,o*u.xp,!0);if(I){s.stock[v]-=g;for(let U of E)f.goods[m]+=u.count,Ti(s,m+9,u.count,U);m||(s.practice+=o),t(I+" \xB7 "+zn(E)+" \xB7 Added "+S+" "+u.name)}}),P&&s.stamina>=p,"produce"+m))+(s.helper?e("Mira \xB7 "+(m===2&&s.helperXP>=100?o*4:o*u.count)+" units \xB7 "+(oi(s,u.seconds,!0)*o).toFixed(1)+"s + queue \xB7 wage included",()=>{Vh(s,m,o)&&t("Reserved supplies \xB7 "+u.name+" assigned")},P&&s.energy>=p&&!f.debt,"assign"+m):"")+(m<2?e("Sell "+S+" \xB7 "+y+" silver",()=>{f.goods[m]-=S,i.silver+=y,t("Stock sold")},f.goods[m]>=S,"goods"+m):"")}).join("")}function c(){let f=qt(s);return Hf(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(s.helperXP/10)+" \xB7 "+s.helperXP+" XP \xB7 "+s.energy+" stamina \xB7 "+Vl+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(s.helper?(f.debt?e("Pay arrears \xB7 "+f.debt,()=>{i.silver-=f.debt,f.debt=0,t("Wages settled")},i.silver>=f.debt):"")+'<p id="queue">'+Xh(s)+"</p>":"<p>Hire at Trade for 30 silver.</p>")+'<div class="by">'+f.message+"</div>"+l()}function h(f=null,u=e){let m=qt(s);return!f&&!ls(s).length?"<p>"+(Je(s)<30?"Customers begin visiting at Smithing 30.":"No open requests. Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>n(7)):"<small>RIVER GATE \xB7 REPUTATION "+m.rep+"</small><p>"+m.message+"</p>"+(f?[f]:ls(s)).map(v=>{let g=v.id,[p,S,x,y,P,E]=Gl[g],I=Gh(s,g),U=g<2?m.goods[g]:I.length,M=v.pay??Uf[g]+Math.max(0,m.relations[g])*2;return"<hr>"+Hf(g)+"<b>"+p+"</b><p>"+S+" \xB7 Trust "+m.relations[g]+'</p><p style="clear:both"><i>\u201C'+x+"\u201D</i></p><b>"+Math.min(y,U)+" / "+y+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Reed guard sword \xB7 Common or better"][g]+"</b><p>"+M+" silver \xB7 +"+E+" reputation \xB7 +1 trust<br>"+(v.due?"Deliver by end of day "+(v.due-1):P+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(v.due?u("Deliver from stock"+(g>=2?" \xB7 "+I.slice(0,y).map(_=>"#"+_.id).join(", "):""),()=>t(kf(i,v)),U>=y,"deliver"+g):u("Accept order",()=>{v.due=s.day+P,v.pay=M,t(p+" expects delivery")},!0,"accept"+g)+u("Decline",()=>{m.orders.splice(m.orders.indexOf(v),1),m.relations[g]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+g,"link"))}).join("")+(f?"":e("Plan production \u2192",()=>n(7)))}function d(){let f=qt(s),u="makers-slots-09",m=[];try{m=JSON.parse(localStorage.getItem(u)||"[]")}catch{return"<p>Save library unavailable</p>"}function v(p){try{localStorage.setItem(u,JSON.stringify(m)),t(p)}catch{t("Storage full \xB7 save failed")}}function g(p){return{name:p,date:Date.now(),data:{...structuredClone(i),version:11}}}return"<p>Morning at 07:00 \xB7 Stamina restored. Mira works during the hours you skip."+(s.helper?" Wages "+Vl+" silver.":"")+"</p>"+e("Rest until morning",()=>{Ff(i),t("Day "+s.day+" \xB7 "+f.message)},!0,"sleep","primary")+e("Save game",()=>{a="save",n(4)},!0,"saveGame")+e("Load game",()=>{a="load",n(4)},!0,"loadGame")+e("Return to workshop",()=>{a="",document.getElementById("shut").click()})+(a==="save"?e("Name a new save\u2026",()=>{let p=prompt("Save name")?.trim().slice(0,48);if(!p)return;let S=m.findIndex(x=>x.name===p);S>=0&&!confirm("Overwrite "+p+"?")||(m[S<0?m.length:S]=g(p),v("Game saved"))},!0,"newSave"):"")+(a?m.map((p,S)=>{let x=p.data.shop;return"<hr><b>"+Dy(p.name)+"</b><p>"+new Date(p.date).toLocaleString()+"<br>Day "+x.day+" \xB7 "+cs(x)+"<br>Smithing "+Je(x)+" \xB7 "+p.data.silver+" silver \xB7 Reputation "+x.shift.rep+"<br>"+(x.shift.tools?"Improved":"Rented")+" bench \xB7 "+(x.helper?"Mira employed":"Solo")+"</p>"+e(a==="save"?"Overwrite":"Load",()=>{if(confirm((a==="save"?"Overwrite ":"Restore and replace current progress with ")+p.name+"?"))if(a==="save")m[S]=g(p.name),v("Overwritten");else try{localStorage.setItem("makers-career-v2",JSON.stringify(p.data)),i.loading=!0,location.reload()}catch{t("Load failed")}},!0,"slot"+S)+e("Delete",()=>{confirm("Delete "+p.name+"?")&&(m.splice(S,1),v("Deleted"))},!0,"delete"+S,"link")}).join("")||"<p>No named saves yet.</p>":"")}return{staff:c,orders:h,bed:d}}var Xh=i=>i.shift.queue.length?"Finish in "+Math.ceil(i.shift.queue.reduce((e,t)=>e+t.left,0))+"s \xB7 "+i.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+ur[e.id].name+" "+Math.ceil(e.left)+"s").join(" / "):"Available for work";function Uy(i){let e=i.createBuffer(1,Math.ceil(i.sampleRate*.32),i.sampleRate),t=e.getChannelData(0),n=.065+Math.random()*.055,r=0,s=0,o=0,a=0,l=u=>1-Math.exp(-Math.PI*2*u/i.sampleRate),c=l(174+Math.random()*68),h=l(126),d=l(1250);for(let u=0;u<t.length;u++){let m=u/i.sampleRate,v=Math.random()*2-1;r+=(v-r)*c,s+=(r-s)*h,o+=(v-o)*d;let g=(1-Math.exp(-m*74))*Math.exp(-m*17),p=Math.exp(-(((m-n)/.054)**2)),S=Math.min(1,m/.01,(t.length-u-1)/(.045*i.sampleRate));t[u]=S*(s*(g*2.5+.53*p)+(o-r)*(.028*p+.012*g)),a=Math.max(a,Math.abs(t[u]))}let f=(.0015+Math.random()*5e-4)/a;for(let u=0;u<t.length;u++)t[u]*=f;return e}function Xf(i){let e,t,n,r=0,s=.28,o=0,a=[],l,c,h=6;function d(){if(!i()||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext;let m=e.createBuffer(1,e.sampleRate*7,e.sampleRate),v=m.getChannelData(0),g=e.createBuffer(1,m.length,e.sampleRate),p=g.getChannelData(0),S=0,x=0;for(let U=0;U<v.length;U++){let M=Math.random()*2-1;Math.random()<69e-6&&(x=.25+Math.random()*.62),x*=.993,S=S*.975+M*.025,p[U]=S,v[U]=M*(.011+x)}function y(U){let M=e.createBufferSource();M.buffer=U,M.loop=!0;let _=e.createGain();return _.gain.value=0,M.connect(_),_.connect(e.destination),M.start(),_}t=y(m),n=y(g);for(let U=0;U<10;U++)a.push(Uy(e));l=e.createGain(),l.gain.value=0,l.connect(e.destination),c=e.createBuffer(1,e.sampleRate,e.sampleRate);let P=c.getChannelData(0),E=0,I=0;for(let U=0;U<P.length;U++){let M=U/e.sampleRate,_=M<.49?M:M-.49,C=(M<.49?107:91)+32*Math.sin(_*10)-48*_+3*Math.sin(94*_);E+=Math.PI*2*C/e.sampleRate,I=.81*I+.19*(Math.random()*2-1);let N=Math.sin(Math.PI*Math.min(1,_/.34))**2,D=.13*Math.sin(E*2)+.21*Math.sin(E*4)+.08*Math.sin(E*5);P[U]=N*(D*(.36+.64*Math.max(0,Math.sin(E)))+I*.34)}}function f(m=0,v=0){e&&n.gain.setTargetAtTime(i()&&!document.hidden?v:0,e.currentTime,.11),e&&(!m||!i()||document.hidden)&&l.gain.setTargetAtTime(0,e.currentTime,.04),e&&t.gain.setTargetAtTime(i()&&!document.hidden?m:0,e.currentTime,.065)}document.addEventListener("visibilitychange",()=>f());function u(m,v){if(!e||(f(.045+.38/(1+m),.064*Math.max(0,Math.min(1,(3.4-m)/1.8))**2),!i()||document.hidden))return;if(l.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(m-4)*.006)),e.currentTime,.16),e.currentTime>=h&&m>7.5){let p=e.createBufferSource();p.buffer=c,p.playbackRate.value=.79+Math.random()*.29,p.connect(l),p.start(),h=e.currentTime+23+Math.random()*26}if(!v||(s+=v,s<.81)||(s%=.81,e.currentTime<r))return;let g=e.createBufferSource();g.buffer=a[o++%a.length],g.playbackRate.value=.96+.08*Math.random(),g.connect(e.destination),g.start(),r=e.currentTime+.18}return{start:d,volume:f,update:u}}function Ao(i){return()=>(i=i*16807%2147483647,i/2147483647)}function Eo(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new Pn(n);return r.wrapS=r.wrapT=Rn,r.anisotropy=4,r}function qf(){let i=Ao(321),e=Float32Array.from({length:65536},()=>i()-.5);function t(u,m,v){u*=v,m*=v;let g=Math.floor(u),p=Math.floor(m),S=g&v-1,x=g+1&v-1,y=(p&v-1)*256,P=(p+1&v-1)*256;return u-=g,m-=p,u=u*u*(3-2*u),m=m*m*(3-2*m),(e[S+y]*(1-u)+e[x+y]*u)*(1-m)+(e[S+P]*(1-u)+e[x+P]*u)*m}let n=u=>Eo(512,512,m=>{let v=m.createImageData(512,512);for(let g=0;g<512*512;g++){let p=g%512/512,S=(g>>9)/512,x=t(p,S,4)*.4+t(p,S,8)*.3+t(p,S,16)*.19,y=t(p,S,32)*.2+t(p,S,64)*.16+t(p,S,128)*.22,P=.68+x+y+t(p,S,256)*.27+(i()-.5)*.27;if(u){let I=S+.058*x+.004*y,U=t(p/16,I,128)*.45+t(p/32,I,256)*.26;P=.64+U+.17*Math.sin(I*490+U*9)+.38*y+x*.63+(i()-.5)*.16}let E=P*255;v.data.set([E,E,E,255],g*4)}m.putImageData(v,0,0);for(let g=0;g<3300;g++){m.strokeStyle=i()<.5?"#140d0744":"#fff5dc27",m.lineWidth=i()*1.4;let p=i()*512,S=i()*512;m.beginPath(),m.moveTo(p,S),m.lineTo(p+(u?80:4)*i(),S+(i()-.5)*3),m.stroke()}}),r=n(!1),s=n(!0),o=new Sn({map:s,vertexColors:!0}),a=new Sn({map:r,vertexColors:!0}),l=new ro({map:r,vertexColors:!0,specular:10064008,shininess:27}),c=new Sn({vertexColors:!0}),h=new pt({vertexColors:!0}),d=Eo(128,128,u=>{let m=u.createRadialGradient(64,64,0,64,64,64);m.addColorStop(0,"#000f"),m.addColorStop(.46,"#000b"),m.addColorStop(1,"#0000"),u.fillStyle=m,u.fillRect(0,0,128,128)}),f=Eo(128,128,u=>{let m=u.createRadialGradient(64,64,0,64,64,64);for(let[v,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])m.addColorStop(v,"rgba(255,255,255,"+g+")");u.fillStyle=m,u.fillRect(0,0,128,128)});return{timber:o,brick:a,metal:l,flat:c,lit:h,shade:d,glow:f}}function Yf(i,e,t,n){let r={value:0},s=new Gt({transparent:!0,depthWrite:!1,blending:$i,side:bt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=q*vec2(9.,3.);p.y-=time*2.7;
 p.x+=q.y*(n(p*.8)-.5)*3.;
 float f=n(p)*.54+.29*n(p*2.8)+.12*n(p*6.)+.05*n(p*15.);
 float d=(f-q.y*.74-.07-.35*pow(abs(q.x-.5)*2.,4.))*2.;
 vec3 col=vec3(smoothstep(-.09,.24,d),smoothstep(.1,.77,d),smoothstep(.44,.94,d)*.73);
 gl_FragColor=vec4(col,smoothstep(.0,.04,q.y)*smoothstep(.51,.39,abs(q.x-.5)));}
 `});for(let o=0;o<3;o++){let a=new rt(new Ft(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,n+o*.19),a.rotation.y=(o-1)*.37,i.add(a)}return r}function Zf(i,e,t){let n=Ao(117),r=Math.PI*2,s=Math.PI,o=new un().load("textures/vale.png");o.colorSpace=ct,o.wrapS=Ur,o.repeat.x=4;let a=new rt(new Ht(48,48,25,96,1,!0),new pt({map:o,side:At,fog:!1}));a.renderOrder=12,a.position.y=2.1,i.add(a);let l=new rt(new Ln(63,32,24),new pt({color:11121076,side:At,fog:!1}));l.renderOrder=13,i.add(l);let c=new un().load("textures/oak.png");c.colorSpace=ct;for(let[M,_,C]of[[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){let N=new rt(new Ft(C,C),new pt({map:c,transparent:!1,alphaTest:.44,side:bt,color:14341311}));N.renderOrder=9,N.position.set(M,C*.47,_),N.rotation.y=Math.atan2(-M,4-_),i.add(N)}let h=Eo(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function _(C,N,D,k,H,V,K=0){M.save(),M.translate(C,N),M.rotate(K),M.filter="blur("+V+"px)",M.fillStyle="rgba(0,0,0,"+H+")",M.fillRect(-D/2,-k/2,D,k),M.restore()}_(0,1,10.7,10,.42,5),_(-1.32,2.83,10.7,8.6,.38,2);for(let C of[-4.8,-1.68,1.68,4.8])_(C-.51,5.52,.22,3.35,.52,1,.38);for(let C of[-1,1])_(C*3.13-.22,4.74,3.6,.93,.61,2),_(C*7.58,7.86,.63,7,.72,3),_(C*4.92,0,.68,9,.62,4);_(4.04,7.58,2.34,2.62,.65,4,-.38),_(4.38,7.1,2.2,1.22,.83,4,-.36),_(0,11.8,16,.81,.76,3);for(let[C,N]of[[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]])_(C-.8,N+1.37,8.6,7,.74,7),_(C,N,8.4,5.6,.52,4);for(let C=0;C<550;C++){let N=n()*26-13,D=n()*27-13;Math.abs(N)<5||Math.abs(N)<7&&D>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(N,D,n()*.88,n()*.4,0,0,r),M.fill())}}),d=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]})),f=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null],u=F,m=new u(.56,.79,.24).normalize(),v=new u,g=0;function p(M,_,C){return new u(M*Math.cos(g)+C*Math.sin(g)+v.x,_,-M*Math.sin(g)+C*Math.cos(g)+v.z)}function S(M,_,C,N,D,k,H=1,V=1,K=1){let X=d[M],oe=new u().crossVectors(N.clone().sub(C),k.clone().sub(C)).normalize(),ae=.24+.92*Math.max(0,oe.dot(m))+.1*oe.y,le=new Oe(_).multiplyScalar(ae*(M===2?1:.81+n()*.32)),Ae=n()*.8;for(let _e of[0,1,2,0,2,3]){let $=[C,N,D,k][_e],ne=(_e>1?K:1)*(.6+.4*Math.min(1,Math.max(0,$.y*3)));X.p.push($.x,$.y,$.z),X.uv.push(Ae+(_e===1||_e===2?H:0),_e>1?V:0),X.c.push(le.r*ne,le.g*ne,le.b*ne)}}function x(M,_,C,N,D=5){let k=_.clone().sub(M).normalize(),H=new u().crossVectors(k,Math.abs(k.y)>.92?new u(0,0,1):new u(0,1,0)).normalize(),V=new u().crossVectors(k,H),K=X=>H.clone().multiplyScalar(C*Math.cos(r*X/D)).addScaledVector(V,C*Math.sin(r*X/D));for(let X=0;X<D;X++){let oe=K(X),ae=K(X+1);S(0,N,M.clone().add(oe),M.clone().add(ae),_.clone().add(ae),_.clone().add(oe),C*2.5,M.distanceTo(_)*.86)}}function y(M,_,C,N,D=1){v.set(M,0,_),g=N;let k=Math.round(C/.51),H=C/k;for(let V=0;V<=k;V++){let K=V===0||V===k,X=D+.065+n()*.17,oe=p(V*H,-.08,0),ae=p(V*H+n()*.13-.065,X,n()*.04);x(oe,ae,K?.085:.043,9860183),x(ae,ae.clone().add(new u(.008,.05,0)),K?.066:.031,12231556)}for(let V=0;V<Math.floor(D/.065);V++){let K;for(let X=0;X<=k*2;X++){let oe=p(X*H/2,.044+V*.065+.021*Math.sin(X*.7+V*.26)+n()*.012,.069*Math.cos(X*s/2+V*s)+n()*.015);K&&x(K,oe,.026+n()*.012,[11242086,9728341,7691850,10389102][V%4],4),K=oe}}}y(-5,4.29,3.52,0,1.13),y(1.48,4.29,3.52,0,1.13),y(-7.6,4.31,2.6,0),y(5,4.31,2.6,0),y(7.6,4.3,7.26,-s/2,.86),y(-7.6,4.3,7.26,-s/2,.86),y(-7.6,11.56,15.2,0,.89),y(5.08,-4.22,4.27,-s/2,.86),y(-1,-7.2,9,0,.83);let P=[];function E(M,_,C,N,D){v.set(M,0,_),g=C;let k=6508609,H=2.25+D,V=(oe,ae,le,Ae,_e,$,ne=.074)=>x(p(oe,ae,le),p(Ae,_e,$),ne,k,6);for(let oe=0;oe<4;oe++){g=C+oe*s/2;let ae=oe%2?2.09:N,le=oe%2?N:2.09,Ae=(_e,$,ne,ye,pe,he,ve,be=1)=>S(he,ve,p(_e,ne,pe),p($,ne,pe),p($,ye,pe),p(_e,ye,pe),($-_e)*.48,(ye-ne)*.48,be);Ae(-ae,ae,0,.46,le,3,8747370),Ae(-ae,ae,.46,H,le,1,13747365,.32);for(let _e of[-ae,-ae*.46,ae*.46,ae])V(_e,.15,le+.01,_e+.03,H,le);for(let _e of[.42,H-.19])V(-ae,_e,le+.01,ae,_e,le+.01);for(let _e of[-1,1])V(ae*_e,.54,le+.015,(ae-.77)*_e,H-.3,le+.015,.05);if(oe%2===0){let _e=oe===0?-.62:.66;for(let ne=0;ne<7;ne++)Ae(_e-.53+ne*.154,_e-.374+ne*.154,.02,1.9,le+.079,0,7230008);for(let ne of[.32,1.57,1.93])V(_e-.56,ne,le+.115,_e+.56,ne,le+.115,.044);for(let ne of[-1,1])V(_e+ne*.56,.02,le+.105,_e+ne*.56,1.96,le+.105);let $=_e<0?1.1:-1.1;Ae($-.43,$+.43,.94,1.73,le+.104,4,1972498);for(let ne=-2;ne<=2;ne++)V($+ne*.15,.94,le+.149,$+ne*.15,1.73,le+.149,.021);for(let ne of[.91,1.75])V($-.51,ne,le+.158,$+.51,ne,le+.158,.058)}}g=C;let K=(oe,ae,le)=>p(oe,H-.12+le*2.67+.054*Math.cos(oe*1.6)+.03*Math.sin(ae*4),ae);for(let oe of[-1,1]){let ae=K(-(N+.51),2.72*oe,0),le=K(N+.51,2.72*oe,0),Ae=K(1.41-N,0,1),_e=K(N-1.41,0,1);for(let[$,ne,ye,pe]of oe===1?[[ae,le,_e,Ae],[le,K(N+.51,-2.72,0),_e,_e]]:[[le,ae,Ae,_e],[ae,K(-N-.51,2.72,0),Ae,Ae]]){let be=function(Ue,Fe){let De=$.clone().lerp(ne,Ue).lerp(pe.clone().lerp(ye,Ue),Fe);return De.y+=.24-.117*Math.sin(s*Fe)+.035*Math.sin(De.x*4+De.z*2)*(1-Fe),De},he=$.distanceTo(ne),ve=Math.ceil(he*3);for(let Ue=0;Ue<ve;Ue++){let Fe=Ue/ve,De=(Ue+1)/ve,B=be(Fe,0),ue=be(De,0);for(let j=0;j<5;j++){let G=j/5,z=(j+1)/5,T=be(Fe,G),b=be(De,G),O=be(De,z),w=be(Fe,z),R=d[2],L=R.uv.length;S(2,j===4?11509884:11379854,T,b,O,w);for(let Z of[T,b,O,T,O,w])R.uv[L++]=((Z.x-$.x)*(ne.x-$.x)+(Z.z-$.z)*(ne.z-$.z))/he*.46,R.uv[L++]=.08+.73*(Z===T||Z===b?G:z)}let J=B.clone(),ee=ue.clone();J.y-=.29,ee.y-=.29,S(2,7098420,J,ee,ue,B,.16,.15);for(let j=0;j<13;j++){let G=n(),z=B.clone().lerp(ue,G),T=z.clone();T.y-=.19+n()*.21,T.x+=n()*.09-.045,T.z+=n()*.09-.045,S(4,11046240,T,T,z.clone().lerp(ue,.143),z)}}x($.clone().add(new u(0,.26,0)),pe.clone().add(new u(0,.26,0)),.046,7820597)}}x(K(1.41-N,0,1).add(new u(0,.23,0)),K(N-1.41,0,1).add(new u(0,.23,0)),.158,10588270,8);let X=p(N*.35,H+3.02,.48);x(p(N*.35,H+1.24,.48),X,.18,7360571,8),P.push(X)}E(-3,16,s+.07,3.52,.12),E(5.4,16.1,s-.11,3.08,0),E(-11.85,6,1.45,3.3,.32),E(12.4,6,-1.46,3.66,.16),E(12.75,-4,-1.62,3.69,.02),E(4.1,-12,.09,4,.17),E(-5.22,-12.6,-.19,3.51,.04),v.set(0,0,0),g=0;for(let M=0;M<42;M++){let _=-5.46+M*.26,C=3.86+.037*Math.cos(M*.81);S(2,10453843,p(_,C,5.22),p(_+.27,C,5.22),p(_+.27,4.31,5.11),p(_,4.31,5.11),.147,.34);for(let N=0;N<13;N++){let D=_+n()*.26,k=p(D,C-.043-n()*.185,5.244);S(4,8874045,k,k,p(D+.026,C+.05,5.23),p(D,C+.05,5.23))}}v.set(4.46,0,7.07),g=-.36;for(let M of[-1,1]){let _=M*.91,C=p(_,.62,0);for(let N=0;N<24;N++){let D=(k,H)=>p(_,.62+H*Math.cos(k*r/24),H*Math.sin(k*r/24));x(D(N,.574),D(N+1,.574),.058,9069115),x(D(N,.624),D(N+1,.624),.017,3683638),N%2===0&&x(C,D(N,.57),.034,11371090)}x(p(_-.19,.62,0),p(_+.19,.62,0),.12,8872003,8),x(p(_*.66,.68,-1.01),p(_*.66,.147,2.19),.057,7360822);for(let N=0;N<5;N++){let D=.64+.133*N,k=M*(.538+N*.048);S(0,9596753,p(k,D,-.92),p(k,D,1.05),p(k+M*.04,D+.113,1.05),p(k+M*.04,D+.113,-.92),.88,.09),N<4&&S(0,9596494,p(-.565,D,M*.928),p(.565,D,M*.928),p(.62,D+.116,M*.928),p(-.62,D+.116,M*.928),.8,.08)}for(let N of[-.79,.79])x(p(.5*M,.53,N),p(.778*M,1.4,N),.046,7624254)}S(0,7951667,p(-.57,.61,-1),p(-.57,.61,1),p(.57,.61,1),p(.57,.61,-1)),x(p(-.94,.62,0),p(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let _=n()*28-14,C=n()*26-13;if(!(Math.abs(_)<5.28&&C<4.21&&C>-4.83)&&(Math.abs(C-4.48)<.63&&Math.abs(_)>1.58||Math.abs(Math.abs(_)-7.6)<.57||Math.abs(C-11.56)<.81||Math.abs(_)>8||C<-6.8||C>11.2||C>5&&Math.abs(_)>3.4&&n()<.24)){let N=.06+n()**2*.32;for(let D=0;D<8;D++){let k=new u(_+n()*.16,-.01,C+n()*.17),H=k.clone().add(new u(.016+n()*.017,0,.014)),V=k.clone().add(new u(n()*.38-.14,N*(.54+n()*.78),n()*.27-.11));S(4,[7694389,7629108,10454337,6314029][D%4],k,H,V,V,1,1,2.05)}}}let I=e("brown_mud_02Diffuse");d.forEach((M,_)=>{let C=new lt;for(let[D,k,H]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])C.setAttribute(D,new He(k,H));let N=new pt({vertexColors:!0,map:f[_],side:bt});_<4&&(N.customProgramCacheKey=()=>"weather"+_,N.onBeforeCompile=D=>{D.uniforms.grit={value:I},D.vertexShader=`varying vec3 wPos;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),D.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+D.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${_===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${_===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),i.add(new rt(C,N))});let U=P.flatMap((M,_)=>Array.from({length:12},(C,N)=>{let D=new Wi(new xi({map:t,transparent:!0,depthWrite:!1,color:12695461}));return i.add(D),{p:M,k:_,i:N,o:D}}));return{shade:h,update(M){for(let{p:_,k:C,i:N,o:D}of U){let k=(N/12+M*.14+C*.13)%1;D.position.copy(_).add(new u(k*k*2+Math.sin(N+M)*.09,k*3.1,.11*Math.cos(N*M))),D.scale.setScalar(.86+3.61*k),D.material.opacity=.56*(1-k)}}}}var Co=new F;function pn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Co.copy(e),Co[n]=0,Co.normalize();let c=.5*o/(o+a),h=1-Co.angleTo(i)/l;return Math.sign(Co[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Zl=class extends In{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new F,l=new F,c=new F(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,m=new F,v=.5/r;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*s,h[g+1]=c.y*Math.sign(a.y)+l.y*s,h[g+2]=c.z*Math.sign(a.z)+l.z*s,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/u)){case 0:m.set(1,0,0),f[p+0]=pn(m,l,"z","y",s,n),f[p+1]=1-pn(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),f[p+0]=1-pn(m,l,"z","y",s,n),f[p+1]=1-pn(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),f[p+0]=1-pn(m,l,"x","z",s,e),f[p+1]=pn(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),f[p+0]=1-pn(m,l,"x","z",s,e),f[p+1]=1-pn(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),f[p+0]=1-pn(m,l,"x","y",s,e),f[p+1]=1-pn(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),f[p+0]=pn(m,l,"x","y",s,e),f[p+1]=1-pn(m,l,"y","x",s,t);break}}};function Jf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new lt,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in s){let d=$f(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][f]);let m=$f(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function $f(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Ut(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+d,m,v)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function Kf(i,e=!1){let t=Ao(587),n=Math.PI,r=F,{timber:s,brick:o,metal:a,flat:l,lit:c,shade:h,glow:d}=qf(),f=14394748,u=10253138,m=8880505,v=4736840,g=10778957,p=new Map;function S(w,R,L,Z,re,de,xe=0,se=0,me=0){let Re=w.index?w.toNonIndexed():w,{position:Ie,normal:we,uv:Ze}=Re.attributes,ze=new Oe(L),Ke=[],W=t(),Me=t(),ie=R===s;for(let ce=0;ce<Ie.count;ce++){let Ce=Ie.getX(ce),Te=Ie.getY(ce),We=Ie.getZ(ce),dt=Math.abs(we.getY(ce))>.65,Tt=Math.abs(we.getX(ce))>.65,et=ie&&w.parameters?.height>w.parameters?.width,Bt=Tt?We:Ce,Yt=dt?We:Te;Ze.setXY(ce,W+(ie?(et?Bt:Yt)*.69:Bt*.41),Me+(ie?(et?Yt:Bt)*.37:Yt*.41)),Ke.push(ze.r,ze.g,ze.b)}Re.setAttribute("color",new He(Ke,3)),Re.rotateZ(me),Re.rotateX(xe),Re.rotateY(se),Re.translate(Z,re,de),p.has(R)||p.set(R,[]),p.get(R).push(Re)}function x(w,R,L,Z,re,de,xe=s,se=f,me=0,Re=0,Ie=0,we=0){S(me&&!(e&&xe===o&&me<=.025)?new Zl(Z,re,de,1,me):new In(Z,re,de),xe,se,w,R,L,we,Re,Ie)}function y(w,R,L,Z,re,de,xe=a,se=v,me=0,Re=0,Ie=16){S(new Ht(Z,re,de,Ie),xe,se,w,R,L,me,0,Re)}function P(w,R,L,Z,re,de,xe=o,se=m){S(new Ks(1,0).scale(Z,re,de),xe,se,w,R,L,0,t()*6,t()*.4)}function E(w,R,L,Z,re,de,xe=0){let se=new rt(new Ft(re,de),new pt({map:w,side:bt,transparent:!0,depthWrite:!1}));return se.position.set(R,L,Z),se.rotation.y=xe,i.add(se),se}function I(w,R,L,Z,re=.012,de=.91){let xe=E(h,w,re,R,L,Z);xe.rotation.x=-n/2,xe.material.opacity=de}function U(w,R,L,Z,re,de){let xe=new Wi(new xi({map:d,color:re,opacity:de,depthWrite:!1,blending:$i}));return xe.position.set(w,R,L),xe.scale.setScalar(Z),i.add(xe),xe}function M(w,R,L,Z,re,de){let xe=new Zi(Z,re,de,1.65);return xe.position.set(w,R,L),i.add(xe),xe}let _=new un;function C(w){let R=_.load("textures/"+w+".jpg");return R.wrapS=R.wrapT=Rn,R.anisotropy=e?1:6,R}s.map=C("rough_woodDiffuse");let N=new Sn({map:C("old_stone_wallDiffuse"),vertexColors:!0}),D=Zf(i,C,d),k=C("brown_mud_02Diffuse"),H=C("sparse_grassDiffuse");k.colorSpace=H.colorSpace=ct;let V=C("dirt_floorDiffuse"),K=C("dirt_floornor_gl");V.colorSpace=ct,V.repeat.set(13,13),K.repeat.copy(V.repeat);let X=new Ft(64,64,144,144);X.rotateX(-n/2);let oe=X.attributes.position,ae=[];for(let w=0;w<oe.count;w++){let R=oe.getX(w),L=oe.getZ(w),Z=Math.max(Math.min((R-1.75)*2,(-L-3.6)*1.1),Math.min((R-4)*1.2,(-L+.42)*2)),re=oh.smoothstep(Math.max(Z,L-3.9,Math.abs(R)-5,-L-4),-1.25,1.25),de=Math.exp(-.83*R*R-.52*(L+2.48)**2),xe=.64+.16*Math.sin(3*R+L)*Math.cos(2*L)+t()*.16-de*.42,se=Math.exp(-.44*R*R-.46*(L+2.74)**2);ae.push(xe*(.169+re*.59)+se*.74,xe*(.146+re*.66)+se*.22,xe*(.133+re*.71)+se*.06),oe.setY(w,-.006+t()*.009+re*.004*Math.sin(4*L+R))}X.computeVertexNormals(),X.setAttribute("color",new He(ae,3));let le=new pt({vertexColors:!0,map:V});le.onBeforeCompile=w=>{w.uniforms.grain={value:K},w.uniforms.sod={value:H},w.uniforms.mud={value:k},w.uniforms.ao={value:D.shade},w.fragmentShader=`uniform sampler2D grain,mud,sod,ao;
`+w.fragmentShader.replace("#include <map_fragment>",`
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
 `)};let Ae=new rt(X,le);Ae.renderOrder=4,i.add(Ae);for(let w=0;w<780;w++){let R=t()*10-5,L=t()*8.7-4.35;if(!(Math.abs(R)<2.8&&Math.abs(L)<2.8&&t()<.88))if(t()<.48)x(R,.006,L,.005+t()*.008,.004,.06+t()*.18,l,t()<.5?11635530:8480311,0,t()*n);else{let Z=.009+t()**3*.055;P(R,.003,L,Z,Z*.45,Z*.71,o,t()<.65?6837056:3156261)}}let _e=[9985332,10053956,8606775,7557431,10713430],$=()=>_e[Math.floor(t()*_e.length)];for(let w of[-1,1]){for(let R=0;R<36;R++){let L=(R-17.5)*.29;if(w===1||L>1.66)continue;let Z=3.55+t()*.11;x(L,Z/2-.04,w*(4.46+t()*.034),.289,Z,.089,s,$(),0,0,(t()-.5)*.002)}for(let R=0;R<31;R++){let L=(R-15)*.29;w===1&&L<.04||x(w*(5.14+t()*.036),1.76,L,.29,3.65,.088,s,$(),0,n/2)}for(let R of[-5,-1.74,1.74,5])x(R,1.79,w*4.29,.222,3.65,.24,s,u,.009),x(R,.145,w*4.29,.285,.31,.295,o,m,.025);for(let R of[-4.25,-.07,4.25])x(w*5,1.8,R,.235,3.65,.24,s,u,.014),x(w*4.52,2.92,R,.147,1.67,.169,s,u,.008,0,w*.79);x(0,3.38,w*4.25,10.4,.26,.25,s,u),x(w*5,3.38,0,.25,.26,9,s,u),x(-1.67,.24,-4.32,6.56,.14,.12,s,u),w<0&&I(0,w*4.34,17,2.45),I(4.8*w,0,2,12)}for(let w=-12;w<=12;w++)x(w*.46,3.74,0,.455,.1,10.32,s,$(),0,0,0,-.044);for(let w of[-4.25,-2,0,2,4.25])x(0,3.375+.044*w,w,10.4,.216,.22,s,u,.01);for(let w=-5;w<=5;w++)x(w,3.58,0,.13,.167,10.18,s,u,0,0,0,-.044);x(0,.37,-3.63,2.35,.76,1.51,N,11241584),x(0,1.44,-4.075,2.35,1.59,.56,N,5260867),x(0,.745,-3.53,2.43,.138,1.56,o,4800053,.024);for(let w of[-1.066,1.066])x(w,1.375,-3.635,.208,1.192,1.275,N,7690051),x(w,1.475,-3.03,.074,1.38,.074,a,v);let ne=new Ht(.39,1,1.08,4,1,!1,n/4);ne.scale(1.92,1,1.21),S(ne,a,3550504,0,2.63,-3.62),x(0,2.073,-3.62,2.77,.149,1.763,a,v,.019),x(0,3.418,-3.62,1.06,.77,.685,a,2695972);for(let w=-1.27;w<1.34;w+=.19)y(w,2.072,-2.73,.018,.018,.034,a,8880506,n/2,0,8);for(let w=0;w<110;w++){let R=t()*1.86-.93,L=-2.88-t()*.47;P(R,.82+t()*.07,L,.1,.069,.081,t()<.32?c:o,t()<.5?14958344:4726806)}let ye=Yf(i,0,.81,-3.26),pe=M(0,1.26,-2.78,16742438,8,6),he=U(0,1.18,-2.7,3.6,16737557,.58);I(0,-3.04,5,2.4);function ve(w,R){I(w,R,3.6,1.95);for(let L of[-1,1]){for(let Z of[-1,1])x(w+.96*L,.43,R+Z*.31,.125,.86,.125,s,u,.01),I(w+.96*L,R+Z*.31,.51,.51);x(w,.73,R+L*.32,2.16,.17,.09,s,u),x(w+.96*L,.28,R,.1,.12,.81)}x(w,.22,R,2.11,.1,.11);for(let L=-2;L<=2;L++)x(w,.87,R+L*.193,2.32,.125,.19,s,f,.009);for(let L of[-1,1])y(w+.96*L,.74,R+.38,.025,.025,.04,a,v,n/2)}function be(w,R,L=1){I(w,R,1.46*L,1.46*L),y(w,.23*L,R,.434*L,.369*L,.46*L,s,u,0,0,14),y(w,.69*L,R,.37*L,.434*L,.46*L,s,f,0,0,14);for(let Z of[.09,.36,.57,.84]){let re=(Z>.2&&Z<.7?.438:.398)*L;y(w,Z*L,R,re,re,.062*L,a,v,0,0,14)}y(w,.923*L,R,.357*L,.357*L,.02,s,u)}ve(-3.25,-3.65),ve(3.25,-3.65),be(-4.45,-2.74),be(-4.34,-1.78,.84),ve(3.73,2.9),x(3.73,.942,2.9,2.21,.014,.85,o,6104348);for(let w of[2.5,3.3])x(3.73,.952,w,2.2,.006,.014,a,g);for(let w of[1.52,2.12])x(4.99,w,1.63,.1,.125,2.95,s,u);x(-4.57,.87,.54,.78,.125,1.24,s,f);for(let w of[-4.83,-4.31])for(let R of[.04,1.05])x(w,.42,R,.09,.85,.09,s,u);x(-4.57,.65,.54,.75,.15,1.13,s,u);for(let w=0;w<4;w++)for(let R=0;R<5-w;R++){let L=-4.1+R*.19+w*.09,Z=-3.53+t()*.15;y(L,1.02+w*.16,Z,.097,.094,.67,s,u,n/2,0,9),y(L,1.02+w*.16,Z+.338,.082,.082,.01,s,13345139,n/2,0,9)}for(let w of[-1,1])x(-2.76+w*.38,1.06,-3.61,.049,.26,.74),x(-2.76,1.06,-3.61+w*.36,.8,.26,.045);for(let w=0;w<35;w++)P(-3.03+t()*.54,1.19+t()*.1,-3.87+t()*.51,.104,.113,.098,o,t()<.5?3289907:6841185);for(let w of[-3.98,-3.74])for(let R=0;R<3;R++)x(-3.05,1.92+R*.33,-4.17,2.12,.137,.081,s,u);for(let w=0;w<7;w++){let R=-3.96+w*.282,L=1.95+t()*.25;y(R,L,-4.03,.022,.025,.7,s,f),x(R,L+.31,-4.03,.216,.131,.12,a,v,.015),y(R,2.25,-4.07,.015,.015,.19,a,g,n/2)}let Ue=-1.72,Fe=.46;I(Ue,Fe,2.2,1.8),y(Ue,.325,Fe,.38,.444,.65,s,u,0,0,13);for(let w of[.095,.58])y(Ue,w,Fe,w<.4?.46:.404,w<.4?.46:.404,.054);x(Ue,.69,Fe,.68,.126,.361,a,v,.024),x(Ue,.812,Fe,.378,.23,.29,a,v,.03),x(Ue,.953,Fe,.832,.179,.338,a,5855321,.028),x(Ue,1.055,Fe,.876,.065,.342,a,11183521,.012),y(Ue-.62,.975,Fe,.017,.145,.473,a,7367783,0,n/2),x(Ue+.45,.93,Fe,.25,.134,.282,a,v,.02),x(Ue+.12,1.105,Fe+.12,.066,.056,.58,s,f,.012,-.53),x(Ue+.22,1.158,Fe-.057,.32,.138,.136,a,6380629,.016,-.53);for(let w=0;w<5;w++)for(let R=0;R<5-w;R++)y(-4.5+R*.38+w*.19,.19+w*.33,3.51,.19,.19,1+t()*.21,s,f,n/2,0,10);x(0,2.86,4.49,1.16,.57,.088,s,9657912,.012);for(let w of[-.442,.442]){x(w,3.21,4.459,.045,.36,.048,a,v);for(let R of[2.67,3.05])y(w,R,4.55,.024,.022,.04,a,9799028,n/2)}ue(0,2.875,4.553,.19,0),I(4.21,1.12,2.52,3.6),x(4.29,.392,1.12,1.32,.19,2.31,s,u,.027);for(let w of[-1,1])for(let R of[-1,1])x(4.29+w*.598,.34,1.12+R*1.08,.126,.681,.126,s,f,.019);x(4.29,.552,1.12,1.21,.231,2.17,o,14796193,.087),x(4.29,.696,.421,.94,.222,.491,o,15126954,.1,.062),x(4.29,.652,1.52,1.237,.125,1.374,o,6702388,.04);for(let w of[1.01,1.07,1.98,2.04])x(4.29,.715,w,1.212,.013,.032,o,8873282);let De=new pt({map:s.map,vertexColors:!0}),B=new pt({map:N.map,vertexColors:!0});i.background=new Oe(11381148),i.fog=new Gi(11314065,.018);for(let[w,R,L]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){I(w,R,1.83,1.68,.023,.7),y(w,.55*L,R,L,.83*L,1.1*L,De,f),y(w,1.65*L,R,.83*L,L,1.1*L,De,u);for(let Z of[.24,1,1.95])y(w,Z*L,R,(Z===1?1.01:.89)*L,(Z===1?1.01:.89)*L,.06,c,4470834)}for(let w=0;w<5;w++){let R=2.37+w%3*.75,L=w<3?.332:.98;x(R,L,-8.43,.721,.635,.619,De,f);for(let Z of[-1,1])x(R,L+.269*Z,-8.1,.732,.073,.054,De,u);x(R,L,-8.086,.818,.067,.041,De,u,0,0,.658)}S(new hn(.682,.05,7,44),De,u,3.42,.69,-7.93,.18);for(let w=0;w<7;w++)x(3.42,.69,-7.93,.034,1.39,.036,De,u,0,0,w*n/7,.18);y(3.42,.69,-7.93,.104,.104,.25,De,f,n/2),I(3.13,-8.47,4.3,2.26,.023,.8);for(let w=0;w<350;w++){let R=1.69+t()*8.04,L=-4.7-t()*3.92,Z=.023+t()**3*.086;P(R,.002,L,Z,Z*.49,Z*.695,B,t()<.6?8546373:7693658)}for(let w=0;w<5;w++)S(new hn(.162+w*.011,.011,6,22).scale(.79,1.82,1),s,15711864,-2.024,2.47,-3.993+w*.018,0,.21,w*.046);function ue(w,R,L,Z,re){let de=new hn(Z,.024,6,26,n*1.52);de.scale(1,1.19,.48),de.rotateZ(n*.746+re),S(de,a,9801866,w,R,L),y(w,R+Z*1.01,L-.03,.017,.017,.132,a,v,n/2);for(let xe=0;xe<7;xe++){let se=re+n*(.84+.22*xe);y(w+Z*Math.cos(se),R+1.19*Z*Math.sin(se),L+.014,.009,.009,.004,l,1380622,n/2,0,6)}}x(-3.01,2.73,-4.177,2.55,.203,.119,s,f);for(let w=0;w<6;w++)ue(-4.02+w*.388,2.62,-4.044,.121+t()*.03,t()*.37-.18);for(let w of[-1.74,1.74])for(let R=0;R<2;R++)ue(w,1.59+R*.39,-4.109,.127,t()*.27-.145);x(-1.54,.079,-.586,.66,.128,.512,s,f);for(let w of[-1,1])x(-1.54+w*.312,.18,-.586,.04,.19,.51,s,u),x(-1.54,.18,-.586+w*.24,.635,.19,.042,s,u);for(let w=0;w<47;w++){let R=-1.74+t()*.4,L=-.73+t()*.31,Z=.153+w*.0019;y(R,Z,L,.01,.001,.137,a,8617073,0,n/2,6),y(R-.065,Z,L,.02,.02,.011,a,11182743,0,n/2,6)}I(-1.54,-.61,1.03,.93);for(let w=0;w<1;w++)x(3.98,.982+w*.092,-3.78,.396,.088,.48,o,[7613985,2572346,u,8274468][w],.016,w*.113);for(let w of[-1,1]){x(3.17+w*.161,.954,-3.42,.31,.046,.432,l,15390384,.008,0,w*.062);for(let R=0;R<10;R++)x(3.17+w*.161,.988,-3.57+R*.033,.172+t()*.059,.003,.006,l,u)}y(2.61,1.279,-3.65,.022,.028,.68,a,g),y(2.61,.97,-3.65,.114,.165,.075,a,g),x(2.61,1.57,-3.65,.674,.027,.034,a,g);for(let w of[-1,1]){let R=2.61+w*.27;y(R,1.21,-3.65,.144,.083,.056,a,g);for(let L of[-1,1])x(R+.053*L,1.4,-3.65,.008,.361,.008,a,g,0,0,L*.32)}function J(w,R,L){for(let Z=R+.23;Z<3.42;Z+=.114)S(new hn(.047,.009,5,10).scale(.73,1.6,1),a,v,w,Z,L,0,Z%.228<.114?0:n/2);y(w,R,L,.106,.106,.298,c,16763498);for(let Z=0;Z<6;Z++)x(w+.112*Math.sin(Z*n/3),R,L+.112*Math.cos(Z*n/3),.018,.341,.018,a);y(w,R+.205,L,.052,.175,.131),y(w,R-.167,L,.142,.119,.058),U(w,R,L,.99,16755277,.53),M(w,R,L,16753232,1.64,4)}J(-2.33,2.34,-2.96),J(-1.87,2.54,3.26),i.add(new ao(12898011,11375226,.345)),M(3.59,2.2,-4.75,15791359,6.8,6),M(5.46,2.51,-1.18,14281727,6.21,6),M(0,2.24,5.43,16768420,10.6,6),M(-1.4,2.7,.7,16758132,1.32,4.8);let ee=i.children.filter(w=>w.isPointLight);for(let[w,R]of p){let L=Jf(R);if(w===B||w===De){let{position:re,normal:de,color:xe}=L.attributes;for(let se=0;se<re.count;se++){let me=.46+.35*Math.min(1,re.getY(se)*.52)+.16*de.getZ(se)+.19*de.getY(se);xe.setXYZ(se,me*xe.getX(se),me*xe.getY(se),me*xe.getZ(se))}}R.forEach(re=>re.dispose());let Z=w;if(e&&!w.isMeshBasicMaterial){let{position:re,normal:de,color:xe}=L.attributes,se=new r,me=new r,Re=new r;for(let Ie=0;Ie<re.count;Ie++){se.fromBufferAttribute(re,Ie),me.fromBufferAttribute(de,Ie);let we=.06+.009*me.y,Ze=.052+.018*me.y,ze=.048+.031*me.y;for(let Ke of ee){Re.subVectors(Ke.position,se);let W=Re.length();if(W>=Ke.distance)continue;let Me=Math.max(0,me.dot(Re)/W),ie=Ke.intensity*Me*(1-(W/Ke.distance)**4)**2/(n*Math.max(.05,W**1.65));we+=Ke.color.r*ie,Ze+=Ke.color.g*ie,ze+=Ke.color.b*ie}xe.setXYZ(Ie,we*xe.getX(Ie),Ze*xe.getY(Ie),ze*xe.getZ(Ie))}w.map&&(w.map.anisotropy=1),Z=new pt({map:w.map,vertexColors:!0})}i.add(new rt(L,Z))}let j=new lt,G=[],z=[];for(let w=0;w<300;w++)G.push(t()*8-4,t()*3.5,t()*7-3.5),z.push(.85,.65,.31);j.setAttribute("position",new He(G,3)),j.setAttribute("color",new He(z,3));let T=new Gr(j,new Xi({size:.023,map:d,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));i.add(T);let b=new lt,O=new He(new Float32Array(135),3);return b.setAttribute("position",O),i.add(new Gr(b,new Xi({size:.016,color:16756039}))),w=>{D.update(w),ye.value=w;let R=document.getElementById("working")?1:0;T.position.y=.13*Math.sin(w*.47);for(let L=0;L<45;L++){let Z=(w*(.5+.24*Math.cos(L))+L*.3351)%1;O.setXYZ(L,Math.cos(L*74)*.79+.065*Math.sin(w*3+L),.86+Z*(1+R*.6),-2.78-.14*Math.sin(L))}O.needsUpdate=!0,pe.intensity=7.8+R*(4+3*Math.sin(w*10))+.64*Math.sin(12*w)+.42*Math.sin(18.4*w),he.material.opacity=.56+.055*Math.sin(12*w)}}var dr=["Refine","Smelt","Trade","Forge","Rest"],hs="makers-practice-v1",jf="makers-intro-v1";function Qf(i){let e=!1,t,n=0,r=!1,s=i.shop;function o(m){Reflect.deleteProperty(s,"lots"),Reflect.deleteProperty(s,"shift"),Object.assign(s,m.shop),Object.assign(i,m,{shop:s})}function a(){try{return JSON.parse(localStorage.getItem(hs)||"null")}catch{return null}}function l(){try{return localStorage.setItem(hs,JSON.stringify({career:i,stage:n})),sessionStorage.setItem(hs,"playing"),!0}catch{return!1}}function c(){r=!0;try{localStorage.setItem(jf,"yes")}catch{}}function h(m=!1){if(e)return;let v=m&&a();t=structuredClone(i),e=!0,n=v?v.stage:0,o(v?v.career:{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1,shop:as()}),c(),l()}function d(){if(e){n<8&&l(),o(t),e=!1;try{sessionStorage.removeItem(hs),n===8&&localStorage.removeItem(hs)}catch{}}}try{r=!!localStorage.getItem(jf),sessionStorage.getItem(hs)&&a()&&h(!0)}catch{}let f=[[0,"ref0","Make charcoal","Select the hardwood recipe. Watch the clock as you work. Each batch spends stamina, adds charcoal to your supplies and earns Smithing XP."],[1,"smelt0","Recover metal","Select the river watch relic. It leaves your inventory and gives you metal, experience and a new design."],[3,"nails","Earn your first silver","Make one batch of nails. In career, Journal \u2192 Production stocks batches or assigns Mira to orders. The sale earns 3 silver and brings you to Smithing 5, unlocking the design menu."],[3,"stamp","Choose your signature","Select Choose your mark. Pick a symbol and trace the numbered points once. Future work will carry your signature."],[3,"craft","Finish your first piece","For this lesson only, borrow Smithing 100. Open the forge, choose all four parts and forge a sword. Choose Commission to inspect it."],[5,"inspect0","Inspect and deliver","Select Inspect to return to the finished piece. Choose a finish, then deliver it to Captain Mara."],[2,"buy0","Buy supplies","Buy four hardwood for 3 silver. Compare your stock and remaining balance before you buy."],[4,"sleep","End your shift","In career the bed also saves games. Rest advances wages and deadlines. This restores stamina and refreshes the free salvage at Trade."]];function u(){e&&(n===0&&s.stock[1]&&n++,n===1&&s.stock[4]>=2&&n++,n===2&&s.practice&&Je(s)>=5&&n++,n===3&&i.signature&&n++,n===4&&(s.end=Math.max(4,s.end),s.xp=Math.max(1e3,s.xp)),n===4&&s.items.some(m=>m.id&&m.type===0)&&n++,n===5&&i.count&&n++,n===6&&s.stock[0]>=10&&n++,n===7&&s.day>1&&n++)}return{get active(){return e},get intro(){return!r},get resumable(){return a()?.stage<8},get stage(){return n},get task(){return f[n]},get total(){return f.length},start:h,leave:d,dismiss:c,save(){return u(),l()}}}var qh=[...dr,"Guild poster","Market rates","Coffee & food","Display"],$l=[[-3.23,1.45,-3.52,-3.22,-2.13],[0,1.85,-3.1,0,-1.62],[3.28,1.55,-3.62,3.28,-2.18],[-1.74,1.32,.46,-1.72,1.85],[4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12]],Ny=[[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],[-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],[-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],[-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]];function Yh(i,e){let t=Math.abs(i)<4.56&&e>-3.78&&e<3.95,n=Math.abs(i)<1.2&&e>=3.9&&e<4.85,r=Math.abs(i)<7.26&&e>4.63&&e<11.22;return(t||n||r)&&!Ny.some(([s,o,a,l])=>i>s-.22&&i<o+.22&&e>a-.22&&e<l+.22)}function Fy(i,e,t,n){let s=[{x:i,z:e,prev:null}],o=new Set;for(let a=0;a<s.length;a++){let l=s[a];if(Math.hypot(l.x-t,l.z-n)<.15){let c=[{x:t,z:n}];for(let h=l;h.prev;h=h.prev)c.push(h);return c.reverse()}for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let d=l.x+.16*c,f=l.z+.16*h,u=Math.round(d/.16)*100+Math.round(f/.16);!o.has(u)&&Yh(d,f)&&(o.add(u),s.push({x:d,z:f,prev:l}))}}return[]}function ep(i,e,t,n,r,s,o,a){i.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips">WASD to walk &nbsp; \xB7 &nbsp; Drag to look &nbsp; \xB7 &nbsp; E to interact &nbsp; \xB7 &nbsp; H to hide labels</div>';let l=ue=>document.getElementById(ue),c=l("walkCanvas"),h=l("use"),d=l("stick"),f=qh.map((ue,J)=>{let ee=document.createElement("button");return ee.className="pin",ee.id="walk"+J,ee.textContent=ue,ee.onclick=()=>ve(J),l("places").append(ee),ee}),u,m,v,g,p,S,x=document.getElementById("scene").getContext("webgl2"),y=x?.getExtension("WEBGL_debug_renderer_info"),P=y&&/swiftshader|llvmpipe|software/i.test(x.getParameter(y.UNMASKED_RENDERER_WEBGL)),E=new F(-1.48,1.59,10.43),I=new F,U=0,M=-.202,_=-.058,C=0,N=0,D=0,k=-1,H=[],V=-1,K=0,X=0,oe=null,ae=!1,le=!0,Ae=new Set,_e=(ue,J,ee)=>Math.min(ee,Math.max(J,ue)),$=Xf(s);function ne(){ae&&t()&&$.start()}document.addEventListener("pointerdown",ne),document.addEventListener("keydown",ne),l("sound").addEventListener("click",()=>{ne(),$.volume()});function ye(){if(!v||!c.clientWidth)return;let ue=c.clientWidth,J=c.clientHeight;m.aspect=ue/J,m.fov=_e(89-17*ue/J,56,82),m.updateProjectionMatrix(),v.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((P?61e4:33e5)/(ue*J)))),v.setSize(ue,J,!1),le=!0}function pe(){u=new Hi,u.background=new Oe(2365713),u.fog=new Gi(3154204,.037),m=new It(64,1,.038,78),v=new ts({canvas:c,antialias:!P,powerPreference:"high-performance"}),g=Kf(u,P),Gf(u),p=zf(u),S=Vf(u,o,a),new ResizeObserver(ye).observe(c),ye()}function he(){Ae.clear(),H=[],V=-1,oe=null,K=X=0,d.firstElementChild.style.transform=""}function ve(ue){if(!ae)return;r(),he(),V=ue;let[,,,J,ee]=$l[ue];H=Fy(E.x,E.z,J,ee),H.length||(V=-1,le=!0)}function be(ue){he(),document.pointerLockElement===c&&document.exitPointerLock(),e(ue>=5?ue+4:ue)}function Ue(ue,J){!ae||n()||(H=[],V=-1,M-=ue*.0036,_=_e(_-J*.0036,-1.24,1.27),le=!0)}function Fe(){k!==-1?be(k):h.dataset.station&&ve(+h.dataset.station)}h.onclick=Fe;function De(){k=-1;let ue=1/0,J=c.clientWidth,ee=c.clientHeight;for(let G=0;G<$l.length;G++){let[z,T,b]=$l[G],O=Math.hypot(z-E.x,b-E.z);I.set(z,T,b).project(m);let w=O<2.18,R=Math.abs(I.x)+O*.13;w&&I.z<1&&Math.abs(I.x)<1.18&&R<ue&&(k=G,ue=R);let L=f[G];L.hidden=E.z>5&&G!==0&&G!==1||I.z>1||I.z<0||Math.abs(I.x)>.94||I.y>.84||I.y<-.88||V>=0,L.hidden||(L.style.left=_e((I.x+1)*J/2,48,J-48)+"px",L.style.top=_e((1-I.y)*ee/2,70,ee-96)+"px")}k>=0&&(f[k].hidden=!0);let j=f.filter(G=>!G.hidden);for(let G=0;G<j.length;G++)for(let z=0;z<G;z++){let T=j[G],b=j[z];Math.abs(parseFloat(T.style.left)-parseFloat(b.style.left))<106&&Math.abs(parseFloat(T.style.top)-parseFloat(b.style.top))<43&&(T.style.top=parseFloat(b.style.top)+46+"px")}h.hidden=V<0&&k<0,h.hidden||(h.textContent=V>=0?"Walking to "+qh[V]+"\u2026":"E  \xB7  "+qh[k]),h.disabled=V>=0}function B(ue){if(!ae)return;if(N=requestAnimationFrame(B),!t()){he(),$.volume(),le=!0,C=ue;return}let J=Math.max(0,Math.min(H.length?.42:.12,(ue-C)/1e3));C=ue;let ee=R=>Number(Ae.has(R)),j=ee("d")-ee("a")+K,G=ee("s")-ee("w")+X,z=E.x,T=E.z,b=!1,O=-1;if(P&&!le&&!H.length&&!Ae.size&&!K&&!X&&ue-U<(n()?800:160))return;if(U=ue,!n()){let R=ee("arrowright")-ee("arrowleft"),L=ee("arrowdown")-ee("arrowup");if((R||L)&&Ue(R*J*500,L*J*400),H.length){let Z=J*3.55;for(;H.length&&Z>0;){let me=H[0],Re=Math.hypot(me.x-E.x,me.z-E.z);Re<=Z?(E.x=me.x,E.z=me.z,Z-=Re,H.shift()):(E.x+=(me.x-E.x)*Z/Re,E.z+=(me.z-E.z)*Z/Re,Z=0)}let[re,de,xe]=$l[V],se=Math.atan2(E.x-re,E.z-xe)-M;M+=Math.atan2(Math.sin(se),Math.cos(se))*Math.min(1,J*7),_+=(-.21-_)*Math.min(1,J*6),b=!0,H.length||(O=V,M=Math.atan2(E.x-re,E.z-xe),_=[5,6].includes(O)?.1:O===7?-.4:O===8?-.04:-.26)}else if(j||G){let Z=J*(Ae.has("shift")?3.8:2.35)/Math.max(1,Math.hypot(j,G)),re=E.x+(j*Math.cos(M)+G*Math.sin(M))*Z,de=E.z+(G*Math.cos(M)-j*Math.sin(M))*Z;Yh(re,E.z)&&(E.x=re),Yh(E.x,de)&&(E.z=de),b=!0}}let w=Math.hypot(E.x-z,E.z-T);b&&(D+=w*7.8),m.position.copy(E),m.position.y+=w?.012*Math.sin(D):0,m.rotation.set(_,M,0,"YXZ"),m.updateMatrixWorld(),(b||le||O>=0)&&(De(),le=!1),O>=0&&(be(O),le=!0),$.update(Math.hypot(E.x,E.z+3.2),w),g(ue*.001),p(ue*.001),v.render(u,m)}return document.addEventListener("keydown",ue=>{if(document.getElementById("working")||!ae||!t()||ue.altKey||ue.ctrlKey||ue.metaKey)return;let J=ue.key.toLowerCase();if(J==="h"&&!ue.repeat&&!n()){i.classList.toggle("quiet");return}if(J==="j"&&!n()&&!ue.repeat){be(-1);return}if(J==="escape"){he(),r();return}n()||["INPUT","SELECT"].includes(ue.target.tagName)||(J==="e"&&!ue.repeat&&V<0&&k>=0&&Fe(),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(J)&&(ue.preventDefault(),Ae.add(J),V=-1,H=[],le=!0))}),window.addEventListener("keyup",ue=>Ae.delete(ue.key.toLowerCase())),window.addEventListener("blur",he),c.onpointerdown=ue=>{if(n()){r();return}c.focus(),c.setPointerCapture(ue.pointerId),oe={id:ue.pointerId,x:ue.clientX,y:ue.clientY}},c.onpointermove=ue=>{oe?.id!==ue.pointerId||document.pointerLockElement===c||(Ue(ue.clientX-oe.x,ue.clientY-oe.y),oe.x=ue.clientX,oe.y=ue.clientY)},c.onlostpointercapture=()=>oe=null,c.ondblclick=()=>{n()||c.requestPointerLock?.()?.catch?.(()=>{})},document.addEventListener("mousemove",ue=>{document.pointerLockElement===c&&Ue(ue.movementX,ue.movementY)}),d.onpointerdown=ue=>{d.setPointerCapture(ue.pointerId),H=[],V=-1,d.onpointermove(ue)},d.onpointermove=ue=>{if(!d.hasPointerCapture(ue.pointerId))return;let J=d.getBoundingClientRect(),ee=ue.clientX-J.left-J.width/2,j=ue.clientY-J.top-J.height/2,G=Math.max(28,Math.hypot(ee,j));K=ee/G,X=j/G,d.firstElementChild.style.transform="translate("+K*27+"px,"+X*27+"px)"},d.onlostpointercapture=()=>{K=X=0,d.firstElementChild.style.transform=""},{go:ve,exhibit(ue){S?.(ue)},set(ue){he(),$.volume(),cancelAnimationFrame(N),ae=ue,ue?(v||pe(),ye(),le=!0,C=performance.now(),N=requestAnimationFrame(B)):document.pointerLockElement===c&&document.exitPointerLock()},pause(){document.pointerLockElement===c&&document.exitPointerLock(),he(),le=!0}}}function tp(i,e,t,n,r,s,o,a,l,c,h,d){let f=G=>document.getElementById(G),u=f("desk"),m=f("shop"),v=document.querySelector("main"),g=-1,p="",S=!1,x=()=>!m.hidden&&!document.querySelector("dialog[open]:not(#working)"),y=ep(f("world"),D,x,()=>S,E,l,mt,rs);function P(G){y.go(G)}function E(){S=!1,m.classList.remove("reading"),y.pause()}f("log").onclick=()=>S?E():D(),new MutationObserver(()=>{m.hidden&&y.set(!1)}).observe(m,{attributes:!0,attributeFilter:["hidden"]});function I(){if(!c.task)return;let G=c.task[0];G===5?D(5):P(G)}function U(){let G=f("lesson");if(G.hidden=!c.active,u.querySelectorAll(".target").forEach(Z=>Z.classList.remove("target")),!c.active)return;if(!c.task){let Z="<small>TRAINING COMPLETE</small><p>You delivered Last Crossing, bought supplies and rested. Your practice balance is "+i.silver+' silver.</p><button class="primary finishLesson">Return to career</button>';G.innerHTML=Z,f("advice").innerHTML=Z,document.querySelectorAll(".finishLesson").forEach(re=>re.onclick=h);return}let[z,T,b,O]=c.task,w=z===5?"Inventory":dr[z],R="<small>FIRST SHIFT \xB7 "+(c.stage+1)+" / "+c.total+"</small>",L='<button class="route">'+(z===5?"Open ":"Walk to ")+w+" \u2192</button>";G.innerHTML=R+"<strong>"+b+"</strong>"+L,f("advice").innerHTML=R+"<p>"+(g===z?O:"Next, "+b.toLowerCase()+".")+"</p>"+(g===z?"":L),document.querySelectorAll(".route").forEach(Z=>Z.onclick=I),u.querySelectorAll(".action,.primary,select,.row button").forEach(Z=>{Z.id!==T&&!Z.closest(".deskNav")&&!Z.id.startsWith("visit")&&(Z.disabled=!0)}),g===z&&f(T)&&(f(T).classList.add("target"),(T==="stamp"||T==="craft")&&f("designInfo")&&(f("designInfo").open=!1))}let M=new Map;function _(G,z,T=!0,b="",O="action"){let w="act"+M.size;return M.set(w,z),`<button data-act="${w}" ${b?'id="'+b+'"':""} class="${O}" ${T?"":"disabled"}>${G}</button>`}let C=(G,z,T="")=>_(G,z,!0,T,"link"),N=1;function D(G=-1){N=1,y.pause(),S=!0,m.classList.add("reading"),g=G,p="",ee(),u.scrollTop=0}function k(G){G&&(p=G,t(),n(330+Je(e)*2),ee(),u.scrollTop=0)}function H(){return'<hr><small>SUPPLIES</small><div class="bag">'+Pt.map((G,z)=>`<span><b>${e.stock[z]}</b> ${G}<div class="by">${zn(si(e)[z])}</div></span>`).join("")+"</div>"}function V(){return e.stamina<10?[4,"Rest at the cot to recover stamina."]:e.stock[1]?!e.practice&&!e.stock[2]?[2,"Collect ore at the counter for your practice batch."]:e.practice?!ar(e)||e.stock[4]<2?e.items.length?[1,"Smelt a spare weapon for metal and designs."]:!e.stock[2]&&e.stock[3]<2?[2,"Collect iron ore at the counter."]:[0,"Refine ore and crude iron for more practice."]:Je(e)<10?[0,"Refine supplies to reach Smithing 10 for your first dagger."]:e.stamina<30?[4,"Rest before starting a new piece."]:[3,"Visit the forge. Your highest available family depends on Smithing."]:[3,"Make a batch of nails at the anvil."]:e.stock[0]>=2?[0,"Refine hardwood into charcoal."]:[2,"Collect hardwood from the trading counter."]}function K(){let[G,z]=V();return"<p>"+z+"</p>"+_("Walk to "+dr[G]+" \u2192",()=>P(G),!0,"next")}function X(){let G=o();return(c.active?"":'<div class="milestone">'+Hl(e)+"</div>"+_(Je(e)<30&&!ls(e).length?"Visitors arrive at Smithing 30":"Village orders \xB7 "+ls(e).length,()=>D(8),!0,"orders")+_("Production & staff",()=>D(7),!0,"staff"))+(c.active?"":'<div class="two">'+_("Guild poster",()=>P(5),!0,"visitPoster")+_("Market rates",()=>P(6),!0,"visitMarket")+_("Coffee & food",()=>P(7),!0,"visitFood")+_("Display",()=>P(8),!0,"visitDisplay")+"</div>")+"<small>RIVER GATE \xB7 DAY "+e.day+"</small><h1>The smithy</h1>"+(ar(e)?"<p>Commission \xB7 "+G.title+'</p><div class="by">'+G.client+" awaits a sword \xB7 Smithing 100.</div>":'<p>Earn your place at the anvil before taking a commission.</p><div class="by">'+(e.practice?"\u2713":"\u25C7")+" Make nails &nbsp; \xB7 &nbsp; "+Math.min(5,Je(e))+" / 5 Smithing</div>")+"<hr><small>NEXT STEP</small>"+K()+('<hr><small>WALK TO</small><div class="two">'+dr.map((z,T)=>_(z,()=>P(T),!0,"visit"+T)).join("")+"</div>")+H()}function oe(){return'<div class="by">Smithing '+Je(e)+" \xB7 "+e.stamina+" stamina</div>"}let ae=(G,z,T)=>Xl(e,G,z,n,T),le=Wf(i,_,k,D,ae);function Ae(){if(!x()||Ai||c.active||Je(e)<30||document.hidden)return;let G=e.shift,z=G.orders.find(w=>!w.due&&!w.seen);if(!z||G.visitDay===e.day)return;y.pause();let T=document.createElement("dialog");T.id="visitor";let b={},O=(w,R,L,Z)=>(b[Z]=R,'<button id="'+Z+'" class="'+(Z.startsWith("accept")?"primary":"sub")+'">'+w+"</button>");T.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+le.orders(z,O)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(T),T.onclose=()=>T.remove(),T.onclick=w=>{let R=w.target.id;(R==="later"||b[R])&&(T.close(),T.remove(),b[R]&&(D(8),b[R]()))},T.showModal(),z.seen=!0,G.visitDay=e.day,t(),n(580)}function _e(){return"<p>One serving of each per day. Stamina stops at 100.</p>"+zh.map((G,z)=>{let T=e.shift.meals?.[z]===e.day;return _(G.name+" \xB7 "+G.price+' silver<div class="by">'+(T?"Back tomorrow":"+"+G.gain+" stamina")+"</div>",()=>k(Nf(i,z)),!T&&e.stamina<100&&i.silver>=G.price,"meal"+z)}).join("")+_("Return to work",E)}function $(){return[!1,!0].map(G=>"<small>"+(G?"Dagger table":"Wall rack")+"</small>"+(Yl(e.items,G).map(z=>'<p class="stockLine">'+d.image(z)+z.name+" \xB7 #"+z.id+" \xB7 "+z.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+_("Inspect stock",()=>d.open(!1,!0))}let ne=performance.now(),ye=0;function pe(){f("log").textContent="Day "+e.day+" \xB7 "+cs(e)+" \xB7 Journal",f("world").style.filter="brightness("+(e.shift.minute<360||e.shift.minute>=1260?.57:e.shift.minute>=1020?.8:1)+")",f("deskTime")&&(f("deskTime").textContent="D"+e.day+" \xB7 "+cs(e).slice(0,5)),f("queue")&&(f("queue").textContent=Xh(e))}setInterval(()=>{let G=performance.now(),z=(G-ne)/1e3;ne=G;let T=qt(e);if(i.loading||Ae(),i.loading||document.hidden||Ai!==e&&!T.queue.length)return;let b=T.queue.length,O=e.day;if(Wl(i,z),(O!==e.day||b!==T.queue.length||G-ye>1e3)&&(ye=G,t(),m.hidden&&(O!==e.day||b!==T.queue.length)&&d.refresh(),!m.hidden&&(O!==e.day||b!==T.queue.length))){let w=u.querySelector(".scrollDesk")?.scrollTop||0;ee(),u.querySelector(".scrollDesk").scrollTop=w}pe()},200),window.addEventListener("pagehide",()=>{!i.loading&&e.shift?.queue.length&&t()});function he(){return c.active?"":'<small>Batch size</small><div class="row">'+Array.from({length:10},(G,z)=>_((N===z+1?"\u25C6":"")+(z+1),()=>{N=z+1,ee()},!0,"batch"+(z+1),"link")).join("")+"</div>"}function ve(){return oe()+he()+Oh(e).map(([[G,z],[T,b],O],w)=>{let R=Mo(e,10)*N,L=oi(e,w?w<4?3.5:5:2.5)*N,Z=lr(e)>=O&&e.stock[G]>=z*N&&(!w||e.stock[1]>=N)&&Ol(e)>=R;return _(z*N+" "+Pt[G]+" \u2192 "+b*N+" "+Pt[T]+(w===7?" + "+N+" crude iron":"")+'<div class="by">'+(lr(e)<O?"Requires Smithing "+O:(w?N+" charcoal \xB7 ":"")+R+" stamina \xB7 "+L.toFixed(1)+"s")+"</div>",()=>ae("Refining "+Pt[T],L,()=>{let re=[],de=e.xp;for(let xe=0;xe<N;xe++){let se=fn(Je(e),O).q;if(!If(e,w))break;Ti(e,T,b,se),w===7&&Ti(e,3,1,se),re.push(se)}k(zn(re)+" \xB7 +"+(e.xp-de)+" XP \xB7 "+b*re.length+" "+Pt[T])}),Z,"ref"+w)}).join("")+H()}function be(){return oe()+he()+"<p>Choose the first piece. The batch consumes the listed pieces in order.</p>"+(e.items.map((G,z)=>{let T=e.items.slice(z,z+N),b=T.reduce((w,R)=>w+oi(e,3+R.tier*.55),0),O=Mo(e,16)*N;return _(T.map(w=>w.name+(w.id?" #"+w.id:"")).join(" + ")+'<div class="by">'+N+" charcoal \xB7 "+O+" stamina \xB7 "+b.toFixed(1)+"s</div>",()=>ae("Salvage \xB7 "+G.name,b,()=>{let w=[],R=[];for(let L of T){let Z=fn(Je(e),L.tier*5).q,re=Pf(e,z);if(!re)break;w.push(Z),R.push(re),Ti(e,L.id?3+L.tier:Math.max(4,L.tier+2),2,Z)}k(zn(w)+" \xB7 "+R.join(" / "))}),T.length===N&&e.stock[1]>=N&&Ol(e)>=O,"smelt"+z)}).join("")||"<p>No salvage. Visit Trade.</p>")+H()}function Ue(G){let z=i.silver-G;return z<0?-z+" silver short":z+" silver left"}function Fe(){return(!c.active&&!e.shift.tools?_("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{i.silver-=45,e.shift.tools=!0,k("Bench improved")},i.silver>=45):"")+(c.active?"":_("Sell from stock \u2192",()=>d.open(!1,!0),!0,"tradeStudio"))+_("Collect salvage \xB7 Free daily",()=>{let G=(e.day-1)%Wt.length,z=Math.min(5,2+Math.floor(Je(e)/20));e.items.push({type:G,tier:z,name:"Salvaged "+Wt[G]}),e.stock[0]+=4,e.stock[2]+=2,e.lootDay=e.day,k("+4 hardwood \xB7 +2 ore \xB7 "+Wt[G])},e.lootDay!==e.day,"loot")+[0,2,1].map(G=>{let z=[3,5,4][G];return _("Buy 4 "+Pt[G]+" \xB7 "+z+' silver<div class="by">'+e.stock[G]+" in stock \xB7 "+Ue(z)+"</div>",()=>{i.silver-=z,c.active||Wl(i,1),e.stock[G]+=4,k("Bought 4 "+Pt[G]+" \xB7 \u2212"+z+" silver")},i.silver>=z,"buy"+G)}).join("")+(e.helper?"<p>Mira \xB7 "+e.energy+" stamina</p>":_('Hire Mira \xB7 30 silver<div class="by">'+Ue(30)+"</div>",()=>{i.silver-=30,e.helper=!0,k("Mira hired \xB7 Open Production to assign work")},i.silver>=30,"hire"))+H()}function De(){if(c.active&&i.signature)return _("Open the forge \xB7 choose four parts",()=>d.open(!1),!0,"craft","primary");let G=c.active?"":_("Open forge \u2192",()=>d.open(!1),!0,"forgeStudio","primary"),z=(c.active?"":_("Batch production & staff",()=>D(7)))+_("Make & sell nails \xB7 1 ore \xB7 12 stamina",()=>ae("Nails",oi(e,3),()=>{let T=fn(Je(e),0).q,b=c.active?3:Math.round(3*ss[T]),O=cr(e,12,18,!0);O&&(e.practice++,e.stock[2]--,i.silver+=b,k(O+" \xB7 Sold "+en[T]+" nails for "+b+" silver"))}),e.stock[2]>0&&e.stamina>=12,"nails");return ar(e)?(i.signature?"":_("Choose your mark",s,!0,"stamp","primary"))+G+z+H():G+z+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"+H()}function B(){return c.active?"<p>Sleep until morning. Restore both workers to 100 stamina and refresh salvage.</p>"+_("Rest until day "+(e.day+1),()=>{e.day++,e.stamina=e.energy=100,k("A new day \xB7 Stamina restored")},!0,"sleep","primary")+H():le.bed()}function ue(){return(c.active?"":_(e.shift.goods[0]+" nails \xB7 "+e.shift.goods[1]+" horseshoes \u2192",()=>D(7)))+(c.active?"":_("Browse stock in 3D \u2192",()=>d.open(!1,!0),!0,"stockStudio","primary"))+(e.items.map((G,z)=>'<p class="stockLine">'+(c.active?"":d.image(G))+G.name+" \xB7 Tier "+G.tier+(G.id===e.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(G.id&&!G.type?C("Inspect",()=>r(G),"inspect"+z):"")+(G.id?C(G.id===e.equipped?"Unequip":"Equip",()=>{e.equipped=e.equipped===G.id?null:G.id,k("Loadout updated")}):"")+C("Sell \xB7 "+(G.value||5),()=>{hr(e,z),i.silver+=G.value||5,k("Sold "+G.name)},"sell"+z)+C("Smelt \u2192",()=>P(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")+H()}function J(){return"<p>"+Hl(e)+"</p><p>Endurance "+e.end+" \xB7 +"+e.end*10+"% XP<br>Learning limit "+Bl(e)+" \xB7 "+e.xp+" XP</p>"+_("Raise Endurance \xB7 "+Bh(e)+" points",()=>{e.end++,k("Learning limit raised")},Bh(e)>0,"raise")+'<div class="by">Earn a point every 15 levels. Perks unlock automatically.</div>'+Rf.map(([G,z,T])=>"<p>"+(Je(e)>=G?"\u2713 ":"")+G+" \xB7 "+z+'</p><div class="by">'+T+"</div>").join("")+(e.helper?"<p>Mira \xB7 Smithing "+Math.floor(e.helperXP/10)+" \xB7 "+e.energy+" stamina</p>":"")}function ee(){M.clear(),qt(e),pe(),m.hidden||y.exhibit(e.items),m.dataset.station=String(g),f("meters").innerHTML=C("Smithing "+Je(e)+" \u203A",()=>D(6),"skills")+'<span>Stamina <span class="bar"><div style="width:'+e.stamina+'%"></div></span>'+e.stamina+"</span><span>"+i.silver+" silver</span>"+C("Inventory ("+e.items.length+")",()=>D(5),"bag");let G='<div id="funds"><b id="balance">'+i.silver+" silver</b><span>"+e.stamina+' stamina</span><span id="deskTime">D'+e.day+" \xB7 "+cs(e).slice(0,5)+"</span>"+_("\xD7 Close",E,!0,"shut","link")+"</div>",z=g<0?"":"<small>DAY "+e.day+" \xB7 SMITHING "+Je(e)+" \xB7 "+e.xp+" XP</small><h1>"+[...dr,"Inventory","Perks","Production","Village orders","Guild poster","Market rates","Coffee & food","Finest stock"][g]+"</h1>",T=g<0?X():[ve,be,Fe,De,B,ue,J,le.staff,le.orders,()=>'<img style="width:100%" src="'+Wh+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+Hh+'" alt="Market rates by quality in silver">',_e,$][g](),b='<div class="resources">'+Pt.map((O,w)=>'<span title="'+O+" \xB7 "+zn(si(e)[w])+'">'+To(w)+e.stock[w]+"</span>").join("")+"</div>";f("purse")?.remove(),m.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Je(e)<30?"Visitors at Smithing 30 \xB7 "+Je(e)+" / 30":Hl(e))+"</div>"+b+"</div>"),u.innerHTML=G+b+'<div class="scrollDesk"><div class="row deskNav">'+C("Overview",()=>D())+C("Inventory",()=>D(5))+C("Perks",()=>D(6))+(i.signature&&!c.active?C("Mark",s):"")+"</div><hr>"+z+(a()?"":"<p>Session only \xB7 Storage unavailable</p>")+(p?'<div role="status" id="notice">'+p+"</div>":"")+'<div id="advice"></div>'+(g>=0&&g<=3&&(g===3?e.stamina:Ol(e))<30?_("Low stamina \xB7 Walk to rest",()=>P(4)):"")+T+"</div>",document.querySelectorAll("#shop [data-act]").forEach(O=>O.onclick=M.get(O.dataset.act)),U()}function j(G=!1){let z=m.hidden;m.hidden=!1,v.hidden=!0,p="",E(),y.set(!0),G&&(g=-1),z&&g>=0&&!(c.active&&c.stage>=6)?D(g):ee()}return j}var Ne=i=>document.getElementById(i),mn=Ne("scene"),wn=Ne("panel"),li=document.querySelector("dialog"),np=document.querySelector("article"),$h=new Hi,Jl=new _i(-6,6,4,-4,.1,1e4);Jl.position.z=5e3;$h.add(mt);var Kl=new ts({canvas:mn,alpha:!0,antialias:!0});Kl.setPixelRatio(Math.min(devicePixelRatio,2));var Tn=1,jl=.095,Ql=0,Gn,tn,ip,fr,Jh=0,fs=0,pr=0,rp=0,ds=new Map;function Ri(){mt.rotation.set(jl,Ql,ip,"ZYX"),mt.scale.setScalar(fr*Tn);let i=new F(Jh,0,0).applyQuaternion(mt.quaternion).multiplyScalar(-fr*Tn);mt.position.set(i.x+fs,i.y+pr+tn*.015,0),Kl.render($h,Jl),Ne("zoom").textContent=Math.round(Tn*100)+"%",Ne("hint").textContent=Tn>1?"Drag to pan":"Drag to rotate"}function ec(i,e){Tn=e,Jh=i,fs=pr=Ql=0,jl=.095,Ri()}function Hn(){Nl.value=0,Ne("light").value=0,ec(0,1)}function Kh(){if(!mn.clientWidth)return;Gn=mn.clientWidth,tn=mn.clientHeight;let i=!Ne("atelier").hidden,e=i&&[1,2,4].includes(rp),t=i?Math.max(0,tn-(e?185:155))*(e?.43:.72):tn*.59,n=e?Math.min(Gn*.78,Math.max(tn-110,80)*2.35):Gn*.83;ip=-Math.atan2(t,n),fr=Math.hypot(t,n)/10,Kl.setSize(Gn,tn,!1),Object.assign(Jl,{left:-Gn/2,right:Gn/2,top:tn/2,bottom:-tn/2}),Jl.updateProjectionMatrix(),Ri()}new ResizeObserver(Kh).observe(mn);function Lo(i,e=Gn/2,t=tn*.485){let n=Math.max(1,Math.min(10,Tn*i));fs=(fs-e+Gn/2)*n/Tn+e-Gn/2,pr=(pr+t-tn*.485)*n/Tn-t+tn*.485,Tn=n,n===1&&(Jh=fs=pr=0),Ri()}Ne("minus").onclick=()=>Lo(.8);Ne("plus").onclick=()=>Lo(1.25);Ne("reset").onclick=Hn;Ne("blade").onclick=()=>ec(1.1,2.55);Ne("hilt").onclick=()=>{let i=Math.min(2.4,(tn-165)/fr/3.38,Gn/fr/4.35);ec(-3.21,i),pr=.39*fr*i,Ri()};Ne("seal").onclick=()=>ec(-4.7,Math.min(7,tn/fr*.88));Ne("light").oninput=i=>{Nl.value=i.target.value*.016,Ri()};mn.onwheel=i=>{i.preventDefault(),Lo(Math.exp(-i.deltaY*.0016),i.offsetX,i.offsetY)};mn.ondblclick=i=>Tn>1?Hn():Lo(3,i.offsetX,i.offsetY);mn.onpointerdown=i=>{mn.setPointerCapture(i.pointerId),ds.set(i.pointerId,i)};mn.onlostpointercapture=i=>ds.delete(i.pointerId);mn.onpointermove=i=>{let e=ds.get(i.pointerId);if(!e)return;ds.set(i.pointerId,i);let t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(ds.size===2){let r=[...ds.values()].find(o=>o!==i),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));Lo(s(i)/s(e),(r.offsetX+i.offsetX)/2,(r.offsetY+i.offsetY)/2)}else Tn>1&&!i.shiftKey?(fs+=t,pr-=n):(jl+=n*.014,Ql+=t*.008);Ri()};mn.onkeydown=i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),Ql+=i.key==="ArrowRight"?.15:i.key==="ArrowLeft"?-.15:0,jl+=i.key==="ArrowUp"?.15:i.key==="ArrowDown"?-.15:0,Ri())};var us,Io=!0;function Ii(i=470){if(!Io||!window.AudioContext)return;us??=new AudioContext;let e=us.createOscillator(),t=us.createGain();e.frequency.value=i,e.connect(t),t.connect(us.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,us.currentTime+.7),e.start(),e.stop(us.currentTime+.71)}function sp(){Ne("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(Io?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}sp();Ne("sound").onclick=()=>{Io=!Io,sp(),Ii()};var Ro=["Moonsteel","Midnight","River mist"],ky=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function tc(i){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+is[i].join(" L")+'"/></svg>'}var op="makers-career-v2",Xe={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1},ps=!0;try{let i=localStorage.getItem(op);i?(Xe=JSON.parse(i),!Xe.version&&!localStorage.getItem("makers-before-09")&&localStorage.setItem("makers-before-09",i)):Xe.archive=JSON.parse(localStorage.getItem("makers-v1")||"[]").map(({m:e,f:t,initials:n})=>({m:e,f:t,initials:n||""}))}catch{ps=!1}function Do(){if(Xe.version=11,Ct.active){ps=Ct.save();return}try{localStorage.setItem(op,JSON.stringify(Xe)),ps=!0}catch{ps=!1}}var ai=()=>Dh(Xe.skill),jh=()=>Uh(Xe.count,Xe.skill,Xe.royal),Zh=i=>rr[i.m]+(i.initials?" \xB7 "+i.initials:"");function Uo(i){rs(i.f,i.m,i.initials,i.wear??(gt?.wear||0),i.parts||gt?.parts),Ri()}function ms(i){np.innerHTML=i,li.showModal()}Ne("close").onclick=()=>li.close();Ne("bench").onclick=()=>Po();Ne("help").onclick=()=>ms(`<small>WORKSHOP GUIDE</small><h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD, drag to look and press E near a station. Double-click for mouse look and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Select Training for a guided practice shift. Refine charcoal, smelt the spare weapons, then make nails at Forge. Reach Smithing 5 to create a weapon. Rest at the cot. Visit Trade for free salvage each day.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>Free Forge opens all five families in a separate save. Pick a part, compare styles and choose Forge. Stock lets you inspect or sell your pieces. In career play, visit Forge for the design gallery and Trade to sell. Progress is stored in this browser.</p>`);function Qh(){let i=ai(),e=On[i+1];return`<button id="career"><span>${On[i].name} \u203A</span><span>${Xe.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(Xe.skill-On[i].skill)/(e.skill-On[i].skill):100}%"></div></div>
 <div class="by stats">${Xe.skill} guild points \xB7 ${e?e.skill-Xe.skill+" to "+e.name:"All marks unlocked"}</div>
 ${ps?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function ap(){ms("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+Xe.skill+" guild points \xB7 "+Xe.count+" delivered \xB7 "+Xe.silver+" silver</p>"+On.map((i,e)=>`
 <div class="tier ${e>ai()?"locked":""}"><div class="label">${i.name}<span>${i.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${i.marks.map(t=>tc(t)).join("")}</div></div>`).join("")+"<p>Deliver for 1 guild point or complete the guild trial for 2. The king\u2019s commission opens at Master after the royal steward\u2019s order.</p>")}function eu(){Ne("career").onclick=ap}function No(){if(!gt)return Po();if(!Xe.signature)return tu();let i=jh();wn.innerHTML=Qh()+(Ct.active?'<div class="coach"><small>FIRST SHIFT \xB7 6 / 8</small><p>Drag to rotate and scroll or pinch to zoom. Choose River mist for the 5 silver bonus, then select Deliver.</p></div>':"")+`<small>${gt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(Xe.count+1).padStart(2,"0")}</small><h1>${i.title}</h1>
 <p>\u201C${i.brief}\u201D</p><div class="by">\u2014 ${i.client}</div>
 <div class="label">Finish<span>${Ro[Xe.finish]}</span></div><div class="row">${ky.map((e,t)=>`<button title="${Ro[t]}" aria-pressed="${t===Xe.finish}" class="metal choice ${t===Xe.finish?"selected":""}" style="background:linear-gradient(130deg,${e})"></button>`).join("")}</div>
 <div class="by bonus">+5 silver for ${Ro[i.finish]}${i.finish===Xe.finish?" \u2713":""}</div>
 <button id="edit">${tc(gt.m)}<span>${Zh(gt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${i.fee+(Ct.active?0:gt.value||0)+(i.finish===Xe.finish?5:0)} silver</button>
 <button id="trial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,eu(),wn.querySelectorAll(".metal").forEach((e,t)=>e.onclick=()=>{Xe.finish=t,gt.f=t,Do(),Ii(),No(),wn.querySelectorAll(".metal")[t].focus()}),Ne("edit").onclick=Po,Ne("deliver").onclick=()=>lp(!1),Ne("trial").hidden=Ct.active,Ne("trial").onclick=Oy,Ct.active&&(Xe.finish===i.finish?Ne("deliver"):wn.querySelectorAll(".metal")[i.finish]).classList.add("target"),Uo({...gt,f:Xe.finish})}function tu(){gt=null,nu(),Hn();let i={...Xe.signature||{m:16,initials:""}},e=ai(),t=On.slice(0,e+1).flatMap(r=>r.marks);wn.innerHTML=Qh()+(Ct.active?'<div class="coach"><small>FIRST SHIFT \xB7 4 / 8</small><p>Choose a symbol below. Select Set maker\u2019s mark, then trace the points or use the step button.</p></div>':"")+`<small>SMITH\u2019S SIGNATURE</small><h1>${Xe.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${Xe.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${rr[r]}" class="choice">${tc(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${Xe.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${Xe.signature?"Keep current mark":"View skill unlocks"}</button>`,eu();function n(){Ne("symbol").textContent=rr[i.m],wn.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===i.m),r.setAttribute("aria-pressed",String(t[s]===i.m))}),Uo({...i,f:0,wear:Math.max(0,1-Je(Ci)/28)})}wn.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{i.m=t[s],Ii(),n(),Ne("seal").click()}),e&&(Ne("letters").value=i.initials,Ne("letters").oninput=r=>{i.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=i.initials,n(),Ne("seal").click()}),Ne("sign").onclick=()=>By(i),Ne("cancel").onclick=Xe.signature?()=>{Hn(),No()}:ap,n()}Ne("library").onclick=()=>{let i=Xe.archive;ms("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(i.length?i.map((e,t)=>`<button class="entry">${tc(e.m)}<div>${e.title||"Prototype"} \xB7 #${i.length-t}<div class="by">${Ro[e.f]} \xB7 ${Zh(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>")),np.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{li.close(),gt=null,nu(),Hn();let n=i[t];Uo(n),wn.innerHTML=`<small>COLLECTION \xB7 #${i.length-t}</small><h1>${n.title||"Prototype"}</h1><p>${n.client||"From your original workshop"}</p><div class="by">${n.quality||""}</div>
 <div class="divider"></div><p>${Ro[n.f]} \xB7 ${Zh(n)}</p>${n.paid?`<p>${n.paid} silver \xB7 +${n.gain} guild points</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,Ne("back").onclick=Ne("bench").onclick})};function lp(i){let e=ai(),t=jh();if(!gt||!Ci.items.includes(gt))return;hr(Ci,Ci.items.indexOf(gt));let n=Ct.active?0:gt.value||0,r=Tf(Xe,i);r.silver+=n,r.archive[0].paid+=n,r.archive[0]={...gt,...r.archive[0],m:gt.m,initials:gt.initials},Object.assign(Xe,r),gt=null,Do(),Ii(780);let s=Xe.archive[0];Hn(),Uo(s),wn.innerHTML=Qh()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${t.reply}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${s.paid} silver &nbsp; \xB7 &nbsp; +${s.gain} guild points</p>
 ${e<ai()?`<button class="promotion" id="upgrade">Promoted to ${On[ai()].name}<br><span>${On[ai()].marks.length} new symbols \xB7 ${ai()} initial${ai()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,eu(),Ne("upgrade")&&(Ne("upgrade").onclick=tu),Ne("back").onclick=No}function By(i){let e=is[i.m],t=0;ms("<small>YOUR SIGNATURE</small><h2>"+rr[i.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let n=Ne("trace");function r(){n.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Ne("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Ii(350+t*45),++t<e.length)return r();Xe.signature={...i},Do(),li.close(),Hn(),No()}Ne("step").onclick=s,n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=n.getBoundingClientRect(),[c,h]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-h)<8&&s()}r()}function Oy(){let i={...gt,f:Xe.finish};Hn();let e=[i,{...i,m:(i.m+1)%rr.length},{...i,f:(i.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}wn.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=wn.querySelectorAll(".choice"),n;t.forEach((r,s)=>r.onclick=()=>{n=s,t.forEach(o=>o.classList.toggle("selected",o===r)),Uo(e[s]),Ne("note").textContent=""}),Ne("leave").onclick=Ne("bench").onclick,t[0].click(),Ne("pick").onclick=()=>{if(e[n]!==i){Ii(170),Ne("note").textContent="Look again. The "+(e[n].m===i.m?"finish":"mark")+" is different.";return}lp(!0)}}var Ci=Xe.shop??=as(),gt=null;function nu(){Fo.close(),Ne("shop").hidden=!0,document.querySelector("main").hidden=!1,Kh()}function cp(i){gt=i,Xe.finish=i.f||0,nu(),Hn(),No()}os(Ci);var Ct=Qf(Xe);os(Ci);var Fo=Of(Xe,Do,i=>{rp=i.type,rs(i.f||0,i.m??16,i.initials,i.wear||0,i.parts,i.type),Kh()},(i,e)=>wf(Kl,$h,i,e),Po,cp,Ii,Hn);Ne("free").onclick=()=>{gt=null,Fo.open()};var hp=tp(Xe,Ci,Do,Ii,cp,tu,jh,()=>ps,()=>Io,Ct,dp,Fo);function Po(){Fo.close(),gt=null,hp()}function up(i,e=!1){Fo.close(),li.close(),gt=null,i?Ct.start(e):Ct.leave(),Ne("learn").textContent=Ct.active?"End training":"Training",os(Ci),hp(!0)}function dp(){up(!1)}function fp(){if(document.exitPointerLock?.(),Ct.active){ms('<small>FIRST SHIFT</small><h2>Leave training?</h2><p>Your career is unchanged. You can resume this practice shift from Training.</p><button class="primary" id="stay">Keep learning</button><button id="exitLesson" class="sub">Return to career</button>'),Ne("stay").onclick=()=>li.close(),Ne("exitLesson").onclick=dp;return}ms(`<small>RIVER GATE \xB7 TRAINING</small><h2>Your first shift</h2>
 <p>Captain Mara needs a retirement gift. Learn the shop, earn your first silver and deliver her order in eight guided steps.</p>
 <div class="basics"><b>Move</b><span>WASD or the touch stick</span><b>Look</b><span>Drag or swipe across the yard</span><b>Work</b><span>Press E nearby, or select a station to walk there.</span><b>Journal</b><span>Press J for routes to all five stations.</span></div>
 <p class="by">Practice has its own save. Your career and silver stay untouched.</p>
 <button class="primary" id="beginLesson">${Ct.resumable?"Resume training":"Start training"} \u2192</button>
 <button class="sub" id="trialForge">Free Forge \xB7 Try every design</button><button class="sub" id="skip">Go to my workshop</button>`),Ne("beginLesson").onclick=()=>up(!0,!0),Ne("trialForge").onclick=()=>{li.close(),Ne("free").click()},Ne("skip").onclick=()=>{Ct.dismiss(),li.close()}}Ne("learn").onclick=fp;Ne("learn").textContent=Ct.active?"End training":"Training";li.addEventListener("close",()=>Ct.dismiss());Po();Ct.intro&&fp();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
